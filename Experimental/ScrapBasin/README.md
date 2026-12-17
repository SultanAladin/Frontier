====================================================================================================================================
🧩 SCRAP BASIN — SECOND SHACK BATCH
====================================================================================================================================

A rebuilt shack language for the Scrap Basin frontier art: six enclosures generated in Blender 5.0 from the four
supplied reference plates. Every surface is a procedurally synthesised texel family plus a paint tint, so the batch needs
no external image files and runs headless on a CPU-only box.

Version: `bpy==5.0.1`, Cycles CPU, 1152x648 at 44 samples per plate (~50-60 s each on 2 cores).

---------------------------------------------------------------------------------------------------------------------
                                                        THE BATCH
---------------------------------------------------------------------------------------------------------------------

| Mode | Reference plate | What the enclosure adds | Render |
|------|-----------------|-------------------------|--------|
| `gatehouse` | Rusted container gatehouse, teal/orange corrugation | Two container decks bridged over a drive-through, a raised gate tower carrying a lit sign, catwalk and marquee bulbs | `renders/shack_b2_gatehouse.png` |
| `tower` | Tall 4-storey stacked container tower | Four offset tiers on a braced leg frame, balconies, three neon trade signs, dishes, ladders, scaffold stair | `renders/shack_b2_tower.png` |
| `stilt` | Watercolour shanty shacks | Painted box on braced timber stilts, veranda roof, laundry line, tarpaulin over lapped sheet roof, tank and drum | `renders/shack_b2_stilt.png` |
| `yard` | Container market back-lot | Two container rooms and a sheet-wall fence round a court, stretched tarp on poles with guy ropes, fire drum with real light, seating, workbench | `renders/shack_b2_yard.png` |
| `workshop` | Container market with catwalk | Container workshop lifted on a steel frame, external stair, sheet awning, benches, gas bottles, spool, REPAIRS sign | `renders/shack_b2_workshop.png` |
| `market` | Container market and bonfire | Three trading bays under one lapped tarp run, counters with goods, shelf units, bulbs, hanging valance | `renders/shack_b2_market.png` |

Evidence:

- `renders/shack_b2_contact.png` — all six plates on one sheet.
- `renders/shack_b2_lineup.png` — the six enclosures standing together as a district.
- `renders/shack_b2_before_after.png` — previous branch batch (top) beside this batch (bottom).
- `renders/previous/` — the three previous-batch plates used in that comparison.

---------------------------------------------------------------------------------------------------------------------
                                                        MODULES
---------------------------------------------------------------------------------------------------------------------

| Module | Responsibility |
|--------|----------------|
| `texel_synthesis.py` | Forges seven texel families (`painted_sheet`, `galvanised_sheet`, `plywood`, `cloth`, `tarp`, `gravel`, `concrete`) at 1024 px: albedo, paint mask, shade, roughness, normal, height |
| `scrap_ledger.py` | 69 materials: 12 paint hues at three weathering grades, five tarp families, operators for glass, steel, flame, neon, cloth, plastic |
| `scrap_kit.py` | Primitives: sheet panels, walls with openings, roofs, canopies, railings, stairs, ladders, laundry, drums, crates, signs, neon, rubble |
| `scrap_enclosures.py` | The six builders plus shared container, catwalk, frame and canopy assemblies |
| `scrap_render.py` | Camera, key and counter sun, gradient sky, mist/bloom/vignette compositor, render writer |
| `scrap_batch_two.py` | CLI: modes, framing table, per-mode light, stats, optional `.blend` |
| `sheet_compose.py` | Contact sheets and before/after plates with a common resample height |

Regenerate the texels before any render, the ledger loads the PNGs and refuses to run without them:

    ①  python scrap_batch_two.py --mode gatehouse          # 1152x648, 44 samples, renders/shack_b2_gatehouse.png
    ②  python scrap_batch_two.py --mode all                # every mode in one pass
    ③  python scrap_batch_two.py --mode lineup             # district overview
    ④  python sheet_compose.py --rows 2 --columns 3 --out renders/shack_b2_contact.png renders/shack_b2_*.png

Add `--preview` for a fast shape check, `--mist 0` to rule haze out of a complaint, `--blend` to keep the scene.

---------------------------------------------------------------------------------------------------------------------
                                                     WHAT CHANGED
---------------------------------------------------------------------------------------------------------------------

- **Silhouette first.** Buildings are assembled from offsets: the gatehouse gained a tower above the long roof line, the
  tower's tiers are each a step off the one below, the stilt shack gained a veranda and porch roof, the yard became a
  court rather than two boxes.
- **One hull family plus one accent**, instead of a colour per panel. Teal hulls with mustard doors, rust hulls with
  bone signage, tangerine shanty with a mustard gable.
- **Closed solids.** Container bodies now carry a roof deck, a parapet and a warm interior liner, so windows read as dim
  rooms instead of black holes.
- **Canopies are built in plan.** `canopy_sheet` and `roof_sheet` work in world X/Y, which removed a whole class of
  floating, upside-down sheets that the plate-local rotation maths kept producing.
- **Light follows the camera.** The key sun is placed at `camera azimuth + 206` with a 34% counter sun, so no mode can be
  framed against a black facade again.

---------------------------------------------------------------------------------------------------------------------
                                                    KNOWN GAPS
---------------------------------------------------------------------------------------------------------------------

- The yard court is still read as tarps over boxes; it needs stalls, stacked produce and a lit interior wall to reach
  the reference's density.
- Market counters sit low in frame; a raised deck and hanging goods would read better than the current shelf silhouette.
- The tower base still has a loose scaffold stair that reads as a tangle from the chosen bearing.
- Night and dusk plates for the neon tower are designed but not rendered.
- No Windows GPU capture yet; all plates are CPU renders from the headless recipe below.

Headless recipe on Linux CI:

    python3 -m venv /tmp/bvenv && /tmp/bvenv/bin/pip install bpy==5.0.1
    LD_LIBRARY_PATH=/tmp/xstub /tmp/bvenv/bin/python scrap_batch_two.py --mode gatehouse

`/tmp/xstub` holds the `glX*` stubs that let `bpy` import without a display; `WARNING CUEW initialization failed`
before each render is harmless.
