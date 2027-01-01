// Uploads images through DeviceUploadSequence on the installed Vulkan device and reads every texel back.
// Exit code: 0 passed, 1 failed, 2 no Vulkan device or no validation layer.

#include "Engine/GeometricRaster/Compute/DeviceUploadSequence.h"

#include <algorithm>
#include <cstdint>
#include <cstdio>
#include <cstring>
#include <string>
#include <vector>

using namespace Frontier::GeometricRaster;

namespace
{

PFN_vkAllocateMemory DriverAllocate    = nullptr;
PFN_vkQueueSubmit    DriverSubmit      = nullptr;
bool                 RefusingMemory    = false; // [-] - True while every allocation fails
PFN_vkQueueWaitIdle  DriverWaitIdle    = nullptr;
int                  RefusedSubmission = -1;    // [-] - Submissions to let through before one is refused
int                  AcceptedCount     = 0;     // [-] - Submissions the driver took
int                  IdleWaitCount     = 0;     // [-] - Waits for a whole queue

VKAPI_ATTR VkResult VKAPI_CALL RefuseAllocation(VkDevice Device, const VkMemoryAllocateInfo* Request, const VkAllocationCallbacks* Callbacks, VkDeviceMemory* Memory)
{
    return RefusingMemory ? VK_ERROR_OUT_OF_DEVICE_MEMORY : DriverAllocate(Device, Request, Callbacks, Memory);
}

VKAPI_ATTR VkResult VKAPI_CALL RefuseSubmission(VkQueue Queue, uint32_t Count, const VkSubmitInfo* Infos, VkFence Fence)
{
    if (RefusedSubmission == 0)
    {
        RefusedSubmission = -1;
        return VK_ERROR_OUT_OF_DEVICE_MEMORY;
    }
    RefusedSubmission -= (RefusedSubmission > 0) ? 1 : 0;
    ++AcceptedCount;
    return DriverSubmit(Queue, Count, Infos, Fence);
}

VKAPI_ATTR VkResult VKAPI_CALL CountIdleWait(VkQueue Queue)
{
    ++IdleWaitCount;
    return DriverWaitIdle(Queue);
}

[[nodiscard]] bool QueryValidationLayer()
{
    uint32_t Count = 0u; // [-]
    vkEnumerateInstanceLayerProperties(&Count, nullptr);
    std::vector<VkLayerProperties> Layers(Count);
    vkEnumerateInstanceLayerProperties(&Count, Layers.data());
    return std::any_of(Layers.begin(), Layers.end(), [](const VkLayerProperties& Layer) { return std::strcmp(Layer.layerName, "VK_LAYER_KHRONOS_validation") == 0; });
}

[[nodiscard]] std::vector<float> ConstructTexels(uint32_t Edge, float First)
{
    std::vector<float> Texels(static_cast<std::size_t>(Edge) * Edge * 4u);
    for (std::size_t Index = 0u; Index < Texels.size(); ++Index)
    {
        Texels[Index] = First + static_cast<float>(Index % 8192u);
    }
    return Texels;
}

[[nodiscard]] bool Enqueue(DeviceUploadSequence& Uploads, const DeviceImageResource& Image, const std::vector<float>& Texels)
{
    return Uploads.EnqueueImageCopy(Image.ImageHandle, { Image.WidthPx, Image.HeightPx }, VK_IMAGE_LAYOUT_GENERAL, Texels.data(), Texels.size() * sizeof(float));
}

/** Copies the image back to the host; false when the work was held back or did not finish. */
[[nodiscard]] bool ReadBack(VulkanInterchange& Device, const DeviceImageResource& Image, const DeviceBufferResource& Host, std::vector<float>& Out)
{
    VkCommandBuffer Commands = Device.BeginSingleTimeCommands();
    if (Commands == VK_NULL_HANDLE)
    {
        return false;
    }
    VkImageMemoryBarrier Layout {};
    Layout.sType               = VK_STRUCTURE_TYPE_IMAGE_MEMORY_BARRIER;
    Layout.dstAccessMask       = VK_ACCESS_TRANSFER_READ_BIT;
    Layout.oldLayout           = VK_IMAGE_LAYOUT_GENERAL;
    Layout.newLayout           = VK_IMAGE_LAYOUT_TRANSFER_SRC_OPTIMAL;
    Layout.srcQueueFamilyIndex = VK_QUEUE_FAMILY_IGNORED;
    Layout.dstQueueFamilyIndex = VK_QUEUE_FAMILY_IGNORED;
    Layout.image               = Image.ImageHandle;
    Layout.subresourceRange    = { VK_IMAGE_ASPECT_COLOR_BIT, 0u, 1u, 0u, 1u };
    vkCmdPipelineBarrier(Commands, VK_PIPELINE_STAGE_ALL_COMMANDS_BIT, VK_PIPELINE_STAGE_TRANSFER_BIT, 0u, 0u, nullptr, 0u, nullptr, 1u, &Layout);
    VkBufferImageCopy Region {};
    Region.imageSubresource = { VK_IMAGE_ASPECT_COLOR_BIT, 0u, 0u, 1u };
    Region.imageExtent      = { Image.WidthPx, Image.HeightPx, 1u };
    vkCmdCopyImageToBuffer(Commands, Image.ImageHandle, VK_IMAGE_LAYOUT_TRANSFER_SRC_OPTIMAL, Host.BufferHandle, 1u, &Region);
    VkMemoryBarrier ToHost {};
    ToHost.sType         = VK_STRUCTURE_TYPE_MEMORY_BARRIER;
    ToHost.srcAccessMask = VK_ACCESS_TRANSFER_WRITE_BIT;
    ToHost.dstAccessMask = VK_ACCESS_HOST_READ_BIT;
    std::swap(Layout.oldLayout, Layout.newLayout);
    Layout.dstAccessMask = VK_ACCESS_SHADER_READ_BIT;
    vkCmdPipelineBarrier(Commands, VK_PIPELINE_STAGE_TRANSFER_BIT, VK_PIPELINE_STAGE_HOST_BIT | VK_PIPELINE_STAGE_COMPUTE_SHADER_BIT, 0u, 1u, &ToHost, 0u, nullptr, 1u, &Layout);
    const uint64_t Tick     = Device.DispatchCommandBufferAsync(Commands);
    const bool     Finished = Tick != 0ull && Device.AwaitTimelineTick(Tick, 60000000000ull);
    if (Finished)
    {
        std::memcpy(Out.data(), Host.HostAddress, Out.size() * sizeof(float));
    }
    Device.FreeCommandBuffer(Commands);
    return Finished;
}

[[nodiscard]] bool RunCheck(const std::string& Mode, VulkanInterchange& Device, DeviceUploadSequence& Uploads, const DeviceImageResource& Image, const DeviceBufferResource& Host)
{
    const std::vector<float> Old = ConstructTexels(Image.WidthPx, 1.0f);
    const std::vector<float> New = ConstructTexels(Image.WidthPx, 20000.0f);
    std::vector<float>       Result(New.size());
    // Without any staging block a refused allocation leaves the texels on the host, and the reader has to wait for them
    RefusingMemory = Mode == "held";
    bool Passed    = Enqueue(Uploads, Image, Old);
    if (Mode == "held")
    {
        Passed         = Uploads.QueryPending() && !ReadBack(Device, Image, Host, Result) && Passed;
        RefusingMemory = false;
    }
    // The first upload starts from an undefined layout, the later ones from the general one
    if (!Passed || !ReadBack(Device, Image, Host, Result) || Result != Old)
    {
        std::printf("%s: the first upload is wrong\n", Mode.c_str());
        return false;
    }
    if (Mode == "refused")
    {
        for (int Skipped = 0; Skipped < 2 && Passed; ++Skipped)
        {
            const std::vector<float> Next = ConstructTexels(Image.WidthPx, 40000.0f + 10000.0f * static_cast<float>(Skipped));
            Passed            = Enqueue(Uploads, Image, Next);
            RefusedSubmission = Skipped;
            Passed            = (!ReadBack(Device, Image, Host, Result) || Result == Next) && Passed;
            RefusedSubmission = -1;
            Passed            = ReadBack(Device, Image, Host, Result) && Result == Next && Passed;
        }
        Passed = Enqueue(Uploads, Image, New) && Passed;
    }
    else if (Mode == "ownership")
    {
        // The transfer queue takes the copies and the main queue refuses its half three times
        Passed        = Enqueue(Uploads, Image, New) && Uploads.QuerySeparateQueue();
        AcceptedCount = 0;
        IdleWaitCount = 0;
        for (int Attempt = 0; Attempt < 3; ++Attempt)
        {
            RefusedSubmission = (Attempt == 0) ? 1 : 0;
            Passed            = !ReadBack(Device, Image, Host, Result) && Uploads.QueryPending() && Passed;
            RefusedSubmission = -1;
        }
        // Only the copies ran so far, and the reader was held back every time
        Passed = AcceptedCount == 1 && Passed;
        Passed = ReadBack(Device, Image, Host, Result) && Result == New && !Uploads.QueryPending() && Passed;
        // The main half and the reader follow; nothing is copied again and no queue has to go idle
        std::printf("submissions: %d, waits for a whole queue: %d\n", AcceptedCount, IdleWaitCount);
        Passed = AcceptedCount == 3 && IdleWaitCount == 0 && Passed;
        // A target may be released between the two halves
        DeviceBufferResource Buffer = Device.AllocateBuffer(4096ull, VK_BUFFER_USAGE_TRANSFER_DST_BIT, VK_MEMORY_PROPERTY_DEVICE_LOCAL_BIT);
        Passed            = Uploads.EnqueueCopy(Buffer.BufferHandle, 0ull, Old.data(), 4096ull) && Enqueue(Uploads, Image, Old) && Passed;
        RefusedSubmission = 1;
        Passed            = Uploads.SubmitPending() == 0ull && Passed;
        RefusedSubmission = -1;
        Uploads.DiscardBufferCopies(Buffer.BufferHandle);
        Device.ReleaseBuffer(Buffer);
        Passed = ReadBack(Device, Image, Host, Result) && Result == Old && Passed;
        Passed = Enqueue(Uploads, Image, New) && Passed;
    }
    else if (Mode == "blocks")
    {
        // Every copy is discarded before it is submitted; the staging blocks behind them have to come back
        const std::vector<uint8_t> Bytes(1024u * 1024u, 0x5Au);
        for (int Round = 0; Round < 12; ++Round)
        {
            DeviceBufferResource Buffer = Device.AllocateBuffer(Bytes.size(), VK_BUFFER_USAGE_TRANSFER_DST_BIT, VK_MEMORY_PROPERTY_DEVICE_LOCAL_BIT);
            Passed = Uploads.EnqueueCopy(Buffer.BufferHandle, 0ull, Bytes.data(), Bytes.size()) && Passed;
            Uploads.DiscardBufferCopies(Buffer.BufferHandle);
            Device.ReleaseBuffer(Buffer);
        }
        std::printf("copies held on the host: %u\n", Uploads.QueryReading().HeldCount);
        Passed = Uploads.QueryReading().HeldCount == 0u && Passed;
        Passed = Enqueue(Uploads, Image, New) && Passed;
    }
    else if (Mode == "retired")
    {
        // Copies into released targets must not reach the queue; the validation layer reports them otherwise
        DeviceBufferResource Buffer = Device.AllocateBuffer(4096ull, VK_BUFFER_USAGE_TRANSFER_DST_BIT, VK_MEMORY_PROPERTY_DEVICE_LOCAL_BIT);
        DeviceImageResource  Second = Device.AllocateImage2D(16u, 16u, VK_FORMAT_R32G32B32A32_SFLOAT, VK_IMAGE_USAGE_SAMPLED_BIT | VK_IMAGE_USAGE_TRANSFER_DST_BIT, VK_IMAGE_ASPECT_COLOR_BIT);
        Passed = Uploads.EnqueueCopy(Buffer.BufferHandle, 0ull, New.data(), 4096ull) && Enqueue(Uploads, Second, ConstructTexels(16u, 5.0f));
        Uploads.DiscardBufferCopies(Buffer.BufferHandle);
        Uploads.DiscardImageCopies(Second.ImageHandle);
        Passed = !Uploads.QueryPending() && Passed;
        Device.ReleaseBuffer(Buffer);
        Device.ReleaseImage2D(Second);
        Passed = Enqueue(Uploads, Image, New) && Passed;
    }
    else
    {
        // The later of two waiting uploads has to win
        Passed = Enqueue(Uploads, Image, ConstructTexels(Image.WidthPx, 9.0f)) && Enqueue(Uploads, Image, New);
    }
    Passed = ReadBack(Device, Image, Host, Result) && Result == New && Passed;
    if (Mode == "large")
    {
        // Finished blocks above the usual size go back to the driver
        Uploads.AwaitFinished();
        std::printf("staging memory kept: %.1f MB\n", static_cast<double>(Uploads.QueryReading().StagingSize) * 1.0e-6);
        Passed = Uploads.QueryReading().StagingSize <= 2ull * 1024ull * 1024ull && Passed;
    }
    std::printf("%s: %ux%u image %s\n", Mode.c_str(), Image.WidthPx, Image.HeightPx, Passed ? "correct" : "wrong");
    return Passed;
}

} // namespace

int main(int ArgumentCount, char** Arguments)
{
    const std::string Mode = (ArgumentCount > 2) ? Arguments[1] : "";
    if (Mode != "image" && Mode != "large" && Mode != "held" && Mode != "refused" && Mode != "retired" && Mode != "ownership" && Mode != "blocks")
    {
        std::printf("usage: UploadPathCheck image|large|held|refused|retired|ownership|blocks <repository>\n");
        return 2;
    }
    VulkanInterchange Device {};
    std::string       Diagnostic {};
    if (!Device.InitializeInterchange(Arguments[2], &Diagnostic))
    {
        std::printf("no Vulkan device: %s\n", Diagnostic.c_str());
        return 2;
    }
    std::printf("adapter: %s (%s)\n", std::string(Device.QueryAdapterName()).c_str(), Device.QueryHardwareAccelerated() ? "hardware" : "software");
    if (!QueryValidationLayer())
    {
        std::printf("VK_LAYER_KHRONOS_validation is not installed\n");
        Device.TeardownInterchange();
        return 2;
    }
    // A block holds 1 MiB; the large image needs 4 MiB in a row
    const uint32_t       Edge  = (Mode == "large") ? 512u : 96u; // [px]
    const uint64_t       Size  = static_cast<uint64_t>(Edge) * Edge * 16ull; // [B]
    DeviceImageResource  Image = Device.AllocateImage2D(Edge, Edge, VK_FORMAT_R32G32B32A32_SFLOAT, VK_IMAGE_USAGE_SAMPLED_BIT | VK_IMAGE_USAGE_TRANSFER_SRC_BIT | VK_IMAGE_USAGE_TRANSFER_DST_BIT, VK_IMAGE_ASPECT_COLOR_BIT);
    DeviceBufferResource Host  = Device.AllocateBuffer(Size, VK_BUFFER_USAGE_TRANSFER_DST_BIT, VK_MEMORY_PROPERTY_HOST_VISIBLE_BIT | VK_MEMORY_PROPERTY_HOST_COHERENT_BIT);
    if (Image.ImageHandle == VK_NULL_HANDLE || Host.HostAddress == nullptr)
    {
        std::printf("the test resources could not be allocated\n");
        Device.ReleaseBuffer(Host);
        Device.ReleaseImage2D(Image);
        Device.TeardownInterchange();
        return 2;
    }
    DriverAllocate   = vkAllocateMemory;
    DriverSubmit     = vkQueueSubmit;
    vkAllocateMemory = &RefuseAllocation;
    vkQueueSubmit    = &RefuseSubmission;
    DriverWaitIdle   = vkQueueWaitIdle;
    vkQueueWaitIdle  = &CountIdleWait;
    bool Passed = false;
    {
        DeviceUploadSequence Uploads {};
        Uploads.Initialize(Device, 1024ull * 1024ull, 4ull * 1024ull * 1024ull);
        std::printf("separate transfer queue: %s\n", Uploads.QuerySeparateQueue() ? "yes" : "no");
        Passed = RunCheck(Mode, Device, Uploads, Image, Host);
        Uploads.Teardown();
    }
    vkAllocateMemory = DriverAllocate;
    vkQueueSubmit    = DriverSubmit;
    vkQueueWaitIdle  = DriverWaitIdle;
    Device.ReleaseBuffer(Host);
    Device.ReleaseImage2D(Image);
    Device.TeardownInterchange();
    return Passed ? 0 : 1;
}
