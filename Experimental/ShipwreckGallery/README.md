# Shipwreck Surfaces

Two playable-scale shipwrecks generated as continuous geometry and rendered headless with Cycles: a
timber galleon broken open in a desert dune field, and a welded steel freighter snapped in two on a
reef shelf. Every surface is procedural. There are no sampled image maps, no photogrammetry, and no
AI-generated imagery anywhere in the pipeline.

- Preview site: `Site/index.html` (serve it, do not open by file path)
- Generators: `Generate/`
- Frames: `Images/`
- Measured scene record: `Results/SceneMetrics.json`
- Render log: `Results/RenderLog.jsonl`

## What is in the scenes

| Scene   | Contents                                                                                                                                                                |
|---------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Desert  | 38 m carvel galleon, carved breach, exposed frames, cambered planking, bulwark with cap rail and posts, standing and severed masts, shrouds and ratlines, castles, stores, 64 m rusted steel coaster with plate seams, containers, deck crane, funnel, portholes and railings, dune field with ripples, mesas, dust haze |
| Abyss   | 78 m freighter forward half on its beam, 52 m after half listing with propeller and rudder, complementary fracture faces, containers spilled on the floor, 26 m collapsed wooden brig, reef shelf, silt banks, coral, sea fans, kelp, fish school, marine snow, rippled surface, water medium with shafts |

## Geometry approach

| Stage          | Mechanism                                                                                                                  |
|----------------|----------------------------------------------------------------------------------------------------------------------------|
| Hull           | Analytic station section per longitudinal station: keel rocker, superelliptic bilge, flare, tumblehome, cambered deck ribbon. Two mirrored quad grids, no poles, no boxes. |
| Planking       | Timber shells cut strake valleys into the girth parameter; steel shells get welded butt seams plus eight raised strakes.      |
| Structure      | Transverse frames swept along the inner shell, wales, bulwarks with cap rails and posts, masts with hoops and tops.           |
| Fittings       | Cannons omitted by choice; winches, hatches, capstans, wheels, barrels, crates, chains, anchors, containers, cranes, propellers, ladders, railings, portholes. |
| Damage         | Ellipsoidal breach volumes delete faces; a boundary pass displaces the tear; solidify exposes plate thickness so edges read torn. |
| Ground         | One analytic height field drives both the fine sand patch and the surrounding dune ring, so the two meshes cannot disagree.   |
| Growth         | Coral clusters and sea fans are seated on the shell surface normal; algae patches and kelp distribute on the seabed.           |
| Medium and light | Dust or water volume with noise-stretched density for shafts, one physical sun, flat materials with a per-vertex weathering field. |

## Flat materials

Materials are Principled BSDF with solid constants only: base colour, metallic, roughness, IOR. Surface
variation comes from two places, both geometry or attribute based:

1. Real relief: strake valleys, plate seams, dent and buckle displacement, torn boundary edges.
2. A per-vertex `Weather` colour attribute multiplied into base colour and roughness, which breaks up
   long plate runs without a single texture lookup.

`Results/SceneMetrics.json` records the exact constants used in each scene.

## Reproduce

```bash
# 1. Headless Blender runtime (installs bpy, builds display-library stubs)
bash Generate/PrepareRuntime.sh

# 2. Render every gallery view (CPU, Cycles, denoised) — appends to Results/RenderLog.jsonl
bash Generate/RenderAll.sh

# 3. Export glTF per scene and write SceneMetrics.json
Generate/RunHeadless.sh Generate/ExportInterchange.py

# 4. Assemble the static preview site
python3 Generate/BuildSite.py

# 5. Serve it (bind all interfaces for a proxied preview)
python3 -m http.server 8080 --bind 0.0.0.0 --directory Site
```

Individual views:

```bash
Generate/RunHeadless.sh Generate/RenderGallery.py --scene desert --view desert_hero
Generate/RunHeadless.sh Generate/RenderGallery.py --scene abyss --view abyss_propeller
```

## Verification

| Check                                        | Result                                                        |
|----------------------------------------------|---------------------------------------------------------------|
| Desert scene builds headless                 | 🟢 277 mesh objects, 719,720 triangles with modifiers evaluated (`Results/SceneMetrics.json`) |
| Abyss scene builds headless                   | 🟢 527 mesh objects, 586,965 triangles, no GPU or display server |
| Geometry is procedural, no image sampling     | 🟢 every mesh comes from `Generate/*.py`; the material archive holds no image texture nodes |
| Flat material archive                         | 🟢 35 materials, constants only, listed with metallic/roughness/IOR in `Results/SceneMetrics.json` |
| Frames rendered                               | 🟢 7 views, 1600×900 / 1600×700, 96–128 samples, one line per view in `Results/RenderLog.jsonl` |
| glTF export                                   | 🟢 `Site/assets/wreck_desert.glb` (19.3 MB), `Site/assets/wreck_abyss.glb` (10.3 MB) |
| Windows runtime                               | 🔴 not tested here: all rendering is headless Linux CPU Cycles   |

## Limitations

- Rendering is CPU-only in this environment (2 cores): a 1600×900 frame at 128 samples takes roughly
  seven to eleven minutes of wall clock. Frames are OpenImageDenoise cleaned, so they are
  look-development plates rather than final marketing stills.
- Silhouette and relief are the priority. At these sample counts the finial detail of the rigging
  reads slightly soft; the geometry carries far more than the frames show.
- No normal, roughness, or AO maps are authored. If a target engine needs them, bake from the generated
  geometry; the relief is all real displacement, so baking is straightforward.
- Break faces are open shells after solidify: keep two-sided rendering or patch them for collision.
- The fish school and marine snow are instanced for the render; export keeps the prototype mesh.
