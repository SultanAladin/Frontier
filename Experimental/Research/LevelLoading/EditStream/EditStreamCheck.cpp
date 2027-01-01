// Runs the real renderer on a real level: edits while the level streams and after it, a refused submission, and the first Surfel GI images.
// The edit and refused modes run the synchronization, the stream and the cluster raster pass in the order of ExecuteWorldRenderDispatch, and
// compare object, cluster and triangle of every pixel. The lighting mode calls ExecuteWorldRenderDispatch itself.
// The same source builds against older commits (without -DDROPPED_FRAMES), so both can be compared.
// Exit code: 0 passed, 1 failed, 2 not run.

#include <algorithm>
#include <chrono>
#include <cmath>
#include <condition_variable>
#include <cstdio>
#include <cstring>
#include <filesystem>
#include <fstream>
#include <functional>
#include <future>
#include <iostream>
#include <map>
#include <memory>
#include <mutex>
#include <sstream>
#include <string>
#include <thread>
#include <unordered_map>
#include <unordered_set>
#include <vector>
#include <volk.h>
#define private public
#include "Engine/GeometricRaster/GlobalIllumination/VulkanWorldRenderSequence.h"
#include "Engine/GeometricRaster/SurfelGi/SurfelGiRasterization.h"
#undef private
#include "Engine/Configuration/HostHardwareProfile.h"
#include "Source/Serialization/AutoSpaceSpaceResourceRepository.h"

using namespace Frontier;
using namespace Frontier::GeometricRaster;
using namespace AutoSpace;

namespace
{

constexpr uint32_t Width = 320u, Height = 180u; // [px]

PFN_vkQueueSubmit DriverSubmit      = nullptr;
PFN_vkAllocateMemory DriverAllocate = nullptr;
bool              RefusingMemory    = false; // [-] - True while every allocation fails
int               RefusedAllocation = -1; // [-] - Allocations to let through before one is refused
int               RefusedSubmission = -1; // [-] - Submissions to let through before one is refused

VKAPI_ATTR VkResult VKAPI_CALL RefuseSubmission(VkQueue Queue, uint32_t Count, const VkSubmitInfo* Infos, VkFence Fence)
{
    if (RefusedSubmission == 0)
    {
        RefusedSubmission = -1;
        return VK_ERROR_OUT_OF_DEVICE_MEMORY;
    }
    RefusedSubmission -= (RefusedSubmission > 0) ? 1 : 0;
    return DriverSubmit(Queue, Count, Infos, Fence);
}

VKAPI_ATTR VkResult VKAPI_CALL RefuseAllocation(VkDevice Device, const VkMemoryAllocateInfo* Request, const VkAllocationCallbacks* Callbacks, VkDeviceMemory* Memory)
{
    if (RefusingMemory)
    {
        return VK_ERROR_OUT_OF_DEVICE_MEMORY;
    }
    if (RefusedAllocation == 0)
    {
        RefusedAllocation = -1;
        return VK_ERROR_OUT_OF_DEVICE_MEMORY;
    }
    RefusedAllocation -= (RefusedAllocation > 0) ? 1 : 0;
    return DriverAllocate(Device, Request, Callbacks, Memory);
}

struct Harness
{
    VulkanInterchange                         Device {};
    VulkanWorldRenderSequence                 Renderer {};
    std::unique_ptr<ShowcaseWorldSceneBundle> Bundle = std::make_unique<ShowcaseWorldSceneBundle>();
    WorldRenderConfiguration                  Config {};
    PerspectiveCameraBasis                    Camera {};
    DeviceBufferResource                      Host {};
    DeviceBufferResource                      Pixels {};
    std::string                               ReadbackShader {};
    uint32_t                                  Program = UINT32_MAX, Slot = 0u;
    /** Largest size above the limit of its tick. */
    double                                    Excess = 0.0; // [MB]
    uint32_t                                  FrameIndex = 0u;
    uint64_t                                  CopiedSize = 0ull; // [B]

    /** Renders one image and returns the size of the host copies it needed. */
    double Tick(bool& Rendered)
    {
        const uint64_t Before = Renderer.Uploads.QueryReading().CopiedSize;
        Rendered = Renderer.ExecuteWorldRenderDispatch(Config, FrameIndex++, Camera, Bundle->Scene, false, true, nullptr);
        CopiedSize = Renderer.Uploads.QueryReading().CopiedSize - Before;
        return static_cast<double>(CopiedSize) * 1.0e-6;
    }

    /** Synchronizes, streams and rasterizes one image without shading. */
    double Raster(bool& Rendered)
    {
        const WorldSceneSpecification& Scene  = Bundle->Scene;
        const uint64_t                 Before = Renderer.Uploads.QueryReading().CopiedSize;
        // Timed copies change the limit, also within the tick
        const double                   Limit  = Configuration::HostHardwareProfile::QueryProcessProfile().Limits.LoadingUploadLimitPerTick; // [MB]
        Renderer.ReapRetiredDisplayImages(false);
        Renderer.TemporalHistoryValid = false;
        Renderer.LevelGeometryRefused = false;
        Renderer.AdvanceGeometryStream(Camera, Scene, false);
        Renderer.SynchronizeCompressedBvh8Accelerator(Scene, true);
        Renderer.SynchronizeInstancedClusterPools(Scene, true);
        Slot = (Slot + 1u) % 2u;
        Renderer.RetireLiveFrameSlot(Slot, true);
        (void)Renderer.EnsurePrimaryVisTargets(Width, Height);
        Renderer.DispatchEncoder.SelectDescriptorRingSlot(Slot);
        Renderer.DispatchEncoder.ResetTransientDescriptors();
#ifdef DROPPED_FRAMES
        Renderer.TlasCopyRecorded = Renderer.InstanceCopyRecorded = false;
#endif
        VkCommandBuffer Commands = Device.BeginSingleTimeCommands();
        Renderer.RecordPrimaryVisLayoutInitIfNeeded(Commands);
        Renderer.RecordPendingCwbvhTlasUpload(Commands, Slot, true);
        Renderer.RecordPendingClusterInstanceUpload(Commands, Slot);
        const Mathematics::Axis3D Forward = Mathematics::NormalizeAxis(Camera.TargetPoint - Camera.CameraOrigin, { 0.0f, 1.0f, 0.0f });
        const Mathematics::Axis3D Right   = Mathematics::NormalizeAxis(Mathematics::EvaluateCross(Forward, Mathematics::Axis3D { 0.0f, 0.0f, 1.0f }), { 1.0f, 0.0f, 0.0f });
        const Mathematics::Axis3D Up      = Mathematics::EvaluateCross(Right, Forward);
        const float TanY = std::tan(Camera.VerticalFovRadians * 0.5f), TanX = TanY * static_cast<float>(Width) / static_cast<float>(Height);
        const float Origin[4] { Camera.CameraOrigin.X, Camera.CameraOrigin.Y, Camera.CameraOrigin.Z, TanX }, RightTan[4] { Right.X, Right.Y, Right.Z, TanY };
        const float UpNear[4] { Up.X, Up.Y, Up.Z, 0.08f }, ForwardFar[4] { Forward.X, Forward.Y, Forward.Z, 5000.0f };
        if (Renderer.ClusterVisStats.TotalCandidateWorkItems > 0u)
        {
            Renderer.RecordInstancedClusterVisTwoPhasePass(Commands, Slot, Width, Height, Origin, RightTan, UpNear, ForwardFar, -1, 1.0f);
        }
        const uint64_t Signal = Device.DispatchCommandBufferAsync(Commands);
        Rendered = Signal != 0ull;
        if (!Rendered)
        {
#ifdef DROPPED_FRAMES
            Renderer.DiscardRecordedCommands(Commands, false);
#else
            Device.FreeCommandBuffer(Commands);
#endif
        }
        Renderer.LiveFrameSlots[Slot].CommandBuffer  = Rendered ? Commands : VK_NULL_HANDLE;
        Renderer.LiveFrameSlots[Slot].TimelineSignal = Signal;
        const double Size = static_cast<double>(Renderer.Uploads.QueryReading().CopiedSize - Before) * 1.0e-6; // [MB]
        const double Raised = Configuration::HostHardwareProfile::QueryProcessProfile().Limits.LoadingUploadLimitPerTick; // [MB]
        Excess = std::max(Excess, Size - std::max(Limit, Raised));
        return Size;
    }

    /** Returns object, cluster and triangle per pixel of the last image. */
    std::vector<uint64_t> ReadPixels()
    {
        Renderer.FlushAllAsyncDispatches();
        const uint64_t Size = static_cast<uint64_t>(Width) * Height * 8ull; // [B]
        if (Program == UINT32_MAX)
        {
            const std::array<VkDescriptorType, 3u> Types { VK_DESCRIPTOR_TYPE_STORAGE_IMAGE, VK_DESCRIPTOR_TYPE_STORAGE_BUFFER, VK_DESCRIPTOR_TYPE_STORAGE_BUFFER };
            Program = Renderer.DispatchEncoder.RegisterProgram(ReadbackShader, Types, "ReadbackEntry");
            Pixels  = Device.AllocateBuffer(Size, VK_BUFFER_USAGE_STORAGE_BUFFER_BIT, VK_MEMORY_PROPERTY_HOST_VISIBLE_BIT | VK_MEMORY_PROPERTY_HOST_COHERENT_BIT);
        }
        Renderer.DispatchEncoder.SelectDescriptorRingSlot(3u);
        Renderer.DispatchEncoder.ResetTransientDescriptors();
        VkCommandBuffer Commands = Device.BeginSingleTimeCommands();
        const std::array<ComputeSlotDescriptor, 3u> Slots {{
            { 0u, VK_DESCRIPTOR_TYPE_STORAGE_IMAGE, VK_NULL_HANDLE, 0ull, 0ull, Renderer.PrimaryVisImage2D.ViewHandle, VK_NULL_HANDLE, VK_IMAGE_LAYOUT_GENERAL },
            { 1u, VK_DESCRIPTOR_TYPE_STORAGE_BUFFER, Renderer.VisibleClusterDrawBuffer.BufferHandle, VK_WHOLE_SIZE },
            { 2u, VK_DESCRIPTOR_TYPE_STORAGE_BUFFER, Pixels.BufferHandle, VK_WHOLE_SIZE },
        }};
        (void)Renderer.DispatchEncoder.EncodeComputeDispatch(Commands, Program, Slots, (Width + 7u) / 8u, (Height + 7u) / 8u, 1u);
        (void)Device.AwaitTimelineTick(Device.DispatchCommandBufferAsync(Commands), 60000000000ull);
        Device.FreeCommandBuffer(Commands);
        std::vector<uint64_t> Result(static_cast<std::size_t>(Width) * Height);
        std::memcpy(Result.data(), Pixels.HostAddress, Size);
        return Result;
    }

    std::vector<uint8_t> ReadImage()
    {
        const DeviceImageResource& Image = Renderer.DisplayOutputImage2D;
        VkCommandBuffer Commands = Device.BeginSingleTimeCommands();
        VkImageMemoryBarrier Layout {};
        Layout.sType               = VK_STRUCTURE_TYPE_IMAGE_MEMORY_BARRIER;
        Layout.srcAccessMask       = VK_ACCESS_MEMORY_WRITE_BIT;
        Layout.dstAccessMask       = VK_ACCESS_TRANSFER_READ_BIT;
        Layout.oldLayout           = VK_IMAGE_LAYOUT_SHADER_READ_ONLY_OPTIMAL;
        Layout.newLayout           = VK_IMAGE_LAYOUT_TRANSFER_SRC_OPTIMAL;
        Layout.srcQueueFamilyIndex = VK_QUEUE_FAMILY_IGNORED;
        Layout.dstQueueFamilyIndex = VK_QUEUE_FAMILY_IGNORED;
        Layout.image               = Image.ImageHandle;
        Layout.subresourceRange    = { VK_IMAGE_ASPECT_COLOR_BIT, 0u, 1u, 0u, 1u };
        vkCmdPipelineBarrier(Commands, VK_PIPELINE_STAGE_ALL_COMMANDS_BIT, VK_PIPELINE_STAGE_TRANSFER_BIT, 0u, 0u, nullptr, 0u, nullptr, 1u, &Layout);
        VkBufferImageCopy Region {};
        Region.imageSubresource = { VK_IMAGE_ASPECT_COLOR_BIT, 0u, 0u, 1u };
        Region.imageExtent      = { Width, Height, 1u };
        vkCmdCopyImageToBuffer(Commands, Image.ImageHandle, VK_IMAGE_LAYOUT_TRANSFER_SRC_OPTIMAL, Host.BufferHandle, 1u, &Region);
        std::swap(Layout.oldLayout, Layout.newLayout);
        std::swap(Layout.srcAccessMask, Layout.dstAccessMask);
        VkMemoryBarrier ToHost {};
        ToHost.sType         = VK_STRUCTURE_TYPE_MEMORY_BARRIER;
        ToHost.srcAccessMask = VK_ACCESS_TRANSFER_WRITE_BIT;
        ToHost.dstAccessMask = VK_ACCESS_HOST_READ_BIT;
        vkCmdPipelineBarrier(Commands, VK_PIPELINE_STAGE_TRANSFER_BIT, VK_PIPELINE_STAGE_ALL_COMMANDS_BIT | VK_PIPELINE_STAGE_HOST_BIT, 0u, 1u, &ToHost, 0u, nullptr, 1u, &Layout);
        (void)Device.AwaitTimelineTick(Device.DispatchCommandBufferAsync(Commands), 60000000000ull);
        Device.FreeCommandBuffer(Commands);
        const auto* Bytes = static_cast<const uint8_t*>(Host.HostAddress);
        return { Bytes, Bytes + static_cast<std::size_t>(Width) * Height * 4u };
    }
};

struct Difference
{
    double Mean = 0.0;    // [-] - Mean absolute difference of a colour byte
    double Changed = 0.0; // [%] - Pixels that differ by more than 24 of 255
};

[[nodiscard]] Difference Compare(const std::vector<uint8_t>& First, const std::vector<uint8_t>& Second)
{
    Difference Result {};
    for (std::size_t Pixel = 0u; Pixel + 3u < First.size(); Pixel += 4u)
    {
        int Largest = 0;
        for (std::size_t Channel = 0u; Channel < 3u; ++Channel)
        {
            const int Delta = std::abs(static_cast<int>(First[Pixel + Channel]) - static_cast<int>(Second[Pixel + Channel]));
            Result.Mean += Delta;
            Largest = std::max(Largest, Delta);
        }
        Result.Changed += Largest > 24 ? 1.0 : 0.0;
    }
    const double Pixels = static_cast<double>(First.size() / 4u);
    return { Result.Mean / (Pixels * 3.0), 100.0 * Result.Changed / Pixels };
}

/** Pixels whose object, cluster or triangle differs. */
[[nodiscard]] double CountOther(const std::vector<uint64_t>& First, const std::vector<uint64_t>& Second)
{
    std::size_t Other = 0u;
    for (std::size_t Pixel = 0u; Pixel < First.size(); ++Pixel) Other += (First[Pixel] != Second[Pixel]) ? 1u : 0u;
    return 100.0 * static_cast<double>(Other) / static_cast<double>(First.size());
}

/** Pixels that showed an object before and show nothing now. */
[[nodiscard]] double CountLost(const std::vector<uint64_t>& Before, const std::vector<uint64_t>& Now)
{
    std::size_t Lost = 0u;
    for (std::size_t Pixel = 0u; Pixel < Before.size(); ++Pixel) Lost += (Before[Pixel] != 0ull && Now[Pixel] == 0ull) ? 1u : 0u;
    return 100.0 * static_cast<double>(Lost) / static_cast<double>(Before.size());
}

[[nodiscard]] double Brightness(const std::vector<uint8_t>& Image)
{
    double Sum = 0.0;
    for (std::size_t Pixel = 0u; Pixel + 3u < Image.size(); Pixel += 4u) Sum += 0.2126 * Image[Pixel] + 0.7152 * Image[Pixel + 1u] + 0.0722 * Image[Pixel + 2u];
    return Sum / static_cast<double>(Image.size() / 4u);
}

void Save(const std::string& Folder, const std::string& Name, const std::vector<uint8_t>& Image)
{
    std::ofstream File(Folder + "/" + Name + ".ppm", std::ios::binary);
    File << "P6 " << Width << " " << Height << " 255\n";
    for (std::size_t Pixel = 0u; Pixel + 3u < Image.size(); Pixel += 4u) File.write(reinterpret_cast<const char*>(&Image[Pixel]), 3);
}

} // namespace

int main(int Count, char** Arguments)
{
    if (Count < 5)
    {
        std::printf("usage: EditStreamCheck <edit|refused|memory|lighting> <level 1..8> <shader folder> <result folder>\n");
        return 2;
    }
    const std::string Mode = Arguments[1], Folder = Arguments[4];
    Harness Loop {};
    std::string Diagnostic {};
    std::vector<LobbyLoadedCameraPreset> Cameras {};
    LobbyArchiveSummary Summary {};
    if (!Loop.Device.InitializeInterchange(FRONTIER_REPO_ROOT_DIR, &Diagnostic) || !Loop.Renderer.InitializeSequence(Loop.Device, Arguments[3]) ||
        !AutoSpaceSpaceResourceRepository::LoadLobbyFromDisk(std::filesystem::path(FRONTIER_REPO_ROOT_DIR) / "Projects/AutoSpace", static_cast<StudioLobbyId>(std::atoi(Arguments[2])), Width, Height, *Loop.Bundle, Cameras, Summary, Diagnostic))
    {
        std::printf("not run: %s\n", Diagnostic.c_str());
        return 2;
    }
    std::printf("adapter: %s, separate transfer queue: %s\n", std::string(Loop.Device.QueryAdapterName()).c_str(), Loop.Renderer.Uploads.QuerySeparateQueue() ? "yes" : "no");
    DriverSubmit  = vkQueueSubmit;
    vkQueueSubmit = &RefuseSubmission;
    DriverAllocate   = vkAllocateMemory;
    vkAllocateMemory = &RefuseAllocation;
    Loop.Host                    = Loop.Device.AllocateBuffer(static_cast<uint64_t>(Width) * Height * 4ull, VK_BUFFER_USAGE_TRANSFER_DST_BIT, VK_MEMORY_PROPERTY_HOST_VISIBLE_BIT | VK_MEMORY_PROPERTY_HOST_COHERENT_BIT);
    Loop.Camera                  = Loop.Bundle->EditorCamera;
    Loop.Camera.ViewportWidthPx  = Width;
    Loop.Camera.ViewportHeightPx = Height;
    Loop.Config.Engine           = (Mode == "lighting") ? WorldRenderEngine::SurfelGi : Loop.Config.Engine;
    Loop.ReadbackShader          = std::string(Arguments[4]) + "/VisibleClusterReadback.comp.spv";
    if (Mode != "lighting")
    {
        Loop.Renderer.HarvestBackgroundIsaPrewarm(true);
        (void)Loop.Renderer.EnsureSamplerResources();
    }
    auto&       Instances = Loop.Bundle->Scene.ClusterInstances;
    const auto  Complete  = Instances;
    bool        Passed    = true;
    bool        Rendered  = false;
    const auto  Limits    = Configuration::HostHardwareProfile::QueryProcessProfile().Limits;
    const auto  Running   = [&]() { return Loop.Renderer.QueryGeometryStreamReading().Running; };
    const auto  Settle    = [&](double& Largest, double& Total, int& Ticks)
    {
        for (Ticks = 0; Ticks < 4000; ++Ticks)
        {
            const double Size = (Mode == "lighting") ? Loop.Tick(Rendered) : Loop.Raster(Rendered);
            Largest = std::max(Largest, Size);
            Total += Size;
            if (!Running() && !Loop.Renderer.LevelGeometryRefused && Rendered) break;
        }
        for (int Extra = 0; Extra < 6; ++Extra) (void)((Mode == "lighting") ? Loop.Tick(Rendered) : Loop.Raster(Rendered));
    };
    std::printf("limits: %.1f MB per tick while loading, %.1f MB afterwards; %zu instances\n", Limits.LoadingUploadLimitPerTick, Limits.UploadLimitPerTick, Complete.size());

    if (Mode == "edit" || Mode == "refused" || Mode == "memory")
    {
        // The largest object in the middle of the level is removed and added, so that everything behind it moves
        std::unordered_map<const SpatialAcceleration::ClusterPyramid*, std::size_t> Sizes {};
        for (const auto& Instance : Complete) if (Instance.PyramidAsset != nullptr) Sizes[Instance.PyramidAsset] = Instance.PyramidAsset->Triangles.size();
        const SpatialAcceleration::ClusterPyramid* Edited = nullptr;
        for (std::size_t Index = 1u; Index + 1u < Complete.size(); ++Index)
        {
            const auto* Asset = Complete[Index].PyramidAsset;
            if (Asset != nullptr && Asset != Complete.front().PyramidAsset && (Edited == nullptr || Sizes[Asset] > Sizes[Edited])) Edited = Asset;
        }
        auto Without = Complete;
        std::erase_if(Without, [Edited](const auto& Instance) { return Instance.PyramidAsset == Edited; });

        // Reference images: each version of the level, loaded from nothing without streaming
        const auto Load = [&](const auto& Version, bool Streaming)
        {
            Instances = Version;
            Loop.Renderer.ConfigureGeometryStreaming(Streaming);
            Loop.Renderer.PurgeSceneResidencyForLevelSwitch();
        };
        double Largest = 0.0, Total = 0.0;
        int    Ticks   = 0;
        Load(Complete, false);
        Settle(Largest, Total, Ticks);
        const std::vector<uint64_t> WholeImage = Loop.ReadPixels();
        const double WholeSize = Total;
        Load(Without, false);
        Settle(Largest, Total, Ticks);
        const std::vector<uint64_t> PartImage = Loop.ReadPixels();
        std::printf("level: %.1f MB of copies when loaded at once; the edited object changes %.2f %% of the pixels\n", WholeSize, CountOther(WholeImage, PartImage));

        const auto Edit = [&](const char* Title, const auto& Version, const std::vector<uint64_t>& Reference)
        {
            const std::vector<uint64_t> Before = Instances.empty() ? std::vector<uint64_t>(static_cast<std::size_t>(Width) * Height) : Loop.ReadPixels();
            Instances   = Version;
            Loop.Excess = 0.0;
            double     First = Loop.Raster(Rendered);
            // Objects that were on screen have to stay there
            const double Lost = CountLost(Before, Loop.ReadPixels()) - CountLost(Before, Reference);
            Largest = First;
            Total   = First;
            Settle(Largest, Total, Ticks);
            const double Final = CountOther(Loop.ReadPixels(), Reference);
            const bool       Good  = Final == 0.0 && Lost < 0.5 && Loop.Excess < 1.5; // The cluster headers of the whole level are written in one piece
            Passed = Good && Passed;
            std::printf("%-34s largest tick %7.2f MB (%6.2f above the limit), total %7.2f MB, %3d ticks, lost at once %6.2f %%, wrong at the end %.3f %%  %s\n", Title, Largest, std::max(0.0, Loop.Excess), Total, Ticks, Lost, Final, Good ? "ok" : "FAILED");
        };
        const auto Start = [&](const auto& Version)
        {
            Load(Version, true);
            // Several objects have arrived and others have not
            for (int Tick = 0; Tick < 400; ++Tick)
            {
                (void)Loop.Raster(Rendered);
                if (Running() && Loop.Renderer.QueryGeometryStreamReading().CopiedSize * 1.0e-6 > WholeSize * 0.4) break;
            }
            std::printf("edit starts with %.1f MB in place, stream %s\n", Loop.Renderer.QueryGeometryStreamReading().CopiedSize * 1.0e-6, Running() ? "running" : "finished");
        };
        if (Mode == "edit")
        {
            Start(Without);
            Edit("add while streaming", Complete, WholeImage);
            Start(Complete);
            Edit("remove while streaming", Without, PartImage);
            Edit("add to a finished level", Complete, WholeImage);
            Edit("remove from a finished level", Without, PartImage);
            Start(Complete);
            Edit("two edits in a row, first", Without, PartImage);
            Instances = Complete;
            (void)Loop.Raster(Rendered);
            Instances = Without;
            (void)Loop.Raster(Rendered);
            Edit("add after two quick edits", Complete, WholeImage);
            // An edit may take everything away while the level streams
            Start(Complete);
            Instances.clear();
            for (int Tick = 0; Tick < 3; ++Tick) (void)Loop.Raster(Rendered);
            Edit("empty level filled again", Complete, WholeImage);
        }
        else if (Mode == "memory")
        {
            // One allocation after the other is refused while an edit places the level anew
            for (int Skipped = 0; Skipped < 10; ++Skipped)
            {
                Start(Without);
                Instances         = Complete;
                RefusedAllocation = Skipped;
                (void)Loop.Raster(Rendered);
                const bool Used = RefusedAllocation < 0, Hidden = Loop.Renderer.LevelGeometryRefused;
                RefusedAllocation = -1;
                Settle(Largest, Total, Ticks);
                const double Final = CountOther(Loop.ReadPixels(), WholeImage);
                const bool   Good  = Final == 0.0;
                Passed = Good && Passed;
                std::printf("allocation %d %s, level %s, wrong at the end %.3f %%  %s\n", Skipped, Used ? "refused" : "never made", Hidden ? "hidden and loaded again" : "kept", Final, Good ? "ok" : "FAILED");
                if (!Used) break;
            }
            // Memory runs out for several ticks, so the edited level has to disappear and come back
            Start(Without);
            Instances      = Complete;
            RefusingMemory = true;
            bool Hidden = false;
            for (int Tick = 0; Tick < 4; ++Tick)
            {
                (void)Loop.Raster(Rendered);
                Hidden = Hidden || Loop.Renderer.LevelGeometryRefused;
            }
            RefusingMemory = false;
            Settle(Largest, Total, Ticks);
            const double Final = CountOther(Loop.ReadPixels(), WholeImage);
            const bool   Good  = Hidden && Final == 0.0;
            Passed = Good && Passed;
            std::printf("no memory for four ticks, level %s, wrong at the end %.3f %%  %s\n", Hidden ? "hidden and loaded again" : "kept", Final, Good ? "ok" : "FAILED");
        }
        else
        {
            // One submission after the other is refused while the edited level arrives
            for (int Skipped = 0; Skipped < 6; ++Skipped)
            {
                Start(Without);
                Instances         = Complete;
                RefusedSubmission = Skipped;
                (void)Loop.Raster(Rendered);
                const bool Held = !Rendered;
                Settle(Largest, Total, Ticks);
                RefusedSubmission = -1;
                const double Final = CountOther(Loop.ReadPixels(), WholeImage);
                const bool       Good  = Final == 0.0;
                Passed = Good && Passed;
                std::printf("submission %d refused, image %s, wrong at the end %.3f %%  %s\n", Skipped, Held ? "held back" : "shown", Final, Good ? "ok" : "FAILED");
            }
        }
    }
    else
    {
        double Largest = 0.0, Total = 0.0;
        int    Ticks   = 0;
        // Reference: the whole level at once, then many images until the light has settled
        Loop.Renderer.ConfigureGeometryStreaming(false);
        Settle(Largest, Total, Ticks);
        for (int Tick = 0; Tick < 40; ++Tick) (void)Loop.Tick(Rendered);
        const std::vector<uint8_t> Reference = Loop.ReadImage();
        Save(Folder, "reference", Reference);
        const double Light = Brightness(Reference);
        Loop.Renderer.ConfigureGeometryStreaming(true);
        Loop.Renderer.PurgeSceneResidencyForLevelSwitch();
        std::vector<uint8_t> Previous {};
        Largest = 0.0;
        int After = 0;
        bool Warm = false;
        for (int Tick = 0; Tick < 600 && After < 30; ++Tick)
        {
            const double Size   = Loop.Tick(Rendered);
            const bool   Warmed = Loop.Renderer.SurfelGiPass != nullptr && !Loop.Renderer.SurfelGiPass->QueryNeedsWarmup();
            const std::vector<uint8_t> Image = Loop.ReadImage();
            const Difference Step = Previous.empty() ? Difference {} : Compare(Image, Previous);
            const Difference Off  = Compare(Image, Reference);
            if (Tick < 6 || (Warmed && !Warm) || Tick % 10 == 0 || After > 26)
            {
                std::printf("tick %3d %-9s warmup %-7s upload %6.2f MB, rays %4u nodes, brightness %6.2f (reference %.2f), step %.2f / %.2f %%, off %.2f / %.2f %%\n", Tick, Running() ? "streaming" : "complete",
                            Warmed ? "done" : "waiting", Size, Loop.Renderer.UploadedCwbvhTlasNodeCount, Brightness(Image), Light, Step.Mean, Step.Changed, Off.Mean, Off.Changed);
            }
            if (Tick < 3 || (Warmed && !Warm)) Save(Folder, "tick" + std::to_string(Tick), Image);
            if (Warmed && !Warm && !Previous.empty()) Save(Folder, "before-warmup", Previous);
            Passed   = Rendered && Passed;
            Largest  = std::max(Largest, Size);
            After   += Warmed ? 1 : 0;
            Warm     = Warm || Warmed;
            Previous = Image;
        }
        Save(Folder, "final", Previous);
        const Difference Off = Compare(Previous, Reference);
        std::printf("largest tick %.2f MB, final image off by %.3f, %.2f %% of the pixels\n", Largest, Off.Mean, Off.Changed);
        Passed = Warm && Off.Mean < 2.0 && Passed;
#ifdef DROPPED_FRAMES
        // A live view that is read back keeps the stream running; a still finishes the level
        Loop.Renderer.PurgeSceneResidencyForLevelSwitch();
        (void)Loop.Tick(Rendered);
        for (const bool Still : { false, true })
        {
            std::vector<uint8_t> Shot {};
            Loop.Config.CompleteLevelReadback = Still;
            Rendered = Loop.Renderer.RenderWorldViewportWithEngine(Loop.Config, Loop.FrameIndex++, Loop.Camera, Loop.Bundle->Scene, Shot);
            const bool Good = Rendered && Shot.size() == static_cast<std::size_t>(Width) * Height * 4u && Running() != Still;
            std::printf("readback of a %s: level %s  %s\n", Still ? "still" : "live view", Running() ? "keeps streaming" : "finished", Good ? "ok" : "FAILED");
            Passed = Good && Passed;
        }
#endif
    }
    const auto Reading = Loop.Renderer.Uploads.QueryReading();
    std::printf("held %u, refused %u, waits %u\n%s: %s\n", Reading.HeldCount, Reading.RefusedCount, Reading.WaitCount, Mode.c_str(), Passed ? "PASSED" : "FAILED");
    vkQueueSubmit    = DriverSubmit;
    vkAllocateMemory = DriverAllocate;
    Loop.Renderer.TeardownSequence();
    Loop.Device.ReleaseBuffer(Loop.Host);
    Loop.Device.ReleaseBuffer(Loop.Pixels);
    Loop.Device.TeardownInterchange();
    return Passed ? 0 : 1;
}
