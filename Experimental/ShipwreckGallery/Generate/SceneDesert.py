# ====================================================================================================
#                                                       SCENEDESERT.PY
# ====================================================================================================
# 🧩 Desert wreck assembly: a carvel-built galleon hull broken open in a dune bowl, its severed masts
#    and rigging down in the sand, with a rusted steel coaster stranded on the ridge behind it.
#
# The two generations share one sun, one dust medium, and one ripple field, so the contrast reads as a
# single location: timber ribcage against welded plate.

import math
import os
import sys
import time
import numpy as np
import bpy
from mathutils import Vector, Matrix, Euler

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from SceneFoundation import (SetCollection, WriteWeatherField, AddBevel, AddSolidify, AddSubdivision,
                             JoinPolygonSurfaces, FractalNoise, CreateBox, CreateSweptTube,
                             ParentKeepTransform, TransformMeshObjects)
from HullLoft import (HullSpecification, BuildHullSide, BuildDeckSubstrate, BuildDeckPlanking,
                      BuildFrames, BuildWales, BuildBulwark, BuildTransom, DeformHull, CarveBreaches,
                      RaggedEdgeRelief, SectionPoint, DeckHeightAtOffset, DeckHeightAt, HalfBeamAt,
                      StationX)
import ShipFittings as SF
import TerrainRelief as TR
import SceneLighting as SL


# ----------------------------------------------------------------------------------------------------
#                                                   SCENE SUBSTRATE
# ----------------------------------------------------------------------------------------------------

def FreshScene():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    Scene = bpy.context.scene
    Scene.unit_settings.system = 'METRIC'
    return Scene


def MakeCollection(Name, Inherit=True):
    Collection = bpy.data.collections.new(Name)
    (bpy.context.scene.collection if Inherit else bpy.context.scene.collection).children.link(Collection)
    return Collection


def GroupUnderEmpty(Name, Objects, Location, Rotation=(0.0, 0.0, 0.0)):
    Empty = bpy.data.objects.new(Name, None)
    bpy.context.scene.collection.objects.link(Empty)
    Empty.location = tuple(Location)
    Empty.rotation_euler = tuple(Rotation)
    for Object in Objects:
        if Object is None:
            continue
        Object.parent = Empty
    return Empty


# ----------------------------------------------------------------------------------------------------
#                                                   GALLEON WRECK
# ----------------------------------------------------------------------------------------------------

def BuildGalleonWreck(Materials, Collection):
    """Broken, sand-filled galleon: carved shell, exposed frames, severed masts, deck debris."""
    SetCollection(Collection)
    Spec = HullSpecification(Length=38.0, Beam=10.2, Depth=5.4, SheerRise=0.95, BowRise=1.75,
                             SternRise=0.65, KeelRocker=1.15, ForefootRise=1.70, Camber=0.30,
                             Tumblehome=0.062, Flare=0.09, StemRake=2.6)
    Parts = []

    # 📝 Breaches are marked in hull-local space before the wreck is heeled and settled.
    PortBreach = ((-6.2, -4.9, -0.30), (3.5, 2.3, 1.55), 0.0)
    SecondBreach = ((11.6, -4.2, 0.10), (2.0, 1.7, 1.25), 0.0)
    DeckBreach = ((1.6, 0.2, 1.10), (2.3, 2.7, 1.70), 0.0)
    Breaches = [PortBreach, SecondBreach, DeckBreach]

    for Sign in (1.0, -1.0):
        Shell = BuildHullSide(Spec, Materials["HullPlanking"], "GalleonShell", Sign,
                              StationCount=88, SideCount=104, StrakeCount=21,
                              StrakeDepth=0.036, StrakeSharpness=0.18)
        DeformHull(Shell, Sag=-0.34, DentAmplitude=0.055, DentScale=0.32, Seed=21, Twisting=0.014,
                   BuckleAmplitude=0.012)
        CarveBreaches(Shell, Breaches)
        RaggedEdgeRelief(Shell, 0.20)
        AddSolidify(Shell, 0.09, -1.0)
        WriteWeatherField(Shell, Base=0.92, Contrast=1.4, Seed=3, Scale=1.1)
        Parts.append(Shell)

    Fill = BuildDeckSubstrate(Spec, Materials["SandWet"], "GalleonSandFill", Stations=60,
                              LateralCount=20)
    FillVertices = np.empty(len(Fill.data.vertices) * 3)
    Fill.data.vertices.foreach_get("co", FillVertices)
    FillVertices = FillVertices.reshape(-1, 3)
    FillVertices[:, 2] -= 1.35
    Fill.data.vertices.foreach_set("co", FillVertices.ravel())
    Fill.data.update()
    WriteWeatherField(Fill, Base=0.9, Contrast=1.2, Seed=19, Scale=0.5)
    Parts.append(Fill)

    Deck = BuildDeckSubstrate(Spec, Materials["HullPlanking"], "GalleonDeck", Stations=80,
                              LateralCount=30)
    DeformHull(Deck, Sag=-0.34, DentAmplitude=0.03, Seed=22)
    CarveBreaches(Deck, [DeckBreach])
    WriteWeatherField(Deck, Base=0.9, Contrast=1.3, Seed=9, Scale=1.2)
    Parts.append(Deck)

    for Range in ((0.10, 0.44), (0.56, 0.90)):
        Planks = BuildDeckPlanking(Spec, Materials["DeckPine"], "GalleonPlank", PlankWidth=0.28,
                                   Gap=0.02, StationRange=Range)
        Parts.extend(Planks)

    Parts.extend(BuildFrames(Spec, Materials["TimberDark"], "GalleonFrame", Spacing=1.15,
                             Width=0.26, Thickness=0.32, Inset=0.34,
                             StationRange=(0.06, 0.94)))
    Parts.extend(BuildWales(Spec, Materials["TimberDark"], "GalleonWale",
                            Parameters=(0.55, 0.74, 0.88), Thickness=0.075, Height=0.14))
    Parts.extend(BuildBulwark(Spec, Materials["HullPlanking"], "GalleonBulwark", Height=0.92,
                              Thickness=0.17, StationRange=(0.07, 0.62),
                              CapMaterial=Materials["TimberDark"]))
    Parts.append(BuildTransom(Spec, Materials["Timber"], "GalleonTransom"))

    # Upper works: the quarterdeck survives, the forecastle has collapsed into the sand.
    Parts.extend(SF.BuildCastle(Spec, Materials, "GalleonQuarterdeck", (0.10, 0.34), 2.25,
                                Inset=0.45, WindowRows=2,
                                WindowMaterial=Materials["TimberDark"], Tumble=0.13))
    QuarterRange = np.linspace(0.10, 0.34, 6)
    SternLights = []
    for Index, S in enumerate(QuarterRange):
        for Side in (1.0, -1.0):
            SternLights.append(CreateBox("SternLight%d_%d" % (Index, int(Side)),
                                         (StationX(Spec, S),
                                          Side * (HalfBeamAt(Spec, S) - 0.52),
                                          DeckHeightAt(Spec, S) + 2.25 * 0.55),
                                         (0.34, 0.10, 0.52), Materials["PortholeGlass"]))
    Parts.extend(SternLights)
    Parts.append(CreateBox("QuarterdeckRoof",
                           (StationX(Spec, 0.22), 0.0, DeckHeightAt(Spec, 0.22) + 2.32),
                           (9.6, 7.4, 0.16), Materials["TimberDark"], BevelWidth=0.04))
    Parts.extend(SF.BuildCastle(Spec, Materials, "GalleonPoop", (0.10, 0.24), 1.35, Inset=0.95,
                                WindowMaterial=Materials["TimberDark"], Tumble=0.10))

    # Standing mast snapped at a third of its height, fallen foremast lying across the sand.
    MainBase = SF.DeckPoint(Spec, 0.47, 0.0, 0.15)
    MainStanding, MainTop, _ = SF.BuildMast("GalleonMain", MainBase, 13.5, Materials, Radius=0.30,
                                            Rake=-0.05, Yards=1, YardWidth=8.0)
    Parts.extend(MainStanding)

    ForeBase = SF.DeckPoint(Spec, 0.79, 0.0, 0.20)
    ForeStump = CreateSweptTube("GalleonForeStump",
                                np.asarray([ForeBase, ForeBase + np.array([-0.5, 0.2, 1.9])]),
                                0.24, Materials["TimberDark"], Resolution=10,
                                Taper=lambda U: 1.0 - 0.35 * U)
    Parts.append(ForeStump)

    MizzenBase = SF.DeckPoint(Spec, 0.24, 0.0, 0.10)
    Mizzen, _, _ = SF.BuildMast("GalleonMizzen", MizzenBase, 4.6, Materials, Radius=0.24,
                                Yards=1, YardWidth=3.4, Hoops=4)
    Parts.extend(Mizzen)

    DeckAnchors = [SF.DeckPoint(Spec, 0.47, 0.0), SF.DeckPoint(Spec, 0.24, 0.0)]
    Rigging = SF.BuildRigging("GalleonRigging",
                              [(MainTop, MainBase), (SF.DeckPoint(Spec, 0.24, 0.0), MizzenBase)],
                              DeckAnchors, Materials, ShroudCount=4,
                              StayTargets=[(MainTop, SF.DeckPoint(Spec, 0.86, 0.0))])
    Parts.append(Rigging)

    # Deck furniture, guns, and stores.
    Parts.extend(SF.BuildCapstan("GalleonCapstan", SF.DeckPoint(Spec, 0.33, 0.0, 0.12), Materials))
    WheelPosition = SF.DeckPoint(Spec, 0.20, 0.0, 1.1)
    Parts.extend(SF.BuildShipWheel("GalleonWheel", WheelPosition, Materials))
    Parts.extend(SF.BuildHatchGrating("GalleonHatch", Spec, 0.62, Materials, Width=2.6, Length=2.2))


    for Index, (Station, Lateral) in enumerate(((0.30, 2.1), (0.28, 3.0), (0.66, -2.4), (0.58, 2.9))):
        Parts.extend(SF.BuildBarrel("GalleonBarrel%d" % Index,
                                    SF.DeckPoint(Spec, Station, Lateral, 0.05), Materials))
    for Index, (Station, Lateral, Angle) in enumerate(((0.36, -2.2, 0.3), (0.64, 1.8, -0.5))):
        Parts.extend(SF.BuildCrate("GalleonCrate%d" % Index,
                                   SF.DeckPoint(Spec, Station, Lateral, 0.35), Materials,
                                   Size=(1.15, 0.95, 0.85), Rotation=SF.RotationZ(Angle)))
    Parts.extend(SF.BuildRopeCoil("GalleonRopeCoil", SF.DeckPoint(Spec, 0.55, -1.2, 0.10), Materials))
    Parts.extend(SF.BuildAnchor("GalleonAnchor", np.array([9.5, -5.6, -3.0]), Materials, Scale=1.2))
    Parts.extend(SF.BuildChainRun("GalleonChain", np.array([9.9, -5.4, -1.3]),
                                  np.array([12.6, -6.4, -3.1]), Materials))

    SandAt = lambda X, Y: float(TR.DesertHeight(np.array([X]), np.array([Y]))[0])
    SetCollection(Collection)
    Foreground = []
    Foreground.extend(SF.BuildRopeCoil("ForegroundRope", (16.2, -14.8, 0.10), Materials,
                                       Radius=0.62, Turns=6))
    Foreground.extend(SF.BuildBarrel("ForegroundBarrel", (14.6, -12.9, 0.05), Materials))
    Foreground.extend(SF.BuildCrate("ForegroundCrate", (21.6, -16.2, 0.05), Materials,
                                    Size=(1.3, 1.0, 0.9), Rotation=SF.RotationZ(0.55)))
    SparPath = np.asarray([[11.6, -16.6, 0.10], [17.9, -13.2, 0.14], [21.4, -11.6, 0.10]])
    Foreground.append(CreateSweptTube("ForegroundSpar", SparPath, 0.13, Materials["TimberDark"],
                                      Resolution=8, Taper=lambda U: 0.75 + 0.35 * math.sin(math.pi * U)))
    ForegroundParts = [Item for Item in Foreground if Item is not None]
    Parts.extend(ForegroundParts)

    Wreck = GroupUnderEmpty("GalleonWreck", [Item for Item in Parts if Item is not None],
                            (2.0, -6.0, SandAt(2.0, -6.0) + 4.25),
                            (math.radians(6.0), math.radians(2.5), math.radians(9.5)))

    # 📝 The severed foremast lies in open sand beyond the bow: authored in world space so it can be
    #    placed against the terrain instead of being carried by the hull transform.
    SetCollection(Collection)
    FallenParts, FallenTop, _ = SF.BuildMast("GalleonFallen", np.zeros(3), 16.5, Materials,
                                             Radius=0.27, Rake=0.0, Yards=2, YardWidth=6.4,
                                             Hoops=6)
    Placement = (Matrix.Translation((30.5, -19.5, SandAt(30.5, -19.5) + 0.30))
                 @ Euler((math.radians(-3.0), math.radians(72.0), math.radians(-64.0)),
                         'XYZ').to_matrix().to_4x4())
    TransformMeshObjects([Item for Item in FallenParts if Item is not None], Placement)
    return Wreck, Spec, Parts


# ----------------------------------------------------------------------------------------------------
#                                                   STEEL COASTER
# ----------------------------------------------------------------------------------------------------

def BuildSteelCoaster(Materials, Collection):
    """Rusted coastal freighter: welded shell with plate seams, container deck, crane, and funnel."""
    SetCollection(Collection)
    Spec = HullSpecification(Length=64.0, Beam=13.0, Depth=4.6, SheerRise=0.35, BowRise=0.75,
                             SternRise=0.20, KeelRocker=0.55, ForefootRise=2.6, Camber=0.12,
                             Flare=0.03, Tumblehome=0.012, StemRake=1.2, BilgePower=3.2,
                             BilgeFlatten=2.6)
    Parts = []

    Breach = ((14.0, -6.5, -1.2), (3.4, 2.6, 2.2), 0.0)
    for Sign in (1.0, -1.0):
        Shell = BuildHullSide(Spec, Materials["SteelPaint"], "CoasterShell", Sign,
                              StationCount=90, SideCount=46, GrooveRows=7, GrooveColumns=5,
                              GrooveDepth=0.028)
        DeformHull(Shell, Sag=-0.18, DentAmplitude=0.035, DentScale=0.28, Seed=41,
                   BuckleAmplitude=0.02)
        CarveBreaches(Shell, [Breach])
        RaggedEdgeRelief(Shell, 0.16)
        AddSolidify(Shell, 0.11, -1.0)
        WriteWeatherField(Shell, Base=0.95, Contrast=1.6, Seed=7, Scale=0.9)
        Parts.append(Shell)

    Deck = BuildDeckSubstrate(Spec, Materials["SteelPrimer"], "CoasterDeck", Stations=70,
                              LateralCount=24)
    WriteWeatherField(Deck, Base=0.95, Contrast=1.5, Seed=12, Scale=0.8)
    Parts.append(Deck)

    Parts.extend(BuildBulwark(Spec, Materials["SteelPaint"], "CoasterBulwark", Height=0.85,
                              Thickness=0.09, StationRange=(0.05, 0.92)))
    Parts.extend(BuildWales(Spec, Materials["SteelPaint"], "CoasterStrake",
                            Parameters=(0.42, 0.62), Thickness=0.06, Height=0.14))
    Parts.append(BuildTransom(Spec, Materials["SteelPaint"], "CoasterTransom"))

    # Wheelhouse block forward, funnel aft of it, hatch covers along the working deck.
    HouseCentre = np.array([StationX(Spec, 0.80), 0.0, DeckHeightAt(Spec, 0.80) + 2.1])
    Wheelhouse = CreateBox("CoasterWheelhouse", HouseCentre, (7.2, 9.0, 4.2),
                           Materials["SteelPrimer"], BevelWidth=0.10)
    Parts.append(Wheelhouse)
    Bridge = CreateBox("CoasterBridge", HouseCentre + np.array([0.0, 0.0, 2.6]), (5.6, 11.4, 1.9),
                       Materials["SteelPrimer"], BevelWidth=0.09)
    Parts.append(Bridge)

    Windows = []
    for Side in (1.0, -1.0):
        for Index in range(6):
            Offset = -2.2 + Index * 0.88
            Windows.append(CreateBox("CoasterWindow%d_%d" % (Index, int(Side)),
                                     HouseCentre + np.array([Offset, Side * 5.72, 0.55]),
                                     (0.78, 0.12, 0.62), Materials["PortholeGlass"]))
    Parts.extend(Windows)

    Radome = SF.CreateLathe("CoasterRadarDome",
                            [(0.02, 0.0), (0.55, 0.10), (0.62, 0.32), (0.42, 0.62), (0.05, 0.72)],
                            Materials["SteelPrimer"], Segments=18,
                            Centre=tuple(HouseCentre + np.array([1.6, 0.0, 3.7])))
    Parts.append(Radome)
    MastPipe = CreateSweptTube("CoasterRadarMast",
                               np.asarray([HouseCentre + np.array([1.6, 0.0, 4.6]),
                                           HouseCentre + np.array([1.6, 0.0, 9.4])]),
                               0.09, Materials["SteelDark"], Resolution=8)
    Parts.append(MastPipe)

    FunnelCentre = np.array([StationX(Spec, 0.70), 0.0, DeckHeightAt(Spec, 0.70)])
    Parts.extend(SF.BuildFunnel("CoasterFunnel", FunnelCentre, Materials, Height=6.4, Radius=1.55))

    for Index, Station in enumerate((0.30, 0.46, 0.60)):
        Centre = np.array([StationX(Spec, Station), 0.0, DeckHeightAt(Spec, Station) + 0.12])
        Parts.append(SF.BuildHatchCover("CoasterHatch%d" % Index, Spec, Centre, Materials,
                                        Size=(6.4, 0.72, 8.6), Ridges=8))

    CraneBase = np.array([StationX(Spec, 0.36), -4.4, DeckHeightAt(Spec, 0.36) + 0.1])
    Parts.extend(SF.BuildDeckCrane("CoasterCrane", CraneBase, Materials, Height=8.4, Boom=13.0,
                                   Yaw=math.radians(148)))

    ContainerRows = [(0.52, -3.2, 0, 0.0), (0.52, 3.2, 1, 0.0), (0.58, -3.2, 2, 0.02),
                     (0.58, 3.2, 3, -0.03), (0.52, -3.2, 1, 0.0)]
    Containers = []
    for Index, (Station, Lateral, Shade, Tilt) in enumerate(ContainerRows):
        Base = np.array([StationX(Spec, Station), Lateral, DeckHeightAt(Spec, Station) + 1.4])
        if Index == 4:
            Base[2] += 2.62
        Containers.extend(SF.BuildContainer("CoasterContainer%d" % Index, Base, Materials,
                                            Rotation=SF.RotationZ(Tilt + (0.0 if Lateral < 0 else 0.02)),
                                            Shade=Shade))
    Parts.extend(Containers)

    RailPoints = [np.asarray([StationX(Spec, S), -HalfBeamAt(Spec, S) + 0.5,
                              DeckHeightAt(Spec, S) + 0.95]) for S in np.linspace(0.08, 0.74, 10)]
    Parts.append(SF.BuildRailingRun("CoasterRailingPort", RailPoints, Materials))
    RailPointsStarboard = [np.asarray([P[0], -P[1], P[2]]) for P in RailPoints]
    Parts.append(SF.BuildRailingRun("CoasterRailingStarboard", RailPointsStarboard, Materials))

    Parts.append(SF.BuildLadder("CoasterLadder",
                                np.asarray([StationX(Spec, 0.74), 5.4, DeckHeightAt(Spec, 0.74)]),
                                np.asarray([StationX(Spec, 0.74), 5.4,
                                            DeckHeightAt(Spec, 0.74) + 4.2]), Materials))
    Parts.extend(SF.BuildPortholeRun("CoasterPortholes", Spec, Materials, (0.16, 0.30, 0.44),
                                     Parameter=0.80, Sides=(1.0, -1.0)))
    Parts.append(SF.BuildBollardSet("CoasterBollards",
                                    [np.asarray([StationX(Spec, S), Sign * (HalfBeamAt(Spec, S) - 0.9),
                                                 DeckHeightAt(Spec, S) + 0.1])
                                     for S in (0.12, 0.25, 0.68) for Sign in (1.0, -1.0)],
                                    Materials))
    Parts.extend(SF.BuildWinch("CoasterWinch",
                               np.array([StationX(Spec, 0.26), -3.0, DeckHeightAt(Spec, 0.26) + 0.7]),
                               Materials))

    Propeller = SF.BuildPropeller("CoasterPropeller",
                                  np.array([StationX(Spec, 0.035), 0.0, -3.6]), Materials,
                                  Radius=1.5, Blades=4)
    Parts.extend(Propeller)
    Rudder = CreateBox("CoasterRudder", np.array([StationX(Spec, 0.015), 0.0, -3.4]),
                       (1.5, 0.35, 3.0), Materials["RustSteel"], BevelWidth=0.05)
    Parts.append(Rudder)

    SandAt = lambda X, Y: float(TR.DesertHeight(np.array([X]), np.array([Y]))[0])
    Wreck = GroupUnderEmpty("SteelCoasterWreck", [Item for Item in Parts if Item is not None],
                            (-24.0, 34.0, SandAt(-24.0, 34.0) + 2.30),
                            (math.radians(-11.0), math.radians(4.0), math.radians(118.0)))
    return Wreck, Spec, Parts


# ----------------------------------------------------------------------------------------------------
#                                                   ENVIRONMENT
# ----------------------------------------------------------------------------------------------------

DRIFT_RIDGES = (
    (-1.0, 2.6, 17.0, 3.2, 2.35, 0.16),
    (17.0, -2.0, 5.2, 3.6, 1.25, 0.16),
    (-16.0, -1.0, 4.0, 3.0, 0.85, 0.16),
    (4.0, -13.2, 15.0, 3.0, 0.62, 0.16),
    (2.0, -10.0, 8.0, 2.2, 0.28, 0.16),
)


def BuildDesertEnvironment(Materials, Collection):
    SetCollection(Collection)
    Parts = []
    Field = TR.BuildDunePatch("DuneField", Materials["SandFine"], (2.0, -6.0), Extent=68.0,
                              Columns=470, Drifts=DRIFT_RIDGES, HeightScale=6.0, Seed=5,
                              FlatRadius=27.0, BlendRadius=58.0, DepressDepth=0.55,
                              RippleAmplitude=0.022, RippleWavelength=0.42, BaseHeight=0.0)
    WriteWeatherField(Field, Base=1.0, Contrast=1.15, Seed=15, Scale=0.42)
    Parts.append(Field)

    Ring = TR.BuildDuneRing("DuneRing", Materials["Sand"], (2.0, -6.0), InnerRadius=33.0,
                            OuterRadius=250.0, RadialCount=120, AngularCount=320,
                            Drifts=DRIFT_RIDGES, HeightScale=6.0, Seed=5, FlatRadius=27.0,
                            BlendRadius=58.0, DepressDepth=0.55)
    WriteWeatherField(Ring, Base=1.0, Contrast=1.1, Seed=17, Scale=0.09)
    Parts.append(Ring)

    for Index, ((CentreX, CentreY), Radii, Seed) in enumerate([
            ((-40.0, 38.0), (7.5, 5.5, 3.0), 11),
            ((48.0, 30.0), (9.0, 6.0, 3.6), 13),
            ((-62.0, -18.0), (6.0, 7.5, 2.4), 17),
            ((24.0, 56.0), (5.0, 4.0, 1.9), 19),
            ((-22.0, -46.0), (8.5, 5.0, 2.7), 23)]):
        Parts.append(TR.BuildRockMass("Mesa%d" % Index, Materials["Limestone"],
                                      (CentreX, CentreY, 0.6), Radii, Seed=Seed, Detail=3))

    for Index, (Position, Radii, Seed) in enumerate([
            ((-14.0, -16.6, -0.15), (1.5, 1.2, 0.75), 31),
            ((10.5, -18.4, -0.20), (1.1, 0.9, 0.55), 33),
            ((-7.5, 3.4, -0.30), (2.0, 1.4, 0.9), 35),
            ((22.0, -2.0, -0.30), (1.7, 1.5, 0.8), 37)]):
        Parts.append(TR.BuildRockMass("Boulder%d" % Index, Materials["Limestone"], Position, Radii,
                                      Seed=Seed, Detail=2))
    return Parts


def BuildDesertLighting(SunDirection=(0.46, 0.72, -0.34)):
    SunDirection = np.asarray(SunDirection, dtype=np.float64)
    SunDirection = SunDirection / np.linalg.norm(SunDirection)
    Sun, Light = SL.BuildSun("DesertSun", SunDirection, Energy=3.15,
                             Colour=(1.0, 0.880, 0.735), AngleDegrees=1.0)
    SL.BuildSkyWorld("DesertSky", SunDirection, Strength=0.25, Turbidity=4.6, DustDensity=0.55)
    SL.BuildDustVolume("DesertHaze", (0.0, 0.0, 16.0), (300.0, 300.0, 54.0), Density=0.0019,
                       Anisotropy=0.68, Colour=(0.95, 0.84, 0.66), NoiseScale=0.040)
    return Sun


# ----------------------------------------------------------------------------------------------------
#                                                   SCENE ASSEMBLY
# ----------------------------------------------------------------------------------------------------

def BuildDesertScene():
    Scene = FreshScene()
    Archive, Materials = SL.BuildMaterialArchive()

    EnvironmentCollection = MakeCollection("Environment")
    WreckCollection = MakeCollection("GalleonWreck")
    CoasterCollection = MakeCollection("SteelCoaster")

    Environment = BuildDesertEnvironment(Materials, EnvironmentCollection)
    Galleon, GalleonSpec, GalleonParts = BuildGalleonWreck(Materials, WreckCollection)
    Coaster, CoasterSpec, CoasterParts = BuildSteelCoaster(Materials, CoasterCollection)

    SetCollection(EnvironmentCollection)
    BuildDesertLighting()
    return {
        "Scene": Scene,
        "Materials": Materials,
        "Galleon": Galleon,
        "GalleonSpec": GalleonSpec,
        "Coaster": Coaster,
        "CoasterSpec": CoasterSpec,
    }


if __name__ == "__main__":
    Started = time.time()
    BuildDesertScene()
    print("desert scene built in %.1f s" % (time.time() - Started))
