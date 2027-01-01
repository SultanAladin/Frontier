// Switches AutoSpace lobbies as the keys 1 to 8 do: once on the main thread with SelectStudioLobby, once on the loader thread.
// Measures how long the main thread is blocked and compares the scenes that both ways build. Needs no GPU.
// Exit code: 0 passed, 1 failed, 2 not run.

#include "Source/Gameplay/AutoSpaceLifecycle.h"

#include <algorithm>
#include <chrono>
#include <cstdio>
#include <filesystem>
#include <string>
#include <thread>

using namespace AutoSpace;

namespace
{

using Clock = std::chrono::steady_clock;

[[nodiscard]] double MeasureSince(Clock::time_point Start)
{
    return std::chrono::duration<double, std::milli>(Clock::now() - Start).count(); // [ms]
}

/** Counts of a scene that have to be the same for both ways. */
struct SceneContent
{
    std::size_t Instances = 0u, Triangles = 0u, Clusters = 0u, Materials = 0u, AreaLights = 0u, Lamps = 0u, Cameras = 0u; // [-]
    double      Places    = 0.0; // [m]

    bool operator==(const SceneContent&) const = default;
};

[[nodiscard]] SceneContent CountScene(AutoSpaceLifecycle& Session)
{
    SceneContent Content {};
    const auto&  Scene = Session.AccessLobbyLifecycle().AccessWorldScene();
    Content.Instances  = Scene.ClusterInstances.size();
    for (const auto& Instance : Scene.ClusterInstances)
    {
        Content.Triangles += (Instance.PyramidAsset != nullptr) ? Instance.PyramidAsset->Triangles.size() : 0u;
        Content.Clusters += (Instance.PyramidAsset != nullptr) ? Instance.PyramidAsset->Clusters.size() : 0u;
        Content.Places += Instance.WorldTranslation.X + Instance.WorldTranslation.Y * 3.0 + Instance.WorldTranslation.Z * 7.0;
    }
    Content.Materials  = Scene.MaterialRegister.QuerySlotCount();
    Content.AreaLights = Scene.AreaLights.size();
    Content.Lamps      = Scene.PhotometricRadiators.size();
    Content.Cameras    = Session.InspectLobbyLifecycle().InspectCameraPresets().size();
    return Content;
}

} // namespace

int main()
{
    std::setvbuf(stdout, nullptr, _IOLBF, 0u);
    AutoSpaceLifecycle Session {};
    std::string        Diagnostic {};
    if (!Session.Initialize(std::filesystem::path(FRONTIER_REPO_ROOT_DIR) / "Projects/AutoSpace", true, Diagnostic, StudioLobbyId::StudioLobby1Cyclorama))
    {
        std::printf("not run: %s\n", Diagnostic.c_str());
        return 2;
    }
    bool Passed = true;
    for (int Number = 2; Number <= 9; ++Number)
    {
        const auto Wanted  = static_cast<StudioLobbyId>((Number - 1) % 8 + 1);
        const auto Earlier = static_cast<StudioLobbyId>((Number - 2) % 8 + 1);
        // The first load writes the files of the acceleration archive, so both measured loads read the same files
        (void)Session.SelectStudioLobby(Wanted, Diagnostic);
        (void)Session.SelectStudioLobby(Earlier, Diagnostic);
        const auto Direct = Clock::now();
        Passed            = Session.SelectStudioLobby(Wanted, Diagnostic) && Passed;
        const double       Blocked = MeasureSince(Direct); // [ms]
        const SceneContent Before  = CountScene(Session);
        (void)Session.SelectStudioLobby(Earlier, Diagnostic);

        const std::size_t Shown   = CountScene(Session).Instances;
        StudioLobbyId     Arrived = Earlier;
        const auto        Start   = Clock::now();
        Session.StartStudioLobbyLoad(Wanted);
        double Longest = MeasureSince(Start); // [ms] - Longest call of the switch on the main thread
        double Tick    = 0.0;                 // [ms] - Longest simulation tick while the loader runs
        int    Ticks   = 0;                   // [-]
        bool   Kept    = true;                // [-]
        Diagnostic.clear();
        while (true)
        {
            const auto Call      = Clock::now();
            const bool Harvested = Session.HarvestStudioLobby(Arrived, Diagnostic);
            Longest              = std::max(Longest, MeasureSince(Call));
            if (Harvested || !Diagnostic.empty())
            {
                break;
            }
            const auto Step = Clock::now();
            (void)Session.ExecuteInteractiveTick(1.0 / 60.0);
            Tick = std::max(Tick, MeasureSince(Step));
            Kept = Kept && CountScene(Session).Instances == Shown;
            ++Ticks;
            std::this_thread::sleep_for(std::chrono::milliseconds(4));
        }
        const double Ready = MeasureSince(Start); // [ms]
        const auto   Swap  = Clock::now();
        Session.ActivateHarvestedLobby();
        const double Swapped = MeasureSince(Swap); // [ms]
        const bool   Same    = Arrived == Wanted && CountScene(Session) == Before;
        const bool   Encoded = Session.AccessLobbyLifecycle().AccessWorldScene().PreparedContent != nullptr;
        const bool   Good    = Same && Kept && Encoded && Diagnostic.empty() && Longest < 5.0;
        Passed               = Good && Passed;
        std::printf("lobby %d: main thread blocked %8.1f ms before, %6.2f ms to start or ask and %6.2f ms to swap now; ready after %8.1f ms with %4d ticks in between, longest tick %6.1f ms; %zu objects, %zu triangles, scene %s  %s\n",
                    static_cast<int>(Wanted), Blocked, Longest, Swapped, Ready, Ticks, Tick, Before.Instances, Before.Triangles, Same ? "equal" : "DIFFERENT", Good ? "ok" : "FAILED");
    }

    // Keys pressed in a row: only the last lobby arrives
    for (const int Number : { 2, 3, 4, 5 })
    {
        Session.StartStudioLobbyLoad(static_cast<StudioLobbyId>(Number));
    }
    StudioLobbyId Arrived  = StudioLobbyId::StudioLobby1Cyclorama;
    int           Arrivals = 0; // [-]
    while (Session.QueryStudioLobbyLoading())
    {
        Arrivals += Session.HarvestStudioLobby(Arrived, Diagnostic) ? 1 : 0;
        std::this_thread::sleep_for(std::chrono::milliseconds(2));
    }
    Session.ActivateHarvestedLobby();
    const bool Last = Arrivals == 1 && Arrived == StudioLobbyId::StudioLobby5EditorialBts;
    std::printf("four keys in a row: %d lobby arrived, number %d  %s\n", Arrivals, static_cast<int>(Arrived), Last ? "ok" : "FAILED");

    // A load is given up, and the session ends while another one runs
    Session.StartStudioLobbyLoad(StudioLobbyId::StudioLobby2ForestStage);
    Session.DiscardStudioLobbyLoad();
    const bool Dropped = !Session.QueryStudioLobbyLoading();
    Session.StartStudioLobbyLoad(StudioLobbyId::StudioLobby3RacingGarage);
    Session.Finalize();
    std::printf("dropped load and exit during a load  %s\n", Dropped ? "ok" : "FAILED");
    Passed = Passed && Last && Dropped;
    std::printf("lobby switch: %s\n", Passed ? "PASSED" : "FAILED");
    return Passed ? 0 : 1;
}
