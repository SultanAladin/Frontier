# ====================================================================================================
#                                                      SHIPFITTINGS.PY
# ====================================================================================================
# 🧩 Ship fittings for both hull generations: masts, yards, rigging, castles, guns, deck machinery,
#    corrugated containers, deck crane, propeller, railings, ladders, and through-hull fittings.
#
# Each fitting is a continuous swept or revolved surface. Repeated small parts (ratlines, chain links,
# rail stanchions) accumulate into one polygon surface per material so the object count stays low and
# the modifier stack stays cheap without flattening the silhouette.

import math
import numpy as np
import bpy
from mathutils import Vector

from SceneFoundation import (
    CreatePolygonSurface, CreateSweptTube, CreateBox, CreateLathe, TubeGeometry, PolygonAccumulator,
    AddBevel, AddSolidify, ApplySmoothByAngle, WriteWeatherField, FractalNoise, GetCollection,
)
from HullLoft import SectionPoint, DeckHeightAtOffset, HalfBeamAt, StationX, DeckHeightAt


# ----------------------------------------------------------------------------------------------------
#                                                   ORIENTATION HELPERS
# ----------------------------------------------------------------------------------------------------

def RotationX(Angle):
    Cos, Sin = math.cos(Angle), math.sin(Angle)
    return np.array([[1, 0, 0], [0, Cos, -Sin], [0, Sin, Cos]], dtype=np.float64)


def RotationY(Angle):
    Cos, Sin = math.cos(Angle), math.sin(Angle)
    return np.array([[Cos, 0, Sin], [0, 1, 0], [-Sin, 0, Cos]], dtype=np.float64)


def RotationZ(Angle):
    Cos, Sin = math.cos(Angle), math.sin(Angle)
    return np.array([[Cos, -Sin, 0], [Sin, Cos, 0], [0, 0, 1]], dtype=np.float64)


def DeckPoint(Spec, S, Lateral, Rise=0.10):
    return np.array([StationX(Spec, S), Lateral, DeckHeightAtOffset(Spec, S, Lateral) + Rise])


def HullPointAt(Spec, S, Parameter, Sign=1.0):
    return SectionPoint(Spec, S, Parameter, Sign)


# ----------------------------------------------------------------------------------------------------
#                                                   MASTS, YARDS, AND RIGGING
# ----------------------------------------------------------------------------------------------------

def BuildMast(Name, Base, Height, Materials, Radius=0.34, Rake=0.03, Yards=3,
              YardWidth=7.0, TopFraction=0.62, Hoops=9):
    """Tapered lower mast, top platform, topmast, and crossed yards with furled canvas bundles."""
    Wood = Materials["Timber"]
    Iron = Materials["Iron"]
    Canvas = Materials["Canvas"]
    Objects = []

    Direction = np.array([math.sin(Rake), 0.0, math.cos(Rake)])
    Stations = np.linspace(0.0, 1.0, 22)
    Path = np.array([Base + Direction * (Height * U) for U in Stations])
    Lower = CreateSweptTube(Name + "_Lower", Path, Radius, Wood, Resolution=14,
                            Taper=lambda U: 1.0 - 0.42 * U ** 1.15)
    Objects.append(Lower)

    HoopAccumulator = PolygonAccumulator()
    for Index in range(Hoops):
        U = 0.08 + 0.80 * (Index / float(Hoops - 1))
        Centre = Base + Direction * (Height * U)
        Ring = []
        for Step in range(16):
            Angle = 2.0 * math.pi * Step / 16.0
            Local = np.array([math.cos(Angle) * Radius * (1.05 - 0.42 * U),
                              math.sin(Angle) * Radius * (1.05 - 0.42 * U), 0.0])
            Ring.append(Centre + Local)
        HoopAccumulator.AddTube(Ring + [Ring[0]], Radius * 0.10, 4, None, False)
    HoopsObject = HoopAccumulator.Emit(Name + "_Hoops", Iron, 40.0)
    Objects.append(HoopsObject)

    TopBase = Base + Direction * (Height * TopFraction)
    Platform = CreateLathe(Name + "_Top", [(0.02, 0.0), (Radius * 2.1, 0.0),
                                           (Radius * 2.05, 0.14), (0.02, 0.14)],
                           Wood, Segments=20, Centre=tuple(TopBase))
    Objects.append(Platform)

    TopHeight = Height * 0.52
    TopPath = np.array([TopBase + Direction * (TopHeight * U) for U in Stations])
    Topmast = CreateSweptTube(Name + "_Topmast", TopPath, Radius * 0.62, Wood, Resolution=12,
                              Taper=lambda U: 1.0 - 0.55 * U)
    Objects.append(Topmast)

    for Index in range(Yards):
        Fraction = 0.55 + 0.30 * Index
        YardHeight = Height * TopFraction + TopHeight * Fraction
        Centre = Base + Direction * YardHeight
        Width = YardWidth * (0.55 + 0.22 * Index)
        Endpoints = [Centre + np.array([0.0, -Width * 0.5, 0.28]),
                     Centre + np.array([0.0, 0.0, 0.12]),
                     Centre + np.array([0.0, Width * 0.5, 0.28])]
        Yard = CreateSweptTube(Name + "_Yard%d" % Index, np.asarray(Endpoints), 0.17, Wood,
                               Resolution=10, Taper=lambda U: 0.55 + 0.95 * math.sin(math.pi * U))
        Objects.append(Yard)
        Bundle = CreateSweptTube(Name + "_Canvas%d" % Index,
                                 np.asarray([Centre + np.array([0.0, -Width * 0.44, 0.34]),
                                             Centre + np.array([0.0, Width * 0.44, 0.34])]),
                                 0.22, Canvas, Resolution=10,
                                 Taper=lambda U: 0.55 + 0.65 * math.sin(math.pi * U))
        Objects.append(Bundle)
    return Objects, Base + Direction * Height, TopBase


def BuildRigging(Name, MastTops, DeckAnchors, Materials, ShroudCount=5, RatlineStep=0.55,
                 StayTargets=()):
    """Shrouds with ratlines plus standing stays, accumulated into one polygon surface per material."""
    Rope = PolygonAccumulator()
    for MastIndex, (Top, BottomCentre) in enumerate(MastTops):
        Span = 0.42
        for Shroud in range(ShroudCount):
            Fraction = (Shroud / float(ShroudCount - 1)) - 0.5
            TopPoint = np.asarray(Top) + np.array([0.0, Fraction * 0.55, 0.0])
            for Sign in (1.0, -1.0):
                Anchor = np.asarray(DeckAnchors[MastIndex]) + np.array([0.0, Sign * (2.4 + 0.16 * Shroud), 0.0])
                Path = []
                for Step in range(14):
                    U = Step / 13.0
                    Point = TopPoint * (1.0 - U) + Anchor * U
                    Point[2] -= 0.28 * math.sin(math.pi * U)
                    Path.append(Point)
                Rope.AddTube(np.asarray(Path), 0.032, 4, None, False)

                if Shroud < ShroudCount - 1:
                    NextFraction = ((Shroud + 1) / float(ShroudCount - 1)) - 0.5
                    NextTop = np.asarray(Top) + np.array([0.0, NextFraction * 0.55, 0.0])
                    NextAnchor = np.asarray(DeckAnchors[MastIndex]) + np.array(
                        [0.0, Sign * (2.4 + 0.16 * (Shroud + 1)), 0.0])
                    Steps = int(np.linalg.norm(TopPoint - Anchor) / RatlineStep)
                    for Step in range(1, Steps):
                        U = Step / float(Steps)
                        A = TopPoint * (1.0 - U) + Anchor * U
                        B = NextTop * (1.0 - U) + NextAnchor * U
                        Rope.AddTube(np.asarray([A, B]), 0.016, 3, None, False)

    for Start, End in StayTargets:
        Path = []
        for Step in range(18):
            U = Step / 17.0
            Point = np.asarray(Start) * (1.0 - U) + np.asarray(End) * U
            Point[2] -= 0.9 * math.sin(math.pi * U) ** 1.4
            Path.append(Point)
        Rope.AddTube(np.asarray(Path), 0.035, 4, None, False)

    return Rope.Emit(Name, Materials["Rope"], 45.0)


# ----------------------------------------------------------------------------------------------------
#                                                   CASTLES AND SUPERSTRUCTURE
# ----------------------------------------------------------------------------------------------------

def BuildCastle(Spec, Materials, Name, StationRange, Height, Inset=0.35, WindowRows=1,
                WindowMaterial=None, Tumble=0.10, PlankMaterial=None):
    """Raised deckhouse as a solid lofted prism: curved sides, tumblehome, capped roof, windows."""
    Timber = PlankMaterial or Materials["Timber"]
    Stations = np.linspace(StationRange[0], StationRange[1], 26)

    BaseLoop = []
    for S in Stations:
        HalfBeam = max(HalfBeamAt(Spec, S) - Inset, 0.55)
        BaseLoop.append((StationX(Spec, S), HalfBeam, DeckHeightAt(Spec, S) - 0.08))
    for S in Stations[::-1]:
        HalfBeam = max(HalfBeamAt(Spec, S) - Inset, 0.55)
        BaseLoop.append((StationX(Spec, S), -HalfBeam, DeckHeightAt(Spec, S) - 0.08))

    Count = len(BaseLoop)
    Vertices = []
    for Point in BaseLoop:
        Vertices.append([Point[0], Point[1], Point[2]])
    for Point in BaseLoop:
        Vertices.append([Point[0], Point[1] * (1.0 - Tumble), Point[2] + Height])

    Faces = []
    for Index in range(Count):
        Next = (Index + 1) % Count
        Faces.append((Index, Next, Count + Next, Count + Index))

    TopVertices = np.array(Vertices[Count:])
    Centre = TopVertices.mean(axis=0)
    CentreIndex = len(Vertices)
    Vertices.append([Centre[0], Centre[1], Centre[2] + 0.06])
    for Index in range(Count):
        Next = (Index + 1) % Count
        Faces.append((Count + Index, Count + Next, CentreIndex))

    Castle = CreatePolygonSurface(Name, np.asarray(Vertices), Faces, Timber, None, 45.0)
    Objects = [Castle]

    Roof = PolygonAccumulator()
    TopLoop = np.array(Vertices[Count:Count + Count])
    for Index in range(Count):
        Next = (Index + 1) % Count
        Roof.AddTube(np.asarray([TopLoop[Index], TopLoop[Next]]), 0.055, 5, None, False)
    Objects.append(Roof.Emit(Name + "_Rail", Materials["TimberDark"], 45.0))

    if WindowMaterial is not None and WindowRows > 0:
        Ports = PolygonAccumulator()
        for S in np.linspace(StationRange[0] + 0.06, StationRange[1] - 0.06, 5):
            HalfBeam = max(HalfBeamAt(Spec, S) - Inset, 0.9)
            for Side in (1.0, -1.0):
                for Row in range(WindowRows):
                    Z = DeckHeightAt(Spec, S) + Height * (0.34 + 0.28 * Row)
                    Ports.AddBox((StationX(Spec, S), Side * (HalfBeam * (1.0 - Tumble) + 0.14), Z),
                                 (0.52, 0.12, 0.42))
        Objects.append(Ports.Emit(Name + "_Windows", WindowMaterial, 30.0))
    return Objects


# ----------------------------------------------------------------------------------------------------
#                                                   DECK FURNITURE
# ----------------------------------------------------------------------------------------------------

def BuildBarrel(Name, Centre, Materials, Radius=0.36, Height=0.92):
    Timber = Materials["Timber"]
    Iron = Materials["Iron"]
    Profile = []
    Slices = 9
    for Index in range(Slices):
        U = Index / float(Slices - 1)
        Profile.append((Radius * (0.78 + 0.22 * math.sin(math.pi * U)), Height * U))
    Barrel = CreateLathe(Name, Profile, Timber, Segments=18, Centre=tuple(Centre))
    Bands = PolygonAccumulator()
    for U in (0.16, 0.5, 0.84):
        RadiusAt = Radius * (0.78 + 0.22 * math.sin(math.pi * U))
        Ring = []
        for Step in range(16):
            Angle = 2.0 * math.pi * Step / 16.0
            Ring.append(np.array(Centre) + np.array([math.cos(Angle) * RadiusAt,
                                                     math.sin(Angle) * RadiusAt, Height * U]))
        Bands.AddTube(np.asarray(Ring + [Ring[0]]), 0.035, 4, None, False)
    BandObject = Bands.Emit(Name + "_Bands", Iron, 40.0)
    return [Barrel, BandObject]


def BuildCrate(Name, Centre, Materials, Size=(1.1, 1.1, 0.9), Rotation=None):
    Timber = Materials["TimberDark"]
    Box = CreateBox(Name, Centre, Size, Timber, Rotation=Rotation, BevelWidth=0.02)
    Frame = PolygonAccumulator()
    Local = np.asarray(Rotation) if Rotation is not None else np.eye(3)
    for Axis in range(3):
        Offset = np.asarray(Size) * 0.5 + 0.012
        for Sign in (1.0, -1.0):
            Normal = np.zeros(3)
            Normal[Axis] = Sign
            RotationVector = Local @ Normal
            Frame.AddBox(np.asarray(Centre) + RotationVector * Offset[Axis],
                         (Size[0] * 0.96, Size[1] * 0.96, Size[2] * 0.96)
                         if Axis == 2 else
                         (Size[0] * 0.12, Size[1] * 0.96, Size[2] * 0.96),
                         Local)
    FrameObject = Frame.Emit(Name + "_Frame", Materials["Iron"], 30.0)
    return [Box, FrameObject]


def BuildCannon(Name, Centre, Direction, Materials, Length=2.0):
    Iron = Materials["Iron"]
    Wood = Materials["TimberDark"]
    BarrelProfile = [(0.02, 0.0), (0.20, 0.05), (0.19, 0.35), (0.155, 0.95),
                     (0.175, 1.30), (0.16, 1.36), (0.10, 1.36), (0.02, 1.36)]
    Barrel = CreateLathe(Name + "_Barrel", [(Radius, Height - Length * 0.5)
                                           for Radius, Height in BarrelProfile],
                         Iron, Segments=16, Centre=(0.0, 0.0, 0.0))
    Barrel.rotation_euler = (0.0, math.radians(90), math.atan2(Direction[1], Direction[0]))
    Barrel.location = tuple(Centre)
    Parts = [Barrel]
    Carriage = PolygonAccumulator()
    Forward = np.asarray(Direction, dtype=np.float64)
    Forward = Forward / max(1e-9, np.linalg.norm(Forward))
    Side = np.array([-Forward[1], Forward[0], 0.0])
    for Sign in (1.0, -1.0):
        CentrePoint = np.asarray(Centre) + Side * Sign * 0.33
        Carriage.AddBox(CentrePoint + np.array([0.0, 0.0, -0.10]), (1.5, 0.10, 0.42),
                        RotationZ(math.atan2(Forward[1], Forward[0])))
    for Sign in (1.0, -1.0):
        for Offset in (-0.52, 0.52):
            WheelCentre = np.asarray(Centre) + Forward * Offset + Side * Sign * 0.42 + np.array([0, 0, -0.40])
            Rotation = RotationX(math.pi * 0.5) @ RotationZ(math.atan2(Forward[1], Forward[0]))
            Carriage.AddTube(np.asarray([
                WheelCentre - Side * Sign * 0.05, WheelCentre + Side * Sign * 0.05]),
                0.21, 12, None, True)
    Parts.append(Carriage.Emit(Name + "_Carriage", Wood, 40.0))
    return Parts


def BuildShipWheel(Name, Centre, Materials, Radius=0.62, Spokes=8, Axis=(0.0, 1.0, 0.0)):
    Wood = Materials["TimberDark"]
    Brass = Materials["Brass"]
    Parts = []
    Hub = CreateLathe(Name + "_Hub", [(0.06, -0.12), (0.14, -0.08), (0.14, 0.08), (0.06, 0.12)],
                      Wood, Segments=14, Centre=tuple(Centre))
    Hub.rotation_euler = (math.pi * 0.5, 0.0, 0.0)
    Parts.append(Hub)
    Frame = PolygonAccumulator()
    for Index in range(Spokes):
        Angle = 2.0 * math.pi * Index / Spokes
        Start = np.asarray(Centre) + np.array([math.cos(Angle) * 0.16, 0.0, math.sin(Angle) * 0.16])
        End = np.asarray(Centre) + np.array([math.cos(Angle) * Radius, 0.0, math.sin(Angle) * Radius])
        Frame.AddTube(np.asarray([Start, End]), 0.035, 6, None, True)
    Angles = np.linspace(0.0, 2.0 * math.pi, 25)
    Rim = [np.asarray(Centre) + np.array([math.cos(A) * Radius, 0.0, math.sin(A) * Radius])
           for A in Angles]
    Frame.AddTube(np.asarray(Rim), 0.045, 6, None, False)
    Parts.append(Frame.Emit(Name + "_Spokes", Brass, 45.0))
    return Parts


def BuildCapstan(Name, Centre, Materials, Radius=0.55, Height=0.95):
    Wood = Materials["TimberDark"]
    Iron = Materials["Iron"]
    Body = CreateLathe(Name, [(Radius * 0.9, 0.0), (Radius, 0.25), (Radius * 0.72, Height * 0.75),
                              (Radius * 0.55, Height)], Wood, Segments=16, Centre=tuple(Centre))
    Bars = PolygonAccumulator()
    for Index in range(4):
        Angle = 2.0 * math.pi * Index / 4.0
        Direction = np.array([math.cos(Angle), math.sin(Angle), 0.0])
        Bars.AddTube(np.asarray([np.asarray(Centre) + Direction * 0.2 + np.array([0, 0, Height * 0.86]),
                                 np.asarray(Centre) + Direction * (Radius + 0.65) + np.array([0, 0, Height * 0.86])]),
                     0.05, 6, None, True)
    return [Body, Bars.Emit(Name + "_Bars", Iron, 40.0)]


def BuildHatchGrating(Name, Spec, S, Materials, Width=2.4, Length=2.0):
    Wood = Materials["TimberDark"]
    Grid = PolygonAccumulator()
    Centre = DeckPoint(Spec, S, 0.0, 0.14)
    for Index in range(7):
        Offset = -Width * 0.5 + Index * Width / 6.0
        Grid.AddBox(Centre + np.array([0.0, Offset, 0.0]), (Length, 0.09, 0.10))
    for Index in range(6):
        Offset = -Length * 0.5 + Index * Length / 5.0
        Grid.AddBox(Centre + np.array([Offset, 0.0, 0.02]), (0.09, Width, 0.10))
    Frame = CreateBox(Name + "_Coaming", Centre + np.array([0.0, 0.0, -0.06]),
                      (Length + 0.3, Width + 0.3, 0.24), Wood, BevelWidth=0.02)
    return [Grid.Emit(Name + "_Grid", Wood, 35.0), Frame]


def BuildRopeCoil(Name, Centre, Materials, Radius=0.55, Turns=5):
    Rope = Materials["Rope"]
    Path = []
    for Index in range(Turns * 24):
        U = Index / float(Turns * 24)
        Angle = 2.0 * math.pi * Turns * U
        RadiusAt = Radius * (1.0 - 0.55 * U)
        Path.append(np.asarray(Centre) + np.array([math.cos(Angle) * RadiusAt,
                                                   math.sin(Angle) * RadiusAt,
                                                   0.055 + 0.10 * U]))
    return [CreateSweptTube(Name, np.asarray(Path), 0.045, Rope, Resolution=6)]


def BuildAnchor(Name, Centre, Materials, Scale=1.0):
    Iron = Materials["Iron"]
    Parts = PolygonAccumulator()
    Shank = np.asarray([Centre + np.array([0.0, 0.0, 1.9 * Scale]),
                        Centre + np.array([0.0, 0.0, -0.9 * Scale])])
    Parts.AddTube(Shank, 0.09 * Scale, 8, None, True)
    Ring = []
    for Step in range(20):
        Angle = 2.0 * math.pi * Step / 20.0
        Ring.append(np.asarray(Centre) + np.array([math.cos(Angle) * 0.20 * Scale, 0.0,
                                                   2.0 * Scale + math.sin(Angle) * 0.20 * Scale]))
    Parts.AddTube(np.asarray(Ring), 0.055 * Scale, 6, None, False)
    for Sign in (1.0, -1.0):
        Arm = []
        for Step in range(14):
            U = Step / 13.0
            Angle = U * math.pi * 0.46
            Arm.append(np.asarray(Centre) + np.array([0.0, Sign * math.sin(Angle) * 0.95 * Scale,
                                                      -0.9 * Scale + (1.0 - math.cos(Angle)) * 0.95 * Scale]))
        Parts.AddTube(np.asarray(Arm), 0.075 * Scale, 8, None, True)
        Tip = np.asarray(Arm[-1])
        Parts.AddPolygon(np.asarray([
            Tip + np.array([0.0, Sign * 0.30, -0.10]) * Scale,
            Tip + np.array([0.0, Sign * 0.02, 0.30]) * Scale,
            Tip + np.array([0.0, Sign * 0.0, -0.42]) * Scale,
            Tip + np.array([0.0, Sign * 0.02, 0.30]) * Scale - np.array([0.10, 0, 0]),
        ]), [(0, 1, 2), (0, 2, 3)])
    return [Parts.Emit(Name, Iron, 42.0)]


def BuildChainRun(Name, Start, End, Materials, LinkLength=0.26, Sag=0.35, LinkRadius=0.075):
    Iron = Materials["Iron"]
    Accumulate = PolygonAccumulator()
    Length = float(np.linalg.norm(np.asarray(End) - np.asarray(Start)))
    Count = max(4, int(Length / LinkLength))
    for Index in range(Count):
        U = Index / float(Count)
        Point = np.asarray(Start) * (1.0 - U) + np.asarray(End) * U
        Point[2] -= Sag * math.sin(math.pi * U)
        Ring = []
        for Step in range(8):
            Angle = 2.0 * math.pi * Step / 8.0
            Offset = np.array([math.sin(Angle) * LinkRadius, math.cos(Angle) * LinkRadius * 0.5, 0.0])
            if Index % 2 == 0:
                Offset = np.array([math.sin(Angle) * LinkRadius * 0.5, 0.0, math.cos(Angle) * LinkRadius])
            Ring.append(Point + Offset)
        Accumulate.AddTube(np.asarray(Ring + [Ring[0]]), 0.022, 4, None, False)
        Accumulate.AddTube(np.asarray([Point + np.array([0, 0.001, LinkRadius * 0.55]),
                                       Point - np.array([0, 0.001, LinkRadius * 0.55])]),
                           0.022, 4, None, False)
    return [Accumulate.Emit(Name, Iron, 45.0)]


def BuildStairway(Name, Start, End, Materials, Steps=9, Width=0.9):
    Wood = Materials["TimberDark"]
    Accumulate = PolygonAccumulator()
    Start = np.asarray(Start, dtype=np.float64)
    End = np.asarray(End, dtype=np.float64)
    for Index in range(Steps):
        U = Index / float(Steps)
        Point = Start * (1.0 - U) + End * U
        Accumulate.AddBox(Point, (Width, 0.30, 0.07))
    for Sign in (1.0, -1.0):
        Side = np.array([0.0, Sign * Width * 0.5, 0.0])
        Accumulate.AddTube(np.asarray([Start + Side + np.array([0.3, 0, 0.35]),
                                       End + Side + np.array([0.0, 0, 0.35])]),
                           0.04, 5, None, True)
    return [Accumulate.Emit(Name, Wood, 40.0)]


# ----------------------------------------------------------------------------------------------------
#                                                   MODERN STEEL FITTINGS
# ----------------------------------------------------------------------------------------------------

def BuildContainer(Name, Centre, Materials, Size=(2.44, 6.06, 2.59), Rotation=None,
                   Palette=None, Ridges=16, Shade=0):
    """Corrugated shipping container: sinusoidal side walls, cast corner posts, and door hardware."""
    Palette = Palette or ["ContainerOchre", "ContainerRust", "ContainerBlue", "ContainerGrey"]
    Material = Materials[Palette[Shade % len(Palette)]]
    Size = np.asarray(Size, dtype=np.float64)
    Half = Size * 0.5
    Rotation = np.asarray(Rotation) if Rotation is not None else np.eye(3)

    Sections = 41
    Vertices = []
    for Side in (1.0, -1.0):
        for Index in range(Sections):
            U = Index / float(Sections - 1)
            Corrugation = math.sin(U * math.pi * Ridges * 2.0) * 0.028
            Lateral = Side * (Half[0] + Corrugation)
            for Height in (Half[2], -Half[2]):
                Vertices.append([-Half[0] + U * Size[0], Lateral, Height])
    # top and bottom sheets
    for Height in (Half[2], -Half[2]):
        for Index in range(Sections):
            U = Index / float(Sections - 1)
            Vertices.append([-Half[0] + U * Size[0], 0.0, Height + (0.02 if Height > 0 else -0.02)])

    Faces = []
    for Band in range(2):
        Base = Band * Sections
        for Index in range(Sections - 1):
            Faces.append((Base + Index, Base + Index + 1, Base + Index + 1 + Sections * 2,
                          Base + Index + Sections * 2))
    SideOffset = Sections * 2
    for Side in range(2):
        Base = SideOffset + Side * Sections
        for Index in range(Sections - 1):
            Faces.append((Base + Index, Base + Index + Sections, Base + Index + 1 + Sections,
                          Base + Index + 1))

    Vertices = np.asarray(Vertices)
    Vertices = Vertices @ Rotation.T + np.asarray(Centre)
    Body = CreatePolygonSurface(Name, Vertices, Faces, Material, None, 40.0)

    Posts = PolygonAccumulator()
    for SideX in (-1.0, 1.0):
        for SideY in (-1.0, 1.0):
            Offset = np.asarray([SideX * Half[0] * 0.99, SideY * Half[1] * 0.995, 0.0])
            Posts.AddBox(Offset, (0.16, 0.17, Size[2] * 0.99), Rotation)
    DoorFrame = PolygonAccumulator()
    DoorFrame.AddBox(np.asarray([0.0, -Half[1] * 0.995, 0.0]), (Size[0] * 0.94, 0.10, Size[2] * 0.9), Rotation)
    Return = [Body]
    Combined = PolygonAccumulator()
    for SideX in (-1.0, 1.0):
        for SideY in (-1.0, 1.0):
            Offset = Rotation @ np.asarray([SideX * Half[0] * 0.99, SideY * Half[1] * 0.99, 0.0])
            Combined.AddBox(np.asarray(Centre) + Offset, (0.18, 0.19, Size[2] * 0.995), Rotation)
    DoorOffset = Rotation @ np.asarray([0.0, -Half[1] * 0.99, 0.0])
    Combined.AddBox(np.asarray(Centre) + DoorOffset, (Size[0] * 0.92, 0.08, Size[2] * 0.86), Rotation)
    Return.append(Combined.Emit(Name + "_Posts", Materials["SteelDark"], 35.0))
    return Return


def BuildDeckCrane(Name, Base, Materials, Height=9.0, Boom=14.0, Yaw=0.0):
    Steel = Materials["SteelPaint"]
    Dark = Materials["SteelDark"]
    Parts = []
    Colonnade = CreateLathe(Name + "_Post", [(1.15, 0.0), (1.05, Height * 0.55), (0.95, Height * 0.62),
                                             (0.85, Height)],
                            Steel, Segments=18, Centre=tuple(Base))
    Parts.append(Colonnade)
    House = CreateBox(Name + "_House", np.asarray(Base) + np.array([0.0, 0.0, Height * 0.66]),
                      (2.1, 2.9, 2.0), Steel, Rotation=RotationZ(Yaw), BevelWidth=0.05)
    Parts.append(House)

    BoomDirection = np.array([math.cos(Yaw), math.sin(Yaw), 0.0])
    Pivot = np.asarray(Base) + np.array([0.0, 0.0, Height * 0.72])
    Tip = Pivot + BoomDirection * Boom + np.array([0.0, 0.0, Boom * 0.30])
    BoomParts = PolygonAccumulator()
    BoomParts.AddTube(np.asarray([Pivot, Tip]), 0.42, 10, lambda U: 1.0 - 0.45 * U, True)
    BoomParts.AddTube(np.asarray([Pivot, Tip + np.array([0.0, 0.0, -1.6])]), 0.10, 6, None, True)
    Parts.append(BoomParts.Emit(Name + "_Boom", Dark, 45.0))

    Cables = PolygonAccumulator()
    Cables.AddTube(np.asarray([Tip, Tip + np.array([0.0, 0.0, -6.5])]), 0.055, 5, None, True)
    Cables.AddTube(np.asarray([Tip + np.array([0.0, 0.0, -6.5]),
                               Tip + np.array([0.0, 0.0, -6.5]) + BoomDirection * -2.0]),
                   0.05, 5, None, True)
    Hook = CreateBox(Name + "_Hook", Tip + np.array([0.0, 0.0, -6.9]), (0.5, 0.4, 0.7), Dark,
                     BevelWidth=0.04)
    Parts.append(Cables.Emit(Name + "_Cables", Materials["Rope"], 40.0))
    Parts.append(Hook)
    return Parts


def BuildPropeller(Name, Centre, Materials, Radius=1.6, Blades=4):
    Bronze = Materials["Bronze"]
    Parts = []
    Hub = CreateLathe(Name + "_Hub", [(0.02, -0.42), (0.34, -0.30), (0.42, 0.0), (0.34, 0.26), (0.02, 0.34)],
                      Bronze, Segments=20, Centre=tuple(Centre))
    Hub.rotation_euler = (0.0, math.pi * 0.5, 0.0)
    Parts.append(Hub)

    BladeAccumulator = PolygonAccumulator()
    for Index in range(Blades):
        Phase = 2.0 * math.pi * Index / Blades
        Vertices = []
        Faces = []
        RadialSteps = 16
        ChordSteps = 7
        for Radial in range(RadialSteps):
            U = Radial / float(RadialSteps - 1)
            Distance = 0.36 + (Radius - 0.36) * U
            Chord = 0.95 * (0.55 + 0.45 * math.sin(math.pi * min(1.0, U * 1.15)))
            Pitch = 0.66 * U
            for ChordIndex in range(ChordSteps):
                V = ChordIndex / float(ChordSteps - 1) - 0.5
                Lateral = V * Chord
                Face = math.sin(V * math.pi) * 0.10
                Angle = Phase + Pitch
                Point = np.asarray(Centre) + np.array([
                    0.0,
                    math.sin(Angle) * Distance + math.cos(Angle) * Lateral,
                    math.cos(Angle) * Distance - math.sin(Angle) * Lateral])
                Point[0] += Face
                Vertices.append(Point)
        for Radial in range(RadialSteps - 1):
            for ChordIndex in range(ChordSteps - 1):
                A = Radial * ChordSteps + ChordIndex
                Faces.append((A, A + 1, A + ChordSteps + 1, A + ChordSteps))
        BladeAccumulator.AddPolygon(np.asarray(Vertices), Faces)
    BladeObject = BladeAccumulator.Emit(Name + "_Blades", Bronze, 50.0)
    AddSolidify(BladeObject, 0.045, 0.0)
    Parts.append(BladeObject)
    return Parts


def BuildRailingRun(Name, Points, Materials, Spacing=1.6, Height=1.05, Thickness=0.045):
    Steel = Materials["SteelPaint"]
    Accumulate = PolygonAccumulator()
    Points = np.asarray(Points, dtype=np.float64)
    Total = 0.0
    for Index in range(len(Points) - 1):
        SegmentStart = Points[Index]
        SegmentEnd = Points[Index + 1]
        Length = float(np.linalg.norm(SegmentEnd - SegmentStart))
        Count = max(1, int(Length / Spacing))
        for Post in range(Count):
            U = Post / float(Count)
            Base = SegmentStart * (1.0 - U) + SegmentEnd * U
            Accumulate.AddTube(np.asarray([Base, Base + np.array([0.0, 0.0, Height])]),
                               Thickness, 5, None, True)
        Total += Length
    for Level in (Height, Height * 0.55):
        Offset = np.asarray([0.0, 0.0, Level])
        Accumulate.AddTube(Points + Offset, Thickness * 0.8, 5, None, False)
    return Accumulate.Emit(Name, Steel, 45.0)


def BuildLadder(Name, Start, End, Materials, Rungs=10, Width=0.55):
    Steel = Materials["SteelPaint"]
    Accumulate = PolygonAccumulator()
    Start = np.asarray(Start, dtype=np.float64)
    End = np.asarray(End, dtype=np.float64)
    for Sign in (1.0, -1.0):
        Side = np.array([0.0, Sign * Width * 0.5, 0.0])
        Accumulate.AddTube(np.asarray([Start + Side, End + Side]), 0.035, 5, None, True)
    for Index in range(Rungs):
        U = (Index + 0.5) / Rungs
        Point = Start * (1.0 - U) + End * U
        Accumulate.AddTube(np.asarray([Point + np.array([0.0, -Width * 0.5, 0.0]),
                                       Point + np.array([0.0, Width * 0.5, 0.0])]),
                           0.025, 5, None, True)
    return Accumulate.Emit(Name, Steel, 40.0)


def BuildPortholeRun(Name, Spec, Materials, StationList, Parameter=0.72, Sides=(1.0, -1.0),
                     Items=None):
    Glass = Materials["PortholeGlass"]
    Steel = Materials["SteelPaint"]
    Circles = PolygonAccumulator()
    Rings = PolygonAccumulator()
    Items = Items or list(StationList)
    for S in Items:
        for Sign in Sides:
            Point = SectionPoint(Spec, S, Parameter, Sign)
            Normal = np.array([0.0, Sign, 0.0])
            Angle = math.atan2(Point[2] - (DeckHeightAt(Spec, S) - 1.2), 1.0) * 0.0
            for Step in range(14):
                Theta = 2.0 * math.pi * Step / 14.0
                Offset = np.array([math.cos(Theta) * 0.24, 0.0, math.sin(Theta) * 0.24])
                Circles.AddTube(np.asarray([Point + Offset + Normal * 0.02,
                                            Point + Offset + Normal * 0.10]), 0.045, 4, None, True)
            Disc = []
            for Step in range(14):
                Theta = 2.0 * math.pi * Step / 14.0
                Disc.append(Point + np.array([math.cos(Theta) * 0.22, 0.0, math.sin(Theta) * 0.22])
                            + Normal * 0.06)
            Rings.AddPolygon(np.asarray(Disc), [tuple(range(14))])
    return [Circles.Emit(Name + "_Rings", Steel, 45.0), Rings.Emit(Name + "_Glass", Glass, 30.0)]


def BuildBollardSet(Name, Positions, Materials, Height=0.85, Radius=0.22):
    Steel = Materials["SteelDark"]
    Accumulate = PolygonAccumulator()
    for Position in Positions:
        Position = np.asarray(Position)
        Accumulate.AddTube(np.asarray([Position, Position + np.array([0.0, 0.0, Height])]),
                           Radius, 10, lambda U: 1.25 - 0.35 * U, True)
        Accumulate.AddTube(np.asarray([Position + np.array([-0.34, 0.0, 0.06]),
                                       Position + np.array([0.34, 0.0, 0.06])]), 0.12, 8, None, True)
    return Accumulate.Emit(Name, Steel, 45.0)


def BuildWinch(Name, Centre, Materials, Width=1.5):
    Steel = Materials["SteelPaint"]
    Dark = Materials["SteelDark"]
    Parts = []
    Drum = CreateLathe(Name + "_Drum", [(0.02, -Width * 0.5), (0.42, -Width * 0.48), (0.42, Width * 0.48),
                                        (0.02, Width * 0.5)], Dark, Segments=18, Centre=tuple(Centre))
    Drum.rotation_euler = (0.0, math.pi * 0.5, 0.0)
    Parts.append(Drum)
    Frame = PolygonAccumulator()
    Frame.AddBox(np.asarray(Centre) + np.array([0.0, 0.0, 0.30]), (0.9, Width * 1.25, 0.16))
    for Sign in (1.0, -1.0):
        Frame.AddBox(np.asarray(Centre) + np.array([0.0, Sign * Width * 0.7, 0.02]),
                     (1.1, 0.16, 0.75))
    Parts.append(Frame.Emit(Name + "_Frame", Steel, 40.0))
    return Parts


def BuildHatchCover(Name, Spec, Centre, Materials, Size=(9.0, 0.60, 7.0), Ridges=9):
    Steel = Materials["SteelPaint"]
    Size = np.asarray(Size)
    Vertices = []
    Sections = 33
    for Index in range(Sections):
        U = Index / float(Sections - 1)
        Corrugation = math.sin(U * math.pi * Ridges) * 0.05
        for Sign in (1.0, -1.0):
            Vertices.append([-Size[0] * 0.5 + U * Size[0], Sign * Size[2] * 0.5,
                             Size[1] + Corrugation])
    Faces = []
    for Index in range(Sections - 1):
        Faces.append((2 * Index, 2 * Index + 1, 2 * Index + 3, 2 * Index + 2))
    Skirt = []
    for Sign in (1.0, -1.0):
        for Index in range(Sections):
            U = Index / float(Sections - 1)
            Skirt.append([-Size[0] * 0.5 + U * Size[0], Sign * Size[2] * 0.5, 0.0])
    Base = len(Vertices)
    Vertices.extend(Skirt)
    for Side in range(2):
        for Index in range(Sections - 1):
            A = 2 * Index + Side
            B = 2 * (Index + 1) + Side
            C = Base + (Side + 1) * Sections - Side + Index * 0
            Faces.append((A, B, Base + Side * Sections + Index + 1, Base + Side * Sections + Index))
    Vertices = np.asarray(Vertices) + np.asarray(Centre)
    return CreatePolygonSurface(Name, Vertices, Faces, Steel, None, 40.0)


def BuildFunnel(Name, Centre, Materials, Height=7.0, Radius=1.5, Tilt=0.10):
    Steel = Materials["SteelPaint"]
    Dark = Materials["SteelDark"]
    Parts = []
    Profile = [(Radius, 0.0), (Radius * 0.94, Height * 0.55), (Radius * 0.86, Height),
               (Radius * 0.84, Height)]
    Body = CreateLathe(Name, Profile, Steel, Segments=24, Centre=tuple(Centre))
    Parts.append(Body)
    Cap = CreateLathe(Name + "_Cap", [(Radius * 0.90, Height), (Radius * 0.95, Height + 0.28),
                                      (Radius * 0.60, Height + 0.34), (0.2, Height + 0.30)],
                      Dark, Segments=24, Centre=tuple(Centre))
    Parts.append(Cap)
    Pipes = PolygonAccumulator()
    for Index in range(3):
        Angle = 2.0 * math.pi * Index / 3.0 + 0.4
        Base = np.asarray(Centre) + np.array([math.cos(Angle) * Radius * 0.55,
                                              math.sin(Angle) * Radius * 0.55, 0.0])
        Tip = Base + np.array([math.cos(Angle) * 0.4, math.sin(Angle) * 0.4, Height * 1.15])
        Pipes.AddTube(np.asarray([Base, Tip]), 0.11, 6, None, True)
    Parts.append(Pipes.Emit(Name + "_Pipes", Dark, 45.0))
    return Parts


def BuildLifeboat(Name, Centre, Materials, Rotation=None):
    Hull = Materials["Lifeboat"]
    White = Materials["SteelPaint"]
    Rotation = np.asarray(Rotation) if Rotation is not None else np.eye(3)
    Stations = np.linspace(0.0, 1.0, 22)
    Vertices = []
    Faces = []
    for Side in (1.0, -1.0):
        Base = len(Vertices)
        for Index, U in enumerate(Stations):
            Width = 0.95 * math.sin(math.pi * min(1.0, 0.15 + U * 0.9)) ** 0.6
            Vertices.append([-1.6 + U * 5.2, Side * Width, 0.0])
            Vertices.append([-1.6 + U * 5.2, Side * Width * 0.92, 1.15])
        for Index in range(len(Stations) - 1):
            A = Base + 2 * Index
            Faces.append((A, A + 2, A + 3, A + 1))
    Vertices = np.asarray(Vertices) @ Rotation.T + np.asarray(Centre)
    Body = CreatePolygonSurface(Name, Vertices, Faces, Hull, None, 50.0)
    AddSolidify(Body, 0.05, -1.0)
    CanopyAccumulator = PolygonAccumulator()
    Canopy = CreateBox(Name + "_Canopy", np.asarray(Centre) + Rotation @ np.array([0.0, 0.0, 1.25]),
                       (5.0, 1.75, 0.30), White, Rotation=Rotation, BevelWidth=0.08)
    return [Body, Canopy]
