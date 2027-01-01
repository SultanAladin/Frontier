/*============================================================================================================================================
                                                       DEVICEUPLOADSEQUENCE.CPP
============================================================================================================================================*/
// Batches buffer copies into one command buffer per tick and hands them to the queue without waiting for the GPU.

#include "Engine/GeometricRaster/Compute/DeviceUploadSequence.h"
#include "Engine/Configuration/HostHardwareProfile.h"

#include <algorithm>
#include <chrono>
#include <cstdio>
#include <cstring>

namespace Frontier::GeometricRaster
{

DeviceUploadSequence::~DeviceUploadSequence()
{
    Teardown();
}

void DeviceUploadSequence::Initialize(VulkanInterchange& Device, uint64_t BlockSize, uint64_t StagingLimit)
{
    Teardown();
    BoundDevice   = &Device;
    BlockCapacity = std::max<uint64_t>(BlockSize, 1024ull * 1024ull);
    BlockLimit    = std::max<uint64_t>(StagingLimit / BlockCapacity, BaseBlockCount);
    OpenTransferQueue();
    // Timestamps give the real copy rate, which replaces the nominal PCIe rate in the upload limit
    TimestampValidBits = (TransferQueue != VK_NULL_HANDLE) ? Device.QueryTransferTimestampValidBits() : Device.QueryTimestampValidBits();
    if (TimestampValidBits > 0u)
    {
        VkQueryPoolCreateInfo QueryInfo {};
        QueryInfo.sType      = VK_STRUCTURE_TYPE_QUERY_POOL_CREATE_INFO;
        QueryInfo.queryType  = VK_QUERY_TYPE_TIMESTAMP;
        QueryInfo.queryCount = TimedBatchCount * 2u;
        (void)vkCreateQueryPool(Device.AccessDevice(), &QueryInfo, nullptr, &TimestampQueries);
    } // End if (timestamp support check)
    // A copy engine cannot reset queries, so the main queue does it before the first batch
    TimingEnabled = TimestampQueries != VK_NULL_HANDLE && (TransferQueue == VK_NULL_HANDLE || ResetTimestamps());
    Device.RegisterPreSubmitStep(this, [this]()
    {
        (void)SubmitPending();
        return !QueryPending();
    });
}

void DeviceUploadSequence::Teardown() noexcept
{
    if (BoundDevice == nullptr)
    {
        return;
    } // End if (bound device check)
    if (BoundDevice->Ready())
    {
        AwaitFinished();
        if (QueryPending())
        {
            std::fprintf(stderr, "[DeviceUpload] %zu copies were dropped at teardown because the device refused them\n", PendingCopies.size() + PendingImages.size() + HeldCopies.size() + HeldImages.size() + UnownedBatch.OwnerRanges.size() + UnownedBatch.OwnerImages.size());
        } // End if (refused copies check)
        if (QueryUnowned())
        {
            AwaitUnowned();
            ReleaseBatch(UnownedBatch);
        } // End if (waiting ownership check)
        for (StagingBlock& Block : Blocks)
        {
            BoundDevice->ReleaseBuffer(Block.Buffer);
        }
        if (TimestampQueries != VK_NULL_HANDLE)
        {
            vkDestroyQueryPool(BoundDevice->AccessDevice(), TimestampQueries, nullptr);
        } // End if (query allocation check)
        CloseTransferQueue();
    } // End if (device ready check)
    BoundDevice->RemovePreSubmitStep(this);
    TimestampQueries = VK_NULL_HANDLE;
    TimingEnabled    = false;
    TransferQueue    = VK_NULL_HANDLE;
    PendingSize      = 0ull;
    PendingCopies.clear();
    HeldCopies.clear();
    PendingImages.clear();
    HeldImages.clear();
    Blocks.clear();
    Batches.clear();
    UnownedBatch = {};
    BoundDevice  = nullptr;
}

void DeviceUploadSequence::OpenTransferQueue()
{
    const uint32_t Family = BoundDevice->QueryTransferQueueOrdinal(); // [-]
    // Without a separate family the copies stay on the main queue
    if (Family == UINT32_MAX)
    {
        return;
    } // End if (separate family check)
    const VkDevice Device = BoundDevice->AccessDevice();
    VkCommandPoolCreateInfo AllocatorInfo {};
    AllocatorInfo.sType            = VK_STRUCTURE_TYPE_COMMAND_POOL_CREATE_INFO;
    AllocatorInfo.flags            = VK_COMMAND_POOL_CREATE_TRANSIENT_BIT;
    AllocatorInfo.queueFamilyIndex = Family;
    VkSemaphoreTypeCreateInfo TypeInfo {};
    TypeInfo.sType         = VK_STRUCTURE_TYPE_SEMAPHORE_TYPE_CREATE_INFO;
    TypeInfo.semaphoreType = VK_SEMAPHORE_TYPE_TIMELINE;
    VkSemaphoreCreateInfo TimelineInfo {};
    TimelineInfo.sType = VK_STRUCTURE_TYPE_SEMAPHORE_CREATE_INFO;
    TimelineInfo.pNext = &TypeInfo;
    if (vkCreateCommandPool(Device, &AllocatorInfo, nullptr, &TransferCommandAllocator) != VK_SUCCESS ||
        vkCreateSemaphore(Device, &TimelineInfo, nullptr, &TransferTimeline) != VK_SUCCESS)
    {
        CloseTransferQueue();
        return;
    } // End if (allocation check)
    NextTransferTick = 1ull;
    vkGetDeviceQueue(Device, Family, 0u, &TransferQueue);
}

void DeviceUploadSequence::CloseTransferQueue() noexcept
{
    const VkDevice Device = BoundDevice->AccessDevice();
    if (TransferQueue != VK_NULL_HANDLE)
    {
        (void)vkQueueWaitIdle(TransferQueue);
    } // End if (open queue check)
    vkDestroySemaphore(Device, TransferTimeline, nullptr);
    vkDestroyCommandPool(Device, TransferCommandAllocator, nullptr);
    TransferQueue            = VK_NULL_HANDLE;
    TransferTimeline         = VK_NULL_HANDLE;
    TransferCommandAllocator = VK_NULL_HANDLE;
}

bool DeviceUploadSequence::ResetTimestamps()
{
    RunningBatch Batch {};
    Batch.OwnerCommands = BoundDevice->BeginSingleTimeCommands();
    if (Batch.OwnerCommands == VK_NULL_HANDLE)
    {
        return false;
    } // End if (allocation check)
    vkCmdResetQueryPool(Batch.OwnerCommands, TimestampQueries, 0u, TimedBatchCount * 2u);
    Batch.TimelineSignal = BoundDevice->DispatchCommandBufferAsync(Batch.OwnerCommands);
    if (Batch.TimelineSignal == 0ull)
    {
        BoundDevice->FreeCommandBuffer(Batch.OwnerCommands);
        return false;
    } // End if (submission check)
    Batches.push_back(Batch);
    return true;
}

VkCommandBuffer DeviceUploadSequence::BeginTransferCommands() const
{
    VkCommandBufferAllocateInfo AllocSpec {};
    AllocSpec.sType              = VK_STRUCTURE_TYPE_COMMAND_BUFFER_ALLOCATE_INFO;
    AllocSpec.commandPool        = TransferCommandAllocator;
    AllocSpec.level              = VK_COMMAND_BUFFER_LEVEL_PRIMARY;
    AllocSpec.commandBufferCount = 1u;
    VkCommandBuffer Commands = VK_NULL_HANDLE;
    if (vkAllocateCommandBuffers(BoundDevice->AccessDevice(), &AllocSpec, &Commands) != VK_SUCCESS)
    {
        return VK_NULL_HANDLE;
    } // End if (allocation check)
    VkCommandBufferBeginInfo BeginSpec {};
    BeginSpec.sType = VK_STRUCTURE_TYPE_COMMAND_BUFFER_BEGIN_INFO;
    BeginSpec.flags = VK_COMMAND_BUFFER_USAGE_ONE_TIME_SUBMIT_BIT;
    if (vkBeginCommandBuffer(Commands, &BeginSpec) != VK_SUCCESS)
    {
        vkFreeCommandBuffers(BoundDevice->AccessDevice(), TransferCommandAllocator, 1u, &Commands);
        return VK_NULL_HANDLE;
    } // End if (recording check)
    return Commands;
}

std::vector<VkBufferMemoryBarrier> DeviceUploadSequence::MergeTargetRanges(bool& OutOverlap) const
{
    std::vector<VkBufferMemoryBarrier> Ranges {};
    Ranges.reserve(PendingCopies.size());
    for (const WaitingCopy& Copy : PendingCopies)
    {
        VkBufferMemoryBarrier Range {};
        Range.sType               = VK_STRUCTURE_TYPE_BUFFER_MEMORY_BARRIER;
        Range.srcQueueFamilyIndex = BoundDevice->QueryTransferQueueOrdinal();
        Range.dstQueueFamilyIndex = BoundDevice->QueryQueueOrdinal();
        Range.buffer              = Copy.Target;
        Range.offset              = Copy.Region.dstOffset;
        Range.size                = Copy.Region.size;
        Ranges.push_back(Range);
    }
    std::sort(Ranges.begin(), Ranges.end(), [](const VkBufferMemoryBarrier& First, const VkBufferMemoryBarrier& Second)
    {
        return (First.buffer != Second.buffer) ? std::less<VkBuffer> {}(First.buffer, Second.buffer) : (First.offset < Second.offset);
    });
    if (Ranges.empty())
    {
        return Ranges;
    } // End if (image copies only check)
    std::size_t Kept = 0u; // [-]
    for (std::size_t Index = 1u; Index < Ranges.size(); ++Index)
    {
        const VkBufferMemoryBarrier Next    = Ranges[Index];
        VkBufferMemoryBarrier&      Last    = Ranges[Kept];
        const VkDeviceSize          LastEnd = Last.offset + Last.size; // [B]
        if (Next.buffer == Last.buffer && Next.offset <= LastEnd)
        {
            OutOverlap = OutOverlap || Next.offset < LastEnd;
            Last.size  = std::max<VkDeviceSize>(LastEnd, Next.offset + Next.size) - Last.offset;
            continue;
        } // End if (touching ranges check)
        ++Kept;
        Ranges[Kept] = Next;
    }
    Ranges.resize(Kept + 1u);
    return Ranges;
}

std::vector<VkImageMemoryBarrier> DeviceUploadSequence::DescribeImages() const
{
    std::vector<VkImageMemoryBarrier> Images(PendingImages.size());
    for (std::size_t Index = 0u; Index < Images.size(); ++Index)
    {
        // The copy replaces every texel, so the old contents are dropped and need no ownership transfer
        VkImageMemoryBarrier& Image = Images[Index];
        Image.sType               = VK_STRUCTURE_TYPE_IMAGE_MEMORY_BARRIER;
        Image.dstAccessMask       = VK_ACCESS_TRANSFER_WRITE_BIT;
        Image.oldLayout           = VK_IMAGE_LAYOUT_UNDEFINED;
        Image.newLayout           = VK_IMAGE_LAYOUT_TRANSFER_DST_OPTIMAL;
        Image.srcQueueFamilyIndex = VK_QUEUE_FAMILY_IGNORED;
        Image.dstQueueFamilyIndex = VK_QUEUE_FAMILY_IGNORED;
        Image.image               = PendingImages[Index].Target.Image;
        Image.subresourceRange    = { VK_IMAGE_ASPECT_COLOR_BIT, 0u, 1u, 0u, 1u };
    }
    return Images;
}

bool DeviceUploadSequence::RecordBatch(RunningBatch& Batch)
{
    const bool Separate = TransferQueue != VK_NULL_HANDLE; // [-]
    Batch.CommandBuffer = Separate ? BeginTransferCommands() : BoundDevice->BeginSingleTimeCommands();
    if (Batch.CommandBuffer == VK_NULL_HANDLE)
    {
        return false;
    } // End if (allocation check)
    if (Batch.Timed && !Separate)
    {
        vkCmdResetQueryPool(Batch.CommandBuffer, TimestampQueries, Batch.QueryBase, 2u);
    } // End if (main queue timing check)
    if (Batch.Timed)
    {
        vkCmdWriteTimestamp(Batch.CommandBuffer, VK_PIPELINE_STAGE_ALL_COMMANDS_BIT, TimestampQueries, Batch.QueryBase);
    } // End if (timed copy check)
    // Ticks already on the queue keep reading the old contents until they finish
    VkMemoryBarrier Before {};
    Before.sType         = VK_STRUCTURE_TYPE_MEMORY_BARRIER;
    Before.srcAccessMask = VK_ACCESS_MEMORY_READ_BIT | VK_ACCESS_MEMORY_WRITE_BIT;
    Before.dstAccessMask = VK_ACCESS_TRANSFER_WRITE_BIT;
    std::vector<VkImageMemoryBarrier> Images     = DescribeImages();
    const uint32_t                    ImageCount = static_cast<uint32_t>(Images.size()); // [-]
    vkCmdPipelineBarrier(Batch.CommandBuffer, VK_PIPELINE_STAGE_ALL_COMMANDS_BIT, VK_PIPELINE_STAGE_TRANSFER_BIT, 0u, 1u, &Before, 0u, nullptr, ImageCount, Images.data());
    bool Overlap = false; // [-]
    std::vector<VkBufferMemoryBarrier> Ranges = MergeTargetRanges(Overlap);
    VkMemoryBarrier Between {};
    Between.sType         = VK_STRUCTURE_TYPE_MEMORY_BARRIER;
    Between.srcAccessMask = VK_ACCESS_TRANSFER_WRITE_BIT;
    Between.dstAccessMask = VK_ACCESS_TRANSFER_WRITE_BIT;
    for (const WaitingCopy& Copy : PendingCopies)
    {
        // The later of two copies to the same bytes has to win
        if (Overlap)
        {
            vkCmdPipelineBarrier(Batch.CommandBuffer, VK_PIPELINE_STAGE_TRANSFER_BIT, VK_PIPELINE_STAGE_TRANSFER_BIT, 0u, 1u, &Between, 0u, nullptr, 0u, nullptr);
        } // End if (overlapping copies check)
        vkCmdCopyBuffer(Batch.CommandBuffer, Copy.Source, Copy.Target, 1u, &Copy.Region);
    }
    for (std::size_t Index = 0u; Index < PendingImages.size(); ++Index)
    {
        const WaitingImage& Copy = PendingImages[Index];
        VkBufferImageCopy Region {};
        Region.bufferOffset     = Copy.SourceOffset;
        Region.imageSubresource = { VK_IMAGE_ASPECT_COLOR_BIT, 0u, 0u, 1u };
        Region.imageExtent      = { Copy.Target.Extent.width, Copy.Target.Extent.height, 1u };
        vkCmdCopyBufferToImage(Batch.CommandBuffer, Copy.Source, Copy.Target.Image, VK_IMAGE_LAYOUT_TRANSFER_DST_OPTIMAL, 1u, &Region);
        // Readers find the image in the layout they expect; on the transfer queue this barrier also releases it
        VkImageMemoryBarrier& Image = Images[Index];
        Image.srcAccessMask       = VK_ACCESS_TRANSFER_WRITE_BIT;
        Image.dstAccessMask       = Separate ? 0u : (VK_ACCESS_MEMORY_READ_BIT | VK_ACCESS_MEMORY_WRITE_BIT);
        Image.oldLayout           = VK_IMAGE_LAYOUT_TRANSFER_DST_OPTIMAL;
        Image.newLayout           = Copy.Target.FinalLayout;
        Image.srcQueueFamilyIndex = Separate ? BoundDevice->QueryTransferQueueOrdinal() : VK_QUEUE_FAMILY_IGNORED;
        Image.dstQueueFamilyIndex = Separate ? BoundDevice->QueryQueueOrdinal() : VK_QUEUE_FAMILY_IGNORED;
    }
    if (Separate)
    {
        const uint32_t RangeCount = static_cast<uint32_t>(Ranges.size()); // [-]
        for (VkBufferMemoryBarrier& Range : Ranges)
        {
            Range.srcAccessMask = VK_ACCESS_TRANSFER_WRITE_BIT;
            Range.dstAccessMask = 0u;
        }
        vkCmdPipelineBarrier(Batch.CommandBuffer, VK_PIPELINE_STAGE_TRANSFER_BIT, VK_PIPELINE_STAGE_BOTTOM_OF_PIPE_BIT, 0u, 0u, nullptr, RangeCount, Ranges.data(), ImageCount, Images.data());
        Batch.OwnerRanges = std::move(Ranges);
        Batch.OwnerImages = std::move(Images);
    }
    else
    {
        VkMemoryBarrier After {};
        After.sType         = VK_STRUCTURE_TYPE_MEMORY_BARRIER;
        After.srcAccessMask = VK_ACCESS_TRANSFER_WRITE_BIT;
        After.dstAccessMask = VK_ACCESS_MEMORY_READ_BIT | VK_ACCESS_MEMORY_WRITE_BIT;
        vkCmdPipelineBarrier(Batch.CommandBuffer, VK_PIPELINE_STAGE_TRANSFER_BIT, VK_PIPELINE_STAGE_ALL_COMMANDS_BIT, 0u, 1u, &After, 0u, nullptr, ImageCount, Images.data());
    } // End if (separate queue check)
    if (Batch.Timed)
    {
        vkCmdWriteTimestamp(Batch.CommandBuffer, VK_PIPELINE_STAGE_TRANSFER_BIT, TimestampQueries, Batch.QueryBase + 1u);
    } // End if (timed copy check)
    const bool CopiesEnded = vkEndCommandBuffer(Batch.CommandBuffer) == VK_SUCCESS; // [-]
    return CopiesEnded && (!Separate || RecordOwnership(Batch));
}

bool DeviceUploadSequence::RecordOwnership(RunningBatch& Batch) const
{
    Batch.OwnerCommands = BoundDevice->BeginSingleTimeCommands();
    if (Batch.OwnerCommands == VK_NULL_HANDLE)
    {
        return false;
    } // End if (allocation check)
    for (VkBufferMemoryBarrier& Range : Batch.OwnerRanges)
    {
        Range.srcAccessMask = 0u;
        Range.dstAccessMask = VK_ACCESS_MEMORY_READ_BIT | VK_ACCESS_MEMORY_WRITE_BIT;
    }
    for (VkImageMemoryBarrier& Image : Batch.OwnerImages)
    {
        Image.srcAccessMask = 0u;
        Image.dstAccessMask = VK_ACCESS_MEMORY_READ_BIT | VK_ACCESS_MEMORY_WRITE_BIT;
    }
    vkCmdPipelineBarrier(Batch.OwnerCommands, VK_PIPELINE_STAGE_ALL_COMMANDS_BIT, VK_PIPELINE_STAGE_ALL_COMMANDS_BIT, 0u, 0u, nullptr,
                         static_cast<uint32_t>(Batch.OwnerRanges.size()), Batch.OwnerRanges.data(), static_cast<uint32_t>(Batch.OwnerImages.size()), Batch.OwnerImages.data());
    if (Batch.Timed)
    {
        vkCmdResetQueryPool(Batch.OwnerCommands, TimestampQueries, (Batch.QueryBase + 2u) % (TimedBatchCount * 2u), 2u);
    } // End if (next timestamps check)
    return vkEndCommandBuffer(Batch.OwnerCommands) == VK_SUCCESS;
}

bool DeviceUploadSequence::SubmitBatch(RunningBatch& Batch)
{
    if (TransferQueue == VK_NULL_HANDLE)
    {
        Batch.TimelineSignal = BoundDevice->DispatchRecordedCommandBuffer(Batch.CommandBuffer, VK_NULL_HANDLE, 0ull);
        return Batch.TimelineSignal != 0ull;
    } // End if (main queue check)
    // The copies wait for the work already on the main queue, and the main queue waits for the copies
    const uint64_t             WaitTick      = BoundDevice->QueryCurrentTimelineTick(); // [-]
    const VkSemaphore          MainTimeline  = BoundDevice->AccessTimelineSemaphore();
    const VkPipelineStageFlags WaitStage     = VK_PIPELINE_STAGE_ALL_COMMANDS_BIT;
    VkTimelineSemaphoreSubmitInfo TickInfo {};
    TickInfo.sType                     = VK_STRUCTURE_TYPE_TIMELINE_SEMAPHORE_SUBMIT_INFO;
    TickInfo.waitSemaphoreValueCount   = (WaitTick > 0ull) ? 1u : 0u;
    TickInfo.pWaitSemaphoreValues      = &WaitTick;
    TickInfo.signalSemaphoreValueCount = 1u;
    TickInfo.pSignalSemaphoreValues    = &NextTransferTick;
    VkSubmitInfo CopyDispatch {};
    CopyDispatch.sType                = VK_STRUCTURE_TYPE_SUBMIT_INFO;
    CopyDispatch.pNext                = &TickInfo;
    CopyDispatch.waitSemaphoreCount   = (WaitTick > 0ull) ? 1u : 0u;
    CopyDispatch.pWaitSemaphores      = &MainTimeline;
    CopyDispatch.pWaitDstStageMask    = &WaitStage;
    CopyDispatch.commandBufferCount   = 1u;
    CopyDispatch.pCommandBuffers      = &Batch.CommandBuffer;
    CopyDispatch.signalSemaphoreCount = 1u;
    CopyDispatch.pSignalSemaphores    = &TransferTimeline;
    const VkResult Status = vkQueueSubmit(TransferQueue, 1u, &CopyDispatch, VK_NULL_HANDLE);
    BoundDevice->NotifySubmitResult(Status);
    if (Status != VK_SUCCESS)
    {
        return false;
    } // End if (copy submission check)
    // The copies run from here on. When the main queue refuses its half, only that half is submitted again
    Batch.TransferTick   = NextTransferTick++;
    Batch.TimelineSignal = BoundDevice->DispatchRecordedCommandBuffer(Batch.OwnerCommands, TransferTimeline, Batch.TransferTick);
    return true;
}

uint64_t DeviceUploadSequence::SubmitUnowned()
{
    // A discarded target left the half without commands
    if (UnownedBatch.OwnerCommands == VK_NULL_HANDLE && !RecordOwnership(UnownedBatch))
    {
        BoundDevice->FreeCommandBuffer(UnownedBatch.OwnerCommands);
        UnownedBatch.OwnerCommands = VK_NULL_HANDLE;
        return 0ull;
    } // End if (recording check)
    const uint64_t Signal = BoundDevice->DispatchRecordedCommandBuffer(UnownedBatch.OwnerCommands, TransferTimeline, UnownedBatch.TransferTick); // [-]
    if (Signal == 0ull)
    {
        return 0ull;
    } // End if (ownership submission check)
    UnownedBatch.TimelineSignal = Signal;
    for (StagingBlock& Block : Blocks)
    {
        Block.TimelineSignal = (Block.TimelineSignal == UnownedSignal) ? Signal : Block.TimelineSignal;
    }
    KeepBatch(std::move(UnownedBatch));
    UnownedBatch = {};
    return Signal;
}

void DeviceUploadSequence::KeepBatch(RunningBatch&& Batch)
{
    Batch.OwnerRanges = {};
    Batch.OwnerImages = {};
    Batches.push_back(std::move(Batch));
    Reading.SubmitCount += 1u;
}

void DeviceUploadSequence::AwaitUnowned() const noexcept
{
    // Only the release of a target or a teardown reaches this wait
    (void)vkQueueWaitIdle(TransferQueue);
}

void DeviceUploadSequence::ReportRefusal(std::size_t CopyCount)
{
    Reading.RefusedCount += 1u;
    if (Reading.RefusedCount % 60u == 1u)
    {
        std::fprintf(stderr, "[DeviceUpload] the queue refused %zu copies (%u refusals so far); they are kept and submitted again\n", CopyCount, Reading.RefusedCount);
    } // End if (report interval check)
}

void DeviceUploadSequence::ReleaseBatch(const RunningBatch& Batch) const noexcept
{
    if (TransferQueue != VK_NULL_HANDLE && Batch.CommandBuffer != VK_NULL_HANDLE)
    {
        vkFreeCommandBuffers(BoundDevice->AccessDevice(), TransferCommandAllocator, 1u, &Batch.CommandBuffer);
    }
    else
    {
        BoundDevice->FreeCommandBuffer(Batch.CommandBuffer);
    } // End if (separate queue check)
    BoundDevice->FreeCommandBuffer(Batch.OwnerCommands);
}

DeviceUploadSequence::StagingBlock* DeviceUploadSequence::AcquireBlock(uint64_t NeededSize)
{
    // The block being filled goes first
    for (StagingBlock& Block : Blocks)
    {
        if (Block.Recorded && Block.WriteOffset + NeededSize <= Block.Buffer.ByteCapacity)
        {
            return &Block;
        } // End if (free bytes check)
    }
    for (int Attempt = 0; Attempt < 2; ++Attempt)
    {
        for (StagingBlock& Block : Blocks)
        {
            if (!Block.Recorded && Block.Buffer.ByteCapacity >= NeededSize && BoundDevice->QueryTimelineReached(Block.TimelineSignal))
            {
                Block.WriteOffset    = 0ull;
                Block.TimelineSignal = 0ull;
                Block.Recorded       = true;
                return &Block;
            } // End if (finished block check)
        }
        // An image larger than a block gets one of its own, so it never waits for a block that cannot hold it
        if (Blocks.size() < BlockLimit || NeededSize > BlockCapacity)
        {
            StagingBlock Added {};
            Added.Buffer = BoundDevice->AllocateBuffer(std::max<uint64_t>(BlockCapacity, NeededSize), VK_BUFFER_USAGE_TRANSFER_SRC_BIT, VK_MEMORY_PROPERTY_HOST_VISIBLE_BIT | VK_MEMORY_PROPERTY_HOST_COHERENT_BIT);
            if (Added.Buffer.HostAddress != nullptr)
            {
                Added.Recorded = true;
                Blocks.push_back(Added);
                return &Blocks.back();
            } // End if (allocation check)
            BoundDevice->ReleaseBuffer(Added.Buffer);
            // The blocks that exist are used again before the bytes have to stay on the host
            if (Blocks.empty())
            {
                return nullptr;
            } // End if (usable blocks check)
        } // End if (staging limit check)
        // Callers reach this wait when they push more than the staging limit in one tick, or when no further block fits in memory
        const auto WaitStart = std::chrono::steady_clock::now();
        (void)SubmitFilled();
        // A refused batch keeps its blocks, so there is nothing to wait for
        if (QueryFilled() || QueryUnowned())
        {
            return nullptr;
        } // End if (refused batch check)
        uint64_t Oldest = UINT64_MAX; // [-]
        for (const StagingBlock& Block : Blocks)
        {
            Oldest = std::min<uint64_t>(Oldest, Block.TimelineSignal);
        }
        (void)BoundDevice->AwaitTimelineTick(Oldest, 60000000000ull);
        Reading.WaitCount += 1u;
        Reading.WaitDuration += std::chrono::duration<double, std::milli>(std::chrono::steady_clock::now() - WaitStart).count();
    }
    return nullptr;
}

bool DeviceUploadSequence::EnqueueCopy(VkBuffer Target, uint64_t TargetOffset, const void* Source, uint64_t ByteCount)
{
    if (BoundDevice == nullptr || Target == VK_NULL_HANDLE || Source == nullptr)
    {
        return false;
    } // End if (usable request check)
    const auto* SourceBytes = static_cast<const uint8_t*>(Source);
    // Held copies go first, so a later copy to the same bytes still wins
    const uint64_t Filled = FillHeldCopies() ? FillBlocks(Target, TargetOffset, SourceBytes, ByteCount) : 0ull; // [B]
    if (Filled < ByteCount)
    {
        HeldCopies.push_back({ Target, TargetOffset + Filled, std::vector<uint8_t>(SourceBytes + Filled, SourceBytes + ByteCount), 0ull });
        Reading.HeldCount += 1u;
        if (Reading.HeldCount % 60u == 1u)
        {
            std::fprintf(stderr, "[DeviceUpload] no staging memory for %llu bytes (%u copies held so far); they stay on the host and are copied at the next submission\n", static_cast<unsigned long long>(ByteCount - Filled), Reading.HeldCount);
        } // End if (report interval check)
    } // End if (full staging check)
    return true;
}

bool DeviceUploadSequence::EnqueueImageCopy(VkImage Target, VkExtent2D Extent, VkImageLayout FinalLayout, const void* Source, uint64_t ByteCount)
{
    if (BoundDevice == nullptr || Target == VK_NULL_HANDLE || Source == nullptr || ByteCount == 0ull || Extent.width == 0u || Extent.height == 0u)
    {
        return false;
    } // End if (usable request check)
    // The new contents replace the whole image, so an earlier copy that still waits is not needed
    DropWaitingImages(Target);
    const auto* SourceBytes = static_cast<const uint8_t*>(Source);
    if (!FillImage({ Target, Extent, FinalLayout }, SourceBytes, ByteCount))
    {
        HeldImages.push_back({ { Target, Extent, FinalLayout }, std::vector<uint8_t>(SourceBytes, SourceBytes + ByteCount) });
        Reading.HeldCount += 1u;
        if (Reading.HeldCount % 60u == 1u)
        {
            std::fprintf(stderr, "[DeviceUpload] no staging memory for an image of %llu bytes (%u copies held so far); it stays on the host and is copied at the next submission\n", static_cast<unsigned long long>(ByteCount), Reading.HeldCount);
        } // End if (report interval check)
    } // End if (full staging check)
    return true;
}

void DeviceUploadSequence::DiscardBufferCopies(VkBuffer Target) noexcept
{
    std::erase_if(PendingCopies, [this, Target](const WaitingCopy& Copy)
    {
        PendingSize -= (Copy.Target == Target) ? Copy.Region.size : 0ull;
        return Copy.Target == Target;
    });
    std::erase_if(HeldCopies, [Target](const HeldCopy& Copy) { return Copy.Target == Target; });
    if (std::erase_if(UnownedBatch.OwnerRanges, [Target](const VkBufferMemoryBarrier& Range) { return Range.buffer == Target; }) > 0u)
    {
        ForgetUnownedCommands();
    } // End if (unowned target check)
}

void DeviceUploadSequence::DiscardImageCopies(VkImage Target) noexcept
{
    DropWaitingImages(Target);
    if (std::erase_if(UnownedBatch.OwnerImages, [Target](const VkImageMemoryBarrier& Image) { return Image.image == Target; }) > 0u)
    {
        ForgetUnownedCommands();
    } // End if (unowned target check)
}

void DeviceUploadSequence::ForgetUnownedCommands() noexcept
{
    // The caller releases the target, so its copy has to end first and no later command may name it
    AwaitUnowned();
    BoundDevice->FreeCommandBuffer(UnownedBatch.OwnerCommands);
    UnownedBatch.OwnerCommands = VK_NULL_HANDLE;
}

void DeviceUploadSequence::DropWaitingImages(VkImage Target) noexcept
{
    std::erase_if(PendingImages, [this, Target](const WaitingImage& Copy)
    {
        PendingSize -= (Copy.Target.Image == Target) ? Copy.ByteCount : 0ull;
        return Copy.Target.Image == Target;
    });
    std::erase_if(HeldImages, [Target](const HeldImage& Copy) { return Copy.Target.Image == Target; });
}

bool DeviceUploadSequence::FillImage(const ImageTarget& Target, const uint8_t* Source, uint64_t ByteCount)
{
    // A copy engine may only take whole images, so the bytes of one image stay together
    StagingBlock* Block = AcquireBlock(ByteCount);
    if (Block == nullptr)
    {
        return false;
    } // End if (staging check)
    std::memcpy(static_cast<uint8_t*>(Block->Buffer.HostAddress) + Block->WriteOffset, Source, static_cast<std::size_t>(ByteCount));
    PendingImages.push_back({ Block->Buffer.BufferHandle, Block->WriteOffset, ByteCount, Target });
    Block->WriteOffset = std::min<uint64_t>(Block->Buffer.ByteCapacity, (Block->WriteOffset + ByteCount + 15ull) & ~15ull);
    PendingSize += ByteCount;
    Reading.CopiedSize += ByteCount;
    Reading.CopyCount += 1u;
    return true;
}

uint64_t DeviceUploadSequence::FillBlocks(VkBuffer Target, uint64_t TargetOffset, const uint8_t* Source, uint64_t ByteCount)
{
    uint64_t Finished = 0ull; // [B]
    while (Finished < ByteCount)
    {
        StagingBlock* Block = AcquireBlock(1ull);
        if (Block == nullptr)
        {
            break;
        } // End if (staging check)
        const uint64_t PartSize = std::min<uint64_t>(ByteCount - Finished, Block->Buffer.ByteCapacity - Block->WriteOffset); // [B]
        std::memcpy(static_cast<uint8_t*>(Block->Buffer.HostAddress) + Block->WriteOffset, Source + Finished, static_cast<std::size_t>(PartSize));
        PendingCopies.push_back({ Block->Buffer.BufferHandle, Target, { Block->WriteOffset, TargetOffset + Finished, PartSize } });
        Block->WriteOffset = std::min<uint64_t>(Block->Buffer.ByteCapacity, (Block->WriteOffset + PartSize + 15ull) & ~15ull);
        Finished += PartSize;
        PendingSize += PartSize;
        Reading.CopiedSize += PartSize;
        Reading.CopyCount += 1u;
    }
    return Finished;
}

bool DeviceUploadSequence::FillHeldCopies()
{
    std::size_t Moved = 0u; // [-]
    for (HeldCopy& Held : HeldCopies)
    {
        const uint64_t Missing = Held.Bytes.size() - Held.FilledSize; // [B]
        const uint64_t Filled  = FillBlocks(Held.Target, Held.TargetOffset + Held.FilledSize, Held.Bytes.data() + Held.FilledSize, Missing); // [B]
        Held.FilledSize += Filled;
        if (Filled < Missing)
        {
            break;
        } // End if (full staging check)
        ++Moved;
    }
    HeldCopies.erase(HeldCopies.begin(), HeldCopies.begin() + static_cast<std::ptrdiff_t>(Moved));
    std::size_t MovedImages = 0u; // [-]
    while (MovedImages < HeldImages.size() && FillImage(HeldImages[MovedImages].Target, HeldImages[MovedImages].Bytes.data(), HeldImages[MovedImages].Bytes.size()))
    {
        ++MovedImages;
    }
    HeldImages.erase(HeldImages.begin(), HeldImages.begin() + static_cast<std::ptrdiff_t>(MovedImages));
    return HeldCopies.empty();
}

uint64_t DeviceUploadSequence::SubmitPending()
{
    (void)FillHeldCopies();
    return SubmitFilled();
}

uint64_t DeviceUploadSequence::SubmitFilled()
{
    if (BoundDevice == nullptr)
    {
        return 0ull;
    } // End if (bound device check)
    uint64_t OwnedSignal = 0ull; // [-]
    if (QueryUnowned())
    {
        OwnedSignal = SubmitUnowned();
        // Later copies may overwrite the same bytes, so they wait until the main queue owns the earlier ones
        if (OwnedSignal == 0ull)
        {
            ReportRefusal(UnownedBatch.OwnerRanges.size() + UnownedBatch.OwnerImages.size());
            return 0ull;
        } // End if (refused ownership check)
    } // End if (waiting ownership check)
    if (!QueryFilled())
    {
        // Every copy of these blocks was discarded, so no batch will ever free them
        for (StagingBlock& Block : Blocks)
        {
            Block.TimelineSignal = Block.Recorded ? 0ull : Block.TimelineSignal;
            Block.Recorded       = false;
        }
        return OwnedSignal;
    } // End if (waiting copies check)
    RunningBatch Batch {};
    Batch.CopiedSize = PendingSize;
    Batch.QueryBase  = (TimedBatchCursor % TimedBatchCount) * 2u;
    Batch.Timed      = TimingEnabled;
    // The copies stay in the list until the queue has taken them, so a refused batch is recorded again at the next submission
    if (!RecordBatch(Batch) || !SubmitBatch(Batch))
    {
        ReleaseBatch(Batch);
        ReportRefusal(PendingCopies.size() + PendingImages.size());
        return 0ull;
    } // End if (refused batch check)
    const bool Owned = Batch.TimelineSignal != 0ull; // [-]
    if (!Owned)
    {
        ReportRefusal(PendingCopies.size() + PendingImages.size());
    } // End if (refused ownership check)
    if (Batch.Timed)
    {
        // An older batch whose timestamps were just reset would otherwise read the wrong duration
        const uint32_t ResetBase = (TransferQueue != VK_NULL_HANDLE) ? ((TimedBatchCursor + 1u) % TimedBatchCount) * 2u : Batch.QueryBase; // [-]
        for (RunningBatch& Running : Batches)
        {
            Running.Timed = Running.Timed && Running.QueryBase != ResetBase;
        }
        ++TimedBatchCursor;
    } // End if (timed copy check)
    PendingCopies.clear();
    PendingImages.clear();
    PendingSize = 0ull;
    for (StagingBlock& Block : Blocks)
    {
        if (Block.Recorded)
        {
            Block.TimelineSignal = Owned ? Batch.TimelineSignal : UnownedSignal;
            Block.Recorded       = false;
        } // End if (used block check)
    }
    if (!Owned)
    {
        UnownedBatch = std::move(Batch);
        return 0ull;
    } // End if (refused ownership check)
    const uint64_t Signal = Batch.TimelineSignal; // [-]
    KeepBatch(std::move(Batch));
    return Signal;
}

void DeviceUploadSequence::RetireFinished() noexcept
{
    if (BoundDevice == nullptr || !BoundDevice->Ready())
    {
        return;
    } // End if (device ready check)
    const uint32_t ValidBits     = TimestampValidBits; // [-]
    const uint64_t TimestampMask = (ValidBits >= 64u) ? ~0ull : ((1ull << ValidBits) - 1ull); // [-]
    std::erase_if(Batches, [&](const RunningBatch& Batch)
    {
        if (!BoundDevice->QueryTimelineReached(Batch.TimelineSignal))
        {
            return false;
        } // End if (running batch check)
        uint64_t Stamps[2u] {};
        if (Batch.Timed && vkGetQueryPoolResults(BoundDevice->AccessDevice(), TimestampQueries, Batch.QueryBase, 2u, sizeof(Stamps), Stamps, sizeof(uint64_t), VK_QUERY_RESULT_64_BIT) == VK_SUCCESS)
        {
            const double Duration = static_cast<double>((Stamps[1] - Stamps[0]) & TimestampMask) * static_cast<double>(BoundDevice->QueryTimestampPeriodNs()) * 1.0e-9; // [s]
            Configuration::HostHardwareProfile::IntakeUploadReading(static_cast<double>(Batch.CopiedSize) * 1.0e-6, Duration);
        } // End if (timing available check)
        ReleaseBatch(Batch);
        return true;
    });
    // A level switch can need many blocks, or one oversized block, for a moment; the memory goes back once the copies are finished
    for (std::size_t Index = Blocks.size(); Index > 0u; --Index)
    {
        StagingBlock& Block  = Blocks[Index - 1u];
        const bool    Excess = Blocks.size() > BaseBlockCount || Block.Buffer.ByteCapacity > BlockCapacity; // [-]
        if (Excess && !Block.Recorded && BoundDevice->QueryTimelineReached(Block.TimelineSignal))
        {
            BoundDevice->ReleaseBuffer(Block.Buffer);
            Blocks.erase(Blocks.begin() + static_cast<std::ptrdiff_t>(Index - 1u));
        } // End if (finished excess check)
    }
}

void DeviceUploadSequence::AwaitFinished() noexcept
{
    if (BoundDevice == nullptr)
    {
        return;
    } // End if (bound device check)
    (void)SubmitPending();
    for (const RunningBatch& Batch : Batches)
    {
        (void)BoundDevice->AwaitTimelineTick(Batch.TimelineSignal, 60000000000ull);
    }
    RetireFinished();
}

DeviceUploadReading DeviceUploadSequence::QueryReading() const noexcept
{
    DeviceUploadReading Result = Reading;
    for (const StagingBlock& Block : Blocks)
    {
        Result.StagingSize += Block.Buffer.ByteCapacity;
    }
    return Result;
}

} // namespace Frontier::GeometricRaster
