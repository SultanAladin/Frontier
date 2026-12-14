# Sea Fish Library — exhibit evidence

## Claim

A procedural sea fish library (`Experimental/SeaFishLibrary/`) generates, renders and animates 36 species with no
external models or textures:

- 4 biological sections: Sharks (12), Koi (7), Tiger Fish (3), Exotic (14).
- 288,630 vertices / 535,041 triangles total; per species 7,130–9,479 vertices, 13,465–17,840 triangles, 7–11 parts.
- 19 static checks pass (geometry finiteness, unit normals, index bounds, triangle budget, palette ranges, seed
  determinism, seed variation, matrix sanity, environment presets).
- Shaders compile with zero GLSL errors; 36 hero stills, one application screenshot, 4 environment and 4 seed
  variants captured through the live WebGL2 page.
- Animation loop verified: two frames at different swim phases hash differently while a still (motion disabled) hashes
  identically.

🟢 Confirmed locally (Linux headless Chromium, SwiftShader software WebGL2).
🔴 Windows browser/GPU capture was not run in this environment; nothing here is a native C++ or Vulkan capture.

## Reproduction

From the repository root:

```bash
# 1. Static validation (no browser required)
node Exhibits/SeaFishLibrary/Code/SeaFishLibraryValidation.mjs

# 2. Serve the prototype (leave running)
node Experimental/SeaFishLibrary/tools/serve.mjs

# 3. Capture stills, sheets, application screenshot and render checks (needs puppeteer + Chromium)
node Exhibits/SeaFishLibrary/Code/CaptureSeaFishExhibit.mjs
```

`CaptureSeaFishExhibit.mjs` honours `SEAFISH_PAGE_URL` (default `http://127.0.0.1:4180/index.html?nothumbs&still`),
`SEAFISH_CHROMIUM` (executable override) and `SEAFISH_NODE_MODULES` (puppeteer location). The catalogue thumbnails are
baked by `Experimental/SeaFishLibrary/src/ThumbnailBake.js` at runtime; the PNG snapshot button exports the current view.

## Retained results

| File | Contents |
| --- | --- |
| `Results/SeaFishLibraryValidation.json` | Per-species measurements + all static checks |
| `Results/SeaFishLibraryValidation.md` | Human-readable measurement and check tables |
| `Results/SeaFishLibraryRenderCapture.json` | Image manifest, shader-compile result, motion-frame hashes, environment/seed sets |
| `Results/SeaFishLibraryUiInteractionChecks.json` | Card click, section filter, search, environment, seed, reseed, swim toggle, keyboard, drag and snapshot checks |

## Retained images

| File | Contents |
| --- | --- |
| `Images/Application.png` | Full 1440×900 viewer: catalogue with baked thumbnails, lionfish hero view, inspector, facts strip |
| `Images/<species>.png` × 36 | 1280×800 hero still of every species at its authored seed |
| `Images/Sheets/SheetAll36.jpg` | Contact sheet of all 36 species |
| `Images/Sheets/SheetSharks.jpg`, `SheetKoiAndTigerFish.jpg`, `SheetExotic.jpg` | Section contact sheets |
| `Images/Sheets/SheetEnvironments.png` | Great white shark under DeepReef, Abyss, ClearLagoon, Studio |
| `Images/Sheets/SheetSeeds.png` | Showa koi under seeds 1, 5, 17, 33 |
| `Images/Environments/*.png`, `Images/Seeds/*.png` | Individual presets for the two comparison sheets |

## Environment and revision

| Item | Value |
| --- | --- |
| Runtime | Node v22.22.3, Linux x64 |
| Browser | Headless Chromium (`@sparticuz/chromium`) with SwiftShader WebGL2 |
| Base revision | `e1ce5629e8927ea1fc1b11646df21e7332687e68` (`arena/a80ebce4-frontier`) |
| Uncommitted changes | New `Experimental/SeaFishLibrary/` and `Exhibits/SeaFishLibrary/` trees (this delivery) |

## Limitations and blockers

- All captures are software-rendered SwiftShader output at one frame time per still; frame-rate and hardware-GPU
  appearance are unmeasured.
- Thumbnail baking runs one species per animation frame and is slow under software rendering (~15 s for 36 thumbnails);
  on hardware GPUs it is near-instant.
- Anatomy is stylised (no mouth cavity, skeletal rig, individual gill filaments, or soft-body motion). The "realistic"
  claim covers silhouette, proportion, colouring, countershading, fin ray structure and pattern placement.
- `CaptureSeaFishExhibit.mjs` expects ImageMagick (`montage`, `convert`) for contact sheets; if absent, stills are
  still written and the manifest records `SheetNote`.
- The exhibit script requires a Chromium executable; this environment used a scratch-harness Chromium because the
  Playwright CDN and apt repositories were unreachable.
