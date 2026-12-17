"""====================================================================================================================================
                                                    SCRAP_ENCLOSURES.PY
====================================================================================================================================
🧩 Six Scrap Basin enclosures rebuilt from the reference plates, not from the first batch's boxes.

Each builder composes the kit primitives into a specific type of self-built structure:

    gatehouse      two-storey container gate with a through-passage, catwalk and marquee (plate 1)
    neon_tower     four containers stacked on steel legs, neon signage, dishes, external ladders (plate 2)
    stilt_shack    timber-stilt dwelling, patchwork skin, tarp roof, laundry and drum (plate 3 top)
    tarp_yard      walled yard under stretched sheeting, guy ropes, washing, fire drum (plate 3 bottom)
    stair_workshop container workshop on a steel frame with an external stair and awning (plate 4)
    market_row     three trading bays under one lapped canopy, produce crates, bulbs (plate 1 passage)

Everything returns the root empty it built into, so a scene can move or hide a whole building.
"""

from __future__ import annotations

import math
import random

import bpy
from mathutils import Euler, Vector

import scrap_ledger
import scrap_kit as kit

# -----------------------------------------------------------------------------------------------------------------------
#                                                    SHARED PARTS
# -----------------------------------------------------------------------------------------------------------------------


def container_body(root, name: str, centre, ledger, rng: random.Random, length: float = 6.06,
                   width: float = 2.44, height: float = 2.59, yaw: float = 0.0,
                   paints=None, door_end: bool = True, windows=(), doors=(),
                   stripe: bool = True) -> None:
    """A shipping container: corner castings, rails, ribbed skin, plywood floor, lock bars."""
    paints = paints or [ledger["paint_iso_teal_62"], ledger["paint_tangerine_35"]]
    ops = scrap_ledger.operators()
    basis = Euler((0.0, 0.0, yaw), "XYZ").to_matrix()
    origin = Vector(centre)
    half_length = length * 0.5
    half_width = width * 0.5

    def place(local_x: float, local_y: float, local_z: float) -> Vector:
        return origin + basis @ Vector((local_x, local_y, local_z))

    floor_z = 0.0
    # Deck: plywood on steel bearer rails.
    kit.box(f"{name}_Floor", (length - 0.16, width - 0.16, 0.12), ops["plywood"], root,
            loc=place(0.0, 0.0, floor_z - 0.06))
    for index in range(5):
        partial = -half_length + 0.4 + index * (length - 0.8) / 4.0
        kit.box(f"{name}_Bearer_{index}", (0.10, width - 0.2, 0.10), ops["steel_rust"], root,
                loc=place(partial, 0.0, floor_z - 0.14))
    # Corner castings and rails.
    for sx in (-1.0, 1.0):
        for sy in (-1.0, 1.0):
            for sz in (0.06, height - 0.06):
                kit.box(f"{name}_Casting_{int(sx)}_{int(sy)}_{int(sz * 10)}",
                        (0.20, 0.20, 0.18), ops["steel_rust"], root,
                        loc=place(sx * (half_length - 0.09), sy * (half_width - 0.09), sz))
        for sy in (-1.0, 1.0):
            kit.box(f"{name}_TopRail_{int(sx)}_{int(sy)}", (length, 0.09, 0.14), ops["steel_rust"], root,
                    loc=place(0.0, sy * (half_width - 0.045), height - 0.07))
            kit.box(f"{name}_BottomRail_{int(sx)}_{int(sy)}", (length, 0.09, 0.16), ops["steel_rust"],
                    root, loc=place(0.0, sy * (half_width - 0.045), 0.08))

    # Side skins. A container's ribs run vertically, so bays are wide and courses are full height.
    for side in (-1.0, 1.0):
        start = place(-half_length + 0.02, side * half_width, 0.16)
        end = place(half_length - 0.02, side * half_width, 0.16)
        openings = [(u, w, z0 - 0.16, z1 - 0.16) for (u, w, z0, z1, face) in windows
                    if face == ("front" if side > 0 else "back")]
        kit.sheet_wall(root, f"{name}_Side{int(side)}", start, end, origin.z + 0.16, height - 0.22,
                       paints, rng, openings=openings, bay=1.62, course=height, pitch=0.30,
                       depth=0.032, framing=False, seed_base=int(abs(centre[0] * 100)) + int(side))
        for opening in openings:
            kit.opening_dressing(root, f"{name}_Side{int(side)}Win{int(opening[0] * 10)}",
                                 start, end, origin.z + 0.16, opening, rng, glass=ops["glass"],
                                 shutter=ops["plywood"])

    # End walls and doors.
    for end in (-1.0, 1.0):
        start = place(end * half_length, -half_width + 0.02, 0.16)
        finish = place(end * half_length, half_width - 0.02, 0.16)
        if end > 0 and door_end:
            kit.sheet_wall(root, f"{name}_End{int(end)}", start, finish, origin.z + 0.16,
                           height - 0.22, paints, rng,
                           openings=[(0.34, width - 0.34, 0.22, height - 0.34)],
                           bay=1.25, course=height, framing=False, seed_base=41 + int(end))
            door_leaf(root, f"{name}_Doors", centre=place(end * half_length, 0.0, 0.02),
                      width=width - 0.5, height=height - 0.45, yaw=yaw + math.pi * 0.5, rng=rng)
        else:
            openings = [(u, w, z0 - 0.16, z1 - 0.16) for (u, w, z0, z1, face) in windows
                        if face == ("end" if end > 0 else "far")]
            kit.sheet_wall(root, f"{name}_End{int(end)}", start, finish, origin.z + 0.16,
                           height - 0.22, paints, rng, openings=openings, bay=1.15, course=height,
                           framing=False, seed_base=57 + int(end))
            for opening in openings:
                kit.opening_dressing(root, f"{name}_End{int(end)}Win{int(opening[0] * 10)}",
                                     start, finish, origin.z + 0.16, opening, rng, glass=ops["glass"])

    # Interior void: stops daylight leaking through an opening into a wall cavity.
    kit.box(f"{name}_Void", (length - 0.26, width - 0.26, height - 0.3), ops["interior"], root,
            loc=place(0.0, 0.0, (height - 0.3) * 0.5 + 0.1))

    # Interior liner: a warm box just inside the skin so windows and doors read as rooms.
    kit.box(f"{name}_Liner", (length - 0.30, width - 0.30, height - 0.24), ops["interior_glow"],
            root, loc=place(0.0, 0.0, height * 0.5))

    # Roof deck: these are open-top boxes otherwise, and daylight pours in from above.
    kit.box(f"{name}_Roof", (length - 0.06, width - 0.06, 0.06), ops["tar_paper"], root,
            loc=place(0.0, 0.0, height + 0.02))
    kit.box(f"{name}_Parapet", (length, width, 0.09), ops["steel_rust"], root,
            loc=place(0.0, 0.0, height + 0.10))

    if stripe:
        # A painted band at waist height, common on recycled containers.
        for side in (-1.0, 1.0):
            kit.box(f"{name}_Stripe{int(side)}", (length - 0.1, 0.012, 0.16),
                    ledger["paint_charcoal_88"], root,
                    loc=place(0.0, side * (half_width + 0.014), 1.05))


def roof_sheet(root, name: str, x0: float, x1: float, y0: float, y1: float, z_eave: float,
               rise: float, materials, rng: random.Random, overhang: float = 0.4) -> None:
    """Single-slope roof built in world space.

    📝 ``kit.sheet_roof`` reasons in a plate's local Z and drifts off the wall head; this wrapper keeps
    the eave, the ridge and the overhang in the caller's coordinates, with a fascia and a ridge beam.
    """
    import scrap_ledger
    ops = scrap_ledger.operators()
    material = rng.choice(materials) if isinstance(materials, (list, tuple)) else materials
    kit.canopy_sheet(f"{name}_Panel", x0 - overhang, x1 + overhang, y0 - overhang, y1 + overhang,
                     z_eave, material, root, sag=0.05, pitch=rise, seed=int(abs(x0) * 17) % 900)
    span = x1 - x0 + overhang * 2.0
    kit.box(f"{name}_Fascia", (span, 0.06, 0.20), ops["reclaimed"], root,
            loc=((x0 + x1) * 0.5, y0 - overhang + 0.02, z_eave - 0.09))
    kit.box(f"{name}_Ridge", (span, 0.10, 0.10), ops["galvanised"], root,
            loc=((x0 + x1) * 0.5, y1 + overhang - 0.03, z_eave + rise + 0.04))
    for index in range(max(2, int((x1 - x0) / 1.4)) + 1):
        x = x0 + (x1 - x0) * index / max(1, int((x1 - x0) / 1.4))
        kit.box(f"{name}_Rafter{index}", (0.07, y1 - y0 + overhang * 2.0, 0.10),
                ops["timber_pale"], root,
                loc=(x, (y0 + y1) * 0.5, z_eave + rise * 0.5 - 0.06),
                rot=(math.atan2(rise, y1 - y0), 0.0, 0.0))


def door_leaf(root, name: str, centre, width: float, height: float, yaw: float,
              rng: random.Random, hinge_left: bool = True) -> None:
    """Two hinged leaves: frame, planks, hinges, and one leaf standing ajar."""
    ops = scrap_ledger.operators()
    leaves = 2
    leaf_width = width / leaves - 0.015
    for index in range(leaves):
        offset = (index - 0.5) * width * 0.5
        ajar = 0.0 if index != (0 if hinge_left else 1) else rng.uniform(0.12, 0.42)
        local = Vector((0.0, 0.0, 0.0)) + Euler((0.0, 0.0, yaw), "XYZ").to_matrix() @ \
            Vector((offset, 0.0, 0.0))
        angle = yaw + ajar
        kit.flat_panel(f"{name}_Leaf{index}", leaf_width, height, ops["reclaimed"], root,
                       loc=(centre[0] + local.x, centre[1] + local.y, centre[2]), yaw=angle,
                       tilt=0.0, thickness=0.03, seed=index + 5, rows=4)
        kit.box(f"{name}_LeafFrame{index}", (leaf_width, 0.055, 0.09), ops["steel_rust"], root,
                loc=(centre[0] + local.x, centre[1] + local.y, centre[2] + height - 0.05),
                rot=(0.0, 0.0, angle))
        for level in (0.25, 0.55, 0.85):
            kit.box(f"{name}_Hinge{index}_{int(level * 100)}", (0.10, 0.05, 0.14), ops["steel"], root,
                    loc=(centre[0] + local.x, centre[1] + local.y, centre[2] + height * level),
                    rot=(0.0, 0.0, angle))


def catwalk(root, name: str, start: Vector, end: Vector, z: float, width: float = 1.1,
            rng: random.Random | None = None) -> None:
    """Steel walkway with grating, railings and diagonal bracing under the deck."""
    ops = scrap_ledger.operators()
    direction = end - start
    length = direction.length
    yaw = math.atan2(direction.y, direction.x)
    centre = (start + end) * 0.5
    kit.box(f"{name}_Deck", (length, width, 0.07), ops["steel_rust"], root,
            loc=(centre.x, centre.y, z), rot=(0.0, 0.0, yaw))
    for offset in (-1.0, 1.0):
        rail_start = start + Vector((-math.sin(yaw), math.cos(yaw), 0.0)) * (width * 0.5 * offset)
        rail_end = end + Vector((-math.sin(yaw), math.cos(yaw), 0.0)) * (width * 0.5 * offset)
        kit.railing(root, f"{name}_Rail{int(offset)}", rail_start, rail_end, z, height=1.0,
                    materials=ops["steel_rust"], rng=rng)
    steps = max(2, int(length / 1.6))
    for index in range(steps):
        point = start + direction * (length * (index + 0.5) / steps)
        kit.box(f"{name}_Brace{index}", (0.06, width, z * 0.6), ops["steel_rust"], root,
                loc=(point.x, point.y, z * 0.35), rot=(0.0, 0.0, yaw))


def steel_frame(root, name: str, x0: float, x1: float, y0: float, y1: float, height: float,
                ledger, rng: random.Random, braces: bool = True) -> None:
    """Braced steel legs carrying a raised platform: the stilt language of plates 2 and 4."""
    ops = scrap_ledger.operators()
    corners = [(x0, y0), (x1, y0), (x0, y1), (x1, y1)]
    for index, (x, y) in enumerate(corners):
        kit.box(f"{name}_Leg{index}", (0.16, 0.16, height), ops["steel_rust"], root,
                loc=(x, y, height * 0.5))
        kit.box(f"{name}_Foot{index}", (0.34, 0.34, 0.10), ops["concrete"], root,
                loc=(x, y, 0.05))
    # Ring beams at the top.
    kit.box(f"{name}_BeamX0", (x1 - x0, 0.12, 0.18), ops["steel_rust"], root,
            loc=((x0 + x1) * 0.5, y0, height - 0.09))
    kit.box(f"{name}_BeamX1", (x1 - x0, 0.12, 0.18), ops["steel_rust"], root,
            loc=((x0 + x1) * 0.5, y1, height - 0.09))
    kit.box(f"{name}_BeamY0", (0.12, y1 - y0, 0.18), ops["steel_rust"], root,
            loc=(x0, (y0 + y1) * 0.5, height - 0.09))
    kit.box(f"{name}_BeamY1", (0.12, y1 - y0, 0.18), ops["steel_rust"], root,
            loc=(x1, (y0 + y1) * 0.5, height - 0.09))
    if braces:
        for (x, y), flip in (((x0, y0), 1), ((x1, y0), -1), ((x0, y1), 1), ((x1, y1), -1)):
            angle = math.radians(38.0) * flip
            kit.box(f"{name}_Brace_{int(x)}_{int(y)}", (0.07, 0.07, math.hypot(x1 - x0, height) * 0.5),
                    ops["steel_rust"], root, loc=(x, y, height * 0.5),
                    rot=(angle if y in (y0, y1) else -angle, math.radians(24.0), 0.0))


def deck_floor(root, name: str, x0: float, x1: float, y0: float, y1: float, z: float,
               ledger, rng: random.Random) -> None:
    """Timber deck on joists, boards running the short way with visible gaps."""
    ops = scrap_ledger.operators()
    board = 0.16
    count = max(3, int((y1 - y0) / board))
    for index in range(count):
        y = y0 + (index + 0.5) * (y1 - y0) / count
        kit.box(f"{name}_Board{index}", (x1 - x0, (y1 - y0) / count - 0.012, 0.035),
                ops["reclaimed"], root, loc=((x0 + x1) * 0.5, y, z))
    kit.box(f"{name}_Joist0", (x1 - x0, 0.10, 0.16), ops["timber"], root,
            loc=((x0 + x1) * 0.5, y0 + 0.1, z - 0.10))
    kit.box(f"{name}_Joist1", (x1 - x0, 0.10, 0.16), ops["timber"], root,
            loc=((x0 + x1) * 0.5, y1 - 0.1, z - 0.10))


def tarp_canopy(root, name: str, corners, height: float, material, rng: random.Random,
                ropes: bool = True) -> None:
    """Tensioned tarp between posts: sagging cloth, guy ropes, sandbag weights."""
    ops = scrap_ledger.operators()
    x0 = min(point[0] for point in corners)
    x1 = max(point[0] for point in corners)
    y0 = min(point[1] for point in corners)
    y1 = max(point[1] for point in corners)
    kit.canopy_sheet(f"{name}_Sheet", x0, x1, y0, y1, height, material, root, sag=0.34,
                     seed=int(rng.random() * 900))
    for index, (x, y) in enumerate(((x0, y0), (x1, y0), (x0, y1), (x1, y1))):
        kit.box(f"{name}_Post{index}", (0.075, 0.075, height), ops["timber_pale"], root,
                loc=(x, y, height * 0.5))
        if ropes:
            kit.cable_run(root, f"{name}_Guy{index}", (x, y, height - 0.05),
                          (x + (0.8 if x == x0 else -0.8), y + (0.8 if y == y0 else -0.8), 0.08),
                          0.008, ops["rope"], sag=0.05)
            kit.box(f"{name}_Bag{index}", (0.28, 0.28, 0.12), ops["tarp_olive"], root,
                    loc=(x + (0.8 if x == x0 else -0.8), y + (0.8 if y == y0 else -0.8), 0.08))


# -----------------------------------------------------------------------------------------------------------------------
#                                                     GATEHOUSE
# -----------------------------------------------------------------------------------------------------------------------


def build_gatehouse(seed: int = 11) -> bpy.types.Object:
    """Plate 1: a two-storey container gate with a drive-through passage and a lit catwalk."""
    ledger = scrap_ledger.build_ledger()
    ops = scrap_ledger.operators()
    rng = random.Random(seed)
    root = kit.empty("Gatehouse")
    # 📝 Palette discipline: a building is painted in one family with a minority accent. The first
    # batch drew every panel from six hues at random, which read as a patchwork quilt.
    paints = [ledger["paint_iso_teal_62"]] * 5 + [ledger["paint_iso_teal_88"]] * 3 + \
             [ledger["paint_tangerine_62"], ledger["paint_mustard_35"]]

    # Ground rooms either side of a 4.4 m passage.
    kit.box("Gate_Passage_Floor", (18.0, 8.2, 0.16), ops["concrete"], root, loc=(0.0, 0.0, -0.08))
    for side in (-1.0, 1.0):
        x0 = side * 2.3 if side > 0 else -9.0
        x1 = 9.0 if side > 0 else -2.3
        centre = ((x0 + x1) * 0.5, 0.0, 0.02)
        container_body(root, f"Gate_Room{int(side)}", centre, ledger, rng, length=(x1 - x0) - 0.1,
                       width=7.6, height=2.85, yaw=0.0, paints=paints, door_end=False,
                       windows=[(1.1, 2.5, 1.0, 2.1, "front"), (2.8, 4.0, 0.9, 1.9, "back")])
        # Passage walls dressed with sheet and timber shutters.
        wall_x = side * 2.3
        kit.sheet_wall(root, f"Gate_PassageWall{int(side)}",
                       Vector((wall_x, -4.0, 0.0)), Vector((wall_x, 4.0, 0.0)), 0.0, 3.0,
                       [ledger["paint_iso_teal_88"], ledger["paint_tangerine_88"]], rng,
                       openings=[(1.2, 3.0, 0.0, 2.2)], bay=1.55, course=3.0, framing=False,
                       seed_base=3 + int(side))
        kit.opening_dressing(root, f"Gate_PassageDoor{int(side)}",
                             Vector((wall_x, -4.0, 0.0)), Vector((wall_x, 4.0, 0.0)), 0.0,
                             (1.2, 3.0, 0.0, 2.2), rng, glass=None, shutter=ops["reclaimed"])

    # Upper storey: a full-width container sitting on the rooms, with a catwalk out front.
    container_body(root, "Gate_Upper", (0.0, 0.2, 3.05), ledger, rng, length=17.9, width=7.4,
                   height=2.85, paints=paints, door_end=True,
                   windows=[(2.4, 3.7, 1.1, 2.2, "front"), (6.0, 7.3, 1.1, 2.2, "front"),
                            (11.2, 12.6, 1.1, 2.2, "front"), (14.2, 15.5, 1.1, 2.2, "front")])
    catwalk(root, "Gate_Catwalk", Vector((-8.9, 4.4, 3.02)), Vector((8.9, 4.4, 3.02)), 3.02,
            width=1.2, rng=rng)
    # Front hand-rail along the upper edge and scaffold tower on the right.
    kit.railing(root, "Gate_UpperRail", Vector((-8.9, 4.05, 0.0)), Vector((8.9, 4.05, 0.0)), 5.9,
                height=1.05, materials=ops["steel_rust"], rng=rng)

    # Gate tower: a taller bay over the passage that breaks the long roofline, carrying the sign.
    tower_front = Vector((-2.6, 3.15, 0.0))
    tower_front_end = Vector((2.6, 3.15, 0.0))
    kit.sheet_wall(root, "Gate_TowerFront", tower_front, tower_front_end, 5.9, 2.1,
                   [ledger["paint_iso_teal_62"], ledger["paint_tangerine_88"]], rng,
                   openings=[(-0.9, 0.9, 0.35, 1.70)], bay=0.86, course=2.1, framing=False,
                   seed_base=88)
    kit.sheet_wall(root, "Gate_TowerBack", Vector((-2.6, -0.15, 0.0)), Vector((2.6, -0.15, 0.0)),
                   5.9, 2.1, [ledger["paint_iso_teal_88"]], rng, bay=1.3, course=2.1,
                   framing=False, seed_base=91)
    for side in (-1.0, 1.0):
        kit.sheet_wall(root, f"Gate_TowerSide{int(side)}",
                       Vector((side * 2.6, -0.15, 0.0)), Vector((side * 2.6, 3.15, 0.0)),
                       5.9, 2.1, [ledger["paint_iso_teal_62"]], rng, bay=1.1, course=2.1,
                       framing=False, seed_base=93 + int(side))
    roof_sheet(root, "Gate_TowerRoof", -2.6, 2.6, -0.15, 3.15, 8.0, 0.45,
               [ledger["galvanised"], ledger["paint_burnt_orange_88"]], rng, overhang=0.30)
    kit.box("Gate_TowerBand", (5.5, 0.06, 0.22), ops["steel_rust"], root, loc=(0.0, 3.18, 5.95))
    kit.sign_board(root, "Gate_Sign", "NEW JUNK TOWN", (0.0, 3.22, 7.05), 0.44,
                   ledger["paint_bone_35"], ledger["paint_charcoal_88"], yaw=0.0,
                   board_size=(4.5, 0.95))

    # Marquee: scaffold beam and a run of bulbs over the entrance, under the tower.
    for side in (-1.0, 1.0):
        kit.box(f"Gate_MarqueePost{int(side)}", (0.12, 0.12, 2.2), ops["steel_rust"], root,
                loc=(side * 3.2, 3.5, 1.9))
    kit.box("Gate_MarqueeBeam", (6.6, 0.14, 0.16), ops["steel_rust"], root,
            loc=(0.0, 3.5, 3.0))
    for index in range(9):
        x = -2.6 + index * 0.65
        kit.sphere(f"Gate_MarqueeBulb{index}", 0.045, ops["lamp_glow"], root,
                   loc=(x, 3.55, 2.86))

    # Lamp posts and passage lighting.
    kit.lamp_post(root, "Gate_LampL", (-5.2, 5.6, 0.0), 4.9, yaw=math.radians(96))
    kit.lamp_post(root, "Gate_LampR", (5.2, 5.6, 0.0), 4.9, yaw=math.radians(84))
    for index in range(5):
        kit.bulb(root, f"Gate_PassageBulb{index}", (-1.6 + index * 0.8, 0.0, 2.62), ops, rng,
                 drop=0.30, power=18.0)

    # Dressing: plank doors, drums, crates, tyres, cable runs, banners.
    for index, (x, y) in enumerate(((-7.4, 4.6), (7.2, 4.5), (-8.6, -3.9))):
        kit.drum(root, f"Gate_Drum{index}", (x, y, 0.44), paints[(index + 1) % len(paints)], rng)
    kit.pallet(root, "Gate_Pallet", (6.3, 3.4, 0.0), rng, yaw=0.3)
    kit.crate(root, "Gate_Crate", (7.4, 3.6, 0.0), (0.9, 0.7, 0.7), ops["plywood"], rng, yaw=-0.2)
    kit.tyre(root, "Gate_Tyre", (-4.4, 4.9, 0.34), rng)
    kit.tyre(root, "Gate_Tyre2", (2.6, 3.4, 0.34), rng)
    for index in range(4):
        kit.cable_run(root, f"Gate_Cable{index}", (-9.0, 4.1, 6.1 - index * 0.15),
                      (9.0, 4.1, 6.0 - index * 0.15), 0.016 - index * 0.002, ops["steel"],
                      sag=0.55 + index * 0.1, segments=16)
    kit.satellite_dish(root, "Gate_Dish", (-7.6, 3.6, 6.3), ops["galvanised"], rng, radius=0.55)
    kit.ac_unit(root, "Gate_AC", (3.4, 3.7, 6.2), yaw=0.0)
    kit.laundry_line(root, "Gate_Laundry", (-8.2, 4.85, 5.55), (-4.4, 4.85, 5.5), 0.25,
                     [ledger["cloth"], ledger["tarp_blue"]], rng, count=3)
    kit.rubble(root, "Gate_Rubble", (-9.5, 9.5, 3.6, 8.5), rng, [ops["plywood"], ops["reclaimed"], ledger["galvanised"]], count=70)
    return root


# -----------------------------------------------------------------------------------------------------------------------
#                                                     NEON TOWER
# -----------------------------------------------------------------------------------------------------------------------


def build_neon_tower(seed: int = 23) -> bpy.types.Object:
    """Plate 2: four containers stacked on legs, neon trade signage, dishes, external ladders."""
    ledger = scrap_ledger.build_ledger()
    ops = scrap_ledger.operators()
    rng = random.Random(seed)
    root = kit.empty("NeonTower")
    paints = [ledger["paint_burnt_orange_88"], ledger["paint_iso_teal_62"],
              ledger["paint_brick_red_62"], ledger["paint_tangerine_88"]]

    steel_frame(root, "Tower_Frame", -1.5, 1.5, -1.3, 1.3, 4.1, ledger, rng)
    kit.box("Tower_Platform", (3.6, 2.9, 0.20), ops["steel_rust"], root, loc=(0.0, 0.0, 4.1))

    # 📝 Each tier is offset from the one below: the silhouette is a pile, not a tower.
    tiers = [(0.0, 0.0, 4.2, 0.0), (-0.25, 0.1, 6.85, 0.06), (0.18, 0.05, 9.5, -0.05),
             (-0.1, -0.12, 12.15, 0.04)]
    for index, (dx, dy, z, yaw) in enumerate(tiers):
        container_body(root, f"Tower_Tier{index}", (dx, dy, z), ledger, rng, length=5.9, width=2.4,
                       height=2.55, yaw=yaw, paints=[paints[index % len(paints)]] * 4 + \
                       [paints[(index + 1) % len(paints)]],
                       door_end=index % 2 == 0,
                       windows=[(1.2, 2.2, 1.2, 2.0, "front")] if index % 2 else [],
                       )
        # Balcony deck and rail on the front face of each tier.
        kit.box(f"Tower_Balcony{index}", (5.4, 0.95, 0.10), ops["steel_rust"], root,
                loc=(dx, 1.85, z + 0.02))
        kit.railing(root, f"Tower_Rail{index}", Vector((dx - 2.7, 2.3, z)),
                    Vector((dx + 2.7, 2.3, z)), z, height=1.0, materials=ops["steel_rust"], rng=rng)

    # Circulation: ladders between tiers, one scaffold stair to the platform.
    kit.ladder(root, "Tower_Ladder0", Vector((2.2, 2.2, 0.0)), 4.2, ops["steel_rust"], rng)
    kit.ladder(root, "Tower_Ladder1", Vector((-2.6, 1.7, 4.2)), 2.7, ops["steel_rust"], rng)
    kit.ladder(root, "Tower_Ladder2", Vector((2.0, 1.6, 6.85)), 2.7, ops["steel_rust"], rng)
    kit.stair(root, "Tower_Stair", Vector((-3.6, 3.6, 0.0)), 4.2, 3.0, yaw=math.pi, width=1.1)

    # Neon: the money sign, an arrow, and a smaller open sign under the first tier.
    kit.neon_text(root, "Tower_NeonMoney", "MONEY", (-0.4, 2.45, 7.55), 0.62,
                  ops["neon_pink"], yaw=0.0, outline=True)
    kit.neon_text(root, "Tower_NeonOpen", "OPEN", (1.35, 2.45, 5.55), 0.34,
                  ops["neon_blue"], yaw=0.0, outline=True)
    kit.neon_text(root, "Tower_NeonExchange", "EXCHANGE", (-0.2, 2.42, 10.4), 0.40,
                  ops["neon_warm"], yaw=0.0, outline=True)
    kit.box("Tower_NeonArm", (1.9, 0.10, 0.12), ops["steel_rust"], root, loc=(0.0, 2.34, 11.35))

    # Roof clutter and signals.
    kit.satellite_dish(root, "Tower_Dish0", (-1.9, 0.6, 15.0), ops["galvanised"], rng, radius=0.62)
    kit.satellite_dish(root, "Tower_Dish1", (1.4, -0.4, 14.9), ops["galvanised"], rng, radius=0.46,
                       aim=2.4)
    kit.box("Tower_Mast", (0.07, 0.07, 2.4), ops["steel_rust"], root, loc=(2.2, -0.8, 15.9))
    for index in range(3):
        kit.cable_run(root, f"Tower_Cable{index}", (-2.9, 1.4, 13.6 - index * 2.6),
                      (2.9, 1.4, 13.5 - index * 2.6), 0.014, ops["steel"], sag=0.35, segments=10)
    kit.water_tank(root, "Tower_Tank", (2.0, -0.9, 14.6), ledger["paint_bone_62"], radius=0.5,
                   height=0.9)
    kit.drum(root, "Tower_Drum", (-3.2, 2.6, 0.44), ledger["paint_mustard_88"], rng)
    kit.drum(root, "Tower_Drum2", (-2.5, 3.2, 0.44), ledger["paint_iso_teal_88"], rng, tipped=True)
    kit.pallet(root, "Tower_Pallet", (2.8, 3.0, 0.0), rng, yaw=0.8)
    kit.rubble(root, "Tower_Rubble", (-4.5, 4.5, -1.0, 4.5), rng, [ops["plywood"], ops["reclaimed"], ledger["galvanised"]], count=80)
    return root


# -----------------------------------------------------------------------------------------------------------------------
#                                                     STILT SHACK
# -----------------------------------------------------------------------------------------------------------------------


def build_stilt_shack(seed: int = 37) -> bpy.types.Object:
    """Plate 3 top: timber-stilt dwelling, patchwork skin, sheet roof with a tarp, laundry, drum.

    The shack is a closed box on three rows of stilts with a railed porch across the front, so the
    silhouette reads as a house lifted off the dust rather than a box on sticks.
    """
    ledger = scrap_ledger.build_ledger()
    ops = scrap_ledger.operators()
    rng = random.Random(seed)
    root = kit.empty("StiltShack")

    x0, x1 = -2.7, 2.7
    y0, y1 = -1.95, 1.95
    deck_z = 1.15
    porch = 1.25
    wall_z = deck_z + 0.16

    # Stilts: three rows, cross-braced, with a cut-off stump where one member was scavenged.
    for row, y in enumerate((y0, 0.0, y1)):
        for column, x in enumerate((x0, 0.0, x1)):
            if row == 1 and column == 1:
                kit.box("Stilt_Stump", (0.14, 0.14, 0.55), ops["timber"], root,
                        loc=(x, y, 0.27))
                continue
            kit.box(f"Stilt_Leg{row}{column}", (0.14, 0.14, deck_z), ops["timber"], root,
                    loc=(x, y, deck_z * 0.5))
    for index, (x, y) in enumerate(((x0, y0), (x1, y0), (x0, y1), (x1, y1))):
        kit.box(f"Stilt_Brace{index}", (0.075, 0.075, 1.18), ops["timber_pale"], root,
                loc=(x * 0.62, y, deck_z * 0.52),
                rot=(0.0, math.radians(36) * (-1.0 if x > 0 else 1.0), 0.0))

    deck_floor(root, "Stilt_Deck", x0, x1, y0 - porch, y1, deck_z, ledger, rng)

    # Four walls, each a different skin, all closed.
    front_start = Vector((x0, y0 - porch, 0.0))
    front_end = Vector((x1, y0 - porch, 0.0))
    kit.sheet_wall(root, "Stilt_Front", front_start, front_end, wall_z, 2.15,
                   [ledger["paint_tangerine_88"], ledger["paint_mustard_88"],
                    ledger["paint_cream_62"] if "paint_cream_62" in ledger else
                    ledger["paint_bone_62"]], rng,
                   openings=[(0.55, 1.45, 0.0, 1.98), (2.4, 3.5, 1.05, 1.85)],
                   bay=1.15, course=2.15, framing=True, seed_base=31)
    kit.opening_dressing(root, "Stilt_Door", front_start, front_end, wall_z,
                         (0.55, 1.45, 0.0, 1.98), rng, glass=None, shutter=ops["plywood"])
    kit.opening_dressing(root, "Stilt_Window", front_start, front_end, wall_z,
                         (2.4, 3.5, 1.05, 1.85), rng, glass=ops["glass"],
                         shutter=ops["reclaimed"])
    kit.sheet_wall(root, "Stilt_Back", Vector((x0, y1, 0.0)), Vector((x1, y1, 0.0)), wall_z,
                   2.35, [ledger["paint_mustard_88"], ledger["galvanised"],
                          ledger["paint_iso_teal_88"]], rng,
                   openings=[(1.5, 2.6, 1.0, 1.95)], bay=1.35, course=2.35, framing=True,
                   seed_base=12)
    kit.opening_dressing(root, "Stilt_BackWin", Vector((x0, y1, 0.0)), Vector((x1, y1, 0.0)),
                         wall_z, (1.5, 2.6, 1.0, 1.95), rng, glass=ops["glass"],
                         shutter=ops["plywood"])
    kit.sheet_wall(root, "Stilt_West", Vector((x0, y0 - porch, 0.0)),
                   Vector((x0, y1, 0.0)), wall_z, 2.05,
                   [ledger["paint_iso_teal_88"], ledger["paint_mint_patina_62"]], rng,
                   openings=[(0.9, 2.0, 0.95, 1.85)], bay=1.05, course=2.05, framing=True,
                   seed_base=44)
    kit.sheet_wall(root, "Stilt_East", Vector((x1, y0 - porch, 0.0)),
                   Vector((x1, y1, 0.0)), wall_z, 2.25,
                   [ledger["paint_burnt_orange_88"], ledger["paint_cream"] if "paint_cream" in
                    ledger else ledger["paint_bone_62"]], rng,
                   openings=[(1.35, 2.35, 1.0, 1.9)], bay=1.1, course=2.25, framing=True,
                   seed_base=52)
    kit.flat_panel("Stilt_TarpSide", 2.6, 1.05, ledger["tarp_blue"], root,
                   loc=(x1 + 0.04, 0.2, wall_z + 0.55), yaw=-math.pi * 0.5, sag=0.10,
                   seed=9, rows=3)

    # Roof: single slope to the back, generous overhang, lapped runs, a tarp over the near half.
    roof_sheet(root, "Stilt_Roof", x0, x1, y0 - 0.35, y1, wall_z + 2.12, 0.62,
               [ledger["galvanised"], ledger["paint_burnt_orange_88"],
                ledger["paint_mustard_62"]], rng, overhang=0.42)
    kit.canopy_sheet("Stilt_RoofTarp", x0 - 0.15, 0.1, y0 - 0.5, 1.2, wall_z + 2.16,
                     ledger["tarp_olive"], root, sag=0.09, pitch=0.60, seed=23)
    kit.tyre(root, "Stilt_RoofTyre", (-1.7, 0.3, wall_z + 2.42), rng, radius=0.3)

    # Veranda roof: a light lean-to over the porch that stops below the wall head.
    kit.canopy_sheet("Stilt_Veranda", x0 - 0.25, x1 + 0.25, y0 - porch - 0.5, y0 + 0.05,
                     wall_z + 1.62, ledger["paint_burnt_orange_62"], root, sag=0.10,
                     pitch=0.30, seed=71)
    for index, x in enumerate((x0 - 0.05, x1 + 0.05)):
        kit.box(f"Stilt_VerandaPost{index}", (0.10, 0.10, wall_z + 1.60), ops["timber"], root,
                loc=(x, y0 - porch - 0.4, (wall_z + 1.60) * 0.5))

    # Porch rail, ladder, laundry under the eave, water tank, drum, bucket.
    kit.railing(root, "Stilt_PorchRail", Vector((x0, y0 - porch + 0.06, 0.0)),
                Vector((x1, y0 - porch + 0.06, 0.0)), deck_z, height=1.0,
                materials=ops["timber_pale"], rng=rng)
    kit.ladder(root, "Stilt_Ladder", Vector((2.05, y0 - porch - 0.35, 0.0)), deck_z + 0.95,
               ops["timber_pale"], rng, lean=0.16)
    kit.laundry_line(root, "Stilt_Laundry", (x0 + 0.5, y0 - porch - 0.5, wall_z + 1.95),
                     (x1 - 0.6, y0 - porch - 0.45, wall_z + 1.9), 0.24,
                     [ledger["cloth"], ledger["tarp_blue"], ledger["cloth"]], rng, count=5)
    kit.water_tank(root, "Stilt_Tank", (-2.15, 1.25, deck_z + 0.16), ledger["plastic_blue"],
                   radius=0.34, height=0.8)
    kit.drum(root, "Stilt_Drum", (-2.1, y0 - porch - 0.75, 0.44), ledger["paint_mustard_88"], rng)
    kit.cylinder("Stilt_Bucket", 0.16, 0.28, ops["plastic_blue"], root,
                 loc=(1.55, y0 - porch - 0.95, 0.14), segments=14)
    kit.box("Stilt_Shelf", (1.5, 0.42, 0.05), ops["plywood"], root,
            loc=(0.9, y0 - porch + 0.2, wall_z + 0.85))
    for index in range(3):
        kit.cable_run(root, f"Stilt_Wire{index}", (-3.6, y0 - porch - 0.3, wall_z + 2.55),
                      (3.6, y0 - porch - 0.7, wall_z + 2.3), 0.008, ops["rope"], sag=0.4,
                      segments=12)
    kit.bulb(root, "Stilt_Bulb", (0.9, y0 - porch + 0.1, wall_z + 1.85), ops, rng, drop=0.45,
             power=15.0)
    kit.satellite_dish(root, "Stilt_Dish", (-1.6, 1.2, wall_z + 2.4), ops["galvanised"], rng,
                       radius=0.42)
    kit.rubble(root, "Stilt_Rubble", (-4.2, 4.2, -4.2, 2.6), rng,
               [ops["plywood"], ops["reclaimed"], ledger["galvanised"]], count=60)
    return root


# -----------------------------------------------------------------------------------------------------------------------
#                                                      TARP YARD
# -----------------------------------------------------------------------------------------------------------------------


def build_tarp_yard(seed: int = 51) -> bpy.types.Object:
    """Plate 3 bottom: a walled yard under stretched sheeting with a fire drum."""
    ledger = scrap_ledger.build_ledger()
    ops = scrap_ledger.operators()
    rng = random.Random(seed)
    root = kit.empty("TarpYard")

    # Three low rooms round a yard.
    container_body(root, "Yard_RoomA", (-3.6, 3.0, 0.02), ledger, rng, length=5.2, width=2.4,
                   height=2.5, paints=[ledger["paint_tangerine_62"], ledger["paint_mustard_62"]],
                   door_end=False, windows=[(1.4, 2.4, 1.0, 1.9, "front")])
    container_body(root, "Yard_RoomB", (2.8, 3.1, 0.02), ledger, rng, length=4.6, width=2.4,
                   height=2.3, yaw=0.08, paints=[ledger["paint_iso_teal_88"],
                                                 ledger["paint_cyan_patina_35"]],
                   door_end=True, windows=[])
    kit.sheet_wall(root, "Yard_WallWest", Vector((-6.4, -1.2, 0.0)), Vector((-6.4, 4.2, 0.0)),
                   0.0, 2.1, [ledger["paint_burnt_orange_88"], ledger["galvanised"]], rng,
                   openings=[(1.4, 2.6, 0.0, 1.9)], bay=1.55, course=2.1, framing=True, seed_base=7)
    kit.box("Yard_GatePost0", (0.16, 0.16, 2.4), ops["timber"], root, loc=(-6.4, -1.2, 1.2))
    kit.box("Yard_GatePost1", (0.16, 0.16, 2.4), ops["timber"], root, loc=(-6.4, 1.4, 1.2))

    # Stretched tarp canopy over the yard, pole-supported at the outer edge.
    tarp_canopy(root, "Yard_Canopy", [(-6.0, -1.6), (0.8, -1.6), (-6.0, 3.0), (0.8, 3.0)], 2.68,
                ledger["tarp_olive"], rng)
    kit.canopy_sheet("Yard_LeanTo", 2.2, 6.4, -1.9, 0.4, 2.35, ledger["tarp_olive"], root,
                     sag=0.18, pitch=0.40, seed=41)
    for index, x in enumerate((2.3, 6.3)):
        kit.box(f"Yard_LeanPost{index}", (0.09, 0.09, 2.35), ops["timber_pale"], root,
                loc=(x, -1.85, 1.17))
    kit.flat_panel("Yard_SideSheet", 4.2, 2.2, ledger["tarp_rust"], root,
                   loc=(5.3, 1.0, 0.05), yaw=math.pi * 0.5, sag=0.10, seed=44, rows=4)

    # Fire drum with real light, seating, workbench, laundry and clutter.
    kit.drum(root, "Yard_FireDrum", (-1.0, 0.4, 0.44), ops["steel_rust"], rng)
    kit.cylinder("Yard_FireGlow", 0.22, 0.10, ops["fire"], root, loc=(-1.0, 0.4, 0.92), segments=16)
    fire = bpy.data.lights.new("Yard_FireLight", "POINT")
    fire.energy = 90.0
    fire.color = (1.0, 0.42, 0.12)
    fire.shadow_soft_size = 0.3
    fire_object = bpy.data.objects.new("Yard_FireLight", fire)
    fire_object.location = (-1.0, 0.4, 1.25)
    root.users_collection[0].objects.link(fire_object)
    fire_object.parent = root
    for index, (x, y, yaw) in enumerate(((0.4, 0.9, 0.4), (1.5, 0.6, -0.2))):
        kit.box(f"Yard_Seat{index}", (0.9, 0.4, 0.06), ops["reclaimed"], root,
                loc=(x, y, 0.45), rot=(0.0, 0.0, yaw))
        for side in (-0.35, 0.35):
            kit.box(f"Yard_SeatLeg{index}_{int(side * 10)}", (0.06, 0.3, 0.45), ops["timber"], root,
                    loc=(x + side, y, 0.22), rot=(0.0, 0.0, yaw))
    kit.box("Yard_Bench", (2.6, 0.7, 0.08), ops["plywood"], root, loc=(3.0, 0.6, 0.9))
    for side in (-1.2, 1.2):
        kit.box(f"Yard_BenchLeg{int(side * 10)}", (0.09, 0.6, 0.9), ops["timber"], root,
                loc=(3.0 + side, 0.6, 0.45))
    kit.laundry_line(root, "Yard_Laundry", (-5.6, 2.2, 2.35), (4.6, 2.2, 2.3), 0.30,
                     [ledger["cloth"], ledger["tarp_blue"], ledger["cloth"], ledger["tarp_pale"]],
                     rng, count=6)
    for index in range(4):
        kit.crate(root, f"Yard_Crate{index}", (4.0, 2.0 + index * 0.05, index * 0.5),
                  (0.7, 0.6, 0.5), ops["plywood"] if index % 2 else ops["reclaimed"], rng,
                  yaw=index * 0.15)
    kit.pallet(root, "Yard_Pallet", (-4.4, -0.6, 0.0), rng, yaw=0.2)
    kit.drum(root, "Yard_Drum", (4.2, -0.8, 0.44), ledger["paint_cyan_patina_88"], rng)
    kit.drum(root, "Yard_Drum2", (3.5, -1.2, 0.44), ledger["paint_brick_red_88"], rng, tipped=True)
    for index in range(3):
        kit.cable_run(root, f"Yard_Cable{index}", (-6.2, 3.9, 2.35 - index * 0.1),
                      (5.0, 3.9, 2.3 - index * 0.1), 0.012, ops["steel"], sag=0.45, segments=12)
    kit.lamp_post(root, "Yard_Lamp", (-5.9, -1.0, 0.0), 3.1, yaw=math.radians(20))
    kit.bulb(root, "Yard_Bulb", (1.4, -0.5, 2.2), ops, rng, drop=0.6, power=16.0)
    kit.rubble(root, "Yard_Rubble", (-6.0, 5.0, -2.4, 2.3), rng, [ops["plywood"], ops["reclaimed"], ledger["galvanised"]], count=70)
    return root


# -----------------------------------------------------------------------------------------------------------------------
#                                                    STAIR WORKSHOP
# -----------------------------------------------------------------------------------------------------------------------


def build_stair_workshop(seed: int = 67) -> bpy.types.Object:
    """Plate 4: a container workshop lifted on a braced frame, external stair, big awning."""
    ledger = scrap_ledger.build_ledger()
    ops = scrap_ledger.operators()
    rng = random.Random(seed)
    root = kit.empty("StairWorkshop")
    paints = [ledger["paint_iso_teal_62"]] * 4 + [ledger["paint_slate_blue_62"],
                                                  ledger["paint_tangerine_88"]]

    steel_frame(root, "Shop_Frame", -3.0, 3.0, -2.0, 2.0, 3.3, ledger, rng)
    kit.box("Shop_Platform", (6.6, 4.6, 0.18), ops["steel_rust"], root, loc=(0.0, 0.0, 3.3))
    container_body(root, "Shop_Upper", (0.0, 0.1, 3.4), ledger, rng, length=6.2, width=3.6,
                   height=2.6, paints=paints, door_end=True,
                   windows=[(1.5, 2.6, 1.1, 2.1, "front")])
    kit.stair(root, "Shop_Stair", Vector((-4.6, 2.2, 0.0)), 3.3, 3.4, yaw=0.32, width=1.05)
    kit.railing(root, "Shop_PlatformRail", Vector((-3.0, 2.3, 0.0)), Vector((3.0, 2.3, 0.0)), 3.3,
                height=1.05, materials=ops["steel_rust"], rng=rng)

    # Awning over the ground bay: lapped sheet on timber push-poles.
    for index, (x, y) in enumerate(((-2.6, -2.6), (2.6, -2.6))):
        kit.box(f"Shop_AwningPost{index}", (0.10, 0.10, 2.5), ops["timber_pale"], root,
                loc=(x, y, 1.25))
    kit.sheet_panel("Shop_Awning", 6.2, 2.2, ledger["paint_burnt_orange_88"], root,
                    loc=(0.0, -2.5, 2.5), pitch=0.28, depth=0.03, seed=8, dent=1.4)
    awning = bpy.data.objects["Shop_Awning"]
    awning.rotation_euler = Euler((math.radians(96.0), 0.0, 0.0), "XYZ")

    # Ground bay: workbench, tools, coiled hose, gas bottles, crates.
    kit.box("Shop_Bench", (3.2, 0.85, 0.10), ops["plywood"], root, loc=(-0.9, -1.2, 0.95))
    for side in (-1.4, 1.4):
        kit.box(f"Shop_BenchLeg{int(side * 10)}", (0.10, 0.75, 0.9), ops["timber"], root,
                loc=(-0.9 + side, -1.2, 0.45))
    kit.box("Shop_Vice", (0.32, 0.24, 0.22), ops["steel"], root, loc=(-2.1, -1.1, 1.12))
    for index, x in enumerate((-2.2, -1.8, 1.6)):
        kit.cylinder(f"Shop_Bottle{index}", 0.16, 1.05, ledger["paint_slate_blue_88"], root,
                     loc=(x, -0.6, 0.52), segments=14)
        kit.torus_ring(f"Shop_BottleRing{index}", 0.17, 0.02, ops["steel_rust"], root,
                       loc=(x, -0.6, 0.98))
    kit.spool(root, "Shop_Spool", (2.4, -1.6, 0.26), rng, radius=0.62)
    kit.crate(root, "Shop_Crate", (-2.6, 1.2, 0.0), (1.0, 0.8, 0.7), ops["reclaimed"], rng, yaw=0.2)
    kit.pallet(root, "Shop_Pallet", (1.8, 1.0, 0.0), rng, yaw=-0.3)
    kit.lamp_post(root, "Shop_Lamp", (2.9, -2.4, 0.0), 3.6, yaw=math.radians(120))
    for index in range(3):
        kit.bulb(root, f"Shop_Bulb{index}", (-1.4 + index * 1.4, -1.6, 2.35), ops, rng,
                 drop=0.35, power=16.0)
    kit.sign_board(root, "Shop_Sign", "REPAIRS", (2.2, 1.93, 4.5), 0.34,
                   ledger["paint_bone_35"], ledger["paint_charcoal_88"], yaw=0.0,
                   board_size=(2.2, 0.7))
    kit.laundry_line(root, "Shop_Laundry", (-2.8, 1.4, 2.3), (2.8, 1.4, 2.25), 0.25,
                     [ledger["cloth"], ledger["tarp_blue"]], rng, count=3)
    kit.satellite_dish(root, "Shop_Dish", (2.4, 1.4, 6.0), ops["galvanised"], rng, radius=0.48)
    kit.ac_unit(root, "Shop_AC", (-2.2, 1.8, 6.0), yaw=math.pi)
    kit.drum(root, "Shop_Drum", (-3.4, -2.6, 0.44), ledger["paint_tangerine_88"], rng)
    kit.tyre(root, "Shop_Tyre", (3.6, 1.9, 0.34), rng)
    kit.rubble(root, "Shop_Rubble", (-5.0, 5.0, -3.4, 3.2), rng, [ops["plywood"], ops["reclaimed"], ledger["galvanised"]], count=60)
    return root


# -----------------------------------------------------------------------------------------------------------------------
#                                                      MARKET ROW
# -----------------------------------------------------------------------------------------------------------------------


def build_market_row(seed: int = 83) -> bpy.types.Object:
    """Plate 1 passage: three trading bays under one lapped canopy, produce and bulbs."""
    ledger = scrap_ledger.build_ledger()
    ops = scrap_ledger.operators()
    rng = random.Random(seed)
    root = kit.empty("MarketRow")
    paints = [ledger["paint_mustard_62"]] * 3 + [ledger["paint_iso_teal_88"]] * 2 + \
             [ledger["paint_brick_red_62"]]

    for bay in range(3):
        x = -3.2 + bay * 3.2
        # Back counter and shelf unit per bay.
        kit.box(f"Market_Counter{bay}", (2.8, 0.9, 0.12), ops["plywood"], root,
                loc=(x, 0.95, 0.95))
        kit.box(f"Market_CounterFace{bay}", (2.8, 0.08, 0.92),
                paints[bay % len(paints)], root, loc=(x, 0.54, 0.48))
        kit.box(f"Market_CounterLip{bay}", (2.86, 0.14, 0.06), ops["timber_pale"], root,
                loc=(x, 0.50, 1.02))
        for index in range(3):
            kit.box(f"Market_Shelf{bay}_{index}", (2.6, 0.45, 0.05), ops["timber_pale"], root,
                    loc=(x, 1.75, 0.55 + index * 0.5))
        kit.sheet_wall(root, f"Market_Back{bay}", Vector((x - 1.45, 2.0, 0.0)),
                       Vector((x + 1.45, 2.0, 0.0)), 0.0, 2.6, [paints[bay % 4],
                                                                 paints[(bay + 1) % 4]], rng,
                       openings=[(0.55, 1.95, 1.15, 2.15)], bay=1.3, course=2.6,
                       framing=False, seed_base=70 + bay)
        kit.opening_dressing(root, f"Market_BackWin{bay}", Vector((x - 1.45, 2.0, 0.0)),
                             Vector((x + 1.45, 2.0, 0.0)), 0.0, (0.55, 1.95, 1.15, 2.15), rng,
                             glass=None, shutter=ops["plywood"])
        # Produce: crates of colour-blocked goods.
        for index in range(3):
            kit.crate(root, f"Market_Box{bay}_{index}", (x - 0.8 + index * 0.8, 0.9, 0.97),
                       (0.5, 0.45, 0.24), ops["plywood"], rng, yaw=rng.uniform(-0.2, 0.2))
            kit.box(f"Market_Goods{bay}_{index}", (0.42, 0.36, 0.12),
                    [ledger["paint_tangerine_62"], ledger["paint_mustard_62"],
                     ledger["paint_mint_patina_35"]][index], root,
                    loc=(x - 0.8 + index * 0.8, 0.9, 1.16))
        kit.bulb(root, f"Market_Bulb{bay}", (x, 1.2, 2.15), ops, rng, drop=0.45, power=20.0)
        kit.sign_board(root, f"Market_Sign{bay}", ["PRODUCE", "SUPPLY", "EXCHANGE"][bay],
                       (x, 1.95, 2.45), 0.26, ledger["paint_bone_35"],
                       ledger["paint_charcoal_88"], yaw=math.pi, board_size=(2.2, 0.5))

    # Continuous canopy: three lapped sheets on timber posts.
    for index in range(4):
        x = -5.0 + index * 3.2
        kit.box(f"Market_Post{index}", (0.11, 0.11, 2.75), ops["timber_pale"], root,
                loc=(x, -0.9, 1.38))
    for index in range(3):
        x = -3.2 + index * 3.2
        kit.canopy_sheet(f"Market_Canopy{index}", x - 1.6, x + 1.6, -1.5, 2.05, 2.34,
                         ledger["tarp_pale"] if index % 2 else ledger["tarp_olive"], root,
                         sag=0.14, pitch=0.62, seed=90 + index)
        kit.box(f"Market_Ridge{index}", (3.25, 0.08, 0.07), ops["timber"], root,
                loc=(x, 1.98, 2.96))
        kit.canopy_sheet(f"Market_Valance{index}", x - 1.6, x + 1.6, -1.55, -1.4, 2.30,
                         ledger["tarp_olive"], root, sag=0.02, seed=120 + index,
                         columns=4, rows=2)
    for index in range(4):
        x = -5.0 + index * 3.2
        kit.box(f"Market_Pole{index}", (0.07, 0.07, 2.6), ops["timber_pale"], root,
                loc=(x, -1.1, 1.3))
    kit.flat_panel("Market_Valance", 9.8, 0.45, ledger["tarp_olive"], root,
                   loc=(0.0, -1.05, 2.15), yaw=0.0, sag=0.05, seed=5, rows=2)
    for index in range(3):
        kit.cable_run(root, f"Market_Wire{index}", (-5.0, 1.2, 2.55 - index * 0.12),
                      (5.0, 1.2, 2.5 - index * 0.12), 0.01, ops["steel"], sag=0.3, segments=10)
    kit.drum(root, "Market_Drum", (4.6, -0.3, 0.44), ledger["paint_iso_teal_88"], rng)
    kit.pallet(root, "Market_Pallet", (-4.4, -0.6, 0.0), rng, yaw=0.4)
    kit.rubble(root, "Market_Rubble", (-5.6, 5.6, -2.0, 1.4), rng, [ops["plywood"], ops["reclaimed"], ledger["galvanised"]], count=50)
    return root


BUILDERS = {
    "gatehouse": build_gatehouse,
    "tower": build_neon_tower,
    "stilt": build_stilt_shack,
    "yard": build_tarp_yard,
    "workshop": build_stair_workshop,
    "market": build_market_row,
}
