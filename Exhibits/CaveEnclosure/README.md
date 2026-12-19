# Cave Enclosure - validation evidence

Evidence for `Experimental/CaveEnclosure/` (generator `cave-enclosure.js` plus
the HTML app). All numbers below are produced by the code in
`Exhibits/CaveEnclosure/Code/` from the same generator the browser app uses.

## What the images show

`Images/CaveEnclosureProofSheet.png` (see individually named files alongside it):

| Image | Reading |
| --- | --- |
| `MainChamberView.png` | Raymarched interior of the Main Chamber from a high south vantage: bowl floor, west wall, passage doorways |
| `SkylightView.png` | Skylight Chamber looking up the shaft to the daylight opening |
| `GrottoView.png` | Crystal Grotto floor looking back at its passage doorways (limestone profile; crystals are browser-app formations, not part of the field raymarch) |
| `PlanSlice.png` | Top-down plan at y = 1.0 m: 8 branching chambers joined by bent passages - visibly a network, not a tunnel. Bright = deep cavity, dark = rock |
| `DevelopedSection.png` | Longitudinal section unfolded along entrance -> main -> crystal -> skylight (101 m route), showing chamber heights and the passage between them |

The raymarched views sample the exported field grid (0.85 m cells) with the
same strata/sediment shading rules as the app's vertex colours, simplified.
They are **not browser GPU captures**: no browser binary was available in the
sandbox (the Three.js CDN loads in the user's browser, outside the sandbox
network allowlist). Compilation alone was not treated as runtime proof; the
generator itself is exercised end-to-end in Node below.

## Reproduce

```bash
# 1. Validation (writes Results/*.json, reference-cave.json, cave-field.f32)
node Exhibits/CaveEnclosure/Code/CaveEnclosureValidation.mjs

# 2. Evidence images (needs numpy + Pillow; use a venv on Debian/Ubuntu)
python3 -m venv /tmp/evidence-venv
/tmp/evidence-venv/bin/pip install numpy pillow
/tmp/evidence-venv/bin/python Exhibits/CaveEnclosure/Code/RenderCaveEvidence.py
```

Tested: Node v22.22.3, Python 3.11.2 venv with numpy 2.4.6 / Pillow 13.0.0,
on `arena/038b6fac-frontier` after fast-forwarding in the
`arena/e6fa901f-frontier` commits (WorldPartition, PixelReserve, Breakpoint).
No GitHub Actions were triggered or needed.

## Results summary (seed 7, limestone, from `Results/CaveEnclosureValidation.json`)

| Check group | Result |
| --- | --- |
| Determinism | Same seed identical layout; seed 8 differs |
| Chamber centres | Field -6.75 .. -3.16 m (all deep inside cavity) |
| Passage waypoints | 50/50 inside the cavity (field < -0.4 m) |
| Adjacency | 8/8 chambers connected; Main-Echo-Crystal loop present |
| Openings | Skylight shaft field -2.18 m at top face; entrance mouth -3.32 m at south face |
| Main Chamber height | Floor -3.91 m, ceiling 10.57 m (14.5 m tall) |
| Flood fill (1.4 m grid) | 100.00% of inside samples in one connected cavity for seeds 1, 7, 42, narrow+rough (0.7x passages, 1.2 m noise) and small-chambers variants; no chamber missed |
| Surface extraction (0.85 m) | 32,532 triangles; mean \|field\| at vertices 0.021 m (max 0.160 m); 11 triangles (0.034%) opposed at tube-merge creases, rest aligned with inward normals |
| Formations | 81 stalactites, 65 stalagmites, 4 columns, 38 boulders, 14 crystal clusters; stalactite ceilings sit on the field (max \|field\| 0.000 m at placement points) |
| Walking tour simulation | 11/11 passage legs walked end-to-end by an agent mirroring the app's walk constants (step-up, collision, ground snap) |
| Serialization | JSON round-trip exact (20,313 bytes); TOML carries 8 chamber + 12 passage tables incl. `profile_identifier` |

Total: **21/21 checks passed**.

## Known limitations

- **East Descent pitch**: the climb out of the Lower Chamber via the East
  Descent is a steep bent pitch. The blind walking agent does not complete
  that reverse leg (recorded in `Results/CaveEnclosureValidation.json` under
  `climbRouteAttemptsFromLowerChamber`); the Descent Passage reverse climb
  does complete. Both routes are connected per flood fill, and Fly mode is
  the intended way up the pitch. Not hidden: the walking-tour check covers
  the 11 walkable legs only.
- **Field raymarch vs browser render**: evidence views are renders of the
  exported 0.85 m field without formations, water or the browser's finer
  0.65/0.45 m extraction. They prove the cavity topology and surface
  placement, not the browser's final shading.
- **Seed portability**: reproducing a cave from its seed in another language
  requires matching the generator's seeded random sequence exactly; the
  exported JSON/TOML specification is the portable contract (see the
  prototype README).
- No Windows binary is involved; this is an HTML/JS prototype plus a
  dependency-free generator intended as the reference for a Frontier port.
