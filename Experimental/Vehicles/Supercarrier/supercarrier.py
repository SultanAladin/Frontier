import bpy
import math
import os
from mathutils import Vector

# ==========================================
# EMPTY DECK SUPERCARRIER
# Full scale | Dimensions in meters
# Blender 4.x
# ==========================================

bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)

scene = bpy.context.scene
scene.unit_settings.system = 'METRIC'
scene.unit_settings.scale_length = 1.0

# ------------------------------------------
# MATERIALS
# ------------------------------------------

def material(name, color, metallic=0.0, roughness=0.6):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (*color, 1)
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    return mat

steel = material("Naval Steel", (0.29, 0.33, 0.36), 0.35, 0.62)
deck = material("Non-Slip Flight Deck", (0.085, 0.10, 0.115), 0.12, 0.92)
lower = material("Antifouling Red", (0.27, 0.043, 0.026), 0.16, 0.73)
black = material("Waterline", (0.018, 0.022, 0.025), 0.15, 0.72)
dark = material("Recessed Steel", (0.065, 0.08, 0.09), 0.3, 0.8)
edge = material("Deck Edge Steel", (0.22, 0.26, 0.29), 0.4, 0.65)
bronze = material("Marine Bronze", (0.32, 0.20, 0.075), 0.72, 0.4)

# Subtle non-slip deck texture
nodes = deck.node_tree.nodes
links = deck.node_tree.links

tex = nodes.new("ShaderNodeTexNoise")
tex.inputs["Scale"].default_value = 1200
tex.inputs["Detail"].default_value = 4

bump = nodes.new("ShaderNodeBump")
bump.inputs["Strength"].default_value = 0.18
bump.inputs["Distance"].default_value = 0.008

links.new(tex.outputs["Fac"], bump.inputs["Height"])
links.new(
    bump.outputs["Normal"],
    nodes.get("Principled BSDF").inputs["Normal"]
)

# ------------------------------------------
# GEOMETRY HELPERS
# ------------------------------------------

def mesh_object(name, verts, faces, mat):
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(verts, [], faces)
    mesh.update()

    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    obj.data.materials.append(mat)
    return obj

def bevel(obj, width=0.1, segments=3):
    modifier = obj.modifiers.new("Rounded Steel Edges", "BEVEL")
    modifier.width = width
    modifier.segments = segments
    modifier.limit_method = 'ANGLE'

def box(name, loc, dims, mat, rounding=0.0):
    bpy.ops.mesh.primitive_cube_add(location=loc)
    obj = bpy.context.object
    obj.name = name
    obj.dimensions = dims
    bpy.ops.object.transform_apply(
        location=False,
        rotation=False,
        scale=True
    )
    obj.data.materials.append(mat)

    if rounding:
        bevel(obj, rounding)

    return obj

def cylinder_between(name, a, b, radius, mat):
    a, b = Vector(a), Vector(b)
    direction = b - a

    bpy.ops.mesh.primitive_cylinder_add(
        vertices=32,
        radius=radius,
        depth=direction.length,
        location=(a+b)/2
    )

    obj = bpy.context.object
    obj.name = name
    obj.rotation_euler = direction.to_track_quat('Z', 'Y').to_euler()
    obj.data.materials.append(mat)
    return obj

def prism(name, outline, bottom, top, mat, rounding=0):
    count = len(outline)

    verts = [(x, y, bottom) for x, y in outline]
    verts += [(x, y, top) for x, y in outline]

    faces = [
        tuple(reversed(range(count))),
        tuple(range(count, count * 2))
    ]

    for i in range(count):
        j = (i + 1) % count
        faces.append((i, j, j + count, i + count))

    obj = mesh_object(name, verts, faces, mat)

    if rounding:
        bevel(obj, rounding)

    return obj

# ------------------------------------------
# HYDRODYNAMIC HULL
# ------------------------------------------

stations = [
    (-164, 10.0, -3.0),
    (-155, 14.0, -6.7),
    (-140, 17.0, -9.0),
    (-120, 19.0, -10.5),
    (-90, 20.0, -11.2),
    (-55, 20.5, -11.5),
    (-20, 20.5, -11.5),
    (20, 20.5, -11.5),
    (55, 20.2, -11.4),
    (85, 19.5, -11.0),
    (110, 17.5, -10.7),
    (130, 14.0, -10.0),
    (145, 9.2, -9.0),
    (155, 5.1, -8.0),
    (162, 1.8, -6.5),
    (166, 0.18, -4.0)
]

rings = []

for x, w, k in stations:

    half = [
        (0.00 * w, k),
        (0.38 * w, k + 0.18),
        (0.62 * w, k + 0.68),
        (0.78 * w, k + 1.65),
        (0.90 * w, k + 2.95),
        (0.96 * w, min(-1.5, k + 5.0)),
        (0.985 * w, -1.1),
        (1.00 * w, 0.0),
        (1.005 * w, 0.8),
        (1.02 * w, 4.0),
        (1.05 * w, 8.0),
        (1.09 * w, 12.0),
        (1.14 * w, 16.0)
    ]

    section = [(x, -y, z) for y, z in half]
    section += [(x, y, z) for y, z in reversed(half[1:])]
    rings.append(section)

verts = [v for ring in rings for v in ring]
faces = []
n = len(rings[0])

for i in range(len(rings) - 1):
    for j in range(n):
        a = i * n + j
        b = (i + 1) * n + j
        c = (i + 1) * n + (j + 1) % n
        d = i * n + (j + 1) % n
        faces.append((a, b, c, d))

faces.append(tuple(range(n)))
faces.append(tuple(reversed(range(len(verts)-n, len(verts)))))

hull = mesh_object("Main Sculpted Hull", verts, faces, steel)

hull.data.materials.append(lower)
hull.data.materials.append(black)

for polygon in hull.data.polygons:
    avg = sum(verts[v][2] for v in polygon.vertices) / len(polygon.vertices)

    if avg < -1.1:
        polygon.material_index = 1
    elif avg < 0.8:
        polygon.material_index = 2

    polygon.use_smooth = True

sub = hull.modifiers.new("Hydrodynamic Curvature", "SUBSURF")
sub.levels = 2
sub.render_levels = 2

# ------------------------------------------
# BULBOUS BOW
# ------------------------------------------

bpy.ops.mesh.primitive_uv_sphere_add(
    segments=64,
    ring_count=32,
    location=(151, 0, -6.8)
)

bulb = bpy.context.object
bulb.name = "Underwater Bulbous Bow"
bulb.scale = (16.8, 5.2, 3.6)
bulb.data.materials.append(lower)

for p in bulb.data.polygons:
    p.use_smooth = True

# ------------------------------------------
# HANGAR AND UPPER HULL
# ------------------------------------------

hangar_outline = [
    (-162, -15),
    (-143, -20),
    (-105, -23),
    (60, -23),
    (105, -21),
    (135, -16),
    (158, -7),
    (165, 0),
    (158, 7),
    (135, 16),
    (105, 21),
    (60, 23),
    (-105, 23),
    (-143, 20),
    (-162, 15)
]

prism(
    "Upper Hangar Hull",
    hangar_outline,
    11.5,
    19.1,
    steel,
    0.65
)

# ------------------------------------------
# ANGLED FLIGHT DECK
# ------------------------------------------

deck_outline = [
    (-168.5, -20.0),
    (-157.0, -27.0),
    (-125.0, -30.0),
    (-85.0, -31.5),
    (-35.0, -33.0),
    (22.0, -33.0),
    (65.0, -31.0),
    (108.0, -29.0),
    (145.0, -25.0),
    (164.0, -20.0),
    (168.5, -15.5),
    (168.5, 15.5),
    (164.0, 20.0),
    (145.0, 25.0),
    (100.0, 28.5),
    (65.0, 31.0),
    (30.0, 37.0),
    (0.0, 43.0),
    (-28.0, 45.0),
    (-48.0, 44.0),
    (-75.0, 40.0),
    (-110.0, 35.0),
    (-145.0, 30.0),
    (-160.0, 26.0),
    (-168.5, 21.0)
]

prism(
    "Armored Flight Deck Foundation",
    deck_outline,
    18.5,
    19.85,
    edge,
    0.18
)

prism(
    "EMPTY FLIGHT DECK",
    deck_outline,
    19.85,
    20.0,
    deck,
    0.035
)

# ------------------------------------------
# UNDER-DECK STRUCTURAL SUPPORTS
# ------------------------------------------

def deck_limits(x):
    ys = []

    for i in range(len(deck_outline)):
        x1, y1 = deck_outline[i]
        x2, y2 = deck_outline[(i+1) % len(deck_outline)]

        if min(x1, x2) <= x < max(x1, x2):
            t = (x-x1)/(x2-x1)
            ys.append(y1 + t*(y2-y1))

    return min(ys), max(ys)

for x in range(-140, 131, 9):

    low, high = deck_limits(x)

    for sign, side in [(-1, low), (1, high)]:

        inner = sign * (20.0 if abs(x) < 115 else 15.0)
        outer = side - sign * 1.5

        if abs(outer) <= abs(inner):
            continue

        profile = [
            (x-0.25, inner, 12.5),
            (x-0.25, inner, 18.55),
            (x-0.25, outer, 18.55),
            (x+0.25, inner, 12.5),
            (x+0.25, inner, 18.55),
            (x+0.25, outer, 18.55)
        ]

        surfaces = [
            (0, 1, 2),
            (3, 5, 4),
            (0, 3, 4, 1),
            (1, 4, 5, 2),
            (2, 5, 3, 0)
        ]

        support = mesh_object(
            "Underdeck Steel Support",
            profile,
            surfaces,
            edge
        )

        bevel(support, 0.06, 2)

# ------------------------------------------
# SIDE HANGAR OPENINGS
# ------------------------------------------

for side in [-1, 1]:

    for x in [-95, -55, -15, 25, 55]:

        y = side * 23.03

        box(
            "Recessed Hangar Door",
            (x, y, 15.0),
            (18.0, 0.12, 5.0),
            dark,
            0.04
        )

        for h in range(6):
            box(
                "Hangar Door Steel Slat",
                (x, y + side * 0.08, 13 + h * 0.78),
                (17.6, 0.10, 0.08),
                edge
            )

        box(
            "Door Upper Frame",
            (x, y + side * 0.1, 17.65),
            (18.5, 0.3, 0.25),
            steel,
            0.04
        )

        for offset in [-9.15, 9.15]:
            box(
                "Door Vertical Frame",
                (x + offset, y + side * 0.1, 15.0),
                (0.25, 0.3, 5.4),
                steel,
                0.04
            )

# ------------------------------------------
# LOWER HULL DETAIL
# ------------------------------------------

for side in [-1, 1]:

    for x in range(-95, 96, 10):

        box(
            "Hull Side Vent",
            (x, side * 21.35, 7.3),
            (4.0, 0.20, 0.85),
            dark,
            0.05
        )

        for z in [7.05, 7.3, 7.55]:
            box(
                "Vent Louver",
                (x, side * 21.48, z),
                (3.8, 0.10, 0.065),
                steel
            )

# ------------------------------------------
# UNDERWATER PROPULSION DETAILS
# ------------------------------------------

for y in [-11.0, -4.5, 4.5, 11.0]:

    cylinder_between(
        "Propeller Shaft",
        (-125, y, -6.2),
        (-158, y, -7.0),
        0.43,
        lower
    )

    cylinder_between(
        "Propeller Hub",
        (-157.8, y, -7),
        (-161.3, y, -7),
        0.8,
        bronze
    )

    for blade in range(5):

        angle = blade * math.tau / 5

        bpy.ops.mesh.primitive_uv_sphere_add(
            segments=24,
            ring_count=12,
            location=(
                -159.5,
                y + math.cos(angle) * 1.55,
                -7 + math.sin(angle) * 1.55
            )
        )

        obj = bpy.context.object
        obj.name = "Propeller Blade"
        obj.scale = (0.27, 1.65, 0.58)
        obj.rotation_euler.x = angle
        obj.data.materials.append(bronze)

        for p in obj.data.polygons:
            p.use_smooth = True

# Twin rudders

for y in [-7.5, 7.5]:

    rudder_outline = [
        (-166, y-0.32),
        (-155, y-0.32),
        (-154, y+0.32),
        (-166, y+0.32)
    ]

    prism(
        "Underwater Rudder",
        rudder_outline,
        -10.8,
        -3.0,
        lower,
        0.22
    )

# ------------------------------------------
# PRESENTATION LIGHTING
# ------------------------------------------

world = bpy.data.worlds.new("Studio Environment")
world.use_nodes = True
scene.world = world

background = world.node_tree.nodes.get("Background")
background.inputs["Color"].default_value = (
    0.16, 0.20, 0.26, 1
)
background.inputs["Strength"].default_value = 0.65

bpy.ops.object.light_add(
    type='SUN',
    location=(100, -120, 200)
)

sun = bpy.context.object
sun.name = "Daylight"
sun.data.energy = 3.0
sun.data.angle = math.radians(7)
sun.rotation_euler = (
    math.radians(30),
    math.radians(-25),
    math.radians(-30)
)

bpy.ops.object.light_add(
    type='AREA',
    location=(-40, 0, 150)
)

area = bpy.context.object
area.name = "Soft Studio Light"
area.data.energy = 150000
area.data.shape = 'DISK'
area.data.size = 180

# ------------------------------------------
# CAMERA
# ------------------------------------------

bpy.ops.object.camera_add(
    location=(290, -340, 210)
)

camera = bpy.context.object
camera.name = "Carrier Presentation Camera"

target = Vector((0, 0, 5))

camera.rotation_euler = (
    target - camera.location
).to_track_quat('-Z', 'Y').to_euler()

camera.data.type = 'ORTHO'
camera.data.ortho_scale = 390
camera.data.clip_end = 3000

scene.camera = camera

# ------------------------------------------
# RENDER SETTINGS
# ------------------------------------------

scene.render.engine = 'CYCLES'
scene.cycles.samples = 64
scene.cycles.use_denoising = True

scene.render.resolution_x = 1920
scene.render.resolution_y = 1080
scene.render.resolution_percentage = 100

scene.render.image_settings.file_format = 'PNG'

for screen in bpy.data.screens:
    for area in screen.areas:
        if area.type == 'VIEW_3D':
            for space in area.spaces:
                if space.type == 'VIEW_3D':
                    space.clip_end = 5000
                    space.region_3d.view_distance = 240

bpy.ops.object.select_all(action='DESELECT')

# Export GLB for web viewer
out_dir = os.path.dirname(os.path.abspath(__file__))
glb_path = os.path.join(out_dir, "supercarrier.glb")
for obj in bpy.data.objects:
    if obj.type == 'MESH':
        obj.select_set(True)
bpy.ops.export_scene.gltf(
    filepath=glb_path,
    export_format='GLB',
    use_selection=True,
    export_apply=True,
    export_yup=True,
    export_materials='EXPORT'
)

print("======================================")
print("EMPTY DECK AIRCRAFT CARRIER COMPLETE")
print("Length: 337 meters")
print("Scale: 1:1")
print("Flight deck: Completely empty")
print(f"Exported GLB: {glb_path}")
print("======================================")
