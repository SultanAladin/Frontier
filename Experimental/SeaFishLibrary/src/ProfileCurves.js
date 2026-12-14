/*============================================================================================================================================
                                                          PROFILECURVES.JS
============================================================================================================================================*/
// 🧩 Monotone cubic profile interpolation, deterministic seeded sequences and shared scalar math for procedural fish construction.

export function ClampRange(Minimum, Maximum, Input)
{
    return Input < Minimum ? Minimum : Input > Maximum ? Maximum : Input;
}

export function MixScalar(Start, End, Blend)
{
    return Start + (End - Start) * Blend;
}

export function SmoothTransition(Edge0, Edge1, Input)
{
    const Span = Edge1 - Edge0;
    if (Span === 0) return Input < Edge0 ? 0 : 1;
    const Ratio = ClampRange(0, 1, (Input - Edge0) / Span);
    return Ratio * Ratio * (3 - 2 * Ratio);
}

export function GaussianBell(Centre, Spread, Input)
{
    const Offset = (Input - Centre) / Spread;
    return Math.exp(-Offset * Offset);
}

// 📝 Fritsch-Carlson monotone cubic Hermite tangents: profiles never overshoot below zero between sparse key points, so snouts and peduncles close cleanly.
export function CompileProfileCurve(Points)
{
    const Sorted = Points.slice().sort((Left, Right) => Left[0] - Right[0]);
    const Count = Sorted.length;
    const Slopes = new Array(Count).fill(0);
    if (Count < 2) return { Points: Sorted, Slopes };

    const Interval = new Array(Count - 1);
    const Delta = new Array(Count - 1);
    for (let Index = 0; Index < Count - 1; Index++)
    {
        Interval[Index] = Sorted[Index + 1][0] - Sorted[Index][0];
        Delta[Index] = Interval[Index] > 0 ? (Sorted[Index + 1][1] - Sorted[Index][1]) / Interval[Index] : 0;
    }
    Slopes[0] = Delta[0];
    Slopes[Count - 1] = Delta[Count - 2];
    for (let Index = 1; Index < Count - 1; Index++)
    {
        const Previous = Delta[Index - 1];
        const Next = Delta[Index];
        if (Previous * Next <= 0)
        {
            Slopes[Index] = 0;
            continue;
        }
        const PreviousWeight = 2 * Interval[Index] + Interval[Index - 1];
        const NextWeight = Interval[Index] + 2 * Interval[Index - 1];
        Slopes[Index] = (PreviousWeight + NextWeight) / (PreviousWeight / Previous + NextWeight / Next);
    }
    return { Points: Sorted, Slopes };
}

export function EvaluateProfileCurve(Curve, Input)
{
    const Points = Curve.Points;
    const Count = Points.length;
    if (Count === 0) return 0;
    if (Count === 1) return Points[0][1];
    if (Input <= Points[0][0]) return Points[0][1];
    if (Input >= Points[Count - 1][0]) return Points[Count - 1][1];

    let Low = 0;
    let High = Count - 1;
    while (High - Low > 1)
    {
        const Middle = (Low + High) >> 1;
        if (Points[Middle][0] <= Input) Low = Middle;
        else High = Middle;
    }
    const Span = Points[High][0] - Points[Low][0];
    if (Span <= 0) return Points[Low][1];
    const Ratio = (Input - Points[Low][0]) / Span;
    const Ratio2 = Ratio * Ratio;
    const Ratio3 = Ratio2 * Ratio;
    const Basis0 = 2 * Ratio3 - 3 * Ratio2 + 1;
    const Basis1 = Ratio3 - 2 * Ratio2 + Ratio;
    const Basis2 = -2 * Ratio3 + 3 * Ratio2;
    const Basis3 = Ratio3 - Ratio2;
    return Basis0 * Points[Low][1]
        + Basis1 * Span * Curve.Slopes[Low]
        + Basis2 * Points[High][1]
        + Basis3 * Span * Curve.Slopes[High];
}

// Evaluate a raw key list directly; convenient for one-off lookups such as fin shape keys.
export function EvaluateKeyList(Points, Input)
{
    return EvaluateProfileCurve(CompileProfileCurve(Points), Input);
}

// 📝 Catmull-Rom sampling of a uniform control polygon, used for curved spines (seahorse posture) where each key occupies an equal s interval.
export function EvaluateSpacedSpline(Points, Input)
{
    const Count = Points.length;
    if (Count === 0) return [0, 0];
    if (Count === 1) return Points[0].slice(0, 2);
    const Scaled = ClampRange(0, 1, Input) * (Count - 1);
    const Segment = Math.min(Count - 2, Math.floor(Scaled));
    const Local = Scaled - Segment;
    const P0 = Points[Math.max(0, Segment - 1)];
    const P1 = Points[Segment];
    const P2 = Points[Segment + 1];
    const P3 = Points[Math.min(Count - 1, Segment + 2)];
    const Local2 = Local * Local;
    const Local3 = Local2 * Local;
    const First = 0.5 * (2 * P1[0] + (-P0[0] + P2[0]) * Local + (2 * P0[0] - 5 * P1[0] + 4 * P2[0] - P3[0]) * Local2 + (-P0[0] + 3 * P1[0] - 3 * P2[0] + P3[0]) * Local3);
    const Second = 0.5 * (2 * P1[1] + (-P0[1] + P2[1]) * Local + (2 * P0[1] - 5 * P1[1] + 4 * P2[1] - P3[1]) * Local2 + (-P0[1] + 3 * P1[1] - 3 * P2[1] + P3[1]) * Local3);
    return [First, Second];
}

// 📝 Mulberry32: compact deterministic 32-bit generator so every species variant (seed) reproduces identical geometry and pattern placement.
export function CreateSeededSequence(Seed)
{
    let Accumulator = (Seed | 0) ^ 0x9e3779b9;
    const Next = () =>
    {
        Accumulator = (Accumulator + 0x6d2b79f5) | 0;
        let Mixed = Math.imul(Accumulator ^ (Accumulator >>> 15), 1 | Accumulator);
        Mixed = (Mixed + Math.imul(Mixed ^ (Mixed >>> 7), 61 | Mixed)) ^ Mixed;
        return ((Mixed ^ (Mixed >>> 14)) >>> 0) / 4294967296;
    };
    Next.Range = (Minimum, Maximum) => Minimum + (Maximum - Minimum) * Next();
    Next.Symmetric = (Span) => (Next() * 2 - 1) * Span;
    Next.Pick = (List) => List[Math.floor(Next() * List.length) % List.length];
    return Next;
}

export function HashScalar(Input)
{
    let Value = Math.imul(Input ^ 0x27d4eb2d, 0x165667b1);
    Value ^= Value >>> 15;
    Value = Math.imul(Value, 0x85ebca6b);
    Value ^= Value >>> 13;
    return (Value >>> 0) / 4294967296;
}

export function HashText(Text)
{
    let Accumulator = 2166136261;
    for (let Index = 0; Index < Text.length; Index++)
    {
        Accumulator ^= Text.charCodeAt(Index);
        Accumulator = Math.imul(Accumulator, 16777619);
    }
    return Accumulator >>> 0;
}

export function FormatHexColour(Hex)
{
    return "vec3(" + Hex + ")";
}

// Convert a #rrggbb sRGB hex string into linear-light RGB triple used by the GLSL colour literals.
export function DecodeHexLinear(Hex)
{
    const Clean = String(Hex || "#808080").replace("#", "");
    const Expanded = Clean.length === 3 ? Clean.split("").map((Character) => Character + Character).join("") : Clean.padEnd(6, "0");
    const Channels = [0, 2, 4].map((Offset) => parseInt(Expanded.slice(Offset, Offset + 2), 16) / 255);
    return Channels.map((Channel) => (Channel <= 0.04045 ? Channel / 12.92 : Math.pow((Channel + 0.055) / 1.055, 2.4)));
}

export function FormatLinearGlsl(Hex)
{
    const Channels = DecodeHexLinear(Hex);
    return "vec3(" + Channels.map((Channel) => Channel.toFixed(5)).join(", ") + ")";
}

export function FormatScalarGlsl(Input)
{
    const Rounded = Number(Input.toFixed(6));
    return Number.isInteger(Rounded) ? Rounded.toFixed(1) : String(Rounded);
}
