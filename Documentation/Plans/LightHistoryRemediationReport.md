# Light History, Driving & Cockpit Remediation Report

> **Scope**: branch `arena/3b48aa68-frontier`, tested at `78c7210`. Three commits: driving, cockpit, light history.
> **Status**: proven on software Vulkan (SwiftShader) with the real AutoSpace binary. Not confirmed on a physical GPU.

## Root causes

| Symptom | Cause | Change |
| :--- | :--- | :--- |
| Lobby 4 cannot be driven | `EngineContent/Geometry/ControlledIntegrator.GeometrySpace` was git-ignored and missing; `LobbyLifecycle` discarded the diagnostic | File restored and whitelisted; every physics start failure is printed |
| No cockpit screens | They only exist while vehicle physics is active | Follows from the driving fix; `WorldRenderConfiguration::SecondaryView` keeps the in-car camera away from the main light history |
| Lobby 4 never averages on cards below 6 GiB | `RenderWorldViewport` released the temporal buffers on every tick, because Surfel GI in a level with a portal runs through this path | Buffers stay while they are in use |
| One moving object degrades the whole screen | Screen-wide flags (`LightsChanged`, `GeomMoved`, `LumTopoChanged`) and a light signature that held every shadow caster position | Rejection per pixel and per surfel; full reset only for a light that is added, removed or switched, and for a level load |
| Wrong history on moving objects | The radiometric path had camera motion only; the Surfel path had translation and yaw only | Rigid transform per instance (`GpuSurfelInstanceMotion48`, binding 53) |
| Two reflections of one lamp | History looked up at the reflected point instead of its mirror image; emitters drawn by the traced and the analytic term | Mirror-image reprojection that follows the reflected instance; the two terms share one weight |
| Light passes through walls | Unshadowed residual lamps and pods | Residual lamps and the strongest pod receive a shadow ray |

## Diagnostics

- `FRONTIER_TEMPORAL_LOG=1` prints one line per tick with the state of the light history, and the reason whenever it is dropped.
- `--motion-proof=<orb|arealight|dolly|camera|object|switch|drive|hmi|levels>` runs a scripted, deterministic motion through the ordinary game loop and captures live and converged frames (`--proof-dir`, `--proof-warm`, `--proof-live`, `--proof-converge`, `--proof-references`).

## Open

- Confirmation on a GTX 1650 SUPER, in AutoSpace and in the editor, including GPU time.
- The editor has no cockpit display code. The Surfel pass itself does not draw cockpit displays.
