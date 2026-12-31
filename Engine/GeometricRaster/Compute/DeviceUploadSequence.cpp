/*============================================================================================================================================
                                                       DEVICEUPLOADSEQUENCE.CPP
============================================================================================================================================*/
// Batches buffer copies into one command buffer per tick and hands them to the queue without waiting for the GPU.

#include "Engine/GeometricRaster/Compute/DeviceUploadSequence.h"
#include "Engine/Configuration/HostHardwareProfile.h"

#include <algorithm>
#include <chrono>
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
    // Timestamps give the real copy rate, which replaces the nominal PCIe rate in the upload limit
    if (Device.QueryTimestampValidBits() > 0u)
    {
        VkQueryPoolCreateInfo QueryInfo {};
        QueryInfo.sType      = VK_STRUCTURE_TYPE_QUERY_POOL_CREATE_INFO;
        QueryInfo.queryType  = VK_QUERY_TYPE_TIMESTAMP;
        QueryInfo.queryCount = TimedBatchCount * 2u;
        (void)vkCreateQueryPool(Device.AccessDevice(), &QueryInfo, nullptr, &TimestampQueries);
    } // End if (timestamp support check)
    Device.RegisterPreSubmitStep(this, [this]() { (void)SubmitPending(); });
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
        for (StagingBlock& Block : Blocks)
        {
            BoundDevice->ReleaseBuffer(Block.Buffer);
        }
        if (TimestampQueries != VK_NULL_HANDLE)
        {
            vkDestroyQueryPool(BoundDevice->AccessDevice(), TimestampQueries, nullptr);
        } // End if (query allocation check)
    } // End if (device ready check)
    BoundDevice->RemovePreSubmitStep(this);
    TimestampQueries = VK_NULL_HANDLE;
    CommandBuffer    = VK_NULL_HANDLE;
    PendingSize      = 0ull;
    Blocks.clear();
    Batches.clear();
    BoundDevice = nullptr;
}

bool DeviceUploadSequence::OpenCommandBuffer()
{
    if (CommandBuffer != VK_NULL_HANDLE)
    {
        return true;
    } // End if (open command buffer check)
    CommandBuffer = BoundDevice->BeginSingleTimeCommands();
    if (CommandBuffer == VK_NULL_HANDLE)
    {
        return false;
    } // End if (allocation check)
    if (TimestampQueries != VK_NULL_HANDLE)
    {
        const uint32_t QueryBase = (TimedBatchCursor % TimedBatchCount) * 2u; // [-]
        vkCmdResetQueryPool(CommandBuffer, TimestampQueries, QueryBase, 2u);
        vkCmdWriteTimestamp(CommandBuffer, VK_PIPELINE_STAGE_ALL_COMMANDS_BIT, TimestampQueries, QueryBase);
    } // End if (timed copy check)
    // Ticks already on the queue keep reading the old contents until they finish
    VkMemoryBarrier Before {};
    Before.sType         = VK_STRUCTURE_TYPE_MEMORY_BARRIER;
    Before.srcAccessMask = VK_ACCESS_MEMORY_READ_BIT | VK_ACCESS_MEMORY_WRITE_BIT;
    Before.dstAccessMask = VK_ACCESS_TRANSFER_WRITE_BIT;
    vkCmdPipelineBarrier(CommandBuffer, VK_PIPELINE_STAGE_ALL_COMMANDS_BIT, VK_PIPELINE_STAGE_TRANSFER_BIT, 0u, 1u, &Before, 0u, nullptr, 0u, nullptr);
    return true;
}

DeviceUploadSequence::StagingBlock* DeviceUploadSequence::AcquireBlock()
{
    // The block being filled goes first
    for (StagingBlock& Block : Blocks)
    {
        if (Block.Recorded && Block.WriteOffset < Block.Buffer.ByteCapacity)
        {
            return &Block;
        } // End if (free bytes check)
    }
    for (int Attempt = 0; Attempt < 2; ++Attempt)
    {
        for (StagingBlock& Block : Blocks)
        {
            if (!Block.Recorded && BoundDevice->QueryTimelineReached(Block.TimelineSignal))
            {
                Block.WriteOffset    = 0ull;
                Block.TimelineSignal = 0ull;
                Block.Recorded       = true;
                return &Block;
            } // End if (finished block check)
        }
        if (Blocks.size() < BlockLimit)
        {
            StagingBlock Added {};
            Added.Buffer = BoundDevice->AllocateBuffer(BlockCapacity, VK_BUFFER_USAGE_TRANSFER_SRC_BIT, VK_MEMORY_PROPERTY_HOST_VISIBLE_BIT | VK_MEMORY_PROPERTY_HOST_COHERENT_BIT);
            if (Added.Buffer.HostAddress == nullptr)
            {
                BoundDevice->ReleaseBuffer(Added.Buffer);
                return nullptr;
            } // End if (allocation check)
            Added.Recorded = true;
            Blocks.push_back(Added);
            return &Blocks.back();
        } // End if (staging limit check)
        // Only callers that push more than the staging limit in one tick reach this wait
        const auto WaitStart = std::chrono::steady_clock::now();
        (void)SubmitPending();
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
    uint64_t    Finished    = 0ull; // [B]
    while (Finished < ByteCount)
    {
        StagingBlock* Block = AcquireBlock();
        if (Block == nullptr || !OpenCommandBuffer())
        {
            return false;
        } // End if (staging check)
        const uint64_t PartSize = std::min<uint64_t>(ByteCount - Finished, Block->Buffer.ByteCapacity - Block->WriteOffset); // [B]
        std::memcpy(static_cast<uint8_t*>(Block->Buffer.HostAddress) + Block->WriteOffset, SourceBytes + Finished, static_cast<std::size_t>(PartSize));
        const VkBufferCopy Region { Block->WriteOffset, TargetOffset + Finished, PartSize };
        vkCmdCopyBuffer(CommandBuffer, Block->Buffer.BufferHandle, Target, 1u, &Region);
        Block->WriteOffset = std::min<uint64_t>(Block->Buffer.ByteCapacity, (Block->WriteOffset + PartSize + 15ull) & ~15ull);
        Finished += PartSize;
        PendingSize += PartSize;
        Reading.CopiedSize += PartSize;
        Reading.CopyCount += 1u;
    }
    return true;
}

uint64_t DeviceUploadSequence::SubmitPending()
{
    if (BoundDevice == nullptr || CommandBuffer == VK_NULL_HANDLE)
    {
        return 0ull;
    } // End if (waiting copies check)
    VkMemoryBarrier After {};
    After.sType         = VK_STRUCTURE_TYPE_MEMORY_BARRIER;
    After.srcAccessMask = VK_ACCESS_TRANSFER_WRITE_BIT;
    After.dstAccessMask = VK_ACCESS_MEMORY_READ_BIT | VK_ACCESS_MEMORY_WRITE_BIT;
    vkCmdPipelineBarrier(CommandBuffer, VK_PIPELINE_STAGE_TRANSFER_BIT, VK_PIPELINE_STAGE_ALL_COMMANDS_BIT, 0u, 1u, &After, 0u, nullptr, 0u, nullptr);
    RunningBatch Batch {};
    Batch.CommandBuffer = CommandBuffer;
    Batch.CopiedSize    = PendingSize;
    Batch.QueryBase     = (TimedBatchCursor % TimedBatchCount) * 2u;
    Batch.Timed         = TimestampQueries != VK_NULL_HANDLE;
    // This batch reuses the timestamps of the batch submitted TimedBatchCount earlier, which would otherwise read the wrong duration
    if (Batches.size() >= TimedBatchCount)
    {
        Batches[Batches.size() - TimedBatchCount].Timed = false;
    } // End if (reused timestamps check)
    if (TimestampQueries != VK_NULL_HANDLE)
    {
        vkCmdWriteTimestamp(CommandBuffer, VK_PIPELINE_STAGE_TRANSFER_BIT, TimestampQueries, Batch.QueryBase + 1u);
        ++TimedBatchCursor;
    } // End if (timed copy check)
    // Cleared first, because the submission below runs the pre-submit steps again
    CommandBuffer        = VK_NULL_HANDLE;
    PendingSize          = 0ull;
    Batch.TimelineSignal = BoundDevice->DispatchCommandBufferAsync(Batch.CommandBuffer);
    for (StagingBlock& Block : Blocks)
    {
        if (Block.Recorded)
        {
            Block.TimelineSignal = Batch.TimelineSignal;
            Block.Recorded       = false;
        } // End if (used block check)
    }
    Batches.push_back(Batch);
    Reading.SubmitCount += 1u;
    return Batch.TimelineSignal;
}

void DeviceUploadSequence::RetireFinished() noexcept
{
    if (BoundDevice == nullptr || !BoundDevice->Ready())
    {
        return;
    } // End if (device ready check)
    const uint32_t ValidBits     = BoundDevice->QueryTimestampValidBits(); // [-]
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
        BoundDevice->FreeCommandBuffer(Batch.CommandBuffer);
        return true;
    });
    // A level switch can need many blocks for a moment; the memory goes back once the copies are finished
    while (Blocks.size() > BaseBlockCount && !Blocks.back().Recorded && BoundDevice->QueryTimelineReached(Blocks.back().TimelineSignal))
    {
        BoundDevice->ReleaseBuffer(Blocks.back().Buffer);
        Blocks.pop_back();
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
