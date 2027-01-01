// Test layer: gives a device with one queue family a second, transfer-only family, so that ownership transfers can be checked without
// a graphics card. Load it below the Khronos validation layer, which then sees two families. This layer runs both queues on the only
// real queue, removes the family indices the driver does not know, and reports a release that is not acquired before the next work of
// the main queue, or an acquire without a release. The validation layer does not report the first of the two.

#include <vulkan/vk_layer.h>
#include <vulkan/vulkan.h>

#include <algorithm>
#include <cstdio>
#include <cstring>
#include <map>
#include <mutex>
#include <vector>

#define EXPORTED extern "C" __attribute__((visibility("default")))

namespace
{

constexpr uint32_t RealFamily  = 0u; // [-]
constexpr uint32_t AddedFamily = 1u; // [-]

struct DeviceEntry
{
    PFN_vkGetDeviceProcAddr Next = nullptr;
    VkQueue                 Real = VK_NULL_HANDLE;
    /** Stands for the added queue. The loader reads its table from the first word of every handle. */
    void*                   Added[2] {};
};

/** One half of an ownership transfer. */
struct Transfer
{
    uint64_t      Target  = 0ull; // [-]
    uint64_t      Offset  = 0ull, Size = 0ull; // [B]
    VkImageLayout Earlier = VK_IMAGE_LAYOUT_UNDEFINED, Later = VK_IMAGE_LAYOUT_UNDEFINED;
    bool          Acquire = false; // [-]

    [[nodiscard]] bool Matches(const Transfer& Other) const { return Target == Other.Target && Offset == Other.Offset && Size == Other.Size && Earlier == Other.Earlier && Later == Other.Later; }
};

std::map<VkCommandBuffer, std::vector<Transfer>> Recorded {};
std::vector<Transfer>                            Released {};

void Report(const char* Text, uint64_t Target) { std::printf("Validation Error: [split queue] %s (target 0x%llx)\n", Text, static_cast<unsigned long long>(Target)); }

/** Pairs the halves in the order of the submissions. */
void Pair(bool Added, uint32_t Count, const VkSubmitInfo* Infos)
{
    for (uint32_t Info = 0u; Info < Count; ++Info)
    {
        for (uint32_t Index = 0u; Index < Infos[Info].commandBufferCount; ++Index)
        {
            const std::vector<Transfer>& Transfers = Recorded[Infos[Info].pCommandBuffers[Index]];
            for (const Transfer& Half : Transfers)
            {
                if (Half.Acquire == Added)
                {
                    Report(Added ? "the transfer queue acquires" : "the main queue releases", Half.Target);
                }
                if (!Half.Acquire)
                {
                    Released.push_back(Half);
                    continue;
                }
                const auto Found = std::find_if(Released.begin(), Released.end(), [&](const Transfer& Other) { return Other.Matches(Half); });
                if (Found == Released.end())
                {
                    Report("acquire without a release", Half.Target);
                    continue;
                }
                Released.erase(Found);
            }
            for (const Transfer& Half : Added ? std::vector<Transfer> {} : Released)
            {
                Report("the main queue goes on without acquiring a released target", Half.Target);
            }
        }
    }
}

std::mutex                                Lock {};
std::map<void*, PFN_vkGetInstanceProcAddr> Instances {};
std::map<void*, DeviceEntry>               Devices {};
VkInstance                                 LastInstance = VK_NULL_HANDLE;

[[nodiscard]] void* Key(const void* Handle) { return *static_cast<void* const*>(Handle); }

[[nodiscard]] DeviceEntry& Entry(const void* Handle)
{
    std::scoped_lock Guard(Lock);
    return Devices[Key(Handle)];
}

template <typename Function>
[[nodiscard]] Function Next(const DeviceEntry& Device, VkDevice Handle, const char* Name) { return reinterpret_cast<Function>(Device.Next(Handle, Name)); }

/** Entry points without a device handle are looked up once per name; the tests use one device. */
VkDevice OnlyDevice = VK_NULL_HANDLE;

template <typename Function>
[[nodiscard]] Function Below(const void* Handle, const char* Name) { return Next<Function>(Entry(Handle), OnlyDevice, Name); }

[[nodiscard]] VkQueue Translate(VkQueue Queue)
{
    DeviceEntry& Device = Entry(Queue);
    return (static_cast<void*>(Queue) == static_cast<void*>(Device.Added)) ? Device.Real : Queue;
}

VKAPI_ATTR VkResult VKAPI_CALL CreateInstance(const VkInstanceCreateInfo* Info, const VkAllocationCallbacks* Callbacks, VkInstance* Instance)
{
    auto* Link = reinterpret_cast<VkLayerInstanceCreateInfo*>(const_cast<void*>(Info->pNext));
    while (Link != nullptr && !(Link->sType == VK_STRUCTURE_TYPE_LOADER_INSTANCE_CREATE_INFO && Link->function == VK_LAYER_LINK_INFO))
    {
        Link = reinterpret_cast<VkLayerInstanceCreateInfo*>(const_cast<void*>(Link->pNext));
    }
    const PFN_vkGetInstanceProcAddr NextLookup = Link->u.pLayerInfo->pfnNextGetInstanceProcAddr;
    Link->u.pLayerInfo                         = Link->u.pLayerInfo->pNext;
    const VkResult Status = reinterpret_cast<PFN_vkCreateInstance>(NextLookup(VK_NULL_HANDLE, "vkCreateInstance"))(Info, Callbacks, Instance);
    if (Status == VK_SUCCESS)
    {
        std::scoped_lock Guard(Lock);
        Instances[Key(*Instance)] = NextLookup;
        LastInstance              = *Instance;
    }
    return Status;
}

template <typename Function>
[[nodiscard]] Function InstanceBelow(const void* Handle, const char* Name)
{
    std::scoped_lock Guard(Lock);
    return reinterpret_cast<Function>(Instances[Key(Handle)](LastInstance, Name));
}

void DescribeAdded(VkQueueFamilyProperties& Family, const VkQueueFamilyProperties& Real)
{
    Family                             = Real;
    Family.queueFlags                  = VK_QUEUE_TRANSFER_BIT;
    Family.queueCount                  = 1u;
    Family.minImageTransferGranularity = { 1u, 1u, 1u };
}

VKAPI_ATTR void VKAPI_CALL GetFamilies(VkPhysicalDevice Physical, uint32_t* Count, VkQueueFamilyProperties* Families)
{
    if (Families == nullptr)
    {
        *Count = 2u;
        return;
    }
    uint32_t                RealCount = 1u;
    VkQueueFamilyProperties Real {};
    InstanceBelow<PFN_vkGetPhysicalDeviceQueueFamilyProperties>(Physical, "vkGetPhysicalDeviceQueueFamilyProperties")(Physical, &RealCount, &Real);
    if (*Count > 0u) Families[0] = Real;
    if (*Count > 1u) DescribeAdded(Families[1], Real);
    *Count = *Count > 1u ? 2u : *Count;
}

VKAPI_ATTR void VKAPI_CALL GetFamilies2(VkPhysicalDevice Physical, uint32_t* Count, VkQueueFamilyProperties2* Families)
{
    std::vector<VkQueueFamilyProperties> Plain(Families != nullptr ? *Count : 0u);
    GetFamilies(Physical, Count, Families != nullptr ? Plain.data() : nullptr);
    for (uint32_t Index = 0u; Families != nullptr && Index < *Count; ++Index) Families[Index].queueFamilyProperties = Plain[Index];
}

VKAPI_ATTR VkResult VKAPI_CALL CreateDevice(VkPhysicalDevice Physical, const VkDeviceCreateInfo* Info, const VkAllocationCallbacks* Callbacks, VkDevice* Device)
{
    auto* Link = reinterpret_cast<VkLayerDeviceCreateInfo*>(const_cast<void*>(Info->pNext));
    while (Link != nullptr && !(Link->sType == VK_STRUCTURE_TYPE_LOADER_DEVICE_CREATE_INFO && Link->function == VK_LAYER_LINK_INFO))
    {
        Link = reinterpret_cast<VkLayerDeviceCreateInfo*>(const_cast<void*>(Link->pNext));
    }
    const PFN_vkGetInstanceProcAddr InstanceLookup = Link->u.pLayerInfo->pfnNextGetInstanceProcAddr;
    const PFN_vkGetDeviceProcAddr   DeviceLookup   = Link->u.pLayerInfo->pfnNextGetDeviceProcAddr;
    Link->u.pLayerInfo                             = Link->u.pLayerInfo->pNext;
    std::vector<VkDeviceQueueCreateInfo> Queues {};
    for (uint32_t Index = 0u; Index < Info->queueCreateInfoCount; ++Index)
    {
        if (Info->pQueueCreateInfos[Index].queueFamilyIndex != AddedFamily) Queues.push_back(Info->pQueueCreateInfos[Index]);
    }
    VkDeviceCreateInfo Changed   = *Info;
    Changed.queueCreateInfoCount = static_cast<uint32_t>(Queues.size());
    Changed.pQueueCreateInfos    = Queues.data();
    const VkResult Status = reinterpret_cast<PFN_vkCreateDevice>(InstanceLookup(LastInstance, "vkCreateDevice"))(Physical, &Changed, Callbacks, Device);
    if (Status == VK_SUCCESS)
    {
        DeviceEntry& Made = Entry(*Device);
        Made.Next         = DeviceLookup;
        OnlyDevice        = *Device;
        Next<PFN_vkGetDeviceQueue>(Made, *Device, "vkGetDeviceQueue")(*Device, RealFamily, 0u, &Made.Real);
    }
    return Status;
}

VKAPI_ATTR void VKAPI_CALL GetQueue(VkDevice Device, uint32_t Family, uint32_t Index, VkQueue* Queue)
{
    DeviceEntry& Device_ = Entry(Device);
    if (Family != AddedFamily)
    {
        Next<PFN_vkGetDeviceQueue>(Device_, Device, "vkGetDeviceQueue")(Device, Family, Index, Queue);
        return;
    }
    Device_.Added[0] = Key(Device);
    *Queue           = reinterpret_cast<VkQueue>(Device_.Added);
}

VKAPI_ATTR VkResult VKAPI_CALL CreatePool(VkDevice Device, const VkCommandPoolCreateInfo* Info, const VkAllocationCallbacks* Callbacks, VkCommandPool* Pool)
{
    VkCommandPoolCreateInfo Changed = *Info;
    Changed.queueFamilyIndex        = RealFamily;
    return Next<PFN_vkCreateCommandPool>(Entry(Device), Device, "vkCreateCommandPool")(Device, &Changed, Callbacks, Pool);
}

VKAPI_ATTR VkResult VKAPI_CALL Submit(VkQueue Queue, uint32_t Count, const VkSubmitInfo* Infos, VkFence Fence)
{
    const VkQueue Real = Translate(Queue);
    {
        std::scoped_lock Guard(Lock);
        Pair(Real != Queue, Count, Infos);
    }
    return Below<PFN_vkQueueSubmit>(Queue, "vkQueueSubmit")(Real, Count, Infos, Fence);
}

VKAPI_ATTR VkResult VKAPI_CALL Idle(VkQueue Queue) { return Below<PFN_vkQueueWaitIdle>(Queue, "vkQueueWaitIdle")(Translate(Queue)); }

VKAPI_ATTR VkResult VKAPI_CALL Begin(VkCommandBuffer Commands, const VkCommandBufferBeginInfo* Info)
{
    {
        std::scoped_lock Guard(Lock);
        Recorded.erase(Commands);
    }
    return Below<PFN_vkBeginCommandBuffer>(Commands, "vkBeginCommandBuffer")(Commands, Info);
}

void Forget(uint64_t Target)
{
    std::scoped_lock Guard(Lock);
    std::erase_if(Released, [Target](const Transfer& Half) { return Half.Target == Target; });
}

VKAPI_ATTR void VKAPI_CALL DestroyBuffer(VkDevice Device, VkBuffer Buffer, const VkAllocationCallbacks* Callbacks)
{
    Forget(reinterpret_cast<uint64_t>(Buffer));
    Next<PFN_vkDestroyBuffer>(Entry(Device), Device, "vkDestroyBuffer")(Device, Buffer, Callbacks);
}

VKAPI_ATTR void VKAPI_CALL DestroyImage(VkDevice Device, VkImage Image, const VkAllocationCallbacks* Callbacks)
{
    Forget(reinterpret_cast<uint64_t>(Image));
    Next<PFN_vkDestroyImage>(Entry(Device), Device, "vkDestroyImage")(Device, Image, Callbacks);
}

VKAPI_ATTR void VKAPI_CALL Barrier(VkCommandBuffer Commands, VkPipelineStageFlags Before, VkPipelineStageFlags After, VkDependencyFlags Flags,
                                   uint32_t MemoryCount, const VkMemoryBarrier* Memory, uint32_t BufferCount, const VkBufferMemoryBarrier* Buffers, uint32_t ImageCount, const VkImageMemoryBarrier* Images)
{
    std::vector<VkBufferMemoryBarrier> PlainBuffers(Buffers, Buffers + BufferCount);
    std::vector<VkImageMemoryBarrier>  PlainImages(Images, Images + ImageCount);
    std::unique_lock Guard(Lock);
    for (VkBufferMemoryBarrier& Buffer : PlainBuffers)
    {
        if (Buffer.srcQueueFamilyIndex != Buffer.dstQueueFamilyIndex)
        {
            Recorded[Commands].push_back({ reinterpret_cast<uint64_t>(Buffer.buffer), Buffer.offset, Buffer.size, {}, {}, Buffer.srcAccessMask == 0u });
        }
        Buffer.srcQueueFamilyIndex = Buffer.dstQueueFamilyIndex = VK_QUEUE_FAMILY_IGNORED;
    }
    for (VkImageMemoryBarrier& Image : PlainImages)
    {
        // The release changes the layout; an acquire is known by its missing source access
        const bool Acquire = Image.srcQueueFamilyIndex != Image.dstQueueFamilyIndex && Image.srcAccessMask == 0u;
        if (Image.srcQueueFamilyIndex != Image.dstQueueFamilyIndex)
        {
            Recorded[Commands].push_back({ reinterpret_cast<uint64_t>(Image.image), 0ull, 0ull, Image.oldLayout, Image.newLayout, Acquire });
        }
        Image.oldLayout           = Acquire ? Image.newLayout : Image.oldLayout;
        Image.srcQueueFamilyIndex = Image.dstQueueFamilyIndex = VK_QUEUE_FAMILY_IGNORED;
    }
    Guard.unlock();
    Below<PFN_vkCmdPipelineBarrier>(Commands, "vkCmdPipelineBarrier")(Commands, Before, After, Flags, MemoryCount, Memory, BufferCount, PlainBuffers.data(), ImageCount, PlainImages.data());
}

VKAPI_ATTR PFN_vkVoidFunction VKAPI_CALL LookupInstance(VkInstance Instance, const char* Name);
VKAPI_ATTR PFN_vkVoidFunction VKAPI_CALL LookupDevice(VkDevice Device, const char* Name);

[[nodiscard]] PFN_vkVoidFunction Own(const char* Name)
{
    const struct { const char* Name; PFN_vkVoidFunction Function; } Functions[] {
        { "vkGetInstanceProcAddr", reinterpret_cast<PFN_vkVoidFunction>(LookupInstance) },
        { "vkGetDeviceProcAddr", reinterpret_cast<PFN_vkVoidFunction>(LookupDevice) },
        { "vkCreateInstance", reinterpret_cast<PFN_vkVoidFunction>(CreateInstance) },
        { "vkCreateDevice", reinterpret_cast<PFN_vkVoidFunction>(CreateDevice) },
        { "vkGetPhysicalDeviceQueueFamilyProperties", reinterpret_cast<PFN_vkVoidFunction>(GetFamilies) },
        { "vkGetPhysicalDeviceQueueFamilyProperties2", reinterpret_cast<PFN_vkVoidFunction>(GetFamilies2) },
        { "vkGetPhysicalDeviceQueueFamilyProperties2KHR", reinterpret_cast<PFN_vkVoidFunction>(GetFamilies2) },
        { "vkGetDeviceQueue", reinterpret_cast<PFN_vkVoidFunction>(GetQueue) },
        { "vkCreateCommandPool", reinterpret_cast<PFN_vkVoidFunction>(CreatePool) },
        { "vkQueueSubmit", reinterpret_cast<PFN_vkVoidFunction>(Submit) },
        { "vkQueueWaitIdle", reinterpret_cast<PFN_vkVoidFunction>(Idle) },
        { "vkBeginCommandBuffer", reinterpret_cast<PFN_vkVoidFunction>(Begin) },
        { "vkDestroyBuffer", reinterpret_cast<PFN_vkVoidFunction>(DestroyBuffer) },
        { "vkDestroyImage", reinterpret_cast<PFN_vkVoidFunction>(DestroyImage) },
        { "vkCmdPipelineBarrier", reinterpret_cast<PFN_vkVoidFunction>(Barrier) },
    };
    for (const auto& Candidate : Functions)
    {
        if (std::strcmp(Candidate.Name, Name) == 0) return Candidate.Function;
    }
    return nullptr;
}

VKAPI_ATTR PFN_vkVoidFunction VKAPI_CALL LookupInstance(VkInstance Instance, const char* Name)
{
    if (const PFN_vkVoidFunction Found = Own(Name)) return Found;
    std::scoped_lock Guard(Lock);
    return Instance != VK_NULL_HANDLE ? Instances[Key(Instance)](Instance, Name) : nullptr;
}

VKAPI_ATTR PFN_vkVoidFunction VKAPI_CALL LookupDevice(VkDevice Device, const char* Name)
{
    if (const PFN_vkVoidFunction Found = Own(Name)) return Found;
    return Entry(Device).Next(Device, Name);
}

} // namespace

EXPORTED VKAPI_ATTR VkResult VKAPI_CALL vkNegotiateLoaderLayerInterfaceVersion(VkNegotiateLayerInterface* Version)
{
    Version->loaderLayerInterfaceVersion = 2u;
    Version->pfnGetInstanceProcAddr      = LookupInstance;
    Version->pfnGetDeviceProcAddr        = LookupDevice;
    Version->pfnGetPhysicalDeviceProcAddr = nullptr;
    return VK_SUCCESS;
}
