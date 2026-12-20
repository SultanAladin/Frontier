# Finalizing · Hollow Mire — Iteration 1 of 5

**Folder:** `Finalizing/HollowMire/Iteration1/`
**Original archive:** `Finalizing/HollowMire/Iteration1/high-fidelity-swamp-prototype.zip` (from commit `8a7c493`, "Swamp Refined v1")
**Live app source:** `Finalizing/HollowMire/Iteration1/app/`
**Live preview:** `http://0.0.0.0:5191/` (Vite 7 dev server, `allowedHosts: true`)

## What Was Upgraded in Iteration 1

1. **Floating green algae & duckweed mats** (`plants.ts`, `shaders.ts` `KIND 7`)
   - Organic procedural duckweed + filamentous swamp algae clusters placed along river/creek edges and calm coves (leaving open lanes for water reflections).
   - Bob on the 2.5D wave field and physically drift/part around the player/car wake.
2. **Hanging vines** (`plants.ts`, `cypress.ts`, `shaders.ts` `KIND 8`)
   - Cascading leafy swamp vines hanging from tree limb undersides and underneath every root arch.
   - Pendulum-anchored at the top (`uv.y = 1`), swaying with gusts and whipping/parting when you pass through them.
3. **Gigantic sprawling roots onto the road** (`cypress.ts` `sprawlingRootGeometry`, `plants.ts`, `course.ts` `roadBumps`)
   - Serpentine gnarled buttress roots snaking from roadside cypresses into the mudbanks and onto road shoulders.
   - Registered as crawlable low-profile bumps (`vehicleHeight`) so the 4×4 test car rides over them with real suspension motion.
4. **Split-pathway road network (many routes → 1 exit)** (`course.ts`)
   - 5 interconnected routes converging to one shared `EXIT 01` beacon gantry: `main` (Causeway), `west` (Bayou Slough), `east` (Highbank Ridge), `cut_w` (West Cutoff), `cut_e` (East Cutoff).
   - Bisected by a winding **main river channel** (~240–248 m) + secondary oxbow creek with fordable crossings.
5. **Editor-style visible splines** (`splines.ts`, `P` key)
   - Toggleable color-coded 3D Catmull-Rom tubes, control-point diamond nodes, dashed ground drop-lines, animated directional flow chevrons toward `EXIT`, Start/Exit rings, and vertical Exit beacon pillar.
   - Mirrored live on the circular topographic radar.
6. **Improved tree branches & layered leaves** (`cypress.ts`, `plants.ts`)
   - Higher-density multi-order cypress forks with richer `tips`, `moss`, and `vines` anchors.
   - Upgraded feathered bald-cypress needle sprays + warm backlit subsurface translucency shader.
7. **Normal ↔ Giant Colossal trees toggle** (`cypress.ts`, `plants.ts`, `C` key)
   - Both watertight manifold (`Euler characteristic = 2`) Normal and Colossal patriarch sets built at matched forest sites for instant zero-reload swapping.
8. **Fallen mossy trees** (`cypress.ts` `fallenTreeGeometry`, `plants.ts`)
   - 20 uprooted rootball trunks with broken stub limbs resting half-submerged along the river and beside bends (toggleable).
9. **Gigantic braided root arches over roads & rivers** (`cypress.ts` `rootArchGeometry`, `plants.ts`)
   - 12 road arches across all routes + 5 river arches (span `13.6–18.4 m`, clearance `5.4–8.0 m`) draped with hanging vines so players and the 4×4 weave directly through them.
10. **Dense tree distribution** (`plants.ts`)
    - Increased candidate placement (`2250` attempts) around the entire basin with tighter spacing and lush corridor framing.
11. **Realistic AAA-quality procedural Web Audio** (`audio.ts`, `M` key)
    - Humid cypress-forest convolution reverb bus, dual-band gust-linked stereo wind, 12-probe lapping river water, layered crickets/cicadas, stereo bank bullfrogs, distant barred owl + songbirds, creaking wood groans, plant brush rustle, water splash bursts, and full 4×4 engine/mud-churn/water-ford audio.
12. **Interactive wind + player/car proximity plant physics** (`shaders.ts`)
    - Travelling mathematical gust waves along `windDir` (slider `0–250%`).
    - Smooth radial + velocity-based deflection for nearby plants, vines, lily pads, and algae mats anchored strictly at roots/top anchors.
13. **WASD free camera + optional drivable off-road 4×4 test car** (`vehicle.ts`, `V` key)
    - Free WASD/Q/E/Shift fly camera by default.
    - Toggle `Drive` (`V`) for a 4-wheel terrain-responsive off-road buggy with pitch/roll/suspension, mud drag/sink/slip, water ford wakes into `ripples.ts`, mud/water spray particles, trunk collision slide, roof light bar, and sleek speedometer/mud HUD (`Space` brake, `F` snap to nearest route).
14. **Realistic swamp water** (`shaders.ts` `KIND 3`, `ripples.ts`)
    - Beer-Lambert tannin/peat exponential depth absorption (amber-tea shallows → dark emerald bayou), dual-layer drifting flow micro-normals, shoreline scum/pollen ring, thin calm-pocket algae film, planar mirror reflection, subsurface jade backscatter, and crisp sun sparkle.

## Verification
- `npx tsc --noEmit` — PASS
- `npm run build` (`dist/index.html`, singlefile) — PASS (`3.47s`)
- `checks/geometry.ts` — 6/6 Normal & Colossal cypresses watertight (`Euler characteristic = 2`); 4/4 seeds verified with 5 routes → 1 exit + winding river.
- Live HTTP check on `http://127.0.0.1:5191/` (Host `5191-sandbox.e2b.app`) — `200` on index + all 6 PolyHaven PBR textures.

## Controls
- `W A S D` — Move camera / Drive 4×4
- `Q / E` — Descend / Ascend (Free cam)
- `Space` — Brake (4×4) · `F` — Snap 4×4 to nearest route
- `V` — Toggle Free Cam ↔ Drive 4×4
- `P` — Toggle Editor Splines
- `C` — Toggle Normal ↔ Giant Colossal Trees
- `M` — Toggle AAA Audio
- `R` — New Seed · `Tab` — Environment Panel · `H` — Hide HUD · `Home` — Reset View
