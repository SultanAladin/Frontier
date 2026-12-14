/*============================================================================================================================================
                                                          FISHSCHEMA.JS
============================================================================================================================================*/
// 🧩 Species specification normalisation: fills pattern defaults and packs every procedural species recipe into palette, pattern, fin and motion uniforms.

import { DecodeHexLinear, ClampRange } from "./ProfileCurves.js";
import { MaxFinStyles, PaletteCapacity, MaxBars } from "./FishShaders.js";

//------------------------------------------------------------------------------------------------------------------------
//                                                    DEFAULT SPECIFICATIONS
//------------------------------------------------------------------------------------------------------------------------

function DefaultPattern()
{
    return {
        Body: { BellyCut: 0.28, BellySoftness: 0.05, FlankCut: 0.62, FlankSoftness: 0.08 },
        Surface: { Roughness: 0.34, Metallic: 0.12, Sheen: 0.0, SheenTint: 0, Iridescence: 0.0 },
        Stripe: { Count: 0, Colour: 0, Width: 0.28, Softness: 0.06, Slant: 0, Warp: 0, WarpFrequency: 2, Level: 0 },
        Band: { Count: 0, Colour: 0, Width: 0.28, Softness: 0.05, WaveAmplitude: 0, WaveFrequency: 1, WavePhase: 0, Level: 0 },
        Bar: { Bars: [], EdgeColour: 0, EdgeWidth: 0, Softness: 0.02 },
        Ribbon: { Centre: 0.35, Slope: 0, WaveAmplitude: 0, WaveFrequency: 0, HalfWidth: 0.0, OuterColour: 0, InnerColour: 0, InnerFraction: 0 },
        Spot: { Count: 0, Colour: 0, Size: 0.4, Jitter: 0.7, Aspect: 1, Hollow: 0, LevelMin: -0.1, LevelMax: 1.1, LineStrength: 0, LineColour: 0, LineWidth: 0.05 },
        Patch: { Scale: 0, PrimaryColour: 0, SecondaryColour: -1, Threshold: 0.5, Warp: 1.2, SecondaryThreshold: 0, Seed: 1, LevelMin: -0.1, ThirdScale: 0, ThirdColour: 0, ThirdThreshold: 0.55, ThirdSeed: 1 },
        Maze: { Enabled: false, Scale: 1.4, LineColour: 0, Width: 0.22, Warp: 1.0, Contrast: 0.9, HaloColour: 0, HaloWidth: 3.0 },
        Mark: { Enabled: false, S: 0.08, Theta: 0, RadiusS: 0.06, RadiusTheta: 0.55, Colour: 0, EdgeColour: 0, EdgeThickness: 0.25, LevelMin: -0.2, LevelMax: 1.2 },
        Scale: { Enabled: false, Count: 34, Strength: 0.3, RoughnessJitter: 0.5, OutlineColour: 0, Aspect: 0.9 },
        Speckle: { Frequency: 48, Colour: 0, Strength: 0.0 },
        Gill: { Count: 3, FirstS: 0.145, Spacing: 0.022, Span: 0.42, Colour: 0, Darkness: 0.45, Slant: 0.18, Curve: 0.25 },
        Glow: { Colour: 0, Intensity: 0.0 },
        Eye: {
            Iris: 0,
            Limbus: 0,
            PupilCos: 0.955,
            IrisCos: 0.46,
        },
    };
}

function MergePattern(Base, Override)
{
    const Output = {};
    for (const Group of Object.keys(Base))
    {
        const BaseGroup = Base[Group];
        const OverrideGroup = Override ? Override[Group] : undefined;
        if (Array.isArray(BaseGroup))
        {
            Output[Group] = Array.isArray(OverrideGroup) ? OverrideGroup : BaseGroup;
        }
        else if (BaseGroup && typeof BaseGroup === "object")
        {
            Output[Group] = Object.assign({}, BaseGroup, OverrideGroup || {});
        }
        else
        {
            Output[Group] = OverrideGroup !== undefined ? OverrideGroup : BaseGroup;
        }
    }
    for (const Group of Object.keys(Override || {}))
    {
        if (!(Group in Output)) Output[Group] = Override[Group];
    }
    return Output;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                    PALETTE PACKING
//------------------------------------------------------------------------------------------------------------------------

function PackPalette(Colours)
{
    const Output = new Float32Array(PaletteCapacity * 3);
    for (let Index = 0; Index < PaletteCapacity; Index++)
    {
        const Hex = Colours[Math.min(Index, Colours.length - 1)] || "#808080";
        const Linear = DecodeHexLinear(Hex);
        Output[Index * 3] = Linear[0];
        Output[Index * 3 + 1] = Linear[1];
        Output[Index * 3 + 2] = Linear[2];
    }
    return Output;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                    UNIFORM PACKING
//------------------------------------------------------------------------------------------------------------------------

// Derive a deterministic, species-specific mutation from a seed: shifts palette ordering, pattern thresholds and colour slots.
// 📝 Seeds are used by the viewer's variation slider and by validate/capture scripts to show a species' morphological range.
function DeriveSeedVariation(Species, SeedValue)
{
    const Base = (Species.Seed ?? 1) >>> 0;
    const Chosen = SeedValue === undefined || SeedValue === null ? Base : SeedValue >>> 0;
    if (Chosen === Base || Chosen <= 1) return { Seed: Chosen, Active: false };

    // Simple deterministic 32-bit mixer so every seed gives a repeatable, well-spread pattern.
    let Mix = (Chosen * 2654435761 + Base * 40503) >>> 0;
    const Next = () =>
    {
        Mix = (Mix + 0x6d2b79f5) >>> 0;
        let T = Mix;
        T = Math.imul(T ^ (T >>> 15), T | 1);
        T ^= T + Math.imul(T ^ (T >>> 7), T | 61);
        return ((T ^ (T >>> 14)) >>> 0) / 4294967296;
    };
    const Signed = (Amplitude) => (Next() * 2 - 1) * Amplitude;
    return {
        Seed: Chosen,
        Active: true,
        DepthScale: 1 + Signed(0.12),
        WidthScale: 1 + Signed(0.14),
        PatternShift: Math.floor(Next() * 97) + 3,
        ThresholdShift: Signed(0.12),
        BarShift: Signed(0.035),
        SpotJitter: Next(),
        PaletteShift: Math.floor(Next() * 7),
        HueShift: Signed(0.04),
        SaturationScale: 1 + Signed(0.16),
    };
}

// Rotate the non-anchor palette entries by a seed-derived number of slots; the first three body-gradient slots stay in place.
function RotatePalette(Colours, Shift)
{
    if (!Shift || Colours.length <= 4) return Colours;
    const Output = Colours.slice();
    const Start = 4;
    const Count = Colours.length - Start;
    for (let Index = 0; Index < Count; Index++)
    {
        Output[Start + Index] = Colours[Start + ((Index + Shift) % Count)];
    }
    return Output;
}

export function NormalizeSpeciesSpecification(Species, SeedValue)
{
    const Variation = DeriveSeedVariation(Species, SeedValue);
    let Pattern = MergePattern(DefaultPattern(), Species.Pattern || {});
    let Palette = (Species.Palette || ["#8a98a8", "#4e5c6c", "#d6dde4"]).slice();

    if (Variation.Active)
    {
        // Pattern seeds and thresholds move so spots, patches and bars land differently for every seed.
        Pattern.Patch = Object.assign({}, Pattern.Patch, {
            Seed: Pattern.Patch.Seed + Variation.PatternShift,
            Threshold: ClampRange(0.25, 0.78, Pattern.Patch.Threshold + Variation.ThresholdShift),
            Warp: Math.max(0.2, Pattern.Patch.Warp * (1 + Variation.ThresholdShift * 0.8)),
            ThirdSeed: Pattern.Patch.ThirdSeed + Variation.PatternShift,
            ThirdThreshold: ClampRange(0.3, 0.8, Pattern.Patch.ThirdThreshold + Variation.ThresholdShift * 0.7),
        });
        if (Pattern.Spot.Count > 0)
        {
            Pattern.Spot = Object.assign({}, Pattern.Spot, {
                Jitter: ClampRange(0.25, 1.0, Pattern.Spot.Jitter + Variation.BarShift),
                Size: Math.max(0.05, Pattern.Spot.Size * (1 + Variation.ThresholdShift * 0.5)),
            });
        }
        if (Pattern.Bar.Bars.length > 0)
        {
            Pattern.Bar = Object.assign({}, Pattern.Bar, {
                Bars: Pattern.Bar.Bars.map((Bar, Index) =>
                {
                    const Shifted = ClampRange(0.03, 0.97, Bar[0] + Math.sin(Variation.PatternShift * 0.7 + Index * 1.9) * Variation.BarShift);
                    return [Shifted, Bar[1], Bar[2], Bar[3]];
                }),
            });
        }
        if (Pattern.Stripe.Count > 0)
        {
            Pattern.Stripe = Object.assign({}, Pattern.Stripe, {
                Count: Math.max(1, Math.round(Pattern.Stripe.Count * (1 + Variation.ThresholdShift * 0.4))),
            });
        }
        if (Pattern.Band.Count > 0)
        {
            Pattern.Band = Object.assign({}, Pattern.Band, {
                Count: Math.max(1, Math.round(Pattern.Band.Count * (1 + Variation.ThresholdShift * 0.4))),
            });
        }
        if (Pattern.Maze.Enabled)
        {
            Pattern.Maze = Object.assign({}, Pattern.Maze, { Warp: Math.max(0.4, Pattern.Maze.Warp * (1 + Variation.ThresholdShift)) });
        }
        // 📝 Palette rotation is applied before packing; body gradient indices 0..2 are untouched so countershading survives.
        Palette = RotatePalette(Palette, Variation.PaletteShift);
        Palette = Palette.map((Hex, Index) =>
        {
            if (Index < 3) return Hex;
            return ShiftHexTone(Hex, Variation.HueShift, Variation.SaturationScale);
        });
    }

    const Behaviour = Object.assign(
        {
            SwimAmplitude: 0.035,
            SwimSpeed: 1.0,
            SwimWave: 5.2,
            SwimBaseWeight: 0.16,
            SwimTailWeight: 1.0,
            FlutterScale: 1.0,
            FinFlutter: 0.006,
            BarbelSway: 0.012,
        },
        Species.Behaviour || {},
    );

    const PaletteLinear = PackPalette(Palette);

    const BodyGradient = [Pattern.Body.FlankIndex ?? 0, Pattern.Body.MidIndex ?? 1, Pattern.Body.BellyIndex ?? 2, Pattern.Body.BellyCut];
    const BodyLevels = [Pattern.Body.BellySoftness, Pattern.Body.FlankCut, Pattern.Body.FlankSoftness, Pattern.Surface.Sheen];
    const BodySurface = [Pattern.Surface.SheenTint ?? 0, Pattern.Surface.Roughness, Pattern.Surface.Metallic, Pattern.Surface.Iridescence];

    const StripeA = [Pattern.Stripe.Count, Pattern.Stripe.Colour, Pattern.Stripe.Width, Pattern.Stripe.Softness];
    const StripeB = [Pattern.Stripe.Slant, Pattern.Stripe.Warp, Pattern.Stripe.WarpFrequency, Pattern.Stripe.Level];

    const BandA = [Pattern.Band.Count, Pattern.Band.Colour, Pattern.Band.Width, Pattern.Band.Softness];
    const BandB = [Pattern.Band.WaveAmplitude, Pattern.Band.WaveFrequency, Pattern.Band.WavePhase, Pattern.Band.Level];

    const BarData = new Float32Array(MaxBars * 4);
    const BarList = Pattern.Bar.Bars || [];
    const BarCount = Math.min(MaxBars, BarList.length);
    for (let Index = 0; Index < MaxBars; Index++)
    {
        const Entry = BarList[Index] || [0, 0, 0, 0];
        // Entry: [positionS, halfWidth, colourIndex, taper]
        BarData[Index * 4] = Entry[0];
        BarData[Index * 4 + 1] = Entry[1];
        BarData[Index * 4 + 2] = Entry[2];
        BarData[Index * 4 + 3] = Entry[3] ?? 0;
    }
    const BarEdge = [Pattern.Bar.EdgeColour, Pattern.Bar.EdgeWidth, BarCount, Pattern.Bar.Softness];

    const RibbonA = [Pattern.Ribbon.Centre, Pattern.Ribbon.Slope, Pattern.Ribbon.WaveAmplitude, Pattern.Ribbon.WaveFrequency];
    const RibbonB = [Pattern.Ribbon.HalfWidth, Pattern.Ribbon.OuterColour, Pattern.Ribbon.InnerColour, Pattern.Ribbon.InnerFraction];

    const SpotA = [Pattern.Spot.Count, Pattern.Spot.Colour, Pattern.Spot.Size, Pattern.Spot.Jitter];
    const SpotB = [Pattern.Spot.Aspect, Pattern.Spot.Hollow, Pattern.Spot.LevelMin, Pattern.Spot.LevelMax];
    const SpotLines = [Pattern.Spot.LineStrength, Pattern.Spot.LineColour, Pattern.Spot.LineWidth, Pattern.Spot.LineStrength > 0 ? 1 : 0];

    const PatchA = [Pattern.Patch.Scale, Pattern.Patch.PrimaryColour, Pattern.Patch.SecondaryColour, Pattern.Patch.Threshold];
    const PatchB = [Pattern.Patch.Warp, Pattern.Patch.SecondaryThreshold, Pattern.Patch.Seed, Pattern.Patch.LevelMin];
    const PatchC = [Pattern.Patch.ThirdScale, Pattern.Patch.ThirdColour, Pattern.Patch.ThirdThreshold, Pattern.Patch.ThirdSeed];

    const MazeA = [Pattern.Maze.Scale, Pattern.Maze.LineColour, Pattern.Maze.Width, Pattern.Maze.Warp];
    const MazeB = [Pattern.Maze.Contrast, Pattern.Maze.HaloColour, Pattern.Maze.HaloWidth, Pattern.Maze.Enabled ? 1 : 0];

    const MarkA = [Pattern.Mark.S, Pattern.Mark.Theta, Pattern.Mark.RadiusS, Pattern.Mark.RadiusTheta];
    const MarkB = [Pattern.Mark.Colour, Pattern.Mark.EdgeColour, Pattern.Mark.EdgeThickness, Pattern.Mark.Enabled ? 1 : 0];
    const MarkC = [Pattern.Mark.LevelMin, Pattern.Mark.LevelMax, 0, 0];

    const ScaleA = [Pattern.Scale.Count, Pattern.Scale.Strength, 0, Pattern.Scale.RoughnessJitter];
    const ScaleB = [Pattern.Scale.OutlineColour, 0, Pattern.Scale.Aspect, Pattern.Scale.Enabled ? 1 : 0];

    const Speckle = [Pattern.Speckle.Frequency, Pattern.Speckle.Colour, 0, Pattern.Speckle.Strength];

    const GillA = [Pattern.Gill.Count, Pattern.Gill.FirstS, Pattern.Gill.Spacing, Pattern.Gill.Span];
    const GillB = [Pattern.Gill.Colour, Pattern.Gill.Darkness, Pattern.Gill.Slant, Pattern.Gill.Curve];

    const GlowLinear = DecodeHexLinear(Palette[Pattern.Glow.Colour] || "#61f4ff");
    const Glow = [GlowLinear[0], GlowLinear[1], GlowLinear[2], Pattern.Glow.Intensity];

    const EyeShape = [Pattern.Eye.PupilCos, Pattern.Eye.IrisCos, 0, 0];
    const EyeData = [Pattern.Eye.Iris, Pattern.Eye.Limbus, 0, Pattern.Eye.Sclera ?? 3];

    const FinStyles = (Species.Fins || []).map((Fin) =>
    {
        const Style = Object.assign(
            {
                BaseIndex: 5,
                TipIndex: 5,
                EdgeIndex: 3,
                RayIndex: 3,
                Translucency: 0.22,
                RayLine: 0.2,
                EdgeStrength: 0.0,
                TipStart: 0.45,
                Bands: 0,
                BandIndex: 1,
                BandAxis: 0,
                BandWidth: 0.35,
                SpotCount: 0,
                SpotIndex: 1,
                SpotSize: 0.16,
                RayCount: Fin.RayCount ?? 10,
            },
            Species.FinStyle || {},
            Fin.Style || {},
        );
        return {
            A: [Style.BaseIndex, Style.TipIndex, Style.EdgeIndex, Style.RayIndex],
            B: [Style.Bands, Style.BandIndex, Style.BandAxis, Style.BandWidth],
            C: [Style.SpotCount, Style.SpotIndex, Style.SpotSize, Style.Translucency],
            D: [Style.RayLine, Style.EdgeStrength, Style.TipStart, Style.RayCount],
        };
    });
    while (FinStyles.length < MaxFinStyles)
    {
        FinStyles.push({ A: [5, 5, 3, 3], B: [0, 0, 0, 0.35], C: [0, 0, 0, 0.2], D: [0.2, 0, 0.45, 8] });
    }

    const UniformProfile = {
        Palette: PaletteLinear,
        BodyGradient,
        BodyLevels,
        BodySurface,
        StripeA,
        StripeB,
        BandA,
        BandB,
        BarData,
        BarEdge,
        RibbonA,
        RibbonB,
        SpotA,
        SpotB,
        SpotLines,
        PatchA,
        PatchB,
        PatchC,
        MazeA,
        MazeB,
        MarkA,
        MarkB,
        MarkC,
        ScaleA,
        ScaleB,
        Speckle,
        GillA,
        GillB,
        Glow,
        EyeShape,
        EyeData,
        FinStyleA: FinStyles.map((Entry) => Entry.A),
        FinStyleB: FinStyles.map((Entry) => Entry.B),
        FinStyleC: FinStyles.map((Entry) => Entry.C),
        FinStyleD: FinStyles.map((Entry) => Entry.D),
    };

    return {
        Species,
        Pattern,
        Behaviour,
        UniformProfile,
        HammerS: Species.Hammer?.S ?? 0.06,
        Variation,
    };
}

// Shift a hex colour's lightness and saturation slightly while keeping its hue family; used only for seeded variants.
function ShiftHexTone(Hex, HueShift, SaturationScale)
{
    const Match = /^#([0-9a-fA-F]{6})$/.exec(Hex);
    if (!Match) return Hex;
    const Value = parseInt(Match[1], 16);
    let Red = ((Value >> 16) & 255) / 255;
    let Green = ((Value >> 8) & 255) / 255;
    let Blue = (Value & 255) / 255;
    const Maximum = Math.max(Red, Green, Blue);
    const Minimum = Math.min(Red, Green, Blue);
    let Lightness = (Maximum + Minimum) * 0.5;
    let Saturation = Maximum === Minimum ? 0 : (Maximum - Minimum) / (1 - Math.abs(2 * Lightness - 1));
    let Hue = 0;
    if (Maximum !== Minimum)
    {
        if (Maximum === Red) Hue = ((Green - Blue) / (Maximum - Minimum)) % 6;
        else if (Maximum === Green) Hue = (Blue - Red) / (Maximum - Minimum) + 2;
        else Hue = (Red - Green) / (Maximum - Minimum) + 4;
        Hue = ((Hue * 60) + HueShift * 360 + 360) % 360;
    }
    Saturation = Math.min(1, Math.max(0, Saturation * SaturationScale));
    Lightness = Math.min(0.92, Math.max(0.06, Lightness));
    const Chroma = (1 - Math.abs(2 * Lightness - 1)) * Saturation;
    const Component = Chroma * (1 - Math.abs((Hue / 60) % 2 - 1));
    const Offset = Lightness - Chroma / 2;
    let SecondRed = 0, SecondGreen = 0, SecondBlue = 0;
    if (Hue < 60) { SecondRed = Chroma; SecondGreen = Component; }
    else if (Hue < 120) { SecondRed = Component; SecondGreen = Chroma; }
    else if (Hue < 180) { SecondGreen = Chroma; SecondBlue = Component; }
    else if (Hue < 240) { SecondGreen = Component; SecondBlue = Chroma; }
    else if (Hue < 300) { SecondRed = Component; SecondBlue = Chroma; }
    else { SecondRed = Chroma; SecondBlue = Component; }
    const ToByte = (Channel) => Math.max(0, Math.min(255, Math.round((Channel + Offset) * 255)));
    const Encode = (Channel) => Channel.toString(16).padStart(2, "0");
    return "#" + Encode(ToByte(SecondRed)) + Encode(ToByte(SecondGreen)) + Encode(ToByte(SecondBlue));
}

export function ClampSwimSettings(Species)
{
    const Behaviour = Species.Behaviour || {};
    return {
        Amplitude: ClampRange(0, 0.22, Behaviour.SwimAmplitude ?? 0.035),
        Speed: ClampRange(0.1, 3.0, Behaviour.SwimSpeed ?? 1.0),
        Wave: ClampRange(1.0, 14.0, Behaviour.SwimWave ?? 5.2),
        BaseWeight: ClampRange(0, 1, Behaviour.SwimBaseWeight ?? 0.16),
        TailWeight: ClampRange(0, 2.2, Behaviour.SwimTailWeight ?? 1.0),
        FlutterScale: ClampRange(0, 8, Behaviour.FlutterScale ?? 1.0),
    };
}
