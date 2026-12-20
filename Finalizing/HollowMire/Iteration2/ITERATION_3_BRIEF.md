# Hollow Mire — Iteration 3 of 5 Refinement Brief

**Baseline (Iteration 2, rated 5/10):** `Finalizing/HollowMire/Iteration2/app/`
**Original Iteration 2 archive:** `Finalizing/HollowMire/Iteration2/refining-hollow-mire-prototype.zip`
**Prior Iteration 1 archive:** `Finalizing/HollowMire/Iteration1/`

## User Verdict on Iteration 2 (5/10)
Iteration 2 still reads as simplified / low-poly / barely changed from Iteration 1. **This next pass (Iteration 3) MUST be a major realism leap — no minimal patches, no shortcuts, no low-poly placeholders.** You are explicitly permitted to go **high-poly** on hero trees, branches, root arches, fallen trunks, mud/water meshes, and textures.

## Exact Defects Found in Iteration 2 + Mandatory Fixes

### 1. High-Poly Single Clean Topology Trees & Realistic Branches (`src/cypress.ts`)
- **Defect in Iter 2:** Trunk uses only `24` radial vertices with tiny `3×2` rectangular hole portals (`~10`-vertex pinched branch loops), `limb()` stops at `depth = 1` with `6` rings and hard-coded `[3, 2, 2, 2]` forks, and `rootArchGeometry` / `fallenTreeGeometry` still concatenate disconnected low-poly tubes (`12–14` radial segments) via `mergeGeometries()`.
- **Mandatory Fix:**
  - Raise trunk & primary/secondary limb resolution substantially (**go high-poly**: e.g. `40–64` radial segments on hero trunks, `16–24` on primary limbs, `10–14` on secondary/tertiary branches, smooth ring-spacing along bends so curves never kink or facet!).
  - Every tree MUST be **1 single clean watertight manifold topology** (shared indexed vertices across smooth flared branch collars & root junctions — Euler characteristic `2`, zero pinched/stretched quads, zero intersecting cylinder seams, zero disconnected sub-meshes!).
  - Build **3–4 branching orders** (trunk → gnarled primary boughs → asymmetric secondary branches → fine drooping twigs) with natural taper, bark fluting, elbow crooks, and Catmull-Rom/Laplacian collar smoothing.
  - Upgrade **canopy foliage**: replace flat repeated billboards with denser curved multi-card sprays / modeled twig fans using high-res (`1024px`) crisp alpha-cutout leaf & needle textures, crown-core self-shadowing AO, and backlit subsurface translucency.

### 2. Multiple Swamp Tree Species (`src/cypress.ts`, `src/plants.ts`)
- **Defect in Iter 2:** Only one species (`cypress()`).
- **Mandatory Fix:** Add **at least 4 distinct, anatomically believable swamp tree species** (each clean manifold high-poly topology + species-specific bark tint/foliage):
  1. **Bald Cypress** (fluted flared buttress, cypress knees emerging from mud/water, flat layered feathery canopy, Spanish moss curtains) — Normal & Giant Colossal variants.
  2. **Water Tupelo / Swamp Gum** (swollen bottle-shaped base, twisted spreading crown, broader glossy olive-green leaf clusters, strong autumn crimson/gold tint).
  3. **Swamp Live Oak / Weeping Bay** (thick low-forking horizontal sprawling boughs heavily draped in hanging moss & vines, dense rounded canopy).
  4. **Dead Standing Snags / Skeleton Trunks** (peeling sun-bleached bark, snapped jagged limbs, bracket fungi / moss shelves, occasional hollow trunk cavities).
- Keep the instant **Normal ↔ Giant Colossal** toggle working across the forest.

### 3. Natural Arching Roots (STOP Forcing Them Onto Every Spline!) (`src/plants.ts`, `src/cypress.ts`)
- **Defect in Iter 2:** `archStops` (`src/plants.ts:722–740`) stamps 12 cookie-cutter `rootArchGeometry` arches perpendicular to every single road spline (`main`, `west`, `east`, `cut_w`, `cut_e`), looking forced and artificial like tunnel ribs.
- **Mandatory Fix:**
  - **REMOVE** mechanical spline-aligned arch stamping across every route.
  - Spawn **organic, asymmetrical arching roots** only where a **real massive bankside tree physically sits next to the bank, river, or hollow** — roots must visually **emerge out of that tree's actual buttress flare**, arch asymmetrically over uneven ground/mud/water (some low knee-loops, some sweeping diagonal boughs/root spans, a few giant hero arches over key scenic spots & river bends), and dive naturally back into the opposite mudbank.
  - Vary span, height, thickness, skew, twist, and braiding dramatically — zero identical repeating arches, zero forced tunnel rhythm on every path.

### 4. Fallen Trees as Real Natural Obstacles & Dead Trunks (`src/plants.ts`, `src/cypress.ts`)
- **Defect in Iter 2:** Only 3 `fallenTreeGeometry` templates placed randomly off-road (`if (c.distance(fx, fz) < 4.5) continue`), zero gameplay/navigation interaction.
- **Mandatory Fix:**
  - Build richer **fallen mossy logs, hollow split trunks, snapped uprooted rootballs** (with tangled dirt-caked exposed roots, splintered wood ends, bark peeling, shelf mushrooms, fern & moss growth along top surfaces).
  - Place them naturally as **real obstacles & cover**: angled partially across route shoulders/cutoffs (forcing a weave around or slow crawl over one low tapered end), half-submerged across river bends (splitting water flow + accumulating duckweed/algae behind them!), leaning broken against standing trees, and **dead standing trunks** scattered throughout the flooded bayou.
  - Register fallen log colliders/height bumps accurately so the off-road 4×4 physically bumps over low sections and collides/slides cleanly against solid trunk cores.

### 5. Proper Up-Close-Only Plant Interaction (`src/shaders.ts`, `src/plants.ts`, `src/engine.ts`)
- **Defect in Iter 2:** `actorRadius` (`3.2–4.6 m`) and `distY` (`3.4–4.2 m`) trigger broad shader push far away from the player/car, and plants snap rigidly back instead of physically bending & recovering on real contact.
- **Mandatory Fix:**
  - Keep **distant plants completely unaffected** by the player/car — restrict contact interaction strictly to an **up-close bubble** matching actual body/chassis/wheel footprint (e.g. player `~1.0–1.5 m`, 4×4 wheels/body `~1.6–2.4 m`, tight vertical height bounds!).
  - Switch smoothly **only when up close** from subtle mathematical wind sway into **true physical displacement + spring-damped recovery trail** (persistent contact map or ring-buffer of recent foot/wheel positions so brushed ferns, grasses, reeds, hanging vines, and lily pads part realistically around the exact contact point, bend away from motion vector, flatten under tires, and **slowly bounce/oscillate back** after the player/car moves past!).
  - Anchor grasses/ferns/reeds strictly at roots (`uv.y = 0`) and hanging vines strictly at branch attachments (`uv.y = 1`). Zero sliding roots, zero premature bending from metres away.

### 6. Overhaul Water, Mud & Algae to Photorealistic Bayou Quality (`src/shaders.ts`, `src/plants.ts`, `src/course.ts`)
- **Defects in Iter 2:**
  - Water (`KIND 3`) **reuses `mudN` (the mud normal map!)** as its water ripple map (`texture2D(mudN, p*.27+flow1)`), lacks true refracted depth lookup over submerged roots/mud, and produces blurry/flat reflections.
  - Mud (`KIND 0`) looks like flat tinted `brown_mud_03` with basic linear wet darkening — no glossy water puddles in tire ruts, no meniscus edges, no rich organic mud/peat/leaf-litter variation.
  - Algae (`KIND 7`) uses flat instanced `PlaneGeometry` sticker decals painted with soft blurry canvas circles floating at `+0.012` above water.
- **Mandatory Fixes:**
  - **Water (`KIND 3`):**
    - Replace `mudN` with **dedicated multi-octave procedural tileable water normals / Gerstner + curl flow ripples** running genuinely downstream along the river flow vector.
    - Add **true screen-space / bed-refraction distortion** so submerged mud, roots, logs, and rocks visibly refract beneath amber-tea shallows.
    - Deepen **Beer-Lambert tannin/peat absorption** (clear amber-brown over 5 cm mud → olive murky mid → rich dark emerald-peat abyss), **subtle sunlit caustics** in shallow sand/mud beds, **crisp contact foam/organic scum meniscus** around EVERY submerged trunk, knee, rock, bank, and fallen log, and **higher-res cleaner planar reflections**.
  - **Mud & Terrain (`KIND 0`):**
    - Build rich **multi-material triplanar/splat ground shading**: glossy dark wet chocolate-peat mud with **standing mirror puddles pooling inside actual tire ruts**, rougher cracked dry-clay ridges, damp olive mossy banks, rotting cypress leaf-litter/twigs around tree bases, and slick specular Fresnel highlights on wet mud slopes.
    - Increase puddle/rut micro-contrast and contact AO under roots, logs, and fallen trunks.
  - **Algae & Duckweed (BOTH shader-blended AND real 3D geometry):**
    - **Kill the blurry floating decal-plane look!**
    - Blend **organic cellular duckweed carpets & wispy filamentous swamp algae** directly into the water surface shader driven by **real depth, calm-eddy flow speed, and shoreline/log accumulation** (thick bright-olive mats trapped behind fallen logs, cypress knees, and calm coves; torn drifting ribbons in faster river currents; clear dark mirror lanes in main flow!).
    - Layer **sharp high-res instanced duckweed frond clusters + tiny water-fern/salvinia tufts** strictly along the thickest mats for crisp close-up silhouette & real specular wetness when inspecting right at waterline.

---

## Delivery & Quality Gate
1. Work in `Finalizing/HollowMire/Iteration2/app/` (keep `refining-hollow-mire-prototype.zip` untouched), or copy forward to `Iteration3/` if preferred.
2. Deliver a **clearly transformative realism upgrade** — do not return another small tweak pass.
3. Verify: `npx tsc --noEmit`, `npm run build`, `checks/geometry.ts` (ALL tree species pass watertight manifold Euler characteristic `2`!), and zero WebGL/shader compile errors.
4. Confirm in your final report: exact polycounts per tree species (before vs after), before/after list of changed systems, and any remaining compromises honestly noted.
