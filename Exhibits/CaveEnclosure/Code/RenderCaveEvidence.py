#!/usr/bin/env python3
"""RenderCaveEvidence.py - raymarch the exported cave field into proof images.

Reads Results/cave-field.f32 (+ cave-field-meta.json) and Results/reference-cave.json
(written by CaveEnclosureValidation.mjs from the same generator the browser app
uses), then renders interior views by sphere-free fixed-step ray marching with
trilinear field samples, a top-down plan slice, and a developed longitudinal
section along entrance -> main -> crystal -> skylight.

Run:  python3 Exhibits/CaveEnclosure/Code/RenderCaveEvidence.py
Requires: numpy, Pillow (pip install numpy pillow, in a venv on Debian/Ubuntu).
These are raymarched evidence images of the generator field; they are not
browser GPU captures (no browser binary was available in the sandbox).
"""

import json
import math
import time
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont

HERE = Path(__file__).resolve().parent
RESULTS = HERE.parent / "Results"
IMAGES = HERE.parent / "Images"
IMAGES.mkdir(parents=True, exist_ok=True)

META = json.loads((RESULTS / "cave-field-meta.json").read_text())
SPEC = json.loads((RESULTS / "reference-cave.json").read_text())
ORIGIN = np.array(META["originMetres"], dtype=np.float64)
DIMS = META["dimensions"]  # [NX, NY, NZ]
CELL = float(META["cellSizeMetres"])
FIELD = np.fromfile(RESULTS / "cave-field.f32", dtype="<f4").reshape(DIMS[2], DIMS[1], DIMS[0])
assert FIELD.shape == (DIMS[2], DIMS[1], DIMS[0]), FIELD.shape

CHAMBERS = {c["name"]: c for c in SPEC["chambers"]}
BOUNDS_MIN = np.array(SPEC["bounds"]["minimum_m"], dtype=np.float64)
BOUNDS_MAX = np.array(SPEC["bounds"]["maximum_m"], dtype=np.float64)


def sample_field(points):
    """Trilinear sample of the exported field. points: (N, 3) float64 world XYZ."""
    gx = np.clip((points[:, 0] - ORIGIN[0]) / CELL, 0, DIMS[0] - 1.001)
    gy = np.clip((points[:, 1] - ORIGIN[1]) / CELL, 0, DIMS[1] - 1.001)
    gz = np.clip((points[:, 2] - ORIGIN[2]) / CELL, 0, DIMS[2] - 1.001)
    x0 = np.floor(gx).astype(np.int32)
    y0 = np.floor(gy).astype(np.int32)
    z0 = np.floor(gz).astype(np.int32)
    fx = (gx - x0).astype(np.float32)
    fy = (gy - y0).astype(np.float32)
    fz = (gz - z0).astype(np.float32)
    c000 = FIELD[z0, y0, x0]
    c100 = FIELD[z0, y0, x0 + 1]
    c010 = FIELD[z0, y0 + 1, x0]
    c110 = FIELD[z0, y0 + 1, x0 + 1]
    c001 = FIELD[z0 + 1, y0, x0]
    c101 = FIELD[z0 + 1, y0, x0 + 1]
    c011 = FIELD[z0 + 1, y0 + 1, x0]
    c111 = FIELD[z0 + 1, y0 + 1, x0 + 1]
    low = c000 + fx * (c100 - c000) + fy * (c010 - c000) + fx * fy * (c110 - c100 - c010 + c000)
    high = c001 + fx * (c101 - c001) + fy * (c011 - c001) + fx * fy * (c111 - c101 - c011 + c001)
    return low + fz * (high - low)


def floor_at(x, z, from_y):
    ys = np.arange(from_y, BOUNDS_MIN[1] - 1, -0.25)
    pts = np.column_stack([np.full_like(ys, x), ys, np.full_like(ys, z)])
    values = sample_field(pts)
    for i in range(1, len(ys)):
        if values[i - 1] < 0 <= values[i]:
            frac = values[i - 1] / (values[i - 1] - values[i])
            return float(ys[i - 1] + (ys[i] - ys[i - 1]) * frac)
    return None


def srgb_to_linear(hex_value):
    r = ((hex_value >> 16) & 255) / 255.0
    g = ((hex_value >> 8) & 255) / 255.0
    b = (hex_value & 255) / 255.0
    def conv(c):
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    return np.array([conv(r), conv(g), conv(b)], dtype=np.float64)


def raymarch_view(eye, look_at, lights, width=640, height=400, fov_y_deg=56.0, max_dist=62.0, step=0.5):
    eye = np.array(eye, dtype=np.float64)
    forward = np.array(look_at, dtype=np.float64) - eye
    forward = forward / np.linalg.norm(forward)
    world_up = np.array([0.0, 1.0, 0.0])
    if abs(np.dot(forward, world_up)) > 0.95:
        world_up = np.array([0.0, 0.0, -1.0])
    right = np.cross(forward, world_up)
    right = right / np.linalg.norm(right)
    true_up = np.cross(right, forward)
    tan_v = math.tan(math.radians(fov_y_deg) / 2.0)
    tan_h = tan_v * (width / height)
    xs = np.linspace(-tan_h, tan_h, width, dtype=np.float64)
    ys = np.linspace(tan_v, -tan_v, height, dtype=np.float64)
    grid_x, grid_y = np.meshgrid(xs, ys)
    dirs = (forward[None, None, :] + right[None, None, :] * grid_x[:, :, None]
            + true_up[None, None, :] * grid_y[:, :, None])
    dirs = dirs.reshape(-1, 3)
    dirs = dirs / np.linalg.norm(dirs, axis=1, keepdims=True)
    ray_count = dirs.shape[0]

    hit_t = np.full(ray_count, max_dist + 1.0, dtype=np.float64)
    alive = np.ones(ray_count, dtype=bool)
    steps = int(max_dist / step)
    for step_index in range(1, steps + 1):
        t = step_index * step
        idx = np.flatnonzero(alive)
        if idx.size == 0:
            break
        pts = eye[None, :] + dirs[idx] * t
        vals = sample_field(pts)
        hit_mask = vals >= 0
        hit_idx = idx[hit_mask]
        hit_t[hit_idx] = t - step  # start of the bracketing interval
        alive[hit_idx] = False

    hit_mask_all = hit_t <= max_dist
    image_lin = np.zeros((ray_count, 3), dtype=np.float64)
    # Escaped rays: warm daylight haze (shaft / mouth openings).
    escape_colour = srgb_to_linear(0xE8C88F) * 1.6
    image_lin[~hit_mask_all] = escape_colour

    hit_idx = np.flatnonzero(hit_mask_all)
    if hit_idx.size:
        lo_t = hit_t[hit_idx].copy()
        hi_t = lo_t + step
        hit_dirs = dirs[hit_idx]
        for _ in range(5):
            mid_t = 0.5 * (lo_t + hi_t)
            mid_pts = eye[None, :] + hit_dirs * mid_t[:, None]
            mid_vals = sample_field(mid_pts)
            inside = mid_vals < 0
            lo_t = np.where(inside, mid_t, lo_t)
            hi_t = np.where(inside, hi_t, mid_t)
        final_t = 0.5 * (lo_t + hi_t)
        hit_pos = eye[None, :] + hit_dirs * final_t[:, None]

        eps = 0.35
        grad = np.empty_like(hit_pos)
        for axis in range(3):
            plus = hit_pos.copy(); plus[:, axis] += eps
            minus = hit_pos.copy(); minus[:, axis] -= eps
            grad[:, axis] = sample_field(plus) - sample_field(minus)
        grad_len = np.linalg.norm(grad, axis=1, keepdims=True)
        grad_len[grad_len == 0] = 1.0
        normals = -grad / grad_len  # inward: toward the cavity

        # Rock shading: limestone strata bands warped by a cheap sin-hash mottle.
        px, py, pz = hit_pos[:, 0], hit_pos[:, 1], hit_pos[:, 2]
        mottle = (np.sin(px * 1.31 + np.sin(py * 0.83) * 2.0)
                  * np.sin(pz * 1.13 + np.sin(px * 0.71) * 2.0)
                  * np.sin(py * 2.17 + np.sin(pz * 0.57) * 1.6))
        band = 0.5 + 0.5 * np.sin(py * 0.55 * math.pi * 2 + mottle * 0.7)
        strata_amt = np.clip((band - 0.35) / 0.5, 0, 1) ** 2 * 0.30
        base = srgb_to_linear(0x8A7F72)
        strata = srgb_to_linear(0x6B5F4F)
        sediment = srgb_to_linear(0xB8A888)
        colour = base[None, :] * (1 - strata_amt[:, None]) + strata[None, :] * strata_amt[:, None]
        grain = np.sin(px * 23.7 + py * 17.3) * np.sin(pz * 21.1 - py * 13.7)
        colour = colour * (0.92 + 0.13 * (0.5 + 0.5 * mottle) + grain * 0.015)[:, None]
        floor_amt = np.clip((normals[:, 1] - 0.35) / 0.55, 0, 1) * 0.8
        colour = colour * (1 - floor_amt[:, None]) + sediment[None, :] * floor_amt[:, None]

        lighting = np.full((hit_pos.shape[0], 3), 0.16)  # faint ambient bounce
        # Hemisphere fill so ceilings are not pure black.
        hemi = (0.5 + 0.5 * normals[:, 1]) * 0.35
        lighting += hemi[:, None] * srgb_to_linear(0xCBB99A)[None, :]
        for light_pos, light_colour_hex, intensity, decay in lights:
            to_light = np.array(light_pos, dtype=np.float64)[None, :] - hit_pos
            dist = np.linalg.norm(to_light, axis=1)
            dist_safe = np.maximum(dist, 0.001)
            light_dir = to_light / dist_safe[:, None]
            diffuse = np.clip(np.sum(normals * light_dir, axis=1), 0, 1)
            atten = intensity / dist_safe ** decay
            lighting += (diffuse * atten)[:, None] * srgb_to_linear(light_colour_hex)[None, :]
        shaded = colour * lighting
        # Fog toward a dark warm tone with distance.
        fog_factor = np.exp(-((final_t * 0.017) ** 2))
        fog_colour = srgb_to_linear(0x141210)
        shaded = shaded * fog_factor[:, None] + fog_colour[None, :] * (1 - fog_factor[:, None])
        image_lin[hit_idx] = shaded

    # ACES-ish filmic curve + sRGB encode.
    img = image_lin.reshape(height, width, 3)
    img = img * (2.51 * img + 0.03) / (img * (2.43 * img + 0.59) + 0.14)
    img = np.clip(img, 0, 1)
    img = img ** (1.0 / 2.2)
    return Image.fromarray((img * 255).astype(np.uint8), mode="RGB")


def chamber(name):
    return CHAMBERS[name]


def chamber_eye(chamber_name, toward_name, fraction=0.45, height_above_floor=2.0):
    target = chamber(chamber_name)
    toward = chamber(toward_name)
    centre = np.array(target["centre_m"], dtype=np.float64)
    radii = np.array(target["radii_m"], dtype=np.float64)
    direction = np.array(toward["centre_m"], dtype=np.float64) - centre
    direction[1] = 0.0
    length = np.linalg.norm(direction) or 1.0
    direction = direction / length
    eye_xz = centre + direction * radii * fraction
    eye_xz[1] = centre[1]
    floor_y = floor_at(float(eye_xz[0]), float(eye_xz[2]), float(centre[1]))
    eye_y = (floor_y + height_above_floor) if floor_y is not None else centre[1]
    return np.array([eye_xz[0], eye_y, eye_xz[2]]), centre


def render_all_views():
    outputs = {}
    # 1. Main Chamber: high vantage south of centre looking down across the bowl.
    main_centre = np.array(chamber("Main Chamber")["centre_m"], dtype=np.float64)
    main_radii = np.array(chamber("Main Chamber")["radii_m"], dtype=np.float64)
    entrance_centre = np.array(chamber("Entrance Threshold")["centre_m"], dtype=np.float64)
    to_entrance = entrance_centre - main_centre
    to_entrance[1] = 0.0
    to_entrance = to_entrance / (np.linalg.norm(to_entrance) or 1.0)
    eye = main_centre + to_entrance * main_radii * 0.3
    eye[1] = main_centre[1] + 4.2
    look = np.array(chamber("Echo Chamber")["centre_m"], dtype=np.float64)
    look[1] = main_centre[1] - 2.0
    outputs["MainChamberView"] = raymarch_view(
        eye, look,
        lights=[(eye + np.array([0.3, 0.5, 0.0]), 0xFFD9A0, 34.0, 1.7),
                (np.array(chamber("Echo Chamber")["centre_m"]) + np.array([0.0, 2.0, 0.0]), 0xBFD8FF, 14.0, 1.8)],
        fov_y_deg=66.0)
    print("rendered MainChamberView from", eye, flush=True)

    # 2. Crystal Grotto: from its north-east floor looking back south-west
    # toward the Grotto Passage doorway, so the frame has depth and a portal.
    grotto_centre = np.array(chamber("Crystal Grotto")["centre_m"], dtype=np.float64)
    grotto_radii = np.array(chamber("Crystal Grotto")["radii_m"], dtype=np.float64)
    main_centre_g = np.array(chamber("Main Chamber")["centre_m"], dtype=np.float64)
    toward_main = main_centre_g - grotto_centre
    toward_main[1] = 0.0
    toward_main = toward_main / (np.linalg.norm(toward_main) or 1.0)
    eye2_xz = grotto_centre - toward_main * grotto_radii * 0.5
    grotto_floor = floor_at(float(eye2_xz[0]), float(eye2_xz[2]), float(grotto_centre[1]))
    eye2 = np.array([eye2_xz[0], (grotto_floor + 2.2) if grotto_floor is not None else grotto_centre[1], eye2_xz[2]])
    look2 = grotto_centre + toward_main * grotto_radii * 0.85
    look2[1] = grotto_centre[1] - 2.0
    outputs["GrottoView"] = raymarch_view(
        eye2, look2,
        lights=[(eye2 + np.array([0.3, 0.4, 0.0]), 0xFFD9A0, 22.0, 1.7),
                (grotto_centre + np.array([0.0, 1.0, 0.0]), 0xC86AFF, 10.0, 1.8)],
        fov_y_deg=62.0)
    print("rendered GrottoView from", eye2, flush=True)

    # 3. Skylight Chamber looking up the shaft toward daylight.
    sky = chamber("Skylight Chamber")
    sky_centre = np.array(sky["centre_m"], dtype=np.float64)
    sky_floor = floor_at(float(sky_centre[0]), float(sky_centre[2]), float(sky_centre[1]))
    eye3 = sky_centre + np.array([2.5, 0.0, 3.0])
    eye3[1] = (sky_floor + 2.2) if sky_floor is not None else sky_centre[1]
    look3 = np.array([sky_centre[0], BOUNDS_MAX[1] - 1.0, sky_centre[2]])
    outputs["SkylightView"] = raymarch_view(
        eye3, look3,
        lights=[(np.array([sky_centre[0], BOUNDS_MAX[1] + 2.0, sky_centre[2]]), 0xFFE6BB, 260.0, 1.2),
                (eye3 + np.array([0.3, 0.4, 0.0]), 0xFFD9A0, 14.0, 1.7)],
        fov_y_deg=62.0)
    print("rendered SkylightView from", eye3, flush=True)
    return outputs


def plan_slice(width=860, height=930, slice_y=1.0):
    xs = np.linspace(BOUNDS_MIN[0], BOUNDS_MAX[0], width)
    zs = np.linspace(BOUNDS_MIN[2], BOUNDS_MAX[2], height)
    grid_x, grid_z = np.meshgrid(xs, zs)
    pts = np.column_stack([grid_x.ravel(), np.full(grid_x.size, slice_y), grid_z.ravel()])
    vals = sample_field(pts).reshape(height, width)
    img = np.zeros((height, width, 3), dtype=np.float64)
    rock = np.array([38.0, 31.0, 24.0])
    img[:] = rock
    cavity = vals < 0
    depth = np.clip(-vals / 4.5, 0, 1)
    glow = np.array([216.0, 179.0, 122.0])
    base_cav = np.array([52.0, 46.0, 38.0])
    cav_colour = base_cav[None, None, :] + (glow - base_cav)[None, None, :] * (depth[:, :, None] ** 1.5)
    img[cavity] = cav_colour[cavity]
    image = Image.fromarray(np.clip(img, 0, 255).astype(np.uint8), mode="RGB")
    draw = ImageDraw.Draw(image)
    fsize = 21
    try:
        font = ImageFont.load_default(size=fsize)
        small_font = ImageFont.load_default(size=17)
    except (TypeError, AttributeError):
        font = ImageFont.load_default()
        small_font = font
    for name, ch in CHAMBERS.items():
        cx, cy, cz = ch["centre_m"]
        if abs(cy - slice_y) > ch["radii_m"][1] + 3.5:
            continue
        px = (cx - BOUNDS_MIN[0]) / (BOUNDS_MAX[0] - BOUNDS_MIN[0]) * width
        py = (cz - BOUNDS_MIN[2]) / (BOUNDS_MAX[2] - BOUNDS_MIN[2]) * height
        r = 7
        draw.ellipse([px - r, py - r, px + r, py + r], fill=(255, 255, 255), outline=(20, 16, 10), width=2)
        draw.text((px + 12, py - 9), name.replace(" Chamber", ""), fill=(255, 246, 224), font=small_font)
    draw.text((14, 12), f"PLAN SLICE  y = {slice_y:.1f} m   (bright = deep cavity, dark = rock)", fill=(255, 240, 210), font=font)
    return image


def developed_section(width=1180, height=520):
    route_names = ["Entrance Threshold", "Main Chamber", "Crystal Grotto", "Skylight Chamber"]
    route_pts = [np.array(CHAMBERS[name]["centre_m"], dtype=np.float64) for name in route_names]
    route_pts_xz = [p[[0, 2]] for p in route_pts]
    seg_lengths = [float(np.linalg.norm(route_pts_xz[i + 1] - route_pts_xz[i])) for i in range(len(route_pts_xz) - 1)]
    total_length = sum(seg_lengths)
    cumdist = [0.0]
    for seg_len in seg_lengths:
        cumdist.append(cumdist[-1] + seg_len)

    pad_before = 5.0
    pad_after = 7.0
    distances = np.linspace(-pad_before, total_length + pad_after, width)
    heights = np.linspace(BOUNDS_MAX[1] - 2, BOUNDS_MIN[1] + 1, height)
    sampled_x = np.empty(width)
    sampled_z = np.empty(width)
    for seg_index in range(len(seg_lengths)):
        seg_lower = cumdist[seg_index] if seg_index > 0 else -pad_before
        seg_upper = cumdist[seg_index + 1] if seg_index + 1 < len(seg_lengths) else total_length + pad_after
        in_seg = (distances >= seg_lower) & (distances <= seg_upper)
        frac = np.clip((distances[in_seg] - cumdist[seg_index]) / seg_lengths[seg_index], 0, 1)
        sampled_x[in_seg] = route_pts_xz[seg_index][0] * (1 - frac) + route_pts_xz[seg_index + 1][0] * frac
        sampled_z[in_seg] = route_pts_xz[seg_index][1] * (1 - frac) + route_pts_xz[seg_index + 1][1] * frac
    grid_d, grid_h = np.meshgrid(distances, heights)
    pts = np.column_stack([sampled_x[np.tile(np.arange(width), height)],
                           grid_h.ravel(),
                           sampled_z[np.tile(np.arange(width), height)]])
    vals = sample_field(pts).reshape(height, width)
    img = np.zeros((height, width, 3), dtype=np.float64)
    img[:] = np.array([38.0, 31.0, 24.0])
    cavity = vals < 0
    depth = np.clip(-vals / 4.5, 0, 1)
    glow = np.array([216.0, 179.0, 122.0])
    base_cav = np.array([52.0, 46.0, 38.0])
    cav_colour = base_cav[None, None, :] + (glow - base_cav)[None, None, :] * (depth[:, :, None] ** 1.5)
    img[cavity] = cav_colour[cavity]
    image = Image.fromarray(np.clip(img, 0, 255).astype(np.uint8), mode="RGB")
    draw = ImageDraw.Draw(image)
    try:
        font = ImageFont.load_default(size=21)
        small_font = ImageFont.load_default(size=17)
    except (TypeError, AttributeError):
        font = ImageFont.load_default()
        small_font = font

    def path_distance_of(point_xz):
        best = (1e18, 0.0)
        for seg_index in range(len(seg_lengths)):
            a = route_pts_xz[seg_index]
            b = route_pts_xz[seg_index + 1]
            ab = b - a
            denom = float(np.dot(ab, ab)) or 1.0
            frac = float(np.clip(np.dot(point_xz - a, ab) / denom, 0, 1))
            proj = a + ab * frac
            dist_sq = float(np.sum((point_xz - proj) ** 2))
            if dist_sq < best[0]:
                best = (dist_sq, cumdist[seg_index] + frac * seg_lengths[seg_index])
        return best[1]

    y_top = BOUNDS_MAX[1] - 2
    y_bottom = BOUNDS_MIN[1] + 1
    for name in route_names:
        ch = CHAMBERS[name]
        cx, cy, cz = ch["centre_m"]
        dist_along = path_distance_of(np.array([cx, cz]))
        px = (dist_along + pad_before) / (total_length + pad_before + pad_after) * width
        py = (y_top - cy) / (y_top - y_bottom) * height
        r = 7
        draw.ellipse([px - r, py - r, px + r, py + r], fill=(255, 255, 255), outline=(20, 16, 10), width=2)
        label_text = name.replace(" Chamber", "")
        if px > width - 210:
            draw.text((px - 14, py - 9), label_text, fill=(255, 246, 224), font=small_font, anchor="rm")
        else:
            draw.text((px + 12, py - 9), label_text, fill=(255, 246, 224), font=small_font)
    draw.text((14, 12), "DEVELOPED SECTION  entrance -> main -> crystal -> skylight (unfolded route)", fill=(255, 240, 210), font=font)
    draw.text((14, height - 34), f"route length {total_length:.0f} m", fill=(255, 240, 210), font=small_font)
    return image


def main():
    started = time.time()
    views = render_all_views()
    for name, image in views.items():
        image.save(IMAGES / f"{name}.png")
        print(f"saved Images/{name}.png {image.size}", flush=True)

    plan = plan_slice()
    plan.save(IMAGES / "PlanSlice.png")
    print("saved Images/PlanSlice.png", plan.size, flush=True)

    section = developed_section()
    section.save(IMAGES / "DevelopedSection.png")
    print("saved Images/DevelopedSection.png", section.size, flush=True)

    # Proof sheet montage.
    sheet_w = 1680
    sheet_h = 2020
    sheet = Image.new("RGB", (sheet_w, sheet_h), (18, 20, 19))
    draw = ImageDraw.Draw(sheet)
    try:
        title_font = ImageFont.load_default(size=26)
        caption_font = ImageFont.load_default(size=20)
    except (TypeError, AttributeError):
        title_font = ImageFont.load_default()
        caption_font = title_font
    draw.text((24, 16), "FRONTIER CAVE ENCLOSURE - FIELD EVIDENCE (seed 7, limestone)", fill=(240, 237, 230), font=title_font)
    draw.text((24, 52), "Raymarched from the exported generator field (cave-field.f32, 0.85 m cells). Not a browser capture.", fill=(170, 175, 168), font=caption_font)

    def paste(image, box, caption):
        x, y, w, h = box
        sheet.paste(image.resize((w, h)), (x, y))
        draw.rectangle([x, y + h + 4, x + w, y + h + 34], fill=(24, 26, 25))
        draw.text((x + 8, y + h + 9), caption, fill=(216, 179, 122), font=caption_font)

    row_y = 92
    paste(views["MainChamberView"], (24, row_y, 800, 500), "Main Chamber interior - raymarched field render")
    paste(views["SkylightView"], (856, row_y, 800, 500), "Skylight Chamber looking up the shaft")
    row_y += 548
    paste(views["GrottoView"], (24, row_y, 800, 500), "Crystal Grotto interior (limestone profile)")
    plan_h = 500
    plan_w = round(plan_h * plan.width / plan.height)
    plan_x = 856 + (800 - plan_w) // 2
    sheet.paste(plan.resize((plan_w, plan_h)), (plan_x, row_y))
    draw.rectangle([plan_x, row_y + plan_h + 4, plan_x + plan_w, row_y + plan_h + 34], fill=(24, 26, 25))
    draw.text((plan_x + 8, row_y + plan_h + 9), "Plan slice y=1 m - branching chambers + loop", fill=(216, 179, 122), font=caption_font)
    row_y += 548
    section_w = sheet_w - 48
    section_h = round(section_w * section.height / section.width)
    sheet.paste(section.resize((section_w, section_h)), (24, row_y))
    draw.rectangle([24, row_y + section_h + 4, 24 + section_w, row_y + section_h + 34], fill=(24, 26, 25))
    draw.text((32, row_y + section_h + 9), "Developed section along entrance -> main -> crystal -> skylight", fill=(216, 179, 122), font=caption_font)
    footer_y = row_y + section_h + 48
    draw.text((24, footer_y), "8 chambers, 12 passages, one northern loop, skylight shaft, entrance mouth.", fill=(170, 175, 168), font=caption_font)
    draw.text((24, footer_y + 28), "Generator: Experimental/CaveEnclosure/cave-enclosure.js - specification: Exhibits/CaveEnclosure/Results/reference-cave.json", fill=(170, 175, 168), font=caption_font)
    sheet.save(IMAGES / "CaveEnclosureProofSheet.png")
    print("saved Images/CaveEnclosureProofSheet.png", sheet.size, flush=True)
    print(f"done in {time.time() - started:.1f} s")


if __name__ == "__main__":
    main()
