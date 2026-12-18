#============================================================================================================================================
#                                                          AIRCRAFTTEXTURES.PY
#============================================================================================================================================
# 🧩 Procedural PBR texture painting for parametric aircraft: base colour, panel lines, rivets, weathering, and markings.

from __future__ import annotations

import math
import random

import numpy as np
from PIL import Image, ImageDraw, ImageFilter


#------------------------------------------------------------------------------------------------------------------------
#                                                    COLOUR PALETTES
#------------------------------------------------------------------------------------------------------------------------

ZeroPalette = {
    "TopCoat": (122, 138, 105),
    "UndersideCoat": (168, 175, 168),
    "CowlCoat": (52, 58, 52),
    "CanopyTint": (38, 52, 58),
    "PropCoat": (24, 24, 24),
    "MetalDark": (70, 72, 74),
    "TireCoat": (28, 28, 28),
    "RoundelRed": (188, 0, 18),
    "RoundelWhite": (238, 238, 232),
}

F22Palette = {
    "RamCoat": (138, 143, 148),
    "RamCoatDark": (112, 118, 124),
    "CanopyTint": (52, 62, 74),
    "NozzleMetal": (58, 56, 54),
    "MetalDark": (84, 86, 88),
    "TireCoat": (26, 26, 26),
    "BayInterior": (40, 42, 44),
    "StencilWhite": (225, 228, 230),
    "StencilBlack": (28, 30, 32),
}


#------------------------------------------------------------------------------------------------------------------------
#                                                    PAINT HELPERS
#------------------------------------------------------------------------------------------------------------------------

def AddPanelLines(Draw, Width, Height, LineCountU, LineCountV, LineColour=(40, 42, 40), Seed=7):
    # 📝 Engraved panel grid: longitudinal + transverse lines with slight jitter and double-line access panels.
    RandomSource = random.Random(Seed)
    for Index in range(LineCountU + 1):
        X = int(Index * Width / LineCountU + RandomSource.uniform(-3, 3))
        Draw.line([(X, 0), (X, Height)], fill=LineColour, width=2)
    for Index in range(LineCountV + 1):
        Y = int(Index * Height / LineCountV + RandomSource.uniform(-3, 3))
        Draw.line([(0, Y), (Width, Y)], fill=LineColour, width=2)
    for _ in range(40):
        X = RandomSource.randrange(Width)
        Y = RandomSource.randrange(Height)
        W = RandomSource.randrange(30, 140)
        H = RandomSource.randrange(20, 90)
        Draw.rectangle([X, Y, X + W, Y + H], outline=LineColour, width=2)


def AddRivetRows(Draw, Width, Height, RowCount, Seed=11):
    # 📝 Rivet dots along transverse panel lines.
    RandomSource = random.Random(Seed)
    for RowIndex in range(RowCount):
        Y = int((RowIndex + 0.5) * Height / RowCount)
        X = 0
        while X < Width:
            Radius = RandomSource.choice([1, 1, 2])
            Draw.ellipse([X - Radius, Y - Radius, X + Radius, Y + Radius], fill=(30, 32, 30))
            X += RandomSource.randrange(7, 12)


def AddWeathering(SourceImage, Seed=5, Strength=14):
    # 📝 Low-frequency blotch weathering: blurred noise multiplied into the base colour.
    RandomSource = np.random.default_rng(Seed)
    Noise = RandomSource.random(SourceImage.size[::-1])
    NoiseImage = Image.fromarray((Noise * 255).astype("uint8"), mode="L").filter(ImageFilter.GaussianBlur(18))
    NoiseArray = np.asarray(NoiseImage, dtype=np.float64) / 255.0
    Array = np.asarray(SourceImage, dtype=np.float64)
    Factor = 1.0 + (NoiseArray - 0.5) * (Strength / 128.0)
    Array = np.clip(Array * Factor[:, :, None], 0, 255).astype("uint8")
    return Image.fromarray(Array, mode="RGB")


def AddStreaks(Draw, Width, Height, Count, Seed=13):
    # 📝 Exhaust / grime streaks running along V (nose to tail).
    RandomSource = random.Random(Seed)
    for _ in range(Count):
        X = RandomSource.randrange(Width)
        Y = RandomSource.randrange(0, Height // 2)
        Length = RandomSource.randrange(Height // 8, Height // 3)
        Shade = RandomSource.randrange(30, 70)
        Draw.line([(X, Y), (X + RandomSource.randrange(-4, 5), Y + Length)], fill=(Shade, Shade, Shade), width=RandomSource.randrange(2, 6))


def HeightToNormal(HeightArray, Strength=2.0):
    # 📝 Tangent-space normal map from a height field (u right, v down).
    Gy, Gx = ((np.roll(HeightArray, -1, axis) - np.roll(HeightArray, 1, axis)) * 0.5 for axis in (0, 1))
    Normal = np.dstack((-Gx * Strength, -Gy * Strength, np.ones_like(HeightArray)))
    Normal /= np.linalg.norm(Normal, axis=2, keepdims=True)
    return ((Normal * 0.5 + 0.5) * 255.0).round().astype("uint8")


def MakeRoughnessImage(Width, Height, BaseRoughness, Seed=3):
    # 📝 Roughness map: base coat roughness with panel-scale variation.
    RandomSource = np.random.default_rng(Seed)
    Noise = RandomSource.random((Height, Width))
    NoiseImage = Image.fromarray((Noise * 255).astype("uint8"), mode="L").filter(ImageFilter.GaussianBlur(10))
    NoiseArray = np.asarray(NoiseImage, dtype=np.float64) / 255.0
    Array = np.clip((BaseRoughness + (NoiseArray - 0.5) * 0.18) * 255.0, 0, 255).astype("uint8")
    return Image.fromarray(Array, mode="L")


def MakePanelHeightImage(Width, Height, LineCountU, LineCountV, Seed=7):
    # 📝 Height field with engraved panel lines for normal-map derivation.
    HeightArray = np.full((Height, Width), 200.0)
    for Index in range(LineCountU + 1):
        X = int(Index * Width / LineCountU)
        HeightArray[:, max(0, X - 1):X + 2] = 60.0
    for Index in range(LineCountV + 1):
        Y = int(Index * Height / LineCountV)
        HeightArray[max(0, Y - 1):Y + 2, :] = 60.0
    return HeightArray


#------------------------------------------------------------------------------------------------------------------------
#                                                    FUSELAGE TEXTURES
#------------------------------------------------------------------------------------------------------------------------

def PaintZeroFuselage(Width=2048, Height=1024):
    # 📝 IJN Ame-iro top coat, light underside, hinomaru, fuselage band, exhaust staining.
    Image_ = Image.new("RGB", (Width, Height), ZeroPalette["TopCoat"])
    Draw = ImageDraw.Draw(Image_)
    # 📝 Underside band: u 0.62..0.88 wraps the belly (u=0.75 is bottom centre).
    Draw.rectangle([int(0.62 * Width), 0, int(0.88 * Width), Height], fill=ZeroPalette["UndersideCoat"])
    # 📝 Cowl region near the nose (v 0..0.16) in dark cowl coat.
    Draw.rectangle([0, 0, Width, int(0.16 * Height)], fill=ZeroPalette["CowlCoat"])
    AddPanelLines(Draw, Width, Height, 16, 28, LineColour=(52, 58, 50))
    AddRivetRows(Draw, Width, Height, 14)
    # 📝 Exhaust staining behind the cowl on both sides.
    for CentreU in (0.03, 0.47):
        for _ in range(26):
            X = int((CentreU + random.Random(_).uniform(-0.02, 0.02)) * Width)
            Y = int(random.Random(_ + 40).uniform(0.14, 0.20) * Height)
            Length = random.Random(_ + 80).randrange(60, 220)
            Draw.line([(X, Y), (X + 6, Y + Length)], fill=(38, 36, 32), width=5)
    # 📝 Hinomaru on both fuselage sides (u=0 right, u=0.5 left), v ~ 0.52.
    for CentreU in (0.0, 0.5):
        CX = int(CentreU * Width)
        CY = int(0.52 * Height)
        Radius = int(0.055 * Height)
        Draw.ellipse([CX - Radius, CY - Radius, CX + Radius, CY + Radius], fill=ZeroPalette["RoundelWhite"])
        Inner = int(Radius * 0.72)
        Draw.ellipse([CX - Inner, CY - Inner, CX + Inner, CY + Inner], fill=ZeroPalette["RoundelRed"])
    # 📝 White fuselage band aft of the roundel.
    for CentreU in (0.0, 0.5):
        X = int(CentreU * Width)
        Draw.rectangle([X - 14, int(0.60 * Height), X + 14, int(0.66 * Height)], fill=ZeroPalette["RoundelWhite"])
    Image_ = AddWeathering(Image_, Seed=5, Strength=16)
    Draw = ImageDraw.Draw(Image_)
    AddStreaks(Draw, Width, Height, 30)
    Roughness = MakeRoughnessImage(Width, Height, 0.52)
    HeightArray = MakePanelHeightImage(Width, Height, 16, 28)
    Normal = Image.fromarray(HeightToNormal(HeightArray, Strength=1.6), mode="RGB")
    return Image_, Roughness, Normal


def PaintF22Fuselage(Width=2048, Height=1024):
    # 📝 RAM grey with two-tone panels, dense panel lines, bay doors, stencils, tail code.
    Image_ = Image.new("RGB", (Width, Height), F22Palette["RamCoat"])
    Draw = ImageDraw.Draw(Image_)
    RandomSource = random.Random(21)
    for _ in range(90):
        X = RandomSource.randrange(Width)
        Y = RandomSource.randrange(Height)
        W = RandomSource.randrange(60, 260)
        H = RandomSource.randrange(40, 160)
        Shade = RandomSource.choice([F22Palette["RamCoat"], F22Palette["RamCoatDark"]])
        Draw.rectangle([X, Y, X + W, Y + H], fill=Shade)
    AddPanelLines(Draw, Width, Height, 24, 36, LineColour=(70, 74, 78))
    # 📝 Weapons-bay door outlines on the belly (u ~ 0.75) and sides.
    for CentreU in (0.75, 0.25):
        X = int(CentreU * Width)
        for BayV in (0.52, 0.62, 0.72):
            Y = int(BayV * Height)
            Draw.rectangle([X - 46, Y, X + 46, Y + int(0.07 * Height)], outline=(40, 42, 44), width=3)
    # 📝 Intake danger stencils near the intakes (v ~ 0.38, both sides).
    for CentreU in (0.02, 0.48):
        X = int(CentreU * Width)
        Y = int(0.38 * Height)
        Draw.rectangle([X - 60, Y - 10, X + 60, Y + 10], fill=F22Palette["StencilBlack"])
        Draw.text((X - 52, Y - 6), "DANGER INTAKE", fill=F22Palette["StencilWhite"])
    # 📝 Rescue arrow near the canopy (v ~ 0.30).
    X = int(0.02 * Width)
    Y = int(0.30 * Height)
    Draw.polygon([(X, Y), (X + 70, Y - 12), (X + 70, Y + 12)], fill=F22Palette["StencilBlack"])
    Draw.text((X + 76, Y - 6), "RESCUE", fill=F22Palette["StencilBlack"])
    # 📝 Tail code block aft (v 0.86..0.96) on both sides.
    for CentreU in (0.0, 0.5):
        X = int(CentreU * Width)
        Draw.rectangle([X - 70, int(0.86 * Height), X + 70, int(0.96 * Height)], fill=F22Palette["StencilBlack"])
        Draw.text((X - 26, int(0.885 * Height)), "FF 001", fill=F22Palette["StencilWhite"])
    Image_ = AddWeathering(Image_, Seed=9, Strength=10)
    Roughness = MakeRoughnessImage(Width, Height, 0.42)
    HeightArray = MakePanelHeightImage(Width, Height, 24, 36)
    Normal = Image.fromarray(HeightToNormal(HeightArray, Strength=1.2), mode="RGB")
    return Image_, Roughness, Normal


#------------------------------------------------------------------------------------------------------------------------
#                                                    WING TEXTURES
#------------------------------------------------------------------------------------------------------------------------

def PaintZeroWing(Width=1024, Height=512):
    # 📝 IJN wing: top coat with hinomaru near both tips, light underside split by chord.
    Image_ = Image.new("RGB", (Width, Height), ZeroPalette["TopCoat"])
    Draw = ImageDraw.Draw(Image_)
    Draw.rectangle([0, int(0.55 * Height), Width, Height], fill=ZeroPalette["UndersideCoat"])
    AddPanelLines(Draw, Width, Height, 12, 8, LineColour=(52, 58, 50))
    for CentreX in (int(0.10 * Width), int(0.90 * Width)):
        CY = int(0.30 * Height)
        Radius = int(0.16 * Height)
        Draw.ellipse([CentreX - Radius, CY - Radius, CentreX + Radius, CY + Radius], fill=ZeroPalette["RoundelWhite"])
        Inner = int(Radius * 0.72)
        Draw.ellipse([CentreX - Inner, CY - Inner, CentreX + Inner, CY + Inner], fill=ZeroPalette["RoundelRed"])
    Image_ = AddWeathering(Image_, Seed=6, Strength=14)
    Roughness = MakeRoughnessImage(Width, Height, 0.52)
    HeightArray = MakePanelHeightImage(Width, Height, 12, 8)
    Normal = Image.fromarray(HeightToNormal(HeightArray, Strength=1.6), mode="RGB")
    return Image_, Roughness, Normal


def PaintF22Wing(Width=1024, Height=512):
    # 📝 RAM wing with dense panels and aileron/flap hinge lines.
    Image_ = Image.new("RGB", (Width, Height), F22Palette["RamCoat"])
    Draw = ImageDraw.Draw(Image_)
    RandomSource = random.Random(31)
    for _ in range(40):
        X = RandomSource.randrange(Width)
        Y = RandomSource.randrange(Height)
        Draw.rectangle([X, Y, X + RandomSource.randrange(50, 180), Y + RandomSource.randrange(30, 100)],
                       fill=RandomSource.choice([F22Palette["RamCoat"], F22Palette["RamCoatDark"]]))
    AddPanelLines(Draw, Width, Height, 16, 10, LineColour=(70, 74, 78))
    Draw.line([(0, int(0.62 * Height)), (Width, int(0.62 * Height))], fill=(40, 42, 44), width=4)
    Image_ = AddWeathering(Image_, Seed=10, Strength=10)
    Roughness = MakeRoughnessImage(Width, Height, 0.42)
    HeightArray = MakePanelHeightImage(Width, Height, 16, 10)
    Normal = Image.fromarray(HeightToNormal(HeightArray, Strength=1.2), mode="RGB")
    return Image_, Roughness, Normal


#------------------------------------------------------------------------------------------------------------------------
#                                                    SMALL-PART TEXTURES
#------------------------------------------------------------------------------------------------------------------------

def PaintCanopy(Width=512, Height=512, Tint=(38, 52, 58)):
    # 📝 Tinted canopy with frame bars and a bright sky reflection band.
    Image_ = Image.new("RGB", (Width, Height), Tint)
    Draw = ImageDraw.Draw(Image_)
    for Index in range(1, 6):
        X = int(Index * Width / 6)
        Draw.line([(X, 0), (X, Height)], fill=(16, 18, 20), width=10)
    Draw.rectangle([0, int(0.18 * Height), Width, int(0.34 * Height)], fill=(150, 170, 185))
    Draw.rectangle([0, int(0.36 * Height), Width, int(0.40 * Height)], fill=(110, 130, 145))
    Image_ = AddWeathering(Image_, Seed=4, Strength=8)
    Roughness = MakeRoughnessImage(Width, Height, 0.12)
    return Image_, Roughness


def PaintDarkMetal(Width=512, Height=512, Base=(58, 56, 54)):
    # 📝 Heat-stained dark metal for nozzles, exhausts, and propellers.
    Image_ = Image.new("RGB", (Width, Height), Base)
    Draw = ImageDraw.Draw(Image_)
    RandomSource = random.Random(41)
    for _ in range(60):
        X = RandomSource.randrange(Width)
        Y = RandomSource.randrange(Height)
        Shade = RandomSource.randrange(30, 110)
        Draw.rectangle([X, Y, X + RandomSource.randrange(20, 120), Y + RandomSource.randrange(10, 60)],
                       fill=(Shade, Shade, Shade))
    Image_ = AddWeathering(Image_, Seed=12, Strength=20)
    Roughness = MakeRoughnessImage(Width, Height, 0.38)
    return Image_, Roughness


def PaintFanFace(Width=256, Height=256):
    # 📝 Jet fan face: dark disc with radial blade streaks.
    Image_ = Image.new("RGB", (Width, Height), (22, 22, 24))
    Draw = ImageDraw.Draw(Image_)
    Centre = Width // 2
    for Angle in range(0, 360, 12):
        Radians = math.radians(Angle)
        X = int(Centre + math.cos(Radians) * Centre * 0.92)
        Y = int(Centre + math.sin(Radians) * Centre * 0.92)
        Draw.line([(Centre, Centre), (X, Y)], fill=(70, 72, 76), width=4)
    Draw.ellipse([Centre - 18, Centre - 18, Centre + 18, Centre + 18], fill=(90, 92, 96))
    Roughness = MakeRoughnessImage(Width, Height, 0.5)
    return Image_, Roughness
