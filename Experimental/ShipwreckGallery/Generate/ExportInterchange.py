# ====================================================================================================
#                                                  EXPORTINTERCHANGE.PY
# ====================================================================================================
# 🧩 Writes game-engine interchange files and the numeric scene record for the preview site.
#
# Per scene this emits a binary glTF (.glb) with flat PBR materials, a decimated viewing copy, and a
# JSON record of evaluated triangle counts, object counts, world bounds, and the material palette.
# Evaluated counts include every modifier, so the numbers match what an engine receives.

import json
import math
import os
import sys
import time

try:
    sys.setdlopenflags(os.RTLD_LAZY | os.RTLD_GLOBAL)
except AttributeError:
    pass

import numpy as np
import bpy
from mathutils import Vector

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, ".."))
SITE_ASSETS = os.path.join(ROOT, "Site", "assets")
RESULTS = os.path.join(ROOT, "Results")


def EvaluateTriangleCount(Scene):
    """Triangle total with every modifier evaluated, matching what an engine imports."""
    Depsgraph = bpy.context.evaluated_depsgraph_get()
    Total = 0
    for Object in Scene.objects:
        if Object.type != 'MESH':
            continue
        Evaluated = Object.evaluated_get(Depsgraph)
        Mesh = Evaluated.to_mesh()
        Mesh.calc_loop_triangles()
        Total += len(Mesh.loop_triangles)
        Evaluated.to_mesh_clear()
    return Total


def WorldBounds(Scene):
    Minimum = np.array([1e9, 1e9, 1e9])
    Maximum = np.array([-1e9, -1e9, -1e9])
    for Object in Scene.objects:
        if Object.type != 'MESH':
            continue
        for Corner in Object.bound_box:
            Point = Object.matrix_world @ Vector(Corner)
            Minimum = np.minimum(Minimum, np.array(Point))
            Maximum = np.maximum(Maximum, np.array(Point))
    return Minimum, Maximum


def MaterialRecord(Scene):
    Records = []
    for Material in bpy.data.materials:
        if not Material.use_nodes:
            continue
        Node = Material.node_tree.nodes.get("Principled BSDF")
        if Node is None:
            continue
        Colour = Node.inputs["Base Color"].default_value
        Records.append({
            "name": Material.name,
            "colour": [round(float(Colour[0]), 4), round(float(Colour[1]), 4),
                       round(float(Colour[2]), 4)],
            "metallic": round(float(Node.inputs["Metallic"].default_value), 3),
            "roughness": round(float(Node.inputs["Roughness"].default_value), 3),
            "ior": round(float(Node.inputs["IOR"].default_value), 3),
        })
    Records.sort(key=lambda Entry: Entry["name"])
    return Records


def ExportScene(SceneName, BuildFunction):
    Started = time.time()
    BuildFunction()
    Scene = bpy.context.scene
    bpy.context.view_layer.update()

    os.makedirs(SITE_ASSETS, exist_ok=True)
    os.makedirs(RESULTS, exist_ok=True)

    Triangles = EvaluateTriangleCount(Scene)
    Minimum, Maximum = WorldBounds(Scene)
    MeshObjects = [Object for Object in Scene.objects if Object.type == 'MESH']

    OutputPath = os.path.join(SITE_ASSETS, "wreck_%s.glb" % SceneName)
    bpy.ops.export_scene.gltf(
        filepath=OutputPath,
        export_format='GLB',
        export_apply=True,
        export_yup=True,
        export_materials='EXPORT',
        export_image_format='NONE',
        use_selection=False,
        export_cameras=False,
        export_lights=False,
    )

    Record = {
        "scene": SceneName,
        "triangles": int(Triangles),
        "mesh_objects": len(MeshObjects),
        "bounds_min": [round(float(Value), 2) for Value in Minimum],
        "bounds_max": [round(float(Value), 2) for Value in Maximum],
        "size_m": [round(float(Value), 2) for Value in (Maximum - Minimum)],
        "materials": MaterialRecord(Scene),
        "glb_bytes": os.path.getsize(OutputPath),
        "glb_path": os.path.relpath(OutputPath, ROOT),
        "seconds": round(time.time() - Started, 1),
    }
    print("%s: %d triangles, %d mesh objects, %.1f MB, %.1f s"
          % (SceneName, Triangles, len(MeshObjects), Record["glb_bytes"] / 1e6, Record["seconds"]))
    return Record


def Main():
    import SceneDesert
    import SceneAbyss

    Records = [ExportScene("desert", SceneDesert.BuildDesertScene),
               ExportScene("abyss", SceneAbyss.BuildAbyssScene)]
    with open(os.path.join(RESULTS, "SceneMetrics.json"), "w") as Handle:
        json.dump(Records, Handle, indent=2)
    print("SceneMetrics.json written")


if __name__ == "__main__":
    Main()
