"""====================================================================================================================================
                                                     TEXEL_SYNTHESIS.PY
====================================================================================================================================
🧩 Tileable PBR texel synthesis for the second Scrap Basin building batch.

The first batch leaned on flat shader colours, so painted sheet read as plastic.  This module
writes real maps instead: a paint/rust separation, galvanised zinc, plywood, reclaimed board,
tarpaulin, gravel and cloth.  Every map is periodic by construction (FFT blurs wrap, value-noise
grids wrap), so a 2 m panel can tile across a 12 m wall without a seam.

Storage shape: one *shade* set per surface family.  Paint hue is not baked in.  A set carries

    albedo.png     rust colour, unchanged by tint
    paint_mask.png 1.0 where intact paint survives, 0.0 where it has flaked to rust
    paint_shade.png mottling/fade multiplier applied only to the tinted paint
    roughness.png
    normal.png
    height.png      displacement for the shader bump (16 bit)

``scrap_ledger`` (scrap_ledger.py) rebuilds the Blender materials from these files and multiplies
the tint, which is how the batch gets teal / tangerine / mustard / mint variants from one texture.

Run:  python texel_synthesis.py [--size 1024] [--out texels]
"""

from __future__ import annotations

import argparse
import os
import struct
import zlib

import numpy as np

# -----------------------------------------------------------------------------------------------------------------------
#                                                    NOISE FIELD
# -----------------------------------------------------------------------------------------------------------------------


def _smoothstep(t: np.ndarray) -> np.ndarray:
    return t * t * (3.0 - 2.0 * t)


def periodic_value_noise(height: int, width: int, freq: int, rng: np.random.Generator) -> np.ndarray:
    """Bilinear value noise on a wrapping grid of ``freq`` x ``freq`` random cells."""
    grid = rng.random((freq, freq)).astype(np.float32)
    ys = np.arange(height, dtype=np.float32) * (freq / height)
    xs = np.arange(width, dtype=np.float32) * (freq / width)
    y0 = np.floor(ys).astype(np.int32)
    x0 = np.floor(xs).astype(np.int32)
    fy = _smoothstep(ys - y0)[:, None]
    fx = _smoothstep(xs - x0)[None, :]
    y1 = (y0 + 1) % freq
    x1 = (x0 + 1) % freq
    y0 %= freq
    x0 %= freq
    g00 = grid[np.ix_(y0, x0)]
    g10 = grid[np.ix_(y1, x0)]
    g01 = grid[np.ix_(y0, x1)]
    g11 = grid[np.ix_(y1, x1)]
    return (g00 * (1 - fx) + g01 * fx) * (1 - fy) + (g10 * (1 - fx) + g11 * fx) * fy


def fractal_field(height: int, width: int, base_freq: int, octaves: int, rng: np.random.Generator,
                  gain: float = 0.5, lacunarity: int = 2) -> np.ndarray:
    """Sum of periodic value-noise octaves, normalised to 0..1."""
    total = np.zeros((height, width), dtype=np.float32)
    amplitude = 1.0
    norm = 0.0
    freq = base_freq
    for _ in range(octaves):
        total += amplitude * periodic_value_noise(height, width, freq, rng)
        norm += amplitude
        amplitude *= gain
        freq *= lacunarity
    return total / norm


def anisotropic_field(height: int, width: int, freq_x: int, freq_y: int, rng: np.random.Generator,
                      octaves: int = 3) -> np.ndarray:
    """Noise stretched along one axis: ``freq_x`` cells across, ``freq_y`` down the image."""
    total = np.zeros((height, width), dtype=np.float32)
    amplitude = 1.0
    norm = 0.0
    for octave in range(octaves):
        grid = rng.random((max(1, freq_y << octave), max(1, freq_x << octave))).astype(np.float32)
        fy = grid.shape[0]
        fx = grid.shape[1]
        ys = np.arange(height, dtype=np.float32) * (fy / height)
        xs = np.arange(width, dtype=np.float32) * (fx / width)
        y0 = np.floor(ys).astype(np.int32)
        x0 = np.floor(xs).astype(np.int32)
        wy = _smoothstep(ys - y0)[:, None]
        wx = _smoothstep(xs - x0)[None, :]
        y1 = (y0 + 1) % fy
        x1 = (x0 + 1) % fx
        y0 %= fy
        x0 %= fx
        g00 = grid[np.ix_(y0, x0)]
        g10 = grid[np.ix_(y1, x0)]
        g01 = grid[np.ix_(y0, x1)]
        g11 = grid[np.ix_(y1, x1)]
        total += amplitude * ((g00 * (1 - wx) + g01 * wx) * (1 - wy) + (g10 * (1 - wx) + g11 * wx) * wy)
        norm += amplitude
        amplitude *= 0.5
    return total / norm


def fft_blur(field: np.ndarray, sigma: float) -> np.ndarray:
    """Wrap-around gaussian blur; keeps the tile seamless."""
    if sigma <= 0.0:
        return field
    height, width = field.shape
    fy = np.fft.fftfreq(height).astype(np.float32)[:, None]
    fx = np.fft.rfftfreq(width).astype(np.float32)[None, :]
    kernel = np.exp(-2.0 * (np.pi ** 2) * (sigma ** 2) * (fx * fx + fy * fy))
    return np.fft.irfft2(np.fft.rfft2(field) * kernel, s=field.shape).astype(np.float32)


def contrast(field: np.ndarray, low: float, high: float) -> np.ndarray:
    """Map ``low..high`` to 0..1 with a smooth shoulder at both ends."""
    span = max(1e-5, high - low)
    return np.clip(_smoothstep(np.clip((field - low) / span, 0.0, 1.0)), 0.0, 1.0).astype(np.float32)


def normal_from_height(height: np.ndarray, strength: float) -> np.ndarray:
    """Tangent-space normal map, encoded 0..1, from a wrap-around height field."""
    dy, dx = np.gradient(height.astype(np.float32))
    nx = -dx * strength
    ny = -dy * strength
    nz = np.ones_like(nx)
    length = np.sqrt(nx * nx + ny * ny + nz * nz)
    return np.stack([nx / length, ny / length, nz / length], axis=-1) * 0.5 + 0.5


def rgb(triple) -> np.ndarray:
    return np.array(triple, dtype=np.float32)


def mix(a: np.ndarray, b: np.ndarray, t: np.ndarray) -> np.ndarray:
    if t.ndim == 2:
        t = t[..., None]
    return a * (1.0 - t) + b * t


# -----------------------------------------------------------------------------------------------------------------------
#                                                    PNG WRITER
# -----------------------------------------------------------------------------------------------------------------------


def write_png(path: str, pixels: np.ndarray) -> None:
    """Write 8-bit RGB/RGBA or 16-bit gray PNG without external dependencies."""
    if pixels.dtype == np.uint16:
        channels = 1 if pixels.ndim == 2 else pixels.shape[2]
        depth = 16
        raw = pixels.astype(">u2").tobytes()
    else:
        channels = 1 if pixels.ndim == 2 else pixels.shape[2]
        depth = 8
        data = np.clip(pixels * 255.0 + 0.5, 0, 255).astype(np.uint8) if pixels.dtype.kind == "f" else pixels
        raw = data.tobytes()
    color_type = {1: 0, 3: 2, 4: 6}[channels]
    height, width = pixels.shape[:2]
    stride = width * channels * (2 if depth == 16 else 1)
    payload = bytearray()
    for row in range(height):
        payload.append(0)
        payload += raw[row * stride:(row + 1) * stride]

    def chunk(tag: bytes, body: bytes) -> bytes:
        return (struct.pack(">I", len(body)) + tag + body +
                struct.pack(">I", zlib.crc32(tag + body) & 0xFFFFFFFF))

    header = struct.pack(">IIBBBBB", width, height, depth, color_type, 0, 0, 0)
    with open(path, "wb") as handle:
        handle.write(b"\x89PNG\r\n\x1a\n")
        handle.write(chunk(b"IHDR", header))
        handle.write(chunk(b"IDAT", zlib.compress(bytes(payload), 6)))
        handle.write(chunk(b"IEND", b""))


def save_set(directory: str, name: str, textures: dict) -> None:
    os.makedirs(directory, exist_ok=True)
    for channel, pixels in textures.items():
        path = os.path.join(directory, f"{name}_{channel}.png")
        write_png(path, pixels)


# -----------------------------------------------------------------------------------------------------------------------
#                                                PAINTED SHEET METAL
# -----------------------------------------------------------------------------------------------------------------------


def _edge_field(size: int) -> np.ndarray:
    """0 in the middle of the sheet, rising to 1 along the four borders (bottom strongest)."""
    axis = np.minimum(np.arange(size, dtype=np.float32), np.arange(size, dtype=np.float32)[::-1]) / size
    horizontal = np.minimum(axis[:, None], axis[None, :])
    border = np.clip(1.0 - horizontal / 0.085, 0.0, 1.0) ** 0.9
    bottom = np.clip((np.arange(size, dtype=np.float32)[:, None] / size - 0.72) / 0.28, 0.0, 1.0) ** 1.6
    return np.clip(border * 0.7 + bottom * 0.5, 0.0, 1.0)


def streak_field(size: int, count: int, rng: np.random.Generator, decay: float) -> np.ndarray:
    """Soft rust runs. Each streak starts under a seam or fixing and fades as it runs downhill.

    The run is broken up by a slow vertical noise so a streak thickens, thins and dies instead of
    reading as a drawn pencil line.
    """
    field = np.zeros((size, size), dtype=np.float32)
    xs = np.arange(size, dtype=np.float32)
    rows = np.arange(size, dtype=np.float32)
    for _ in range(count):
        centre = float(rng.uniform(0.0, size))
        width = float(rng.uniform(0.004, 0.022)) * size
        start = float(rng.uniform(0.02, 0.9)) * size
        run = float(rng.uniform(0.10, 0.9)) * size
        strength = float(rng.uniform(0.20, 0.75))
        profile_y = np.clip((rows - start) / run, 0.0, 1.0)
        profile_y = np.where(rows < start, 0.0, np.exp(-2.6 * profile_y))
        distance = np.abs(((xs - centre + size * 0.5) % size) - size * 0.5)
        wobble = 1.0 + 0.35 * np.sin(rows / size * 6.283 * rng.uniform(1.0, 3.0) + rng.uniform(0.0, 6.28))
        profile_x = np.exp(-(distance ** 2) / (2.0 * (width * wobble)[None, :] ** 2)).astype(np.float32)
        field += strength * profile_y[:, None] * profile_x
    nub = fft_blur(fractal_field(size, size, 18, 4, rng), 1.5)
    return np.clip(field * (0.55 + decay) * (0.55 + 0.9 * nub), 0.0, 2.0)


def painted_sheet(size: int, rng: np.random.Generator, decay: float = 0.42) -> dict:
    """Painted sheet metal aged the way it actually fails.

    Rust does not flake off in continents.  It starts at the cut edge, at rivet lines running down
    from a leak, and in scratch fields, then runs downhill in narrow streaks.  Coverage is set by
    ``decay`` (0 = factory paint, 1 = mostly oxide).
    """
    edge = _edge_field(size) * (0.25 + 0.95 * fractal_field(size, size, 11, 4, rng))
    patch = contrast(fractal_field(size, size, 7, 5, rng), 0.56, 0.82)
    speck = contrast(fractal_field(size, size, 70, 4, rng), 0.60, 0.88)
    streak = streak_field(size, max(8, size // 16), rng, decay)
    pit = fractal_field(size, size, 130, 3, rng)
    fine = fractal_field(size, size, 40, 4, rng)
    broad = fractal_field(size, size, 4, 4, rng)
    grime = contrast(fractal_field(size, size, 5, 5, rng) * 0.7 + broad * 0.3, 0.45, 0.85)

    # 📝 Ragged edges: a fine field nudges the rust level so the paint boundary breaks into flecks
    # instead of the smooth contour a pure threshold would draw.
    rust = edge * 0.24 + patch * 0.30 + streak * 0.52 + speck * 0.16
    rust += 0.055 * (fractal_field(size, size, 26, 4, rng) - 0.5)
    rust = np.clip(rust * (0.50 + 1.20 * decay), 0.0, 1.0)
    # 📝 Threshold on a quantile rather than a fixed level, so ``decay`` means the same thing at 512
    # and 2048: the field's own distribution decides where the paint gives way.
    coverage = 0.05 + 0.45 * decay
    threshold = float(np.quantile(rust, 1.0 - coverage))
    span = max(1e-4, float(np.quantile(rust, min(1.0, 1.0 - coverage * 0.35)) - threshold))
    paint_mask = np.clip(1.0 - contrast(rust, threshold - span * 0.45, threshold + span * 0.55), 0.0, 1.0)

    # Oxide tones: near-black in the pits, orange bloom on fresh scabs, ochre dust on the crowns.
    rust_colour = mix(rgb((0.135, 0.070, 0.040)), rgb((0.40, 0.145, 0.045)),
                      contrast(speck * 0.35 + patch * 0.45 + fine * 0.2, 0.25, 0.75))
    rust_colour = mix(rust_colour, rgb((0.55, 0.30, 0.13)), contrast(pit, 0.60, 0.86)[..., None])
    rust_colour = mix(rust_colour, rgb((0.18, 0.17, 0.16)), (contrast(broad, 0.62, 0.9) * 0.4)[..., None])

    # Paint body stays neutral so the shader tint decides the hue; mottling and chalky fade live here.
    fade = 0.72 + 0.28 * fft_blur(fractal_field(size, size, 9, 5, rng), 1.6)
    chalk = contrast(fine * 0.5 + broad * 0.5, 0.45, 0.85)
    paint_rgb = np.repeat((0.86 * fade)[..., None], 3, axis=2)
    paint_rgb *= (0.9 + 0.2 * fft_blur(fractal_field(size, size, 3, 3, rng), 3.0))[..., None]
    paint_rgb = mix(paint_rgb, rgb((0.52, 0.50, 0.45)), (chalk * 0.35)[..., None])
    # Dust and grime settle at the bottom of the sheet and under the top rail.
    paint_rgb = mix(paint_rgb, rgb((0.28, 0.26, 0.22)), (edge * grime * 0.55)[..., None])

    albedo = mix(rust_colour, paint_rgb, paint_mask[..., None])
    # Chipped paint lip: a dark line on the paint side of every boundary.
    gradient = np.abs(np.gradient(paint_mask)[0]) + np.abs(np.gradient(paint_mask)[1])
    lip = np.clip(fft_blur(gradient, 0.7) * 11.0, 0.0, 1.0)
    albedo *= (1.0 - 0.5 * lip)[..., None]

    height = 0.20 * fft_blur(broad, 7.0) + 0.05 * fft_blur(fine, 1.0)
    height -= 0.16 * rust * fft_blur(pit, 0.9)
    height += 0.012 * paint_mask

    roughness = 0.36 + 0.40 * (1.0 - paint_mask) + 0.12 * fft_blur(fine, 1.2) - 0.08 * paint_mask
    roughness = np.clip(roughness, 0.14, 0.95)

    return {
        "albedo": np.clip(albedo, 0.0, 1.0),
        "paint_mask": paint_mask.astype(np.float32),
        "paint_shade": np.clip((0.70 + 0.30 * fade) * (0.95 + 0.05 * fine), 0.0, 1.4).astype(np.float32),
        "roughness": roughness.astype(np.float32),
        "normal": normal_from_height(height, 26.0),
        "height": np.clip(height * 0.5 + 0.5, 0.0, 1.0).astype(np.float32),
    }


def galvanised_sheet(size: int, rng: np.random.Generator) -> dict:
    """Weathered zinc: spangle crystals, white rust blooms, dulled sheen."""
    spangle = fractal_field(size, size, 26, 4, rng)
    bloom = fractal_field(size, size, 6, 6, rng)
    white_rust = contrast(bloom, 0.55, 0.78) * 0.75
    streak = fft_blur(anisotropic_field(size, size, 70, 4, rng), 3.0)
    grime = contrast(streak * 0.6 + bloom * 0.4, 0.35, 0.75)

    base = mix(rgb((0.55, 0.56, 0.55)), rgb((0.36, 0.37, 0.38)), spangle)
    base = mix(base, rgb((0.68, 0.68, 0.66)), white_rust[..., None])
    base = mix(base, rgb((0.20, 0.18, 0.15)), (grime * 0.7)[..., None])
    height = 0.10 * fft_blur(spangle, 1.2) + 0.05 * white_rust - 0.08 * grime
    return {
        "albedo": base,
        "paint_mask": np.ones((size, size), dtype=np.float32),
        "paint_shade": np.ones((size, size), dtype=np.float32),
        "roughness": np.clip(0.44 + 0.30 * white_rust + 0.16 * grime, 0.25, 0.9),
        "normal": normal_from_height(height, 14.0),
        "height": np.clip(height * 0.5 + 0.5, 0.0, 1.0).astype(np.float32),
    }


def plywood(size: int, rng: np.random.Generator) -> dict:
    """OSB/plywood: strand grain, delamination, water staining at one edge."""
    strands = anisotropic_field(size, size, 30, 6, rng, octaves=4)
    grain = anisotropic_field(size, size, 12, 2, rng, octaves=3)
    stain = fractal_field(size, size, 4, 6, rng)
    damp = contrast(fractal_field(size, size, 5, 5, rng) * 0.7 + grain * 0.3, 0.45, 0.8)
    tone = 0.52 + 0.22 * strands + 0.10 * grain
    base = np.stack([tone * 1.06, tone * 0.88, tone * 0.64], axis=-1)
    base = mix(base, rgb((0.30, 0.24, 0.17)), (damp * 0.65)[..., None])
    base = mix(base, rgb((0.62, 0.60, 0.55)), (contrast(stain, 0.55, 0.8) * 0.35)[..., None])
    height = 0.35 * fft_blur(strands, 1.0) + 0.2 * damp
    return {
        "albedo": base,
        "paint_mask": np.ones((size, size), dtype=np.float32),
        "paint_shade": np.ones((size, size), dtype=np.float32),
        "roughness": np.clip(0.62 + 0.25 * damp + 0.08 * strands, 0.4, 0.95),
        "normal": normal_from_height(height, 26.0),
        "height": np.clip(height * 0.5 + 0.5, 0.0, 1.0).astype(np.float32),
    }


def reclaimed_board(size: int, rng: np.random.Generator) -> dict:
    """Silvery weathered pine boards laid side by side, with nail bleed and gaps."""
    boards = 7
    grain = anisotropic_field(size, size, 4, 40, rng, octaves=4)
    grime = fractal_field(size, size, 6, 5, rng)
    rows = np.arange(size, dtype=np.float32)[:, None]
    bay = np.floor(rows * boards / size)
    bay_tone = (rng.random(int(boards)).astype(np.float32) - 0.5)
    tone = 0.56 + 0.18 * grain + 0.10 * bay_tone[bay.astype(np.int32)]
    base = np.stack([tone * 1.02, tone * 0.94, tone * 0.80], axis=-1)
    base = mix(base, rgb((0.34, 0.29, 0.22)), (contrast(grime, 0.45, 0.85) * 0.55)[..., None])
    seam = np.abs((rows * boards / size) % 1.0 - 0.5)
    gap = contrast(seam, 0.44, 0.5)
    base *= (1.0 - 0.75 * gap)[..., None]
    height = 0.30 * fft_blur(grain, 0.8) - 0.5 * gap + 0.2 * fft_blur(grime, 3.0)
    return {
        "albedo": base,
        "paint_mask": np.ones((size, size), dtype=np.float32),
        "paint_shade": np.ones((size, size), dtype=np.float32),
        "roughness": np.clip(0.66 + 0.2 * grime, 0.45, 0.95),
        "normal": normal_from_height(height, 30.0),
        "height": np.clip(height * 0.5 + 0.5, 0.0, 1.0).astype(np.float32),
    }


def tarpaulin(size: int, rng: np.random.Generator) -> dict:
    """Woven tarp with creases and dirt bloom; white so it takes any tint."""
    weave_x = np.sin(np.arange(size)[None, :] * np.pi * 0.85) * 0.5 + 0.5
    weave_y = np.sin(np.arange(size)[:, None] * np.pi * 0.85) * 0.5 + 0.5
    weave = (weave_x * weave_y).astype(np.float32)
    crease = fractal_field(size, size, 5, 5, rng)
    crease = np.abs(crease - 0.5) * 2.0
    dirt = fractal_field(size, size, 3, 6, rng)
    tone = 0.86 + 0.06 * weave - 0.10 * crease
    base = np.repeat(tone[..., None], 3, axis=2)
    base = mix(base, rgb((0.58, 0.55, 0.46)), (contrast(dirt, 0.5, 0.85) * 0.45)[..., None])
    height = 0.05 * weave - 0.55 * fft_blur(crease, 2.2)
    return {
        "albedo": base,
        "paint_mask": np.ones((size, size), dtype=np.float32),
        "paint_shade": np.ones((size, size), dtype=np.float32),
        "roughness": np.clip(0.60 + 0.18 * dirt, 0.4, 0.9),
        "normal": normal_from_height(height, 20.0),
        "height": np.clip(height * 0.5 + 0.5, 0.0, 1.0).astype(np.float32),
    }


def gravel_ground(size: int, rng: np.random.Generator) -> dict:
    """Packed dirt and gravel: pebble field over silty base, oil-darkened patches."""
    silt = fractal_field(size, size, 6, 6, rng)
    grit = fractal_field(size, size, 90, 3, rng)
    height = 0.25 * fft_blur(silt, 5.0) + 0.22 * grit
    # 📝 Low-frequency silt is kept very shallow: anything stronger repeats as a visible grid once
    # the plane tiles across 100 m, while pebbles and grain tile invisibly.
    base = np.stack([0.34 + 0.045 * silt + 0.11 * grit,
                     0.30 + 0.040 * silt + 0.10 * grit,
                     0.26 + 0.032 * silt + 0.09 * grit], axis=-1)
    # 📝 Pebbles are stamped as small raised discs; vectorised slicing keeps this to a few thousand
    # numpy writes instead of a per-pixel loop.
    for _ in range(1400):
        radius = int(rng.integers(2, 7))
        cy = int(rng.integers(0, size))
        cx = int(rng.integers(0, size))
        tone = float(rng.uniform(0.35, 0.72))
        ys = (np.arange(-radius, radius + 1) + cy) % size
        xs = (np.arange(-radius, radius + 1) + cx) % size
        gy, gx = np.meshgrid(np.arange(-radius, radius + 1), np.arange(-radius, radius + 1), indexing="ij")
        dome = np.clip(1.0 - (gx * gx + gy * gy) / (radius * radius + 1), 0.0, 1.0) ** 0.6
        patch = height[np.ix_(ys, xs)]
        height[np.ix_(ys, xs)] = np.maximum(patch, dome * 0.5)
        tint = np.stack([tone * 1.02, tone * 0.95, tone * 0.86], axis=-1)
        region = base[np.ix_(ys, xs)]
        base[np.ix_(ys, xs)] = mix(region, tint[None, None, :], (dome * 0.85)[..., None])
    oil = contrast(fractal_field(size, size, 9, 4, rng), 0.45, 0.9)
    base = mix(base, rgb((0.12, 0.11, 0.10)), (oil * 0.45)[..., None])
    return {
        "albedo": base,
        "paint_mask": np.ones((size, size), dtype=np.float32),
        "paint_shade": np.ones((size, size), dtype=np.float32),
        "roughness": np.clip(0.82 + 0.10 * grit - 0.45 * oil, 0.3, 0.98),
        "normal": normal_from_height(height, 34.0),
        "height": np.clip(height, 0.0, 1.0).astype(np.float32),
    }


def cloth(size: int, rng: np.random.Generator) -> dict:
    """Laundry cloth: soft weave, wash wear, no colour baked in."""
    weave = (np.sin(np.arange(size)[None, :] * np.pi * 1.7) * 0.5 + 0.5) * \
            (np.sin(np.arange(size)[:, None] * np.pi * 1.7) * 0.5 + 0.5)
    wear = fractal_field(size, size, 8, 4, rng)
    tone = 0.88 + 0.05 * weave - 0.06 * wear
    base = np.repeat(tone[..., None], 3, axis=2)
    height = 0.04 * weave + 0.06 * fft_blur(wear, 2.0)
    return {
        "albedo": base,
        "paint_mask": np.ones((size, size), dtype=np.float32),
        "paint_shade": np.ones((size, size), dtype=np.float32),
        "roughness": np.clip(0.78 + 0.12 * wear, 0.55, 0.95),
        "normal": normal_from_height(height, 10.0),
        "height": np.clip(height * 0.5 + 0.5, 0.0, 1.0).astype(np.float32),
    }


FAMILIES = {
    "painted_sheet": painted_sheet,
    "galvanised": galvanised_sheet,
    "plywood": plywood,
    "reclaimed": reclaimed_board,
    "tarpaulin": tarpaulin,
    "ground": gravel_ground,
    "cloth": cloth,
}


def main() -> None:
    parser = argparse.ArgumentParser(description="Synthesise tileable PBR texels for Scrap Basin.")
    parser.add_argument("--size", type=int, default=1024)
    parser.add_argument("--out", default=os.path.join(os.path.dirname(os.path.abspath(__file__)), "texels"))
    parser.add_argument("--seed", type=int, default=20261217)
    parser.add_argument("--only", default=None)
    arguments = parser.parse_args()

    rng = np.random.default_rng(arguments.seed)
    for name, factory in FAMILIES.items():
        if arguments.only and arguments.only != name:
            continue
        save_set(arguments.out, name, factory(arguments.size, rng))
        print(f"[texel] {name} {arguments.size}x{arguments.size}")


if __name__ == "__main__":
    main()
