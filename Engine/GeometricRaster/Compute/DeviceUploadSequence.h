/*============================================================================================================================================
                                                        DEVICEUPLOADSEQUENCE.H
============================================================================================================================================*/
// Batches buffer copies into one command buffer per tick and hands them to the queue without waiting for the GPU.
// The timeline semaphore of VulkanInterchange tells when a staging block can be written again.

#pragma once

#include "Engine/GeometricRaster/VulkanInterchange.h"

#include <cstdint>
#include <vector>

namespace Frontier::GeometricRaster
{

/** Counts what the upload sequence did since the last reset. */
struct DeviceUploadReading
{
    /** Bytes copied into staging memory. */
    uint64_t CopiedSize = 0ull; // [B]

    /** Copy regions recorded. */
    uint32_t CopyCount = 0u; // [-]

    /** Command buffers handed to the queue. */
    uint32_t SubmitCount = 0u; // [-]

    /** Times the CPU had to wait because every staging block was still in use. */
    uint32_t WaitCount = 0u; // [-]

    /** Host time spent in those waits. */
    double WaitDuration = 0.0; // [ms]

    /** Staging memory held at the moment of the reading. */
    uint64_t StagingSize = 0ull; // [B]
};

/** Copies host memory to device buffers in batches. Use from the thread that owns the queue. */
class DeviceUploadSequence
{
public:
    DeviceUploadSequence() = default;
    ~DeviceUploadSequence();

    DeviceUploadSequence(const DeviceUploadSequence&)            = delete;
    DeviceUploadSequence& operator=(const DeviceUploadSequence&) = delete;

    /** Binds the device. Every later queue submission of that device first submits the waiting copies. */
    void Initialize(VulkanInterchange& Device, uint64_t BlockSize, uint64_t StagingLimit);

    /** Waits for running copies and releases all staging memory. */
    void Teardown() noexcept;

    /** Copies the source into staging memory and records the transfer; the source can be freed on return. */
    [[nodiscard]] bool EnqueueCopy(VkBuffer Target, uint64_t TargetOffset, const void* Source, uint64_t ByteCount);

    /** Hands all recorded copies to the queue and returns the timeline value, zero when nothing was waiting. */
    uint64_t SubmitPending();

    /** Reads finished copy timings and frees staging blocks above the base count. */
    void RetireFinished() noexcept;

    /** Waits until every copy has finished; only for teardown and synchronous readback. */
    void AwaitFinished() noexcept;

    /** Returns true while recorded copies have not been submitted. */
    [[nodiscard]] bool QueryPending() const noexcept { return CommandBuffer != VK_NULL_HANDLE; }

    /** Returns the counters. */
    [[nodiscard]] DeviceUploadReading QueryReading() const noexcept;

    /** Sets all counters to zero. */
    void ResetReading() noexcept { Reading = {}; }

private:
    struct StagingBlock
    {
        DeviceBufferResource Buffer {};

        /** Next free byte. */
        uint64_t WriteOffset = 0ull; // [B]

        /** Timeline value after which the block is free, zero when it is free already. */
        uint64_t TimelineSignal = 0ull; // [-]

        /** Marks a block used by the command buffer that is being recorded. */
        bool Recorded = false; // [-]
    };

    struct RunningBatch
    {
        VkCommandBuffer CommandBuffer  = VK_NULL_HANDLE;
        uint64_t        TimelineSignal = 0ull; // [-]
        uint64_t        CopiedSize     = 0ull; // [B]
        uint32_t        QueryBase      = 0u;   // [-]
        bool            Timed          = false; // [-]
    };

    /** Returns a block with free bytes, waiting only when the staging limit is reached. */
    [[nodiscard]] StagingBlock* AcquireBlock();

    /** Starts the command buffer with a barrier that lets running work finish with the old contents. */
    [[nodiscard]] bool OpenCommandBuffer();

    static constexpr uint32_t TimedBatchCount = 16u; // [-]
    static constexpr uint32_t BaseBlockCount  = 2u;  // [-]

    VulkanInterchange*        BoundDevice   = nullptr;
    uint64_t                  BlockCapacity = 0ull; // [B]
    uint64_t                  BlockLimit    = 0ull; // [-]
    std::vector<StagingBlock> Blocks {};
    std::vector<RunningBatch> Batches {};
    VkCommandBuffer           CommandBuffer = VK_NULL_HANDLE;
    uint64_t                  PendingSize   = 0ull; // [B]
    VkQueryPool               TimestampQueries = VK_NULL_HANDLE;
    uint32_t                  TimedBatchCursor = 0u; // [-]
    DeviceUploadReading       Reading {};
};

} // namespace Frontier::GeometricRaster
