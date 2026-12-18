#============================================================================================================================================
#                                                          AIRCRAFTGEOMETRY.PY
#============================================================================================================================================
# 🧩 Parametric aircraft mesh construction: lofted fuselages, NACA airfoil wings, primitives, and part assembly.

from __future__ import annotations

import math

import numpy as np


#------------------------------------------------------------------------------------------------------------------------
#                                                    MESH CONTAINER
#------------------------------------------------------------------------------------------------------------------------

def MakeMeshContainer(PartName, Palette):
    # 📝 Empty mesh assembly: vertices, faces, uvs, per-face material indices, and the material palette.
    return {
        "PartName": PartName,
        "Palette": Palette,
        "Vertices": [],
        "Faces": [],
        "Uvs": [],
        "FaceMaterial": [],
    }


def AppendPart(Assembly, Vertices, Faces, Uvs, FaceMaterial):
    # 📝 Append one built part into the assembly, remapping vertex indices and material indices.
    Offset = len(Assembly["Vertices"])
    Assembly["Vertices"].extend(np.asarray(Vertices, dtype=np.float64).tolist())
    Assembly["Faces"].extend((np.asarray(Faces, dtype=np.int64) + Offset).tolist())
    Assembly["Uvs"].extend(np.asarray(Uvs, dtype=np.float64).tolist())
    Assembly["FaceMaterial"].extend(np.asarray(FaceMaterial, dtype=np.int64).tolist())


def FinalizeMesh(Assembly):
    # 📝 Convert assembly lists to numpy arrays and compute area-weighted vertex normals.
    Vertices = np.asarray(Assembly["Vertices"], dtype=np.float64)
    Faces = np.asarray(Assembly["Faces"], dtype=np.int64)
    Uvs = np.asarray(Assembly["Uvs"], dtype=np.float64)
    FaceMaterial = np.asarray(Assembly["FaceMaterial"], dtype=np.int64)
    Normals = ComputeVertexNormals(Vertices, Faces)
    return {
        "PartName": Assembly["PartName"],
        "Palette": Assembly["Palette"],
        "Vertices": Vertices,
        "Faces": Faces,
        "Uvs": Uvs,
        "FaceMaterial": FaceMaterial,
        "Normals": Normals,
    }


def ComputeVertexNormals(Vertices, Faces):
    # 📝 Area-weighted vertex normals from face cross products.
    Normals = np.zeros_like(Vertices)
    if len(Faces) == 0:
        return Normals
    First = Vertices[Faces[:, 0]]
    Second = Vertices[Faces[:, 1]]
    Third = Vertices[Faces[:, 2]]
    FaceNormals = np.cross(Second - First, Third - First)
    for Corner in range(3):
        np.add.at(Normals, Faces[:, Corner], FaceNormals)
    Lengths = np.linalg.norm(Normals, axis=1)
    Lengths[Lengths == 0.0] = 1.0
    return Normals / Lengths[:, None]


def MergeMeshes(Meshes):
    # 📝 Concatenate finished meshes into one assembly sharing the first mesh palette.
    Assembly = MakeMeshContainer("Merged", Meshes[0]["Palette"])
    for Mesh in Meshes:
        AppendPart(Assembly, Mesh["Vertices"], Mesh["Faces"], Mesh["Uvs"], Mesh["FaceMaterial"])
    return FinalizeMesh(Assembly)


#------------------------------------------------------------------------------------------------------------------------
#                                                    AIRFOIL MATHEMATICS
#------------------------------------------------------------------------------------------------------------------------

def NacaThickness(ChordFraction, ThicknessRatio):
    # 📝 NACA 4-digit half-thickness distribution (closed trailing edge coefficient).
    X = float(np.clip(ChordFraction, 0.0, 1.0))
    return 5.0 * ThicknessRatio * (0.2969 * math.sqrt(max(X, 1e-9)) - 0.1260 * X - 0.3516 * X * X + 0.2843 * X ** 3 - 0.1036 * X ** 4)


def NacaCamber(ChordFraction, CamberRatio, CamberPosition):
    # 📝 NACA 4-digit camber-line height and slope.
    X = float(np.clip(ChordFraction, 0.0, 1.0))
    if CamberRatio <= 0.0:
        return 0.0, 0.0
    if X < CamberPosition:
        Height = CamberRatio / CamberPosition ** 2 * (2.0 * CamberPosition * X - X * X)
        Slope = 2.0 * CamberRatio / CamberPosition ** 2 * (CamberPosition - X)
    else:
        Denominator = (1.0 - CamberPosition) ** 2
        Height = CamberRatio / Denominator * ((1.0 - 2.0 * CamberPosition) + 2.0 * CamberPosition * X - X * X)
        Slope = 2.0 * CamberRatio / Denominator * (CamberPosition - X)
    return Height, Slope


def AirfoilLoopPoints(PointCount, ThicknessRatio, CamberRatio, CamberPosition):
    # 📝 Closed airfoil loop: leading edge, upper surface to trailing edge, lower surface back.
    # 📝 Cosine spacing clusters points at the leading edge where curvature is highest.
    Half = max(6, PointCount // 2)
    Fractions = 0.5 * (1.0 - np.cos(np.linspace(0.0, math.pi, Half)))
    Loop = []
    for Fraction in Fractions:
        Height, Slope = NacaCamber(Fraction, CamberRatio, CamberPosition)
        Thickness = NacaThickness(Fraction, ThicknessRatio)
        Angle = math.atan(Slope)
        Loop.append((Fraction - Thickness * math.sin(Angle), Height + Thickness * math.cos(Angle)))
    for Fraction in Fractions[::-1][1:-1]:
        Height, Slope = NacaCamber(Fraction, CamberRatio, CamberPosition)
        Thickness = NacaThickness(Fraction, ThicknessRatio)
        Angle = math.atan(Slope)
        Loop.append((Fraction + Thickness * math.sin(Angle), Height - Thickness * math.cos(Angle)))
    return Loop


#------------------------------------------------------------------------------------------------------------------------
#                                                    LOFT BUILDERS
#------------------------------------------------------------------------------------------------------------------------

def LoftFuselage(Stations, RadialSegments, MaterialIndex):
    # 📝 Loft superellipse cross-sections along Y. Station: (Y, ZCenter, HalfWidth, HalfHeight, Exponent, BottomFlatten).
    # 📝 UV: u wraps the circumference (0 at top), v runs nose to tail.
    Vertices = []
    Uvs = []
    Faces = []
    FaceMaterial = []
    StationCount = len(Stations)
    for StationIndex, Station in enumerate(Stations):
        Y, ZCenter, HalfWidth, HalfHeight, Exponent, BottomFlatten = Station
        VCoordinate = StationIndex / max(1, StationCount - 1)
        for RingIndex in range(RadialSegments):
            Angle = 2.0 * math.pi * RingIndex / RadialSegments
            Cosine = math.cos(Angle)
            Sine = math.sin(Angle)
            X = HalfWidth * math.copysign(abs(Cosine) ** (2.0 / Exponent), Cosine)
            Z = HalfHeight * math.copysign(abs(Sine) ** (2.0 / Exponent), Sine)
            if BottomFlatten > 0.0 and Z < 0.0:
                Z *= (1.0 - BottomFlatten * min(1.0, -Z / max(HalfHeight, 1e-6)))
            Vertices.append((X, Y, ZCenter + Z))
            Uvs.append((RingIndex / RadialSegments, VCoordinate))
    for StationIndex in range(StationCount - 1):
        for RingIndex in range(RadialSegments):
            Next = (RingIndex + 1) % RadialSegments
            First = StationIndex * RadialSegments + RingIndex
            Second = StationIndex * RadialSegments + Next
            Third = (StationIndex + 1) * RadialSegments + Next
            Fourth = (StationIndex + 1) * RadialSegments + RingIndex
            Faces.append((First, Second, Third))
            Faces.append((First, Third, Fourth))
            FaceMaterial.extend([MaterialIndex, MaterialIndex])
    # 📝 Nose and tail caps as fans to the end-station centroids.
    for CapIndex, StationIndex in ((0, 0), (1, StationCount - 1)):
        Y, ZCenter, HalfWidth, HalfHeight, Exponent, BottomFlatten = Stations[StationIndex]
        CenterIndex = len(Vertices)
        Vertices.append((0.0, Y, ZCenter))
        Uvs.append((0.5, 0.0 if CapIndex == 0 else 1.0))
        for RingIndex in range(RadialSegments):
            Next = (RingIndex + 1) % RadialSegments
            RingVertex = StationIndex * RadialSegments + RingIndex
            NextVertex = StationIndex * RadialSegments + Next
            if CapIndex == 0:
                Faces.append((CenterIndex, NextVertex, RingVertex))
            else:
                Faces.append((CenterIndex, RingVertex, NextVertex))
            FaceMaterial.append(MaterialIndex)
    return Vertices, Faces, Uvs, FaceMaterial


def LoftWing(SpanStations, PointCount, MaterialIndex):
    # 📝 Loft airfoil sections along the span. Station: (SpanX, LeadingY, Chord, Thickness, Camber, CamberPosition, Z).
    # 📝 UV: u runs root to tip, v runs leading edge (0) to trailing edge (1).
    Vertices = []
    Uvs = []
    Faces = []
    FaceMaterial = []
    StationCount = len(SpanStations)
    SectionLoops = []
    for SpanX, LeadingY, Chord, Thickness, Camber, CamberPosition, Z in SpanStations:
        Loop = AirfoilLoopPoints(PointCount, Thickness, Camber, CamberPosition)
        SectionLoops.append(Loop)
        for PointIndex, (ChordFraction, HeightFraction) in enumerate(Loop):
            Vertices.append((SpanX, LeadingY + ChordFraction * Chord, Z + HeightFraction * Chord))
            Uvs.append((SpanX, ChordFraction))
    LoopLength = len(SectionLoops[0])
    for StationIndex in range(StationCount - 1):
        for PointIndex in range(LoopLength):
            Next = (PointIndex + 1) % LoopLength
            First = StationIndex * LoopLength + PointIndex
            Second = StationIndex * LoopLength + Next
            Third = (StationIndex + 1) * LoopLength + Next
            Fourth = (StationIndex + 1) * LoopLength + PointIndex
            Faces.append((First, Third, Second))
            Faces.append((First, Fourth, Third))
            FaceMaterial.extend([MaterialIndex, MaterialIndex])
    # 📝 Tip cap fan.
    TipIndex = StationCount - 1
    TipPoints = [Vertices[TipIndex * LoopLength + PointIndex] for PointIndex in range(LoopLength)]
    Centroid = np.mean(np.asarray(TipPoints), axis=0)
    CenterIndex = len(Vertices)
    Vertices.append(tuple(Centroid))
    Uvs.append((SpanStations[TipIndex][0], 0.5))
    for PointIndex in range(LoopLength):
        Next = (PointIndex + 1) % LoopLength
        Faces.append((CenterIndex, TipIndex * LoopLength + PointIndex, TipIndex * LoopLength + Next))
        FaceMaterial.append(MaterialIndex)
    return Vertices, Faces, Uvs, FaceMaterial


def LoftVerticalFin(HeightStations, PointCount, MaterialIndex):
    # 📝 Loft airfoil sections vertically. Station: (Z, LeadingY, Chord, Thickness, XCenter).
    Vertices = []
    Uvs = []
    Faces = []
    FaceMaterial = []
    StationCount = len(HeightStations)
    for Z, LeadingY, Chord, Thickness, XCenter in HeightStations:
        Loop = AirfoilLoopPoints(PointCount, Thickness, 0.0, 0.3)
        for PointIndex, (ChordFraction, HeightFraction) in enumerate(Loop):
            Vertices.append((XCenter + HeightFraction * Chord, LeadingY + ChordFraction * Chord, Z))
            Uvs.append((Z, ChordFraction))
    LoopLength = len(AirfoilLoopPoints(PointCount, HeightStations[0][3], 0.0, 0.3))
    for StationIndex in range(StationCount - 1):
        for PointIndex in range(LoopLength):
            Next = (PointIndex + 1) % LoopLength
            First = StationIndex * LoopLength + PointIndex
            Second = StationIndex * LoopLength + Next
            Third = (StationIndex + 1) * LoopLength + Next
            Fourth = (StationIndex + 1) * LoopLength + PointIndex
            Faces.append((First, Second, Third))
            Faces.append((First, Third, Fourth))
            FaceMaterial.extend([MaterialIndex, MaterialIndex])
    TopIndex = StationCount - 1
    TopPoints = [Vertices[TopIndex * LoopLength + PointIndex] for PointIndex in range(LoopLength)]
    Centroid = np.mean(np.asarray(TopPoints), axis=0)
    CenterIndex = len(Vertices)
    Vertices.append(tuple(Centroid))
    Uvs.append((HeightStations[TopIndex][0], 0.5))
    for PointIndex in range(LoopLength):
        Next = (PointIndex + 1) % LoopLength
        Faces.append((CenterIndex, TopIndex * LoopLength + PointIndex, TopIndex * LoopLength + Next))
        FaceMaterial.append(MaterialIndex)
    return Vertices, Faces, Uvs, FaceMaterial


def LoftCanopy(Stations, RadialSegments, MaterialIndex):
    # 📝 Half-loft canopy: superellipse rings clipped to the upper half, closed with a flat base fan.
    Vertices = []
    Uvs = []
    Faces = []
    FaceMaterial = []
    StationCount = len(Stations)
    HalfSegments = RadialSegments // 2
    for StationIndex, (Y, ZCenter, HalfWidth, HalfHeight, Exponent) in enumerate(Stations):
        VCoordinate = StationIndex / max(1, StationCount - 1)
        for RingIndex in range(HalfSegments + 1):
            Angle = math.pi * RingIndex / HalfSegments
            Cosine = math.cos(Angle)
            Sine = math.sin(Angle)
            X = HalfWidth * math.copysign(abs(Cosine) ** (2.0 / Exponent), Cosine)
            Z = HalfHeight * max(0.0, Sine) ** (2.0 / Exponent)
            Vertices.append((X, Y, ZCenter + Z))
            Uvs.append((RingIndex / HalfSegments, VCoordinate))
    RowLength = HalfSegments + 1
    for StationIndex in range(StationCount - 1):
        for RingIndex in range(HalfSegments):
            First = StationIndex * RowLength + RingIndex
            Second = StationIndex * RowLength + RingIndex + 1
            Third = (StationIndex + 1) * RowLength + RingIndex + 1
            Fourth = (StationIndex + 1) * RowLength + RingIndex
            Faces.append((First, Second, Third))
            Faces.append((First, Third, Fourth))
            FaceMaterial.extend([MaterialIndex, MaterialIndex])
    # 📝 End caps.
    for CapIndex, StationIndex in ((0, 0), (1, StationCount - 1)):
        Y, ZCenter, HalfWidth, HalfHeight, Exponent = Stations[StationIndex]
        CenterIndex = len(Vertices)
        Vertices.append((0.0, Y, ZCenter))
        Uvs.append((0.5, 0.0 if CapIndex == 0 else 1.0))
        for RingIndex in range(HalfSegments):
            First = StationIndex * RowLength + RingIndex
            Second = StationIndex * RowLength + RingIndex + 1
            if CapIndex == 0:
                Faces.append((CenterIndex, Second, First))
            else:
                Faces.append((CenterIndex, First, Second))
            FaceMaterial.append(MaterialIndex)
    return Vertices, Faces, Uvs, FaceMaterial


#------------------------------------------------------------------------------------------------------------------------
#                                                    PRIMITIVES
#------------------------------------------------------------------------------------------------------------------------

def CylinderMesh(Center, Radius, Length, Segments, MaterialIndex, Axis="Y", CapStart=True, CapEnd=True):
    # 📝 Open cylinder with optional end fans. Axis Y (longitudinal), X, or Z.
    Vertices = []
    Uvs = []
    Faces = []
    FaceMaterial = []
    CX, CY, CZ = Center
    for RingIndex in range(Segments + 1):
        Angle = 2.0 * math.pi * RingIndex / Segments
        Cosine = math.cos(Angle)
        Sine = math.sin(Angle)
        for EndIndex, Offset in enumerate((-Length / 2.0, Length / 2.0)):
            if Axis == "Y":
                Vertices.append((CX + Radius * Cosine, CY + Offset, CZ + Radius * Sine))
            elif Axis == "X":
                Vertices.append((CX + Offset, CY + Radius * Cosine, CZ + Radius * Sine))
            else:
                Vertices.append((CX + Radius * Cosine, CY + Radius * Sine, CZ + Offset))
            Uvs.append((RingIndex / Segments, float(EndIndex)))
    RowLength = 2
    for RingIndex in range(Segments):
        First = RingIndex * RowLength
        Second = RingIndex * RowLength + 1
        Third = (RingIndex + 1) * RowLength + 1
        Fourth = (RingIndex + 1) * RowLength
        Faces.append((First, Second, Third))
        Faces.append((First, Third, Fourth))
        FaceMaterial.extend([MaterialIndex, MaterialIndex])
    for CapIndex, (EndIndex, Flip) in enumerate(((0, CapStart), (1, CapEnd))):
        if not Flip:
            continue
        CenterIndex = len(Vertices)
        if Axis == "Y":
            Vertices.append((CX, CY + (-Length / 2.0 if EndIndex == 0 else Length / 2.0), CZ))
        elif Axis == "X":
            Vertices.append((CX + (-Length / 2.0 if EndIndex == 0 else Length / 2.0), CY, CZ))
        else:
            Vertices.append((CX, CY, CZ + (-Length / 2.0 if EndIndex == 0 else Length / 2.0)))
        Uvs.append((0.5, 0.5))
        for RingIndex in range(Segments):
            First = RingIndex * RowLength + EndIndex
            Second = (RingIndex + 1) * RowLength + EndIndex
            if EndIndex == 0:
                Faces.append((CenterIndex, Second, First))
            else:
                Faces.append((CenterIndex, First, Second))
            FaceMaterial.append(MaterialIndex)
    return Vertices, Faces, Uvs, FaceMaterial


def ConeMesh(Center, Radius, Length, Segments, MaterialIndex, Axis="Y", PointForward=True):
    # 📝 Cone with base fan. PointForward: apex toward +Axis.
    Vertices = []
    Uvs = []
    Faces = []
    FaceMaterial = []
    CX, CY, CZ = Center
    BaseOffset = -Length / 2.0 if PointForward else Length / 2.0
    ApexOffset = Length / 2.0 if PointForward else -Length / 2.0
    for RingIndex in range(Segments):
        Angle = 2.0 * math.pi * RingIndex / Segments
        Cosine = math.cos(Angle)
        Sine = math.sin(Angle)
        if Axis == "Y":
            Vertices.append((CX + Radius * Cosine, CY + BaseOffset, CZ + Radius * Sine))
        elif Axis == "X":
            Vertices.append((CX + BaseOffset, CY + Radius * Cosine, CZ + Radius * Sine))
        else:
            Vertices.append((CX + Radius * Cosine, CY + Radius * Sine, CZ + BaseOffset))
        Uvs.append((RingIndex / Segments, 0.0))
    ApexIndex = len(Vertices)
    if Axis == "Y":
        Vertices.append((CX, CY + ApexOffset, CZ))
    elif Axis == "X":
        Vertices.append((CX + ApexOffset, CY, CZ))
    else:
        Vertices.append((CX, CY, CZ + ApexOffset))
    Uvs.append((0.5, 1.0))
    for RingIndex in range(Segments):
        Next = (RingIndex + 1) % Segments
        Faces.append((RingIndex, Next, ApexIndex))
        FaceMaterial.append(MaterialIndex)
    BaseCenter = len(Vertices)
    if Axis == "Y":
        Vertices.append((CX, CY + BaseOffset, CZ))
    elif Axis == "X":
        Vertices.append((CX + BaseOffset, CY, CZ))
    else:
        Vertices.append((CX, CY, CZ + BaseOffset))
    Uvs.append((0.5, 0.0))
    for RingIndex in range(Segments):
        Next = (RingIndex + 1) % Segments
        if PointForward:
            Faces.append((BaseCenter, Next, RingIndex))
        else:
            Faces.append((BaseCenter, RingIndex, Next))
        FaceMaterial.append(MaterialIndex)
    return Vertices, Faces, Uvs, FaceMaterial


def SphereMesh(Center, Radius, Segments, Rings, MaterialIndex, Scale=(1.0, 1.0, 1.0)):
    # 📝 UV sphere with optional axis scale (ellipsoid). Poles along Z.
    Vertices = []
    Uvs = []
    Faces = []
    FaceMaterial = []
    CX, CY, CZ = Center
    for RingIndex in range(Rings + 1):
        Phi = math.pi * RingIndex / Rings
        for SegmentIndex in range(Segments):
            Theta = 2.0 * math.pi * SegmentIndex / Segments
            X = Radius * math.sin(Phi) * math.cos(Theta) * Scale[0]
            Y = Radius * math.sin(Phi) * math.sin(Theta) * Scale[1]
            Z = Radius * math.cos(Phi) * Scale[2]
            Vertices.append((CX + X, CY + Y, CZ + Z))
            Uvs.append((SegmentIndex / Segments, RingIndex / Rings))
    for RingIndex in range(Rings):
        for SegmentIndex in range(Segments):
            Next = (SegmentIndex + 1) % Segments
            First = RingIndex * Segments + SegmentIndex
            Second = RingIndex * Segments + Next
            Third = (RingIndex + 1) * Segments + Next
            Fourth = (RingIndex + 1) * Segments + SegmentIndex
            Faces.append((First, Third, Second))
            Faces.append((First, Fourth, Third))
            FaceMaterial.extend([MaterialIndex, MaterialIndex])
    return Vertices, Faces, Uvs, FaceMaterial


def BoxMesh(Center, Size, MaterialIndex, RotationZ=0.0, RotationX=0.0):
    # 📝 Axis-aligned box with optional yaw/pitch. UVs from dominant face axis.
    CX, CY, CZ = Center
    SX, SY, SZ = Size
    Corners = []
    for DX in (-SX / 2.0, SX / 2.0):
        for DY in (-SY / 2.0, SY / 2.0):
            for DZ in (-SZ / 2.0, SZ / 2.0):
                X, Y, Z = DX, DY, DZ
                if RotationZ != 0.0:
                    Cosine = math.cos(RotationZ)
                    Sine = math.sin(RotationZ)
                    X, Y = X * Cosine - Y * Sine, X * Sine + Y * Cosine
                if RotationX != 0.0:
                    Cosine = math.cos(RotationX)
                    Sine = math.sin(RotationX)
                    Y, Z = Y * Cosine - Z * Sine, Y * Sine + Z * Cosine
                Corners.append((CX + X, CY + Y, CZ + Z))
    # 📝 Corner order: 0:--- 1:--+ 2:-+- 3:-++ 4:+-- 5:+-+ 6:++- 7:+++ (X,Y,Z signs).
    QuadFaces = [
        (0, 2, 3, 1), (4, 5, 7, 6), (0, 4, 6, 2),
        (1, 3, 7, 5), (0, 1, 5, 4), (2, 6, 7, 3),
    ]
    Vertices = []
    Uvs = []
    Faces = []
    FaceMaterial = []
    for Quad in QuadFaces:
        Base = len(Vertices)
        for CornerIndex in Quad:
            Vertices.append(Corners[CornerIndex])
            Uvs.append((0.0, 0.0))
        Faces.append((Base, Base + 1, Base + 2))
        Faces.append((Base, Base + 2, Base + 3))
        FaceMaterial.extend([MaterialIndex, MaterialIndex])
    return Vertices, Faces, Uvs, FaceMaterial


def RingMesh(Center, InnerRadius, OuterRadius, Segments, MaterialIndex, Axis="Y"):
    # 📝 Flat annulus facing along Axis (cowl lips, intake rims).
    Vertices = []
    Uvs = []
    Faces = []
    FaceMaterial = []
    CX, CY, CZ = Center
    for RingIndex in range(Segments):
        Angle = 2.0 * math.pi * RingIndex / Segments
        Cosine = math.cos(Angle)
        Sine = math.sin(Angle)
        for Radius in (InnerRadius, OuterRadius):
            if Axis == "Y":
                Vertices.append((CX + Radius * Cosine, CY, CZ + Radius * Sine))
            elif Axis == "X":
                Vertices.append((CX, CY + Radius * Cosine, CZ + Radius * Sine))
            else:
                Vertices.append((CX + Radius * Cosine, CY + Radius * Sine, CZ))
            Uvs.append((RingIndex / Segments, 0.0 if Radius == InnerRadius else 1.0))
    for RingIndex in range(Segments):
        Next = (RingIndex + 1) % Segments
        First = RingIndex * 2
        Second = RingIndex * 2 + 1
        Third = Next * 2 + 1
        Fourth = Next * 2
        Faces.append((First, Second, Third))
        Faces.append((First, Third, Fourth))
        FaceMaterial.extend([MaterialIndex, MaterialIndex])
    return Vertices, Faces, Uvs, FaceMaterial


def PropellerBladeMesh(HubCenter, BladeAngle, Radius, Chord, Thickness, Twist, MaterialIndex):
    # 📝 Twisted airfoil blade lofted radially. BladeAngle: clock position (rad). Radius: tip radius.
    Vertices = []
    Uvs = []
    Faces = []
    FaceMaterial = []
    Sections = 7
    Loop = AirfoilLoopPoints(14, Thickness, 0.0, 0.3)
    LoopLength = len(Loop)
    for SectionIndex in range(Sections):
        Fraction = SectionIndex / (Sections - 1)
        Radial = 0.18 * Radius + Fraction * 0.82 * Radius
        SectionChord = Chord * (1.0 - 0.55 * Fraction)
        SectionTwist = Twist * (1.0 - 0.7 * Fraction)
        Cosine = math.cos(BladeAngle)
        Sine = math.sin(BladeAngle)
        for ChordFraction, HeightFraction in Loop:
            LocalX = (ChordFraction - 0.3) * SectionChord
            LocalZ = HeightFraction * SectionChord
            RotatedX = LocalX * math.cos(SectionTwist) - LocalZ * math.sin(SectionTwist)
            RotatedZ = LocalX * math.sin(SectionTwist) + LocalZ * math.cos(SectionTwist)
            X = HubCenter[0] + Radial * Cosine + RotatedX * (-Sine)
            Y = HubCenter[1] - 0.05
            Z = HubCenter[2] + Radial * Sine + RotatedZ
            Vertices.append((X, Y, Z))
            Uvs.append((Fraction, ChordFraction))
    for SectionIndex in range(Sections - 1):
        for PointIndex in range(LoopLength):
            Next = (PointIndex + 1) % LoopLength
            First = SectionIndex * LoopLength + PointIndex
            Second = SectionIndex * LoopLength + Next
            Third = (SectionIndex + 1) * LoopLength + Next
            Fourth = (SectionIndex + 1) * LoopLength + PointIndex
            Faces.append((First, Second, Third))
            Faces.append((First, Third, Fourth))
            FaceMaterial.extend([MaterialIndex, MaterialIndex])
    return Vertices, Faces, Uvs, FaceMaterial


def WheelMesh(Center, Radius, Width, MaterialIndex, TireIndex):
    # 📝 Wheel: tire torus approximated by a fat cylinder plus hub cylinder, axle along X.
    Tire = CylinderMesh(Center, Radius, Width, 20, TireIndex, Axis="X")
    Hub = CylinderMesh(Center, Radius * 0.45, Width + 0.02, 12, MaterialIndex, Axis="X")
    Vertices = Tire[0] + Hub[0]
    Faces = Tire[1] + [tuple(int(Corner) + len(Tire[0]) for Corner in Face) for Face in Hub[1]]
    Uvs = Tire[2] + Hub[2]
    FaceMaterial = Tire[3] + Hub[3]
    return Vertices, Faces, Uvs, FaceMaterial


def MissileMesh(Center, Length, Radius, MaterialIndex, FinIndex):
    # 📝 Air-to-air missile: body cylinder, seeker cone, four cruciform fins.
    Body = CylinderMesh(Center, Radius, Length * 0.7, 12, MaterialIndex, Axis="Y")
    NoseCenter = (Center[0], Center[1] - Length * 0.35 - Length * 0.15, Center[2])
    Nose = ConeMesh(NoseCenter, Radius, Length * 0.3, 12, FinIndex, Axis="Y", PointForward=True)
    Vertices = Body[0] + Nose[0]
    Faces = Body[1] + [tuple(int(Corner) + len(Body[0]) for Corner in Face) for Face in Nose[1]]
    Uvs = Body[2] + Nose[2]
    FaceMaterial = Body[3] + Nose[3]
    FinY = Center[1] + Length * 0.3
    for FinAngle in (0.0, math.pi / 2.0, math.pi, 3.0 * math.pi / 2.0):
        FinCenter = (
            Center[0] + math.cos(FinAngle) * Radius * 1.4,
            FinY,
            Center[2] + math.sin(FinAngle) * Radius * 1.4,
        )
        Fin = BoxMesh(FinCenter, (Radius * 1.6, Length * 0.18, Radius * 0.12), FinIndex, RotationZ=FinAngle)
        Offset = len(Vertices)
        Vertices += Fin[0]
        Faces += [tuple(int(Corner) + Offset for Corner in Face) for Face in Fin[1]]
        Uvs += Fin[2]
        FaceMaterial += Fin[3]
    return Vertices, Faces, Uvs, FaceMaterial


def TransformMesh(Part, RotationY=0.0, RotationX=0.0, RotationZ=0.0, Translation=(0.0, 0.0, 0.0), MirrorX=False, Pivot=None):
    # 📝 Rotate/translate a built part tuple. RotationY: yaw about Z-up axis (nose direction change).
    # 📝 Pivot: centre for RotationZ (longitudinal roll, e.g. fin cant) so far-root geometry stays in place.
    Vertices = np.asarray(Part[0], dtype=np.float64)
    if MirrorX:
        Vertices = Vertices.copy()
        Vertices[:, 0] *= -1.0
    if RotationY != 0.0:
        Cosine = math.cos(RotationY)
        Sine = math.sin(RotationY)
        X = Vertices[:, 0].copy()
        Y = Vertices[:, 1].copy()
        Vertices[:, 0] = X * Cosine - Y * Sine
        Vertices[:, 1] = X * Sine + Y * Cosine
    if RotationX != 0.0:
        Cosine = math.cos(RotationX)
        Sine = math.sin(RotationX)
        Y = Vertices[:, 1].copy()
        Z = Vertices[:, 2].copy()
        Vertices[:, 1] = Y * Cosine - Z * Sine
        Vertices[:, 2] = Y * Sine + Z * Cosine
    if RotationZ != 0.0:
        Cosine = math.cos(RotationZ)
        Sine = math.sin(RotationZ)
        X = Vertices[:, 0].copy()
        Z = Vertices[:, 2].copy()
        if Pivot is not None:
            X = X - Pivot[0]
            Z = Z - Pivot[2]
        Vertices[:, 0] = X * Cosine - Z * Sine
        Vertices[:, 2] = X * Sine + Z * Cosine
        if Pivot is not None:
            Vertices[:, 0] = Vertices[:, 0] + Pivot[0]
            Vertices[:, 2] = Vertices[:, 2] + Pivot[2]
    Vertices = Vertices + np.asarray(Translation, dtype=np.float64)
    return Vertices.tolist(), Part[1], Part[2], Part[3]
