# Aircraft Parametric Modelling (Experimental)

## Purpose

Parametric, reference-driven AAA-oriented modelling of two representative combat aircraft:

| Aircraft | Class | Role in study |
| -------- | ----- | ------------- |
| Mitsubishi A6M2 Model 21 "Zero" | WW2 piston fighter | WW2 baseline (cowl, radial, propeller, gear, tail-dragger) |
| Lockheed Martin F-22A Raptor | 5th-gen jet fighter | Modern baseline (chines, DSI intakes, canted fins, thrust-vectoring nozzles, internal bays) |

The generator builds the meshes procedurally (lofted fuselages, NACA 4-digit wings, detailed parts) in
metres, validates dimensions against published specifications, and exports:

- `EngineContent/AircraftArchives/<Aircraft>/<Name>.obj` + `.mtl` — broad-compatibility mesh archive
- `EngineContent/AircraftArchives/<Aircraft>/<Name>.glb` — glTF 2.0 binary with embedded PBR textures
- `EngineContent/AircraftArchives/<Aircraft>/Textures/` — base colour, roughness, and normal maps (2K/512)
- `Exhibits/AircraftValidation/Images/` — proof renders (perspective + three-view)
- `Exhibits/AircraftValidation/Results/Validation.json` — measured vs published dimensions

The archives under `EngineContent/AircraftArchives/` are tracked via a `.gitignore` whitelist entry
(same pattern as `MaterialArchives`/`EnvironmentArchives`) and are fully reproducible from the
generator (fixed random seeds), so the models ship with the branch and can be rebuilt bit-identically.

## Tools

- `AircraftGeometry.py` — mesh primitives: superellipse fuselage lofts, NACA airfoil lofts, controls, cylinders, cones, wheels, missiles.
- `AircraftTextures.py` — procedural PBR painting: IJN Ame-iro + hinomaru, RAM grey, panel lines, rivets, weathering, stencils.
- `AircraftParametricGenerator.py` — assembly, OBJ/GLB export, software proof renders, validation driver.
- `BuildAircraftBlender.py` — Blender import + look-dev (Principled BSDF, studio lighting, turntable cameras).

### Run

```bash
pip install numpy pillow trimesh
cd Experimental/Aircraft
python3 AircraftParametricGenerator.py --aircraft all
# optional, inside Blender 3.x/4.x for final AAA polish:
blender --python BuildAircraftBlender.py -- --aircraft all
```

## Reference specifications (published)

| Quantity | A6M2 Zero | F-22A Raptor |
| -------- | --------- | ------------ |
| Length | 9.06 m | 18.90 m |
| Span | 12.00 m (11.0 m folded) | 13.56 m |
| Height | 3.05 m | 5.08 m |
| Wing area | 22.44 m², aspect 6.4 | 78.04 m² |
| Powerplant | Nakajima Sakae-12, 940–950 hp, 3-blade 2.90 m prop | 2× Pratt & Whitney F119-PW-100, 35,000 lbf each |
| Armament | 2×20 mm Type 99, 2×7.7 mm Type 97 | 1×20 mm M61A2, 6× AIM-120 + 2× AIM-9 internal, 4 external stations |

Sources: Wikipedia (A6M Zero), Lockheed Martin F-22 product card, GlobalSecurity and AerospaceWeb F-22 specification pages (fetched 2026-12-18).

## Design notes

- Coordinate system: X right, Y aft, Z up; nose at −Y. GLB export converts to glTF Y-up.
- Wings use NACA 4-digit sections (Zero: 2% camber, ~15% root thickness, elliptical taper; F-22: thin 5% supersonic sections, 42° leading-edge sweep, linear taper).
- Fuselage cross-sections are superellipses (Zero n=2 round cowl; F-22 n≈3 faceted chines) lofted through published station positions.
- Ailerons, flaps, elevators, and rudders are separate lofts with hinge gaps so they animate later.
- SolidArc (`Editor/AuthoringTools/Modelling/SolidArc/`) is referenced by the upstream baseline brief but is not present in this checkout; Blender Python is the working DCC path until SolidArc lands.

## Known limitations (proof-of-concept quality target, AAA path defined)

- Proof renders sample textures per-face (blocky markings in PNGs); the OBJ/UV and GLB assets carry proper per-texel mapping and look correct in any glTF viewer or Blender.
- Wing textures cannot distinguish upper/lower surfaces through a single UV set; underside colour banding is approximate.
- Engine internals (cockpit, wheel wells, gear retraction, bay mechanisms) are simplified geometry.
- Rebuild determinism: texture noise uses fixed seeds; re-running reproduces byte-identical maps.
