/*============================================================================================================================================
                                                          SEAFISHLIBRARYVALIDATION.MJS
============================================================================================================================================*/
// 🧩 Static validation for the procedural Sea Fish Library: builds every species, checks geometry, palette, pattern and matrix invariants,
//    and writes Results/SeaFishLibraryValidation.{json,md}. Run from the repository root:
//    node Exhibits/SeaFishLibrary/Code/SeaFishLibraryValidation.mjs
//    Rendering (shader compile, stills, motion frames) is produced by Code/CaptureSeaFishExhibit.mjs.

import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

import { FishSpecies, FindSpecies } from "../../../Experimental/SeaFishLibrary/src/FishSpecies.js";
import { RetrieveFishFacts } from "../../../Experimental/SeaFishLibrary/src/FishFacts.js";
import { BuildFishGeometry } from "../../../Experimental/SeaFishLibrary/src/FishGeometry.js";
import { NormalizeSpeciesSpecification, ClampSwimSettings } from "../../../Experimental/SeaFishLibrary/src/FishSchema.js";
import {
    BuildOrbitCamera,
    BuildRotationY,
    BuildPerspective,
    BuildLookAt,
    BuildTranslationScale,
    MultiplyMatrices,
    NormalizeVector,
} from "../../../Experimental/SeaFishLibrary/src/RenderMath.js";
import { EnvironmentPresets } from "../../../Experimental/SeaFishLibrary/src/FishRenderer.js";

const Here = path.dirname(fileURLToPath(import.meta.url));
const RepositoryRoot = path.resolve(Here, "..", "..", "..");
const ResultsDirectory = path.join(Here, "..", "Results");

fs.mkdirSync(ResultsDirectory, { recursive: true });

//------------------------------------------------------------------------------------------------------------------------
//                                                    STATIC CHECKS
//------------------------------------------------------------------------------------------------------------------------

const Checks = [];
const Failures = [];
const SpeciesRows = [];

function RecordCheck(Name, Passed, Detail)
{
    Checks.push({ Name, Passed: Boolean(Passed), Detail });
    if (!Passed) Failures.push(`${Name}: ${Detail}`);
}

function IsFiniteArray(Array)
{
    for (let Index = 0; Index < Array.length; Index++)
    {
        if (!Number.isFinite(Array[Index])) return false;
    }
    return true;
}

function UnitLengthStats(Normals)
{
    let Total = 0;
    let Minimum = Infinity;
    let Maximum = 0;
    for (let Index = 0; Index < Normals.length; Index += 3)
    {
        const Length = Math.hypot(Normals[Index], Normals[Index + 1], Normals[Index + 2]);
        Total++;
        Minimum = Math.min(Minimum, Length);
        Maximum = Math.max(Maximum, Length);
    }
    return { Count: Total, Minimum, Maximum };
}

const SeenIds = new Set();
const PaletteIndexPattern = ["FlankIndex", "MidIndex", "BellyIndex", "EdgeColour", "LineColour", "HaloColour", "OutlineColour", "PrimaryColour", "SecondaryColour", "SheenTint", "Iris", "Limbus", "Sclera", "Colour", "BandIndex", "SpotIndex", "TipIndex", "BaseIndex", "EdgeIndex", "RayIndex", "Iris", "Lim", "LureIndex", "GlowColour"];

let TotalVertices = 0;
let TotalTriangles = 0;
let MinimumTriangles = Infinity;
let MaximumTriangles = 0;
let SpeciesFailures = 0;

for (const Species of FishSpecies)
{
    const Problems = [];
    let Geometry = null;
    let Specification = null;
    let Row = { Id: Species.Id, Name: Species.Name, Section: Species.Section, Environment: Species.Environment, Seed: Species.Seed };

    if (SeenIds.has(Species.Id)) Problems.push("Duplicate species identifier");
    SeenIds.add(Species.Id);

    const Facts = RetrieveFishFacts(Species.Id);
    if (!Facts.Scientific || Facts.Scientific === "Procedural specimen") Problems.push("Missing biological facts entry");

    try
    {
        Specification = NormalizeSpeciesSpecification(Species);
    }
    catch (Error)
    {
        Problems.push("NormalizeSpeciesSpecification threw: " + Error.message);
    }

    if (Specification)
    {
        const Palette = Species.Palette || [];
        if (!Array.isArray(Palette) || Palette.length < 4) Problems.push("Palette has fewer than 4 colours");
        for (const Hex of Palette)
        {
            if (!/^#[0-9a-fA-F]{6}$/.test(Hex)) Problems.push(`Palette colour ${Hex} is not #rrggbb`);
        }
        const Pattern = Specification.Pattern;
        for (const Key of PaletteIndexPattern)
        {
            const Value = FindPatternValue(Pattern, Key);
            if (Value === undefined) continue;
            // 📝 -1 is the documented sentinel for an unused optional colour slot (for example a patch with no secondary colour).
            if (Value === -1) continue;
            if (!Number.isInteger(Value) || Value < 0 || Value >= Palette.length)
            {
                Problems.push(`Pattern.${Key} = ${Value} outside palette 0..${Palette.length - 1}`);
            }
        }
        for (const Bar of Pattern.Bar.Bars || [])
        {
            if (Bar.length >= 3 && (!Number.isInteger(Bar[2]) || Bar[2] < 0 || Bar[2] >= Palette.length))
            {
                Problems.push(`Bar colour index ${Bar[2]} outside palette`);
            }
            if (!Number.isFinite(Bar[0]) || Bar[0] < 0 || Bar[0] > 1) Problems.push(`Bar position ${Bar[0]} outside 0..1`);
            if (!Number.isFinite(Bar[1]) || Bar[1] <= 0) Problems.push(`Bar half-width ${Bar[1]} not positive`);
        }
        const Uniform = Specification.UniformProfile;
        for (const [GroupName, Group] of Object.entries(Uniform))
        {
            for (const [FieldName, Value] of Object.entries(Group))
            {
                const Flat = [];
                const Stack = [Value];
                while (Stack.length)
                {
                    const Current = Stack.pop();
                    if (Current && typeof Current.length === "number" && typeof Current !== "string") Stack.push(...Current);
                    else Flat.push(Number(Current));
                }
                if (!IsFiniteArray(Flat)) Problems.push(`UniformProfile.${GroupName}.${FieldName} contains non-finite values`);
            }
        }
        const Swim = ClampSwimSettings(Species);
        if (!Number.isFinite(Swim.Amplitude) || Swim.Amplitude < 0) Problems.push("Swim amplitude invalid");
        if (!EnvironmentPresets[Species.Environment || "DeepReef"]) Problems.push(`Unknown environment ${Species.Environment}`);
        if (!["Sharks", "Koi", "Tiger Fish", "Exotic"].includes(Species.Section)) Problems.push(`Unknown section ${Species.Section}`);
    }

    try
    {
        Geometry = BuildFishGeometry(Species, { Seed: Species.Seed });
    }
    catch (Error)
    {
        Problems.push("BuildFishGeometry threw: " + Error.stack || Error.message);
    }

    if (Geometry)
    {
        let BadPosition = 0;
        let BadNormal = 0;
        let BadTangent = 0;
        let BadUv = 0;
        let BadIndex = 0;
        let DegenerateTriangle = 0;
        let HighestPaletteLookup = 0;
        let UnitWorst = 0;
        let NormalMinimum = Infinity;
        let NormalMaximum = 0;

        for (const Part of Geometry.Parts)
        {
            if (!IsFiniteArray(Part.Positions)) BadPosition++;
            if (!IsFiniteArray(Part.Normals)) BadNormal++;
            if (!IsFiniteArray(Part.Tangents)) BadTangent++;
            if (!IsFiniteArray(Part.Uvs)) BadUv++;
            const VertexCount = Part.Positions.length / 3;
            if (Part.Indices.length % 3 !== 0) BadIndex += Part.Indices.length;
            for (let Index = 0; Index < Part.Indices.length; Index++)
            {
                const Vertex = Part.Indices[Index];
                if (!Number.isInteger(Vertex) || Vertex < 0 || Vertex >= VertexCount) BadIndex++;
            }
            if (Part.Parts.length !== VertexCount * 5) BadPosition++;
            if (Part.Styles.length !== VertexCount) BadTangent++;
            const Lengths = UnitLengthStats(Part.Normals);
            NormalMinimum = Math.min(NormalMinimum, Lengths.Minimum);
            NormalMaximum = Math.max(NormalMaximum, Lengths.Maximum);
            UnitWorst = Math.max(UnitWorst, Math.abs(Lengths.Minimum - 1), Math.abs(Lengths.Maximum - 1));
            for (let Index = 0; Index + 2 < Part.Indices.length; Index += 3)
            {
                const A = Part.Indices[Index] * 3;
                const B = Part.Indices[Index + 1] * 3;
                const C = Part.Indices[Index + 2] * 3;
                const Ux = Part.Positions[B] - Part.Positions[A];
                const Uy = Part.Positions[B + 1] - Part.Positions[A + 1];
                const Uz = Part.Positions[B + 2] - Part.Positions[A + 2];
                const Vx = Part.Positions[C] - Part.Positions[A];
                const Vy = Part.Positions[C + 1] - Part.Positions[A + 1];
                const Vz = Part.Positions[C + 2] - Part.Positions[A + 2];
                const Nx = Uy * Vz - Uz * Vy;
                const Ny = Uz * Vx - Ux * Vz;
                const Nz = Ux * Vy - Uy * Vx;
                const Area = 0.5 * Math.hypot(Nx, Ny, Nz);
                if (!Number.isFinite(Area) || Area <= 1e-12) DegenerateTriangle++;
            }
        }
        const Statistics = Geometry.Stats;
        Row.PartCount = Statistics.PartCount;
        Row.VertexCount = Statistics.VertexCount;
        Row.TriangleCount = Statistics.TriangleCount;
        Row.BoundsMinimum = Geometry.Bounds.Minimum;
        Row.BoundsMaximum = Geometry.Bounds.Maximum;
        Row.Size = Geometry.Size;
        Row.NormalRange = [NormalMinimum, NormalMaximum];
        Row.UnitNormalWorst = UnitWorst;
        Row.DegenerateTriangles = DegenerateTriangle;
        Row.PaletteCount = (Species.Palette || []).length;

        if (BadPosition) Problems.push(`Non-finite or malformed positions in ${BadPosition} parts`);
        if (BadNormal) Problems.push(`Non-finite normals in ${BadNormal} parts`);
        if (BadTangent) Problems.push(`Non-finite tangents in ${BadTangent} parts`);
        if (BadUv) Problems.push(`Non-finite uvs in ${BadUv} parts`);
        if (BadIndex) Problems.push(`${BadIndex} invalid indices`);
        if (UnitWorst > 0.02) Problems.push(`Normals deviate from unit length by ${UnitWorst.toFixed(4)}`);
        if (DegenerateTriangle > Statistics.TriangleCount * 0.02)
        {
            Problems.push(`${DegenerateTriangle} degenerate triangles exceed 2% of ${Statistics.TriangleCount}`);
        }
        if (!IsFiniteArray(Geometry.Bounds.Minimum) || !IsFiniteArray(Geometry.Bounds.Maximum)) Problems.push("Non-finite bounds");
        for (let Axis = 0; Axis < 3; Axis++)
        {
            if (!(Geometry.Bounds.Maximum[Axis] > Geometry.Bounds.Minimum[Axis])) Problems.push(`Degenerate bounds on axis ${Axis}`);
        }
        const Span = Math.max(...Geometry.Size);
        if (!Number.isFinite(Span) || Span <= 0.05 || Span >= 8) Problems.push(`Implausible bounds span ${Span}`);
        if (Statistics.TriangleCount < 6000 || Statistics.TriangleCount > 40000)
        {
            Problems.push(`Triangle count ${Statistics.TriangleCount} outside 6k..40k budget`);
        }
        if ((Species.Fins || []).length < 2) Problems.push("Fewer than two fin definitions");
        if (!Geometry.EyeAnchors || Geometry.EyeAnchors.length !== 2) Problems.push("Expected one eye anchor per side");
        for (const Anchor of Geometry.EyeAnchors || [])
        {
            if (!IsFiniteArray(Anchor.Centre) || !Number.isFinite(Anchor.Radius) || Anchor.Radius <= 0)
            {
                Problems.push("Eye anchor invalid");
            }
        }
    }

    if (Problems.length > 0)
    {
        SpeciesFailures++;
        RecordCheck(`Species ${Species.Id}`, false, Problems.join("; "));
    }
    Row.Problems = Problems;
    SpeciesRows.push(Row);
    TotalVertices += Row.VertexCount || 0;
    TotalTriangles += Row.TriangleCount || 0;
    MinimumTriangles = Math.min(MinimumTriangles, Row.TriangleCount || 0);
    MaximumTriangles = Math.max(MaximumTriangles, Row.TriangleCount || 0);
}

function FindPatternValue(Pattern, Key)
{
    // Breadth search through pattern groups for the first scalar field matching Key; arrays are skipped.
    const Stack = [Pattern];
    while (Stack.length)
    {
        const Current = Stack.pop();
        if (!Current || typeof Current !== "object") continue;
        for (const [Name, Value] of Object.entries(Current))
        {
            if (Name === Key && typeof Value === "number") return Value;
            if (Value && typeof Value === "object" && !Array.isArray(Value)) Stack.push(Value);
        }
    }
    return undefined;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                    CATALOGUE + DERIVATION CHECKS
//------------------------------------------------------------------------------------------------------------------------

RecordCheck("Species count is 36", FishSpecies.length === 36, `Found ${FishSpecies.length}`);
const Sections = [...new Set(FishSpecies.map((Species) => Species.Section))];
RecordCheck("Four biological sections", Sections.length === 4, Sections.join(", "));
RecordCheck("Unique identifiers", SeenIds.size === FishSpecies.length, `${SeenIds.size} unique of ${FishSpecies.length}`);
RecordCheck("All species geometry passed", SpeciesFailures === 0, `${SpeciesFailures} species with problems`);
RecordCheck("Total triangle budget under 700k", TotalTriangles < 700000, `${TotalTriangles} triangles`);

// Determinism: same seed produces identical statistics and bounds.
{
    const Species = FindSpecies("great-white-shark");
    const First = BuildFishGeometry(Species, { Seed: 3 });
    const Second = BuildFishGeometry(Species, { Seed: 3 });
    const Third = BuildFishGeometry(Species, { Seed: 9 });
    let Identical = First.Parts.length === Second.Parts.length && First.Stats.VertexCount === Second.Stats.VertexCount;
    for (let Part = 0; Identical && Part < First.Parts.length; Part++)
    {
        const A = First.Parts[Part];
        const B = Second.Parts[Part];
        for (let Index = 0; Index < A.Positions.length; Index++)
        {
            if (A.Positions[Index] !== B.Positions[Index])
            {
                Identical = false;
                break;
            }
        }
    }
    RecordCheck("Seed determinism (same seed identical)", Identical, "Bit-identical across repeated builds");
    const Delta = Math.abs(Third.Bounds.Maximum[2] - First.Bounds.Maximum[2]) + Math.abs(Third.Bounds.Maximum[1] - First.Bounds.Maximum[1]);
    RecordCheck("Seed variation produces different geometry", Delta > 1e-5, `Bounds delta ${Delta.toExponential(2)}`);
    // Seed variants also shift palette-derived colours and pattern placement while keeping the authored seed as the baseline.
    const Authored = NormalizeSpeciesSpecification(Species, Species.Seed);
    const Variant = NormalizeSpeciesSpecification(Species, 17);
    let PaletteDifference = 0;
    for (let Index = 0; Index < Authored.UniformProfile.Palette.length; Index++)
    {
        PaletteDifference += Math.abs(Authored.UniformProfile.Palette[Index] - Variant.UniformProfile.Palette[Index]);
    }
    RecordCheck("Seed variation shifts palette and pattern", PaletteDifference > 0.05 && Variant.Pattern.Patch.Seed !== Authored.Pattern.Patch.Seed,
        `Palette delta ${PaletteDifference.toFixed(3)}, patch seed ${Authored.Pattern.Patch.Seed} -> ${Variant.Pattern.Patch.Seed}`);
}

// Geometry scale consistency for a few extreme species.
{
    const Seahorse = BuildFishGeometry(FindSpecies("seahorse"), {});
    const TallDominant = Seahorse.Size[1] > Seahorse.Size[2];
    RecordCheck("Seahorse height dominates length", TallDominant, Seahorse.Size.map((Value) => Value.toFixed(2)).join(" x "));
    const Thresher = BuildFishGeometry(FindSpecies("thresher-shark"), {});
    const TailExtends = Thresher.Size[2] > 1.4;
    RecordCheck("Thresher tail extends bounds", TailExtends, `Length ${Thresher.Size[2].toFixed(2)}`);
}

// RenderMath sanity.
{
    const Identity = NormalizeVector([0, 0, 0]);
    RecordCheck("NormalizeVector falls back on zero", Identity.length === 3 && Identity.every((Value) => Number.isFinite(Value)), Identity.join(","));
    const Camera = BuildOrbitCamera(0.5, 0.2, 2.5, [0, 0, 0], (36 * Math.PI) / 180, 16 / 9);
    const Finite = IsFiniteArray(Camera.Eye) && IsFiniteArray(Camera.View) && IsFiniteArray(Camera.Projection) && IsFiniteArray(Camera.ViewProjection);
    RecordCheck("Orbit camera matrices finite", Finite, `Eye ${Camera.Eye.map((Value) => Value.toFixed(2)).join(", ")}`);
    const Rotation = BuildRotationY(Math.PI / 2);
    const Translation = BuildTranslationScale(2, [1, 2, 3]);
    const Composed = MultiplyMatrices(Rotation, Translation);
    const Orthogonal = Math.abs(Rotation[0]) < 1e-6 && Math.abs(Rotation[2] + 1) < 1e-6 && Math.abs(Rotation[8] - 1) < 1e-6 && Math.abs(Rotation[10]) < 1e-6;
    RecordCheck("Rotation and translation matrices compose", Orthogonal && IsFiniteArray(Composed), `Rotation[2] = ${Rotation[2].toFixed(3)}, Composed[12] = ${Composed[12].toFixed(2)}`);
    const Perspective = BuildPerspective((36 * Math.PI) / 180, 1.5, 0.05, 60);
    const LookAt = BuildLookAt([0, 0, 3], [0, 0, 0], [0, 1, 0]);
    RecordCheck("Perspective and look-at matrices finite", IsFiniteArray(Perspective) && IsFiniteArray(LookAt), "Both finite");
}

// Environment presets.
for (const [Name, Preset] of Object.entries(EnvironmentPresets))
{
    const HexFields = ["WaterTop", "WaterBottom", "WaterGlow", "RayColour", "KeyColour", "FillColour", "RimColour", "EnvironmentTop", "EnvironmentBottom"];
    const VectorFields = ["KeyDirection", "FillDirection", "RimDirection"];
    const HexValid = HexFields.every((Field) => /^#[0-9a-fA-F]{6}$/.test(Preset[Field] || ""));
    const VectorValid = VectorFields.every((Field) => Array.isArray(Preset[Field]) && Preset[Field].length === 3 && IsFiniteArray(Preset[Field]));
    const Valid = HexValid && VectorValid && Array.isArray(Preset.WaterParams) && IsFiniteArray(Preset.WaterParams);
    RecordCheck(`Environment preset ${Name}`, Valid, HexValid && VectorValid ? "All colour and light vectors finite" : `Hex ${HexValid}, vectors ${VectorValid}`);
}

RecordCheck("Every static check passed", Failures.length === 0, Failures.join("\n") || "No failures");

//------------------------------------------------------------------------------------------------------------------------
//                                                    REPORT OUTPUT
//------------------------------------------------------------------------------------------------------------------------

const SpeciesColumns = ["Id", "Name", "Section", "Environment", "Seed", "PartCount", "VertexCount", "TriangleCount", "PaletteCount", "UnitNormalWorst", "DegenerateTriangles", "Problems"];
function FormatCell(Value)
{
    if (Value === undefined || Value === null) return "-";
    if (typeof Value === "number") return Number.isInteger(Value) ? String(Value) : Value.toFixed(4);
    if (Array.isArray(Value)) return Value.map(FormatCell).join(" / ");
    return String(Value).replace(/\|/g, "\\|").replace(/\n/g, " ");
}

const MarkdownRows = SpeciesRows.map((Row) => "| " + SpeciesColumns.map((Column) => FormatCell(Row[Column])).join(" | ") + " |");
const Summary = {
    GeneratedAt: new Date().toISOString(),
    Node: process.version,
    Platform: process.platform + " " + process.arch,
    Species: FishSpecies.length,
    Sections,
    TotalVertices,
    TotalTriangles,
    MinimumTriangles,
    MaximumTriangles,
    Checks: Checks.length,
    FailedChecks: Failures.length,
    Failures,
    Checks_detail: Checks,
    Species: SpeciesRows,
};

const ReportJson = JSON.stringify(Summary, null, 2);
const ReportHash = crypto.createHash("sha256").update(ReportJson).digest("hex");
fs.writeFileSync(path.join(ResultsDirectory, "SeaFishLibraryValidation.json"), ReportJson);

const Markdown = [
    "# Sea Fish Library — validation report",
    "",
    `- Generated: ${Summary.GeneratedAt}`,
    `- Runtime: Node ${Summary.Node} on ${Summary.Platform}`,
    `- Species validated: ${FishSpecies.length} across ${Sections.length} sections (${Sections.join(", ")})`,
    `- Total vertices: ${TotalVertices}`,
    `- Total triangles: ${TotalTriangles} (per species ${MinimumTriangles} .. ${MaximumTriangles})`,
    `- Static checks: ${Checks.length} (${Failures.length} failed)`,
    "",
    "## Species measurements",
    "",
    "| " + SpeciesColumns.join(" | ") + " |",
    "| " + SpeciesColumns.map(() => "---").join(" | ") + " |",
    ...MarkdownRows,
    "",
    "## Static checks",
    "",
    "| Check | Passed | Detail |",
    "| --- | --- | --- |",
    ...Checks.map((Entry) => `| ${FormatCell(Entry.Name)} | ${Entry.Passed ? "yes" : "no"} | ${FormatCell(Entry.Detail)} |`),
    "",
    `Payload sha256: \`${ReportHash}\``,
    "",
].join("\n");
fs.writeFileSync(path.join(ResultsDirectory, "SeaFishLibraryValidation.md"), Markdown);

console.log(`Static validation: ${Checks.length - Failures.length}/${Checks.length} checks passed, ` +
    `${FishSpecies.length} species, ${TotalVertices} vertices, ${TotalTriangles} triangles.`);
if (Failures.length)
{
    console.error("Failures:\n" + Failures.join("\n"));
    process.exitCode = 1;
}
else
{
    console.log(`Reports written to ${path.relative(RepositoryRoot, ResultsDirectory)}`);
}

