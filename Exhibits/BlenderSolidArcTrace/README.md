# Blender SolidArc Trace Validation

## Purpose

Focused tests cover the sidecar contract, compressed polygon-surface snapshots, binary STL encoding, asset copying, and
SolidArc feature hints used by `Experimental/BlenderSolidArcTrace/`.

## Reproduction

Prerequisites: Python 3.11 or newer. The tests use only the Python standard library.

```bash
python Exhibits/BlenderSolidArcTrace/Code/validate_trace_format.py
python Exhibits/BlenderSolidArcTrace/Code/validate_runtime_stub.py
python -m py_compile \
  Experimental/BlenderSolidArcTrace/__init__.py \
  Experimental/BlenderSolidArcTrace/runtime.py \
  Experimental/BlenderSolidArcTrace/trace_format.py \
  Exhibits/BlenderSolidArcTrace/Code/validate_trace_format.py \
  Exhibits/BlenderSolidArcTrace/Code/validate_runtime_stub.py
```

## Results

| Check | Expected | Observed |
|---|---|---|
| Trace paths | Manifest and assets beside the `.blend` | Passed |
| Surface serialization | Stable digest and gzip round-trip | Passed |
| Binary STL | Correct triangle count, normal, and byte length | Passed |
| Invalid topology indices | Refused before encoding | Passed |
| Manifest lifecycle | Ordered events survive save/load | Passed |
| Save As assets | Only contained referenced files are copied | Passed |
| SolidArc feature hints | Candidate hints never claim translation | Passed |
| Undo/redo integration | No undo/redo handlers registered | Passed |
| Runtime state machine | Stub registration, RAM capture before save, and sibling writes after save | Passed (stub only) |

The current run is retained in `Results/Validation.txt`.

## Limits and blockers

- This host has no Blender executable or `bpy` module, so interactive Blender 5.3 registration, dependency-graph capture,
  file-save callbacks, and real modeling operations were not run.
- The add-on does not create a native `.solidarc` feature tree. SolidArc needs a reader that maps the sidecar's candidate
  operations and polygon snapshots into supported B-rep features or reference surfaces.
- No UI capture is claimed. The UI is a Blender sidebar panel and has not been rendered in Blender here.

## Revisions

- Base revision: `e1ce5629e8927ea1fc1b11646df21e7332687e68`.
- Tested change set: current working tree; not committed.
- Host: Linux, Python 3.11.2. No Windows build or Windows runtime claim applies to this Python add-on.
