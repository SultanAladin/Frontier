/*============================================================================================================================================
                                                       LEVELBUFFERPLACEMENT.H
============================================================================================================================================*/
// Finds room for the objects of a level inside buffers that already hold some of them. Objects that stay never move while the buffer fits,
// so an edit needs no second buffer. It computes places only; VulkanWorldRenderSequence::PlaceLevelBuffers allocates and copies.

#pragma once

#include <algorithm>
#include <cstddef>
#include <cstdint>
#include <span>
#include <vector>

namespace Frontier::SpatialAcceleration
{

//------------------------------------------------------------------------------
// Types
//------------------------------------------------------------------------------

/** Describes the range of one object in a level buffer. */
struct LevelBufferPart
{
    /** First element; a new part gets it from the placement. */
    uint64_t First = 0ull; // [-]

    /** Number of elements. */
    uint64_t Count = 0ull; // [-]

    /** Marks a part whose bytes are in the buffer already. */
    bool Kept = false; // [-]
};

//------------------------------------------------------------------------------
// Function prototypes
//------------------------------------------------------------------------------

/** Places every new part in a gap between the kept ones, largest first; false when one finds no room, and then nothing changes. */
[[nodiscard]] inline bool PlacePartsInGaps(std::span<LevelBufferPart> Parts, uint64_t Capacity);

/** Lays all parts out in order without gaps and returns the element count this needs. */
inline uint64_t PlacePartsCompact(std::span<LevelBufferPart> Parts) noexcept;

//------------------------------------------------------------------------------
// Implementation
//------------------------------------------------------------------------------

inline bool PlacePartsInGaps(std::span<LevelBufferPart> Parts, uint64_t Capacity)
{
    std::vector<LevelBufferPart> Gaps {};
    std::vector<LevelBufferPart> Kept {};
    std::vector<std::size_t>     Order {};
    for (std::size_t Index = 0u; Index < Parts.size(); ++Index)
    {
        // An empty part needs no room
        if (Parts[Index].Count == 0ull)
        {
            continue;
        } // End if (empty part check)
        if (Parts[Index].Kept)
        {
            Kept.push_back(Parts[Index]);
        }
        else
        {
            Order.push_back(Index);
        } // End if (kept part check)
    }
    std::sort(Kept.begin(), Kept.end(), [](const LevelBufferPart& First, const LevelBufferPart& Second) { return First.First < Second.First; });
    uint64_t Cursor = 0ull; // [-]
    for (const LevelBufferPart& Part : Kept)
    {
        // Overlapping or outlying parts mean that the caller mixed up two buffers
        if (Part.First < Cursor || Part.First + Part.Count > Capacity)
        {
            return false;
        } // End if (valid part check)
        if (Part.First > Cursor)
        {
            Gaps.push_back({ Cursor, Part.First - Cursor, false });
        } // End if (gap check)
        Cursor = Part.First + Part.Count;
    }
    if (Cursor < Capacity)
    {
        Gaps.push_back({ Cursor, Capacity - Cursor, false });
    } // End if (free end check)

    std::stable_sort(Order.begin(), Order.end(), [&Parts](std::size_t First, std::size_t Second) { return Parts[First].Count > Parts[Second].Count; });
    std::vector<uint64_t> Firsts(Parts.size(), 0ull);
    for (const std::size_t Index : Order)
    {
        LevelBufferPart* Smallest = nullptr;
        for (LevelBufferPart& Gap : Gaps)
        {
            // The tightest gap leaves the large ones for later objects
            if (Gap.Count >= Parts[Index].Count && (Smallest == nullptr || Gap.Count < Smallest->Count))
            {
                Smallest = &Gap;
            } // End if (tighter gap check)
        }
        if (Smallest == nullptr)
        {
            return false;
        } // End if (found gap check)
        Firsts[Index]    = Smallest->First;
        Smallest->First += Parts[Index].Count;
        Smallest->Count -= Parts[Index].Count;
    }
    for (const std::size_t Index : Order)
    {
        Parts[Index].First = Firsts[Index];
    }
    return true;
}

inline uint64_t PlacePartsCompact(std::span<LevelBufferPart> Parts) noexcept
{
    uint64_t Cursor = 0ull; // [-]
    for (LevelBufferPart& Part : Parts)
    {
        Part.First = Cursor;
        Cursor += Part.Count;
    }
    return Cursor;
}

} // namespace Frontier::SpatialAcceleration
