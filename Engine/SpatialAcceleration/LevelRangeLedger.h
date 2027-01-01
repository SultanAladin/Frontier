/*============================================================================================================================================
                                                          LEVELRANGELEDGER.H
============================================================================================================================================*/
// Hands out element ranges of a shared level buffer, so an edit places new objects beside the ones that stay where they are.

#pragma once

#include <algorithm>
#include <cstdint>
#include <iterator>
#include <map>
#include <optional>

namespace Frontier::SpatialAcceleration
{

/** Keeps the free ranges of one buffer in elements, joined with their neighbours. */
class LevelRangeLedger
{
public:
    /** Starts with one free range. */
    void Reset(uint64_t ElementCount)
    {
        Capacity = ElementCount;
        FreeRanges.clear();
        if (ElementCount > 0ull)
        {
            FreeRanges.emplace(0ull, ElementCount);
        } // End if (usable buffer check)
    }

    /** Adds free elements behind the last one after the buffer has grown. */
    void Extend(uint64_t ElementCount)
    {
        if (ElementCount > Capacity)
        {
            const uint64_t First = Capacity; // [-]
            Capacity             = ElementCount;
            Release(First, ElementCount - First);
        } // End if (grown buffer check)
    }

    /** Takes the smallest free range that fits, or none when the ranges are too small. */
    [[nodiscard]] std::optional<uint64_t> Reserve(uint64_t Count)
    {
        if (Count == 0ull)
        {
            return 0ull;
        } // End if (empty object check)
        auto Smallest = FreeRanges.end();
        for (auto Range = FreeRanges.begin(); Range != FreeRanges.end(); ++Range)
        {
            if (Range->second >= Count && (Smallest == FreeRanges.end() || Range->second < Smallest->second))
            {
                Smallest = Range;
            } // End if (smaller range check)
        }
        if (Smallest == FreeRanges.end())
        {
            return std::nullopt;
        } // End if (fitting range check)
        const auto [First, Size] = *Smallest;
        FreeRanges.erase(Smallest);
        if (Size > Count)
        {
            FreeRanges.emplace(First + Count, Size - Count);
        } // End if (rest check)
        return First;
    }

    /** Gives a range back. */
    void Release(uint64_t First, uint64_t Count)
    {
        if (Count == 0ull)
        {
            return;
        } // End if (empty range check)
        auto Next = FreeRanges.lower_bound(First);
        if (Next != FreeRanges.end() && First + Count == Next->first)
        {
            Count += Next->second;
            Next = FreeRanges.erase(Next);
        } // End if (following neighbour check)
        if (Next != FreeRanges.begin())
        {
            const auto Earlier = std::prev(Next);
            if (Earlier->first + Earlier->second == First)
            {
                Earlier->second += Count;
                return;
            } // End if (touching neighbour check)
        } // End if (earlier neighbour check)
        FreeRanges.emplace(First, Count);
    }

    /** Returns the element behind the last used one. */
    [[nodiscard]] uint64_t QueryUsedEnd() const noexcept
    {
        if (FreeRanges.empty())
        {
            return Capacity;
        } // End if (full buffer check)
        const auto Last = std::prev(FreeRanges.end());
        return (Last->first + Last->second == Capacity) ? Last->first : Capacity;
    }

    [[nodiscard]] uint64_t QueryCapacity() const noexcept { return Capacity; }

    /** Returns the sum of all free ranges. */
    [[nodiscard]] uint64_t QueryFreeCount() const noexcept
    {
        uint64_t Sum = 0ull; // [-]
        for (const auto& [First, Count] : FreeRanges)
        {
            Sum += Count;
        }
        return Sum;
    }

private:
    std::map<uint64_t, uint64_t> FreeRanges {}; // [-] - First element and count
    uint64_t                     Capacity = 0ull; // [-]
};

} // namespace Frontier::SpatialAcceleration
