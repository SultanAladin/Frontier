# `Engine/GeometrySpace/Procedural/`

> **TL;DR**: Extensible procedural geometry framework (`IProceduralGeometryGenerator`, `ProceduralGeometryRegistry`, `ProceduralGeometryAsset`) hosting 5 generator subsystems wired into `CMakeLists.txt` (45 references).

---

## Subdirectories & Root Files

| Path | Summary |
| :--- | :--- |
| `ProceduralGeometry.{h,cpp}` | Core registry, domain enum (`Analytic`, `ParametricSurface`, `Botanical`, `Architectural`, `Automotive`), and generator registration hooks |
| `Arboreal/` | Swamp tree generator v2 (22 species; `ArborealGenerator`, `SwampTreeLibrary`, `CrownGrowth`, `PalmGrowth`, `RootGrowth`, `LimbSurfaceWelder`, `VascularSolver`, `LeafBlueprint`, `CompoundLeafBlueprint`, `FruitBlueprint`) — validated by `Exhibits/ArborealGrowth/` |
| `Botanical/` | Botanical species schema, thin-leaf SDF, welded manifold, thumbnail baker, and world partition helpers (`BotanicalGenerator`) |
| `Herbaceous/` | Herbaceous plant generator (31 species; `HerbaceousGenerator`, `SwampPlantLibrary`, `BloomBlueprint`, `FernBlueprint`, `FloatletBlueprint`, `LaminaBlueprint`, `ShootGrowth`, `StandConstruction`) — validated by `Exhibits/HerbaceousGrowth/` |
| `Shanty/` | Procedural shanty building generator (`ShantyGenerator`) — validated by `Exhibits/ShantyBuildings/` |
| `Structural/` | Structural framing & enclosure builders (`BuildingAssembly`, `EnclosureConstruction`, `LoosePlastic`, `StockSurface`, `StoreroomGenerator`, `AssemblyAudit`, `ConstructionAlgebra`) |

## Build & Verification

- Registered in root `CMakeLists.txt` (`18` `Arboreal/*.cpp`, `11` `Herbaceous/*.cpp`, `6` `Structural/*.cpp`, `1` `Shanty/ShantyGenerator.cpp`, plus `Botanical/` and `ProceduralGeometry.cpp`).
- Standalone validation suites: `Exhibits/ArborealGrowth/Code/ArborealGrowthValidation.cpp` (22 species, passed), `Exhibits/HerbaceousGrowth/Code/HerbaceousGrowthValidation.cpp` (31 species, passed), `Exhibits/ShantyBuildings/Code/ShantyBuildingsValidation.cpp` (`317/320`; pre-existing `Extended shack` `p5` rafter overload `37/40`, max `util 1.18`).
