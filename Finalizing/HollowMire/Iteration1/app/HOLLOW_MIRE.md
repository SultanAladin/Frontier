# Frontier / Hollow Mire — WebGL prototype

This standalone prototype uses `Experimental/Levels/Remastered20` on Frontier branch `arena/e6fa901f-frontier` as its reference. It replaces the HTML demo's environment generator and view with a Vite/React inspector, not the native editor. It does not modify the remote repository.

## Run and inspect

- `npm install`, `npm run dev`; production: `npm run build` and serve the entire `dist/` directory, including the six texture files. Requires WebGL 2. A hardware-accelerated browser is recommended.
- Start at `?seed=48271`. Use R or shuffle for a new seed. Load a numeric seed in the settings panel. Units are metres, +Y up, north along -Z.
- WASD fly, Shift boost, Q/E descend/ascend. Drag to look, double-click for pointer capture where available, Escape to release. Arrow keys also rotate. Home resets the view. Touch uses the left stick plus drag in the scene.
- Tab opens the environment panel. M toggles audio after a user gesture, H toggles the HUD. Switching season resets foliage to its seasonal default. Use the checkbox for a manual override.
- `npx tsx checks/geometry.ts` checks edge pairing, Euler characteristic, unused vertices, loop closure, sampled turn radius and nonlocal route separation. These are regression samples, not exhaustive geometric or vehicle validation.

## Porting boundaries

- `course.ts`: seeded LCG (32-bit wraparound), simplex terrain and closed centripetal Catmull-Rom. The terrain queries a spatial index of half-metre samples along the relaxed arc-length spline. Keep generator ordering and random draws stable to reproduce a seed. Terrain uses shared position/normal buffers with tile-specific indices.
- `cypress.ts`: trunk wall openings become the first ring of each root or branch. The woody mesh has shared indexed joints, not a concatenation of cylinders. Leaf and Spanish moss cards are separate instances so the canopy can change without rebuilding wood. Edge tests do not rule out visual self-intersection between branches.
- `plants.ts`: instanced procedural interpretations of bald cypress, Spanish moss, marsh fern, sedge, cattail, white water-lily pads and broadleaf arrowhead (Sagittaria latifolia). Fern pinnae use alpha cutouts on curved fronds; arrowhead has modeled lobes and petioles. These are not scanned specimens. Instances are spatially batched and distance culled.
- `ripples.ts`: 48 m local 192² height and velocity field, fixed 30 Hz steps, moving window, absorption at dry cells, depth-dependent coupling. Add vehicle contact impulses at the same point as the camera interaction. This is a 2.5D surface approximation, not a fluid volume or flood routing simulation.
- `engine.ts` and `shaders.ts`: orthographic sun depth, reflected camera, scene color/depth, then jittered 32-sample volumetric integration to scene depth. The light map is cached until relocation or foliage change; moving fronds do not regenerate the entire shadow map every frame. The reflection clips submerged geometry. Software rasterizers use lower render budgets, GPU backpressure and reduced idle refresh.
- `audio.ts`: Web Audio synthesized wind, water, insects and animal calls. Wind follows camera motion and elevation, shoreline samples drive water gain/pan. These are synthesized, not location recordings.

The course is for inspection. Vehicle physics, track homologation, native collisions, AI, lap logic, C++/Vulkan conversion and target-machine frame-time certification are not included. Extreme water levels intentionally inundate sections. Confirm clearance and suspension response with the actual vehicle footprint before accepting any generated route for racing.

## Texture sources

Poly Haven CC0 diffuse and OpenGL normal maps at 1K: [Bark Brown 02](https://polyhaven.com/a/bark_brown_02), [Brown Mud 03](https://polyhaven.com/a/brown_mud_03), [Forest Ground 04](https://polyhaven.com/a/forest_ground_04). Other plant and sign textures are generated at runtime.
