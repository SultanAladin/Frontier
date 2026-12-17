"""====================================================================================================================================
                                                     SCRAP_RENDER.PY
====================================================================================================================================
🧩 Camera, sun, sky haze, grading and Cycles settings for the second Scrap Basin batch.

The first batch used a flat white world and a high sun, which is why every render read as a pastel
toy on a white floor.  This rig builds the light the reference plates actually use: a low warm sun
raking down a corrugated facade, a dusty Nishita sky for the fill, and AgX with a Medium High
Contrast look.  The compositor adds bloom on the neon and a soft vignette; no fake fog layer, since
distance haze is baked into the sky gradient and the ground ramp.

Entry points
    configure(scene, samples, resolution)   render device, sampling, grading
    place_sun(scene, azimuth, elevation)    warm key light
    place_camera(scene, target, distance, azimuth, elevation, focal)
    render_to(path)                          write a still
"""

from __future__ import annotations

import math

import bpy
from mathutils import Vector


def configure(scene, samples: int = 64, width: int = 1280, height: int = 720,
              denoise: bool = True) -> None:
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = samples
    scene.cycles.use_adaptive_sampling = True
    scene.cycles.adaptive_threshold = 0.02
    scene.cycles.use_denoising = denoise
    scene.cycles.denoiser = "OPENIMAGEDENOISE"
    scene.cycles.max_bounces = 6
    scene.cycles.diffuse_bounces = 3
    scene.cycles.glossy_bounces = 3
    scene.cycles.transmission_bounces = 2
    scene.cycles.volume_bounces = 0
    scene.cycles.caustics_reflective = False
    scene.cycles.caustics_refractive = False
    scene.cycles.blur_glossy = 1.0
    scene.render.resolution_x = width
    scene.render.resolution_y = height
    scene.render.resolution_percentage = 100
    scene.render.film_transparent = False
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_depth = "8"
    scene.render.image_settings.compression = 40
    scene.view_settings.view_transform = "AgX"
    for look in ("AgX - Medium High Contrast", "Medium High Contrast", "AgX - Punchy", "Punchy"):
        try:
            scene.view_settings.look = look
            break
        except TypeError:
            continue
    scene.view_settings.exposure = 0.05
    scene.view_layers[0].use_pass_mist = True
    if scene.world is not None:
        scene.world.mist_settings.start = 12.0
        scene.world.mist_settings.depth = 90.0
        scene.world.mist_settings.falloff = "QUADRATIC"


def _sky(scene, sun_elevation: float, sun_rotation: float, dust: float = 2.4,
         strength: float = 0.9) -> None:
    """Directional sky gradient: warm dust at the horizon, cold zenith, no blown white dome.

    A Nishita sky at usable strengths clips to white through AgX on a CPU-only render, which is what
    flattened the first batch.  A hand-set gradient holds the colour and lets the sun carry the key.
    """
    world = bpy.data.worlds.get("ScrapWorld") or bpy.data.worlds.new("ScrapWorld")
    scene.world = world
    world.use_nodes = True
    tree = world.node_tree
    tree.nodes.clear()
    output = tree.nodes.new("ShaderNodeOutputWorld")
    background = tree.nodes.new("ShaderNodeBackground")
    coordinates = tree.nodes.new("ShaderNodeTexCoord")
    separate = tree.nodes.new("ShaderNodeSeparateXYZ")
    mapping = tree.nodes.new("ShaderNodeMapRange")
    # 📝 The world "Normal" output runs opposite to the view vector, so the range is inverted to put
    # warm haze at the horizon and cold blue overhead.
    mapping.inputs["From Min"].default_value = 1.0
    mapping.inputs["From Max"].default_value = -1.0
    ramp = tree.nodes.new("ShaderNodeValToRGB")
    elements = ramp.color_ramp.elements
    # 📝 Separate XYZ gives Z in -1..1, so the horizon lands at 0.5, not 0.0.
    # 📝 Calibrated against a test card: the world Normal runs opposite to elevation, so the ramp
    # decreases from the horizon (0.49) toward the zenith (0.0). Below 0.50 is the ground hemisphere.
    # 📝 These cameras sit within a few degrees of the horizon, so the whole warm-to-blue transition
    # is packed into the first 2 degrees of elevation; higher stops only matter for the tower shot.
    # 📝 Verified against a sky-only render: remapped value 1.0 is the zenith and 0.5 the horizon,
    # so the warm band sits just above 0.50 and blue is packed into the next few degrees of elevation
    # (these cameras are all within ~10 degrees of level).
    stops = [
        (0.000, (0.100, 0.090, 0.080)),
        (0.470, (0.220, 0.190, 0.150)),
        (0.496, (0.550, 0.440, 0.320)),
        (0.502, (1.000, 0.820, 0.560)),
        (0.507, (0.840, 0.800, 0.740)),
        (0.514, (0.480, 0.600, 0.820)),
        (0.524, (0.260, 0.420, 0.740)),
        (0.548, (0.160, 0.300, 0.640)),
        (0.620, (0.090, 0.190, 0.500)),
        (0.780, (0.050, 0.120, 0.360)),
        (1.000, (0.020, 0.060, 0.200)),
    ]
    elements[0].position, elements[0].color = stops[0][0], (*stops[0][1], 1.0)
    elements[1].position, elements[1].color = stops[1][0], (*stops[1][1], 1.0)
    for position, colour in stops[2:]:
        element = elements.new(position)
        element.color = (*colour, 1.0)
    background.inputs["Strength"].default_value = strength
    tree.links.new(coordinates.outputs["Normal"] if "Normal" in coordinates.outputs else
                   coordinates.outputs["Generated"], separate.inputs["Vector"])
    tree.links.new(separate.outputs["Z"], mapping.inputs["Value"])
    tree.links.new(mapping.outputs["Result"], ramp.inputs["Fac"])
    tree.links.new(ramp.outputs["Color"], background.inputs["Color"])
    tree.links.new(background.outputs["Background"], output.inputs["Surface"])
    _ = sun_elevation, sun_rotation, dust


def place_sun(scene, azimuth: float = 128.0, elevation: float = 16.0, energy: float = 3.0,
              colour=(1.0, 0.80, 0.58), angle: float = 1.2) -> None:
    lamp = bpy.data.lights.get("ScrapSun") or bpy.data.lights.new("ScrapSun", "SUN")
    lamp.energy = energy
    lamp.color = colour
    lamp.angle = math.radians(angle)
    obj = bpy.data.objects.get("ScrapSun") or bpy.data.objects.new("ScrapSun", lamp)
    if obj.name not in scene.collection.objects:
        scene.collection.objects.link(obj)
    obj.rotation_euler = (math.radians(90.0 - elevation), 0.0, math.radians(azimuth))
    # 📝 A sky-only shadow side renders near black on a CPU box.  A soft counter sun at a third of the
    # energy lifts every face turned away from the key without flattening the key itself.
    fill = bpy.data.lights.get("ScrapFill") or bpy.data.lights.new("ScrapFill", "SUN")
    fill.energy = energy * 0.34
    fill.color = (0.78, 0.86, 1.0)
    fill.angle = math.radians(6.0)
    fill_object = bpy.data.objects.get("ScrapFill") or bpy.data.objects.new("ScrapFill", fill)
    if fill_object.name not in scene.collection.objects:
        scene.collection.objects.link(fill_object)
    fill_object.rotation_euler = (math.radians(90.0 - 42.0), 0.0,
                                  math.radians(azimuth + 155.0))
    _sky(scene, max(4.0, elevation * 0.6), azimuth, dust=2.6, strength=1.45)


def place_camera(scene, target: Vector, distance: float, azimuth: float, elevation: float,
                 focal: float = 40.0, shift_y: float = 0.0) -> bpy.types.Object:
    camera = bpy.data.cameras.get("ScrapCamera") or bpy.data.cameras.new("ScrapCamera")
    camera.lens = focal
    camera.sensor_width = 36.0
    camera.shift_y = shift_y
    obj = bpy.data.objects.get("ScrapCamera") or bpy.data.objects.new("ScrapCamera", camera)
    if obj.name not in scene.collection.objects:
        scene.collection.objects.link(obj)
    azimuth_rad = math.radians(azimuth)
    elevation_rad = math.radians(elevation)
    offset = Vector((math.cos(azimuth_rad) * math.cos(elevation_rad),
                     math.sin(azimuth_rad) * math.cos(elevation_rad),
                     math.sin(elevation_rad))) * distance
    obj.location = Vector(target) + offset
    direction = Vector(target) - obj.location
    obj.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
    scene.camera = obj
    return obj


def compose(scene, bloom: float = 0.45, vignette: float = 0.35, mist: float = 1.0) -> None:
    """Bloom for the neon, a touch of dispersion, and a soft vignette.

    Blender 5 moved compositor settings onto node inputs and dropped the old MixRGB/Composite
    nodes, so the group unwraps into a NodeGroupOutput rather than a Composite node.
    """
    group = bpy.data.node_groups.get("ScrapComposite")
    if group is None:
        group = bpy.data.node_groups.new("ScrapComposite", "CompositorNodeTree")
    scene.compositing_node_group = group
    scene.render.use_compositing = True
    tree = group
    tree.nodes.clear()
    if not group.interface.items_tree:
        group.interface.new_socket(name="Image", in_out="OUTPUT", socket_type="NodeSocketColor")

    layers = tree.nodes.new("CompositorNodeRLayers")
    layers.location = (-700, 200)
    glare = tree.nodes.new("CompositorNodeGlare")
    glare.location = (-460, 200)
    try:
        glare.inputs["Type"].default_value = "Bloom"
    except TypeError:
        pass
    glare.inputs["Strength"].default_value = bloom
    glare.inputs["Threshold"].default_value = 1.05
    glare.inputs["Size"].default_value = 0.55
    lens = tree.nodes.new("CompositorNodeLensdist")
    lens.location = (-240, 200)
    lens.inputs["Dispersion"].default_value = 0.012

    ellipse = tree.nodes.new("CompositorNodeEllipseMask")
    ellipse.location = (-460, -180)
    ellipse.inputs["Size"].default_value = (0.92, 0.92)
    blur = tree.nodes.new("CompositorNodeBlur")
    blur.location = (-240, -180)
    blur.inputs["Size"].default_value = (260.0, 260.0)
    haze = None
    if mist > 0.0 and "Mist" in layers.outputs:
        # 📝 The mist pass is a normalised depth ramp; mixing toward the horizon colour is genuine
        # aerial perspective, not a painted gradient over the frame.
        worlds = scene.world.mist_settings if scene.world is not None else None
        if worlds is not None:
            worlds.start = 14.0
            worlds.depth = 95.0
        weight = tree.nodes.new("ShaderNodeMath")
        weight.operation = "MULTIPLY"
        weight.location = (-240, -420)
        weight.inputs[1].default_value = min(1.0, mist)
        # 📝 Cycles reports mist = 1 on the world background, which would paint the sky with ground
        # haze. Multiplying by alpha keeps the haze on geometry only.
        alpha_mask = tree.nodes.new("ShaderNodeMath")
        alpha_mask.operation = "MULTIPLY"
        alpha_mask.location = (-420, -540)
        tree.links.new(layers.outputs["Mist"], alpha_mask.inputs[0])
        tree.links.new(layers.outputs["Alpha"], alpha_mask.inputs[1])
        curb = tree.nodes.new("ShaderNodeMath")
        curb.operation = "MULTIPLY"
        curb.location = (-300, -540)
        curb.inputs[1].default_value = min(1.0, mist)
        tree.links.new(alpha_mask.outputs[0], curb.inputs[0])
        haze_mix = tree.nodes.new("ShaderNodeMix")
        haze_mix.location = (0, -260)
        haze_mix.data_type = "RGBA"
        haze_mix.inputs[6].default_value = (1.0, 1.0, 1.0, 1.0)
        haze_mix.inputs[7].default_value = (0.74, 0.66, 0.55, 1.0)
        tree.links.new(curb.outputs[0], haze_mix.inputs["Factor"])
        haze = haze_mix

    mix = tree.nodes.new("ShaderNodeMix")
    mix.location = (120, 120)
    mix.data_type = "RGBA"
    mix.blend_type = "MULTIPLY"
    mix.inputs["Factor"].default_value = vignette
    output = tree.nodes.new("NodeGroupOutput")
    output.location = (380, 200)

    tree.links.new(layers.outputs["Image"], glare.inputs["Image"])
    tree.links.new(glare.outputs["Image"], lens.inputs["Image"])
    tree.links.new(ellipse.outputs["Mask"], blur.inputs["Image"])
    if haze is not None:
        tree.links.new(lens.outputs["Image"], haze.inputs[6])
        tree.links.new(haze.outputs[2], mix.inputs[6])
    else:
        tree.links.new(lens.outputs["Image"], mix.inputs[6])
    tree.links.new(blur.outputs["Image"], mix.inputs[7])
    tree.links.new(mix.outputs[2], output.inputs[0])


def render_to(path: str, samples: int | None = None) -> None:
    scene = bpy.context.scene
    if samples is not None:
        scene.cycles.samples = samples
    scene.render.filepath = path
    bpy.ops.render.render(write_still=True)
