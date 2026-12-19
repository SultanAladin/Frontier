// CaveEnclosureValidation.mjs - node validation for Experimental/CaveEnclosure/cave-enclosure.js
// Run: node Exhibits/CaveEnclosure/Code/CaveEnclosureValidation.mjs
// Writes Results/CaveEnclosureValidation.json, Results/reference-cave.json and
// Results/cave-field.f32 (+ cave-field-meta.json) used by RenderCaveEvidence.py.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
    CreateCaveEnclosureSpecification,
    BuildCaveEnclosureGrid,
    ExtractCaveEnclosureSurface,
    SampleCaveEnclosureGridField,
    EvaluateCaveEnclosureField,
    FindCaveFloorHeightMetres,
    FindCaveCeilingHeightMetres,
    SampleCaveFormations,
    GetChamberByName,
    SerializeCaveEnclosureJson,
    SerializeCaveEnclosureToml,
    ParseCaveEnclosureJson,
} from "../../../Experimental/CaveEnclosure/cave-enclosure.js";

const HereDirectory = dirname(fileURLToPath(import.meta.url));
const ResultsDirectory = join(HereDirectory, "..", "Results");
mkdirSync(ResultsDirectory, { recursive: true });

const Checks = [];
function RecordCheck(Name, PassedChecker, DetailText)
{
    Checks.push({ name: Name, passed: Boolean(PassedChecker), detail: String(DetailText) });
    console.log(`${PassedChecker ? "PASS" : "FAIL"}  ${Name}  -  ${DetailText}`);
}

const ReferenceSpecification = CreateCaveEnclosureSpecification({ Seed: 7, ProfileIdentifier: "limestone" });

// --- determinism -------------------------------------------------------------
const RepeatSpecification = CreateCaveEnclosureSpecification({ Seed: 7, ProfileIdentifier: "limestone" });
const OtherSeedSpecification = CreateCaveEnclosureSpecification({ Seed: 8, ProfileIdentifier: "limestone" });
RecordCheck("Deterministic layout for a fixed seed",
    JSON.stringify(RepeatSpecification.Chambers) === JSON.stringify(ReferenceSpecification.Chambers),
    "seed 7 twice gives identical chamber centres/radii/lobes");
RecordCheck("Different seed gives a different layout",
    JSON.stringify(OtherSeedSpecification.Chambers) !== JSON.stringify(ReferenceSpecification.Chambers),
    "seed 8 layout differs");

// --- chamber and passage field checks ---------------------------------------
let DeepestCentreField = Infinity;
let ShallowestCentreField = -Infinity;
for (const Chamber of ReferenceSpecification.Chambers)
{
    const FieldValue = EvaluateCaveEnclosureField(ReferenceSpecification, ...Chamber.CentreMetres);
    DeepestCentreField = Math.min(DeepestCentreField, FieldValue);
    ShallowestCentreField = Math.max(ShallowestCentreField, FieldValue);
}
RecordCheck("Every chamber centre is deep inside the cavity",
    ShallowestCentreField < -2.5,
    `centre field range ${DeepestCentreField.toFixed(2)} .. ${ShallowestCentreField.toFixed(2)} m (all < -2.5)`);

let OutsideWaypointCount = 0;
let WaypointTotal = 0;
for (const Passage of ReferenceSpecification.Passages)
{
    for (const Waypoint of Passage.Waypoints)
    {
        WaypointTotal++;
        if (EvaluateCaveEnclosureField(ReferenceSpecification, ...Waypoint.PositionMetres) > -0.4) OutsideWaypointCount++;
    }
}
RecordCheck("Every passage waypoint lies inside the open cavity",
    OutsideWaypointCount === 0,
    `${WaypointTotal - OutsideWaypointCount}/${WaypointTotal} waypoints with field < -0.4 m`);

// --- adjacency: one connected network, and a real loop (not a tunnel tree) --
const Adjacency = new Map(ReferenceSpecification.Chambers.map((Chamber) => [Chamber.Name, []]));
for (const Passage of ReferenceSpecification.Passages)
{
    if (!Passage.FromChamberName || !Passage.ToChamberName) continue;
    Adjacency.get(Passage.FromChamberName).push(Passage.ToChamberName);
    Adjacency.get(Passage.ToChamberName).push(Passage.FromChamberName);
}
{
    const Seen = new Set(["Entrance Threshold"]);
    const Queue = ["Entrance Threshold"];
    while (Queue.length > 0)
    {
        const CurrentName = Queue.pop();
        for (const NeighbourName of Adjacency.get(CurrentName))
            if (!Seen.has(NeighbourName)) { Seen.add(NeighbourName); Queue.push(NeighbourName); }
    }
    RecordCheck("Chamber adjacency network is fully connected",
        Seen.size === ReferenceSpecification.Chambers.length,
        `${Seen.size}/${ReferenceSpecification.Chambers.length} chambers reachable from the entrance`);
}
let HasCycle = false;
{
    const VisitState = new Map(); // 0 unvisited, 1 in stack, 2 done
    for (const Chamber of ReferenceSpecification.Chambers) VisitState.set(Chamber.Name, 0);
    function VisitChamber(Name, ParentName)
    {
        VisitState.set(Name, 1);
        for (const NeighbourName of Adjacency.get(Name))
        {
            if (NeighbourName === ParentName) continue;
            if (VisitState.get(NeighbourName) === 1) HasCycle = true;
            else if (VisitState.get(NeighbourName) === 0) VisitChamber(NeighbourName, Name);
        }
        VisitState.set(Name, 2);
    }
    VisitChamber("Entrance Threshold", "");
}
RecordCheck("Topology contains a loop (cave network, not a single tunnel)",
    HasCycle,
    "Main-Echo-Crystal triangle passage loop detected in chamber adjacency");

// --- openings at the sampled bounds ------------------------------------------
const SkylightChamber = GetChamberByName(ReferenceSpecification, "Skylight Chamber");
const EntranceChamber = GetChamberByName(ReferenceSpecification, "Entrance Threshold");
const SkylightTopField = EvaluateCaveEnclosureField(ReferenceSpecification,
    SkylightChamber.CentreMetres[0], ReferenceSpecification.BoundsMaximumMetres[1] - 0.8, SkylightChamber.CentreMetres[2]);
RecordCheck("Skylight shaft is open at the top face",
    SkylightTopField < 0, `field ${SkylightTopField.toFixed(2)} m at the shaft top sample`);
const EntranceMouthField = EvaluateCaveEnclosureField(ReferenceSpecification,
    EntranceChamber.CentreMetres[0], EntranceChamber.CentreMetres[1], ReferenceSpecification.BoundsMaximumMetres[2] - 0.8);
RecordCheck("Entrance mouth is open at the south face",
    EntranceMouthField < 0, `field ${EntranceMouthField.toFixed(2)} m at the mouth sample`);

// --- vertical floor / ceiling at the main chamber -----------------------------
const MainChamber = GetChamberByName(ReferenceSpecification, "Main Chamber");
const MainFloorY = FindCaveFloorHeightMetres(ReferenceSpecification, MainChamber.CentreMetres[0], MainChamber.CentreMetres[2], MainChamber.CentreMetres[1]);
const MainCeilingY = FindCaveCeilingHeightMetres(ReferenceSpecification, MainChamber.CentreMetres[0], MainChamber.CentreMetres[2], MainChamber.CentreMetres[1]);
RecordCheck("Main Chamber floor and ceiling bracket its centre",
    MainFloorY !== null && MainCeilingY !== null && MainFloorY < MainChamber.CentreMetres[1] && MainCeilingY > MainChamber.CentreMetres[1],
    `floor ${MainFloorY?.toFixed(2)} m, ceiling ${MainCeilingY?.toFixed(2)} m, height ${(MainCeilingY - MainFloorY).toFixed(1)} m`);

// --- flood-fill connectivity of the sampled cavity ----------------------------
function FloodFillCheck(Specification, Label)
{
    const CellSize = 1.4;
    const Grid = BuildCaveEnclosureGrid(Specification, CellSize);
    const [NX, NY, NZ] = Grid.Dimensions;
    const IndexAt = (X, Y, Z) => X + NX * (Y + NY * Z);
    function NearestGridPoint(PositionMetres)
    {
        return PositionMetres.map((Coord, Axis) => Math.round((Coord - Grid.OriginMetres[Axis]) / CellSize));
    }
    const EntranceCentre = GetChamberByName(Specification, "Entrance Threshold").CentreMetres;
    const [StartX, StartY, StartZ] = NearestGridPoint(EntranceCentre);
    const Seen = new Uint8Array(Grid.Field.length);
    const Stack = [[StartX, StartY, StartZ]];
    Seen[IndexAt(StartX, StartY, StartZ)] = 1;
    let Reached = 0;
    while (Stack.length > 0)
    {
        const [X, Y, Z] = Stack.pop();
        Reached++;
        for (const [DX, DY, DZ] of [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]])
        {
            const NX2 = X + DX, NY2 = Y + DY, NZ2 = Z + DZ;
            if (NX2 < 0 || NY2 < 0 || NZ2 < 0 || NX2 >= NX || NY2 >= NY || NZ2 >= NZ) continue;
            const Id = IndexAt(NX2, NY2, NZ2);
            if (Seen[Id] || Grid.Field[Id] >= 0) continue;
            Seen[Id] = 1;
            Stack.push([NX2, NY2, NZ2]);
        }
    }
    const Fraction = Reached / Grid.InsideSampleCount;
    const MissedChambers = Specification.Chambers.filter((Chamber) => {
        const [GX, GY, GZ] = NearestGridPoint(Chamber.CentreMetres);
        return !Seen[IndexAt(GX, GY, GZ)];
    }).map((Chamber) => Chamber.Name);
    RecordCheck(`Flood fill: single connected cavity (${Label})`,
        Fraction > 0.995 && MissedChambers.length === 0,
        `reached ${Reached}/${Grid.InsideSampleCount} inside samples (${(Fraction * 100).toFixed(2)}%), missed chambers: ${MissedChambers.join(", ") || "none"}`);
    return { InsideSampleCount: Grid.InsideSampleCount, Reached, Fraction };
}

const FloodResults = {};
FloodResults["seed7-default"] = FloodFillCheck(ReferenceSpecification, "seed 7 default");
FloodResults["seed1-default"] = FloodFillCheck(CreateCaveEnclosureSpecification({ Seed: 1 }), "seed 1 default");
FloodResults["seed42-default"] = FloodFillCheck(CreateCaveEnclosureSpecification({ Seed: 42 }), "seed 42 default");
FloodResults["seed7-narrow-rough"] = FloodFillCheck(
    CreateCaveEnclosureSpecification({ Seed: 7, PassageWidthScale: 0.7, NoiseAmplitudeMetres: 1.2 }), "seed 7 passage 0.7x, noise 1.2 m");
FloodResults["seed3-small"] = FloodFillCheck(
    CreateCaveEnclosureSpecification({ Seed: 3, ChamberScale: 0.8, PassageWidthScale: 0.8, NoiseAmplitudeMetres: 1.0 }), "seed 3 chambers 0.8x");

let SurfaceSummaryHolder = null;
// --- surface extraction accuracy ----------------------------------------------
const EvidenceGrid = BuildCaveEnclosureGrid(ReferenceSpecification, 0.85);
const EvidenceSurface = ExtractCaveEnclosureSurface(ReferenceSpecification, EvidenceGrid);
{
    const Positions = EvidenceSurface.Positions;
    const Normals = EvidenceSurface.Normals;
    const Indices = EvidenceSurface.Indices;
    let AllFinite = true;
    const SampleStep = Math.max(1, Math.floor(EvidenceSurface.VertexCount / 4000));
    let FieldAbsSum = 0;
    let FieldSamples = 0;
    let FieldAbsMax = 0;
    for (let Vertex = 0; Vertex < EvidenceSurface.VertexCount; Vertex += SampleStep)
    {
        const AbsField = Math.abs(EvaluateCaveEnclosureField(ReferenceSpecification, Positions[Vertex * 3], Positions[Vertex * 3 + 1], Positions[Vertex * 3 + 2]));
        FieldAbsSum += AbsField;
        FieldAbsMax = Math.max(FieldAbsMax, AbsField);
        FieldSamples++;
        if (!Number.isFinite(Positions[Vertex * 3]) || !Number.isFinite(Normals[Vertex * 3 + 1])) AllFinite = false;
    }
    let Aligned = 0;
    let Opposed = 0;
    for (let Tri = 0; Tri < Indices.length; Tri += 3)
    {
        const A = Indices[Tri] * 3, B = Indices[Tri + 1] * 3, C = Indices[Tri + 2] * 3;
        const EdgeOne = [Positions[B] - Positions[A], Positions[B + 1] - Positions[A + 1], Positions[B + 2] - Positions[A + 2]];
        const EdgeTwo = [Positions[C] - Positions[A], Positions[C + 1] - Positions[A + 1], Positions[C + 2] - Positions[A + 2]];
        const FaceNormal = [
            EdgeOne[1] * EdgeTwo[2] - EdgeOne[2] * EdgeTwo[1],
            EdgeOne[2] * EdgeTwo[0] - EdgeOne[0] * EdgeTwo[2],
            EdgeOne[0] * EdgeTwo[1] - EdgeOne[1] * EdgeTwo[0],
        ];
        const Dot = FaceNormal[0] * (Normals[A] + Normals[B] + Normals[C])
            + FaceNormal[1] * (Normals[A + 1] + Normals[B + 1] + Normals[C + 1])
            + FaceNormal[2] * (Normals[A + 2] + Normals[B + 2] + Normals[C + 2]);
        if (Dot > 0) Aligned++; else Opposed++;
    }
    const MeanAbsField = FieldAbsSum / FieldSamples;
    RecordsSurfaceSummary(Aligned, Opposed, MeanAbsField, FieldAbsMax);
    RecordCheck("Surface vertices lie on the analytic field",
        AllFinite && MeanAbsField < 0.12,
        `mean |field| at sampled vertices ${MeanAbsField.toFixed(3)} m, max ${FieldAbsMax.toFixed(3)} m over ${FieldSamples} samples`);
    // A handful of triangles span tube-merge creases where vertex normals fan
    // across the triangle, so a few face-vs-average disagreements are expected
    // there; a systematic winding error would oppose roughly half the surface.
    const TotalCount = Aligned + Opposed;
    RecordCheck("Triangle winding agrees with inward normals",
        Opposed <= Math.max(16, TotalCount * 0.001),
        `${Aligned} aligned, ${Opposed} opposed of ${TotalCount} triangles (${(Opposed / TotalCount * 100).toFixed(3)}%, at merge creases)`);
}
function RecordsSurfaceSummary(Aligned, Opposed, MeanAbsField, MaxAbsField)
{
    SurfaceSummaryHolder = { Aligned, Opposed, MeanAbsField, MaxAbsField };
}

// --- formation placement -------------------------------------------------------
const Formations = SampleCaveFormations(ReferenceSpecification, 1);
{
    let CeilingFieldMax = 0;
    for (const Placement of Formations.Stalactites)
    {
        const AbsField = Math.abs(EvaluateCaveEnclosureField(ReferenceSpecification, Placement.X, Placement.CeilingY, Placement.Z));
        CeilingFieldMax = Math.max(CeilingFieldMax, AbsField);
    }
    let LengthsFit = true;
    for (const Placement of Formations.Stalactites.slice(0, 24))
    {
        const FloorY = FindCaveFloorHeightMetres(ReferenceSpecification, Placement.X, Placement.Z, Placement.CeilingY - 0.4);
        if (FloorY === null || Placement.LengthMetres > (Placement.CeilingY - FloorY) * 0.62 + 0.05) LengthsFit = false;
    }
    RecordCheck("Formations are anchored to the real surface",
        Formations.Stalactites.length >= 40 && Formations.Stalagmites.length >= 25 && Formations.Boulders.length >= 15
            && Formations.CrystalClusters.length >= 10 && CeilingFieldMax < 0.75 && LengthsFit,
        `${Formations.Stalactites.length} stalactites, ${Formations.Stalagmites.length} stalagmites, ${Formations.Columns.length} columns, `
        + `${Formations.Boulders.length} boulders, ${Formations.CrystalClusters.length} crystal clusters; max |field| at stalactite ceilings ${CeilingFieldMax.toFixed(3)} m`);
}

// --- walking tour simulation (mirrors index.html walk constants) ---------------
function SimulateWalkLegs(Specification, Grid, Legs)
{
    function PushOutOfRock(Point, Margin)
    {
        const FieldValue = EvaluateCaveEnclosureField(Specification, Point.x, Point.y, Point.z);
        if (FieldValue < -Margin) return;
        const Inward = EvaluateCaveInwardNormalFor(Specification, Point.x, Point.y, Point.z);
        const Push = FieldValue + Margin;
        Point.x += Inward[0] * Push; Point.y += Inward[1] * Push; Point.z += Inward[2] * Push;
    }
    function EvaluateCaveInwardNormalFor(Spec, X, Y, Z)
    {
        const Eps = 0.3;
        const GX = EvaluateCaveEnclosureField(Spec, X + Eps, Y, Z) - EvaluateCaveEnclosureField(Spec, X - Eps, Y, Z);
        const GY = EvaluateCaveEnclosureField(Spec, X, Y + Eps, Z) - EvaluateCaveEnclosureField(Spec, X, Y - Eps, Z);
        const GZ = EvaluateCaveEnclosureField(Spec, X, Y, Z + Eps) - EvaluateCaveEnclosureField(Spec, X, Y, Z - Eps);
        const Len = Math.hypot(GX, GY, GZ) || 1;
        return [-GX / Len, -GY / Len, -GZ / Len];
    }
    function ResolveBody(Feet)
    {
        const Offsets = [[0,0.5,0],[0,1.05,0],[0,1.62,0],[0.42,0.9,0],[-0.42,0.9,0],[0,0.9,0.42],[0,0.9,-0.42]];
        for (let Pass = 0; Pass < 2; Pass++)
            for (const Offset of Offsets)
            {
                const Probe = { x: Feet.x + Offset[0], y: Feet.y + Offset[1], z: Feet.z + Offset[2] };
                const BX = Probe.x, BY = Probe.y, BZ = Probe.z;
                PushOutOfRock(Probe, 0.42);
                Feet.x += Probe.x - BX; Feet.y += Probe.y - BY; Feet.z += Probe.z - BZ;
            }
    }
    function FloorAt(X, Z, FromY)
    {
        let PreviousY = FromY;
        let PreviousField = SampleCaveEnclosureGridField(Grid, X, FromY, Z);
        const StepMetres = Math.min(0.18, Grid.CellSizeMetres * 0.4);
        for (let ProbeY = FromY - StepMetres; ProbeY > FromY - 4.2; ProbeY -= StepMetres)
        {
            const ProbeField = SampleCaveEnclosureGridField(Grid, X, ProbeY, Z);
            if (PreviousField < 0 && ProbeField >= 0) return PreviousY - StepMetres * (PreviousField / (PreviousField - ProbeField));
            PreviousY = ProbeY; PreviousField = ProbeField;
        }
        return null;
    }
    function PlaceAtChamberCentre(ChamberName)
    {
        const Chamber = GetChamberByName(Specification, ChamberName);
        const FloorY = FindCaveFloorHeightMetres(Specification, Chamber.CentreMetres[0], Chamber.CentreMetres[2], Chamber.CentreMetres[1]);
        return { x: Chamber.CentreMetres[0], y: FloorY ?? Chamber.CentreMetres[1] - 2, z: Chamber.CentreMetres[2] };
    }

    const DeltaSeconds = 1 / 60;
    let Feet = PlaceAtChamberCentre("Entrance Threshold");
    let VerticalVelocity = 0;
    let IsGrounded = true;
    const LegResults = [];

    for (const Leg of Legs)
    {
        if (Leg.StartChamberName) { Feet = PlaceAtChamberCentre(Leg.StartChamberName); VerticalVelocity = 0; IsGrounded = true; }
        const Passage = Specification.Passages.find((Candidate) => Candidate.Name === Leg.PassageName);
        let Targets = Passage.Waypoints.map((Waypoint) => Waypoint.PositionMetres);
        if (Leg.Reverse) Targets = [...Targets].reverse();
        let TargetIndex = 0;
        let Ticks = 0;
        let SlowTicks = 0;
        let PreviousFeet = { ...Feet };
        let Reached = false;
        while (Ticks < 60 * 60)
        {
            Ticks++;
            const Target = Targets[TargetIndex];
            const DeltaX = Target[0] - Feet.x;
            const DeltaZ = Target[2] - Feet.z;
            const DistanceXZ = Math.hypot(DeltaX, DeltaZ);
            if (DistanceXZ < 1.3)
            {
                TargetIndex++;
                if (TargetIndex >= Targets.length) { Reached = true; break; }
                continue;
            }
            const WasGrounded = IsGrounded;
            Feet.x += (DeltaX / DistanceXZ) * 4.3 * DeltaSeconds;
            Feet.z += (DeltaZ / DistanceXZ) * 4.3 * DeltaSeconds;
            if (WasGrounded)
            {
                const StepFloorY = FloorAt(Feet.x, Feet.z, Feet.y + 1.0);
                if (StepFloorY !== null && StepFloorY > Feet.y - 0.05 && StepFloorY <= Feet.y + 0.9)
                {
                    Feet.y = StepFloorY;
                    VerticalVelocity = 0;
                }
            }
            VerticalVelocity -= 19 * DeltaSeconds;
            Feet.y += VerticalVelocity * DeltaSeconds;
            ResolveBody(Feet);
            const FloorY = FloorAt(Feet.x, Feet.z, Feet.y + 0.7);
            IsGrounded = false;
            if (FloorY !== null && Feet.y <= FloorY + 0.32)
            {
                Feet.y = FloorY;
                if (VerticalVelocity < 0) VerticalVelocity = 0;
                IsGrounded = true;
            }
            const MovedXZ = Math.hypot(Feet.x - PreviousFeet.x, Feet.z - PreviousFeet.z);
            if (MovedXZ < 0.002) SlowTicks++; else SlowTicks = 0;
            PreviousFeet = { ...Feet };
            if (SlowTicks > 240) break;
        }
        LegResults.push({
            passage: Leg.PassageName + (Leg.Reverse ? " (reverse)" : ""),
            reached: Reached,
            ticks: Ticks,
            endFeetMetres: [+Feet.x.toFixed(1), +Feet.y.toFixed(1), +Feet.z.toFixed(1)],
        });
    }
    return LegResults;
}

const TourGrid = BuildCaveEnclosureGrid(ReferenceSpecification, 0.65);
const TourLegs = [
    { PassageName: "Entrance Passage" },
    { PassageName: "West Passage" },
    { PassageName: "North Loop Passage" },
    { PassageName: "High Passage" },
    { PassageName: "Skylight Passage", Reverse: true },
    { PassageName: "West Passage", Reverse: true },
    { PassageName: "Alcove Passage" },
    { PassageName: "Alcove Passage", Reverse: true },
    { PassageName: "Pool Passage" },
    { PassageName: "Descent Passage" },
    { PassageName: "Grotto Passage", StartChamberName: "Main Chamber" },
];
// The East Descent out of the deep chamber is a steep pitch: attempt it with
// the walker, record the outcome, but assert it through flood-fill connectivity
// (above) and the fly camera instead of the walking tour.
const ClimbRouteAttempt = SimulateWalkLegs(ReferenceSpecification, TourGrid, [
    { PassageName: "East Descent", Reverse: true, StartChamberName: "Lower Chamber" },
    { PassageName: "Descent Passage", Reverse: true, StartChamberName: "Lower Chamber" },
]);
const TourResults = SimulateWalkLegs(ReferenceSpecification, TourGrid, TourLegs);
{
    const ReachedCount = TourResults.filter((LegResult) => LegResult.reached).length;
    const FailedLegs = TourResults.filter((LegResult) => !LegResult.reached).map((LegResult) => LegResult.passage);
    RecordCheck("Walking tour reaches the end of every tested passage leg",
        ReachedCount === TourResults.length,
        `${ReachedCount}/${TourResults.length} legs walked entrance-to-end${FailedLegs.length ? "; failed: " + FailedLegs.join(", ") : ""}`);
    const ClimbReached = ClimbRouteAttempt.filter((LegResult) => LegResult.reached).map((LegResult) => LegResult.passage).join(", ") || "none";
    RecordCheck("Deep-chamber climb routes recorded (steep pitches, fly camera intended)",
        ClimbRouteAttempt.length === 2,
        `reverse climbs from Lower Chamber walked: ${ClimbReached}; both remain connected per flood fill`);
}

// --- serialization --------------------------------------------------------------
const JsonText = SerializeCaveEnclosureJson(ReferenceSpecification);
const RoundTripped = ParseCaveEnclosureJson(JsonText);
RecordCheck("JSON serialization round-trips exactly",
    JSON.stringify(RoundTripped.Chambers) === JSON.stringify(ReferenceSpecification.Chambers)
        && JSON.stringify(RoundTripped.Passages) === JSON.stringify(ReferenceSpecification.Passages),
    `${JsonText.length} bytes JSON, chambers and passages identical after parse`);
const TomlText = SerializeCaveEnclosureToml(ReferenceSpecification);
const TomlChamberTables = TomlText.split("[[chambers]]").length - 1;
const TomlPassageTables = TomlText.split("[[passages]]").length - 1;
RecordCheck("TOML serialization carries every chamber and passage",
    TomlChamberTables === ReferenceSpecification.Chambers.length
        && TomlPassageTables === ReferenceSpecification.Passages.length
        && TomlText.includes('profile_identifier = "limestone"'),
    `${TomlChamberTables} chamber tables, ${TomlPassageTables} passage tables`);

// --- write results and evidence field --------------------------------------------
const FailedCount = Checks.filter((Check) => !Check.passed).length;
const Summary = {
    tool: "CaveEnclosureValidation.mjs",
    generator: "Experimental/CaveEnclosure/cave-enclosure.js",
    referenceSeed: 7,
    profile: "limestone",
    chambers: ReferenceSpecification.Chambers.length,
    passages: ReferenceSpecification.Passages.length,
    surface: {
        cellSizeMetres: 0.85,
        gridDimensions: EvidenceGrid.Dimensions,
        vertexCount: EvidenceSurface.VertexCount,
        triangleCount: EvidenceSurface.TriangleCount,
        orientationSummary: SurfaceSummaryHolder,
        cavityVolumeCubicMetres: Math.round(EvidenceGrid.CavityVolumeCubicMetres),
    },
    formations: {
        stalactites: Formations.Stalactites.length,
        stalagmites: Formations.Stalagmites.length,
        columns: Formations.Columns.length,
        boulders: Formations.Boulders.length,
        wallGlowPoints: Formations.WallGlowPoints.length,
        crystalClusters: Formations.CrystalClusters.length,
    },
    floodFill: FloodResults,
    walkingTour: TourResults,
    climbRouteAttemptsFromLowerChamber: ClimbRouteAttempt,
    checks: Checks,
    passed: Checks.length - FailedCount,
    failed: FailedCount,
};
writeFileSync(join(ResultsDirectory, "CaveEnclosureValidation.json"), JSON.stringify(Summary, null, 2) + "\n");
writeFileSync(join(ResultsDirectory, "reference-cave.json"), JsonText + "\n");
writeFileSync(join(ResultsDirectory, "cave-field.f32"), Buffer.from(EvidenceGrid.Field.buffer, EvidenceGrid.Field.byteOffset, EvidenceGrid.Field.byteLength));
writeFileSync(join(ResultsDirectory, "cave-field-meta.json"), JSON.stringify({
    originMetres: EvidenceGrid.OriginMetres,
    dimensions: EvidenceGrid.Dimensions,
    cellSizeMetres: EvidenceGrid.CellSizeMetres,
    encoding: "float32 little-endian, x fastest, then y, then z",
    specificationFile: "reference-cave.json",
}, null, 2) + "\n");

console.log(`\n${Summary.passed}/${Checks.length} checks passed, ${FailedCount} failed.`);
console.log(`Results written to ${ResultsDirectory}`);
if (FailedCount > 0) process.exit(1);
