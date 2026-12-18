#============================================================================================================================================
#                                                          AIRCRAFTPARAMETRICGENERATOR.PY
#============================================================================================================================================
# 🧩 Parametric construction of the Mitsubishi A6M2 Zero and Lockheed Martin F-22 Raptor: assembly, export, proof renders, validation.

from __future__ import annotations

import argparse
import json
import math
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

import AircraftGeometry
import AircraftTextures


RepositoryRoot = Path(__file__).resolve().parents[2]
ArchiveRoot = RepositoryRoot / "EngineContent" / "AircraftArchives"
ExhibitRoot = RepositoryRoot / "Exhibits" / "AircraftValidation"


#------------------------------------------------------------------------------------------------------------------------
#                                                    SMALL HELPERS
#------------------------------------------------------------------------------------------------------------------------

def CylinderBetweenPoints(Start, End, Radius, Segments, MaterialIndex):
    # 📝 Cylinder along an arbitrary segment (antenna wires, struts, pitot booms).
    StartArray = np.asarray(Start, dtype=np.float64)
    EndArray = np.asarray(End, dtype=np.float64)
    Axis = EndArray - StartArray
    Length = float(np.linalg.norm(Axis))
    Axis = Axis / max(Length, 1e-9)
    Reference = np.array([0.0, 0.0, 1.0]) if abs(Axis[2]) < 0.9 else np.array([1.0, 0.0, 0.0])
    First = np.cross(Axis, Reference)
    First = First / max(np.linalg.norm(First), 1e-9)
    Second = np.cross(Axis, First)
    Vertices = []
    Uvs = []
    Faces = []
    FaceMaterial = []
    for RingIndex in range(Segments + 1):
        Angle = 2.0 * math.pi * RingIndex / Segments
        Offset = Radius * (math.cos(Angle) * First + math.sin(Angle) * Second)
        Vertices.append(tuple(StartArray + Offset))
        Vertices.append(tuple(EndArray + Offset))
        Uvs.append((RingIndex / Segments, 0.0))
        Uvs.append((RingIndex / Segments, 1.0))
    for RingIndex in range(Segments):
        FirstIndex = RingIndex * 2
        Faces.append((FirstIndex, FirstIndex + 1, FirstIndex + 3))
        Faces.append((FirstIndex, FirstIndex + 3, FirstIndex + 2))
        FaceMaterial.extend([MaterialIndex, MaterialIndex])
    return Vertices, Faces, Uvs, FaceMaterial


def MergePartList(PartList):
    # 📝 Merge part tuples into one list of vertices/faces/uvs/materials with index remapping.
    Vertices = []
    Faces = []
    Uvs = []
    FaceMaterial = []
    for Part in PartList:
        Offset = len(Vertices)
        Vertices.extend(Part[0])
        Faces.extend([tuple(int(Corner) + Offset for Corner in Face) for Face in Part[1]])
        Uvs.extend(Part[2])
        FaceMaterial.extend(Part[3])
    return Vertices, Faces, Uvs, FaceMaterial


def WingChordAt(SpanX, RootX, TipX, RootChord, TipChord, TaperKind):
    # 📝 Chord at a span station for elliptical (Zero) or linear (F-22) taper.
    Fraction = (abs(SpanX) - RootX) / max(TipX - RootX, 1e-6)
    Fraction = float(np.clip(Fraction, 0.0, 1.0))
    if TaperKind == "Elliptical":
        return TipChord + (RootChord - TipChord) * math.sqrt(max(0.0, 1.0 - Fraction * Fraction))
    return TipChord + (RootChord - TipChord) * (1.0 - Fraction)


def WingLeadingAt(SpanX, RootX, TipX, RootLeading, TipLeading):
    # 📝 Leading-edge Y at a span station (linear sweep).
    Fraction = (abs(SpanX) - RootX) / max(TipX - RootX, 1e-6)
    Fraction = float(np.clip(Fraction, 0.0, 1.0))
    return RootLeading + (TipLeading - RootLeading) * Fraction


def BuildWingWithControls(HalfSpan, RootX, RootLeading, TipLeading, RootChord, TipChord, ThicknessRoot, ThicknessTip,
                          Camber, ZRoot, Dihedral, TaperKind, MaterialIndex, PointCount=16):
    # 📝 Main wing plus aileron and flap control surfaces as separate lofts with hinge gaps.
    Stations = []
    StationCount = 9
    for Index in range(StationCount):
        SpanX = RootX + (HalfSpan - RootX) * Index / (StationCount - 1)
        Chord = WingChordAt(SpanX, RootX, HalfSpan, RootChord, TipChord, TaperKind)
        Leading = WingLeadingAt(SpanX, RootX, HalfSpan, RootLeading, TipLeading)
        Thickness = ThicknessRoot + (ThicknessTip - ThicknessRoot) * (SpanX - RootX) / max(HalfSpan - RootX, 1e-6)
        Z = ZRoot + math.tan(Dihedral) * (SpanX - RootX)
        Stations.append((SpanX, Leading, Chord, Thickness, Camber, 0.3, Z))
    MainWing = AircraftGeometry.LoftWing(Stations, PointCount, MaterialIndex)
    Parts = [MainWing]
    # 📝 Aileron: outer trailing-edge section, chord fraction 0.70..1.00.
    AileronStations = []
    for Index in range(5):
        SpanX = HalfSpan * 0.62 + (HalfSpan * 0.94 - HalfSpan * 0.62) * Index / 4.0
        Chord = WingChordAt(SpanX, RootX, HalfSpan, RootChord, TipChord, TaperKind)
        Leading = WingLeadingAt(SpanX, RootX, HalfSpan, RootLeading, TipLeading) + 0.70 * Chord
        Thickness = ThicknessRoot + (ThicknessTip - ThicknessRoot) * (SpanX - RootX) / max(HalfSpan - RootX, 1e-6)
        Z = ZRoot + math.tan(Dihedral) * (SpanX - RootX) - 0.005
        AileronStations.append((SpanX, Leading, Chord * 0.30, Thickness * 0.8, 0.0, 0.3, Z))
    Parts.append(AircraftGeometry.LoftWing(AileronStations, 10, MaterialIndex))
    # 📝 Flap: inner trailing-edge section, chord fraction 0.72..1.00.
    FlapStations = []
    for Index in range(4):
        SpanX = RootX + 0.15 + (HalfSpan * 0.38 - RootX - 0.15) * Index / 3.0
        Chord = WingChordAt(SpanX, RootX, HalfSpan, RootChord, TipChord, TaperKind)
        Leading = WingLeadingAt(SpanX, RootX, HalfSpan, RootLeading, TipLeading) + 0.72 * Chord
        Thickness = ThicknessRoot + (ThicknessTip - ThicknessRoot) * (SpanX - RootX) / max(HalfSpan - RootX, 1e-6)
        Z = ZRoot + math.tan(Dihedral) * (SpanX - RootX) - 0.005
        FlapStations.append((SpanX, Leading, Chord * 0.28, Thickness * 0.8, 0.0, 0.3, Z))
    Parts.append(AircraftGeometry.LoftWing(FlapStations, 10, MaterialIndex))
    return MergePartList(Parts)


#------------------------------------------------------------------------------------------------------------------------
#                                                    MITSUBISHI A6M2 ZERO
#------------------------------------------------------------------------------------------------------------------------

def BuildZeroMesh():
    # 📝 A6M2 Model 21: 9.06 m length, 12.00 m span, 3.05 m height, Sakae 12 radial, 3-blade propeller.
    Palette = [
        {"Name": "FuselageCoat", "Colour": AircraftTextures.ZeroPalette["TopCoat"], "Roughness": 0.52, "Metalness": 0.05, "Texture": "ZeroFuselage"},
        {"Name": "WingCoat", "Colour": AircraftTextures.ZeroPalette["TopCoat"], "Roughness": 0.52, "Metalness": 0.05, "Texture": "ZeroWing"},
        {"Name": "CanopyTint", "Colour": AircraftTextures.ZeroPalette["CanopyTint"], "Roughness": 0.12, "Metalness": 0.0, "Texture": "Canopy"},
        {"Name": "DarkMetal", "Colour": AircraftTextures.ZeroPalette["MetalDark"], "Roughness": 0.38, "Metalness": 0.85, "Texture": "DarkMetal"},
        {"Name": "TireCoat", "Colour": AircraftTextures.ZeroPalette["TireCoat"], "Roughness": 0.9, "Metalness": 0.0, "Texture": None},
        {"Name": "HubMetal", "Colour": (150, 152, 154), "Roughness": 0.3, "Metalness": 0.9, "Texture": None},
    ]
    # 📝 Fuselage from spinner base (-4.05) to tail (4.53); spinner completes the 9.06 m overall length.
    FuselageStations = [
        (-4.05, 1.60, 0.02, 0.02, 2.0, 0.0),
        (-3.98, 1.60, 0.30, 0.30, 2.0, 0.0),
        (-3.85, 1.60, 0.55, 0.55, 2.0, 0.0),
        (-3.62, 1.60, 0.56, 0.56, 2.0, 0.0),
        (-3.40, 1.62, 0.54, 0.54, 2.0, 0.1),
        (-3.00, 1.65, 0.52, 0.52, 2.0, 0.15),
        (-2.40, 1.68, 0.50, 0.50, 2.0, 0.2),
        (-1.80, 1.70, 0.48, 0.48, 2.0, 0.2),
        (-1.00, 1.72, 0.44, 0.44, 2.0, 0.25),
        (0.00, 1.75, 0.38, 0.38, 2.0, 0.3),
        (1.00, 1.78, 0.30, 0.30, 2.0, 0.3),
        (2.00, 1.82, 0.22, 0.22, 2.0, 0.3),
        (3.00, 1.86, 0.15, 0.15, 2.0, 0.3),
        (3.80, 1.90, 0.09, 0.09, 2.0, 0.3),
        (4.30, 1.92, 0.05, 0.05, 2.0, 0.3),
        (4.53, 1.93, 0.02, 0.02, 2.0, 0.0),
    ]
    Parts = [AircraftGeometry.LoftFuselage(FuselageStations, 28, 0)]
    # 📝 Wings: elliptical taper, 3° dihedral, low-mounted.
    RightWing = BuildWingWithControls(6.0, 0.45, -2.55, -1.25, 2.60, 1.15, 0.15, 0.12, 0.02, 1.35, math.radians(3.0), "Elliptical", 1)
    LeftWing = AircraftGeometry.TransformMesh(RightWing, MirrorX=True)
    Parts.append(RightWing)
    Parts.append(LeftWing)
    # 📝 Horizontal tail and elevators.
    TailStations = []
    for Index in range(6):
        SpanX = 0.10 + (1.95 - 0.10) * Index / 5.0
        Chord = WingChordAt(SpanX, 0.10, 1.95, 1.30, 0.70, "Linear")
        Leading = WingLeadingAt(SpanX, 0.10, 1.95, 3.15, 3.55)
        TailStations.append((SpanX, Leading, Chord, 0.10, 0.0, 0.3, 1.95))
    RightTail = AircraftGeometry.LoftWing(TailStations, 12, 1)
    Parts.append(RightTail)
    Parts.append(AircraftGeometry.TransformMesh(RightTail, MirrorX=True))
    # 📝 Vertical fin with rounded top and separate rudder.
    FinStations = [
        (1.90, 2.90, 1.60, 0.09, 0.0),
        (2.30, 2.95, 1.50, 0.09, 0.0),
        (2.65, 3.05, 1.30, 0.08, 0.0),
        (2.90, 3.15, 1.05, 0.08, 0.0),
        (3.02, 3.30, 0.70, 0.07, 0.0),
        (3.05, 3.45, 0.35, 0.06, 0.0),
    ]
    Parts.append(AircraftGeometry.LoftVerticalFin(FinStations, 12, 1))
    RudderStations = [
        (1.92, 3.85, 0.65, 0.07, 0.0),
        (2.30, 3.85, 0.60, 0.07, 0.0),
        (2.65, 3.85, 0.55, 0.06, 0.0),
        (2.90, 3.85, 0.45, 0.06, 0.0),
        (3.02, 3.85, 0.30, 0.05, 0.0),
    ]
    Parts.append(AircraftGeometry.LoftVerticalFin(RudderStations, 10, 1))
    # 📝 Teardrop canopy with windscreen slope.
    CanopyStations = [
        (-3.10, 2.02, 0.06, 0.05, 2.0),
        (-2.95, 2.02, 0.28, 0.20, 2.0),
        (-2.70, 2.02, 0.36, 0.30, 2.0),
        (-2.35, 2.02, 0.35, 0.30, 2.0),
        (-2.00, 2.02, 0.28, 0.24, 2.0),
        (-1.70, 2.02, 0.12, 0.10, 2.0),
    ]
    Parts.append(AircraftGeometry.LoftCanopy(CanopyStations, 20, 2))
    # 📝 Spinner and three-blade propeller (2.90 m diameter): spinner apex at -4.53 completes the 9.06 m length.
    Parts.append(AircraftGeometry.ConeMesh((0.0, -4.255, 1.60), 0.22, 0.55, 16, 3, Axis="Y", PointForward=False))
    for BladeIndex in range(3):
        Angle = math.radians(90.0 + BladeIndex * 120.0)
        Parts.append(AircraftGeometry.PropellerBladeMesh((0.0, -4.28, 1.60), Angle, 1.45, 0.28, 0.08, 0.55, 3))
    # 📝 Radial engine: 14 cylinders in two rows of seven behind the cowl lip.
    for RowIndex, RowY in enumerate((-4.03, -3.93)):
        for CylinderIndex in range(7):
            Angle = 2.0 * math.pi * CylinderIndex / 7.0 + RowIndex * 0.45
            CX = 0.36 * math.cos(Angle)
            CZ = 1.60 + 0.36 * math.sin(Angle)
            Parts.append(AircraftGeometry.CylinderMesh((CX, RowY, CZ), 0.07, 0.20, 8, 3, Axis="Y"))
    Parts.append(AircraftGeometry.CylinderMesh((0.0, -3.97, 1.60), 0.46, 0.10, 20, 3, Axis="Y", CapStart=False, CapEnd=False))
    for SideSign in (-1.0, 1.0):
        Parts.append(CylinderBetweenPoints((SideSign * 0.50, -3.85, 1.30), (SideSign * 0.62, -3.55, 1.22), 0.045, 8, 3))
    # 📝 Cowling machine-gun barrels and wing cannon stubs.
    for SideSign in (-1.0, 1.0):
        Parts.append(AircraftGeometry.CylinderMesh((SideSign * 0.24, -4.07, 1.78), 0.022, 0.16, 8, 3, Axis="Y"))
        Parts.append(AircraftGeometry.CylinderMesh((SideSign * 2.80, -1.62, 1.42), 0.03, 0.22, 8, 3, Axis="Y"))
    # 📝 Landing gear: inward-retracting mains shown down, plus tail wheel and doors.
    for SideSign in (-1.0, 1.0):
        Parts.append(CylinderBetweenPoints((SideSign * 1.05, -2.30, 1.32), (SideSign * 1.18, -2.30, 0.45), 0.05, 8, 5))
        Parts.append(AircraftGeometry.WheelMesh((SideSign * 1.18, -2.30, 0.42), 0.42, 0.18, 5, 4))
        Parts.append(AircraftGeometry.BoxMesh((SideSign * 0.95, -2.30, 1.20), (0.30, 0.85, 0.02), 1))
    Parts.append(CylinderBetweenPoints((0.0, 4.24, 1.90), (0.0, 4.30, 0.20), 0.03, 8, 5))
    Parts.append(AircraftGeometry.WheelMesh((0.0, 4.30, 0.18), 0.18, 0.10, 5, 4))
    # 📝 Pitot, antenna mast, and antenna wire to the fin.
    Parts.append(CylinderBetweenPoints((-2.20, -1.55, 1.30), (-2.20, -1.30, 1.30), 0.015, 6, 3))
    Parts.append(CylinderBetweenPoints((0.0, -1.30, 2.30), (0.0, -1.30, 2.62), 0.02, 6, 3))
    Parts.append(CylinderBetweenPoints((0.0, -1.30, 2.62), (0.0, 3.45, 3.02), 0.006, 4, 3))
    Vertices, Faces, Uvs, FaceMaterial = MergePartList(Parts)
    Assembly = AircraftGeometry.MakeMeshContainer("A6M2Zero", Palette)
    AircraftGeometry.AppendPart(Assembly, Vertices, Faces, Uvs, FaceMaterial)
    return AircraftGeometry.FinalizeMesh(Assembly)


#------------------------------------------------------------------------------------------------------------------------
#                                                    LOCKHEED MARTIN F-22 RAPTOR
#------------------------------------------------------------------------------------------------------------------------

def LoftChineStrip(Stations, MaterialIndex):
    # 📝 Thin diamond-section chine lofted along Y. Station: (Y, XOuter, ZCenter, Thickness, Width).
    Vertices = []
    Uvs = []
    Faces = []
    FaceMaterial = []
    LoopOffsets = [(0.0, 0.0), (0.5, 1.0), (1.0, 0.0), (0.5, -1.0)]
    for StationIndex, (Y, XOuter, ZCenter, Thickness, Width) in enumerate(Stations):
        VCoordinate = StationIndex / max(1, len(Stations) - 1)
        for Fraction, HeightSign in LoopOffsets:
            X = XOuter - Fraction * Width
            Z = ZCenter + HeightSign * Thickness
            Vertices.append((X, Y, Z))
            Uvs.append((Fraction, VCoordinate))
    LoopLength = len(LoopOffsets)
    for StationIndex in range(len(Stations) - 1):
        for PointIndex in range(LoopLength):
            Next = (PointIndex + 1) % LoopLength
            First = StationIndex * LoopLength + PointIndex
            Second = StationIndex * LoopLength + Next
            Third = (StationIndex + 1) * LoopLength + Next
            Fourth = (StationIndex + 1) * LoopLength + PointIndex
            Faces.append((First, Second, Third))
            Faces.append((First, Third, Fourth))
            FaceMaterial.extend([MaterialIndex, MaterialIndex])
    return Vertices, Faces, Uvs, FaceMaterial


def BuildF22Mesh():
    # 📝 F-22A: 18.90 m length, 13.56 m span, 5.08 m height, twin F119, diamond wing, canted fins, DSI intakes.
    Palette = [
        {"Name": "RamCoat", "Colour": AircraftTextures.F22Palette["RamCoat"], "Roughness": 0.42, "Metalness": 0.08, "Texture": "F22Fuselage"},
        {"Name": "WingCoat", "Colour": AircraftTextures.F22Palette["RamCoat"], "Roughness": 0.42, "Metalness": 0.08, "Texture": "F22Wing"},
        {"Name": "CanopyTint", "Colour": AircraftTextures.F22Palette["CanopyTint"], "Roughness": 0.10, "Metalness": 0.0, "Texture": "Canopy"},
        {"Name": "NozzleMetal", "Colour": AircraftTextures.F22Palette["NozzleMetal"], "Roughness": 0.38, "Metalness": 0.85, "Texture": "DarkMetal"},
        {"Name": "TireCoat", "Colour": AircraftTextures.F22Palette["TireCoat"], "Roughness": 0.9, "Metalness": 0.0, "Texture": None},
        {"Name": "HubMetal", "Colour": (150, 152, 154), "Roughness": 0.3, "Metalness": 0.9, "Texture": None},
        {"Name": "BayInterior", "Colour": AircraftTextures.F22Palette["BayInterior"], "Roughness": 0.6, "Metalness": 0.4, "Texture": None},
        {"Name": "FanFace", "Colour": (22, 22, 24), "Roughness": 0.5, "Metalness": 0.6, "Texture": "FanFace"},
    ]
    FuselageStations = [
        (-9.45, 1.90, 0.02, 0.02, 2.0, 0.0),
        (-9.30, 1.90, 0.10, 0.10, 2.0, 0.0),
        (-8.80, 1.90, 0.28, 0.26, 2.0, 0.0),
        (-8.00, 1.92, 0.45, 0.42, 2.2, 0.1),
        (-7.00, 1.95, 0.62, 0.58, 2.4, 0.15),
        (-6.00, 2.00, 0.78, 0.72, 2.6, 0.2),
        (-5.00, 2.05, 0.88, 0.80, 2.8, 0.25),
        (-4.00, 2.05, 0.95, 0.85, 3.0, 0.3),
        (-2.00, 2.02, 1.00, 0.88, 3.0, 0.35),
        (0.00, 2.00, 1.02, 0.88, 3.0, 0.35),
        (2.00, 2.00, 1.00, 0.86, 3.0, 0.35),
        (4.00, 2.00, 0.95, 0.82, 2.8, 0.35),
        (6.00, 2.02, 0.85, 0.75, 2.6, 0.3),
        (7.50, 2.05, 0.70, 0.62, 2.4, 0.3),
        (8.50, 2.08, 0.52, 0.48, 2.2, 0.3),
        (9.20, 2.10, 0.30, 0.30, 2.0, 0.2),
        (9.45, 2.10, 0.12, 0.12, 2.0, 0.0),
    ]
    Parts = [AircraftGeometry.LoftFuselage(FuselageStations, 32, 0)]
    # 📝 Chines from the nose to the intakes.
    ChineStations = [
        (-8.60, 0.30, 2.28, 0.05, 0.30),
        (-7.50, 0.55, 2.30, 0.05, 0.45),
        (-6.00, 0.80, 2.32, 0.05, 0.55),
        (-4.50, 0.98, 2.30, 0.05, 0.60),
        (-3.40, 1.08, 2.25, 0.05, 0.55),
    ]
    RightChine = LoftChineStrip(ChineStations, 0)
    Parts.append(RightChine)
    Parts.append(AircraftGeometry.TransformMesh(RightChine, MirrorX=True))
    # 📝 Diamond wing: 42° leading-edge sweep, thin airfoil, low-mounted.
    RightWing = BuildWingWithControls(6.78, 0.90, -4.60, 0.69, 7.60, 3.90, 0.05, 0.04, 0.0, 1.55, 0.0, "Linear", 1)
    LeftWing = AircraftGeometry.TransformMesh(RightWing, MirrorX=True)
    Parts.append(RightWing)
    Parts.append(LeftWing)
    # 📝 All-moving stabilators, 8.84 m span.
    StabilatorStations = []
    for Index in range(6):
        SpanX = 0.85 + (4.42 - 0.85) * Index / 5.0
        Chord = WingChordAt(SpanX, 0.85, 4.42, 3.40, 1.50, "Linear")
        Leading = WingLeadingAt(SpanX, 0.85, 4.42, 4.60, 7.50)
        StabilatorStations.append((SpanX, Leading, Chord, 0.05, 0.0, 0.3, 2.15))
    RightStabilator = AircraftGeometry.LoftWing(StabilatorStations, 12, 1)
    Parts.append(RightStabilator)
    Parts.append(AircraftGeometry.TransformMesh(RightStabilator, MirrorX=True))
    # 📝 Twin canted fins (8° outward) with separate rudders.
    FinStations = [
        (2.60, 5.00, 4.20, 0.06, 0.95),
        (3.20, 5.20, 3.80, 0.06, 0.95),
        (3.90, 5.60, 3.10, 0.05, 0.95),
        (4.50, 6.10, 2.40, 0.05, 0.95),
        (4.95, 6.60, 1.70, 0.04, 0.95),
        (5.08, 6.90, 1.10, 0.04, 0.95),
    ]
    RightFin = AircraftGeometry.LoftVerticalFin(FinStations, 12, 1)
    Parts.append(AircraftGeometry.TransformMesh(RightFin, RotationZ=-math.radians(8.0), Pivot=(0.95, 0.0, 2.55)))
    LeftFin = AircraftGeometry.TransformMesh(RightFin, MirrorX=True)
    Parts.append(AircraftGeometry.TransformMesh(LeftFin, RotationZ=math.radians(8.0), Pivot=(-0.95, 0.0, 2.55)))
    RudderStations = [
        (2.62, 7.90, 1.30, 0.05, 0.95),
        (3.20, 7.90, 1.10, 0.05, 0.95),
        (3.90, 7.90, 0.90, 0.04, 0.95),
        (4.50, 7.90, 0.70, 0.04, 0.95),
        (4.95, 7.90, 0.50, 0.04, 0.95),
    ]
    RightRudder = AircraftGeometry.LoftVerticalFin(RudderStations, 10, 1)
    Parts.append(AircraftGeometry.TransformMesh(RightRudder, RotationZ=-math.radians(8.0), Pivot=(0.95, 0.0, 2.55)))
    LeftRudder = AircraftGeometry.TransformMesh(RightRudder, MirrorX=True)
    Parts.append(AircraftGeometry.TransformMesh(LeftRudder, RotationZ=math.radians(8.0), Pivot=(-0.95, 0.0, 2.55)))
    # 📝 Faceted bubble canopy.
    CanopyStations = [
        (-7.70, 2.55, 0.08, 0.06, 3.0),
        (-7.40, 2.55, 0.42, 0.32, 3.0),
        (-6.80, 2.55, 0.56, 0.46, 3.5),
        (-6.00, 2.55, 0.58, 0.48, 3.5),
        (-5.40, 2.55, 0.50, 0.42, 3.0),
        (-5.00, 2.55, 0.20, 0.16, 3.0),
    ]
    Parts.append(AircraftGeometry.LoftCanopy(CanopyStations, 24, 2))
    # 📝 DSI intake bumps, intake boxes, and fan faces.
    for SideSign in (-1.0, 1.0):
        Parts.append(AircraftGeometry.SphereMesh((SideSign * 1.02, -3.30, 2.05), 0.85, 16, 10, 0, Scale=(0.38, 1.55, 0.55)))
        Parts.append(AircraftGeometry.BoxMesh((SideSign * 1.00, -3.95, 2.08), (0.14, 1.15, 0.78), 6))
        Parts.append(AircraftGeometry.SphereMesh((SideSign * 1.00, -4.05, 2.08), 0.34, 16, 10, 7, Scale=(0.35, 0.18, 1.0)))
    # 📝 Rectangular thrust-vectoring nozzles with petals (aft face at 9.45 m = tail datum).
    for SideSign in (-1.0, 1.0):
        Parts.append(AircraftGeometry.BoxMesh((SideSign * 0.62, 9.10, 2.10), (0.85, 0.55, 0.78), 3))
        Parts.append(AircraftGeometry.BoxMesh((SideSign * 0.62, 9.25, 2.10), (0.70, 0.30, 0.60), 6))
        for PetalIndex in range(3):
            PetalY = 9.35 + PetalIndex * 0.02
            Parts.append(AircraftGeometry.BoxMesh((SideSign * 0.62, PetalY, 1.85 + PetalIndex * 0.25), (0.68, 0.06, 0.22), 3, RotationX=math.radians(12.0)))
    # 📝 Tricycle landing gear with twin-wheel mains.
    Parts.append(CylinderBetweenPoints((0.0, -7.30, 1.55), (0.0, -7.30, 0.38), 0.06, 8, 5))
    Parts.append(AircraftGeometry.WheelMesh((0.0, -7.30, 0.35), 0.35, 0.16, 5, 4))
    Parts.append(AircraftGeometry.BoxMesh((0.0, -7.30, 1.30), (0.30, 0.90, 0.02), 1))
    for SideSign in (-1.0, 1.0):
        Parts.append(CylinderBetweenPoints((SideSign * 1.30, -0.50, 1.55), (SideSign * 1.45, -0.50, 0.58), 0.07, 8, 5))
        Parts.append(AircraftGeometry.WheelMesh((SideSign * 1.38, -0.50, 0.55), 0.55, 0.20, 5, 4))
        Parts.append(AircraftGeometry.WheelMesh((SideSign * 1.62, -0.50, 0.55), 0.55, 0.20, 5, 4))
        Parts.append(AircraftGeometry.BoxMesh((SideSign * 1.25, -0.50, 1.35), (0.02, 1.10, 0.55), 1))
    # 📝 Open side weapons bays with AIM-120 missiles and swung doors.
    for SideSign in (-1.0, 1.0):
        Parts.append(AircraftGeometry.BoxMesh((SideSign * 0.55, 1.50, 1.55), (0.55, 2.40, 0.55), 6))
        for MissileIndex in range(2):
            MissileY = 0.90 + MissileIndex * 1.15
            Parts.append(AircraftGeometry.MissileMesh((SideSign * 0.55, MissileY, 1.55), 3.70, 0.09, 0, 3))
        Parts.append(AircraftGeometry.BoxMesh((SideSign * 0.85, 1.50, 1.20), (0.02, 2.40, 0.55), 1, RotationZ=SideSign * math.radians(55.0)))
    # 📝 Pitot boom, angle-of-attack vanes, antenna bumps, tailhook (probe flush with the nose datum).
    Parts.append(CylinderBetweenPoints((0.0, -9.20, 1.90), (0.0, -9.45, 1.90), 0.015, 6, 3))
    for SideSign in (-1.0, 1.0):
        Parts.append(AircraftGeometry.BoxMesh((SideSign * 0.30, -8.60, 1.95), (0.06, 0.10, 0.04), 3))
        Parts.append(AircraftGeometry.SphereMesh((SideSign * 0.20, 6.50, 2.75), 0.22, 10, 6, 0, Scale=(0.6, 1.4, 0.35)))
    Parts.append(AircraftGeometry.BoxMesh((0.0, 8.90, 1.55), (0.10, 0.50, 0.06), 3))
    Vertices, Faces, Uvs, FaceMaterial = MergePartList(Parts)
    Assembly = AircraftGeometry.MakeMeshContainer("F22Raptor", Palette)
    AircraftGeometry.AppendPart(Assembly, Vertices, Faces, Uvs, FaceMaterial)
    return AircraftGeometry.FinalizeMesh(Assembly)


#------------------------------------------------------------------------------------------------------------------------
#                                                    EXPORT: OBJ + MTL
#------------------------------------------------------------------------------------------------------------------------

def WriteObj(Mesh, Destination, TextureFiles):
    # 📝 OBJ with per-material groups and an MTL referencing the painted textures.
    Destination = Path(Destination)
    Destination.parent.mkdir(parents=True, exist_ok=True)
    MtlPath = Destination.with_suffix(".mtl")
    Lines = []
    MtlLines = []
    for MaterialIndex, Entry in enumerate(Mesh["Palette"]):
        MtlLines.append(f"newmtl {Entry['Name']}")
        Colour = Entry["Colour"]
        MtlLines.append(f"Kd {Colour[0] / 255.0:.4f} {Colour[1] / 255.0:.4f} {Colour[2] / 255.0:.4f}")
        MtlLines.append(f"Pr {Entry['Roughness']:.4f}")
        MtlLines.append(f"Pm {Entry['Metalness']:.4f}")
        if Entry["Texture"] and Entry["Texture"] in TextureFiles:
            MtlLines.append(f"map_Kd {TextureFiles[Entry['Texture']]}")
        MtlLines.append("")
    MtlPath.write_text("\n".join(MtlLines), encoding="utf-8")
    Lines.append(f"mtllib {MtlPath.name}")
    Lines.append(f"o {Mesh['PartName']}")
    for Vertex in Mesh["Vertices"]:
        Lines.append(f"v {Vertex[0]:.6f} {Vertex[1]:.6f} {Vertex[2]:.6f}")
    for Uv in Mesh["Uvs"]:
        Lines.append(f"vt {Uv[0]:.6f} {Uv[1]:.6f}")
    CurrentMaterial = -1
    for FaceIndex, Face in enumerate(Mesh["Faces"]):
        MaterialIndex = int(Mesh["FaceMaterial"][FaceIndex])
        if MaterialIndex != CurrentMaterial:
            CurrentMaterial = MaterialIndex
            Lines.append(f"g {Mesh['Palette'][MaterialIndex]['Name']}")
            Lines.append(f"usemtl {Mesh['Palette'][MaterialIndex]['Name']}")
        First, Second, Third = Face
        Lines.append(f"f {First + 1}/{First + 1} {Second + 1}/{Second + 1} {Third + 1}/{Third + 1}")
    Destination.write_text("\n".join(Lines) + "\n", encoding="utf-8")


#------------------------------------------------------------------------------------------------------------------------
#                                                    EXPORT: GLB (GLTF 2.0)
#------------------------------------------------------------------------------------------------------------------------

def WriteGlb(Mesh, Destination, TextureImages):
    # 📝 Binary glTF via trimesh: per-material submeshes with texture visuals, Z-up converted to Y-up.
    import trimesh

    Destination = Path(Destination)
    Destination.parent.mkdir(parents=True, exist_ok=True)
    Vertices = Mesh["Vertices"].copy()
    # 📝 Generator Z-up (X right, Y aft, Z up) to glTF Y-up (X right, Y up, Z aft).
    Converted = np.column_stack([Vertices[:, 0], Vertices[:, 2], Vertices[:, 1]])
    Scene = trimesh.Scene()
    for MaterialIndex, Entry in enumerate(Mesh["Palette"]):
        Mask = Mesh["FaceMaterial"] == MaterialIndex
        if not np.any(Mask):
            continue
        Faces = Mesh["Faces"][Mask]
        UsedVertices = np.unique(Faces)
        Remap = {Old: New for New, Old in enumerate(UsedVertices)}
        SubFaces = np.vectorize(Remap.get)(Faces)
        SubVertices = Converted[UsedVertices]
        SubUvs = Mesh["Uvs"][UsedVertices]
        # 📝 Wing UVs store span in metres; normalise into texture space.
        if Entry["Texture"] in ("ZeroWing", "F22Wing"):
            HalfSpan = float(np.max(np.abs(SubUvs[:, 0])))
            SubUvs = SubUvs.copy()
            SubUvs[:, 0] = (SubUvs[:, 0] + HalfSpan) / (2.0 * HalfSpan)
        SubUvs = np.clip(SubUvs, 0.0, 1.0)
        if Entry["Texture"] and Entry["Texture"] in TextureImages:
            Visual = trimesh.visual.TextureVisuals(uv=SubUvs, image=TextureImages[Entry["Texture"]])
        else:
            Colour = Entry["Colour"] + (255,)
            Visual = trimesh.visual.ColorVisuals(vertex_colors=np.tile(np.asarray(Colour, dtype=np.uint8), (len(SubVertices), 1)))
        SubMesh = trimesh.Trimesh(vertices=SubVertices, faces=SubFaces, visual=Visual, process=False)
        Scene.add_geometry(SubMesh, node_name=Entry["Name"])
    Scene.export(str(Destination), file_type="glb")


#------------------------------------------------------------------------------------------------------------------------
#                                                    SOFTWARE PROOF RENDERER
#------------------------------------------------------------------------------------------------------------------------

def SampleTextureColour(TextureImages, TextureName, U, V):
    # 📝 Nearest-texel sample of a painted texture at normalised UV.
    if TextureName not in TextureImages:
        return None
    Image_ = TextureImages[TextureName]
    Width, Height = Image_.size
    X = int(np.clip(U, 0.0, 0.999) * Width)
    Y = int(np.clip(V, 0.0, 0.999) * Height)
    return Image_.getpixel((X, Y))[:3]


def RenderView(Mesh, TextureImages, CameraPosition, CameraTarget, Width=1100, Height=700):
    # 📝 Painter's-algorithm proof render: depth-sorted shaded polygons over a sky gradient with ground shadow.
    Vertices = Mesh["Vertices"]
    Faces = Mesh["Faces"]
    Normals = Mesh["Normals"]
    CameraPosition = np.asarray(CameraPosition, dtype=np.float64)
    CameraTarget = np.asarray(CameraTarget, dtype=np.float64)
    Forward = CameraTarget - CameraPosition
    Forward = Forward / np.linalg.norm(Forward)
    WorldUp = np.array([0.0, 0.0, 1.0])
    Right = np.cross(Forward, WorldUp)
    Right = Right / max(np.linalg.norm(Right), 1e-9)
    Up = np.cross(Right, Forward)
    Relative = Vertices - CameraPosition
    Depth = Relative @ Forward
    ScreenX = Relative @ Right
    ScreenY = Relative @ Up
    Focal = min(Width, Height) * 1.15
    Projected = np.column_stack([Width / 2.0 + Focal * ScreenX / np.maximum(Depth, 0.1),
                                 Height / 2.0 - Focal * ScreenY / np.maximum(Depth, 0.1)])
    FaceDepth = np.mean(Depth[Faces], axis=1)
    Order = np.argsort(-FaceDepth)
    Image_ = Image.new("RGB", (Width, Height), (0, 0, 0))
    Draw = ImageDraw.Draw(Image_)
    for Row in range(Height):
        Fraction = Row / max(Height - 1, 1)
        Draw.line([(0, Row), (Width, Row)], fill=(int(196 - 90 * Fraction), int(214 - 80 * Fraction), int(232 - 60 * Fraction)))
    # 📝 Ground shadow ellipse under the aircraft.
    ShadowCentre = Projected[np.argmin(Vertices[:, 2])]
    Draw.ellipse([ShadowCentre[0] - 260, ShadowCentre[1] - 26, ShadowCentre[0] + 260, ShadowCentre[1] + 26], fill=(120, 130, 140))
    LightDirection = np.array([0.45, -0.55, 0.70])
    LightDirection = LightDirection / np.linalg.norm(LightDirection)
    FaceNormals = Normals[Faces[:, 0]]
    for FaceIndex in Order:
        Face = Faces[FaceIndex]
        Points = [tuple(Projected[Vertex]) for Vertex in Face]
        MaterialIndex = int(Mesh["FaceMaterial"][FaceIndex])
        Entry = Mesh["Palette"][MaterialIndex]
        CentroidUv = np.mean(Mesh["Uvs"][Face], axis=0)
        if Entry["Texture"] in ("ZeroWing", "F22Wing"):
            HalfSpan = float(np.max(np.abs(Mesh["Uvs"][:, 0])))
            CentroidUv = np.array([(CentroidUv[0] + HalfSpan) / (2.0 * HalfSpan), CentroidUv[1]])
        Sampled = SampleTextureColour(TextureImages, Entry["Texture"], float(CentroidUv[0]), float(CentroidUv[1]))
        BaseColour = np.asarray(Sampled if Sampled is not None else Entry["Colour"], dtype=np.float64)
        Diffuse = max(0.0, float(FaceNormals[FaceIndex] @ LightDirection))
        Shade = 0.42 + 0.58 * Diffuse
        Colour = tuple(int(np.clip(BaseColour[Channel] * Shade, 0, 255)) for Channel in range(3))
        Draw.polygon(Points, fill=Colour)
    return Image_


def RenderThreeView(Mesh, Width=1400, Height=760):
    # 📝 Orthographic top/side/front silhouettes with dimension callouts.
    Vertices = Mesh["Vertices"]
    Image_ = Image.new("RGB", (Width, Height), (245, 246, 248))
    Draw = ImageDraw.Draw(Image_)
    Bounds = {
        "X": (float(np.min(Vertices[:, 0])), float(np.max(Vertices[:, 0]))),
        "Y": (float(np.min(Vertices[:, 1])), float(np.max(Vertices[:, 1]))),
        "Z": (float(np.min(Vertices[:, 2])), float(np.max(Vertices[:, 2]))),
    }
    Panels = [
        ("TOP", (Vertices[:, 0], Vertices[:, 1]), Bounds["X"], Bounds["Y"], (60, 60, 620, 700), "Span / Length"),
        ("SIDE", (Vertices[:, 1], Vertices[:, 2]), Bounds["Y"], Bounds["Z"], (660, 60, 1240, 700), "Length / Height"),
        ("FRONT", (Vertices[:, 0], Vertices[:, 2]), Bounds["X"], Bounds["Z"], (60, 60, 620, 700), None),
    ]
    # 📝 Draw side view large on the right, top view below it, front view on the left.
    Layout = [
        ("SIDE", (Vertices[:, 1], Vertices[:, 2]), Bounds["Y"], Bounds["Z"], (700, 40, 1360, 380)),
        ("TOP", (Vertices[:, 0], Vertices[:, 1]), Bounds["X"], Bounds["Y"], (700, 420, 1360, 720)),
        ("FRONT", (Vertices[:, 0], Vertices[:, 2]), Bounds["X"], Bounds["Z"], (40, 40, 660, 720)),
    ]
    for Title, (FirstAxis, SecondAxis), FirstBounds, SecondBounds, Box in Layout:
        X0, Y0, X1, Y1 = Box
        SpanFirst = max(FirstBounds[1] - FirstBounds[0], 1e-6)
        SpanSecond = max(SecondBounds[1] - SecondBounds[0], 1e-6)
        Scale = min((X1 - X0 - 40) / SpanFirst, (Y1 - Y0 - 60) / SpanSecond)
        OriginX = X0 + 20 + (X1 - X0 - 40 - SpanFirst * Scale) / 2.0
        OriginY = Y1 - 30 - (Y1 - Y0 - 60 - SpanSecond * Scale) / 2.0
        Points = [(OriginX + (Value - FirstBounds[0]) * Scale, OriginY - (Other - SecondBounds[0]) * Scale)
                  for Value, Other in zip(FirstAxis, SecondAxis)]
        Draw.polygon(Points, fill=(52, 58, 66), outline=(30, 34, 40))
        Draw.text((X0 + 8, Y0 + 6), Title, fill=(20, 24, 30))
        Draw.rectangle(Box, outline=(160, 166, 174))
    Draw.text((700, 8), f"Length {Bounds['Y'][1] - Bounds['Y'][0]:.2f} m   Span {Bounds['X'][1] - Bounds['X'][0]:.2f} m   Height {Bounds['Z'][1] - Bounds['Z'][0]:.2f} m",
              fill=(20, 24, 30))
    return Image_


#------------------------------------------------------------------------------------------------------------------------
#                                                    VALIDATION
#------------------------------------------------------------------------------------------------------------------------

def ValidateMesh(Mesh, Specification):
    # 📝 Dimensional and topological checks against the published specification.
    Vertices = Mesh["Vertices"]
    Bounds = {
        "Length": float(np.max(Vertices[:, 1]) - np.min(Vertices[:, 1])),
        "Span": float(np.max(Vertices[:, 0]) - np.min(Vertices[:, 0])),
        "Height": float(np.max(Vertices[:, 2]) - np.min(Vertices[:, 2])),
    }
    Edges = set()
    for Face in Mesh["Faces"]:
        for First, Second in ((Face[0], Face[1]), (Face[1], Face[2]), (Face[2], Face[0])):
            Edges.add((min(First, Second), max(First, Second)))
    Report = {
        "PartName": Mesh["PartName"],
        "Vertices": int(len(Vertices)),
        "Faces": int(len(Mesh["Faces"])),
        "UniqueEdges": int(len(Edges)),
        "Bounds": Bounds,
        "Specification": Specification,
        "LengthError": Bounds["Length"] - Specification["Length"],
        "SpanError": Bounds["Span"] - Specification["Span"],
        "HeightError": Bounds["Height"] - Specification["Height"],
    }
    return Report


#------------------------------------------------------------------------------------------------------------------------
#                                                    BUILD DRIVER
#------------------------------------------------------------------------------------------------------------------------

def BuildAircraft(AircraftName, Mesh, TextureSet, Specification, Views):
    # 📝 Paint textures, export OBJ/MTL/GLB, render proof views, and validate one aircraft.
    AircraftDirectory = ArchiveRoot / AircraftName
    TextureDirectory = AircraftDirectory / "Textures"
    TextureDirectory.mkdir(parents=True, exist_ok=True)
    TextureImages = {}
    TextureFiles = {}
    for TextureName, (BaseImage, RoughnessImage, NormalImage) in TextureSet.items():
        BaseImage.save(TextureDirectory / f"{TextureName}Base.png")
        RoughnessImage.save(TextureDirectory / f"{TextureName}Roughness.png")
        if NormalImage is not None:
            NormalImage.save(TextureDirectory / f"{TextureName}Normal.png")
        TextureImages[TextureName] = BaseImage
        TextureFiles[TextureName] = f"Textures/{TextureName}Base.png"
    WriteObj(Mesh, AircraftDirectory / f"{Mesh['PartName']}.obj", TextureFiles)
    WriteGlb(Mesh, AircraftDirectory / f"{Mesh['PartName']}.glb", TextureImages)
    ImageDirectory = ExhibitRoot / "Images"
    ImageDirectory.mkdir(parents=True, exist_ok=True)
    for ViewName, CameraPosition, CameraTarget in Views:
        Rendered = RenderView(Mesh, TextureImages, CameraPosition, CameraTarget)
        Rendered.save(ImageDirectory / f"{Mesh['PartName']}_{ViewName}.png")
    RenderThreeView(Mesh).save(ImageDirectory / f"{Mesh['PartName']}_ThreeView.png")
    return ValidateMesh(Mesh, Specification)


def Main():
    Parser = argparse.ArgumentParser(description="Build parametric Zero and F-22 aircraft")
    Parser.add_argument("--aircraft", choices=["zero", "f22", "all"], default="all")
    Arguments = Parser.parse_args()
    Reports = []
    if Arguments.aircraft in ("zero", "all"):
        ZeroMesh = BuildZeroMesh()
        ZeroTextures = {
            "ZeroFuselage": AircraftTextures.PaintZeroFuselage(),
            "ZeroWing": AircraftTextures.PaintZeroWing(),
            "Canopy": (*AircraftTextures.PaintCanopy(Tint=AircraftTextures.ZeroPalette["CanopyTint"]), None),
            "DarkMetal": (*AircraftTextures.PaintDarkMetal(Base=(24, 24, 24)), None),
        }
        ZeroViews = [
            ("FrontQuarter", (-8.5, -9.5, 4.2), (0.0, 0.0, 1.6)),
            ("Side", (11.5, 0.0, 2.2), (0.0, 0.0, 1.6)),
            ("Top", (0.0, 0.5, 13.5), (0.0, 0.0, 1.2)),
            ("RearQuarter", (7.5, 9.0, 4.0), (0.0, 0.5, 1.6)),
        ]
        Reports.append(BuildAircraft("Zero", ZeroMesh, ZeroTextures,
                                     {"Length": 9.06, "Span": 12.00, "Height": 3.05}, ZeroViews))
    if Arguments.aircraft in ("f22", "all"):
        F22Mesh = BuildF22Mesh()
        F22Textures = {
            "F22Fuselage": AircraftTextures.PaintF22Fuselage(),
            "F22Wing": AircraftTextures.PaintF22Wing(),
            "Canopy": (*AircraftTextures.PaintCanopy(Tint=AircraftTextures.F22Palette["CanopyTint"]), None),
            "DarkMetal": (*AircraftTextures.PaintDarkMetal(Base=AircraftTextures.F22Palette["NozzleMetal"]), None),
            "FanFace": (*AircraftTextures.PaintFanFace(), None),
        }
        F22Views = [
            ("FrontQuarter", (-13.0, -14.0, 6.0), (0.0, 0.0, 2.0)),
            ("Side", (19.0, 0.0, 3.0), (0.0, 0.0, 2.0)),
            ("Top", (0.0, 0.5, 21.0), (0.0, 0.0, 1.8)),
            ("RearQuarter", (11.0, 13.0, 5.5), (0.0, 0.5, 2.0)),
        ]
        Reports.append(BuildAircraft("F22", F22Mesh, F22Textures,
                                     {"Length": 18.90, "Span": 13.56, "Height": 5.08}, F22Views))
    ResultsDirectory = ExhibitRoot / "Results"
    ResultsDirectory.mkdir(parents=True, exist_ok=True)
    (ResultsDirectory / "Validation.json").write_text(json.dumps(Reports, indent=2) + "\n", encoding="utf-8")
    for Report in Reports:
        print(f"{Report['PartName']}: {Report['Vertices']} vertices, {Report['Faces']} faces, "
              f"L {Report['Bounds']['Length']:.2f} m, span {Report['Bounds']['Span']:.2f} m, height {Report['Bounds']['Height']:.2f} m")


if __name__ == "__main__":
    Main()
