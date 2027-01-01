/*============================================================================================================================================
                                                          AUTOSPACELIFECYCLE.H
============================================================================================================================================*/
// 🧩 Top-level project runtime lifecycle for AutoSpace orchestrating RuntimeLifecycle, WorldHost, and LobbyLifecycle inside MainWorld

#pragma once

//------------------------------------------------------------------------------------------------------------------------
//                                                        INCLUDES
//------------------------------------------------------------------------------------------------------------------------

#include "Engine/Configuration/BuildConfiguration.h"
#include "Engine/Lifecycle/RuntimeLifecycle.h"
#include "Engine/Lifecycle/RuntimeWorldHost.h"
#include "Source/Gameplay/LobbyLifecycle.h"
#include "Source/Policies/AutoSpacePolicies.h"

#if FRONTIER_PROFILE_EDITOR
#include "Engine/Components/Panes/OutlinerPanel.h"
#endif

#include "Engine/Lifecycle/BackgroundBuildSequence.h"

#include <cstdint>
#include <filesystem>
#include <memory>
#include <string>

namespace AutoSpace
{

//------------------------------------------------------------------------------------------------------------------------
//                                                       STRUCTURES
//------------------------------------------------------------------------------------------------------------------------

struct AutoSpaceLoopMetrics
{
    uint64_t                TotalFixedStepsExecuted  = 0ull; // [count] - Total deterministic fixed simulation steps completed
    uint64_t                PresentationTicksCount   = 0ull; // [count] - Total outer presentation ticks completed
    double                  SimulatedElapsedSeconds  = 0.0;  // [s]     - Cumulative deterministic simulated time
    double                  LastInterpolationAlpha   = 0.0;  // [-]     - Last presentation blend factor [0..1)
    uint32_t                LoadedGeometryInstances  = 0u;   // [count] - Baked geometry count in MainWorld.WorldSpace (0)
    bool                    SunEnabled               = false;// [-]     - True when Solar ephemeris is active in MainWorld.WorldSpace
    bool                    SkyAtmosphereEnabled     = false;// [-]     - True when Rayleigh/Mie sky medium is active in MainWorld.WorldSpace
    bool                    BootLoadedFromDisk       = false;// [-]     - True when Projects/AutoSpace/ TOML chain loaded cleanly
    bool                    MainWorldLoaded          = false;// [-]     - True when Content/Worlds/MainWorld.WorldSpace loaded cleanly
    bool                    WorkerChannelsRunning    = false;// [-]     - True when opt-in ExecutionChannels are active
    bool                    AssetStreamRunning       = false;// [-]     - True when opt-in DocumentStreamThread is active
    bool                    NetworkingRunning        = false;// [-]     - True when opt-in NetworkingExtension (EOS + Photon + UDP) is active
    LobbyLifecycleTelemetry LobbyTelemetry           {};   // [-]     - Active LobbyPolicy geometry, lights, particles & Outliner counts
};

//------------------------------------------------------------------------------------------------------------------------
//                                                    AUTOSPACELIFECYCLE
//------------------------------------------------------------------------------------------------------------------------

/** Holds a lobby with everything that is built together with it. */
struct PreparedStudioLobby
{
#if FRONTIER_PROFILE_EDITOR
    /** Declared before the lobby, which still uses it while it is destroyed. */
    std::unique_ptr<Frontier::OutlinerPanel> Outliner {};
#endif
    std::unique_ptr<LobbyLifecycle> Lobby {};
    LobbyPolicy                     Policy {};
};

class AutoSpaceLifecycle
{
public:
    AutoSpaceLifecycle() = default;
    ~AutoSpaceLifecycle() noexcept;

    AutoSpaceLifecycle(const AutoSpaceLifecycle&)            = delete;
    AutoSpaceLifecycle& operator=(const AutoSpaceLifecycle&) = delete;

    [[nodiscard]] bool Initialize(
        const std::filesystem::path& ProjectRootPath,
        bool                         ForceHeadlessWindow,
        std::string&                 OutDiagnostic,
        StudioLobbyId                InitialLobby = StudioLobbyId::StudioLobby1Cyclorama);

    // Switches active lobby inside the same MainWorld.WorldSpace level (zero level switching)
    [[nodiscard]] bool SelectStudioLobby(StudioLobbyId Lobby, std::string& OutDiagnostic);

    /** Starts building a lobby on a thread of its own; the active lobby keeps running. A second request replaces the first. */
    void StartStudioLobby(StudioLobbyId Lobby);

    /** Returns a lobby that is ready to be shown, or null; a failed build gives a reason. Never waits. */
    [[nodiscard]] std::unique_ptr<PreparedStudioLobby> TakeStudioLobby(std::string& OutDiagnostic);

    /** Shows a prepared lobby and returns the earlier one, which the GPU may still be reading. */
    [[nodiscard]] std::unique_ptr<PreparedStudioLobby> ActivateStudioLobby(std::unique_ptr<PreparedStudioLobby> Prepared);

    /** Destroys an earlier lobby away from the main thread, after the GPU has finished with it. */
    void RetireStudioLobby(std::unique_ptr<PreparedStudioLobby> Earlier);

    uint32_t RunBoundedTicks(uint32_t MaximumOuterTicks, double WallStepSeconds = 1.0 / 60.0) noexcept;
    [[nodiscard]] bool ExecuteInteractiveTick(double WallStepSeconds) noexcept;

    [[nodiscard]] bool VerifyProjectContracts(std::string& OutDiagnostic) const;

    [[nodiscard]] bool Suspend() noexcept;
    [[nodiscard]] bool Resume() noexcept;
    void               Finalize() noexcept;

    [[nodiscard]] AutoSpaceLoopMetrics                   InspectMetrics() const noexcept;
    [[nodiscard]] const AutoSpacePolicyBundle&           InspectPolicies() const noexcept { return Policies; }
    [[nodiscard]] const std::filesystem::path&           InspectRepositoryRoot() const noexcept { return RepositoryRoot; }
    [[nodiscard]] LobbyLifecycle&                        AccessLobbyLifecycle() noexcept { return *Lobby; }
    [[nodiscard]] const LobbyLifecycle&                  InspectLobbyLifecycle() const noexcept { return *Lobby; }
    [[nodiscard]] Frontier::Lifecycle::RuntimeLifecycle& AccessRuntimeLoop() noexcept { return RuntimeLoop; }
    [[nodiscard]] Frontier::Lifecycle::RuntimeWorldHost& AccessWorldHost() noexcept { return WorldHost; }
#if FRONTIER_PROFILE_EDITOR
    [[nodiscard]] const Frontier::OutlinerPanel&         InspectOutliner() const noexcept { return *EditorOutliner; }
#endif

private:
    static void DispatchFixedStep(double FixedDeltaSeconds, uint64_t FixedStepOrdinal, void* Payload) noexcept;
    static void DispatchPresentationStep(double InterpolationAlpha, double WallDeltaSeconds, void* Payload) noexcept;

    void OnFixedSimulationStep(double FixedDeltaSeconds, uint64_t FixedStepOrdinal) noexcept;
    void OnPresentationStep(double InterpolationAlpha, double WallDeltaSeconds) noexcept;

    Frontier::Lifecycle::RuntimeLifecycle RuntimeLoop    {};
    Frontier::Lifecycle::RuntimeWorldHost WorldHost      {};
#if FRONTIER_PROFILE_EDITOR
    std::unique_ptr<Frontier::OutlinerPanel> EditorOutliner = std::make_unique<Frontier::OutlinerPanel>();
#endif
    std::unique_ptr<LobbyLifecycle>       Lobby          = std::make_unique<LobbyLifecycle>();
    std::filesystem::path                 RepositoryRoot {};
    AutoSpacePolicyBundle                 Policies       {};
    AutoSpaceLoopMetrics                  Metrics        {};
    bool                                  Initialized    = false;

    /** Declared last, so its thread has ended before anything else is released. */
    Frontier::Lifecycle::BackgroundBuildSequence<PreparedStudioLobby> LobbyLoader {};
};

} // namespace AutoSpace
