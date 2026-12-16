"""Model, rig, animate, and render an industrial tactical bipedal mecha in Blender 5.0.1 (Cycles CPU)."""

import math
import os
import shutil
import subprocess
from pathlib import Path

import bpy
import bmesh
from mathutils import Vector

OUT_DIR = Path(__file__).resolve().parent
FRAMES_DIR = Path("/tmp/tactical_mecha_frames")
FRAMES_DIR.mkdir(parents=True, exist_ok=True)

RENDER_MODE = os.environ.get("MECHA_MODE", "full")
TOTAL_FRAMES = 60   # 3.0s @ 20 fps seamless 360° loop
FPS = 20
RES_X = 768 if RENDER_MODE == "preview" else 640
RES_Y = 540 if RENDER_MODE == "preview" else 480
SAMPLES = 22 if RENDER_MODE == "preview" else 12


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def make_mat(name, color, metallic=0.0, roughness=0.45, emission=None, emission_strength=0.0,
             coat=0.0, bump_scale=0.0, bump_strength=0.08, voronoi_scale=0.0):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = nt.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (*color, 1.0)
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    if "Coat Weight" in bsdf.inputs:
        bsdf.inputs["Coat Weight"].default_value = coat
    if emission is not None and "Emission Color" in bsdf.inputs:
        bsdf.inputs["Emission Color"].default_value = (*emission, 1.0)
        bsdf.inputs["Emission Strength"].default_value = emission_strength
    if voronoi_scale > 0.0:
        # Micro-perforated tactical armor dimple texture
        vor = nt.nodes.new("ShaderNodeTexVoronoi")
        vor.inputs["Scale"].default_value = voronoi_scale
        vor.inputs["Randomness"].default_value = 0.0
        bump = nt.nodes.new("ShaderNodeBump")
        bump.inputs["Strength"].default_value = bump_strength
        bump.inputs["Distance"].default_value = 0.004
        nt.links.new(vor.outputs["Distance"], bump.inputs["Height"])
        nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])
    elif bump_scale > 0.0:
        tex = nt.nodes.new("ShaderNodeTexNoise")
        tex.inputs["Scale"].default_value = bump_scale
        tex.inputs["Detail"].default_value = 6.0
        bump = nt.nodes.new("ShaderNodeBump")
        bump.inputs["Strength"].default_value = bump_strength
        bump.inputs["Distance"].default_value = 0.006
        nt.links.new(tex.outputs["Fac"], bump.inputs["Height"])
        nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])
    return mat


def make_empty(name, loc=(0, 0, 0), rot=(0, 0, 0), parent=None):
    obj = bpy.data.objects.new(name, None)
    obj.location = loc
    obj.rotation_euler = rot
    bpy.context.collection.objects.link(obj)
    if parent:
        obj.parent = parent
    return obj


def bevel_obj(obj, width=0.012, segments=1):
    mod = obj.modifiers.new("Bevel", "BEVEL")
    mod.width = width
    mod.segments = segments
    mod.limit_method = "ANGLE"
    mod.angle_limit = math.radians(28)
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.modifier_apply(modifier="Bevel")


def add_box(name, size, loc, mat, parent=None, rot=(0, 0, 0), bevel=0.009, smooth=False):
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=loc, rotation=rot)
    obj = bpy.context.active_object
    obj.name = name
    obj.scale = size
    bpy.ops.object.transform_apply(scale=True)
    if bevel > 0:
        bevel_obj(obj, width=min(bevel, min(size) * 0.22), segments=1)
    for p in obj.data.polygons:
        p.use_smooth = smooth
    obj.data.materials.append(mat)
    if parent:
        obj.parent = parent
    return obj


def add_cyl(name, r, depth, loc, mat, parent=None, rot=(0, 0, 0), verts=14, bevel=0.0):
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts, radius=r, depth=depth, location=loc, rotation=rot)
    obj = bpy.context.active_object
    obj.name = name
    if bevel > 0:
        bevel_obj(obj, width=min(bevel, r * 0.25), segments=1)
    for p in obj.data.polygons:
        p.use_smooth = False
    obj.data.materials.append(mat)
    if parent:
        obj.parent = parent
    return obj


def add_prism(name, verts, faces, mat, parent=None, loc=(0, 0, 0), rot=(0, 0, 0), bevel=0.012):
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(verts, [], faces)
    mesh.update()
    bm = bmesh.new()
    bm.from_mesh(mesh)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    obj.location = loc
    obj.rotation_euler = rot
    bpy.context.collection.objects.link(obj)
    if bevel > 0:
        bevel_obj(obj, width=bevel, segments=1)
    for p in obj.data.polygons:
        p.use_smooth = False
    obj.data.materials.append(mat)
    if parent:
        obj.parent = parent
    return obj


def add_rod(name, p1, p2, radius, mat, parent=None, verts=10):
    a = Vector(p1)
    b = Vector(p2)
    diff = b - a
    length = diff.length
    if length < 1e-4:
        return None
    mid = (a + b) * 0.5
    rot = diff.to_track_quat("Z", "Y").to_euler()
    return add_cyl(name, radius, length, mid, mat, parent=parent, rot=rot, verts=verts)


def add_beam(name, p1, p2, sx, sy, mat, parent=None, bevel=0.006):
    a = Vector(p1)
    b = Vector(p2)
    diff = b - a
    length = diff.length
    if length < 1e-4:
        return None
    mid = (a + b) * 0.5
    rot = diff.to_track_quat("Z", "Y").to_euler()
    return add_box(name, (sx, sy, length), mid, mat, parent=parent, rot=rot, bevel=bevel)


def build_truss_frame(prefix, w, h, d, loc, mat, parent, rot=(0, 0, 0)):
    """Open skeletal tactical truss cage for authentic industrial hollow chest."""
    grp = make_empty(prefix, loc=loc, rot=rot, parent=parent)
    t = min(w, h, d) * 0.125
    for sx in (-w * 0.45, w * 0.45):
        for sy in (-d * 0.45, d * 0.45):
            add_box(f"{prefix}_P_{sx:.2f}_{sy:.2f}", (t, t, h), (sx, sy, 0), mat, parent=grp, bevel=0.004)
    for sz in (-h * 0.45, h * 0.45):
        for sy in (-d * 0.45, d * 0.45):
            add_box(f"{prefix}_H_{sz:.2f}_{sy:.2f}", (w, t, t), (0, sy, sz), mat, parent=grp, bevel=0.004)
        for sx in (-w * 0.45, w * 0.45):
            add_box(f"{prefix}_D_{sz:.2f}_{sx:.2f}", (t, d, t), (sx, 0, sz), mat, parent=grp, bevel=0.004)
    # Cross truss bars front & mid-rib
    add_rod(f"{prefix}_X1", (-w * 0.44, -d * 0.42, -h * 0.44), (w * 0.44, -d * 0.42, h * 0.44), t * 0.34, mat, parent=grp, verts=6)
    add_rod(f"{prefix}_X2", (w * 0.44, -d * 0.42, -h * 0.44), (-w * 0.44, -d * 0.42, h * 0.44), t * 0.34, mat, parent=grp, verts=6)
    add_box(f"{prefix}_MidBar", (w * 0.92, t * 0.9, t * 0.9), (0, -d * 0.42, 0.0), mat, parent=grp, bevel=0.003)
    return grp


def build_wedge_plate(name, size, loc, mat, parent, rot=(0, 0, 0), taper_top=0.72, taper_bot=1.0, bevel=0.015):
    """Chamfered trapezoidal tactical armor shield."""
    sx, sy, sz = size
    hx, hy, hz = sx * 0.5 * taper_bot, sy * 0.5 * taper_bot, sz * 0.5
    ht = sx * 0.5 * taper_top
    hy2 = sy * 0.5 * max(0.75, taper_top * 1.08)
    verts = [
        (-hx, -hy, -hz), (hx, -hy, -hz), (hx, hy, -hz), (-hx, hy, -hz),
        (-ht, -hy2, hz), (ht, -hy2, hz), (ht, hy2, hz), (-ht, hy2, hz),
    ]
    faces = [
        (0, 3, 2, 1), (4, 5, 6, 7),
        (0, 1, 5, 4), (2, 3, 7, 6),
        (0, 4, 7, 3), (1, 2, 6, 5),
    ]
    return add_prism(name, verts, faces, mat, parent=parent, loc=loc, rot=rot, bevel=bevel)


def build_ammo_chute(start_pt, end_pt, mat_belt, mat_link, parent):
    """Wide flat curved tactical ammunition feed belt sweeping from backpack/hip into tan mag."""
    curve_data = bpy.data.curves.new("AmmoChuteCurve", type="CURVE")
    curve_data.dimensions = "3D"
    curve_data.resolution_u = 28

    spline = curve_data.splines.new("BEZIER")
    # Graceful low wide side-loop in TORSO-LOCAL coords (world z = local z + 1.88!)
    s = Vector(start_pt)
    e = Vector(end_pt)
    pts = [
        (s, s + Vector((-0.20, -0.04, -0.18)), s + Vector((0.14, 0.04, 0.14))),
        (Vector((-0.80, 0.08, -0.28)), Vector((-0.80, -0.14, -0.56)), Vector((-0.82, 0.24, 0.00))),
        (Vector((-0.46, -0.26, -0.62)), Vector((-0.22, -0.32, -0.52)), Vector((-0.68, -0.22, -0.66))),
        (e, e + Vector((0.12, 0.04, 0.14)), e + Vector((-0.18, -0.06, -0.22))),
    ]
    spline.bezier_points.add(len(pts) - 1)
    tilts = [math.radians(82), math.radians(60), math.radians(28), math.radians(12)]
    for i, (co, h_right, h_left) in enumerate(pts):
        bp = spline.bezier_points[i]
        bp.co = co
        bp.handle_left = h_left
        bp.handle_right = h_right
        bp.tilt = tilts[i]

    # Rounded rectangular wide ribbed chute profile (clean tactical proportions)
    prof = bpy.data.curves.new("ChuteProfile", type="CURVE")
    prof.dimensions = "2D"
    ps = prof.splines.new("POLY")
    pw, ph, ch = 0.072, 0.025, 0.011
    rect = [
        (-pw + ch, -ph, 0), (pw - ch, -ph, 0), (pw, -ph + ch, 0), (pw, ph - ch, 0),
        (pw - ch, ph, 0), (-pw + ch, ph, 0), (-pw, ph - ch, 0), (-pw, -ph + ch, 0),
    ]
    ps.points.add(len(rect) - 1)
    for i, (x, y, z) in enumerate(rect):
        ps.points[i].co = (x, y, z, 1.0)
    ps.use_cyclic_u = True
    prof_obj = bpy.data.objects.new("ChuteProfileObj", prof)
    bpy.context.collection.objects.link(prof_obj)
    prof_obj.hide_render = True
    prof_obj.hide_viewport = True

    curve_data.bevel_mode = "OBJECT"
    curve_data.bevel_object = prof_obj
    curve_data.use_fill_caps = True

    chute = bpy.data.objects.new("AmmoChute", curve_data)
    bpy.context.collection.objects.link(chute)
    chute.data.materials.append(mat_belt)
    chute.parent = parent
    return chute


def build_leg(side_name, sx, mats, parent, hip_rot=(0, 0, 0), knee_rot=(0, 0, 0), ankle_rot=(0, 0, 0)):
    """Articulated slender industrial bipedal leg rooted accurately at Pelvis local z=0.02 (world z=1.68)."""
    m_olive, m_dark, m_frame, m_steel, m_cyan, m_tan, m_amber = mats
    # CRITICAL: relative to Pelvis (world z=1.66) -> local z=0.02 puts hip at world z=1.68!
    hip = make_empty(f"Hip_{side_name}", loc=(sx * 0.25, 0.0, 0.02), rot=hip_rot, parent=parent)

    # Hip gimbal housing & joint axle
    add_cyl(f"HipJoint_{side_name}", 0.115, 0.20, (sx * 0.05, 0.0, 0.0), m_dark, parent=hip, rot=(0, math.pi / 2, 0), verts=14)
    add_cyl(f"HipAxle_{side_name}", 0.055, 0.25, (sx * 0.06, 0.0, 0.0), m_steel, parent=hip, rot=(0, math.pi / 2, 0), verts=12)

    # Inner skeletal thigh structure + exposed twin hydraulic rods
    add_box(f"ThighCore_{side_name}", (0.16, 0.22, 0.72), (sx * 0.12, 0.02, -0.34), m_frame, parent=hip, rot=(0.04, sx * -0.06, 0), bevel=0.010)
    add_rod(f"ThighPiston_{side_name}", (sx * 0.04, 0.13, -0.05), (sx * 0.09, 0.09, -0.66), 0.020, m_steel, parent=hip)
    add_rod(f"ThighFrontRod_{side_name}", (sx * 0.05, -0.10, -0.06), (sx * 0.10, -0.08, -0.64), 0.016, m_dark, parent=hip)

    # OVERSIZED SIGNATURE OLIVE-DRAB FLARED THIGH SHIELD
    build_wedge_plate(
        f"ThighArmor_{side_name}",
        (0.26, 0.44, 0.70),
        (sx * 0.26, 0.01, -0.19),
        m_olive,
        parent=hip,
        rot=(0.04, sx * -0.24, sx * 0.12),
        taper_top=0.68,
        taper_bot=0.86,
        bevel=0.016,
    )
    # Recessed lower olive side fairing & mechanical vents
    add_box(f"ThighTrim_{side_name}", (0.045, 0.18, 0.08), (sx * 0.36, -0.12, 0.00), m_dark, parent=hip, rot=(0.04, sx * -0.24, sx * 0.12), bevel=0.005)
    add_box(f"ThighLED_{side_name}", (0.022, 0.075, 0.020), (sx * 0.372, -0.14, -0.18), m_cyan, parent=hip, rot=(0.04, sx * -0.24, sx * 0.12), bevel=0.002)
    add_box(f"ThighGuardFront_{side_name}", (0.14, 0.09, 0.26), (sx * 0.14, -0.13, -0.16), m_olive, parent=hip, rot=(-0.08, sx * -0.12, 0), bevel=0.010)
    # Side white/steel latch strip
    add_box(f"ThighLatch_{side_name}", (0.032, 0.075, 0.032), (sx * 0.37, -0.02, -0.34), m_steel, parent=hip, rot=(0.04, sx * -0.24, sx * 0.12), bevel=0.003)

    # Knee drum assembly (local z = -0.74 -> world z = 0.94)
    knee = make_empty(f"Knee_{side_name}", loc=(sx * 0.16, 0.03, -0.74), rot=knee_rot, parent=hip)
    add_cyl(f"KneeDrum_{side_name}", 0.108, 0.21, (0, 0, 0), m_dark, parent=knee, rot=(0, math.pi / 2, 0), verts=14, bevel=0.007)
    add_cyl(f"KneePin_{side_name}", 0.046, 0.24, (0, 0, 0), m_steel, parent=knee, rot=(0, math.pi / 2, 0), verts=10)
    add_box(f"KneeGuard_{side_name}", (0.145, 0.13, 0.19), (0, -0.12, 0.02), m_dark, parent=knee, rot=(-0.18, 0, 0), bevel=0.010)
    add_box(f"KneeSideStrut_{side_name}", (0.036, 0.15, 0.26), (sx * 0.10, -0.01, -0.16), m_frame, parent=knee, bevel=0.005)

    # Slender aggressive tactical shin + bright twin chrome calf hydraulic shafts
    add_box(f"ShinUpper_{side_name}", (0.13, 0.175, 0.44), (0, 0.02, -0.25), m_dark, parent=knee, rot=(-0.05, 0, 0), bevel=0.009)
    add_box(f"ShinLower_{side_name}", (0.105, 0.14, 0.44), (0, -0.01, -0.61), m_frame, parent=knee, rot=(0.04, 0, 0), bevel=0.008)
    add_box(f"ShinArmor_{side_name}", (0.095, 0.055, 0.48), (0, -0.11, -0.44), m_dark, parent=knee, rot=(0.03, 0, 0), bevel=0.008)
    # Bright vertical shin damper bar (distinct visual highlight on dark calves!)
    add_box(f"ShinDamperL_{side_name}", (0.024, 0.035, 0.24), (-0.045, -0.10, -0.58), m_steel, parent=knee, bevel=0.003)
    add_rod(f"CalfPistonL_{side_name}", (-0.052, 0.10, -0.06), (-0.042, 0.08, -0.76), 0.017, m_steel, parent=knee)
    add_rod(f"CalfPistonR_{side_name}", (0.052, 0.10, -0.06), (0.042, 0.08, -0.76), 0.017, m_steel, parent=knee)

    # Ankle ball + clawed 3-toe tactical foot firmly grounded on z = 0.0
    ankle = make_empty(f"Ankle_{side_name}", loc=(0, -0.01, -0.84), rot=ankle_rot, parent=knee)
    add_cyl(f"AnkleDrum_{side_name}", 0.058, 0.135, (0, 0, 0), m_dark, parent=ankle, rot=(0, math.pi / 2, 0), verts=10)
    add_box(f"FootCore_{side_name}", (0.14, 0.24, 0.082), (0, -0.04, -0.056), m_dark, parent=ankle, bevel=0.009)
    add_box(f"ToeL_{side_name}", (0.060, 0.19, 0.064), (-0.060, -0.18, -0.065), m_dark, parent=ankle, rot=(0.08, 0, 0.14), bevel=0.007)
    add_box(f"ToeR_{side_name}", (0.060, 0.19, 0.064), (0.060, -0.18, -0.065), m_dark, parent=ankle, rot=(0.08, 0, -0.14), bevel=0.007)
    add_box(f"ToeMid_{side_name}", (0.052, 0.16, 0.054), (0.0, -0.21, -0.070), m_steel, parent=ankle, rot=(0.12, 0, 0), bevel=0.005)
    add_box(f"Heel_{side_name}", (0.095, 0.16, 0.060), (0, 0.13, -0.066), m_dark, parent=ankle, rot=(-0.08, 0, 0), bevel=0.007)

    return hip


def build_rifle_along(butt_pt, tip_pt, mats, parent):
    """Heavy angular bullpup tactical rifle oriented mathematically from butt_pt -> tip_pt."""
    m_olive, m_dark, m_frame, m_steel, m_cyan, m_tan, m_amber = mats
    b = Vector(butt_pt)
    t = Vector(tip_pt)
    axis = (t - b).normalized()
    length = (t - b).length
    mid = (b + t) * 0.5
    # Local -Z points downrange toward tip_pt
    rot = (-axis).to_track_quat("Z", "Y").to_euler()
    gun = make_empty("TacticalRifle", loc=mid, rot=rot, parent=parent)

    # Receiver & heavy upper shroud
    add_box("RifleReceiver", (0.105, 0.19, length * 0.56), (0, 0.0, length * 0.10), m_dark, parent=gun, bevel=0.011)
    add_box("RifleTopRail", (0.062, 0.052, length * 0.58), (0, 0.108, length * 0.06), m_frame, parent=gun, bevel=0.005)
    add_box("RifleSidePanel", (0.118, 0.088, length * 0.34), (0, -0.015, length * 0.12), m_frame, parent=gun, bevel=0.006)
    # Upper tan tactical chassis strip along receiver flank
    add_box("RifleTanRail", (0.112, 0.048, length * 0.24), (0, 0.062, length * 0.22), m_tan, parent=gun, bevel=0.005)
    # Heavy suppressed barrel + angular fore-shroud
    add_box("BarrelShroud", (0.082, 0.135, length * 0.36), (0, 0.015, -length * 0.28), m_dark, parent=gun, bevel=0.008)
    add_box("TanForeEnd", (0.086, 0.065, length * 0.18), (0, -0.055, -length * 0.24), m_tan, parent=gun, bevel=0.006)
    add_cyl("BarrelTube", 0.025, length * 0.42, (0, 0.015, -length * 0.34), m_steel, parent=gun, verts=10)
    add_box("MuzzleBrake", (0.072, 0.095, 0.14), (0, 0.015, -length * 0.51), m_dark, parent=gun, bevel=0.006)
    # Rear heavy stock resting diagonally across right shoulder/collarbone
    add_box("RifleStock", (0.088, 0.16, 0.34), (0, 0.01, length * 0.42), m_dark, parent=gun, bevel=0.010)
    add_box("StockPad", (0.092, 0.18, 0.06), (0, 0.02, length * 0.58), m_frame, parent=gun, bevel=0.006)
    # Pistol grip behind tan feed block
    add_box("RifleGrip", (0.052, 0.15, 0.072), (0, -0.14, length * 0.20), m_frame, parent=gun, rot=(0.25, 0, 0), bevel=0.005)
    # SIGNATURE DESERT-TAN AMMO FEED / MAGAZINE BLOCK (catches curved chute!)
    mag_local = Vector((0.0, -0.145, length * 0.01))
    add_box("TanMagBlock", (0.142, 0.23, 0.27), mag_local, m_tan, parent=gun, bevel=0.012)
    add_box("TanMagRib", (0.152, 0.048, 0.18), mag_local + Vector((0, -0.03, 0.0)), m_dark, parent=gun, bevel=0.004)
    # Brass ejection cover accent
    add_box("EjectPort", (0.02, 0.048, 0.12), (-0.058, 0.03, length * 0.12), m_amber, parent=gun, bevel=0.002)

    bpy.context.view_layer.update()
    mag_world = gun.matrix_world @ mag_local
    grip_world = gun.matrix_world @ Vector((0.0, -0.17, length * 0.21))
    return gun, mag_world, grip_world


def build_mecha():
    # Deep matte realistic military-industrial palette tuned for AgX studio lighting
    m_olive = make_mat("OliveArmor", (0.072, 0.100, 0.074), metallic=0.22, roughness=0.40, coat=0.14, voronoi_scale=110.0, bump_strength=0.06)
    m_dark = make_mat("DarkGunmetal", (0.022, 0.025, 0.030), metallic=0.68, roughness=0.38, bump_scale=34.0, bump_strength=0.05)
    m_frame = make_mat("ChassisFrame", (0.048, 0.052, 0.058), metallic=0.56, roughness=0.42, bump_scale=22.0, bump_strength=0.05)
    m_steel = make_mat("MachinedSteel", (0.58, 0.62, 0.68), metallic=0.95, roughness=0.20)
    m_cyan = make_mat("MicroCyan", (0.16, 0.78, 1.0), emission=(0.16, 0.78, 1.0), emission_strength=9.0)
    m_tan = make_mat("DesertTan", (0.24, 0.185, 0.13), metallic=0.08, roughness=0.56, bump_scale=44.0, bump_strength=0.06)
    m_amber = make_mat("BrassAccent", (0.82, 0.58, 0.18), metallic=0.92, roughness=0.24)
    m_purple = make_mat("TurretOptic", (0.44, 0.18, 0.62), metallic=0.72, roughness=0.10, coat=0.9)
    m_belt = make_mat("AmmoBeltRubber", (0.032, 0.031, 0.038), metallic=0.08, roughness=0.58, bump_scale=68.0, bump_strength=0.08)

    mats = (m_olive, m_dark, m_frame, m_steel, m_cyan, m_tan, m_amber)

    root = make_empty("SIAI_Mecha")

    # Pelvis block at world z = 1.66
    pelvis = make_empty("Pelvis", loc=(0, 0, 1.66), parent=root)
    add_box("PelvisCore", (0.44, 0.34, 0.22), (0, 0.0, 0.0), m_dark, parent=pelvis, bevel=0.014)
    add_box("CrotchGuard", (0.19, 0.26, 0.30), (0, -0.05, -0.14), m_frame, parent=pelvis, bevel=0.016)
    add_box("PelvisRearPod", (0.34, 0.24, 0.30), (0, 0.22, -0.06), m_dark, parent=pelvis, bevel=0.014)
    add_box("CrotchPlateLower", (0.16, 0.18, 0.12), (0, 0.0, -0.32), m_dark, parent=pelvis, bevel=0.012)

    # Dynamic weight-shifted tactical stance (feet cleanly planted on z=0!)
    build_leg("R", -1.0, mats, pelvis, hip_rot=(0.01, -0.04, 0.04), knee_rot=(-0.02, 0, 0), ankle_rot=(0.01, 0.04, 0))
    build_leg("L", 1.0, mats, pelvis, hip_rot=(0.03, 0.05, -0.14), knee_rot=(-0.05, 0, 0), ankle_rot=(0.02, -0.05, 0))

    # Torso pivot (world z = 1.88 -> local z = 0.22)
    torso = make_empty("Torso", loc=(0, 0, 0.22), parent=pelvis)

    # Open skeletal hollow ribcage truss + exposed spine pistons
    build_truss_frame("ChestTruss", 0.68, 0.56, 0.40, (0, 0.02, 0.38), m_dark, torso)
    add_cyl("SpineCore", 0.105, 0.52, (0, 0.14, 0.24), m_frame, parent=torso, verts=12)
    add_rod("TorsoPistonL", (0.17, 0.02, -0.10), (0.28, -0.02, 0.28), 0.022, m_steel, parent=torso)
    add_rod("TorsoPistonR", (-0.17, 0.02, -0.10), (-0.28, -0.02, 0.28), 0.022, m_steel, parent=torso)

    # Twin underslung hanging chest power/ammo pods
    for sx in (-0.28, 0.26):
        add_box(f"ChestBox_{sx:.2f}", (0.26, 0.22, 0.24), (sx, -0.11, 0.20), m_frame, parent=torso, bevel=0.011)
        add_box(f"ChestBoxFace_{sx:.2f}", (0.20, 0.038, 0.18), (sx, -0.22, 0.20), m_dark, parent=torso, bevel=0.006)
    # Center front tactical buckle latch & cyan slits
    add_box("CenterBuckle", (0.14, 0.10, 0.12), (0.04, -0.22, 0.22), m_dark, parent=torso, bevel=0.006)
    add_box("ChestLED_L", (0.072, 0.018, 0.020), (0.24, -0.22, 0.55), m_cyan, parent=torso, bevel=0.002)
    add_box("ChestLED_R", (0.072, 0.018, 0.020), (-0.24, -0.22, 0.55), m_cyan, parent=torso, bevel=0.002)

    # Broad aggressive shoulder yoke & collarbone frame (flush dark/olive shoulder braces)
    add_box("CollarYoke", (1.26, 0.34, 0.16), (0, 0.02, 0.68), m_dark, parent=torso, bevel=0.014)
    add_box("CollarFrontL", (0.24, 0.10, 0.14), (0.26, -0.14, 0.58), m_frame, parent=torso, rot=(0.24, 0, -0.28), bevel=0.008)
    add_box("CollarFrontR", (0.24, 0.10, 0.14), (-0.26, -0.14, 0.58), m_dark, parent=torso, rot=(0.24, 0, 0.28), bevel=0.008)
    add_box("CollarShoulderCapL", (0.22, 0.28, 0.08), (0.46, -0.02, 0.74), m_olive, parent=torso, rot=(0.0, 0.16, 0.0), bevel=0.009)
    add_box("CollarShoulderCapR", (0.22, 0.28, 0.08), (-0.46, -0.02, 0.74), m_dark, parent=torso, rot=(0.0, -0.16, 0.0), bevel=0.009)

    # Brass shoulder bandolier neatly seated across right diagonal strap
    for k in range(5):
        bx = -0.34 + k * 0.034
        bz = 0.72 - k * 0.034
        add_cyl(f"Shell_{k}", 0.014, 0.072, (bx, -0.19, bz), m_amber, parent=torso, rot=(math.radians(22), math.radians(-42), 0), verts=8)

    # Armored backpack generator (looks awesome from rear 360° turntable angle!)
    add_box("BackpackMain", (0.74, 0.34, 0.54), (0, 0.34, 0.44), m_dark, parent=torso, bevel=0.016)
    build_wedge_plate("BackpackArmor", (0.58, 0.16, 0.44), (0, 0.52, 0.46), m_olive, parent=torso, taper_top=0.78, bevel=0.015)
    add_box("BackpackVentL", (0.14, 0.06, 0.18), (0.20, 0.59, 0.48), m_dark, parent=torso, bevel=0.005)
    add_box("BackpackVentR", (0.14, 0.06, 0.18), (-0.20, 0.59, 0.48), m_dark, parent=torso, bevel=0.005)
    add_cyl("BackpackThrusterL", 0.068, 0.10, (0.20, 0.56, 0.28), m_steel, parent=torso, rot=(math.radians(78), 0, 0), verts=12)
    add_cyl("BackpackThrusterR", 0.068, 0.10, (-0.20, 0.56, 0.28), m_steel, parent=torso, rot=(math.radians(78), 0, 0), verts=12)
    add_box("BackpackFeedPort", (0.18, 0.22, 0.16), (-0.42, 0.28, 0.30), m_frame, parent=torso, bevel=0.010)
    # Shoulder diagonal rear antenna rail
    add_rod("BackRail", (-0.60, 0.22, 0.96), (-0.30, 0.22, 0.62), 0.022, m_dark, parent=torso, verts=8)

    # Top spinning purple sensor turret dome + fine antennas
    turret = make_empty("SensorTurret", loc=(-0.34, 0.08, 0.80), parent=torso)
    add_cyl("TurretBase", 0.052, 0.056, (0, 0, 0), m_dark, parent=turret, verts=12)
    add_cyl("TurretDome", 0.042, 0.048, (0, 0, 0.048), m_purple, parent=turret, verts=14)

    ant_r = make_empty("AntennaR", loc=(-0.44, 0.18, 0.78), parent=torso)
    add_rod("AntRodR", (0, 0, 0), (-0.11, 0.04, 0.72), 0.005, m_frame, parent=ant_r, verts=6)
    add_cyl("AntStubMid", 0.009, 0.26, (0.04, 0.10, 0.90), m_dark, parent=torso, verts=6)

    # Tucked stealth armored sensor HEAD low inside collar yoke
    head = make_empty("Head", loc=(0, -0.02, 0.77), parent=torso)
    build_wedge_plate("HeadShell", (0.28, 0.30, 0.18), (0, -0.02, 0.04), m_frame, parent=head, taper_top=0.80, bevel=0.014)
    add_box("HeadBrow", (0.24, 0.07, 0.068), (0, -0.155, 0.04), m_dark, parent=head, bevel=0.006)
    add_box("HeadOptic", (0.11, 0.018, 0.015), (0, -0.186, 0.022), m_cyan, parent=head, bevel=0.002)
    add_box("HeadCrest", (0.11, 0.22, 0.052), (0, -0.02, 0.125), m_dark, parent=head, bevel=0.007)

    # Parent rifle diagonally across chest & left thigh BEFORE right arm so hand snaps to grip!
    bpy.context.view_layer.update()
    # Local torso coords: butt above right chest (-0.30, -0.34, 0.68), tip down across left knee (+0.46, -0.26, -0.68)
    rifle, mag_world, grip_world = build_rifle_along(
        butt_pt=(-0.28, -0.34, 0.68),
        tip_pt=(0.48, -0.28, -0.78),
        mats=mats,
        parent=torso,
    )

    # Convert exact world grip point back to torso-local coords
    grip_local = torso.matrix_world.inverted() @ grip_world
    mag_local = torso.matrix_world.inverted() @ mag_world

    # RIGHT ARM: wide flared combat elbow bent sharply onto rifle grip!
    sh_r = make_empty("ShoulderR", loc=(-0.70, 0.0, 0.56), parent=torso)
    add_cyl("ShDrumR", 0.098, 0.18, (0, 0, 0), m_dark, parent=sh_r, rot=(0, math.pi / 2, 0), verts=14)
    build_wedge_plate("PauldronR", (0.34, 0.38, 0.48), (-0.12, 0.0, -0.12), m_olive, parent=sh_r, rot=(0.0, 0.14, 0.0), taper_top=0.72, bevel=0.015)
    add_box("PauldronTrimR", (0.042, 0.18, 0.08), (-0.28, -0.08, -0.06), m_dark, parent=sh_r, bevel=0.005)
    add_box("PauldronLEDR", (0.018, 0.065, 0.020), (-0.298, -0.10, -0.22), m_cyan, parent=sh_r, bevel=0.002)

    elbow_pos_torso = Vector((-0.94, 0.04, 0.02))
    sh_r_pos = Vector(sh_r.location)
    elbow_r_local = elbow_pos_torso - sh_r_pos
    add_beam("UpperArmR", (-0.06, 0.0, -0.08), elbow_r_local, 0.095, 0.115, m_frame, parent=sh_r, bevel=0.008)

    elbow_r = make_empty("ElbowR", loc=elbow_r_local, parent=sh_r)
    add_cyl("ElbowDrumR", 0.074, 0.145, (0, 0, 0), m_dark, parent=elbow_r, rot=(0, math.pi / 2, 0), verts=12)
    hand_target_elbow = grip_local - elbow_pos_torso
    add_beam("ForearmR", (0, 0, 0), hand_target_elbow, 0.088, 0.108, m_dark, parent=elbow_r, bevel=0.008)
    # Subtle brass tactical warning stripe on forearm cuff
    mid_fa = hand_target_elbow * 0.42
    add_box("ForearmWarnR", (0.096, 0.026, 0.032), mid_fa + Vector((0, -0.048, 0)), m_amber, parent=elbow_r, bevel=0.002)
    add_box("HandR", (0.092, 0.10, 0.11), hand_target_elbow, m_dark, parent=elbow_r, bevel=0.008)

    # LEFT ARM: slim dark skeletal arm hanging low & taut beside olive thigh shield!
    sh_l = make_empty("ShoulderL", loc=(0.68, 0.0, 0.56), parent=torso)
    add_cyl("ShDrumL", 0.098, 0.18, (0, 0, 0), m_dark, parent=sh_l, rot=(0, math.pi / 2, 0), verts=14)
    build_wedge_plate("PauldronL", (0.28, 0.36, 0.44), (0.11, 0.0, -0.10), m_olive, parent=sh_l, rot=(0.0, -0.12, 0.0), taper_top=0.72, bevel=0.014)
    add_box("PauldronTrimL", (0.04, 0.18, 0.075), (0.25, -0.08, -0.06), m_dark, parent=sh_l, bevel=0.005)
    add_box("PauldronLEDL", (0.018, 0.065, 0.020), (0.268, -0.10, -0.20), m_cyan, parent=sh_l, bevel=0.002)
    add_rod("UpperArmL", (0.06, 0.0, -0.08), (0.10, 0.02, -0.58), 0.044, m_frame, parent=sh_l, verts=8)
    elbow_l = make_empty("ElbowL", loc=(0.10, 0.02, -0.58), parent=sh_l)
    add_cyl("ElbowDrumL", 0.060, 0.12, (0, 0, 0), m_dark, parent=elbow_l, rot=(0, math.pi / 2, 0), verts=12)
    add_rod("ForearmL", (0, 0, 0), (0.03, -0.04, -0.54), 0.038, m_frame, parent=elbow_l, verts=8)
    add_box("ForearmShieldL", (0.060, 0.115, 0.34), (0.048, -0.02, -0.28), m_dark, parent=elbow_l, bevel=0.007)
    add_box("HandL", (0.078, 0.088, 0.11), (0.03, -0.05, -0.58), m_dark, parent=elbow_l, bevel=0.007)
    for fi in (-0.022, 0.0, 0.022):
        add_box(f"FingerL_{fi:.2f}", (0.016, 0.030, 0.082), (0.03 + fi, -0.065, -0.66), m_steel, parent=elbow_l, bevel=0.003)

    # Iconic sweeping ammo chute in torso-local coords from backpack feed port -> exact tan mag block!
    chute = build_ammo_chute(
        start_pt=(-0.44, 0.28, 0.26),
        end_pt=tuple(mag_local + Vector((-0.02, -0.02, -0.02))),
        mat_belt=m_belt,
        mat_link=m_dark,
        parent=torso,
    )

    return root, pelvis, torso, head, turret, ant_r, sh_l, rifle, chute


def build_studio():
    """Bright glossy-matte light-gray studio infinity floor matching the concept photo."""
    # Bright crisp light-gray infinity floor with subtle glossy foot reflections
    m_floor = make_mat("StudioSweep", (0.81, 0.82, 0.84), metallic=0.0, roughness=0.20)
    bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=18.0, depth=0.1, location=(0, 0, -0.05))
    floor = bpy.context.active_object
    floor.name = "StudioFloor"
    floor.data.materials.append(m_floor)

    world = bpy.data.worlds.new("StudioBrightWorld")
    bpy.context.scene.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes.get("Background")
    bg.inputs["Color"].default_value = (0.83, 0.84, 0.86, 1.0)
    bg.inputs["Strength"].default_value = 0.85

    def add_area(name, loc, target, energy, color, size, size_y=None):
        bpy.ops.object.light_add(type="AREA", location=loc)
        lt = bpy.context.active_object
        lt.name = name
        lt.data.energy = energy
        lt.data.color = color
        lt.data.shape = "RECTANGLE"
        lt.data.size = size
        lt.data.size_y = size_y or size
        direction = Vector(target) - lt.location
        lt.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
        return lt

    # Crisp product studio 3-point lighting with grounded foot contact shadows
    add_area("KeyLeft", (-4.8, -5.2, 6.0), (0.0, 0.0, 1.65), 760.0, (1.0, 0.99, 0.97), 4.0, 3.6)
    add_area("FillRight", (5.6, -4.4, 3.4), (0.0, 0.0, 1.55), 340.0, (0.91, 0.95, 1.0), 5.0, 3.6)
    add_area("RimBack", (0.8, 5.8, 4.8), (0.0, 0.0, 1.85), 560.0, (0.94, 0.97, 1.0), 6.0, 2.8)


def setup_animation(pelvis, torso, head, turret, ant_r, sh_l):
    cam_pivot = make_empty("CameraOrbit", loc=(0, 0, 0))
    # Pull back cleanly so full twin antennas -> grounded clawed feet frame heroically!
    bpy.ops.object.camera_add(location=(0.38, -7.65, 1.72))
    cam = bpy.context.active_object
    cam.name = "HeroCamera"
    cam.data.lens = 52.0
    direction = Vector((-0.02, 0.0, 1.66)) - cam.location
    cam.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
    cam.parent = cam_pivot
    bpy.context.scene.camera = cam

    scene = bpy.context.scene
    scene.frame_start = 1
    scene.frame_end = TOTAL_FRAMES
    scene.render.fps = FPS

    def set_linear(obj):
        if obj.animation_data and obj.animation_data.action:
            for layer in obj.animation_data.action.layers:
                for strip in layer.strips:
                    for bag in strip.channelbags:
                        for fc in bag.fcurves:
                            for kp in fc.keyframe_points:
                                kp.interpolation = "LINEAR"

    # Full 360° seamless turntable orbit (starts & ends on crisp front 3/4 hero shot)
    cam_pivot.rotation_euler = (0, 0, 0)
    cam_pivot.keyframe_insert("rotation_euler", frame=1)
    cam_pivot.rotation_euler = (0, 0, 2.0 * math.pi)
    cam_pivot.keyframe_insert("rotation_euler", frame=TOTAL_FRAMES + 1)
    set_linear(cam_pivot)

    # Alive combat idle motion — rifle, arms & ammo chute stay locked to Torso!
    base_torso_z = torso.location.z
    base_pelvis_z = pelvis.location.z
    for fr in range(1, TOTAL_FRAMES + 2, 6):
        ph = ((fr - 1) / TOTAL_FRAMES) * 2.0 * math.pi * 2.0
        # Subtle breathing piston rise & combat lean
        torso.location.z = base_torso_z + math.sin(ph) * 0.024
        torso.rotation_euler.x = math.cos(ph) * 0.020
        torso.rotation_euler.z = math.sin(ph * 0.5) * math.radians(3.5)
        torso.keyframe_insert("location", frame=fr)
        torso.keyframe_insert("rotation_euler", frame=fr)

        # Tiny grounded weight shift (feet remain anchored on studio floor!)
        pelvis.location.z = base_pelvis_z + math.sin(ph) * 0.008
        pelvis.keyframe_insert("location", frame=fr)

        # Tactical head target scan
        head.rotation_euler.z = math.sin(ph * 0.5) * math.radians(20)
        head.keyframe_insert("rotation_euler", frame=fr)

        # Left relaxed skeletal arm inertia sway
        sh_l.rotation_euler.x = math.sin(ph + 0.6) * math.radians(6)
        sh_l.keyframe_insert("rotation_euler", frame=fr)

        # Antenna flex vibration
        ant_r.rotation_euler.x = math.sin(ph * 2.0) * math.radians(3.2)
        ant_r.keyframe_insert("rotation_euler", frame=fr)

    # Spinning purple shoulder sensor turret dome
    turret.rotation_euler = (0, 0, 0)
    turret.keyframe_insert("rotation_euler", frame=1)
    turret.rotation_euler = (0, 0, 2.0 * math.pi)
    turret.keyframe_insert("rotation_euler", frame=TOTAL_FRAMES + 1)
    set_linear(turret)


def configure_cycles():
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = SAMPLES
    scene.cycles.use_adaptive_sampling = True
    scene.cycles.adaptive_threshold = 0.045
    scene.cycles.use_denoising = True
    scene.cycles.denoiser = "OPENIMAGEDENOISE"
    scene.cycles.max_bounces = 4
    scene.cycles.diffuse_bounces = 2
    scene.cycles.glossy_bounces = 2
    scene.render.resolution_x = RES_X
    scene.render.resolution_y = RES_Y
    scene.render.resolution_percentage = 100
    scene.render.use_persistent_data = True
    scene.render.image_settings.file_format = "PNG"
    scene.view_settings.view_transform = "AgX" if "AgX" in [i.identifier for i in scene.view_settings.bl_rna.properties["view_transform"].enum_items] else "Filmic"


def mesh_stats():
    verts = faces = 0
    for obj in bpy.data.objects:
        if obj.type == "MESH" and obj.name != "StudioFloor":
            verts += len(obj.data.vertices)
            faces += len(obj.data.polygons)
    return verts, faces


def encode_mp4():
    import imageio_ffmpeg
    ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
    out_mp4 = OUT_DIR / "tactical_mecha.mp4"
    subprocess.run([
        ffmpeg, "-y",
        "-framerate", str(FPS),
        "-i", str(FRAMES_DIR / "frame_%04d.png"),
        "-c:v", "libx264",
        "-preset", "slow",
        "-crf", "21",
        "-pix_fmt", "yuv420p",
        "-movflags", "+faststart",
        str(out_mp4),
    ], check=True)
    return out_mp4


def main():
    clear_scene()
    _, pelvis, torso, head, turret, ant_r, sh_l, _, _ = build_mecha()
    build_studio()
    setup_animation(pelvis, torso, head, turret, ant_r, sh_l)
    configure_cycles()

    verts, faces = mesh_stats()
    print(f"MECHA_STATS verts={verts} faces={faces}")

    blend_path = OUT_DIR / "tactical_mecha.blend"
    bpy.ops.wm.save_as_mainfile(filepath=str(blend_path))
    print(f"SAVED_BLEND {blend_path}")

    scene = bpy.context.scene
    if RENDER_MODE == "preview":
        scene.frame_set(1)
        poster = OUT_DIR / "poster.png"
        scene.render.filepath = str(poster)
        bpy.ops.render.render(write_still=True)
        print(f"SAVED_POSTER {poster}")
        return

    for old in FRAMES_DIR.glob("frame_*.png"):
        old.unlink()
    scene.render.filepath = str(FRAMES_DIR / "frame_")
    bpy.ops.render.render(animation=True)
    shutil.copy2(FRAMES_DIR / "frame_0001.png", OUT_DIR / "poster.png")
    out_mp4 = encode_mp4()
    print(f"SAVED_MP4 {out_mp4} bytes={out_mp4.stat().st_size}")


if __name__ == "__main__":
    main()
