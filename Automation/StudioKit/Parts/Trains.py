#==========================================================================================================================================
#                                                             TRAINS.PY
#==========================================================================================================================================
# 🧩 Parametric SolidArc railway rolling stock & standard-gauge track kit (12 AAA flat-colour game assets).
#    Engineered to real-world 1,435 mm standard-gauge schematics with ZERO floating parts, ZERO overlapping wheel meshes,
#    open-window cast bogies with seated bolsters, and rigged animations:
#      1.  DieselFreightLocomotive  — EMD SD70ACe / GE ES44AC class Co-Co heavy diesel-electric locomotive (22.6 m)
#      2.  MetroElectricTrain       — Modern rapid-transit electric EMU lead car w/ open doorways, sliding doors & pantograph (20.6 m)
#      3.  FreightBoxcar50ft        — AAR 50' Plate F high-cube corrugated boxcar w/ sliding plug doors & hollow timber deck (17.6 m)
#      4.  IndustrialTankCar        — 29,000-gal DOT-111 pressurized tank car w/ strutted head shields, bolted dome & ladders (18.0 m)
#      5.  IntermodalWellCar        — 53' heavy drop-well flatcar carrying a corrugated 40' ISO shipping container (18.6 m)
#      6.  CommuterPassengerCoach   — Intercity regional coach w/ pierced panoramic windows, interior seats & gangways (21.3 m)
#      7.  CoalHopperCar            — AAR 100-ton 3-bay open-top coal/ore hopper w/ sloped V-chutes & coal heap (16.8 m)
#      8.  CoveredGrainHopper       — 4,750 cu.ft. 3-bay cylindrical covered grain/cement hopper w/ roof hatches & catwalk (18.2 m)
#      9.  SteelMillGondola         — 52' heavy ribbed drop-end steel mill gondola loaded w/ steel I-beams & pipe coils (17.4 m)
#     10.  HeavyBulkheadFlatcar     — 60' heavy bulkhead flatcar carrying strapped structural timber & pipeline tubes (19.6 m)
#     11.  CupolaCaboose            — Classic steel freight caboose w/ raised observation cupola, porches & stove chimney (12.8 m)
#     12.  StandardGaugeTrack       — Modular 12.0 m ballasted concrete-sleeper Vignoles I-profile track w/ Pandrol clips
#
#    Coordinate convention: metres, Z up.
#      +X = forward nose / A-end coupler,  Y = across track (±0.7175 m rail centreline),  Z = vertical up.
#      All rolling stock rests with its lowest wheel flange at exact Z = 0.000 (tread sits at Z = 0.026 m).
#      StandardGaugeTrack sits with ballast base at Z = 0.000 and railhead crown at exact Z = 0.360 m.

import math

from Assembly import Part
from Geometry import FloorFrame, Frame, FrameAt, PolygonLoop
from Parts.Common import Outline


#------------------------------------------------------------------------------------------------------------------------
#                                                STANDARD GAUGE CONSTANTS
#------------------------------------------------------------------------------------------------------------------------

RailGauge = 1.435                                                                            # international standard gauge (m)
HalfGauge = 0.5 * RailGauge                                                                  # 0.7175 m rail centreline
FlangeDrop = 0.026                                                                           # wheel flange depth below tread (m)
CouplerHeight = 0.890                                                                        # AAR Type E/F coupler centreline

#-- flat-colour PBR finish keys (defined in Materials.StudioFinishes) --------------------------------------------------
M_LocoOchre = 'RailLocoOchre'
M_LocoSlate = 'RailLocoSlate'
M_LocoCrimson = 'RailLocoCrimson'
M_Oxide = 'RailOxideRed'
M_Silver = 'RailMetroSilver'
M_Teal = 'RailMetroTeal'
M_Navy = 'RailCoachNavy'
M_Cream = 'RailCoachCream'
M_TankBlack = 'RailTankBlack'
M_Olive = 'RailContainerOlive'
M_Bogie = 'RailBogieIron'
M_Wheel = 'RailWheelSteel'
M_Rust = 'RailRustSteel'
M_Timber = 'RailTimberTie'
M_Concrete = 'RailConcreteTie'
M_Ballast = 'RailBallastGravel'
M_Glass = 'RailCabGlass'
M_Headlamp = 'RailHeadlamp'
M_TailRed = 'RailTailRed'
M_Hazard = 'RailHazardYellow'
M_Copper = 'RailCopperBus'
M_Rubber = 'RailRubberGangway'
M_Coal = 'RailCoalDark'
M_Gondola = 'RailGondolaBlue'
M_Grain = 'RailGrainSand'
M_Caboose = 'RailCabooseRed'
M_Lumber = 'RailLumberPine'


#------------------------------------------------------------------------------------------------------------------------
#                                             FRAME & PLACEMENT HELPERS
#------------------------------------------------------------------------------------------------------------------------

def Box(Kit, Caption, Material, CenterX, CenterY, BottomZ, LenX, WidthY, HeightZ, Round=0.0):
    """Axis-aligned box centred on (CenterX, CenterY) with bottom face on BottomZ."""
    return Kit.Block(Caption, Material, FloorFrame((CenterX, CenterY, BottomZ)),
                     LenX, WidthY, HeightZ, Round=Round)


def CylinderY(Kit, Caption, Material, CenterX, CenterY, CenterZ, Radius, LengthY, Inner=None, Segments=24):
    """Horizontal cylinder aligned along +Y, centred on (CenterX, CenterY, CenterZ)."""
    Origin = (CenterX, CenterY - 0.5 * LengthY, CenterZ)
    return Kit.Cylinder(Caption, Material, FrameAt(Origin, (0.0, 1.0, 0.0), (1.0, 0.0, 0.0)),
                        Radius, LengthY, Inner=Inner, Segments=Segments)


def CylinderX(Kit, Caption, Material, CenterX, CenterY, CenterZ, Radius, LengthX, Inner=None, Segments=24):
    """Horizontal cylinder aligned along +X, centred on (CenterX, CenterY, CenterZ)."""
    Origin = (CenterX - 0.5 * LengthX, CenterY, CenterZ)
    return Kit.Cylinder(Caption, Material, FrameAt(Origin, (1.0, 0.0, 0.0), (0.0, 0.0, 1.0)),
                        Radius, LengthX, Inner=Inner, Segments=Segments)


def CylinderZ(Kit, Caption, Material, CenterX, CenterY, BottomZ, Radius, HeightZ, Inner=None, Segments=20):
    """Vertical cylinder standing on BottomZ."""
    return Kit.Cylinder(Caption, Material, FloorFrame((CenterX, CenterY, BottomZ)),
                        Radius, HeightZ, Inner=Inner, Segments=Segments)


def ExtrudeSideY(Kit, Caption, Material, ProfileXZ, CenterY, ThicknessY, Round=0.0, ArcSegments=6):
    """Extrude a closed 2D (X, Z) side silhouette symmetrically across Y = CenterY ± ThicknessY/2."""
    Origin = (0.0, CenterY + 0.5 * ThicknessY, 0.0)
    Plane = Frame(Origin, (1.0, 0.0, 0.0), (0.0, 0.0, 1.0), (0.0, -1.0, 0.0))
    Loop = Outline(ProfileXZ, Round=Round)
    return Kit.Profile(Caption, Material, Plane, Loop, ThicknessY, ArcSegments=ArcSegments)


def ExtrudeEndX(Kit, Caption, Material, ProfileYZ, CenterX, LengthX, Round=0.0, ArcSegments=6):
    """Extrude a closed 2D (Y, Z) cross-section along +X centred on CenterX."""
    Origin = (CenterX - 0.5 * LengthX, 0.0, 0.0)
    Plane = Frame(Origin, (0.0, 1.0, 0.0), (0.0, 0.0, 1.0), (1.0, 0.0, 0.0))
    Loop = Outline(ProfileYZ, Round=Round)
    return Kit.Profile(Caption, Material, Plane, Loop, LengthX, ArcSegments=ArcSegments)


def ChamferedOctLoop(HalfA, HalfB, ChamferA, ChamferB=None, CenterA=0.0, CenterB=0.0):
    """8-point counter-clockwise chamfered rectangle loop (guaranteed matching vertex order for watertight Loft!)."""
    Cb = ChamferA if ChamferB is None else ChamferB
    Ca = min(ChamferA, HalfA * 0.85)
    Cb = min(Cb, HalfB * 0.85)
    Pts = [
        (CenterA - HalfA + Ca, CenterB - HalfB),
        (CenterA + HalfA - Ca, CenterB - HalfB),
        (CenterA + HalfA, CenterB - HalfB + Cb),
        (CenterA + HalfA, CenterB + HalfB - Cb),
        (CenterA + HalfA - Ca, CenterB + HalfB),
        (CenterA - HalfA + Ca, CenterB + HalfB),
        (CenterA - HalfA, CenterB + HalfB - Cb),
        (CenterA - HalfA, CenterB - HalfB + Cb),
    ]
    return PolygonLoop(Pts)


def BeveledBox(Kit, Caption, Material, CenterX, CenterY, BottomZ, LenX, WidthY, HeightZ, Chamfer=0.08):
    """True 3D 45°-chamfered/beveled prism via 4-section Loft (chamfers top, bottom & all 4 vertical edges!)."""
    C = min(Chamfer, 0.35 * min(LenX, WidthY, HeightZ))
    Hx, Hy = 0.5 * LenX, 0.5 * WidthY
    BaseFrame = FloorFrame((CenterX, CenterY, BottomZ))
    Sections = [
        (ChamferedOctLoop(Hx - C, Hy - C, C * 0.6), 0.0),
        (ChamferedOctLoop(Hx, Hy, C), C),
        (ChamferedOctLoop(Hx, Hy, C), HeightZ - C),
        (ChamferedOctLoop(Hx - C, Hy - C, C * 0.6), HeightZ),
    ]
    return Kit.Loft(Caption, Material, BaseFrame, Sections, ArcSegments=1, MatchVertices=True)


def ChamferedLoftX(Kit, Caption, Material, Stations):
    """Sculptural multi-station chamfered/beveled Loft along world +X.
       Each station is (X, HalfWidthY, ZBot, ZTop, ChamferBot, ChamferTop) producing a crisp 8-facet beveled nose/cowl."""
    X0 = Stations[0][0]
    Plane = Frame((X0, 0.0, 0.0), (0.0, 1.0, 0.0), (0.0, 0.0, 1.0), (1.0, 0.0, 0.0))
    Sections = []
    for (X, Hy, Z0, Z1, Cb, Ct) in Stations:
        CbClamped = min(Cb, Hy * 0.82, (Z1 - Z0) * 0.42)
        CtClamped = min(Ct, Hy * 0.82, (Z1 - Z0) * 0.42)
        Pts = [
            (-Hy + CbClamped, Z0),
            (Hy - CbClamped, Z0),
            (Hy, Z0 + CbClamped),
            (Hy, Z1 - CtClamped),
            (Hy - CtClamped, Z1),
            (-Hy + CtClamped, Z1),
            (-Hy, Z1 - CtClamped),
            (-Hy, Z0 + CbClamped),
        ]
        Sections.append((PolygonLoop(Pts), X - X0))
    return Kit.Loft(Caption, Material, Plane, Sections, ArcSegments=1, MatchVertices=True)


#------------------------------------------------------------------------------------------------------------------------
#                                RE-ENGINEERED ZERO-OVERLAP WHEELSETS, BOGIES & COUPLERS
#------------------------------------------------------------------------------------------------------------------------

def AddWheelset(Kit, Prefix, CenterX, WheelRadius, Segments=24, DiscBrakes=False, JournalSpanY=1.02):
    """True recessed-web flanged railway wheelset — ZERO overlapping coplanar faces or z-fighting.
       Outer machined steel tire is a hollow ring; cast dark web sits recessed inside the tire bore;
       inner flange sits cleanly inside the 1,435 mm rail gauge; journal stubs seat into sideframe boxes.
       Lowest flange point rests on exact Z = 0.000 (Segments divisible by 4)."""
    Cz = WheelRadius + FlangeDrop
    FlangeRadius = WheelRadius + FlangeDrop
    RimInner = WheelRadius * 0.74
    HubRadius = WheelRadius * 0.30
    AxleRadius = 0.084

    # Central forged steel axle between inner hubs (|Y| <= 0.650)
    CylinderY(Kit, '%s.AxleCenter' % Prefix, M_Bogie, CenterX, 0.0, Cz, AxleRadius, 1.304, Segments=16)

    for Tag, Sign in (('L', 1.0), ('R', -1.0)):
        # 1. Inner wheel flange disc (Y = 0.650 .. 0.680, seated cleanly inside ±0.7175 m rail gauge)
        CylinderY(Kit, '%s.Flange%s' % (Prefix, Tag), M_Wheel, CenterX, Sign * 0.665, Cz,
                  FlangeRadius, 0.030, Inner=RimInner, Segments=Segments)
        # 2. Machined steel outer wheel tire rim (Y = 0.680 .. 0.815, 135 mm AAR tread width, hollow bore!)
        CylinderY(Kit, '%s.Tire%s' % (Prefix, Tag), M_Wheel, CenterX, Sign * 0.7475, Cz,
                  WheelRadius, 0.135, Inner=RimInner, Segments=Segments)
        # 3. Recessed dished cast-iron wheel web plate (Y = 0.708 .. 0.782, cleanly recessed inside tire bore!)
        CylinderY(Kit, '%s.Web%s' % (Prefix, Tag), M_Bogie, CenterX, Sign * 0.745, Cz,
                  RimInner + 0.004, 0.074, Inner=HubRadius - 0.004, Segments=Segments)
        # 4. Central forged wheel hub boss (Y = 0.650 .. 0.822)
        CylinderY(Kit, '%s.Hub%s' % (Prefix, Tag), M_Bogie, CenterX, Sign * 0.736, Cz,
                  HubRadius, 0.172, Segments=16)
        # 5. Outboard roller-bearing journal stub shaft (Y = 0.822 .. JournalSpanY) seating into sideframe box
        StubLen = max(JournalSpanY - 0.820, 0.14)
        CylinderY(Kit, '%s.Stub%s' % (Prefix, Tag), M_Wheel, CenterX, Sign * (0.820 + 0.5 * StubLen), Cz,
                  0.068, StubLen, Segments=14)
        if DiscBrakes:
            # Ventilated axle-mounted brake rotor disc
            CylinderY(Kit, '%s.Disc%s' % (Prefix, Tag), M_Wheel, CenterX, Sign * 0.44, Cz,
                      WheelRadius * 0.66, 0.046, Inner=AxleRadius + 0.02, Segments=20)
            CylinderY(Kit, '%s.DiscHub%s' % (Prefix, Tag), M_Bogie, CenterX, Sign * 0.44, Cz,
                      AxleRadius + 0.045, 0.056, Segments=14)


def AddFreightBogie2Axle(Kit, Prefix, CenterX, WheelRadius=0.457, Wheelbase=1.78,
                         BolsterTopZ=0.80, WheelJointPrefix=None):
    """Open-window cast-steel Barber S-2 100-ton freight bogie.
       Sideframes have true open central spring windows housing 3 visible helical coil springs per side;
       center bolster bowl rises to exact BolsterTopZ so the carbody rests solidly with 0.0 mm gap."""
    Cz = WheelRadius + FlangeDrop
    HalfWb = 0.5 * Wheelbase
    SideY = 0.99

    for Idx, Offset in enumerate((-HalfWb, HalfWb)):
        AxX = CenterX + Offset
        if WheelJointPrefix:
            JointName = '%sAxle%d' % (WheelJointPrefix, Idx + 1)
            Kit.Joint(JointName, (AxX, 0.0, Cz), (0.0, 1.0, 0.0), Kind='Revolute', Limits=(-3600.0, 3600.0),
                      Note='Rotating standard-gauge 36-inch freight wheelset')
            with Kit.On(JointName):
                AddWheelset(Kit, '%s.W%d' % (Prefix, Idx + 1), AxX, WheelRadius, Segments=24, JournalSpanY=1.04)
        else:
            AddWheelset(Kit, '%s.W%d' % (Prefix, Idx + 1), AxX, WheelRadius, Segments=24, JournalSpanY=1.04)

    TopChordZ = Cz + 0.16
    BotChordZ = Cz - 0.25
    for Tag, Sign in (('L', 1.0), ('R', -1.0)):
        Sy = Sign * SideY
        # Open-window cast-steel sideframe truss (top chord, bottom spring plank, 2 inner columns, 2 outer axle jaws)
        Box(Kit, '%s.TopChord%s' % (Prefix, Tag), M_Bogie, CenterX, Sy, TopChordZ, Wheelbase + 0.44, 0.14, 0.14, Round=0.02)
        Box(Kit, '%s.BotPlank%s' % (Prefix, Tag), M_Bogie, CenterX, Sy, BotChordZ, 0.96, 0.18, 0.09, Round=0.015)
        for CIdx, CxOff in enumerate((-0.38, 0.38)):
            Box(Kit, '%s.WinCol%s%d' % (Prefix, Tag, CIdx), M_Bogie,
                CenterX + CxOff, Sy, BotChordZ + 0.08, 0.12, 0.14, (TopChordZ - BotChordZ) - 0.06, Round=0.015)
        # Angled lower tension struts connecting spring plank to axle journal boxes
        for EndIdx, Dir in enumerate((-1.0, 1.0)):
            AxX = CenterX + Dir * HalfWb
            Kit.Pipe('%s.Strut%s%d' % (Prefix, Tag, EndIdx), M_Bogie,
                     [(CenterX + Dir * 0.42, Sy, BotChordZ + 0.04),
                      (AxX - Dir * 0.16, Sy, Cz - 0.08)], 0.048, Segments=8)
            # Cast roller-bearing journal adapter box seated directly around the axle stub
            Box(Kit, '%s.Journal%s%d' % (Prefix, Tag, EndIdx), M_Bogie,
                AxX, Sy, Cz - 0.14, 0.30, 0.20, 0.32, Round=0.025)
            CylinderY(Kit, '%s.BearingCap%s%d' % (Prefix, Tag, EndIdx), M_Rust,
                      AxX, Sy + Sign * 0.115, Cz, 0.086, 0.055, Segments=14)
        # 3 clearly visible coil suspension springs seated INSIDE the open bolster window (zero collision!)
        for SpIdx, Sx in enumerate((-0.17, 0.0, 0.17)):
            CylinderZ(Kit, '%s.Spring%s%d' % (Prefix, Tag, SpIdx), M_Rust,
                      CenterX + Sx, Sy, BotChordZ + 0.08, 0.064, (TopChordZ - BotChordZ) - 0.10, Segments=12)

    # Transverse main bolster beam sitting atop the spring groups inside the open window
    BolsterZ = Cz + 0.04
    Box(Kit, '%s.Bolster' % Prefix, M_Bogie, CenterX, 0.0, BolsterZ, 0.48, 2.08, 0.18, Round=0.02)
    # Central kingpin center-plate bowl & side bearings rising solidly to exact BolsterTopZ!
    PedestalH = max(BolsterTopZ - (BolsterZ + 0.16), 0.10) + 0.02
    CylinderZ(Kit, '%s.CenterBowl' % Prefix, M_Bogie, CenterX, 0.0, BolsterZ + 0.16, 0.28, PedestalH, Segments=20)
    for Tag, Sign in (('L', 1.0), ('R', -1.0)):
        Box(Kit, '%s.SideBear%s' % (Prefix, Tag), M_Rust, CenterX, Sign * 0.64, BolsterZ + 0.16, 0.22, 0.16, PedestalH * 0.85)
    # Brake cross-beams & curved clasp brake shoes facing inner wheel rims
    for BIdx, Dir in enumerate((-1.0, 1.0)):
        Bx = CenterX + Dir * (HalfWb - WheelRadius - 0.06)
        Box(Kit, '%s.BrakeBeam%d' % (Prefix, BIdx), M_Bogie, Bx, 0.0, Cz - 0.05, 0.08, 1.62, 0.09)
        for Tag, Sign in (('L', 1.0), ('R', -1.0)):
            Box(Kit, '%s.BrakeShoe%s%d' % (Prefix, Tag, BIdx), M_Rust,
                Bx + Dir * 0.04, Sign * (HalfGauge + 0.03), Cz - 0.13, 0.05, 0.10, 0.26, Round=0.01)


def AddHeavyBogie3Axle(Kit, Prefix, CenterX, WheelRadius=0.533, AxleSpacing=2.04,
                       BolsterTopZ=1.48, WheelJointPrefix=None):
    """EMD HTCR-II / GE Hi-Ad Co-Co 3-axle heavy diesel locomotive bogie.
       Open cast-steel sideframes, 3 traction motor gearcases, primary chevron springs, outboard brake cylinders,
       and a full-height kingpin bolster transom seating flush into the locomotive main sill at BolsterTopZ."""
    Cz = WheelRadius + FlangeDrop
    Offsets = (-AxleSpacing, 0.0, AxleSpacing)
    SideY = 1.03

    for Idx, Offset in enumerate(Offsets):
        AxX = CenterX + Offset
        if WheelJointPrefix:
            JointName = '%sAxle%d' % (WheelJointPrefix, Idx + 1)
            Kit.Joint(JointName, (AxX, 0.0, Cz), (0.0, 1.0, 0.0), Kind='Revolute', Limits=(-3600.0, 3600.0),
                      Note='Rotating 42-inch Co-Co locomotive driving axle')
            with Kit.On(JointName):
                AddWheelset(Kit, '%s.W%d' % (Prefix, Idx + 1), AxX, WheelRadius, Segments=24, JournalSpanY=1.08)
        else:
            AddWheelset(Kit, '%s.W%d' % (Prefix, Idx + 1), AxX, WheelRadius, Segments=24, JournalSpanY=1.08)
        # Traction motor casing & gearcase tucked cleanly between wheels (|Y| <= 0.56)
        Box(Kit, '%s.TractionMotor%d' % (Prefix, Idx + 1), M_Bogie, AxX + 0.36, 0.0, Cz - 0.22,
            0.54, 1.08, 0.48, Round=0.04)

    TopZ = Cz + 0.24
    for Tag, Sign in (('L', 1.0), ('R', -1.0)):
        Sy = Sign * SideY
        # Top longitudinal cast girder & lower equalizer tie bar
        Box(Kit, '%s.TopGirder%s' % (Prefix, Tag), M_Bogie, CenterX, Sy, TopZ, 4.92, 0.16, 0.22, Round=0.025)
        Box(Kit, '%s.LowEqualizer%s' % (Prefix, Tag), M_Bogie, CenterX, Sy, Cz - 0.28, 4.44, 0.12, 0.10, Round=0.015)
        for Idx, Offset in enumerate(Offsets):
            AxX = CenterX + Offset
            # Pedestal journal box gripping axle stub
            Box(Kit, '%s.Journal%s%d' % (Prefix, Tag, Idx), M_Bogie,
                AxX, Sy, Cz - 0.18, 0.34, 0.24, 0.36, Round=0.03)
            CylinderY(Kit, '%s.JournalCap%s%d' % (Prefix, Tag, Idx), M_Rust,
                      AxX, Sy + Sign * 0.13, Cz, 0.11, 0.055, Segments=14)
            # Twin vertical primary coil springs seated cleanly between pedestal wings & top girder
            for SIdx, Sx in enumerate((-0.24, 0.24)):
                CylinderZ(Kit, '%s.PrimSpring%s%d_%d' % (Prefix, Tag, Idx, SIdx), M_Rust,
                          AxX + Sx, Sy, Cz - 0.18, 0.062, (TopZ - (Cz - 0.18)) + 0.02, Segments=10)
        # Secondary rubber bolster stacks & outboard hydraulic brake cylinders
        for BIdx, Bx in enumerate((-1.02, 1.02)):
            Box(Kit, '%s.SecPad%s%d' % (Prefix, Tag, BIdx), M_Rubber,
                CenterX + Bx, Sy, TopZ + 0.20, 0.52, 0.24, max(BolsterTopZ - (TopZ + 0.20), 0.18) + 0.02, Round=0.03)
            CylinderX(Kit, '%s.BrakeCyl%s%d' % (Prefix, Tag, BIdx), M_LocoSlate,
                      CenterX + Bx, Sy + Sign * 0.14, TopZ + 0.11, 0.095, 0.42, Segments=14)
        # Diagonal hydraulic yaw damper attached at both ends to sideframe & bolster pad
        Kit.Pipe('%s.YawDamper%s' % (Prefix, Tag), M_Hazard,
                 [(CenterX - 0.62, Sy + Sign * 0.12, TopZ + 0.08),
                  (CenterX + 0.62, Sy + Sign * 0.12, TopZ + 0.32)], 0.032, Segments=10)
        # Sand pipe descending cleanly from top girder toward leading wheel tread
        Kit.Pipe('%s.SandPipe%s' % (Prefix, Tag), M_Rust,
                 [(CenterX + 2.38, Sy, TopZ + 0.06),
                  (CenterX + 2.48, Sign * (HalfGauge + 0.03), Cz - 0.12)], 0.018, Segments=8)

    # Transverse bolster transom & kingpin saddle rising flush to BolsterTopZ (0.0 mm gap to locomotive sill!)
    TransomH = max(BolsterTopZ - TopZ, 0.30) + 0.02
    Box(Kit, '%s.Transom' % Prefix, M_Bogie, CenterX, 0.0, TopZ, 1.56, 2.08, TransomH, Round=0.03)
    for EndTag, EndOff in (('F', 2.40), ('R', -2.40)):
        Box(Kit, '%s.EndBeam%s' % (Prefix, EndTag), M_Bogie, CenterX + EndOff, 0.0, TopZ + 0.02, 0.18, 2.06, 0.18)


def AddMetroBogie2Axle(Kit, Prefix, CenterX, WheelRadius=0.430, Wheelbase=2.24,
                       BolsterTopZ=1.08, WheelJointPrefix=None):
    """Modern Bo-Bo pneumatic transit bogie with disc brakes, third-rail collector shoe & full-height air springs
       seating directly against the carbody floor at exact BolsterTopZ (0.0 mm gap)."""
    Cz = WheelRadius + FlangeDrop
    HalfWb = 0.5 * Wheelbase
    SideY = 0.96

    for Idx, Offset in enumerate((-HalfWb, HalfWb)):
        AxX = CenterX + Offset
        if WheelJointPrefix:
            JointName = '%sAxle%d' % (WheelJointPrefix, Idx + 1)
            Kit.Joint(JointName, (AxX, 0.0, Cz), (0.0, 1.0, 0.0), Kind='Revolute', Limits=(-3600.0, 3600.0),
                      Note='Rotating metro/passenger disc-braked wheelset')
            with Kit.On(JointName):
                AddWheelset(Kit, '%s.W%d' % (Prefix, Idx + 1), AxX, WheelRadius, Segments=24, DiscBrakes=True, JournalSpanY=1.01)
        else:
            AddWheelset(Kit, '%s.W%d' % (Prefix, Idx + 1), AxX, WheelRadius, Segments=24, DiscBrakes=True, JournalSpanY=1.01)

    BeamTopZ = Cz + 0.24
    AirH = max(BolsterTopZ - BeamTopZ, 0.22) + 0.02
    for Tag, Sign in (('L', 1.0), ('R', -1.0)):
        Sy = Sign * SideY
        # Welded box-beam H-frame side sill
        Box(Kit, '%s.SideBeam%s' % (Prefix, Tag), M_Bogie, CenterX, Sy, Cz + 0.04, 2.76, 0.15, 0.20, Round=0.02)
        # Axle primary chevron housings
        for Idx, Offset in enumerate((-HalfWb, HalfWb)):
            Box(Kit, '%s.Bear%s%d' % (Prefix, Tag, Idx), M_Bogie,
                CenterX + Offset, Sy, Cz - 0.12, 0.26, 0.18, 0.24, Round=0.02)
        # Pneumatic rubber secondary air-spring bellows + top mounting flange seating flush to floor!
        CylinderZ(Kit, '%s.AirSpring%s' % (Prefix, Tag), M_Rubber, CenterX, Sy, BeamTopZ - 0.01, 0.24, AirH - 0.04, Segments=20)
        CylinderZ(Kit, '%s.AirCap%s' % (Prefix, Tag), M_Silver, CenterX, Sy, BeamTopZ + AirH - 0.05, 0.27, 0.06, Segments=20)
        # Third-rail timber collector beam spanning BOTH axle bearing housings + copper contact shoe
        Box(Kit, '%s.ShoeBeam%s' % (Prefix, Tag), M_Timber, CenterX, Sy + Sign * 0.11, Cz - 0.08, Wheelbase + 0.14, 0.07, 0.09)
        Box(Kit, '%s.ShoePad%s' % (Prefix, Tag), M_Copper, CenterX, Sy + Sign * 0.17, Cz - 0.10, 0.34, 0.08, 0.06)

    Box(Kit, '%s.CrossBeam' % Prefix, M_Bogie, CenterX, 0.0, Cz + 0.05, 0.56, 1.92, 0.22, Round=0.02)
    CylinderZ(Kit, '%s.Kingpin' % Prefix, M_Bogie, CenterX, 0.0, Cz + 0.25, 0.16, AirH, Segments=16)


def AddKnuckleCoupler(Kit, Prefix, EndX, Direction, CouplerZ=CouplerHeight, SillAnchorZ=None):
    """AAR Type E/F heavy knuckle coupler with vertical draft-pocket mounting bracket anchored solidly to the car sill."""
    # Draft gear pocket housing + optional vertical riser tying cleanly into a higher car deck sill
    Box(Kit, '%s.Pocket' % Prefix, M_Bogie, EndX - Direction * 0.16, 0.0, CouplerZ - 0.15, 0.44, 0.44, 0.30, Round=0.015)
    if SillAnchorZ is not None and SillAnchorZ > CouplerZ + 0.14:
        Box(Kit, '%s.SillTie' % Prefix, M_Bogie, EndX - Direction * 0.22, 0.0, CouplerZ + 0.10,
            0.34, 0.42, (SillAnchorZ - CouplerZ) - 0.06)
    # Cast drawbar shank + curved knuckle jaw
    Box(Kit, '%s.Shank' % Prefix, M_Rust, EndX + Direction * 0.18, 0.0, CouplerZ - 0.085, 0.42, 0.18, 0.17, Round=0.015)
    Box(Kit, '%s.Head' % Prefix, M_Rust, EndX + Direction * 0.43, 0.0, CouplerZ - 0.14, 0.22, 0.30, 0.28, Round=0.03)
    Box(Kit, '%s.Knuckle' % Prefix, M_Bogie, EndX + Direction * 0.52, -Direction * 0.08, CouplerZ - 0.13,
        0.14, 0.15, 0.26, Round=0.025)
    # Uncoupling cut-lever bar anchored into pocket & side sill
    Kit.Pipe('%s.CutLever' % Prefix, M_Hazard,
             [(EndX - Direction * 0.12, -0.96, CouplerZ + 0.16),
              (EndX + Direction * 0.14, -0.96, CouplerZ + 0.04),
              (EndX + Direction * 0.14, -0.14, CouplerZ + 0.04)], 0.016, Segments=8)
    # Flexible rubber air-brake hose anchored to pocket face
    Kit.Pipe('%s.AirHose' % Prefix, M_Rubber,
             [(EndX - Direction * 0.04, 0.22, CouplerZ + 0.06),
              (EndX + Direction * 0.12, 0.28, CouplerZ - 0.12),
              (EndX + Direction * 0.24, 0.24, CouplerZ - 0.28),
              (EndX + Direction * 0.34, 0.20, CouplerZ - 0.24)], 0.022, Segments=8)


def AddScharfenbergCoupler(Kit, Prefix, EndX, Direction, CouplerZ=0.80, SillAnchorZ=1.12):
    """Modern metro Scharfenberg automatic coupler solidly tied into underframe floor."""
    Box(Kit, '%s.Mount' % Prefix, M_Bogie, EndX - Direction * 0.18, 0.0, CouplerZ - 0.10,
        0.44, 0.34, max(SillAnchorZ - (CouplerZ - 0.10), 0.26) + 0.02)
    CylinderX(Kit, '%s.Shaft' % Prefix, M_Bogie, EndX + Direction * 0.22, 0.0, CouplerZ, 0.085, 0.56, Segments=14)
    Box(Kit, '%s.Head' % Prefix, M_LocoSlate, EndX + Direction * 0.50, 0.0, CouplerZ - 0.13, 0.24, 0.34, 0.26, Round=0.03)
    Box(Kit, '%s.ElecBox' % Prefix, M_Hazard, EndX + Direction * 0.51, 0.0, CouplerZ - 0.24, 0.16, 0.26, 0.12, Round=0.01)
    CylinderX(Kit, '%s.Cone' % Prefix, M_Silver, EndX + Direction * 0.64, 0.07, CouplerZ, 0.048, 0.12, Segments=12)


def AddAirBrakeUndergear(Kit, Prefix, CenterX, SillBottomZ):
    """Standard ABDX freight air-brake reservoir, triple control valve & cylinder bracketed cleanly to the center sill."""
    Top = SillBottomZ + 0.02
    # Steel hanger straps descending from center sill clamping both reservoir & brake cylinder
    for HIdx, Hx in enumerate((-0.90, 0.0, 0.85)):
        Box(Kit, '%s.Hanger%d' % (Prefix, HIdx), M_Bogie, CenterX + Hx, 0.0, Top - 0.28, 0.10, 1.24, 0.30)
    CylinderX(Kit, '%s.Reservoir' % Prefix, M_Bogie, CenterX - 0.45, 0.48, Top - 0.20, 0.18, 1.28, Segments=14)
    CylinderX(Kit, '%s.Cylinder' % Prefix, M_Rust, CenterX + 0.46, -0.46, Top - 0.18, 0.14, 0.96, Segments=14)
    Box(Kit, '%s.Valve' % Prefix, M_LocoSlate, CenterX, 0.0, Top - 0.28, 0.38, 0.32, 0.26, Round=0.02)


def AddCornerStirrupSteps(Kit, Prefix, HalfLenX, HalfWidthY, SillBottomZ):
    """4 welded steel corner stirrup boarding steps hanging cleanly from the side sill at all 4 car corners."""
    for ExTag, DirX in (('F', 1.0), ('R', -1.0)):
        for SyTag, DirY in (('L', 1.0), ('R', -1.0)):
            Sx = DirX * (HalfLenX - 0.38)
            Sy = DirY * (HalfWidthY - 0.04)
            Kit.Pipe('%s.%s%s' % (Prefix, ExTag, SyTag), M_Hazard,
                     [(Sx - 0.16, Sy, SillBottomZ + 0.04),
                      (Sx - 0.16, Sy, SillBottomZ - 0.34),
                      (Sx + 0.16, Sy, SillBottomZ - 0.34),
                      (Sx + 0.16, Sy, SillBottomZ + 0.04)], 0.016, Segments=8)


#------------------------------------------------------------------------------------------------------------------------
#                                1. DIESEL-ELECTRIC HEAVY FREIGHT LOCOMOTIVE (SD70ACe / ES44AC)
#------------------------------------------------------------------------------------------------------------------------

def BuildDieselFreightLocomotive():
    Kit = Part(
        'DieselFreightLocomotive',
        'Heavy Diesel-Electric Freight Locomotive (Co-Co)',
        'Standard-gauge 4,300 hp Co-Co heavy-haul diesel-electric freight locomotive (EMD SD70ACe / GE ES44AC class, '
        '22.6 m over couplers) with recessed-web 42-inch wheelsets, HTCR-II bogies seated flush to main sill, wide safety '
        'cab with wipers & bracketed mirrors, corner stairwells, 4,900-gal tank, flared radiator wings & 3 cooling fans.',
        Summary='22.6 m Co-Co heavy diesel locomotive — zero-defect bogies, stairwells, wipers & spinning fans.',
    )

    DeckZ = 1.48
    DeckH = 0.24
    DeckTop = DeckZ + DeckH

    #-- Co-Co 6-axle heavy bogies seating directly into MainSill at Z = 1.48 m! ----------------------------------------
    AddHeavyBogie3Axle(Kit, 'FrontBogie', 7.15, WheelRadius=0.533, AxleSpacing=2.04,
                       BolsterTopZ=DeckZ, WheelJointPrefix='FrontBogie')
    AddHeavyBogie3Axle(Kit, 'RearBogie', -7.15, WheelRadius=0.533, AxleSpacing=2.04,
                       BolsterTopZ=DeckZ, WheelJointPrefix='RearBogie')

    #-- Heavy box-beam steel underframe deck sill & high-vis walkway curb ----------------------------------------------
    Box(Kit, 'Frame.MainSill', M_LocoSlate, 0.0, 0.0, DeckZ, 21.30, 3.06, DeckH, Round=0.02)
    for Tag, Sign in (('L', 1.0), ('R', -1.0)):
        Box(Kit, 'Frame.Stripe%s' % Tag, M_Hazard, 0.0, Sign * 1.535, DeckZ + 0.06, 21.10, 0.03, 0.09)

    #-- Underframe 4,900-gal diesel fuel tank, air-brake reservoirs, air dryers & battery boxes ------------------------
    Box(Kit, 'FuelTank.Body', M_LocoSlate, 0.0, 0.0, 0.34, 6.20, 2.38, 1.18, Round=0.14)
    for Idx, Fx in enumerate((-2.3, -0.8, 0.8, 2.3)):
        Box(Kit, 'FuelTank.Strap%d' % Idx, M_Bogie, Fx, 0.0, 0.32, 0.14, 2.44, 1.20, Round=0.04)
    for Tag, Sign in (('L', 1.0), ('R', -1.0)):
        # Twin cylindrical air brake reservoirs mounted onto fuel tank upper flank
        CylinderX(Kit, 'AirTank.%s' % Tag, M_Bogie, 0.0, Sign * 1.20, 1.24, 0.21, 4.40, Segments=16)
        Box(Kit, 'FuelTank.GaugeBox%s' % Tag, M_Hazard, 2.45, Sign * 1.21, 0.90, 0.36, 0.08, 0.26, Round=0.01)
        CylinderY(Kit, 'FuelTank.Fill%s' % Tag, M_Rust, 1.85, Sign * 1.21, 1.02, 0.085, 0.10, Segments=12)
        Box(Kit, 'BatteryBox.%s' % Tag, M_LocoSlate, 3.72, Sign * 1.12, 0.90, 1.10, 0.56, 0.62, Round=0.02)

    #-- Pilot plates, angled snowplow, MU receptacles, real enclosed corner stairwells & couplers ----------------------
    for EndTag, Dir in (('Front', 1.0), ('Rear', -1.0)):
        EndX = Dir * 10.65
        Box(Kit, 'Pilot.%sPlate' % EndTag, M_LocoSlate, EndX - Dir * 0.08, 0.0, 0.42, 0.18, 2.94, 1.12, Round=0.02)
        Box(Kit, 'Pilot.%sAntiClimber' % EndTag, M_LocoSlate, EndX + Dir * 0.14, 0.0, DeckZ - 0.02, 0.32, 2.68, 0.28, Round=0.02)
        Box(Kit, 'Pilot.%sHazardBar' % EndTag, M_Hazard, EndX + Dir * 0.29, 0.0, DeckZ + 0.04, 0.05, 2.52, 0.14)
        # MU electrical jumper box & brake pipe angle cocks on pilot face
        Box(Kit, 'Pilot.%sMuBox' % EndTag, M_Bogie, EndX + Dir * 0.04, 0.58, 1.04, 0.14, 0.22, 0.26, Round=0.02)
        if Dir > 0:
            PlowProfile = [(EndX - 0.04, 0.26), (EndX + 0.50, 0.28), (EndX + 0.22, 0.98), (EndX - 0.04, 0.98)]
            ExtrudeSideY(Kit, 'Pilot.Snowplow', M_LocoSlate, PlowProfile, 0.0, 2.58, Round=0.02)
        # Real enclosed corner boarding stairwells with side cheek stringer plates welded to MainSill!
        for SideTag, Sign in (('L', 1.0), ('R', -1.0)):
            Box(Kit, 'Steps.CheekIn%s%s' % (EndTag, SideTag), M_LocoSlate,
                EndX - Dir * 0.56, Sign * 1.10, 0.44, 0.88, 0.06, 1.08)
            Box(Kit, 'Steps.CheekOut%s%s' % (EndTag, SideTag), M_LocoSlate,
                EndX - Dir * 0.56, Sign * 1.48, 0.44, 0.88, 0.06, 1.08)
            for StepIdx, Sz in enumerate((0.48, 0.78, 1.08, 1.38)):
                Box(Kit, 'Steps.%s%s%d' % (EndTag, SideTag, StepIdx), M_Bogie,
                    EndX - Dir * (0.28 + StepIdx * 0.18), Sign * 1.29, Sz, 0.26, 0.40, 0.05)
        AddKnuckleCoupler(Kit, 'Coupler.%s' % EndTag, EndX + Dir * 0.02, Dir, SillAnchorZ=DeckZ + 0.04)

    #-- Wide-Nose Safety Cab (X = +5.58 .. +10.20 m) -------------------------------------------------------------------
    NoseSide = [(8.05, DeckTop - 0.02), (10.12, DeckTop - 0.02), (10.18, DeckTop + 1.02),
                (9.92, DeckTop + 1.56), (8.05, DeckTop + 1.66)]
    ExtrudeSideY(Kit, 'Cab.ShortNose', M_LocoOchre, NoseSide, 0.0, 2.48, Round=0.05)
    Box(Kit, 'Cab.NoseStripe', M_LocoCrimson, 9.16, 0.0, DeckTop + 0.72, 2.02, 2.52, 0.28, Round=0.02)
    # Recessed nose access door on left nose flank
    Box(Kit, 'Cab.NoseDoor', M_LocoSlate, 9.12, 1.24, DeckTop + 0.12, 0.72, 0.05, 1.32, Round=0.02)
    for Tag, Sign in (('L', 1.0), ('R', -1.0)):
        Box(Kit, 'Cab.DitchBox%s' % Tag, M_LocoSlate, 10.26, Sign * 0.92, DeckTop - 0.02, 0.24, 0.26, 0.32, Round=0.02)
        CylinderX(Kit, 'Cab.DitchLens%s' % Tag, M_Headlamp, 10.38, Sign * 0.92, DeckTop + 0.15, 0.088, 0.04, Segments=14)
    Box(Kit, 'Cab.HeadlampHousing', M_LocoSlate, 10.08, 0.0, DeckTop + 1.08, 0.24, 0.62, 0.32, Round=0.03)
    for HIdx, Hy in enumerate((-0.15, 0.15)):
        CylinderX(Kit, 'Cab.Headlamp%d' % HIdx, M_Headlamp, 10.19, Hy, DeckTop + 1.24, 0.092, 0.04, Segments=16)

    # Main wide safety cab shell
    CabProfile = [(5.58, DeckTop - 0.02), (8.36, DeckTop - 0.02), (8.36, DeckTop + 1.56),
                  (7.92, DeckTop + 2.86), (7.64, 4.66), (5.58, 4.66)]
    ExtrudeSideY(Kit, 'Cab.MainShell', M_LocoOchre, CabProfile, 0.0, 3.02, Round=0.06)
    Box(Kit, 'Cab.RoofCap', M_LocoSlate, 6.66, 0.0, 4.58, 2.20, 2.78, 0.14, Round=0.05)
    Box(Kit, 'Cab.SunVisor', M_LocoSlate, 8.08, 0.0, 4.40, 0.56, 2.66, 0.08, Round=0.02)
    Box(Kit, 'Cab.HvacPod', M_LocoSlate, 6.38, 0.0, 4.68, 0.96, 1.32, 0.20, Round=0.03)
    # PTC / GPS radio antenna fin dome on cab roof
    CylinderZ(Kit, 'Cab.PtcDome', M_Cream, 5.95, 0.55, 4.70, 0.14, 0.12, Segments=14)
    # 5-chime Leslie air horn bolted onto a solid cast manifold pedestal on Cab.RoofCap!
    Box(Kit, 'Cab.HornBase', M_Bogie, 7.22, 0.0, 4.68, 0.24, 0.54, 0.12, Round=0.02)
    for HIdx, (Hy, Hlen) in enumerate(((-0.22, 0.42), (-0.11, 0.36), (0.0, 0.48), (0.11, 0.34), (0.22, 0.28))):
        CylinderX(Kit, 'Cab.Horn%d' % HIdx, M_Rust, 7.22 + 0.5 * Hlen, Hy, 4.79, 0.044, Hlen, Segments=10)

    # Raked front windshields + wiper arms + side windows + bracket-mounted rear-view mirrors!
    WindshieldFrame = FrameAt((8.14, 0.0, 3.92), (0.94, 0.0, 0.34), (0.0, 1.0, 0.0))
    for Tag, Sign in (('L', 1.0), ('R', -1.0)):
        Kit.Block('Cab.Windshield%s' % Tag, M_Glass,
                  WindshieldFrame.ShiftedLocal((Sign * 0.62, 0.0, 0.0)), 1.06, 0.86, 0.06, Round=0.04)
        # Windshield wiper blade resting across glass
        Kit.Pipe('Cab.Wiper%s' % Tag, M_Bogie,
                 [(8.00, Sign * 0.62, 4.34), (8.24, Sign * 0.46, 3.74)], 0.015, Segments=6)
        Box(Kit, 'Cab.WindowFrame%s' % Tag, M_LocoSlate, 6.96, Sign * 1.49, 3.40, 1.72, 0.06, 0.94, Round=0.04)
        Box(Kit, 'Cab.SideWindow%s' % Tag, M_Glass, 6.96, Sign * 1.515, 3.44, 1.62, 0.04, 0.86, Round=0.04)
        # Side mirror mounted cleanly on twin tubular C-brackets anchored into cab pillar!
        Kit.Pipe('Cab.MirrorArm%s' % Tag, M_Bogie,
                 [(7.88, Sign * 1.48, 4.10), (7.92, Sign * 1.66, 4.10),
                  (7.92, Sign * 1.66, 3.66), (7.88, Sign * 1.48, 3.66)], 0.014, Segments=8)
        Box(Kit, 'Cab.Mirror%s' % Tag, M_LocoSlate, 7.92, Sign * 1.66, 3.68, 0.10, 0.14, 0.40, Round=0.02)
        Box(Kit, 'Cab.Numberboard%s' % Tag, M_Headlamp, 7.94, Sign * 0.72, 4.46, 0.14, 0.68, 0.18, Round=0.02)

    #-- Long Hood Engine Room, Dynamic Brake Blister, Flared Rear Radiator Wings & 3 Roof Cooling Fans -----------------
    Box(Kit, 'Hood.EngineBody', M_LocoOchre, -1.90, 0.0, DeckTop - 0.02, 15.10, 1.94, 2.76, Round=0.06)
    Box(Kit, 'Hood.RoofSpine', M_LocoSlate, -1.90, 0.0, 4.38, 15.00, 1.84, 0.24, Round=0.06)
    Box(Kit, 'Hood.CrimsonStripe', M_LocoCrimson, -1.90, 0.0, DeckTop + 0.72, 15.06, 1.98, 0.28)
    Box(Kit, 'Hood.DynamicBrake', M_LocoOchre, 3.80, 0.0, 3.44, 3.20, 2.38, 1.06, Round=0.05)
    Box(Kit, 'Hood.DynBrakeRoof', M_LocoSlate, 3.80, 0.0, 4.46, 3.10, 2.24, 0.18, Round=0.04)
    for BayIdx in range(9):
        Bx = -5.0 + BayIdx * 1.15
        for Tag, Sign in (('L', 1.0), ('R', -1.0)):
            Box(Kit, 'Hood.Door%s%d' % (Tag, BayIdx), M_LocoSlate, Bx, Sign * 0.98, DeckTop + 0.22,
                0.92, 0.05, 1.92, Round=0.02)
            Box(Kit, 'Hood.Louver%s%d' % (Tag, BayIdx), M_Bogie, Bx, Sign * 1.00, DeckTop + 1.54,
                0.78, 0.04, 0.44, Round=0.01)

    # Flared rear radiator cooling wings & slatted intake screens
    Box(Kit, 'Radiator.WingCore', M_LocoOchre, -7.35, 0.0, 3.36, 4.18, 2.74, 1.18, Round=0.06)
    Box(Kit, 'Radiator.WingRoof', M_LocoSlate, -7.35, 0.0, 4.48, 4.12, 2.66, 0.18, Round=0.05)
    for Tag, Sign in (('L', 1.0), ('R', -1.0)):
        Box(Kit, 'Radiator.Grille%s' % Tag, M_Bogie, -7.35, Sign * 1.38, 3.48, 3.82, 0.06, 0.88, Round=0.02)
        for SlatIdx in range(4):
            Box(Kit, 'Radiator.Slat%s%d' % (Tag, SlatIdx), M_LocoSlate, -7.35, Sign * 1.41,
                3.58 + SlatIdx * 0.20, 3.74, 0.04, 0.06)

    # Turbocharger exhaust stack with heat-shield collar
    Box(Kit, 'Hood.ExhaustCollar', M_LocoSlate, 0.55, 0.0, 4.56, 1.40, 0.86, 0.12, Round=0.04)
    Box(Kit, 'Hood.ExhaustStack', M_Rust, 0.55, 0.0, 4.64, 1.18, 0.68, 0.24, Round=0.05)
    Box(Kit, 'Hood.ExhaustBore', M_TankBlack, 0.55, 0.0, 4.86, 0.94, 0.44, 0.04)

    # 3 Rooftop radiator cooling fan shrouds + grounded central motor shafts + RIGGED spinning 6-blade fan
    Kit.Joint('RadiatorFans', (-7.35, 0.0, 4.68), (0.0, 0.0, 1.0), Kind='Revolute', Limits=(-3600.0, 3600.0),
              Note='Roof radiator cooling fans')
    for FIdx, Fx in enumerate((-8.60, -7.35, -6.10)):
        CylinderZ(Kit, 'Radiator.Shroud%d' % FIdx, M_LocoSlate, Fx, 0.0, 4.62, 0.56, 0.18, Inner=0.48, Segments=20)
        CylinderZ(Kit, 'Radiator.Shaft%d' % FIdx, M_Bogie, Fx, 0.0, 4.58, 0.13, 0.18, Segments=12)
        if FIdx == 1:
            with Kit.On('RadiatorFans'):
                Blade = Box(Kit, 'Radiator.Blade', M_Wheel, Fx + 0.24, 0.0, 4.68, 0.42, 0.11, 0.03)
                Kit.Radial(Blade, 6, (Fx, 0.0, 4.68), (0.0, 0.0, 1.0))
        else:
            Blade = Box(Kit, 'Radiator.BladeStatic%d' % FIdx, M_Wheel, Fx + 0.24, 0.0, 4.68, 0.42, 0.11, 0.03)
            Kit.Radial(Blade, 6, (Fx, 0.0, 4.68), (0.0, 0.0, 1.0))

    Box(Kit, 'Rear.LampBox', M_LocoSlate, -9.48, 0.0, 4.02, 0.16, 0.56, 0.28, Round=0.02)
    CylinderX(Kit, 'Rear.Headlamp', M_Headlamp, -9.56, 0.0, 4.16, 0.085, 0.04, Segments=14)
    for Tag, Sign in (('L', 1.0), ('R', -1.0)):
        CylinderX(Kit, 'Rear.Marker%s' % Tag, M_TailRed, -9.46, Sign * 0.72, 3.88, 0.068, 0.06, Segments=12)

    #-- Grounded perimeter yellow safety handrails & stanchions along both walkways ------------------------------------
    RailZ = DeckTop + 1.06
    for Tag, Sign in (('L', 1.0), ('R', -1.0)):
        Ry = Sign * 1.48
        Kit.Pipe('Handrail.Top%s' % Tag, M_Hazard,
                 [(5.55, Ry, RailZ), (-10.45, Ry, RailZ), (-10.45, Sign * 0.56, RailZ)], 0.022, Segments=8)
        Kit.Pipe('Handrail.Mid%s' % Tag, M_Hazard,
                 [(5.55, Ry, DeckTop + 0.56), (-10.45, Ry, DeckTop + 0.56)], 0.018, Segments=8)
        Kit.Pipe('Handrail.Front%s' % Tag, M_Hazard,
                 [(8.35, Ry, RailZ), (10.45, Ry, RailZ), (10.45, Sign * 0.56, RailZ)], 0.022, Segments=8)
        for SIdx, Sx in enumerate((-10.45, -8.8, -7.0, -5.2, -3.4, -1.6, 0.2, 2.0, 3.8, 5.55, 8.35, 10.45)):
            CylinderZ(Kit, 'Stanchion.%s%d' % (Tag, SIdx), M_LocoSlate, Sx, Ry, DeckTop - 0.02, 0.020, 1.10, Segments=8)
        # End-gate vertical stanchions at both pilots
        for EndIdx, Ex in enumerate((-10.45, 10.45)):
            CylinderZ(Kit, 'StanchionEnd.%s%d' % (Tag, EndIdx), M_LocoSlate, Ex, Sign * 0.56, DeckTop - 0.02, 0.020, 1.10, Segments=8)

    RunClip = Kit.Motion('FreightRun', 4.0, Loop=True, Note='Rolling diesel locomotive — 6 driving axles & roof fan spin',
                         Interpolation='Linear')
    for BogieTag in ('FrontBogie', 'RearBogie'):
        for AxleIdx in (1, 2, 3):
            RunClip.Track('%sAxle%d' % (BogieTag, AxleIdx), [(0.0, 0.0), (4.0, 720.0)])
    RunClip.Track('RadiatorFans', [(0.0, 0.0), (4.0, 1440.0)])
    return Kit


#------------------------------------------------------------------------------------------------------------------------
#                                2. MODERN RAPID TRANSIT METRO ELECTRIC TRAIN (EMU LEAD CAR)
#------------------------------------------------------------------------------------------------------------------------

def BuildMetroElectricTrain():
    Kit = Part(
        'MetroElectricTrain',
        'Modern Rapid-Transit Electric Metro EMU (Lead Car)',
        'Standard-gauge 20.6 m streamlined electric metro EMU lead car with grounded Bo-Bo air-spring bogies, '
        'TRUE open passenger doorway portals with rigged bi-parting sliding doors, visible interior seats & grab poles, '
        'underbody inverter fins, and a grounded articulated single-arm roof pantograph.',
        Summary='20.6 m electric metro lead car — true open door portals, visible interior & grounded pantograph.',
    )

    FloorZ = 1.08
    AddMetroBogie2Axle(Kit, 'FrontBogie', 6.35, WheelRadius=0.430, Wheelbase=2.24,
                       BolsterTopZ=FloorZ, WheelJointPrefix='FrontBogie')
    AddMetroBogie2Axle(Kit, 'RearBogie', -6.35, WheelRadius=0.430, Wheelbase=2.24,
                       BolsterTopZ=FloorZ, WheelJointPrefix='RearBogie')

    #-- Chassis floor, underbody inverter heatsink racks & lower aerodynamic skirts ------------------------------------
    Box(Kit, 'Underframe.Floor', M_LocoSlate, -0.30, 0.0, FloorZ, 18.80, 2.96, 0.18, Round=0.02)
    for BIdx, Bx in enumerate((-3.2, -1.0, 1.4, 3.4)):
        Box(Kit, 'Underbody.Equip%d' % BIdx, M_Bogie, Bx, 0.0, 0.56, 1.75, 2.24, 0.54, Round=0.03)
    for Tag, Sign in (('L', 1.0), ('R', -1.0)):
        Box(Kit, 'Skirt.Center%s' % Tag, M_LocoSlate, 0.0, Sign * 1.46, 0.62, 9.60, 0.08, 0.52, Round=0.02)
        Box(Kit, 'Skirt.Front%s' % Tag, M_LocoSlate, 8.35, Sign * 1.42, 0.62, 1.50, 0.08, 0.52, Round=0.02)
        Box(Kit, 'Skirt.Rear%s' % Tag, M_LocoSlate, -8.85, Sign * 1.44, 0.62, 1.70, 0.08, 0.52, Round=0.02)

    #-- Side Walls SPLIT into 5 Crisp Bay Piers Leaving 4 TRUE OPEN DOORWAY PORTALS per Side! --------------------------
    # Door openings centered at: -6.95, -2.65, +1.55, +5.10 (each opening 1.32 m wide: ±0.66 m)
    WallBays = [(-9.60, -7.61), (-6.29, -3.31), (-1.99, 0.89), (2.21, 4.44), (5.76, 7.60)]
    for Tag, Sign in (('L', 1.0), ('R', -1.0)):
        for BIdx, (X0, X1) in enumerate(WallBays):
            Cx = 0.5 * (X0 + X1)
            Len = X1 - X0
            # Lower solid waist wall between doorways
            Box(Kit, 'Body.Wall%s%d' % (Tag, BIdx), M_Silver, Cx, Sign * 1.43, 1.24, Len, 0.14, 0.90, Round=0.02)
            Box(Kit, 'Body.Teal%s%d' % (Tag, BIdx), M_Teal, Cx, Sign * 1.505, 1.68, Len - 0.04, 0.03, 0.34)
            # Panoramic tinted passenger window between vertical piers
            Box(Kit, 'Body.Win%s%d' % (Tag, BIdx), M_Glass, Cx, Sign * 1.44, 2.12, max(Len - 0.32, 0.40), 0.06, 1.14)
            # Vertical framing pillars flanking every doorway edge
            Box(Kit, 'Body.PostA%s%d' % (Tag, BIdx), M_Silver, X0 + 0.10, Sign * 1.44, 2.12, 0.20, 0.14, 1.16)
            Box(Kit, 'Body.PostB%s%d' % (Tag, BIdx), M_Silver, X1 - 0.10, Sign * 1.44, 2.12, 0.20, 0.14, 1.16)
        # Continuous upper cant-rail header beam above doors & windows
        Box(Kit, 'Body.UpperCant%s' % Tag, M_Silver, -1.00, Sign * 1.40, 3.24, 17.20, 0.18, 0.50, Round=0.04)
        Box(Kit, 'Body.TopStripe%s' % Tag, M_Teal, -1.00, Sign * 1.485, 3.36, 17.16, 0.03, 0.14)

    # Interior floor, longitudinal commuter benches & stainless vertical grab poles (visible through open doorways!)
    Box(Kit, 'Interior.Floor', M_LocoSlate, -1.00, 0.0, 1.24, 16.80, 2.66, 0.06)
    for Tag, Sign in (('L', 1.0), ('R', -1.0)):
        for BIdx, (X0, X1) in enumerate(WallBays[1:4]):
            Cx = 0.5 * (X0 + X1)
            Box(Kit, 'Interior.Bench%s%d' % (Tag, BIdx), M_Teal, Cx, Sign * 1.04, 1.30, (X1 - X0) - 0.20, 0.44, 0.44, Round=0.03)
    for PoleIdx, Px in enumerate((-5.0, -0.5, 3.3, 6.2)):
        CylinderZ(Kit, 'Interior.GrabPole%d' % PoleIdx, M_Silver, Px, 0.0, 1.30, 0.024, 2.40, Segments=8)

    # Vaulted rounded metro roof crown
    RoofSection = [(-1.46, 3.68), (1.46, 3.68), (1.34, 3.84), (0.98, 3.94), (-0.98, 3.94), (-1.34, 3.84)]
    ExtrudeEndX(Kit, 'Body.RoofCrown', M_Silver, RoofSection, -1.00, 17.24, Round=0.04)

    #-- RIGGED Bi-Parting Sliding Passenger Doors (slide aside to expose true open doorways!) --------------------------
    Kit.Joint('DoorsFore', (0.0, 0.0, 0.0), (1.0, 0.0, 0.0), Kind='Prismatic', Limits=(0.0, 0.62),
              Note='Forward-sliding leaves of metro bi-parting doors')
    Kit.Joint('DoorsAft', (0.0, 0.0, 0.0), (-1.0, 0.0, 0.0), Kind='Prismatic', Limits=(0.0, 0.62),
              Note='Aft-sliding leaves of metro bi-parting doors')

    DoorCenters = (-6.95, -2.65, 1.55, 5.10)
    for DIdx, Dx in enumerate(DoorCenters):
        for Tag, Sign in (('L', 1.0), ('R', -1.0)):
            Dy = Sign * 1.51
            # Overhead red door-warning beacon above every portal
            Box(Kit, 'Door.Beacon%s%d' % (Tag, DIdx), M_TailRed, Dx, Sign * 1.49, 3.28, 0.14, 0.04, 0.06)
            with Kit.On('DoorsFore'):
                Box(Kit, 'Door.ForeLeaf%s%d' % (Tag, DIdx), M_Silver, Dx + 0.34, Dy, 1.26, 0.66, 0.06, 2.00, Round=0.02)
                Box(Kit, 'Door.ForeGlass%s%d' % (Tag, DIdx), M_Glass, Dx + 0.34, Dy + Sign * 0.015, 2.18, 0.46, 0.05, 0.94, Round=0.03)
                Box(Kit, 'Door.ForeEdge%s%d' % (Tag, DIdx), M_Hazard, Dx + 0.03, Dy + Sign * 0.015, 1.28, 0.04, 0.06, 1.96)
            with Kit.On('DoorsAft'):
                Box(Kit, 'Door.AftLeaf%s%d' % (Tag, DIdx), M_Silver, Dx - 0.34, Dy, 1.26, 0.66, 0.06, 2.00, Round=0.02)
                Box(Kit, 'Door.AftGlass%s%d' % (Tag, DIdx), M_Glass, Dx - 0.34, Dy + Sign * 0.015, 2.18, 0.46, 0.05, 0.94, Round=0.03)
                Box(Kit, 'Door.AftEdge%s%d' % (Tag, DIdx), M_Hazard, Dx - 0.03, Dy + Sign * 0.015, 1.28, 0.04, 0.06, 1.96)

    #-- Aerodynamic Lead Cab Nose, Windshield Wiper, LED Pods & Scharfenberg Coupler -----------------------------------
    CabSide = [(7.52, 1.08), (9.58, 1.14), (9.76, 1.62), (9.62, 2.18),
               (9.08, 3.24), (8.46, 3.82), (7.52, 3.94)]
    ExtrudeSideY(Kit, 'Cab.AeroNose', M_Silver, CabSide, 0.0, 2.94, Round=0.08)
    MaskSide = [(8.72, 1.98), (9.68, 2.06), (9.16, 3.28), (8.46, 3.66), (8.26, 3.42)]
    ExtrudeSideY(Kit, 'Cab.WindshieldMask', M_Glass, MaskSide, 0.0, 2.52, Round=0.05)
    Kit.Pipe('Cab.Wiper', M_Bogie, [(9.50, 0.0, 2.16), (9.16, 0.44, 3.04)], 0.018, Segments=6)
    Box(Kit, 'Cab.DestDisplay', M_Headlamp, 8.94, 0.0, 3.26, 0.14, 1.62, 0.18, Round=0.02)
    for Tag, Sign in (('L', 1.0), ('R', -1.0)):
        Box(Kit, 'Cab.LightPod%s' % Tag, M_LocoSlate, 9.58, Sign * 0.94, 1.54, 0.28, 0.44, 0.24, Round=0.04)
        Box(Kit, 'Cab.HeadLed%s' % Tag, M_Headlamp, 9.72, Sign * 0.96, 1.60, 0.06, 0.26, 0.10, Round=0.02)
        Box(Kit, 'Cab.TailLed%s' % Tag, M_TailRed, 9.71, Sign * 0.78, 1.60, 0.06, 0.10, 0.10, Round=0.02)
        Box(Kit, 'Cab.CheekTeal%s' % Tag, M_Teal, 8.58, Sign * 1.48, 1.68, 2.04, 0.04, 0.34, Round=0.02)
    Box(Kit, 'Cab.FrontValance', M_LocoSlate, 9.38, 0.0, 0.62, 0.62, 2.66, 0.50, Round=0.06)
    AddScharfenbergCoupler(Kit, 'Coupler.Front', 9.52, 1.0, SillAnchorZ=FloorZ + 0.04)

    #-- Rear Diaphragm End Wall & Gangway Bellows ----------------------------------------------------------------------
    Box(Kit, 'Rear.EndWall', M_Silver, -9.62, 0.0, 1.24, 0.14, 2.94, 2.54, Round=0.04)
    Box(Kit, 'Rear.GangwayBellows', M_Rubber, -9.82, 0.0, 1.38, 0.34, 1.68, 2.26, Round=0.08)
    Box(Kit, 'Rear.GangwayDoor', M_Glass, -9.98, 0.0, 1.52, 0.06, 1.02, 1.92, Round=0.03)
    AddScharfenbergCoupler(Kit, 'Coupler.Rear', -9.65, -1.0, SillAnchorZ=FloorZ + 0.04)

    #-- Rooftop HVAC Pods, Busbars & Fully Grounded Articulated Pantograph ---------------------------------------------
    for HIdx, Hx in enumerate((-5.80, 3.80)):
        Box(Kit, 'Roof.HvacPod%d' % HIdx, M_LocoSlate, Hx, 0.0, 3.90, 3.60, 1.96, 0.32, Round=0.06)
        Box(Kit, 'Roof.HvacGrille%d' % HIdx, M_Bogie, Hx, 0.0, 4.21, 2.80, 1.32, 0.04, Round=0.02)
    for InsIdx, Ix in enumerate((-2.8, -1.2, 0.4)):
        CylinderZ(Kit, 'Roof.Insulator%d' % InsIdx, M_Cream, Ix, 0.72, 3.90, 0.055, 0.18, Segments=10)
    Kit.Pipe('Roof.Busbar', M_Copper, [(-2.8, 0.72, 4.08), (0.4, 0.72, 4.08)], 0.018, Segments=8)

    # Grounded pantograph base + 4 ceramic insulators + pivot yoke + articulated Z-arm
    Box(Kit, 'Panto.BaseFrame', M_LocoSlate, -1.00, 0.0, 3.90, 1.56, 1.24, 0.14, Round=0.02)
    Box(Kit, 'Panto.PivotYoke', M_Bogie, -1.55, 0.0, 4.02, 0.22, 0.36, 0.14, Round=0.02)
    Kit.Joint('Pantograph', (-1.00, 0.0, 4.06), (0.0, 0.0, 1.0), Kind='Prismatic', Limits=(-0.38, 0.34),
              Note='Articulated overhead catenary pantograph collector lift')
    with Kit.On('Pantograph'):
        Kit.Pipe('Panto.LowerArm', M_LocoCrimson, [(-1.55, 0.0, 4.08), (-0.30, 0.0, 4.44)], 0.032, Segments=10)
        CylinderY(Kit, 'Panto.KneeBar', M_Bogie, -0.30, 0.0, 4.44, 0.038, 0.70, Segments=12)
        Kit.Pipe('Panto.UpperArmL', M_LocoCrimson, [(-0.30, -0.32, 4.44), (-1.15, -0.32, 4.82)], 0.024, Segments=8)
        Kit.Pipe('Panto.UpperArmR', M_LocoCrimson, [(-0.30, 0.32, 4.44), (-1.15, 0.32, 4.82)], 0.024, Segments=8)
        Box(Kit, 'Panto.CollectorBow', M_Copper, -1.15, 0.0, 4.80, 0.18, 1.62, 0.06, Round=0.02)
        for Tag, Sign in (('L', 1.0), ('R', -1.0)):
            Kit.Pipe('Panto.Horn%s' % Tag, M_Silver,
                     [(-1.15, Sign * 0.78, 4.83), (-1.15, Sign * 0.96, 4.72)], 0.018, Segments=8)

    MetroClip = Kit.Motion('MetroService', 6.0, Loop=True, Note='Rolling metro wheels, door cycle & pantograph action',
                           Interpolation='Smooth')
    for BogieTag in ('FrontBogie', 'RearBogie'):
        for AxleIdx in (1, 2):
            MetroClip.Track('%sAxle%d' % (BogieTag, AxleIdx), [(0.0, 0.0), (6.0, 720.0)])
    MetroClip.Track('DoorsFore', [(0.0, 0.0), (1.2, 0.56), (3.4, 0.56), (4.6, 0.0), (6.0, 0.0)])
    MetroClip.Track('DoorsAft', [(0.0, 0.0), (1.2, 0.56), (3.4, 0.56), (4.6, 0.0), (6.0, 0.0)])
    MetroClip.Track('Pantograph', [(0.0, 0.0), (3.0, 0.24), (6.0, 0.0)])
    return Kit


#------------------------------------------------------------------------------------------------------------------------
#                                3. AAR 50' HIGH-CUBE CORRUGATED FREIGHT BOXCAR (PLATE F)
#------------------------------------------------------------------------------------------------------------------------

def BuildFreightBoxcar50ft():
    Kit = Part(
        'FreightBoxcar50ft',
        'AAR 50ft High-Cube Freight Boxcar (Plate F)',
        'Standard-gauge 17.6 m exterior-post corrugated 50-foot boxcar with grounded Barber S-2 bogies, '
        'hollow timber-floored interior, rigged 12-ft sliding plug doors with door stops & cam bars, bracketed '
        'hand-brake platform, sloped standing-seam roof, stirrup steps, and underbody ABDX air-brake gear.',
        Summary='17.6 m oxide-red high-cube boxcar — grounded bogies, ABDX brake gear & sliding plug doors.',
    )

    SillBottomZ = 0.80
    FloorZ = 1.06
    AddFreightBogie2Axle(Kit, 'FrontBogie', 5.85, WheelRadius=0.457, Wheelbase=1.78,
                         BolsterTopZ=SillBottomZ, WheelJointPrefix='FrontBogie')
    AddFreightBogie2Axle(Kit, 'RearBogie', -5.85, WheelRadius=0.457, Wheelbase=1.78,
                         BolsterTopZ=SillBottomZ, WheelJointPrefix='RearBogie')

    Box(Kit, 'Underframe.CenterSill', M_Bogie, 0.0, 0.0, SillBottomZ, 16.40, 0.44, 0.28)
    Box(Kit, 'Underframe.Deck', M_Timber, 0.0, 0.0, FloorZ, 15.60, 3.04, 0.14)
    for Cx in (-4.2, -2.1, 0.0, 2.1, 4.2):
        Box(Kit, 'Underframe.Bearer_%d' % int(Cx * 10), M_Bogie, Cx, 0.0, 0.86, 0.14, 2.94, 0.22)
    AddAirBrakeUndergear(Kit, 'Brake', 0.0, SillBottomZ)
    AddCornerStirrupSteps(Kit, 'Stirrup', 7.80, 1.54, FloorZ)

    for EndTag, Dir in (('Front', 1.0), ('Rear', -1.0)):
        AddKnuckleCoupler(Kit, 'Coupler.%s' % EndTag, Dir * 8.18, Dir, SillAnchorZ=FloorZ + 0.04)
        Box(Kit, 'End.Platform%s' % EndTag, M_Bogie, Dir * 8.00, 0.0, 1.06, 0.46, 2.86, 0.08)

    WallBottom = FloorZ + 0.14
    WallHeight = 3.44
    RoofBaseZ = WallBottom + WallHeight

    for Tag, Sign in (('L', 1.0), ('R', -1.0)):
        Wy = Sign * 1.48
        Box(Kit, 'Wall.Aft%s' % Tag, M_Oxide, -4.80, Wy, WallBottom, 6.00, 0.12, WallHeight)
        Box(Kit, 'Wall.Fore%s' % Tag, M_Oxide, 4.80, Wy, WallBottom, 6.00, 0.12, WallHeight)
        Box(Kit, 'Wall.SideSill%s' % Tag, M_Oxide, 0.0, Wy, FloorZ, 15.64, 0.16, 0.24)
        Box(Kit, 'Wall.TopPlate%s' % Tag, M_Oxide, 0.0, Wy, RoofBaseZ - 0.14, 15.64, 0.16, 0.18)
        Box(Kit, 'DoorTrack.Top%s' % Tag, M_Bogie, 1.50, Sign * 1.58, RoofBaseZ - 0.12, 7.60, 0.10, 0.12)
        Box(Kit, 'DoorTrack.Bot%s' % Tag, M_Bogie, 1.50, Sign * 1.58, FloorZ + 0.04, 7.60, 0.10, 0.10)
        # Door stop bumper block at end of roller track
        Box(Kit, 'DoorTrack.Stop%s' % Tag, M_Hazard, 5.26, Sign * 1.60, FloorZ + 0.04, 0.10, 0.12, 0.24)
        for Px in (-7.68, -6.52, -5.36, -4.20, -3.04, -1.86, 1.86, 3.04, 4.20, 5.36, 6.52, 7.68):
            Box(Kit, 'Post.%s_%d' % (Tag, int(Px * 100)), M_Oxide, Px, Sign * 1.56, WallBottom - 0.06,
                0.11, 0.09, WallHeight + 0.06, Round=0.01)

    for EndTag, Dir in (('Front', 1.0), ('Rear', -1.0)):
        Ex = Dir * 7.74
        Box(Kit, 'EndWall.%s' % EndTag, M_Oxide, Ex, 0.0, WallBottom, 0.14, 3.08, WallHeight)
        for RIdx in range(9):
            Box(Kit, 'EndRib.%s%d' % (EndTag, RIdx), M_Oxide, Ex + Dir * 0.08, 0.0,
                WallBottom + 0.24 + RIdx * 0.36, 0.06, 2.74, 0.16, Round=0.02)

    # Peaked galvanized roof + sloped transverse standing-seam battens matching the exact roof pitch!
    RoofProfile = [(-1.60, RoofBaseZ), (1.60, RoofBaseZ), (1.58, RoofBaseZ + 0.10),
                   (0.0, RoofBaseZ + 0.32), (-1.58, RoofBaseZ + 0.10)]
    ExtrudeEndX(Kit, 'Roof.Galvanized', M_Silver, RoofProfile, 0.0, 15.80, Round=0.02)
    SeamProfile = [(-1.54, RoofBaseZ + 0.08), (0.0, RoofBaseZ + 0.30), (1.54, RoofBaseZ + 0.08),
                   (1.54, RoofBaseZ + 0.14), (0.0, RoofBaseZ + 0.36), (-1.54, RoofBaseZ + 0.14)]
    for SeamIdx in range(13):
        ExtrudeEndX(Kit, 'Roof.Seam%d' % SeamIdx, M_Bogie, SeamProfile, -7.20 + SeamIdx * 1.20, 0.055)

    # End ladders anchored to end walls with standoffs + bracketed hand-brake platform & wheel
    for EndTag, Dir in (('Front', 1.0), ('Rear', -1.0)):
        Lx = Dir * 7.86
        Ly = Dir * 1.18
        for RailOff in (-0.22, 0.22):
            CylinderZ(Kit, 'Ladder.Stile%s_%d' % (EndTag, 1 if RailOff > 0 else 0), M_Hazard,
                      Lx, Ly + RailOff, 1.08, 0.018, 3.56, Segments=8)
            for StandoffZ in (1.60, 2.80, 4.10):
                Box(Kit, 'Ladder.Clip%s_%d_%d' % (EndTag, 1 if RailOff > 0 else 0, int(StandoffZ * 10)),
                    M_Bogie, Dir * 7.80, Ly + RailOff, StandoffZ, 0.12, 0.04, 0.04)
        for RungIdx in range(9):
            CylinderY(Kit, 'Ladder.Rung%s%d' % (EndTag, RungIdx), M_Hazard,
                      Lx, Ly, 1.38 + RungIdx * 0.38, 0.014, 0.44, Segments=8)

    # Bracketed B-end brake platform + gearbox housing + spoked hand-brake wheel (100% attached!)
    Box(Kit, 'BrakeWheel.Platform', M_Bogie, -7.94, -0.58, 2.74, 0.30, 0.88, 0.05)
    for BrIdx, By in enumerate((-0.94, -0.22)):
        Box(Kit, 'BrakeWheel.Bracket%d' % BrIdx, M_Bogie, -7.86, By, 2.58, 0.16, 0.05, 0.18)
    Box(Kit, 'BrakeWheel.Gearbox', M_LocoSlate, -7.86, -0.58, 3.24, 0.14, 0.26, 0.34, Round=0.02)
    CylinderX(Kit, 'BrakeWheel.Hub', M_Bogie, -7.94, -0.58, 3.42, 0.06, 0.14, Segments=10)
    CylinderX(Kit, 'BrakeWheel.Rim', M_Hazard, -7.99, -0.58, 3.42, 0.28, 0.045, Inner=0.23, Segments=18)
    Box(Kit, 'BrakeWheel.SpokeV', M_Hazard, -7.99, -0.58, 3.16, 0.03, 0.04, 0.52)
    Box(Kit, 'BrakeWheel.SpokeH', M_Hazard, -7.99, -0.58, 3.40, 0.03, 0.52, 0.04)

    #-- RIGGED 12-Foot Sliding Plug Cargo Doors ------------------------------------------------------------------------
    Kit.Joint('CargoDoor', (0.0, 0.0, 0.0), (1.0, 0.0, 0.0), Kind='Prismatic', Limits=(0.0, 3.20),
              Note='Sliding 12-foot corrugated steel freight plug doors')
    with Kit.On('CargoDoor'):
        for Tag, Sign in (('L', 1.0), ('R', -1.0)):
            Dy = Sign * 1.59
            Box(Kit, 'Door.Panel%s' % Tag, M_Oxide, 0.0, Dy, WallBottom + 0.02, 3.68, 0.10, WallHeight - 0.14, Round=0.02)
            for RibIdx in range(6):
                Box(Kit, 'Door.Rib%s%d' % (Tag, RibIdx), M_Oxide, 0.0, Dy + Sign * 0.055,
                    WallBottom + 0.32 + RibIdx * 0.52, 3.44, 0.04, 0.22, Round=0.01)
            CylinderZ(Kit, 'Door.LockBar%s' % Tag, M_Hazard, -1.52, Dy + Sign * 0.08, WallBottom + 0.35, 0.022, 2.65, Segments=8)
            Box(Kit, 'Door.Handle%s' % Tag, M_Hazard, -1.52, Dy + Sign * 0.11, WallBottom + 1.15, 0.16, 0.06, 0.26, Round=0.01)

    BoxClip = Kit.Motion('CargoLoading', 5.0, Loop=True, Note='Freight rolling + sliding cargo door cycle', Interpolation='Smooth')
    for BogieTag in ('FrontBogie', 'RearBogie'):
        for AxleIdx in (1, 2):
            BoxClip.Track('%sAxle%d' % (BogieTag, AxleIdx), [(0.0, 0.0), (5.0, 720.0)])
    BoxClip.Track('CargoDoor', [(0.0, 0.0), (1.4, 2.95), (3.2, 2.95), (4.6, 0.0), (5.0, 0.0)])
    return Kit


#------------------------------------------------------------------------------------------------------------------------
#                                4. DOT-111 PRESSURIZED INDUSTRIAL TANK CAR (29,000 GAL)
#------------------------------------------------------------------------------------------------------------------------

def BuildIndustrialTankCar():
    Kit = Part(
        'IndustrialTankCar',
        'DOT-111 29,000-Gallon Industrial Tank Car',
        'Standard-gauge 18.0 m pressurized matte-black hazardous-cargo tank car with grounded Barber S-2 bogies, '
        'strutted crash head shields, ellipsoidal lofted heads, bolted manway dome, rollover shroud, top grating '
        'catwalk, anchored curved ladders, bottom unloading skid & hazard placards.',
        Summary='18.0 m DOT-111 pressurized tank car — strutted head shields, bolted dome & grounded bogies.',
    )

    SillBottomZ = 0.84
    AddFreightBogie2Axle(Kit, 'FrontBogie', 6.20, WheelRadius=0.457, Wheelbase=1.78,
                         BolsterTopZ=SillBottomZ, WheelJointPrefix='FrontBogie')
    AddFreightBogie2Axle(Kit, 'RearBogie', -6.20, WheelRadius=0.457, Wheelbase=1.78,
                         BolsterTopZ=SillBottomZ, WheelJointPrefix='RearBogie')

    TankCz = 2.66
    TankRadius = 1.48

    for EndTag, Dir in (('Front', 1.0), ('Rear', -1.0)):
        Box(Kit, 'StubSill.%s' % EndTag, M_Bogie, Dir * 6.50, 0.0, SillBottomZ, 3.60, 0.56, 0.34)
        Box(Kit, 'EndDeck.%s' % EndTag, M_Bogie, Dir * 7.82, 0.0, 1.14, 1.06, 2.74, 0.09)
        Box(Kit, 'Saddle.%s' % EndTag, M_Bogie, Dir * 6.18, 0.0, 1.10, 0.86, 2.26, 0.64, Round=0.04)
        # Crash head shield anchored down to EndDeck via twin heavy steel stanchion pedestals!
        CylinderX(Kit, 'HeadShield.%s' % EndTag, M_TankBlack, Dir * 7.86, 0.0, TankCz, 1.44, 0.08, Segments=24)
        for StIdx, Sy in enumerate((-0.78, 0.78)):
            Box(Kit, 'HeadShieldStrut.%s%d' % (EndTag, StIdx), M_Bogie, Dir * 7.80, Sy, 1.20, 0.16, 0.16, 0.62)
        Box(Kit, 'HeadShieldTrim.%s' % EndTag, M_Hazard, Dir * 7.91, 0.0, 1.66, 0.04, 1.84, 0.14)
        Kit.Pipe('EndRail.%s' % EndTag, M_Hazard,
                 [(Dir * 7.45, -1.32, 1.18), (Dir * 8.28, -1.32, 1.18), (Dir * 8.28, -1.32, 2.18),
                  (Dir * 8.28, 1.32, 2.18), (Dir * 8.28, 1.32, 1.18), (Dir * 7.45, 1.32, 1.18)], 0.020, Segments=8)
        AddKnuckleCoupler(Kit, 'Coupler.%s' % EndTag, Dir * 8.35, Dir, SillAnchorZ=1.16)

    # Pressurized cylindrical drum + watertight ellipsoidal lofted heads
    CylinderX(Kit, 'Tank.Barrel', M_TankBlack, 0.0, 0.0, TankCz, TankRadius, 13.40, Segments=30)
    HeadSections = []
    Steps = 7
    for SIdx in range(Steps + 1):
        Theta = 0.44 * math.pi * SIdx / Steps
        Rad = max(TankRadius * math.cos(Theta), 0.24)
        Depth = 1.05 * math.sin(Theta)
        HeadSections.append((PolygonLoop([(Rad * math.cos(2.0 * math.pi * k / 28),
                                           Rad * math.sin(2.0 * math.pi * k / 28)) for k in range(28)]), Depth))
    Kit.Loft('Tank.HeadFront', M_TankBlack, FrameAt((6.68, 0.0, TankCz), (1.0, 0.0, 0.0), (0.0, 0.0, 1.0)),
             HeadSections, ArcSegments=1, MatchVertices=True)
    Kit.Loft('Tank.HeadRear', M_TankBlack, FrameAt((-6.68, 0.0, TankCz), (-1.0, 0.0, 0.0), (0.0, 0.0, 1.0)),
             HeadSections, ArcSegments=1, MatchVertices=True)

    for BIdx, Bx in enumerate((-5.20, -2.60, 0.0, 2.60, 5.20)):
        CylinderX(Kit, 'Tank.Band%d' % BIdx, M_LocoSlate, Bx, 0.0, TankCz, TankRadius + 0.032, 0.16, Segments=30)
    for HIdx, Hx in enumerate((-3.90, 3.90)):
        CylinderX(Kit, 'Tank.HazardBand%d' % HIdx, M_Hazard, Hx, 0.0, TankCz, TankRadius + 0.018, 0.24, Segments=30)
    # Diamond hazmat placard holders mounted to tank sides
    for Tag, Sign in (('L', 1.0), ('R', -1.0)):
        Box(Kit, 'Tank.Placard%s' % Tag, M_Hazard, -2.60, Sign * (TankRadius + 0.03), TankCz - 0.18, 0.42, 0.04, 0.42, Round=0.02)

    # Bolted top manway dome, rollover guard, dual pressure valves & top catwalk
    CylinderZ(Kit, 'Dome.Manway', M_LocoSlate, 0.0, 0.0, TankCz + TankRadius - 0.12, 0.56, 0.44, Segments=20)
    CylinderZ(Kit, 'Dome.Cover', M_Bogie, 0.0, 0.0, TankCz + TankRadius + 0.30, 0.62, 0.09, Segments=20)
    Bolt = CylinderZ(Kit, 'Dome.Bolt', M_Silver, 0.52, 0.0, TankCz + TankRadius + 0.38, 0.032, 0.045, Segments=6)
    Kit.Radial(Bolt, 8, (0.0, 0.0, TankCz + TankRadius + 0.38), (0.0, 0.0, 1.0))
    Box(Kit, 'Dome.RolloverGuard', M_TankBlack, 0.96, 0.0, TankCz + TankRadius - 0.08, 1.24, 0.92, 0.56, Round=0.04)
    for VIdx, Vx in enumerate((0.72, 1.18)):
        CylinderZ(Kit, 'Dome.Valve%d' % VIdx, M_Copper, Vx, 0.0, TankCz + TankRadius + 0.44, 0.09, 0.22, Segments=12)

    CatwalkZ = TankCz + TankRadius + 0.04
    Box(Kit, 'Catwalk.Grate', M_Bogie, 0.30, 0.0, CatwalkZ, 3.40, 1.48, 0.06)
    for Tag, Sign in (('L', 1.0), ('R', -1.0)):
        Kit.Pipe('Catwalk.Rail%s' % Tag, M_Hazard,
                 [(-1.35, Sign * 0.72, CatwalkZ), (-1.35, Sign * 0.72, CatwalkZ + 0.62),
                  (1.95, Sign * 0.72, CatwalkZ + 0.62), (1.95, Sign * 0.72, CatwalkZ)], 0.018, Segments=8)
        for XOff in (-0.24, 0.24):
            Kit.Pipe('Ladder.Rail%s_%d' % (Tag, 1 if XOff > 0 else 0), M_Hazard,
                     [(XOff, Sign * 1.42, 0.90), (XOff, Sign * 1.56, 1.92), (XOff, Sign * 1.58, 2.70),
                      (XOff, Sign * 1.40, 3.50), (XOff, Sign * 0.82, CatwalkZ + 0.02)], 0.018, Segments=8)
        for RungIdx, (Ry, Rz) in enumerate(((1.46, 1.18), (1.52, 1.56), (1.57, 1.94), (1.58, 2.34),
                                            (1.58, 2.72), (1.52, 3.12), (1.38, 3.50), (1.10, 3.84))):
            CylinderX(Kit, 'Ladder.Rung%s%d' % (Tag, RungIdx), M_Hazard, 0.0, Sign * Ry, Rz, 0.014, 0.48, Segments=8)

    # Bottom center unloading valve skid + grounded rear brake wheel shaft
    Box(Kit, 'Bottom.DischargeSkid', M_Bogie, 0.0, 0.0, 0.82, 1.18, 0.88, 0.46, Round=0.04)
    CylinderZ(Kit, 'Bottom.ValvePipe', M_Rust, 0.0, 0.0, 0.88, 0.14, 0.42, Segments=12)
    CylinderZ(Kit, 'Brake.Post', M_Bogie, -8.24, 0.78, 1.20, 0.032, 1.06, Segments=10)
    CylinderX(Kit, 'Brake.Wheel', M_Hazard, -8.32, 0.78, 2.24, 0.26, 0.04, Inner=0.21, Segments=16)
    Box(Kit, 'Brake.Spoke', M_Hazard, -8.32, 0.78, 2.00, 0.03, 0.04, 0.48)

    TankClip = Kit.Motion('TankRoll', 4.0, Loop=True, Note='Rolling DOT-111 tank car wheelsets', Interpolation='Linear')
    for BogieTag in ('FrontBogie', 'RearBogie'):
        for AxleIdx in (1, 2):
            TankClip.Track('%sAxle%d' % (BogieTag, AxleIdx), [(0.0, 0.0), (4.0, 720.0)])
    return Kit


#------------------------------------------------------------------------------------------------------------------------
#                                5. INTERMODAL WELL CAR + CORRUGATED 40' ISO CONTAINER
#------------------------------------------------------------------------------------------------------------------------

def BuildIntermodalWellCar():
    Kit = Part(
        'IntermodalWellCar',
        '53ft Intermodal Well Flatcar with 40ft ISO Container',
        'Standard-gauge 18.6 m low-slung heavy steel intermodal well car with grounded Barber S-2 bogies, '
        'gusseted drop-well side girders, corner grab cages, grounded knuckle couplers, and a loaded 40-foot '
        'corrugated olive ISO shipping container with corner twist-locks & cam rods.',
        Summary='18.6 m intermodal drop-well car + 40ft corrugated ISO container — grounded bogies & couplers.',
    )

    DeckBotZ = 1.06
    AddFreightBogie2Axle(Kit, 'FrontBogie', 6.65, WheelRadius=0.457, Wheelbase=1.78,
                         BolsterTopZ=DeckBotZ, WheelJointPrefix='FrontBogie')
    AddFreightBogie2Axle(Kit, 'RearBogie', -6.65, WheelRadius=0.457, Wheelbase=1.78,
                         BolsterTopZ=DeckBotZ, WheelJointPrefix='RearBogie')

    for EndTag, Dir in (('Front', 1.0), ('Rear', -1.0)):
        Box(Kit, 'Deck.%sPlatform' % EndTag, M_Hazard, Dir * 7.20, 0.0, DeckBotZ, 2.75, 2.94, 0.24, Round=0.02)
        Box(Kit, 'Deck.%sBulkhead' % EndTag, M_LocoSlate, Dir * 6.32, 0.0, 1.28, 0.26, 2.86, 0.94, Round=0.02)
        Box(Kit, 'Deck.%sGrate' % EndTag, M_Bogie, Dir * 7.55, 0.0, 1.30, 1.85, 2.66, 0.05)
        AddKnuckleCoupler(Kit, 'Coupler.%s' % EndTag, Dir * 8.62, Dir, SillAnchorZ=DeckBotZ + 0.06)

    Box(Kit, 'Well.BottomSill', M_Bogie, 0.0, 0.0, 0.54, 12.60, 2.52, 0.18)
    for Cx in (-5.0, -3.0, -1.0, 1.0, 3.0, 5.0):
        Box(Kit, 'Well.CrossBeam_%d' % int(Cx + 10), M_Bogie, Cx, 0.0, 0.46, 0.18, 2.84, 0.24)
    for Tag, Sign in (('L', 1.0), ('R', -1.0)):
        Box(Kit, 'Well.SideGirder%s' % Tag, M_Hazard, 0.0, Sign * 1.41, 0.54, 12.80, 0.22, 0.96, Round=0.02)
        Box(Kit, 'Well.TopFlange%s' % Tag, M_LocoSlate, 0.0, Sign * 1.41, 1.46, 12.90, 0.28, 0.08)
        for EndIdx, Ex in enumerate((-7.8, 7.8)):
            Kit.Pipe('Well.Grab%s%d' % (Tag, EndIdx), M_Hazard,
                     [(Ex - 0.35, Sign * 1.44, 1.30), (Ex - 0.35, Sign * 1.44, 2.18),
                      (Ex + 0.35, Sign * 1.44, 2.18), (Ex + 0.35, Sign * 1.44, 1.30)], 0.020, Segments=8)

    # 40-ft Corrugated ISO Shipping Container seated on well bottom sill at Z = 0.70 m
    ContZ = 0.70
    ContL, ContW, ContH = 12.19, 2.44, 2.59
    Box(Kit, 'ISO.Shell', M_Olive, 0.0, 0.0, ContZ, ContL, ContW, ContH, Round=0.02)
    for RibIdx in range(22):
        Rx = -5.62 + RibIdx * 0.535
        for Tag, Sign in (('L', 1.0), ('R', -1.0)):
            Box(Kit, 'ISO.Rib%s%d' % (Tag, RibIdx), M_Olive, Rx, Sign * (0.5 * ContW + 0.024),
                ContZ + 0.14, 0.22, 0.052, ContH - 0.28, Round=0.01)
    for RIdx in range(14):
        Rx = -5.50 + RIdx * 0.845
        Box(Kit, 'ISO.RoofRib%d' % RIdx, M_Olive, Rx, 0.0, ContZ + ContH - 0.01, 0.34, ContW - 0.24, 0.045, Round=0.01)
    for XSign in (-1.0, 1.0):
        for YSign in (-1.0, 1.0):
            for ZOff in (0.0, ContH - 0.20):
                Box(Kit, 'ISO.Corner_%d_%d_%d' % (int(XSign + 2), int(YSign + 2), int(ZOff * 10)),
                    M_LocoSlate, XSign * (0.5 * ContL - 0.10), YSign * (0.5 * ContW - 0.10),
                    ContZ + ZOff, 0.22, 0.22, 0.20)
    Box(Kit, 'ISO.DoorSeam', M_LocoSlate, 0.5 * ContL + 0.01, 0.0, ContZ + 0.12, 0.04, 0.06, ContH - 0.24)
    for BarIdx, By in enumerate((-0.86, -0.34, 0.34, 0.86)):
        CylinderZ(Kit, 'ISO.LockRod%d' % BarIdx, M_Silver, 0.5 * ContL + 0.045, By, ContZ + 0.14, 0.018, ContH - 0.28, Segments=8)
        Box(Kit, 'ISO.LockCam%d' % BarIdx, M_Hazard, 0.5 * ContL + 0.06, By, ContZ + 0.92, 0.05, 0.16, 0.06)

    CylinderZ(Kit, 'Brake.Post', M_Bogie, -8.40, 0.92, 1.30, 0.032, 0.76, Segments=10)
    CylinderX(Kit, 'Brake.Hub', M_Bogie, -8.44, 0.92, 2.02, 0.055, 0.12, Segments=10)
    CylinderX(Kit, 'Brake.Wheel', M_Hazard, -8.48, 0.92, 2.02, 0.25, 0.04, Inner=0.20, Segments=16)
    Box(Kit, 'Brake.Spoke', M_Hazard, -8.48, 0.92, 1.80, 0.03, 0.04, 0.44)

    WellClip = Kit.Motion('IntermodalRoll', 4.0, Loop=True, Note='Rolling intermodal well car wheelsets', Interpolation='Linear')
    for BogieTag in ('FrontBogie', 'RearBogie'):
        for AxleIdx in (1, 2):
            WellClip.Track('%sAxle%d' % (BogieTag, AxleIdx), [(0.0, 0.0), (4.0, 720.0)])
    return Kit


#------------------------------------------------------------------------------------------------------------------------
#                                6. INTERCITY COMMUTER PASSENGER COACH (21.3 m)
#------------------------------------------------------------------------------------------------------------------------

def BuildCommuterPassengerCoach():
    Kit = Part(
        'CommuterPassengerCoach',
        'Intercity Commuter Passenger Coach',
        'Standard-gauge 21.3 m regional passenger coach with grounded Bo-Bo air-spring bogies, fluted stainless '
        'lower skirt, TRUE pierced panoramic passenger windows showing 9 interior crimson seat rows, enclosed '
        'boarding stairwells, dual roof HVAC pods, and accordion inter-car gangways.',
        Summary='21.3 m two-tone intercity passenger coach — pierced windows, visible seats & grounded bogies.',
    )

    FloorZ = 1.12
    AddMetroBogie2Axle(Kit, 'FrontBogie', 7.35, WheelRadius=0.430, Wheelbase=2.30,
                       BolsterTopZ=FloorZ, WheelJointPrefix='FrontBogie')
    AddMetroBogie2Axle(Kit, 'RearBogie', -7.35, WheelRadius=0.430, Wheelbase=2.30,
                       BolsterTopZ=FloorZ, WheelJointPrefix='RearBogie')

    Box(Kit, 'Underframe.Sill', M_Bogie, 0.0, 0.0, FloorZ, 20.10, 3.00, 0.18, Round=0.02)
    for EqIdx, Ex in enumerate((-3.8, -1.3, 1.3, 3.8)):
        Box(Kit, 'Underframe.Bay%d' % EqIdx, M_LocoSlate, Ex, 0.0, 0.56, 2.05, 2.26, 0.58, Round=0.03)

    BodyL = 20.00
    for Tag, Sign in (('L', 1.0), ('R', -1.0)):
        # Fluted stainless lower skirt + navy waist band + upper navy cant-rail header
        Box(Kit, 'Coach.LowerSkirt%s' % Tag, M_Silver, 0.0, Sign * 1.44, 1.12, BodyL, 0.14, 0.88, Round=0.02)
        for FluteIdx in range(4):
            Box(Kit, 'Coach.Flute%s%d' % (Tag, FluteIdx), M_Silver, 0.0, Sign * 1.52,
                1.24 + FluteIdx * 0.18, BodyL - 0.16, 0.03, 0.07)
        Box(Kit, 'Coach.NavyWaist%s' % Tag, M_Navy, 0.0, Sign * 1.44, 1.98, BodyL, 0.14, 0.40)
        Box(Kit, 'Coach.NavyHeader%s' % Tag, M_Navy, 0.0, Sign * 1.41, 3.32, BodyL, 0.18, 0.46, Round=0.03)
        # Cream window pillars between 9 TRUE PIERCED panoramic glazed windows!
        for PIdx in range(10):
            Px = -7.65 + PIdx * 1.70
            Box(Kit, 'Coach.Pier%s%d' % (Tag, PIdx), M_Cream, Px, Sign * 1.44, 2.36, 0.42, 0.14, 0.98)
        # End cream panels framing boarding vestibules
        for EndTag, Ex in (('F', 9.00), ('R', -9.00)):
            Box(Kit, 'Coach.EndCream%s%s' % (Tag, EndTag), M_Cream, Ex, Sign * 1.44, 2.36, 2.00, 0.14, 0.98)
        # 9 Recessed glazed passenger windows
        for WIdx in range(9):
            Wx = -6.80 + WIdx * 1.70
            Box(Kit, 'Coach.WinGlass%s%d' % (Tag, WIdx), M_Glass, Wx, Sign * 1.44, 2.38, 1.30, 0.04, 0.94)
            Box(Kit, 'Coach.WinSill%s%d' % (Tag, WIdx), M_LocoSlate, Wx, Sign * 1.48, 2.36, 1.32, 0.08, 0.05)
        # End boarding vestibule doors + enclosed vertical stairwell cheeks & 2 treads (zero floating steps!)
        for EndTag, Ex in (('F', 8.95), ('R', -8.95)):
            Box(Kit, 'Coach.Door%s%s' % (Tag, EndTag), M_Navy, Ex, Sign * 1.49, 1.24, 1.04, 0.06, 2.18, Round=0.03)
            Box(Kit, 'Coach.DoorGlass%s%s' % (Tag, EndTag), M_Glass, Ex, Sign * 1.52, 2.40, 0.62, 0.04, 0.84, Round=0.04)
            for CheekOff in (-0.50, 0.50):
                Box(Kit, 'Coach.StepCheek%s%s_%d' % (Tag, EndTag, 1 if CheekOff > 0 else 0), M_Bogie,
                    Ex + CheekOff, Sign * 1.42, 0.72, 0.06, 0.24, 0.44)
            Box(Kit, 'Coach.StepBot%s%s' % (Tag, EndTag), M_Bogie, Ex, Sign * 1.42, 0.74, 1.04, 0.24, 0.06)
            Box(Kit, 'Coach.StepMid%s%s' % (Tag, EndTag), M_Bogie, Ex, Sign * 1.40, 0.94, 1.04, 0.24, 0.06)

    # Interior floor & 9 twin crimson passenger seat rows visible through pierced windows!
    Box(Kit, 'Interior.Floor', M_LocoSlate, 0.0, 0.0, 1.28, 18.80, 2.74, 0.06)
    for RowIdx in range(9):
        Rx = -6.80 + RowIdx * 1.70
        for Tag, Sign in (('L', 1.0), ('R', -1.0)):
            Box(Kit, 'Interior.Seat%s%d' % (Tag, RowIdx), M_LocoCrimson, Rx, Sign * 0.86, 1.34, 0.56, 0.94, 0.92, Round=0.05)

    RoofSection = [(-1.48, 3.74), (1.48, 3.74), (1.36, 3.92), (0.94, 4.06), (-0.94, 4.06), (-1.36, 3.92)]
    ExtrudeEndX(Kit, 'Coach.RoofCrown', M_Silver, RoofSection, 0.0, BodyL + 0.06, Round=0.05)
    for HIdx, Hx in enumerate((-5.20, 5.20)):
        Box(Kit, 'Coach.Hvac%d' % HIdx, M_Cream, Hx, 0.0, 4.00, 3.20, 1.88, 0.26, Round=0.06)

    for EndTag, Dir in (('Front', 1.0), ('Rear', -1.0)):
        Box(Kit, 'End.Wall%s' % EndTag, M_Navy, Dir * 10.02, 0.0, 1.18, 0.14, 2.98, 2.66, Round=0.04)
        Box(Kit, 'End.Gangway%s' % EndTag, M_Rubber, Dir * 10.24, 0.0, 1.36, 0.36, 1.66, 2.30, Round=0.08)
        Box(Kit, 'End.Door%s' % EndTag, M_Glass, Dir * 10.42, 0.0, 1.54, 0.05, 0.96, 1.90, Round=0.03)
        for Tag, Sign in (('L', 1.0), ('R', -1.0)):
            CylinderX(Kit, 'End.Marker%s%s' % (EndTag, Tag), M_TailRed, Dir * 10.10, Sign * 1.12, 3.32, 0.065, 0.04, Segments=12)
        AddKnuckleCoupler(Kit, 'Coupler.%s' % EndTag, Dir * 10.06, Dir, SillAnchorZ=FloorZ + 0.04)

    CoachClip = Kit.Motion('CoachRoll', 4.0, Loop=True, Note='Rolling intercity passenger coach wheelsets', Interpolation='Linear')
    for BogieTag in ('FrontBogie', 'RearBogie'):
        for AxleIdx in (1, 2):
            CoachClip.Track('%sAxle%d' % (BogieTag, AxleIdx), [(0.0, 0.0), (4.0, 720.0)])
    return Kit


#------------------------------------------------------------------------------------------------------------------------
#                                7. AAR 100-TON 3-BAY OPEN-TOP COAL / ORE HOPPER CAR [NEW]
#------------------------------------------------------------------------------------------------------------------------

def BuildCoalHopperCar():
    Kit = Part(
        'CoalHopperCar',
        'AAR 100-Ton 3-Bay Open-Top Coal Hopper Car',
        'Standard-gauge 16.8 m open-top bulk coal/ore hopper car with 3 tapered V-shaped bottom discharge chutes, '
        '13 exterior vertical steel rib stakes per side, rolled top chord rails, sloped end bulkheads, faceted bulk '
        'coal heap inside the hollow cargo tub, end ladders, hand brake & grounded Barber S-2 bogies.',
        Summary='16.8 m 3-bay open-top coal/ore hopper with sloped discharge chutes & exterior ribs.',
    )

    SillBottomZ = 0.80
    AddFreightBogie2Axle(Kit, 'FrontBogie', 5.65, WheelRadius=0.457, Wheelbase=1.78,
                         BolsterTopZ=SillBottomZ, WheelJointPrefix='FrontBogie')
    AddFreightBogie2Axle(Kit, 'RearBogie', -5.65, WheelRadius=0.457, Wheelbase=1.78,
                         BolsterTopZ=SillBottomZ, WheelJointPrefix='RearBogie')

    # Heavy center sill & end bolster plates
    Box(Kit, 'Underframe.CenterSill', M_Bogie, 0.0, 0.0, SillBottomZ, 15.60, 0.44, 0.30)
    for EndTag, Dir in (('Front', 1.0), ('Rear', -1.0)):
        Box(Kit, 'End.Deck%s' % EndTag, M_Bogie, Dir * 7.20, 0.0, 1.06, 1.24, 2.94, 0.12)
        AddKnuckleCoupler(Kit, 'Coupler.%s' % EndTag, Dir * 7.82, Dir, SillAnchorZ=1.10)
    AddCornerStirrupSteps(Kit, 'Stirrup', 7.30, 1.48, 1.08)

    # 3 Iconic tapered V-shaped bottom discharge hopper chutes hanging cleanly between the bogies!
    for BayIdx, Bx in enumerate((-2.95, 0.0, 2.95)):
        ChuteProfile = [(Bx - 1.38, 1.62), (Bx + 1.38, 1.62), (Bx + 0.62, 0.64), (Bx - 0.62, 0.64)]
        ExtrudeSideY(Kit, 'Hopper.Bay%d' % BayIdx, M_LocoSlate, ChuteProfile, 0.0, 2.74, Round=0.03)
        # Bottom clamshell dump gate & pneumatic actuator rod
        Box(Kit, 'Hopper.Gate%d' % BayIdx, M_Rust, Bx, 0.0, 0.56, 1.12, 1.48, 0.10)

    # Open-top high steel cargo tub (hollow interior from Z = 1.60 .. 3.74 m!)
    WallBot = 1.56
    WallTop = 3.74
    WallH = WallTop - WallBot
    for Tag, Sign in (('L', 1.0), ('R', -1.0)):
        Wy = Sign * 1.44
        Box(Kit, 'Tub.SideWall%s' % Tag, M_LocoSlate, 0.0, Wy, WallBot, 13.80, 0.10, WallH)
        # Heavy rolled top chord rim & lower side sill
        Box(Kit, 'Tub.TopChord%s' % Tag, M_Hazard, 0.0, Wy, WallTop - 0.10, 13.94, 0.18, 0.14, Round=0.02)
        Box(Kit, 'Tub.BotSill%s' % Tag, M_LocoSlate, 0.0, Wy, WallBot - 0.06, 13.90, 0.16, 0.14)
        # 13 rhythmic exterior vertical stiffener rib stakes per side!
        for SIdx in range(13):
            Sx = -6.60 + SIdx * 1.10
            Box(Kit, 'Tub.Stake%s%d' % (Tag, SIdx), M_LocoSlate, Sx, Sign * 1.52, WallBot - 0.04, 0.12, 0.10, WallH + 0.02)

    # Sloped interior end hopper sheets + outer structural vertical end frames
    for EndTag, Dir in (('Front', 1.0), ('Rear', -1.0)):
        SlopeEnd = [(Dir * 6.90, WallTop), (Dir * 6.72, WallTop), (Dir * 4.50, WallBot), (Dir * 4.76, WallBot)]
        ExtrudeSideY(Kit, 'Tub.SlopeSheet%s' % EndTag, M_LocoSlate, SlopeEnd, 0.0, 2.86)
        # End corner structural posts tying top chord straight down into End.Deck!
        for Tag, Sign in (('L', 1.0), ('R', -1.0)):
            Box(Kit, 'End.Post%s%s' % (EndTag, Tag), M_Bogie, Dir * 6.92, Sign * 1.42, 1.14, 0.14, 0.14, WallTop - 1.14)
        Box(Kit, 'End.Header%s' % EndTag, M_LocoSlate, Dir * 6.92, 0.0, WallTop - 0.18, 0.16, 2.94, 0.22)
        # End steel ladder
        Lx = Dir * 7.04
        for RailOff in (-0.20, 0.20):
            CylinderZ(Kit, 'Ladder.Stile%s_%d' % (EndTag, 1 if RailOff > 0 else 0), M_Hazard,
                      Lx, Dir * 1.06 + RailOff, 1.16, 0.018, WallTop - 1.18, Segments=8)
        for RungIdx in range(7):
            CylinderY(Kit, 'Ladder.Rung%s%d' % (EndTag, RungIdx), M_Hazard,
                      Lx, Dir * 1.06, 1.42 + RungIdx * 0.36, 0.014, 0.40, Segments=8)

    # Faceted dark bulk coal/ore cargo heap inside the open tub!
    CoalProfile = [(-6.20, 2.90), (-4.40, 3.82), (-1.90, 3.55), (0.0, 3.92),
                   (2.10, 3.58), (4.50, 3.84), (6.20, 2.90), (4.80, 1.66), (-4.80, 1.66)]
    ExtrudeSideY(Kit, 'Cargo.CoalHeap', M_Coal, CoalProfile, 0.0, 2.66, Round=0.06)

    # B-end hand brake wheel mounted onto rear structural frame
    Box(Kit, 'Brake.Stand', M_Bogie, -7.02, -0.58, 1.16, 0.14, 0.24, 1.65)
    CylinderX(Kit, 'Brake.Wheel', M_Hazard, -7.12, -0.58, 2.74, 0.26, 0.04, Inner=0.21, Segments=16)

    HopperClip = Kit.Motion('HopperRoll', 4.0, Loop=True, Note='Rolling 3-bay coal hopper wheelsets', Interpolation='Linear')
    for BogieTag in ('FrontBogie', 'RearBogie'):
        for AxleIdx in (1, 2):
            HopperClip.Track('%sAxle%d' % (BogieTag, AxleIdx), [(0.0, 0.0), (4.0, 720.0)])
    return Kit


#------------------------------------------------------------------------------------------------------------------------
#                                8. 4,750 CU.FT. CYLINDRICAL COVERED GRAIN / CEMENT HOPPER [NEW]
#------------------------------------------------------------------------------------------------------------------------

def BuildCoveredGrainHopper():
    Kit = Part(
        'CoveredGrainHopper',
        '4,750 cu.ft. Covered Grain & Cement Hopper',
        'Standard-gauge 18.2 m curved-side 3-bay covered bulk hopper in flat sand-beige livery with external curved '
        'body ribs, 3 underbelly discharge gates, full-length rooftop steel running board catwalk, 4 circular bolted '
        'roof loading hatches, end shear frames, ladders & grounded Barber S-2 bogies.',
        Summary='18.2 m 3-bay covered grain hopper with curved ribbed shell, roof catwalk & loading hatches.',
    )

    SillBottomZ = 0.80
    AddFreightBogie2Axle(Kit, 'FrontBogie', 6.30, WheelRadius=0.457, Wheelbase=1.78,
                         BolsterTopZ=SillBottomZ, WheelJointPrefix='FrontBogie')
    AddFreightBogie2Axle(Kit, 'RearBogie', -6.30, WheelRadius=0.457, Wheelbase=1.78,
                         BolsterTopZ=SillBottomZ, WheelJointPrefix='RearBogie')

    Box(Kit, 'Underframe.CenterSill', M_Bogie, 0.0, 0.0, SillBottomZ, 17.00, 0.46, 0.30)
    for EndTag, Dir in (('Front', 1.0), ('Rear', -1.0)):
        Box(Kit, 'End.Deck%s' % EndTag, M_Bogie, Dir * 7.80, 0.0, 1.06, 1.38, 2.94, 0.12)
        AddKnuckleCoupler(Kit, 'Coupler.%s' % EndTag, Dir * 8.50, Dir, SillAnchorZ=1.10)
    AddCornerStirrupSteps(Kit, 'Stirrup', 7.95, 1.48, 1.08)

    # Signature cylindrical curved-side hopper body cross-section (14.4 m long)
    BarrelSection = [
        (-0.88, 1.56), (0.88, 1.56), (1.46, 2.18), (1.54, 3.12),
        (1.36, 4.10), (0.72, 4.48), (-0.72, 4.48), (-1.36, 4.10),
        (-1.54, 3.12), (-1.46, 2.18),
    ]
    ExtrudeEndX(Kit, 'Hopper.BodyShell', M_Grain, BarrelSection, 0.0, 14.40, Round=0.06)

    # 9 Circumferential external structural reinforcing belly bands wrapping the curved barrel
    RibSection = [
        (-0.92, 1.54), (0.92, 1.54), (1.51, 2.18), (1.59, 3.12),
        (1.41, 4.12), (0.74, 4.52), (-0.74, 4.52), (-1.41, 4.12),
        (-1.59, 3.12), (-1.51, 2.18),
    ]
    for RIdx in range(9):
        Rx = -6.40 + RIdx * 1.60
        ExtrudeEndX(Kit, 'Hopper.Rib%d' % RIdx, M_Grain, RibSection, Rx, 0.11, Round=0.04)

    # 3 Underbelly tapered discharge hoppers + pneumatic gravity-slide outlet gates
    for BayIdx, Bx in enumerate((-3.50, 0.0, 3.50)):
        Chute = [(Bx - 1.42, 1.66), (Bx + 1.42, 1.66), (Bx + 0.54, 0.62), (Bx - 0.54, 0.62)]
        ExtrudeSideY(Kit, 'Hopper.Chute%d' % BayIdx, M_Grain, Chute, 0.0, 1.92, Round=0.03)
        Box(Kit, 'Hopper.Outlet%d' % BayIdx, M_Bogie, Bx, 0.0, 0.54, 0.96, 1.12, 0.12)

    # Heavy end shear-plate bulkheads connecting barrel ends solidly down to End.Deck
    for EndTag, Dir in (('Front', 1.0), ('Rear', -1.0)):
        for Tag, Sign in (('L', 1.0), ('R', -1.0)):
            Box(Kit, 'End.ShearPost%s%s' % (EndTag, Tag), M_Grain, Dir * 7.26, Sign * 1.38, 1.14, 0.18, 0.18, 3.18)
        Box(Kit, 'End.TopBeam%s' % EndTag, M_Grain, Dir * 7.26, 0.0, 4.18, 0.20, 2.94, 0.22)
        Box(Kit, 'End.ShearPlate%s' % EndTag, M_Oxide, Dir * 7.22, 0.0, 1.14, 0.12, 2.58, 1.10)
        # End ladders climbing up to roof running board
        Lx = Dir * 7.42
        for RailOff in (-0.20, 0.20):
            CylinderZ(Kit, 'Ladder.Stile%s_%d' % (EndTag, 1 if RailOff > 0 else 0), M_Hazard,
                      Lx, Dir * 1.04 + RailOff, 1.16, 0.018, 3.36, Segments=8)
        for RungIdx in range(9):
            CylinderY(Kit, 'Ladder.Rung%s%d' % (EndTag, RungIdx), M_Hazard,
                      Lx, Dir * 1.04, 1.40 + RungIdx * 0.36, 0.014, 0.40, Segments=8)

    # Full-length rooftop galvanized running board catwalk + 4 circular trough loading hatches
    Box(Kit, 'Roof.Catwalk', M_Silver, 0.0, 0.0, 4.52, 15.20, 0.68, 0.05)
    for SIdx, Sx in enumerate((-6.8, -4.5, -2.2, 0.0, 2.2, 4.5, 6.8)):
        Box(Kit, 'Roof.CatwalkSupport%d' % SIdx, M_Bogie, Sx, 0.0, 4.46, 0.10, 0.64, 0.08)
    for HIdx, Hx in enumerate((-4.80, -1.60, 1.60, 4.80)):
        CylinderZ(Kit, 'Roof.HatchCoaming%d' % HIdx, M_Oxide, Hx, 0.0, 4.48, 0.42, 0.22, Segments=18)
        CylinderZ(Kit, 'Roof.HatchLid%d' % HIdx, M_Silver, Hx, 0.0, 4.68, 0.46, 0.06, Segments=18)
        Box(Kit, 'Roof.HatchLatch%d' % HIdx, M_Hazard, Hx, 0.44, 4.64, 0.18, 0.10, 0.08)

    Box(Kit, 'Brake.Stand', M_Bogie, -7.36, -0.58, 1.16, 0.14, 0.24, 1.85)
    CylinderX(Kit, 'Brake.Wheel', M_Hazard, -7.46, -0.58, 2.94, 0.26, 0.04, Inner=0.21, Segments=16)

    GrainClip = Kit.Motion('GrainRoll', 4.0, Loop=True, Note='Rolling covered grain hopper wheelsets', Interpolation='Linear')
    for BogieTag in ('FrontBogie', 'RearBogie'):
        for AxleIdx in (1, 2):
            GrainClip.Track('%sAxle%d' % (BogieTag, AxleIdx), [(0.0, 0.0), (4.0, 720.0)])
    return Kit


#------------------------------------------------------------------------------------------------------------------------
#                                9. 52' HEAVY STEEL MILL / SCRAP GONDOLA CAR [NEW]
#------------------------------------------------------------------------------------------------------------------------

def BuildSteelMillGondola():
    Kit = Part(
        'SteelMillGondola',
        '52ft Heavy Steel Mill & Scrap Gondola Car',
        'Standard-gauge 17.4 m low-walled open-top steel mill gondola in slate-blue livery with 14 heavy exterior '
        'rib gussets per side, thick rolled top rail, corrugated drop-ends, grounded Barber S-2 bogies, and heavy '
        'industrial cargo of stacked structural steel I-beams & rusted pipeline coils.',
        Summary='17.4 m heavy steel mill gondola loaded with industrial steel I-beams & pipe coils.',
    )

    SillBottomZ = 0.80
    FloorZ = 1.08
    AddFreightBogie2Axle(Kit, 'FrontBogie', 5.80, WheelRadius=0.457, Wheelbase=1.78,
                         BolsterTopZ=SillBottomZ, WheelJointPrefix='FrontBogie')
    AddFreightBogie2Axle(Kit, 'RearBogie', -5.80, WheelRadius=0.457, Wheelbase=1.78,
                         BolsterTopZ=SillBottomZ, WheelJointPrefix='RearBogie')

    Box(Kit, 'Underframe.CenterSill', M_Bogie, 0.0, 0.0, SillBottomZ, 16.20, 0.46, 0.30)
    Box(Kit, 'Underframe.Floor', M_Rust, 0.0, 0.0, FloorZ, 15.60, 2.98, 0.16)
    for Cx in (-4.4, -2.2, 0.0, 2.2, 4.4):
        Box(Kit, 'Underframe.Bearer_%d' % int(Cx + 10), M_Bogie, Cx, 0.0, 0.86, 0.16, 2.92, 0.24)
    AddAirBrakeUndergear(Kit, 'Brake', 0.0, SillBottomZ)
    AddCornerStirrupSteps(Kit, 'Stirrup', 7.80, 1.50, FloorZ)

    for EndTag, Dir in (('Front', 1.0), ('Rear', -1.0)):
        AddKnuckleCoupler(Kit, 'Coupler.%s' % EndTag, Dir * 8.10, Dir, SillAnchorZ=FloorZ + 0.04)

    # Low-walled open steel cargo tub (Z = 1.22 .. 2.74 m) with 14 thick exterior gusset ribs per side
    WallBot = FloorZ + 0.14
    WallH = 1.54
    for Tag, Sign in (('L', 1.0), ('R', -1.0)):
        Wy = Sign * 1.44
        Box(Kit, 'Tub.Wall%s' % Tag, M_Gondola, 0.0, Wy, WallBot, 15.60, 0.12, WallH)
        Box(Kit, 'Tub.TopRail%s' % Tag, M_Gondola, 0.0, Wy, WallBot + WallH - 0.12, 15.72, 0.20, 0.14, Round=0.02)
        Box(Kit, 'Tub.BotSill%s' % Tag, M_Gondola, 0.0, Wy, FloorZ, 15.64, 0.18, 0.22)
        for PIdx in range(14):
            Px = -7.15 + PIdx * 1.10
            Box(Kit, 'Tub.Post%s%d' % (Tag, PIdx), M_Gondola, Px, Sign * 1.53, FloorZ + 0.06, 0.13, 0.11, WallH + 0.08, Round=0.01)

    for EndTag, Dir in (('Front', 1.0), ('Rear', -1.0)):
        Ex = Dir * 7.74
        Box(Kit, 'Tub.EndWall%s' % EndTag, M_Gondola, Ex, 0.0, WallBot, 0.14, 2.98, WallH)
        for RIdx in range(4):
            Box(Kit, 'Tub.EndRib%s%d' % (EndTag, RIdx), M_Gondola, Ex + Dir * 0.08, 0.0,
                WallBot + 0.22 + RIdx * 0.34, 0.06, 2.66, 0.14)

    # Heavy Industrial Cargo inside the open gondola bed: timber dunnage + stacked steel girders & large steel pipes!
    for Dx in (-5.4, -2.0, 2.0, 5.4):
        Box(Kit, 'Cargo.Dunnage_%d' % int(Dx + 10), M_Timber, Dx, 0.0, WallBot, 0.26, 2.62, 0.18)
    # 3 Massive horizontal steel pipeline tubes on the rear half
    for PIdx, (Py, Pz) in enumerate(((-0.74, WallBot + 0.56), (0.0, WallBot + 0.56), (0.74, WallBot + 0.56),
                                     (-0.37, WallBot + 1.18), (0.37, WallBot + 1.18))):
        CylinderX(Kit, 'Cargo.SteelPipe%d' % PIdx, M_Rust if PIdx % 2 else M_Silver,
                  -3.10, Py, Pz, 0.35, 8.20, Inner=0.28, Segments=16)
    # Stacked structural steel I-beam girders on the forward half
    for GIdx, Gy in enumerate((-0.88, -0.30, 0.30, 0.88)):
        Box(Kit, 'Cargo.BeamBot%d' % GIdx, M_LocoSlate, 4.10, Gy, WallBot + 0.18, 6.20, 0.34, 0.42)
        Box(Kit, 'Cargo.BeamTop%d' % GIdx, M_Rust, 4.10, Gy, WallBot + 0.60, 5.80, 0.30, 0.38)

    # Rear end hand-brake wheel
    Box(Kit, 'Brake.Box', M_Bogie, -7.86, -0.78, 1.98, 0.14, 0.26, 0.34)
    CylinderX(Kit, 'Brake.Wheel', M_Hazard, -7.96, -0.78, 2.16, 0.25, 0.04, Inner=0.20, Segments=16)

    GondClip = Kit.Motion('GondolaRoll', 4.0, Loop=True, Note='Rolling steel mill gondola wheelsets', Interpolation='Linear')
    for BogieTag in ('FrontBogie', 'RearBogie'):
        for AxleIdx in (1, 2):
            GondClip.Track('%sAxle%d' % (BogieTag, AxleIdx), [(0.0, 0.0), (4.0, 720.0)])
    return Kit


#------------------------------------------------------------------------------------------------------------------------
#                                10. 60' HEAVY BULKHEAD FLATCAR WITH TIMBER & PIPE CARGO [NEW]
#------------------------------------------------------------------------------------------------------------------------

def BuildHeavyBulkheadFlatcar():
    Kit = Part(
        'HeavyBulkheadFlatcar',
        '60ft Heavy Bulkhead Flatcar with Timber Cargo',
        'Standard-gauge 19.6 m heavy fishbelly bulkhead flatcar with planked timber deck, gusseted 3.4 m steel end '
        'bulkheads, side stake pockets, grounded Barber S-2 bogies, and strapped bundles of structural pine timber '
        'beams secured by steel tie-down bands.',
        Summary='19.6 m heavy bulkhead flatcar carrying banded stacks of structural pine timber.',
    )

    SillBottomZ = 0.80
    DeckZ = 1.10
    AddFreightBogie2Axle(Kit, 'FrontBogie', 6.85, WheelRadius=0.457, Wheelbase=1.78,
                         BolsterTopZ=SillBottomZ, WheelJointPrefix='FrontBogie')
    AddFreightBogie2Axle(Kit, 'RearBogie', -6.85, WheelRadius=0.457, Wheelbase=1.78,
                         BolsterTopZ=SillBottomZ, WheelJointPrefix='RearBogie')

    # Fishbelly deep steel center sill & planked timber flatcar deck
    FishProfile = [(-9.20, 1.12), (9.20, 1.12), (9.20, 0.80), (4.80, 0.80),
                   (3.60, 0.56), (-3.60, 0.56), (-4.80, 0.80), (-9.20, 0.80)]
    ExtrudeSideY(Kit, 'Frame.FishbellySill', M_Bogie, FishProfile, 0.0, 0.54)
    Box(Kit, 'Deck.SteelEdge', M_LocoOchre, 0.0, 0.0, DeckZ, 18.40, 3.04, 0.22, Round=0.02)
    Box(Kit, 'Deck.TimberPlanks', M_Timber, 0.0, 0.0, DeckZ + 0.18, 17.60, 2.86, 0.08)
    for Cx in (-4.8, -2.4, 0.0, 2.4, 4.8):
        Box(Kit, 'Frame.CrossBeam_%d' % int(Cx + 10), M_Bogie, Cx, 0.0, 0.86, 0.16, 2.94, 0.24)
    AddAirBrakeUndergear(Kit, 'Brake', 0.0, SillBottomZ)
    AddCornerStirrupSteps(Kit, 'Stirrup', 9.05, 1.52, DeckZ)

    # Side stake pockets along deck rails
    for Tag, Sign in (('L', 1.0), ('R', -1.0)):
        for PIdx in range(11):
            Px = -7.50 + PIdx * 1.50
            Box(Kit, 'Deck.Pocket%s%d' % (Tag, PIdx), M_Bogie, Px, Sign * 1.55, DeckZ + 0.02, 0.14, 0.09, 0.18)

    # Towering 3.3 m ribbed steel end bulkheads braced with triangular gussets!
    BulkH = 3.28
    for EndTag, Dir in (('Front', 1.0), ('Rear', -1.0)):
        Bx = Dir * 8.66
        Box(Kit, 'Bulkhead.Wall%s' % EndTag, M_LocoOchre, Bx, 0.0, DeckZ + 0.20, 0.18, 3.00, BulkH, Round=0.02)
        for Py in (-1.38, -0.46, 0.46, 1.38):
            Box(Kit, 'Bulkhead.Rib%s_%d' % (EndTag, int((Py + 2) * 10)), M_LocoSlate,
                Bx + Dir * 0.12, Py, DeckZ + 0.20, 0.14, 0.14, BulkH)
        # Triangular outer brace gussets anchoring bulkhead to deck sill
        for Tag, Sign in (('L', 1.0), ('R', -1.0)):
            Gusset = [(Bx + Dir * 0.08, DeckZ + 0.20), (Bx + Dir * 0.56, DeckZ + 0.20), (Bx + Dir * 0.08, DeckZ + 1.48)]
            ExtrudeSideY(Kit, 'Bulkhead.Gusset%s%s' % (EndTag, Tag), M_LocoSlate, Gusset, Sign * 1.38, 0.14)
        AddKnuckleCoupler(Kit, 'Coupler.%s' % EndTag, Dir * 9.22, Dir, SillAnchorZ=DeckZ + 0.06)

    # Banded stacks of structural pine timber cargo loaded onto the flatcar deck!
    DeckSurface = DeckZ + 0.26
    for StackIdx, Sx in enumerate((-5.20, 0.0, 5.20)):
        # Bottom dunnage skids
        for OffX in (-1.8, 0.0, 1.8):
            Box(Kit, 'Cargo.Skid%d_%d' % (StackIdx, int(OffX + 5)), M_Timber, Sx + OffX, 0.0, DeckSurface, 0.18, 2.52, 0.12)
        # 2 tiers of twin stacked lumber packs (4.8 m long each!)
        for Tier, Tz in enumerate((DeckSurface + 0.12, DeckSurface + 1.18)):
            for Side, Sy in enumerate((-0.68, 0.68)):
                Box(Kit, 'Cargo.Lumber%d_%d_%d' % (StackIdx, Tier, Side), M_Lumber, Sx, Sy, Tz, 4.78, 1.16, 0.96, Round=0.02)
            # Mid-tier spacer stickers
            if Tier == 0:
                for OffX in (-1.8, 0.0, 1.8):
                    Box(Kit, 'Cargo.Spacer%d_%d' % (StackIdx, int(OffX + 5)), M_Timber, Sx + OffX, 0.0, Tz + 0.96, 0.16, 2.48, 0.10)
        # Heavy black steel tie-down cargo straps banding each timber stack tightly to the flatcar deck!
        for StrapIdx, OffX in enumerate((-1.45, 1.45)):
            Box(Kit, 'Cargo.StrapTop%d_%d' % (StackIdx, StrapIdx), M_Bogie, Sx + OffX, 0.0, DeckSurface + 2.14, 0.08, 2.58, 0.04)
            for Tag, Sign in (('L', 1.0), ('R', -1.0)):
                Box(Kit, 'Cargo.StrapSide%d_%d_%s' % (StackIdx, StrapIdx, Tag), M_Bogie,
                    Sx + OffX, Sign * 1.28, DeckSurface - 0.04, 0.08, 0.04, 2.22)

    Box(Kit, 'Brake.Box', M_Bogie, -8.78, -0.84, 2.22, 0.16, 0.26, 0.34)
    CylinderX(Kit, 'Brake.Hub', M_Bogie, -8.86, -0.84, 2.40, 0.055, 0.10, Segments=10)
    CylinderX(Kit, 'Brake.Wheel', M_Hazard, -8.90, -0.84, 2.40, 0.25, 0.04, Inner=0.20, Segments=16)

    FlatClip = Kit.Motion('FlatcarRoll', 4.0, Loop=True, Note='Rolling bulkhead flatcar wheelsets', Interpolation='Linear')
    for BogieTag in ('FrontBogie', 'RearBogie'):
        for AxleIdx in (1, 2):
            FlatClip.Track('%sAxle%d' % (BogieTag, AxleIdx), [(0.0, 0.0), (4.0, 720.0)])
    return Kit


#------------------------------------------------------------------------------------------------------------------------
#                                11. CLASSIC STEEL CUPOLA FREIGHT CABOOSE (12.8 m) [NEW]
#------------------------------------------------------------------------------------------------------------------------

def BuildCupolaCaboose():
    Kit = Part(
        'CupolaCaboose',
        'Classic Steel Cupola Freight Caboose',
        'Standard-gauge 12.8 m heavy steel crew caboose in railway crimson with yellow safety handrails, covered '
        'open front & rear observation porches, enclosed porch steps, raised rooftop observation cupola with '
        'panoramic lookout windows, galvanized stove smokestack chimney, underframe tool lockers & Barber S-2 bogies.',
        Summary='12.8 m steel crimson freight caboose with raised observation cupola, porches & stove chimney.',
    )

    SillBottomZ = 0.80
    DeckZ = 1.08
    AddFreightBogie2Axle(Kit, 'FrontBogie', 3.70, WheelRadius=0.457, Wheelbase=1.78,
                         BolsterTopZ=SillBottomZ, WheelJointPrefix='FrontBogie')
    AddFreightBogie2Axle(Kit, 'RearBogie', -3.70, WheelRadius=0.457, Wheelbase=1.78,
                         BolsterTopZ=SillBottomZ, WheelJointPrefix='RearBogie')

    # Heavy underframe deck sill (11.60 m long — extends out to form covered open porches at both ends!)
    Box(Kit, 'Underframe.CenterSill', M_Bogie, 0.0, 0.0, SillBottomZ, 11.60, 0.44, 0.30)
    Box(Kit, 'Underframe.Deck', M_LocoSlate, 0.0, 0.0, DeckZ, 11.60, 2.98, 0.16, Round=0.02)
    # Underframe crew tool & battery locker box between bogies
    Box(Kit, 'Underframe.ToolLocker', M_Bogie, 0.0, 0.0, 0.56, 2.40, 2.18, 0.54, Round=0.03)

    # Main crimson steel cabin body (8.80 m long, leaving 1.40 m covered open porches at front & rear!)
    CabinBot = DeckZ + 0.14
    CabinH = 2.44
    CabinTop = CabinBot + CabinH
    Box(Kit, 'Cabin.MainShell', M_Caboose, 0.0, 0.0, CabinBot, 8.80, 2.86, CabinH, Round=0.03)
    # Crisp yellow railway waist stripe & side windows
    Box(Kit, 'Cabin.YellowStripe', M_Hazard, 0.0, 0.0, CabinBot + 0.96, 8.84, 2.90, 0.16)
    for Tag, Sign in (('L', 1.0), ('R', -1.0)):
        for WIdx, Wx in enumerate((-2.90, 0.0, 2.90)):
            Box(Kit, 'Cabin.WinFrame%s%d' % (Tag, WIdx), M_LocoSlate, Wx, Sign * 1.43, CabinBot + 1.18, 1.02, 0.06, 0.84, Round=0.04)
            Box(Kit, 'Cabin.WinGlass%s%d' % (Tag, WIdx), M_Glass, Wx, Sign * 1.455, CabinBot + 1.22, 0.92, 0.04, 0.76, Round=0.03)

    # Overhanging peaked steel roof spanning BOTH open porches (11.50 m long!)
    RoofProfile = [(-1.54, CabinTop), (1.54, CabinTop), (1.50, CabinTop + 0.08),
                   (0.0, CabinTop + 0.30), (-1.50, CabinTop + 0.08)]
    ExtrudeEndX(Kit, 'Cabin.OverhangRoof', M_LocoSlate, RoofProfile, 0.0, 11.50, Round=0.02)

    # Iconic Raised Observation Cupola centered slightly aft (X = -0.35 m, length 3.20 m, height 1.04 m)
    CupBot = CabinTop + 0.12
    CupH = 1.02
    Box(Kit, 'Cupola.Body', M_Caboose, -0.35, 0.0, CupBot, 3.20, 2.74, CupH, Round=0.03)
    CupRoof = [(-1.46, CupBot + CupH), (1.46, CupBot + CupH), (1.42, CupBot + CupH + 0.08),
               (0.0, CupBot + CupH + 0.24), (-1.42, CupBot + CupH + 0.08)]
    ExtrudeEndX(Kit, 'Cupola.Roof', M_LocoSlate, CupRoof, -0.35, 3.44, Round=0.02)
    # Panoramic front, rear & side observation windows on the cupola!
    for EndTag, Ex in (('F', 1.26), ('R', -1.96)):
        for WIdx, Wy in enumerate((-0.72, 0.72)):
            Box(Kit, 'Cupola.EndFrame%s%d' % (EndTag, WIdx), M_LocoSlate, Ex, Wy, CupBot + 0.24, 0.06, 0.88, 0.62, Round=0.03)
            Box(Kit, 'Cupola.EndGlass%s%d' % (EndTag, WIdx), M_Glass, Ex + (0.02 if Ex > 0 else -0.02), Wy, CupBot + 0.28, 0.04, 0.80, 0.54, Round=0.02)
    for Tag, Sign in (('L', 1.0), ('R', -1.0)):
        for WIdx, Wx in enumerate((-1.15, 0.45)):
            Box(Kit, 'Cupola.SideFrame%s%d' % (Tag, WIdx), M_LocoSlate, Wx, Sign * 1.38, CupBot + 0.24, 1.18, 0.06, 0.62, Round=0.03)
            Box(Kit, 'Cupola.SideGlass%s%d' % (Tag, WIdx), M_Glass, Wx, Sign * 1.40, CupBot + 0.28, 1.10, 0.04, 0.54, Round=0.02)

    # Rooftop galvanized potbelly-stove smokestack chimney & rain cap
    CylinderZ(Kit, 'Roof.StoveStack', M_Silver, 2.75, 0.68, CabinTop + 0.14, 0.11, 0.72, Segments=14)
    CylinderZ(Kit, 'Roof.StoveCap', M_Bogie, 2.75, 0.68, CabinTop + 0.84, 0.18, 0.06, Segments=14)

    # Open Front & Rear Porches: end doors, roof support corner posts, yellow safety railings, stairs & marker lamps!
    for EndTag, Dir in (('Front', 1.0), ('Rear', -1.0)):
        PorchEdgeX = Dir * 5.72
        # Cabin end entry door
        Box(Kit, 'Porch.Door%s' % EndTag, M_LocoSlate, Dir * 4.42, 0.0, CabinBot + 0.06, 0.08, 0.86, 2.02, Round=0.02)
        Box(Kit, 'Porch.DoorGlass%s' % EndTag, M_Glass, Dir * 4.45, 0.0, CabinBot + 1.12, 0.04, 0.58, 0.74, Round=0.02)
        # 2 Corner roof columns + enclosed porch steps + yellow safety railings + red marker lanterns
        for Tag, Sign in (('L', 1.0), ('R', -1.0)):
            CylinderZ(Kit, 'Porch.Col%s%s' % (EndTag, Tag), M_Hazard, PorchEdgeX, Sign * 1.38, DeckZ + 0.14, 0.032, CabinH + 0.02, Segments=10)
            CylinderX(Kit, 'Porch.Lantern%s%s' % (EndTag, Tag), M_TailRed, PorchEdgeX + Dir * 0.06, Sign * 1.38, CabinTop - 0.16, 0.08, 0.10, Segments=12)
            # Enclosed porch corner steps descending cleanly from Deck
            for CheekOff in (-0.34, 0.34):
                Box(Kit, 'Porch.Cheek%s%s_%d' % (EndTag, Tag, 1 if CheekOff > 0 else 0), M_Bogie,
                    Dir * 5.18 + CheekOff, Sign * 1.38, 0.52, 0.05, 0.24, 0.62)
            Box(Kit, 'Porch.Step1%s%s' % (EndTag, Tag), M_Bogie, Dir * 5.18, Sign * 1.38, 0.56, 0.70, 0.24, 0.05)
            Box(Kit, 'Porch.Step2%s%s' % (EndTag, Tag), M_Bogie, Dir * 5.18, Sign * 1.36, 0.82, 0.70, 0.24, 0.05)
        # End platform yellow railing + central hand-brake wheel post
        Kit.Pipe('Porch.EndRailTop%s' % EndTag, M_Hazard,
                 [(PorchEdgeX, -1.38, DeckZ + 1.14), (PorchEdgeX, 1.38, DeckZ + 1.14)], 0.022, Segments=8)
        Kit.Pipe('Porch.EndRailMid%s' % EndTag, M_Hazard,
                 [(PorchEdgeX, -1.38, DeckZ + 0.64), (PorchEdgeX, 1.38, DeckZ + 0.64)], 0.018, Segments=8)
        CylinderZ(Kit, 'Porch.BrakePost%s' % EndTag, M_Bogie, PorchEdgeX, -0.54, DeckZ + 0.14, 0.032, 1.16, Segments=10)
        CylinderX(Kit, 'Porch.BrakeWheel%s' % EndTag, M_Hazard, PorchEdgeX + Dir * 0.06, -0.54, DeckZ + 1.24, 0.24, 0.04, Inner=0.19, Segments=16)
        AddKnuckleCoupler(Kit, 'Coupler.%s' % EndTag, Dir * 5.82, Dir, SillAnchorZ=DeckZ + 0.04)

    CabooseClip = Kit.Motion('CabooseRoll', 4.0, Loop=True, Note='Rolling cupola caboose wheelsets', Interpolation='Linear')
    for BogieTag in ('FrontBogie', 'RearBogie'):
        for AxleIdx in (1, 2):
            CabooseClip.Track('%sAxle%d' % (BogieTag, AxleIdx), [(0.0, 0.0), (4.0, 720.0)])
    return Kit


#------------------------------------------------------------------------------------------------------------------------
#                                12. MODULAR 12.0 m STANDARD-GAUGE BALLASTED RAILWAY TRACK
#------------------------------------------------------------------------------------------------------------------------

def BuildStandardGaugeTrack():
    Kit = Part(
        'StandardGaugeTrack',
        'Standard-Gauge Ballasted Railway Track (12 m)',
        'Modular 12.0 m international 1,435 mm standard-gauge ballasted track section with sloped crushed-granite '
        'embankment, 20 prestressed concrete sleepers at 600 mm pitch, cast tie-plates with Pandrol rail clips, '
        'and twin Vignoles I-profile steel rails (railhead crown at exact Z = 0.360 m).',
        Summary='12.0 m modular 1,435 mm standard-gauge track with ballast, sleepers, Pandrol clips & rails.',
    )

    TrackLen = 12.00
    BallastSection = [(-1.92, 0.0), (1.92, 0.0), (1.42, 0.16), (-1.42, 0.16)]
    ExtrudeEndX(Kit, 'Track.Ballast', M_Ballast, BallastSection, 0.0, TrackLen, Round=0.02)

    TieCount = 20
    Pitch = TrackLen / TieCount
    for Idx in range(TieCount):
        Tx = -0.5 * TrackLen + (Idx + 0.5) * Pitch
        Box(Kit, 'Track.Sleeper%02d' % Idx, M_Concrete, Tx, 0.0, 0.10, 0.24, 2.54, 0.11, Round=0.015)
        for Tag, Sign in (('L', 1.0), ('R', -1.0)):
            Ry = Sign * HalfGauge
            Box(Kit, 'Track.Plate%s%02d' % (Tag, Idx), M_Rust, Tx, Ry, 0.205, 0.20, 0.24, 0.018)
            # Twin Pandrol elastic rail clips clamping both sides of the rail foot
            for CIdx, CyOff in enumerate((-0.095, 0.095)):
                Box(Kit, 'Track.Clip%s%02d_%d' % (Tag, Idx, CIdx), M_Bogie, Tx, Ry + CyOff, 0.220, 0.08, 0.04, 0.036, Round=0.008)

    # Twin Vignoles I-profile rails with zero-overlap exact Z = 0.318 seam to bright steel railhead (crown Z = 0.360)
    for Tag, Sign in (('L', 1.0), ('R', -1.0)):
        Ry = Sign * HalfGauge
        RailLower = [
            (Ry - 0.075, 0.222), (Ry + 0.075, 0.222), (Ry + 0.075, 0.242),
            (Ry + 0.018, 0.262), (Ry + 0.018, 0.318), (Ry - 0.018, 0.318),
            (Ry - 0.018, 0.262), (Ry - 0.075, 0.242),
        ]
        ExtrudeEndX(Kit, 'Track.RailWeb%s' % Tag, M_Rust, RailLower, 0.0, TrackLen)
        RailHead = [
            (Ry - 0.036, 0.318), (Ry + 0.036, 0.318),
            (Ry + 0.036, 0.354), (Ry + 0.024, 0.360),
            (Ry - 0.024, 0.360), (Ry - 0.036, 0.354),
        ]
        ExtrudeEndX(Kit, 'Track.RailHead%s' % Tag, M_Wheel, RailHead, 0.0, TrackLen)

    return Kit


#------------------------------------------------------------------------------------------------------------------------
#                           13. EXPRESS WEDGE-NOSE BEVELED METRO LEAD CAR [NEW METRO LEAD #2]
#------------------------------------------------------------------------------------------------------------------------

def BuildMetroBulletLeadCar():
    Kit = Part(
        'MetroBulletLeadCar',
        'Express Wedge-Nose Beveled Metro EMU (Lead Car)',
        'Standard-gauge 21.4 m high-speed express metro lead car featuring a sculptural 5-station chamfered/beveled '
        'Loft aerodynamic wedge nose, 45°-chamfered body skirts and roof fairings, chalk-cream & crimson livery, '
        '3 true open doorway portals with rigged bi-parting sliding doors, interior seats & grounded Bo-Bo bogies.',
        Summary='21.4 m express beveled wedge-nose metro lead car — lofted chamfered prow & sliding doors.',
    )

    FloorZ = 1.08
    AddMetroBogie2Axle(Kit, 'FrontBogie', 6.45, WheelRadius=0.430, Wheelbase=2.24,
                       BolsterTopZ=FloorZ, WheelJointPrefix='FrontBogie')
    AddMetroBogie2Axle(Kit, 'RearBogie', -6.45, WheelRadius=0.430, Wheelbase=2.24,
                       BolsterTopZ=FloorZ, WheelJointPrefix='RearBogie')

    #-- Underframe chassis, beveled equipment pods & 45°-chamfered lower aerodynamic skirts ----------------------------
    Box(Kit, 'Underframe.Floor', M_LocoSlate, -0.40, 0.0, FloorZ, 18.40, 2.94, 0.18, Round=0.02)
    for BIdx, Bx in enumerate((-3.2, -0.8, 1.6, 3.8)):
        BeveledBox(Kit, 'Underbody.Pod%d' % BIdx, M_Bogie, Bx, 0.0, 0.56, 1.85, 2.26, 0.54, Chamfer=0.07)
    # 45°-chamfered lower aerodynamic body skirts flanking the bogies
    for Tag, Sign in (('L', 1.0), ('R', -1.0)):
        BeveledBox(Kit, 'Skirt.Mid%s' % Tag, M_LocoSlate, 0.0, Sign * 1.44, 0.60, 9.50, 0.14, 0.54, Chamfer=0.05)
        BeveledBox(Kit, 'Skirt.Rear%s' % Tag, M_LocoSlate, -8.80, Sign * 1.44, 0.60, 1.65, 0.14, 0.54, Chamfer=0.05)

    #-- Main Carbody with 45°-Chamfered Cant-Rails & 3 TRUE OPEN DOORWAY PORTALS per Side ------------------------------
    # Door openings centered at -6.20, -1.20, +3.80 (each opening 1.32 m wide)
    WallBays = [(-9.60, -6.86), (-5.54, -1.86), (-0.54, 3.14), (4.46, 6.90)]
    for Tag, Sign in (('L', 1.0), ('R', -1.0)):
        for BIdx, (X0, X1) in enumerate(WallBays):
            Cx = 0.5 * (X0 + X1)
            Len = X1 - X0
            Box(Kit, 'Body.Wall%s%d' % (Tag, BIdx), M_Cream, Cx, Sign * 1.43, 1.24, Len, 0.14, 0.90)
            Box(Kit, 'Body.CrimsonStripe%s%d' % (Tag, BIdx), M_LocoCrimson, Cx, Sign * 1.505, 1.58, Len - 0.04, 0.03, 0.36)
            Box(Kit, 'Body.Win%s%d' % (Tag, BIdx), M_Glass, Cx, Sign * 1.44, 2.12, max(Len - 0.34, 0.45), 0.06, 1.12)
            Box(Kit, 'Body.PostA%s%d' % (Tag, BIdx), M_Cream, X0 + 0.11, Sign * 1.44, 2.12, 0.22, 0.14, 1.14)
            Box(Kit, 'Body.PostB%s%d' % (Tag, BIdx), M_Cream, X1 - 0.11, Sign * 1.44, 2.12, 0.22, 0.14, 1.14)

    # Chamfered octagonal upper cant-rail & streamlined roof fairing (X = -9.60 .. +6.90 m)
    RoofProfile = [
        (-1.49, 3.24), (1.49, 3.24), (1.49, 3.54), (1.16, 3.92),
        (-1.16, 3.92), (-1.49, 3.54),
    ]
    ExtrudeEndX(Kit, 'Body.ChamferRoof', M_Cream, RoofProfile, -1.35, 16.50)
    # Continuous dark beveled rooftop aero shroud enclosing twin HVAC units
    ChamferedLoftX(Kit, 'Roof.AeroShroud', M_LocoSlate, [
        (-8.60, 0.96, 3.88, 4.04, 0.04, 0.12),
        (-7.60, 1.06, 3.88, 4.24, 0.04, 0.16),
        (5.40, 1.06, 3.88, 4.24, 0.04, 0.16),
        (6.70, 0.88, 3.88, 3.98, 0.04, 0.10),
    ])

    # Interior floor, benches & grab poles visible through open doorways
    Box(Kit, 'Interior.Floor', M_LocoSlate, -1.35, 0.0, 1.24, 16.20, 2.66, 0.06)
    for Tag, Sign in (('L', 1.0), ('R', -1.0)):
        for BIdx, (X0, X1) in enumerate(WallBays[1:3]):
            Box(Kit, 'Interior.Bench%s%d' % (Tag, BIdx), M_LocoCrimson,
                0.5 * (X0 + X1), Sign * 1.04, 1.30, (X1 - X0) - 0.24, 0.44, 0.44, Round=0.03)
    for PIdx, Px in enumerate((-4.2, 0.8, 5.2)):
        CylinderZ(Kit, 'Interior.Pole%d' % PIdx, M_Silver, Px, 0.0, 1.30, 0.024, 2.40, Segments=8)

    #-- RIGGED Bi-Parting Sliding Passenger Doors (3 wide portals per side) --------------------------------------------
    Kit.Joint('DoorsFore', (0.0, 0.0, 0.0), (1.0, 0.0, 0.0), Kind='Prismatic', Limits=(0.0, 0.62),
              Note='Forward-sliding leaves of express metro doors')
    Kit.Joint('DoorsAft', (0.0, 0.0, 0.0), (-1.0, 0.0, 0.0), Kind='Prismatic', Limits=(0.0, 0.62),
              Note='Aft-sliding leaves of express metro doors')
    for DIdx, Dx in enumerate((-6.20, -1.20, 3.80)):
        for Tag, Sign in (('L', 1.0), ('R', -1.0)):
            Dy = Sign * 1.51
            with Kit.On('DoorsFore'):
                Box(Kit, 'Door.Fore%s%d' % (Tag, DIdx), M_Cream, Dx + 0.34, Dy, 1.26, 0.66, 0.06, 2.00, Round=0.02)
                Box(Kit, 'Door.ForeGl%s%d' % (Tag, DIdx), M_Glass, Dx + 0.34, Dy + Sign * 0.015, 2.16, 0.46, 0.05, 0.94, Round=0.03)
                Box(Kit, 'Door.ForeBand%s%d' % (Tag, DIdx), M_LocoCrimson, Dx + 0.34, Dy + Sign * 0.018, 1.58, 0.64, 0.04, 0.36)
            with Kit.On('DoorsAft'):
                Box(Kit, 'Door.Aft%s%d' % (Tag, DIdx), M_Cream, Dx - 0.34, Dy, 1.26, 0.66, 0.06, 2.00, Round=0.02)
                Box(Kit, 'Door.AftGl%s%d' % (Tag, DIdx), M_Glass, Dx - 0.34, Dy + Sign * 0.015, 2.16, 0.46, 0.05, 0.94, Round=0.03)
                Box(Kit, 'Door.AftBand%s%d' % (Tag, DIdx), M_LocoCrimson, Dx - 0.34, Dy + Sign * 0.018, 1.58, 0.64, 0.04, 0.36)

    #-- SCULPTURAL 5-STATION CHAMFERED / BEVELED AERODYNAMIC WEDGE NOSE (X = +6.85 .. +10.75 m!) -----------------------
    ChamferedLoftX(Kit, 'Cab.WedgeNose', M_Cream, [
        (6.85, 1.49, 1.08, 3.92, 0.16, 0.36),
        (8.15, 1.45, 1.04, 3.68, 0.22, 0.42),
        (9.30, 1.32, 0.98, 2.86, 0.26, 0.42),
        (10.25, 1.08, 0.92, 1.98, 0.24, 0.34),
        (10.75, 0.72, 0.98, 1.46, 0.14, 0.18),
    ])
    # Sculpted crimson wedge cheek slash wrapping along nose sides
    ChamferedLoftX(Kit, 'Cab.NoseStripe', M_LocoCrimson, [
        (6.88, 1.51, 1.58, 1.94, 0.04, 0.04),
        (8.80, 1.40, 1.48, 1.84, 0.05, 0.05),
        (10.35, 1.08, 1.24, 1.54, 0.05, 0.05),
    ])
    # Dark obsidian beveled cockpit canopy visor seated cleanly into the sloped wedge face
    ChamferedLoftX(Kit, 'Cab.CockpitVisor', M_Glass, [
        (7.90, 1.28, 2.94, 3.70, 0.10, 0.22),
        (9.15, 1.18, 2.24, 3.04, 0.12, 0.22),
        (9.85, 0.94, 1.96, 2.40, 0.08, 0.14),
    ])
    # Beveled lower aero front splitter cowcatcher & Scharfenberg coupler
    ChamferedLoftX(Kit, 'Cab.FrontSplitter', M_LocoSlate, [
        (8.00, 1.36, 0.56, 1.12, 0.12, 0.08),
        (9.70, 1.24, 0.52, 1.04, 0.14, 0.08),
        (10.48, 0.88, 0.62, 1.02, 0.10, 0.08),
    ])
    # Twin beveled LED headlight slash blades + destination LED strip
    for Tag, Sign in (('L', 1.0), ('R', -1.0)):
        BeveledBox(Kit, 'Cab.LedPod%s' % Tag, M_LocoSlate, 10.12, Sign * 0.88, 1.48, 0.52, 0.34, 0.20, Chamfer=0.04)
        BeveledBox(Kit, 'Cab.HeadLed%s' % Tag, M_Headlamp, 10.30, Sign * 0.86, 1.52, 0.24, 0.22, 0.11, Chamfer=0.02)
    Box(Kit, 'Cab.DestMatrix', M_Headlamp, 8.70, 0.0, 3.16, 0.18, 1.34, 0.16, Round=0.02)
    AddScharfenbergCoupler(Kit, 'Coupler.Front', 10.18, 1.0, CouplerZ=0.80, SillAnchorZ=1.12)

    # Rear inter-car gangway bellows & rear coupler
    Box(Kit, 'Rear.EndWall', M_Cream, -9.62, 0.0, 1.24, 0.14, 2.94, 2.54, Round=0.04)
    Box(Kit, 'Rear.GangwayBellows', M_Rubber, -9.82, 0.0, 1.38, 0.34, 1.68, 2.26, Round=0.08)
    Box(Kit, 'Rear.GangwayDoor', M_Glass, -9.98, 0.0, 1.52, 0.06, 1.02, 1.92, Round=0.03)
    AddScharfenbergCoupler(Kit, 'Coupler.Rear', -9.65, -1.0, SillAnchorZ=FloorZ + 0.04)

    Clip = Kit.Motion('BulletMetroRun', 6.0, Loop=True, Note='Express beveled metro wheels & doors', Interpolation='Smooth')
    for BogieTag in ('FrontBogie', 'RearBogie'):
        for AxleIdx in (1, 2):
            Clip.Track('%sAxle%d' % (BogieTag, AxleIdx), [(0.0, 0.0), (6.0, 720.0)])
    Clip.Track('DoorsFore', [(0.0, 0.0), (1.2, 0.56), (3.4, 0.56), (4.6, 0.0), (6.0, 0.0)])
    Clip.Track('DoorsAft', [(0.0, 0.0), (1.2, 0.56), (3.4, 0.56), (4.6, 0.0), (6.0, 0.0)])
    return Kit


#------------------------------------------------------------------------------------------------------------------------
#                           14. CHISELED ANGULAR HEAVY SUBWAY LEAD CAR [NEW METRO LEAD #3]
#------------------------------------------------------------------------------------------------------------------------

def BuildMetroBrutalistLeadCar():
    Kit = Part(
        'MetroBrutalistLeadCar',
        'Chiseled Angular Heavy Subway Lead Car',
        'Standard-gauge 20.2 m faceted brutalist heavy-subway EMU lead car (NYC R211 / urban armored transit style) '
        'with 45°-chamfered armored front cab face, beveled corner pillars, recessed emergency nose door, quad LED '
        'headlamps, corrugated stainless lower flanks, 4 open doorway portals with rigged doors & grounded Bo-Bo bogies.',
        Summary='20.2 m chiseled angular subway lead car — 45° beveled armor mask, stainless flanks & rigged doors.',
    )

    FloorZ = 1.08
    AddMetroBogie2Axle(Kit, 'FrontBogie', 6.30, WheelRadius=0.430, Wheelbase=2.24,
                       BolsterTopZ=FloorZ, WheelJointPrefix='FrontBogie')
    AddMetroBogie2Axle(Kit, 'RearBogie', -6.30, WheelRadius=0.430, Wheelbase=2.24,
                       BolsterTopZ=FloorZ, WheelJointPrefix='RearBogie')

    Box(Kit, 'Underframe.Floor', M_LocoSlate, -0.20, 0.0, FloorZ, 19.20, 2.98, 0.18, Round=0.02)
    for BIdx, Bx in enumerate((-3.0, -0.8, 1.4, 3.5)):
        BeveledBox(Kit, 'Underbody.Box%d' % BIdx, M_Bogie, Bx, 0.0, 0.58, 1.80, 2.28, 0.52, Chamfer=0.06)

    #-- Side Walls SPLIT into 5 Bay Piers Leaving 4 TRUE OPEN DOORWAY PORTALS + Fluted Stainless Flanks ----------------
    WallBays = [(-9.50, -7.51), (-6.19, -3.21), (-1.89, 0.99), (2.31, 4.54), (5.86, 7.80)]
    for Tag, Sign in (('L', 1.0), ('R', -1.0)):
        for BIdx, (X0, X1) in enumerate(WallBays):
            Cx = 0.5 * (X0 + X1)
            Len = X1 - X0
            Box(Kit, 'Body.Wall%s%d' % (Tag, BIdx), M_Silver, Cx, Sign * 1.44, 1.24, Len, 0.14, 0.90)
            # Ribbed stainless steel lower corrugations
            for FlIdx in range(3):
                Box(Kit, 'Body.Flute%s%d_%d' % (Tag, BIdx, FlIdx), M_Silver, Cx, Sign * 1.52,
                    1.34 + FlIdx * 0.20, Len - 0.08, 0.03, 0.07)
            Box(Kit, 'Body.NavyBelt%s%d' % (Tag, BIdx), M_Navy, Cx, Sign * 1.51, 1.94, Len - 0.04, 0.03, 0.20)
            Box(Kit, 'Body.Win%s%d' % (Tag, BIdx), M_Glass, Cx, Sign * 1.44, 2.12, max(Len - 0.30, 0.42), 0.06, 1.14)
            Box(Kit, 'Body.PostA%s%d' % (Tag, BIdx), M_LocoSlate, X0 + 0.10, Sign * 1.45, 2.12, 0.20, 0.14, 1.16)
            Box(Kit, 'Body.PostB%s%d' % (Tag, BIdx), M_LocoSlate, X1 - 0.10, Sign * 1.45, 2.12, 0.20, 0.14, 1.16)

    # 45°-Chamfered faceted upper eaves & heavy steel roof deck
    RoofSection = [
        (-1.50, 3.24), (1.50, 3.24), (1.50, 3.52), (1.16, 3.88),
        (-1.16, 3.88), (-1.50, 3.52),
    ]
    ExtrudeEndX(Kit, 'Body.BevelRoof', M_Navy, RoofSection, -0.85, 17.30)
    # 3 Heavy beveled rooftop HVAC condenser pods with recessed top vents
    for HIdx, Hx in enumerate((-6.20, -0.80, 4.40)):
        BeveledBox(Kit, 'Roof.Hvac%d' % HIdx, M_LocoSlate, Hx, 0.0, 3.84, 3.40, 1.94, 0.34, Chamfer=0.09)
        Box(Kit, 'Roof.HvacGrill%d' % HIdx, M_Bogie, Hx, 0.0, 4.17, 2.50, 1.32, 0.04)

    # Interior floor, benches & grab poles
    Box(Kit, 'Interior.Floor', M_LocoSlate, -0.85, 0.0, 1.24, 16.90, 2.66, 0.06)
    for Tag, Sign in (('L', 1.0), ('R', -1.0)):
        for BIdx, (X0, X1) in enumerate(WallBays[1:4]):
            Box(Kit, 'Interior.Bench%s%d' % (Tag, BIdx), M_Navy,
                0.5 * (X0 + X1), Sign * 1.04, 1.30, (X1 - X0) - 0.20, 0.44, 0.44, Round=0.03)
    for PIdx, Px in enumerate((-4.8, -0.4, 3.4)):
        CylinderZ(Kit, 'Interior.Pole%d' % PIdx, M_Silver, Px, 0.0, 1.30, 0.024, 2.40, Segments=8)

    #-- RIGGED Bi-Parting Sliding Doors (4 portals/side) ---------------------------------------------------------------
    Kit.Joint('DoorsFore', (0.0, 0.0, 0.0), (1.0, 0.0, 0.0), Kind='Prismatic', Limits=(0.0, 0.62),
              Note='Forward-sliding leaves of angular subway doors')
    Kit.Joint('DoorsAft', (0.0, 0.0, 0.0), (-1.0, 0.0, 0.0), Kind='Prismatic', Limits=(0.0, 0.62),
              Note='Aft-sliding leaves of angular subway doors')
    for DIdx, Dx in enumerate((-6.85, -2.55, 1.65, 5.20)):
        for Tag, Sign in (('L', 1.0), ('R', -1.0)):
            Dy = Sign * 1.51
            with Kit.On('DoorsFore'):
                Box(Kit, 'Door.Fore%s%d' % (Tag, DIdx), M_Silver, Dx + 0.34, Dy, 1.26, 0.66, 0.06, 2.00, Round=0.015)
                Box(Kit, 'Door.ForeGl%s%d' % (Tag, DIdx), M_Glass, Dx + 0.34, Dy + Sign * 0.015, 2.18, 0.44, 0.05, 0.92, Round=0.02)
                Box(Kit, 'Door.ForeEdge%s%d' % (Tag, DIdx), M_Hazard, Dx + 0.03, Dy + Sign * 0.016, 1.28, 0.04, 0.06, 1.96)
            with Kit.On('DoorsAft'):
                Box(Kit, 'Door.Aft%s%d' % (Tag, DIdx), M_Silver, Dx - 0.34, Dy, 1.26, 0.66, 0.06, 2.00, Round=0.015)
                Box(Kit, 'Door.AftGl%s%d' % (Tag, DIdx), M_Glass, Dx - 0.34, Dy + Sign * 0.015, 2.18, 0.44, 0.05, 0.92, Round=0.02)
                Box(Kit, 'Door.AftEdge%s%d' % (Tag, DIdx), M_Hazard, Dx - 0.03, Dy + Sign * 0.016, 1.28, 0.04, 0.06, 1.96)

    #-- CHISELED 45°-CHAMFERED ARMORED FRONT CAB MASK (X = +7.75 .. +9.95 m!) ------------------------------------------
    ChamferedLoftX(Kit, 'Cab.ChiseledShell', M_LocoSlate, [
        (7.75, 1.50, 1.08, 3.88, 0.14, 0.34),
        (9.35, 1.48, 1.08, 3.84, 0.24, 0.42),
        (9.88, 1.26, 1.14, 3.58, 0.30, 0.36),
    ])
    # Bold beveled navy front armor collar framing the windshields & emergency nose door
    ChamferedLoftX(Kit, 'Cab.FrontCollar', M_Navy, [
        (9.10, 1.52, 1.26, 2.22, 0.22, 0.16),
        (9.86, 1.30, 1.28, 2.16, 0.26, 0.16),
    ])
    # Recessed central emergency front evacuation door + twin beveled corner windshields
    BeveledBox(Kit, 'Cab.EvacDoor', M_LocoSlate, 9.86, 0.0, 1.36, 0.12, 0.84, 2.02, Chamfer=0.03)
    Box(Kit, 'Cab.EvacGlass', M_Glass, 9.91, 0.0, 2.34, 0.06, 0.62, 0.84, Round=0.02)
    for Tag, Sign in (('L', 1.0), ('R', -1.0)):
        Box(Kit, 'Cab.FrontWin%s' % Tag, M_Glass, 9.84, Sign * 0.82, 2.32, 0.10, 0.64, 0.88, Round=0.02)
        # Quad stacked LED headlamp + red tail marker bezels
        BeveledBox(Kit, 'Cab.LampBezel%s' % Tag, M_Bogie, 9.88, Sign * 0.92, 1.44, 0.16, 0.46, 0.38, Chamfer=0.04)
        CylinderX(Kit, 'Cab.LampTop%s' % Tag, M_Headlamp, 9.95, Sign * 0.98, 1.70, 0.065, 0.04, Segments=14)
        CylinderX(Kit, 'Cab.LampBot%s' % Tag, M_Headlamp, 9.95, Sign * 0.82, 1.56, 0.065, 0.04, Segments=14)
        CylinderX(Kit, 'Cab.Marker%s' % Tag, M_TailRed, 9.95, Sign * 1.04, 1.56, 0.052, 0.04, Segments=12)
    # Chamfered overhead brow hood housing wide amber LED route matrix
    BeveledBox(Kit, 'Cab.BrowHood', M_LocoSlate, 9.72, 0.0, 3.44, 0.44, 2.34, 0.38, Chamfer=0.08)
    Box(Kit, 'Cab.RouteLed', M_Headlamp, 9.92, 0.0, 3.52, 0.06, 1.88, 0.18)
    # Heavy ribbed chamfered anti-climber bumper & storm cowcatcher
    BeveledBox(Kit, 'Cab.AntiClimber', M_Hazard, 9.86, 0.0, 1.06, 0.30, 2.52, 0.24, Chamfer=0.05)
    BeveledBox(Kit, 'Cab.Cowcatcher', M_Bogie, 9.52, 0.0, 0.54, 0.68, 2.54, 0.54, Chamfer=0.10)
    AddScharfenbergCoupler(Kit, 'Coupler.Front', 9.76, 1.0, CouplerZ=0.80, SillAnchorZ=1.12)

    # Rear diaphragm end wall & gangway
    Box(Kit, 'Rear.EndWall', M_Silver, -9.52, 0.0, 1.24, 0.14, 2.96, 2.54, Round=0.04)
    Box(Kit, 'Rear.GangwayBellows', M_Rubber, -9.72, 0.0, 1.38, 0.34, 1.68, 2.26, Round=0.08)
    Box(Kit, 'Rear.GangwayDoor', M_Glass, -9.88, 0.0, 1.52, 0.06, 1.02, 1.92, Round=0.03)
    AddScharfenbergCoupler(Kit, 'Coupler.Rear', -9.55, -1.0, SillAnchorZ=FloorZ + 0.04)

    Clip = Kit.Motion('SubwayService', 6.0, Loop=True, Note='Heavy angular subway wheels & sliding doors', Interpolation='Smooth')
    for BogieTag in ('FrontBogie', 'RearBogie'):
        for AxleIdx in (1, 2):
            Clip.Track('%sAxle%d' % (BogieTag, AxleIdx), [(0.0, 0.0), (6.0, 720.0)])
    Clip.Track('DoorsFore', [(0.0, 0.0), (1.2, 0.56), (3.4, 0.56), (4.6, 0.0), (6.0, 0.0)])
    Clip.Track('DoorsAft', [(0.0, 0.0), (1.2, 0.56), (3.4, 0.56), (4.6, 0.0), (6.0, 0.0)])
    return Kit


#------------------------------------------------------------------------------------------------------------------------
#                           15. DUAL-CAB BEVELED ELECTRIC FREIGHT LOCOMOTIVE [NEW FREIGHT LEAD #2]
#------------------------------------------------------------------------------------------------------------------------

def BuildEuroElectricFreightLoco():
    Kit = Part(
        'EuroElectricFreightLoco',
        'Dual-Cab Beveled Electric Freight Locomotive (Vectron Class)',
        'Standard-gauge 19.6 m heavy European dual-cab electric freight locomotive (Siemens Vectron / EuroDual class) '
        'with symmetric multi-faceted chamfered Loft crash noses at BOTH ends, European spring buffers, deeply louvered '
        'side machine bays, 45°-beveled roof shoulders, ceramic insulators, DUAL articulated pantographs & grounded bogies.',
        Summary='19.6 m dual-cab beveled crimson electric freight locomotive with dual roof pantographs.',
    )

    SillZ = 1.24
    # Heavy high-power Bo-Bo electric locomotive bogies (42-inch recessed-web steel wheels, seated flush to SillZ!)
    AddFreightBogie2Axle(Kit, 'FrontBogie', 5.45, WheelRadius=0.533, Wheelbase=2.56,
                         BolsterTopZ=SillZ, WheelJointPrefix='FrontBogie')
    AddFreightBogie2Axle(Kit, 'RearBogie', -5.45, WheelRadius=0.533, Wheelbase=2.56,
                         BolsterTopZ=SillZ, WheelJointPrefix='RearBogie')

    # Heavy underframe box sill & central transformer / battery tank slung between bogies
    Box(Kit, 'Frame.MainSill', M_LocoSlate, 0.0, 0.0, SillZ, 17.80, 3.04, 0.24, Round=0.02)
    BeveledBox(Kit, 'Frame.Transformer', M_Bogie, 0.0, 0.0, 0.44, 5.80, 2.32, 0.84, Chamfer=0.10)
    for Tag, Sign in (('L', 1.0), ('R', -1.0)):
        CylinderX(Kit, 'Frame.AirTank%s' % Tag, M_Rust, 0.0, Sign * 1.18, 0.92, 0.18, 3.80, Segments=14)

    #-- Full-Width Heavily Chamfered Octagonal Machine Room Body (X = -6.80 .. +6.80 m) --------------------------------
    BodySection = [
        (-1.46, 1.44), (1.46, 1.44), (1.54, 1.66), (1.54, 3.56),
        (1.16, 4.18), (-1.16, 4.18), (-1.54, 3.56), (-1.54, 1.66),
    ]
    ExtrudeEndX(Kit, 'Body.MachineHull', M_Caboose, BodySection, 0.0, 13.60)
    # Dark charcoal waist stripe & beveled roof cant-rail trim
    Box(Kit, 'Body.SlateStripe', M_LocoSlate, 0.0, 0.0, 1.64, 13.64, 3.10, 0.34)
    Box(Kit, 'Body.HazardLine', M_Hazard, 0.0, 0.0, 1.98, 13.66, 3.11, 0.08)

    # 4 Deeply recessed corrugated traction-cooling louver panels per side + boarding cab doors
    for Tag, Sign in (('L', 1.0), ('R', -1.0)):
        for BIdx, Bx in enumerate((-4.50, -1.50, 1.50, 4.50)):
            BeveledBox(Kit, 'Body.LouverFrame%s%d' % (Tag, BIdx), M_LocoSlate, Bx, Sign * 1.52, 2.38, 2.36, 0.10, 1.18, Chamfer=0.04)
            for Slat in range(5):
                Box(Kit, 'Body.Slat%s%d_%d' % (Tag, BIdx, Slat), M_Bogie, Bx, Sign * 1.57,
                    2.50 + Slat * 0.20, 2.12, 0.04, 0.08)

    #-- SYMMETRIC MULTI-FACETED CHAMFERED / BEVELED CRASH NOSES AT BOTH ENDS (X = ±6.75 .. ±9.55 m!) -------------------
    for EndTag, Dir in (('Front', 1.0), ('Rear', -1.0)):
        Stations = [
            (Dir * 6.75, 1.54, 1.44, 4.18, 0.18, 0.42),
            (Dir * 8.15, 1.50, 1.40, 3.96, 0.24, 0.48),
            (Dir * 9.08, 1.38, 1.32, 3.24, 0.28, 0.44),
            (Dir * 9.48, 1.24, 1.32, 2.34, 0.26, 0.30),
        ]
        if Dir < 0:
            Stations.reverse()
        ChamferedLoftX(Kit, 'Cab.BevelNose%s' % EndTag, M_Caboose, Stations)

        # Dark obsidian beveled wraparound windshield mask
        MaskStations = [
            (Dir * 8.20, 1.34, 2.86, 3.84, 0.10, 0.24),
            (Dir * 9.14, 1.24, 2.38, 3.22, 0.12, 0.22),
        ]
        if Dir < 0:
            MaskStations.reverse()
        ChamferedLoftX(Kit, 'Cab.Windshield%s' % EndTag, M_Glass, MaskStations)

        # Triple-point European railway LED headlamp cluster (2 lower corner pods + 1 upper center brow lamp!)
        BeveledBox(Kit, 'Cab.TopLampBox%s' % EndTag, M_LocoSlate, Dir * 8.66, 0.0, 3.68, 0.34, 0.48, 0.24, Chamfer=0.04)
        CylinderX(Kit, 'Cab.TopLamp%s' % EndTag, M_Headlamp, Dir * 8.83, 0.0, 3.80, 0.075, 0.04, Segments=14)
        for Tag, Sign in (('L', 1.0), ('R', -1.0)):
            BeveledBox(Kit, 'Cab.HeadPod%s%s' % (EndTag, Tag), M_LocoSlate, Dir * 9.38, Sign * 0.92, 1.56, 0.26, 0.48, 0.28, Chamfer=0.04)
            CylinderX(Kit, 'Cab.HeadLed%s%s' % (EndTag, Tag), M_Headlamp, Dir * 9.51, Sign * 0.96, 1.70, 0.082, 0.04, Segments=14)
            CylinderX(Kit, 'Cab.TailLed%s%s' % (EndTag, Tag), M_TailRed, Dir * 9.51, Sign * 0.80, 1.70, 0.055, 0.04, Segments=12)
            # Side cab door + raked side cab window + corner grab rail
            Box(Kit, 'Cab.SideWin%s%s' % (EndTag, Tag), M_Glass, Dir * 7.55, Sign * 1.53, 2.52, 1.12, 0.06, 0.92, Round=0.04)
            Box(Kit, 'Cab.Door%s%s' % (EndTag, Tag), M_LocoSlate, Dir * 6.50, Sign * 1.53, 1.52, 0.72, 0.06, 1.98, Round=0.02)
            # Classic European twin spring buffers flanking the central coupler!
            CylinderX(Kit, 'Buffer.Sleeve%s%s' % (EndTag, Tag), M_Bogie, Dir * 9.48, Sign * 0.88, 1.06, 0.11, 0.48, Segments=14)
            CylinderX(Kit, 'Buffer.Plate%s%s' % (EndTag, Tag), M_Wheel, Dir * 9.74, Sign * 0.88, 1.06, 0.21, 0.05, Segments=18)

        # Heavy beveled angled snowplow obstacle deflector & grounded central knuckle coupler
        BeveledBox(Kit, 'Pilot.Snowplow%s' % EndTag, M_LocoSlate, Dir * 9.02, 0.0, 0.44, 0.78, 2.74, 0.84, Chamfer=0.14)
        Box(Kit, 'Pilot.HazardBar%s' % EndTag, M_Hazard, Dir * 9.41, 0.0, 1.18, 0.06, 2.48, 0.14)
        AddKnuckleCoupler(Kit, 'Coupler.%s' % EndTag, Dir * 9.18, Dir, CouplerZ=0.89, SillAnchorZ=SillZ + 0.06)

    #-- Rooftop High-Voltage Equipment Deck, Ceramic Insulators, Copper Busbar & DUAL Pantographs ----------------------
    BeveledBox(Kit, 'Roof.HvDeck', M_LocoSlate, 0.0, 0.0, 4.14, 12.60, 1.94, 0.18, Chamfer=0.05)
    for InsIdx, Ix in enumerate((-4.6, -2.4, 0.0, 2.4, 4.6)):
        CylinderZ(Kit, 'Roof.Insulator%d' % InsIdx, M_Cream, Ix, 0.62, 4.30, 0.055, 0.16, Segments=10)
    Kit.Pipe('Roof.Busbar', M_Copper, [(-4.6, 0.62, 4.46), (4.6, 0.62, 4.46)], 0.020, Segments=8)
    # Central roof air-conditioning & dynamic brake resistor louver block
    BeveledBox(Kit, 'Roof.ResistorBox', M_Bogie, 0.0, 0.0, 4.30, 3.40, 1.48, 0.28, Chamfer=0.07)

    # Front articulated pantograph (RIGGED!) + Rear folded standby pantograph
    Box(Kit, 'PantoF.Base', M_Bogie, 4.00, 0.0, 4.30, 1.44, 1.20, 0.12, Round=0.02)
    Box(Kit, 'PantoF.Yoke', M_Bogie, 3.48, 0.0, 4.40, 0.20, 0.34, 0.14)
    Kit.Joint('Pantograph', (4.00, 0.0, 4.44), (0.0, 0.0, 1.0), Kind='Prismatic', Limits=(-0.38, 0.34),
              Note='Front Vectron overhead catenary pantograph collector lift')
    with Kit.On('Pantograph'):
        Kit.Pipe('PantoF.LowArm', M_Hazard, [(3.48, 0.0, 4.48), (4.65, 0.0, 4.86)], 0.030, Segments=10)
        CylinderY(Kit, 'PantoF.Knee', M_Bogie, 4.65, 0.0, 4.86, 0.036, 0.68, Segments=12)
        Kit.Pipe('PantoF.UpL', M_Hazard, [(4.65, -0.32, 4.86), (3.85, -0.32, 5.24)], 0.024, Segments=8)
        Kit.Pipe('PantoF.UpR', M_Hazard, [(4.65, 0.32, 4.86), (3.85, 0.32, 5.24)], 0.024, Segments=8)
        Box(Kit, 'PantoF.Bow', M_Copper, 3.85, 0.0, 5.22, 0.18, 1.62, 0.06, Round=0.02)

    # Rear folded standby pantograph
    Box(Kit, 'PantoR.Base', M_Bogie, -4.00, 0.0, 4.30, 1.44, 1.20, 0.12, Round=0.02)
    Kit.Pipe('PantoR.FoldArm', M_Hazard, [(-3.48, 0.0, 4.42), (-4.55, 0.0, 4.56)], 0.028, Segments=8)
    Box(Kit, 'PantoR.FoldBow', M_Copper, -3.95, 0.0, 4.58, 0.18, 1.56, 0.06, Round=0.02)

    VectronClip = Kit.Motion('VectronRun', 4.0, Loop=True, Note='Dual-cab Vectron freight wheels & pantograph', Interpolation='Linear')
    for BogieTag in ('FrontBogie', 'RearBogie'):
        for AxleIdx in (1, 2):
            VectronClip.Track('%sAxle%d' % (BogieTag, AxleIdx), [(0.0, 0.0), (4.0, 720.0)])
    VectronClip.Track('Pantograph', [(0.0, 0.0), (2.0, 0.24), (4.0, 0.0)])
    return Kit


#------------------------------------------------------------------------------------------------------------------------
#                           16. ARMORED COWL-BODY HEAVY CO-CO DIESEL FREIGHT LOCO [NEW FREIGHT LEAD #3]
#------------------------------------------------------------------------------------------------------------------------

def BuildArmoredDieselFreightLoco():
    Kit = Part(
        'ArmoredDieselFreightLoco',
        'Armored Cowl-Body Heavy Co-Co Freight Locomotive',
        'Standard-gauge 21.8 m full-width chamfered cowl-body Co-Co heavy diesel freight locomotive (EMD F45 / 2TE25A / '
        'desert-apocalypse hauler class) with 6-axle HTCR-II bogies, 4-station beveled armored prow nose, 45°-chamfered '
        'full-width engine cowl, beveled intake blisters, 3 roof radiator fans, armored brow visor & snowplow.',
        Summary='21.8 m olive/ochre full-width beveled cowl-body Co-Co heavy freight locomotive.',
    )

    DeckZ = 1.48
    AddHeavyBogie3Axle(Kit, 'FrontBogie', 6.95, WheelRadius=0.533, AxleSpacing=2.04,
                       BolsterTopZ=DeckZ, WheelJointPrefix='FrontBogie')
    AddHeavyBogie3Axle(Kit, 'RearBogie', -6.95, WheelRadius=0.533, AxleSpacing=2.04,
                       BolsterTopZ=DeckZ, WheelJointPrefix='RearBogie')

    #-- Heavy box-beam steel underframe + beveled 5,000-gal diesel fuel tank & twin air tanks --------------------------
    Box(Kit, 'Frame.MainSill', M_LocoSlate, 0.0, 0.0, DeckZ, 20.60, 3.08, 0.24, Round=0.02)
    BeveledBox(Kit, 'FuelTank.Armored', M_LocoSlate, 0.0, 0.0, 0.36, 6.40, 2.44, 1.14, Chamfer=0.14)
    for Tag, Sign in (('L', 1.0), ('R', -1.0)):
        CylinderX(Kit, 'AirTank.%s' % Tag, M_Bogie, 0.0, Sign * 1.24, 1.24, 0.20, 4.20, Segments=14)
        Box(Kit, 'Frame.HazardEdge%s' % Tag, M_Hazard, 0.0, Sign * 1.545, DeckZ + 0.06, 20.40, 0.03, 0.10)

    #-- FULL-WIDTH 45°-CHAMFERED OCTAGONAL COWL ENGINE BODY (X = -10.10 .. +7.45 m!) -----------------------------------
    CowlSection = [
        (-1.50, 1.70), (1.50, 1.70), (1.54, 1.94), (1.54, 3.92),
        (1.06, 4.54), (-1.06, 4.54), (-1.54, 3.92), (-1.54, 1.94),
    ]
    ExtrudeEndX(Kit, 'Cowl.MainBody', M_Olive, CowlSection, -1.325, 17.55)
    # Industrial ochre waist chevron belt & dark charcoal armored roof spine
    Box(Kit, 'Cowl.OchreBand', M_LocoOchre, -1.325, 0.0, 2.18, 17.58, 3.10, 0.36)
    BeveledBox(Kit, 'Cowl.RoofSpine', M_LocoSlate, -1.325, 0.0, 4.46, 17.30, 2.14, 0.18, Chamfer=0.06)

    # Deeply beveled protruding dynamic-brake & rear radiator intake blisters along both flanks!
    for Tag, Sign in (('L', 1.0), ('R', -1.0)):
        # Forward dynamic-brake beveled blister (X = +1.8 .. +5.2 m)
        BeveledBox(Kit, 'Cowl.DynBlister%s' % Tag, M_LocoSlate, 3.50, Sign * 1.54, 3.04, 3.40, 0.24, 0.94, Chamfer=0.08)
        # Rear radiator cooling beveled blister (X = -9.2 .. -4.8 m)
        BeveledBox(Kit, 'Cowl.RadBlister%s' % Tag, M_LocoSlate, -7.00, Sign * 1.54, 2.96, 4.40, 0.28, 1.06, Chamfer=0.09)
        for SlatIdx in range(4):
            Box(Kit, 'Cowl.RadSlat%s%d' % (Tag, SlatIdx), M_Bogie, -7.00, Sign * 1.68,
                3.10 + SlatIdx * 0.22, 3.96, 0.04, 0.08)
        # 8 Armored side engine inspection hatches
        for HIdx in range(8):
            Hx = -4.20 + HIdx * 1.24
            Box(Kit, 'Cowl.Hatch%s%d' % (Tag, HIdx), M_LocoSlate, Hx, Sign * 1.54, 1.88, 0.98, 0.05, 1.02, Round=0.02)
        # Side cab boarding door & armored side window
        Box(Kit, 'Cab.SideDoor%s' % Tag, M_LocoSlate, 5.95, Sign * 1.54, 1.76, 0.78, 0.05, 2.12, Round=0.02)
        Box(Kit, 'Cab.SideWin%s' % Tag, M_Glass, 7.15, Sign * 1.54, 3.16, 1.24, 0.06, 0.84, Round=0.03)

    #-- SCULPTURAL 4-STATION CHAMFERED / BEVELED ARMORED BULLDOG PROW NOSE (X = +7.40 .. +10.55 m!) --------------------
    ChamferedLoftX(Kit, 'Cab.ArmoredProw', M_Olive, [
        (7.40, 1.54, 1.70, 4.54, 0.16, 0.48),
        (8.65, 1.48, 1.70, 4.38, 0.22, 0.50),
        (9.65, 1.38, 1.68, 3.44, 0.26, 0.42),
        (10.52, 1.12, 1.68, 2.86, 0.24, 0.30),
    ])
    # Ochre armored prow nose stripe
    ChamferedLoftX(Kit, 'Cab.ProwStripe', M_LocoOchre, [
        (7.42, 1.56, 2.18, 2.54, 0.04, 0.04),
        (9.40, 1.42, 2.12, 2.48, 0.06, 0.06),
        (10.54, 1.14, 2.08, 2.42, 0.06, 0.06),
    ])
    # Twin faceted armored windshields + overhanging beveled steel sun-hood brow visor!
    BeveledBox(Kit, 'Cab.ArmorBrow', M_LocoSlate, 9.10, 0.0, 4.04, 0.92, 2.52, 0.24, Chamfer=0.06)
    WindshieldFrame = FrameAt((9.12, 0.0, 3.68), (0.86, 0.0, 0.50), (0.0, 1.0, 0.0))
    for Tag, Sign in (('L', 1.0), ('R', -1.0)):
        Kit.Block('Cab.FrontGlass%s' % Tag, M_Glass,
                  WindshieldFrame.ShiftedLocal((Sign * 0.56, 0.0, 0.0)), 0.96, 0.78, 0.07, Round=0.03)
    # Recessed prow headlamp bezel + twin armored ditch-light pods
    BeveledBox(Kit, 'Cab.HeadlampBox', M_LocoSlate, 10.44, 0.0, 2.34, 0.32, 0.74, 0.34, Chamfer=0.05)
    for HIdx, Hy in enumerate((-0.18, 0.18)):
        CylinderX(Kit, 'Cab.Headlamp%d' % HIdx, M_Headlamp, 10.58, Hy, 2.51, 0.095, 0.05, Segments=16)
    for Tag, Sign in (('L', 1.0), ('R', -1.0)):
        BeveledBox(Kit, 'Cab.DitchPod%s' % Tag, M_LocoSlate, 10.20, Sign * 1.02, 1.72, 0.34, 0.30, 0.30, Chamfer=0.05)
        CylinderX(Kit, 'Cab.DitchLamp%s' % Tag, M_Headlamp, 10.36, Sign * 1.02, 1.87, 0.088, 0.04, Segments=14)

    # Heavy pilot plates, V-wedge armored snowplow, anti-climbers, enclosed stairwells & couplers at both ends
    for EndTag, Dir in (('Front', 1.0), ('Rear', -1.0)):
        EndX = Dir * 10.30
        Box(Kit, 'Pilot.%sPlate' % EndTag, M_LocoSlate, EndX - Dir * 0.08, 0.0, 0.44, 0.18, 2.94, 1.08, Round=0.02)
        BeveledBox(Kit, 'Pilot.%sBumper' % EndTag, M_Hazard, EndX + Dir * 0.16, 0.0, DeckZ - 0.02, 0.34, 2.74, 0.28, Chamfer=0.05)
        if Dir > 0:
            ChamferedLoftX(Kit, 'Pilot.ArmorPlow', M_LocoSlate, [
                (EndX - 0.06, 1.38, 0.28, 1.06, 0.08, 0.08),
                (EndX + 0.56, 0.84, 0.26, 0.94, 0.12, 0.12),
            ])
        for SideTag, Sign in (('L', 1.0), ('R', -1.0)):
            Box(Kit, 'Steps.CheekIn%s%s' % (EndTag, SideTag), M_LocoSlate, EndX - Dir * 0.52, Sign * 1.12, 0.46, 0.82, 0.06, 1.06)
            Box(Kit, 'Steps.CheekOut%s%s' % (EndTag, SideTag), M_LocoSlate, EndX - Dir * 0.52, Sign * 1.48, 0.46, 0.82, 0.06, 1.06)
            for StepIdx, Sz in enumerate((0.50, 0.82, 1.14)):
                Box(Kit, 'Steps.%s%s%d' % (EndTag, SideTag, StepIdx), M_Bogie,
                    EndX - Dir * (0.28 + StepIdx * 0.20), Sign * 1.30, Sz, 0.26, 0.38, 0.05)
        AddKnuckleCoupler(Kit, 'Coupler.%s' % EndTag, EndX + Dir * 0.04, Dir, SillAnchorZ=DeckZ + 0.04)

    # Rear cowl tail lamp & red markers
    BeveledBox(Kit, 'Rear.LampBezel', M_LocoSlate, -10.14, 0.0, 3.84, 0.22, 0.64, 0.32, Chamfer=0.04)
    CylinderX(Kit, 'Rear.Headlamp', M_Headlamp, -10.24, 0.0, 4.00, 0.09, 0.04, Segments=14)
    for Tag, Sign in (('L', 1.0), ('R', -1.0)):
        CylinderX(Kit, 'Rear.Marker%s' % Tag, M_TailRed, -10.12, Sign * 0.92, 3.68, 0.072, 0.06, Segments=12)

    # Rooftop hardware: beveled exhaust silencer, 5-chime horn on pedestal, cab HVAC & 3 cooling fans (center rigged!)
    BeveledBox(Kit, 'Roof.CabHvac', M_LocoSlate, 6.80, 0.0, 4.58, 1.24, 1.48, 0.24, Chamfer=0.06)
    Box(Kit, 'Roof.HornBase', M_Bogie, 7.80, 0.0, 4.54, 0.24, 0.54, 0.14)
    for HIdx, (Hy, Hlen) in enumerate(((-0.22, 0.42), (-0.11, 0.36), (0.0, 0.48), (0.11, 0.34), (0.22, 0.28))):
        CylinderX(Kit, 'Roof.Horn%d' % HIdx, M_Rust, 7.80 + 0.5 * Hlen, Hy, 4.66, 0.044, Hlen, Segments=10)
    BeveledBox(Kit, 'Roof.ExhaustCowl', M_Rust, 0.55, 0.0, 4.58, 1.44, 0.88, 0.30, Chamfer=0.07)
    Box(Kit, 'Roof.ExhaustBore', M_TankBlack, 0.55, 0.0, 4.86, 1.04, 0.48, 0.04)

    Kit.Joint('RadiatorFans', (-7.00, 0.0, 4.68), (0.0, 0.0, 1.0), Kind='Revolute', Limits=(-3600.0, 3600.0),
              Note='Armored cowl roof radiator cooling fans')
    for FIdx, Fx in enumerate((-8.35, -7.00, -5.65)):
        CylinderZ(Kit, 'Roof.FanShroud%d' % FIdx, M_LocoSlate, Fx, 0.0, 4.58, 0.56, 0.20, Inner=0.48, Segments=20)
        CylinderZ(Kit, 'Roof.FanShaft%d' % FIdx, M_Bogie, Fx, 0.0, 4.54, 0.13, 0.20, Segments=12)
        if FIdx == 1:
            with Kit.On('RadiatorFans'):
                Blade = Box(Kit, 'Roof.Blade', M_Wheel, Fx + 0.24, 0.0, 4.68, 0.42, 0.11, 0.03)
                Kit.Radial(Blade, 6, (Fx, 0.0, 4.68), (0.0, 0.0, 1.0))
        else:
            Blade = Box(Kit, 'Roof.BladeStatic%d' % FIdx, M_Wheel, Fx + 0.24, 0.0, 4.68, 0.42, 0.11, 0.03)
            Kit.Radial(Blade, 6, (Fx, 0.0, 4.68), (0.0, 0.0, 1.0))

    ArmoredClip = Kit.Motion('ArmoredRun', 4.0, Loop=True, Note='Armored Co-Co freight locomotive wheels & fan spin',
                             Interpolation='Linear')
    for BogieTag in ('FrontBogie', 'RearBogie'):
        for AxleIdx in (1, 2, 3):
            ArmoredClip.Track('%sAxle%d' % (BogieTag, AxleIdx), [(0.0, 0.0), (4.0, 720.0)])
    ArmoredClip.Track('RadiatorFans', [(0.0, 0.0), (4.0, 1440.0)])
    return Kit


#------------------------------------------------------------------------------------------------------------------------
#                                                CATALOGUE EXPORT (16 ASSETS)
#------------------------------------------------------------------------------------------------------------------------

TrainBuilders = [
    BuildDieselFreightLocomotive,
    BuildEuroElectricFreightLoco,
    BuildArmoredDieselFreightLoco,
    BuildMetroElectricTrain,
    BuildMetroBulletLeadCar,
    BuildMetroBrutalistLeadCar,
    BuildFreightBoxcar50ft,
    BuildIndustrialTankCar,
    BuildIntermodalWellCar,
    BuildCommuterPassengerCoach,
    BuildCoalHopperCar,
    BuildCoveredGrainHopper,
    BuildSteelMillGondola,
    BuildHeavyBulkheadFlatcar,
    BuildCupolaCaboose,
    BuildStandardGaugeTrack,
]
