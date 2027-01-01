// Checks the placement of edited objects, the split surfel upload and the background build without a GPU.
// Exit code: 0 passed, 1 failed.

#include "Engine/Configuration/HostHardwareProfile.h"
#include "Engine/GeometricRaster/SurfelGi/SurfelUploadSchedule.h"
#include "Engine/Lifecycle/BackgroundBuildSequence.h"
#include "Engine/SpatialAcceleration/LevelBufferPlacement.h"

#include <atomic>
#include <chrono>
#include <cstdio>
#include <random>

using namespace Frontier;
using namespace Frontier::GeometricRaster;
using namespace Frontier::SpatialAcceleration;

namespace
{

int Failures = 0; // [-]

void Expect(bool Passed, const char* Title)
{
    std::printf("%-5s %s\n", Passed ? "ok" : "FAIL", Title);
    Failures += Passed ? 0 : 1;
}

/** Returns true when no two parts overlap and all lie inside the buffer. */
[[nodiscard]] bool QueryDisjoint(std::vector<LevelBufferPart> Parts, uint64_t Capacity)
{
    std::sort(Parts.begin(), Parts.end(), [](const LevelBufferPart& First, const LevelBufferPart& Second) { return First.First < Second.First; });
    uint64_t Cursor = 0ull; // [-]
    for (const LevelBufferPart& Part : Parts)
    {
        if (Part.Count == 0ull) continue;
        if (Part.First < Cursor || Part.First + Part.Count > Capacity) return false;
        Cursor = Part.First + Part.Count;
    }
    return true;
}

void CheckPlacement()
{
    std::mt19937 Random(7u);
    int Edits = 0, InPlace = 0, Moved = 0, Overlaps = 0; // [-]
    for (int Level = 0; Level < 200; ++Level)
    {
        std::vector<LevelBufferPart> Parts {};
        for (int Object = 0; Object < 40; ++Object) Parts.push_back({ 0ull, 100ull + Random() % 9000u, false });
        uint64_t Needed   = PlacePartsCompact(Parts);
        uint64_t Capacity = Needed * 5u / 4u; // [-]
        for (auto& Part : Parts) Part.Kept = true;
        for (int Edit = 0; Edit < 50; ++Edit)
        {
            Parts.erase(Parts.begin() + static_cast<std::ptrdiff_t>(Random() % Parts.size()));
            Parts.insert(Parts.begin() + static_cast<std::ptrdiff_t>(Random() % Parts.size()), { 0ull, 100ull + Random() % 9000u, false });
            const auto Before = Parts;
            ++Edits;
            if (PlacePartsInGaps(Parts, Capacity))
            {
                ++InPlace;
                for (std::size_t Index = 0u; Index < Parts.size(); ++Index) Moved += (Before[Index].Kept && Before[Index].First != Parts[Index].First) ? 1 : 0;
            }
            else
            {
                for (std::size_t Index = 0u; Index < Parts.size(); ++Index) Moved += (Before[Index].First != Parts[Index].First) ? 1 : 0;
                Needed   = PlacePartsCompact(Parts);
                Capacity = std::max(Capacity, Needed * 5u / 4u);
            }
            Overlaps += QueryDisjoint(Parts, Capacity) ? 0 : 1;
            for (auto& Part : Parts) Part.Kept = true;
        }
    }
    std::printf("      %d edits, %d without a new buffer\n", Edits, InPlace);
    Expect(Overlaps == 0, "no two objects ever share a place");
    Expect(Moved == 0, "kept objects never move, and a refused placement changes nothing");
    Expect(InPlace * 10 > Edits * 9, "nine of ten random edits need no new buffer");
}

void CheckSurfelUploads()
{
    const uint64_t HeaderSize = 1572864ull, EntrySize = 6000000ull, SurfelSize = 1700000ull; // [B]
    for (const uint64_t Limit : { 500000ull, 2000000ull, 2700000ull, 40000000ull })
    {
        SurfelUploadSchedule Schedule {};
        Schedule.MarkChanged(SurfelUploadPart::Headers, 0ull, HeaderSize);
        Schedule.MarkChanged(SurfelUploadPart::Entries, HeaderSize, EntrySize);
        Schedule.MarkChanged(SurfelUploadPart::Surfels, 0ull, SurfelSize);
        std::vector<uint8_t> Surfels(SurfelSize, 0u), Grid(HeaderSize + EntrySize, 0u);
        uint64_t Largest = 0ull;
        int      Ticks = 0, HeaderTicks = 0;
        bool     Ordered = true;
        while (Schedule.QueryWaitingSize() > 0ull && Ticks < 1000)
        {
            uint64_t Size = 0ull;
            bool     Headers = false;
            for (const SurfelUploadGrant& Grant : Schedule.SelectCopies(Limit))
            {
                auto& Target = (Grant.Part == SurfelUploadPart::Surfels) ? Surfels : Grid;
                for (uint64_t Byte = 0ull; Byte < Grant.Size; ++Byte) ++Target[Grant.Offset + Byte];
                Size += Grant.Size;
                Headers = Headers || Grant.Part == SurfelUploadPart::Headers;
                Ordered = Ordered && (Headers || Grant.Part != SurfelUploadPart::Headers);
            }
            HeaderTicks += Headers ? 1 : 0;
            Largest = std::max(Largest, Size);
            ++Ticks;
        }
        const auto Once = [](const std::vector<uint8_t>& Bytes) { return std::all_of(Bytes.begin(), Bytes.end(), [](uint8_t Count) { return Count == 1u; }); };
        std::printf("      limit %5.2f MB: %2d ticks, largest %5.2f MB\n", Limit * 1.0e-6, Ticks, Largest * 1.0e-6);
        Expect(Largest <= Limit && Once(Surfels) && Once(Grid), "every byte arrives once and no tick exceeds its limit");
        Expect(Limit < HeaderSize || HeaderTicks == 1, "the headers arrive together");
    }
    SurfelUploadSchedule Schedule {};
    Schedule.MarkChanged(SurfelUploadPart::Surfels, 0ull, 4096ull);
    (void)Schedule.SelectCopies(2048ull);
    Schedule.MarkChanged(SurfelUploadPart::Surfels, 1024ull, 512ull);
    Expect(Schedule.QueryWaitingSize() == 2560ull, "bytes that change after their copy are copied again");
}

void CheckBackgroundBuild()
{
    using namespace std::chrono_literals;
    struct Level { int Number = 0; std::atomic<int>* Alive = nullptr; ~Level() { --*Alive; } };
    std::atomic<int> Alive { 0 }, Built { 0 };
    const auto Build = [&](int Number)
    {
        return [&, Number](std::string& OutDiagnostic) -> std::unique_ptr<Level>
        {
            std::this_thread::sleep_for(60ms);
            ++Built;
            if (Number < 0) { OutDiagnostic = "broken file"; return nullptr; }
            ++Alive;
            auto Result    = std::make_unique<Level>();
            Result->Number = Number;
            Result->Alive  = &Alive;
            return Result;
        };
    };
    double Longest = 0.0; // [ms]
    const auto Await = [&](auto& Loader)
    {
        for (int Tick = 0; Tick < 2000; ++Tick)
        {
            const auto From     = std::chrono::steady_clock::now();
            auto       Finished = Loader.TakeFinished();
            Longest = std::max(Longest, std::chrono::duration<double, std::milli>(std::chrono::steady_clock::now() - From).count());
            if (Finished.has_value()) return Finished;
            std::this_thread::sleep_for(1ms);
        }
        return decltype(Loader.TakeFinished()) {};
    };
    {
        Lifecycle::BackgroundBuildSequence<Level> Loader {};
        for (int Number = 1; Number <= 8; ++Number) Loader.Start(Build(Number));
        auto Last = Await(Loader);
        Expect(Last.has_value() && Last->Built != nullptr && Last->Built->Number == 8, "after eight quick key presses the last level is shown");
        Expect(Built.load() <= 2, "levels that were skipped are not built");
        Loader.Start(Build(-1));
        auto Failed = Await(Loader);
        Expect(Failed.has_value() && Failed->Built == nullptr && Failed->Diagnostic == "broken file", "a failed build gives its reason once");
        Loader.Destroy(std::move(Last->Built));
        Loader.Start(Build(3));
    }
    Expect(Alive.load() == 0, "every level is destroyed, also when the program ends during a build");
    std::printf("      longest wait of the main loop %.3f ms\n", Longest);
    Expect(Longest < 20.0, "the main loop does not wait for a build of 60 ms");
}

void CheckLimits()
{
    bool Bounded = true; // [-]
    for (const uint32_t Generation : { 0u, 1u, 3u, 4u, 5u })
    {
        for (const uint32_t Lanes : { 1u, 4u, 8u, 16u })
        {
            Configuration::HostHardwareProfile Profile {};
            Profile.PcieLink.AchievableGeneration = Generation;
            Profile.PcieLink.LaneWidth            = Generation == 0u ? 0u : Lanes;
            Profile.TotalSystemRamBytes           = 16ull << 30u;
            const auto Limits = Configuration::HostHardwareProfile::DeriveAdaptiveLimits(Profile);
            Bounded = Bounded && Limits.SurfelUploadLimitPerTick >= 1.6 && Limits.SurfelUploadLimitPerTick <= Limits.LoadingUploadLimitPerTick;
            if (Lanes == 16u) std::printf("      PCIe %u x%-2u: %5.2f MB per tick, %5.2f MB while loading, %5.2f MB for surfels\n", Generation, Lanes, Limits.UploadLimitPerTick, Limits.LoadingUploadLimitPerTick, Limits.SurfelUploadLimitPerTick);
        }
    }
    Expect(Bounded, "the surfel share fits the headers and never exceeds the loading limit of the link");
}

} // namespace

int main()
{
    CheckPlacement();
    CheckSurfelUploads();
    CheckBackgroundBuild();
    CheckLimits();
    std::printf("%s\n", Failures == 0 ? "PASSED" : "FAILED");
    return Failures == 0 ? 0 : 1;
}
