# ====================================================================================================
#                                                        HULLLOFT.PY
# ====================================================================================================
# 🧩 Continuous hull lofting: analytic station curves, mirrored shell halves, cambered deck substrate,
#    transverse frames, raised wales, bulwarks, planking, and breach carving.
#
# The shell is a longitudinal loft evaluated from an analytic section: keel rocker, round bilge with a
# superelliptic fullness ramp, flare above the waterline, tumblehome at the sheer, and a cambered deck
# ribbon bridging the two sheer edges. Each shell half is a quad grid with no poles, so the silhouette
# stays smooth and the normals stay continuous. Damage deletes faces inside breach volumes, and the
# solidified plate thickness then exposes torn edges instead of a paper cut.

import math
import numpy as np
import bpy
from mathutils import Vector

from SceneFoundation import (
    CreatePolygonSurface, CreateSweptTube, CreateBox, AddBevel, AddSolidify, ApplySmoothByAngle,
    WriteWeatherField, FractalNoise, GetCollection, PolygonAccumulator,
)


# ----------------------------------------------------------------------------------------------------
#                                                   HULL SPECIFICATION
# ----------------------------------------------------------------------------------------------------

class HullSpecification:
    """Analytic hull dimensions and section-shape controls, all in metres."""

    def __init__(self,
                 Length=36.0,
                 Beam=9.6,
                 Depth=5.0,
                 SheerRise=0.85,
                 BowRise=1.55,
                 SternRise=0.55,
                 KeelRocker=1.05,
                 ForefootRise=1.55,
                 BilgePower=2.60,
                 BilgeFlatten=1.80,
                 Flare=0.085,
                 Tumblehome=0.055,
                 Camber=0.26,
                 BowFullness=0.50,
                 AftFullness=0.60,
                 StemRake=2.2,
                 StationBias=0.94,
                 BowStation=0.995,
                 SternStation=0.005):
        self.Length       = Length
        self.Beam         = Beam
        self.Depth        = Depth
        self.SheerRise    = SheerRise
        self.BowRise      = BowRise
        self.SternRise    = SternRise
        self.KeelRocker   = KeelRocker
        self.ForefootRise = ForefootRise
        self.BilgePower   = BilgePower
        self.BilgeFlatten = BilgeFlatten
        self.Flare        = Flare
        self.Tumblehome   = Tumblehome
        self.Camber       = Camber
        self.BowFullness  = BowFullness
        self.AftFullness  = AftFullness
        self.StemRake     = StemRake
        self.StationBias  = StationBias
        self.BowStation   = BowStation
        self.SternStation = SternStation


# ----------------------------------------------------------------------------------------------------
#                                                   STATION GEOMETRY
# ----------------------------------------------------------------------------------------------------

def HalfBeamAt(Spec, S):
    """Half-beam in metres at normalised station S (0 = stern, 1 = bow)."""
    S = min(max(S, 0.0), 1.0)
    Shape = math.sin(math.pi * (S ** Spec.StationBias)) ** 0.56
    Aft   = math.sin(math.pi * 0.5 * min(1.0, S / 0.34)) ** Spec.AftFullness
    Fore  = math.sin(math.pi * 0.5 * min(1.0, (1.0 - S) / 0.30)) ** Spec.BowFullness
    Blend = 0.74 * Shape + 0.26 * min(Aft, Fore)
    return max(0.0, 0.5 * Spec.Beam * Blend)


def DeckHeightAt(Spec, S):
    """Sheer-line height in metres at station S, referenced to the midship deck edge."""
    Centre = 2.0 * S - 1.0
    Sheer  = Spec.SheerRise * Centre * Centre
    Bow    = Spec.BowRise * max(0.0, (S - 0.80) / 0.20) ** 2.0
    Stern  = Spec.SternRise * max(0.0, (0.18 - S) / 0.18) ** 2.0
    return Sheer + Bow + Stern


def KeelHeightAt(Spec, S):
    """Keel-line height in metres at station S, with forefoot and stern rise."""
    Rocker   = -Spec.Depth + Spec.KeelRocker * max(0.0, (S - 0.68) / 0.32) ** 2.0
    Forefoot = -Spec.Depth + Spec.ForefootRise * max(0.0, (S - 0.84) / 0.16) ** 2.2
    SternUp  = -Spec.Depth + 0.75 * max(0.0, (0.16 - S) / 0.16) ** 2.0
    return max(Rocker, Forefoot, SternUp)


def StationX(Spec, S):
    """Longitudinal position in metres, with stem rake applied to the forward stations."""
    Base = -0.5 * Spec.Length + S * Spec.Length
    Rake = Spec.StemRake * max(0.0, (S - 0.84) / 0.16) ** 2.0
    return Base + Rake


def SectionPoint(Spec, S, T, Sign=1.0):
    """Shell point at station S and side parameter T (0 = keel, 1 = sheer edge)."""
    HalfBeam = HalfBeamAt(Spec, S)
    DeckZ    = DeckHeightAt(Spec, S)
    KeelZ    = KeelHeightAt(Spec, S)
    Rise     = max(0.04, DeckZ - KeelZ)

    T = min(max(T, 0.0), 1.0)
    Ramp = (1.0 - (1.0 - T) ** Spec.BilgePower) ** (1.0 / Spec.BilgeFlatten)
    Lateral = HalfBeam * Ramp
    Lateral *= 1.0 + Spec.Flare * (T ** 3.0)
    Tuck = np.clip((T - 0.70) / 0.30, 0.0, 1.0)
    Lateral *= 1.0 - Spec.Tumblehome * (Tuck ** 1.4)

    Vertical = KeelZ + Rise * (T ** 0.92)
    return np.array([StationX(Spec, S), Sign * Lateral, Vertical])


def DeckHeightAtOffset(Spec, S, Lateral):
    """Cambered deck height at a lateral offset, matching the sheer edge of the shell."""
    HalfBeam = max(HalfBeamAt(Spec, S), 1e-5)
    Fraction = min(1.0, abs(Lateral) / HalfBeam)
    return DeckHeightAt(Spec, S) - Spec.Camber * Fraction ** 2.0


# ----------------------------------------------------------------------------------------------------
#                                                   SHELL CONSTRUCTION
# ----------------------------------------------------------------------------------------------------

def BuildHullSide(Spec, Material, Name, Sign=1.0, StationCount=72, SideCount=40,
                  StationRange=None, GrooveRows=0, GrooveColumns=0, GrooveDepth=0.0,
                  StrakeCount=0, StrakeDepth=0.030, StrakeSharpness=0.22, ButtRows=0,
                  SmoothAngle=55.0):
    """Loft one shell half as a quad grid from keel to sheer edge."""
    Start, End = StationRange or (Spec.SternStation, Spec.BowStation)
    Stations = np.linspace(Start, End, StationCount)
    Parameters = np.linspace(0.0, 1.0, SideCount)

    Vertices = np.zeros((StationCount * SideCount, 3))
    for Row, S in enumerate(Stations):
        for Column, T in enumerate(Parameters):
            Vertices[Row * SideCount + Column] = SectionPoint(Spec, S, T, Sign)

    # 📝 Plate seams: grid vertices are pressed inwards along the inverse surface normal so welded
    #    strakes and butt joints read as real relief on flat materials.
    if (GrooveRows > 0 or GrooveColumns > 0) and GrooveDepth > 0.0:
        Rows = np.repeat(np.arange(StationCount), SideCount)
        Columns = np.tile(np.arange(SideCount), StationCount)
        Mask = np.zeros(len(Vertices), dtype=bool)
        if GrooveRows > 0:
            Mask |= (Rows % GrooveRows) == 0
        if GrooveColumns > 0:
            Mask |= (Columns % GrooveColumns) == 0
        Inward = Vertices.copy()
        Inward[:, 0] = 0.0
        Inward[:, 1] *= Sign
        Centre = np.zeros(3)
        Centre[2] = -Spec.Depth
        Inward[:, 2] = Vertices[:, 2] - Centre[2]
        Length = np.linalg.norm(Inward, axis=1, keepdims=True)
        Length[Length < 1e-6] = 1.0
        Inward /= Length
        Vertices -= Inward * (Mask.astype(np.float64) * GrooveDepth)[:, None]

    # 📝 Carvel strakes: a narrow valley at every plank edge, cut along the girth direction, gives the
    #    shell visible plank joints that survive any camera distance without a single sampled texel.
    if StrakeCount > 0:
        Girth = np.tile(Parameters, StationCount)
        Phase = Girth * StrakeCount
        Fraction = Phase - np.floor(Phase)
        Edge = np.minimum(Fraction, 1.0 - Fraction)
        Valley = np.clip((StrakeSharpness - Edge) / StrakeSharpness, 0.0, 1.0)
        Inward = Vertices.copy()
        Inward[:, 0] = 0.0
        Inward[:, 1] *= 1.0
        Inward[:, 2] = Vertices[:, 2] + Spec.Depth
        Length = np.linalg.norm(Inward, axis=1, keepdims=True)
        Length[Length < 1e-6] = 1.0
        Vertices -= (Inward / Length) * (Valley * StrakeDepth)[:, None]

    Faces = []
    for Row in range(StationCount - 1):
        for Column in range(SideCount - 1):
            A = Row * SideCount + Column
            B = Row * SideCount + Column + 1
            C = (Row + 1) * SideCount + Column + 1
            D = (Row + 1) * SideCount + Column
            Faces.append((A, B, C, D) if Sign > 0 else (A, D, C, B))

    Object = CreatePolygonSurface(Name, Vertices, Faces, Material, None, SmoothAngle)
    return Object


def BuildDeckSubstrate(Spec, Material, Name, StationRange=None, Stations=64, LateralCount=26):
    """Cambered deck ribbon bridging the sheer edges, used as the planking substrate."""
    Start, End = StationRange or (Spec.SternStation, Spec.BowStation)
    StationList = np.linspace(Start, End, Stations)
    Vertices = []
    IndexMap = []
    for S in StationList:
        HalfBeam = HalfBeamAt(Spec, S)
        Row = []
        for Step in range(LateralCount):
            Fraction = -1.0 + 2.0 * Step / (LateralCount - 1.0)
            Lateral = HalfBeam * Fraction
            Row.append(len(Vertices))
            Vertices.append([StationX(Spec, S), Lateral, DeckHeightAtOffset(Spec, S, Lateral) - 0.10])
        IndexMap.append(Row)

    Faces = []
    for Row in range(len(IndexMap) - 1):
        for Column in range(LateralCount - 1):
            A = IndexMap[Row][Column]
            B = IndexMap[Row][Column + 1]
            C = IndexMap[Row + 1][Column + 1]
            D = IndexMap[Row + 1][Column]
            Faces.append((A, B, C, D))
    return CreatePolygonSurface(Name, np.asarray(Vertices), Faces, Material, None, 60.0)


def BuildDeckPlanking(Spec, Material, Name, PlankWidth=0.26, Gap=0.014, Segments=34,
                      StationRange=None, Thickness=0.075, Rise=0.035):
    """Lay individual cambered planks across the deck, staggered and split where the beam narrows."""
    Start, End = StationRange or (Spec.SternStation + 0.02, Spec.BowStation - 0.02)
    HalfBeam = Spec.Beam * 0.5
    Count = int((HalfBeam * 2.0) / (PlankWidth + Gap))
    Planks = []
    StationList = np.linspace(Start, End, Segments)

    for Index in range(Count):
        Offset = -HalfBeam + (Index + 0.5) * (PlankWidth + Gap)
        OuterEdge = abs(Offset) + PlankWidth * 0.5
        Upper = []
        Lower = []
        Valid = []
        for S in StationList:
            LocalHalf = HalfBeamAt(Spec, S)
            if LocalHalf < OuterEdge + 0.03:
                Valid.append(False)
                Upper.append(None)
                Lower.append(None)
                continue
            Valid.append(True)
            Upper.append([StationX(Spec, S), Offset + PlankWidth * 0.5,
                          DeckHeightAtOffset(Spec, S, Offset) + Rise])
            Lower.append([StationX(Spec, S), Offset - PlankWidth * 0.5,
                          DeckHeightAtOffset(Spec, S, Offset) + Rise])

        Runs = []
        Current = []
        for IndexS, IsValid in enumerate(Valid):
            if IsValid:
                Current.append(IndexS)
            elif Current:
                Runs.append(Current)
                Current = []
        if Current:
            Runs.append(Current)

        for RunIndex, Run in enumerate(Runs):
            if len(Run) < 2:
                continue
            TopSide = [Upper[IndexS] for IndexS in Run]
            TopOther = [Lower[IndexS] for IndexS in Run]
            Vertices = []
            Vertices.extend(TopSide)
            Vertices.extend(TopOther)
            Vertices.extend([[V[0], V[1], V[2] - Thickness] for V in TopSide])
            Vertices.extend([[V[0], V[1], V[2] - Thickness] for V in TopOther])
            Span = len(Run)
            Faces = []
            for Step in range(Span - 1):
                Faces.append((Step, Step + 1, Span + Step + 1, Span + Step))
                Faces.append((2 * Span + Step, 3 * Span + Step, 3 * Span + Step + 1, 2 * Span + Step + 1))
                Faces.append((Step, 2 * Span + Step, 2 * Span + Step + 1, Step + 1))
                Faces.append((Span + Step, Span + Step + 1, 3 * Span + Step + 1, 3 * Span + Step))
            Faces.append((0, Span, 3 * Span, 2 * Span))
            Faces.append((Span - 1, 2 * Span - 1, 3 * Span - 1, 4 * Span - 1))
            Planks.append(CreatePolygonSurface(Name + "_%03d_%d" % (Index, RunIndex), Vertices, Faces,
                                               Material, None, 30.0))
    return Planks


def BuildFrames(Spec, Material, Name, Spacing=1.35, Width=0.24, Thickness=0.32, Inset=0.05,
                StationRange=(0.05, 0.95), Sides=(1.0, -1.0), Tapering=True, ProfileCount=40,
                ParameterRange=(0.02, 0.985)):
    """Sweep transverse frames along the inner shell, one object per frame per side."""
    Frames = []
    Span = StationRange[1] - StationRange[0]
    Count = max(3, int(Span * Spec.Length / Spacing))
    for Index in range(Count):
        S = StationRange[0] + Span * (Index / float(Count - 1))
        if HalfBeamAt(Spec, S) < Width * 1.4:
            continue
        Parameters = np.linspace(ParameterRange[0], ParameterRange[1], ProfileCount)
        for Sign in Sides:
            Path = []
            for T in Parameters:
                Point = SectionPoint(Spec, S, T, Sign)
                Point[1] -= Sign * Inset
                if abs(Point[1]) < Width * 0.7:
                    Point[1] = Sign * Width * 0.7
                Path.append(Point)
            Profile = (lambda U: 0.55 + 0.45 * math.sin(math.pi * min(1.0, 0.12 + U * 0.9))) if Tapering else None
            Frame = CreateSweptTube(Name + "_%02d" % Index, np.asarray(Path), Width * 0.5, Material,
                                    Resolution=6, Taper=Profile,
                                    Ellipse=(Thickness / max(Width, 1e-5), 1.0))
            if Frame is not None:
                Frames.append(Frame)
    return Frames


def BuildWales(Spec, Material, Name, Parameters=(0.30, 0.52, 0.74), Thickness=0.10, Height=0.20,
               StationRange=(0.04, 0.96), Sides=(1.0, -1.0)):
    """Raised horizontal bands following the sheer line of the topsides."""
    Bands = []
    for Parameter in Parameters:
        for Sign in Sides:
            Path = []
            for Step in range(70):
                S = StationRange[0] + (StationRange[1] - StationRange[0]) * (Step / 69.0)
                Point = SectionPoint(Spec, S, Parameter, Sign)
                Point[1] += Sign * 0.035
                Path.append(Point)
            Band = CreateSweptTube(Name + "_%02d" % int(Parameter * 100), np.asarray(Path),
                                   Height * 0.5, Material, Resolution=6,
                                   Ellipse=(Thickness / max(Height, 1e-5), 1.0))
            if Band is not None:
                Bands.append(Band)
    return Bands


def BuildBulwark(Spec, Material, Name, Height=0.85, Thickness=0.16, StationRange=(0.06, 0.90),
                 Sides=(1.0, -1.0), Parameter=0.995, CapMaterial=None, PostSpacing=1.15):
    """Solid bulwark with cap rail, outer posts, and a darker inner face."""
    Parts = []
    CapMaterial = CapMaterial or Material
    for Sign in Sides:
        Stations = np.linspace(StationRange[0], StationRange[1], 60)
        Outer = []
        Inner = []
        for Index, S in enumerate(Stations):
            Point = SectionPoint(Spec, S, Parameter, Sign)
            # 🧩 A few millimetres of in/out wobble stops the bulwark outer face from reading as a
            #    perfect extruded tube: the highlight breaks into board-wide patches instead.
            Wobble = (0.010 * np.sin(Index * 1.7) + 0.006 * np.sin(Index * 0.53 + 1.1))
            Outer.append(Point + np.array([0.0, Sign * (Thickness + Wobble), 0.0]))
            Inner.append(Point - np.array([0.0, Sign * Thickness * 0.15, 0.0]))
        Vertices = []
        for Point in Outer:
            Vertices.append(Point)
        for Point in Outer:
            Vertices.append(Point + np.array([0.0, 0.0, Height]))
        for Point in Inner:
            Vertices.append(Point + np.array([0.0, 0.0, Height]))
        for Point in Inner:
            Vertices.append(Point)
        Count = len(Stations)
        Faces = []
        for Index in range(Count - 1):
            Faces.append((Index, Index + 1, Count + Index + 1, Count + Index))
            Faces.append((Count + Index, Count + Index + 1, 2 * Count + Index + 1, 2 * Count + Index))
            Faces.append((2 * Count + Index, 2 * Count + Index + 1, 3 * Count + Index + 1, 3 * Count + Index))
            Faces.append((3 * Count + Index, 3 * Count + Index + 1, Index + 1, Index))
        Faces.append((0, Count, 2 * Count, 3 * Count))
        Faces.append((Count - 1, 3 * Count - 1, 4 * Count - 1, 2 * Count - 1))
        Parts.append(CreatePolygonSurface(Name + ("P" if Sign > 0 else "S"), Vertices, Faces,
                                          Material, None, 16.0))

        Details = PolygonAccumulator()
        # 📝 Cap rail as a wide flat plank, not a round bar: a squashed profile keeps the top edge
        #    reading as sawn timber instead of pipework, and the rail overhangs the faces.
        TopPath = np.asarray([Point + np.array([0.0, Sign * Thickness * 0.42, Height]) for Point in Outer])
        Details.AddTube(TopPath, 0.088, 6, None, True, (1.55, 0.55))
        # 📝 Spirketting: a lower rail inside the bulwark at deck level, so the inner face has a
        #    horizontal member to catch light instead of one long shaded wall.
        LowerPath = np.asarray([Point + np.array([0.0, Sign * Thickness, 0.12]) for Point in Outer])
        Details.AddTube(LowerPath, 0.032, 4, None, True, (0.5, 1.2))
        InnerPath = np.asarray([Point + np.array([0.0, -Sign * Thickness * 0.16, 0.30]) for Point in Inner])
        Details.AddTube(InnerPath, 0.045, 4, None, True, (0.35, 1.1))
        Parts.append(Details.Emit(Name + "Trim" + ("P" if Sign > 0 else "S"), CapMaterial, 45.0))
    return Parts


def BuildTransom(Spec, Material, Name, S=None):
    """Flat transom plate closing the stern between the shell halves."""
    S = S if S is not None else Spec.SternStation + 0.012
    Parameters = np.linspace(0.0, 1.0, 26)
    Vertices = []
    for Parameter in Parameters:
        Vertices.append(SectionPoint(Spec, S, Parameter, 1.0))
    for Parameter in Parameters[::-1][1:]:
        Vertices.append(SectionPoint(Spec, S, Parameter, -1.0))
    Count = len(Vertices)
    Centre = np.mean(np.asarray(Vertices), axis=0)
    Centre[0] -= 0.06
    Vertices.append(Centre)
    Faces = []
    for Index in range(Count):
        Faces.append((Index, (Index + 1) % Count, Count))
    return CreatePolygonSurface(Name, np.asarray(Vertices), Faces, Material, None, 45.0)


# ----------------------------------------------------------------------------------------------------
#                                                   DEFORMATION AND DAMAGE
# ----------------------------------------------------------------------------------------------------

def DeformHull(Object, Sag=0.0, DentAmplitude=0.0, DentScale=0.35, Seed=7, Twisting=0.0,
               BuckleAmplitude=0.0):
    """Apply longitudinal sag, plate dents, and torsional set directly to shell coordinates."""
    Mesh = Object.data
    Count = len(Mesh.vertices)
    Coordinates = np.empty(Count * 3)
    Mesh.vertices.foreach_get("co", Coordinates)
    Coordinates = Coordinates.reshape(Count, 3)

    Span = max(1e-6, Coordinates[:, 0].max() - Coordinates[:, 0].min())
    S = (Coordinates[:, 0] - Coordinates[:, 0].min()) / Span

    Coordinates[:, 2] += Sag * np.sin(math.pi * S)
    Coordinates[:, 2] -= 0.40 * Sag * (S ** 6.0)
    if Twisting != 0.0:
        Coordinates[:, 2] += Twisting * Coordinates[:, 1] * np.sin(math.pi * S)

    if DentAmplitude > 0.0:
        Field = FractalNoise(Coordinates * DentScale, Octaves=4, Seed=Seed)
        Ridge = np.clip((Field - 0.45) * 2.6, -1.0, 1.0)
        Coordinates[:, 1] += np.sign(Coordinates[:, 1] + 1e-9) * Ridge * DentAmplitude
        Coordinates[:, 2] += Ridge * DentAmplitude * 0.40

    if BuckleAmplitude > 0.0:
        Buckle = np.sin(Coordinates[:, 0] * 0.72 + Coordinates[:, 2] * 1.35)
        Coordinates[:, 1] += np.sign(Coordinates[:, 1] + 1e-9) * Buckle * BuckleAmplitude
        Coordinates[:, 0] += Buckle * BuckleAmplitude * 0.35

    Mesh.vertices.foreach_set("co", Coordinates.ravel())
    Mesh.update()


def CarveBreaches(Object, Breaches):
    """Delete faces whose centroid lies inside any breach volume, leaving torn plate boundaries."""
    Mesh = Object.data
    Faces = [list(Polygon.vertices) for Polygon in Mesh.polygons]
    Coordinates = np.array([Vertex.co[:] for Vertex in Mesh.vertices])
    Keep = []

    for Face in Faces:
        Centroid = Coordinates[Face].mean(axis=0)
        Inside = False
        for Centre, Radii, Roll in Breaches:
            Delta = Centroid - np.asarray(Centre)
            if Roll:
                Cos, Sin = math.cos(-Roll), math.sin(-Roll)
                Delta = np.array([Delta[0], Delta[1] * Cos - Delta[2] * Sin,
                                  Delta[1] * Sin + Delta[2] * Cos])
            Normalised = Delta / np.asarray(Radii)
            if float(np.dot(Normalised, Normalised)) < 1.0:
                Inside = True
                break
        if not Inside:
            Keep.append(Face)

    Vertices = [tuple(Vertex.co) for Vertex in Mesh.vertices]
    NewMesh = bpy.data.meshes.new(Mesh.name + "Carved")
    NewMesh.from_pydata(Vertices, [], [tuple(Face) for Face in Keep])
    NewMesh.validate(verbose=False)
    NewMesh.update()
    for Material in Mesh.materials:
        NewMesh.materials.append(Material)
    Object.data = NewMesh
    bpy.data.meshes.remove(Mesh)
    ApplySmoothByAngle(Object, 55.0)
    return Object


def RaggedEdgeRelief(Object, Amplitude=0.10, Seed=13):
    """Push open boundary vertices outwards so torn plate reads as peeled metal, not a clean cut."""
    Mesh = Object.data
    EdgeUse = {}
    for Polygon in Mesh.polygons:
        Vertices = list(Polygon.vertices)
        for Index in range(len(Vertices)):
            Key = tuple(sorted((Vertices[Index], Vertices[(Index + 1) % len(Vertices)])))
            EdgeUse[Key] = EdgeUse.get(Key, 0) + 1

    Boundary = set()
    for Key, Uses in EdgeUse.items():
        if Uses == 1:
            Boundary.add(Key[0])
            Boundary.add(Key[1])
    if not Boundary:
        return Object

    Indices = np.array(sorted(Boundary))
    Coordinates = np.array([Mesh.vertices[int(Index)].co[:] for Index in Indices])
    Noise = FractalNoise(Coordinates * 2.7, Octaves=3, Seed=Seed)
    for Local, Index in enumerate(Indices):
        Vertex = Mesh.vertices[int(Index)]
        Direction = Vector((0.0, Vertex.co.y, Vertex.co.z * 0.6))
        if Direction.length < 1e-6:
            Direction = Vector((0.0, 0.0, 1.0))
        Direction.normalize()
        Vertex.co += Direction * (Noise[Local] - 0.42) * Amplitude
    Mesh.update()
    return Object


def SplitRemovedRegion(Object, KeepBreaches, Material):
    """Return the geometry inside the given breach volumes as a separate object for fallen debris."""
    Mesh = Object.data
    Faces = [list(Polygon.vertices) for Polygon in Mesh.polygons]
    Coordinates = np.array([Vertex.co[:] for Vertex in Mesh.vertices])
    Kept = []
    for Face in Faces:
        Centroid = Coordinates[Face].mean(axis=0)
        for Centre, Radii, Roll in KeepBreaches:
            Normalised = (Centroid - np.asarray(Centre)) / np.asarray(Radii)
            if float(np.dot(Normalised, Normalised)) < 1.0:
                Kept.append(Face)
                break
    if not Kept:
        return None
    Vertices = [tuple(Vertex.co) for Vertex in Mesh.vertices]
    NewMesh = bpy.data.meshes.new(Mesh.name + "Debris")
    NewMesh.from_pydata(Vertices, [], [tuple(Face) for Face in Kept])
    NewMesh.validate(verbose=False)
    NewMesh.update()
    NewMesh.materials.append(Material)
    Object.data = NewMesh
    return Object
