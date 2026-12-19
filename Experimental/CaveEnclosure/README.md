# Frontier Cave Enclosure

A reusable cave generator for any environment: interconnected chambers joined by
bent passages, carved as one signed-distance rock volume. It is deliberately
**not a tunnel** - there is no single straight tube. The cave is a network:

- 8 chambers: Entrance Threshold, Main Chamber, Echo Chamber, Deep Pool Chamber,
  Crystal Grotto, Skylight Chamber, Lower Chamber (deep pit chamber), Sealed Alcove.
- 12 passages: bent, width-varying routes between chambers, including a northern
  **loop** (Main - Echo - Crystal - Main), a skylight shaft open at the top face,
  an entrance mouth open at the south face, and a dead-end alcove spur.
- Rock surface from surface-nets extraction of the field, with fractal rock noise,
  strata colour banding, sediment floors and damp low areas baked per vertex.
- Formations sampled against the real field: stalactites, stalagmites, columns,
  boulders, crystal clusters and glowing wall points.
- Six environment profiles change rock, water, formations, light and atmosphere
  without changing the topology: Limestone Cavern, Ice Cave, Crystal Geode,
  Magma Cave, Sandstone Cave, Fungal Grotto.

## Run it

Serve this folder over HTTP (ES modules do not load from `file://`), for example:

```bash
python3 -m http.server 8000 --bind 0.0.0.0   # from Experimental/CaveEnclosure/
```

then open `http://localhost:8000/`. Three.js r170 loads from the jsDelivr CDN
(same pattern as `Experimental/Breakpoint`); an internet connection is needed
for that one dependency. Everything else is local: `index.html` and
`cave-enclosure.js`.

| Action | Input |
| --- | --- |
| Move (walk) | `W A S D`, `Shift` run, `Space` jump, mouse drag look, double-click for pointer lock |
| Move (fly) | `W A S D` + `E`/`Q` rise/sink, mouse drag look, `Shift` boost, wheel fly speed |
| Orbit | Drag orbits the cave, wheel zooms; the near rock face is see-through from outside |
| Cutaway | Slider slices the rock with a clipping plane (dollhouse view) |
| Go to a chamber | Chamber list in the panel (flights there in walk/fly mode) |
| Tour | `Tour` button flies between every chamber until you take over |
| Labels / Survey | Toggle buttons top-right (`L` toggles labels, `V` cycles camera mode) |

Walk mode includes rock collision, a 0.9 m step-up scramble for ledges and bowl
slopes, and gravity. The steep pitches out of the Lower Chamber are climb/fly
routes - use Fly mode there.

## Reuse it in any environment

`cave-enclosure.js` has no rendering dependency. It runs in the browser, in
Node, or as the reference algorithm for the Frontier C++ port:

```js
import {
    CreateCaveEnclosureSpecification,   // seeded topology (chambers + passages)
    BuildCaveEnclosureGrid,             // sample the signed-distance field
    ExtractCaveEnclosureSurface,        // surface-nets polygon surface
    EvaluateCaveEnclosureField,         // field query: <0 cavity, >0 rock
    FindCaveFloorHeightMetres,          // floor / ceiling queries for placement
    SampleCaveFormations,               // stalactites, columns, boulders, crystals
    SerializeCaveEnclosureJson,         // portable specification (snake_case keys)
    SerializeCaveEnclosureToml,         // same specification as Frontier TOML
} from "./cave-enclosure.js";

const Specification = CreateCaveEnclosureSpecification({
    Seed: 7, PassageWidthScale: 1, ChamberScale: 1, VerticalityScale: 1,
    NoiseAmplitudeMetres: 0.8, StrataFrequencyPerMetre: 0.55,
    ProfileIdentifier: "limestone",
});
const Grid = BuildCaveEnclosureGrid(Specification, 0.65);
const Surface = ExtractCaveEnclosureSurface(Specification, Grid);
```

Exports from the panel: **JSON** and **TOML** specifications list every chamber
(centre, radii, yaw, lobes) and every passage waypoint with its radius, plus the
profile parameters and bounds. TOML keys are snake_case to match the existing
Frontier TOML conventions (`toml++` in C++). **Import JSON** in the panel
restores an exported cave exactly, chamber for chamber.

Porting note: exchange specifications, not just seeds. The seeded layout uses a
JavaScript mulberry-style generator; a C++ port that must reproduce a cave from
the seed alone has to match that generator bit-for-bit (see
`CreateSeededRandom` in `cave-enclosure.js`), otherwise import the exported
JSON/TOML specification and evaluate the same primitives (yawed ellipsoids and
tapered capsules, smooth-min union, fractal value noise) - the specification is
the portable contract.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The cave app: profiles, controls, walk/fly/orbit cameras, minimap, tour, export/import |
| `cave-enclosure.js` | Dependency-free generator: topology, rock field, surface extraction, formations, serialization |
| `Exhibits/CaveEnclosure/` | Validation code, results, field export and rendered evidence |

Evidence and limitations are recorded in the exhibit README. The HTML app is a
browser prototype; it does not by itself prove a C++ Vulkan render of the same
cave.
