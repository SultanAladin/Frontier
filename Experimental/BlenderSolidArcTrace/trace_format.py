"""Versioned SolidArc Blender trace serialization and mesh snapshot encoding."""

from __future__ import annotations

import gzip
import hashlib
import json
import math
import os
import struct
import tempfile
import uuid
from collections.abc import Mapping
from datetime import datetime, timezone
from pathlib import Path, PurePosixPath
from typing import Any, Iterable


TRACE_FORMAT_IDENTIFIER = "solidarc.blender_model_trace"
TRACE_FORMAT_VERSION = 1
SURFACE_FORMAT_IDENTIFIER = "solidarc.polygon_surface_snapshot"
SURFACE_FORMAT_VERSION = 1
TRACE_FILE_SUFFIX = ".solidarc-trace.json"
TRACE_ASSET_SUFFIX = ".solidarc-trace"
MAX_MANIFEST_BYTES = 256 * 1024 * 1024
MAX_JSON_DEPTH = 20
MAX_JSON_COLLECTION_LENGTH = 10000


class TraceFormatError(ValueError):
    """Raised when a trace bundle cannot be interpreted safely."""


def UtcTimestamp() -> str:
    """Return a stable, timezone-aware ISO-8601 timestamp."""
    return datetime.now(timezone.utc).isoformat(timespec="milliseconds").replace("+00:00", "Z")


def BuildSidecarPaths(BlendPath: str | os.PathLike[str]) -> tuple[Path, Path]:
    """Return the sibling manifest and asset-directory paths for one saved blend file."""
    BlendFile = Path(BlendPath).expanduser().resolve()
    if not BlendFile.name:
        raise TraceFormatError("The Blender file path has no filename.")
    return (
        BlendFile.with_name(BlendFile.stem + TRACE_FILE_SUFFIX),
        BlendFile.with_name(BlendFile.stem + TRACE_ASSET_SUFFIX),
    )


def NormalizeJsonEntry(Entry: Any, Depth: int = 0) -> Any:
    """Convert Blender RNA values and ordinary Python values into bounded JSON values."""
    if Depth > MAX_JSON_DEPTH:
        return {"unserialized": "maximum nesting depth reached"}

    if Entry is None or isinstance(Entry, (str, bool, int)):
        return Entry

    if isinstance(Entry, float):
        if math.isfinite(Entry):
            return 0.0 if Entry == 0.0 else Entry
        return {"non_finite_number": str(Entry)}

    if isinstance(Entry, Mapping):
        Normalized = {}
        for Key, Candidate in Entry.items():
            Normalized[str(Key)] = NormalizeJsonEntry(Candidate, Depth + 1)
        return Normalized

    if isinstance(Entry, (list, tuple)):
        if len(Entry) > MAX_JSON_COLLECTION_LENGTH:
            return {
                "unserialized": "collection exceeds the trace limit",
                "entry_count": len(Entry),
            }
        return [NormalizeJsonEntry(Candidate, Depth + 1) for Candidate in Entry]

    EntryName = getattr(Entry, "name_full", None) or getattr(Entry, "name", None)
    if isinstance(EntryName, str):
        return {"reference_name": EntryName}

    if hasattr(Entry, "__iter__") and not isinstance(Entry, (bytes, bytearray, str)):
        try:
            Sequence = list(Entry)
        except Exception:
            Sequence = None
        if Sequence is not None:
            if len(Sequence) > MAX_JSON_COLLECTION_LENGTH:
                return {
                    "unserialized": "RNA collection exceeds the trace limit",
                    "entry_count": len(Sequence),
                }
            return [NormalizeJsonEntry(Candidate, Depth + 1) for Candidate in Sequence]

    return {"unserialized_type": type(Entry).__name__}


def CanonicalJsonBytes(Payload: Any) -> bytes:
    """Encode JSON deterministically so content-addressed assets remain stable."""
    try:
        return json.dumps(
            Payload,
            ensure_ascii=False,
            allow_nan=False,
            sort_keys=True,
            separators=(",", ":"),
        ).encode("utf-8")
    except (TypeError, ValueError) as Error:
        raise TraceFormatError(f"The trace payload is not valid JSON: {Error}") from Error


def CanonicalDigest(Payload: Any) -> str:
    """Return a SHA-256 digest for a canonical JSON payload."""
    return hashlib.sha256(CanonicalJsonBytes(Payload)).hexdigest()


def _NormalizeVector(Vector: Iterable[Any]) -> list[float]:
    Result = [float(Coordinate) for Coordinate in Vector]
    if len(Result) != 3 or any(not math.isfinite(Coordinate) for Coordinate in Result):
        raise TraceFormatError("Every mesh coordinate must contain three finite numbers.")
    return [0.0 if Coordinate == 0.0 else Coordinate for Coordinate in Result]


def BuildPolygonSurfaceContent(
    LocalVertices: Iterable[Iterable[Any]],
    WorldVertices: Iterable[Iterable[Any]],
    Edges: Iterable[Mapping[str, Any]],
    Faces: Iterable[Mapping[str, Any]],
    Triangles: Iterable[Iterable[Any]],
) -> dict[str, Any]:
    """Build the versioned evaluated surface payload stored beside the blend file."""
    LocalVertexList = [_NormalizeVector(Vertex) for Vertex in LocalVertices]
    WorldVertexList = [_NormalizeVector(Vertex) for Vertex in WorldVertices]
    if len(LocalVertexList) != len(WorldVertexList):
        raise TraceFormatError("Local and world-space vertex arrays must have equal lengths.")

    EdgeList = []
    for Edge in Edges:
        Indices = [int(Index) for Index in Edge.get("vertices", ())]
        if len(Indices) != 2:
            raise TraceFormatError("Every mesh edge must contain two vertex indices.")
        if any(Index < 0 or Index >= len(WorldVertexList) for Index in Indices):
            raise TraceFormatError("A mesh edge references an invalid vertex index.")
        EdgeList.append(
            {
                "vertices": Indices,
                "sharp": bool(Edge.get("sharp", False)),
                "seam": bool(Edge.get("seam", False)),
            }
        )

    FaceList = []
    for Face in Faces:
        Indices = [int(Index) for Index in Face.get("vertices", ())]
        if len(Indices) < 3:
            raise TraceFormatError("Every mesh face must contain at least three vertex indices.")
        if any(Index < 0 or Index >= len(WorldVertexList) for Index in Indices):
            raise TraceFormatError("A mesh face references an invalid vertex index.")
        FaceList.append(
            {
                "vertices": Indices,
                "smooth": bool(Face.get("smooth", False)),
                "material_index": int(Face.get("material_index", 0)),
            }
        )

    TriangleList = []
    for Triangle in Triangles:
        Indices = [int(Index) for Index in Triangle]
        if len(Indices) != 3:
            raise TraceFormatError("Every STL triangle must contain exactly three vertex indices.")
        if any(Index < 0 or Index >= len(WorldVertexList) for Index in Indices):
            raise TraceFormatError("An STL triangle references an invalid vertex index.")
        TriangleList.append(Indices)

    return {
        "format": SURFACE_FORMAT_IDENTIFIER,
        "format_version": SURFACE_FORMAT_VERSION,
        "coordinate_space": "world",
        "vertices_local": LocalVertexList,
        "vertices_world": WorldVertexList,
        "edges": EdgeList,
        "faces": FaceList,
        "triangles": TriangleList,
    }


def BuildBinaryStl(WorldVertices: list[list[float]], Triangles: list[list[int]], Label: str) -> bytes:
    """Encode evaluated triangles as a standard binary STL for mesh-reference workflows."""
    if len(Triangles) > 0xFFFFFFFF:
        raise TraceFormatError("The STL triangle count exceeds the binary format limit.")

    HeaderText = Label.encode("ascii", "replace")[:80]
    Payload = bytearray(HeaderText.ljust(80, b"\0"))
    Payload.extend(struct.pack("<I", len(Triangles)))

    for Triangle in Triangles:
        if len(Triangle) != 3:
            raise TraceFormatError("Every STL triangle must contain exactly three indices.")
        if any(Index < 0 or Index >= len(WorldVertices) for Index in Triangle):
            raise TraceFormatError("An STL triangle references an invalid vertex index.")
        First = WorldVertices[Triangle[0]]
        Second = WorldVertices[Triangle[1]]
        Third = WorldVertices[Triangle[2]]

        EdgeA = [Second[Axis] - First[Axis] for Axis in range(3)]
        EdgeB = [Third[Axis] - First[Axis] for Axis in range(3)]
        Normal = [
            EdgeA[1] * EdgeB[2] - EdgeA[2] * EdgeB[1],
            EdgeA[2] * EdgeB[0] - EdgeA[0] * EdgeB[2],
            EdgeA[0] * EdgeB[1] - EdgeA[1] * EdgeB[0],
        ]
        Magnitude = math.sqrt(sum(Component * Component for Component in Normal))
        if Magnitude > 0.0:
            Normal = [Component / Magnitude for Component in Normal]
        else:
            Normal = [0.0, 0.0, 0.0]

        Coordinates = [*Normal, *First, *Second, *Third]
        if any(not math.isfinite(Coordinate) for Coordinate in Coordinates):
            raise TraceFormatError("An STL coordinate is not finite.")
        Payload.extend(struct.pack("<12fH", *Coordinates, 0))

    return bytes(Payload)


def BuildPolygonSurfaceAsset(
    LocalVertices: Iterable[Iterable[Any]],
    WorldVertices: Iterable[Iterable[Any]],
    Edges: Iterable[Mapping[str, Any]],
    Faces: Iterable[Mapping[str, Any]],
    Triangles: Iterable[Iterable[Any]],
    Label: str,
) -> tuple[str, bytes, bytes, dict[str, Any]]:
    """Return the digest, compressed JSON, binary STL, and asset descriptor."""
    PolygonSurface = BuildPolygonSurfaceContent(LocalVertices, WorldVertices, Edges, Faces, Triangles)
    RawBytes = CanonicalJsonBytes(PolygonSurface)
    Digest = hashlib.sha256(RawBytes).hexdigest()
    CompressedBytes = gzip.compress(RawBytes, compresslevel=9, mtime=0)
    StlBytes = BuildBinaryStl(PolygonSurface["vertices_world"], PolygonSurface["triangles"], Label)
    Descriptor = {
        "surface_path": f"geometry/{Digest}.surface.json.gz",
        "stl_path": f"geometry/{Digest}.stl",
        "surface_sha256": Digest,
        "vertex_count": len(PolygonSurface["vertices_world"]),
        "edge_count": len(PolygonSurface["edges"]),
        "face_count": len(PolygonSurface["faces"]),
        "triangle_count": len(PolygonSurface["triangles"]),
        "compressed_bytes": len(CompressedBytes),
        "stl_bytes": len(StlBytes),
    }
    return Digest, CompressedBytes, StlBytes, Descriptor


def WriteBytesAtomically(TargetPath: str | os.PathLike[str], Contents: bytes) -> None:
    """Replace a file atomically without leaving a partially written trace asset."""
    Destination = Path(TargetPath)
    Destination.parent.mkdir(parents=True, exist_ok=True)
    TemporaryPath = None
    try:
        with tempfile.NamedTemporaryFile(
            mode="wb",
            prefix=Destination.name + ".",
            suffix=".tmp",
            dir=Destination.parent,
            delete=False,
        ) as TemporaryFile:
            TemporaryPath = Path(TemporaryFile.name)
            TemporaryFile.write(Contents)
            TemporaryFile.flush()
            os.fsync(TemporaryFile.fileno())
        os.replace(TemporaryPath, Destination)
    except OSError as Error:
        if TemporaryPath is not None:
            try:
                TemporaryPath.unlink(missing_ok=True)
            except OSError:
                pass
        raise TraceFormatError(f"Could not atomically write {Destination.name}: {Error}") from Error


def _ValidateRelativeAssetPath(RelativePath: str) -> PurePosixPath:
    if not isinstance(RelativePath, str) or not RelativePath or any(
        Character in RelativePath for Character in ("\\", ":", "\0")
    ):
        raise TraceFormatError("An asset path must be a safe relative path.")
    Relative = PurePosixPath(RelativePath)
    if (
        not Relative.parts
        or Relative.is_absolute()
        or Relative.as_posix() != RelativePath
        or any(Part in ("", ".", "..") for Part in Relative.parts)
    ):
        raise TraceFormatError("An asset path must be a safe relative path.")
    return Relative


def WriteAssetBytes(AssetRoot: str | os.PathLike[str], RelativePath: str, Contents: bytes) -> Path:
    """Write a path-checked asset under an archive root."""
    Destination = _SafeAssetPath(Path(AssetRoot), RelativePath)
    WriteBytesAtomically(Destination, Contents)
    return Destination


def BuildEmptyTrace(
    BlendFilename: str,
    BlenderVersion: Iterable[int],
    SceneName: str,
    Units: Mapping[str, Any],
) -> dict[str, Any]:
    """Create a new trace document with explicit capture and replay limitations."""
    return {
        "format": TRACE_FORMAT_IDENTIFIER,
        "format_version": TRACE_FORMAT_VERSION,
        "trace_id": uuid.uuid4().hex,
        "created_utc": UtcTimestamp(),
        "source": {
            "application": "Blender",
            "blender_version": [int(Part) for Part in BlenderVersion],
            "blend_filename": str(BlendFilename),
            "target_application": "SolidArc",
        },
        "scene": {"name": str(SceneName)},
        "capture": {
            "change_source": "Blender dependency graph evaluated geometry snapshots",
            "operator_metadata": "best_effort_context_candidate",
            "undo_redo_history_used": False,
            "solidarc_native_feature_replay": "not_generated_by_this_addon",
        },
        "units": NormalizeJsonEntry(Units),
        "events": [],
        "assets": {},
        "live_targets": {},
    }


def AppendTraceEvent(
    Manifest: dict[str, Any],
    EventType: str,
    SceneName: str,
    TargetChanges: Iterable[Mapping[str, Any]] = (),
    RemovedTargets: Iterable[Mapping[str, Any]] = (),
    OperatorCandidates: Iterable[Mapping[str, Any]] = (),
    Note: str = "",
) -> dict[str, Any]:
    """Append one ordered event to a trace document."""
    Events = Manifest.setdefault("events", [])
    Event = {
        "sequence": len(Events) + 1,
        "time_utc": UtcTimestamp(),
        "event_type": str(EventType),
        "scene_name": str(SceneName),
        "operator_candidates": NormalizeJsonEntry(list(OperatorCandidates)),
        "target_changes": NormalizeJsonEntry(list(TargetChanges)),
        "removed_targets": NormalizeJsonEntry(list(RemovedTargets)),
    }
    if Note:
        Event["note"] = str(Note)
    Events.append(Event)
    Manifest["scene"] = {"name": str(SceneName)}
    return Event


def ValidateTraceManifest(Manifest: Any) -> dict[str, Any]:
    """Validate a decoded trace's outer contract before the add-on continues writing it."""
    if not isinstance(Manifest, dict):
        raise TraceFormatError("The trace root must be a JSON object.")
    if Manifest.get("format") != TRACE_FORMAT_IDENTIFIER:
        raise TraceFormatError("The trace format identifier is not supported.")
    if Manifest.get("format_version") != TRACE_FORMAT_VERSION:
        raise TraceFormatError("The trace format version is not supported.")
    if not isinstance(Manifest.get("events"), list):
        raise TraceFormatError("The trace event list is missing or malformed.")
    if len(Manifest["events"]) > 10_000_000:
        raise TraceFormatError("The trace contains more events than this reader permits.")
    if not isinstance(Manifest.get("assets"), dict):
        raise TraceFormatError("The trace asset index is missing or malformed.")
    if not isinstance(Manifest.get("live_targets"), dict):
        raise TraceFormatError("The trace live-target index is missing or malformed.")
    if not isinstance(Manifest.get("source"), dict) or not isinstance(Manifest.get("scene"), dict):
        raise TraceFormatError("The trace source or scene descriptor is malformed.")
    for EventIndex, Event in enumerate(Manifest["events"], start=1):
        if not isinstance(Event, dict) or Event.get("sequence") != EventIndex:
            raise TraceFormatError("Trace events must be objects with contiguous sequence numbers.")
        for FieldName in ("target_changes", "removed_targets", "operator_candidates"):
            if not isinstance(Event.get(FieldName, []), list):
                raise TraceFormatError(f"A trace event field is malformed: {FieldName}.")
    for Target in Manifest["live_targets"].values():
        if not isinstance(Target, dict) or not isinstance(Target.get("metadata", {}), dict):
            raise TraceFormatError("A live-target descriptor is malformed.")
    for Asset in Manifest["assets"].values():
        if not isinstance(Asset, dict):
            raise TraceFormatError("A trace asset descriptor is malformed.")
        for FieldName in ("surface_path", "stl_path"):
            RelativePath = Asset.get(FieldName, "")
            if RelativePath:
                if not isinstance(RelativePath, str):
                    raise TraceFormatError("A trace asset path is malformed.")
                _ValidateRelativeAssetPath(RelativePath)
    return Manifest


def LoadTraceManifest(ManifestPath: str | os.PathLike[str]) -> dict[str, Any]:
    """Read and validate a bounded JSON trace manifest."""
    SourcePath = Path(ManifestPath)
    try:
        if SourcePath.stat().st_size > MAX_MANIFEST_BYTES:
            raise TraceFormatError("The trace manifest exceeds the configured size limit.")
        with SourcePath.open("r", encoding="utf-8") as SourceFile:
            Manifest = json.load(SourceFile)
    except TraceFormatError:
        raise
    except (OSError, UnicodeError, json.JSONDecodeError) as Error:
        raise TraceFormatError(f"Could not read the trace manifest: {Error}") from Error
    return ValidateTraceManifest(Manifest)


def SaveTraceManifest(ManifestPath: str | os.PathLike[str], Manifest: Mapping[str, Any]) -> None:
    """Write an indented UTF-8 manifest atomically."""
    ValidateTraceManifest(dict(Manifest))
    try:
        Contents = json.dumps(
            Manifest,
            ensure_ascii=False,
            allow_nan=False,
            sort_keys=True,
            indent=2,
        ).encode("utf-8")
    except (TypeError, ValueError) as Error:
        raise TraceFormatError(f"The trace manifest cannot be encoded: {Error}") from Error
    if len(Contents) > MAX_MANIFEST_BYTES:
        raise TraceFormatError("The encoded trace manifest exceeds the configured size limit.")
    WriteBytesAtomically(ManifestPath, Contents + b"\n")


def _SafeAssetPath(AssetRoot: Path, RelativePath: str) -> Path:
    Relative = _ValidateRelativeAssetPath(RelativePath)
    Candidate = AssetRoot.joinpath(*Relative.parts).resolve()
    try:
        Candidate.relative_to(AssetRoot.resolve())
    except ValueError as Error:
        raise TraceFormatError("The trace asset resolves outside its archive directory.") from Error
    return Candidate


def ArchiveAssetExists(AssetRoot: str | os.PathLike[str], RelativePath: str) -> bool:
    """Check whether a safe, archive-relative asset currently exists."""
    return _SafeAssetPath(Path(AssetRoot), RelativePath).is_file()


def CopyArchiveAssets(
    Manifest: Mapping[str, Any],
    SourceRoot: str | os.PathLike[str] | None,
    TargetRoot: str | os.PathLike[str],
) -> None:
    """Copy referenced content-addressed assets during a Blender Save As operation."""
    if SourceRoot is None:
        return
    SourceDirectory = Path(SourceRoot).resolve()
    TargetDirectory = Path(TargetRoot).resolve()
    if SourceDirectory == TargetDirectory or not SourceDirectory.exists():
        return

    for Asset in Manifest.get("assets", {}).values():
        if not isinstance(Asset, Mapping):
            continue
        for FieldName in ("surface_path", "stl_path"):
            RelativePath = Asset.get(FieldName)
            if not isinstance(RelativePath, str) or not RelativePath:
                continue
            SourcePath = _SafeAssetPath(SourceDirectory, RelativePath)
            TargetPath = _SafeAssetPath(TargetDirectory, RelativePath)
            if not SourcePath.is_file() or TargetPath.exists():
                continue
            try:
                WriteBytesAtomically(TargetPath, SourcePath.read_bytes())
            except OSError as Error:
                raise TraceFormatError(f"Could not copy trace asset {RelativePath}: {Error}") from Error


def BuildSolidArcFeatureHints(
    OperatorIdentifier: str = "",
    ModifierTypes: Iterable[str] = (),
) -> list[dict[str, str]]:
    """Describe possible SolidArc feature correspondences without claiming a conversion occurred."""
    Identifier = str(OperatorIdentifier).lower().replace("_ot_", ".")
    ModifierSet = {str(ModifierType).upper() for ModifierType in ModifierTypes}
    Hints = []

    if "bevel" in Identifier or "BEVEL" in ModifierSet:
        Hints.append(
            {
                "solidarc_feature": "Blend",
                "status": "candidate_not_translated",
                "limitation": "SolidArc edge references must be resolved from Blender topology.",
            }
        )
    if "boolean" in Identifier or "BOOLEAN" in ModifierSet:
        Hints.append(
            {
                "solidarc_feature": "Boolean",
                "status": "candidate_not_translated",
                "limitation": "The SolidArc importer must map target and cutter bodies.",
            }
        )
    if "extrude" in Identifier:
        Hints.append(
            {
                "solidarc_feature": "Extrude",
                "status": "candidate_not_translated",
                "limitation": "The SolidArc importer must reconstruct the selected profile and plane.",
            }
        )
    if "primitive_" in Identifier:
        Hints.append(
            {
                "solidarc_feature": "PrimitiveConstruction",
                "status": "candidate_not_translated",
                "limitation": "Only supported SolidArc analytic profiles can become native features.",
            }
        )
    if "transform" in Identifier or "translate" in Identifier or "rotate" in Identifier or "scale" in Identifier:
        Hints.append(
            {
                "solidarc_feature": "Transform",
                "status": "candidate_not_translated",
                "limitation": "The SolidArc importer must preserve the body's persistent identity.",
            }
        )

    return Hints
