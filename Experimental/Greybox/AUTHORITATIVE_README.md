# Authoritative Specification — Unified Greybox Demo

> **Status: AUTHORITATIVE.** Read this document and each prototype folder's `README.md` before building the unified demo from `Experimental/Greybox/`. Do **not** repeat known errors documented in the source folders.

---

## 1. Unified Demo & Level Structure

- Combine all **6 prototypes** in `Experimental/Greybox/` into **one unified playable demo**.
- Levels are **discrete, distinct locations reached through portals** — **not laps**.
- Architecture should be extensible toward infinite procedural levels later, using **discrete handcrafted/selectable locations** now so each mechanism can be tested reliably.
- Each location showcases its own unique biome, mechanics, and species/creatures.
- Vehicles and environments may be reused or recreated, **except where an authoritative source is designated below**.

## 2. Authoritative Prototype Sources & Mandatory Fixes

| Folder | Authoritative Role | Mandatory Fixes / Constraints |
| :--- | :--- | :--- |
| [`01_BisonStampede/`](01_BisonStampede/README.md) | **Authoritative vehicle physics** (`src/game/vehicle/vehicle.ts`: four-strut ray-cast rigid body, friction-budget tyres, spin-out response) + Bison Stampede gameplay (flank/with/against, breakaway charges, destruction, dust, ground vibrations). | Keep these vehicle physics authoritative for prototyping. |
| [`02_LeviathanRun/`](02_LeviathanRun/README.md) | Utility AI, occupancy maps, Thompson-sampling bandit, and hard non-intersecting spine clearance (`src/sim/leviathan.ts`). | Preserve hard body clearance so segments do not overlap. |
| [`03_LeviathanSpecimens/`](03_LeviathanSpecimens/README.md) | **Best creature specimens** (8 species in `src/game/creatures/species.ts`). | **Fix the creature/leviathan necks.** **Remove/replace all old textures** from this demo — do not carry them forward. **Bloom Stalker (`bloom`)**: disguise as **realistic, cinematic-grade giant flowers** (roses, layered petals, varied blooms) blended into matching giant flora so unsuspecting players barely notice before it strikes. |
| [`04_LeviathanCentipedeSnakes/`](04_LeviathanCentipedeSnakes/README.md) | **Best centipede movement** (`scolopendra`) and **more natural snake behaviour**. | **Centipedes must NOT fly in the air** (jumping is allowed, sustained flight is not). Place snakes in a **forest location**; **make snakes longer and much more realistic** (anatomy, proportions, locomotion, behaviour). |
| [`05_LeviathanBodiesMechanisms/`](05_LeviathanBodiesMechanisms/README.md) | **Best centipede body & overall bodies** (7 species) + sophisticated mechanisms (`encircle`, `vacuum`, `breach`, `coil`, `constrict`, `roar`, `echo`, `sprint`, `shroud`). | Reuse designs such as **`tricone`**, **`centipede`**, and **`lotus`** across different seeds. |
| [`06_BisonStampedeV2/`](06_BisonStampedeV2/README.md) | **Best bison animations** (`src/bison/`) and **stampede audio** (`src/game/audio.ts`). | Use alongside `01_BisonStampede/`'s authoritative vehicle physics. |

## 3. Rendering Constraints

- **NO BLOOM in renders.** Do **not** add a bloom post-processing pass, emissive glow wash, or bloom shaders anywhere in the demo.
- Keep lighting, materials, and atmosphere clean, grounded, and readable without bloom.

## 4. UI & Editor Layout (Authoritative — Project Zero Editor)

- **Use [`ProjectZeroEditor/`](ProjectZeroEditor/README.md)** (copied into `Experimental/Greybox/ProjectZeroEditor/` from `eosclient0001-rgb/Frontier@5da60bb2fd79bb3fb9b8008ebf03b8704f40a7b1`) as the **authoritative UI shell, layout, and styling reference**.
  - Visual reference render: [`ProjectZeroEditor/Images/ProjectZeroEditorOverview.png`](ProjectZeroEditor/Images/ProjectZeroEditorOverview.png).
- **Theme: black / dark minimal charcoal** (verbatim tokens from `ProjectZeroEditor/Editor.css`):
  - Shell / canvas background: **`#090909`**
  - Card surfaces: **`#161616`–`#181818`**, `16px` radius, hairline border **`1px solid #ffffff0d`**
  - Inputs / numeric pills: **`#000000`**
  - Buttons / slider tracks: **`#222222`** (hover `#2e2e2e`, active `#383838`), slider filled `#454545`, unfilled `#242424`, thumb `#e0e0e0`
  - Text: **`#f0f0f0`**, muted **`#8a8f98` / `#919191`**, font **`DM Sans`** (`13px`, weight `300`)
- **Do NOT clutter the UI.** Keep the viewport clean, minimal, and focused on testing the scene and mechanics.
- **Three-region layout**:
  - **Left panel — Outliner** (scene/demo hierarchy):
    - **Levels** — list of all discrete portal locations; selecting a level exposes its controls and properties in the Inspector plus a **switch to load/jump directly to that level**.
    - **Players** — player vehicle(s)/character(s).
    - **Creatures** — species instances and groups (bison, centipedes, forest snakes, Bloom Stalkers, leviathans, etc.).
    - **Other Elements** — portals, props, destructibles, environment, audio, and FX systems.
  - **Center — Live Viewport** (uncluttered, no bloom).
  - **Right panel — Inspector** (properties for the currently selected Outliner item):
    - **Level selected**: location-specific controls, parameters, mechanics toggles, seed/environment settings, and a **Switch to Level** action.
    - **Player selected**: authoritative vehicle physics parameters, controls, and state.
    - **Creature selected**: creature-specific properties including **difficulty**, **size**, count/density (where applicable), behaviour/aggression, and seed/variant.
    - **Other element selected**: only the properties relevant to that element.

## 5. Debug Views

- Include **toggleable debug views** (off by default so the live viewport stays uncluttered) so developers can inspect what is happening under the hood:
  - **AI & Navigation**: utility scores, target/state labels, occupancy probability grids, and steering arcs.
  - **Clearance & Physics**: hard non-intersecting spine clearance radii, collision shapes/bounds, contact points, and authoritative four-strut suspension/tyre forces & spin-out budget.
  - **Grounding / Movement**: contact state for centipedes (verifying jumping only, no flight) and hooves/serpent ground contact.
  - **Animation & Rigging**: skeleton/bone overlay, joint angles, and footfall/contact state.
  - **Disguise & Ambush**: Bloom Stalker reveal/trigger radii and disguised-vs-revealed state.
  - **Performance & Rendering**: frame time, draw calls, triangle counts, LOD tiers, and active level/entity stats.
- Expose debug-view toggles cleanly (e.g. inside the Inspector or a compact collapsible debug section) without cluttering the dark-theme viewport.

## 6. Future Mechanisms Backlog (Not Yet Added)

- Additional creature mechanisms & relative object/asset files are staged in [`07_MotionLabBacklog/`](07_MotionLabBacklog/README.md) from [`egoistm1inbox/Frontier` (`arena/9e11a5e4-frontier`)](https://github.com/egoistm1inbox/Frontier/tree/arena%2F9e11a5e4-frontier) (`068a70bb`): Crab Bot, T-Rex, Eagle, Hippo, Snake/Viper, Mosquito Swarm, Shark Pack, and baseline Bison/Leviathan assets.
- Do **not** assume these are required in the initial unified demo pass — they are queued for future locations/mechanisms.
