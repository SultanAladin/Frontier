# ====================================================================================================
#                                                     TERRAINRELIEF.PY
# ====================================================================================================
# 🧩 Ground and growth: dune fields with transverse wind ripples, sand drift, rock and reef masses,
#    branching coral, kelp ribbons, silt mounds, fish schools, marine snow, and the water surface.
#
# All relief is displaced polygon geometry, never a texture map, so the silhouette holds up under any
# camera angle and the flat material constants stay untouched.

import math
import numpy as np
import bpy
from mathutils import Vector

from SceneFoundation import (
    CreatePolygonSurface, CreateSweptTube, CreateBox, CreateLathe, PolygonAccumulator,
    AddBevel, AddSolidify, AddSubdivision, ApplySmoothByAngle, WriteWeatherField, FractalNoise,
    ValueNoise, GetCollection,
)


# ----------------------------------------------------------------------------------------------------
#                                                   SAND AND DUNE RELIEF
# ----------------------------------------------------------------------------------------------------

def WindRidges(X, Y, Wavelength=0.62, Direction=0.35, Skew=1.7):
    """Transverse wind ripples with a skew that mimics saltation on a dune face."""
    Along = X * math.cos(Direction) + Y * math.sin(Direction)
    Warp = ValueNoise(np.stack([X * 0.15, Y * 0.15, np.zeros_like(X)], axis=1), 41) * 3.2
    Phase = (Along / Wavelength + Warp) * 2.0 * math.pi
    Saw = 0.5 + 0.5 * np.sin(Phase)
    return np.sign(Saw - 0.5) * (np.abs(Saw - 0.5) ** Skew) * 2.0


def DesertHeight(X, Y, HeightScale=6.0, Seed=5, Centre=(2.0, -6.0), FlatRadius=27.0,
                 BlendRadius=58.0, DepressDepth=0.55, Drifts=(), RippleAmplitude=0.020,
                 RippleWavelength=0.42):
    """Desert height field: level deflation floor, buried drift ridges, and wind ripples.

    One analytic field feeds every ground mesh, so the fine patch and the surrounding dune ring
    agree exactly and no seam can open between them.
    """
    Large = FractalNoise(np.stack([X * 0.012, Y * 0.012, np.zeros_like(X)], axis=1), 4, Seed)
    Crests = FractalNoise(np.stack([X * 0.045, Y * 0.030, np.zeros_like(X)], axis=1), 3, Seed + 91)
    Amplitude = (Large - 0.5) * HeightScale * 1.9 + (Crests - 0.5) * HeightScale * 0.62
    Distance = np.sqrt((X - Centre[0]) ** 2 + (Y - Centre[1]) ** 2)
    Blend = np.clip((Distance - FlatRadius) / max(1e-6, BlendRadius - FlatRadius), 0.0, 1.0)
    Blend = Blend * Blend * (3.0 - 2.0 * Blend)

    Height = Amplitude * Blend - DepressDepth * (1.0 - Blend)

    # 📝 Drift ridges are Gaussian banks banked against the hull; they bury the windward side while
    #    leaving the lee side open, which is how a hull settles in a dune field.
    for (CentreX, CentreY, SigmaX, SigmaY, Amplitude, Angle) in Drifts:
        DeltaX = X - CentreX
        DeltaY = Y - CentreY
        Cos, Sin = math.cos(-Angle), math.sin(-Angle)
        RotatedX = DeltaX * Cos - DeltaY * Sin
        RotatedY = DeltaX * Sin + DeltaY * Cos
        Height += Amplitude * np.exp(-((RotatedX / SigmaX) ** 2 + (RotatedY / SigmaY) ** 2))

    Ripple = WindRidges(X, Y, RippleWavelength, 0.30)
    Height += Ripple * RippleAmplitude * (1.0 - Blend)

    # 📝 Medium sand waves: a 3 m swell that survives distance, so the ground keeps form instead of
    #    flattening into a sheet once the fine ripples fall below a pixel.
    Waves = FractalNoise(np.stack([X * 0.34, Y * 0.31, np.zeros_like(X)], axis=1), 3, Seed + 137)
    Height += (Waves - 0.5) * 0.30 * (0.35 + 0.65 * (1.0 - Blend)) + 0.10 * (1.0 - Blend)
    return Height


def BuildDunePatch(Name, Material, Centre, Extent=64.0, Columns=460, Drifts=(), HeightScale=6.0,
                   Seed=5, FlatRadius=27.0, BlendRadius=58.0, DepressDepth=0.55,
                   RippleAmplitude=0.020, RippleWavelength=0.42, BaseHeight=0.0):
    """Fine ground patch around the wreck: ripple-resolved sand at working distance."""
    Coordinates = np.linspace(-Extent * 0.5, Extent * 0.5, Columns)
    X, Y = np.meshgrid(Coordinates, Coordinates)
    X = X.ravel() + Centre[0]
    Y = Y.ravel() + Centre[1]
    Height = DesertHeight(X, Y, HeightScale, Seed, Centre, FlatRadius, BlendRadius, DepressDepth,
                          Drifts, RippleAmplitude, RippleWavelength)
    Vertices = np.stack([X, Y, Height + BaseHeight], axis=1)
    Faces = []
    for Row in range(Columns - 1):
        for Column in range(Columns - 1):
            A = Row * Columns + Column
            Faces.append((A, A + Columns, A + Columns + 1, A + 1))
    return CreatePolygonSurface(Name, Vertices, Faces, Material, None, 60.0)


def BuildDuneRing(Name, Material, Centre, InnerRadius=31.0, OuterRadius=210.0, RadialCount=110,
                  AngularCount=300, Drifts=(), HeightScale=6.0, Seed=5, FlatRadius=27.0,
                  BlendRadius=58.0, DepressDepth=0.55, RippleAmplitude=0.020,
                  RippleWavelength=0.42, BaseHeight=0.0):
    """Surrounding dune ring: same height field, sampled from the patch edge out to the horizon."""
    Radial = np.linspace(0.0, 1.0, RadialCount)
    Radius = InnerRadius + (OuterRadius - InnerRadius) * (Radial ** 1.9)
    Angles = np.linspace(0.0, 2.0 * math.pi, AngularCount, endpoint=False)
    GridX = np.zeros((RadialCount, AngularCount))
    GridY = np.zeros((RadialCount, AngularCount))
    for Row in range(RadialCount):
        GridX[Row] = Centre[0] + np.cos(Angles) * Radius[Row]
        GridY[Row] = Centre[1] + np.sin(Angles) * Radius[Row]
    X = GridX.ravel()
    Y = GridY.ravel()
    Height = DesertHeight(X, Y, HeightScale, Seed, Centre, FlatRadius, BlendRadius, DepressDepth,
                          Drifts, 0.0, RippleWavelength)
    Vertices = np.stack([X, Y, Height + BaseHeight], axis=1)
    Faces = []
    for Row in range(RadialCount - 1):
        for Column in range(AngularCount):
            A = Row * AngularCount + Column
            B = Row * AngularCount + (Column + 1) % AngularCount
            Faces.append((A, A + AngularCount, B + AngularCount, B))
    return CreatePolygonSurface(Name, Vertices, Faces, Material, None, 60.0)


def BuildDriftMound(Name, Material, Centre, Radii=(6.0, 4.5, 1.4), Seed=23, RidgeWavelength=0.55):
    """Wind-blown drift lens banked against a hull, with ripple relief across the slip face."""
    Rings = 26
    Segments = 46
    Vertices = []
    for Ring in range(Rings):
        Polar = (Ring / float(Rings - 1)) * math.pi * 0.5
        Radius = math.sin(Polar)
        Height = math.cos(Polar)
        for Segment in range(Segments):
            Angle = 2.0 * math.pi * Segment / Segments
            X = Centre[0] + math.cos(Angle) * Radius * Radii[0]
            Y = Centre[1] + math.sin(Angle) * Radius * Radii[1]
            Noise = ValueNoise(np.array([[X * 0.7, Y * 0.7, Height * 2.0]]), Seed)[0]
            Ridge = math.sin((X * math.cos(0.3) + Y * math.sin(0.3)) / RidgeWavelength * 2.0 * math.pi)
            Z = Centre[2] + Height * Radii[2] * (0.72 + 0.28 * Noise) + Ridge * 0.022 * Radius
            Vertices.append([X, Y, Z])
    Faces = []
    for Ring in range(Rings - 1):
        for Segment in range(Segments):
            A = Ring * Segments + Segment
            B = Ring * Segments + (Segment + 1) % Segments
            C = (Ring + 1) * Segments + (Segment + 1) % Segments
            D = (Ring + 1) * Segments + Segment
            Faces.append((A, B, C, D))
    return CreatePolygonSurface(Name, Vertices, Faces, Material, None, 65.0)


# ----------------------------------------------------------------------------------------------------
#                                                   ROCK AND REEF MASSES
# ----------------------------------------------------------------------------------------------------

def BuildRockMass(Name, Material, Centre, Radii=(3.0, 2.2, 1.6), Seed=3, Detail=3, Smooth=52.0):
    """Rounded boulder with layered fracture noise: smooth enough for close cameras, never boxy."""
    Base = bpy.data.meshes.new(Name + "_Base")
    import bmesh
    BM = bmesh.new()
    bmesh.ops.create_icosphere(BM, subdivisions=Detail, radius=1.0)
    BM.to_mesh(Base)
    BM.free()

    Count = len(Base.vertices)
    Coordinates = np.empty(Count * 3)
    Base.vertices.foreach_get("co", Coordinates)
    Coordinates = Coordinates.reshape(Count, 3)

    Direction = Coordinates / np.maximum(np.linalg.norm(Coordinates, axis=1, keepdims=True), 1e-9)
    Layered = FractalNoise(Direction * 1.9 + 0.5, 4, Seed)
    Sharp = FractalNoise(Direction * 4.6, 3, Seed + 17)
    Fracture = np.abs(FractalNoise(Direction * 8.5, 2, Seed + 53) - 0.5) * 2.0
    Displace = ((Layered - 0.5) * 0.52 + (Sharp - 0.5) * 0.34
                + np.sign(Sharp - 0.5) * (Fracture ** 2.4) * 0.16)
    Coordinates = Coordinates * (1.0 + Displace)[:, None]
    Coordinates[:, 2] = np.maximum(Coordinates[:, 2], -0.92)
    Coordinates *= np.asarray(Radii)
    Coordinates += np.asarray(Centre)
    Base.vertices.foreach_set("co", Coordinates.ravel())
    Base.update()

    bpy.data.meshes.remove(Base) if False else None
    Object = bpy.data.objects.new(Name, Base)
    GetCollection().objects.link(Object)
    Base.materials.append(Material)
    ApplySmoothByAngle(Object, Smooth)
    return Object


def BuildReefShelf(Name, Material, Centre, Extent=(26.0, 20.0), Columns=90, HeightScale=1.5, Seed=8):
    """Low reef shelf: broad limestone pavement with pitted relief and ragged edges."""
    Coordinates = np.linspace(-1.0, 1.0, Columns)
    X, Y = np.meshgrid(Coordinates, Coordinates)
    X = X.ravel()
    Y = Y.ravel()
    Radius = np.sqrt(X ** 2 + Y ** 2)
    Edge = np.clip(1.0 - Radius, 0.0, 1.0) ** 0.8

    Relief = FractalNoise(np.stack([X * 3.1, Y * 3.1, np.zeros_like(X)], axis=1), 4, Seed)
    Pits = FractalNoise(np.stack([X * 9.0, Y * 9.0, np.zeros_like(X)], axis=1), 3, Seed + 5)
    Height = (Relief - 0.45) * HeightScale + (Pits - 0.5) * 0.35
    Height = Height * Edge - (1.0 - Edge) * 0.9

    Vertices = np.stack([X * Extent[0] + Centre[0], Y * Extent[1] + Centre[1],
                         Height + Centre[2]], axis=1)
    Faces = []
    for Row in range(Columns - 1):
        for Column in range(Columns - 1):
            A = Row * Columns + Column
            Faces.append((A, A + Columns, A + Columns + 1, A + 1))
    return CreatePolygonSurface(Name, Vertices, Faces, Material, None, 48.0)


# ----------------------------------------------------------------------------------------------------
#                                                   CORAL, KELP, AND MARINE LIFE
# ----------------------------------------------------------------------------------------------------

def BuildCoralBranches(Name, Material, Centre, Seed=4, Trunks=5, Spread=1.5, Height=1.2,
                       Radius=0.075, BranchLevels=3):
    """Recursive branching coral built from tapered swept tubes."""
    Accumulate = PolygonAccumulator()
    Random = np.random.default_rng(Seed)

    def Grow(Start, Direction, Length, RadiusAt, Depth):
        End = np.asarray(Start) + np.asarray(Direction) * Length
        Mid = (np.asarray(Start) + End) * 0.5 + Random.normal(0.0, 0.06, 3)
        Accumulate.AddTube(np.asarray([Start, Mid, End]), RadiusAt, 6,
                           lambda U: 1.0 - 0.45 * U, True)
        if Depth <= 0:
            return
        for Child in range(2):
            Angle = Random.normal(0.0, 0.55)
            Tilt = Random.normal(0.62, 0.22)
            NewDirection = np.asarray(Direction) * math.cos(Tilt) + np.array(
                [math.cos(Angle) * math.sin(Tilt), math.sin(Angle) * math.sin(Tilt), 0.0])
            NewDirection[2] = max(0.15, NewDirection[2])
            Grow(End, NewDirection / np.linalg.norm(NewDirection), Length * 0.72,
                 RadiusAt * 0.66, Depth - 1)

    for Trunk in range(Trunks):
        Angle = 2.0 * math.pi * Trunk / Trunks + Random.normal(0.0, 0.3)
        Lean = Random.uniform(0.1, 0.42)
        Direction = np.array([math.cos(Angle) * Lean, math.sin(Angle) * Lean,
                              math.sqrt(max(0.05, 1.0 - Lean ** 2))])
        Start = np.asarray(Centre) + np.array([math.cos(Angle) * 0.18 * Spread,
                                               math.sin(Angle) * 0.18 * Spread, 0.0])
        Grow(Start, Direction, Height * Random.uniform(0.7, 1.05), Radius, BranchLevels)
    return Accumulate.Emit(Name, Material, 50.0)


def BuildCoralFan(Name, Material, Centre, Width=1.3, Height=1.1, Seed=9, Ribs=11):
    """Gorgonian sea fan: a thin ribbed membrane with a ragged outer margin."""
    Random = np.random.default_rng(Seed)
    Vertices = []
    Faces = []
    Columns = Ribs
    Rows = 12
    for Column in range(Columns):
        U = Column / float(Columns - 1) - 0.5
        for Row in range(Rows):
            V = Row / float(Rows - 1)
            Spread = (0.35 + 0.65 * V) * Width * 0.5
            X = Centre[0] + U * 2.0 * Spread
            Z = Centre[2] + V * Height * (1.0 - 0.35 * abs(U))
            Y = Centre[1] + math.sin(U * math.pi * 1.4) * 0.10 + Random.normal(0.0, 0.012)
            Vertices.append([X, Y, Z])
    for Column in range(Columns - 1):
        for Row in range(Rows - 1):
            A = Column * Rows + Row
            Faces.append((A, A + Rows, A + Rows + 1, A + 1))
    Object = CreatePolygonSurface(Name, Vertices, Faces, Material, None, 55.0)
    AddSolidify(Object, 0.02, 0.0)
    return Object


def BuildKelpRibbon(Name, Material, Centre, Height=3.2, Width=0.24, Sway=0.55, Seed=11, Rows=18):
    """Kelp blade: a tapered ribbon that twists and sways with the current."""
    Random = np.random.default_rng(Seed)
    Vertices = []
    Faces = []
    Phase = Random.uniform(0.0, 6.28)
    Direction = Random.uniform(0.0, 6.28)
    for Row in range(Rows):
        V = Row / float(Rows - 1)
        SwayAmount = Sway * (V ** 1.6)
        OffsetX = math.cos(Direction) * SwayAmount + math.sin(V * 5.0 + Phase) * 0.10 * V
        OffsetY = math.sin(Direction) * SwayAmount + math.cos(V * 4.0 + Phase) * 0.10 * V
        Taper = 1.0 - 0.75 * V
        Twist = V * 2.2 + Phase
        HalfWidth = Width * 0.5 * Taper
        for Side in (-1.0, 1.0):
            Vertices.append([Centre[0] + OffsetX + math.cos(Twist) * HalfWidth * Side,
                             Centre[1] + OffsetY + math.sin(Twist) * HalfWidth * Side,
                             Centre[2] + V * Height])
    for Row in range(Rows - 1):
        Faces.append((2 * Row, 2 * Row + 2, 2 * Row + 3, 2 * Row + 1))
    Object = CreatePolygonSurface(Name, Vertices, Faces, Material, None, 60.0)
    AddSolidify(Object, 0.012, 0.0)
    return Object


def BuildSiltMound(Name, Material, Centre, Radii=(2.6, 1.9, 0.72), Seed=31, Columns=34):
    """Soft sediment bank with gentle ripple scallops."""
    Vertices = []
    for Row in range(Columns):
        Polar = (Row / float(Columns - 1)) * math.pi * 0.5
        for Column in range(Columns):
            Angle = 2.0 * math.pi * Column / (Columns - 1)
            Radius = math.sin(Polar)
            Height = math.cos(Polar)
            Noise = ValueNoise(np.array([[math.cos(Angle) * Radius, math.sin(Angle) * Radius,
                                          Height]]), Seed)[0]
            X = Centre[0] + math.cos(Angle) * Radius * Radii[0]
            Y = Centre[1] + math.sin(Angle) * Radius * Radii[1]
            Z = Centre[2] + Height * Radii[2] * (0.78 + 0.22 * Noise)
            Vertices.append([X, Y, Z])
    Faces = []
    for Row in range(Columns - 1):
        for Column in range(Columns - 1):
            A = Row * (Columns - 1) + Column
            Faces.append((A, A + Columns - 1, A + Columns, A + 1))
    return CreatePolygonSurface(Name, Vertices, Faces, Material, None, 65.0)


def BuildFishBody(Name, Centre, Material, Length=0.34, Direction=(1.0, 0.0, 0.0)):
    """Small fish: lofted body with a forked tail, used in schools around the wreck."""
    Profile = [(0.004, -0.5), (0.030, -0.35), (0.058, -0.10), (0.060, 0.05),
               (0.045, 0.22), (0.020, 0.38), (0.006, 0.46)]
    Vertices = []
    Segments = 9
    for Radius, Along in Profile:
        for Segment in range(Segments):
            Angle = 2.0 * math.pi * Segment / Segments
            Vertices.append([Along, math.cos(Angle) * Radius, math.sin(Angle) * Radius * 1.25])
    Faces = []
    for Ring in range(len(Profile) - 1):
        for Segment in range(Segments):
            A = Ring * Segments + Segment
            B = Ring * Segments + (Segment + 1) % Segments
            Faces.append((A, B, B + Segments, A + Segments))
    Vertices = np.asarray(Vertices) * Length
    Faces.append(tuple(range(Segments))[::-1])
    Faces.append(tuple(range((len(Profile) - 1) * Segments, len(Profile) * Segments)))
    Object = CreatePolygonSurface(Name, Vertices, Faces, Material, None, 60.0)
    Object.location = tuple(Centre)
    return Object


def BuildFishSchool(Name, Material, Centre, Count=90, Radius=4.0, Seed=6, LengthScale=1.0,
                    Direction=(1.0, 0.2, 0.0)):
    """Instanced school: one polygon complex, many placed copies with varied heading and size."""
    Prototype = BuildFishBody(Name + "_Prototype", (0.0, 0.0, 0.0), Material, 0.34 * LengthScale)
    Prototype.name = Name + "_Prototype"
    Random = np.random.default_rng(Seed)
    Collection = bpy.data.collections.new(Name + "_Instances")
    GetCollection().children.link(Collection)
    Instances = []
    for Index in range(Count):
        Offset = Random.normal(0.0, Radius * 0.45, 3)
        Offset[1] *= 0.6
        Copy = bpy.data.objects.new("%s_%03d" % (Name, Index), Prototype.data)
        Collection.objects.link(Copy)
        Copy.location = (Centre[0] + Offset[0], Centre[1] + Offset[1], Centre[2] + Offset[2] * 0.5)
        Yaw = math.atan2(Direction[1], Direction[0]) + Random.normal(0.0, 0.28)
        Pitch = Random.normal(0.0, 0.10)
        Copy.rotation_euler = (Pitch, 0.0, Yaw)
        Scale = Random.uniform(0.7, 1.25)
        Copy.scale = (Scale, Scale, Scale)
        Instances.append(Copy)
    Prototype.hide_render = True
    Prototype.hide_viewport = True
    return Instances


def BuildMarineSnow(Name, Material, Centre, Count=220, Extent=(9.0, 9.0, 5.0), Seed=21):
    """Suspended particulate: tiny rounded motes accumulated into one polygon surface."""
    Accumulate = PolygonAccumulator()
    Random = np.random.default_rng(Seed)
    for Index in range(Count):
        Position = np.asarray(Centre) + np.array([Random.uniform(-Extent[0], Extent[0]),
                                                 Random.uniform(-Extent[1], Extent[1]),
                                                 Random.uniform(-Extent[2], Extent[2])])
        Radius = Random.uniform(0.006, 0.022)
        Angles = np.linspace(0.0, 2.0 * math.pi, 5, endpoint=False)
        Up = np.linspace(-1.0, 1.0, 3) * Radius
        Vertices = []
        for Height in Up:
            RingRadius = math.sqrt(max(0.0, Radius ** 2 - Height ** 2))
            for Angle in Angles:
                Vertices.append(Position + np.array([math.cos(Angle) * RingRadius,
                                                     math.sin(Angle) * RingRadius, Height]))
        Faces = []
        for Ring in range(2):
            for Segment in range(5):
                A = Ring * 5 + Segment
                B = Ring * 5 + (Segment + 1) % 5
                Faces.append((A, B, B + 5, A + 5))
        Accumulate.AddPolygon(np.asarray(Vertices), Faces)
    return Accumulate.Emit(Name, Material, 60.0)


# ----------------------------------------------------------------------------------------------------
#                                                   WATER SURFACE
# ----------------------------------------------------------------------------------------------------

def BuildWaterSurface(Name, Material, Centre, Extent=90.0, Columns=170, Amplitude=0.42,
                      Wavelength=7.5, Seed=12, Depth=0.0):
    """Sea surface: crossed swell relief with ripple detail, evaluated from open water and swell."""
    Coordinates = np.linspace(-Extent * 0.5, Extent * 0.5, Columns)
    X, Y = np.meshgrid(Coordinates, Coordinates)
    X = X.ravel() + Centre[0]
    Y = Y.ravel() + Centre[1]

    SwellA = np.sin((X * 0.92 + Y * 0.38) / Wavelength * 2.0 * math.pi)
    SwellB = np.sin((-X * 0.34 + Y * 0.94) / (Wavelength * 0.63) * 2.0 * math.pi + 1.7)
    Chop = FractalNoise(np.stack([X * 0.55, Y * 0.55, np.zeros_like(X)], axis=1), 3, Seed)
    Fine = FractalNoise(np.stack([X * 2.6, Y * 2.6, np.zeros_like(X)], axis=1), 2, Seed + 33)

    Height = (SwellA * 0.55 + SwellB * 0.30) * Amplitude
    Height += (Chop - 0.5) * Amplitude * 0.36 + (Fine - 0.5) * Amplitude * 0.08
    Vertices = np.stack([X, Y, Height + Centre[2]], axis=1)
    Faces = []
    for Row in range(Columns - 1):
        for Column in range(Columns - 1):
            A = Row * Columns + Column
            Faces.append((A, A + Columns, A + Columns + 1, A + 1))
    return CreatePolygonSurface(Name, Vertices, Faces, Material, None, 80.0)


def BuildSeaFloor(Name, Material, Centre, Extent=(70.0, 70.0), Columns=120, HeightScale=2.2,
                  Seed=44, RippleAmplitude=0.05):
    """Ocean floor: silt plain with sand waves and scattered relief."""
    Coordinates = np.linspace(-1.0, 1.0, Columns)
    X, Y = np.meshgrid(Coordinates, Coordinates)
    X = X.ravel()
    Y = Y.ravel()
    Broad = FractalNoise(np.stack([X * 1.6, Y * 1.6, np.zeros_like(X)], axis=1), 4, Seed)
    Waves = WindRidges(X * 4.5, Y * 4.5, 1.15, 0.9)
    Vertices = np.stack([X * Extent[0] + Centre[0], Y * Extent[1] + Centre[1],
                         (Broad - 0.5) * HeightScale + Waves * RippleAmplitude + Centre[2]], axis=1)
    Faces = []
    for Row in range(Columns - 1):
        for Column in range(Columns - 1):
            A = Row * Columns + Column
            Faces.append((A, A + Columns, A + Columns + 1, A + 1))
    return CreatePolygonSurface(Name, Vertices, Faces, Material, None, 55.0)
