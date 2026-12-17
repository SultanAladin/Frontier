# ====================================================================================================
#                                                       SCENEABYSS.PY
# ====================================================================================================
# 🧩 Abyssal wreck assembly: a modern steel freighter broken into two halves on a reef shelf, a
#    collapsed wooden brig beside it, coral and kelp colonising both, and the rippled surface above.
#
# The break is authored as a carved claymore of hull plate per section, so the two halves share a
# complementary fracture face: torn plate edges, exposed frames, and spilled cargo between them.

import math
import os
import sys
import time
import numpy as np
import bpy

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from SceneFoundation import (SetCollection, WriteWeatherField, AddBevel, AddSolidify, FractalNoise,
                             CreateBox, CreateSweptTube, ParentKeepTransform)
from HullLoft import (HullSpecification, BuildHullSide, BuildDeckSubstrate, BuildDeckPlanking,
                      BuildFrames, BuildWales, BuildBulwark, BuildTransom, DeformHull, CarveBreaches,
                      RaggedEdgeRelief, SectionPoint, DeckHeightAtOffset, DeckHeightAt, HalfBeamAt,
                      StationX)
import ShipFittings as SF
import TerrainRelief as TR
import SceneLighting as SL

SEA_FLOOR = -14.0


# ----------------------------------------------------------------------------------------------------
#                                                   SCENE SUBSTRATE
# ----------------------------------------------------------------------------------------------------

def FreshScene():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.context.scene.unit_settings.system = 'METRIC'
    return bpy.context.scene


def MakeCollection(Name):
    Collection = bpy.data.collections.new(Name)
    bpy.context.scene.collection.children.link(Collection)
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
#                                                   COLONISATION
# ----------------------------------------------------------------------------------------------------

def ScatterColonisation(Spec, Materials, Count=48, Seed=5, StationRange=(0.05, 0.95),
                        ParameterRange=(0.12, 0.9), Sides=(1.0, -1.0), ScaleRange=(0.5, 1.4),
                        Palette=("CoralRed", "CoralOchre", "CoralPink", "CoralBone")):
    """Seat branching coral and sea fans on the shell surface, oriented outward from the hull."""
    Random = np.random.default_rng(Seed)
    Parts = []
    for Index in range(Count):
        S = Random.uniform(StationRange[0], StationRange[1])
        T = Random.uniform(ParameterRange[0], ParameterRange[1])
        Sign = float(Random.choice(Sides))
        Point = SectionPoint(Spec, S, T, Sign)
        Outward = np.array([0.0, Sign * 0.35, 0.55])
        Outward = Outward / np.linalg.norm(Outward)
        Base = Point + Outward * 0.22
        Scale = Random.uniform(ScaleRange[0], ScaleRange[1])
        Material = Materials[Palette[int(Random.integers(0, len(Palette)))]]
        if Index % 4 == 3:
            Parts.append(TR.BuildCoralFan("AbyssFan%02d" % Index, Material, Base,
                                          Width=1.4 * Scale, Height=1.2 * Scale,
                                          Seed=int(Random.integers(0, 9999))))
        else:
            Parts.append(TR.BuildCoralBranches("AbyssCoral%02d" % Index, Material, Base,
                                               Seed=int(Random.integers(0, 9999)),
                                               Trunks=4, Spread=1.2 * Scale,
                                               Height=1.1 * Scale, BranchLevels=3))
    return Parts


def ScatterAlgae(Spec, Materials, Count=40, Seed=23, StationRange=(0.06, 0.94),
                 ParameterRange=(0.15, 0.95)):
    """Flattened algae film patches: low domes that break up the plate colour."""
    Random = np.random.default_rng(Seed)
    Parts = []
    for Index in range(Count):
        S = Random.uniform(StationRange[0], StationRange[1])
        T = Random.uniform(ParameterRange[0], ParameterRange[1])
        Sign = float(Random.choice((1.0, -1.0)))
        Point = SectionPoint(Spec, S, T, Sign)
        Outward = np.array([0.0, Sign * 0.4, 0.6])
        Outward /= np.linalg.norm(Outward)
        Base = Point + Outward * 0.02
        Radius = Random.uniform(0.5, 1.8)
        Parts.append(TR.BuildSiltMound("Algae%03d" % Index, Materials["AlgaeFilm"],
                                       Base, Radii=(Radius, Radius * 0.8, Radius * 0.10),
                                       Seed=int(Random.integers(0, 9999)), Columns=14))
    return Parts


def SeafloorColonisation(Materials, Count=34, Seed=11, Centre=(-4.0, -6.0), Radius=26.0):
    """Coral, sponge mounds, and kelp blades rooted on the silt around the wrecks."""
    Random = np.random.default_rng(Seed)
    Parts = []
    for Index in range(Count):
        Angle = Random.uniform(0.0, 2.0 * math.pi)
        Distance = Radius * math.sqrt(Random.uniform(0.05, 1.0))
        Position = np.array([Centre[0] + math.cos(Angle) * Distance,
                             Centre[1] + math.sin(Angle) * Distance,
                             SEA_FLOOR + 0.05])
        Scale = Random.uniform(0.5, 1.6)
        Choice = Index % 5
        if Choice == 0:
            Parts.append(TR.BuildCoralFan("FloorFan%02d" % Index, Materials["CoralPink"],
                                          Position, Width=1.6 * Scale, Height=1.3 * Scale,
                                          Seed=int(Random.integers(0, 9999))))
        elif Choice in (1, 2):
            Parts.append(TR.BuildCoralBranches("FloorCoral%02d" % Index,
                                               Materials[("CoralOchre", "CoralRed", "CoralBone")
                                                          [Index % 3]],
                                               Position, Seed=int(Random.integers(0, 9999)),
                                               Trunks=3, Spread=1.1 * Scale,
                                               Height=0.9 * Scale, BranchLevels=2))
        elif Choice == 3:
            Parts.append(TR.BuildSiltMound("FloorMound%02d" % Index, Materials["Silt"],
                                           Position, Radii=(1.8 * Scale, 1.4 * Scale,
                                                            0.45 * Scale),
                                           Seed=int(Random.integers(0, 9999))))
        else:
            for Blade in range(4):
                Offset = Position + np.array([Random.normal(0.0, 0.5), Random.normal(0.0, 0.5), 0.0])
                Parts.append(TR.BuildKelpRibbon("FloorKelp%02d_%d" % (Index, Blade),
                                                Materials["Kelp"], Offset,
                                                Height=2.4 * Scale * Random.uniform(0.7, 1.3),
                                                Width=0.28, Sway=0.7,
                                                Seed=int(Random.integers(0, 9999))))
    return Parts


# ----------------------------------------------------------------------------------------------------
#                                                   MODERN FREIGHTER
# ----------------------------------------------------------------------------------------------------

def BuildFreighterHull(Materials, Name, Spec, Breaches, WeatherSeed=3, GrooveDepth=0.045):
    Parts = []
    for Sign in (1.0, -1.0):
        Shell = BuildHullSide(Spec, Materials["SteelPaint"], Name + "Shell", Sign,
                              StationCount=84, SideCount=44, GrooveRows=6, GrooveColumns=4,
                              GrooveDepth=GrooveDepth, SmoothAngle=34.0)
        DeformHull(Shell, Sag=-0.10, DentAmplitude=0.045, DentScale=0.30, Seed=WeatherSeed,
                   BuckleAmplitude=0.022)
        CarveBreaches(Shell, Breaches)
        RaggedEdgeRelief(Shell, 0.22)
        AddSolidify(Shell, 0.12, -1.0)
        WriteWeatherField(Shell, Base=0.95, Contrast=1.7, Seed=WeatherSeed, Scale=0.8)
        Parts.append(Shell)

    Deck = BuildDeckSubstrate(Spec, Materials["SteelPrimer"], Name + "Deck", Stations=70,
                              LateralCount=24)
    WriteWeatherField(Deck, Base=0.95, Contrast=1.6, Seed=WeatherSeed + 1, Scale=0.7)
    Parts.append(Deck)

    Parts.extend(BuildBulwark(Spec, Materials["SteelPaint"], Name + "Bulwark", Height=0.75,
                              Thickness=0.08, StationRange=(0.06, 0.94),
                              CapMaterial=Materials["SteelDark"]))
    Parts.extend(BuildWales(Spec, Materials["SteelPaint"], Name + "Strake",
                            Parameters=(0.22, 0.32, 0.42, 0.52, 0.62, 0.72, 0.82, 0.91),
                            Thickness=0.045, Height=0.105))
    Parts.extend(BuildFrames(Spec, Materials["SteelDark"], Name + "Frame", Spacing=2.4,
                             Width=0.16, Thickness=0.22, Inset=0.10,
                             StationRange=(0.08, 0.92), ProfileCount=22,
                             ParameterRange=(0.06, 0.8)))
    return Parts


def BuildFreighterBow(Materials, Collection):
    """Forward half of the broken freighter, resting on its beam with the fracture face exposed."""
    SetCollection(Collection)
    Spec = HullSpecification(Length=78.0, Beam=15.0, Depth=5.6, SheerRise=0.5, BowRise=1.4,
                             SternRise=0.2, KeelRocker=0.8, ForefootRise=3.2, Camber=0.14,
                             Flare=0.035, Tumblehome=0.012, StemRake=2.2, BilgePower=3.4,
                             BilgeFlatten=2.4)
    Fracture = ((-30.0, 0.0, -1.0), (6.2, 12.0, 9.0), 0.0)
    BowBreach = ((-12.0, -7.0, 0.4), (5.0, 2.6, 2.0), 0.0)
    Parts = BuildFreighterHull(Materials, "Bow", Spec, [Fracture, BowBreach], WeatherSeed=5)

    DeckRail = [np.asarray([StationX(Spec, S), -HalfBeamAt(Spec, S) + 0.55,
                            DeckHeightAt(Spec, S) + 0.85]) for S in np.linspace(0.10, 0.86, 9)]
    Parts.append(SF.BuildRailingRun("BowRailingPort", DeckRail, Materials))
    Parts.append(SF.BuildRailingRun("BowRailingStarboard",
                                    [np.asarray([P[0], -P[1], P[2]]) for P in DeckRail], Materials))

    Parts.extend(SF.BuildPortholeRun("BowPortholes", Spec, Materials, (0.18, 0.26, 0.34),
                                     Parameter=0.82, Sides=(1.0, -1.0)))
    Parts.append(SF.BuildBollardSet("BowBollards",
                                    [np.asarray([StationX(Spec, S), Sign * (HalfBeamAt(Spec, S) - 0.9),
                                                 DeckHeightAt(Spec, S) + 0.1])
                                     for S in (0.14, 0.22) for Sign in (1.0, -1.0)], Materials))
    Parts.extend(SF.BuildWinch("BowWinch",
                               (StationX(Spec, 0.30), -2.6, DeckHeightAt(Spec, 0.30) + 0.7),
                               Materials))
    Parts.extend(ScatterColonisation(Spec, Materials, Count=58, Seed=7,
                                     StationRange=(0.08, 0.86), ScaleRange=(0.9, 2.3)))
    Parts.extend(ScatterAlgae(Spec, Materials, Count=44, Seed=31))
    Parts.append(CreateSweptTube("BowMastStump",
                                 np.asarray([[StationX(Spec, 0.74), 0.0, DeckHeightAt(Spec, 0.74)],
                                             [StationX(Spec, 0.74) + 0.4, 0.0,
                                              DeckHeightAt(Spec, 0.74) + 2.4]]),
                                 0.16, Materials["SteelDark"], Resolution=10))

    Wreck = GroupUnderEmpty("FreighterBow", [Item for Item in Parts if Item is not None],
                            (12.0, -6.0, SEA_FLOOR + 6.4),
                            (math.radians(76.0), math.radians(7.0), math.radians(-14.0)))
    return Wreck, Spec


def BuildFreighterStern(Materials, Collection):
    """After half: listing upright, funnel and wheelhouse intact, propeller and rudder exposed."""
    SetCollection(Collection)
    Spec = HullSpecification(Length=52.0, Beam=15.0, Depth=5.6, SheerRise=0.4, BowRise=0.3,
                             SternRise=0.6, KeelRocker=0.4, ForefootRise=0.3, Camber=0.14,
                             Flare=0.03, Tumblehome=0.012, StemRake=0.1, BilgePower=3.4,
                             BilgeFlatten=2.4)
    Fracture = ((26.0, 0.0, -1.0), (6.0, 12.0, 9.0), 0.0)
    SideBreach = ((6.0, 7.0, 0.2), (5.5, 2.4, 2.1), 0.0)
    Parts = BuildFreighterHull(Materials, "Stern", Spec, [Fracture, SideBreach], WeatherSeed=9)

    HouseCentre = np.array([StationX(Spec, 0.34), 0.0, DeckHeightAt(Spec, 0.34) + 2.0])
    Parts.append(CreateBox("SternWheelhouse", HouseCentre, (8.0, 9.6, 4.0),
                           Materials["SteelPrimer"], BevelWidth=0.10))
    Parts.append(CreateBox("SternBridge", HouseCentre + np.array([0.0, 0.0, 2.5]),
                           (6.2, 12.0, 1.8), Materials["SteelPrimer"], BevelWidth=0.09))
    for Side in (1.0, -1.0):
        for Index in range(6):
            Parts.append(CreateBox("SternWindow%d_%d" % (Index, int(Side)),
                                   HouseCentre + np.array([-2.4 + Index * 0.95, Side * 6.02, 0.5]),
                                   (0.82, 0.12, 0.66), Materials["PortholeGlass"]))
    Parts.extend(SF.BuildFunnel("SternFunnel", np.array([StationX(Spec, 0.20), 0.0,
                                                        DeckHeightAt(Spec, 0.20)]),
                                Materials, Height=6.8, Radius=1.6))
    Parts.extend(SF.BuildDeckCrane("SternCrane",
                                   np.array([StationX(Spec, 0.60), -3.6,
                                             DeckHeightAt(Spec, 0.60) + 0.1]),
                                   Materials, Height=8.0, Boom=12.0, Yaw=math.radians(35)))
    Parts.extend(SF.BuildContainer("SternContainer0",
                                   (StationX(Spec, 0.68), -2.8, DeckHeightAt(Spec, 0.68) + 1.4),
                                   Materials, Rotation=SF.RotationZ(-0.18), Shade=3))
    Parts.extend(SF.BuildContainer("SternContainer1",
                                   (StationX(Spec, 0.56), 3.0, DeckHeightAt(Spec, 0.56) + 1.4),
                                   Materials, Rotation=SF.RotationZ(0.22), Shade=1))
    Parts.extend(SF.BuildContainer("SternContainer2",
                                   (StationX(Spec, 0.62), 0.4, DeckHeightAt(Spec, 0.62) + 3.9),
                                   Materials, Rotation=SF.RotationZ(0.06), Shade=2))
    Parts.extend(SF.BuildPropeller("SternPropeller",
                                   np.array([StationX(Spec, 0.045), 0.0, -4.2]), Materials,
                                   Radius=1.7, Blades=4))
    Parts.append(CreateBox("SternRudder", np.array([StationX(Spec, 0.02), 0.0, -3.9]),
                           (1.6, 0.38, 3.4), Materials["RustSteel"], BevelWidth=0.05))
    Parts.append(SF.BuildLadder("SternLadder",
                                (StationX(Spec, 0.30), 6.6, DeckHeightAt(Spec, 0.30) - 1.2),
                                (StationX(Spec, 0.30), 6.6, DeckHeightAt(Spec, 0.30) + 4.4),
                                Materials))
    Parts.append(SF.BuildRailingRun("SternRailing",
                                    [np.asarray([StationX(Spec, S), HalfBeamAt(Spec, S) - 0.6,
                                                 DeckHeightAt(Spec, S) + 0.85])
                                     for S in np.linspace(0.10, 0.50, 7)], Materials))
    Parts.extend(ScatterColonisation(Spec, Materials, Count=34, Seed=13,
                                     StationRange=(0.10, 0.85), Sides=(-1.0,)))
    Parts.extend(ScatterAlgae(Spec, Materials, Count=34, Seed=29))

    Wreck = GroupUnderEmpty("FreighterStern", [Item for Item in Parts if Item is not None],
                            (-24.0, 6.0, SEA_FLOOR + 5.2),
                            (math.radians(-16.0), math.radians(4.0), math.radians(-168.0)))
    return Wreck, Spec


# ----------------------------------------------------------------------------------------------------
#                                                   WOODEN BRIG
# ----------------------------------------------------------------------------------------------------

def BuildWoodenBrig(Materials, Collection):
    """Older wooden brig collapsed on the silt: open hull, ribs, fallen mast, coral encrustation."""
    SetCollection(Collection)
    Spec = HullSpecification(Length=26.0, Beam=7.4, Depth=3.9, SheerRise=0.7, BowRise=1.2,
                             SternRise=0.45, KeelRocker=0.9, ForefootRise=1.2, Camber=0.22,
                             StemRake=1.8)
    HullBreach = ((-2.0, -3.6, -0.4), (7.5, 2.4, 2.1), 0.0)
    DeckBreach = ((3.0, 0.0, 0.9), (3.4, 2.6, 1.5), 0.0)
    Parts = []
    for Sign in (1.0, -1.0):
        Shell = BuildHullSide(Spec, Materials["HullPlanking"], "BrigShell", Sign,
                              StationCount=70, SideCount=64, StrakeCount=17,
                              StrakeDepth=0.032, StrakeSharpness=0.2)
        DeformHull(Shell, Sag=-0.45, DentAmplitude=0.07, DentScale=0.45, Seed=31,
                   BuckleAmplitude=0.03)
        CarveBreaches(Shell, [HullBreach, DeckBreach])
        RaggedEdgeRelief(Shell, 0.24)
        AddSolidify(Shell, 0.08, -1.0)
        WriteWeatherField(Shell, Base=0.9, Contrast=1.5, Seed=33, Scale=1.2)
        Parts.append(Shell)
    Deck = BuildDeckSubstrate(Spec, Materials["Timber"], "BrigDeck", Stations=60, LateralCount=20)
    CarveBreaches(Deck, [DeckBreach])
    Parts.append(Deck)
    Parts.extend(BuildFrames(Spec, Materials["TimberDark"], "BrigFrame", Spacing=0.85,
                             Width=0.20, Thickness=0.24, Inset=0.22,
                             StationRange=(0.06, 0.94)))
    Parts.extend(BuildWales(Spec, Materials["TimberDark"], "BrigWale",
                            Parameters=(0.55, 0.74), Thickness=0.06, Height=0.12))
    Parts.extend(BuildBulwark(Spec, Materials["Timber"], "BrigBulwark", Height=0.7,
                              Thickness=0.12, StationRange=(0.08, 0.5),
                              CapMaterial=Materials["TimberDark"]))
    Parts.append(BuildTransom(Spec, Materials["Timber"], "BrigTransom"))

    Base = SF.DeckPoint(Spec, 0.62, 0.0, 0.1)
    Mast, _, _ = SF.BuildMast("BrigMast", Base, 9.0, Materials, Radius=0.20, Yards=2,
                              YardWidth=5.0, Hoops=5)
    MastGroup = bpy.data.objects.new("BrigMastFall", None)
    bpy.context.scene.collection.objects.link(MastGroup)
    MastGroup.location = tuple(Base)
    ParentKeepTransform([Item for Item in Mast if Item is not None], MastGroup)
    MastGroup.rotation_euler = (math.radians(8.0), math.radians(74.0), math.radians(28.0))
    Parts.append(MastGroup)

    Parts.extend(SF.BuildRopeCoil("BrigRope", SF.DeckPoint(Spec, 0.40, 1.2, 0.1), Materials))
    Parts.extend(ScatterColonisation(Spec, Materials, Count=26, Seed=17,
                                     StationRange=(0.10, 0.92), ScaleRange=(0.4, 1.1)))
    Wreck = GroupUnderEmpty("WoodenBrig", [Item for Item in Parts if Item is not None],
                            (-4.0, -26.0, SEA_FLOOR + 2.1),
                            (math.radians(66.0), math.radians(12.0), math.radians(38.0)))
    return Wreck, Spec


# ----------------------------------------------------------------------------------------------------
#                                                   ENVIRONMENT AND LIGHT
# ----------------------------------------------------------------------------------------------------

def BuildAbyssEnvironment(Materials, Collection):
    SetCollection(Collection)
    Parts = []
    Floor = TR.BuildSeaFloor("SeaFloor", Materials["Silt"], (0.0, 0.0, SEA_FLOOR),
                            Extent=(150.0, 150.0), Columns=150, HeightScale=2.4, Seed=44,
                            RippleAmplitude=0.10)
    WriteWeatherField(Floor, Base=1.0, Contrast=1.2, Seed=21, Scale=0.06)
    Parts.append(Floor)

    Parts.append(TR.BuildReefShelf("ReefShelf", Materials["ReefRock"], (4.0, 4.0, SEA_FLOOR + 0.4),
                                   Extent=(34.0, 26.0), Columns=100, HeightScale=2.0, Seed=8))

    for Index, (Position, Radii, Seed) in enumerate([
            ((-34.0, -12.0, SEA_FLOOR + 1.0), (7.0, 5.5, 3.4), 41),
            ((30.0, 12.0, SEA_FLOOR + 0.8), (8.0, 6.0, 3.0), 43),
            ((-12.0, 20.0, SEA_FLOOR + 1.2), (5.5, 4.5, 2.6), 47),
            ((22.0, -26.0, SEA_FLOOR + 0.6), (6.0, 5.0, 2.2), 53)]):
        Parts.append(TR.BuildRockMass("ReefMass%d" % Index, Materials["ReefRock"], Position, Radii,
                                      Seed=Seed, Detail=3, Smooth=38.0))

    for Index, (Position, Radii, Seed) in enumerate([
            ((-18.0, -14.0, SEA_FLOOR + 0.3), (2.2, 1.8, 0.7), 61),
            ((6.0, -20.0, SEA_FLOOR + 0.3), (1.6, 1.4, 0.55), 67),
            ((-6.0, 14.0, SEA_FLOOR + 0.3), (2.6, 2.0, 0.8), 71)]):
        Parts.append(TR.BuildSiltMound("SiltBank%d" % Index, Materials["Silt"], Position, Radii,
                                       Seed=Seed))

    Parts.extend(SeafloorColonisation(Materials, Count=40, Seed=11, Centre=(-4.0, -6.0),
                                      Radius=30.0))

    for Index, (Position, Yaw, Tilt, Shade) in enumerate([
            ((2.0, -2.0, SEA_FLOOR + 1.3), 0.6, 0.10, 0),
            ((-6.0, -12.0, SEA_FLOOR + 1.3), -0.9, -0.06, 1),
            ((-3.0, 4.0, SEA_FLOOR + 1.3), 1.7, 0.22, 3)]):
        Parts.extend(SF.BuildContainer("SpilledContainer%d" % Index, Position, Materials,
                                       Rotation=(SF.RotationX(Tilt) @ SF.RotationZ(Yaw)),
                                       Shade=Shade))

    # 📝 Broad swell only: fine chop on a 1.333 transmission surface reads as bubble wrap from
    #    below, so the wavelength is raised and the ripple terms are damped in TerrainRelief.
    Surface = TR.BuildWaterSurface("SeaSurface", Materials["Water"], (0.0, 0.0, 7.5),
                                   Extent=110.0, Columns=190, Amplitude=0.34,
                                   Wavelength=12.0, Seed=12)
    Parts.append(Surface)
    return Parts


def BuildAbyssLighting():
    """Low sun above the surface, teal dome, absorbing water, noise-stretched shafts."""
    SunDirection = np.array([0.22, 0.26, -0.94])
    SunDirection = SunDirection / np.linalg.norm(SunDirection)
    Sun, Light = SL.BuildSun("AbyssSun", SunDirection, Energy=26.0,
                             Colour=(0.58, 0.86, 1.0), AngleDegrees=3.0)
    SL.BuildWaterWorld("AbyssWater", SurfaceColour=(0.055, 0.215, 0.255),
                       DepthColour=(0.002, 0.010, 0.018), Strength=0.90)
    SL.BuildWaterVolume("AbyssMedium", (0.0, 0.0, -2.0), (220.0, 220.0, 60.0), Density=0.0060,
                        Anisotropy=0.55, Colour=(0.022, 0.105, 0.130), ShaftScale=0.10,
                        ShaftStrength=0.90)
    # 📝 A broad overhead fill stands in for the diffuse downwelling light that keeps the near side of
    #    a submerged hull readable instead of collapsing to silhouette.
    SL.BuildAreaFill("AbyssFill", (6.0, -10.0, 6.4), (2.0, -6.0, -8.0), Energy=900.0,
                     Size=26.0, Colour=(0.42, 0.72, 0.86))
    SL.BuildAreaFill("AbyssRim", (-30.0, 16.0, 2.0), (-24.0, 6.0, -6.0), Energy=900.0,
                     Size=16.0, Colour=(0.30, 0.60, 0.78))
    return Sun


def BuildAbyssScene():
    Scene = FreshScene()
    Archive, Materials = SL.BuildMaterialArchive()
    EnvironmentCollection = MakeCollection("Environment")
    BowCollection = MakeCollection("FreighterBow")
    SternCollection = MakeCollection("FreighterStern")
    BrigCollection = MakeCollection("WoodenBrig")

    Environment = BuildAbyssEnvironment(Materials, EnvironmentCollection)
    Bow, BowSpec = BuildFreighterBow(Materials, BowCollection)
    Stern, SternSpec = BuildFreighterStern(Materials, SternCollection)
    Brig, BrigSpec = BuildWoodenBrig(Materials, BrigCollection)

    SetCollection(EnvironmentCollection)
    BuildAbyssLighting()
    return {
        "Scene": Scene,
        "Materials": Materials,
        "Bow": Bow,
        "BowSpec": BowSpec,
        "Stern": Stern,
        "SternSpec": SternSpec,
        "Brig": Brig,
        "BrigSpec": BrigSpec,
    }


if __name__ == "__main__":
    Started = time.time()
    BuildAbyssScene()
    print("abyss scene built in %.1f s" % (time.time() - Started))
