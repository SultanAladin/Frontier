/*============================================================================================================================================
                                                       SURFELUPLOADSCHEDULE.H
============================================================================================================================================*/
// Splits the surfel field into copies that fit the upload limit of a tick. It keeps the byte ranges that differ between host and device:
// surfels first, then cell entries, then the cell headers that make both visible. SurfelGiRasterization performs the copies.

#pragma once

#include <algorithm>
#include <array>
#include <cstddef>
#include <cstdint>
#include <vector>

namespace Frontier::GeometricRaster
{

//------------------------------------------------------------------------------
// Types
//------------------------------------------------------------------------------

/** Names the parts of the surfel field in copy order. */
enum class SurfelUploadPart : uint8_t
{
    Transfers = 0u, // [-] - Records that pass light on to changed surfels
    Surfels   = 1u, // [-] - Position, normal and material of every surfel
    Entries   = 2u, // [-] - Surfel indices per grid cell
    Headers   = 3u, // [-] - First entry and entry count per grid cell
};

inline constexpr std::size_t SurfelUploadPartCount = 4u; // [-]

/** Describes one copy, with offsets in the buffer of its part. */
struct SurfelUploadGrant
{
    SurfelUploadPart Part   = SurfelUploadPart::Surfels;
    uint64_t         Offset = 0ull; // [B]
    uint64_t         Size   = 0ull; // [B]
};

//------------------------------------------------------------------------------
// Schedule
//------------------------------------------------------------------------------

/** Collects changed byte ranges and hands them out within a limit. */
class SurfelUploadSchedule
{
public:
    /** Forgets every range. */
    void Clear() noexcept
    {
        for (auto& Ranges : ChangedRanges)
        {
            Ranges.clear();
        }
    }

    /** Adds a range whose host bytes are newer than the device bytes; touching ranges are joined. */
    void MarkChanged(SurfelUploadPart Part, uint64_t Offset, uint64_t Size)
    {
        // An empty range needs no copy
        if (Size == 0ull)
        {
            return;
        } // End if (empty range check)
        auto&    Ranges = ChangedRanges[static_cast<std::size_t>(Part)];
        uint64_t First  = Offset;        // [B]
        uint64_t End    = Offset + Size; // [B]
        std::erase_if(Ranges, [&First, &End](const ByteRange& Range)
        {
            const bool Touching = Range.First <= End && Range.End >= First; // [-]
            First = Touching ? std::min(First, Range.First) : First;
            End   = Touching ? std::max(End, Range.End) : End;
            return Touching;
        });
        const auto Place = std::lower_bound(Ranges.begin(), Ranges.end(), First, [](const ByteRange& Range, uint64_t Value) { return Range.First < Value; });
        Ranges.insert(Place, { First, End });
    }

    /** Takes copies up to the limit out of the schedule. Headers leave together in the last tick, unless the limit is smaller than all of them. */
    [[nodiscard]] std::vector<SurfelUploadGrant> SelectCopies(uint64_t Limit)
    {
        std::vector<SurfelUploadGrant> Grants {};
        uint64_t Remaining = Limit & ~uint64_t { 15u }; // [B]
        for (std::size_t Part = 0u; Part < SurfelUploadPartCount; ++Part)
        {
            auto& Ranges = ChangedRanges[Part];
            // Cells must not appear one after the other while the next tick could show all of them
            if (Part == static_cast<std::size_t>(SurfelUploadPart::Headers) && !Grants.empty() && QueryWaitingSize() > Remaining)
            {
                break;
            } // End if (complete headers check)
            std::size_t Finished = 0u; // [-]
            while (Finished < Ranges.size() && Remaining > 0ull)
            {
                ByteRange&     Range = Ranges[Finished];
                const uint64_t Size  = std::min(Range.End - Range.First, Remaining); // [B]
                Grants.push_back({ static_cast<SurfelUploadPart>(Part), Range.First, Size });
                Range.First += Size;
                Remaining -= Size;
                Finished += (Range.First == Range.End) ? 1u : 0u;
            }
            Ranges.erase(Ranges.begin(), Ranges.begin() + static_cast<std::ptrdiff_t>(Finished));
            // A later part must not overtake this one
            if (!Ranges.empty())
            {
                break;
            } // End if (unfinished part check)
        }
        return Grants;
    }

    /** Returns the bytes that still have to be copied. */
    [[nodiscard]] uint64_t QueryWaitingSize() const noexcept
    {
        uint64_t Size = 0ull; // [B]
        for (const auto& Ranges : ChangedRanges)
        {
            for (const ByteRange& Range : Ranges)
            {
                Size += Range.End - Range.First;
            }
        }
        return Size;
    }

private:
    struct ByteRange
    {
        uint64_t First = 0ull, End = 0ull; // [B]
    };

    /** Changed ranges per part, sorted and apart from each other. */
    std::array<std::vector<ByteRange>, SurfelUploadPartCount> ChangedRanges {};
};

} // namespace Frontier::GeometricRaster
