# Sea Fish Library

Procedural sea fish generator and WebGL2 specimen viewer: 36 species across Sharks, Koi, Tiger Fish and Exotic forms,
built from parametric profile curves, swept fin surfaces and a procedural skin shader. No textures or model files are
loaded — every vertex, colour and pattern is generated from the species recipe at runtime.

## Run

```bash
node Experimental/SeaFishLibrary/tools/serve.mjs
# then open http://127.0.0.1:4180/
```

`serve.mjs` is a zero-dependency Node static server (Windows, macOS and Linux). ES modules do not load from `file://`,
so the server is required. Optional URL parameters: `?species=<id>`, `?section=<name>`, `?nothumbs` (skip catalogue
thumbnail baking), `?still` (disable the animation loop for deterministic headless captures).

Controls: click a catalogue card or use the arrow keys to change specimen; drag the viewport to orbit (or spin the
turntable), scroll to zoom, double-click to reset the view. The right inspector switches environment presets, mutation
seed, swim amplitude, cadence and fin flutter, and exports the current view as a PNG.

## Modules

| Module | Role |
| --- | --- |
| `src/ProfileCurves.js` | Monotone-cubic profile curves, key-list interpolation, Catmull-Rom splines, seeded sequence, hex↔linear colour |
| `src/FishGeometry.js` | Builds the polygon surface: body loft with snout/tail caps, pectoral/pelvic/anal/dorsal/caudal fins, eyes, teeth, barbels, cephalofoil, rostrum, lure, spikes, seahorse rings |
| `src/FishShaders.js` | GLSL sources: vertex swimming wave + fin flutter; fragment skin (gradient, strips, bands, bars, ribbon, spots, patches, maze, mark, scales, speckle, gills, eye, glow, iridescent sheen, tri-light + environment reflection); underwater backdrop with caustics and god rays |
| `src/FishSchema.js` | Normalises a species recipe into the uniform profile and resolves seed-derived variation |
| `src/RenderMath.js` | Column-major matrix and orbit camera math |
| `src/FishRenderer.js` | WebGL2 renderer: shader compilation, per-part VAOs, uniform binding, environment presets, image capture |
| `src/FishSpecies.js` | 36 species recipes (12 sharks, 7 koi, 3 tiger fish, 14 exotic) |
| `src/FishFacts.js` | Biological reference facts shown beside each specimen |
| `src/ThumbnailBake.js` | Offscreen thumbnail baker for the catalogue |
| `src/main.js` | Application UI and automation bridge (`window.__SeaFishLibrary`) |
| `tools/serve.mjs` | Local static server |

## Pipeline

```text
FishSpecies entry → BuildFishGeometry(Species, { Seed }) → NormalizeSpeciesSpecification(Species, Seed)
                  → FishRenderer.UploadSpecies(Species, { Seed }) → FishRenderer.Render({ Time, Motion, Azimuth, … })
```

Species recipes carry `Body` profiles, `Palette` (hex list, expanded to 16 linear slots), `Pattern` groups
(`Body`, `Surface`, `Stripe`, `Band`, `Bar`, `Ribbon`, `Spot`, `Patch`, `Maze`, `Mark`, `Scale`, `Speckle`, `Gill`, `Glow`,
`Eye`), `FinStyle` plus per-fin `Style` overrides, `Fins`, optional `Hammer`, `Rostrum`, `Lure`, `BodySpikes`,
`Body.Ridges`, `Body.SpinePath`/`Rings`, `Barbels`, `Teeth`, `Eyes` and `Behaviour`.

## Verification and evidence

- Static validation: `node Exhibits/SeaFishLibrary/Code/SeaFishLibraryValidation.mjs`
- Headless WebGL2 capture: `node Exhibits/SeaFishLibrary/Code/CaptureSeaFishExhibit.mjs` (needs a Chromium/Playwright
  install and the server above running)
- Retained results, stills and the application screenshot: `Exhibits/SeaFishLibrary/`

## Limitations

- Validation was performed with software WebGL2 (SwiftShader) in headless Chromium on Linux; a hardware-GPU or Windows
  browser session has not been captured.
- Anatomy is stylised: no skeletal rig, mouth interior, individual gill filaments or soft-body collision. Fins are thin
  swept surfaces with a shader-driven flutter, not a physics simulation.
- The seed control perturbs proportions, palette ordering/tone and pattern placement; it is a bounded mutation, not a
  full redesign.
