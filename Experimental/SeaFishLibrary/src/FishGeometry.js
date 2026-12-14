/*============================================================================================================================================
                                                          FISHGEOMETRY.JS
============================================================================================================================================*/
// 🧩 Parametric fish anatomy construction: skinned body loft, ray-structured fins, eyeballs, teeth, barbels, rostrum, cephalofoil, spines and lure.

import {
    ClampRange,
    MixScalar,
    SmoothTransition,
    CompileProfileCurve,
    EvaluateProfileCurve,
    EvaluateKeyList,
    CreateSeededSequence,
    HashText,
} from "./ProfileCurves.js";

//------------------------------------------------------------------------------------------------------------------------
//                                                    PART CLASSIFICATION
//------------------------------------------------------------------------------------------------------------------------

export const PartKind = {
    Body: 0,
    Fin: 1,
    Eye: 2,
    Teeth: 3,
    Barbel: 4,
    Rostrum: 5,
    LureFilament: 6,
    Hammer: 7,
    Spikes: 8,
    GlowBulb: 9,
};

function Normalize3(Vector)
{
    const Magnitude = Math.hypot(Vector[0], Vector[1], Vector[2]);
    if (Magnitude < 1e-12) return [0, 1, 0];
    return [Vector[0] / Magnitude, Vector[1] / Magnitude, Vector[2] / Magnitude];
}

function Cross3(Left, Right)
{
    return [
        Left[1] * Right[2] - Left[2] * Right[1],
        Left[2] * Right[0] - Left[0] * Right[2],
        Left[0] * Right[1] - Left[1] * Right[0],
    ];
}

function Dot3(Left, Right)
{
    return Left[0] * Right[0] + Left[1] * Right[1] + Left[2] * Right[2];
}

function Subtract3(Left, Right)
{
    return [Left[0] - Right[0], Left[1] - Right[1], Left[2] - Right[2]];
}

function Add3(Left, Right)
{
    return [Left[0] + Right[0], Left[1] + Right[1], Left[2] + Right[2]];
}

function Scale3(Vector, Amount)
{
    return [Vector[0] * Amount, Vector[1] * Amount, Vector[2] * Amount];
}

//------------------------------------------------------------------------------------------------------------------------
//                                                    BODY SURFACE
//------------------------------------------------------------------------------------------------------------------------

export function PrepareSpeciesSurface(Species, Options = {})
{
    const Body = Species.Body;
    const DepthScale = Options.DepthScale ?? 1;
    const WidthScale = Options.WidthScale ?? 1;
    const HeightCurve = CompileProfileCurve(Body.HalfHeight.map((Entry) => [Entry[0], Entry[1] * DepthScale]));
    const WidthCurve = CompileProfileCurve(Body.HalfWidth.map((Entry) => [Entry[0], Entry[1] * WidthScale]));
    const SectionPower = Body.CrossSectionExponent ?? 2;

    const SpineY = Body.SpinePath ? CompileProfileCurve(Body.SpinePath.map((Entry) => [Entry[0], Entry[1]])) : null;
    const SpineZ = Body.SpinePath ? CompileProfileCurve(Body.SpinePath.map((Entry) => [Entry[0], Entry[2]])) : null;
    const YOffsetCurve = Body.SpineKeys ? CompileProfileCurve(Body.SpineKeys.map((Entry) => [Entry[0], Entry[1]])) : null;
    const ZOffsetCurve = Body.SpineKeys ? CompileProfileCurve(Body.SpineKeys.map((Entry) => [Entry[0], Entry[2] ?? 0])) : null;

    const RidgeSpec = Body.Ridges || null;
    const RidgeAngles = [];
    if (RidgeSpec)
    {
        if (Array.isArray(RidgeSpec.Angles))
        {
            for (const Angle of RidgeSpec.Angles) RidgeAngles.push(Angle);
        }
        else
        {
            const Count = RidgeSpec.Count ?? 3;
            for (let Index = 0; Index < Count; Index++) RidgeAngles.push(((Index + 0.5) / Count) * (RidgeSpec.Spread ?? 0.55) * Math.PI * 0.5);
        }
    }
    const RingSpec = Body.Rings || null;
    const ScuteSpec = RidgeSpec && RidgeSpec.ScuteSpacing ? RidgeSpec : null;

    function EvaluateSpine(Input)
    {
        const Clamped = ClampRange(0, 1, Input);
        if (SpineY)
        {
            return [0, EvaluateProfileCurve(SpineY, Clamped), EvaluateProfileCurve(SpineZ, Clamped)];
        }
        const Y = YOffsetCurve ? EvaluateProfileCurve(YOffsetCurve, Clamped) : 0;
        const ZOffset = ZOffsetCurve ? EvaluateProfileCurve(ZOffsetCurve, Clamped) : 0;
        return [0, Y, 0.5 - Clamped + ZOffset];
    }

    function EvaluateFrame(Input)
    {
        const Clamped = ClampRange(0, 1, Input);
        const Step = 0.002;
        const Back = EvaluateSpine(Math.max(0, Clamped - Step));
        const Forward = EvaluateSpine(Math.min(1, Clamped + Step));
        let TangentY = Forward[1] - Back[1];
        let TangentZ = Forward[2] - Back[2];
        const Magnitude = Math.hypot(TangentY, TangentZ) || 1;
        TangentY /= Magnitude;
        TangentZ /= Magnitude;
        return {
            Centre: EvaluateSpine(Clamped),
            Tangent: [0, TangentY, TangentZ],
            Dorsal: [0, -TangentZ, TangentY],
        };
    }

    function RidgeMultiplier(S, Theta)
    {
        let Multiplier = 1;
        if (RingSpec)
        {
            const Phase = S * (RingSpec.Count ?? 16) * Math.PI * 2;
            const Bump = Math.pow(0.5 + 0.5 * Math.cos(Phase), RingSpec.Sharpness ?? 0.6);
            const Fade = SmoothTransition(0.01, RingSpec.StartS ?? 0.08, S) * (1 - SmoothTransition(RingSpec.EndS ?? 0.92, 0.99, S));
            Multiplier *= 1 + (RingSpec.Strength ?? 0.05) * Fade * Bump;
        }
        if (RidgeSpec)
        {
            const Fade = SmoothTransition(0.02, RidgeSpec.StartS ?? 0.12, S) * (1 - SmoothTransition(RidgeSpec.EndS ?? 0.94, 0.995, S));
            if (Fade > 0)
            {
                const AbsTheta = Math.abs(Theta);
                let Bump = 0;
                const Spread = RidgeSpec.Width ?? 0.055;
                for (let Index = 0; Index < RidgeAngles.length; Index++)
                {
                    const Delta = (AbsTheta - Math.abs(RidgeAngles[Index])) / Spread;
                    Bump += Math.exp(-Delta * Delta);
                }
                if (ScuteSpec)
                {
                    const Phase = (S / ScuteSpec.ScuteSpacing) * Math.PI * 2;
                    Bump *= Math.pow(Math.max(0, Math.cos(Phase)), 3);
                }
                Multiplier *= 1 + (RidgeSpec.Strength ?? 0.06) * Fade * Bump;
            }
        }
        return Multiplier;
    }

    function HalfHeight(S)
    {
        return Math.max(0, EvaluateProfileCurve(HeightCurve, ClampRange(0, 1, S)));
    }

    function HalfWidth(S)
    {
        return Math.max(0, EvaluateProfileCurve(WidthCurve, ClampRange(0, 1, S)));
    }

    function EvaluatePoint(S, Theta)
    {
        const Clamped = ClampRange(0, 1, S);
        const Frame = EvaluateFrame(Clamped);
        const RawX = Math.sin(Theta);
        const RawY = Math.cos(Theta);
        const Exponent = 2 / SectionPower;
        const SectionX = Math.sign(RawX) * Math.pow(Math.abs(RawX), Exponent);
        const SectionY = Math.sign(RawY) * Math.pow(Math.abs(RawY), Exponent);
        const Ridge = RidgeMultiplier(Clamped, Theta);
        const Lateral = SectionX * HalfWidth(Clamped) * Ridge;
        const Vertical = SectionY * HalfHeight(Clamped) * Ridge;
        return [
            Frame.Centre[0] + Lateral,
            Frame.Centre[1] + Frame.Dorsal[1] * Vertical,
            Frame.Centre[2] + Frame.Dorsal[2] * Vertical,
        ];
    }

    function EvaluateNormal(S, Theta)
    {
        const Clamped = ClampRange(0, 1, S);
        const StepS = 0.0015;
        const StepT = 0.004;
        const LowS = EvaluatePoint(Math.max(0, Clamped - StepS), Theta);
        const HighS = EvaluatePoint(Math.min(1, Clamped + StepS), Theta);
        const LowT = EvaluatePoint(Clamped, Theta - StepT);
        const HighT = EvaluatePoint(Clamped, Theta + StepT);
        const AlongS = Subtract3(HighS, LowS);
        const AlongT = Subtract3(HighT, LowT);
        const Normal = Normalize3(Cross3(AlongS, AlongT));
        // 📝 The cross product can point inward on sections with negative local frame; align with the outward radial hint.
        const Centre = EvaluateFrame(Clamped).Centre;
        const Outward = Subtract3(EvaluatePoint(Clamped, Theta), Centre);
        return Dot3(Normal, Outward) < 0 ? Scale3(Normal, -1) : Normal;
    }

    function EvaluateTangent(S, Theta)
    {
        const Clamped = ClampRange(0, 1, S);
        const StepS = 0.002;
        const LowS = EvaluatePoint(Math.max(0, Clamped - StepS), Theta);
        const HighS = EvaluatePoint(Math.min(1, Clamped + StepS), Theta);
        return Normalize3(Subtract3(HighS, LowS));
    }

    function EvaluateAngularTangent(S, Theta)
    {
        const StepT = 0.004;
        return Normalize3(Subtract3(EvaluatePoint(S, Theta + StepT), EvaluatePoint(S, Theta - StepT)));
    }

    return {
        Species,
        HalfHeight,
        HalfWidth,
        EvaluateSpine,
        EvaluateFrame,
        EvaluatePoint,
        EvaluateNormal,
        EvaluateTangent,
        EvaluateAngularTangent,
    };
}

//------------------------------------------------------------------------------------------------------------------------
//                                                    MESH BUILDER
//------------------------------------------------------------------------------------------------------------------------

class PolygonSurfaceBuilder
{
    constructor()
    {
        this.Positions = [];
        this.Normals = [];
        this.Tangents = [];
        this.Uvs = [];
        this.Parts = [];
        this.Styles = [];
        this.Indices = [];
    }

    PushVertex(Position, Normal, Tangent, Uv, Kind, FlutterAmplitude = 0, FlutterPhase = 0, Side = 0, StyleIndex = 0, SwimS = 0.5)
    {
        const VertexIndex = this.Positions.length / 3;
        this.Positions.push(Position[0], Position[1], Position[2]);
        this.Normals.push(Normal[0], Normal[1], Normal[2]);
        this.Tangents.push(Tangent[0], Tangent[1], Tangent[2]);
        this.Uvs.push(Uv[0], Uv[1]);
        this.Parts.push(Kind, FlutterAmplitude, FlutterPhase, Side, SwimS);
        this.Styles.push(StyleIndex);
        return VertexIndex;
    }

    PushTriangle(A, B, C)
    {
        this.Indices.push(A, B, C);
    }

    Finalize(Name, PartKindName, Style)
    {
        const Positions = new Float32Array(this.Positions);
        const Bounds = { Minimum: [Infinity, Infinity, Infinity], Maximum: [-Infinity, -Infinity, -Infinity] };
        for (let Index = 0; Index < Positions.length; Index += 3)
        {
            for (let Axis = 0; Axis < 3; Axis++)
            {
                const Component = Positions[Index + Axis];
                if (Component < Bounds.Minimum[Axis]) Bounds.Minimum[Axis] = Component;
                if (Component > Bounds.Maximum[Axis]) Bounds.Maximum[Axis] = Component;
            }
        }
        return {
            Name,
            PartKind: PartKindName,
            Positions,
            Normals: new Float32Array(this.Normals),
            Tangents: new Float32Array(this.Tangents),
            Uvs: new Float32Array(this.Uvs),
            Parts: new Float32Array(this.Parts),
            Styles: new Float32Array(this.Styles),
            Indices: new Uint32Array(this.Indices),
            Bounds,
            Style: Style || null,
        };
    }
}

//------------------------------------------------------------------------------------------------------------------------
//                                                    PARAMETRIC GRID
//------------------------------------------------------------------------------------------------------------------------

// Build an (USteps x VSteps) quad grid with central-difference normals, optional closed V wrap and global winding correction.
function BuildParametricGrid(Builder, EvaluatePosition, USteps, VSteps, Options)
{
    const ClosedV = Options.ClosedV === true;
    const VCount = ClosedV ? VSteps : VSteps + 1;
    const Positions = new Array((USteps + 1) * VCount);
    const IndexOf = (I, J) => (ClosedV ? ((J % VCount) + VCount) % VCount : ClampRange(0, VSteps, J));
    const At = (I, J) => Positions[ClampRange(0, USteps, I) * VCount + IndexOf(I, J)];

    for (let I = 0; I <= USteps; I++)
    {
        for (let J = 0; J < VCount; J++)
        {
            Positions[I * VCount + J] = EvaluatePosition(I / USteps, J / VSteps);
        }
    }

    const ComputeDiff = (I, J) =>
    {
        const Centre = At(I, J);
        let AlongU = Subtract3(At(I + 1, J), At(I - 1, J));
        let AlongV = Subtract3(At(I, J + 1), At(I, J - 1));
        if (Math.hypot(AlongU[0], AlongU[1], AlongU[2]) < 1e-7) AlongU = Subtract3(At(I + 1, J), Centre);
        if (Math.hypot(AlongV[0], AlongV[1], AlongV[2]) < 1e-7) AlongV = Subtract3(At(I, J + 1), Centre);
        if (Math.hypot(AlongU[0], AlongU[1], AlongU[2]) < 1e-9) AlongU = Subtract3(Centre, At(I - 1, J));
        if (Math.hypot(AlongV[0], AlongV[1], AlongV[2]) < 1e-9) AlongV = Subtract3(Centre, At(I, J - 1));
        const LengthU = Math.hypot(AlongU[0], AlongU[1], AlongU[2]) || 1;
        const LengthV = Math.hypot(AlongV[0], AlongV[1], AlongV[2]) || 1;
        return { AlongU: Scale3(AlongU, 1 / LengthU), AlongV: Scale3(AlongV, 1 / LengthV) };
    };

    let FlipWinding = false;
    if (Options.OutwardHint)
    {
        const SampleI = Math.max(0, Math.min(USteps, Math.floor(USteps * 0.5)));
        const SampleJ = Math.floor(VCount * 0.25);
        const Diff = ComputeDiff(SampleI, SampleJ);
        const Normal = Normalize3(Cross3(Diff.AlongU, Diff.AlongV));
        const Position = At(SampleI, SampleJ);
        const Hint = Options.OutwardHint(SampleI / USteps, SampleJ / VSteps, Position);
        if (Dot3(Normal, Hint) < 0) FlipWinding = true;
    }

    const VertexGrid = new Int32Array((USteps + 1) * VCount);
    for (let I = 0; I <= USteps; I++)
    {
        for (let J = 0; J < VCount; J++)
        {
            const U = I / USteps;
            const V = J / VSteps;
            const Position = Positions[I * VCount + J];
            const Diff = ComputeDiff(I, J);
            let Normal = Normalize3(Cross3(Diff.AlongU, Diff.AlongV));
            if (FlipWinding) Normal = Scale3(Normal, -1);
            const Tangent = Options.TangentFrom === "U" ? Diff.AlongU : Diff.AlongV;
            const Meta = Options.VertexMeta(U, V, Position, Normal);
            const Uv = Meta.Uv ?? [U, V];
            const FlutterAmplitude = typeof Meta.FlutterAmplitude === "function" ? Meta.FlutterAmplitude(U, V) : (Meta.FlutterAmplitude ?? 0);
            const FlutterPhase = typeof Meta.FlutterPhase === "function" ? Meta.FlutterPhase(U, V) : (Meta.FlutterPhase ?? 0);
            const SwimS = typeof Meta.SwimS === "function" ? Meta.SwimS(U, V) : (Meta.SwimS ?? 0.5);
            VertexGrid[I * VCount + J] = Builder.PushVertex(
                Position,
                Normal,
                Tangent,
                Uv,
                Meta.Kind ?? PartKind.Fin,
                FlutterAmplitude,
                FlutterPhase,
                Meta.Side ?? 0,
                Meta.StyleIndex ?? 0,
                SwimS,
            );
        }
    }

    for (let I = 0; I < USteps; I++)
    {
        for (let J = 0; J < VSteps; J++)
        {
            const NextJ = (J + 1) % VCount;
            const A = VertexGrid[I * VCount + J];
            const B = VertexGrid[(I + 1) * VCount + J];
            const C = VertexGrid[I * VCount + NextJ];
            const D = VertexGrid[(I + 1) * VCount + NextJ];
            if (FlipWinding)
            {
                Builder.PushTriangle(A, C, B);
                Builder.PushTriangle(B, C, D);
            }
            else
            {
                Builder.PushTriangle(A, B, C);
                Builder.PushTriangle(B, D, C);
            }
        }
    }
}

//------------------------------------------------------------------------------------------------------------------------
//                                                    BODY PART
//------------------------------------------------------------------------------------------------------------------------

function BuildBodyPart(Surface, Species, Options)
{
    const Builder = new PolygonSurfaceBuilder();
    const Quality = Options.Quality ?? 1;
    const USteps = Math.max(24, Math.round((Options.BodySegments ?? Species.Quality?.BodySegments ?? 108) * Quality));
    const VSteps = Math.max(14, Math.round((Options.BodyRings ?? Species.Quality?.BodyRings ?? 44) * Quality));

    BuildParametricGrid(
        Builder,
        (U, V) => Surface.EvaluatePoint(U, -Math.PI + V * Math.PI * 2),
        USteps,
        VSteps,
        {
            ClosedV: true,
            TangentFrom: "U",
            OutwardHint: (U, V, Position) =>
            {
                const Frame = Surface.EvaluateFrame(U);
                const Radial = Subtract3(Position, Frame.Centre);
                return Radial[0] === 0 && Radial[1] === 0 && Radial[2] === 0 ? Frame.Dorsal : Radial;
            },
            VertexMeta: (U, V) => ({
                Uv: [U, -Math.PI + V * Math.PI * 2],
                Kind: PartKind.Body,
                SwimS: U,
            }),
        },
    );

    // Snout cap (s = 0): close the first ring with a small fan.
    const SnoutFrame = Surface.EvaluateFrame(0);
    const SnoutCentre = Surface.EvaluateSpine(0);
    const SnoutRim = [];
    for (let AngularIndex = 0; AngularIndex < VSteps; AngularIndex++)
    {
        const Theta = -Math.PI + (AngularIndex / VSteps) * Math.PI * 2;
        SnoutRim.push(Surface.EvaluatePoint(0, Theta));
    }
    const SnoutApex = Add3(SnoutCentre, Scale3(SnoutFrame.Tangent, -0.003));
    const SnoutNormal = Scale3(SnoutFrame.Tangent, -1);
    const SnoutIndex = Builder.PushVertex(SnoutApex, SnoutNormal, [0, 0, 1], [0, 0], PartKind.Body, 0, 0, 0, 0, 0);
    // 📝 Determine snout winding from the first rim triangle against the outward axis, keeping every face front-facing.
    const TestNormal = Cross3(Subtract3(SnoutRim[0], SnoutApex), Subtract3(SnoutRim[1], SnoutApex));
    const SnoutFlip = Dot3(TestNormal, SnoutNormal) < 0;
    for (let AngularIndex = 0; AngularIndex < VSteps; AngularIndex++)
    {
        const First = Surface.EvaluatePoint(0, -Math.PI + (AngularIndex / VSteps) * Math.PI * 2);
        const Second = Surface.EvaluatePoint(0, -Math.PI + ((AngularIndex + 1) / VSteps) * Math.PI * 2);
        const FirstIndex = Builder.PushVertex(First, Surface.EvaluateNormal(0, -Math.PI + (AngularIndex / VSteps) * Math.PI * 2), SnoutNormal, [0, 0], PartKind.Body, 0, 0, 0, 0, 0);
        const SecondIndex = Builder.PushVertex(Second, Surface.EvaluateNormal(0, -Math.PI + ((AngularIndex + 1) / VSteps) * Math.PI * 2), SnoutNormal, [0, 0], PartKind.Body, 0, 0, 0, 0, 0);
        if (SnoutFlip) Builder.PushTriangle(SnoutIndex, SecondIndex, FirstIndex);
        else Builder.PushTriangle(SnoutIndex, FirstIndex, SecondIndex);
    }

    // Tail cap (s = 1): flat fan behind the caudal peduncle.
    const TailFrame = Surface.EvaluateFrame(1);
    const TailCentre = Surface.EvaluateSpine(1);
    const TailApex = Add3(TailCentre, Scale3(TailFrame.Tangent, 0.0025));
    const TailIndex = Builder.PushVertex(TailApex, TailFrame.Tangent, [0, 0, -1], [1, Math.PI], PartKind.Body, 0, 0, 0, 0, 1);
    const TailRimA = Surface.EvaluatePoint(1, -Math.PI);
    const TailRimB = Surface.EvaluatePoint(1, -Math.PI + (Math.PI * 2) / VSteps);
    const TailTestNormal = Cross3(Subtract3(TailRimA, TailApex), Subtract3(TailRimB, TailApex));
    const TailFlip = Dot3(TailTestNormal, TailFrame.Tangent) < 0;
    for (let AngularIndex = 0; AngularIndex < VSteps; AngularIndex++)
    {
        const ThetaA = -Math.PI + (AngularIndex / VSteps) * Math.PI * 2;
        const ThetaB = -Math.PI + ((AngularIndex + 1) / VSteps) * Math.PI * 2;
        const FirstIndex = Builder.PushVertex(Surface.EvaluatePoint(1, ThetaA), Surface.EvaluateNormal(1, ThetaA), TailFrame.Tangent, [1, ThetaA], PartKind.Body, 0, 0, 0, 0, 1);
        const SecondIndex = Builder.PushVertex(Surface.EvaluatePoint(1, ThetaB), Surface.EvaluateNormal(1, ThetaB), TailFrame.Tangent, [1, ThetaB], PartKind.Body, 0, 0, 0, 0, 1);
        if (TailFlip) Builder.PushTriangle(TailIndex, SecondIndex, FirstIndex);
        else Builder.PushTriangle(TailIndex, FirstIndex, SecondIndex);
    }

    return Builder.Finalize("Body", "Body", null);
}

//------------------------------------------------------------------------------------------------------------------------
//                                                    FIN SHAPES
//------------------------------------------------------------------------------------------------------------------------

const ShapeLengthProfiles = {
    Lunate: (T) => 0.40 + 0.60 * Math.pow(Math.abs(T), 1.6),
    Forked: (T) => 0.44 + 0.56 * Math.pow(Math.abs(T), 1.2),
    Emarginate: (T) => 0.76 + 0.24 * Math.pow(Math.abs(T), 1.8),
    Truncate: (T) => 1.0 - 0.07 * T * T,
    Rounded: (T) => Math.sqrt(Math.max(0.18, 1.0 - 0.82 * T * T)),
    Fan: (T) => 1.0 - 0.1 * T * T,
    Heterocercal: (T) => (T > 0 ? 0.54 + 0.46 * Math.pow(T, 1.15) : 0.54 + 0.26 * Math.pow(-T, 1.35)),
    Pointed: (T) => 0.25 + 0.75 * Math.pow(Math.max(0, 1 - T * T), 0.7),
    Veil: (T) => 0.82 + 0.18 * Math.cos(T * Math.PI * 0.85) + 0.07 * Math.cos(T * Math.PI * 2.6),
    Clavus: (T) => 0.78 + 0.10 * Math.cos(T * Math.PI * 2.7) + 0.14 * Math.cos(T * Math.PI * 0.9),
    Diamond: (T) => 0.62 + 0.38 * Math.pow(Math.abs(T), 0.8),
    Spade: (T) => 0.72 + 0.28 * Math.pow(1 - Math.abs(T), 1.5),
    SharkTail: (T) => (T > 0 ? 0.5 + 0.5 * Math.pow(T, 1.15) : 0.5 + 0.3 * Math.pow(-T, 1.4)),
    LongForked: (T) => 0.4 + 0.6 * Math.pow(Math.abs(T), 1.22),
    Thresher: (T) => (T > 0 ? 0.24 + 0.76 * Math.pow(T, 1.05) : 0.26 + 0.1 * Math.pow(-T, 1.2)),
};

function SpikeShape(Input, Count, Sharpness)
{
    if (!Count || Count <= 0) return 1;
    // 📝 Asymmetric carrier: each spine rises quickly on its leading edge and falls slowly behind, so spines sweep backward like real fin rays.
    const Phase = ((Input * Count) % 1 + 1) % 1;
    const Carrier = Phase < 0.22 ? Math.sin((Phase / 0.22) * Math.PI * 0.5) : Math.pow(1 - (Phase - 0.22) / 0.78, 1.7);
    return Math.pow(Math.max(0, Carrier), Sharpness ?? 0.55);
}

const DefaultFinStyle = {
    BaseIndex: 5,
    TipIndex: 5,
    EdgeIndex: 3,
    Bands: 0,
    BandIndex: 1,
    BandAxis: 0,
    BandWidth: 0.35,
    Spots: 0,
    EdgeStrength: 0.0,
    RayLine: 0.22,
    Translucency: 0.22,
    FinPattern: 0,
    RayCount: 10,
};

function ResolveFinStyle(Species, Fin)
{
    const Resolved = Object.assign({}, DefaultFinStyle, Species.FinStyle || {});
    const Overrides = Fin.Style || {};
    for (const Key of Object.keys(Overrides))
    {
        if (Overrides[Key] !== undefined) Resolved[Key] = Overrides[Key];
    }
    // 📝 Friendly aliases keep species definitions readable: TintIndex overrides BaseIndex.
    if (Fin.TintIndex !== undefined && Overrides.BaseIndex === undefined) Resolved.BaseIndex = Fin.TintIndex;
    if (Fin.TipIndex !== undefined && Overrides.TipIndex === undefined) Resolved.TipIndex = Fin.TipIndex;
    if (Fin.EdgeIndex !== undefined && Overrides.EdgeIndex === undefined) Resolved.EdgeIndex = Fin.EdgeIndex;
    if (Fin.Bands !== undefined && Overrides.Bands === undefined) Resolved.Bands = Fin.Bands;
    if (Fin.BandIndex !== undefined && Overrides.BandIndex === undefined) Resolved.BandIndex = Fin.BandIndex;
    if (Fin.BandAxis !== undefined && Overrides.BandAxis === undefined) Resolved.BandAxis = Fin.BandAxis;
    if (Fin.BandWidth !== undefined && Overrides.BandWidth === undefined) Resolved.BandWidth = Fin.BandWidth;
    if (Fin.EdgeStrength !== undefined && Overrides.EdgeStrength === undefined) Resolved.EdgeStrength = Fin.EdgeStrength;
    if (Fin.RayLine !== undefined && Overrides.RayLine === undefined) Resolved.RayLine = Fin.RayLine;
    if (Fin.Translucency !== undefined && Overrides.Translucency === undefined) Resolved.Translucency = Fin.Translucency;
    if (Fin.FinPattern !== undefined && Overrides.FinPattern === undefined) Resolved.FinPattern = Fin.FinPattern;
    Resolved.RayCount = Fin.Style?.RayCount ?? Fin.RayCount ?? Species.FinStyle?.RayCount ?? 10;
    return Resolved;
}

function FinSeedScale(Sequence, Fin, VaryLength)
{
    if (!Sequence || Fin.SeedStable || !VaryLength) return 1;
    return 1 + Sequence.Symmetric(0.09);
}

//------------------------------------------------------------------------------------------------------------------------
//                                                    FIN BUILDER
//------------------------------------------------------------------------------------------------------------------------

function BuildFinPart(Surface, Species, Fin, FinIndex, Context, Options)
{
    const Builder = new PolygonSurfaceBuilder();
    const Style = ResolveFinStyle(Species, Fin);
    const Behaviour = Species.Behaviour || {};
    const Detail = (Options.FinDetail ?? Options.Quality ?? 1);
    const SeedSequence = Context.SeedSequence;
    const VaryLength = Context.VaryFinLength !== false;
    const SeedScale = FinSeedScale(SeedSequence, Fin, VaryLength);
    const RayCount = Fin.RayCount ?? 10;
    const DefaultFlutter = Behaviour.FinFlutter ?? 0.006;
    const FlutterAmplitude = (Fin.Flutter ?? DefaultFlutter) * (Options.SwimMotion === false ? 0 : 1);
    const FlutterWaves = Fin.FlutterWaves ?? 1.6;
    const FlutterPhase = FinIndex * 1.31 + (Options.SwimMotion === false ? 0 : 0.4);
    const StyleIndex = Context.FinStyles.length;
    Context.FinStyles.push(Style);
    const TangentFrom = "V";

    if (Fin.Type === "Dorsal" || Fin.Type === "Anal")
    {
        const StartS = Fin.StartS ?? 0.35;
        const EndS = Fin.EndS ?? 0.55;
        const RootTheta = Fin.RootTheta ?? (Fin.Type === "Anal" ? Math.PI : 0);
        const Height = (Fin.Height ?? 0.1) * SeedScale;
        const LengthProfile = Fin.LengthProfile || [[0, 0.75], [0.3, 1.0], [0.72, 0.6], [1, 0.08]];
        const Sweep = Fin.Sweep ?? 0.5;
        const SweepProfile = Fin.SweepProfile || null;
        const LateralLean = Fin.LateralLean ?? 0;
        const Overhang = Fin.SpineOverhang ?? 0;
        const SpineCount = Fin.SpineCount ?? Math.max(1, RayCount);
        const SpineSharpness = Fin.SpineSharpness ?? 0.55;
        const Sag = Fin.Sag ?? 0;
        const TipCurl = Fin.TipCurl ?? 0;
        const TipTaper = Fin.TipTaper ?? 1.35;
        const RootInset = Fin.RootInset ?? 0.008;
        const RootSteps = Math.max(10, Math.round((Fin.RootSteps ?? Math.min(72, Math.max(20, RayCount * 2))) * Detail));
        const RaySteps = Math.max(5, Math.round((Fin.RaySteps ?? 10) * Math.min(1.25, Detail)));
        const FlutterRadial = Fin.FlutterRadial ?? 0;

        const EvaluateRoot = (U) =>
        {
            const S = MixScalar(StartS, EndS, U);
            const Point = Surface.EvaluatePoint(S, RootTheta);
            const Normal = Surface.EvaluateNormal(S, RootTheta);
            const Back = Surface.EvaluateTangent(S, RootTheta);
            const Up = Normalize3(Subtract3(Normal, Scale3(Back, Dot3(Normal, Back))));
            return { Point: Subtract3(Point, Scale3(Up, RootInset)), Up, Back };
        };
        const EvaluateLength = (U) =>
        {
            const Shape = EvaluateKeyList(LengthProfile, U);
            const Spikes = Overhang > 0 ? SpikeShape(U, SpineCount, SpineSharpness) : 1;
            const Raw = Shape * (1 + Overhang * Spikes) - Sag * (1 - Spikes);
            return Math.max(0.002, Height * Raw);
        };

        BuildParametricGrid(
            Builder,
            (U, R) =>
            {
                const Root = EvaluateRoot(U);
                const Length = EvaluateLength(U);
                const SweepLocal = SweepProfile ? EvaluateKeyList(SweepProfile, U) : Sweep;
                const Rise = R * Length;
                const BackOffset = Math.pow(R, TipTaper) * Length * SweepLocal;
                const Lift = R * R * Length * TipCurl;
                const Lateral = (Math.sin(R * Math.PI * 0.9) * 0.25 + R * R) * Length * LateralLean;
                return [
                    Root.Point[0] + Root.Up[0] * Rise + Root.Back[0] * BackOffset + Root.Up[0] * Lift + Lateral,
                    Root.Point[1] + Root.Up[1] * Rise + Root.Back[1] * BackOffset + Root.Up[1] * Lift,
                    Root.Point[2] + Root.Up[2] * Rise + Root.Back[2] * BackOffset + Root.Up[2] * Lift,
                ];
            },
            RootSteps,
            RaySteps,
            {
                ClosedV: false,
                TangentFrom,
                VertexMeta: (U, R) => ({
                    Uv: [U, R],
                    Kind: PartKind.Fin,
                    StyleIndex,
                    SwimS: MixScalar(StartS, EndS, U),
                    FlutterAmplitude: FlutterAmplitude * Math.pow(R, 1.55),
                    FlutterPhase: FlutterPhase + U * FlutterWaves * Math.PI * 2 + R * (0.9 + FlutterRadial * Math.PI * 2),
                }),
            },
        );
    }
    else if (Fin.Type === "Pectoral" || Fin.Type === "Pelvic")
    {
        const PositionS = Fin.PositionS ?? 0.25;
        const RootSpan = Fin.Width ?? 0.09;
        const Span = (Fin.Span ?? 0.16) * SeedScale;
        const Sweep = Fin.Sweep ?? 0.55;
        const FanDelta = Fin.Fan ?? 0.4;
        const Droop = Fin.Droop ?? 0.2;
        const DroopSlope = Fin.DroopSlope ?? 0;
        const FlankAngle = Fin.FlankAngle ?? (Fin.Type === "Pelvic" ? 0.95 : 0.0);
        const LengthProfile = Fin.LengthProfile || [[0, 0.68], [0.3, 1.0], [0.72, 0.84], [1, 0.5]];
        const TipCurl = Fin.TipCurl ?? 0.12;
        const Overhang = Fin.SpineOverhang ?? 0;
        const SpineCount = Fin.SpineCount ?? Math.max(1, RayCount);
        const SpineSharpness = Fin.SpineSharpness ?? 0.8;
        const RootInset = Fin.RootInset ?? 0.006;
        const RootSteps = Math.max(10, Math.round((Fin.RootSteps ?? Math.min(64, Math.max(18, RayCount * 2))) * Detail));
        const RaySteps = Math.max(5, Math.round((Fin.RaySteps ?? 10) * Math.min(1.25, Detail)));
        const SideList = Fin.SingleSided ? [Fin.Side ?? 1] : [1, -1];
        const FlutterRadial = Fin.FlutterRadial ?? 0;

        for (const Side of SideList)
        {
            BuildParametricGrid(
                Builder,
                (U, R) =>
                {
                    const S = MixScalar(PositionS, PositionS + RootSpan, U);
                    const Theta = Side * (Math.PI * 0.5 + FlankAngle);
                    const Point = Surface.EvaluatePoint(S, Theta);
                    const Normal = Surface.EvaluateNormal(S, Theta);
                    const Back = Surface.EvaluateTangent(S, Theta);
                    const Frame = Surface.EvaluateFrame(S);
                    const Up = Frame.Dorsal;
                    const InsetPoint = Subtract3(Point, Scale3(Normal, RootInset));
                    const Shape = EvaluateKeyList(LengthProfile, U);
                    const Spikes = Overhang > 0 ? SpikeShape(U, SpineCount, SpineSharpness) : 1;
                    const Length = Math.max(0.002, Span * Shape * (1 + Overhang * Spikes));
                    const SweepLocal = Sweep + FanDelta * (U - 0.45);
                    const DownComponent = Droop + DroopSlope * (U - 0.5);
                    const Direction = Normalize3(Add3(Normal, Add3(Scale3(Back, SweepLocal), Scale3(Up, -DownComponent))));
                    const CurlVector = Normalize3(Subtract3(Back, Scale3(Direction, Dot3(Back, Direction))));
                    const Reach = R * Length;
                    const BackCurl = Math.pow(R, 1.75) * Length * TipCurl;
                    return Add3(InsetPoint, Add3(Scale3(Direction, Reach), Scale3(CurlVector, BackCurl)));
                },
                RootSteps,
                RaySteps,
                {
                    ClosedV: false,
                    TangentFrom,
                    VertexMeta: (U, R) => ({
                        Uv: [U, R],
                        Kind: PartKind.Fin,
                        StyleIndex,
                        Side,
                        SwimS: MixScalar(PositionS, PositionS + RootSpan, U),
                        FlutterAmplitude: FlutterAmplitude * Math.pow(R, 1.55),
                        FlutterPhase: FlutterPhase + U * FlutterWaves * Math.PI * 2 + R * (0.9 + FlutterRadial * Math.PI * 2),
                    }),
                },
            );
        }
    }
    else if (Fin.Type === "Caudal")
    {
        const ShapeName = Fin.Shape || "Forked";
        const ShapeFunction = ShapeLengthProfiles[ShapeName] || ShapeLengthProfiles.Forked;
        const Length = (Fin.Length ?? 0.22) * SeedScale;
        const Upper = Fin.Upper ?? 1.0;
        const Lower = Fin.Lower ?? 1.0;
        const FanDegrees = Fin.Fan ?? 44;
        const RootFraction = Fin.RootFraction ?? 0.9;
        const WaveAmplitude = Fin.Wave ?? 0;
        const WaveFrequency = Fin.WaveFrequency ?? 1.6;
        const WavePhase = Fin.WavePhase ?? 0;
        const Curl = Fin.Curl ?? 0;
        const SwimStretch = Fin.SwimStretch ?? 0.10;
        const RootShiftS = Fin.RootS ?? 1.0;
        const RootInset = Fin.RootInset ?? 0.008;
        const Taper = Fin.Taper ?? 1.0;
        const RootSteps = Math.max(12, Math.round((Fin.RootSteps ?? Math.min(80, Math.max(22, RayCount * 2))) * Detail));
        const RaySteps = Math.max(5, Math.round((Fin.RaySteps ?? 12) * Math.min(1.25, Detail)));

        BuildParametricGrid(
            Builder,
            (U, R) =>
            {
                const T = U * 2 - 1;
                const Frame = Surface.EvaluateFrame(ClampRange(0, 1, RootShiftS));
                const Centre = Frame.Centre;
                const Back = Frame.Tangent;
                const Up = Frame.Dorsal;
                const PeduncleHeight = Fin.RootHeight ?? (Surface.HalfHeight(ClampRange(0, 1, RootShiftS)) * RootFraction);
                const RootPoint = Add3(Centre, Add3(Scale3(Back, -RootInset), Scale3(Up, T * PeduncleHeight)));
                const Shape = ShapeFunction(T) * (T >= 0 ? Upper : Lower);
                const RayLength = Math.max(0.004, Length * Shape * Taper);
                const FanAngle = (T * FanDegrees * Math.PI) / 180;
                const Direction = Normalize3(Add3(Scale3(Back, Math.cos(FanAngle)), Scale3(Up, Math.sin(FanAngle))));
                const Reach = R * RayLength;
                const CurlBack = Math.pow(R, 1.8) * RayLength * Curl;
                const Wave = Math.sin(R * WaveFrequency * Math.PI * 2 + U * WavePhase * Math.PI * 2) * WaveAmplitude * Math.pow(R, 1.35) * RayLength;
                return [
                    RootPoint[0] + Direction[0] * Reach + Back[0] * CurlBack + Wave,
                    RootPoint[1] + Direction[1] * Reach + Back[1] * CurlBack,
                    RootPoint[2] + Direction[2] * Reach + Back[2] * CurlBack,
                ];
            },
            RootSteps,
            RaySteps,
            {
                ClosedV: false,
                TangentFrom,
                VertexMeta: (U, R) => ({
                    Uv: [U, R],
                    Kind: PartKind.Fin,
                    StyleIndex,
                    SwimS: ClampRange(0, 1, RootShiftS + R * (Fin.SwimStretch ?? 0.1)),
                    FlutterAmplitude: FlutterAmplitude * Math.pow(R, 1.5) * (0.55 + 0.45 * Math.abs(U * 2 - 1)),
                    FlutterPhase: FlutterPhase + U * FlutterWaves * Math.PI * 2 + R * 1.3,
                }),
            },
        );
        // 📝 Fin stretch during swimming is handled by the mesh flutter; the shader bends the whole fish laterally.
        void SwimStretch;
    }
    else
    {
        throw new Error(`Unsupported fin type '${Fin.Type}' on species '${Species.Id}'.`);
    }

    const Name = `${Fin.Type}Fin${FinIndex}`;
    return Builder.Finalize(Name, `${Fin.Type}Fin`, Style);
}

//------------------------------------------------------------------------------------------------------------------------
//                                                    EYES
//------------------------------------------------------------------------------------------------------------------------

function BuildEyePart(Surface, Species, Eye, Side, Context, Options, EyeAnchors)
{
    const Builder = new PolygonSurfaceBuilder();
    const Detail = Options.Quality ?? 1;
    const Radius = Eye.Radius ?? 0.022;
    let AnchorPosition;
    let AnchorNormal;
    if (Eye.Placement === "HammerHead" && Context.HammerAnchors)
    {
        const Anchor = Context.HammerAnchors[Side > 0 ? 1 : 0];
        AnchorPosition = Anchor.Position;
        AnchorNormal = Anchor.Normal;
    }
    else
    {
        const S = Eye.S ?? 0.085;
        const Theta = (Eye.Theta ?? 1.05) * Side;
        AnchorPosition = Surface.EvaluatePoint(S, Theta);
        const Normal = Surface.EvaluateNormal(S, Theta);
        const Forward = Scale3(Surface.EvaluateTangent(S, Theta), -1);
        AnchorNormal = Normalize3(Add3(Normal, Scale3(Forward, Eye.ForwardTilt ?? 0.25)));
    }
    const Socket = Eye.Socket ?? 0.52;
    const Centre = Add3(AnchorPosition, Scale3(AnchorNormal, -Radius * Socket));
    const Gaze = Normalize3(AnchorNormal);
    if (EyeAnchors)
    {
        // 📝 Anchor the iris/pupil orientation to the outward socket direction so the painted eye matches the eyeball translation.
        EyeAnchors.push({ Centre: Centre.slice(), Axis: Gaze.slice(), Radius, Side });
    }
    const UpReference = Math.abs(Gaze[1]) > 0.92 ? [0, 0, 1] : [0, 1, 0];
    const Right = Normalize3(Cross3(UpReference, Gaze));
    const Up = Normalize3(Cross3(Gaze, Right));
    const AzimuthSteps = Math.max(12, Math.round(22 * Detail));
    const ElevationSteps = Math.max(8, Math.round(14 * Detail));

    BuildParametricGrid(
        Builder,
        (U, V) =>
        {
            const Azimuth = U * Math.PI * 2;
            const Elevation = (V - 0.5) * Math.PI;
            const CosElevation = Math.cos(Elevation);
            const Direction = Add3(
                Add3(Scale3(Gaze, CosElevation * Math.cos(Azimuth)), Scale3(Right, CosElevation * Math.sin(Azimuth))),
                Scale3(Up, Math.sin(Elevation)),
            );
            return Add3(Centre, Scale3(Direction, Radius));
        },
        AzimuthSteps,
        ElevationSteps,
        {
            ClosedV: true,
            TangentFrom: "U",
            OutwardHint: (U, V, Position) => Subtract3(Position, Centre),
            VertexMeta: (U, V) => ({
                Uv: [U, V],
                Kind: PartKind.Eye,
                Side,
                SwimS: 0.07,
                FlutterAmplitude: 0,
            }),
        },
    );
    return Builder.Finalize(Side > 0 ? "Eye.R" : "Eye.L", "Eye", null);
}

//------------------------------------------------------------------------------------------------------------------------
//                                                    TEETH
//------------------------------------------------------------------------------------------------------------------------

function PushCone(Builder, BaseCentre, Axis, Reference, Length, Radius, Sides, Kind, Side = 0, SwimS = 0.5)
{
    const AxisNormal = Normalize3(Axis);
    const TangentA = Normalize3(Cross3(AxisNormal, Math.abs(Dot3(AxisNormal, Reference)) > 0.95 ? [0, 0, 1] : Reference));
    const TangentB = Normalize3(Cross3(AxisNormal, TangentA));
    const Tip = Add3(BaseCentre, Scale3(AxisNormal, Length));
    const RingIndices = [];
    const RingPositions = [];
    for (let Index = 0; Index < Sides; Index++)
    {
        const Angle = (Index / Sides) * Math.PI * 2;
        const Offset = Add3(Scale3(TangentA, Math.cos(Angle) * Radius), Scale3(TangentB, Math.sin(Angle) * Radius));
        RingPositions.push(Add3(BaseCentre, Offset));
    }
    for (let Index = 0; Index < Sides; Index++)
    {
        const Current = RingPositions[Index];
        const Next = RingPositions[(Index + 1) % Sides];
        const MidAngle = ((Index + 0.5) / Sides) * Math.PI * 2;
        const Outward = Normalize3(Add3(Scale3(TangentA, Math.cos(MidAngle)), Add3(Scale3(TangentB, Math.sin(MidAngle)), Scale3(AxisNormal, Radius / Math.max(Length, 1e-4)))));
        const Tangent = Normalize3(Subtract3(Next, Current));
        const Normal = Normalize3(Add3(Outward, Scale3(AxisNormal, 0.25)));
        const BaseIndex = Builder.PushVertex(Current, Normal, Tangent, [0, Index / Sides], Kind, 0, 0, Side, 0, SwimS);
        const NextIndex = Builder.PushVertex(Next, Normal, Tangent, [0, (Index + 1) / Sides], Kind, 0, 0, Side, 0, SwimS);
        const TipIndex = Builder.PushVertex(Tip, Normalize3(Add3(Outward, AxisNormal)), Tangent, [1, (Index + 0.5) / Sides], Kind, 0, 0, Side, 0, SwimS);
        // 📝 Check the triangle against the radial outward vector so both cone bases and caps wind consistently.
        const FaceNormal = Cross3(Subtract3(Next, Current), Subtract3(Tip, Current));
        if (Dot3(FaceNormal, Outward) >= 0) Builder.PushTriangle(BaseIndex, NextIndex, TipIndex);
        else Builder.PushTriangle(BaseIndex, TipIndex, NextIndex);
    }
    void RingIndices;
}

function BuildTeethPart(Surface, Species, Teeth, Options)
{
    const Builder = new PolygonSurfaceBuilder();
    const Arc = Teeth.Arc ?? 0.55;
    const Rows = Teeth.Rows ?? 1;
    const PerRow = Teeth.PerRow ?? 8;
    const Length = Teeth.Length ?? 0.014;
    const Width = Teeth.Width ?? 0.008;
    const RowSpacing = Teeth.RowSpacing ?? 0.012;
    const Tilt = Teeth.Tilt ?? 0.35;
    const StartS = Teeth.S ?? 0.075;
    const MouthCentre = Teeth.MouthTheta ?? Math.PI;
    const Sides = Teeth.Sides ?? 5;

    for (let Row = 0; Row < Rows; Row++)
    {
        const S = StartS + Row * RowSpacing;
        const RowScale = 1 - Row * 0.12;
        for (let Tooth = 0; Tooth < PerRow; Tooth++)
        {
            const Fraction = PerRow === 1 ? 0.5 : Tooth / (PerRow - 1);
            const Theta = MouthCentre + (Fraction - 0.5) * 2 * Arc;
            const Point = Surface.EvaluatePoint(S, Theta);
            const Normal = Surface.EvaluateNormal(S, Theta);
            const Tangent = Surface.EvaluateTangent(S, Theta);
            const Angular = Surface.EvaluateAngularTangent(S, Theta);
            const Inset = Length * 0.62;
            const BaseCentre = Subtract3(Point, Scale3(Normal, Inset));
            const Forward = Scale3(Tangent, -Tilt);
            const Axis = Normalize3(Add3(Scale3(Normal, 0.62), Forward));
            const Flatten = Teeth.Shape === "Blade" ? 0.55 : (Teeth.Shape === "Beak" ? 1.2 : 0.9);
            const Ref = Normalize3(Add3(Angular, Scale3(Tangent, 0.2)));
            PushCone(Builder, BaseCentre, Axis, Ref, Length * RowScale, (Width * 0.5) * RowScale * Flatten, Sides, PartKind.Teeth, 0, S);
        }
    }
    return Builder.Finalize("Teeth", "Teeth", { DoubleSided: false });
}

//------------------------------------------------------------------------------------------------------------------------
//                                                    BARBELS AND TUBES
//------------------------------------------------------------------------------------------------------------------------

function BuildTube(Builder, EvaluateCentre, EvaluateRadius, USteps, AroundSteps, Kind, MetaOptions = {})
{
    const UpReference = MetaOptions.UpReference || [0, 1, 0];
    const Frames = [];
    for (let Index = 0; Index <= USteps; Index++)
    {
        const T = Index / USteps;
        const Centre = EvaluateCentre(T);
        const Low = EvaluateCentre(Math.max(0, T - 0.01));
        const High = EvaluateCentre(Math.min(1, T + 0.01));
        const Axis = Normalize3(Subtract3(High, Low));
        const Reference = Math.abs(Dot3(Axis, UpReference)) > 0.94 ? [1, 0, 0] : UpReference;
        const Right = Normalize3(Cross3(Reference, Axis));
        const Up = Normalize3(Cross3(Axis, Right));
        Frames.push({ Centre, Axis, Right, Up, Radius: Math.max(0.0003, EvaluateRadius(T)), T });
    }
    const SampleAt = (U, V) =>
    {
        const Index = ClampRange(0, USteps, Math.round(U * USteps));
        const Frame = Frames[Index];
        const Angle = V * Math.PI * 2;
        return Add3(Frame.Centre, Add3(Scale3(Frame.Right, Math.cos(Angle) * Frame.Radius), Scale3(Frame.Up, Math.sin(Angle) * Frame.Radius)));
    };
    BuildParametricGrid(
        Builder,
        SampleAt,
        USteps,
        AroundSteps,
        {
            ClosedV: true,
            TangentFrom: "U",
            OutwardHint: (U, V, Position) =>
            {
                const Index = ClampRange(0, USteps, Math.round(U * USteps));
                return Subtract3(Position, Frames[Index].Centre);
            },
            VertexMeta: (U, V) => ({
                Uv: [U, V],
                Kind: MetaOptions.Kind ?? Kind,
                Side: MetaOptions.Side ?? 0,
                FlutterAmplitude: typeof MetaOptions.FlutterAmplitude === "function" ? MetaOptions.FlutterAmplitude(U) : (MetaOptions.FlutterAmplitude ?? 0),
                FlutterPhase: typeof MetaOptions.FlutterPhase === "function" ? MetaOptions.FlutterPhase(U) : (MetaOptions.FlutterPhase ?? 0),
                SwimS: typeof MetaOptions.SwimS === "function" ? MetaOptions.SwimS(U) : (MetaOptions.SwimS ?? 0.5),
            }),
        },
    );
}

function BuildBarbelPart(Surface, Species, Barbels, Options)
{
    const Builder = new PolygonSurfaceBuilder();
    const Around = Math.max(5, Math.round(7 * (Options.Quality ?? 1)));
    const Steps = Math.max(6, Math.round(12 * (Options.Quality ?? 1)));
    const Sway = Surface.Species.Behaviour?.BarbelSway ?? 0.012;

    Barbels.forEach((Barbel, BarbelIndex) =>
    {
        const Sides = Barbel.Sides ?? 2;
        const SideList = Sides >= 2 ? [1, -1] : [1];
        for (const Side of SideList)
        {
            const S = Barbel.S ?? 0.05;
            const Theta = Sides >= 2 ? (Barbel.Theta ?? 1.0) * Side : (Barbel.Theta ?? Math.PI * 0.82);
            const Point = Surface.EvaluatePoint(S, Theta);
            const Normal = Surface.EvaluateNormal(S, Theta);
            const Tangent = Surface.EvaluateTangent(S, Theta);
            const Forward = Scale3(Tangent, -1);
            const Length = Barbel.Length ?? 0.1;
            const Root = Subtract3(Point, Scale3(Normal, 0.004));
            const Outward = Barbel.Outward ?? 0.6;
            const ForwardLean = Barbel.Forward ?? 0.9;
            const Droop = Barbel.Droop ?? 0.35;
            const SwayAmp = (Barbel.Sway ?? 1) * Sway;
            const SeedSway = (BarbelIndex % 2 === 0 ? 1 : -1) * (Side > 0 ? 1 : -1);
            const Initial = Normalize3(Add3(Scale3(Normal, Outward), Add3(Scale3(Forward, ForwardLean), [0, -Droop * 0.35, 0])));
            const EvaluateCentre = (T) => [
                Root[0] + Initial[0] * T * Length + SeedSway * Math.sin(T * Math.PI * 0.9) * SwayAmp * T,
                Root[1] + Initial[1] * T * Length - Droop * T * T * Length,
                Root[2] + Initial[2] * T * Length + Math.sin(T * Math.PI * 1.2 + BarbelIndex) * SwayAmp * T * 0.4,
            ];
            const Radius = Barbel.Radius ?? 0.007;
            BuildTube(
                Builder,
                EvaluateCentre,
                (T) => Radius * (1 - 0.86 * T) + 0.0004,
                Steps,
                Around,
                PartKind.Barbel,
                {
                    Side,
                    SwimS: (T) => ClampRange(0, 1, S + T * 0.02),
                    FlutterAmplitude: (T) => SwayAmp * 1.8 * T,
                    FlutterPhase: (T) => T * 3.6 + BarbelIndex * 1.7 + (Side > 0 ? 0 : 1.1),
                },
            );
        }
    });
    return Builder.Finalize("Barbels", "Barbel", null);
}

//------------------------------------------------------------------------------------------------------------------------
//                                                    ROSTRUM
//------------------------------------------------------------------------------------------------------------------------

const RostrumShapes = {
    Sword: {
        Width: [[0, 1.0], [0.35, 0.72], [0.75, 0.30], [1, 0.03]],
        Thickness: [[0, 0.95], [0.35, 0.70], [0.75, 0.30], [1, 0.03]],
        Exponent: 2.0,
    },
    Saw: {
        Width: [[0, 0.82], [0.2, 1.0], [0.75, 0.95], [0.93, 0.62], [1, 0.05]],
        Thickness: [[0, 1.0], [0.5, 0.8], [0.93, 0.55], [1, 0.08]],
        Exponent: 3.6,
    },
    Paddle: {
        Width: [[0, 0.30], [0.3, 0.45], [0.62, 0.95], [0.84, 1.0], [0.95, 0.7], [1, 0.06]],
        Thickness: [[0, 0.7], [0.5, 0.55], [0.9, 0.35], [1, 0.05]],
        Exponent: 3.0,
    },
    Spear: {
        Width: [[0, 1.0], [0.5, 0.62], [1, 0.04]],
        Thickness: [[0, 0.9], [0.5, 0.55], [1, 0.04]],
        Exponent: 2.2,
    },
};

function BuildRostrumPart(Surface, Species, Rostrum, Options)
{
    const Builder = new PolygonSurfaceBuilder();
    const Shape = RostrumShapes[Rostrum.Shape] || RostrumShapes.Sword;
    const WidthCurve = CompileProfileCurve(Shape.Width);
    const ThicknessCurve = CompileProfileCurve(Shape.Thickness);
    const Length = Rostrum.Length ?? 0.3;
    const HalfWidth = Rostrum.Width ?? 0.022;
    const HalfThickness = Rostrum.Thickness ?? 0.02;
    const Exponent = Rostrum.Exponent ?? Shape.Exponent;
    const Detail = Options.Quality ?? 1;
    const USteps = Math.max(10, Math.round(26 * Detail));
    const AroundSteps = Math.max(8, Math.round(18 * Detail));
    const Frame = Surface.EvaluateFrame(0);
    const Forward = Scale3(Frame.Tangent, -1);
    const Up = Frame.Dorsal;
    const Root = Add3(Surface.EvaluateSpine(0), Scale3(Frame.Tangent, Rostrum.RootInset ?? 0.015));
    const CurveLift = Rostrum.Curve ?? 0;

    const AxisPoint = (T) => Add3(Root, Add3(Scale3(Forward, T * Length), Scale3(Up, CurveLift * Length * Math.sin(T * Math.PI * 0.5) * 0.5)));
    const SectionPoint = (T, V) =>
    {
        const Angle = V * Math.PI * 2;
        const RawX = Math.cos(Angle);
        const RawY = Math.sin(Angle);
        const Power = 2 / Exponent;
        const HalfC = Math.max(0.0002, EvaluateProfileCurve(WidthCurve, T) * HalfWidth);
        const HalfT = Math.max(0.0002, EvaluateProfileCurve(ThicknessCurve, T) * HalfThickness);
        const OffsetX = Math.sign(RawX) * Math.pow(Math.abs(RawX), Power) * HalfC;
        const OffsetY = Math.sign(RawY) * Math.pow(Math.abs(RawY), Power) * HalfT;
        return Add3(AxisPoint(T), Add3([OffsetX, 0, 0], Scale3(Up, OffsetY)));
    };

    BuildParametricGrid(
        Builder,
        SectionPoint,
        USteps,
        AroundSteps,
        {
            ClosedV: true,
            TangentFrom: "V",
            OutwardHint: (U, V, Position) => Subtract3(Position, AxisPoint(U)),
            VertexMeta: (U, V) => ({ Uv: [U, V], Kind: PartKind.Rostrum, SwimS: 0 }),
        },
    );

    // Saw teeth: triangular lateral blades along both edges.
    if (Rostrum.Teeth && Rostrum.Teeth > 0)
    {
        const ToothCount = Rostrum.Teeth;
        const ToothSize = Rostrum.TeethSize ?? HalfWidth * 2.4;
        const StartT = 0.06;
        const EndT = 0.93;
        for (let Index = 0; Index < ToothCount; Index++)
        {
            const T = MixScalar(StartT, EndT, ToothCount === 1 ? 0.5 : Index / (ToothCount - 1));
            const HalfC = Math.max(0.0004, EvaluateProfileCurve(WidthCurve, T) * HalfWidth);
            for (const Side of [1, -1])
            {
                const BaseCentre = Add3(AxisPoint(T), [Side * HalfC * 0.86, 0, 0]);
                const Axis = Normalize3([Side, 0, Rostrum.TeethSweep ?? -0.35]);
                PushCone(Builder, BaseCentre, Axis, Forward, ToothSize, ToothSize * 0.36, 4, PartKind.Teeth, 0, 0);
            }
        }
    }
    return Builder.Finalize("Rostrum", "Rostrum", null);
}

//------------------------------------------------------------------------------------------------------------------------
//                                                    HAMMERHEAD CEPHALOFOIL
//------------------------------------------------------------------------------------------------------------------------

function BuildHammerPart(Surface, Species, Hammer, Options)
{
    const Builder = new PolygonSurfaceBuilder();
    const Detail = Options.Quality ?? 1;
    const USteps = Math.max(14, Math.round(34 * Detail));
    const AroundSteps = Math.max(10, Math.round(20 * Detail));
    const Span = Hammer.Span ?? 0.42;
    const Chord = Hammer.Chord ?? 0.12;
    const Thickness = Hammer.Thickness ?? 0.035;
    const SweepBack = Hammer.Sweep ?? 0.28;
    const Frame = Surface.EvaluateFrame(Hammer.S ?? 0.06);
    const Centre = Add3(Frame.Centre, Add3(Scale3(Frame.Dorsal, Hammer.YOffset ?? 0), Scale3(Frame.Tangent, Hammer.ZOffset ?? 0)));
    const Forward = Scale3(Frame.Tangent, -1);
    const Up = Frame.Dorsal;
    const Exponent = 2.9;

    const SectionCentre = (T) => Add3(Centre, Add3([T * Span * 0.5, 0, 0], Scale3(Forward, -T * T * SweepBack * Chord)));
    const HalfChord = (T) => Math.max(0.0005, Chord * 0.5 * (0.74 + 0.26 * Math.cos(T * Math.PI * 0.5)) * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(T), 5)), 0.32));
    const HalfThick = (T) => Math.max(0.0004, Thickness * 0.5 * (0.86 + 0.14 * Math.cos(T * Math.PI * 0.5)) * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(T), 5)), 0.42));

    BuildParametricGrid(
        Builder,
        (U, V) =>
        {
            const T = U * 2 - 1;
            const Angle = V * Math.PI * 2;
            const RawZ = Math.cos(Angle);
            const RawY = Math.sin(Angle);
            const Power = 2 / Exponent;
            const OffsetZ = Math.sign(RawZ) * Math.pow(Math.abs(RawZ), Power) * HalfChord(T);
            const OffsetY = Math.sign(RawY) * Math.pow(Math.abs(RawY), Power) * HalfThick(T);
            return Add3(SectionCentre(T), Add3(Scale3(Forward, OffsetZ), Scale3(Up, OffsetY)));
        },
        USteps,
        AroundSteps,
        {
            ClosedV: true,
            TangentFrom: "U",
            OutwardHint: (U, V, Position) => Subtract3(Position, SectionCentre(U * 2 - 1)),
            VertexMeta: (U, V) => ({ Uv: [U, V], Kind: PartKind.Hammer, SwimS: Hammer.S ?? 0.06 }),
        },
    );

    const Anchors = [];
    for (const Side of [1, -1])
    {
        const T = 0.84 * Side;
        const Position = Add3(SectionCentre(T), Add3(Scale3(Forward, HalfChord(T) * 0.1), Scale3(Up, 0)));
        const Normal = Normalize3(Add3([Side, 0, 0], Scale3(Forward, 0.35)));
        Anchors.push({ Position, Normal });
    }
    return { Part: Builder.Finalize("Hammer", "Hammer", null), Anchors };
}

//------------------------------------------------------------------------------------------------------------------------
//                                                    SPINES AND BODY SPIKES
//------------------------------------------------------------------------------------------------------------------------

function BuildSpineCone(Builder, Surface, Entry, Salt)
{
    const SideList = Entry.Sides && Entry.Sides >= 2 ? [1, -1] : [1];
    for (const Side of SideList)
    {
        const S = Entry.S;
        const Theta = SideList.length === 2 ? (Entry.Theta ?? 0) * Side : (Entry.Theta ?? 0);
        const Point = Surface.EvaluatePoint(S, Theta);
        const Normal = Surface.EvaluateNormal(S, Theta);
        const Tangent = Surface.EvaluateTangent(S, Theta);
        const Tilt = Entry.Tilt ?? 0.3;
        const Axis = Normalize3(Add3(Normal, Scale3(Tangent, Tilt)));
        const Length = Entry.Length ?? 0.03;
        const Width = Entry.Width ?? 0.01;
        const BaseCentre = Subtract3(Point, Scale3(Normal, Width * 0.3));
        PushCone(Builder, BaseCentre, Axis, [0, 0, 1], Length, Width, Entry.SidesTooth ?? 5, PartKind.Spikes, Side, S);
    }
    void Salt;
}

function BuildSpikesPart(Surface, Species, Options)
{
    const Spikes = Species.Spines || [];
    const BodySpikes = Species.BodySpikes || null;
    const Entries = Spikes.slice();
    if (BodySpikes)
    {
        const Sequence = CreateSeededSequence(((Options.Seed ?? Species.Seed ?? 1) ^ 0x51ed270b) >>> 0);
        const Count = BodySpikes.Count ?? 40;
        const SideSymmetric = (BodySpikes.Sides ?? 2) >= 2;
        const ArcFrom = BodySpikes.ArcFrom ?? 0.15;
        const ArcTo = BodySpikes.ArcTo ?? Math.PI - 0.15;
        const StartS = BodySpikes.StartS ?? 0.12;
        const EndS = BodySpikes.EndS ?? 0.86;
        for (let Index = 0; Index < Count; Index++)
        {
            const S = MixScalar(StartS, EndS, Sequence());
            const Theta = SideSymmetric ? MixScalar(ArcFrom, ArcTo, Sequence()) * (Sequence() < 0.5 ? 1 : -1) : MixScalar(ArcFrom, ArcTo, Sequence());
            const Variation = 0.7 + Sequence() * 0.6;
            Entries.push({
                S,
                Theta,
                Length: (BodySpikes.Length ?? 0.03) * Variation,
                Width: (BodySpikes.Width ?? 0.01) * (0.75 + Sequence() * 0.5),
                Tilt: BodySpikes.Tilt ?? 0.25,
                Sides: 1,
            });
        }
    }
    if (Entries.length === 0) return null;
    const Builder = new PolygonSurfaceBuilder();
    Entries.forEach((Entry, Index) => BuildSpineCone(Builder, Surface, Entry, Index));
    return Builder.Finalize("Spines", "Spikes", null);
}

//------------------------------------------------------------------------------------------------------------------------
//                                                    LURE (ANGLERFISH)
//------------------------------------------------------------------------------------------------------------------------

function BuildLurePart(Surface, Species, Lure, Options)
{
    const FilamentBuilder = new PolygonSurfaceBuilder();
    const BulbBuilder = new PolygonSurfaceBuilder();
    const Detail = Options.Quality ?? 1;
    const S = Lure.S ?? 0.055;
    const Theta = Lure.Theta ?? 0.0;
    const RootPoint = Surface.EvaluatePoint(S, Theta);
    const Normal = Surface.EvaluateNormal(S, Theta);
    const Tangent = Surface.EvaluateTangent(S, Theta);
    const Forward = Scale3(Tangent, -1);
    const Root = Subtract3(RootPoint, Scale3(Normal, 0.004));
    const Length = Lure.Length ?? 0.2;
    const Arch = Lure.Arch ?? 0.75;
    const ForwardReach = Lure.Forward ?? 0.75;
    const Drop = Lure.Drop ?? 0.4;
    const Control = Add3(Root, Add3(Scale3(Normal, Length * Arch), Scale3(Forward, Length * 0.25)));
    const End = Add3(Root, Add3(Scale3(Normal, Length * (Arch - Drop)), Scale3(Forward, Length * ForwardReach)));
    const Bezier = (T) =>
    {
        const Inverse = 1 - T;
        return Add3(Scale3(Root, Inverse * Inverse), Add3(Scale3(Control, 2 * Inverse * T), Scale3(End, T * T)));
    };
    const FilamentRadius = Lure.FilamentRadius ?? 0.006;
    const Steps = Math.max(8, Math.round(16 * Detail));
    const Around = Math.max(5, Math.round(7 * Detail));

    BuildTube(
        FilamentBuilder,
        Bezier,
        (T) => FilamentRadius * (1 - 0.45 * T) + 0.0008,
        Steps,
        Around,
        PartKind.LureFilament,
        {
            SwimS: () => Lure.S ?? 0.055,
            FlutterAmplitude: (T) => (Lure.Sway ?? 0.008) * T,
            FlutterPhase: (T) => T * 2.8,
        },
    );

    // Glow bulb: sphere at the lure tip; live bioluminescence pulses in the shader.
    const BulbRadius = Lure.BulbRadius ?? 0.022;
    const Azimuth = Math.max(10, Math.round(18 * Detail));
    const Elevation = Math.max(8, Math.round(12 * Detail));
    BuildParametricGrid(
        BulbBuilder,
        (U, V) =>
        {
            const A = U * Math.PI * 2;
            const E = (V - 0.5) * Math.PI;
            return [
                End[0] + Math.cos(E) * Math.cos(A) * BulbRadius,
                End[1] + Math.sin(E) * BulbRadius,
                End[2] + Math.cos(E) * Math.sin(A) * BulbRadius,
            ];
        },
        Azimuth,
        Elevation,
        {
            ClosedV: true,
            TangentFrom: "U",
            OutwardHint: (U, V, Position) => Subtract3(Position, End),
            VertexMeta: (U, V) => ({ Uv: [U, V], Kind: PartKind.GlowBulb, SwimS: Lure.S ?? 0.055 }),
        },
    );

    return [
        FilamentBuilder.Finalize("LureFilament", "LureFilament", null),
        BulbBuilder.Finalize("LureBulb", "GlowBulb", null),
    ];
}

//------------------------------------------------------------------------------------------------------------------------
//                                                    COMPLETE ASSEMBLY
//------------------------------------------------------------------------------------------------------------------------

export function BuildFishGeometry(Species, Options = {})
{
    const Seed = (Options.Seed ?? Species.Seed ?? 1) >>> 0;
    const SeedSequence = CreateSeededSequence((Seed ^ HashText(Species.Id)) >>> 0);
    // 📝 A seed equal to the species' own seed keeps its authored proportions; any other seed broadens or slims the body markedly.
    const SeedIsAuthored = Seed === (Species.Seed ?? 1) >>> 0;
    const DepthScale = 1 + (Options.VaryBody === false || SeedIsAuthored ? 0 : SeedSequence.Symmetric(0.11));
    const WidthScale = 1 + (Options.VaryBody === false || SeedIsAuthored ? 0 : SeedSequence.Symmetric(0.13));
    const Surface = PrepareSpeciesSurface(Species, { DepthScale, WidthScale });
    const VaryFinLength = Options.VaryFinLength !== false && !SeedIsAuthored;
    const Context = { SeedSequence, HammerAnchors: null, FinStyles: [], VaryFinLength };
    const Parts = [];

    Parts.push(BuildBodyPart(Surface, Species, Options));

    if (Species.Hammer)
    {
        const HammerResult = BuildHammerPart(Surface, Species, Species.Hammer, Options);
        Context.HammerAnchors = HammerResult.Anchors;
        Parts.push(HammerResult.Part);
    }
    if (Species.Rostrum)
    {
        Parts.push(BuildRostrumPart(Surface, Species, Species.Rostrum, Options));
    }

    const Fins = Species.Fins || [];
    Fins.forEach((Fin, FinIndex) => Parts.push(BuildFinPart(Surface, Species, Fin, FinIndex, Context, Options)));

    const EyeAnchors = [];
    if (Species.Eyes)
    {
        Parts.push(BuildEyePart(Surface, Species, Species.Eyes, 1, Context, Options, EyeAnchors));
        Parts.push(BuildEyePart(Surface, Species, Species.Eyes, -1, Context, Options, EyeAnchors));
    }
    if (Species.Teeth && (Species.Teeth.Rows ?? 0) > 0)
    {
        Parts.push(BuildTeethPart(Surface, Species, Species.Teeth, Options));
    }
    if (Species.Barbels && Species.Barbels.length > 0)
    {
        Parts.push(BuildBarbelPart(Surface, Species, Species.Barbels, Options));
    }
    const SpikesPart = BuildSpikesPart(Surface, Species, Options);
    if (SpikesPart) Parts.push(SpikesPart);
    if (Species.Lure)
    {
        for (const LurePart of BuildLurePart(Surface, Species, Species.Lure, Options)) Parts.push(LurePart);
    }

    const Bounds = { Minimum: [Infinity, Infinity, Infinity], Maximum: [-Infinity, -Infinity, -Infinity] };
    let VertexCount = 0;
    let TriangleCount = 0;
    for (const Part of Parts)
    {
        VertexCount += Part.Positions.length / 3;
        TriangleCount += Part.Indices.length / 3;
        for (let Axis = 0; Axis < 3; Axis++)
        {
            if (Part.Bounds.Minimum[Axis] < Bounds.Minimum[Axis]) Bounds.Minimum[Axis] = Part.Bounds.Minimum[Axis];
            if (Part.Bounds.Maximum[Axis] > Bounds.Maximum[Axis]) Bounds.Maximum[Axis] = Part.Bounds.Maximum[Axis];
        }
    }
    const Centre = [0, 1, 2].map((Axis) => (Bounds.Minimum[Axis] + Bounds.Maximum[Axis]) * 0.5);
    const Size = [0, 1, 2].map((Axis) => Bounds.Maximum[Axis] - Bounds.Minimum[Axis]);

    return {
        SpeciesId: Species.Id,
        Seed,
        Parts,
        FinStyles: Context.FinStyles,
        EyeAnchors,
        Bounds,
        Centre,
        Size,
        Stats: {
            PartCount: Parts.length,
            VertexCount,
            TriangleCount,
        },
    };
}

export function DisposeGeometry(Geometry)
{
    if (!Geometry) return;
    for (const Part of Geometry.Parts)
    {
        Part.Positions = null;
        Part.Normals = null;
        Part.Tangents = null;
        Part.Uvs = null;
        Part.Parts = null;
        Part.Styles = null;
        Part.Indices = null;
    }
}
