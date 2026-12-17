"""====================================================================================================================================
                                                      SCRAP_LEDGER.PY
====================================================================================================================================
🧩 Material ledger for the second Scrap Basin batch: tint-driven sheet metal and surface families.

Every surface family is rebuilt from the texels written by ``texel_synthesis.py``.  The paint hue is
a shader constant, not a baked image, so one 1024 px paint set yields teal, tangerine, mustard, mint,
slate and bone panels that still share the same rust pattern logic.  Object Info > Random breaks the
hue into a per-panel range, which is what stops a facade reading as one flat colour.

Families
    painted_sheet(hue, decay)   corrugated sheet in any paint colour
    galvanised()                bare zinc, spangle and white rust
    plywood()                   OSB/plywood sheet
    reclaimed()                 weathered pine boards
    tarpaulin()                 woven tarp, tinted per hanging
    ground()                    gravel and dirt
    cloth()                     laundry
    operators                   glass, dark interior, steel, concrete, emission, plastic film
"""

from __future__ import annotations

import os

import bpy

HERE = os.path.dirname(os.path.abspath(__file__))
TEXELS = os.path.join(HERE, "texels")

# Weathered container paints: desaturated, dusty, never a web-safe primary.
PAINTS = {
    "iso_teal": (0.080, 0.290, 0.320),
    "cyan_patina": (0.140, 0.420, 0.440),
    "mint_patina": (0.200, 0.400, 0.320),
    "tangerine": (0.470, 0.165, 0.045),
    "burnt_orange": (0.470, 0.135, 0.045),
    "mustard": (0.360, 0.245, 0.060),
    "brick_red": (0.380, 0.095, 0.070),
    "slate_blue": (0.095, 0.165, 0.260),
    "forest": (0.085, 0.180, 0.105),
    "bone": (0.560, 0.520, 0.460),
    "bare_zinc": (0.330, 0.335, 0.335),
    "charcoal": (0.045, 0.048, 0.050),
}

_CACHE: dict = {}


# -----------------------------------------------------------------------------------------------------------------------
#                                                    NODE HELPERS
# -----------------------------------------------------------------------------------------------------------------------


def _image(channel: str, family: str, non_color: bool) -> bpy.types.Image:
    key = f"{family}_{channel}"
    if key in _CACHE:
        return _CACHE[key]
    path = os.path.join(TEXELS, f"{family}_{channel}.png")
    image = bpy.data.images.load(path, check_existing=True)
    image.colorspace_settings.name = "Non-Color" if non_color else "sRGB"
    _CACHE[key] = image
    return image


def _node(tree, kind: str, location, **inputs):
    node = tree.nodes.new(kind)
    node.location = location
    for name, setting in inputs.items():
        if hasattr(node, name):
            setattr(node, name, setting)
    return node


def _tex_nodes(tree, family: str, hue_node, albedo_key: str = "albedo"):
    """Shared albedo/roughness/normal/bump stack for one texel family."""
    coordinates = _node(tree, "ShaderNodeTexCoord", (-1500, 0))
    mapping = _node(tree, "ShaderNodeMapping", (-1320, 0))

    albedo = _node(tree, "ShaderNodeTexImage", (-1100, 260), image=_image(albedo_key, family, False),
                   interpolation="Cubic", extension="REPEAT")
    roughness = _node(tree, "ShaderNodeTexImage", (-1100, -80), image=_image("roughness", family, True),
                      interpolation="Linear", extension="REPEAT")
    normal = _node(tree, "ShaderNodeTexImage", (-1100, -400), image=_image("normal", family, True),
                   interpolation="Linear", extension="REPEAT")
    height = _node(tree, "ShaderNodeTexImage", (-1100, -700), image=_image("height", family, True),
                   interpolation="Linear", extension="REPEAT")
    bump = _node(tree, "ShaderNodeBump", (-640, -620))
    bump.inputs["Strength"].default_value = 0.32
    bump.inputs["Distance"].default_value = 0.006

    tree.links.new(coordinates.outputs["UV"], mapping.inputs["Vector"])
    for node in (albedo, roughness, normal, height):
        tree.links.new(mapping.outputs["Vector"], node.inputs["Vector"])
    tree.links.new(height.outputs["Color"], bump.inputs["Height"])
    tree.links.new(normal.outputs["Color"], bump.inputs["Normal"])
    return albedo, roughness, normal, bump, mapping


# -----------------------------------------------------------------------------------------------------------------------
#                                                PAINTED SHEET MATERIAL
# -----------------------------------------------------------------------------------------------------------------------


def painted_sheet(hue: str, decay: float = 0.55, family: str = "painted_sheet") -> bpy.types.Material:
    key = f"{family}|{hue}|{decay:.2f}"
    if key in _CACHE:
        return _CACHE[key]
    paint = PAINTS[hue if hue in PAINTS else "iso_teal"]
    material = bpy.data.materials.new(f"ScrapPaint_{hue}_{int(decay * 100):02d}")
    material.use_nodes = True
    tree = material.node_tree
    tree.nodes.clear()
    output = _node(tree, "ShaderNodeOutputMaterial", (600, 0))
    shader = _node(tree, "ShaderNodeBsdfPrincipled", (280, 0))

    albedo, roughness, normal, bump, mapping = _tex_nodes(tree, family, None)
    mapping.inputs["Scale"].default_value = (1.0, 1.0, 1.0)

    paint_mask = _node(tree, "ShaderNodeTexImage", (-1100, 560), image=_image("paint_mask", family, True),
                       interpolation="Linear", extension="REPEAT")
    paint_shade = _node(tree, "ShaderNodeTexImage", (-1100, 860), image=_image("paint_shade", family, True),
                        interpolation="Linear", extension="REPEAT")
    for image_node in (paint_mask, paint_shade):
        tree.links.new(mapping.outputs["Vector"], image_node.inputs["Vector"])

    # Per-panel hue and value spread: two shades either side of the nominal paint.
    object_info = _node(tree, "ShaderNodeObjectInfo", (-1100, 1120))
    random_tone = _node(tree, "ShaderNodeMapRange", (-860, 1120))
    random_tone.inputs["To Min"].default_value = 0.72
    random_tone.inputs["To Max"].default_value = 1.22
    tree.links.new(object_info.outputs["Random"], random_tone.inputs["Value"])

    tint = _node(tree, "ShaderNodeMix", (-620, 1050), data_type="RGBA", blend_type="MULTIPLY")
    tint.inputs["Factor"].default_value = 1.0
    tint.inputs[6].default_value = (*paint, 1.0)
    tree.links.new(random_tone.outputs["Result"], tint.inputs[7])

    tinted = _node(tree, "ShaderNodeMix", (-620, 760), data_type="RGBA", blend_type="MULTIPLY")
    tinted.inputs["Factor"].default_value = 1.0
    tree.links.new(tint.outputs[2], tinted.inputs[6])
    tree.links.new(paint_shade.outputs["Color"], tinted.inputs[7])

    base = _node(tree, "ShaderNodeMix", (-380, 500), data_type="RGBA")
    base.inputs["Factor"].default_value = 0.0
    tree.links.new(paint_mask.outputs["Color"], base.inputs["Factor"])
    tree.links.new(albedo.outputs["Color"], base.inputs[6])
    tree.links.new(tinted.outputs[2], base.inputs[7])

    tree.links.new(base.outputs[2], shader.inputs["Base Color"])
    tree.links.new(roughness.outputs["Color"], shader.inputs["Roughness"])
    shader.inputs["Metallic"].default_value = 0.0
    tree.links.new(bump.outputs["Normal"], shader.inputs["Normal"])
    tree.links.new(shader.outputs[0], output.inputs["Surface"])

    _CACHE[key] = material
    return material


# -----------------------------------------------------------------------------------------------------------------------
#                                              UNTINTED SURFACE FAMILIES
# -----------------------------------------------------------------------------------------------------------------------


def simple(family: str, name: str, tint=(1.0, 1.0, 1.0), roughness_scale: float = 1.0,
           bump_strength: float = 0.32, metallic: float = 0.0, spread: float = 0.0) -> bpy.types.Material:
    """A texel family multiplied by a tint, with optional per-object value spread."""
    key = f"simple|{family}|{name}|{tint}|{spread}"
    if key in _CACHE:
        return _CACHE[key]
    material = bpy.data.materials.new(name)
    material.use_nodes = True
    tree = material.node_tree
    tree.nodes.clear()
    output = _node(tree, "ShaderNodeOutputMaterial", (600, 0))
    shader = _node(tree, "ShaderNodeBsdfPrincipled", (280, 0))
    albedo, roughness, normal, bump, _mapping = _tex_nodes(tree, family, None)
    bump.inputs["Strength"].default_value = bump_strength

    tinted = _node(tree, "ShaderNodeMix", (-620, 1180), data_type="RGBA", blend_type="MULTIPLY")
    tinted.inputs["Factor"].default_value = 1.0
    tinted.inputs[7].default_value = (*tint, 1.0)
    tree.links.new(albedo.outputs["Color"], tinted.inputs[6])

    if spread > 0.0:
        info = _node(tree, "ShaderNodeObjectInfo", (-1100, 1420))
        tone = _node(tree, "ShaderNodeMapRange", (-860, 1420))
        tone.inputs["To Min"].default_value = 1.0 - spread
        tone.inputs["To Max"].default_value = 1.0 + spread
        tree.links.new(info.outputs["Random"], tone.inputs["Value"])
        varied = _node(tree, "ShaderNodeMix", (-380, 1180), data_type="RGBA", blend_type="MULTIPLY")
        varied.inputs["Factor"].default_value = 1.0
        tree.links.new(tinted.outputs[2], varied.inputs[6])
        tree.links.new(tone.outputs["Result"], varied.inputs[7])
        tree.links.new(varied.outputs[2], shader.inputs["Base Color"])
    else:
        tree.links.new(tinted.outputs[2], shader.inputs["Base Color"])

    if roughness_scale != 1.0:
        scaled = _node(tree, "ShaderNodeMath", (-380, -120), operation="MULTIPLY")
        scaled.inputs[1].default_value = roughness_scale
        tree.links.new(roughness.outputs["Color"], scaled.inputs[0])
        tree.links.new(scaled.outputs[0], shader.inputs["Roughness"])
    else:
        tree.links.new(roughness.outputs["Color"], shader.inputs["Roughness"])
    shader.inputs["Metallic"].default_value = metallic
    tree.links.new(bump.outputs["Normal"], shader.inputs["Normal"])
    tree.links.new(shader.outputs[0], output.inputs["Surface"])
    _CACHE[key] = material
    return material


def flat(name: str, colour, roughness: float = 0.6, metallic: float = 0.0, specular: float = 0.5,
         emission=None, emission_strength: float = 0.0, alpha: float = 1.0) -> bpy.types.Material:
    key = f"flat|{name}|{colour}|{roughness}|{metallic}|{emission}|{alpha}"
    if key in _CACHE:
        return _CACHE[key]
    material = bpy.data.materials.new(name)
    material.use_nodes = True
    tree = material.node_tree
    shader = tree.nodes["Principled BSDF"]
    shader.inputs["Base Color"].default_value = (*colour, 1.0)
    shader.inputs["Roughness"].default_value = roughness
    shader.inputs["Metallic"].default_value = metallic
    shader.inputs["Specular IOR Level"].default_value = specular
    if emission is not None:
        shader.inputs["Emission Color"].default_value = (*emission, 1.0)
        shader.inputs["Emission Strength"].default_value = emission_strength
    if alpha < 1.0:
        shader.inputs["Alpha"].default_value = alpha
        material.blend_method = "BLEND"
    _CACHE[key] = material
    return material


# -----------------------------------------------------------------------------------------------------------------------
#                                                   OPERATOR SET
# -----------------------------------------------------------------------------------------------------------------------


def operators() -> dict:
    """Fixed set of secondary surfaces: glass, interiors, framing steel, plastics, lights."""
    if "operators" in _CACHE:
        return _CACHE["operators"]
    set_ = {
        "glass": flat("ScrapGlass_Dirty", (0.012, 0.015, 0.015), roughness=0.34, metallic=0.0,
                      specular=0.35),
        "interior": flat("ScrapInterior_Void", (0.006, 0.006, 0.006), roughness=0.95),
        # 📝 A faint warm liner sits behind every opening; without it the saw-cut windows read as
        # pure black holes rather than dim rooms.
        "interior_glow": flat("ScrapInterior_Glow", (0.020, 0.016, 0.012), roughness=0.9,
                              emission=(1.0, 0.62, 0.34), emission_strength=0.55),
        "steel": flat("ScrapSteel_Frame", (0.055, 0.058, 0.060), roughness=0.62, metallic=0.75),
        "steel_rust": flat("ScrapSteel_Oxide", (0.115, 0.058, 0.030), roughness=0.86, metallic=0.35),
        "timber": flat("ScrapTimber_Cut", (0.135, 0.098, 0.062), roughness=0.82),
        "timber_pale": flat("ScrapTimber_Silvered", (0.28, 0.26, 0.22), roughness=0.84),
        "concrete": flat("ScrapConcrete_Plinth", (0.20, 0.19, 0.175), roughness=0.9),
        "rubber": flat("ScrapRubber_Tyre", (0.018, 0.018, 0.019), roughness=0.88),
        "plastic_blue": flat("ScrapPlastic_Blue", (0.030, 0.085, 0.190), roughness=0.42),
        "plastic_red": flat("ScrapPlastic_Red", (0.230, 0.040, 0.030), roughness=0.44),
        "plastic_yellow": flat("ScrapPlastic_Yellow", (0.36, 0.23, 0.035), roughness=0.46),
        "polythene": flat("ScrapPolythene_Clear", (0.62, 0.66, 0.62), roughness=0.30, alpha=0.42),
        "lamp_glow": flat("ScrapLamp_Filament", (0.95, 0.86, 0.66), roughness=0.5,
                          emission=(1.0, 0.78, 0.46), emission_strength=22.0),
        "lamp_shade": flat("ScrapLamp_Enamel", (0.11, 0.115, 0.105), roughness=0.55, metallic=0.4),
        "neon_pink": flat("ScrapNeon_Pink", (1.0, 0.16, 0.34), roughness=0.4,
                          emission=(1.0, 0.10, 0.30), emission_strength=34.0),
        "neon_blue": flat("ScrapNeon_Cyan", (0.20, 0.72, 1.0), roughness=0.4,
                          emission=(0.16, 0.62, 1.0), emission_strength=30.0),
        "neon_warm": flat("ScrapNeon_Warm", (1.0, 0.62, 0.20), roughness=0.4,
                          emission=(1.0, 0.52, 0.12), emission_strength=26.0),
        "glass_neon": flat("ScrapNeon_TubeGlass", (0.9, 0.9, 0.92), roughness=0.15, alpha=0.55),
        "fire": flat("ScrapFire_Barrel", (1.0, 0.45, 0.10), roughness=0.7,
                     emission=(1.0, 0.36, 0.06), emission_strength=16.0),
        "sky_sign": flat("ScrapSign_Enamel", (0.62, 0.60, 0.52), roughness=0.5),
        "tar_paper": flat("ScrapTarPaper", (0.028, 0.026, 0.024), roughness=0.8),
        "rope": flat("ScrapRope_Hemp", (0.26, 0.20, 0.12), roughness=0.92),
        "paper": flat("ScrapPaper_Poster", (0.55, 0.50, 0.40), roughness=0.85),
        "galv_prop": simple("galvanised", "ScrapGalvanised_Prop", tint=(1.0, 1.0, 1.0), spread=0.12),
        # Surface families, so kit helpers can reach them without a ledger argument.
        "plywood": simple("plywood", "ScrapPlywood", tint=(1.0, 1.0, 1.0), spread=0.16),
        "reclaimed": simple("reclaimed", "ScrapBoards", tint=(1.0, 1.0, 1.0), spread=0.22),
        "galvanised": simple("galvanised", "ScrapGalvanised", tint=(1.0, 1.0, 1.0), spread=0.10),
        "ground": simple("ground", "ScrapGround_Gravel", tint=(1.95, 1.78, 1.46)),
        "cloth": simple("cloth", "ScrapCloth", tint=(1.0, 1.0, 1.0)),
        "tarp_pale": simple("tarpaulin", "ScrapTarp_Pale", tint=(0.78, 0.80, 0.76), spread=0.10),
        "tarp_blue": simple("tarpaulin", "ScrapTarp_Blue", tint=(0.28, 0.44, 0.62), spread=0.12),
        "tarp_olive": simple("tarpaulin", "ScrapTarp_Olive", tint=(0.30, 0.32, 0.22), spread=0.10),
        "tarp_rust": simple("tarpaulin", "ScrapTarp_Rust", tint=(0.46, 0.26, 0.14), spread=0.12),
    }
    _CACHE["operators"] = set_
    return set_


# -----------------------------------------------------------------------------------------------------------------------
#                                                    ENTRY
# -----------------------------------------------------------------------------------------------------------------------


def build_ledger() -> dict:
    """Return every material the batch uses, keyed by role."""
    ops = operators()
    ledger = dict(ops)
    for hue in PAINTS:
        for decay in (0.35, 0.62, 0.88):
            ledger[f"paint_{hue}_{int(decay * 100)}"] = painted_sheet(hue, decay)
    return ledger
