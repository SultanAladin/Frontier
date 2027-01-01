// Checks LevelRangeLedger against a map of every element, with random edits and growing buffers.
// g++ -std=c++20 -O2 -I. LevelRangeCheck.cpp && ./a.out      Exit code: 0 passed, 1 failed.

#include "Engine/SpatialAcceleration/LevelRangeLedger.h"

#include <cstdio>
#include <random>
#include <vector>

using Frontier::SpatialAcceleration::LevelRangeLedger;

int main()
{
    std::mt19937_64 Random(7u);
    std::size_t     Edits = 0u, Grown = 0u, Errors = 0u; // [-]
    for (int Run = 0; Run < 200; ++Run)
    {
        LevelRangeLedger      Ledger {};
        std::vector<uint32_t> Owner(1000u + Random() % 9000u, 0u); // [-] - Zero marks a free element
        struct Range { uint64_t First = 0ull, Count = 0ull; uint32_t Name = 0u; };
        std::vector<Range> Placed {};
        uint32_t           Name = 0u; // [-]
        Ledger.Reset(Owner.size());
        for (int Step = 0; Step < 2000; ++Step, ++Edits)
        {
            if (Random() % 5u < 3u)
            {
                const uint64_t Count = 1u + Random() % 400u; // [-]
                auto           First = Ledger.Reserve(Count);
                if (!First.has_value())
                {
                    // No free run may be long enough when the ledger refuses
                    uint64_t Longest = 0ull, Current = 0ull; // [-]
                    for (const uint32_t Element : Owner)
                    {
                        Current = (Element == 0u) ? Current + 1ull : 0ull;
                        Longest = std::max(Longest, Current);
                    }
                    Errors += (Longest >= Count) ? 1u : 0u;
                    if (Random() % 4u != 0u)
                    {
                        continue;
                    }
                    // A larger buffer keeps every range where it is
                    const uint64_t Needed = Ledger.QueryUsedEnd() + Count; // [-]
                    Ledger.Extend(Needed);
                    Owner.resize(std::max<std::size_t>(Owner.size(), Needed), 0u);
                    First = Ledger.Reserve(Count);
                    ++Grown;
                    if (!First.has_value())
                    {
                        ++Errors;
                        continue;
                    }
                }
                ++Name;
                for (uint64_t Element = *First; Element < *First + Count; ++Element)
                {
                    Errors += (Element >= Owner.size() || Owner[Element] != 0u) ? 1u : 0u;
                    if (Element < Owner.size()) Owner[Element] = Name;
                }
                Placed.push_back({ *First, Count, Name });
            }
            else if (!Placed.empty())
            {
                const std::size_t Index = Random() % Placed.size(); // [-]
                const Range       Gone  = Placed[Index];
                for (uint64_t Element = Gone.First; Element < Gone.First + Gone.Count; ++Element)
                {
                    Errors += (Owner[Element] != Gone.Name) ? 1u : 0u;
                    Owner[Element] = 0u;
                }
                Ledger.Release(Gone.First, Gone.Count);
                Placed.erase(Placed.begin() + static_cast<std::ptrdiff_t>(Index));
            }
            if (Step % 50 == 0)
            {
                uint64_t Free = 0ull, End = 0ull; // [-]
                for (std::size_t Element = 0u; Element < Owner.size(); ++Element)
                {
                    Free += (Owner[Element] == 0u) ? 1u : 0u;
                    End = (Owner[Element] != 0u) ? Element + 1u : End;
                }
                Errors += (Free != Ledger.QueryFreeCount() || End != Ledger.QueryUsedEnd()) ? 1u : 0u;
            }
        }
        for (const Range& Left : Placed)
        {
            Ledger.Release(Left.First, Left.Count);
        }
        // Everything joins again into one range
        Errors += (Ledger.QueryUsedEnd() != 0ull || Ledger.QueryFreeCount() != Owner.size() || !Ledger.Reserve(Owner.size()).has_value()) ? 1u : 0u;
    }
    std::printf("ledger: %zu random edits, %zu enlarged buffers, %zu errors  %s\n", Edits, Grown, Errors, Errors == 0u ? "ok" : "FAILED");
    return Errors == 0u ? 0 : 1;
}
