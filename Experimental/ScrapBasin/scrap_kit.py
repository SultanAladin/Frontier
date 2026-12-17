"""====================================================================================================================================
                                                         SCRAP_KIT.PY
====================================================================================================================================
🧩 Geometry kit for the second Scrap Basin batch: real corrugation, framing, and shack dressing.

The first batch skinned walls with sinusoidal strips of near-zero depth, so every facade rendered as
a flat painted card.  Here a sheet is a closed prism whose cross-section is the true trapezoid
corrugation (land, slope, groove, slope, land) with thickness, so the ribs catch light at 20 degrees
and the cut edge reads as a metal edge rather than a plane ending.

Contents
    sheet_panel          one corrugated panel, dented and bowed per seed
    sheet_wall           a wall line cut around openings and skinned in overlapping bays
    sheet_roof           single-slope roof, lapped runs, ridge cap, fascia
    frame_post/beam      square-section structural timber and steel
    railing/ladder/stair scaffold-grade circulation
    cable_run            catenary wires and bundled services
    cloth_panel          hanging laundry with fold and sag
    props                drum, tyre, pallet, crate, spool, tank, dish, AC unit, bulb, neon text
"""

from __future__ import annotations

import math
import random

import bmesh
import bpy
from mathutils import Euler, Matrix, Vector

# -----------------------------------------------------------------------------------------------------------------------
#                                                    MESH PLUMBING
# -----------------------------------------------------------------------------------------------------------------------


def finish(name: str, bm: bmesh.types.BMesh, material, root: bpy.types.Object | None,
           smooth: bool = False, recalc: bool = True) -> bpy.types.Object:
    # 📝 Every solid in this kit is stitched by hand, so face winding is corrected once here rather
    # than trusted per builder. Open surfaces (cloth, tarp, panes) opt out.
    if recalc:
        bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
    mesh = bpy.data.meshes.new(name)
    bm.normal_update()
    bm.to_mesh(mesh)
    bm.free()
    if smooth:
        for polygon in mesh.polygons:
            polygon.use_smooth = True
    if material is not None:
        mesh.materials.append(material)
    obj = bpy.data.objects.new(name, mesh)
    (root.users_collection[0] if root else bpy.context.scene.collection).objects.link(obj)
    if root is not None:
        obj.parent = root
    return obj


def empty(name: str) -> bpy.types.Object:
    node = bpy.data.objects.new(name, None)
    node.empty_display_type = "PLAIN_AXES"
    node.empty_display_size = 0.5
    bpy.context.scene.collection.objects.link(node)
    return node


def _uv_face(bm, verts, uvs):
    face = bm.faces.new(verts)
    layer = bm.loops.layers.uv.verify()
    for loop, coordinate in zip(face.loops, uvs):
        loop[layer].uv = coordinate
    return face


# -----------------------------------------------------------------------------------------------------------------------
#                                                    CORRUGATION
# -----------------------------------------------------------------------------------------------------------------------


def corrugation_section(width: float, pitch: float, depth: float, jitter: float,
                        rng: random.Random) -> list[tuple[float, float]]:
    """Trapezoid rib profile across the sheet: land, slope, groove, slope, land."""
    land = pitch * 0.22
    slope = pitch * 0.16
    groove = pitch - land * 2.0 - slope * 2.0
    points: list[tuple[float, float]] = []
    x = -width * 0.5
    while x < width * 0.5 - 1e-6:
        for offset, drop in ((0.0, 0.0), (land, 0.0), (land + slope, -depth),
                             (land + slope + groove, -depth), (land + 2.0 * slope + groove, 0.0),
                             (pitch, 0.0)):
            px = min(x + offset, width * 0.5)
            wobble = (rng.random() - 0.5) * jitter
            points.append((px, drop + wobble))
        x += pitch
    points.sort()
    trimmed: list[tuple[float, float]] = []
    for point in points:
        if not trimmed or point[0] - trimmed[-1][0] > 1e-4:
            trimmed.append(point)
    if trimmed[0][0] > -width * 0.5:
        trimmed.insert(0, (-width * 0.5, 0.0))
    return trimmed


def sheet_panel(name: str, width: float, height: float, material, root,
                loc=(0.0, 0.0, 0.0), yaw: float = 0.0, pitch: float = 0.295, depth: float = 0.030,
                thickness: float = 0.0016, seed: int = 0, dent: float = 1.0,
                mirror_uv: bool = False, tilt: float = 0.0) -> bpy.types.Object:
    """One closed corrugated panel. Local X spans width, Z spans height, +Y is the outward face."""
    rng = random.Random(seed)
    section = corrugation_section(width, pitch, depth, depth * 0.08, rng)
    amount = max(4, int(len(section) * 1.0))
    # 📝 The section is resampled so dents bend the plate itself rather than only its rim.
    bm = bmesh.new()
    front_bottom, front_top, back_bottom, back_top = [], [], [], []
    bow = 0.006 * dent
    for index, (x, y) in enumerate(section):
        wave = (1.0 - (2.0 * index / max(1, len(section) - 1) - 1.0) ** 2)
        dents = dent * (0.0016 * math.sin(x * 9.1 + seed) + 0.0011 * math.sin(x * 3.3 - seed * 0.7))
        dents += dent * (0.0022 * math.sin(x * 2.1 + seed * 1.7) - 0.0014 * math.sin(x * 5.6))
        for level, bucket_front, bucket_back in ((0.0, front_bottom, back_bottom),
                                                 (height, front_top, back_top)):
            sag = bow * wave * math.sin(math.pi * level / max(height, 1e-5))
            edge_curl = 0.004 * dent * math.sin(x * 1.7 + seed) * (level / max(height, 1e-5))
            y_off = y + dents + sag + edge_curl
            bucket_front.append(bm.verts.new((x, y_off, level)))
            bucket_back.append(bm.verts.new((x, y_off - thickness, level)))

    uv_layer = bm.loops.layers.uv.verify()
    span = max(1e-6, width)
    count = len(section) - 1
    for index in range(count):
        u0 = index / count
        u1 = (index + 1) / count
        if mirror_uv:
            u0, u1 = 1.0 - u0, 1.0 - u1
        face = bm.faces.new((front_bottom[index], front_bottom[index + 1],
                             front_top[index + 1], front_top[index]))
        for loop, coordinate in zip(face.loops, ((u0, 0), (u1, 0), (u1, 1), (u0, 1))):
            loop[uv_layer].uv = coordinate
        face = bm.faces.new((back_bottom[index + 1], back_bottom[index],
                             back_top[index], back_top[index + 1]))
        for loop, coordinate in zip(face.loops, ((u1, 0), (u0, 0), (u0, 1), (u1, 1))):
            loop[uv_layer].uv = coordinate
        face = bm.faces.new((front_top[index], front_top[index + 1],
                             back_top[index + 1], back_top[index]))
        for loop, coordinate in zip(face.loops, ((u0, 1), (u1, 1), (u1, 1), (u0, 1))):
            loop[uv_layer].uv = coordinate
        face = bm.faces.new((front_bottom[index + 1], front_bottom[index],
                             back_bottom[index], back_bottom[index + 1]))
        for loop, coordinate in zip(face.loops, ((u1, 0), (u0, 0), (u0, 0), (u1, 0))):
            loop[uv_layer].uv = coordinate
    bm.faces.new((front_bottom[0], front_top[0], back_top[0], back_bottom[0]))
    bm.faces.new((back_bottom[-1], back_top[-1], front_top[-1], front_bottom[-1]))
    _ = span
    obj = finish(name, bm, material, root)
    obj.location = loc
    obj.rotation_euler = Euler((tilt, 0.0, yaw), "XYZ")
    return obj


def flat_panel(name: str, width: float, height: float, material, root, loc=(0.0, 0.0, 0.0),
               yaw: float = 0.0, tilt: float = 0.0, thickness: float = 0.004,
               sag: float = 0.0, seed: int = 0, rows: int = 3) -> bpy.types.Object:
    """Board, tarp or polythene sheet: a subdivided plate with optional sag and creases."""
    rng = random.Random(seed)
    bm = bmesh.new()
    columns = 8
    grid = []
    for row in range(rows + 1):
        line = []
        for column in range(columns + 1):
            u = column / columns
            v = row / rows
            x = (u - 0.5) * width
            z = v * height
            y = sag * math.sin(math.pi * u) * math.sin(math.pi * v) * -1.0
            y += 0.006 * math.sin(u * 5.3 + seed) * math.sin(v * 3.1) * (1.0 if sag == 0.0 else 0.4)
            line.append(bm.verts.new((x, y, z)))
        grid.append(line)
    uv_layer = bm.loops.layers.uv.verify()
    for row in range(rows):
        for column in range(columns):
            face = bm.faces.new((grid[row][column], grid[row][column + 1],
                                 grid[row + 1][column + 1], grid[row + 1][column]))
            for loop, coordinate in zip(face.loops, ((column / columns, row / rows),
                                                     ((column + 1) / columns, row / rows),
                                                     ((column + 1) / columns, (row + 1) / rows),
                                                     (column / columns, (row + 1) / rows))):
                loop[uv_layer].uv = coordinate
    _ = rng
    obj = finish(name, bm, material, root, recalc=False)
    obj.location = loc
    obj.rotation_euler = Euler((tilt, 0.0, yaw), "XYZ")
    return obj


# -----------------------------------------------------------------------------------------------------------------------
def canopy_sheet(name: str, x0: float, x1: float, y0: float, y1: float, z: float, material,
                 root, sag: float = 0.18, pitch: float = 0.0, seed: int = 0,
                 columns: int = 10, rows: int = 8, droop: float = 0.10) -> bpy.types.Object:
    """A sheet in plan: tarp canopy, awning or lean-to roof.

    Built in world X/Y so the caller never reasons about a plate's local Z mapping.  ``pitch`` lifts the
    far edge, the middle sags, and the unsupported edges droop.
    """
    bm = bmesh.new()
    grid = []
    for row in range(rows + 1):
        line = []
        for column in range(columns + 1):
            u = column / columns
            v = row / rows
            x = x0 + (x1 - x0) * u
            y = y0 + (y1 - y0) * v
            centre_x = 1.0 - abs(2.0 * u - 1.0)
            centre_y = 1.0 - abs(2.0 * v - 1.0)
            fold = droop * (1.0 - centre_x * centre_y)
            wrinkle = 0.008 * math.sin(u * 9.0 + seed) * math.sin(v * 7.0)
            height = z + sag * (centre_x * centre_y) - sag - fold + pitch * v + wrinkle
            line.append(bm.verts.new((x, y, height)))
        grid.append(line)
    uv_layer = bm.loops.layers.uv.verify()
    for row in range(rows):
        for column in range(columns):
            face = bm.faces.new((grid[row][column], grid[row][column + 1],
                                 grid[row + 1][column + 1], grid[row + 1][column]))
            for loop, coordinate in zip(face.loops, ((column / columns, row / rows),
                                                     ((column + 1) / columns, row / rows),
                                                     ((column + 1) / columns, (row + 1) / rows),
                                                     (column / columns, (row + 1) / rows))):
                loop[uv_layer].uv = coordinate
    return finish(name, bm, material, root, recalc=False)



#                                                      SOLIDS
# -----------------------------------------------------------------------------------------------------------------------


def box(name: str, size, material, root, loc=(0.0, 0.0, 0.0), rot=(0.0, 0.0, 0.0),
        bevel: float = 0.0) -> bpy.types.Object:
    bm = bmesh.new()
    matrix = Matrix.Translation(loc) @ Euler(rot, "XYZ").to_matrix().to_4x4() @ \
             Matrix.Diagonal(Vector((*size, 1.0)))
    bmesh.ops.create_cube(bm, size=1.0, matrix=matrix)
    if bevel > 0.0:
        bmesh.ops.bevel(bm, geom=list(bm.verts) + list(bm.edges) + list(bm.faces),
                        offset=bevel, segments=1, affect="EDGES", clamp_overlap=True)
    obj = finish(name, bm, material, root)
    return obj


def cylinder(name: str, radius: float, height: float, material, root, loc=(0.0, 0.0, 0.0),
             rot=(0.0, 0.0, 0.0), segments: int = 20, radius_top: float | None = None,
             cap: bool = True) -> bpy.types.Object:
    bm = bmesh.new()
    matrix = Matrix.Translation(loc) @ Euler(rot, "XYZ").to_matrix().to_4x4()
    bmesh.ops.create_cone(bm, cap_ends=cap, cap_tris=False, segments=segments,
                          radius1=radius, radius2=radius if radius_top is None else radius_top,
                          depth=height, matrix=matrix)
    smooth = [face for face in bm.faces if abs(face.normal.z) < 0.8]
    obj = finish(name, bm, material, root)
    for polygon in obj.data.polygons:
        polygon.use_smooth = True
    _ = smooth
    return obj


def torus_ring(name: str, major: float, minor: float, material, root, loc=(0.0, 0.0, 0.0),
               rot=(0.0, 0.0, 0.0), major_segments: int = 28, minor_segments: int = 10):
    bm = bmesh.new()
    ring = []
    for index in range(major_segments):
        angle = 2.0 * math.pi * index / major_segments
        centre = Vector((math.cos(angle) * major, math.sin(angle) * major, 0.0))
        row = []
        for sub in range(minor_segments):
            sub_angle = 2.0 * math.pi * sub / minor_segments
            offset = Vector((math.cos(sub_angle) * minor * math.cos(angle),
                             math.cos(sub_angle) * minor * math.sin(angle),
                             math.sin(sub_angle) * minor))
            row.append(bm.verts.new(centre + offset))
        ring.append(row)
    for index in range(major_segments):
        nxt = (index + 1) % major_segments
        for sub in range(minor_segments):
            sub_next = (sub + 1) % minor_segments
            bm.faces.new((ring[index][sub], ring[index][sub_next],
                          ring[nxt][sub_next], ring[nxt][sub]))
    obj = finish(name, bm, material, root, smooth=True)
    obj.location = loc
    obj.rotation_euler = Euler(rot, "XYZ")
    return obj


def sphere(name: str, radius: float, material, root, loc=(0.0, 0.0, 0.0), segments: int = 16):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=segments, v_segments=segments // 2, radius=radius)
    obj = finish(name, bm, material, root, smooth=True)
    obj.location = loc
    return obj


# -----------------------------------------------------------------------------------------------------------------------
#                                                    WALL ASSEMBLY
# -----------------------------------------------------------------------------------------------------------------------


def _subtract_opening(spans, opening):
    """Remove ``opening`` from a list of solid ``(z0, z1)`` spans in wall-local u."""
    u0, u1, z0, z1 = opening
    result = []
    for (a0, a1, s0, s1) in spans:
        if u1 <= a0 or u0 >= a1 or z1 <= s0 or z0 >= s1:
            result.append((a0, a1, s0, s1))
            continue
        if u0 > a0:
            result.append((a0, u0, s0, s1))
        if u1 < a1:
            result.append((u1, a1, s0, s1))
        strip0, strip1 = max(s0, z0), min(s1, z1)
        if strip0 > s0:
            result.append((max(a0, u0), min(a1, u1), s0, strip0))
        if strip1 < s1:
            result.append((max(a0, u0), min(a1, u1), strip1, s1))
    return result


def sheet_wall(root, name: str, start: Vector, end: Vector, base_z: float, height: float,
               materials: list, rng: random.Random, openings=(), bay: float = 1.22,
               course: float = 1.35, depth: float = 0.030, pitch: float = 0.295,
               framing: bool = True, seed_base: int = 0, tilt: float = 0.0) -> list:
    """Skin a wall line in overlapping corrugated bays, cut around doors and windows."""
    direction = end - start
    length = direction.length
    if length < 0.05:
        return []
    yaw = math.atan2(direction.y, direction.x)
    normal = Vector((-math.sin(yaw), math.cos(yaw), 0.0))
    spans = [(0.0, length, 0.0, height)]
    for opening in openings:
        spans = _subtract_opening(spans, opening)

    created = []
    for (u0, u1, z0, z1) in spans:
        if u1 - u0 < 0.06 or z1 - z0 < 0.06:
            continue
        bays = max(1, int(round((u1 - u0) / bay)))
        courses = max(1, int(math.ceil((z1 - z0) / course)))
        bay_width = (u1 - u0) / bays
        course_height = (z1 - z0) / courses
        for row in range(courses):
            for column in range(bays):
                local_u = u0 + (column + 0.5) * bay_width
                panel_z = z0 + row * course_height
                # 📝 Lapped bays: odd panels sit proud of their neighbours, which is what gives the
                # facade a stepped shadow line instead of a single flat skin.
                offset = 0.0 if (column + row) % 2 == 0 else 0.012
                centre = start + direction.normalized() * local_u + normal * offset
                material = rng.choice(materials)
                panel = sheet_panel(
                    f"{name}_{row}_{column}", bay_width + 0.055, course_height + 0.045, material, root,
                    loc=(centre.x, centre.y, base_z + panel_z), yaw=yaw, pitch=pitch, depth=depth,
                    seed=seed_base + row * 97 + column * 31 + int(u0 * 13),
                    dent=1.0 + 0.35 * rng.random(), mirror_uv=rng.random() < 0.5, tilt=tilt)
                created.append(panel)
    if framing:
        framing_pieces(root, name, start, end, base_z, height, openings, rng)
    return created


def framing_pieces(root, name: str, start: Vector, end: Vector, base_z: float, height: float,
                   openings, rng: random.Random) -> None:
    """Steel studs and rails behind the skin, visible at every opening."""
    direction = end - start
    length = direction.length
    yaw = math.atan2(direction.y, direction.x)
    normal = Vector((-math.sin(yaw), math.cos(yaw), 0.0))
    ledger = bpy.data.materials.get("ScrapSteel_Frame")
    count = max(2, int(round(length / 1.2)) + 1)
    for index in range(count):
        u = length * index / (count - 1)
        centre = start + direction.normalized() * u - normal * 0.055
        box(f"{name}_Stud_{index}", (0.055, 0.11, height), ledger, root,
            loc=(centre.x, centre.y, base_z + height * 0.5), rot=(0.0, 0.0, yaw))
    for level, z in ((0, base_z + 0.04), (1, base_z + height - 0.05)):
        centre = start + direction * 0.5 - normal * 0.055
        box(f"{name}_Rail_{level}", (length, 0.10, 0.075), ledger, root,
            loc=(centre.x, centre.y, z), rot=(0.0, 0.0, yaw))
    _ = openings, rng


def opening_dressing(root, name: str, start: Vector, end: Vector, base_z: float, opening,
                     rng: random.Random, glass=None, shutter=None) -> None:
    """Reveal, frame, glazing and a shutter or curtain for one wall opening."""
    u0, u1, z0, z1 = opening
    direction = end - start
    yaw = math.atan2(direction.y, direction.x)
    width = u1 - u0
    height = z1 - z0
    centre = start + direction.normalized() * ((u0 + u1) * 0.5)
    import scrap_ledger
    ops = scrap_ledger.operators()
    timber = shutter if shutter is not None else ops["timber"]
    for side, offset in (("L", (u0 + 0.035)), ("R", (u1 - 0.035))):
        point = start + direction.normalized() * offset
        box(f"{name}_Jamb{side}", (0.07, 0.16, height + 0.09), timber, root,
            loc=(point.x, point.y, base_z + (z0 + z1) * 0.5), rot=(0.0, 0.0, yaw))
    for level, z in (("Sill", z0), ("Head", z1)):
        point = start + direction.normalized() * ((u0 + u1) * 0.5)
        box(f"{name}_{level}", (width + 0.14, 0.17, 0.065), timber, root,
            loc=(point.x, point.y, base_z + z), rot=(0.0, 0.0, yaw))
    if glass is not None:
        pane = flat_panel(f"{name}_Pane", width - 0.05, height - 0.05, glass, root,
                          loc=(centre.x, centre.y - 0.055, base_z + z0 + 0.03), yaw=yaw, rows=1)
        pane.rotation_euler = Euler((0.0, 0.0, yaw), "XYZ")
    if rng.random() < 0.45:
        # Sagging curtain or a board over part of the opening.
        flat_panel(f"{name}_Cover", width * 0.6, height * 0.85,
                   rng.choice([ops["tarp_pale"], ops["plywood"], ops["tarp_olive"]]),
                   root, loc=(centre.x, centre.y + 0.09, base_z + z0 + 0.02), yaw=yaw,
                   tilt=0.0, sag=0.05, seed=int(rng.random() * 999), rows=4)


# -----------------------------------------------------------------------------------------------------------------------
#                                                       ROOF
# -----------------------------------------------------------------------------------------------------------------------


def sheet_roof(root, name: str, x0: float, x1: float, y0: float, y1: float, z_eave: float,
               rise: float, materials: list, rng: random.Random, overhang: float = 0.35,
               sag: float = 0.05) -> None:
    """Single-slope roof: rafters, lapped corrugated runs, drip fascia, ridge cap, sag.

    The panel's local Z is the downhill run, so the slope is applied as ``90 degrees + pitch`` about
    X and the panel hangs off the ridge line.  ``y1`` is the high side by definition.
    """
    import scrap_ledger
    ops = scrap_ledger.operators()
    if y0 > y1:
        y0, y1 = y1, y0
    width = x1 - x0
    run = y1 - y0
    pitch = math.atan2(rise, run)
    slant = math.hypot(run, rise)
    bays = max(1, int(round(width / 1.25)))
    bay_width = width / bays
    ridge_z = z_eave + rise
    for column in range(bays):
        centre_x = x0 + (column + 0.5) * bay_width
        panel = sheet_panel(f"{name}_Run_{column}", bay_width + 0.075, slant + 0.05,
                            rng.choice(materials), root, pitch=0.295, depth=0.026,
                            seed=700 + column * 17 + int(abs(x0)), dent=1.2)
        panel.rotation_euler = Euler((math.pi * 0.5 + pitch, 0.0, 0.0), "XYZ")
        panel.location = (centre_x, y1 + overhang * 0.5, ridge_z - 0.01)
        for vertex in panel.data.vertices:
            drop = sag * math.sin(math.pi * min(1.0, vertex.co.z / max(slant, 0.01)))
            vertex.co.y -= drop
        panel.data.update()
    for index in range(max(2, int(width / 1.5)) + 1):
        x = x0 + width * index / max(1, int(width / 1.5))
        box(f"{name}_Rafter_{index}", (0.075, slant, 0.13), ops["timber_pale"], root,
            loc=(x, (y0 + y1) * 0.5, z_eave + rise * 0.5 - 0.085),
            rot=(pitch, 0.0, 0.0))
    box(f"{name}_Fascia", (width + overhang * 2.0, 0.05, 0.24), ops["reclaimed"], root,
        loc=((x0 + x1) * 0.5, y0 - overhang * 0.45, z_eave + 0.05))
    box(f"{name}_RidgeCap", (width + overhang * 2.0, 0.44, 0.045), ops["galvanised"], root,
        loc=((x0 + x1) * 0.5, y1 + 0.06, ridge_z + 0.06), rot=(math.radians(-10), 0.0, 0.0))


def cable_run(root, name: str, start, end, radius: float, material, sag: float = 0.4,
              segments: int = 14) -> None:
    a, b = Vector(start), Vector(end)
    points = []
    for index in range(segments + 1):
        t = index / segments
        point = a.lerp(b, t)
        point.z -= sag * math.sin(math.pi * t)
        points.append(point)
    tube_along(root, name, points, radius, material)


def tube_along(root, name: str, points, radius: float, material, sides: int = 6) -> None:
    if len(points) < 2:
        return
    bm = bmesh.new()
    rings = []
    up = Vector((0.0, 0.0, 1.0))
    for index, point in enumerate(points):
        if index == 0:
            tangent = (Vector(points[1]) - Vector(points[0]))
        elif index == len(points) - 1:
            tangent = (Vector(points[-1]) - Vector(points[-2]))
        else:
            tangent = (Vector(points[index + 1]) - Vector(points[index - 1]))
        tangent.normalize()
        reference = up if abs(tangent.dot(up)) < 0.95 else Vector((1.0, 0.0, 0.0))
        side = tangent.cross(reference).normalized()
        other = side.cross(tangent).normalized()
        ring = []
        for step in range(sides):
            angle = 2.0 * math.pi * step / sides
            offset = side * (math.cos(angle) * radius) + other * (math.sin(angle) * radius)
            ring.append(bm.verts.new(Vector(point) + offset))
        rings.append(ring)
    for index in range(len(rings) - 1):
        for step in range(sides):
            nxt = (step + 1) % sides
            bm.faces.new((rings[index][step], rings[index][nxt],
                          rings[index + 1][nxt], rings[index + 1][step]))
    bm.faces.new(tuple(reversed(rings[0])))
    bm.faces.new(tuple(rings[-1]))
    finish(name, bm, material, root, smooth=True)


def railing(root, name: str, start: Vector, end: Vector, base_z: float, height: float = 1.02,
            materials=None, rng: random.Random | None = None) -> None:
    import scrap_ledger
    ops = scrap_ledger.operators()
    steel = materials or ops["steel_rust"]
    direction = end - start
    length = direction.length
    yaw = math.atan2(direction.y, direction.x)
    for level, z in (("Top", height), ("Mid", height * 0.55)):
        centre = start + direction * 0.5
        box(f"{name}_{level}", (length, 0.045, 0.045), steel, root,
            loc=(centre.x, centre.y, base_z + z), rot=(0.0, 0.0, yaw))
    posts = max(2, int(round(length / 1.15)) + 1)
    for index in range(posts):
        point = start + direction * (index / (posts - 1))
        box(f"{name}_Post_{index}", (0.055, 0.055, height), steel, root,
            loc=(point.x, point.y, base_z + height * 0.5), rot=(0.0, 0.0, yaw))
    if rng is not None and rng.random() < 0.5:
        # One bay has lost its infill and been patched with sheet or rope.
        anchor = start + direction * 0.35
        sheet_panel(f"{name}_Patch", length * 0.3, height * 0.4, ops["galvanised"], root,
                    loc=(anchor.x, anchor.y, base_z + 0.25), yaw=yaw,
                    pitch=0.14, depth=0.012, seed=int(rng.random() * 900))


def ladder(root, name: str, base: Vector, height: float, material=None, rng=None,
           lean: float = 0.16) -> None:
    import scrap_ledger
    ops = scrap_ledger.operators()
    material = material or ops["steel_rust"]
    top = Vector((base.x + lean, base.y, base.z + height))
    for side in (-0.22, 0.22):
        offset = Vector((-math.sin(0.0) * side, side, 0.0))
        tube_along(root, f"{name}_Stile_{side}", [base + offset, top + offset], 0.035, material)
    steps = int(height / 0.32)
    for index in range(1, steps + 1):
        t = index / (steps + 1)
        point = base.lerp(top, t)
        box(f"{name}_Rung_{index}", (0.5, 0.035, 0.035), material, root, loc=(point.x, point.y, point.z))
    _ = rng


def stair(root, name: str, base: Vector, height: float, run: float, yaw: float = 0.0,
          width: float = 1.05, materials=None) -> None:
    import scrap_ledger
    ops = scrap_ledger.operators()
    steel = ops["steel_rust"]
    treads = max(3, int(height / 0.19))
    direction = Vector((math.cos(yaw), math.sin(yaw), 0.0))
    for index in range(treads):
        t = (index + 0.5) / treads
        point = base + direction * (run * t) + Vector((0.0, 0.0, height * t))
        box(f"{name}_Tread_{index}", (0.30, width, 0.045), ops["galvanised"], root,
            loc=(point.x, point.y, point.z), rot=(0.0, 0.0, yaw))
    start = base + Vector((0.0, 0.0, 0.02))
    finish_point = base + direction * run + Vector((0.0, 0.0, height))
    for side in (-1.0, 1.0):
        offset = Vector((-math.sin(yaw), math.cos(yaw), 0.0)) * (width * 0.5 * side)
        tube_along(root, f"{name}_Stringer_{side}", [start + offset, finish_point + offset],
                   0.045, steel)
    # Handrail follows the stringer instead of spanning base-to-top as a diagonal fin.
    for side in (-1.0, 1.0):
        offset = Vector((-math.sin(yaw), math.cos(yaw), 0.0)) * (width * 0.5 * side)
        low = base + offset + Vector((0.0, 0.0, 0.92))
        high = finish_point + offset + Vector((0.0, 0.0, 0.98))
        tube_along(root, f"{name}_Handrail_{side}", [low, high], 0.028, steel)


# -----------------------------------------------------------------------------------------------------------------------
#                                                      DRESSING
# -----------------------------------------------------------------------------------------------------------------------


def cloth_panel(root, name: str, loc, size, material, rng: random.Random, yaw: float = 0.0,
                folds: int = 4) -> None:
    """A hanging garment or towel: fixed top edge, folds and a little sway."""
    width, height = size
    bm = bmesh.new()
    columns, rows = 18, 10
    grid = []
    for row in range(rows + 1):
        line = []
        for column in range(columns + 1):
            u = column / columns
            v = row / rows
            fold = 0.035 * math.sin(u * math.pi * folds + rng.random() * 2.0) * v
            sway = 0.025 * math.sin(v * 2.4 + u * 3.0)
            line.append(bm.verts.new(((u - 0.5) * width, fold + sway, -v * height)))
        grid.append(line)
    uv_layer = bm.loops.layers.uv.verify()
    for row in range(rows):
        for column in range(columns):
            face = bm.faces.new((grid[row][column], grid[row][column + 1],
                                 grid[row + 1][column + 1], grid[row + 1][column]))
            for loop, coordinate in zip(face.loops, ((column / columns, row / rows),
                                                     ((column + 1) / columns, row / rows),
                                                     ((column + 1) / columns, (row + 1) / rows),
                                                     (column / columns, (row + 1) / rows))):
                loop[uv_layer].uv = coordinate
    obj = finish(name, bm, material, root, smooth=True, recalc=False)
    obj.location = loc
    obj.rotation_euler = Euler((0.0, 0.0, yaw), "XYZ")


def laundry_line(root, name: str, start, end, sag: float, cloth_materials, rng: random.Random,
                 count: int = 5) -> None:
    import scrap_ledger
    ops = scrap_ledger.operators()
    cable_run(root, f"{name}_Line", start, end, 0.008, ops["rope"], sag=sag, segments=12)
    a, b = Vector(start), Vector(end)
    for index in range(count):
        t = (index + 0.7) / (count + 0.6)
        point = a.lerp(b, t)
        point.z -= sag * math.sin(math.pi * t) + 0.02
        size = (rng.uniform(0.3, 0.62), rng.uniform(0.4, 0.85))
        cloth_panel(root, f"{name}_Cloth_{index}", point, size, rng.choice(cloth_materials),
                    rng, yaw=rng.uniform(-0.15, 0.15), folds=rng.randint(3, 6))


def drum(root, name: str, loc, material, rng: random.Random, radius: float = 0.29,
         height: float = 0.88, tipped: bool = False) -> None:
    import scrap_ledger
    ops = scrap_ledger.operators()
    rot = (math.pi * 0.5, 0.0, rng.uniform(0.0, 3.14)) if tipped else (0.0, 0.0, rng.uniform(0.0, 3.0))
    cylinder(name, radius, height, material, root, loc=loc, rot=rot, segments=22)
    for level in (-height * 0.3, height * 0.3):
        ring_loc = Vector(loc)
        if tipped:
            ring_loc = ring_loc + Vector((0.0, 0.0, 0.0))
        torus_ring(f"{name}_Roll_{int(level * 100)}", radius + 0.012, 0.016, ops["steel_rust"], root,
                   loc=(ring_loc.x, ring_loc.y, ring_loc.z + level) if not tipped else ring_loc,
                   rot=(0.0, 0.0, 0.0))


def tyre(root, name: str, loc, rng: random.Random, radius: float = 0.34) -> None:
    import scrap_ledger
    ops = scrap_ledger.operators()
    angle = rng.uniform(0.0, 1.4)
    torus_ring(name, radius, 0.115, ops["rubber"], root, loc=loc,
               rot=(math.pi * 0.5 + angle * 0.3, angle * 0.4, rng.uniform(0.0, 3.0)), minor_segments=8)


def pallet(root, name: str, loc, rng: random.Random, yaw: float = 0.0) -> None:
    import scrap_ledger
    ops = scrap_ledger.operators()
    for index in range(5):
        box(f"{name}_Deck_{index}", (1.16, 0.115, 0.022), ops["timber_pale"], root,
            loc=(loc[0], loc[1] + (index - 2) * 0.235, loc[2] + 0.13), rot=(0.0, 0.0, yaw))
    for index in range(3):
        box(f"{name}_Bear_{index}", (1.16, 0.09, 0.075), ops["timber"], root,
            loc=(loc[0], loc[1] + (index - 1) * 0.46, loc[2] + 0.08), rot=(0.0, 0.0, yaw))
    _ = rng


def crate(root, name: str, loc, size, material, rng: random.Random, yaw: float = 0.0) -> None:
    import scrap_ledger
    ops = scrap_ledger.operators()
    width, depth, height = size
    box(name, (width, depth, height), material, root,
        loc=(loc[0], loc[1], loc[2] + height * 0.5), rot=(0.0, 0.0, yaw), bevel=0.006)
    for level in (height * 0.15, height * 0.85):
        box(f"{name}_Band_{int(level * 100)}", (width + 0.02, depth + 0.02, 0.03),
            ops["steel_rust"], root, loc=(loc[0], loc[1], loc[2] + level), rot=(0.0, 0.0, yaw))
    _ = rng


def spool(root, name: str, loc, rng: random.Random, radius: float = 0.62) -> None:
    import scrap_ledger
    ops = scrap_ledger.operators()
    cylinder(f"{name}_Core", radius * 0.52, 0.78, ops["timber"], root, loc=loc)
    for side in (-0.36, 0.36):
        cylinder(f"{name}_Flange_{side}", radius, 0.05, ops["plywood"], root,
                 loc=(loc[0], loc[1], loc[2] + side), segments=24)
    _ = rng


def water_tank(root, name: str, loc, material, radius: float = 0.62, height: float = 1.15) -> None:
    import scrap_ledger
    ops = scrap_ledger.operators()
    cylinder(name, radius, height, material, root, loc=(loc[0], loc[1], loc[2] + height * 0.5),
             segments=26)
    cylinder(f"{name}_Lid", radius * 0.92, 0.10, ops["galvanised"], root,
             loc=(loc[0], loc[1], loc[2] + height + 0.04), segments=26)
    for level in (0.25, 0.75):
        torus_ring(f"{name}_Band_{int(level * 100)}", radius + 0.015, 0.02, ops["steel_rust"], root,
                   loc=(loc[0], loc[1], loc[2] + height * level))


def satellite_dish(root, name: str, loc, material, rng: random.Random, radius: float = 0.52,
                   aim: float = 0.6) -> None:
    import scrap_ledger
    ops = scrap_ledger.operators()
    bm = bmesh.new()
    rings, segments = 5, 20
    centre = bm.verts.new((0.0, 0.0, -0.18))
    grid = []
    for ring in range(1, rings + 1):
        row = []
        for segment in range(segments):
            angle = 2.0 * math.pi * segment / segments
            r = radius * ring / rings
            row.append(bm.verts.new((math.cos(angle) * r, math.sin(angle) * r,
                                     (r * r) / (radius * 2.2))))
        grid.append(row)
    for segment in range(segments):
        nxt = (segment + 1) % segments
        bm.faces.new((centre, grid[0][segment], grid[0][nxt]))
        for ring in range(rings - 1):
            bm.faces.new((grid[ring][segment], grid[ring + 1][segment],
                          grid[ring + 1][nxt], grid[ring][nxt]))
    dish = finish(name, bm, material, root, smooth=True)
    dish.location = loc
    dish.rotation_euler = Euler((math.radians(58), 0.0, aim + rng.uniform(-0.2, 0.2)), "XYZ")
    tube_along(root, f"{name}_Arm", [Vector(loc), Vector(loc) + Vector((0.0, -0.12, 0.42))],
               0.018, ops["steel"])
    box(f"{name}_Mount", (0.08, 0.08, 0.5), ops["steel_rust"], root,
        loc=(loc[0], loc[1], loc[2] - 0.3))


def ac_unit(root, name: str, loc, yaw: float = 0.0) -> None:
    import scrap_ledger
    ops = scrap_ledger.operators()
    box(name, (0.86, 0.36, 0.62), ops["galvanised"], root,
        loc=(loc[0], loc[1], loc[2] + 0.31), rot=(0.0, 0.0, yaw), bevel=0.01)
    cylinder(f"{name}_Fan", 0.22, 0.03, ops["steel"], root,
             loc=(loc[0] + math.sin(yaw) * 0.2, loc[1] - math.cos(yaw) * 0.2, loc[2] + 0.31),
             rot=(math.pi * 0.5, 0.0, yaw), segments=18)
    box(f"{name}_Bracket", (0.9, 0.5, 0.05), ops["steel_rust"], root,
        loc=(loc[0], loc[1], loc[2] + 0.02), rot=(0.0, 0.0, yaw))


def bulb(root, name: str, loc, ops, rng: random.Random, drop: float = 0.45,
         power: float = 26.0) -> None:
    """Caged filament bulb on a drop cord, with a small real light so it pools on the wall."""
    top = Vector(loc) + Vector((0.0, 0.0, drop))
    tube_along(root, f"{name}_Cord", [top, Vector(loc)], 0.006, ops["rope"])
    sphere(f"{name}_Globe", 0.055, ops["lamp_glow"], root, loc=loc)
    light_data = bpy.data.lights.new(f"{name}_Light", "POINT")
    light_data.energy = power
    light_data.color = (1.0, 0.72, 0.42)
    light_data.shadow_soft_size = 0.12
    light = bpy.data.objects.new(f"{name}_Light", light_data)
    light.location = loc
    root.users_collection[0].objects.link(light)
    light.parent = root
    _ = rng


def neon_text(root, name: str, body: str, loc, size: float, material, yaw: float = 0.0,
              outline: bool = True) -> None:
    """Neon sign built from the bundled font outline, beveled into a glowing tube."""
    curve = bpy.data.curves.new(name, "FONT")
    curve.body = body
    curve.size = size
    curve.align_x = "CENTER"
    curve.align_y = "CENTER"
    if outline:
        curve.fill_mode = "NONE"
        curve.bevel_depth = 0.018
        curve.bevel_resolution = 2
    else:
        curve.fill_mode = "BOTH"
        curve.extrude = 0.012
    obj = bpy.data.objects.new(name, curve)
    root.users_collection[0].objects.link(obj)
    obj.location = loc
    obj.rotation_euler = Euler((math.pi * 0.5, 0.0, yaw + math.pi), "XYZ")
    obj.parent = root
    dependency = bpy.context.evaluated_depsgraph_get()
    mesh = bpy.data.meshes.new_from_object(obj.evaluated_get(dependency))
    mesh.materials.append(material)
    replacement = bpy.data.objects.new(f"{name}_Mesh", mesh)
    root.users_collection[0].objects.link(replacement)
    replacement.location = obj.location
    replacement.rotation_euler = obj.rotation_euler
    replacement.parent = root
    bpy.data.objects.remove(obj, do_unlink=True)
    # Backing board behind the tube, so the sign reads against the container.
    box(f"{name}_Board", (size * len(body) * 0.62, 0.03, size * 1.25),
        bpy.data.materials.get("ScrapSign_Enamel"), root,
        loc=(loc[0] + math.sin(yaw) * 0.03, loc[1] - math.cos(yaw) * 0.03, loc[2]),
        rot=(0.0, 0.0, yaw))


def sign_board(root, name: str, body: str, loc, size: float, material, background, yaw: float = 0.0,
               board_size=None) -> None:
    """Flat painted fascia sign: board plus raised lettering."""
    import scrap_ledger
    ops = scrap_ledger.operators()
    width, height = board_size or (size * len(body) * 0.58, size * 1.3)
    box(f"{name}_Board", (width, 0.055, height), background, root, loc=loc, rot=(0.0, 0.0, yaw),
        bevel=0.006)
    curve = bpy.data.curves.new(f"{name}_Text", "FONT")
    curve.body = body
    curve.size = size
    curve.align_x = "CENTER"
    curve.extrude = 0.02
    curve.fill_mode = "BOTH"
    obj = bpy.data.objects.new(f"{name}_Text", curve)
    root.users_collection[0].objects.link(obj)
    front = Vector((-math.sin(yaw), math.cos(yaw), 0.0))
    obj.location = Vector(loc) + front * 0.055
    obj.rotation_euler = Euler((math.pi * 0.5, 0.0, yaw + math.pi), "XYZ")
    dependency = bpy.context.evaluated_depsgraph_get()
    mesh = bpy.data.meshes.new_from_object(obj.evaluated_get(dependency))
    mesh.materials.append(material)
    replacement = bpy.data.objects.new(f"{name}_TextMesh", mesh)
    root.users_collection[0].objects.link(replacement)
    replacement.location = obj.location
    replacement.rotation_euler = obj.rotation_euler
    bpy.data.objects.remove(obj, do_unlink=True)
    _ = ops


def lamp_post(root, name: str, loc, height: float, yaw: float = 0.0) -> None:
    """Site lamp: rusted pole with a swan neck and an enamelled shade."""
    import scrap_ledger
    ops = scrap_ledger.operators()
    base = Vector(loc)
    tube_along(root, f"{name}_Pole", [base, base + Vector((0.0, 0.0, height))], 0.045, ops["steel_rust"])
    head = base + Vector((0.0, 0.0, height))
    arm_start = head
    arm_end = head + Vector((math.cos(yaw) * 0.45, math.sin(yaw) * 0.45, 0.12))
    tube_along(root, f"{name}_Arm", [arm_start, (arm_start + arm_end) * 0.5 + Vector((0.0, 0.0, 0.22)),
                                     arm_end], 0.035, ops["steel_rust"])
    cylinder(f"{name}_Shade", 0.32, 0.26, ops["lamp_shade"], root,
             loc=(arm_end.x, arm_end.y, arm_end.z - 0.06), segments=20, radius_top=0.06)
    sphere(f"{name}_Globe", 0.10, ops["lamp_glow"], root,
           loc=(arm_end.x, arm_end.y, arm_end.z - 0.22))
    light_data = bpy.data.lights.new(f"{name}_Light", "POINT")
    light_data.energy = 60.0
    light_data.color = (1.0, 0.76, 0.46)
    light_data.shadow_soft_size = 0.3
    light = bpy.data.objects.new(f"{name}_Light", light_data)
    light.location = (arm_end.x, arm_end.y, arm_end.z - 0.25)
    root.users_collection[0].objects.link(light)
    light.parent = root


def rubble(root, name: str, region, rng: random.Random, ledger, count: int = 90) -> None:
    """Scattered debris: broken sheet, offcuts, stones, cans. Sells the ground plane."""
    x0, x1, y0, y1 = region
    pebble_material = bpy.data.materials.get("ScrapConcrete_Plinth")
    shard_materials = ledger if isinstance(ledger, (list, tuple)) else [ledger]
    for index in range(count):
        x = rng.uniform(x0, x1)
        y = rng.uniform(y0, y1)
        kind = rng.random()
        if kind < 0.5:
            size = (rng.uniform(0.08, 0.3), rng.uniform(0.05, 0.2), rng.uniform(0.01, 0.05))
            box(f"{name}_{index}", size, pebble_material, root,
                loc=(x, y, size[2] * 0.5), rot=(rng.uniform(-0.15, 0.15), rng.uniform(-0.15, 0.15),
                                                rng.uniform(0.0, 6.28)))
        elif kind < 0.78:
            size = rng.uniform(0.14, 0.42)
            flat_panel(f"{name}_{index}", size, size * rng.uniform(0.4, 0.9),
                       rng.choice(shard_materials), root,
                       loc=(x, y, 0.02), yaw=rng.uniform(0.0, 6.28),
                       tilt=math.radians(80 + rng.uniform(-6, 6)), seed=index, rows=2)
        else:
            cylinder(f"{name}_{index}", rng.uniform(0.03, 0.07), rng.uniform(0.1, 0.22),
                     rng.choice(shard_materials), root, loc=(x, y, 0.06),
                     rot=(math.pi * 0.5, 0.0, rng.uniform(0, 6.28)), segments=8)


def ground_plane(root, material, size: float = 60.0, segments: int = 60) -> None:
    bm = bmesh.new()
    bmesh.ops.create_grid(bm, x_segments=segments, y_segments=segments, size=size * 0.5)
    uv_layer = bm.loops.layers.uv.verify()
    for face in bm.faces:
        for loop in face.loops:
            loop[uv_layer].uv = (loop.vert.co.x / 4.0, loop.vert.co.y / 4.0)
    obj = finish("Ground", bm, material, root)
    for vertex in obj.data.vertices:
        vertex.co.z += 0.02 * math.sin(vertex.co.x * 0.7) * math.cos(vertex.co.y * 0.55)
    _ = obj
