/*============================================================================================================================================
                                                          FISHSHADERS.JS
============================================================================================================================================*/
// 🧩 GLSL ES 3.00 shader sources for the procedural sea fish library: skin pattern evaluation, fins, eyes, bioluminescence and underwater backdrop.

export const MaxFinStyles = 32;
export const PaletteCapacity = 16;
export const MaxBars = 4;

//------------------------------------------------------------------------------------------------------------------------
//                                                    FISH VERTEX SHADER
//------------------------------------------------------------------------------------------------------------------------

export const FishVertexSource = `#version 300 es
precision highp float;

layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec3 aTangent;
layout(location = 3) in vec2 aUv;
layout(location = 4) in vec4 aPart;      // [kind] - Part kind, flutter amplitude, flutter phase, side
layout(location = 5) in float aStyle;    // [idx] - Fin style slot
layout(location = 6) in float aSwimS;    // [0-1] - Body coordinate driving the swimming wave

uniform mat4 uViewProjection;
uniform mat4 uModel;
uniform float uTime;
uniform float uSwimAmplitude;
uniform float uSwimSpeed;
uniform float uSwimWave;
uniform float uSwimBaseWeight;
uniform float uSwimTailWeight;
uniform float uFlutterScale;

out vec3 vWorldPosition;
out vec3 vModelPosition;
out vec3 vWorldNormal;
out vec3 vWorldTangent;
out vec2 vUv;
out vec4 vPart;
out float vStyle;
out float vSwimS;

void main()
{
    vec3 Position = aPosition;
    vec3 Normal = aNormal;

    // 📝 Carangiform lateral wave: a travelling yaw wave whose amplitude grows toward the caudal peduncle.
    float ClampedS = clamp(aSwimS, 0.0, 1.2);
    float Weight = uSwimBaseWeight + uSwimTailWeight * pow(ClampedS, 1.85);
    float Phase = uTime * uSwimSpeed * 2.2 - ClampedS * uSwimWave;
    float Offset = uSwimAmplitude * Weight * sin(Phase);
    Position.x += Offset;

    // 📝 Approximate shear normal: the surface tilts where the wave slopes, so the highlight follows the bend.
    float Slope = uSwimAmplitude * uSwimTailWeight * 1.85 * pow(max(ClampedS, 0.001), 0.85) * cos(Phase) * uSwimWave * 0.12;
    Normal.x -= Slope * Normal.z;

    // 📝 Fins, barbels and the lure filament ripple along their own normal with per-vertex amplitude and phase.
    float Flutter = aPart.y * uFlutterScale * sin(uTime * uSwimSpeed * 2.6 + aPart.z);
    Position += aNormal * Flutter;

    Normal = normalize(Normal + vec3(0.0, 1.0e-5, 0.0));

    vModelPosition = Position;
    vec4 WorldPosition = uModel * vec4(Position, 1.0);
    vWorldPosition = WorldPosition.xyz;
    vWorldNormal = normalize(mat3(uModel) * Normal);
    vWorldTangent = normalize(mat3(uModel) * aTangent);
    vUv = aUv;
    vPart = aPart;
    vStyle = aStyle;
    vSwimS = aSwimS;
    gl_Position = uViewProjection * WorldPosition;
}
`;

//------------------------------------------------------------------------------------------------------------------------
//                                                    FISH FRAGMENT SHADER
//------------------------------------------------------------------------------------------------------------------------

export const FishFragmentSource = `#version 300 es
precision highp float;

in vec3 vWorldPosition;
in vec3 vModelPosition;
in vec3 vWorldNormal;
in vec3 vWorldTangent;
in vec2 vUv;
in vec4 vPart;
in float vStyle;
in float vSwimS;

out vec4 FragmentColour;

uniform vec3 uCameraPosition;
uniform vec3 uKeyDirection;
uniform vec3 uKeyColour;
uniform vec3 uFillDirection;
uniform vec3 uFillColour;
uniform vec3 uRimDirection;
uniform vec3 uRimColour;
uniform vec3 uEnvironmentTop;
uniform vec3 uEnvironmentBottom;
uniform float uTime;

uniform vec3 uPalette[16];
uniform vec4 uBodyGradient;
uniform vec4 uBodyLevels;
uniform vec4 uBodySurface;
uniform vec4 uStripeA;
uniform vec4 uStripeB;
uniform vec4 uBandA;
uniform vec4 uBandB;
uniform vec4 uBarData[4];
uniform vec4 uBarEdge;
uniform vec4 uRibbonA;
uniform vec4 uRibbonB;
uniform vec4 uSpotA;
uniform vec4 uSpotB;
uniform vec4 uSpotLines;
uniform vec4 uPatchA;
uniform vec4 uPatchB;
uniform vec4 uPatchC;
uniform vec4 uMazeA;
uniform vec4 uMazeB;
uniform vec4 uMarkA;
uniform vec4 uMarkB;
uniform vec4 uMarkC;
uniform vec4 uScaleA;
uniform vec4 uScaleB;
uniform vec4 uSpeckle;
uniform vec4 uGillA;
uniform vec4 uGillB;
uniform vec4 uGlow;
uniform vec4 uEyeShape;
uniform vec4 uEyeData;
uniform vec3 uEyeCentre[2];
uniform vec3 uEyeAxis[2];
uniform vec4 uPartHints;

uniform vec4 uFinStyleA[32];
uniform vec4 uFinStyleB[32];
uniform vec4 uFinStyleC[32];
uniform vec4 uFinStyleD[32];

const float Pi = 3.14159265359;

struct Skin
{
    vec3 Albedo;
    float Roughness;
    float Metallic;
    float Translucency;
    vec3 Emissive;
};

//------------------------------------------------------------------------------------------------------------------------
//                                                    PROCEDURAL NOISE
//------------------------------------------------------------------------------------------------------------------------

vec3 PaletteLookup(float Index)
{
    int Slot = int(clamp(Index + 0.5, 0.0, 15.0));
    return uPalette[Slot];
}

float HashValue(vec2 Point)
{
    vec3 P3 = fract(vec3(Point.xyx) * 0.1031);
    P3 += dot(P3, P3.yzx + 33.33);
    return fract((P3.x + P3.y) * P3.z);
}

vec2 HashVector(vec2 Point)
{
    vec3 P3 = fract(vec3(Point.xyx) * vec3(0.1031, 0.1030, 0.0973));
    P3 += dot(P3, P3.yzx + 33.33);
    return fract((P3.xx + P3.yz) * P3.zy);
}

float ValueNoise(vec2 Point)
{
    vec2 Cell = floor(Point);
    vec2 Local = fract(Point);
    vec2 Blend = Local * Local * (3.0 - 2.0 * Local);
    float A = HashValue(Cell);
    float B = HashValue(Cell + vec2(1.0, 0.0));
    float C = HashValue(Cell + vec2(0.0, 1.0));
    float D = HashValue(Cell + vec2(1.0, 1.0));
    return mix(mix(A, B, Blend.x), mix(C, D, Blend.x), Blend.y);
}

float FractalNoise(vec2 Point)
{
    float Accumulator = 0.0;
    float Amplitude = 0.5;
    float Frequency = 1.0;
    for (int Octave = 0; Octave < 4; Octave++)
    {
        Accumulator += Amplitude * ValueNoise(Point * Frequency);
        Frequency *= 2.03;
        Amplitude *= 0.5;
    }
    return Accumulator;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                    PATTERN LAYERS
//------------------------------------------------------------------------------------------------------------------------

void ApplyPatches(inout vec3 Colour, vec2 Coordinates, float PatchLevelMask)
{
    if (uPatchA.x <= 0.0) return;
    float Scale = uPatchA.x;
    float Warp = uPatchB.x;
    float Seed = uPatchB.z;
    vec2 Point = Coordinates * Scale + Seed * 7.13;
    vec2 Warped = vec2(FractalNoise(Point * 1.3 + 11.7), FractalNoise(Point * 1.3 + 47.2));
    float Primary = FractalNoise(Point + Warped * Warp);
    float PrimaryMask = smoothstep(uPatchA.w - 0.035, uPatchA.w + 0.035, Primary) * PatchLevelMask;
    Colour = mix(Colour, PaletteLookup(uPatchA.y), PrimaryMask);

    float SecondaryMask = 0.0;
    if (uPatchA.z >= 0.0 && uPatchB.y > 0.0)
    {
        float Secondary = FractalNoise(Point * 1.37 + 91.3 + Warped * 0.6);
        float Threshold = 1.0 - uPatchB.y;
        SecondaryMask = smoothstep(Threshold - 0.03, Threshold + 0.03, Secondary) * PatchLevelMask * (1.0 - PrimaryMask * 0.6);
        Colour = mix(Colour, PaletteLookup(uPatchA.z), SecondaryMask);
    }

    // Optional third patch layer: independent scale, seed and colour for a second marking such as koi sumi.
    if (uPatchC.x > 0.0)
    {
        vec2 ThirdPoint = Coordinates * uPatchC.x + uPatchC.w * 5.37;
        vec2 ThirdWarp = vec2(FractalNoise(ThirdPoint * 1.1 + 5.2), FractalNoise(ThirdPoint * 1.1 + 23.8));
        float ThirdNoise = FractalNoise(ThirdPoint + ThirdWarp * uPatchB.x * 0.7);
        float ThirdMask = smoothstep(uPatchC.z - 0.035, uPatchC.z + 0.035, ThirdNoise) * PatchLevelMask * (1.0 - PrimaryMask);
        Colour = mix(Colour, PaletteLookup(uPatchC.y), ThirdMask);
    }
}

void ApplyStripes(inout vec3 Colour, vec2 Coordinates, float Level)
{
    if (uStripeA.x <= 0.0) return;
    float Count = uStripeA.x;
    float Slant = uStripeB.x;
    float Warp = uStripeB.y;
    float WarpFrequency = uStripeB.z;
    float Coordinate = Coordinates.x * Count + Slant * Coordinates.y * 0.6;
    if (Warp > 0.0)
    {
        Coordinate += Warp * (FractalNoise(vec2(Coordinates.x * WarpFrequency, Coordinates.y * WarpFrequency * 0.55)) - 0.5) * 2.0;
    }
    float Distance = abs(fract(Coordinate + 0.5) - 0.5);
    float HalfWidth = uStripeA.z * 0.5;
    float Mask = 1.0 - smoothstep(HalfWidth - uStripeA.w, HalfWidth + uStripeA.w, Distance);
    float LevelMask = smoothstep(uStripeB.w - 0.10, uStripeB.w + 0.10, Level);
    Colour = mix(Colour, PaletteLookup(uStripeA.y), Mask * LevelMask);
}

void ApplyBands(inout vec3 Colour, vec2 Coordinates, float Level)
{
    if (uBandA.x <= 0.0) return;
    float Angular = abs(Coordinates.y) / Pi;
    float Wave = uBandB.x * sin(Coordinates.x * uBandB.y * 6.2831853 + uBandB.z) ;
    float Coordinate = Angular * uBandA.x + Wave;
    float Distance = abs(fract(Coordinate + 0.5) - 0.5);
    float HalfWidth = uBandA.z * 0.5;
    float Mask = 1.0 - smoothstep(HalfWidth - uBandA.w, HalfWidth + uBandA.w, Distance);
    float LevelMask = smoothstep(uBandB.w - 0.10, uBandB.w + 0.10, Level);
    Colour = mix(Colour, PaletteLookup(uBandA.y), Mask * LevelMask);
}

void ApplyBars(inout vec3 Colour, vec2 Coordinates)
{
    if (uBarEdge.z <= 0.0) return;
    float Position = Coordinates.x;
    float Softness = max(uBarEdge.w, 0.004);
    float EdgeWidth = uBarEdge.y;
    float EdgeMask = 0.0;
    for (int Index = 0; Index < 4; Index++)
    {
        if (float(Index) >= uBarEdge.z) break;
        vec4 Bar = uBarData[Index];
        float Distance = abs(Position - Bar.x);
        float Mask = 1.0 - smoothstep(Bar.y - Softness, Bar.y + Softness, Distance);
        Colour = mix(Colour, PaletteLookup(Bar.z), Mask);
        if (EdgeWidth > 0.0)
        {
            float Border = 1.0 - smoothstep(EdgeWidth - Softness, EdgeWidth + Softness, abs(Distance - Bar.y));
            EdgeMask = max(EdgeMask, Border);
        }
    }
    if (EdgeWidth > 0.0) Colour = mix(Colour, PaletteLookup(uBarEdge.x), EdgeMask);
}

void ApplyRibbon(inout vec3 Colour, vec2 Coordinates)
{
    if (uRibbonB.x <= 0.0) return;
    float Angular = abs(Coordinates.y) / Pi;
    float Centre = uRibbonA.x + uRibbonA.y * Coordinates.x + uRibbonA.z * sin(Coordinates.x * uRibbonA.w * 6.2831853);
    float Distance = abs(Angular - Centre) / uRibbonB.x;
    float Mask = 1.0 - smoothstep(1.0, 1.14, Distance);
    float InnerMask = 1.0 - smoothstep(uRibbonB.w - 0.06, uRibbonB.w + 0.06, Distance);
    InnerMask *= step(0.01, uRibbonB.w);
    vec3 Outer = PaletteLookup(uRibbonB.y);
    vec3 Inner = PaletteLookup(uRibbonB.z);
    Colour = mix(Colour, mix(Outer, Inner, InnerMask), Mask);
}

void ApplySpots(inout vec3 Colour, vec2 Coordinates, float Level)
{
    if (uSpotA.x <= 0.0) return;
    float Count = uSpotA.x;
    float Size = uSpotA.z;
    float Jitter = uSpotA.w;
    float Aspect = uSpotB.x;
    vec2 Grid = vec2(Coordinates.x * Count, Coordinates.y * Count * Aspect);
    vec2 Cell = floor(Grid);
    vec2 Local = fract(Grid);
    float Mask = 0.0;
    for (int OffsetY = -1; OffsetY <= 1; OffsetY++)
    {
        for (int OffsetX = -1; OffsetX <= 1; OffsetX++)
        {
            vec2 Neighbour = vec2(float(OffsetX), float(OffsetY));
            vec2 CandidateCell = Cell + Neighbour;
            vec2 RandomOffset = (HashVector(CandidateCell + 17.31) - 0.5) * Jitter;
            vec2 Centre = Neighbour + 0.5 + RandomOffset;
            float Distance = length(Local - Centre);
            float SizeVariation = 0.7 + 0.6 * HashValue(CandidateCell + 3.71);
            float Radius = Size * 0.5 * SizeVariation;
            float Spot = 1.0 - smoothstep(Radius - 0.035, Radius + 0.035, Distance);
            if (uSpotB.y > 0.0)
            {
                float Inner = smoothstep(Radius * uSpotB.y - 0.03, Radius * uSpotB.y + 0.03, Distance);
                Spot *= Inner;
            }
            Mask = max(Mask, Spot);
        }
    }
    float RangeMask = smoothstep(uSpotB.z - 0.06, uSpotB.z + 0.06, Level) * (1.0 - smoothstep(uSpotB.w - 0.06, uSpotB.w + 0.06, Level));
    Colour = mix(Colour, PaletteLookup(uSpotA.y), Mask * RangeMask);

    if (uSpotLines.x > 0.0 && uSpotLines.w > 0.5)
    {
        float EdgeDistance = 0.5 - max(abs(Local.x - 0.5), abs(Local.y - 0.5));
        float LineMask = 1.0 - smoothstep(0.0, max(uSpotLines.z, 0.004), EdgeDistance);
        Colour = mix(Colour, PaletteLookup(uSpotLines.y), LineMask * uSpotLines.x * RangeMask);
    }
}

void ApplyMaze(inout vec3 Colour, vec2 Coordinates)
{
    if (uMazeB.w <= 0.5) return;
    float Scale = uMazeA.x;
    vec2 Point = vec2(Coordinates.x * 7.4, Coordinates.y * 2.9) * Scale;
    vec2 Warped = vec2(FractalNoise(Point * 0.85 + 2.7), FractalNoise(Point * 0.85 + 19.4));
    vec2 Flow = Point + uMazeA.w * Warped * 2.4;
    float FirstLine = abs(fract(Flow.x * 0.95 + 0.32 * sin(Flow.y * 2.2)) - 0.5) * 2.0;
    float SecondLine = abs(fract(Flow.y * 0.95 + 0.32 * sin(Flow.x * 1.8)) - 0.5) * 2.0;
    float Distance = min(FirstLine, SecondLine);
    float Width = uMazeA.z;
    float Core = 1.0 - smoothstep(Width * 0.45, Width * 0.55, Distance);
    float Halo = (1.0 - smoothstep(Width * 1.1, Width * uMazeB.z, Distance)) - Core;
    float Contrast = uMazeB.x;
    Colour = mix(Colour, PaletteLookup(uMazeB.y), clamp(Halo, 0.0, 1.0) * Contrast * 0.85);
    Colour = mix(Colour, PaletteLookup(uMazeA.y), Core * Contrast);
}

void ApplyMark(inout vec3 Colour, vec2 Coordinates, float Level)
{
    if (uMarkB.w <= 0.5) return;
    float MirrorTheta = abs(Coordinates.y);
    vec2 Offset = vec2(
        (Coordinates.x - uMarkA.x) / max(uMarkA.z, 0.001),
        (MirrorTheta - uMarkA.y) / max(uMarkA.w, 0.001));
    float Distance = length(Offset);
    float LevelMask = smoothstep(uMarkC.x - 0.06, uMarkC.x + 0.06, Level) * (1.0 - smoothstep(uMarkC.y - 0.06, uMarkC.y + 0.06, Level));
    float Softness = 0.16;
    float Core = 1.0 - smoothstep(1.0 - Softness, 1.0 + Softness, Distance);
    float EdgeThickness = uMarkB.z;
    float EdgeBand = (1.0 - smoothstep(1.0, 1.0 + EdgeThickness + 0.004, Distance)) * smoothstep(1.0 - EdgeThickness, 1.0, Distance);
    Colour = mix(Colour, PaletteLookup(uMarkB.y), EdgeBand * LevelMask * step(0.001, EdgeThickness));
    Colour = mix(Colour, PaletteLookup(uMarkB.x), Core * LevelMask);
}

void ApplyScales(inout vec3 Colour, vec2 Coordinates, out float Glint, out float RoughnessShift)
{
    Glint = 0.0;
    RoughnessShift = 0.0;
    if (uScaleB.w <= 0.5 || uScaleA.x <= 0.0) return;
    float Count = uScaleA.x;
    float Aspect = uScaleB.z;
    vec2 Grid = vec2(Coordinates.x * Count, Coordinates.y * Count * Aspect);
    float Row = floor(Grid.y);
    Grid.x += mod(Row, 2.0) * 0.5;
    vec2 Cell = floor(Grid);
    vec2 Local = fract(Grid) - 0.5;
    float Ring = length(vec2(Local.x, (Local.y + 0.12) * 0.92));
    float Outline = smoothstep(0.055, 0.0, abs(Ring - 0.5));
    float Strength = uScaleA.y;
    float CellJitter = HashValue(Cell + 5.7);
    Colour *= 1.0 + (CellJitter - 0.5) * 0.16 * Strength * uScaleA.w;
    Colour = mix(Colour, PaletteLookup(uScaleB.x), Outline * Strength);
    Glint = smoothstep(0.34, 0.48, Ring) * (1.0 - smoothstep(0.48, 0.56, Ring)) * Strength;
    RoughnessShift = (CellJitter - 0.5) * 0.12 * uScaleA.w;
}

void ApplySpeckle(inout vec3 Colour, vec2 Coordinates)
{
    if (uSpeckle.w <= 0.0) return;
    float Noise = ValueNoise(Coordinates * uSpeckle.x);
    float Mask = smoothstep(0.74, 0.84, Noise);
    Colour = mix(Colour, PaletteLookup(uSpeckle.y), Mask * uSpeckle.w);
}

void ApplyGills(inout vec3 Colour, vec2 Coordinates)
{
    if (uGillA.x <= 0.0) return;
    float FlankCentre = 1.18;
    float FlankOffset = abs(Coordinates.y) - FlankCentre;
    float Span = uGillA.w;
    float Across = 1.0 - smoothstep(Span * 0.72, Span, abs(FlankOffset));
    if (Across <= 0.0) return;
    float Slit = 0.0;
    float Slant = uGillB.z;
    float Curve = uGillB.w;
    float Bend = Slant * FlankOffset + Curve * FlankOffset * FlankOffset;
    for (int Index = 0; Index < 8; Index++)
    {
        if (float(Index) >= uGillA.x) break;
        float Centre = uGillA.y + float(Index) * uGillA.z + Bend;
        float Distance = abs(Coordinates.x - Centre);
        float Width = 0.0034 + 0.0016 * float(Index);
        float Line = 1.0 - smoothstep(Width * 0.4, Width * 1.6, Distance);
        Slit = max(Slit, Line);
    }
    float Darkness = uGillB.y * Across;
    Colour = mix(Colour, PaletteLookup(uGillB.x), Slit * Darkness);
}

//------------------------------------------------------------------------------------------------------------------------
//                                                    SKIN EVALUATION
//------------------------------------------------------------------------------------------------------------------------

vec3 EvaluateBaseGradient(float Level)
{
    float BellyCut = uBodyGradient.w;
    float BellySoftness = max(uBodyLevels.x, 0.004);
    float FlankCut = uBodyLevels.y;
    float FlankSoftness = max(uBodyLevels.z, 0.004);
    vec3 Colour = PaletteLookup(uBodyGradient.z);
    Colour = mix(Colour, PaletteLookup(uBodyGradient.y), smoothstep(BellyCut - BellySoftness, BellyCut + BellySoftness, Level));
    Colour = mix(Colour, PaletteLookup(uBodyGradient.x), smoothstep(FlankCut - FlankSoftness, FlankCut + FlankSoftness, Level));
    return Colour;
}

Skin EvaluateSkin(float BodyS, float BodyTheta)
{
    Skin Result;
    float Level = clamp(cos(BodyTheta) * 0.5 + 0.5, 0.0, 1.0);
    vec2 Coordinates = vec2(BodyS, BodyTheta);

    vec3 Colour = EvaluateBaseGradient(Level);

    float PatchLevelMask = smoothstep(uPatchB.w - 0.08, uPatchB.w + 0.08, Level);
    ApplyPatches(Colour, Coordinates, PatchLevelMask);
    ApplyStripes(Colour, Coordinates, Level);
    ApplyBands(Colour, Coordinates, Level);
    ApplyBars(Colour, Coordinates);
    ApplyRibbon(Colour, Coordinates);
    ApplySpots(Colour, Coordinates, Level);
    ApplyMaze(Colour, Coordinates);
    ApplyMark(Colour, Coordinates, Level);

    float Glint = 0.0;
    float RoughnessShift = 0.0;
    ApplyScales(Colour, Coordinates, Glint, RoughnessShift);
    ApplySpeckle(Colour, Coordinates);
    ApplyGills(Colour, Coordinates);

    Result.Albedo = Colour;
    Result.Roughness = clamp(uBodySurface.y + RoughnessShift - Glint * 0.12, 0.04, 1.0);
    Result.Metallic = clamp(uBodySurface.z, 0.0, 1.0);
    Result.Translucency = 0.0;
    Result.Emissive = vec3(0.0);
    return Result;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                    FIN EVALUATION
//------------------------------------------------------------------------------------------------------------------------

Skin EvaluateFin(float StyleIndex, vec2 FinUv)
{
    int Slot = int(clamp(StyleIndex + 0.5, 0.0, 31.0));
    vec4 StyleA = uFinStyleA[Slot];
    vec4 StyleB = uFinStyleB[Slot];
    vec4 StyleC = uFinStyleC[Slot];
    vec4 StyleD = uFinStyleD[Slot];

    vec3 Colour = PaletteLookup(StyleA.x);
    vec3 TipColour = PaletteLookup(StyleA.y);
    float TipStart = clamp(StyleD.z, 0.0, 1.0);
    float TipMix = smoothstep(TipStart, 1.0, FinUv.y);
    Colour = mix(Colour, TipColour, TipMix);

    if (StyleB.x > 0.0)
    {
        float Coordinate = StyleB.z < 0.5 ? FinUv.y : FinUv.x;
        float Distance = abs(fract(Coordinate * StyleB.x + 0.5) - 0.5);
        float HalfWidth = StyleB.w * 0.5;
        float Mask = 1.0 - smoothstep(HalfWidth - 0.05, HalfWidth + 0.05, Distance);
        Colour = mix(Colour, PaletteLookup(StyleB.y), Mask);
    }

    if (StyleC.x > 0.0)
    {
        vec2 Grid = FinUv * StyleC.x;
        vec2 Cell = floor(Grid);
        vec2 Local = fract(Grid) - 0.5;
        float Size = StyleC.z;
        float Mask = 1.0 - smoothstep(Size - 0.05, Size + 0.05, length(Local));
        Colour = mix(Colour, PaletteLookup(StyleC.y), Mask);
    }

    float RayCount = max(StyleD.w, 1.0);
    float RayDistance = abs(fract(FinUv.x * RayCount + 0.5) - 0.5);
    float RayMask = 1.0 - smoothstep(0.03, 0.11, RayDistance);
    float EdgeMask = max(FinUv.y, abs(FinUv.x * 2.0 - 1.0) * 0.9 + FinUv.y * 0.1);
    float EdgeMix = smoothstep(0.9, 1.0, EdgeMask) * StyleD.y;
    Colour = mix(Colour, PaletteLookup(StyleA.z), EdgeMix);
    Colour = mix(Colour, PaletteLookup(StyleA.w), RayMask * StyleD.x);
    Colour *= 0.94 + 0.12 * RayMask;

    Skin Result;
    Result.Albedo = Colour;
    Result.Roughness = 0.42 + 0.1 * RayMask;
    Result.Metallic = 0.0;
    Result.Translucency = clamp(StyleC.w, 0.0, 1.0);
    Result.Emissive = vec3(0.0);
    return Result;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                    EYE EVALUATION
//------------------------------------------------------------------------------------------------------------------------

Skin EvaluateEye(float Side)
{
    int EyeSlot = Side > 0.0 ? 0 : 1;
    vec3 Centre = uEyeCentre[EyeSlot];
    vec3 Axis = normalize(uEyeAxis[EyeSlot]);
    vec3 Direction = normalize(vModelPosition - Centre);
    float CosAngle = dot(Direction, Axis);
    float PupilCos = uEyeShape.x;
    float IrisCos = uEyeShape.y;

    vec3 Reference = abs(Axis.y) > 0.92 ? vec3(0.0, 0.0, 1.0) : vec3(0.0, 1.0, 0.0);
    vec3 TangentU = normalize(cross(Reference, Axis));
    vec3 TangentV = cross(Axis, TangentU);
    float Angle = atan(dot(Direction, TangentV), dot(Direction, TangentU));

    float Fibre = 0.5 + 0.5 * sin(Angle * 26.0 + 2.2 * sin(Angle * 7.0) + 1.4 * sin(Angle * 3.0));
    vec3 IrisColour = PaletteLookup(uEyeData.x) * (0.55 + 0.75 * Fibre);
    IrisColour = mix(IrisColour, IrisColour * 0.28, smoothstep(0.2, 0.9, -CosAngle + IrisCos) );

    float IrisMask = smoothstep(IrisCos - 0.01, IrisCos + 0.015, CosAngle);
    float PupilMask = smoothstep(PupilCos - 0.01, PupilCos + 0.01, CosAngle);
    vec3 Sclera = PaletteLookup(uEyeData.w) * 0.55;
    vec3 Colour = mix(Sclera, IrisColour, IrisMask);
    Colour = mix(Colour, vec3(0.004, 0.005, 0.006), PupilMask);
    float Limbus = smoothstep(IrisCos - 0.02, IrisCos + 0.02, CosAngle) * (1.0 - smoothstep(IrisCos + 0.02, IrisCos + 0.08, CosAngle));
    Colour = mix(Colour, vec3(0.01), Limbus * 0.7 * (uEyeData.y > 0.5 ? 1.0 : 0.0));

    Skin Result;
    Result.Albedo = Colour;
    Result.Roughness = 0.055;
    Result.Metallic = 0.05;
    Result.Translucency = 0.0;
    Result.Emissive = vec3(0.0);
    return Result;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                    LIGHTING
//------------------------------------------------------------------------------------------------------------------------

vec3 EvaluateLighting(Skin Surface, vec3 Normal, vec3 View, float Occlusion)
{
    vec3 Albedo = Surface.Albedo;
    vec3 F0 = mix(vec3(0.04), Albedo, Surface.Metallic);
    float Roughness = clamp(Surface.Roughness, 0.04, 1.0);
    float Alpha = Roughness * Roughness;
    float Alpha2 = Alpha * Alpha;

    vec3 Colour = vec3(0.0);

    // Key light (unshadowed GGX + Lambert/wrap diffuse)
    {
        vec3 Light = normalize(uKeyDirection);
        vec3 Half = normalize(Light + View);
        float NdotL = max(dot(Normal, Light), 0.0);
        float NdotH = max(dot(Normal, Half), 0.0);
        float VdotH = max(dot(View, Half), 0.0);
        float NdotV = max(dot(Normal, View), 0.001);
        float Distribution = Alpha2 / (Pi * pow(NdotH * NdotH * (Alpha2 - 1.0) + 1.0, 2.0));
        float K = (Roughness + 1.0) * (Roughness + 1.0) / 8.0;
        float Geometry = (NdotL / (NdotL * (1.0 - K) + K)) * (NdotV / (NdotV * (1.0 - K) + K));
        vec3 Fresnel = F0 + (1.0 - F0) * pow(1.0 - VdotH, 5.0);
        vec3 Specular = Distribution * Geometry * Fresnel / max(4.0 * NdotL * NdotV, 0.001);
        float Wrap = max(0.0, (dot(Normal, Light) + 0.38) / 1.38);
        vec3 Diffuse = Albedo * (1.0 - Surface.Metallic) * (0.95 * NdotL + 0.12 * Wrap * Wrap);
        Colour += (Diffuse + Specular * NdotL) * uKeyColour;
    }

    // Fill light (soft, no specular)
    {
        vec3 Light = normalize(uFillDirection);
        float NdotL = max(0.0, (dot(Normal, Light) + 0.3) / 1.3);
        Colour += Albedo * (1.0 - Surface.Metallic * 0.5) * NdotL * uFillColour;
    }

    // Rim / back light (Fresnel-weighted sheen)
    {
        vec3 Light = normalize(uRimDirection);
        vec3 Half = normalize(Light + View);
        float NdotL = max(dot(Normal, Light), 0.0);
        float Rim = pow(1.0 - max(dot(Normal, View), 0.0), 3.0);
        float Back = max(dot(-Normal, Light), 0.0);
        vec3 Fresnel = F0 + (1.0 - F0) * pow(1.0 - max(dot(View, Half), 0.0), 5.0);
        float Spec = pow(max(dot(Normal, Half), 0.0), mix(64.0, 6.0, Roughness)) * 0.6;
        Colour += (Fresnel * Spec * NdotL + Albedo * (1.0 - Surface.Metallic) * Back * 0.55 + Albedo * Rim * 0.25) * uRimColour;
    }

    // Hemisphere ambient plus environment reflection
    float Up = Normal.y * 0.5 + 0.5;
    vec3 Ambient = mix(uEnvironmentBottom, uEnvironmentTop, Up) * Albedo * (1.0 - Surface.Metallic * 0.7) * 0.55;
    vec3 Reflection = reflect(-View, Normal);
    vec3 Environment = mix(uEnvironmentBottom, uEnvironmentTop, smoothstep(-0.35, 0.85, Reflection.y));
    vec3 ReflectionFresnel = F0 + (max(vec3(1.0 - Roughness), F0) - F0) * pow(1.0 - max(dot(Normal, View), 0.0), 5.0);
    Colour += Ambient * Occlusion + Environment * ReflectionFresnel * (1.0 - Roughness * 0.72) * (0.65 + 0.35 * Surface.Metallic);

    Colour += Surface.Emissive;
    return Colour;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                    MAIN
//------------------------------------------------------------------------------------------------------------------------

void main()
{
    int PartKind = int(vPart.x + 0.5);
    vec3 Normal = normalize(vWorldNormal);
    if (!gl_FrontFacing) Normal = -Normal;
    vec3 View = normalize(uCameraPosition - vWorldPosition);

    Skin Surface;
    float Occlusion = 1.0;
    vec3 GlowColour = vec3(0.0);

    if (PartKind == 0 || PartKind == 8 || PartKind == 4)
    {
        // Body, Spikes, Barbels: sample the skin pattern in body coordinates.
        float BodyS = vPart.x == 0.0 ? vUv.x : vSwimS;
        float BodyTheta = vPart.x == 0.0 ? vUv.y : (PartKind == 8 ? 0.55 : 0.35);
        Surface = EvaluateSkin(clamp(BodyS, 0.0, 1.0), BodyTheta);
        if (PartKind == 4) Surface.Roughness = min(1.0, Surface.Roughness + 0.08);
    }
    else if (PartKind == 1)
    {
        Surface = EvaluateFin(vStyle, vUv);
    }
    else if (PartKind == 2)
    {
        Surface = EvaluateEye(vPart.w);
    }
    else if (PartKind == 3)
    {
        float Along = clamp(vUv.x, 0.0, 1.0);
        vec3 Ivory = vec3(0.86, 0.80, 0.66);
        vec3 Tooth = mix(Ivory * 0.55, Ivory * 1.05, smoothstep(0.0, 0.85, Along));
        Surface.Albedo = Tooth;
        Surface.Roughness = 0.22;
        Surface.Metallic = 0.0;
        Surface.Translucency = 0.0;
        Surface.Emissive = vec3(0.0);
    }
    else if (PartKind == 5 || PartKind == 7)
    {
        // Rostrum and cephalofoil: inherit only the base colour gradient so bars and spots do not print onto them.
        float BodyTheta = vUv.y * 6.2831853 - Pi;
        float Level = clamp(cos(BodyTheta) * 0.5 + 0.5, 0.0, 1.0);
        vec3 Colour = EvaluateBaseGradient(Level);
        if (PartKind == 7) Colour = mix(Colour, PaletteLookup(uBodyGradient.x), 0.18 * smoothstep(0.35, 0.9, Level));
        Surface.Albedo = Colour;
        Surface.Roughness = clamp(uBodySurface.y, 0.04, 1.0);
        Surface.Metallic = clamp(uBodySurface.z, 0.0, 1.0);
        Surface.Translucency = 0.0;
        Surface.Emissive = vec3(0.0);
    }
    else if (PartKind == 6)
    {
        Surface.Albedo = PaletteLookup(uBodyGradient.x) * 0.55;
        Surface.Roughness = 0.5;
        Surface.Metallic = 0.0;
        Surface.Translucency = 0.0;
        Surface.Emissive = vec3(0.0);
    }
    else
    {
        // Bioluminescent esca bulb
        float Pulse = 0.72 + 0.28 * sin(uTime * 2.1 + 1.4 * sin(uTime * 0.9));
        float Noise = 0.85 + 0.15 * ValueNoise(vModelPosition.xy * 34.0 + uTime * 0.4);
        vec3 Glow = uGlow.rgb * uGlow.w * Pulse * Noise;
        float Rim = pow(1.0 - max(dot(Normal, View), 0.0), 2.2);
        Surface.Albedo = vec3(0.03, 0.05, 0.06);
        Surface.Roughness = 0.25;
        Surface.Metallic = 0.0;
        Surface.Translucency = 0.0;
        Surface.Emissive = Glow * (1.0 + Rim * 1.4);
        GlowColour = Glow;
    }

    // Iridescent sheen: view-dependent hue shimmer controlled per species.
    float Sheen = uBodyLevels.w;
    if (Sheen > 0.0)
    {
        float Facing = max(dot(Normal, View), 0.0);
        float Fresnel = pow(1.0 - Facing, 3.0);
        vec3 SheenTint = PaletteLookup(uBodySurface.x);
        float Phase = Facing * 2.6 + vUv.x * 3.4 + Normal.y * 1.3;
        vec3 Rainbow = 0.5 + 0.5 * cos(6.2831853 * (Phase + vec3(0.0, 0.33, 0.67)));
        float Iridescence = clamp(uBodySurface.w, 0.0, 1.0);
        Surface.Albedo = mix(Surface.Albedo, Surface.Albedo * 0.55 + SheenTint * 0.75, clamp(Sheen * Fresnel * 0.9, 0.0, 0.85));
        Surface.Albedo += Rainbow * Iridescence * Sheen * (0.25 + 0.55 * Fresnel);
    }

    // Belly ambient occlusion and dorsal light falloff give volume without a shadow map.
    Occlusion = mix(0.82, 1.0, smoothstep(-0.9, 0.2, Normal.y));
    if (PartKind == 1)
    {
        Surface.Albedo *= 0.92;
        Occlusion = 0.95;
    }

    vec3 Colour = EvaluateLighting(Surface, Normal, View, Occlusion);

    // Fin translucency: forward scatter glows when backlit, alpha fades toward the membrane tips.
    float Alpha = 1.0;
    if (PartKind == 1)
    {
        float Translucency = Surface.Translucency;
        float Backlight = pow(max(dot(-Normal, normalize(uKeyDirection)), 0.0), 2.0);
        Colour += Surface.Albedo * Backlight * Translucency * 0.85 * uKeyColour;
        Colour += Surface.Albedo * uFillColour * 0.35 * Translucency;
        float TipFade = smoothstep(0.08, 0.85, vUv.y);
        Alpha = mix(0.96, clamp(1.0 - Translucency * 0.72, 0.22, 0.96), TipFade);
    }
    else if (PartKind == 6)
    {
        Alpha = 0.88;
    }
    else if (PartKind == 9)
    {
        Colour += GlowColour * 0.6;
    }

    // Filmic tone map and display gamma.
    Colour = Colour * 1.06;
    Colour = (Colour * (2.51 * Colour + 0.03)) / (Colour * (2.43 * Colour + 0.59) + 0.14);
    Colour = pow(max(Colour, vec3(0.0)), vec3(1.0 / 2.2));
    FragmentColour = vec4(Colour, Alpha);
}
`;

//------------------------------------------------------------------------------------------------------------------------
//                                                    BACKGROUND SHADERS
//------------------------------------------------------------------------------------------------------------------------

export const BackgroundVertexSource = `#version 300 es
precision highp float;
layout(location = 0) in vec2 aPosition;
out vec2 vScreenUv;
void main()
{
    vScreenUv = aPosition * 0.5 + 0.5;
    gl_Position = vec4(aPosition, 0.9999, 1.0);
}
`;

export const BackgroundFragmentSource = `#version 300 es
precision highp float;

in vec2 vScreenUv;
out vec4 FragmentColour;

uniform float uTime;
uniform float uAspect;
uniform vec3 uWaterTop;
uniform vec3 uWaterBottom;
uniform vec3 uWaterGlow;
uniform vec3 uRayColour;
uniform vec4 uWaterParams; // ray strength, caustic strength, particle density, vignette

float HashValue(vec2 Point)
{
    vec3 P3 = fract(vec3(Point.xyx) * 0.1031);
    P3 += dot(P3, P3.yzx + 33.33);
    return fract((P3.x + P3.y) * P3.z);
}

float ValueNoise(vec2 Point)
{
    vec2 Cell = floor(Point);
    vec2 Local = fract(Point);
    vec2 Blend = Local * Local * (3.0 - 2.0 * Local);
    return mix(
        mix(HashValue(Cell), HashValue(Cell + vec2(1.0, 0.0)), Blend.x),
        mix(HashValue(Cell + vec2(0.0, 1.0)), HashValue(Cell + vec2(1.0, 1.0)), Blend.x),
        Blend.y);
}

float FractalNoise(vec2 Point)
{
    float Accumulator = 0.0;
    float Amplitude = 0.5;
    for (int Octave = 0; Octave < 3; Octave++)
    {
        Accumulator += Amplitude * ValueNoise(Point);
        Point *= 2.03;
        Amplitude *= 0.5;
    }
    return Accumulator;
}

void main()
{
    vec2 Uv = vScreenUv;
    float Vertical = 1.0 - Uv.y;

    // Water column gradient with a bright surface band near the top.
    vec3 Colour = mix(uWaterBottom, uWaterTop, pow(clamp(Vertical * 0.9 + 0.15, 0.0, 1.0), 1.25));
    Colour += uWaterGlow * exp(-pow((Vertical - 0.02) * 5.5, 2.0)) * 0.55;

    // Shifting caustic light: two warped noise fields interfere into soft bright cells near the surface only.
    float WarpX = FractalNoise(vec2(Uv.x * 3.1 * uAspect + uTime * 0.035, Vertical * 3.6 - uTime * 0.02));
    float WarpY = FractalNoise(vec2(Uv.x * 2.7 * uAspect - uTime * 0.03 + 4.1, Vertical * 3.2 + uTime * 0.025 + 7.3));
    float Caustic = pow(abs(sin((WarpX + WarpY) * 7.5 + uTime * 0.22)), 7.0);
    float CausticFade = smoothstep(0.55, 0.0, Vertical);
    Colour += uWaterGlow * Caustic * uWaterParams.y * CausticFade * 0.38;

    // God rays: soft slanted shafts drifting slowly, strongest near the top.
    float RayCoordinate = Uv.x * uAspect * 1.35 + Vertical * 0.38 + 0.04 * sin(uTime * 0.2 + Vertical * 2.8);
    float RayNoise = FractalNoise(vec2(RayCoordinate * 2.2 + uTime * 0.025, 2.7));
    float RayShaft = pow(clamp(0.6 - abs(fract(RayCoordinate * 0.85) - 0.5) * 1.75, 0.0, 1.0), 2.2);
    RayShaft *= smoothstep(0.25, 0.85, RayNoise) * 0.9 + 0.1;
    Colour += uRayColour * RayShaft * uWaterParams.x * smoothstep(0.92, -0.1, Vertical) * 0.42;

    // Suspended particulates drifting through the water.
    if (uWaterParams.z > 0.0)
    {
        vec2 ParticleGrid = vec2(Uv.x * uAspect, Uv.y) * 46.0;
        vec2 ParticleCell = floor(ParticleGrid);
        vec2 ParticleLocal = fract(ParticleGrid);
        float Seed = HashValue(ParticleCell);
        float Drift = uTime * (0.04 + 0.05 * Seed);
        vec2 Centre = vec2(0.25 + 0.5 * HashValue(ParticleCell + 7.1), fract(0.5 + Seed * 11.3 + Drift * 0.6));
        float Distance = length(ParticleLocal - Centre);
        float Size = (0.035 + 0.05 * HashValue(ParticleCell + 3.3)) * uWaterParams.z;
        float Particulate = (1.0 - smoothstep(0.0, Size, Distance)) * step(0.52, Seed);
        float Twinkle = 0.55 + 0.45 * sin(uTime * 1.6 + Seed * 40.0);
        Colour += uWaterGlow * Particulate * Twinkle * 0.55;
    }

    // Vignette pulls the eye toward the specimen.
    float Vignette = smoothstep(0.35, 1.05, length((Uv - 0.5) * vec2(1.05, 1.0)) * 1.45);
    Colour *= 1.0 - Vignette * uWaterParams.w;

    Colour = (Colour * (2.51 * Colour + 0.03)) / (Colour * (2.43 * Colour + 0.59) + 0.14);
    Colour = pow(max(Colour, vec3(0.0)), vec3(1.0 / 2.2));
    FragmentColour = vec4(Colour, 1.0);
}
`;
