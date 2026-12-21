# Game Rules — Phase Checkpoint

🔴 **Anti-drift checkpoint:** re-read this file at the start of every turn and before starting any new
phase; confirm compliance aloud before acting. These rules are set by the user; no agent may weaken them.

## Session identity

| Field | Value |
|---|---|
| Repository | https://github.com/SultanAladin/Frontier |
| Branch | `arena/f00e340e-frontier` |
| Baseline commit | `e1ce5629e8927ea1fc1b11646df21e7332687e68` |
| Branch note | The request text named `arena/e6fa901f-frontier`; this session runs on `arena/f00e340e-frontier` and all work stays on the session branch. |
| Phase 0 delivered | 2026-12-21 |

## Hard rules (read every turn)

1. 🔴 **No engine edits without permission.** Never modify engine/core code without explicit written permission.
2. 🔴 **No game code yet.** Do not write or integrate game code. Allowed repo write: this file only.
   Temporary proof scripts go in `/tmp/` (outside the repository).
3. 🔴 **No shortcuts.** Every design choice and performance claim must be backed by evidence.
4. 🔴 **C++20 standard.** All planned code and temp proofs target clean, highly optimized C++20.
5. 🔴 **Approval gate every phase.** Stop and wait for explicit user approval before the next phase.
6. 🔴 **Anti-drift.** Re-read this file before each turn/phase and confirm compliance.

## Phase status

**Current phase: Level-loading implementation S0–S5 — COMPLETE (approved 2026-12-21, pushed to `arena/f00e340e-frontier`)**

| Phase | Content | Status |
|---|---|---|
| 0 | Inspect repo, map engine vs. game, lock rules | 🟢 Delivered 2026-12-21 |
| 1 | Web research + 5 competing plans + `/tmp` C++20 benchmarks | 🟢 Locked history; superseded by level-loading brief |
| R | Research-only level-loading investigation + `level_loading_research.html` | 🟢 Delivered 2026-12-21 |
| S0–S5 | Implementation plan approved via ask_user: S0 report update, S1 world-tree archive, S2 pyramid archive, S3 apply saved patch, S4 parallel smooth, S5 materials | 🟢 **All done + verified**: S0 report §14; S1 warm layout **2381.76→635.28 ms (3.75×)**; S2 **38/38 byte-identical** (verify); S3 patch `978106f` in-situ A/B **75.9→~45 ms (−39…−45%)**; S4 delivered in patch (worker-side smooth `LobbyGeometrySequence.h:227`); S5 delivered in patch (parallel materials); `.toml` bake deferred (≈7 ms, authoring cost) |

Approved decisions (2026-12-21, user answers):
- **Scope `all`**: execute S0→S5 in order, reporting each step.
- **Storage**: in-repo, gitignored; the word *cache* is banned — directory is `Projects/AutoSpace/AccelerationArchive/`.
- **Report**: S0 update at agent's discretion (layout-build findings added, gprof numbers labelled EXTERNAL).
- **Apply target**: patch into this workspace (merged `arena/e6fa901f-frontier` @ `f79f313` as fast-forward), commit and **push to GitHub** so work survives local loss.
- Engine/source edits for S0–S5 are authorized by this approval; P3–P6 remain HOLD/deferred per the report.

### Assignment addendum — 2026-12-21 (level-loading brief + prior-agent patch)

- Second brief received: level-loading performance investigation, research-only, deliverable
  `level_loading_research.html`; its final gate forbids all source edits until explicit approval.
- Prior-agent patch (ChatGPT + Helium) saved untracked as `level_loading_improvements.patch`.
  Verified this turn: git parses it; `git apply --check` fails on this session branch (all 4 target
  paths absent); applies cleanly (exit 0) to remote `arena/e6fa901f-frontier` @ `f79f3132`, tested
  non-invasively via a `/tmp` export; not yet applied there.
- Environment facts: remote has 87 heads; `arena/911b15d7-frontier` (brief's working clone) does not
  exist; `arena/e6fa901f-frontier` is a direct descendant of this baseline (`merge-base` = `e1ce562`
  = HEAD) and carries `Engine/GeometricRaster/` + `Projects/AutoSpace/` (366 paths).
- Open conflict awaiting user decision: "save this patch and apply it" vs. the brief's
  no-source-edits gate. No source edits made pending that decision.

## Forbidden directories (engine/core — no edits without separate explicit permission)

| Path | Role |
|---|---|
| `Engine/` | Shared production engine (ContentInterchange, Diagnostics, Interface, Lifecycle, Render) |
| `Frontier/Engine/` | Portable engine overlay (Diagnostics, Foundation, Interface, Rendering, Scene, Threading) |
| `Frontier/Applications/` | Host application entry (Editor) |
| `UI/` | Production editor UI (Editor, TextureStudio) |
| `CMakeLists.txt` (root) | Engine/UI build definition |
| `EngineContent/` | Shared content archives (icons, fonts, materials, environments) |
| `ExternalPackages/` | Vendored dependencies (gitignored) |
| `Automation/` | Build, packaging, and font tooling |
| `EngineDocs/` | Four mandatory skill documents |
| `Documentation/` | Single tracker, rules, plans |

🔴 **Everything else in the repository is also read-only during Phases 0–1** — `Exhibits/`,
`Experimental/`, `Docs/`, `Frontier/Projects/`, root files: no writes, no deletions, no renames.
The eventual game-code location (leading candidate: a new folder under `Frontier/Projects/` following
the Project-Zero overlay pattern) stays undecided until a plan is approved.

## Key integration facts (Phase 0 inspection, verified against source)

- Game projects are **project overlays**: `Frontier/Projects/<Name>/` = `.frontier` TOML descriptor
  + `Source/` code image + `Build.bat` + `Content/` + `ContentManifest.toml`.
- The code image is a **DLL implementing the v3 interchange C ABI**: `ConstructProjectInterchange`
  negotiates, then the host calls `ConstructProject` / `AdvanceProject` / `RetireProject`; diagnostics
  flow through `FrontierHostInterchange.ReceiveDiagnostic` (see `Frontier/Projects/Project-Zero/`).
- The real `ProjectInterchange.h` ships with the upstream host SDK named in `Upstream.json`;
  a validation-only scaffold copy lives at `Exhibits/LogStream/Support/ProjectInterchange.h`
  (header states it must never back a shipped host).
- The reference `Build.bat` compiles code images with MSVC `/std:c++17`; C++20 build wiring for new
  game code is an open Phase 1 question solvable entirely inside game-space (no engine edits).
- Mandatory session reading: `CLAUDE.md` + the four skills in `EngineDocs/AgenticInstuctions/`
  (Naming, formatting, Emoji, CompactOutputProtocol), plus `Documentation/FolderStructure.md`.
- Repo conventions that bind future game code: TOML via toml++ for C++ formats, Vulkan/Slang primary
  renderer, GLFW windows, Allman braces / PascalCase naming per skills, evidence retained under
  `Exhibits/` with reproduction commands, GitHub Actions require explicit approval.
