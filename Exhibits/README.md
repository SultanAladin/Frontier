# Exhibits

Retain validation code, actual captures, and reproducible results here.

```text
<ValidationName>/
├── README.md   # Claim, reproduction steps, environment, revision, limitations
├── Code/       # Code producing retained results
├── Images/     # Actual captures when applicable
└── Results/    # Tables, reports, and measurements
```

Use technical names conforming to the naming skill. Do not create empty evidence placeholders.
Reuse production engine code rather than copy it. Do not claim a mirror proves native rendering parity.
See `Documentation/Rules/Evidence.md` at repository root.

## Current exhibits & validations

- `ArborealGrowth/`: `Arboreal` swamp tree generator validation & preview export (v2, 22 species).
- `HerbaceousGrowth/`: `Herbaceous` plant generator validation (31 species).
- `ShantyBuildings/`: `Shanty` / `Structural` generator validation (`317/320`; `Extended shack` `p5` rafter overload `37/40`, max `util 1.18`) & preview export.
- `MotionLab/`: Three.js creature/robot viewer, Desert rock formations (`Desert/`), tests, and tools (imported from `egoistm1inbox/Frontier@068a70b`).
- `Networking/`: Platform-refusal evidence and networking captures (moved from `VisualProof/Networking/` in `542d8e5`).
- `DensityAB/`: Density A/B comparison artifacts.
- `WorldPartition/`: World partition and portal bundle validation & docs.
- `ControlCentre/`: typography/theme interactions, downloaded font inventory, Windows package inspection.
- `UIFoundation/`: historical first-batch foundation, lifecycle, glyph, and CPU raster evidence.
- Additional domain exhibits: `CompleteRenderer/`, `ContentBrowser/`, `Diagnostics/`, `Docking/`, `EnvironmentPipeline/`, `GeometryPipeline/`, `IlluminationChain/`, `IndirectIllumination/`, `LogStream/`, `Notifications/`, `ProjectBrowser/`, `ProjectSpace/`, `RenderInfrastructure/`, `Renderer/`, `RendererPlanning/`, `SceneDirectory/`, `SpaceFormats/`, `TextureStudio/`.

> Note: `Exhibits/Images/` is not currently populated on this branch; older reference docs under `EnvironmentPipeline/`, `GeometryPipeline/`, `IlluminationChain/`, `IndirectIllumination/`, `LogStream/`, and `SceneDirectory/` predate removal of the nested `Frontier/` overlay (`90e5a57`).
