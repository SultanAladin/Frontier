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
3. Model normally. The extension captures the active scene after dependency-graph changes settle for 0.35 seconds.
4. Choose **Stop and Flush** or save the `.blend`; the sidecar is written or refreshed automatically.
5. Use **Add CAD Note** to preserve an intended SolidArc feature or reconstruction decision.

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
| Save behavior | Writes on stable changes after the `.blend` has a path, before/after save, and on explicit flush/stop. |

The extension records only the active scene. Geometry is captured after a short quiet interval, not for every mouse-motion
sample. Several very rapid operations can share one settled snapshot; when available, their operator candidates are retained
in the same event. Blender does not expose a reliable general-purpose Python post-operator callback, so operator metadata is
explicitly best-effort and must not be treated as a guaranteed causal history.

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
- Unsaved sessions retain pending snapshots in memory until the first `.blend` save.
- The `.blend` stores a small `_solidarc_trace_uuid` custom property on tracked targets for identity continuity.
- Non-mesh target types are captured only when Blender can evaluate them to a polygon surface.
- Materials, animation, sculpt brushes, UVs, and arbitrary custom attributes are not CAD feature history.
- The bundle is not a replacement for the `.blend` file; keep both files and the sidecar asset directory together.

See `Exhibits/BlenderSolidArcTrace/README.md` for local validation commands and known runtime blockers.
