/*====================================================================================
    CAVE-ENCLOSURE.JS
======================================================================================*/
// Reusable cave enclosure generation: interconnected chambers and bent passages
// carved into a signed-distance rock volume. No rendering dependency - the same
// specification and field evaluation run in a browser, in Node validation, or as
// the reference for a Frontier C++ port. Distances are metres; the field is
// negative inside the open cavity and positive inside solid rock.

const SmoothUnionMetres = 1.3;
const RockNoiseBandMetres = 3.5;

// Bounds are derived from the generated extents in CreateCaveEnclosureSpecification,
// so chamber scale and verticality extremes never outgrow the sampled volume.

const ChamberTemplates = [
    { Name: "Entrance Threshold", Category: "threshold",    CentreMetres: [0, 1.0, 34],    RadiiMetres: [7.0, 3.2, 6.0],  YawDegrees: 0 },
    { Name: "Main Chamber",       Category: "chamber",      CentreMetres: [0, 2.5, -2],    RadiiMetres: [13.0, 7.0, 11.0], YawDegrees: 15 },
    { Name: "Echo Chamber",       Category: "chamber",      CentreMetres: [-24, 3.5, -4],  RadiiMetres: [8.5, 5.0, 7.5],  YawDegrees: -20 },
    { Name: "Deep Pool Chamber",  Category: "pool chamber", CentreMetres: [18, 0.5, 14],   RadiiMetres: [9.0, 4.2, 8.0],  YawDegrees: 30 },
    { Name: "Crystal Grotto",     Category: "grotto",       CentreMetres: [22, 6.0, -19],  RadiiMetres: [7.5, 5.0, 6.5],  YawDegrees: 10 },
    { Name: "Skylight Chamber",   Category: "shaft chamber",CentreMetres: [-16, 9.0, -24], RadiiMetres: [8.0, 6.5, 7.0],  YawDegrees: -10 },
    { Name: "Lower Chamber",      Category: "deep chamber", CentreMetres: [12, -9.0, 12],  RadiiMetres: [7.0, 3.2, 6.0],  YawDegrees: 40 },
    { Name: "Sealed Alcove",      Category: "alcove",       CentreMetres: [-19, -0.5, 19], RadiiMetres: [4.5, 2.6, 4.0],  YawDegrees: 0 },
];

// WidthMetres is a passage radius. BendOffsetMetres is the largest lateral bow
// of the passage centreline, applied with a sine envelope so passages leave and
// enter chambers tangentially instead of kinking at the chamber rim.
const PassageTemplates = [
    { Name: "Entrance Passage",  Category: "branch",   FromChamberName: "Entrance Threshold", ToChamberName: "Main Chamber",    WidthMetres: 3.0, BendOffsetMetres: 2.5, InteriorWaypoints: 2 },
    { Name: "West Passage",      Category: "loop",     FromChamberName: "Main Chamber",       ToChamberName: "Echo Chamber",    WidthMetres: 2.4, BendOffsetMetres: 3.5, InteriorWaypoints: 3 },
    { Name: "Pool Passage",      Category: "branch",   FromChamberName: "Main Chamber",       ToChamberName: "Deep Pool Chamber", WidthMetres: 2.6, BendOffsetMetres: 3.0, InteriorWaypoints: 3 },
    { Name: "Grotto Passage",    Category: "loop",     FromChamberName: "Main Chamber",       ToChamberName: "Crystal Grotto",  WidthMetres: 2.2, BendOffsetMetres: 3.5, InteriorWaypoints: 3 },
    { Name: "North Loop Passage",Category: "loop",     FromChamberName: "Echo Chamber",       ToChamberName: "Crystal Grotto",  WidthMetres: 2.0, BendOffsetMetres: 4.5, InteriorWaypoints: 3 },
    { Name: "Skylight Passage",  Category: "branch",   FromChamberName: "Echo Chamber",       ToChamberName: "Skylight Chamber", WidthMetres: 2.0, BendOffsetMetres: 3.0, InteriorWaypoints: 2 },
    { Name: "High Passage",      Category: "branch",   FromChamberName: "Crystal Grotto",     ToChamberName: "Skylight Chamber", WidthMetres: 1.9, BendOffsetMetres: 4.0, InteriorWaypoints: 3 },
    { Name: "Descent Passage",   Category: "branch",   FromChamberName: "Deep Pool Chamber",  ToChamberName: "Lower Chamber",   WidthMetres: 2.0, BendOffsetMetres: 2.5, InteriorWaypoints: 2 },
    { Name: "East Descent",      Category: "loop",     FromChamberName: "Main Chamber",       ToChamberName: "Lower Chamber",   WidthMetres: 1.9, BendOffsetMetres: 2.0, InteriorWaypoints: 2 },
    { Name: "Alcove Passage",    Category: "dead end", FromChamberName: "Main Chamber",       ToChamberName: "Sealed Alcove",   WidthMetres: 1.7, BendOffsetMetres: 3.0, InteriorWaypoints: 2 },
];

//------------------------------------------------------------------------------------------------------------------------
//                                        SEEDED RANDOM AND ROCK VALUE NOISE
//------------------------------------------------------------------------------------------------------------------------

export function CreateSeededRandom(SeedValue)
{
    let GeneratorState = (SeedValue >>> 0) || 1;
    function NextUnit()
    {
        GeneratorState = (GeneratorState + 0x6D2B79F5) >>> 0;
        let Mixed = GeneratorState;
        Mixed = Math.imul(Mixed ^ (Mixed >>> 15), Mixed | 1);
        Mixed ^= Mixed + Math.imul(Mixed ^ (Mixed >>> 7), Mixed | 61);
        return ((Mixed ^ (Mixed >>> 14)) >>> 0) / 4294967296;
    }
    return {
        NextUnit,
        Range(Minimum, Maximum) { return Minimum + NextUnit() * (Maximum - Minimum); },
        AngleRadians() { return NextUnit() * Math.PI * 2; },
        Sign() { return NextUnit() < 0.5 ? -1 : 1; },
    };
}

function CreatePermutationTable(SeedValue)
{
    const Random = CreateSeededRandom(SeedValue ^ 0x9E3779B9);
    const Table = new Uint8Array(512);
    const Ordered = Array.from({ Length: 256 }, (_, Index) => Index);
    for (let Index = 255; Index > 0; Index--)
    {
        const SwapIndex = Math.floor(Random.NextUnit() * (Index + 1));
        const Held = Ordered[Index];
        Ordered[Index] = Ordered[SwapIndex];
        Ordered[SwapIndex] = Held;
    }
    for (let Index = 0; Index < 512; Index++) Table[Index] = Ordered[Index & 255];
    return Table;
}

function SmoothUnitInterval(UnitValue)
{
    return UnitValue * UnitValue * (3 - 2 * UnitValue);
}

function CreateValueNoise3D(SeedValue)
{
    const Permutation = CreatePermutationTable(SeedValue);
    function LatticeValue(X, Y, Z)
    {
        return Permutation[(X & 255) + Permutation[(Y & 255) + Permutation[Z & 255]]] / 255;
    }
    // One lattice cell of trilinearly interpolated value noise, remapped to [-1, 1].
    return function EvaluateValueNoise3D(X, Y, Z)
    {
        const CellX = Math.floor(X), CellY = Math.floor(Y), CellZ = Math.floor(Z);
        const UnitX = SmoothUnitInterval(X - CellX);
        const UnitY = SmoothUnitInterval(Y - CellY);
        const UnitZ = SmoothUnitInterval(Z - CellZ);
        const NearLow = LatticeValue(CellX, CellY, CellZ) + UnitX * (LatticeValue(CellX + 1, CellY, CellZ) - LatticeValue(CellX, CellY, CellZ));
        const NearHigh = LatticeValue(CellX, CellY + 1, CellZ) + UnitX * (LatticeValue(CellX + 1, CellY + 1, CellZ) - LatticeValue(CellX, CellY + 1, CellZ));
        const FarLow = LatticeValue(CellX, CellY, CellZ + 1) + UnitX * (LatticeValue(CellX + 1, CellY, CellZ + 1) - LatticeValue(CellX, CellY, CellZ + 1));
        const FarHigh = LatticeValue(CellX, CellY + 1, CellZ + 1) + UnitX * (LatticeValue(CellX + 1, CellY + 1, CellZ + 1) - LatticeValue(CellX, CellY + 1, CellZ + 1));
        const Lower = NearLow + UnitY * (NearHigh - NearLow);
        const Upper = FarLow + UnitY * (FarHigh - FarLow);
        return (Lower + UnitZ * (Upper - Lower)) * 2 - 1;
    };
}

const RockNoiseBySeed = new Map();
function RockNoiseForSeed(SeedValue)
{
    let Noise = RockNoiseBySeed.get(SeedValue);
    if (!Noise)
    {
        Noise = CreateValueNoise3D(SeedValue);
        RockNoiseBySeed.set(SeedValue, Noise);
    }
    return Noise;
}

function EvaluateFractalNoise(Noise, X, Y, Z)
{
    let Sum = 0;
    let Amplitude = 0.55;
    let TotalAmplitude = 0;
    let FrequencyX = X, FrequencyY = Y, FrequencyZ = Z;
    for (let Octave = 0; Octave < 3; Octave++)
    {
        Sum += Amplitude * Noise(FrequencyX, FrequencyY, FrequencyZ);
        TotalAmplitude += Amplitude;
        FrequencyX = FrequencyX * 2.13 + 17.31;
        FrequencyY = FrequencyY * 2.13 + 9.17;
        FrequencyZ = FrequencyZ * 2.13 + 3.97;
        Amplitude *= 0.5;
    }
    return Sum / TotalAmplitude;
}

//------------------------------------------------------------------------------------------------------------------------
//                                        SPECIFICATION (SEEDED TOPOLOGY)
//------------------------------------------------------------------------------------------------------------------------

function BuildPassageWaypoints(ChamberFrom, ChamberTo, Template, Random, PassageWidthScale, AllChambers)
{
    const InteriorCount = Template.InteriorWaypoints;
    const SegmentCount = InteriorCount + 1;
    const Waypoints = [];
    const DeltaX = ChamberTo.CentreMetres[0] - ChamberFrom.CentreMetres[0];
    const DeltaZ = ChamberTo.CentreMetres[2] - ChamberFrom.CentreMetres[2];
    const HorizontalLength = Math.hypot(DeltaX, DeltaZ) || 1;
    const PerpendicularX = -DeltaZ / HorizontalLength;
    const PerpendicularZ = DeltaX / HorizontalLength;
    const BowSigns = [];
    for (let Index = 0; Index < InteriorCount; Index++) BowSigns.push(Random.Sign() * Random.Range(0.45, 1));

    function AxisAlignedScore(Chamber, PositionMetres)
    {
        return ((PositionMetres[0] - Chamber.CentreMetres[0]) / Chamber.RadiiMetres[0]) ** 2
            + ((PositionMetres[1] - Chamber.CentreMetres[1]) / Chamber.RadiiMetres[1]) ** 2
            + ((PositionMetres[2] - Chamber.CentreMetres[2]) / Chamber.RadiiMetres[2]) ** 2;
    }

    for (let Index = 0; Index <= SegmentCount; Index++)
    {
        const Fraction = Index / SegmentCount;
        const SineEnvelope = Math.sin(Fraction * Math.PI);
        let OffsetX = 0, OffsetY = 0, OffsetZ = 0;
        if (Index > 0 && Index < SegmentCount)
        {
            const Bow = BowSigns[Index - 1] * Template.BendOffsetMetres * SineEnvelope;
            OffsetX = PerpendicularX * Bow;
            OffsetZ = PerpendicularZ * Bow;
            OffsetY = Random.Range(-1.4, 1.4) * SineEnvelope;
        }
        let RadiusMetres;
        if (Template.Category === "dead end")
        {
            // Taper toward the alcove so the spur reads as a squeeze, not a second hall.
            RadiusMetres = Template.WidthMetres * PassageWidthScale * (1.25 - 0.45 * Fraction) * Random.Range(0.92, 1.08);
        }
        else if (Index === 0 || Index === SegmentCount)
        {
            RadiusMetres = Template.WidthMetres * PassageWidthScale * 1.3;
        }
        else
        {
            RadiusMetres = Template.WidthMetres * PassageWidthScale * Random.Range(0.8, 1.12);
        }
        RadiusMetres = Math.max(RadiusMetres, 1.15);

        const BasePositionMetres = [
            ChamberFrom.CentreMetres[0] + DeltaX * Fraction,
            ChamberFrom.CentreMetres[1] + (ChamberTo.CentreMetres[1] - ChamberFrom.CentreMetres[1]) * Fraction,
            ChamberFrom.CentreMetres[2] + DeltaZ * Fraction,
        ];
        const PositionMetres = [
            BasePositionMetres[0] + OffsetX,
            BasePositionMetres[1] + OffsetY,
            BasePositionMetres[2] + OffsetZ,
        ];

        if (Index > 0 && Index < SegmentCount)
        {
            // Keep the centreline out of every third chamber: a bend that drafts
            // through a neighbouring void would open stray holes in its walls.
            // First try the mirrored bow, then push steadily away from the centre.
            for (const OtherChamber of AllChambers)
            {
                if (OtherChamber === ChamberFrom || OtherChamber === ChamberTo) continue;
                if (AxisAlignedScore(OtherChamber, PositionMetres) >= 1.9) continue;
                const MirroredPositionMetres = [
                    BasePositionMetres[0] - OffsetX,
                    BasePositionMetres[1] - OffsetY,
                    BasePositionMetres[2] - OffsetZ,
                ];
                if (AxisAlignedScore(OtherChamber, MirroredPositionMetres) > AxisAlignedScore(OtherChamber, PositionMetres))
                {
                    PositionMetres[0] = MirroredPositionMetres[0];
                    PositionMetres[1] = MirroredPositionMetres[1];
                    PositionMetres[2] = MirroredPositionMetres[2];
                }
                let PushGuard = 0;
                while (AxisAlignedScore(OtherChamber, PositionMetres) < 1.9 && PushGuard++ < 8)
                {
                    const AwayX = PositionMetres[0] - OtherChamber.CentreMetres[0];
                    const AwayZ = PositionMetres[2] - OtherChamber.CentreMetres[2];
                    const AwayLength = Math.hypot(AwayX, AwayZ);
                    if (AwayLength < 0.01)
                    {
                        PositionMetres[2] -= 1.6;
                    }
                    else
                    {
                        PositionMetres[0] += (AwayX / AwayLength) * 1.6;
                        PositionMetres[2] += (AwayZ / AwayLength) * 1.6;
                    }
                }
            }

            // Doorway sills: the first and last interior waypoints sit just
            // inside their chamber footprint, so drop the axis toward that
            // chamber floor there. The passage then leaves through a floor-level
            // notch instead of a window high in the wall.
            const NearbyChamber = Index === 1 ? ChamberFrom : (Index === SegmentCount - 1 ? ChamberTo : null);
            if (NearbyChamber)
            {
                const HorizontalScore = ((PositionMetres[0] - NearbyChamber.CentreMetres[0]) / NearbyChamber.RadiiMetres[0]) ** 2
                    + ((PositionMetres[2] - NearbyChamber.CentreMetres[2]) / NearbyChamber.RadiiMetres[2]) ** 2;
                if (HorizontalScore < 1.05)
                {
                    const FloorApproxY = NearbyChamber.CentreMetres[1]
                        - NearbyChamber.RadiiMetres[1] * Math.sqrt(Math.max(0.05, 1 - HorizontalScore));
                    const TargetAxisY = FloorApproxY + RadiusMetres * 0.95;
                    if (PositionMetres[1] > TargetAxisY) PositionMetres[1] = TargetAxisY;
                }
            }
        }

        Waypoints.push({ PositionMetres, RadiusMetres });
    }
    return Waypoints;
}

export function CreateCaveEnclosureSpecification(Options = {})
{
    const Seed = (Options.Seed ?? 7) | 0;
    const PassageWidthScale = Options.PassageWidthScale ?? 1;
    const ChamberScale = Options.ChamberScale ?? 1;
    const VerticalityScale = Options.VerticalityScale ?? 1;
    const Random = CreateSeededRandom(Seed);

    const Chambers = ChamberTemplates.map((Template) => {
        const JitterX = Random.Range(-2.2, 2.2);
        const JitterZ = Random.Range(-2.2, 2.2);
        const JitterY = Random.Range(-1.1, 1.1) * VerticalityScale;
        const VerticalCentreY = 1 + (Template.CentreMetres[1] - 1) * VerticalityScale;
        const RadiiMetres = [
            Math.max(Template.RadiiMetres[0] * ChamberScale * Random.Range(0.86, 1.16), 2.4),
            Math.max(Template.RadiiMetres[1] * ChamberScale * Random.Range(0.86, 1.16) * (0.7 + 0.3 * VerticalityScale), 2.2),
            Math.max(Template.RadiiMetres[2] * ChamberScale * Random.Range(0.86, 1.16), 2.4),
        ];
        const CentreMetres = [Template.CentreMetres[0] + JitterX, VerticalCentreY + JitterY, Template.CentreMetres[2] + JitterZ];
        const Lobes = [];
        const LobeCount = 2;
        for (let LobeIndex = 0; LobeIndex < LobeCount; LobeIndex++)
        {
            const Angle = Random.AngleRadians();
            const Reach = Random.Range(0.35, 0.55);
            const LobeScale = Random.Range(0.48, 0.68);
            Lobes.push({
                CentreMetres: [
                    CentreMetres[0] + Math.cos(Angle) * RadiiMetres[0] * Reach,
                    CentreMetres[1] + Random.Range(-0.3, 0.3) * RadiiMetres[1],
                    CentreMetres[2] + Math.sin(Angle) * RadiiMetres[2] * Reach,
                ],
                RadiiMetres: [RadiiMetres[0] * LobeScale, RadiiMetres[1] * LobeScale * Random.Range(0.8, 1.1), RadiiMetres[2] * LobeScale],
                YawDegrees: Template.YawDegrees + Random.Range(-35, 35),
            });
        }
        return {
            Name: Template.Name,
            Category: Template.Category,
            CentreMetres,
            RadiiMetres,
            YawDegrees: Template.YawDegrees + Random.Range(-14, 14),
            Lobes,
        };
    });

    const ChamberByName = new Map(Chambers.map((Chamber) => [Chamber.Name, Chamber]));
    const Passages = PassageTemplates.map((Template) => ({
        Name: Template.Name,
        Category: Template.Category,
        FromChamberName: Template.FromChamberName,
        ToChamberName: Template.ToChamberName,
        Waypoints: BuildPassageWaypoints(ChamberByName.get(Template.FromChamberName), ChamberByName.get(Template.ToChamberName), Template, Random, PassageWidthScale, Chambers),
    }));

    // The East Descent leaves through the Main Chamber east wall and stays
    // outside the main ellipsoid footprint, so its tube never breaches the
    // main floor from below (a direct centreline would open a pit in it).
    const EastDescent = Passages.find((Passage) => Passage.Name === "East Descent");
    if (EastDescent)
    {
        const MainChamberForDescent = ChamberByName.get("Main Chamber");
        const LowerChamberForDescent = ChamberByName.get("Lower Chamber");
        // The outside waypoint sits far east so the climb out of the deep
        // chamber is a long walkable ramp, not a steep chute over a pit.
        const OutsideX = Math.max(
            MainChamberForDescent.CentreMetres[0] + MainChamberForDescent.RadiiMetres[0] + 8,
            LowerChamberForDescent.CentreMetres[0] + 16);
        const OutsidePointMetres = [
            OutsideX,
            (MainChamberForDescent.CentreMetres[1] + LowerChamberForDescent.CentreMetres[1]) / 2 + 0.8,
            MainChamberForDescent.CentreMetres[2] + MainChamberForDescent.RadiiMetres[2] * 0.55,
        ];
        // Portal waypoint just outside the Lower Chamber wall, held near centre
        // height so the tube leaves through a floor-level notch, not a window.
        const PortalDirectionX = OutsidePointMetres[0] - LowerChamberForDescent.CentreMetres[0];
        const PortalDirectionZ = OutsidePointMetres[2] - LowerChamberForDescent.CentreMetres[2];
        const PortalDirectionLength = Math.hypot(PortalDirectionX, PortalDirectionZ) || 1;
        const PortalReachMetres = Math.max(LowerChamberForDescent.RadiiMetres[0], LowerChamberForDescent.RadiiMetres[2]) * 1.3;
        const PortalPointMetres = [
            LowerChamberForDescent.CentreMetres[0] + (PortalDirectionX / PortalDirectionLength) * PortalReachMetres,
            LowerChamberForDescent.CentreMetres[1] - 0.5,
            LowerChamberForDescent.CentreMetres[2] + (PortalDirectionZ / PortalDirectionLength) * PortalReachMetres,
        ];
        EastDescent.Waypoints = [
            { PositionMetres: [...MainChamberForDescent.CentreMetres], RadiusMetres: 1.9 * PassageWidthScale * 1.3 },
            {
                PositionMetres: [
                    MainChamberForDescent.CentreMetres[0] + MainChamberForDescent.RadiiMetres[0] * 0.72,
                    MainChamberForDescent.CentreMetres[1] - 1.2,
                    MainChamberForDescent.CentreMetres[2] + MainChamberForDescent.RadiiMetres[2] * 0.38,
                ],
                RadiusMetres: 1.9 * PassageWidthScale,
            },
            { PositionMetres: OutsidePointMetres, RadiusMetres: 1.85 * PassageWidthScale },
            { PositionMetres: PortalPointMetres, RadiusMetres: 1.95 * PassageWidthScale },
            { PositionMetres: [...LowerChamberForDescent.CentreMetres], RadiusMetres: 1.9 * PassageWidthScale * 1.3 },
        ];
    }

    // Sampled bounds wrap every chamber, lobe and passage waypoint with a rock
    // margin; the mouth and shaft waypoints then overshoot the faces on purpose.
    const ExtentMinimumMetres = [Infinity, Infinity, Infinity];
    const ExtentMaximumMetres = [-Infinity, -Infinity, -Infinity];
    function IncludeExtent(PositionMetres, RadiusMetres)
    {
        for (let AxisIndex = 0; AxisIndex < 3; AxisIndex++)
        {
            ExtentMinimumMetres[AxisIndex] = Math.min(ExtentMinimumMetres[AxisIndex], PositionMetres[AxisIndex] - RadiusMetres);
            ExtentMaximumMetres[AxisIndex] = Math.max(ExtentMaximumMetres[AxisIndex], PositionMetres[AxisIndex] + RadiusMetres);
        }
    }
    for (const Chamber of Chambers)
    {
        IncludeExtent(Chamber.CentreMetres, Math.max(...Chamber.RadiiMetres));
        for (const Lobe of Chamber.Lobes) IncludeExtent(Lobe.CentreMetres, Math.max(...Lobe.RadiiMetres));
    }
    for (const Passage of Passages)
        for (const Waypoint of Passage.Waypoints) IncludeExtent(Waypoint.PositionMetres, Waypoint.RadiusMetres);
    const BoundsMinimumMetres = [ExtentMinimumMetres[0] - 7, ExtentMinimumMetres[1] - 5, ExtentMinimumMetres[2] - 7];
    const BoundsMaximumMetres = [ExtentMaximumMetres[0] + 7, ExtentMaximumMetres[1] + 7, ExtentMaximumMetres[2] + 7];

    const Entrance = ChamberByName.get("Entrance Threshold");
    Passages.push({
        Name: "Entrance Mouth",
        Category: "entrance mouth",
        FromChamberName: "Entrance Threshold",
        ToChamberName: "",
        Waypoints: [
            { PositionMetres: [...Entrance.CentreMetres], RadiusMetres: 3.2 * PassageWidthScale },
            { PositionMetres: [Entrance.CentreMetres[0] + Random.Range(-1, 1), Entrance.CentreMetres[1] - 0.3, BoundsMaximumMetres[2] + 5], RadiusMetres: 2.5 * PassageWidthScale },
        ],
    });

    const Skylight = ChamberByName.get("Skylight Chamber");
    Passages.push({
        Name: "Skylight Shaft",
        Category: "vertical shaft",
        FromChamberName: "Skylight Chamber",
        ToChamberName: "",
        Waypoints: [
            { PositionMetres: [...Skylight.CentreMetres], RadiusMetres: 2.3 * PassageWidthScale },
            { PositionMetres: [Skylight.CentreMetres[0] + Random.Range(-0.8, 0.8), BoundsMaximumMetres[1] + 5, Skylight.CentreMetres[2] + Random.Range(-0.8, 0.8)], RadiusMetres: 1.4 * PassageWidthScale },
        ],
    });

    return {
        Version: 1,
        Seed,
        BoundsMinimumMetres: [...BoundsMinimumMetres],
        BoundsMaximumMetres: [...BoundsMaximumMetres],
        Parameters: {
            PassageWidthScale,
            ChamberScale,
            VerticalityScale,
            NoiseAmplitudeMetres: Options.NoiseAmplitudeMetres ?? 0.8,
            StrataFrequencyPerMetre: Options.StrataFrequencyPerMetre ?? 0.55,
            ProfileIdentifier: Options.ProfileIdentifier ?? "limestone",
        },
        Chambers,
        Passages,
    };
}

export function GetChamberByName(Specification, ChamberName)
{
    return Specification.Chambers.find((Chamber) => Chamber.Name === ChamberName) ?? null;
}

export function FindContainingChamber(Specification, X, Y, Z)
{
    let NearestChamber = null;
    let NearestScore = Infinity;
    for (const Chamber of Specification.Chambers)
    {
        const Score = ((X - Chamber.CentreMetres[0]) / Chamber.RadiiMetres[0]) ** 2
            + ((Y - Chamber.CentreMetres[1]) / Chamber.RadiiMetres[1]) ** 2
            + ((Z - Chamber.CentreMetres[2]) / Chamber.RadiiMetres[2]) ** 2;
        if (Score < NearestScore) { NearestScore = Score; NearestChamber = Chamber; }
    }
    return NearestChamber;
}

//------------------------------------------------------------------------------------------------------------------------
//                                        ROCK FIELD EVALUATION
//------------------------------------------------------------------------------------------------------------------------

function SmoothUnion(FirstDistance, SecondDistance)
{
    const Blend = Math.max(0, Math.min(1, 0.5 + 0.5 * (SecondDistance - FirstDistance) / SmoothUnionMetres));
    return SecondDistance + (FirstDistance - SecondDistance) * Blend - SmoothUnionMetres * Blend * (1 - Blend);
}

function BuildPrimitiveList(Specification)
{
    const Primitives = [];
    function PushEllipsoid(CentreMetres, RadiiMetres, YawDegrees)
    {
        const YawRadians = -YawDegrees * Math.PI / 180;
        const BoundRadius = Math.max(RadiiMetres[0], RadiiMetres[1], RadiiMetres[2]);
        Primitives.push({
            PrimitiveType: "ellipsoid",
            CentreMetres,
            InverseRadii: [1 / RadiiMetres[0], 1 / RadiiMetres[1], 1 / RadiiMetres[2]],
            InverseRadiiSquared: [1 / (RadiiMetres[0] * RadiiMetres[0]), 1 / (RadiiMetres[1] * RadiiMetres[1]), 1 / (RadiiMetres[2] * RadiiMetres[2])],
            CosYaw: Math.cos(YawRadians),
            SinYaw: Math.sin(YawRadians),
            BoundCentreMetres: CentreMetres,
            BoundRadiusMetres: BoundRadius,
        });
    }
    for (const Chamber of Specification.Chambers)
    {
        PushEllipsoid(Chamber.CentreMetres, Chamber.RadiiMetres, Chamber.YawDegrees);
        for (const Lobe of Chamber.Lobes ?? []) PushEllipsoid(Lobe.CentreMetres, Lobe.RadiiMetres, Lobe.YawDegrees);
    }
    for (const Passage of Specification.Passages)
    {
        const Waypoints = Passage.Waypoints;
        for (let Index = 0; Index + 1 < Waypoints.length; Index++)
        {
            const From = Waypoints[Index].PositionMetres;
            const To = Waypoints[Index + 1].PositionMetres;
            const Centre = [(From[0] + To[0]) / 2, (From[1] + To[1]) / 2, (From[2] + To[2]) / 2];
            const HalfLength = Math.hypot(To[0] - From[0], To[1] - From[1], To[2] - From[2]) / 2;
            Primitives.push({
                PrimitiveType: "capsule",
                FromMetres: From,
                ToMetres: To,
                RadiusFromMetres: Waypoints[Index].RadiusMetres,
                RadiusToMetres: Waypoints[Index + 1].RadiusMetres,
                BoundCentreMetres: Centre,
                BoundRadiusMetres: HalfLength + Math.max(Waypoints[Index].RadiusMetres, Waypoints[Index + 1].RadiusMetres),
            });
        }
    }
    return Primitives;
}

const PrimitiveCache = new WeakMap();
function PrimitivesForSpecification(Specification)
{
    let Primitives = PrimitiveCache.get(Specification);
    if (!Primitives)
    {
        Primitives = BuildPrimitiveList(Specification);
        PrimitiveCache.set(Specification, Primitives);
    }
    return Primitives;
}

function EvaluateEllipsoidDistance(Primitive, X, Y, Z)
{
    const OffsetX = X - Primitive.CentreMetres[0];
    const OffsetY = Y - Primitive.CentreMetres[1];
    const OffsetZ = Z - Primitive.CentreMetres[2];
    const LocalX = OffsetX * Primitive.CosYaw - OffsetZ * Primitive.SinYaw;
    const LocalZ = OffsetX * Primitive.SinYaw + OffsetZ * Primitive.CosYaw;
    const ScaledX = LocalX * Primitive.InverseRadii[0];
    const ScaledY = OffsetY * Primitive.InverseRadii[1];
    const ScaledZ = LocalZ * Primitive.InverseRadii[2];
    const K0 = Math.sqrt(ScaledX * ScaledX + ScaledY * ScaledY + ScaledZ * ScaledZ);
    if (K0 < 1e-9) return -1 / Math.max(Primitive.InverseRadii[0], Primitive.InverseRadii[1], Primitive.InverseRadii[2]);
    const WeightedX = LocalX * Primitive.InverseRadiiSquared[0];
    const WeightedY = OffsetY * Primitive.InverseRadiiSquared[1];
    const WeightedZ = LocalZ * Primitive.InverseRadiiSquared[2];
    const K1 = Math.sqrt(WeightedX * WeightedX + WeightedY * WeightedY + WeightedZ * WeightedZ);
    return K0 * (K0 - 1) / K1;
}

function EvaluateCapsuleDistance(Primitive, X, Y, Z)
{
    const DeltaX = Primitive.ToMetres[0] - Primitive.FromMetres[0];
    const DeltaY = Primitive.ToMetres[1] - Primitive.FromMetres[1];
    const DeltaZ = Primitive.ToMetres[2] - Primitive.FromMetres[2];
    const OffsetX = X - Primitive.FromMetres[0];
    const OffsetY = Y - Primitive.FromMetres[1];
    const OffsetZ = Z - Primitive.FromMetres[2];
    const LengthSquared = DeltaX * DeltaX + DeltaY * DeltaY + DeltaZ * DeltaZ;
    let Fraction = LengthSquared > 0 ? (OffsetX * DeltaX + OffsetY * DeltaY + OffsetZ * DeltaZ) / LengthSquared : 0;
    Fraction = Math.max(0, Math.min(1, Fraction));
    const ClosestX = OffsetX - DeltaX * Fraction;
    const ClosestY = OffsetY - DeltaY * Fraction;
    const ClosestZ = OffsetZ - DeltaZ * Fraction;
    const Radius = Primitive.RadiusFromMetres + (Primitive.RadiusToMetres - Primitive.RadiusFromMetres) * Fraction;
    return Math.sqrt(ClosestX * ClosestX + ClosestY * ClosestY + ClosestZ * ClosestZ) - Radius;
}

export function EvaluateRockNoise(Specification, X, Y, Z)
{
    const Noise = RockNoiseForSeed(Specification.Seed);
    const Large = EvaluateFractalNoise(Noise, X * 0.13, Y * 0.13, Z * 0.13);
    const Fine = EvaluateFractalNoise(Noise, X * 0.52 + 31.7, Y * 0.52 + 11.3, Z * 0.52 + 7.9);
    return 0.75 * Large + 0.38 * Fine;
}

export function EvaluateCaveEnclosureField(Specification, X, Y, Z)
{
    const Primitives = PrimitivesForSpecification(Specification);
    let BestDistance = Infinity;
    for (const Primitive of Primitives)
    {
        if (BestDistance !== Infinity)
        {
            const BoundOffsetX = X - Primitive.BoundCentreMetres[0];
            const BoundOffsetY = Y - Primitive.BoundCentreMetres[1];
            const BoundOffsetZ = Z - Primitive.BoundCentreMetres[2];
            const LowerBound = Math.sqrt(BoundOffsetX * BoundOffsetX + BoundOffsetY * BoundOffsetY + BoundOffsetZ * BoundOffsetZ) - Primitive.BoundRadiusMetres;
            if (LowerBound > BestDistance + SmoothUnionMetres) continue;
        }
        const Distance = Primitive.PrimitiveType === "ellipsoid"
            ? EvaluateEllipsoidDistance(Primitive, X, Y, Z)
            : EvaluateCapsuleDistance(Primitive, X, Y, Z);
        BestDistance = BestDistance === Infinity ? Distance : SmoothUnion(BestDistance, Distance);
    }
    if (Math.abs(BestDistance) < RockNoiseBandMetres)
    {
        const Amplitude = Specification.Parameters.NoiseAmplitudeMetres;
        if (Amplitude > 0)
        {
            const StrataFrequency = Specification.Parameters.StrataFrequencyPerMetre ?? 0.55;
            const StrataRipple = 0.07 * Math.sin(Y * StrataFrequency * Math.PI + EvaluateRockNoise(Specification, X, Y, Z) * 2.1);
            BestDistance += Amplitude * EvaluateRockNoise(Specification, X, Y, Z) + Amplitude * StrataRipple;
        }
    }
    return BestDistance;
}

// Inward normal: points from the rock surface into the open cavity (the visible side).
export function EvaluateCaveInwardNormal(Specification, X, Y, Z)
{
    const Epsilon = 0.3;
    const GradientX = EvaluateCaveEnclosureField(Specification, X + Epsilon, Y, Z) - EvaluateCaveEnclosureField(Specification, X - Epsilon, Y, Z);
    const GradientY = EvaluateCaveEnclosureField(Specification, X, Y + Epsilon, Z) - EvaluateCaveEnclosureField(Specification, X, Y - Epsilon, Z);
    const GradientZ = EvaluateCaveEnclosureField(Specification, X, Y, Z + Epsilon) - EvaluateCaveEnclosureField(Specification, X, Y, Z - Epsilon);
    const Length = Math.hypot(GradientX, GradientY, GradientZ) || 1;
    return [-GradientX / Length, -GradientY / Length, -GradientZ / Length];
}

function FindVerticalSurfaceY(Specification, X, Z, StartY, Direction)
{
    const MinimumY = Specification.BoundsMinimumMetres[1] - 2;
    const MaximumY = Specification.BoundsMaximumMetres[1] + 6;
    let PreviousY = StartY;
    let PreviousField = EvaluateCaveEnclosureField(Specification, X, StartY, Z);
    if (PreviousField > 0) return null;
    for (let Step = 1; Step <= 320; Step++)
    {
        const ProbeY = StartY + Direction * Step * 0.3;
        if (ProbeY < MinimumY || ProbeY > MaximumY) return null;
        const ProbeField = EvaluateCaveEnclosureField(Specification, X, ProbeY, Z);
        if (PreviousField <= 0 && ProbeField > 0)
        {
            let InsideY = PreviousY;
            let OutsideY = ProbeY;
            for (let Iteration = 0; Iteration < 12; Iteration++)
            {
                const MiddleY = (InsideY + OutsideY) / 2;
                if (EvaluateCaveEnclosureField(Specification, X, MiddleY, Z) <= 0) InsideY = MiddleY;
                else OutsideY = MiddleY;
            }
            return InsideY;
        }
        PreviousY = ProbeY;
        PreviousField = ProbeField;
    }
    return null;
}

export function FindCaveFloorHeightMetres(Specification, X, Z, FromY)
{
    return FindVerticalSurfaceY(Specification, X, Z, FromY, -1);
}

export function FindCaveCeilingHeightMetres(Specification, X, Z, FromY)
{
    return FindVerticalSurfaceY(Specification, X, Z, FromY, 1);
}

//------------------------------------------------------------------------------------------------------------------------
//                                        GRID SAMPLING AND SURFACE EXTRACTION
//------------------------------------------------------------------------------------------------------------------------

export function BuildCaveEnclosureGrid(Specification, CellSizeMetres)
{
    const Minimum = Specification.BoundsMinimumMetres;
    const Maximum = Specification.BoundsMaximumMetres;
    const Dimensions = [
        Math.round((Maximum[0] - Minimum[0]) / CellSizeMetres) + 1,
        Math.round((Maximum[1] - Minimum[1]) / CellSizeMetres) + 1,
        Math.round((Maximum[2] - Minimum[2]) / CellSizeMetres) + 1,
    ];
    const Field = new Float32Array(Dimensions[0] * Dimensions[1] * Dimensions[2]);
    let InsideSampleCount = 0;
    let Cursor = 0;
    for (let ZIndex = 0; ZIndex < Dimensions[2]; ZIndex++)
    {
        const Z = Minimum[2] + ZIndex * CellSizeMetres;
        for (let YIndex = 0; YIndex < Dimensions[1]; YIndex++)
        {
            const Y = Minimum[1] + YIndex * CellSizeMetres;
            for (let XIndex = 0; XIndex < Dimensions[0]; XIndex++)
            {
                const Value = EvaluateCaveEnclosureField(Specification, Minimum[0] + XIndex * CellSizeMetres, Y, Z);
                Field[Cursor] = Value;
                if (Value < 0) InsideSampleCount++;
                Cursor++;
            }
        }
    }
    return {
        OriginMetres: [...Minimum],
        CellSizeMetres,
        Dimensions,
        Field,
        InsideSampleCount,
        CavityVolumeCubicMetres: InsideSampleCount * CellSizeMetres ** 3,
    };
}

export function SampleCaveEnclosureGridField(Grid, X, Y, Z)
{
    const [NX, NY, NZ] = Grid.Dimensions;
    const Cell = Grid.CellSizeMetres;
    const LocalX = Math.max(0, Math.min(NX - 1.001, (X - Grid.OriginMetres[0]) / Cell));
    const LocalY = Math.max(0, Math.min(NY - 1.001, (Y - Grid.OriginMetres[1]) / Cell));
    const LocalZ = Math.max(0, Math.min(NZ - 1.001, (Z - Grid.OriginMetres[2]) / Cell));
    const BaseX = Math.floor(LocalX), BaseY = Math.floor(LocalY), BaseZ = Math.floor(LocalZ);
    const UnitX = LocalX - BaseX, UnitY = LocalY - BaseY, UnitZ = LocalZ - BaseZ;
    function At(DX, DY, DZ) { return Grid.Field[BaseX + DX + NX * (BaseY + DY + NY * (BaseZ + DZ))]; }
    const Lower = (At(0, 0, 0) + UnitX * (At(1, 0, 0) - At(0, 0, 0))) * (1 - UnitY)
        + (At(0, 1, 0) + UnitX * (At(1, 1, 0) - At(0, 1, 0))) * UnitY;
    const Upper = (At(0, 0, 1) + UnitX * (At(1, 0, 1) - At(0, 0, 1))) * (1 - UnitY)
        + (At(0, 1, 1) + UnitX * (At(1, 1, 1) - At(0, 1, 1))) * UnitY;
    return Lower * (1 - UnitZ) + Upper * UnitZ;
}

// Surface nets: one vertex per sign-crossing cell, quads wound around each
// crossing grid edge. Vertices receive inward normals from the analytic field.
export function ExtractCaveEnclosureSurface(Specification, Grid)
{
    const [NX, NY, NZ] = Grid.Dimensions;
    const Cell = Grid.CellSizeMetres;
    const Minimum = Grid.OriginMetres;
    const Field = Grid.Field;
    const FieldAt = (XIndex, YIndex, ZIndex) => Field[XIndex + NX * (YIndex + NY * ZIndex)];

    const CornerOffsets = [[0,0,0],[1,0,0],[1,1,0],[0,1,0],[0,0,1],[1,0,1],[1,1,1],[0,1,1]];
    const EdgeCornerPairs = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];

    const CellVertexIndex = new Int32Array(Math.max(0, NX - 1) * Math.max(0, NY - 1) * Math.max(0, NZ - 1)).fill(-1);
    const CellIndexAt = (CX, CY, CZ) => CX + (NX - 1) * (CY + (NY - 1) * CZ);
    const Positions = [];

    for (let CZ = 0; CZ < NZ - 1; CZ++)
    for (let CY = 0; CY < NY - 1; CY++)
    for (let CX = 0; CX < NX - 1; CX++)
    {
        const CornerValues = CornerOffsets.map(([DX, DY, DZ]) => FieldAt(CX + DX, CY + DY, CZ + DZ));
        let HasInside = false, HasOutside = false;
        for (const Value of CornerValues) { if (Value < 0) HasInside = true; else HasOutside = true; }
        if (!HasInside || !HasOutside) continue;

        let SumX = 0, SumY = 0, SumZ = 0, CrossingCount = 0;
        for (const [First, Second] of EdgeCornerPairs)
        {
            const ValueFirst = CornerValues[First];
            const ValueSecond = CornerValues[Second];
            if ((ValueFirst < 0) === (ValueSecond < 0)) continue;
            const Fraction = ValueFirst / (ValueFirst - ValueSecond);
            const CornerFirst = CornerOffsets[First];
            const CornerSecond = CornerOffsets[Second];
            SumX += CX + CornerFirst[0] + (CornerSecond[0] - CornerFirst[0]) * Fraction;
            SumY += CY + CornerFirst[1] + (CornerSecond[1] - CornerFirst[1]) * Fraction;
            SumZ += CZ + CornerFirst[2] + (CornerSecond[2] - CornerFirst[2]) * Fraction;
            CrossingCount++;
        }
        if (CrossingCount === 0) continue;
        const VertexIndex = Positions.length / 3;
        Positions.push(
            Minimum[0] + (SumX / CrossingCount) * Cell,
            Minimum[1] + (SumY / CrossingCount) * Cell,
            Minimum[2] + (SumZ / CrossingCount) * Cell,
        );
        CellVertexIndex[CellIndexAt(CX, CY, CZ)] = VertexIndex;
    }

    const Indices = [];
    function PushQuad(First, Second, Third, Fourth, Flip)
    {
        if (First < 0 || Second < 0 || Third < 0 || Fourth < 0) return;
        if (!Flip) Indices.push(First, Second, Third, First, Third, Fourth);
        else Indices.push(First, Third, Second, First, Fourth, Third);
    }

    // Quads around X-directed crossing edges.
    for (let K = 1; K < NZ - 1; K++)
    for (let J = 1; J < NY - 1; J++)
    for (let I = 0; I < NX - 1; I++)
    {
        const ValueFirst = FieldAt(I, J, K);
        const ValueSecond = FieldAt(I + 1, J, K);
        if ((ValueFirst < 0) === (ValueSecond < 0)) continue;
        PushQuad(
            CellVertexIndex[CellIndexAt(I, J - 1, K - 1)],
            CellVertexIndex[CellIndexAt(I, J, K - 1)],
            CellVertexIndex[CellIndexAt(I, J, K)],
            CellVertexIndex[CellIndexAt(I, J - 1, K)],
            ValueFirst > 0,
        );
    }
    // Quads around Y-directed crossing edges.
    for (let K = 1; K < NZ - 1; K++)
    for (let J = 0; J < NY - 1; J++)
    for (let I = 1; I < NX - 1; I++)
    {
        const ValueFirst = FieldAt(I, J, K);
        const ValueSecond = FieldAt(I, J + 1, K);
        if ((ValueFirst < 0) === (ValueSecond < 0)) continue;
        PushQuad(
            CellVertexIndex[CellIndexAt(I - 1, J, K - 1)],
            CellVertexIndex[CellIndexAt(I - 1, J, K)],
            CellVertexIndex[CellIndexAt(I, J, K)],
            CellVertexIndex[CellIndexAt(I, J, K - 1)],
            ValueFirst > 0,
        );
    }
    // Quads around Z-directed crossing edges.
    for (let K = 0; K < NZ - 1; K++)
    for (let J = 1; J < NY - 1; J++)
    for (let I = 1; I < NX - 1; I++)
    {
        const ValueFirst = FieldAt(I, J, K);
        const ValueSecond = FieldAt(I, J, K + 1);
        if ((ValueFirst < 0) === (ValueSecond < 0)) continue;
        PushQuad(
            CellVertexIndex[CellIndexAt(I - 1, J - 1, K)],
            CellVertexIndex[CellIndexAt(I, J - 1, K)],
            CellVertexIndex[CellIndexAt(I, J, K)],
            CellVertexIndex[CellIndexAt(I - 1, J, K)],
            ValueFirst > 0,
        );
    }

    const VertexCount = Positions.length / 3;
    const Normals = new Float32Array(VertexCount * 3);
    for (let Vertex = 0; Vertex < VertexCount; Vertex++)
    {
        const Normal = EvaluateCaveInwardNormal(Specification, Positions[Vertex * 3], Positions[Vertex * 3 + 1], Positions[Vertex * 3 + 2]);
        Normals[Vertex * 3] = Normal[0];
        Normals[Vertex * 3 + 1] = Normal[1];
        Normals[Vertex * 3 + 2] = Normal[2];
    }

    // Deterministic orientation repair: if the first complete triangle faces
    // away from the inward normals, reverse every triangle.
    let OrientationFlipped = false;
    if (Indices.length >= 3 && VertexCount > 0)
    {
        const A = Indices[0] * 3, B = Indices[1] * 3, C = Indices[2] * 3;
        const EdgeOne = [Positions[B] - Positions[A], Positions[B + 1] - Positions[A + 1], Positions[B + 2] - Positions[A + 2]];
        const EdgeTwo = [Positions[C] - Positions[A], Positions[C + 1] - Positions[A + 1], Positions[C + 2] - Positions[A + 2]];
        const FaceNormal = [
            EdgeOne[1] * EdgeTwo[2] - EdgeOne[2] * EdgeTwo[1],
            EdgeOne[2] * EdgeTwo[0] - EdgeOne[0] * EdgeTwo[2],
            EdgeOne[0] * EdgeTwo[1] - EdgeOne[1] * EdgeTwo[0],
        ];
        const AverageNormal = [Normals[A] + Normals[B] + Normals[C], Normals[A + 1] + Normals[B + 1] + Normals[C + 1], Normals[A + 2] + Normals[B + 2] + Normals[C + 2]];
        if (FaceNormal[0] * AverageNormal[0] + FaceNormal[1] * AverageNormal[1] + FaceNormal[2] * AverageNormal[2] < 0)
        {
            OrientationFlipped = true;
            for (let Index = 0; Index < Indices.length; Index += 3)
            {
                const Held = Indices[Index + 1];
                Indices[Index + 1] = Indices[Index + 2];
                Indices[Index + 2] = Held;
            }
        }
    }

    return {
        Positions: new Float32Array(Positions),
        Normals,
        Indices: new Uint32Array(Indices),
        VertexCount,
        TriangleCount: Indices.length / 3,
        OrientationFlipped,
    };
}

//------------------------------------------------------------------------------------------------------------------------
//                                        FORMATION PLACEMENT SAMPLING
//------------------------------------------------------------------------------------------------------------------------

export function SampleCaveFormations(Specification, DensityScale = 1)
{
    const Random = CreateSeededRandom((Specification.Seed ^ 0x51AB3F19) | 0);
    const Stalactites = [];
    const Stalagmites = [];
    const Columns = [];
    const Boulders = [];
    const WallGlowPoints = [];
    const CrystalClusters = [];
    const AcceptedSpots = [];

    function SpotIsClear(X, Z, MinimumSpacingMetres)
    {
        for (const Spot of AcceptedSpots)
        {
            const DistanceSquared = (Spot[0] - X) ** 2 + (Spot[1] - Z) ** 2;
            if (DistanceSquared < MinimumSpacingMetres * MinimumSpacingMetres) return false;
        }
        return true;
    }
    function RandomInteriorPoint()
    {
        const Chamber = Specification.Chambers[Math.floor(Random.NextUnit() * Specification.Chambers.length)];
        for (let Attempt = 0; Attempt < 24; Attempt++)
        {
            const OffsetX = Random.Range(-1, 1) * Chamber.RadiiMetres[0] * 0.92;
            const OffsetY = Random.Range(-1, 1) * Chamber.RadiiMetres[1] * 0.92;
            const OffsetZ = Random.Range(-1, 1) * Chamber.RadiiMetres[2] * 0.92;
            const EllipsoidScore = (OffsetX / Chamber.RadiiMetres[0]) ** 2 + (OffsetY / Chamber.RadiiMetres[1]) ** 2 + (OffsetZ / Chamber.RadiiMetres[2]) ** 2;
            if (EllipsoidScore <= 1)
            {
                const X = Chamber.CentreMetres[0] + OffsetX;
                const Y = Chamber.CentreMetres[1] + OffsetY;
                const Z = Chamber.CentreMetres[2] + OffsetZ;
                if (EvaluateCaveEnclosureField(Specification, X, Y, Z) < -1.1) return { X, Y, Z, Chamber };
            }
        }
        return null;
    }

    const SpikeAttempts = Math.round(4200 * DensityScale);
    const TargetSpikes = Math.round(150 * DensityScale);
    let Guard = 0;
    while ((Stalactites.length + Stalagmites.length + Columns.length) < TargetSpikes && Guard++ < SpikeAttempts)
    {
        const Point = RandomInteriorPoint();
        if (!Point) continue;
        if (!SpotIsClear(Point.X, Point.Z, 1.15)) continue;
        const CeilingY = FindCaveCeilingHeightMetres(Specification, Point.X, Point.Z, Point.Y);
        const FloorY = FindCaveFloorHeightMetres(Specification, Point.X, Point.Z, Point.Y);
        if (CeilingY === null || FloorY === null) continue;
        const ClearHeight = CeilingY - FloorY;
        if (ClearHeight < 2.4) continue;
        const Roll = Random.NextUnit();
        AcceptedSpots.push([Point.X, Point.Z]);
        if (ClearHeight < 6.5 && Roll < 0.3)
        {
            Columns.push({
                X: Point.X, Z: Point.Z, BaseY: FloorY, TopY: CeilingY,
                RadiusMetres: Math.max(0.35, ClearHeight * Random.Range(0.1, 0.16)),
                YawRadians: Random.AngleRadians(), Variant: Math.floor(Random.NextUnit() * 3),
            });
        }
        else if (Roll < 0.62)
        {
            const LengthMetres = Math.min(Random.Range(0.9, 4.4), ClearHeight * 0.5);
            Stalactites.push({
                X: Point.X, Z: Point.Z, CeilingY,
                LengthMetres, RadiusMetres: Random.Range(0.16, 0.46) * (0.6 + LengthMetres * 0.14),
                YawRadians: Random.AngleRadians(), Variant: Math.floor(Random.NextUnit() * 3),
            });
        }
        else
        {
            const LengthMetres = Math.min(Random.Range(0.7, 3.6), ClearHeight * 0.45);
            Stalagmites.push({
                X: Point.X, Z: Point.Z, FloorY,
                LengthMetres, RadiusMetres: Random.Range(0.3, 0.85) * (0.55 + LengthMetres * 0.16),
                YawRadians: Random.AngleRadians(), Variant: Math.floor(Random.NextUnit() * 3),
            });
        }
    }

    let BoulderGuard = 0;
    const BoulderTarget = Math.round(38 * DensityScale);
    while (Boulders.length < BoulderTarget && BoulderGuard++ < 1200)
    {
        const Point = RandomInteriorPoint();
        if (!Point) continue;
        if (!SpotIsClear(Point.X, Point.Z, 2.2)) continue;
        const FloorY = FindCaveFloorHeightMetres(Specification, Point.X, Point.Z, Point.Y);
        if (FloorY === null) continue;
        const RadiusMetres = Random.Range(0.4, 1.7);
        Boulders.push({ X: Point.X, Y: FloorY + RadiusMetres * 0.45, Z: Point.Z, RadiusMetres, YawRadians: Random.AngleRadians(), Variant: Math.floor(Random.NextUnit() * 3) });
        AcceptedSpots.push([Point.X, Point.Z]);
    }

    // Wall glow points sit just inside the rock face, offset inward by the caller.
    let GlowGuard = 0;
    while (WallGlowPoints.length < Math.round(260 * DensityScale) && GlowGuard++ < 6000)
    {
        const Chamber = Specification.Chambers[Math.floor(Random.NextUnit() * Specification.Chambers.length)];
        const Angle = Random.AngleRadians();
        const Lift = Random.Range(-0.8, 0.8);
        const X = Chamber.CentreMetres[0] + Math.cos(Angle) * Chamber.RadiiMetres[0] * Random.Range(0.55, 0.95);
        const Z = Chamber.CentreMetres[2] + Math.sin(Angle) * Chamber.RadiiMetres[2] * Random.Range(0.55, 0.95);
        const Y = Chamber.CentreMetres[1] + Lift * Chamber.RadiiMetres[1];
        const Field = EvaluateCaveEnclosureField(Specification, X, Y, Z);
        if (Field > -1.1 && Field < -0.18) WallGlowPoints.push({ X, Y, Z });
    }

    // Crystal clusters grow on the grotto floor.
    const Grotto = GetChamberByName(Specification, "Crystal Grotto");
    if (Grotto)
    {
        for (let ClusterIndex = 0; ClusterIndex < 14; ClusterIndex++)
        {
            const Angle = Random.AngleRadians();
            const Reach = Random.Range(0.15, 0.75);
            const X = Grotto.CentreMetres[0] + Math.cos(Angle) * Grotto.RadiiMetres[0] * Reach;
            const Z = Grotto.CentreMetres[2] + Math.sin(Angle) * Grotto.RadiiMetres[2] * Reach;
            const FloorY = FindCaveFloorHeightMetres(Specification, X, Z, Grotto.CentreMetres[1]);
            if (FloorY === null) continue;
            const Shards = [];
            const ShardCount = 4 + Math.floor(Random.NextUnit() * 5);
            for (let ShardIndex = 0; ShardIndex < ShardCount; ShardIndex++)
            {
                Shards.push({
                    OffsetX: Random.Range(-0.7, 0.7), OffsetZ: Random.Range(-0.7, 0.7),
                    HeightMetres: Random.Range(0.5, 2.4), RadiusMetres: Random.Range(0.09, 0.22),
                    TiltRadians: Random.Range(-0.35, 0.35), YawRadians: Random.AngleRadians(),
                });
            }
            CrystalClusters.push({ X, Y: FloorY, Z, Shards });
        }
    }

    return { Stalactites, Stalagmites, Columns, Boulders, WallGlowPoints, CrystalClusters };
}

//------------------------------------------------------------------------------------------------------------------------
//                                        PORTABLE SERIALIZATION (JSON / TOML)
//------------------------------------------------------------------------------------------------------------------------

function FormatNumber(Value)
{
    return Number(Value).toFixed(4);
}

export function ConvertSpecificationToPortableFormat(Specification)
{
    return {
        version: 1,
        seed: Specification.Seed,
        cell_size_m: 0.65,
        bounds: {
            minimum_m: [...Specification.BoundsMinimumMetres],
            maximum_m: [...Specification.BoundsMaximumMetres],
        },
        parameters: {
            passage_width_scale: Specification.Parameters.PassageWidthScale,
            chamber_scale: Specification.Parameters.ChamberScale,
            verticality_scale: Specification.Parameters.VerticalityScale,
            noise_amplitude_m: Specification.Parameters.NoiseAmplitudeMetres,
            strata_frequency_per_m: Specification.Parameters.StrataFrequencyPerMetre,
            profile_identifier: Specification.Parameters.ProfileIdentifier ?? "limestone",
        },
        chambers: Specification.Chambers.map((Chamber) => ({
            name: Chamber.Name,
            category: Chamber.Category,
            centre_m: [...Chamber.CentreMetres],
            radii_m: [...Chamber.RadiiMetres],
            yaw_degrees: Chamber.YawDegrees,
            lobes: (Chamber.Lobes ?? []).map((Lobe) => ({
                centre_m: [...Lobe.CentreMetres],
                radii_m: [...Lobe.RadiiMetres],
                yaw_degrees: Lobe.YawDegrees,
            })),
        })),
        passages: Specification.Passages.map((Passage) => ({
            name: Passage.Name,
            category: Passage.Category,
            from_chamber: Passage.FromChamberName,
            to_chamber: Passage.ToChamberName,
            waypoints: Passage.Waypoints.map((Waypoint) => ({
                position_m: [...Waypoint.PositionMetres],
                radius_m: Waypoint.RadiusMetres,
            })),
        })),
    };
}

export function ConvertPortableFormatToSpecification(Portable)
{
    if (!Portable || !Array.isArray(Portable.chambers) || !Array.isArray(Portable.passages))
        throw new Error("Cave specification needs chambers[] and passages[] arrays.");
    return {
        Version: Portable.version ?? 1,
        Seed: Portable.seed ?? 7,
        BoundsMinimumMetres: [...Portable.bounds.minimum_m],
        BoundsMaximumMetres: [...Portable.bounds.maximum_m],
        Parameters: {
            PassageWidthScale: Portable.parameters.passage_width_scale ?? 1,
            ChamberScale: Portable.parameters.chamber_scale ?? 1,
            VerticalityScale: Portable.parameters.verticality_scale ?? 1,
            NoiseAmplitudeMetres: Portable.parameters.noise_amplitude_m ?? 0.8,
            StrataFrequencyPerMetre: Portable.parameters.strata_frequency_per_m ?? 0.55,
            ProfileIdentifier: Portable.parameters.profile_identifier ?? "limestone",
        },
        Chambers: Portable.chambers.map((Chamber) => ({
            Name: Chamber.name,
            Category: Chamber.category ?? "chamber",
            CentreMetres: [...Chamber.centre_m],
            RadiiMetres: [...Chamber.radii_m],
            YawDegrees: Chamber.yaw_degrees ?? 0,
            Lobes: (Chamber.lobes ?? []).map((Lobe) => ({
                CentreMetres: [...Lobe.centre_m],
                RadiiMetres: [...Lobe.radii_m],
                YawDegrees: Lobe.yaw_degrees ?? 0,
            })),
        })),
        Passages: Portable.passages.map((Passage) => ({
            Name: Passage.name,
            Category: Passage.category ?? "branch",
            FromChamberName: Passage.from_chamber ?? "",
            ToChamberName: Passage.to_chamber ?? "",
            Waypoints: Passage.waypoints.map((Waypoint) => ({
                PositionMetres: [...Waypoint.position_m],
                RadiusMetres: Waypoint.radius_m,
            })),
        })),
    };
}

export function SerializeCaveEnclosureJson(Specification)
{
    return JSON.stringify(ConvertSpecificationToPortableFormat(Specification), null, 2);
}

export function ParseCaveEnclosureJson(JsonText)
{
    return ConvertPortableFormatToSpecification(JSON.parse(JsonText));
}

function TomlString(Value)
{
    return '"' + String(Value).replaceAll("\\", "\\\\").replaceAll('"', '\\"') + '"';
}

function TomlVector(Vector)
{
    return "[" + Vector.map(FormatNumber).join(", ") + "]";
}

export function SerializeCaveEnclosureToml(Specification)
{
    const Lines = [];
    Lines.push("# Frontier cave enclosure specification - generated, do not edit by hand.");
    Lines.push(`version = ${Specification.Version}`);
    Lines.push(`seed = ${Specification.Seed}`);
    Lines.push("cell_size_m = 0.6500");
    Lines.push("");
    Lines.push("[bounds]");
    Lines.push(`minimum_m = ${TomlVector(Specification.BoundsMinimumMetres)}`);
    Lines.push(`maximum_m = ${TomlVector(Specification.BoundsMaximumMetres)}`);
    Lines.push("");
    Lines.push("[parameters]");
    Lines.push(`passage_width_scale = ${FormatNumber(Specification.Parameters.PassageWidthScale)}`);
    Lines.push(`chamber_scale = ${FormatNumber(Specification.Parameters.ChamberScale)}`);
    Lines.push(`verticality_scale = ${FormatNumber(Specification.Parameters.VerticalityScale)}`);
    Lines.push(`noise_amplitude_m = ${FormatNumber(Specification.Parameters.NoiseAmplitudeMetres)}`);
    Lines.push(`strata_frequency_per_m = ${FormatNumber(Specification.Parameters.StrataFrequencyPerMetre)}`);
    Lines.push(`profile_identifier = ${TomlString(Specification.Parameters.ProfileIdentifier ?? "limestone")}`);
    for (const Chamber of Specification.Chambers)
    {
        Lines.push("");
        Lines.push("[[chambers]]");
        Lines.push(`name = ${TomlString(Chamber.Name)}`);
        Lines.push(`category = ${TomlString(Chamber.Category)}`);
        Lines.push(`centre_m = ${TomlVector(Chamber.CentreMetres)}`);
        Lines.push(`radii_m = ${TomlVector(Chamber.RadiiMetres)}`);
        Lines.push(`yaw_degrees = ${FormatNumber(Chamber.YawDegrees)}`);
        const LobesText = (Chamber.Lobes ?? []).map((Lobe) =>
            `{ centre_m = ${TomlVector(Lobe.CentreMetres)}, radii_m = ${TomlVector(Lobe.RadiiMetres)}, yaw_degrees = ${FormatNumber(Lobe.YawDegrees)} }`).join(", ");
        Lines.push(`lobes = [${LobesText}]`);
    }
    for (const Passage of Specification.Passages)
    {
        Lines.push("");
        Lines.push("[[passages]]");
        Lines.push(`name = ${TomlString(Passage.Name)}`);
        Lines.push(`category = ${TomlString(Passage.Category)}`);
        Lines.push(`from_chamber = ${TomlString(Passage.FromChamberName)}`);
        Lines.push(`to_chamber = ${TomlString(Passage.ToChamberName)}`);
        const WaypointsText = Passage.Waypoints.map((Waypoint) =>
            `{ position_m = ${TomlVector(Waypoint.PositionMetres)}, radius_m = ${FormatNumber(Waypoint.RadiusMetres)} }`).join(", ");
        Lines.push(`waypoints = [${WaypointsText}]`);
    }
    Lines.push("");
    return Lines.join("\n");
}
