"""Blender event capture and user-interface integration for SolidArc trace bundles."""

from __future__ import annotations

import gzip
import hashlib
import time
import uuid
from pathlib import Path
from typing import Any

import bpy
from bpy.app.handlers import persistent
from bpy.props import StringProperty
from bpy.types import Operator, Panel

from . import trace_format


TRACE_IDENTIFIER_PROPERTY = "_solidarc_trace_uuid"
TRACKED_TARGET_TYPES = {"MESH", "CURVE", "SURFACE", "FONT", "META"}
CAPTURE_QUIET_SECONDS = 0.35
MAX_PENDING_OPERATORS = 64
_REGISTERED_CLASSES_REGISTRY_KEY = "_solidarc_blender_trace_registered_classes"

_TraceManifest: dict[str, Any] | None = None
_TraceOriginManifestPath: Path | None = None
_TraceAssetRoot: Path | None = None
_PendingAssetBytes: dict[str, tuple[bytes, bytes]] = {}
_TraceScene: Any = None
_TraceCaptureEnabled = False
_CaptureQueued = False
_CaptureGuard = False
_LastDependencyChange = 0.0
_PendingOperatorCandidates: list[dict[str, Any]] = []
_RuntimeIdentifiers: dict[int, str] = {}
_LastDiagnostic = ""


def _IsTrackedType(GeometryTarget: Any) -> bool:
    return getattr(GeometryTarget, "type", "") in TRACKED_TARGET_TYPES


def _CurrentBlendPath() -> Path | None:
    BlendFilename = str(getattr(bpy.data, "filepath", "") or "")
    if not BlendFilename:
        return None
    return Path(BlendFilename).expanduser().resolve()


def _CurrentUnits(Scene: Any) -> dict[str, Any]:
    UnitSettings = Scene.unit_settings
    return {
        "system": str(UnitSettings.system),
        "length_unit": str(UnitSettings.length_unit),
        "scale_length": float(UnitSettings.scale_length),
    }


def _MakeManifest(Scene: Any) -> dict[str, Any]:
    BlendPath = _CurrentBlendPath()
    BlendFilename = BlendPath.name if BlendPath is not None else ""
    return trace_format.BuildEmptyTrace(
        BlendFilename,
        bpy.app.version,
        Scene.name_full,
        _CurrentUnits(Scene),
    )


def _NormalizeMatrix(Matrix: Any) -> list[list[float]]:
    return [[float(Component) for Component in Row] for Row in Matrix]


def _CaptureRnaProperties(RnaInstance: Any) -> dict[str, Any]:
    RnaType = getattr(RnaInstance, "bl_rna", None)
    Properties = getattr(RnaType, "properties", ())
    Result: dict[str, Any] = {}
    for Property in Properties:
        PropertyName = str(getattr(Property, "identifier", "") or "")
        if not PropertyName or PropertyName in {"rna_type", "bl_rna"}:
            continue
        try:
            RawEntry = getattr(RnaInstance, PropertyName)
        except Exception:
            continue
        Result[PropertyName] = trace_format.NormalizeJsonEntry(RawEntry)
        if len(Result) >= 512:
            Result["_truncated_property_count"] = "RNA property limit reached"
            break
    return Result


def _NormalizeOperatorIdentifier(Operator: Any) -> str:
    OperatorIdentifier = str(getattr(Operator, "bl_idname", "") or "")
    if OperatorIdentifier:
        return OperatorIdentifier
    RnaType = getattr(Operator, "bl_rna", None)
    return str(getattr(RnaType, "identifier", "") or type(Operator).__name__)


def _CaptureActiveOperator() -> dict[str, Any] | None:
    Context = bpy.context
    Operator = getattr(Context, "active_operator", None)
    CaptureSource = "context.active_operator"
    if Operator is None:
        WindowManager = getattr(Context, "window_manager", None)
        ActiveOperators = getattr(WindowManager, "operators", ()) if WindowManager is not None else ()
        try:
            Operator = ActiveOperators[-1] if len(ActiveOperators) else None
        except Exception:
            Operator = None
        CaptureSource = "window_manager.operators"
    if Operator is None:
        return None

    OperatorIdentifier = _NormalizeOperatorIdentifier(Operator)
    NormalizedIdentifier = OperatorIdentifier.lower()
    if "undo" in NormalizedIdentifier or "redo" in NormalizedIdentifier:
        return None
    RelevantTerms = (
        "mesh",
        "curve",
        "object",
        "transform",
        "bevel",
        "extrude",
        "boolean",
        "primitive",
        "subdivide",
        "inset",
        "knife",
        "solidify",
        "delete",
        "dissolve",
        "loopcut",
        "spin",
        "screw",
        "duplicate",
    )
    if not any(Term in NormalizedIdentifier for Term in RelevantTerms):
        return None

    Properties = _CaptureRnaProperties(Operator)
    ActiveTarget = getattr(Context, "active_object", None)
    Candidate = {
        "operator_identifier": OperatorIdentifier,
        "capture_source": CaptureSource,
        "capture_quality": "best_effort_candidate_not_execution_proof",
        "properties": Properties,
        "active_target_name": str(getattr(ActiveTarget, "name_full", "") or ""),
        "solidarc_feature_hints": trace_format.BuildSolidArcFeatureHints(OperatorIdentifier),
    }
    Candidate["candidate_sha256"] = trace_format.CanonicalDigest(Candidate)
    return Candidate


def _QueueOperatorCandidate() -> None:
    global _LastDiagnostic

    try:
        Candidate = _CaptureActiveOperator()
    except Exception as Error:
        _LastDiagnostic = f"Operator metadata capture failed: {Error}"
        return
    if Candidate is None:
        return
    Signature = str(Candidate["candidate_sha256"])
    if any(Entry.get("candidate_sha256") == Signature for Entry in _PendingOperatorCandidates):
        return
    if len(_PendingOperatorCandidates) < MAX_PENDING_OPERATORS:
        _PendingOperatorCandidates.append(Candidate)


def _OperationCandidatesForEvent() -> list[dict[str, Any]]:
    return list(_PendingOperatorCandidates)


def _RelevantDependencyChange(Scene: Any, DependencyEvaluation: Any) -> bool:
    DependencyChanges = getattr(DependencyEvaluation, "updates", ())
    for DependencyChange in DependencyChanges:
        ChangedIdentifier = getattr(DependencyChange, "id", None)
        ChangeObserved = bool(
            getattr(DependencyChange, "is_updated_geometry", False)
            or getattr(DependencyChange, "is_updated_transform", False)
            or getattr(DependencyChange, "is_updated", False)
        )
        if not ChangeObserved:
            continue
        if isinstance(ChangedIdentifier, bpy.types.Object):
            if _IsTrackedType(ChangedIdentifier):
                return True
            continue
        if any(
            _IsTrackedType(GeometryTarget) and getattr(GeometryTarget, "data", None) == ChangedIdentifier
            for GeometryTarget in Scene.objects
        ):
            return True
        ChangedType = type(ChangedIdentifier).__name__
        if ChangedType in {"Collection", "Scene"}:
            return True
    return False


def _EnsureTargetIdentifier(GeometryTarget: Any, UsedIdentifiers: set[str]) -> tuple[str, bool]:
    TargetPointer = int(GeometryTarget.as_pointer())
    StoredIdentifier = str(GeometryTarget.get(TRACE_IDENTIFIER_PROPERTY, "") or "")
    Identifier = StoredIdentifier or _RuntimeIdentifiers.get(TargetPointer, "")
    PersistedEnabled = bool(StoredIdentifier)

    if not Identifier or Identifier in UsedIdentifiers:
        Identifier = uuid.uuid4().hex
        PersistedEnabled = False

    try:
        if StoredIdentifier != Identifier:
            GeometryTarget[TRACE_IDENTIFIER_PROPERTY] = Identifier
        PersistedEnabled = True
    except Exception:
        _RuntimeIdentifiers[TargetPointer] = Identifier
        PersistedEnabled = False

    _RuntimeIdentifiers[TargetPointer] = Identifier
    UsedIdentifiers.add(Identifier)
    return Identifier, PersistedEnabled


def _CaptureTargetMetadata(GeometryTarget: Any, EvaluatedTarget: Any) -> dict[str, Any]:
    try:
        HideViewport = bool(GeometryTarget.hide_viewport)
    except Exception:
        HideViewport = False
    try:
        HideRender = bool(GeometryTarget.hide_render)
    except Exception:
        HideRender = False

    ParentName = ""
    ParentTarget = getattr(GeometryTarget, "parent", None)
    if ParentTarget is not None:
        ParentName = str(getattr(ParentTarget, "name_full", "") or "")

    return {
        "name": str(getattr(GeometryTarget, "name_full", "") or GeometryTarget.name),
        "target_type": str(GeometryTarget.type),
        "parent_name": ParentName,
        "world_matrix": _NormalizeMatrix(EvaluatedTarget.matrix_world),
        "hide_viewport": HideViewport,
        "hide_render": HideRender,
        "display_type": str(getattr(GeometryTarget, "display_type", "")),
        "collections": sorted(str(Collection.name_full) for Collection in GeometryTarget.users_collection),
    }


def _CaptureModifierStack(GeometryTarget: Any) -> list[dict[str, Any]]:
    ModifierStack = []
    for Modifier in GeometryTarget.modifiers:
        ModifierEntry = {
            "name": str(Modifier.name),
            "modifier_type": str(Modifier.type),
            "properties": _CaptureRnaProperties(Modifier),
        }
        ModifierStack.append(ModifierEntry)
    return ModifierStack


def _EnsurePolygonSurfaceAsset(
    PolygonSurface: dict[str, Any],
    RawSurfaceBytes: bytes,
    SurfaceDigest: str,
    Label: str,
) -> dict[str, Any]:
    AssetIndex = _TraceManifest.setdefault("assets", {})
    ExistingAsset = AssetIndex.get(SurfaceDigest)
    if isinstance(ExistingAsset, dict):
        if SurfaceDigest in _PendingAssetBytes:
            return ExistingAsset
        if _TraceAssetRoot is not None:
            MeshPath = str(ExistingAsset.get("surface_path", ""))
            StlPath = str(ExistingAsset.get("stl_path", ""))
            MeshExists = trace_format.ArchiveAssetExists(_TraceAssetRoot, MeshPath) if MeshPath else False
            StlExists = trace_format.ArchiveAssetExists(_TraceAssetRoot, StlPath) if StlPath else False
            if MeshExists and StlExists:
                return ExistingAsset

    CompressedSurfaceBytes = gzip.compress(RawSurfaceBytes, compresslevel=9, mtime=0)
    StlBytes = trace_format.BuildBinaryStl(
        PolygonSurface["vertices_world"],
        PolygonSurface["triangles"],
        Label,
    )
    Asset = {
        "surface_path": f"geometry/{SurfaceDigest}.surface.json.gz",
        "stl_path": f"geometry/{SurfaceDigest}.stl",
        "surface_sha256": SurfaceDigest,
        "vertex_count": len(PolygonSurface["vertices_world"]),
        "edge_count": len(PolygonSurface["edges"]),
        "face_count": len(PolygonSurface["faces"]),
        "triangle_count": len(PolygonSurface["triangles"]),
        "compressed_bytes": len(CompressedSurfaceBytes),
        "stl_bytes": len(StlBytes),
    }
    AssetIndex[SurfaceDigest] = Asset
    _PendingAssetBytes[SurfaceDigest] = (CompressedSurfaceBytes, StlBytes)
    return Asset


def _CaptureEvaluatedSurface(
    GeometryTarget: Any,
    DependencyEvaluation: Any,
) -> tuple[dict[str, Any], str, dict[str, Any]]:
    if GeometryTarget.type == "MESH" and GeometryTarget.mode == "EDIT":
        GeometryTarget.update_from_editmode()

    EvaluatedTarget = GeometryTarget.evaluated_get(DependencyEvaluation)
    EvaluatedSurface = EvaluatedTarget.to_mesh(
        preserve_all_data_layers=True,
        depsgraph=DependencyEvaluation,
    )
    if EvaluatedSurface is None:
        raise RuntimeError("Blender did not produce an evaluated surface for this target.")

    try:
        LocalVertices = [tuple(float(Component) for Component in Vertex.co) for Vertex in EvaluatedSurface.vertices]
        WorldMatrix = EvaluatedTarget.matrix_world
        WorldVertices = []
        for Vertex in EvaluatedSurface.vertices:
            WorldPosition = WorldMatrix @ Vertex.co
            WorldVertices.append(tuple(float(Component) for Component in WorldPosition))

        EdgeEntries = []
        for Edge in EvaluatedSurface.edges:
            EdgeEntries.append(
                {
                    "vertices": tuple(int(Index) for Index in Edge.vertices),
                    "sharp": bool(getattr(Edge, "use_edge_sharp", False)),
                    "seam": bool(getattr(Edge, "use_seam", False)),
                }
            )

        FaceEntries = []
        for Polygon in EvaluatedSurface.polygons:
            FaceEntries.append(
                {
                    "vertices": tuple(int(Index) for Index in Polygon.vertices),
                    "smooth": bool(Polygon.use_smooth),
                    "material_index": int(Polygon.material_index),
                }
            )

        EvaluatedSurface.calc_loop_triangles()
        TriangleEntries = [
            tuple(int(Index) for Index in LoopTriangle.vertices)
            for LoopTriangle in EvaluatedSurface.loop_triangles
        ]
        PolygonSurface = trace_format.BuildPolygonSurfaceContent(
            LocalVertices,
            WorldVertices,
            EdgeEntries,
            FaceEntries,
            TriangleEntries,
        )
        RawSurfaceBytes = trace_format.CanonicalJsonBytes(PolygonSurface)
        SurfaceDigest = hashlib.sha256(RawSurfaceBytes).hexdigest()
        LocalDigest = trace_format.CanonicalDigest(
            {
                "vertices": PolygonSurface["vertices_local"],
                "edges": PolygonSurface["edges"],
                "faces": PolygonSurface["faces"],
            }
        )
        Asset = _EnsurePolygonSurfaceAsset(
            PolygonSurface,
            RawSurfaceBytes,
            SurfaceDigest,
            str(getattr(GeometryTarget, "name_full", "SolidArc Trace")),
        )
        return PolygonSurface, LocalDigest, Asset
    finally:
        EvaluatedTarget.to_mesh_clear()


def _CaptureGeometryTarget(
    GeometryTarget: Any,
    DependencyEvaluation: Any,
    UsedIdentifiers: set[str],
) -> dict[str, Any]:
    Identifier, IdentityPersisted = _EnsureTargetIdentifier(GeometryTarget, UsedIdentifiers)
    EvaluatedTarget = GeometryTarget.evaluated_get(DependencyEvaluation)
    Metadata = _CaptureTargetMetadata(GeometryTarget, EvaluatedTarget)
    ModifierStack = _CaptureModifierStack(GeometryTarget)
    ModifierDigest = trace_format.CanonicalDigest(ModifierStack)

    SurfaceError = ""
    PolygonSurface = None
    LocalGeometryDigest = ""
    Asset = None
    try:
        PolygonSurface, LocalGeometryDigest, Asset = _CaptureEvaluatedSurface(
            GeometryTarget,
            DependencyEvaluation,
        )
    except Exception as Error:
        SurfaceError = f"{type(Error).__name__}: {Error}"

    SignaturePayload = {
        "target_id": Identifier,
        "target_name": Metadata["name"],
        "target_type": Metadata["target_type"],
        "parent_name": Metadata["parent_name"],
        "world_matrix": Metadata["world_matrix"],
        "hide_viewport": Metadata["hide_viewport"],
        "hide_render": Metadata["hide_render"],
        "display_type": Metadata["display_type"],
        "collections": Metadata["collections"],
        "modifier_stack_sha256": ModifierDigest,
        "local_geometry_sha256": LocalGeometryDigest,
        "world_geometry_sha256": Asset.get("surface_sha256", "") if Asset else "",
        "surface_error": SurfaceError,
    }
    return {
        "target_id": Identifier,
        "identity_persisted": IdentityPersisted,
        "metadata": Metadata,
        "modifier_stack": ModifierStack,
        "modifier_stack_sha256": ModifierDigest,
        "local_geometry_sha256": LocalGeometryDigest,
        "geometry": Asset,
        "target_signature": trace_format.CanonicalDigest(SignaturePayload),
        "surface_error": SurfaceError,
    }


def _ClassifyChanges(Previous: dict[str, Any] | None, Current: dict[str, Any]) -> list[str]:
    if Previous is None:
        return ["created"]

    PreviousMetadata = Previous.get("metadata", {})
    CurrentMetadata = Current.get("metadata", {})
    Reasons = []
    if Previous.get("local_geometry_sha256") != Current.get("local_geometry_sha256"):
        Reasons.append("evaluated_geometry")
    if PreviousMetadata.get("world_matrix") != CurrentMetadata.get("world_matrix"):
        Reasons.append("transform")
    if Previous.get("modifier_stack_sha256") != Current.get("modifier_stack_sha256"):
        Reasons.append("modifier_stack")
    if PreviousMetadata.get("name") != CurrentMetadata.get("name"):
        Reasons.append("rename")
    if PreviousMetadata.get("target_type") != CurrentMetadata.get("target_type"):
        Reasons.append("target_type")
    if (
        PreviousMetadata.get("hide_viewport") != CurrentMetadata.get("hide_viewport")
        or PreviousMetadata.get("hide_render") != CurrentMetadata.get("hide_render")
        or PreviousMetadata.get("display_type") != CurrentMetadata.get("display_type")
        or PreviousMetadata.get("collections") != CurrentMetadata.get("collections")
        or PreviousMetadata.get("parent_name") != CurrentMetadata.get("parent_name")
    ):
        Reasons.append("target_metadata")
    if Previous.get("surface_error") != Current.get("surface_error"):
        Reasons.append("surface_evaluation")
    return Reasons


def _EventTargetEntry(Current: dict[str, Any], Reasons: list[str], Previous: dict[str, Any] | None) -> dict[str, Any]:
    Metadata = Current["metadata"]
    ModifierTypes = [Entry["modifier_type"] for Entry in Current["modifier_stack"]]
    OperationCandidates = _OperationCandidatesForEvent()
    FeatureHints = []
    for Candidate in OperationCandidates:
        FeatureHints.extend(
            trace_format.BuildSolidArcFeatureHints(
                Candidate.get("operator_identifier", ""),
                ModifierTypes,
            )
        )
    if not OperationCandidates:
        FeatureHints.extend(trace_format.BuildSolidArcFeatureHints("", ModifierTypes))

    Entry = {
        "target_id": Current["target_id"],
        "target_name": Metadata["name"],
        "target_type": Metadata["target_type"],
        "identity_persisted_in_blend": Current["identity_persisted"],
        "change_reasons": Reasons,
        "before_signature": Previous.get("target_signature", "") if Previous else "",
        "after_signature": Current["target_signature"],
        "world_matrix": Metadata["world_matrix"],
        "modifier_stack": Current["modifier_stack"],
        "geometry_asset": Current.get("geometry"),
        "local_geometry_sha256": Current.get("local_geometry_sha256", ""),
        "surface_error": Current.get("surface_error", ""),
        "solidarc_feature_hints": FeatureHints,
    }
    return Entry


def _ConfigureSceneContext(Scene: Any) -> None:
    if _TraceManifest is None:
        return
    PreviousName = str(_TraceManifest.get("scene", {}).get("name", "") or "")
    if PreviousName and PreviousName != Scene.name_full:
        trace_format.AppendTraceEvent(
            _TraceManifest,
            "scene_context_changed",
            Scene.name_full,
            Note="The capture is scoped to one active Blender scene at a time.",
        )
        _TraceManifest["live_targets"] = {}
    _TraceManifest["scene"] = {"name": Scene.name_full}


def _CaptureScene(Scene: Any, ForceBaseline: bool = False) -> bool:
    global _CaptureGuard
    if _TraceManifest is None:
        return False
    if _CaptureGuard:
        return False

    _CaptureGuard = True
    try:
        _ConfigureSceneContext(Scene)
        DependencyEvaluation = bpy.context.evaluated_depsgraph_get()
        PreviousTargets = _TraceManifest.setdefault("live_targets", {})
        CurrentTargets: dict[str, dict[str, Any]] = {}
        TargetChanges = []
        UsedIdentifiers: set[str] = set()

        for GeometryTarget in Scene.objects:
            if not _IsTrackedType(GeometryTarget):
                continue
            Current = _CaptureGeometryTarget(GeometryTarget, DependencyEvaluation, UsedIdentifiers)
            Identifier = Current["target_id"]
            Previous = PreviousTargets.get(Identifier)
            Reasons = _ClassifyChanges(Previous, Current)
            if ForceBaseline or Reasons:
                TargetChanges.append(_EventTargetEntry(Current, Reasons, Previous))
            CurrentTargets[Identifier] = {
                "target_id": Identifier,
                "metadata": Current["metadata"],
                "modifier_stack": Current["modifier_stack"],
                "modifier_stack_sha256": Current["modifier_stack_sha256"],
                "local_geometry_sha256": Current["local_geometry_sha256"],
                "geometry": Current.get("geometry"),
                "target_signature": Current["target_signature"],
                "surface_error": Current.get("surface_error", ""),
            }

        RemovedTargets = []
        for Identifier, Previous in PreviousTargets.items():
            if Identifier in CurrentTargets:
                continue
            PreviousMetadata = Previous.get("metadata", {})
            RemovedTargets.append(
                {
                    "target_id": Identifier,
                    "target_name": PreviousMetadata.get("name", ""),
                    "target_type": PreviousMetadata.get("target_type", ""),
                    "before_signature": Previous.get("target_signature", ""),
                }
            )

        HasChanges = bool(TargetChanges or RemovedTargets)
        if HasChanges:
            EventType = "baseline" if not _TraceManifest.get("events") else "modeling_change"
            trace_format.AppendTraceEvent(
                _TraceManifest,
                EventType,
                Scene.name_full,
                TargetChanges=TargetChanges,
                RemovedTargets=RemovedTargets,
                OperatorCandidates=_OperationCandidatesForEvent(),
            )
            _PendingOperatorCandidates.clear()
        _TraceManifest["live_targets"] = CurrentTargets
        _TraceManifest["source"]["blend_filename"] = (
            _CurrentBlendPath().name if _CurrentBlendPath() is not None else ""
        )
        _TraceManifest["units"] = _CurrentUnits(Scene)
        return HasChanges
    finally:
        _CaptureGuard = False


def _CaptureSafely(Scene: Any) -> tuple[bool, bool]:
    global _LastDiagnostic
    try:
        return True, _CaptureScene(Scene)
    except Exception as Error:
        _LastDiagnostic = f"Trace capture failed: {type(Error).__name__}: {Error}"
        return False, False


def _WritePendingAssets(AssetRoot: Path) -> None:
    for SurfaceDigest, (CompressedSurfaceBytes, StlBytes) in list(_PendingAssetBytes.items()):
        Asset = _TraceManifest.get("assets", {}).get(SurfaceDigest, {})
        PolygonSurfacePath = str(Asset.get("surface_path", ""))
        StlPath = str(Asset.get("stl_path", ""))
        if PolygonSurfacePath:
            trace_format.WriteAssetBytes(AssetRoot, PolygonSurfacePath, CompressedSurfaceBytes)
        if StlPath:
            trace_format.WriteAssetBytes(AssetRoot, StlPath, StlBytes)
        _PendingAssetBytes.pop(SurfaceDigest, None)


def _PersistTrace() -> bool:
    global _TraceAssetRoot
    global _TraceOriginManifestPath
    global _LastDiagnostic

    if _TraceManifest is None:
        return False
    BlendPath = _CurrentBlendPath()
    if BlendPath is None:
        _LastDiagnostic = "Save the .blend file before writing the SolidArc trace bundle."
        return False

    ManifestPath, AssetRoot = trace_format.BuildSidecarPaths(BlendPath)
    if ManifestPath != _TraceOriginManifestPath and ManifestPath.exists():
        try:
            ExistingManifest = trace_format.LoadTraceManifest(ManifestPath)
        except trace_format.TraceFormatError as Error:
            _LastDiagnostic = f"Save As destination already has an unreadable trace: {Error}"
            return False
        if ExistingManifest.get("trace_id") != _TraceManifest.get("trace_id"):
            _LastDiagnostic = "Save As destination already belongs to a different SolidArc trace."
            return False

    try:
        trace_format.CopyArchiveAssets(_TraceManifest, _TraceAssetRoot, AssetRoot)
        _WritePendingAssets(AssetRoot)
        _TraceManifest["source"]["blend_filename"] = BlendPath.name
        trace_format.SaveTraceManifest(ManifestPath, _TraceManifest)
    except trace_format.TraceFormatError as Error:
        _LastDiagnostic = str(Error)
        return False

    _TraceAssetRoot = AssetRoot
    _TraceOriginManifestPath = ManifestPath
    _LastDiagnostic = ""
    return True


def _LoadTraceForCurrentBlend() -> bool:
    global _TraceManifest
    global _TraceOriginManifestPath
    global _TraceAssetRoot
    global _LastDiagnostic

    BlendPath = _CurrentBlendPath()
    if BlendPath is None:
        _LastDiagnostic = ""
        return False
    ManifestPath, AssetRoot = trace_format.BuildSidecarPaths(BlendPath)
    if not ManifestPath.is_file():
        _LastDiagnostic = ""
        return False
    try:
        _TraceManifest = trace_format.LoadTraceManifest(ManifestPath)
    except trace_format.TraceFormatError as Error:
        _LastDiagnostic = str(Error)
        return False
    _TraceOriginManifestPath = ManifestPath
    _TraceAssetRoot = AssetRoot
    _LastDiagnostic = ""
    return True


def _KnownIdentifierByName() -> dict[str, str]:
    if _TraceManifest is None:
        return {}
    NameMap: dict[str, str] = {}
    DuplicatedNames: set[str] = set()
    for Identifier, Entry in _TraceManifest.get("live_targets", {}).items():
        Name = str(Entry.get("metadata", {}).get("name", "") or "")
        if not Name:
            continue
        if Name in NameMap:
            DuplicatedNames.add(Name)
        else:
            NameMap[Name] = str(Identifier)
    for Name in DuplicatedNames:
        NameMap.pop(Name, None)
    return NameMap


def _RestoreMissingIdentifiers(Scene: Any) -> None:
    KnownByName = _KnownIdentifierByName()
    for GeometryTarget in Scene.objects:
        if not _IsTrackedType(GeometryTarget):
            continue
        if GeometryTarget.get(TRACE_IDENTIFIER_PROPERTY, ""):
            continue
        Identifier = KnownByName.get(str(GeometryTarget.name_full), "")
        if not Identifier:
            continue
        try:
            GeometryTarget[TRACE_IDENTIFIER_PROPERTY] = Identifier
        except Exception:
            _RuntimeIdentifiers[int(GeometryTarget.as_pointer())] = Identifier


def _UnregisterCaptureTimer() -> None:
    try:
        if bpy.app.timers.is_registered(_CaptureDeferredChanges):
            bpy.app.timers.unregister(_CaptureDeferredChanges)
    except Exception:
        pass


def _ResetRuntime() -> None:
    global _TraceManifest
    global _TraceOriginManifestPath
    global _TraceAssetRoot
    global _TraceScene
    global _TraceCaptureEnabled
    global _CaptureQueued
    global _LastDependencyChange
    global _LastDiagnostic

    _UnregisterCaptureTimer()
    _TraceManifest = None
    _TraceOriginManifestPath = None
    _TraceAssetRoot = None
    _PendingAssetBytes.clear()
    _TraceScene = None
    _TraceCaptureEnabled = False
    _CaptureQueued = False
    _LastDependencyChange = 0.0
    _PendingOperatorCandidates.clear()
    _RuntimeIdentifiers.clear()
    _LastDiagnostic = ""


def _BeginTraceCapture(Scene: Any) -> tuple[bool, str]:
    global _TraceManifest
    global _TraceOriginManifestPath
    global _TraceAssetRoot
    global _TraceScene
    global _TraceCaptureEnabled
    global _LastDiagnostic

    if _TraceCaptureEnabled:
        return True, "SolidArc trace capture is already active."

    if _TraceManifest is None:
        Loaded = _LoadTraceForCurrentBlend()
        if not Loaded:
            if _LastDiagnostic:
                return False, _LastDiagnostic
            _TraceManifest = _MakeManifest(Scene)
            _TraceOriginManifestPath = None
            _TraceAssetRoot = None

    _RestoreMissingIdentifiers(Scene)
    _TraceScene = Scene
    _TraceCaptureEnabled = True
    Scene.solidarc_trace_capture_enabled = True
    CaptureSucceeded, _ = _CaptureSafely(Scene)
    if not CaptureSucceeded:
        _TraceCaptureEnabled = False
        Scene.solidarc_trace_capture_enabled = False
        return False, _LastDiagnostic
    return True, "Trace capture started; changes are buffered until the .blend is saved."


def _EndTraceCapture(Scene: Any) -> tuple[bool, str]:
    global _TraceCaptureEnabled
    global _TraceScene
    global _CaptureQueued

    CaptureSucceeded = True
    CaptureDiagnostic = ""
    if _TraceCaptureEnabled and _TraceScene is not None:
        CaptureSucceeded, _ = _CaptureSafely(_TraceScene)
        CaptureDiagnostic = _LastDiagnostic if not CaptureSucceeded else ""
    _TraceCaptureEnabled = False
    _TraceScene = None
    _CaptureQueued = False
    try:
        Scene.solidarc_trace_capture_enabled = False
    except Exception:
        pass
    _UnregisterCaptureTimer()
    if not CaptureSucceeded:
        return False, CaptureDiagnostic
    if _TraceManifest is not None:
        return True, "Capture stopped; buffered trace will write on the next .blend save or explicit trace write."
    return True, "SolidArc trace capture stopped."


def _CaptureDeferredChanges() -> float | None:
    global _CaptureQueued
    global _PendingOperatorCandidates
    global _LastDiagnostic

    if not _TraceCaptureEnabled or _TraceScene is None:
        _CaptureQueued = False
        return None
    if not _CaptureQueued:
        return None

    RemainingQuiet = CAPTURE_QUIET_SECONDS - (time.monotonic() - _LastDependencyChange)
    if RemainingQuiet > 0.0:
        return min(RemainingQuiet, 0.1)

    _CaptureQueued = False
    CaptureSucceeded, _ = _CaptureSafely(_TraceScene)
    _PendingOperatorCandidates = []
    if not CaptureSucceeded:
        return None
    _LastDiagnostic = ""
    return None


def _QueueDeferredCapture() -> None:
    global _CaptureQueued
    global _LastDependencyChange
    global _LastDiagnostic

    _CaptureQueued = True
    _LastDependencyChange = time.monotonic()
    try:
        if not bpy.app.timers.is_registered(_CaptureDeferredChanges):
            bpy.app.timers.register(_CaptureDeferredChanges, first_interval=CAPTURE_QUIET_SECONDS)
    except Exception as Error:
        _LastDiagnostic = f"Could not schedule trace capture: {Error}"


@persistent
def OnDependencyEvaluationChange(Scene: Any, DependencyEvaluation: Any) -> None:
    global _LastDiagnostic
    if not _TraceCaptureEnabled or _CaptureGuard or Scene != _TraceScene:
        return
    try:
        if not _RelevantDependencyChange(Scene, DependencyEvaluation):
            return
        _QueueOperatorCandidate()
        _QueueDeferredCapture()
    except Exception as Error:
        _LastDiagnostic = f"Blender dependency-graph event could not be queued: {Error}"


@persistent
def OnBlendSavePre(_BlendContext: Any) -> None:
    if _TraceCaptureEnabled and _TraceScene is not None:
        _CaptureSafely(_TraceScene)


@persistent
def OnBlendSavePost(_BlendContext: Any) -> None:
    if _TraceManifest is None:
        return
    if _TraceCaptureEnabled and _TraceScene is not None:
        _CaptureSafely(_TraceScene)
    _PersistTrace()


@persistent
def OnBlendLoadPre(_BlendContext: Any) -> None:
    global _TraceCaptureEnabled
    global _TraceScene
    global _CaptureQueued

    _TraceCaptureEnabled = False
    _TraceScene = None
    _CaptureQueued = False
    _ResetRuntime()


@persistent
def OnBlendLoadPost(_BlendContext: Any) -> None:
    Loaded = _LoadTraceForCurrentBlend()
    Scene = getattr(bpy.context, "scene", None)
    if Scene is None:
        return
    if bool(getattr(Scene, "solidarc_trace_capture_enabled", False)):
        _BeginTraceCapture(Scene)
    elif not Loaded:
        return


def _ForceCaptureAndWrite() -> tuple[bool, str]:
    if _TraceManifest is None:
        if not _TraceCaptureEnabled or _TraceScene is None:
            return False, "Start trace capture before writing a trace bundle."
    Scene = _TraceScene or bpy.context.scene
    CaptureSucceeded, _ = _CaptureSafely(Scene)
    if not CaptureSucceeded:
        return False, _LastDiagnostic
    if _CurrentBlendPath() is None:
        return False, "Save the .blend file first; trace data is held until then."
    if not _PersistTrace():
        return False, _LastDiagnostic
    return True, "SolidArc trace bundle written beside the .blend file."


def _AppendUserNote(Note: str) -> tuple[bool, str]:
    if _TraceManifest is None:
        return False, "Start trace capture before adding a note."
    Scene = _TraceScene or bpy.context.scene
    trace_format.AppendTraceEvent(
        _TraceManifest,
        "user_note",
        Scene.name_full,
        Note=Note.strip(),
    )
    return True, "CAD note buffered in memory; it will write on the next .blend save or explicit trace write."


class SOLIDARC_OT_BeginTraceCapture(Operator):
    """Start observing modeling changes in the active scene."""

    bl_idname = "solidarc_trace.begin"
    bl_label = "Start SolidArc Trace"
    bl_options = {"REGISTER"}

    def execute(self, context: Any) -> set[str]:
        Success, Message = _BeginTraceCapture(context.scene)
        self.report({"INFO" if Success else "ERROR"}, Message)
        return {"FINISHED" if Success else "CANCELLED"}


class SOLIDARC_OT_EndTraceCapture(Operator):
    """Stop capture without writing buffered changes to disk."""

    bl_idname = "solidarc_trace.stop"
    bl_label = "Stop Trace Capture"
    bl_options = {"REGISTER"}

    def execute(self, context: Any) -> set[str]:
        Success, Message = _EndTraceCapture(context.scene)
        self.report({"INFO" if Success else "ERROR"}, Message)
        return {"FINISHED" if Success else "CANCELLED"}


class SOLIDARC_OT_FlushTrace(Operator):
    """Capture the active scene immediately and write the trace bundle."""

    bl_idname = "solidarc_trace.flush"
    bl_label = "Write Trace Now"
    bl_options = {"REGISTER"}

    def execute(self, _Context: Any) -> set[str]:
        Success, Message = _ForceCaptureAndWrite()
        self.report({"INFO" if Success else "WARNING"}, Message)
        return {"FINISHED" if Success else "CANCELLED"}


class SOLIDARC_OT_AddNote(Operator):
    """Append a human-authored CAD reconstruction note."""

    bl_idname = "solidarc_trace.add_note"
    bl_label = "Add CAD Note"
    bl_options = {"REGISTER"}

    Note: StringProperty(name="Note", description="Describe the intended SolidArc feature", default="")

    def invoke(self, context: Any, _Event: Any) -> set[str]:
        return context.window_manager.invoke_props_dialog(self, width=420)

    def draw(self, _Context: Any) -> None:
        self.layout.prop(self, "Note")

    def execute(self, _Context: Any) -> set[str]:
        if not self.Note.strip():
            self.report({"WARNING"}, "Enter a note before adding it to the trace.")
            return {"CANCELLED"}
        Success, Message = _AppendUserNote(self.Note)
        self.report({"INFO" if Success else "ERROR"}, Message)
        return {"FINISHED" if Success else "CANCELLED"}


class SOLIDARC_PT_ModelTrace(Panel):
    """Expose SolidArc trace controls in the 3D View sidebar."""

    bl_label = "SolidArc Trace"
    bl_idname = "SOLIDARC_PT_model_trace"
    bl_space_type = "VIEW_3D"
    bl_region_type = "UI"
    bl_category = "SolidArc"

    def draw(self, context: Any) -> None:
        Layout = self.layout
        if _TraceCaptureEnabled:
            Layout.operator(SOLIDARC_OT_EndTraceCapture.bl_idname, text="Stop Capture", icon="PAUSE")
        else:
            Layout.operator(SOLIDARC_OT_BeginTraceCapture.bl_idname, text="Start Trace Capture", icon="REC")

        Layout.operator(SOLIDARC_OT_FlushTrace.bl_idname, text="Write Trace Now", icon="FILE_TICK")
        Layout.operator(SOLIDARC_OT_AddNote.bl_idname, text="Add CAD Note", icon="ADD")

        EventCount = len(_TraceManifest.get("events", [])) if _TraceManifest else 0
        Layout.label(text=f"Buffered trace events: {EventCount}")
        Layout.label(text=f"Scene: {context.scene.name_full}")

        BlendPath = _CurrentBlendPath()
        if BlendPath is None:
            Layout.label(text="Save the .blend to choose the trace folder.", icon="INFO")
        else:
            ManifestPath, AssetRoot = trace_format.BuildSidecarPaths(BlendPath)
            Layout.label(text=ManifestPath.name, icon="FILE_TEXT")
            Layout.label(text=AssetRoot.name + "/geometry", icon="FILE_FOLDER")

        if _LastDiagnostic:
            Layout.label(text=_LastDiagnostic, icon="ERROR")
        Layout.separator()
        Layout.label(text="Changes buffered in memory; sidecar writes on .blend save.")
        Layout.label(text="Write Trace Now is an explicit manual disk flush.")
        Layout.label(text="Active scene only; CAD feature replay needs SolidArc support.")


_CLASSES = (
    SOLIDARC_OT_BeginTraceCapture,
    SOLIDARC_OT_EndTraceCapture,
    SOLIDARC_OT_FlushTrace,
    SOLIDARC_OT_AddNote,
    SOLIDARC_PT_ModelTrace,
)


def _ResumeTraceCaptureIfEnabled() -> None:
    Scene = getattr(bpy.context, "scene", None)
    if Scene is not None and bool(getattr(Scene, "solidarc_trace_capture_enabled", False)):
        _BeginTraceCapture(Scene)


def _ClassesNamed(ClassName: str) -> list[type]:
    Candidates: list[type] = []

    def AddCandidate(Candidate: Any) -> None:
        if isinstance(Candidate, type) and Candidate.__name__ == ClassName and Candidate not in Candidates:
            Candidates.append(Candidate)

    AddCandidate(getattr(bpy.types, ClassName, None))
    DriverNamespace = getattr(bpy.app, "driver_namespace", None)
    if isinstance(DriverNamespace, dict):
        for Candidate in DriverNamespace.get(_REGISTERED_CLASSES_REGISTRY_KEY, ()):
            AddCandidate(Candidate)

    PendingClasses = [bpy.types.Operator, bpy.types.Panel]
    VisitedClasses = set()
    while PendingClasses:
        BaseClass = PendingClasses.pop()
        if BaseClass in VisitedClasses:
            continue
        VisitedClasses.add(BaseClass)
        try:
            Subclasses = BaseClass.__subclasses__()
        except Exception:
            continue
        for Candidate in Subclasses:
            if Candidate not in VisitedClasses:
                PendingClasses.append(Candidate)
            AddCandidate(Candidate)
    return Candidates


def _RegisterClassSafely(Class: type) -> None:
    RegisteredClass = getattr(bpy.types, Class.__name__, None)
    DriverNamespace = getattr(bpy.app, "driver_namespace", None)
    StoredClasses = (
        DriverNamespace.get(_REGISTERED_CLASSES_REGISTRY_KEY, ())
        if isinstance(DriverNamespace, dict)
        else ()
    )
    if RegisteredClass is Class or Class in StoredClasses:
        return

    for ExistingClass in _ClassesNamed(Class.__name__):
        if ExistingClass is Class:
            continue
        try:
            bpy.utils.unregister_class(ExistingClass)
        except RuntimeError:
            pass

    try:
        bpy.utils.unregister_class(Class)
    except RuntimeError:
        pass
    try:
        bpy.utils.register_class(Class)
    except RuntimeError as Error:
        if "already registered as a subclass" not in str(Error):
            raise
        ExistingClasses = [
            Candidate for Candidate in _ClassesNamed(Class.__name__) if Candidate is not Class
        ]
        if not ExistingClasses:
            raise RuntimeError(
                f"Blender still has an orphaned registration for {Class.__name__}; restart Blender and retry."
            ) from Error
        for ExistingClass in ExistingClasses:
            try:
                bpy.utils.unregister_class(ExistingClass)
            except RuntimeError:
                pass
        bpy.utils.register_class(Class)


def _StoreRegisteredClassReferences() -> None:
    DriverNamespace = getattr(bpy.app, "driver_namespace", None)
    if isinstance(DriverNamespace, dict):
        DriverNamespace[_REGISTERED_CLASSES_REGISTRY_KEY] = _CLASSES


def _RegisterHandlerSafely(HandlerList: Any, Callback: Any) -> None:
    CallbackModule = getattr(Callback, "__module__", "")
    CallbackName = getattr(Callback, "__name__", "")
    for ExistingCallback in tuple(HandlerList):
        IsSameCallback = ExistingCallback is Callback
        IsStaleCallback = (
            getattr(ExistingCallback, "__module__", "") == CallbackModule
            and getattr(ExistingCallback, "__name__", "") == CallbackName
        )
        if IsSameCallback or IsStaleCallback:
            HandlerList.remove(ExistingCallback)
    HandlerList.append(Callback)


def register() -> None:
    for Class in _CLASSES:
        _RegisterClassSafely(Class)
    _StoreRegisteredClassReferences()
    if not hasattr(bpy.types.Scene, "solidarc_trace_capture_enabled"):
        bpy.types.Scene.solidarc_trace_capture_enabled = bpy.props.BoolProperty(
            name="SolidArc Trace Capture",
            description="Capture evaluated modeling changes for SolidArc reconstruction",
            default=False,
        )

    for HandlerList, Callback in (
        (bpy.app.handlers.depsgraph_update_post, OnDependencyEvaluationChange),
        (bpy.app.handlers.save_pre, OnBlendSavePre),
        (bpy.app.handlers.save_post, OnBlendSavePost),
        (bpy.app.handlers.load_pre, OnBlendLoadPre),
        (bpy.app.handlers.load_post, OnBlendLoadPost),
    ):
        _RegisterHandlerSafely(HandlerList, Callback)

    _LoadTraceForCurrentBlend()
    _ResumeTraceCaptureIfEnabled()


def unregister() -> None:
    _EndTraceCapture(getattr(bpy.context, "scene", None))
    for HandlerList, Callback in (
        (bpy.app.handlers.depsgraph_update_post, OnDependencyEvaluationChange),
        (bpy.app.handlers.save_pre, OnBlendSavePre),
        (bpy.app.handlers.save_post, OnBlendSavePost),
        (bpy.app.handlers.load_pre, OnBlendLoadPre),
        (bpy.app.handlers.load_post, OnBlendLoadPost),
    ):
        if Callback in HandlerList:
            HandlerList.remove(Callback)
    if hasattr(bpy.types.Scene, "solidarc_trace_capture_enabled"):
        del bpy.types.Scene.solidarc_trace_capture_enabled
    for Class in reversed(_CLASSES):
        bpy.utils.unregister_class(Class)
    DriverNamespace = getattr(bpy.app, "driver_namespace", None)
    if (
        isinstance(DriverNamespace, dict)
        and DriverNamespace.get(_REGISTERED_CLASSES_REGISTRY_KEY) == _CLASSES
    ):
        DriverNamespace.pop(_REGISTERED_CLASSES_REGISTRY_KEY, None)
    _ResetRuntime()
