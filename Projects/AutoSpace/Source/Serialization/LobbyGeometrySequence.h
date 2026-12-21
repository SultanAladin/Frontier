/*============================================================================================================================================
                                                        LOBBYGEOMETRYSEQUENCE.H
============================================================================================================================================*/
// 🧩 Bounded multi-worker prefetch for independent lobby .MaterialSpace and .GeometrySpace archives,
//    plus worker-side level-0 smooth-triangle extraction and deadlock-free cooperative stop_token cancellation.

#pragma once

//------------------------------------------------------------------------------------------------------------------------
//                                                        INCLUDES
//------------------------------------------------------------------------------------------------------------------------

#include "Engine/Codecs/GeometryCodec.h"
#include "Engine/Codecs/MaterialCodec.h"
#include "Engine/Codecs/WorldSpaceCodec.h"
#include "Engine/GeometricRaster/GlobalIllumination/ShowcaseGalleryScene.h"

#include <algorithm>
#include <atomic>
#include <cstddef>
#include <exception>
#include <filesystem>
#include <future>
#include <memory>
#include <stop_token>
#include <string>
#include <system_error>
#include <thread>
#include <unordered_map>
#include <utility>
#include <vector>

namespace AutoSpace
{

//------------------------------------------------------------------------------------------------------------------------
//                                          SMOOTH-TRIANGLE PYRAMID EXTRACTION
//------------------------------------------------------------------------------------------------------------------------

inline void BuildLocalSmoothTrianglesFromPyramid(
    const Frontier::SpatialAcceleration::ClusterPyramid&               Pyramid,
    std::vector<Frontier::GeometricRaster::CachedLocalSmoothTriangle>& OutSmoothTris)
{
    using namespace Frontier::Mathematics;
    using namespace Frontier::SpatialAcceleration;

    OutSmoothTris.clear();
    std::size_t Level0TriangleCount = 0u;
    for (const auto& Cls : Pyramid.Clusters)
    {
        if (Cls.HierarchyLevel == 0u)
        {
            Level0TriangleCount += Cls.TriangleCount;
        }
    }
    if (Level0TriangleCount == 0u)
    {
        return;
    }

    OutSmoothTris.reserve(Level0TriangleCount);
    for (const auto& Cls : Pyramid.Clusters)
    {
        if (Cls.HierarchyLevel != 0u)
        {
            continue;
        }
        for (uint32_t TriOrd = 0u; TriOrd < Cls.TriangleCount; ++TriOrd)
        {
            const auto& Tri = Pyramid.Triangles[Cls.TriangleStartOffset + TriOrd];
            const Axis3D P0 = Pyramid.Positions[Tri.VertexIndex0];
            const Axis3D P1 = Pyramid.Positions[Tri.VertexIndex1];
            const Axis3D P2 = Pyramid.Positions[Tri.VertexIndex2];
            const Axis3D CrossN = EvaluateCross(P1 - P0, P2 - P0);
            if (EvaluateLengthSquared(CrossN) <= 1.0e-12f)
            {
                continue;
            }
            const Axis3D FlatN = NormalizeAxis(CrossN, { 0.0f, 0.0f, 1.0f });
            Frontier::GeometricRaster::CachedLocalSmoothTriangle Entry {};
            Entry.Corner0 = P0;
            Entry.Corner1 = P1;
            Entry.Corner2 = P2;
            Entry.Normal0 = (Tri.PackedNormal0 != 0u)
                ? NormalizeAxis(UnpackClusterOctahedralUnitVector(Tri.PackedNormal0), FlatN)
                : FlatN;
            Entry.Normal1 = (Tri.PackedNormal1 != 0u)
                ? NormalizeAxis(UnpackClusterOctahedralUnitVector(Tri.PackedNormal1), FlatN)
                : FlatN;
            Entry.Normal2 = (Tri.PackedNormal2 != 0u)
                ? NormalizeAxis(UnpackClusterOctahedralUnitVector(Tri.PackedNormal2), FlatN)
                : FlatN;
            Entry.MaterialSlotOverride = (Tri.MaterialOrdinal != 0u)
                ? static_cast<uint16_t>(Tri.MaterialOrdinal)
                : static_cast<uint16_t>(0xFFFFu);
            OutSmoothTris.push_back(Entry);
        }
    }
}

//------------------------------------------------------------------------------------------------------------------------
//                                           UNIFIED BOUNDED LOBBY PREFETCH POOL
//------------------------------------------------------------------------------------------------------------------------

class LobbyGeometrySequence
{
public:
    using Archive = Frontier::GeometricRaster::ShowcaseGeometryAsset;
    using SmoothTriangles = std::vector<Frontier::GeometricRaster::CachedLocalSmoothTriangle>;

    struct MaterialResult
    {
        Frontier::MaterialSpace::SurfaceMaterial SurfaceMaterial {};
        std::string                              Diagnostic      {};
        bool                                     Succeeded       = false;
    };

    struct GeometryResult
    {
        std::unique_ptr<Archive> Geometry       {};
        SmoothTriangles          LocalTriangles {};
        std::string              Diagnostic     {};
    };

private:
    enum class TaskKind : uint8_t
    {
        Material = 0u,
        Geometry = 1u
    };

    struct MaterialTask
    {
        std::filesystem::path        Source  {};
        std::promise<MaterialResult> Promise {};
        std::atomic_flag             Claimed = ATOMIC_FLAG_INIT;
    };

    struct GeometryTask
    {
        std::filesystem::path        Source  {};
        std::promise<GeometryResult> Promise {};
        std::atomic_flag             Claimed = ATOMIC_FLAG_INIT;
    };

    struct WorkItem
    {
        TaskKind    Kind  = TaskKind::Geometry;
        std::size_t Index = 0u;
    };

    // Stored via unique_ptr so atomic_flag/promise addresses remain stable after construction.
    std::vector<std::unique_ptr<MaterialTask>>                   MaterialTasks;
    std::vector<std::future<MaterialResult>>                     PendingMaterials;
    std::vector<std::unique_ptr<GeometryTask>>                   GeometryTasks;
    std::unordered_map<std::string, std::size_t>                 GeometryIndexByPath;
    std::unordered_map<std::string, std::future<GeometryResult>> PendingGeometry;
    std::vector<WorkItem>                                        Queue;
    std::atomic_size_t                                           Cursor { 0u };
    std::stop_token                                              ExternalStop {};

    // Destroy last: request stop and join all worker threads before releasing tasks or futures.
    std::vector<std::jthread>                                    Channels;

    static std::size_t ResolveWorkerCount(std::size_t TotalTasks) noexcept
    {
        if (TotalTasks == 0u)
        {
            return 0u;
        }
#if defined(AUTOSPACE_CHANNEL_LIMIT)
        return std::min<std::size_t>(static_cast<std::size_t>(AUTOSPACE_CHANNEL_LIMIT), TotalTasks);
#else
        const unsigned int HardwareThreads = std::thread::hardware_concurrency();
        if (HardwareThreads <= 1u)
        {
            return 0u;
        }
        // Leave one logical core for the caller thread while scaling cleanly up to 4 decode workers.
        const std::size_t Limit = std::clamp<std::size_t>(HardwareThreads - 1u, 1u, 4u);
        return std::min(Limit, TotalTasks);
#endif
    }

    void ExecuteMaterialTask(MaterialTask& Task) noexcept
    {
        if (Task.Claimed.test_and_set(std::memory_order_acq_rel))
        {
            return;
        }
        try
        {
            MaterialResult Result {};
            Frontier::Codecs::MaterialSpaceDocumentModel MatDoc {};
            if (Frontier::Codecs::MaterialDecoder::DecodeFromFile(Task.Source, MatDoc, Result.Diagnostic))
            {
                Result.SurfaceMaterial = std::move(MatDoc.AuthoredMaterial);
                if (Result.SurfaceMaterial.MaterialName.empty())
                {
                    Result.SurfaceMaterial.MaterialName = std::move(MatDoc.MaterialTitle);
                }
                Result.Succeeded = true;
            }
            Task.Promise.set_value(std::move(Result));
        }
        catch (...)
        {
            try { Task.Promise.set_exception(std::current_exception()); } catch (...) {}
        }
    }

    void ExecuteGeometryTask(GeometryTask& Task) noexcept
    {
        if (Task.Claimed.test_and_set(std::memory_order_acq_rel))
        {
            return;
        }
        try
        {
            GeometryResult Result {};
            Frontier::Codecs::GeometrySpaceDocument Document {};
            if (Frontier::Codecs::GeometryDecoder::DecodeFromFile(Task.Source, Document, Result.Diagnostic))
            {
                Result.Geometry          = std::make_unique<Archive>();
                Result.Geometry->Network = std::move(Document.Network);
                Result.Geometry->Pyramid = std::move(Document.ClusterHierarchy);
                BuildLocalSmoothTrianglesFromPyramid(Result.Geometry->Pyramid, Result.LocalTriangles);
            }
            Task.Promise.set_value(std::move(Result));
        }
        catch (...)
        {
            try { Task.Promise.set_exception(std::current_exception()); } catch (...) {}
        }
    }

    void CancelUnclaimedTasks() noexcept
    {
        for (auto& Task : MaterialTasks)
        {
            if (!Task->Claimed.test_and_set(std::memory_order_acq_rel))
            {
                MaterialResult Cancelled {};
                Cancelled.Diagnostic = "Lobby load cancelled.";
                try { Task->Promise.set_value(std::move(Cancelled)); } catch (...) {}
            }
        }
        for (auto& Task : GeometryTasks)
        {
            if (!Task->Claimed.test_and_set(std::memory_order_acq_rel))
            {
                GeometryResult Cancelled {};
                Cancelled.Diagnostic = "Lobby load cancelled.";
                try { Task->Promise.set_value(std::move(Cancelled)); } catch (...) {}
            }
        }
    }

    void RunWorker(std::stop_token LocalStop) noexcept
    {
        while (true)
        {
            if (ExternalStop.stop_requested())
            {
                CancelUnclaimedTasks();
                return;
            }
            if (LocalStop.stop_requested())
            {
                return;
            }
            const std::size_t QueueIdx = Cursor.fetch_add(1u, std::memory_order_relaxed);
            if (QueueIdx >= Queue.size())
            {
                return;
            }
            const WorkItem Item = Queue[QueueIdx];
            if (Item.Kind == TaskKind::Material)
            {
                ExecuteMaterialTask(*MaterialTasks[Item.Index]);
            }
            else
            {
                ExecuteGeometryTask(*GeometryTasks[Item.Index]);
            }
        }
    }

public:
    LobbyGeometrySequence(
        const std::filesystem::path&                                     Root,
        const std::vector<std::string>&                                  MaterialPaths,
        const std::vector<Frontier::Codecs::WorldGeometryPlacementEntry>& Placements,
        std::stop_token                                                  StopToken = {})
        : ExternalStop(std::move(StopToken))
    {
        // Queue heavy .GeometrySpace archives first so workers start the critical path immediately;
        // the caller thread work-steals unclaimed .MaterialSpace tasks concurrently while resolving slots 0..N-1.
        Queue.reserve(Placements.size() + MaterialPaths.size());
        GeometryTasks.reserve(Placements.size());
        GeometryIndexByPath.reserve(Placements.size());
        PendingGeometry.reserve(Placements.size());
        for (const auto& Placement : Placements)
        {
            const auto& Path = Placement.GeometrySpacePath;
            if (PendingGeometry.contains(Path))
            {
                continue;
            }
            const std::size_t TaskIndex = GeometryTasks.size();
            auto Task = std::make_unique<GeometryTask>();
            Task->Source = Root / Path;
            GeometryIndexByPath.emplace(Path, TaskIndex);
            PendingGeometry.emplace(Path, Task->Promise.get_future());
            GeometryTasks.push_back(std::move(Task));
            Queue.push_back({ TaskKind::Geometry, TaskIndex });
        }

        MaterialTasks.reserve(MaterialPaths.size());
        PendingMaterials.reserve(MaterialPaths.size());
        for (const auto& MatRelPath : MaterialPaths)
        {
            const std::size_t TaskIndex = MaterialTasks.size();
            auto Task = std::make_unique<MaterialTask>();
            Task->Source = Root / MatRelPath;
            PendingMaterials.push_back(Task->Promise.get_future());
            MaterialTasks.push_back(std::move(Task));
            Queue.push_back({ TaskKind::Material, TaskIndex });
        }

        const std::size_t WorkerCount = ResolveWorkerCount(Queue.size());
        try
        {
            Channels.reserve(WorkerCount);
            for (std::size_t Index = 0u; Index < WorkerCount; ++Index)
            {
                Channels.emplace_back([this](std::stop_token Stop) { RunWorker(Stop); });
            }
        }
        catch (const std::system_error&)
        {
            // Leave Channels empty if none started; Resolve* will execute tasks synchronously on demand.
        }
    }

    ~LobbyGeometrySequence()
    {
        for (auto& Channel : Channels)
        {
            Channel.request_stop();
        }
    }

    void RequestStop() noexcept
    {
        for (auto& Channel : Channels)
        {
            Channel.request_stop();
        }
    }

    [[nodiscard]] bool ResolveMaterial(
        std::size_t                               Index,
        Frontier::MaterialSpace::SurfaceMaterial& OutMaterial,
        std::string&                              OutDiagnostic)
    {
        if (ExternalStop.stop_requested())
        {
            CancelUnclaimedTasks();
            RequestStop();
            OutDiagnostic = "Lobby load cancelled.";
            return false;
        }
        try
        {
            // Work-steal immediately if no worker has claimed this material slot yet.
            ExecuteMaterialTask(*MaterialTasks.at(Index));
            auto Result = PendingMaterials.at(Index).get();
            if (!Result.Succeeded)
            {
                OutDiagnostic = std::move(Result.Diagnostic);
                return false;
            }
            OutMaterial = std::move(Result.SurfaceMaterial);
            return true;
        }
        catch (const std::exception& Failure)
        {
            OutDiagnostic = "Material resolve failed: " + std::string(Failure.what());
            return false;
        }
    }

    [[nodiscard]] bool ResolveGeometry(
        const std::string&        Path,
        std::unique_ptr<Archive>& OutGeometry,
        SmoothTriangles&          OutLocalTriangles,
        std::string&              OutDiagnostic)
    {
        if (ExternalStop.stop_requested())
        {
            CancelUnclaimedTasks();
            RequestStop();
            OutDiagnostic = "Lobby load cancelled.";
            return false;
        }
        try
        {
            // Work-steal immediately if no worker has claimed this geometry archive yet.
            ExecuteGeometryTask(*GeometryTasks.at(GeometryIndexByPath.at(Path)));
            auto Result = PendingGeometry.at(Path).get();
            if (!Result.Geometry)
            {
                OutDiagnostic = std::move(Result.Diagnostic);
                return false;
            }
            OutGeometry       = std::move(Result.Geometry);
            OutLocalTriangles = std::move(Result.LocalTriangles);
            return true;
        }
        catch (const std::exception& Failure)
        {
            OutDiagnostic = Path + ": " + Failure.what();
            return false;
        }
    }
};

} // namespace AutoSpace
