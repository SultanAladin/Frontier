#============================================================================================================================================
#                                                         BUILD AIRCRAFT BLENDER.PY
#============================================================================================================================================
# 🧩 Blender import and look-development script: loads the parametric aircraft archives, builds PBR materials, lighting, and turntable cameras.

# 📝 Run inside Blender (3.x / 4.x):  blender --python BuildAircraftBlender.py -- --aircraft all
# 📝 The parametric archives are produced first by AircraftParametricGenerator.py (OBJ + MTL + PNG textures).
# 📝 SolidArc is referenced by the upstream baseline but is not present in this checkout; Blender is the supported DCC path here.

import math
import sys
from pathlib import Path

import bpy


RepositoryRoot = Path(__file__).resolve().parents[2]
ArchiveRoot = RepositoryRoot / "EngineContent" / "AircraftArchives"


#------------------------------------------------------------------------------------------------------------------------
#                                                    SCENE UTILITIES
#------------------------------------------------------------------------------------------------------------------------

def ResetScene():
    # 📝 Clear the default scene so the script is idempotent.
    bpy.ops.wm.read_factory_settings(use_empty=True)


def ImportObj(ObjectPath):
    # 📝 Import one aircraft OBJ with its MTL and textures (2.8+ wavefront importer).
    bpy.ops.wm.obj_import(filepath=str(ObjectPath))
    Imported = bpy.context.selected_objects
    for Object in Imported:
        Object.select_set(True)
    bpy.context.view_layer.objects.active = Imported[0]
    return Imported


#------------------------------------------------------------------------------------------------------------------------
#                                                    MATERIALS
#------------------------------------------------------------------------------------------------------------------------

def RebuildPbrMaterials(AircraftName):
    # 📝 Convert imported MTL materials into Principled BSDF graphs using the archive PBR texture sets.
    TextureRoot = ArchiveRoot / AircraftName / "Textures"
    for Material in bpy.data.materials:
        Material.use_nodes = True
        Nodes = Material.node_tree.nodes
        Links = Material.node_tree.links
        Principled = next((Node for Node in Nodes if Node.type == "BSDF_PRINCIPLED"), None)
        if Principled is None:
            continue
        MaterialName = Material.name
        # 📝 Match texture sets by material name convention from the generator palette.
        BaseCandidates = {
            "FuselageCoat": ("ZeroFuselageBase.png", "F22FuselageBase.png"),
            "WingCoat": ("ZeroWingBase.png", "F22WingBase.png"),
            "CanopyTint": ("CanopyBase.png",),
            "DarkMetal": ("DarkMetalBase.png",),
            "NozzleMetal": ("DarkMetalBase.png",),
            "FanFace": ("FanFaceBase.png",),
        }
        BaseName = None
        for Key, Candidates in BaseCandidates.items():
            if Key in MaterialName:
                BaseName = next((Name for Name in Candidates if (TextureRoot / Name).exists()), None)
                break
        if BaseName is None:
            continue
        Stem = BaseName.replace("Base.png", "")
        BaseNode = Nodes.new("ShaderNodeTexImage")
        BaseNode.image = bpy.data.images.load(str(TextureRoot / BaseName))
        Links.new(BaseNode.outputs["Color"], Principled.inputs["Base Color"])
        RoughnessPath = TextureRoot / f"{Stem}Roughness.png"
        if RoughnessPath.exists():
            RoughnessNode = Nodes.new("ShaderNodeTexImage")
            RoughnessNode.image = bpy.data.images.load(str(RoughnessPath))
            RoughnessNode.image.colorspace_settings.name = "Non-Color"
            Links.new(RoughnessNode.outputs["Color"], Principled.inputs["Roughness"])
        NormalPath = TextureRoot / f"{Stem}Normal.png"
        if NormalPath.exists():
            NormalNode = Nodes.new("ShaderNodeTexImage")
            NormalNode.image = bpy.data.images.load(str(NormalPath))
            NormalNode.image.colorspace_settings.name = "Non-Color"
            NormalMap = Nodes.new("ShaderNodeNormalMap")
            Links.new(NormalNode.outputs["Color"], NormalMap.inputs["Color"])
            Links.new(NormalMap.outputs["Normal"], Principled.inputs["Normal"])


#------------------------------------------------------------------------------------------------------------------------
#                                                    LIGHTING AND CAMERAS
#------------------------------------------------------------------------------------------------------------------------

def BuildStudio():
    # 📝 Three-point studio lighting plus a ground plane and turntable cameras.
    bpy.ops.mesh.primitive_plane_add(size=120, location=(0, 0, 0))
    Ground = bpy.context.active_object
    Ground.name = "GroundPlane"
    Key = bpy.data.lights.new("KeyLight", type="AREA")
    Key.energy = 8000
    Key.size = 12
    KeyObject = bpy.data.objects.new("KeyLight", Key)
    KeyObject.location = (14, -18, 16)
    KeyObject.rotation_euler = (math.radians(52), 0, math.radians(38))
    bpy.context.collection.objects.link(KeyObject)
    Fill = bpy.data.lights.new("FillLight", type="AREA")
    Fill.energy = 2500
    Fill.size = 18
    FillObject = bpy.data.objects.new("FillLight", Fill)
    FillObject.location = (-16, -8, 10)
    FillObject.rotation_euler = (math.radians(58), 0, math.radians(-62))
    bpy.context.collection.objects.link(FillObject)
    Rim = bpy.data.lights.new("RimLight", type="AREA")
    Rim.energy = 5000
    Rim.size = 10
    RimObject = bpy.data.objects.new("RimLight", Rim)
    RimObject.location = (0, 18, 12)
    RimObject.rotation_euler = (math.radians(-55), 0, 0)
    bpy.context.collection.objects.link(RimObject)
    for Index, (YawDegrees, PitchDegrees) in enumerate([(35, 12), (0, 4), (90, 4), (145, 18)]):
        Camera = bpy.data.cameras.new(f"Camera_{Index}")
        CameraObject = bpy.data.objects.new(f"Camera_{Index}", Camera)
        Distance = 30.0
        Yaw = math.radians(YawDegrees)
        Pitch = math.radians(PitchDegrees)
        CameraObject.location = (Distance * math.cos(Pitch) * math.sin(Yaw),
                                 -Distance * math.cos(Pitch) * math.cos(Yaw),
                                 Distance * math.sin(Pitch) + 2.0)
        CameraObject.rotation_euler = (math.radians(80.0 - PitchDegrees), 0, math.radians(YawDegrees))
        bpy.context.collection.objects.link(CameraObject)
        if Index == 0:
            bpy.context.scene.camera = CameraObject
    bpy.context.scene.render.engine = "CYCLES"
    bpy.context.scene.cycles.samples = 256


#------------------------------------------------------------------------------------------------------------------------
#                                                    MAIN
#------------------------------------------------------------------------------------------------------------------------

def Main():
    Arguments = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    AircraftSelection = "all"
    if "--aircraft" in Arguments:
        AircraftSelection = Arguments[Arguments.index("--aircraft") + 1]
    Targets = {"zero": ["Zero"], "f22": ["F22"], "all": ["Zero", "F22"]}[AircraftSelection]
    for AircraftName in Targets:
        ResetScene()
        ObjectPath = next((ArchiveRoot / AircraftName).glob("*.obj"))
        ImportObj(ObjectPath)
        RebuildPbrMaterials(AircraftName)
        BuildStudio()
        bpy.context.scene.render.filepath = str(RepositoryRoot / "Exhibits" / "AircraftValidation" / "Images" / f"{AircraftName}_Blender.png")
        print(f"Prepared {AircraftName}: render with F12 or bpy.ops.render.render(write_still=True)")


if __name__ == "__main__":
    Main()
