# SolidArc Blender Trace

A Blender 5.3+ extension that captures evaluated modeling changes and writes a SolidArc-oriented trace bundle beside
the `.blend` file. The extension does not use Blender's undo/redo history.

## Install

Create a ZIP containing `blender_manifest.toml`, `__init__.py`, `runtime.py`, and `trace_format.py` at the ZIP root.
In Blender, open **Edit → Preferences → Get Extensions → menu → Install from Disk**, then choose that ZIP. Enable
**SolidArc Blender Trace** if Blender does not enable it automatically.

The package source is this folder. Do not ZIP the enclosing `Experimental` directory.

## Use

1. Open a `.blend` file and save it once so Blender has a destination folder.
2. In the 3D View, open the sidebar with `N`, select **SolidArc**, then choose **Start Trace Capture**.
3. Model normally. Relevant dependency-graph updates schedule one quiet timer; after 0.35 seconds with no further relevant
   updates, the extension captures a checkpoint into memory. It does not write a sidecar for each update.
4. Save the `.blend` to write or refresh the sidecar. **Stop Capture** only stops observing; **Write Trace Now** is an
   explicit manual disk flush.
5. Use **Add CAD Note** to preserve an intended SolidArc feature or reconstruction decision; notes stay in memory until
   the next `.blend` save or explicit trace write.

For `Assembly.blend`, the bundle is:

```text
Assembly.blend
Assembly.solidarc-trace.json
Assembly.solidarc-trace/
└── geometry/
    ├── <sha256>.surface.json.gz
    └── <sha256>.stl
```

The compressed JSON keeps polygon loops, edges, local/world coordinates, and triangle indices. STL files are convenient
faceted references. Assets are content-addressed and deduplicated. A Save As copies referenced assets beside the new
`.blend`; a conflicting trace at the destination is not overwritten.

## What is captured

| Capture | Detail |
|---|---|
| Target changes | Creation, deletion, rename, evaluated geometry, transforms, visibility, collections, and modifier stack. |
| Surface snapshot | Evaluated vertices, edges, polygon loops, material indices, smoothing flags, and triangulation. |
| Operator metadata | Best-effort candidate ID and serializable RNA properties when Blender exposes an active operator. |
| SolidArc hints | Possible `Extrude`, `Blend`, `Boolean`, `Transform`, or primitive correspondence; never marked as translated. |
| Save behavior | Checkpoints stay in memory; disk writes occur on `.blend` save or explicit **Write Trace Now**. |

The extension records only the active scene. Capture is event-driven: relevant dependency-graph updates schedule a quiet
timer, and the evaluated scene is checkpointed in memory after 0.35 seconds without further relevant updates. This is not a
per-frame disk save or a per-frame capture loop. The quiet interval is a best-effort operation-completion signal, not a
Blender post-operator callback; rapid operations can share one settled snapshot, and a long paused modal operation could
checkpoint before it fully ends. When available, operator candidates are attached as metadata, not execution proof.

## SolidArc boundary

The output is a versioned `.solidarc-trace.json` interchange bundle, **not** a native `.solidarc` feature-tree document.
It preserves evaluated polygon surfaces and Blender operator/modifier parameters so a SolidArc importer can reconstruct
supported features or retain unsupported geometry as a reference surface. The trace writer does not currently translate
arbitrary Blender edits into native SolidArc B-rep steps. That requires a SolidArc-side importer, stable topology mapping,
and operation-specific validation. Blender's current `.blend` reference import can still be used independently.

An undo or redo action is never written as an undo/redo instruction. If it changes the evaluated scene, the resulting
geometry is captured as an ordinary scene change; the add-on does not consult or replay Blender's undo stack.

## Compatibility and limits

- Target version: Blender 5.3 or newer; no external Python packages are required inside Blender.
- Saved files and sidecars use UTF-8 JSON plus gzip-compressed JSON and binary STL assets.
- Settled checkpoints and CAD notes stay in memory until the next `.blend` save; an unsaved session chooses its sidecar folder
  after the first save.
- If you close Blender or load another file without saving or choosing **Write Trace Now**, pending in-memory checkpoints are lost.
- The `.blend` stores a small `_solidarc_trace_uuid` custom property on tracked targets for identity continuity.
- Non-mesh target types are captured only when Blender can evaluate them to a polygon surface.
- Materials, animation, sculpt brushes, UVs, and arbitrary custom attributes are not CAD feature history.
- The bundle is not a replacement for the `.blend` file; keep both files and the sidecar asset directory together.

See `Exhibits/BlenderSolidArcTrace/README.md` for local validation commands and known runtime blockers.
