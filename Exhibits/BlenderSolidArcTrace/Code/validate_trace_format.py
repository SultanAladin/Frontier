"""Focused validation for the Blender-to-SolidArc trace interchange helpers."""

from __future__ import annotations

import gzip
import hashlib
import importlib.util
import json
import struct
import sys
import tempfile
import unittest
from pathlib import Path


RepositoryRoot = Path(__file__).resolve().parents[3]
AddonDirectory = RepositoryRoot / "Experimental" / "BlenderSolidArcTrace"
ModuleSpec = importlib.util.spec_from_file_location(
    "solidarc_trace_format_validation",
    AddonDirectory / "trace_format.py",
)
TraceFormat = importlib.util.module_from_spec(ModuleSpec)
sys.modules[ModuleSpec.name] = TraceFormat
ModuleSpec.loader.exec_module(TraceFormat)


class SolidArcTraceFormatValidation(unittest.TestCase):
    def test_sidecar_paths_are_siblings_of_the_blend_file(self) -> None:
        with tempfile.TemporaryDirectory() as TemporaryDirectory:
            BlendPath = Path(TemporaryDirectory) / "Bracket.blend"
            ManifestPath, AssetRoot = TraceFormat.BuildSidecarPaths(BlendPath)
            self.assertEqual(ManifestPath.parent, BlendPath.parent)
            self.assertEqual(ManifestPath.name, "Bracket.solidarc-trace.json")
            self.assertEqual(AssetRoot.name, "Bracket.solidarc-trace")

    def test_surface_payload_is_deterministic_and_round_trips(self) -> None:
        Surface = TraceFormat.BuildPolygonSurfaceContent(
            [(0, 0, 0), (1, 0, 0), (0, 1, 0)],
            [(0, 0, 0), (1, 0, 0), (0, 1, 0)],
            [{"vertices": (0, 1), "sharp": True}, {"vertices": (1, 2)}, {"vertices": (2, 0)}],
            [{"vertices": (0, 1, 2), "smooth": False, "material_index": 0}],
            [(0, 1, 2)],
        )
        CanonicalBytes = TraceFormat.CanonicalJsonBytes(Surface)
        Digest, CompressedBytes, StlBytes, Descriptor = TraceFormat.BuildPolygonSurfaceAsset(
            Surface["vertices_local"],
            Surface["vertices_world"],
            Surface["edges"],
            Surface["faces"],
            Surface["triangles"],
            "ValidationTriangle",
        )
        self.assertEqual(hashlib.sha256(CanonicalBytes).hexdigest(), Digest)
        self.assertEqual(json.loads(gzip.decompress(CompressedBytes)), Surface)
        self.assertEqual(Descriptor["surface_sha256"], Digest)
        self.assertEqual(Descriptor["vertex_count"], 3)
        self.assertEqual(Descriptor["face_count"], 1)
        self.assertEqual(Descriptor["triangle_count"], 1)
        self.assertEqual(len(StlBytes), 84 + 50)

    def test_binary_stl_has_expected_triangle_and_normal(self) -> None:
        StlBytes = TraceFormat.BuildBinaryStl(
            [[0.0, 0.0, 0.0], [1.0, 0.0, 0.0], [0.0, 1.0, 0.0]],
            [[0, 1, 2]],
            "Trace validation",
        )
        self.assertEqual(struct.unpack_from("<I", StlBytes, 80)[0], 1)
        Triangle = struct.unpack_from("<12fH", StlBytes, 84)
        self.assertEqual(Triangle[:3], (0.0, 0.0, 1.0))
        self.assertEqual(Triangle[-1], 0)

    def test_invalid_surface_indices_are_refused(self) -> None:
        with self.assertRaises(TraceFormat.TraceFormatError):
            TraceFormat.BuildPolygonSurfaceContent(
                [(0, 0, 0)],
                [(0, 0, 0)],
                [],
                [{"vertices": (0, 1, 2)}],
                [],
            )
        with self.assertRaises(TraceFormat.TraceFormatError):
            TraceFormat.BuildBinaryStl([[0.0, 0.0, 0.0]], [[-1, 0, 0]], "BadTriangle")

    def test_trace_events_are_sequenced_and_manifest_round_trips(self) -> None:
        Manifest = TraceFormat.BuildEmptyTrace(
            "Bracket.blend",
            (5, 3, 0),
            "Scene",
            {"system": "METRIC", "scale_length": 1.0},
        )
        First = TraceFormat.AppendTraceEvent(Manifest, "baseline", "Scene", Note="Initial form")
        Second = TraceFormat.AppendTraceEvent(Manifest, "modeling_change", "Scene", Note="Extrude candidate")
        self.assertEqual((First["sequence"], Second["sequence"]), (1, 2))

        with tempfile.TemporaryDirectory() as TemporaryDirectory:
            ManifestPath = Path(TemporaryDirectory) / "Bracket.solidarc-trace.json"
            TraceFormat.SaveTraceManifest(ManifestPath, Manifest)
            Reloaded = TraceFormat.LoadTraceManifest(ManifestPath)
            self.assertEqual(Reloaded["trace_id"], Manifest["trace_id"])
            self.assertEqual([Entry["sequence"] for Entry in Reloaded["events"]], [1, 2])

    def test_save_as_copies_only_contained_referenced_assets(self) -> None:
        Manifest = TraceFormat.BuildEmptyTrace("Bracket.blend", (5, 3, 0), "Scene", {})
        Manifest["assets"]["digest"] = {
            "surface_path": "geometry/example.surface.json.gz",
            "stl_path": "geometry/example.stl",
        }
        with tempfile.TemporaryDirectory() as TemporaryDirectory:
            SourceRoot = Path(TemporaryDirectory) / "Old.solidarc-trace"
            TargetRoot = Path(TemporaryDirectory) / "New.solidarc-trace"
            TraceFormat.WriteAssetBytes(SourceRoot, "geometry/example.surface.json.gz", b"surface")
            TraceFormat.WriteAssetBytes(SourceRoot, "geometry/example.stl", b"stl")
            TraceFormat.CopyArchiveAssets(Manifest, SourceRoot, TargetRoot)
            self.assertEqual((TargetRoot / "geometry/example.surface.json.gz").read_bytes(), b"surface")
            self.assertEqual((TargetRoot / "geometry/example.stl").read_bytes(), b"stl")
            for UnsafePath in ("../outside.stl", r"..\outside.stl", r"C:\outside.stl", "C:/outside.stl"):
                with self.subTest(UnsafePath=UnsafePath), self.assertRaises(TraceFormat.TraceFormatError):
                    TraceFormat.WriteAssetBytes(TargetRoot, UnsafePath, b"blocked")

            OutsideRoot = Path(TemporaryDirectory) / "Outside"
            OutsideRoot.mkdir()
            LinkedDirectory = TargetRoot / "external"
            try:
                LinkedDirectory.symlink_to(OutsideRoot, target_is_directory=True)
            except OSError:
                pass
            else:
                with self.assertRaises(TraceFormat.TraceFormatError):
                    TraceFormat.WriteAssetBytes(TargetRoot, "external/escape.stl", b"blocked")

    def test_feature_hints_never_claim_translation(self) -> None:
        BevelHints = TraceFormat.BuildSolidArcFeatureHints("MESH_OT_bevel")
        BooleanHints = TraceFormat.BuildSolidArcFeatureHints("", ["BOOLEAN"])
        self.assertEqual(BevelHints[0]["solidarc_feature"], "Blend")
        self.assertEqual(BooleanHints[0]["solidarc_feature"], "Boolean")
        self.assertTrue(all(Hint["status"] == "candidate_not_translated" for Hint in BevelHints + BooleanHints))

    def test_runtime_does_not_register_undo_or_redo_callbacks(self) -> None:
        RuntimeSource = (AddonDirectory / "runtime.py").read_text(encoding="utf-8")
        self.assertNotIn("bpy.app.handlers.undo_post", RuntimeSource)
        self.assertNotIn("bpy.app.handlers.redo_post", RuntimeSource)
        self.assertIn("bpy.app.handlers.depsgraph_update_post", RuntimeSource)


if __name__ == "__main__":
    unittest.main(verbosity=2)
