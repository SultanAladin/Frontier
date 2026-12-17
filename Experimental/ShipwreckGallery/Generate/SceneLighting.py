# ====================================================================================================
#                                                     SCENELIGHTING.PY
# ====================================================================================================
# 🧩 Scene substrate for the two wrecks: flat material archive, physical sun and fill rigs, dust and
#    water volumes, camera fitting, and render configuration for Cycles CPU.
#
# Lighting is deliberately physical: one dominant sun, one sky or water dome, and a participating
# medium. The desert keeps a high sun with a dust haze; the abyss keeps a low sun above a rippled
# surface with absorbing water and noise-stretched shafts.

import math
import numpy as np
import bpy
from mathutils import Vector, Quaternion

from SceneFoundation import FlatMaterialArchive, GetCollection


# ----------------------------------------------------------------------------------------------------
#                                                   FLAT MATERIAL ARCHIVE
# ----------------------------------------------------------------------------------------------------

def BuildMaterialArchive():
    """Return the flat physical material set used by every scene."""
    Archive = FlatMaterialArchive()
    Materials = {}

    Materials["Timber"]        = Archive.Retrieve("WeatheredOak",   (0.146, 0.098, 0.052), 0.0, 0.64, 1.45, 0.45)
    Materials["TimberDark"]    = Archive.Retrieve("TarredOak",       (0.048, 0.031, 0.019), 0.0, 0.56, 1.45, 0.40)
    Materials["HullPlanking"]  = Archive.Retrieve("SunbleachedOak",  (0.196, 0.135, 0.074), 0.0, 0.68, 1.45, 0.60)
    Materials["DeckPine"]      = Archive.Retrieve("DeckPine",        (0.286, 0.196, 0.104), 0.0, 0.74, 1.45, 0.55)
    Materials["Rope"]          = Archive.Retrieve("HempRope",        (0.215, 0.176, 0.106), 0.0, 0.86, 1.45, 0.30)
    Materials["Canvas"]        = Archive.Retrieve("TarpaulinCanvas", (0.395, 0.360, 0.290), 0.0, 0.88, 1.45, 0.35)

    Materials["Iron"]          = Archive.Retrieve("WroughtIron",     (0.105, 0.100, 0.094), 1.0, 0.60, 1.45, 0.30)
    Materials["RustSteel"]     = Archive.Retrieve("RustSteel",       (0.128, 0.058, 0.028), 0.72, 0.77, 1.45, 0.55)
    Materials["SteelPaint"]    = Archive.Retrieve("HullEnamel",      (0.038, 0.062, 0.072), 0.30, 0.46, 1.45, 0.45)
    Materials["SteelDark"]     = Archive.Retrieve("DeckSteel",       (0.058, 0.060, 0.062), 0.88, 0.54, 1.45, 0.40)
    Materials["SteelPrimer"]   = Archive.Retrieve("PrimerGrey",      (0.135, 0.140, 0.142), 0.25, 0.55, 1.45, 0.45)
    Materials["Bronze"]        = Archive.Retrieve("ManganeseBronze", (0.360, 0.235, 0.098), 1.0, 0.40, 1.45, 0.35)
    Materials["Brass"]         = Archive.Retrieve("ShipBrass",       (0.560, 0.400, 0.150), 1.0, 0.32, 1.45, 0.25)
    Materials["ContainerOchre"] = Archive.Retrieve("ContainerOchre", (0.215, 0.072, 0.026), 0.55, 0.62, 1.45, 0.55)
    Materials["ContainerRust"] = Archive.Retrieve("ContainerRust",   (0.150, 0.048, 0.022), 0.45, 0.72, 1.45, 0.65)
    Materials["ContainerBlue"] = Archive.Retrieve("ContainerBlue",   (0.016, 0.048, 0.082), 0.42, 0.58, 1.45, 0.50)
    Materials["ContainerGrey"] = Archive.Retrieve("ContainerGrey",   (0.088, 0.092, 0.088), 0.45, 0.60, 1.45, 0.50)
    Materials["PortholeGlass"] = Archive.Retrieve("PortholeGlass",   (0.012, 0.020, 0.024), 0.0, 0.08, 1.52, 0.0)
    Materials["Lifeboat"]      = Archive.Retrieve("LifeboatEnamel",  (0.520, 0.230, 0.055), 0.10, 0.42, 1.45, 0.30)

    Materials["Sand"]          = Archive.Retrieve("DuneSand",        (0.455, 0.300, 0.156), 0.0, 0.92, 1.45, 0.30)
    Materials["SandFine"]      = Archive.Retrieve("WindSand",        (0.505, 0.345, 0.180), 0.0, 0.93, 1.45, 0.25)
    Materials["SandWet"]       = Archive.Retrieve("CompactSand",     (0.318, 0.196, 0.102), 0.0, 0.86, 1.45, 0.30)
    Materials["Limestone"]     = Archive.Retrieve("DesertLimestone", (0.268, 0.202, 0.146), 0.0, 0.88, 1.45, 0.62)
    Materials["Silt"]          = Archive.Retrieve("AbyssalSilt",     (0.275, 0.268, 0.238), 0.0, 0.90, 1.45, 0.45)
    Materials["ReefRock"]      = Archive.Retrieve("ReefLimestone",   (0.255, 0.242, 0.212), 0.0, 0.82, 1.45, 0.55)
    Materials["AlgaeFilm"]     = Archive.Retrieve("AlgaeFilm",       (0.078, 0.104, 0.048), 0.0, 0.38, 1.45, 0.55)

    Materials["CoralRed"]      = Archive.Retrieve("CoralCrimson",    (0.330, 0.082, 0.092), 0.0, 0.62, 1.45, 0.30)
    Materials["CoralOchre"]    = Archive.Retrieve("CoralOchre",      (0.420, 0.205, 0.062), 0.0, 0.66, 1.45, 0.30)
    Materials["CoralPink"]     = Archive.Retrieve("CoralRose",       (0.380, 0.155, 0.175), 0.0, 0.60, 1.45, 0.30)
    Materials["CoralBone"]     = Archive.Retrieve("CoralBone",       (0.560, 0.520, 0.440), 0.0, 0.70, 1.45, 0.30)
    Materials["Kelp"]          = Archive.Retrieve("KelpBlade",       (0.052, 0.088, 0.040), 0.0, 0.55, 1.45, 0.35)
    Materials["Fish"]          = Archive.Retrieve("SardineScale",    (0.300, 0.320, 0.345), 0.80, 0.26, 1.45, 0.0)
    Materials["MarineSnow"]    = Archive.Retrieve("SuspendedMatter", (0.480, 0.510, 0.480), 0.0, 0.80, 1.45, 0.0)
    Materials["Water"]         = Archive.Retrieve("SeaSurface",      (0.010, 0.045, 0.058), 0.0, 0.04, 1.333, 0.0)

    Water = Materials["Water"]
    NodeTree = Water.node_tree
    BSDF = NodeTree.nodes["Principled BSDF"]
    BSDF.inputs["Transmission Weight"].default_value = 1.0
    BSDF.inputs["Roughness"].default_value = 0.035
    BSDF.inputs["IOR"].default_value = 1.333

    Snow = Materials["MarineSnow"]
    SnowBSDF = Snow.node_tree.nodes["Principled BSDF"]
    SnowBSDF.inputs["Emission Color"].default_value = (0.55, 0.60, 0.58, 1.0)
    SnowBSDF.inputs["Emission Strength"].default_value = 0.35
    return Archive, Materials


# ----------------------------------------------------------------------------------------------------
#                                                   LIGHTS AND WORLD
# ----------------------------------------------------------------------------------------------------

def DirectionToRotation(Direction):
    """Rotation that aims a light or camera's -Z axis along the given travel direction."""
    VectorDirection = Vector(tuple(Direction)).normalized()
    return VectorDirection.to_track_quat('-Z', 'Y').to_euler()


def BuildSun(Name, Direction, Energy=6.0, Colour=(1.0, 0.96, 0.90), AngleDegrees=1.2):
    Light = bpy.data.lights.new(Name, 'SUN')
    Light.energy = Energy
    Light.color = Colour
    Light.angle = math.radians(AngleDegrees)
    Object = bpy.data.objects.new(Name, Light)
    GetCollection().objects.link(Object)
    Object.rotation_euler = DirectionToRotation(Direction)
    return Object, Light


def BuildAreaFill(Name, Location, Target, Energy=300.0, Size=18.0, Colour=(0.75, 0.85, 1.0)):
    Light = bpy.data.lights.new(Name, 'AREA')
    Light.energy = Energy
    Light.size = Size
    Light.color = Colour
    Light.shape = 'SQUARE'
    Object = bpy.data.objects.new(Name, Light)
    GetCollection().objects.link(Object)
    Object.location = tuple(Location)
    Object.rotation_euler = DirectionToRotation(np.asarray(Target) - np.asarray(Location))
    return Object


def BuildSkyWorld(Name, SunDirection, Strength=1.0, Turbidity=3.4, GroundAlbedo=0.42,
                  Altitude=180.0, DustDensity=0.6, HorizonTint=(0.85, 0.72, 0.55)):
    """Physical sky for the desert scene with a dust-tinted horizon band."""
    World = bpy.data.worlds.new(Name)
    bpy.context.scene.world = World
    World.use_nodes = True
    NodeTree = World.node_tree
    NodeTree.nodes.clear()

    Output = NodeTree.nodes.new("ShaderNodeOutputWorld")
    Output.location = (400, 0)
    Background = NodeTree.nodes.new("ShaderNodeBackground")
    Background.location = (180, 0)
    Background.inputs["Strength"].default_value = Strength

    Sky = NodeTree.nodes.new("ShaderNodeTexSky")
    Sky.location = (-200, 80)
    try:
        Sky.sky_type = 'MULTIPLE_SCATTERING'
    except TypeError:
        Sky.sky_type = 'NISHITA'
    Sky.sun_disc = False
    if hasattr(Sky, "aerosol_density"):
        Sky.aerosol_density = Turbidity * 0.55
        Sky.air_density = 1.0
        Sky.ozone_density = 1.0
    else:
        Sky.turbidity = Turbidity
    Sky.altitude = Altitude
    Sky.ground_albedo = GroundAlbedo
    Sky.sun_elevation = math.asin(-SunDirection[2] / max(1e-6, float(np.linalg.norm(SunDirection))))
    Sky.sun_rotation = math.atan2(SunDirection[1], SunDirection[0]) + math.pi * 0.5

    Gradient = NodeTree.nodes.new("ShaderNodeTexGradient")
    Gradient.location = (-200, -160)
    Gradient.gradient_type = 'SPHERICAL'
    Mapping = NodeTree.nodes.new("ShaderNodeMapping")
    Mapping.location = (-400, -160)

    Mix = NodeTree.nodes.new("ShaderNodeMix")
    Mix.data_type = 'RGBA'
    Mix.blend_type = 'MIX'
    Mix.location = (0, 0)
    Mix.inputs["Factor"].default_value = DustDensity * 0.35
    Mix.inputs[7].default_value = (HorizonTint[0], HorizonTint[1], HorizonTint[2], 1.0)

    NodeTree.links.new(Sky.outputs["Color"], Mix.inputs[6])
    NodeTree.links.new(Mix.outputs[2], Background.inputs["Color"])
    NodeTree.links.new(Background.outputs["Background"], Output.inputs["Surface"])
    return World


def BuildWaterWorld(Name, SurfaceColour=(0.016, 0.075, 0.096), DepthColour=(0.002, 0.012, 0.020),
                    Strength=0.55):
    """Underwater dome: a bright surface-facing band fading to abyssal depth."""
    World = bpy.data.worlds.new(Name)
    bpy.context.scene.world = World
    World.use_nodes = True
    NodeTree = World.node_tree
    NodeTree.nodes.clear()

    Output = NodeTree.nodes.new("ShaderNodeOutputWorld")
    Output.location = (500, 0)
    Background = NodeTree.nodes.new("ShaderNodeBackground")
    Background.location = (280, 0)
    Background.inputs["Strength"].default_value = Strength

    Coordinates = NodeTree.nodes.new("ShaderNodeTexCoord")
    Coordinates.location = (-560, 0)
    Separate = NodeTree.nodes.new("ShaderNodeSeparateXYZ")
    Separate.location = (-360, 0)
    Ramp = NodeTree.nodes.new("ShaderNodeValToRGB")
    Ramp.location = (-120, 0)
    Ramp.color_ramp.elements[0].position = 0.35
    Ramp.color_ramp.elements[0].color = (DepthColour[0], DepthColour[1], DepthColour[2], 1.0)
    Ramp.color_ramp.elements[1].position = 0.95
    Ramp.color_ramp.elements[1].color = (SurfaceColour[0], SurfaceColour[1], SurfaceColour[2], 1.0)

    NodeTree.links.new(Coordinates.outputs["Generated"], Separate.inputs["Vector"])
    NodeTree.links.new(Separate.outputs["Z"], Ramp.inputs["Fac"])
    NodeTree.links.new(Ramp.outputs["Color"], Background.inputs["Color"])
    NodeTree.links.new(Background.outputs["Background"], Output.inputs["Surface"])
    return World


# ----------------------------------------------------------------------------------------------------
#                                                   PARTICIPATING MEDIA
# ----------------------------------------------------------------------------------------------------

def BuildDustVolume(Name, Centre, Size, Density=0.012, Anisotropy=0.55, Colour=(0.85, 0.72, 0.52),
                    NoiseScale=0.06, NoiseContrast=0.7):
    """Dust haze cube: scattering medium with drifting density noise for aerial perspective."""
    Vertices = np.array([
        [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
        [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1],
    ], dtype=np.float64) * (np.asarray(Size) * 0.5) + np.asarray(Centre)
    Faces = [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4),
             (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)]
    Mesh = bpy.data.meshes.new(Name)
    Mesh.from_pydata([tuple(V) for V in Vertices], [], Faces)
    Mesh.update()
    Object = bpy.data.objects.new(Name, Mesh)
    GetCollection().objects.link(Object)

    Material = bpy.data.materials.new(Name + "Medium")
    Material.use_nodes = True
    NodeTree = Material.node_tree
    NodeTree.nodes.clear()
    Output = NodeTree.nodes.new("ShaderNodeOutputMaterial")
    Output.location = (600, 0)
    Volume = NodeTree.nodes.new("ShaderNodeVolumeScatter")
    Volume.location = (380, 0)
    Volume.inputs["Color"].default_value = (Colour[0], Colour[1], Colour[2], 1.0)
    Volume.inputs["Anisotropy"].default_value = Anisotropy

    Coordinates = NodeTree.nodes.new("ShaderNodeTexCoord")
    Coordinates.location = (-400, 0)
    Noise = NodeTree.nodes.new("ShaderNodeTexNoise")
    Noise.location = (-200, 0)
    Noise.inputs["Scale"].default_value = NoiseScale
    Noise.inputs["Detail"].default_value = 4.0
    Noise.inputs["Roughness"].default_value = 0.55
    Ramp = NodeTree.nodes.new("ShaderNodeValToRGB")
    Ramp.location = (0, 0)
    Ramp.color_ramp.elements[0].position = 0.36
    Ramp.color_ramp.elements[0].color = (0.0, 0.0, 0.0, 1.0)
    Ramp.color_ramp.elements[1].position = 0.78
    Ramp.color_ramp.elements[1].color = (1.0, 1.0, 1.0, 1.0)
    Multiply = NodeTree.nodes.new("ShaderNodeMath")
    Multiply.location = (180, -120)
    Multiply.operation = 'MULTIPLY'
    Multiply.inputs[1].default_value = Density

    NodeTree.links.new(Coordinates.outputs["Generated"], Noise.inputs["Vector"])
    NodeTree.links.new(Noise.outputs["Fac"], Ramp.inputs["Fac"])
    NodeTree.links.new(Ramp.outputs["Color"], Multiply.inputs[0])
    NodeTree.links.new(Multiply.outputs[0], Volume.inputs["Density"])
    NodeTree.links.new(Volume.outputs["Volume"], Output.inputs["Volume"])

    Mesh.materials.append(Material)
    return Object


def BuildWaterVolume(Name, Centre, Size, Density=0.028, Anisotropy=0.62,
                     Colour=(0.020, 0.105, 0.130), ShaftScale=0.10, ShaftStrength=0.85):
    """Absorbing ocean medium with vertically stretched density: produces crepuscular shafts."""
    Vertices = np.array([
        [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
        [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1],
    ], dtype=np.float64) * (np.asarray(Size) * 0.5) + np.asarray(Centre)
    Faces = [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4),
             (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)]
    Mesh = bpy.data.meshes.new(Name)
    Mesh.from_pydata([tuple(V) for V in Vertices], [], Faces)
    Mesh.update()
    Object = bpy.data.objects.new(Name, Mesh)
    GetCollection().objects.link(Object)

    Material = bpy.data.materials.new(Name + "Medium")
    Material.use_nodes = True
    NodeTree = Material.node_tree
    NodeTree.nodes.clear()
    Output = NodeTree.nodes.new("ShaderNodeOutputMaterial")
    Output.location = (700, 0)
    Volume = NodeTree.nodes.new("ShaderNodeVolumeScatter")
    Volume.location = (480, 120)
    Volume.inputs["Color"].default_value = (Colour[0], Colour[1], Colour[2], 1.0)
    Volume.inputs["Anisotropy"].default_value = Anisotropy
    Absorb = NodeTree.nodes.new("ShaderNodeVolumeAbsorption")
    Absorb.location = (480, -140)
    Absorb.inputs["Color"].default_value = (0.42, 0.62, 0.66, 1.0)
    Absorb.inputs["Density"].default_value = Density * 0.55

    Add = NodeTree.nodes.new("ShaderNodeAddShader")
    Add.location = (620, 0)
    NodeTree.links.new(Volume.outputs["Volume"], Add.inputs[0])
    NodeTree.links.new(Absorb.outputs["Volume"], Add.inputs[1])
    NodeTree.links.new(Add.outputs[0], Output.inputs["Volume"])

    Coordinates = NodeTree.nodes.new("ShaderNodeTexCoord")
    Coordinates.location = (-620, 60)
    Mapping = NodeTree.nodes.new("ShaderNodeMapping")
    Mapping.location = (-420, 60)
    # 📝 Vertical stretch turns the noise into near-parallel shafts aligned with the sun direction.
    Mapping.inputs["Scale"].default_value = (2.1, 2.1, 0.16)
    Noise = NodeTree.nodes.new("ShaderNodeTexNoise")
    Noise.location = (-200, 60)
    Noise.inputs["Scale"].default_value = ShaftScale * 11.0
    Noise.inputs["Detail"].default_value = 3.0
    Ramp = NodeTree.nodes.new("ShaderNodeValToRGB")
    Ramp.location = (0, 60)
    Ramp.color_ramp.elements[0].position = 0.44
    Ramp.color_ramp.elements[0].color = (0.25, 0.25, 0.25, 1.0)
    Ramp.color_ramp.elements[1].position = 0.82
    Ramp.color_ramp.elements[1].color = (1.0, 1.0, 1.0, 1.0)
    Multiply = NodeTree.nodes.new("ShaderNodeMath")
    Multiply.location = (240, -60)
    Multiply.operation = 'MULTIPLY'
    Multiply.inputs[1].default_value = Density * (1.0 + ShaftStrength)

    NodeTree.links.new(Coordinates.outputs["Generated"], Mapping.inputs["Vector"])
    NodeTree.links.new(Mapping.outputs["Vector"], Noise.inputs["Vector"])
    NodeTree.links.new(Noise.outputs["Fac"], Ramp.inputs["Fac"])
    NodeTree.links.new(Ramp.outputs["Color"], Multiply.inputs[0])
    NodeTree.links.new(Multiply.outputs[0], Volume.inputs["Density"])

    Mesh.materials.append(Material)
    return Object


# ----------------------------------------------------------------------------------------------------
#                                                   CAMERA AND RENDER
# ----------------------------------------------------------------------------------------------------

def LookAt(Object, Target):
    Direction = Vector(tuple(Target)) - Object.location
    Object.rotation_euler = Direction.to_track_quat('-Z', 'Y').to_euler()


def CreateCamera(Name, Location, Target, Lens=40.0, FStop=8.0, SensorWidth=36.0,
                 FocusDistance=None, Shift=(0.0, 0.0)):
    CameraData = bpy.data.cameras.new(Name)
    CameraData.lens = Lens
    CameraData.sensor_width = SensorWidth
    CameraData.shift_x = Shift[0]
    CameraData.shift_y = Shift[1]
    Object = bpy.data.objects.new(Name, CameraData)
    GetCollection().objects.link(Object)
    Object.location = tuple(Location)
    LookAt(Object, Target)

    if FStop > 0.0:
        CameraData.dof.use_dof = True
        CameraData.dof.aperture_fstop = FStop
        CameraData.dof.focus_distance = (FocusDistance
                                         if FocusDistance is not None
                                         else float(np.linalg.norm(np.asarray(Target) - np.asarray(Location))))
    bpy.context.scene.camera = Object
    return Object


def ConfigureRender(Samples=96, Width=1280, Height=720, Denoise=True, MaxBounces=4,
                    Exposure=0.0, Look="Punchy", ClampIndirect=6.0,
                    FilmExposure=None, MotionBlur=False):
    Scene = bpy.context.scene
    Scene.render.engine = 'CYCLES'
    Scene.cycles.device = 'CPU'
    Scene.cycles.samples = Samples
    Scene.cycles.use_adaptive_sampling = True
    Scene.cycles.adaptive_threshold = 0.02
    Scene.cycles.use_denoising = Denoise
    Scene.cycles.denoiser = 'OPENIMAGEDENOISE'
    Scene.cycles.max_bounces = MaxBounces
    Scene.cycles.diffuse_bounces = 4
    Scene.cycles.glossy_bounces = 2
    Scene.cycles.transmission_bounces = 4
    Scene.cycles.volume_bounces = 1
    Scene.cycles.transparent_max_bounces = 4
    Scene.cycles.sample_clamp_indirect = ClampIndirect
    Scene.cycles.blur_glossy = 1.0
    Scene.cycles.caustics_reflective = False
    Scene.cycles.caustics_refractive = False
    Scene.render.resolution_x = Width
    Scene.render.resolution_y = Height
    Scene.render.resolution_percentage = 100
    Scene.render.use_motion_blur = MotionBlur
    Scene.render.image_settings.file_format = 'PNG'
    Scene.render.image_settings.color_mode = 'RGB'
    Scene.render.image_settings.color_depth = '8'
    Scene.view_settings.view_transform = 'AgX'
    Scene.view_settings.exposure = Exposure if FilmExposure is None else FilmExposure
    # 📝 Blender 5.0 names the AgX looks without the transform prefix; older builds prefix them.
    for Candidate in (Look, "Punchy", "AgX - Punchy", "High Contrast",
                      "AgX - High Contrast", "None"):
        try:
            Scene.view_settings.look = Candidate
            break
        except Exception:
            continue
    print("colour management: transform=%s look=%s exposure=%.2f"
          % (Scene.view_settings.view_transform, Scene.view_settings.look, Scene.view_settings.exposure))
    Scene.render.film_transparent = False
    return Scene


def RenderTo(FilePath, Scene=None):
    Scene = Scene or bpy.context.scene
    Scene.render.filepath = FilePath
    bpy.ops.render.render(write_still=True)
    return FilePath
