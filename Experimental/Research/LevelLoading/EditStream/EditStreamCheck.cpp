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
#ifdef HELD_EDITS
#include "Engine/GeometricRaster/GlobalIllumination/LevelContentPreparation.h"
#include "Engine/Lifecycle/BackgroundBuildSequence.h"
#endif

using namespace Frontier;
using namespace Frontier::GeometricRaster;
using namespace AutoSpace;

namespace
{

/** Smaller images make the lighting modes affordable on a CPU driver. */
uint32_t ReadImageSize(const char* Name, uint32_t Usual)
{
    const char* Text = std::getenv(Name);
    return (Text != nullptr) ? static_cast<uint32_t>(std::atoi(Text)) : Usual;
}

const uint32_t Width = ReadImageSize("FRONTIER_TEST_WIDTH", 320u), Height = ReadImageSize("FRONTIER_TEST_HEIGHT", 180u); // [px]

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

PFN_vkFreeMemory                             DriverFree = nullptr;
std::unordered_map<VkDeviceMemory, uint64_t> HeldMemory {};                   // [B]  - Size per allocation
uint64_t                                     HeldSize = 0ull, PeakSize = 0ull; // [B]  - All allocations now, and their highest sum
uint64_t                                     SizeLimit = UINT64_MAX;           // [B]  - Allocations above this sum fail, like on a full card
int                                          AllocationCount = 0;              // [-]

VKAPI_ATTR void VKAPI_CALL CountFree(VkDevice Device, VkDeviceMemory Memory, const VkAllocationCallbacks* Callbacks)
{
    const auto Found = HeldMemory.find(Memory);
    if (Found != HeldMemory.end())
    {
        HeldSize -= Found->second;
        HeldMemory.erase(Found);
    }
    DriverFree(Device, Memory, Callbacks);
}

VKAPI_ATTR VkResult VKAPI_CALL RefuseAllocation(VkDevice Device, const VkMemoryAllocateInfo* Request, const VkAllocationCallbacks* Callbacks, VkDeviceMemory* Memory)
{
    if (RefusingMemory || HeldSize + Request->allocationSize > SizeLimit)
    {
        return VK_ERROR_OUT_OF_DEVICE_MEMORY;
    }
    if (RefusedAllocation == 0)
    {
        RefusedAllocation = -1;
        return VK_ERROR_OUT_OF_DEVICE_MEMORY;
    }
    RefusedAllocation -= (RefusedAllocation > 0) ? 1 : 0;
    const VkResult Result = DriverAllocate(Device, Request, Callbacks, Memory);
    if (Result == VK_SUCCESS)
    {
        HeldMemory[*Memory] = Request->allocationSize;
        HeldSize += Request->allocationSize;
        PeakSize = std::max(PeakSize, HeldSize);
        ++AllocationCount;
    }
    return Result;
}

PFN_vkCmdCopyBuffer        DriverCopy      = nullptr;
PFN_vkCmdCopyBufferToImage DriverImageCopy = nullptr;

/** Prints every larger copy when FRONTIER_COPY_TRACE is set. */
VKAPI_ATTR void VKAPI_CALL TraceCopy(VkCommandBuffer Commands, VkBuffer Source, VkBuffer Target, uint32_t Count, const VkBufferCopy* Regions)
{
    VkDeviceSize Size = 0ull; // [B]
    for (uint32_t Region = 0u; Region < Count; ++Region) Size += Regions[Region].size;
    if (Size > 200000ull) std::printf("  copy %8.3f MB in %u regions to buffer %p\n", static_cast<double>(Size) * 1.0e-6, Count, reinterpret_cast<void*>(Target));
    DriverCopy(Commands, Source, Target, Count, Regions);
}

VKAPI_ATTR void VKAPI_CALL TraceImageCopy(VkCommandBuffer Commands, VkBuffer Source, VkImage Target, VkImageLayout Layout, uint32_t Count, const VkBufferImageCopy* Regions)
{
    std::printf("  image copy %u x %u texels\n", Regions[0].imageExtent.width, Regions[0].imageExtent.height);
    DriverImageCopy(Commands, Source, Target, Layout, Count, Regions);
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
        std::printf("usage: EditStreamCheck <edit|refused|memory|surfel|light|sky|switch|materials|lighting> <level 1..8> <shader folder> <result folder>\n");
        return 2;
    }
    const std::string Mode = Arguments[1], Folder = Arguments[4];
    std::setvbuf(stdout, nullptr, _IOLBF, 0u);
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
    DriverFree       = vkFreeMemory;
    vkFreeMemory     = &CountFree;
    if (std::getenv("FRONTIER_COPY_TRACE") != nullptr)
    {
        DriverCopy             = vkCmdCopyBuffer;
        vkCmdCopyBuffer        = &TraceCopy;
        DriverImageCopy        = vkCmdCopyBufferToImage;
        vkCmdCopyBufferToImage = &TraceImageCopy;
    }
    Loop.Host                    = Loop.Device.AllocateBuffer(static_cast<uint64_t>(Width) * Height * 4ull, VK_BUFFER_USAGE_TRANSFER_DST_BIT, VK_MEMORY_PROPERTY_HOST_VISIBLE_BIT | VK_MEMORY_PROPERTY_HOST_COHERENT_BIT);
    Loop.Camera                  = Loop.Bundle->EditorCamera;
    Loop.Camera.ViewportWidthPx  = Width;
    Loop.Camera.ViewportHeightPx = Height;
    Loop.Config.Engine           = (Mode == "lighting" || Mode == "surfel" || Mode == "light" || Mode == "sky") ? WorldRenderEngine::SurfelGi : Loop.Config.Engine;
    Loop.ReadbackShader          = std::string(Arguments[4]) + "/VisibleClusterReadback.comp.spv";
    if (Mode != "lighting" && Mode != "surfel" && Mode != "light" && Mode != "sky")
    {
        Loop.Renderer.HarvestBackgroundIsaPrewarm(true);
        (void)Loop.Renderer.EnsureSamplerResources();
    }
    auto&       Instances = Loop.Bundle->Scene.ClusterInstances;
    const auto  Complete  = Instances;
    bool        Passed    = true;
    bool        Rendered  = false;
    const auto  Limits    = Configuration::HostHardwareProfile::QueryProcessProfile().Limits;
#ifdef HELD_EDITS
    const auto  Waiting   = [&]() { return Loop.Renderer.QueryEditHeld(); };
#else
    const auto  Waiting   = []() { return false; };
#endif
    const auto  Running   = [&]() { return Loop.Renderer.QueryGeometryStreamReading().Running; };
    const auto  Settle    = [&](double& Largest, double& Total, int& Ticks)
    {
        for (Ticks = 0; Ticks < 4000; ++Ticks)
        {
            const double Size = (Mode == "lighting" || Mode == "surfel" || Mode == "light" || Mode == "sky") ? Loop.Tick(Rendered) : Loop.Raster(Rendered);
            Largest = std::max(Largest, Size);
            Total += Size;
            if (!Running() && !Waiting() && !Loop.Renderer.LevelGeometryRefused && Rendered) break;
        }
        for (int Extra = 0; Extra < 6; ++Extra) (void)((Mode == "lighting" || Mode == "surfel" || Mode == "light" || Mode == "sky") ? Loop.Tick(Rendered) : Loop.Raster(Rendered));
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

        auto Half = Complete;
        Half.clear();
        for (std::size_t Index = 0u; Index < Complete.size(); Index += 2u) Half.push_back(Complete[Index]);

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
            const uint64_t SizeBefore = HeldSize; // [B]
            PeakSize        = HeldSize;
            AllocationCount = 0;
            double     First = Loop.Raster(Rendered);
            const double Extra = static_cast<double>(PeakSize - SizeBefore) * 1.0e-6; // [MB]
            const int    Made  = AllocationCount;
            // Objects that were on screen have to stay there
            const double Lost = CountLost(Before, Loop.ReadPixels()) - CountLost(Before, Reference);
            Largest = First;
            Total   = First;
            Settle(Largest, Total, Ticks);
            const double Final = CountOther(Loop.ReadPixels(), Reference);
            const bool       Good  = Final == 0.0 && Lost < 0.5 && Loop.Excess < 1.5; // The cluster headers of the whole level are written in one piece
            Passed = Good && Passed;
            std::printf("  memory during this edit: %.2f MB more in %d allocations\n", Extra, Made);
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
            // More than the spare room of the buffers
            Start(Half);
            Settle(Largest, Total, Ticks);
            Edit("half a level added at once", Complete, WholeImage);
        }
        else if (Mode == "memory")
        {
            // Objects that were on screen have to stay there in every tick, whatever the edit finds
            const auto Shown = [&](const std::vector<uint64_t>& Before, bool& Hidden)
            {
                Hidden = Hidden || Loop.Renderer.LevelGeometryRefused;
                return CountLost(Before, Loop.ReadPixels()) - CountLost(Before, WholeImage);
            };
            const auto Report = [&](const std::string& Title, double Lost, bool Hidden)
            {
                const double Final = CountOther(Loop.ReadPixels(), WholeImage);
                const bool   Good  = Final == 0.0 && Lost < 0.5 && !Hidden;
                Passed = Good && Passed;
                std::printf("%-46s level %s, lost on the way %6.2f %%, wrong at the end %.3f %%  %s\n", Title.c_str(), Hidden ? "HIDDEN and loaded again" : "kept", Lost, Final, Good ? "ok" : "FAILED");
            };
            // One allocation after the other is refused during an edit
            for (const bool Large : { false, true })
            for (int Skipped = 0; Skipped < 24; ++Skipped)
            {
                Start(Large ? Half : Without);
                const std::vector<uint64_t> Before = Loop.ReadPixels();
                Instances         = Complete;
                RefusedAllocation = Skipped;
                (void)Loop.Raster(Rendered);
                const bool Used = RefusedAllocation < 0;
                RefusedAllocation = -1;
                bool         Hidden = false;
                const double Lost   = Shown(Before, Hidden);
                Settle(Largest, Total, Ticks);
                Report(std::string(Large ? "half a level added, " : "") + "allocation " + std::to_string(Skipped) + (Used ? " refused" : " never made"), Lost, Hidden);
                if (!Used) break;
            }
            // No memory at all, and then a card that is nearly full; the edit starts in an arriving level and in a finished one
            for (const int Place : { 0, 1, 2 })
            {
                const bool Finished = Place > 0, Large = Place == 2;
                for (const double Free : { -1.0, 0.5, 4.0 }) // [MB] - Negative refuses everything
                {
                    Load(Large ? Half : Without, true);
                    Start(Large ? Half : Without);
                    if (Finished) Settle(Largest, Total, Ticks);
                    const std::vector<uint64_t> Before = Loop.ReadPixels();
                    Instances      = Complete;
                    RefusingMemory = Free < 0.0;
                    SizeLimit      = (Free < 0.0) ? UINT64_MAX : HeldSize + static_cast<uint64_t>(Free * 1.0e6);
                    bool   Hidden = false;
                    double Lost   = 0.0;
                    for (int Tick = 0; Tick < 40; ++Tick)
                    {
                        (void)Loop.Raster(Rendered);
                        if (Tick < 4 || Tick % 8 == 0) Lost = std::max(Lost, Shown(Before, Hidden));
                        if (Tick == 20 && Free < 0.0) Loop.ReadPixels();
                    }
                    RefusingMemory = false;
                    SizeLimit      = UINT64_MAX;
                    Settle(Largest, Total, Ticks);
                    char Title[96];
                    std::snprintf(Title, sizeof(Title), "%s, %s for 40 ticks", Large ? "half a level added" : (Finished ? "finished level" : "arriving level"), Free < 0.0 ? "no memory" : (Free < 1.0 ? "0.5 MB free" : "4 MB free"));
                    Report(Title, Lost, Hidden);
                }
            }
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
    else if (Mode == "surfel")
    {
        // Every tick of a level with Surfel GI against its limit: the load, an edit of the finished level, and an edit without memory
        const auto Stage = [&](const char* Title, int Starved)
        {
            const std::vector<uint8_t> Before = (Loop.FrameIndex > 0u) ? Loop.ReadImage() : std::vector<uint8_t> {};
            const double Light = Before.empty() ? 0.0 : Brightness(Before);
            double Largest = 0.0, Excess = 0.0, Total = 0.0, First = 0.0, Darkest = 1.0e9;
            int    Tick = 0, Dropped = 0;
            RefusingMemory = Starved > 0;
            for (; Tick < 500; ++Tick)
            {
                RefusingMemory      = Tick < Starved;
                const double Earlier = Configuration::HostHardwareProfile::QueryProcessProfile().Limits.LoadingUploadLimitPerTick; // [MB]
                const double Size    = Loop.Tick(Rendered);
                const double Allowed = std::max(Earlier, Configuration::HostHardwareProfile::QueryProcessProfile().Limits.LoadingUploadLimitPerTick); // [MB]
                First    = (Tick == 0) ? Size : First;
                Largest  = std::max(Largest, Size);
                Excess   = std::max(Excess, Size - Allowed);
                Total   += Size;
                Dropped += Rendered ? 0 : 1;
                const double Bright = (Starved > 0 && Tick % 8 != 0) ? Darkest : Brightness(Loop.ReadImage());
                Darkest = std::min(Darkest, Bright);
                const bool Warm = !Loop.Renderer.SurfelGiPass->QueryNeedsWarmup();
                if (Tick < 16 || Size > 1.0) std::printf("%s tick %3d  upload %6.2f MB of %6.2f, brightness %6.2f, %s, light %s\n", Title, Tick, Size, Allowed, Bright, Running() ? "streaming" : "complete", Warm ? "ready" : "arriving");
                if (Tick < 3) Save(Folder, std::string("surfel-") + Title + std::to_string(Tick), Loop.ReadImage());
                if (Warm && !Running() && !Waiting() && Rendered && Tick >= Starved && Tick > 1) break;
            }
            Save(Folder, std::string("surfel-") + Title + "-end", Loop.ReadImage());
            const bool Good = Excess < 0.05 && Dropped == 0;
            Passed = Good && Passed;
            std::printf("%-8s first tick %6.2f MB, largest %6.2f MB (%5.2f above the limit), total %6.2f MB, %3d ticks, images missing %d, darkest image %6.2f (before %6.2f)  %s\n", Title, First, Largest, std::max(0.0, Excess), Total, Tick + 1, Dropped, Darkest, Light, Good ? "ok" : "FAILED");
        };
        Loop.Renderer.ConfigureGeometryStreaming(true);
        Stage("load", 0);
        for (int Extra = 0; Extra < 4; ++Extra) (void)Loop.Tick(Rendered);
        std::erase_if(Instances, [&](const auto& Instance) { return Instance.PyramidAsset == Complete[Complete.size() / 2u].PyramidAsset; });
        Stage("remove", 0);
        for (int Extra = 0; Extra < 4; ++Extra) (void)Loop.Tick(Rendered);
        Instances = Complete;
        Stage("starved", 24);
    }
    else if (Mode == "switch")
    {
        // The longest time the main loop stands still while another level is loaded and shown
        using Clock = std::chrono::steady_clock;
        const auto Milliseconds = [](Clock::time_point From) { return std::chrono::duration<double, std::milli>(Clock::now() - From).count(); };
        const auto LoadLevel    = [&](int Level, ShowcaseWorldSceneBundle& Bundle)
        {
            std::vector<LobbyLoadedCameraPreset> Presets {};
            LobbyArchiveSummary                  Archive {};
            std::string                          Reason {};
            return AutoSpaceSpaceResourceRepository::LoadLobbyFromDisk(std::filesystem::path(FRONTIER_REPO_ROOT_DIR) / "Projects/AutoSpace", static_cast<StudioLobbyId>(Level), Width, Height, Bundle, Presets, Archive, Reason);
        };
        const auto Adopt = [&](std::unique_ptr<ShowcaseWorldSceneBundle> Bundle)
        {
            std::swap(Loop.Bundle, Bundle);
            Loop.Camera                  = Loop.Bundle->EditorCamera;
            Loop.Camera.ViewportWidthPx  = Width;
            Loop.Camera.ViewportHeightPx = Height;
            return Bundle;
        };
        Loop.Renderer.ConfigureGeometryStreaming(true);
        double Largest = 0.0, Total = 0.0;
        int    Ticks   = 0;
        Settle(Largest, Total, Ticks);
        double Usual = 0.0;
        for (int Tick = 0; Tick < 20; ++Tick)
        {
            const auto From = Clock::now();
            (void)Loop.Raster(Rendered);
            Usual = std::max(Usual, Milliseconds(From));
        }
        std::printf("longest usual loop %.1f ms\n", Usual);
        for (const int Level : { 2, 3, 2 })
        {
            double Longest = 0.0;
            int    Images  = 0;
            const auto Pressed = Clock::now();
#ifdef HELD_EDITS
            Frontier::Lifecycle::BackgroundBuildSequence<ShowcaseWorldSceneBundle> Loader {};
            Loader.Start([&](std::string& Reason) -> std::unique_ptr<ShowcaseWorldSceneBundle>
            {
                auto Bundle = std::make_unique<ShowcaseWorldSceneBundle>();
                if (!LoadLevel(Level, *Bundle)) { Reason = "level file"; return nullptr; }
                PrepareLevelContent(Bundle->Scene, 1u);
                return Bundle;
            });
            for (bool Shown = false; !Shown && Images < 100000;)
            {
                const auto From = Clock::now();
                if (auto Result = Loader.TakeFinished(); Result.has_value() && Result->Built != nullptr)
                {
                    Loop.Renderer.PurgeSceneResidencyForLevelSwitch();
                    Loader.Destroy(Adopt(std::move(Result->Built)));
                    Shown = true;
                }
                (void)Loop.Raster(Rendered);
                Longest = std::max(Longest, Milliseconds(From));
                Images += Shown ? 0 : 1;
            }
#else
            {
                const auto From = Clock::now();
                Loop.Renderer.PurgeSceneResidencyForLevelSwitch();
                Loop.Device.WaitQueueIdleSafe();
                auto Bundle = std::make_unique<ShowcaseWorldSceneBundle>();
                Passed = LoadLevel(Level, *Bundle) && Passed;
                (void)Adopt(std::move(Bundle));
                (void)Loop.Raster(Rendered);
                Longest = Milliseconds(From);
            }
#endif
            const double Until = Milliseconds(Pressed);
            for (int Tick = 0; Tick < 4000 && (Running() || Tick < 4); ++Tick)
            {
                const auto From = Clock::now();
                (void)Loop.Raster(Rendered);
                Longest = std::max(Longest, Milliseconds(From));
            }
            std::printf("switch to level %d: main loop stood still for %8.1f ms at most, new level after %8.1f ms, %4d images of the old level meanwhile, %zu instances\n", Level, Longest, Until, Images, Loop.Bundle->Scene.ClusterInstances.size());
        }
    }
    else if (Mode == "materials")
    {
        // Objects and material records in the tables of every tick against the objects whose geometry has arrived
        const auto& Scene = Loop.Bundle->Scene;
        (void)Loop.Renderer.SynchronizeMaterialEntriesIfChanged(Scene);
        int    Early = 0, Missing = 0;
        double Largest = 0.0, Total = 0.0;
        int    Ticks   = 0;
        for (int Tick = 0; Tick < 400; ++Tick)
        {
            (void)Loop.Raster(Rendered);
            (void)Loop.Renderer.SynchronizeMaterialEntriesIfChanged(Scene);
            std::unordered_set<uint16_t> Needed {};
            uint32_t Arrived = 0u;
            for (const auto& Instance : Scene.ClusterInstances)
            {
                const auto Found = Loop.Renderer.StreamObjectIndex.find(Instance.PyramidAsset);
                if (Found != Loop.Renderer.StreamObjectIndex.end() && Loop.Renderer.StreamObjects[Found->second].ArrivedSections == 0u) continue;
                ++Arrived;
                Needed.insert(Instance.MaterialSlot);
                for (const auto& Triangle : Instance.PyramidAsset->Triangles) Needed.insert(Triangle.MaterialOrdinal);
            }
            const auto* Records = static_cast<const std::array<float, 20u>*>(Loop.Renderer.MaterialEntryBuffer.HostAddress);
            const uint32_t SlotCount = Scene.MaterialRegister.QuerySlotCount();
            uint32_t Present = 0u;
            for (uint32_t Slot = 0u; Slot < SlotCount; ++Slot)
            {
                const bool Written = Records[Slot] != std::array<float, 20u> {};
                Present += Written ? 1u : 0u;
                Missing += (!Written && Needed.contains(static_cast<uint16_t>(Slot))) ? 1 : 0;
                Early   += (Written && Running() && !Needed.contains(static_cast<uint16_t>(Slot))) ? 1 : 0;
            }
            const uint32_t Listed = Loop.Renderer.ClusterVisStats.InstanceCount;
            Early += Listed > Arrived ? static_cast<int>(Listed - Arrived) : 0;
            Missing += Listed < Arrived ? static_cast<int>(Arrived - Listed) : 0;
            if (Running() || Tick < 2) std::printf("materials tick %3d: %2u objects arrived, %2u in the table, %3u of %u material records\n", Tick, Arrived, Listed, Present, SlotCount);
            if (!Running() && Tick > 1) break;
        }
        Settle(Largest, Total, Ticks);
        Passed = Early == 0 && Missing == 0;
        std::printf("records and objects ahead of their geometry %d, missing %d  %s\n", Early, Missing, Passed ? "ok" : "FAILED");
    }
    else if (Mode == "sky")
    {
        // The same sky change with a raised light generation and without one, each on a freshly loaded level, against a level loaded with that sky
        auto&      Scene    = Loop.Bundle->Scene;
        const auto SavedSky = Scene.SkyRadiance;
        const Mathematics::LinearRGB BrightSky { SavedSky.R * 4.0f + 0.4f, SavedSky.G * 4.0f + 0.4f, SavedSky.B * 4.0f + 0.4f };
        const auto Load = [&](const Mathematics::LinearRGB& Sky)
        {
            Scene.SkyRadiance = Sky;
            Loop.Renderer.ConfigureGeometryStreaming(false);
            Loop.Renderer.PurgeSceneResidencyForLevelSwitch();
            for (int Tick = 0; Tick < 24; ++Tick) (void)Loop.Tick(Rendered);
            return Loop.ReadImage();
        };
        const std::vector<uint8_t> Target = Load(BrightSky);
        Save(Folder, "sky-target", Target);
        std::vector<std::vector<uint8_t>> Images[2] {};
        double Shares[2][16] {};
        for (const bool Flagged : { true, false })
        {
            const std::vector<uint8_t> Start = Load(SavedSky);
            const double Whole = Compare(Start, Target).Mean;
            Scene.SkyRadiance = BrightSky;
            Scene.DynamicLightGeneration += Flagged ? 1u : 0u;
            for (int Tick = 0; Tick < 16; ++Tick)
            {
                (void)Loop.Tick(Rendered);
                Images[Flagged ? 0 : 1].push_back(Loop.ReadImage());
                Shares[Flagged ? 0 : 1][Tick] = 100.0 * (1.0 - Compare(Images[Flagged ? 0 : 1].back(), Target).Mean / Whole);
            }
        }
        double Worst = 0.0;
        for (int Tick = 0; Tick < 16; ++Tick)
        {
            const double Apart = Compare(Images[0][Tick], Images[1][Tick]).Mean;
            Worst = std::max(Worst, Apart);
            std::printf("sky tick %2d: %5.1f %% of the change when flagged, %5.1f %% when not, images apart by %.4f of 255\n", Tick + 1, Shares[0][Tick], Shares[1][Tick], Apart);
        }
        Passed = Worst < 0.01;
        std::printf("a sky change without the flag differs from a flagged one by %.4f of 255 at most  %s\n", Worst, Passed ? "ok" : "FAILED");
    }
    else if (Mode == "light")
    {
        // Every light input is changed on its own. Camera and objects stand still, so only a noticed change starts the fast update.
        const int  SettledTicks = static_cast<int>(ReadImageSize("FRONTIER_SETTLE_TICKS", 24u)); // [-]
        auto&      Scene        = Loop.Bundle->Scene;
        auto&      Settings     = Loop.Config;
        const auto Advance      = [&](int Ticks) { for (int Tick = 0; Tick < Ticks; ++Tick) { (void)Loop.Tick(Rendered); Passed = Rendered && Passed; } };
        Loop.Renderer.ConfigureGeometryStreaming(false);
        Advance(SettledTicks);
        struct LightInput { const char* Name; bool Present; std::function<void(bool)> Apply; };
        uint16_t Emitter = 0u;
        for (uint16_t Slot = 0u; Slot < Scene.MaterialRegister.QuerySlotCount(); ++Slot) if (Scene.MaterialRegister.InspectAuthoredMaterial(Slot).PorosityLight.EmissionLuminanceNits > 0.0f) Emitter = Slot;
        const auto SavedSky      = Scene.SkyRadiance;
        const auto SavedConfig   = Settings;
        const auto SavedMaterial = Scene.MaterialRegister.InspectAuthoredMaterial(Emitter);
        const auto SavedAreas    = Scene.AreaLights;
        const auto SavedPoints   = Scene.PointLights;
        const auto SavedProfiles = Scene.PhotometricProfiles;
        const auto SavedSun      = Scene.Sun;
        const auto Material = [&](bool On, auto&& Change)
        {
            auto Edited = SavedMaterial;
            if (On) Change(Edited);
            (void)Scene.MaterialRegister.UpdateMaterialSlot(Emitter, Edited);
        };
        const std::vector<LightInput> Inputs {
            { "sky radiance", true, [&](bool On) { Scene.SkyRadiance.R = SavedSky.R + (On ? 0.4f : 0.0f); } },
            { "sky fill gain", true, [&](bool On) { Settings.SkyFillGain = On ? 3.0f : SavedConfig.SkyFillGain; } },
            { "GI intensity", true, [&](bool On) { Settings.SurfelGiIntensity = SavedConfig.SurfelGiIntensity * (On ? 0.5f : 1.0f); } },
            { "shadow softness", true, [&](bool On) { Settings.SurfelShadowSoftness = On ? 2.5f : SavedConfig.SurfelShadowSoftness; } },
            { "trace distance", true, [&](bool On) { Settings.SurfelMaxTraceDistanceM = On ? 4.5f : SavedConfig.SurfelMaxTraceDistanceM; } },
            { "sun irradiance", true, [&](bool On) { Scene.Sun.SolarIrradiance.R = SavedSun.SolarIrradiance.R + (On ? 1.0f : 0.0f); } },
            { "emission strength", true, [&](bool On) { Material(On, [](auto& M) { M.PorosityLight.EmissionLuminanceNits *= 0.5f; }); } },
            { "emission tint", true, [&](bool On) { Material(On, [](auto& M) { M.PorosityLight.EmissionTint.R *= 0.25f; }); } },
            { "base weight", true, [&](bool On) { Material(On, [](auto& M) { M.Diffuse.BaseWeight *= 0.5f; }); } },
            { "coat weight", true, [&](bool On) { Material(On, [](auto& M) { M.Clearcoat.CoatWeight += 0.5f; }); } },
            { "transmission", true, [&](bool On) { Material(On, [](auto& M) { M.Transmission.TransmissionWeight += 0.5f; }); } },
            { "IES profile contents", !SavedProfiles.empty(), [&](bool On) { Scene.PhotometricProfiles = SavedProfiles; if (On) Scene.PhotometricProfiles[0].NormalizedCandela[0] += 0.5f; } },
            { "area light rig", !SavedAreas.empty(), [&](bool On) { Scene.AreaLights = SavedAreas; if (On) Scene.AreaLights[0].LightRigGroupId += 7u; } },
            { "point light rig", !SavedPoints.empty(), [&](bool On) { Scene.PointLights = SavedPoints; if (On) Scene.PointLights[0].LightRigGroupId += 7u; } },
        };
        for (const LightInput& Input : Inputs)
        {
            if (!Input.Present)
            {
                std::printf("%-22s not in this level\n", Input.Name);
                continue;
            }
            Advance(1);
            Loop.Renderer.SurfelGiPass->LightBurstFramesRemaining = 0u;
            Input.Apply(true);
            Advance(1);
            const bool Seen = Loop.Renderer.SurfelGiPass->LightBurstFramesRemaining > 0u;
            Input.Apply(false);
            Advance(1);
            Passed = Seen && Passed;
            std::printf("%-22s change %s\n", Input.Name, Seen ? "noticed in the same tick  ok" : "NOT noticed  FAILED");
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
