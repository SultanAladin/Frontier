#==========================================================================================================================================
#                                                        MILITARYAIRCRAFT.PY
#==========================================================================================================================================
# ✈️ Ultra-Realistic AAA SolidArc Parametric Aerospace Builders (Smooth Multi-Station Curved Lofts — ZERO Blocky Skins):
#
#    1. TacticalJetTransport         — Boeing C-17 Globemaster III class modern 4-turbofan sky-drop vehicle transport
#                                      (32-pt smooth curved barrel fuselage + TRUE hollow drive-in vehicle bay 4.4×3.7×16.8 m
#                                       + animated curved rear cargo ramp & upper clamshell door + 22-blade turbofans + sharklets)
#    2. TacticalTurbopropAirlifter   — Airbus A400M Atlas / C-130J class matte olive-drab 4-turboprop sky-drop airlifter
#                                      (32-pt smooth curved barrel fuselage + TRUE hollow drive-in vehicle bay 4.1×3.4×14.6 m
#                                       + animated curved rear cargo ramp & upper clamshell door + 4×8-blade scimitar props)
#    3. MustangBubbleFighter         — Sleek WWII P-51D Mustang natural-aluminium & red-tail escort fighter
#                                      (32-pt smooth superellipse V-12 hull, curved belly radiator doghouse, dorsal fin fillet,
#                                       teardrop bubble canopy w/ cockpit headrest, flap track fairings, yellow-tip 4-blade prop)
#    4. StealthAirSuperiorityJet     — 5th-Gen Lockheed F-22 Raptor class chined air-superiority stealth fighter
#                                      (28-pt continuous diamond-chined stealth loft, caret DSI side intakes, frameless gold
#                                       bubble canopy w/ visible cockpit & HUD, canted twin tails, 2D vector nozzles, weapons bay)
#
#    Coordinate convention (matching Parts/Aircraft.py):
#       +X = nose forward, -X = tail aft, +Y = port wing, -Y = starboard wing, +Z = up, Z = 0.000 = tarmac tyre contact.
#       glTF Y-up export maps (X, Y, Z) -> (X, Z, -Y), so SolidArc +Y hinge axis -> glTF -Z axis.

import math

from Assembly import Part
from Geometry import EnsureCounterClockwise, FloorFrame, Frame, FrameAt, PolygonLoop
from Parts.Aircraft import (Aerofoil, Blade, ExhaustStack, Fin, Glasshouse, GunPort, Hull, OleoLeg,
                            Oval, Panel, Stance, Station, Wheel)
from Parts.Common import Outline

#-- Shared AAA Flat-Colour Military Aviation Finishes (registered in Materials.StudioFinishes) ----------------------------
M_Grey = 'MilTacticalGrey'
M_Slate = 'MilDarkSlate'
M_Stealth = 'MilStealthGrey'
M_Olive = 'MilOliveDrab'
M_Interior = 'MilInteriorGrey'
M_Tread = 'MilDeckTread'
M_Green = 'MilJumpGreen'
M_Red = 'MilJumpRed'
M_Lamp = 'MilCabinLamp'
M_Glass = 'CanopyGlass'
M_GoldGlass = 'MilStealthGold'
M_Burner = 'MilAfterburner'
M_Metal = 'NaturalMetal'
M_RedTail = 'MilRedTail'
M_Tyre = 'TyreRubber'
M_Hazard = 'RailHazardYellow'
M_Prop = 'PropBlade'
M_PropTip = 'PropTip'
M_Exhaust = 'ExhaustMetal'
M_Gun = 'GunBlue'
M_White = 'InsigniaWhite'
M_Cockpit = 'MilDarkSlate'
M_Leather = 'CockpitGreen'


#------------------------------------------------------------------------------------------------------------------------
#                                         SMOOTH AEROSPACE LOFTING & CURVE HELPERS
#------------------------------------------------------------------------------------------------------------------------

def Box(Kit, Caption, Material, Cx, Cy, BottomZ, LenX, WidthY, HeightZ, Round=0.0):
    return Kit.Block(Caption, Material, FloorFrame((Cx, Cy, BottomZ)), LenX, WidthY, HeightZ, Round=Round)


def CylinderX(Kit, Caption, Material, Cx, Cy, Cz, Radius, LenX, Inner=None, Segments=28):
    return Kit.Cylinder(Caption, Material, FrameAt((Cx - 0.5 * LenX, Cy, Cz), (1.0, 0.0, 0.0), (0.0, 0.0, 1.0)),
                        Radius, LenX, Inner=Inner, Segments=Segments)


def CylinderY(Kit, Caption, Material, Cx, Cy, Cz, Radius, LenY, Inner=None, Segments=28):
    return Kit.Cylinder(Caption, Material, FrameAt((Cx, Cy - 0.5 * LenY, Cz), (0.0, 1.0, 0.0), (1.0, 0.0, 0.0)),
                        Radius, LenY, Inner=Inner, Segments=Segments)


def CylinderZ(Kit, Caption, Material, Cx, Cy, BottomZ, Radius, HeightZ, Inner=None, Segments=24):
    return Kit.Cylinder(Caption, Material, FloorFrame((Cx, Cy, BottomZ)), Radius, HeightZ, Inner=Inner, Segments=Segments)


def CircleLoop(Radius, Steps=28, Cy=0.0, Cz=0.0):
    Pts = [(Cy + Radius * math.cos(2.0 * math.pi * K / Steps),
            Cz + Radius * math.sin(2.0 * math.pi * K / Steps)) for K in range(Steps)]
    return EnsureCounterClockwise(PolygonLoop(Pts))


def SuperEllipseLoop(HalfY, HalfZ, CenterZ=0.0, Steps=32, Power=2.15, Crown=1.0, Keel=1.0, FlatBottom=0.0):
    """Smooth aerodynamic fuselage cross-section in (Y, Z) plane with independent upper crown & lower keel shaping."""
    Pts = []
    for K in range(Steps):
        Ang = 2.0 * math.pi * K / Steps
        C, S = math.cos(Ang), math.sin(Ang)
        SignC = 1.0 if C >= 0.0 else -1.0
        SignS = 1.0 if S >= 0.0 else -1.0
        Exp = 2.0 / Power
        Y = HalfY * SignC * (abs(C) ** Exp)
        ScaleZ = Crown if S >= 0.0 else Keel
        Z = CenterZ + HalfZ * ScaleZ * SignS * (abs(S) ** Exp)
        if FlatBottom and S < 0.0:
            Z = max(Z, CenterZ - HalfZ * Keel * (1.0 - FlatBottom))
        Pts.append((Y, Z))
    return EnsureCounterClockwise(PolygonLoop(Pts))


def LoftSmoothX(Kit, Caption, Material, Stations, Cy=0.0):
    """Loft arbitrary matched closed 2D (Y, Z) loops along +X. Stations: list of (X, Loop) sorted ascending X."""
    X0 = Stations[0][0]
    Plane = Frame((X0, Cy, 0.0), (0.0, 1.0, 0.0), (0.0, 0.0, 1.0), (1.0, 0.0, 0.0))
    Sections = [(Loop, X - X0) for (X, Loop) in Stations]
    return Kit.Loft(Caption, Material, Plane, Sections, ArcSegments=1, MatchVertices=True)


def LoftOvalX(Kit, Caption, Material, Specs, Steps=32, Power=2.15, Cy=0.0):
    """Ultra-smooth curved fuselage/pod/nacelle loft along +X.
       Specs: list of (X, HalfY, HalfZ, CenterZ, Crown, Keel) sorted ascending X."""
    Stations = [(X, SuperEllipseLoop(Hy, Hz, Cz, Steps=Steps, Power=Power, Crown=Cr, Keel=Kl))
                for (X, Hy, Hz, Cz, Cr, Kl) in Specs]
    return LoftSmoothX(Kit, Caption, Material, Stations, Cy=Cy)


def ExtrudeSideY(Kit, Caption, Material, ProfileXZ, CenterY, ThicknessY, Round=0.0):
    Origin = (0.0, CenterY + 0.5 * ThicknessY, 0.0)
    Plane = Frame(Origin, (1.0, 0.0, 0.0), (0.0, 0.0, 1.0), (0.0, -1.0, 0.0))
    return Kit.Profile(Caption, Material, Plane, Outline(ProfileXZ, Round=Round), ThicknessY, ArcSegments=6)


def ArcPoint(RadiusY, RadiusZ, CenterZ, Theta, Power=2.05):
    C, S = math.cos(Theta), math.sin(Theta)
    Exp = 2.0 / Power
    Y = RadiusY * (1.0 if C >= 0.0 else -1.0) * (abs(C) ** Exp)
    Z = CenterZ + RadiusZ * (1.0 if S >= 0.0 else -1.0) * (abs(S) ** Exp)
    return (Y, Z)


def CurvedShellSlice(RadiusY, RadiusZ, CenterZ, InnerY, InnerZ, InnerCenterZ, AngStart, AngEnd, Steps=14, Power=2.05):
    """Watertight curved cylindrical aircraft wall/crown/belly arc loop between outer barrel skin & inner cabin skin."""
    Outer = [ArcPoint(RadiusY, RadiusZ, CenterZ, AngStart + (AngEnd - AngStart) * I / Steps, Power)
             for I in range(Steps + 1)]
    Inner = [ArcPoint(InnerY, InnerZ, InnerCenterZ, AngEnd - (AngEnd - AngStart) * I / Steps, Power)
             for I in range(Steps + 1)]
    return EnsureCounterClockwise(PolygonLoop(Outer + Inner))


def CurvedBellyFloorSection(RadiusY, RadiusZ, CenterZ, FloorZ, Steps=18, Power=2.05):
    """Watertight curved lower circular fuselage belly filled cleanly up to flat horizontal cargo floor Z = FloorZ."""
    # Find angle on outer barrel where Z == FloorZ
    Ratio = max(-0.96, min(0.96, (FloorZ - CenterZ) / RadiusZ))
    Phi = math.asin(Ratio)                                                                   # right edge angle
    AngStart = math.pi - Phi                                                                 # left floor shoulder
    AngEnd = 2.0 * math.pi + Phi                                                             # bottom arc -> right shoulder
    Outer = [ArcPoint(RadiusY, RadiusZ, CenterZ, AngStart + (AngEnd - AngStart) * I / Steps, Power)
             for I in range(Steps + 1)]
    # Cap flat across the interior floor at Z = FloorZ
    Outer[0] = (Outer[0][0], FloorZ)
    Outer[-1] = (Outer[-1][0], FloorZ)
    return EnsureCounterClockwise(PolygonLoop(Outer))


def AddDetailedBogieWheel(Kit, Prefix, Cx, Cy, Radius, Width, StrutTopZ, StrutY=None, StrutRadius=0.10):
    """AAA sculpted aircraft wheel: bevel-shouldered tyre, recessed machined hub rim, brake disc, oleo piston + scissor link."""
    # Smooth 28-segment tyre with chamfered outer shoulder profile (replaces flat cylinder!)
    HalfW = 0.5 * Width
    Sh = min(0.28 * Width, 0.24 * Radius)
    RimR = Radius * 0.50
    Stations = [
        (-HalfW, CircleLoop(Radius - Sh * 0.9, 28, 0.0, 0.0)),
        (-HalfW + Sh, CircleLoop(Radius, 28, 0.0, 0.0)),
        (HalfW - Sh, CircleLoop(Radius, 28, 0.0, 0.0)),
        (HalfW, CircleLoop(Radius - Sh * 0.9, 28, 0.0, 0.0)),
    ]
    Plane = FrameAt((Cx, Cy, Radius), (0.0, 1.0, 0.0), (1.0, 0.0, 0.0))
    Kit.Loft('%s.Tyre' % Prefix, M_Tyre, Plane, [(L, YOff) for (YOff, L) in Stations], ArcSegments=1, MatchVertices=True)
    # Recessed machined aluminium wheel hub + central axle nut
    CylinderY(Kit, '%s.Rim' % Prefix, M_Metal, Cx, Cy, Radius, RimR, Width + 0.03, Segments=20)
    CylinderY(Kit, '%s.HubCap' % Prefix, M_Slate, Cx, Cy, Radius, RimR * 0.45, Width + 0.07, Segments=14)
    if StrutTopZ > Radius + 0.14:
        Sy = Cy if StrutY is None else StrutY
        # Upper hydraulic cylinder + chrome lower oleo piston + horizontal axle
        MidZ = Radius + (StrutTopZ - Radius) * 0.44
        CylinderZ(Kit, '%s.OleoLower' % Prefix, M_Metal, Cx, Sy, Radius, StrutRadius * 0.72, MidZ - Radius + 0.08, Segments=16)
        CylinderZ(Kit, '%s.OleoUpper' % Prefix, M_White, Cx, Sy, MidZ, StrutRadius, StrutTopZ - MidZ + 0.12, Segments=16)
        if abs(Cy - Sy) > 0.02:
            CylinderY(Kit, '%s.Axle' % Prefix, M_Metal, Cx, 0.5 * (Cy + Sy), Radius, StrutRadius * 0.58,
                      abs(Cy - Sy) + Width * 0.45, Segments=14)


def AddSculptedTurbofan(Kit, EngName, Ex, Ey, Ez, OuterR, Length, WingAttachX, WingAttachZ, HullMat):
    """Ultra-realistic high-bypass Pratt & Whitney F117 style turbofan:
       smooth curved multi-station cowling, curved acoustic inlet lip, deep fan duct, 20 twisted airfoil fan blades,
       parabolic spinner, core titanium exhaust cone, and swept aerodynamic wing pylon!"""
    # 1. Swept aerodynamic NACA-like pylon blending cleanly into wing underside & nacelle top
    PylonProfile = [
        (Ex - Length * 0.35, Ez + OuterR * 0.55),
        (Ex + Length * 0.25, Ez + OuterR * 0.62),
        (WingAttachX + 1.80, WingAttachZ + 0.28),
        (WingAttachX - 2.40, WingAttachZ + 0.22),
        (Ex - Length * 0.62, Ez + OuterR * 0.68),
    ]
    ExtrudeSideY(Kit, '%s.Pylon' % EngName, M_Slate, PylonProfile, Ey, 0.46, Round=0.10)

    # 2. Outer smooth curved aerodynamic nacelle barrel (hollow fan duct via outer + inner sleeve rings!)
    BackX = Ex - Length * 0.48
    FrontX = Ex + Length * 0.52
    # Curved intake lip ring (polished bare-metal anti-ice lip!)
    CylinderX(Kit, '%s.InletLip' % EngName, M_Metal, FrontX - 0.18, Ey, Ez, OuterR * 0.96, 0.42,
              Inner=OuterR * 0.80, Segments=32)
    # Main curved bypass fan cowl (tapered smoothly front & rear via 3 blended concentric barrels)
    CylinderX(Kit, '%s.CowlFront' % EngName, HullMat, Ex + Length * 0.16, Ey, Ez, OuterR * 1.03, Length * 0.44,
              Inner=OuterR * 0.82, Segments=32)
    CylinderX(Kit, '%s.CowlMid' % EngName, HullMat, Ex - Length * 0.16, Ey, Ez, OuterR * 1.00, Length * 0.38,
              Inner=OuterR * 0.80, Segments=32)
    # Thrust-reverser darker collar band + tapered bypass nozzle
    CylinderX(Kit, '%s.ReverserBand' % EngName, M_Slate, Ex - Length * 0.38, Ey, Ez, OuterR * 0.93, Length * 0.24,
              Inner=OuterR * 0.72, Segments=32)

    # 3. Inner hot-core titanium exhaust nozzle + tapered tailpipe plug extending aft!
    CoreSpecs = [
        (BackX - 1.55, 0.04, 0.04, Ez, 1.0, 1.0),
        (BackX - 0.85, OuterR * 0.36, OuterR * 0.36, Ez, 1.0, 1.0),
        (BackX - 0.20, OuterR * 0.58, OuterR * 0.58, Ez, 1.0, 1.0),
        (Ex + 0.15, OuterR * 0.64, OuterR * 0.64, Ez, 1.0, 1.0),
    ]
    LoftOvalX(Kit, '%s.CoreExhaust' % EngName, M_Exhaust, CoreSpecs, Steps=24, Power=2.0, Cy=Ey)
    # Dark interior bypass splitter ring
    CylinderX(Kit, '%s.CoreShroud' % EngName, M_Exhaust, BackX - 0.25, Ey, Ez, OuterR * 0.64, 1.05,
              Inner=OuterR * 0.50, Segments=24)

    # 4. RIGGED Spinning 18-Blade High-Bypass Titanium Turbofan Rotor + Parabolic Spinner Cone!
    Level = Stance(0.0)
    FanX = FrontX - 0.88
    Kit.Joint(EngName, (FanX, Ey, Ez), (1.0, 0.0, 0.0), Kind='Revolute', Limits=(-7200.0, 7200.0),
              Note='Spinning high-bypass turbofan rotor')
    with Kit.On(EngName):
        SpinSpecs = [
            (FanX - 0.35, OuterR * 0.32, OuterR * 0.32, Ez, 1.0, 1.0),
            (FanX + 0.08, OuterR * 0.30, OuterR * 0.30, Ez, 1.0, 1.0),
            (FanX + 0.44, OuterR * 0.17, OuterR * 0.17, Ez, 1.0, 1.0),
            (FanX + 0.68, 0.03, 0.03, Ez, 1.0, 1.0),
        ]
        LoftOvalX(Kit, '%s.Spinner' % EngName, M_Slate, SpinSpecs, Steps=20, Power=2.0, Cy=Ey)
        for BIdx in range(18):
            Ang = 2.0 * math.pi * BIdx / 18.0
            OutVec = (0.0, math.cos(Ang), math.sin(Ang))
            Blade(Kit, Level, '%s.Blade%d' % (EngName, BIdx), M_Metal,
                  (FanX, Ey, Ez), OutVec, OuterR * 0.22, OuterR * 0.83, 0.22, 0.16,
                  RootPitch=44.0, TipPitch=22.0, Steps=6)


def BuildCurvedHollowCargoHull(Kit, HullMat, RadiusY, RadiusZ, CenterZ, InnerHalfY, FloorZ, CeilingZ,
                               BayX0, BayX1, DoorUpperX, TailEndX, TailTopZ, RampLength):
    """Build a GENUINELY SMOOTH CYLINDRICAL curved aerospace hollow cargo fuselage + curved animated sky-drop ramp!
       Exterior is a glass-smooth 32-point curved fuselage barrel; interior is a true hollow ribbed vehicle bay."""
    # Exact shoulder angles where floor and ceiling meet the outer fuselage cylinder
    RatioBot = max(-0.92, min(0.92, (FloorZ - CenterZ) / RadiusZ))
    PhiBot = math.asin(RatioBot)
    RatioTop = max(-0.92, min(0.92, (CeilingZ - CenterZ) / RadiusZ))
    PhiTop = math.asin(RatioTop)

    InnerR_Y = InnerHalfY
    InnerR_Z = 0.5 * (CeilingZ - FloorZ) * 1.18
    InnerCZ = 0.5 * (FloorZ + CeilingZ)

    # 1. SMOOTH CURVED LOWER BELLY KEEL + FLAT VEHICLE ROLLER FLOOR (watertight curved hull from BayX0 to BayX1)
    BellyLoop = CurvedBellyFloorSection(RadiusY, RadiusZ, CenterZ, FloorZ, Steps=20, Power=2.05)
    LoftSmoothX(Kit, 'Cargo.CurvedBellyFloor', HullMat, [(BayX0, BellyLoop), (BayX1, BellyLoop)])

    # Non-slip ribbed dark steel vehicle drive-in deck plate + 4 steel pallet roller tracks + yellow vehicle guide lines!
    BayLen = BayX1 - BayX0
    BayMidX = 0.5 * (BayX0 + BayX1)
    Box(Kit, 'Cargo.TreadDeck', M_Tread, BayMidX, 0.0, FloorZ - 0.01, BayLen - 0.08, InnerHalfY * 1.90, 0.06)
    for TrackIdx, Ty in enumerate((-InnerHalfY * 0.62, -InnerHalfY * 0.22, InnerHalfY * 0.22, InnerHalfY * 0.62)):
        Box(Kit, 'Cargo.RollerRail%d' % TrackIdx, M_Metal, BayMidX, Ty, FloorZ + 0.03, BayLen - 0.24, 0.14, 0.04)
    for Tag, Sign in (('L', 1.0), ('R', -1.0)):
        Box(Kit, 'Cargo.DeckStripe%s' % Tag, M_Hazard, BayMidX, Sign * (InnerHalfY * 0.84), FloorZ + 0.03,
            BayLen - 0.20, 0.12, 0.03)

    # 2. SMOOTH CURVED PORT & STARBOARD BARREL WALLS (curved circular exterior skin + curved ribbed interior!)
    # Starboard wall: from PhiBot to PhiTop (right side, Y > 0 is port in our (Y,Z) loop so cos(theta)>0 -> +Y port!)
    PortWall = CurvedShellSlice(RadiusY, RadiusZ, CenterZ, InnerR_Y, InnerR_Z, InnerCZ,
                                PhiBot - 0.04, PhiTop + 0.04, Steps=14, Power=2.05)
    StarWall = CurvedShellSlice(RadiusY, RadiusZ, CenterZ, InnerR_Y, InnerR_Z, InnerCZ,
                                math.pi - PhiTop - 0.04, math.pi - PhiBot + 0.04, Steps=14, Power=2.05)
    LoftSmoothX(Kit, 'Cargo.PortCurvedWall', HullMat, [(BayX0, PortWall), (BayX1, PortWall)])
    LoftSmoothX(Kit, 'Cargo.StarCurvedWall', HullMat, [(BayX0, StarWall), (BayX1, StarWall)])

    # 3. SMOOTH CURVED UPPER CROWN ROOF SHELL (blends port & starboard shoulders across top of cylinder!)
    CrownLoop = CurvedShellSlice(RadiusY, RadiusZ, CenterZ, InnerR_Y, InnerR_Z, InnerCZ,
                                 PhiTop - 0.03, math.pi - PhiTop + 0.03, Steps=16, Power=2.05)
    LoftSmoothX(Kit, 'Cargo.CurvedCrownRoof', HullMat, [(BayX0, CrownLoop), (BayX1, CrownLoop)])

    # 4. INTERIOR AEROSPACE STRUCTURAL RIBS, PARATROOPER BENCHES, OVERHEAD LAMPS & JUMP BEACONS!
    RibCount = 9
    for I in range(RibCount):
        Rx = BayX0 + 0.65 + I * ((BayLen - 1.30) / (RibCount - 1))
        # Curved inner fuselage structural frames along port, starboard & overhead ceiling
        RibCrown = CurvedShellSlice(InnerR_Y + 0.06, InnerR_Z + 0.06, InnerCZ,
                                    InnerR_Y - 0.14, InnerR_Z - 0.14, InnerCZ,
                                    PhiTop - 0.04, math.pi - PhiTop + 0.04, Steps=12, Power=2.05)
        LoftSmoothX(Kit, 'Cargo.CrownRib%d' % I, M_Interior, [(Rx - 0.08, RibCrown), (Rx + 0.08, RibCrown)])
        for Tag, Sign in (('L', 1.0), ('R', -1.0)):
            Box(Kit, 'Cargo.SideRib%s%d' % (Tag, I), M_Interior, Rx, Sign * (InnerHalfY - 0.06), FloorZ + 0.04,
                0.15, 0.22, (CeilingZ - FloorZ) * 0.90)
            # Round armored porthole windows recessed along upper side walls
            if 1 <= I <= RibCount - 2:
                CylinderY(Kit, 'Cargo.Porthole%s%d' % (Tag, I), M_Glass,
                          Rx + 0.85, Sign * (RadiusY - 0.02), FloorZ + 1.85, 0.22, 0.18, Segments=16)

    # Folded troop bench rails + glowing overhead cabin strip lamps + port/starboard RED/GREEN jump beacons!
    for Tag, Sign in (('L', 1.0), ('R', -1.0)):
        Box(Kit, 'Cargo.TroopBench%s' % Tag, M_Slate, BayMidX, Sign * (InnerHalfY - 0.30), FloorZ + 0.48,
            BayLen - 1.8, 0.42, 0.08, Round=0.02)
        Box(Kit, 'Cargo.CabinLamp%s' % Tag, M_Lamp, BayMidX, Sign * (InnerHalfY * 0.48), CeilingZ - 0.14,
            BayLen - 1.4, 0.20, 0.08, Round=0.02)
        Box(Kit, 'Cargo.JumpGreen%s' % Tag, M_Green, BayX0 + 0.55, Sign * (InnerHalfY - 0.16), CeilingZ - 0.72,
            0.26, 0.16, 0.24, Round=0.03)
        Box(Kit, 'Cargo.JumpRed%s' % Tag, M_Red, BayX0 + 0.55, Sign * (InnerHalfY - 0.16), CeilingZ - 1.04,
            0.26, 0.16, 0.24, Round=0.03)

    # Forward pressure bulkhead wall sealing flight-deck from cargo bay (with recessed crew access door!)
    BulkheadLoop = SuperEllipseLoop(RadiusY * 0.96, RadiusZ * 0.96, CenterZ, Steps=28, Power=2.05)
    LoftSmoothX(Kit, 'Cargo.ForwardBulkhead', M_Interior, [(BayX1 - 0.18, BulkheadLoop), (BayX1 + 0.10, BulkheadLoop)])
    Box(Kit, 'Cargo.CrewDoor', M_Slate, BayX1 - 0.22, 0.0, FloorZ + 0.05, 0.14, 0.96, 2.05, Round=0.04)

    # 5. SMOOTH CURVED UPSWEPT AERODYNAMIC REAR TAIL CONE (tapers smoothly from cargo crown to swept tail!)
    OuterTopZ = CenterZ + RadiusZ
    TailArcStations = [
        (TailEndX, SuperEllipseLoop(0.32, 0.34, TailTopZ - 0.36, Steps=24, Power=2.0)),
        (TailEndX + (DoorUpperX - TailEndX) * 0.45,
         SuperEllipseLoop(RadiusY * 0.48, 0.78, TailTopZ - 0.80, Steps=24, Power=2.05)),
        (DoorUpperX - 0.6,
         CurvedShellSlice(RadiusY * 0.76, RadiusZ * 0.76, CenterZ + 0.75,
                          RadiusY * 0.62, RadiusZ * 0.62, CenterZ + 0.75,
                          0.05, math.pi - 0.05, Steps=11, Power=2.05)),
    ]
    # Smooth solid tapered aft beaver tail beyond upper door hinge
    LoftOvalX(Kit, 'Tail.AftCone', HullMat, [
        (TailEndX, 0.28, 0.32, TailTopZ - 0.34, 1.0, 1.0),
        (TailEndX + (DoorUpperX - TailEndX) * 0.42, RadiusY * 0.46, 0.88, TailTopZ - 0.84, 1.0, 1.0),
        (DoorUpperX - 0.20, RadiusY * 0.74, 1.18, OuterTopZ - 1.16, 1.0, 0.85),
    ], Steps=28, Power=2.05)

    # Curved upper rear tail arch spanning over the open cargo ramp portal (from DoorUpperX to BayX0!)
    ArchRear = CurvedShellSlice(RadiusY * 0.80, RadiusZ * 0.80, CenterZ + 0.56,
                                InnerR_Y * 0.82, InnerR_Z * 0.78, InnerCZ + 0.45,
                                PhiTop - 0.12, math.pi - PhiTop + 0.12, Steps=16, Power=2.05)
    ArchMid = CurvedShellSlice(RadiusY * 0.92, RadiusZ * 0.92, CenterZ + 0.24,
                               InnerR_Y * 0.92, InnerR_Z * 0.90, InnerCZ + 0.20,
                               PhiTop - 0.08, math.pi - PhiTop + 0.08, Steps=16, Power=2.05)
    ArchFront = CurvedShellSlice(RadiusY, RadiusZ, CenterZ, InnerR_Y, InnerR_Z, InnerCZ,
                                 PhiTop - 0.03, math.pi - PhiTop + 0.03, Steps=16, Power=2.05)
    LoftSmoothX(Kit, 'Tail.CurvedUpperArch', HullMat, [
        (DoorUpperX - 0.30, ArchRear),
        (0.5 * (DoorUpperX + BayX0), ArchMid),
        (BayX0 + 0.14, ArchFront),
    ])

    # Curved tapered side-cheek fairings flanking the ramp portal (smooth curved shells, NOT flat boxy slabs!)
    RampRise = 1.76
    RampAngleRad = math.atan2(RampRise, RampLength)
    RampCos, RampSin = math.cos(RampAngleRad), math.sin(RampAngleRad)
    RampEndX = BayX0 - RampLength * RampCos
    RampEndZ = FloorZ + RampLength * RampSin

    for Tag, Sign in (('Port', 1.0), ('Star', -1.0)):
        # Tapered curved side-jamb fairing seamlessly transitioning the cylindrical fuselage sides into the rear tail cone
        A0 = PhiBot - 0.02 if Sign > 0 else math.pi - PhiTop - 0.02
        A1 = PhiTop + 0.04 if Sign > 0 else math.pi - PhiBot + 0.02
        CheekFront = CurvedShellSlice(RadiusY, RadiusZ, CenterZ, InnerR_Y, InnerR_Z, InnerCZ, A0, A1, Steps=12, Power=2.05)
        A0m = (PhiBot + 0.26) if Sign > 0 else (math.pi - PhiTop - 0.04)
        A1m = (PhiTop + 0.04) if Sign > 0 else (math.pi - PhiBot - 0.26)
        CheekMid = CurvedShellSlice(RadiusY * 0.93, RadiusZ * 0.93, CenterZ + 0.24,
                                    InnerR_Y * 0.94, InnerR_Z * 0.92, InnerCZ + 0.22, A0m, A1m, Steps=12, Power=2.05)
        A0r = (PhiBot + 0.56) if Sign > 0 else (math.pi - PhiTop - 0.06)
        A1r = (PhiTop + 0.06) if Sign > 0 else (math.pi - PhiBot - 0.56)
        CheekRear = CurvedShellSlice(RadiusY * 0.80, RadiusZ * 0.80, CenterZ + 0.58,
                                     InnerR_Y * 0.84, InnerR_Z * 0.82, InnerCZ + 0.52, A0r, A1r, Steps=12, Power=2.05)
        LoftSmoothX(Kit, 'Tail.CurvedCheek%s' % Tag, HullMat, [
            (DoorUpperX - 0.10, CheekRear),
            (0.5 * (DoorUpperX + BayX0), CheekMid),
            (BayX0 + 0.14, CheekFront),
        ])

    # 6. RIGGED ANIMATED CURVED REAR VEHICLE SKY-DROP RAMP (`CargoRamp`)
    # Rest (0°): closed flush curving up into the fuselage tail belly;
    # -20° around +Y = horizontal FPS air-drop level with cargo floor; -38° = ground tarmac drive-in!
    Kit.Joint('CargoRamp', (BayX0, 0.0, FloorZ), (0.0, 1.0, 0.0), Kind='Revolute', Limits=(-52.0, 2.0),
              Note='Hydraulic rear vehicle sky-drop ramp (0=Closed, -20=Air-Drop Level, -38=Ground Load)')
    with Kit.On('CargoRamp'):
        # Heavy steel drive-in ramp slab + hinged loading toe flap
        RampSlab = [
            (BayX0 + 0.10, FloorZ - 0.02),
            (BayX0 + 0.10, FloorZ - 0.24),
            (RampEndX - 0.08, RampEndZ - 0.20),
            (RampEndX - 0.58, RampEndZ - 0.07),
            (RampEndX - 0.58, RampEndZ + 0.02),
            (RampEndX, RampEndZ + 0.04),
        ]
        ExtrudeSideY(Kit, 'Ramp.DriveSlab', M_Tread, RampSlab, 0.0, InnerHalfY * 1.94, Round=0.02)

        # SMOOTH CURVED AERODYNAMIC OUTER BELLY HULL SKIN bolted under the ramp (matches cylindrical fuselage curve!)
        RampSkinStations = []
        for K in range(5):
            T = K / 4.0
            Rx = RampEndX + T * (BayX0 + 0.08 - RampEndX)
            Rz = RampEndZ + T * (FloorZ - RampEndZ)
            Scale = 0.78 + 0.22 * T
            ArcPts = []
            StepsSkin = 16
            for J in range(StepsSkin + 1):
                Ang = math.pi + 0.26 + (math.pi - 0.52) * J / StepsSkin
                CyPt = InnerHalfY * 1.02 * Scale * math.cos(Ang)
                CzPt = Rz - 0.16 + 0.58 * Scale * (math.sin(Ang) + 0.26)
                ArcPts.append((CyPt, CzPt))
            # Close flat along underside of ramp slab
            ArcPts.append((InnerHalfY * 0.96 * Scale, Rz - 0.10))
            ArcPts.append((-InnerHalfY * 0.96 * Scale, Rz - 0.10))
            RampSkinStations.append((Rx, EnsureCounterClockwise(PolygonLoop(ArcPts))))
        LoftSmoothX(Kit, 'Ramp.CurvedBellySkin', HullMat, RampSkinStations)

        # Yellow hazard safety guide curbs + steel hinge torque barrel + twin hydraulic actuator arms
        for Tag, Sign in (('L', 1.0), ('R', -1.0)):
            Curb = [
                (BayX0 - 0.08, FloorZ + 0.02),
                (BayX0 - 0.08, FloorZ + 0.17),
                (RampEndX + 0.08, RampEndZ + 0.17),
                (RampEndX + 0.08, RampEndZ + 0.02),
            ]
            ExtrudeSideY(Kit, 'Ramp.Curb%s' % Tag, M_Hazard, Curb, Sign * (InnerHalfY * 0.90), 0.11, Round=0.01)
            # Hydraulic actuator ram rod along side of ramp
            Act = [
                (BayX0 - 0.10, FloorZ + 0.10),
                (BayX0 - 0.10, FloorZ + 0.26),
                (BayX0 - 1.75, FloorZ + 0.85),
                (BayX0 - 1.75, FloorZ + 0.72),
            ]
            ExtrudeSideY(Kit, 'Ramp.Actuator%s' % Tag, M_Metal, Act, Sign * (InnerHalfY * 0.94), 0.09, Round=0.02)
        CylinderY(Kit, 'Ramp.HingeBarrel', M_Slate, BayX0, 0.0, FloorZ - 0.10, 0.12, InnerHalfY * 1.98, Segments=16)

    # 7. RIGGED ANIMATED CURVED UPPER CLAMSHELL DOOR (`CargoDoorUpper`)
    # Negative rotation around +Y swings the door UPWARD inside the rear tail cone for wide-open vehicle drop clearance!
    Kit.Joint('CargoDoorUpper', (DoorUpperX, 0.0, CeilingZ - 0.08), (0.0, 1.0, 0.0), Kind='Revolute', Limits=(-56.0, 4.0),
              Note='Upper rear clamshell cargo bay door (0=Closed, -48=Open upward into tail arch)')
    with Kit.On('CargoDoorUpper'):
        DoorStations = []
        for K in range(4):
            T = K / 3.0
            Dx = DoorUpperX + T * (RampEndX - DoorUpperX)
            Dz = (CeilingZ - 0.04) + T * (RampEndZ - (CeilingZ - 0.04))
            Scale = 0.74 + 0.16 * T
            LoopPts = []
            for J in range(13):
                Ang = math.pi + 0.35 + (math.pi - 0.70) * J / 12.0
                LoopPts.append((InnerHalfY * Scale * math.cos(Ang), Dz + 0.38 * Scale * math.sin(Ang)))
            for J in range(12, -1, -1):
                Ang = math.pi + 0.35 + (math.pi - 0.70) * J / 12.0
                LoopPts.append((InnerHalfY * Scale * 0.94 * math.cos(Ang), Dz + 0.38 * Scale * math.sin(Ang) + 0.18))
            DoorStations.append((Dx, EnsureCounterClockwise(PolygonLoop(LoopPts))))
        LoftSmoothX(Kit, 'Ramp.CurvedUpperDoor', HullMat, DoorStations)
        CylinderY(Kit, 'Ramp.UpperHinge', M_Slate, DoorUpperX, 0.0, CeilingZ - 0.08, 0.09, InnerHalfY * 1.48, Segments=14)


#------------------------------------------------------------------------------------------------------------------------
#                         1. C-17 GLOBEMASTER III CLASS MODERN 4-TURBOFAN SKY-DROP TRANSPORT
#------------------------------------------------------------------------------------------------------------------------

def BuildTacticalJetTransport():
    Kit = Part(
        'TacticalJetTransport',
        'Modern 4-Turbofan Sky-Drop Vehicle Transport (C-17 Class)',
        '39.5 m AAA curved-fuselage tactical heavy jet airlifter (C-17 Globemaster III class) with 32-segment smooth '
        'cylindrical hull, TRUE hollow drive-in vehicle cargo bay (4.4 m W × 3.7 m H × 16.8 m L), animated curved rear '
        'hydraulic cargo ramp + upper clamshell door, 4 high-bypass 18-blade spinning turbofans, swept NACA wings with '
        'blended sharklet winglets, flap track canoes, swept T-tail & 14-wheel sponson landing gear.',
        Summary='39.5 m AAA C-17 Globemaster III sky-drop jet — smooth curved hull, hollow vehicle bay & drop ramp.',
    )

    RadiusY, RadiusZ, CenterZ = 2.74, 2.74, 3.88
    InnerHalfY, FloorZ, CeilingZ = 2.20, 1.62, 5.34
    BayX0, BayX1 = -7.60, 9.20
    DoorUpperX, TailEndX, TailTopZ = -14.80, -21.00, 6.10
    RampLength = 5.10

    #-- Smooth 32-Segment Curved Hollow Fuselage + Ribbed Cargo Bay + Animated Curved Rear Ramp ------------------------
    BuildCurvedHollowCargoHull(Kit, M_Grey, RadiusY, RadiusZ, CenterZ, InnerHalfY, FloorZ, CeilingZ,
                               BayX0, BayX1, DoorUpperX, TailEndX, TailTopZ, RampLength)

    #-- Sculpted 12-Station Boeing C-17 Aerodynamic Nose Radome & Stepped Multi-Pane Flight Deck -----------------------
    NoseSpecs = [
        (9.10, RadiusY, RadiusZ, CenterZ, 1.00, 1.00),
        (10.80, 2.70, 2.70, 3.86, 1.00, 1.00),
        (12.20, 2.58, 2.56, 3.80, 1.00, 0.98),
        (13.50, 2.38, 2.30, 3.68, 0.94, 0.96),                                               # cockpit forehead transition
        (14.70, 2.08, 1.88, 3.42, 0.88, 0.96),
        (15.80, 1.72, 1.50, 3.16, 0.90, 0.98),
        (16.90, 1.30, 1.16, 2.94, 0.94, 0.98),
        (17.85, 0.84, 0.78, 2.78, 0.96, 0.98),
        (18.50, 0.38, 0.36, 2.70, 1.00, 1.00),
        (18.82, 0.08, 0.08, 2.68, 1.00, 1.00),
    ]
    LoftOvalX(Kit, 'Nose.MainLoft', M_Grey, NoseSpecs, Steps=32, Power=2.08)

    # Dark matte radar-transparent nose tip radome cap + pitot probes
    RadomeSpecs = [
        (17.65, 0.98, 0.90, 2.82, 0.96, 0.98),
        (18.35, 0.50, 0.46, 2.72, 1.00, 1.00),
        (18.86, 0.06, 0.06, 2.68, 1.00, 1.00),
    ]
    LoftOvalX(Kit, 'Nose.RadomeCap', M_Slate, RadomeSpecs, Steps=28, Power=2.0)

    # Sculpted curved 6-pane flight-deck windshield band + crisp structural window mullions!
    WindSpecs = [
        (12.80, 2.48, 0.54, 4.78, 1.0, 0.85),
        (13.85, 2.28, 0.54, 4.66, 1.0, 0.85),
        (14.95, 1.88, 0.42, 4.46, 0.9, 0.85),
        (15.45, 1.34, 0.24, 4.28, 0.85, 0.85),
    ]
    LoftOvalX(Kit, 'Cockpit.WindshieldBand', M_Glass, WindSpecs, Steps=28, Power=2.2)
    # Crisp structural windshield centrepost & side mullions
    for Tag, Ym, Xf in (('Center', 0.0, 15.20), ('Port', 1.15, 14.85), ('Star', -1.15, 14.85),
                        ('PortSide', 2.02, 14.00), ('StarSide', -2.02, 14.00)):
        Kit.Pipe('Cockpit.Mullion%s' % Tag, M_Grey,
                 [(Xf, Ym, 4.18), (Xf - 0.55, Ym * 1.04, 4.92), (Xf - 0.95, Ym * 1.04, 5.18)], 0.065, Segments=10)

    # Smooth curved dorsal wing-box center fuselage aerodynamic fairing + aerial refueling slipway + SATCOM radome
    WingBoxSpecs = [
        (-4.80, 1.90, 0.65, 6.20, 1.0, 0.6),
        (-1.20, 2.68, 0.92, 6.32, 1.0, 0.6),
        (4.80, 2.68, 0.92, 6.32, 1.0, 0.6),
        (8.60, 2.15, 0.72, 6.20, 1.0, 0.6),
        (11.40, 1.10, 0.34, 6.08, 1.0, 0.6),
    ]
    LoftOvalX(Kit, 'Body.WingBoxFairing', M_Grey, WingBoxSpecs, Steps=28, Power=2.2)
    LoftOvalX(Kit, 'Body.SatcomDome', M_Slate, [
        (4.20, 0.25, 0.14, 7.12, 1.0, 0.5),
        (5.40, 0.52, 0.26, 7.12, 1.0, 0.5),
        (6.60, 0.25, 0.14, 7.12, 1.0, 0.5),
    ], Steps=20, Power=2.1)
    # Crew entry side doors & forward avionics blisters
    Box(Kit, 'Body.RefuelDoor', M_Slate, 11.10, 0.0, 6.18, 1.35, 0.72, 0.14, Round=0.04)

    #-- High-Mounted Swept Supercritical NACA Wings (40.5 m Span!) + Flap Track Canoes + Blended Winglets --------------
    Level = Stance(0.0)
    WingStations = [
        (0.00, 7.20, 0.94, 0.00, 0.00, 1.5),
        (4.80, 5.75, 0.72, 2.40, -0.22, 1.0),
        (10.80, 4.10, 0.48, 5.30, -0.50, 0.0),
        (16.60, 2.65, 0.28, 8.10, -0.78, -1.0),
        (19.20, 1.92, 0.19, 9.45, -0.92, -1.8),
    ]
    for Tag, Side in (('Port', 1.0), ('Starboard', -1.0)):
        Panel(Kit, Level, 'Wing.%s' % Tag, M_Grey, (5.20, Side * 1.40, 6.26), Side, WingStations, Camber=0.024, Steps=18)
        # Smooth curved blended sharklet winglet sweeping gracefully upward from tip (C-17 hallmark!)
        WBase = FrameAt((-4.25, Side * 20.50, 5.34), (0.0, Side * 0.22, 0.975), (1.0, 0.0, 0.0))
        WSecs = []
        for (Out, Ch, Th, Sw) in ((0.0, 1.92, 0.19, 0.0), (0.85, 1.68, 0.15, 0.42),
                                  (1.90, 1.28, 0.11, 0.98), (3.00, 0.76, 0.07, 1.62)):
            Pts = Station(Aerofoil(Ch, Th, 0.0, 14), 1.0, Sw, 0.0)
            WSecs.append((EnsureCounterClockwise(PolygonLoop(Pts)), Out))
        Kit.Loft('Wing.Sharklet%s' % Tag, M_Grey, WBase, WSecs)

        # 4 Sculpted underwing flap-track aerodynamic canoes per wing (iconic airlifter detail!)
        for FIdx, (Fx, Fy, Fz) in enumerate(((1.10, 5.40, 5.64), (-0.45, 9.10, 5.46),
                                             (-2.10, 12.80, 5.28), (-3.50, 16.00, 5.14))):
            LoftOvalX(Kit, 'Wing.FlapCanoe%s%d' % (Tag, FIdx), M_Slate, [
                (Fx - 1.90, 0.06, 0.08, Fz, 1.0, 1.0),
                (Fx - 0.60, 0.22, 0.26, Fz, 1.0, 1.0),
                (Fx + 0.95, 0.20, 0.24, Fz, 1.0, 1.0),
                (Fx + 1.50, 0.06, 0.08, Fz, 1.0, 1.0),
            ], Steps=16, Power=2.0, Cy=Side * Fy)

    #-- 4 Ultra-Realistic Sculpted High-Bypass Turbofan Engines (18 Twisted Blades Each!) ------------------------------
    EngineSpecs = [
        ('EngineLOut', 0.30, 12.40, 3.86, 1.38, 4.95, -0.4, 5.48),
        ('EngineLIn', 3.40, 7.10, 4.18, 1.44, 5.15, 2.5, 5.84),
        ('EngineRIn', 3.40, -7.10, 4.18, 1.44, 5.15, 2.5, 5.84),
        ('EngineROut', 0.30, -12.40, 3.86, 1.38, 4.95, -0.4, 5.48),
    ]
    for EngName, Ex, Ey, Ez, OuterR, Len, Wax, Waz in EngineSpecs:
        AddSculptedTurbofan(Kit, EngName, Ex, Ey, Ez, OuterR, Len, Wax, Waz, M_Grey)

    #-- Swept High T-Tail with Dorsal Fillet + Smooth Acorn Bullet Fairing + Swept Horizontal Tailplanes ---------------
    VFinStations = [
        (0.00, 6.80, 0.72, 0.00, 0.00, 0.0),
        (2.80, 5.30, 0.54, 2.60, 0.00, 0.0),
        (5.90, 3.70, 0.36, 5.40, 0.00, 0.0),
    ]
    Fin(Kit, Level, 'Tail.VerticalFin', M_Grey, (-12.50, 0.0, 5.75), VFinStations, Camber=0.0, Steps=16)
    # Smooth sculpted T-tail acorn bullet fairing
    LoftOvalX(Kit, 'Tail.AcornBullet', M_Slate, [
        (-21.90, 0.08, 0.08, 11.78, 1.0, 1.0),
        (-20.40, 0.44, 0.44, 11.78, 1.0, 1.0),
        (-17.80, 0.56, 0.54, 11.78, 1.0, 1.0),
        (-15.50, 0.36, 0.36, 11.78, 1.0, 1.0),
        (-14.60, 0.08, 0.08, 11.78, 1.0, 1.0),
    ], Steps=24, Power=2.05)

    HTailStations = [
        (0.00, 3.60, 0.36, 0.00, 0.00, 0.0),
        (3.80, 2.55, 0.24, 1.95, -0.14, 0.0),
        (7.80, 1.48, 0.14, 4.05, -0.32, 0.0),
    ]
    for Tag, Side in (('Port', 1.0), ('Starboard', -1.0)):
        Panel(Kit, Level, 'Tail.Horiz%s' % Tag, M_Grey, (-16.80, Side * 0.30, 11.76), Side, HTailStations, Camber=0.0, Steps=14)

    #-- Smooth Streamlined Main Landing Gear Sponson Blisters + 14-Wheel Heavy Bogies (Exact Z = 0.000!) ---------------
    for Tag, Sign in (('L', 1.0), ('R', -1.0)):
        LoftOvalX(Kit, 'Gear.Sponson%s' % Tag, M_Grey, [
            (-5.80, 0.12, 0.16, 1.96, 1.0, 0.9),
            (-3.40, 0.72, 0.84, 1.96, 1.0, 0.9),
            (3.40, 0.76, 0.88, 1.96, 1.0, 0.9),
            (6.40, 0.42, 0.56, 1.96, 1.0, 0.9),
            (7.60, 0.10, 0.14, 1.96, 1.0, 0.9),
        ], Steps=24, Power=2.15, Cy=Sign * 2.55)
        # Tandem bogie trucks (forward & aft 3-wheel struts inside each sponson!)
        for RowIdx, Wx in enumerate((-1.45, 0.45, 2.35)):
            AddDetailedBogieWheel(Kit, 'Gear.Main%sOut%d' % (Tag, RowIdx), Wx, Sign * 3.12,
                                  Radius=0.58, Width=0.30, StrutTopZ=1.88, StrutY=Sign * 2.86, StrutRadius=0.11)
            AddDetailedBogieWheel(Kit, 'Gear.Main%sIn%d' % (Tag, RowIdx), Wx, Sign * 2.60,
                                  Radius=0.58, Width=0.30, StrutTopZ=0.58, StrutY=Sign * 2.86, StrutRadius=0.11)
        # Connecting bogie beam linking tandem axles
        CylinderX(Kit, 'Gear.BogieBeam%s' % Tag, M_Slate, 0.45, Sign * 2.86, 0.58, 0.11, 4.10, Segments=14)

    # Twin steerable nose landing gear + horizontal axle + twin forward nose gear doors
    CylinderZ(Kit, 'Gear.NoseUpper', M_White, 14.10, 0.0, 1.05, 0.13, 1.25, Segments=16)
    CylinderZ(Kit, 'Gear.NoseLower', M_Metal, 14.10, 0.0, 0.48, 0.095, 0.65, Segments=16)
    CylinderY(Kit, 'Gear.NoseAxle', M_Metal, 14.10, 0.0, 0.48, 0.070, 0.72, Segments=14)
    for Tag, Wy in (('L', 0.30), ('R', -0.30)):
        AddDetailedBogieWheel(Kit, 'Gear.Nose%s' % Tag, 14.10, Wy, Radius=0.48, Width=0.22, StrutTopZ=0.48, StrutY=0.0)
        Box(Kit, 'Gear.NoseDoor%s' % Tag, M_Grey, 14.10, Wy * 2.1, 1.38, 1.55, 0.07, 0.85, Round=0.02)

    #-- Embedded Animation Clip: 4 Turbofans Spinning + Animated Rear Sky-Drop Cargo Ramp ------------------------------
    DropClip = Kit.Motion('SkyDropCycle', 8.0, Loop=True, Note='4 spinning turbofans + animated rear vehicle drop ramp',
                          Interpolation='Smooth')
    for EngName, *_ in EngineSpecs:
        DropClip.Track(EngName, [(0.0, 0.0), (8.0, 2880.0)])
    DropClip.Track('CargoRamp', [(0.0, 0.0), (2.0, -20.0), (5.5, -20.0), (7.5, 0.0), (8.0, 0.0)])
    DropClip.Track('CargoDoorUpper', [(0.0, 0.0), (2.0, -48.0), (5.5, -48.0), (7.5, 0.0), (8.0, 0.0)])
    return Kit


#------------------------------------------------------------------------------------------------------------------------
#                         2. AIRBUS A400M ATLAS / C-130J CLASS MODERN 4-TURBOPROP SKY-DROP AIRLIFTER
#------------------------------------------------------------------------------------------------------------------------

def BuildTacticalTurbopropAirlifter():
    Kit = Part(
        'TacticalTurbopropAirlifter',
        'Modern 4-Engine Turboprop Sky-Drop Airlifter (A400M / C-130J Class)',
        '35.0 m AAA matte olive-drab 4-engine tactical turboprop airlifter (A400M Atlas class) with 32-segment smooth '
        'cylindrical hull, TRUE hollow drive-in vehicle cargo hold (4.1 m W × 3.4 m H × 14.6 m L), animated curved rear '
        'cargo ramp + upper clamshell door, 4 sculpted turboprop nacelles with 8-blade yellow-tip scimitar propellers, '
        'aerial refueling boom, chin EO/FLIR gimbal turret & 12-wheel rough-field sponson landing gear.',
        Summary='35.0 m AAA olive-drab A400M turboprop drop plane — smooth curved hull, hollow bay & 8-blade props.',
    )

    RadiusY, RadiusZ, CenterZ = 2.52, 2.52, 3.56
    InnerHalfY, FloorZ, CeilingZ = 2.02, 1.48, 4.92
    BayX0, BayX1 = -6.80, 7.80
    DoorUpperX, TailEndX, TailTopZ = -13.20, -18.80, 5.72
    RampLength = 4.65

    #-- Smooth 32-Segment Curved Hollow Fuselage + Ribbed Cargo Bay + Animated Curved Rear Ramp ------------------------
    BuildCurvedHollowCargoHull(Kit, M_Olive, RadiusY, RadiusZ, CenterZ, InnerHalfY, FloorZ, CeilingZ,
                               BayX0, BayX1, DoorUpperX, TailEndX, TailTopZ, RampLength)

    #-- Sculpted 10-Station Airbus A400M Drooping Nose Radome + Curved Glass Flight Deck -------------------------------
    NoseSpecs = [
        (7.70, RadiusY, RadiusZ, CenterZ, 1.00, 1.00),
        (9.30, 2.46, 2.44, 3.52, 1.00, 0.98),
        (10.80, 2.30, 2.24, 3.42, 0.96, 0.98),
        (12.10, 2.04, 1.86, 3.20, 0.90, 0.96),
        (13.30, 1.68, 1.46, 2.94, 0.90, 0.98),
        (14.40, 1.24, 1.10, 2.72, 0.94, 0.98),
        (15.30, 0.78, 0.70, 2.56, 0.98, 0.98),
        (15.92, 0.34, 0.32, 2.48, 1.00, 1.00),
        (16.22, 0.07, 0.07, 2.46, 1.00, 1.00),
    ]
    LoftOvalX(Kit, 'Nose.MainLoft', M_Olive, NoseSpecs, Steps=32, Power=2.08)
    LoftOvalX(Kit, 'Nose.RadomeTip', M_Slate, [
        (15.10, 0.92, 0.82, 2.60, 0.98, 0.98),
        (15.75, 0.46, 0.42, 2.50, 1.00, 1.00),
        (16.26, 0.05, 0.05, 2.46, 1.00, 1.00),
    ], Steps=24, Power=2.0)

    # Curved 6-pane panoramic cockpit windshield + mullions + chin EO/FLIR gimbal turret + aerial refueling probe!
    LoftOvalX(Kit, 'Cockpit.WindshieldBand', M_Glass, [
        (11.30, 2.18, 0.48, 4.38, 1.0, 0.85),
        (12.40, 1.96, 0.48, 4.24, 0.95, 0.85),
        (13.45, 1.54, 0.34, 4.02, 0.9, 0.85),
        (13.90, 1.10, 0.20, 3.86, 0.85, 0.85),
    ], Steps=28, Power=2.2)
    for Tag, Ym, Xf in (('Center', 0.0, 13.70), ('Port', 0.96, 13.40), ('Star', -0.96, 13.40),
                        ('PortSide', 1.76, 12.60), ('StarSide', -1.76, 12.60)):
        Kit.Pipe('Cockpit.Mullion%s' % Tag, M_Olive,
                 [(Xf, Ym, 3.74), (Xf - 0.50, Ym * 1.04, 4.46), (Xf - 0.88, Ym * 1.04, 4.72)], 0.058, Segments=10)

    # Chin EO/FLIR sensor ball turret + overhead aerial refueling boom probe
    CylinderZ(Kit, 'Nose.FlirMount', M_Slate, 14.30, 0.0, 1.62, 0.22, 0.38, Segments=16)
    LoftOvalX(Kit, 'Nose.FlirBall', M_Slate, [
        (13.98, 0.06, 0.06, 1.56, 1.0, 1.0),
        (14.14, 0.28, 0.28, 1.56, 1.0, 1.0),
        (14.46, 0.28, 0.28, 1.56, 1.0, 1.0),
        (14.62, 0.06, 0.06, 1.56, 1.0, 1.0),
    ], Steps=20, Power=2.0)
    Kit.Pipe('Nose.RefuelProbe', M_Metal,
             [(11.40, -0.35, 5.15), (14.40, -0.35, 5.26), (16.45, -0.35, 5.20)], 0.075, Segments=12)

    # Smooth curved center wing-box fuselage fairing
    LoftOvalX(Kit, 'Body.WingFairing', M_Olive, [
        (-4.40, 1.72, 0.56, 5.66, 1.0, 0.6),
        (-0.80, 2.40, 0.78, 5.76, 1.0, 0.6),
        (4.60, 2.40, 0.78, 5.76, 1.0, 0.6),
        (8.00, 1.76, 0.58, 5.66, 1.0, 0.6),
    ], Steps=28, Power=2.2)

    #-- High-Mounted Tapered NACA Wings (36.8 m Span!) + Flap Track Canoes + 4 Sculpted Turboprop Nacelles -------------
    Level = Stance(0.0)
    WingStations = [
        (0.00, 5.50, 0.76, 0.00, 0.00, 1.5),
        (5.20, 4.75, 0.60, 0.85, -0.14, 1.0),
        (11.60, 3.55, 0.42, 2.15, -0.34, 0.0),
        (17.20, 2.12, 0.24, 3.55, -0.56, -1.5),
    ]
    for Tag, Side in (('Port', 1.0), ('Starboard', -1.0)):
        Panel(Kit, Level, 'Wing.%s' % Tag, M_Olive, (4.40, Side * 1.20, 5.68), Side, WingStations, Camber=0.022, Steps=18)
        for FIdx, (Fx, Fy, Fz) in enumerate(((0.50, 6.90, 5.18), (-0.30, 11.40, 5.04), (-1.10, 15.00, 4.90))):
            LoftOvalX(Kit, 'Wing.FlapCanoe%s%d' % (Tag, FIdx), M_Slate, [
                (Fx - 1.50, 0.05, 0.06, Fz, 1.0, 1.0),
                (Fx - 0.30, 0.19, 0.22, Fz, 1.0, 1.0),
                (Fx + 0.90, 0.16, 0.20, Fz, 1.0, 1.0),
                (Fx + 1.35, 0.05, 0.06, Fz, 1.0, 1.0),
            ], Steps=14, Power=2.0, Cy=Side * Fy)

    PropSpecs = [
        ('PropLIn', 5.20, 5.10, 5.36),
        ('PropLOut', 4.35, 10.40, 5.18),
        ('PropRIn', 5.20, -5.10, 5.36),
        ('PropROut', 4.35, -10.40, 5.18),
    ]
    for PropName, Px, Py, Pz in PropSpecs:
        # Smooth 28-segment curved turboprop nacelle cowling + sculpted chin oil-cooler scoop + jet exhaust stub!
        LoftOvalX(Kit, '%s.Nacelle' % PropName, M_Olive, [
            (Px - 3.30, 0.24, 0.26, Pz, 1.0, 0.9),
            (Px - 1.80, 0.56, 0.62, Pz, 1.0, 0.95),
            (Px + 0.40, 0.68, 0.74, Pz - 0.04, 1.0, 1.05),
            (Px + 1.85, 0.58, 0.62, Pz - 0.02, 1.0, 1.02),
            (Px + 2.45, 0.35, 0.36, Pz, 1.0, 1.0),
        ], Steps=28, Power=2.15, Cy=Py)
        LoftOvalX(Kit, '%s.ChinIntake' % PropName, M_Slate, [
            (Px + 0.45, 0.22, 0.14, Pz - 0.72, 1.0, 0.9),
            (Px + 1.35, 0.32, 0.22, Pz - 0.72, 1.0, 0.9),
            (Px + 2.10, 0.28, 0.19, Pz - 0.68, 1.0, 0.9),
        ], Steps=18, Power=2.1, Cy=Py)
        CylinderX(Kit, '%s.Exhaust' % PropName, M_Exhaust, Px - 1.35, Py, Pz - 0.58, 0.17, 0.95, Segments=16)

        # RIGGED 8-Blade A400M Composite Scimitar Propeller with Yellow Warning Tips + Smooth Parabolic Spinner!
        Kit.Joint(PropName, (Px + 2.55, Py, Pz), (1.0, 0.0, 0.0), Kind='Revolute', Limits=(-7200.0, 7200.0),
                  Note='Spinning 8-blade A400M composite scimitar propeller')
        with Kit.On(PropName):
            CylinderX(Kit, '%s.Shaft' % PropName, M_Metal, Px + 2.00, Py, Pz, 0.22, 0.62, Segments=16)
            LoftOvalX(Kit, '%s.Spinner' % PropName, M_Slate, [
                (Px + 2.32, 0.35, 0.35, Pz, 1.0, 1.0),
                (Px + 2.66, 0.32, 0.32, Pz, 1.0, 1.0),
                (Px + 3.02, 0.19, 0.19, Pz, 1.0, 1.0),
                (Px + 3.24, 0.03, 0.03, Pz, 1.0, 1.0),
            ], Steps=22, Power=2.0, Cy=Py)
            for BIdx in range(8):
                Ang = 2.0 * math.pi * BIdx / 8.0
                OutVec = (0.0, math.cos(Ang), math.sin(Ang))
                Blade(Kit, Level, '%s.Blade%d' % (PropName, BIdx), M_Prop,
                      (Px + 2.60, Py, Pz), OutVec, 0.16, 2.36, 0.24, 0.15,
                      RootPitch=40.0, TipPitch=17.0, Steps=7, Span=(0.0, 0.88))
                Blade(Kit, Level, '%s.Tip%d' % (PropName, BIdx), M_PropTip,
                      (Px + 2.60, Py, Pz), OutVec, 0.16, 2.36, 0.24, 0.15,
                      RootPitch=40.0, TipPitch=17.0, Steps=4, Span=(0.88, 1.0))

    #-- Swept High T-Tail with Smooth Acorn Bullet Fairing -------------------------------------------------------------
    VFinStations = [
        (0.00, 5.90, 0.62, 0.00, 0.00, 0.0),
        (2.60, 4.65, 0.46, 2.15, 0.00, 0.0),
        (5.60, 3.30, 0.32, 4.75, 0.00, 0.0),
    ]
    Fin(Kit, Level, 'Tail.VerticalFin', M_Olive, (-10.60, 0.0, 5.30), VFinStations, Camber=0.0, Steps=16)
    LoftOvalX(Kit, 'Tail.AcornBullet', M_Slate, [
        (-18.60, 0.07, 0.07, 10.82, 1.0, 1.0),
        (-17.10, 0.38, 0.38, 10.82, 1.0, 1.0),
        (-14.90, 0.48, 0.46, 10.82, 1.0, 1.0),
        (-13.10, 0.30, 0.30, 10.82, 1.0, 1.0),
        (-12.30, 0.07, 0.07, 10.82, 1.0, 1.0),
    ], Steps=22, Power=2.05)

    HTailStations = [
        (0.00, 3.25, 0.32, 0.00, 0.00, 0.0),
        (3.20, 2.35, 0.22, 1.25, -0.06, 0.0),
        (6.40, 1.42, 0.14, 2.45, -0.14, 0.0),
    ]
    for Tag, Side in (('Port', 1.0), ('Starboard', -1.0)):
        Panel(Kit, Level, 'Tail.Horiz%s' % Tag, M_Olive, (-14.70, Side * 0.26, 10.82), Side, HTailStations, Camber=0.0, Steps=14)

    #-- Smooth Streamlined Main Gear Sponsons + 12-Wheel Rough-Field Undercarriage (Exact Z = 0.000!) ------------------
    for Tag, Sign in (('L', 1.0), ('R', -1.0)):
        LoftOvalX(Kit, 'Gear.Sponson%s' % Tag, M_Olive, [
            (-5.00, 0.10, 0.14, 1.82, 1.0, 0.9),
            (-2.60, 0.68, 0.78, 1.82, 1.0, 0.9),
            (3.00, 0.70, 0.80, 1.82, 1.0, 0.9),
            (5.40, 0.38, 0.48, 1.82, 1.0, 0.9),
            (6.50, 0.08, 0.12, 1.82, 1.0, 0.9),
        ], Steps=24, Power=2.15, Cy=Sign * 2.35)
        for RowIdx, Wx in enumerate((-1.20, 0.35, 1.90)):
            AddDetailedBogieWheel(Kit, 'Gear.Main%sOut%d' % (Tag, RowIdx), Wx, Sign * 2.86,
                                  Radius=0.52, Width=0.28, StrutTopZ=1.74, StrutY=Sign * 2.62, StrutRadius=0.10)
            AddDetailedBogieWheel(Kit, 'Gear.Main%sIn%d' % (Tag, RowIdx), Wx, Sign * 2.38,
                                  Radius=0.52, Width=0.28, StrutTopZ=0.52, StrutY=Sign * 2.62, StrutRadius=0.10)
        CylinderX(Kit, 'Gear.BogieBeam%s' % Tag, M_Slate, 0.35, Sign * 2.62, 0.52, 0.10, 3.45, Segments=14)

    CylinderZ(Kit, 'Gear.NoseUpper', M_White, 12.20, 0.0, 0.94, 0.12, 1.08, Segments=16)
    CylinderZ(Kit, 'Gear.NoseLower', M_Metal, 12.20, 0.0, 0.42, 0.085, 0.60, Segments=16)
    CylinderY(Kit, 'Gear.NoseAxle', M_Metal, 12.20, 0.0, 0.42, 0.062, 0.62, Segments=14)
    for Tag, Wy in (('L', 0.25), ('R', -0.25)):
        AddDetailedBogieWheel(Kit, 'Gear.Nose%s' % Tag, 12.20, Wy, Radius=0.42, Width=0.20, StrutTopZ=0.42, StrutY=0.0)

    DropClip = Kit.Motion('TurbopropDrop', 8.0, Loop=True, Note='4 spinning 8-blade turboprops + animated rear drop ramp',
                          Interpolation='Smooth')
    for PropName, *_ in PropSpecs:
        DropClip.Track(PropName, [(0.0, 0.0), (8.0, 2880.0)])
    DropClip.Track('CargoRamp', [(0.0, 0.0), (2.0, -20.0), (5.5, -20.0), (7.5, 0.0), (8.0, 0.0)])
    DropClip.Track('CargoDoorUpper', [(0.0, 0.0), (2.0, -48.0), (5.5, -48.0), (7.5, 0.0), (8.0, 0.0)])
    return Kit


#------------------------------------------------------------------------------------------------------------------------
#                         3. ULTRA-SLEEK WWII P-51D BUBBLE-CANOPY FIGHTER (MUSTANG CLASS)
#------------------------------------------------------------------------------------------------------------------------

def BuildMustangBubbleFighter():
    Kit = Part(
        'MustangBubbleFighter',
        'WWII Sleek Bubble-Canopy Fighter (P-51D Mustang Class)',
        '9.8 m AAA natural-aluminium & red-tail WWII escort fighter (P-51D Mustang class) sculpted with 32-segment '
        'smooth V-12 fuselage lofting, curved laminar ventral radiator doghouse scoop, smooth dorsal fin fillet, '
        'frameless teardrop bubble canopy over armored cockpit headrest, laminar-flow NACA wings with 6 .50-cal gun '
        'ports, 12 Packard Merlin exhaust stacks, landing gear doors & yellow-tip 4-blade Hamilton Standard propeller.',
        Summary='9.8 m AAA sleek silver & red-tail P-51D Mustang — smooth 32-seg hull, bubble canopy & belly scoop.',
    )

    Rake = 11.2
    Ground = -1.70
    Tyre = 0.34
    LegLane = 1.68
    LegX = 0.56
    TailTyre = 0.145
    TailX = -5.45
    PoseMap = Stance(Rake, (LegX, 0.0, Ground + Tyre), Lift=-Ground)

    #-- Ultra-Smooth 32-Segment Inline V-12 Fuselage Loft (13 stations!) -----------------------------------------------
    Body = [
        (2.44, 0.37, 0.43, 0.00, 1.00, 1.02),
        (2.00, 0.43, 0.51, -0.01, 1.02, 1.04),
        (1.40, 0.47, 0.56, -0.02, 1.04, 1.06),
        (0.60, 0.49, 0.59, -0.04, 1.06, 1.08),
        (-0.35, 0.47, 0.57, -0.04, 1.08, 1.06),
        (-1.25, 0.44, 0.54, -0.03, 1.05, 1.05),
        (-2.20, 0.39, 0.49, -0.02, 1.02, 1.03),
        (-3.20, 0.33, 0.43, -0.01, 1.00, 1.00),
        (-4.15, 0.26, 0.37, 0.00, 1.00, 0.98),
        (-5.05, 0.19, 0.30, 0.02, 1.00, 0.98),
        (-5.78, 0.13, 0.22, 0.04, 1.00, 0.96),
        (-6.26, 0.04, 0.10, 0.08, 1.00, 0.96),
    ]
    Hull(Kit, PoseMap, 'Fuselage.Main', M_Metal, Body, Steps=32, Power=2.25)

    # Red-Tail Tuskegee nose cowling band + chin carburetor intake + anti-glare olive nose deck!
    Hull(Kit, PoseMap, 'Fuselage.RedNose', M_RedTail, [
        (2.46, 0.38, 0.44, 0.00, 1.00, 1.02),
        (1.86, 0.45, 0.53, -0.02, 1.03, 1.05),
    ], Steps=32, Power=2.25)
    # Sculpted curved chin intake scoop under propeller nose
    ChinBase = PoseMap.Frame((1.10, 0.0, 0.0), (1.0, 0.0, 0.0), (0.0, 1.0, 0.0))
    Kit.Loft('Fuselage.ChinScoop', M_Slate, ChinBase, [
        (SuperEllipseLoop(0.10, 0.08, -0.46, Steps=18, Power=2.1), 0.0),
        (SuperEllipseLoop(0.18, 0.13, -0.50, Steps=18, Power=2.1), 0.65),
        (SuperEllipseLoop(0.16, 0.11, -0.47, Steps=18, Power=2.1), 1.18),
    ], ArcSegments=1, MatchVertices=True)

    # Sculpted Smooth Curved Ventral Laminar Radiator Doghouse Scoop (unmistakable P-51D icon!)
    ScoopBase = PoseMap.Frame((-3.45, 0.0, 0.0), (1.0, 0.0, 0.0), (0.0, 1.0, 0.0))
    Kit.Loft('Fuselage.BellyScoop', M_Metal, ScoopBase, [
        (SuperEllipseLoop(0.14, 0.12, -0.42, Steps=24, Power=2.3, FlatBottom=0.15), 0.0),
        (SuperEllipseLoop(0.28, 0.28, -0.60, Steps=24, Power=2.3, FlatBottom=0.18), 0.80),
        (SuperEllipseLoop(0.36, 0.34, -0.66, Steps=24, Power=2.3, FlatBottom=0.20), 1.85),
        (SuperEllipseLoop(0.34, 0.32, -0.64, Steps=24, Power=2.3, FlatBottom=0.20), 2.55),
        (SuperEllipseLoop(0.30, 0.25, -0.58, Steps=24, Power=2.3, FlatBottom=0.18), 2.75),
    ], ArcSegments=1, MatchVertices=True)
    # Recessed dark radiator intake mouth inside the scoop front
    Kit.Loft('Fuselage.RadiatorMouth', M_Cockpit, ScoopBase, [
        (SuperEllipseLoop(0.27, 0.20, -0.62, Steps=20, Power=2.2), 2.50),
        (SuperEllipseLoop(0.25, 0.18, -0.61, Steps=20, Power=2.2), 2.78),
    ], ArcSegments=1, MatchVertices=True)

    # Detailed Visible Cockpit Sill, Armored Pilot Seat Back + Iconic Smooth Teardrop Bubble Canopy!
    SeatBase = PoseMap.Frame((-1.05, 0.0, 0.0), (1.0, 0.0, 0.0), (0.0, 1.0, 0.0))
    Kit.Loft('Cockpit.Headrest', M_Leather, SeatBase, [
        (SuperEllipseLoop(0.15, 0.24, 0.64, Steps=16, Power=2.4), 0.0),
        (SuperEllipseLoop(0.15, 0.24, 0.64, Steps=16, Power=2.4), 0.14),
    ], ArcSegments=1, MatchVertices=True)
    Canopy = [
        (0.28, 0.24, 0.12, 0.50, 1.0, 0.2),
        (-0.18, 0.35, 0.38, 0.52, 1.2, 0.2),
        (-0.78, 0.39, 0.48, 0.52, 1.25, 0.2),
        (-1.45, 0.35, 0.42, 0.49, 1.18, 0.2),
        (-2.10, 0.25, 0.27, 0.46, 1.08, 0.2),
        (-2.62, 0.11, 0.11, 0.42, 1.0, 0.2),
    ]
    Glasshouse(Kit, PoseMap, 'Cockpit.BubbleCanopy', Canopy, Material=M_Glass, Steps=24, Power=2.25)
    # Crisp armored front windscreen frame arch
    Kit.Pipe('Cockpit.WindscreenArch', M_Slate, [
        PoseMap.Spot((-0.18, 0.33, 0.54)),
        PoseMap.Spot((0.02, 0.18, 0.84)),
        PoseMap.Spot((0.02, -0.18, 0.84)),
        PoseMap.Spot((-0.18, -0.33, 0.54)),
    ], 0.026, Segments=10)
    # Dorsal radio whip antenna mast behind canopy
    Kit.Pipe('Fuselage.AntennaMast', M_Slate,
             [PoseMap.Spot((-3.20, 0.0, 0.36)), PoseMap.Spot((-3.38, 0.0, 1.02))], 0.020, Segments=10)

    #-- Smooth Laminar-Flow NACA Wings (11.3 m Span) + Wing-Root Fillets + 6 .50-Cal Guns + 12 Merlin Exhausts ---------
    WingStations = [
        (0.00, 2.66, 0.34, 0.00, 0.00, 1.5),
        (1.50, 2.28, 0.28, 0.18, 0.14, 1.0),
        (3.60, 1.68, 0.20, 0.54, 0.34, 0.0),
        (5.15, 1.16, 0.13, 0.82, 0.47, -1.5),
        (5.48, 0.72, 0.08, 0.96, 0.50, -2.0),                                                # rounded wingtip fairing!
    ]
    for Tag, Side in (('Port', 1.0), ('Starboard', -1.0)):
        Panel(Kit, PoseMap, 'Wing.%s' % Tag, M_Metal, (0.98, Side * 0.28, -0.34), Side, WingStations, Camber=0.018, Steps=18)
        for GIdx, Gy in enumerate((2.08, 2.36, 2.64)):
            GunPort(Kit, PoseMap, 'Wing.Gun%s%d' % (Tag, GIdx), (0.88, Side * Gy, -0.14), (1.0, 0.0, 0.0), 0.022, 0.36)
        ExhaustStack(Kit, PoseMap, 'Engine.Exhaust%s' % Tag, M_Exhaust,
                     (2.05, Side * 0.43, 0.15), (-1.0, 0.0, 0.0), 6, 0.21, 0.032, 0.16)
        # Underwing drop-tank pylon fairing
        PylonBase = PoseMap.Frame((-0.25, Side * 1.95, -0.44), (1.0, 0.0, 0.0), (0.0, 1.0, 0.0))
        Kit.Loft('Wing.Pylon%s' % Tag, M_Slate, PylonBase, [
            (SuperEllipseLoop(0.03, 0.08, 0.0, Steps=14, Power=2.1), 0.0),
            (SuperEllipseLoop(0.06, 0.14, -0.04, Steps=14, Power=2.1), 0.42),
            (SuperEllipseLoop(0.03, 0.08, 0.0, Steps=14, Power=2.1), 0.88),
        ], ArcSegments=1, MatchVertices=True)

    #-- Red-Tail Vertical Stabilizer Fin + Swept Dorsal Fillet + Smooth Tapered Horizontal Tailplanes ------------------
    FinStations = [
        (0.00, 2.45, 0.19, 0.00, 0.00, 0.0),                                                 # authentic P-51D dorsal fin fillet!
        (0.45, 1.68, 0.16, 0.56, 0.00, 0.0),
        (1.05, 1.24, 0.12, 0.86, 0.00, 0.0),
        (1.64, 0.78, 0.08, 1.12, 0.00, 0.0),
    ]
    Fin(Kit, PoseMap, 'Tail.RedFin', M_RedTail, (-3.95, 0.0, 0.26), FinStations, Camber=0.0, Steps=16)
    HTailStations = [
        (0.00, 1.28, 0.13, 0.00, 0.00, 0.0),
        (1.50, 0.76, 0.08, 0.30, 0.00, 0.0),
        (1.74, 0.48, 0.05, 0.40, 0.00, 0.0),
    ]
    for Tag, Side in (('Port', 1.0), ('Starboard', -1.0)):
        Panel(Kit, PoseMap, 'Tail.Horiz%s' % Tag, M_RedTail, (-4.80, Side * 0.10, 0.22), Side, HTailStations, Camber=0.0, Steps=14)

    #-- RIGGED 4-Blade Hamilton Standard Propeller with Yellow Safety Tips + 32-Seg Red Parabolic Spinner --------------
    PropPivot = PoseMap.Spot((2.52, 0.0, 0.0))
    PropAxis = PoseMap.Way((1.0, 0.0, 0.0))
    Kit.Joint('Propeller', PropPivot, PropAxis, Kind='Revolute', Limits=(-7200.0, 7200.0),
              Note='Spinning 4-blade Hamilton Standard propeller with yellow tips')
    with Kit.On('Propeller'):
        SpinSecs = []
        for I in range(10):
            T = I / 9.0
            R = max(0.015, 0.38 * math.sqrt(max(0.0, 1.0 - T)))
            SpinSecs.append((CircleLoop(R, 30), T * 0.88))
        Kit.Loft('Prop.Spinner', M_RedTail,
                 PoseMap.Frame((2.40, 0.0, 0.0), (1.0, 0.0, 0.0), (0.0, 1.0, 0.0)),
                 SpinSecs, ArcSegments=1, MatchVertices=True)
        for BIdx in range(4):
            Ang = 0.5 * math.pi * BIdx + 0.25 * math.pi
            OutVec = (0.0, math.cos(Ang), math.sin(Ang))
            Blade(Kit, PoseMap, 'Prop.Blade%d' % BIdx, M_Prop,
                  (2.68, 0.0, 0.0), OutVec, 0.18, 1.68, 0.21, 0.12, RootPitch=38.0, TipPitch=18.0, Steps=8, Span=(0.0, 0.88))
            Blade(Kit, PoseMap, 'Prop.Tip%d' % BIdx, M_PropTip,
                  (2.68, 0.0, 0.0), OutVec, 0.18, 1.68, 0.21, 0.12, RootPitch=38.0, TipPitch=18.0, Steps=4, Span=(0.88, 1.0))

    #-- Detailed Main Oleo Landing Gear + Outer Gear Bay Doors + Tailwheel Seated Cleanly at Z = 0.000 -----------------
    for Tag, Side in (('Port', 1.0), ('Starboard', -1.0)):
        OleoLeg(Kit, PoseMap, 'Gear.MainLeg%s' % Tag, (LegX, Side * LegLane, -0.18), (LegX, Side * LegLane, Ground + Tyre),
                Upper=0.068, Lower=0.050, Material=M_Metal)
        Wheel(Kit, PoseMap, 'Gear.MainWheel%s' % Tag, (LegX, Side * (LegLane + 0.11), Ground + Tyre),
              Tyre, 0.22, Hub=0.15)
        AxleWorld = PoseMap.Spot((LegX, Side * (LegLane + 0.055), Ground + Tyre))
        CylinderY(Kit, 'Gear.MainAxle%s' % Tag, M_Metal, AxleWorld[0], AxleWorld[1], AxleWorld[2], 0.045, 0.26, Segments=14)
        # Outer main landing gear leg fairing door attached along the oleo strut
        DoorTop = PoseMap.Spot((LegX, Side * (LegLane + 0.09), -0.35))
        DoorBot = PoseMap.Spot((LegX, Side * (LegLane + 0.09), Ground + Tyre + 0.10))
        Box(Kit, 'Gear.LegDoor%s' % Tag, M_Metal, 0.5 * (DoorTop[0] + DoorBot[0]), Side * (LegLane + 0.09),
            DoorBot[2], 0.36, 0.035, max(0.35, DoorTop[2] - DoorBot[2]), Round=0.01)

    TailWorldX = PoseMap.Spot((TailX, 0.0, -0.18))[0]
    TailTopZ = PoseMap.Spot((TailX, 0.0, -0.18))[2]
    CylinderZ(Kit, 'Gear.TailStrut', M_Metal, TailWorldX, 0.0, TailTyre, 0.036, max(TailTopZ - TailTyre, 0.25) + 0.08, Segments=12)
    CylinderY(Kit, 'Gear.TailWheel', M_Tyre, TailWorldX, 0.0, TailTyre, TailTyre, 0.10, Segments=24)

    Cruise = Kit.Motion('MustangCruise', 4.0, Loop=True, Note='Spinning 4-blade Hamilton Standard propeller', Interpolation='Linear')
    Cruise.Track('Propeller', [(0.0, 0.0), (4.0, 2880.0)])
    return Kit


#------------------------------------------------------------------------------------------------------------------------
#                         4. ULTRA-REALISTIC 5TH-GEN STEALTH FIGHTER (F-22 RAPTOR CLASS)
#------------------------------------------------------------------------------------------------------------------------

def StealthChineLoop(HalfY, ZBelly, ZChine, ZDeck, TwinBump=0.0, StepsSide=7):
    """Authentic Lockheed F-22 Raptor diamond-chined stealth fuselage cross-section (28 matched vertices)!
       Produces razor-sharp radar-deflecting lateral chines, flat stealth belly, smooth blended dorsal spine,
       and twin aft engine nacelle humps."""
    Pts = []
    # Upper curved deck from starboard chine (-HalfY, ZChine) across dorsal spine to port chine (+HalfY, ZChine)
    UpperCount = 14
    for K in range(UpperCount + 1):
        T = K / UpperCount                                                                   # 0 -> 1 from -Y to +Y
        U = -1.0 + 2.0 * T                                                                   # -1 .. +1
        Y = HalfY * U
        Arch = math.sin(math.pi * T) ** 0.78
        # Optional twin engine nacelle humps along aft fuselage (peaks around |U| = 0.48!)
        Bump = TwinBump * math.exp(-((abs(U) - 0.46) / 0.24) ** 2)
        Z = ZChine + (ZDeck - ZChine) * Arch + Bump
        Pts.append((Y, Z))
    # Lower stealth belly from port chine (+HalfY, ZChine) across flat weapons bay keel to starboard chine (-HalfY)
    LowerCount = 12
    for K in range(1, LowerCount):
        T = K / LowerCount                                                                   # 0 -> 1 from +Y to -Y
        U = 1.0 - 2.0 * T
        Y = HalfY * U
        # Flat stealth belly across center 55% with crisp angled chine facets outboard!
        BellyBlend = min(1.0, (1.0 - abs(U)) / 0.36)
        Z = ZChine + (ZBelly - ZChine) * (BellyBlend ** 0.85)
        Pts.append((Y, Z))
    return EnsureCounterClockwise(PolygonLoop(Pts))


def BuildStealthAirSuperiorityJet():
    Kit = Part(
        'StealthAirSuperiorityJet',
        'Modern 5th-Gen Stealth Air-Superiority Fighter (F-22 Raptor Class)',
        '19.1 m AAA 5th-gen twin-engine stealth air-superiority jet (F-22 Raptor class) sculpted with a 26-vertex '
        'continuous diamond-chined stealth fuselage loft, caret DSI stealth side engine intakes, frameless gold-tinted '
        'teardrop bubble canopy over a visible cockpit tub & HUD, cropped diamond delta NACA wings, all-moving clipped '
        'stabilators, 28° outward-canted twin tails, twin 2D thrust-vectoring afterburner nozzles & animated ventral '
        'internal weapons bay doors revealing twin internal air-to-air missiles.',
        Summary='19.1 m AAA 5th-gen F-22 Raptor stealth fighter — continuous chined loft, caret intakes & weapons bay.',
    )

    Level = Stance(0.0)

    #-- 1. Continuous 15-Station Diamond-Chined Stealth Fuselage Loft (Razor-Sharp F-22 Silhouette!) -------------------
    ChineStations = [
        # (X, HalfY, ZBelly, ZChine, ZDeck, TwinBump)
        (-9.10, 1.32, 1.62, 1.94, 2.28, 0.34),                                               # twin engine nozzle shroud aft
        (-7.80, 1.48, 1.54, 1.94, 2.40, 0.38),                                               # twin nacelle rear humps
        (-6.00, 1.66, 1.48, 1.96, 2.52, 0.34),
        (-3.80, 1.88, 1.44, 1.96, 2.66, 0.22),                                               # wide blended wing-body center
        (-1.60, 1.98, 1.42, 1.94, 2.74, 0.10),                                               # peak dorsal spine behind canopy
        (0.60, 1.86, 1.44, 1.92, 2.70, 0.02),
        (2.40, 1.52, 1.48, 1.90, 2.62, 0.00),                                                # forward cockpit sill / LERX
        (4.10, 1.12, 1.54, 1.90, 2.52, 0.00),
        (5.50, 0.90, 1.60, 1.88, 2.40, 0.00),                                                # nose radome collar
        (6.80, 0.68, 1.68, 1.88, 2.24, 0.00),
        (8.00, 0.44, 1.76, 1.88, 2.08, 0.00),
        (8.95, 0.21, 1.82, 1.88, 1.97, 0.00),
        (9.55, 0.04, 1.86, 1.88, 1.91, 0.00),                                                # needle stealth radome tip!
    ]
    LoftSmoothX(Kit, 'Fuselage.ChinedBody', M_Stealth, [
        (X, StealthChineLoop(Hy, Zb, Zc, Zd, Tb)) for (X, Hy, Zb, Zc, Zd, Tb) in ChineStations
    ])

    # Lighter radar-absorbent nose radome cap cone seam
    LoftSmoothX(Kit, 'Nose.RadomeCone', M_Grey, [
        (6.75, StealthChineLoop(0.70, 1.67, 1.88, 2.25, 0.0)),
        (8.00, StealthChineLoop(0.45, 1.75, 1.88, 2.09, 0.0)),
        (9.00, StealthChineLoop(0.20, 1.82, 1.88, 1.97, 0.0)),
        (9.60, StealthChineLoop(0.03, 1.86, 1.88, 1.91, 0.0)),
    ])

    #-- 2. Twin Sculpted Caret DSI Stealth Side Engine Intakes (Cant-Angled Forward Splitter Lips + Dark Throats!) -----
    for Tag, Sign in (('Port', 1.0), ('Star', -1.0)):
        # Swept caret intake duct blending organically into the fuselage chine and twin engine nacelles
        IntakeStations = [
            (-5.50, SuperEllipseLoop(0.56, 0.44, 1.94, Steps=20, Power=2.6)),
            (-1.20, SuperEllipseLoop(0.58, 0.48, 1.92, Steps=20, Power=2.6)),
            (1.90, SuperEllipseLoop(0.54, 0.46, 1.90, Steps=20, Power=2.6)),
            (3.15, SuperEllipseLoop(0.46, 0.42, 1.88, Steps=20, Power=2.8)),
        ]
        LoftSmoothX(Kit, 'Intake.Duct%s' % Tag, M_Stealth, IntakeStations, Cy=Sign * 1.38)
        # Forward-raked sharp caret stealth cowl overhang lip + shadowed interior throat!
        CaretLip = [
            (2.85, 1.54),
            (3.55, 2.34),
            (3.22, 2.38),
            (2.58, 1.58),
        ]
        ExtrudeSideY(Kit, 'Intake.CaretLip%s' % Tag, M_Slate, CaretLip, Sign * 1.44, 0.88, Round=0.02)
        LoftOvalX(Kit, 'Intake.Throat%s' % Tag, M_Cockpit, [
            (2.65, 0.40, 0.34, 1.90, 1.0, 1.0),
            (3.22, 0.38, 0.32, 1.90, 1.0, 1.0),
        ], Steps=18, Power=2.6, Cy=Sign * 1.38)

    #-- 3. Frameless Gold-Tinted Stealth Teardrop Bubble Canopy over Visible Cockpit Tub, HUD & Ejection Seat ----------
    # Visible dark cockpit coaming sill, angled ACES II ejection seat headrest, and emerald-tinted HUD combiner!
    LoftOvalX(Kit, 'Cockpit.Coaming', M_Cockpit, [
        (1.60, 0.56, 0.16, 2.66, 1.0, 0.6),
        (3.80, 0.52, 0.16, 2.58, 1.0, 0.6),
        (5.10, 0.36, 0.12, 2.48, 1.0, 0.6),
    ], Steps=22, Power=2.2)
    Box(Kit, 'Cockpit.EjectionSeat', M_Leather, 3.05, 0.0, 2.52, 0.48, 0.44, 0.72, Round=0.06)
    Box(Kit, 'Cockpit.HudGlass', M_Green, 4.35, 0.0, 2.64, 0.06, 0.24, 0.24, Round=0.01)

    # Ultra-smooth 28-step gold-iridium frameless teardrop bubble canopy loft!
    CanopyStations = [
        (5.48, 0.26, 0.12, 2.42, 1.00, 0.20),
        (4.75, 0.52, 0.46, 2.48, 1.15, 0.20),
        (3.85, 0.62, 0.70, 2.52, 1.24, 0.20),
        (2.80, 0.60, 0.72, 2.56, 1.22, 0.20),
        (1.65, 0.50, 0.54, 2.60, 1.12, 0.20),
        (0.65, 0.32, 0.28, 2.64, 1.04, 0.20),
        (-0.10, 0.12, 0.10, 2.66, 1.00, 0.20),
    ]
    Glasshouse(Kit, Level, 'Cockpit.GoldBubble', CanopyStations, Material=M_GoldGlass, Steps=28, Power=2.20)
    # Flush dorsal aerial refueling receptacle hatch behind canopy
    Box(Kit, 'Fuselage.RefuelHatch', M_Slate, -1.40, 0.0, 2.68, 1.15, 0.46, 0.08, Round=0.03)

    #-- 4. Cropped Diamond-Delta NACA Wings (13.6 m Span) + All-Moving Clipped Horizontal Stabilators ------------------
    WingStations = [
        (0.00, 6.20, 0.34, 0.00, 0.00, 0.0),
        (1.90, 4.90, 0.26, 1.65, -0.02, 0.0),
        (4.10, 3.15, 0.17, 3.65, -0.05, 0.0),
        (5.55, 1.65, 0.09, 4.95, -0.08, 0.0),
    ]
    StabStations = [
        (0.00, 2.95, 0.15, 0.00, 0.00, 0.0),
        (1.45, 2.00, 0.10, 1.22, -0.02, 0.0),
        (2.85, 0.96, 0.06, 2.38, -0.05, 0.0),
    ]
    for Tag, Side in (('Port', 1.0), ('Starboard', -1.0)):
        Panel(Kit, Level, 'Wing.%s' % Tag, M_Stealth, (1.55, Side * 1.48, 1.94), Side, WingStations, Camber=0.008, Steps=18)
        # Lighter RAM radar-absorbent leading-edge strip accent along wingtip/leading edge
        Panel(Kit, Level, 'Tail.Stabilator%s' % Tag, M_Stealth, (-5.50, Side * 1.40, 1.92), Side, StabStations,
              Camber=0.0, Steps=14)

        # Outward-canted 28° stealth twin vertical stabilizer fins (trapezoidal clipped F-22 planform!)
        Cant = math.radians(28.0)
        VFrame = FrameAt((-5.00, Side * 1.18, 2.38),
                         (0.0, Side * math.sin(Cant), math.cos(Cant)),
                         (1.0, 0.0, 0.0))
        VTailStations = [
            (0.00, 3.35, 0.19, 0.00),
            (1.50, 2.35, 0.13, 1.18),
            (2.90, 1.28, 0.08, 2.26),
        ]
        VSections = [(EnsureCounterClockwise(PolygonLoop(Station(Aerofoil(Ch, Th, 0.0, 14), 1.0, Sw, 0.0))), Out)
                     for (Out, Ch, Th, Sw) in VTailStations]
        Kit.Loft('Tail.CantedFin%s' % Tag, M_Stealth, VFrame, VSections)

        # Sculpted twin rear tail-boom fairings flanking the vectoring nozzles
        LoftOvalX(Kit, 'Tail.Boom%s' % Tag, M_Stealth, [
            (-9.60, 0.05, 0.05, 1.92, 1.0, 1.0),
            (-8.80, 0.24, 0.18, 1.92, 1.0, 1.0),
            (-7.40, 0.36, 0.28, 1.92, 1.0, 1.0),
        ], Steps=18, Power=2.2, Cy=Sign * 1.42 if (Sign := Side) else 0.0)

        # Twin Sculpted 2D Thrust-Vectoring Stealth Exhaust Nozzles (Upper & Lower Vector Paddles + Glowing Afterburner!)
        NozCy = Side * 0.68
        # Outer serrated titanium nozzle shroud
        LoftOvalX(Kit, 'Engine.NozzleShroud%s' % Tag, M_Slate, [
            (-9.55, 0.44, 0.24, 1.94, 1.0, 1.0),
            (-8.80, 0.54, 0.36, 1.94, 1.0, 1.0),
            (-7.95, 0.58, 0.40, 1.94, 1.0, 1.0),
        ], Steps=22, Power=3.6, Cy=NozCy)
        # Upper & lower articulated 2D thrust-vectoring wedge paddles
        UpperPaddle = [(-8.95, 2.24), (-9.82, 2.16), (-9.82, 2.09), (-8.95, 2.14)]
        LowerPaddle = [(-8.95, 1.64), (-9.82, 1.72), (-9.82, 1.79), (-8.95, 1.74)]
        ExtrudeSideY(Kit, 'Engine.PaddleUp%s' % Tag, M_Exhaust, UpperPaddle, NozCy, 0.72, Round=0.015)
        ExtrudeSideY(Kit, 'Engine.PaddleDn%s' % Tag, M_Exhaust, LowerPaddle, NozCy, 0.72, Round=0.015)
        # Deep glowing afterburner core cavity recessed between vector paddles
        Box(Kit, 'Engine.Afterburner%s' % Tag, M_Burner, -9.36, NozCy, 1.80, 0.14, 0.64, 0.28, Round=0.03)

    #-- 5. Internal Stealth Weapons Bay Cavity + Twin AIM-120 AMRAAM Missiles + RIGGED Animated Bay Doors --------------
    for Tag, Sign in (('L', 1.0), ('R', -1.0)):
        # Visible white/slate AIM-120 missile slung inside the ventral weapons bay (revealed when bay doors open!)
        My = Sign * 0.30
        LoftOvalX(Kit, 'Weapon.Amraam%s' % Tag, M_White, [
            (-2.60, 0.08, 0.08, 1.56, 1.0, 1.0),
            (0.45, 0.085, 0.085, 1.56, 1.0, 1.0),
            (0.95, 0.015, 0.015, 1.56, 1.0, 1.0),
        ], Steps=14, Power=2.0, Cy=My)
        # Rigged animated stealth ventral bay door
        JName = 'WeaponsBay%s' % Tag
        Kit.Joint(JName, (-1.00, Sign * 0.76, 1.44), (1.0, 0.0, 0.0), Kind='Revolute', Limits=(-95.0, 95.0),
                  Note='Ventral stealth internal weapons bay door')
        with Kit.On(JName):
            Box(Kit, 'Bay.Door%s' % Tag, M_Slate, -1.00, Sign * 0.38, 1.40, 4.35, 0.72, 0.06, Round=0.01)

    #-- 6. Detailed Stealth Tricycle Landing Gear + Open Serrated Bay Doors Seated Cleanly at Z = 0.000 ----------------
    AddDetailedBogieWheel(Kit, 'Gear.Nose', 5.20, 0.0, Radius=0.34, Width=0.18, StrutTopZ=1.68, StrutRadius=0.075)
    Box(Kit, 'Gear.NoseDoor', M_Stealth, 5.20, 0.34, 1.05, 1.30, 0.05, 0.62, Round=0.015)
    for Tag, Sign in (('L', 1.0), ('R', -1.0)):
        AddDetailedBogieWheel(Kit, 'Gear.Main%s' % Tag, -1.80, Sign * 2.15, Radius=0.44, Width=0.24,
                              StrutTopZ=1.94, StrutRadius=0.09)
        # Retraction diagonal drag brace strut + open gear bay door
        Kit.Pipe('Gear.Brace%s' % Tag, M_Metal,
                 [(-1.80, Sign * 2.15, 1.25), (-1.15, Sign * 1.45, 1.62)], 0.045, Segments=10)
        Box(Kit, 'Gear.MainDoor%s' % Tag, M_Stealth, -1.80, Sign * 2.52, 1.12, 1.48, 0.05, 0.76, Round=0.015)

    BayClip = Kit.Motion('StealthBayCycle', 6.0, Loop=True, Note='Internal stealth weapons bay door cycle', Interpolation='Smooth')
    BayClip.Track('WeaponsBayL', [(0.0, 0.0), (1.5, 88.0), (4.2, 88.0), (5.6, 0.0), (6.0, 0.0)])
    BayClip.Track('WeaponsBayR', [(0.0, 0.0), (1.5, -88.0), (4.2, -88.0), (5.6, 0.0), (6.0, 0.0)])
    return Kit


#------------------------------------------------------------------------------------------------------------------------
#                                                CATALOGUE EXPORT
#------------------------------------------------------------------------------------------------------------------------

MilitaryAircraftBuilders = [
    BuildTacticalJetTransport,
    BuildTacticalTurbopropAirlifter,
    BuildMustangBubbleFighter,
    BuildStealthAirSuperiorityJet,
]
