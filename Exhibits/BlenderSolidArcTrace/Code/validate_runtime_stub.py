"""Exercise the trace state machine against a small Blender API stand-in."""

from __future__ import annotations

import importlib
import importlib.util
import json
import sys
import tempfile
import time
import types
import unittest
from pathlib import Path
from types import SimpleNamespace


RepositoryRoot = Path(__file__).resolve().parents[3]
AddonDirectory = RepositoryRoot / "Experimental" / "BlenderSolidArcTrace"


class FakeMatrix:
    def __init__(self) -> None:
        self.Rows = (
            (1.0, 0.0, 0.0, 0.0),
            (0.0, 1.0, 0.0, 0.0),
            (0.0, 0.0, 1.0, 0.0),
            (0.0, 0.0, 0.0, 1.0),
        )

    def __iter__(self):
        return iter(self.Rows)

    def __matmul__(self, Vector):
        return tuple(float(Component) for Component in Vector)


class FakeVertex:
    def __init__(self, Coordinate) -> None:
        self.co = tuple(Coordinate)


class FakeEdge:
    def __init__(self, Indices) -> None:
        self.vertices = tuple(Indices)
        self.use_edge_sharp = False
        self.use_seam = False


class FakePolygon:
    def __init__(self, Indices) -> None:
        self.vertices = tuple(Indices)
        self.use_smooth = False
        self.material_index = 0


class FakeTriangle:
    def __init__(self, Indices) -> None:
        self.vertices = tuple(Indices)


class FakeSurface:
    def __init__(self) -> None:
        self.vertices = [FakeVertex((0, 0, 0)), FakeVertex((1, 0, 0)), FakeVertex((0, 1, 0))]
        self.edges = [FakeEdge((0, 1)), FakeEdge((1, 2)), FakeEdge((2, 0))]
        self.polygons = [FakePolygon((0, 1, 2))]
        self.loop_triangles = [FakeTriangle((0, 1, 2))]

    def calc_loop_triangles(self) -> None:
        return None


class FakeGeometryTarget:
    def __init__(self, Name: str) -> None:
        self.name = Name
        self.name_full = Name
        self.type = "MESH"
        self.mode = "OBJECT"
        self.data = object()
        self.matrix_world = FakeMatrix()
        self.modifiers = []
        self.users_collection = []
        self.parent = None
        self.hide_viewport = False
        self.hide_render = False
        self.display_type = "TEXTURED"
        self.surface = FakeSurface()
        self._Properties = {}
        self._Pointer = id(self)

    def as_pointer(self) -> int:
        return self._Pointer

    def get(self, PropertyName: str, Fallback=None):
        return self._Properties.get(PropertyName, Fallback)

    def __setitem__(self, PropertyName: str, Entry) -> None:
        self._Properties[PropertyName] = Entry

    def __getitem__(self, PropertyName: str):
        return self._Properties[PropertyName]

    def update_from_editmode(self) -> None:
        return None

    def evaluated_get(self, _DependencyGraph):
        return self

    def to_mesh(self, preserve_all_data_layers=True, depsgraph=None):
        return self.surface

    def to_mesh_clear(self) -> None:
        return None


class FakeScene:
    def __init__(self, GeometryTarget) -> None:
        self.name = "Scene"
        self.name_full = "Scene"
        self.objects = [GeometryTarget]
        self.unit_settings = SimpleNamespace(system="METRIC", length_unit="METERS", scale_length=1.0)
        self.solidarc_trace_capture_enabled = False


class FakeDependencyUpdate:
    def __init__(self, Identifier) -> None:
        self.id = Identifier
        self.is_updated_geometry = True
        self.is_updated_transform = False
        self.is_updated = True


class FakeTimerRegistry:
    def __init__(self) -> None:
        self.Callbacks = set()

    def is_registered(self, Callback) -> bool:
        return Callback in self.Callbacks

    def register(self, Callback, first_interval=0.0) -> None:
        self.Callbacks.add(Callback)

    def unregister(self, Callback) -> None:
        self.Callbacks.discard(Callback)


def LoadRuntime(BlendPath: Path, Scene: FakeScene):
    BpyModule = types.ModuleType("bpy")
    BpyModule.__path__ = []
    BpyModule.data = SimpleNamespace(filepath=str(BlendPath))

    AppModule = types.ModuleType("bpy.app")
    AppModule.version = (5, 3, 0)
    HandlerModule = types.ModuleType("bpy.app.handlers")
    HandlerModule.persistent = lambda Callback: Callback
    HandlerModule.depsgraph_update_post = []
    HandlerModule.save_pre = []
    HandlerModule.save_post = []
    HandlerModule.load_pre = []
    HandlerModule.load_post = []
    AppModule.handlers = HandlerModule
    AppModule.timers = FakeTimerRegistry()
    AppModule.driver_namespace = {}

    PropsModule = types.ModuleType("bpy.props")
    PropsModule.StringProperty = lambda **_Arguments: ""
    PropsModule.BoolProperty = lambda **_Arguments: False

    TypesModule = types.ModuleType("bpy.types")

    class FakeOperatorBase:
        def report(self, _Categories, _Message) -> None:
            return None

    class FakePanelBase:
        pass

    TypesModule.Operator = FakeOperatorBase
    TypesModule.Panel = FakePanelBase
    TypesModule.Object = FakeGeometryTarget
    TypesModule.Scene = FakeScene

    Context = SimpleNamespace(
        scene=Scene,
        active_operator=None,
        window_manager=SimpleNamespace(operators=[]),
        evaluated_depsgraph_get=lambda: SimpleNamespace(updates=[]),
    )
    BpyModule.context = Context
    BpyModule.app = AppModule
    BpyModule.props = PropsModule
    BpyModule.types = TypesModule
    RegisteredClasses = set()

    def RegisterClass(Class) -> None:
        if hasattr(TypesModule, Class.__name__):
            raise RuntimeError(f"already registered as a subclass '{Class.__name__}'")
        setattr(TypesModule, Class.__name__, Class)
        RegisteredClasses.add(Class)

    def UnregisterClass(Class) -> None:
        if Class not in RegisteredClasses:
            raise RuntimeError(f"'{Class.__name__}' is not registered")
        if getattr(TypesModule, Class.__name__, None) is Class:
            delattr(TypesModule, Class.__name__)
        RegisteredClasses.discard(Class)

    BpyModule.utils = SimpleNamespace(
        register_class=RegisterClass,
        unregister_class=UnregisterClass,
    )

    sys.modules["bpy"] = BpyModule
    sys.modules["bpy.app"] = AppModule
    sys.modules["bpy.app.handlers"] = HandlerModule
    sys.modules["bpy.props"] = PropsModule
    sys.modules["bpy.types"] = TypesModule

    PackageName = "solidarc_validation_package"
    Package = types.ModuleType(PackageName)
    Package.__path__ = [str(AddonDirectory)]
    sys.modules[PackageName] = Package

    ModuleSpec = importlib.util.spec_from_file_location(
        f"{PackageName}.trace_format",
        AddonDirectory / "trace_format.py",
    )
    TraceFormat = importlib.util.module_from_spec(ModuleSpec)
    sys.modules[ModuleSpec.name] = TraceFormat
    ModuleSpec.loader.exec_module(TraceFormat)
    Package.trace_format = TraceFormat

    Runtime = importlib.import_module(f"{PackageName}.runtime")
    return Runtime, BpyModule, HandlerModule, RegisteredClasses


def RemoveRuntime(Runtime) -> None:
    try:
        Runtime.unregister()
    except Exception:
        Runtime._ResetRuntime()
    for ModuleName in (
        "solidarc_validation_package.runtime",
        "solidarc_validation_package.trace_format",
        "solidarc_validation_package",
        "bpy.types",
        "bpy.props",
        "bpy.app.handlers",
        "bpy.app",
        "bpy",
    ):
        sys.modules.pop(ModuleName, None)


class SolidArcTraceRuntimeStubValidation(unittest.TestCase):
    def test_register_tolerates_restricted_context_without_scene(self) -> None:
        with tempfile.TemporaryDirectory() as TemporaryDirectory:
            BlendPath = Path(TemporaryDirectory) / "Demo.blend"
            Scene = FakeScene(FakeGeometryTarget("Plate"))
            Runtime, BpyModule, HandlerModule, RegisteredClasses = LoadRuntime(BlendPath, Scene)
            try:
                BpyModule.context = type("RestrictedContext", (), {})()
                StaleBeginClass = type(
                    "SOLIDARC_OT_BeginTraceCapture",
                    (BpyModule.types.Operator,),
                    {"bl_idname": "solidarc_trace.begin"},
                )
                RegisteredClasses.add(StaleBeginClass)
                Runtime.register()
                self.assertNotIn(StaleBeginClass, RegisteredClasses)
                Runtime.register()
                self.assertEqual(RegisteredClasses, set(Runtime._CLASSES))
                self.assertEqual(len(HandlerModule.depsgraph_update_post), 1)
                self.assertEqual(len(HandlerModule.save_pre), 1)
            finally:
                RemoveRuntime(Runtime)

    def test_capture_buffers_until_blend_save_then_writes_sibling_bundle(self) -> None:
        with tempfile.TemporaryDirectory() as TemporaryDirectory:
            BlendPath = Path(TemporaryDirectory) / "Demo.blend"
            GeometryTarget = FakeGeometryTarget("Plate")
            Scene = FakeScene(GeometryTarget)
            Runtime, BpyModule, HandlerModule, RegisteredClasses = LoadRuntime(BlendPath, Scene)
            try:
                Runtime.register()
                Success, Message = Runtime._BeginTraceCapture(Scene)
                self.assertTrue(Success, Message)
                self.assertIn(Runtime.SOLIDARC_PT_ModelTrace, RegisteredClasses)

                ManifestPath, AssetRoot = Runtime.trace_format.BuildSidecarPaths(BlendPath)
                self.assertFalse(ManifestPath.exists())
                self.assertFalse(AssetRoot.exists())
                Manifest = Runtime._TraceManifest
                self.assertEqual(Manifest["events"][0]["event_type"], "baseline")
                self.assertEqual(len(Manifest["assets"]), 1)
                self.assertEqual(len(Runtime._PendingAssetBytes), 1)

                Candidate = {
                    "operator_identifier": "MESH_OT_bevel",
                    "candidate_sha256": "validation-candidate",
                }
                Runtime._CaptureActiveOperator = lambda: Candidate
                Runtime._QueueOperatorCandidate()
                Runtime._QueueOperatorCandidate()
                self.assertEqual(len(Runtime._PendingOperatorCandidates), 1)

                GeometryTarget.surface.vertices[1].co = (2.0, 0.0, 0.0)
                DependencyGraph = SimpleNamespace(updates=[FakeDependencyUpdate(GeometryTarget)])
                Runtime.OnDependencyEvaluationChange(Scene, DependencyGraph)
                Runtime._LastDependencyChange = time.monotonic() - 1.0
                Runtime._CaptureDeferredChanges()

                Manifest = Runtime._TraceManifest
                self.assertEqual([Entry["sequence"] for Entry in Manifest["events"]], [1, 2])
                self.assertEqual(Manifest["events"][1]["event_type"], "modeling_change")
                self.assertEqual(Manifest["events"][1]["target_changes"][0]["change_reasons"], ["evaluated_geometry"])
                self.assertEqual(
                    Manifest["events"][1]["operator_candidates"][0]["operator_identifier"],
                    "MESH_OT_bevel",
                )
                Runtime._QueueOperatorCandidate()
                self.assertEqual(len(Runtime._PendingOperatorCandidates), 1)
                Runtime._PendingOperatorCandidates.clear()
                self.assertEqual(len(Manifest["assets"]), 2)
                self.assertEqual(len(Runtime._PendingAssetBytes), 2)
                self.assertFalse(ManifestPath.exists())
                self.assertFalse(AssetRoot.exists())

                Runtime.OnBlendSavePre(None)
                Runtime.OnBlendSavePost(None)
                self.assertTrue(ManifestPath.is_file())
                self.assertTrue(any(AssetRoot.glob("geometry/*.stl")))
                SavedManifest = Runtime.trace_format.LoadTraceManifest(ManifestPath)
                self.assertEqual([Entry["sequence"] for Entry in SavedManifest["events"]], [1, 2])
                self.assertEqual(len(SavedManifest["assets"]), 2)
                self.assertEqual(len(Runtime._PendingAssetBytes), 0)
                self.assertFalse(hasattr(HandlerModule, "undo_post"))
                self.assertFalse(hasattr(HandlerModule, "redo_post"))

                StopSucceeded, StopMessage = Runtime._EndTraceCapture(Scene)
                self.assertTrue(StopSucceeded, StopMessage)
                self.assertFalse(Scene.solidarc_trace_capture_enabled)
            finally:
                RemoveRuntime(Runtime)


if __name__ == "__main__":
    unittest.main(verbosity=2)
