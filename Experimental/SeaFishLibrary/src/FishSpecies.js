/*============================================================================================================================================
                                                          FISHSPECIES.JS
============================================================================================================================================*/
// 🧩 Procedural sea fish catalogue: 36 species recipes across sharks, koi, tiger fish and exotic reef, ornamental and deep-sea forms.


//------------------------------------------------------------------------------------------------------------------------
//                                                    SHARED FIN STYLE SHORTCUTS
//------------------------------------------------------------------------------------------------------------------------

const SoftFin = { BaseIndex: 0, TipIndex: 0, EdgeIndex: 3, RayIndex: 3, Translucency: 0.24, RayLine: 0.2, EdgeStrength: 0.0, TipStart: 0.5 };

function KoiBaseFins(SpeciesFinStyle, CaudalExtra = {})
{
    return {
        FinStyle: SpeciesFinStyle,
        Fins: [
            { Type: "Dorsal", StartS: 0.36, EndS: 0.68, Height: 0.105, Sweep: 0.5, RayCount: 13, RaySteps: 10, LengthProfile: [[0, 0.52], [0.15, 1.0], [0.5, 0.94], [0.86, 0.58], [1, 0.12]], Flutter: 0.006 },
            { Type: "Pectoral", PositionS: 0.265, Width: 0.105, Span: 0.185, Sweep: 0.55, Fan: 0.34, Droop: 0.28, RayCount: 12, LengthProfile: [[0, 0.66], [0.3, 1.0], [0.7, 0.86], [1, 0.42]], Flutter: 0.005 },
            { Type: "Pelvic", PositionS: 0.56, Width: 0.055, Span: 0.12, Sweep: 0.55, Fan: 0.3, Droop: 0.3, RayCount: 7, Flutter: 0.005 },
            { Type: "Anal", StartS: 0.74, EndS: 0.8, Height: 0.078, Sweep: 0.5, RayCount: 7, LengthProfile: [[0, 0.55], [0.3, 1.0], [0.75, 0.72], [1, 0.16]], Flutter: 0.005 },
            { Type: "Caudal", Shape: "Forked", Length: 0.26, Fan: 44, RootFraction: 0.62, RayCount: 17, Flutter: 0.009, FlutterWaves: 1.8, ...CaudalExtra },
        ],
    };
}

const KoiBody = {
    HalfHeight: [[0, 0.012], [0.03, 0.05], [0.1, 0.092], [0.22, 0.132], [0.4, 0.15], [0.58, 0.135], [0.75, 0.098], [0.9, 0.06], [1, 0.042]],
    HalfWidth: [[0, 0.01], [0.03, 0.042], [0.1, 0.072], [0.22, 0.088], [0.4, 0.092], [0.58, 0.082], [0.75, 0.058], [0.9, 0.034], [1, 0.022]],
    CrossSectionExponent: 2.1,
};

const KoiEyes = { S: 0.088, Theta: 1.12, Radius: 0.0175, Socket: 0.34, ForwardTilt: 0.3 };
const KoiBarbels = [
    { S: 0.045, Theta: 0.98, Length: 0.07, Radius: 0.005, Forward: 1.0, Outward: 0.55, Droop: 0.2, Sides: 2, Sway: 1.0 },
];
const KoiBehaviour = { SwimAmplitude: 0.026, SwimSpeed: 0.85, SwimWave: 4.6, SwimBaseWeight: 0.2, SwimTailWeight: 1.0, FlutterScale: 1.2, FinFlutter: 0.007, BarbelSway: 0.012 };
const KoiGills = { Count: 3, FirstS: 0.155, Spacing: 0.02, Span: 0.44, Colour: 5, Darkness: 0.22, Slant: 0.16, Curve: 0.2 };

//------------------------------------------------------------------------------------------------------------------------
//                                                    SHARK SPECIES
//------------------------------------------------------------------------------------------------------------------------

const GreatWhiteShark = {
    Id: "great-white-shark",
    Name: "Great white shark",
    Section: "Sharks",
    Environment: "DeepReef",
    Seed: 11,
    Body: {
        HalfHeight: [[0, 0.005], [0.025, 0.022], [0.07, 0.052], [0.15, 0.084], [0.28, 0.118], [0.42, 0.136], [0.56, 0.126], [0.72, 0.09], [0.86, 0.056], [0.96, 0.033], [1, 0.027]],
        HalfWidth: [[0, 0.005], [0.025, 0.02], [0.07, 0.054], [0.15, 0.084], [0.28, 0.112], [0.42, 0.122], [0.56, 0.104], [0.72, 0.07], [0.86, 0.04], [0.96, 0.022], [1, 0.016]],
        CrossSectionExponent: 2.15,
        Ridges: { Strength: 0.012, Width: 0.06, Count: 2, StartS: 0.58, EndS: 0.97 },
    },
    Palette: ["#5f6e7c", "#8b98a4", "#eef1f2", "#202a33", "#27455c", "#cfd7dc", "#3d4a56", "#a9b4bd"],
    Pattern: {
        Body: { FlankIndex: 0, MidIndex: 1, BellyIndex: 2, BellyCut: 0.43, BellySoftness: 0.07, FlankCut: 0.68, FlankSoftness: 0.12 },
        Surface: { Roughness: 0.3, Metallic: 0.12, Sheen: 0.16, SheenTint: 5, Iridescence: 0.0 },
        Scale: { Enabled: true, Count: 44, Strength: 0.12, RoughnessJitter: 0.45, OutlineColour: 6, Aspect: 0.85 },
        Speckle: { Frequency: 52, Colour: 6, Strength: 0.14 },
        Gill: { Count: 5, FirstS: 0.158, Spacing: 0.023, Span: 0.38, Colour: 3, Darkness: 0.45, Slant: 0.14, Curve: 0.22 },
        Eye: { Iris: 4, Limbus: 1, PupilCos: 0.935, IrisCos: 0.52, Sclera: 5 },
    },
    FinStyle: { BaseIndex: 0, TipIndex: 0, EdgeIndex: 3, RayIndex: 6, Translucency: 0.04, RayLine: 0.06, EdgeStrength: 0.45, EdgeStrengthDark: 0.5, TipStart: 0.72 },
    Fins: [
        { Type: "Dorsal", StartS: 0.33, EndS: 0.445, Height: 0.2, Sweep: 0.62, RayCount: 10, RaySteps: 8, LengthProfile: [[0, 0.44], [0.16, 1.0], [0.58, 0.64], [1, 0.14]], Flutter: 0.0012 },
        { Type: "Dorsal", StartS: 0.765, EndS: 0.825, Height: 0.05, Sweep: 0.66, RayCount: 5, RaySteps: 6, LengthProfile: [[0, 0.5], [0.25, 1.0], [1, 0.2]], Flutter: 0.0012 },
        { Type: "Pectoral", PositionS: 0.235, Width: 0.115, Span: 0.31, Sweep: 0.66, Fan: 0.3, Droop: 0.3, RayCount: 12, LengthProfile: [[0, 0.38], [0.2, 0.86], [0.46, 1.0], [0.76, 0.74], [1, 0.24]], Flutter: 0.0012 },
        { Type: "Pelvic", PositionS: 0.565, Width: 0.05, Span: 0.125, Sweep: 0.6, Fan: 0.3, Droop: 0.3, RayCount: 6, Flutter: 0.0012 },
        { Type: "Anal", StartS: 0.735, EndS: 0.79, Height: 0.05, Sweep: 0.62, RayCount: 5, RaySteps: 6, Flutter: 0.0012 },
        { Type: "Caudal", Shape: "Lunate", Length: 0.3, Upper: 1.16, Lower: 0.86, Fan: 37, RootFraction: 0.84, RayCount: 16, Flutter: 0.0012, Style: { EdgeStrength: 0.55, EdgeIndex: 3 } },
    ],
    Eyes: { S: 0.07, Theta: 1.06, Radius: 0.014, Socket: 0.36, ForwardTilt: 0.22 },
    Teeth: { S: 0.052, PerRow: 11, Rows: 2, PerRowRow2: 8, Length: 0.016, Width: 0.012, RowSpacing: 0.011, Arc: 0.7, Tilt: 0.42, Shape: "Blade", Sides: 4 },
    Behaviour: { SwimAmplitude: 0.032, SwimSpeed: 0.72, SwimWave: 4.8, SwimBaseWeight: 0.12, SwimTailWeight: 1.05, FlutterScale: 1.0, FinFlutter: 0.0012 },
};

const TigerShark = {
    Id: "tiger-shark",
    Name: "Tiger shark",
    Section: "Sharks",
    Environment: "DeepReef",
    Seed: 12,
    Body: {
        HalfHeight: [[0, 0.015], [0.035, 0.048], [0.11, 0.088], [0.24, 0.122], [0.4, 0.142], [0.58, 0.128], [0.74, 0.092], [0.87, 0.058], [0.96, 0.034], [1, 0.028]],
        HalfWidth: [[0, 0.014], [0.035, 0.036], [0.11, 0.082], [0.24, 0.112], [0.4, 0.126], [0.58, 0.108], [0.74, 0.072], [0.87, 0.042], [0.96, 0.024], [1, 0.018]],
        CrossSectionExponent: 2.2,
    },
    Palette: ["#6f6e5a", "#9a9781", "#f0eee0", "#33321f", "#14140c", "#d9d4b8", "#4c4a35", "#c2bc9e"],
    Pattern: {
        Body: { FlankIndex: 0, MidIndex: 1, BellyIndex: 2, BellyCut: 0.42, BellySoftness: 0.07, FlankCut: 0.66, FlankSoftness: 0.12 },
        Surface: { Roughness: 0.34, Metallic: 0.1, Sheen: 0.12, SheenTint: 5, Iridescence: 0.0 },
        Bar: {
            Bars: [[0.17, 0.017, 3, 0.4], [0.24, 0.021, 3, 0.38], [0.31, 0.02, 3, 0.4], [0.38, 0.022, 3, 0.42], [0.45, 0.022, 3, 0.42], [0.52, 0.021, 3, 0.44], [0.59, 0.02, 3, 0.44], [0.66, 0.018, 3, 0.46], [0.73, 0.016, 3, 0.46], [0.8, 0.013, 3, 0.5], [0.86, 0.011, 3, 0.52]],
            EdgeColour: 0, EdgeWidth: 0, Softness: 0.022,
        },
        Spot: { Count: 30, Colour: 3, Size: 0.2, Jitter: 0.95, Aspect: 1, LevelMin: 0.56, LevelMax: 1.1 },
        Scale: { Enabled: true, Count: 46, Strength: 0.1, RoughnessJitter: 0.4, OutlineColour: 6, Aspect: 0.85 },
        Gill: { Count: 5, FirstS: 0.165, Spacing: 0.023, Span: 0.38, Colour: 3, Darkness: 0.42, Slant: 0.14, Curve: 0.22 },
        Eye: { Iris: 4, Limbus: 1, PupilCos: 0.93, IrisCos: 0.56, Sclera: 5 },
    },
    FinStyle: { BaseIndex: 0, TipIndex: 0, EdgeIndex: 3, RayIndex: 6, Translucency: 0.04, RayLine: 0.06, EdgeStrength: 0.4, TipStart: 0.72 },
    Fins: [
        { Type: "Dorsal", StartS: 0.36, EndS: 0.475, Height: 0.165, Sweep: 0.66, RayCount: 10, RaySteps: 8, LengthProfile: [[0, 0.5], [0.16, 1.0], [0.6, 0.62], [1, 0.14]], Flutter: 0.0012 },
        { Type: "Dorsal", StartS: 0.775, EndS: 0.832, Height: 0.046, Sweep: 0.66, RayCount: 5, RaySteps: 6, Flutter: 0.0012 },
        { Type: "Pectoral", PositionS: 0.25, Width: 0.135, Span: 0.26, Sweep: 0.42, Fan: 0.42, Droop: 0.22, RayCount: 12, LengthProfile: [[0, 0.56], [0.24, 1.0], [0.68, 0.72], [1, 0.28]], Flutter: 0.0012 },
        { Type: "Pelvic", PositionS: 0.57, Width: 0.05, Span: 0.12, Sweep: 0.52, Fan: 0.3, Droop: 0.26, RayCount: 6, Flutter: 0.0012 },
        { Type: "Anal", StartS: 0.745, EndS: 0.798, Height: 0.046, Sweep: 0.62, RayCount: 5, RaySteps: 6, Flutter: 0.0012 },
        { Type: "Caudal", Shape: "Lunate", Length: 0.29, Upper: 1.2, Lower: 0.86, Fan: 36, RootFraction: 0.82, RayCount: 16, Flutter: 0.0012 },
    ],
    Eyes: { S: 0.085, Theta: 1.02, Radius: 0.015, Socket: 0.36, ForwardTilt: 0.22 },
    Teeth: { S: 0.068, PerRow: 10, Rows: 2, PerRowRow2: 8, Length: 0.022, Width: 0.017, RowSpacing: 0.013, Arc: 0.66, Tilt: 0.36, Shape: "Blade", Sides: 4 },
    Barbels: [{ S: 0.045, Theta: 2.2, Length: 0.035, Radius: 0.004, Forward: 0.9, Outward: 0.4, Droop: 0.4, Sides: 2, Sway: 0.7 }],
    Behaviour: { SwimAmplitude: 0.035, SwimSpeed: 0.68, SwimWave: 4.6, SwimBaseWeight: 0.12, SwimTailWeight: 1.05, FlutterScale: 1.0, FinFlutter: 0.0012 },
};

const WhaleShark = {
    Id: "whale-shark",
    Name: "Whale shark",
    Section: "Sharks",
    Environment: "DeepReef",
    Seed: 13,
    Body: {
        HalfHeight: [[0, 0.02], [0.025, 0.05], [0.09, 0.085], [0.22, 0.118], [0.4, 0.142], [0.58, 0.128], [0.74, 0.094], [0.87, 0.06], [0.96, 0.036], [1, 0.03]],
        HalfWidth: [[0, 0.028], [0.03, 0.07], [0.1, 0.11], [0.24, 0.132], [0.42, 0.142], [0.58, 0.118], [0.74, 0.078], [0.88, 0.044], [0.97, 0.024], [1, 0.018]],
        CrossSectionExponent: 2.5,
        Ridges: { Strength: 0.028, Width: 0.42, Count: 3, StartS: 0.2, EndS: 0.95 },
    },
    Palette: ["#2f4f68", "#4c7590", "#e4edf1", "#16293a", "#0d1823", "#cfe1e8", "#7ea4b8", "#9fc0cd"],
    Pattern: {
        Body: { FlankIndex: 0, MidIndex: 1, BellyIndex: 2, BellyCut: 0.36, BellySoftness: 0.07, FlankCut: 0.62, FlankSoftness: 0.14 },
        Surface: { Roughness: 0.36, Metallic: 0.14, Sheen: 0.1, SheenTint: 5, Iridescence: 0.0 },
        Spot: { Count: 19, Colour: 5, Size: 0.24, Jitter: 0.88, Aspect: 0.92, LevelMin: 0.06, LevelMax: 1.15, LineStrength: 0.62, LineColour: 6, LineWidth: 0.06 },
        Scale: { Enabled: true, Count: 40, Strength: 0.08, RoughnessJitter: 0.4, OutlineColour: 6, Aspect: 0.85 },
        Gill: { Count: 5, FirstS: 0.14, Spacing: 0.03, Span: 0.42, Colour: 3, Darkness: 0.4, Slant: 0.1, Curve: 0.18 },
        Eye: { Iris: 4, Limbus: 1, PupilCos: 0.94, IrisCos: 0.5, Sclera: 5 },
    },
    FinStyle: { BaseIndex: 0, TipIndex: 0, EdgeIndex: 3, RayIndex: 6, Translucency: 0.05, RayLine: 0.08, EdgeStrength: 0.35, TipStart: 0.75 },
    Fins: [
        { Type: "Dorsal", StartS: 0.33, EndS: 0.455, Height: 0.185, Sweep: 0.64, RayCount: 11, RaySteps: 8, LengthProfile: [[0, 0.42], [0.15, 1.0], [0.55, 0.66], [1, 0.16]], Flutter: 0.0014 },
        { Type: "Dorsal", StartS: 0.76, EndS: 0.822, Height: 0.05, Sweep: 0.66, RayCount: 5, RaySteps: 6, Flutter: 0.0014 },
        { Type: "Pectoral", PositionS: 0.215, Width: 0.16, Span: 0.3, Sweep: 0.42, Fan: 0.46, Droop: 0.22, RayCount: 13, LengthProfile: [[0, 0.48], [0.26, 1.0], [0.7, 0.72], [1, 0.26]], Flutter: 0.0014 },
        { Type: "Pelvic", PositionS: 0.56, Width: 0.055, Span: 0.125, Sweep: 0.52, Fan: 0.3, Droop: 0.26, RayCount: 6, Flutter: 0.0014 },
        { Type: "Anal", StartS: 0.73, EndS: 0.79, Height: 0.052, Sweep: 0.62, RayCount: 5, RaySteps: 6, Flutter: 0.0014 },
        { Type: "Caudal", Shape: "Lunate", Length: 0.31, Upper: 1.28, Lower: 0.88, Fan: 38, RootFraction: 0.8, RayCount: 17, Flutter: 0.0014 },
    ],
    Eyes: { S: 0.048, Theta: 1.3, Radius: 0.009, Socket: 0.4, ForwardTilt: 0.1 },
    Teeth: { S: 0.05, PerRow: 14, Rows: 1, Length: 0.006, Width: 0.006, Arc: 1.15, Tilt: 0.15, Sides: 4 },
    Behaviour: { SwimAmplitude: 0.03, SwimSpeed: 0.42, SwimWave: 3.6, SwimBaseWeight: 0.16, SwimTailWeight: 1.05, FlutterScale: 1.0, FinFlutter: 0.0014 },
};

const HammerheadShark = {
    Id: "hammerhead-shark",
    Name: "Great hammerhead",
    Section: "Sharks",
    Environment: "DeepReef",
    Seed: 14,
    Body: {
        HalfHeight: [[0, 0.018], [0.05, 0.05], [0.13, 0.084], [0.26, 0.114], [0.42, 0.128], [0.58, 0.115], [0.74, 0.082], [0.87, 0.05], [0.96, 0.03], [1, 0.024]],
        HalfWidth: [[0, 0.02], [0.06, 0.06], [0.16, 0.088], [0.3, 0.104], [0.44, 0.112], [0.58, 0.096], [0.74, 0.064], [0.87, 0.038], [0.96, 0.022], [1, 0.016]],
        CrossSectionExponent: 2.25,
    },
    Hammer: { Span: 0.56, Chord: 0.112, Thickness: 0.032, Sweep: 0.45, S: 0.075, ZOffset: 0.0, YOffset: 0.0 },
    Palette: ["#747a72", "#9da196", "#eef0e8", "#29302c", "#131814", "#cdd3c8", "#4d554d", "#b4b9ad"],
    Pattern: {
        Body: { FlankIndex: 0, MidIndex: 1, BellyIndex: 2, BellyCut: 0.42, BellySoftness: 0.07, FlankCut: 0.68, FlankSoftness: 0.12 },
        Surface: { Roughness: 0.32, Metallic: 0.12, Sheen: 0.14, SheenTint: 5, Iridescence: 0.0 },
        Scale: { Enabled: true, Count: 44, Strength: 0.1, RoughnessJitter: 0.4, OutlineColour: 6, Aspect: 0.85 },
        Gill: { Count: 5, FirstS: 0.185, Spacing: 0.022, Span: 0.36, Colour: 3, Darkness: 0.42, Slant: 0.14, Curve: 0.22 },
        Eye: { Iris: 4, Limbus: 1, PupilCos: 0.935, IrisCos: 0.52, Sclera: 5 },
    },
    FinStyle: { BaseIndex: 0, TipIndex: 0, EdgeIndex: 3, RayIndex: 6, Translucency: 0.04, RayLine: 0.06, EdgeStrength: 0.5, TipStart: 0.72 },
    Fins: [
        { Type: "Dorsal", StartS: 0.33, EndS: 0.45, Height: 0.225, Sweep: 0.68, RayCount: 10, RaySteps: 8, LengthProfile: [[0, 0.4], [0.14, 1.0], [0.55, 0.66], [1, 0.14]], Flutter: 0.0012 },
        { Type: "Dorsal", StartS: 0.77, EndS: 0.825, Height: 0.046, Sweep: 0.64, RayCount: 5, RaySteps: 6, Flutter: 0.0012 },
        { Type: "Pectoral", PositionS: 0.29, Width: 0.118, Span: 0.265, Sweep: 0.42, Fan: 0.42, Droop: 0.24, RayCount: 12, LengthProfile: [[0, 0.5], [0.24, 1.0], [0.68, 0.72], [1, 0.26]], Flutter: 0.0012 },
        { Type: "Pelvic", PositionS: 0.58, Width: 0.05, Span: 0.115, Sweep: 0.52, Fan: 0.3, Droop: 0.26, RayCount: 6, Flutter: 0.0012 },
        { Type: "Anal", StartS: 0.745, EndS: 0.8, Height: 0.052, Sweep: 0.62, RayCount: 5, RaySteps: 6, Flutter: 0.0012 },
        { Type: "Caudal", Shape: "Lunate", Length: 0.31, Upper: 1.32, Lower: 0.9, Fan: 39, RootFraction: 0.82, RayCount: 16, Flutter: 0.0012 },
    ],
    Eyes: { Placement: "HammerHead", Radius: 0.017, Socket: 0.3, ForwardTilt: 0.1 },
    Teeth: { S: 0.075, PerRow: 10, Rows: 2, PerRowRow2: 8, Length: 0.02, Width: 0.015, RowSpacing: 0.014, Arc: 0.7, Tilt: 0.35, Shape: "Blade", Sides: 4 },
    Behaviour: { SwimAmplitude: 0.044, SwimSpeed: 0.7, SwimWave: 4.4, SwimBaseWeight: 0.14, SwimTailWeight: 1.1, FlutterScale: 1.0, FinFlutter: 0.0012 },
};

const ShortfinMako = {
    Id: "shortfin-mako",
    Name: "Shortfin mako",
    Section: "Sharks",
    Environment: "DeepReef",
    Seed: 15,
    Body: {
        HalfHeight: [[0, 0.01], [0.03, 0.036], [0.1, 0.076], [0.24, 0.112], [0.42, 0.13], [0.6, 0.114], [0.76, 0.08], [0.88, 0.048], [0.96, 0.028], [1, 0.022]],
        HalfWidth: [[0, 0.008], [0.03, 0.026], [0.1, 0.068], [0.24, 0.1], [0.42, 0.114], [0.6, 0.092], [0.76, 0.06], [0.88, 0.034], [0.96, 0.02], [1, 0.014]],
        CrossSectionExponent: 2.1,
    },
    Palette: ["#1f4c86", "#3f79b8", "#eef4f8", "#0e2648", "#0c1622", "#bfd6ea", "#2e66a4", "#8fb8dd"],
    Pattern: {
        Body: { FlankIndex: 0, MidIndex: 1, BellyIndex: 2, BellyCut: 0.4, BellySoftness: 0.08, FlankCut: 0.64, FlankSoftness: 0.16 },
        Surface: { Roughness: 0.24, Metallic: 0.36, Sheen: 0.42, SheenTint: 5, Iridescence: 0.22 },
        Scale: { Enabled: true, Count: 48, Strength: 0.1, RoughnessJitter: 0.4, OutlineColour: 6, Aspect: 0.85 },
        Gill: { Count: 5, FirstS: 0.15, Spacing: 0.022, Span: 0.36, Colour: 3, Darkness: 0.4, Slant: 0.14, Curve: 0.22 },
        Eye: { Iris: 4, Limbus: 1, PupilCos: 0.92, IrisCos: 0.6, Sclera: 5 },
    },
    FinStyle: { BaseIndex: 0, TipIndex: 1, EdgeIndex: 3, RayIndex: 6, Translucency: 0.04, RayLine: 0.06, EdgeStrength: 0.3, TipStart: 0.74 },
    Fins: [
        { Type: "Dorsal", StartS: 0.35, EndS: 0.465, Height: 0.175, Sweep: 0.66, RayCount: 10, RaySteps: 8, LengthProfile: [[0, 0.42], [0.15, 1.0], [0.56, 0.62], [1, 0.14]], Flutter: 0.0012 },
        { Type: "Dorsal", StartS: 0.775, EndS: 0.83, Height: 0.044, Sweep: 0.66, RayCount: 5, RaySteps: 6, Flutter: 0.0012 },
        { Type: "Pectoral", PositionS: 0.24, Width: 0.13, Span: 0.28, Sweep: 0.44, Fan: 0.4, Droop: 0.24, RayCount: 12, LengthProfile: [[0, 0.48], [0.22, 1.0], [0.66, 0.7], [1, 0.24]], Flutter: 0.0012 },
        { Type: "Pelvic", PositionS: 0.57, Width: 0.05, Span: 0.11, Sweep: 0.52, Fan: 0.3, Droop: 0.26, RayCount: 6, Flutter: 0.0012 },
        { Type: "Anal", StartS: 0.75, EndS: 0.8, Height: 0.044, Sweep: 0.64, RayCount: 5, RaySteps: 6, Flutter: 0.0012 },
        { Type: "Caudal", Shape: "Lunate", Length: 0.3, Upper: 1.12, Lower: 1.04, Fan: 38, RootFraction: 0.82, RayCount: 16, Flutter: 0.0012 },
    ],
    Eyes: { S: 0.08, Theta: 1.02, Radius: 0.017, Socket: 0.36, ForwardTilt: 0.22 },
    Teeth: { S: 0.064, PerRow: 12, Rows: 2, PerRowRow2: 8, Length: 0.022, Width: 0.011, RowSpacing: 0.012, Arc: 0.6, Tilt: 0.3, Shape: "Needle", Sides: 4 },
    Behaviour: { SwimAmplitude: 0.038, SwimSpeed: 1.05, SwimWave: 4.8, SwimBaseWeight: 0.12, SwimTailWeight: 1.08, FlutterScale: 1.0, FinFlutter: 0.0012 },
};

const BlueShark = {
    Id: "blue-shark",
    Name: "Blue shark",
    Section: "Sharks",
    Environment: "DeepReef",
    Seed: 16,
    Body: {
        HalfHeight: [[0, 0.009], [0.03, 0.032], [0.1, 0.066], [0.24, 0.095], [0.42, 0.11], [0.6, 0.096], [0.76, 0.066], [0.88, 0.04], [0.96, 0.025], [1, 0.02]],
        HalfWidth: [[0, 0.008], [0.03, 0.026], [0.1, 0.06], [0.24, 0.086], [0.42, 0.1], [0.6, 0.082], [0.76, 0.052], [0.88, 0.03], [0.96, 0.018], [1, 0.013]],
        CrossSectionExponent: 2.1,
    },
    Palette: ["#2a4f9c", "#5b82c9", "#eef3fa", "#142a5c", "#0d1524", "#c3d5ef", "#3c66b4", "#9db9e4"],
    Pattern: {
        Body: { FlankIndex: 0, MidIndex: 1, BellyIndex: 2, BellyCut: 0.4, BellySoftness: 0.08, FlankCut: 0.62, FlankSoftness: 0.16 },
        Surface: { Roughness: 0.26, Metallic: 0.3, Sheen: 0.4, SheenTint: 6, Iridescence: 0.18 },
        Scale: { Enabled: true, Count: 46, Strength: 0.1, RoughnessJitter: 0.4, OutlineColour: 6, Aspect: 0.85 },
        Gill: { Count: 5, FirstS: 0.15, Spacing: 0.021, Span: 0.36, Colour: 3, Darkness: 0.38, Slant: 0.14, Curve: 0.22 },
        Eye: { Iris: 4, Limbus: 1, PupilCos: 0.94, IrisCos: 0.5, Sclera: 5 },
    },
    FinStyle: { BaseIndex: 0, TipIndex: 1, EdgeIndex: 3, RayIndex: 6, Translucency: 0.05, RayLine: 0.06, EdgeStrength: 0.5, TipStart: 0.72 },
    Fins: [
        { Type: "Dorsal", StartS: 0.36, EndS: 0.465, Height: 0.14, Sweep: 0.66, RayCount: 9, RaySteps: 8, LengthProfile: [[0, 0.44], [0.16, 1.0], [0.58, 0.62], [1, 0.14]], Flutter: 0.0014 },
        { Type: "Dorsal", StartS: 0.775, EndS: 0.83, Height: 0.04, Sweep: 0.66, RayCount: 5, RaySteps: 6, Flutter: 0.0014 },
        { Type: "Pectoral", PositionS: 0.235, Width: 0.13, Span: 0.34, Sweep: 0.42, Fan: 0.4, Droop: 0.22, RayCount: 13, LengthProfile: [[0, 0.4], [0.2, 1.0], [0.62, 0.72], [1, 0.18]], Flutter: 0.0014 },
        { Type: "Pelvic", PositionS: 0.575, Width: 0.05, Span: 0.1, Sweep: 0.52, Fan: 0.3, Droop: 0.26, RayCount: 6, Flutter: 0.0014 },
        { Type: "Anal", StartS: 0.75, EndS: 0.8, Height: 0.04, Sweep: 0.64, RayCount: 5, RaySteps: 6, Flutter: 0.0014 },
        { Type: "Caudal", Shape: "Lunate", Length: 0.3, Upper: 1.3, Lower: 0.84, Fan: 36, RootFraction: 0.82, RayCount: 16, Flutter: 0.0014 },
    ],
    Eyes: { S: 0.08, Theta: 1.02, Radius: 0.021, Socket: 0.36, ForwardTilt: 0.2 },
    Teeth: { S: 0.062, PerRow: 11, Rows: 2, PerRowRow2: 8, Length: 0.018, Width: 0.01, RowSpacing: 0.011, Arc: 0.6, Tilt: 0.32, Shape: "Blade", Sides: 4 },
    Behaviour: { SwimAmplitude: 0.04, SwimSpeed: 0.95, SwimWave: 4.6, SwimBaseWeight: 0.12, SwimTailWeight: 1.12, FlutterScale: 1.0, FinFlutter: 0.0014 },
};

const ZebraShark = {
    Id: "zebra-shark",
    Name: "Zebra shark",
    Section: "Sharks",
    Environment: "ClearLagoon",
    Seed: 17,
    Body: {
        HalfHeight: [[0, 0.016], [0.03, 0.045], [0.1, 0.078], [0.24, 0.108], [0.42, 0.122], [0.6, 0.104], [0.76, 0.068], [0.88, 0.042], [0.96, 0.026], [1, 0.02]],
        HalfWidth: [[0, 0.012], [0.03, 0.036], [0.1, 0.07], [0.24, 0.096], [0.42, 0.102], [0.6, 0.08], [0.76, 0.048], [0.88, 0.026], [0.96, 0.016], [1, 0.012]],
        CrossSectionExponent: 2.3,
        Ridges: { Strength: 0.045, Width: 0.085, Count: 4, StartS: 0.14, EndS: 0.92 },
    },
    Palette: ["#b49d72", "#cfbc93", "#f3ecda", "#4a3418", "#231708", "#efe3c4", "#8e774c", "#dcd0b0"],
    Pattern: {
        Body: { FlankIndex: 0, MidIndex: 1, BellyIndex: 2, BellyCut: 0.38, BellySoftness: 0.07, FlankCut: 0.62, FlankSoftness: 0.14 },
        Surface: { Roughness: 0.4, Metallic: 0.06, Sheen: 0.08, SheenTint: 5, Iridescence: 0.0 },
        Spot: { Count: 18, Colour: 3, Size: 0.3, Jitter: 0.95, Aspect: 0.9, LevelMin: 0.08, LevelMax: 1.2 },
        Scale: { Enabled: true, Count: 42, Strength: 0.12, RoughnessJitter: 0.45, OutlineColour: 6, Aspect: 0.85 },
        Gill: { Count: 5, FirstS: 0.16, Spacing: 0.022, Span: 0.36, Colour: 4, Darkness: 0.4, Slant: 0.14, Curve: 0.2 },
        Eye: { Iris: 4, Limbus: 1, PupilCos: 0.935, IrisCos: 0.52, Sclera: 5 },
    },
    FinStyle: { BaseIndex: 0, TipIndex: 0, EdgeIndex: 6, RayIndex: 6, Translucency: 0.05, RayLine: 0.1, EdgeStrength: 0.25, TipStart: 0.75 },
    Fins: [
        { Type: "Dorsal", StartS: 0.34, EndS: 0.47, Height: 0.155, Sweep: 0.64, RayCount: 10, RaySteps: 8, LengthProfile: [[0, 0.44], [0.16, 1.0], [0.56, 0.64], [1, 0.14]], Flutter: 0.002 },
        { Type: "Dorsal", StartS: 0.7, EndS: 0.8, Height: 0.06, Sweep: 0.66, RayCount: 6, RaySteps: 6, Flutter: 0.002 },
        { Type: "Pectoral", PositionS: 0.27, Width: 0.12, Span: 0.2, Sweep: 0.42, Fan: 0.42, Droop: 0.26, RayCount: 11, LengthProfile: [[0, 0.52], [0.24, 1.0], [0.68, 0.72], [1, 0.3]], Flutter: 0.002 },
        { Type: "Pelvic", PositionS: 0.56, Width: 0.05, Span: 0.1, Sweep: 0.52, Fan: 0.3, Droop: 0.28, RayCount: 6, Flutter: 0.002 },
        { Type: "Anal", StartS: 0.72, EndS: 0.8, Height: 0.06, Sweep: 0.64, RayCount: 6, RaySteps: 6, Flutter: 0.002 },
        { Type: "Caudal", Shape: "SharkTail", Length: 0.44, Upper: 1.05, Lower: 0.42, Fan: 26, RootHeight: 0.038, RootFraction: 0.72, RayCount: 16, Flutter: 0.003, FlutterWaves: 1.4 },
    ],
    Eyes: { S: 0.08, Theta: 1.05, Radius: 0.014, Socket: 0.36, ForwardTilt: 0.2 },
    Teeth: { S: 0.07, PerRow: 10, Rows: 1, Length: 0.009, Width: 0.008, Arc: 0.7, Tilt: 0.3, Sides: 4 },
    Barbels: [{ S: 0.045, Theta: 2.3, Length: 0.04, Radius: 0.0045, Forward: 0.9, Outward: 0.35, Droop: 0.4, Sides: 2, Sway: 0.7 }],
    Behaviour: { SwimAmplitude: 0.036, SwimSpeed: 0.62, SwimWave: 4.2, SwimBaseWeight: 0.16, SwimTailWeight: 0.95, FlutterScale: 1.1, FinFlutter: 0.002 },
};

const NurseShark = {
    Id: "nurse-shark",
    Name: "Nurse shark",
    Section: "Sharks",
    Environment: "ClearLagoon",
    Seed: 18,
    Body: {
        HalfHeight: [[0, 0.02], [0.035, 0.055], [0.11, 0.085], [0.25, 0.105], [0.42, 0.112], [0.6, 0.1], [0.76, 0.074], [0.89, 0.048], [0.97, 0.032], [1, 0.026]],
        HalfWidth: [[0, 0.018], [0.035, 0.048], [0.11, 0.078], [0.25, 0.092], [0.42, 0.094], [0.6, 0.076], [0.76, 0.05], [0.89, 0.03], [0.97, 0.018], [1, 0.013]],
        CrossSectionExponent: 2.25,
    },
    Palette: ["#7c6a4e", "#9a8864", "#e8ddc4", "#3b2d1a", "#1e160a", "#ded0b2", "#5e4e36", "#cdbf9e"],
    Pattern: {
        Body: { FlankIndex: 0, MidIndex: 1, BellyIndex: 2, BellyCut: 0.4, BellySoftness: 0.07, FlankCut: 0.64, FlankSoftness: 0.14 },
        Surface: { Roughness: 0.42, Metallic: 0.05, Sheen: 0.06, SheenTint: 5, Iridescence: 0.0 },
        Patch: { Scale: 2.8, PrimaryColour: 3, SecondaryColour: 6, Threshold: 0.55, Warp: 1.6, SecondaryThreshold: 0.32, Seed: 4, LevelMin: 0.3 },
        Scale: { Enabled: true, Count: 44, Strength: 0.12, RoughnessJitter: 0.5, OutlineColour: 6, Aspect: 0.85 },
        Speckle: { Frequency: 46, Colour: 3, Strength: 0.22 },
        Gill: { Count: 5, FirstS: 0.16, Spacing: 0.022, Span: 0.36, Colour: 3, Darkness: 0.4, Slant: 0.14, Curve: 0.2 },
        Eye: { Iris: 4, Limbus: 1, PupilCos: 0.95, IrisCos: 0.42, Sclera: 5 },
    },
    FinStyle: { BaseIndex: 0, TipIndex: 0, EdgeIndex: 3, RayIndex: 6, Translucency: 0.05, RayLine: 0.07, EdgeStrength: 0.25, TipStart: 0.75 },
    Fins: [
        { Type: "Dorsal", StartS: 0.48, EndS: 0.58, Height: 0.13, Sweep: 0.58, RayCount: 9, RaySteps: 8, LengthProfile: [[0, 0.5], [0.2, 1.0], [0.62, 0.66], [1, 0.16]], Flutter: 0.0014 },
        { Type: "Dorsal", StartS: 0.8, EndS: 0.85, Height: 0.04, Sweep: 0.66, RayCount: 5, RaySteps: 6, Flutter: 0.0014 },
        { Type: "Pectoral", PositionS: 0.26, Width: 0.12, Span: 0.2, Sweep: 0.42, Fan: 0.44, Droop: 0.28, RayCount: 11, LengthProfile: [[0, 0.56], [0.26, 1.0], [0.7, 0.74], [1, 0.32]], Flutter: 0.0014 },
        { Type: "Pelvic", PositionS: 0.58, Width: 0.05, Span: 0.11, Sweep: 0.5, Fan: 0.3, Droop: 0.28, RayCount: 6, Flutter: 0.0014 },
        { Type: "Anal", StartS: 0.76, EndS: 0.81, Height: 0.036, Sweep: 0.64, RayCount: 5, RaySteps: 6, Flutter: 0.0014 },
        { Type: "Caudal", Shape: "SharkTail", Length: 0.27, Upper: 1.08, Lower: 0.62, Fan: 34, RootFraction: 0.78, RayCount: 15, Flutter: 0.0016 },
    ],
    Eyes: { S: 0.06, Theta: 1.18, Radius: 0.009, Socket: 0.42, ForwardTilt: 0.12 },
    Teeth: { S: 0.056, PerRow: 9, Rows: 1, Length: 0.008, Width: 0.008, Arc: 0.8, Tilt: 0.2, Sides: 4 },
    Barbels: [
        { S: 0.04, Theta: 2.1, Length: 0.06, Radius: 0.005, Forward: 0.9, Outward: 0.35, Droop: 0.45, Sides: 2, Sway: 1.2 },
        { S: 0.075, Theta: 2.35, Length: 0.045, Radius: 0.004, Forward: 0.8, Outward: 0.4, Droop: 0.5, Sides: 2, Sway: 1.0 },
    ],
    Behaviour: { SwimAmplitude: 0.03, SwimSpeed: 0.56, SwimWave: 4.4, SwimBaseWeight: 0.14, SwimTailWeight: 1.0, FlutterScale: 1.0, FinFlutter: 0.0014, BarbelSway: 0.015 },
};

const GoblinShark = {
    Id: "goblin-shark",
    Name: "Goblin shark",
    Section: "Sharks",
    Environment: "Abyss",
    Seed: 19,
    Body: {
        HalfHeight: [[0, 0.014], [0.04, 0.042], [0.13, 0.076], [0.28, 0.104], [0.44, 0.116], [0.6, 0.1], [0.76, 0.07], [0.89, 0.044], [0.97, 0.028], [1, 0.022]],
        HalfWidth: [[0, 0.012], [0.04, 0.036], [0.13, 0.068], [0.28, 0.09], [0.44, 0.098], [0.6, 0.08], [0.76, 0.052], [0.89, 0.03], [0.97, 0.018], [1, 0.013]],
        CrossSectionExponent: 2.1,
        Ridges: { Strength: 0.02, Width: 0.5, Count: 2, StartS: 0.2, EndS: 0.9 },
    },
    Rostrum: { Shape: "Spear", Length: 0.34, Width: 0.055, Thickness: 0.022, Exponent: 2.6, RootInset: 0.03, Curve: -0.06 },
    Palette: ["#c48e8c", "#d9a9a4", "#f4dedb", "#7c4a4a", "#2a1616", "#e7c2be", "#a8706e", "#e0b8b2"],
    Pattern: {
        Body: { FlankIndex: 0, MidIndex: 1, BellyIndex: 2, BellyCut: 0.4, BellySoftness: 0.08, FlankCut: 0.68, FlankSoftness: 0.14 },
        Surface: { Roughness: 0.34, Metallic: 0.08, Sheen: 0.3, SheenTint: 5, Iridescence: 0.12 },
        Patch: { Scale: 3.1, PrimaryColour: 6, SecondaryColour: 0, Threshold: 0.58, Warp: 1.5, SecondaryThreshold: 0.24, Seed: 7, LevelMin: 0.2 },
        Speckle: { Frequency: 40, Colour: 3, Strength: 0.14 },
        Gill: { Count: 5, FirstS: 0.175, Spacing: 0.021, Span: 0.34, Colour: 3, Darkness: 0.38, Slant: 0.14, Curve: 0.2 },
        Eye: { Iris: 4, Limbus: 1, PupilCos: 0.96, IrisCos: 0.4, Sclera: 5 },
    },
    FinStyle: { BaseIndex: 1, TipIndex: 1, EdgeIndex: 0, RayIndex: 6, Translucency: 0.18, RayLine: 0.08, EdgeStrength: 0.25, TipStart: 0.7 },
    Fins: [
        { Type: "Dorsal", StartS: 0.36, EndS: 0.455, Height: 0.11, Sweep: 0.6, RayCount: 9, RaySteps: 8, LengthProfile: [[0, 0.44], [0.2, 1.0], [0.62, 0.62], [1, 0.16]], Flutter: 0.002 },
        { Type: "Dorsal", StartS: 0.74, EndS: 0.8, Height: 0.042, Sweep: 0.62, RayCount: 5, RaySteps: 6, Flutter: 0.002 },
        { Type: "Pectoral", PositionS: 0.27, Width: 0.12, Span: 0.22, Sweep: 0.42, Fan: 0.44, Droop: 0.22, RayCount: 11, LengthProfile: [[0, 0.54], [0.24, 1.0], [0.68, 0.8], [1, 0.4]], Flutter: 0.002 },
        { Type: "Pelvic", PositionS: 0.55, Width: 0.055, Span: 0.12, Sweep: 0.5, Fan: 0.32, Droop: 0.24, RayCount: 6, Flutter: 0.002 },
        { Type: "Anal", StartS: 0.72, EndS: 0.79, Height: 0.046, Sweep: 0.62, RayCount: 5, RaySteps: 6, Flutter: 0.002 },
        { Type: "Caudal", Shape: "SharkTail", Length: 0.3, Upper: 1.05, Lower: 0.58, Fan: 30, RootFraction: 0.76, RayCount: 15, Flutter: 0.002 },
    ],
    Eyes: { S: 0.105, Theta: 1.05, Radius: 0.011, Socket: 0.38, ForwardTilt: 0.2 },
    Teeth: { S: 0.062, PerRow: 12, Rows: 2, PerRowRow2: 9, Length: 0.034, Width: 0.009, RowSpacing: 0.012, Arc: 0.72, Tilt: 0.42, Shape: "Needle", Sides: 4 },
    Behaviour: { SwimAmplitude: 0.028, SwimSpeed: 0.46, SwimWave: 4.4, SwimBaseWeight: 0.14, SwimTailWeight: 0.95, FlutterScale: 1.0, FinFlutter: 0.002 },
};

const ThresherShark = {
    Id: "thresher-shark",
    Name: "Common thresher",
    Section: "Sharks",
    Environment: "DeepReef",
    Seed: 20,
    Body: {
        HalfHeight: [[0, 0.01], [0.03, 0.036], [0.1, 0.076], [0.24, 0.11], [0.42, 0.126], [0.6, 0.108], [0.76, 0.074], [0.88, 0.044], [0.96, 0.027], [1, 0.021]],
        HalfWidth: [[0, 0.009], [0.03, 0.03], [0.1, 0.07], [0.24, 0.102], [0.42, 0.114], [0.6, 0.09], [0.76, 0.058], [0.88, 0.032], [0.96, 0.02], [1, 0.014]],
        CrossSectionExponent: 2.15,
    },
    Palette: ["#4a5a72", "#7b8ca4", "#eef2f6", "#243244", "#0e1620", "#cdd6e2", "#33445c", "#9aa9be"],
    Pattern: {
        Body: { FlankIndex: 0, MidIndex: 1, BellyIndex: 2, BellyCut: 0.4, BellySoftness: 0.08, FlankCut: 0.66, FlankSoftness: 0.14 },
        Surface: { Roughness: 0.3, Metallic: 0.18, Sheen: 0.25, SheenTint: 5, Iridescence: 0.1 },
        Scale: { Enabled: true, Count: 46, Strength: 0.1, RoughnessJitter: 0.4, OutlineColour: 6, Aspect: 0.85 },
        Gill: { Count: 5, FirstS: 0.15, Spacing: 0.022, Span: 0.36, Colour: 3, Darkness: 0.4, Slant: 0.14, Curve: 0.22 },
        Eye: { Iris: 4, Limbus: 1, PupilCos: 0.94, IrisCos: 0.48, Sclera: 5 },
    },
    FinStyle: { BaseIndex: 0, TipIndex: 1, EdgeIndex: 3, RayIndex: 6, Translucency: 0.06, RayLine: 0.06, EdgeStrength: 0.35, TipStart: 0.7 },
    Fins: [
        { Type: "Dorsal", StartS: 0.35, EndS: 0.46, Height: 0.16, Sweep: 0.64, RayCount: 10, RaySteps: 8, LengthProfile: [[0, 0.46], [0.16, 1.0], [0.58, 0.62], [1, 0.14]], Flutter: 0.0014 },
        { Type: "Dorsal", StartS: 0.76, EndS: 0.815, Height: 0.045, Sweep: 0.66, RayCount: 5, RaySteps: 6, Flutter: 0.0014 },
        { Type: "Pectoral", PositionS: 0.24, Width: 0.13, Span: 0.3, Sweep: 0.42, Fan: 0.4, Droop: 0.22, RayCount: 12, LengthProfile: [[0, 0.36], [0.18, 1.0], [0.6, 0.7], [1, 0.16]], Flutter: 0.0014 },
        { Type: "Pelvic", PositionS: 0.57, Width: 0.05, Span: 0.1, Sweep: 0.52, Fan: 0.3, Droop: 0.26, RayCount: 6, Flutter: 0.0014 },
        { Type: "Anal", StartS: 0.74, EndS: 0.79, Height: 0.045, Sweep: 0.64, RayCount: 5, RaySteps: 6, Flutter: 0.0014 },
        { Type: "Caudal", Shape: "Thresher", Length: 0.82, Fan: 20, RootHeight: 0.028, RootFraction: 0.6, RayCount: 20, Flutter: 0.004, FlutterWaves: 2.4, Wave: 0.05, WaveFrequency: 1.1, Style: { TipIndex: 1, TipStart: 0.5 } },
    ],
    Eyes: { S: 0.08, Theta: 1.02, Radius: 0.019, Socket: 0.36, ForwardTilt: 0.2 },
    Teeth: { S: 0.064, PerRow: 11, Rows: 1, Length: 0.01, Width: 0.008, Arc: 0.6, Tilt: 0.32, Sides: 4 },
    Behaviour: { SwimAmplitude: 0.036, SwimSpeed: 0.9, SwimWave: 4.4, SwimBaseWeight: 0.12, SwimTailWeight: 1.1, FlutterScale: 1.2, FinFlutter: 0.0014 },
};

const BaskingShark = {
    Id: "basking-shark",
    Name: "Basking shark",
    Section: "Sharks",
    Environment: "DeepReef",
    Seed: 21,
    Body: {
        HalfHeight: [[0, 0.016], [0.03, 0.045], [0.1, 0.085], [0.24, 0.12], [0.42, 0.14], [0.58, 0.126], [0.74, 0.092], [0.87, 0.058], [0.96, 0.036], [1, 0.03]],
        HalfWidth: [[0, 0.014], [0.03, 0.04], [0.1, 0.08], [0.24, 0.108], [0.42, 0.12], [0.58, 0.102], [0.74, 0.07], [0.87, 0.042], [0.96, 0.024], [1, 0.018]],
        CrossSectionExponent: 2.3,
    },
    Palette: ["#43515e", "#71818d", "#cfd8dc", "#1e2a34", "#0c1319", "#bcc9cf", "#2e3d49", "#97a7b1"],
    Pattern: {
        Body: { FlankIndex: 0, MidIndex: 1, BellyIndex: 2, BellyCut: 0.4, BellySoftness: 0.08, FlankCut: 0.66, FlankSoftness: 0.14 },
        Surface: { Roughness: 0.36, Metallic: 0.1, Sheen: 0.1, SheenTint: 5, Iridescence: 0.0 },
        Patch: { Scale: 2.4, PrimaryColour: 6, SecondaryColour: 5, Threshold: 0.64, Warp: 1.8, SecondaryThreshold: 0.2, Seed: 9, LevelMin: 0.4 },
        Scale: { Enabled: true, Count: 42, Strength: 0.1, RoughnessJitter: 0.45, OutlineColour: 6, Aspect: 0.85 },
        Gill: { Count: 5, FirstS: 0.125, Spacing: 0.026, Span: 0.34, Colour: 3, Darkness: 0.4, Slant: 0.1, Curve: 0.18 },
        Eye: { Iris: 4, Limbus: 1, PupilCos: 0.95, IrisCos: 0.48, Sclera: 5 },
    },
    FinStyle: { BaseIndex: 0, TipIndex: 0, EdgeIndex: 3, RayIndex: 6, Translucency: 0.05, RayLine: 0.07, EdgeStrength: 0.35, TipStart: 0.74 },
    Fins: [
        { Type: "Dorsal", StartS: 0.33, EndS: 0.45, Height: 0.2, Sweep: 0.62, RayCount: 10, RaySteps: 8, LengthProfile: [[0, 0.44], [0.16, 1.0], [0.56, 0.64], [1, 0.16]], Flutter: 0.0014 },
        { Type: "Dorsal", StartS: 0.75, EndS: 0.815, Height: 0.055, Sweep: 0.66, RayCount: 6, RaySteps: 6, Flutter: 0.0014 },
        { Type: "Pectoral", PositionS: 0.23, Width: 0.15, Span: 0.31, Sweep: 0.42, Fan: 0.44, Droop: 0.24, RayCount: 13, LengthProfile: [[0, 0.46], [0.24, 1.0], [0.68, 0.74], [1, 0.28]], Flutter: 0.0014 },
        { Type: "Pelvic", PositionS: 0.56, Width: 0.055, Span: 0.13, Sweep: 0.52, Fan: 0.3, Droop: 0.26, RayCount: 6, Flutter: 0.0014 },
        { Type: "Anal", StartS: 0.72, EndS: 0.78, Height: 0.06, Sweep: 0.64, RayCount: 6, RaySteps: 6, Flutter: 0.0014 },
        { Type: "Caudal", Shape: "Lunate", Length: 0.42, Upper: 1.26, Lower: 0.9, Fan: 42, RootFraction: 0.8, RayCount: 17, Flutter: 0.0014 },
    ],
    Eyes: { S: 0.05, Theta: 1.25, Radius: 0.008, Socket: 0.42, ForwardTilt: 0.1 },
    Behaviour: { SwimAmplitude: 0.036, SwimSpeed: 0.4, SwimWave: 3.8, SwimBaseWeight: 0.14, SwimTailWeight: 1.1, FlutterScale: 1.0, FinFlutter: 0.0014 },
};

const BlacktipReefShark = {
    Id: "blacktip-reef-shark",
    Name: "Blacktip reef shark",
    Section: "Sharks",
    Environment: "ClearLagoon",
    Seed: 22,
    Body: {
        HalfHeight: [[0, 0.012], [0.03, 0.04], [0.1, 0.076], [0.24, 0.106], [0.4, 0.122], [0.58, 0.11], [0.74, 0.078], [0.87, 0.046], [0.96, 0.028], [1, 0.022]],
        HalfWidth: [[0, 0.01], [0.03, 0.03], [0.1, 0.068], [0.24, 0.096], [0.4, 0.106], [0.58, 0.086], [0.74, 0.056], [0.87, 0.032], [0.96, 0.018], [1, 0.013]],
        CrossSectionExponent: 2.15,
    },
    Palette: ["#8b8e86", "#a9aba0", "#f2f3ee", "#14171a", "#080a0c", "#dfe1d8", "#6b6e66", "#c4c6ba"],
    Pattern: {
        Body: { FlankIndex: 0, MidIndex: 1, BellyIndex: 2, BellyCut: 0.43, BellySoftness: 0.07, FlankCut: 0.68, FlankSoftness: 0.12 },
        Surface: { Roughness: 0.32, Metallic: 0.1, Sheen: 0.12, SheenTint: 5, Iridescence: 0.0 },
        Scale: { Enabled: true, Count: 46, Strength: 0.1, RoughnessJitter: 0.4, OutlineColour: 6, Aspect: 0.85 },
        Gill: { Count: 5, FirstS: 0.16, Spacing: 0.022, Span: 0.36, Colour: 3, Darkness: 0.42, Slant: 0.14, Curve: 0.22 },
        Eye: { Iris: 4, Limbus: 1, PupilCos: 0.935, IrisCos: 0.52, Sclera: 5 },
    },
    FinStyle: { BaseIndex: 0, TipIndex: 0, EdgeIndex: 3, RayIndex: 6, Translucency: 0.04, RayLine: 0.06, EdgeStrength: 0.92, EdgeWidth: 0.2, TipStart: 0.66 },
    Fins: [
        { Type: "Dorsal", StartS: 0.34, EndS: 0.455, Height: 0.17, Sweep: 0.64, RayCount: 10, RaySteps: 8, LengthProfile: [[0, 0.42], [0.15, 1.0], [0.56, 0.64], [1, 0.14]], Flutter: 0.0016 },
        { Type: "Dorsal", StartS: 0.77, EndS: 0.83, Height: 0.05, Sweep: 0.66, RayCount: 5, RaySteps: 6, Flutter: 0.0016, Style: { EdgeStrength: 0.85 } },
        { Type: "Pectoral", PositionS: 0.245, Width: 0.13, Span: 0.24, Sweep: 0.42, Fan: 0.42, Droop: 0.24, RayCount: 12, LengthProfile: [[0, 0.52], [0.24, 1.0], [0.68, 0.72], [1, 0.26]], Flutter: 0.0016, Style: { EdgeStrength: 0.8 } },
        { Type: "Pelvic", PositionS: 0.57, Width: 0.05, Span: 0.11, Sweep: 0.52, Fan: 0.3, Droop: 0.26, RayCount: 6, Flutter: 0.0016, Style: { EdgeStrength: 0.85 } },
        { Type: "Anal", StartS: 0.75, EndS: 0.8, Height: 0.046, Sweep: 0.64, RayCount: 5, RaySteps: 6, Flutter: 0.0016 },
        { Type: "Caudal", Shape: "Lunate", Length: 0.29, Upper: 1.22, Lower: 0.86, Fan: 36, RootFraction: 0.82, RayCount: 16, Flutter: 0.0016, Style: { EdgeStrength: 0.92, EdgeWidth: 0.24 } },
    ],
    Eyes: { S: 0.082, Theta: 1.02, Radius: 0.015, Socket: 0.36, ForwardTilt: 0.22 },
    Teeth: { S: 0.064, PerRow: 10, Rows: 1, Length: 0.012, Width: 0.009, Arc: 0.62, Tilt: 0.34, Shape: "Blade", Sides: 4 },
    Behaviour: { SwimAmplitude: 0.042, SwimSpeed: 0.95, SwimWave: 4.8, SwimBaseWeight: 0.14, SwimTailWeight: 1.05, FlutterScale: 1.0, FinFlutter: 0.0016 },
};

//------------------------------------------------------------------------------------------------------------------------
//                                                    KOI SPECIES
//------------------------------------------------------------------------------------------------------------------------

const KohakuKoi = {
    Id: "kohaku-koi",
    Name: "Kohaku koi",
    Section: "Koi",
    Environment: "ClearLagoon",
    Seed: 31,
    Body: KoiBody,
    Palette: ["#f5f0e6", "#f8f4ec", "#faf7f1", "#e2551f", "#d1471a", "#c9c0ae", "#f0e6cf", "#c46a2a"],
    Pattern: {
        Body: { FlankIndex: 0, MidIndex: 1, BellyIndex: 2, BellyCut: 0.3, BellySoftness: 0.07, FlankCut: 0.7, FlankSoftness: 0.1 },
        Surface: { Roughness: 0.24, Metallic: 0.08, Sheen: 0.22, SheenTint: 6, Iridescence: 0.0 },
        Patch: { Scale: 2.5, PrimaryColour: 3, SecondaryColour: 4, Threshold: 0.425, Warp: 2.3, SecondaryThreshold: 0.2, Seed: 5, LevelMin: 0.06 },
        Scale: { Enabled: true, Count: 34, Strength: 0.3, RoughnessJitter: 0.45, OutlineColour: 5, Aspect: 0.88 },
        Gill: KoiGills,
        Eye: { Iris: 4, Limbus: 1, PupilCos: 0.94, IrisCos: 0.5, Sclera: 5 },
    },
    FinStyle: { BaseIndex: 0, TipIndex: 0, EdgeIndex: 5, RayIndex: 5, Translucency: 0.34, RayLine: 0.24, EdgeStrength: 0.2, TipStart: 0.55 },
    ...KoiBaseFins({ BaseIndex: 0, TipIndex: 0, EdgeIndex: 5, RayIndex: 5, Translucency: 0.34, RayLine: 0.24, EdgeStrength: 0.2, TipStart: 0.55 }),
    Eyes: KoiEyes,
    Barbels: KoiBarbels,
    Behaviour: KoiBehaviour,
};

const ShowaKoi = {
    Id: "showa-koi",
    Name: "Showa koi",
    Section: "Koi",
    Environment: "ClearLagoon",
    Seed: 32,
    Body: KoiBody,
    Palette: ["#18181a", "#232326", "#f1ece0", "#e14f1c", "#f6f1e6", "#d9d3c4", "#b23c16", "#5a5a5e"],
    Pattern: {
        Body: { FlankIndex: 0, MidIndex: 1, BellyIndex: 2, BellyCut: 0.26, BellySoftness: 0.08, FlankCut: 0.72, FlankSoftness: 0.12 },
        Surface: { Roughness: 0.25, Metallic: 0.08, Sheen: 0.24, SheenTint: 5, Iridescence: 0.0 },
        Patch: { Scale: 2.3, PrimaryColour: 4, SecondaryColour: 3, Threshold: 0.455, Warp: 2.4, SecondaryThreshold: 0.34, Seed: 12, LevelMin: 0.05, ThirdScale: 4.8, ThirdColour: 0, ThirdThreshold: 0.6, ThirdSeed: 41 },
        Scale: { Enabled: true, Count: 34, Strength: 0.32, RoughnessJitter: 0.5, OutlineColour: 7, Aspect: 0.88 },
        Gill: { Count: 3, FirstS: 0.155, Spacing: 0.02, Span: 0.44, Colour: 0, Darkness: 0.4, Slant: 0.16, Curve: 0.2 },
        Eye: { Iris: 4, Limbus: 0, PupilCos: 0.94, IrisCos: 0.5, Sclera: 5 },
    },
    FinStyle: { BaseIndex: 0, TipIndex: 2, EdgeIndex: 7, RayIndex: 7, Translucency: 0.24, RayLine: 0.26, EdgeStrength: 0.3, TipStart: 0.6 },
    ...KoiBaseFins({ BaseIndex: 0, TipIndex: 2, EdgeIndex: 7, RayIndex: 7, Translucency: 0.24, RayLine: 0.26, EdgeStrength: 0.3, TipStart: 0.6 }),
    Eyes: KoiEyes,
    Barbels: KoiBarbels,
    Behaviour: KoiBehaviour,
};

const TaishoSanke = {
    Id: "taisho-sanke",
    Name: "Taisho sanke koi",
    Section: "Koi",
    Environment: "ClearLagoon",
    Seed: 33,
    Body: KoiBody,
    Palette: ["#f6f2e8", "#f9f6ef", "#fbf9f4", "#e2541f", "#17171a", "#c7bfae", "#f2e8d2", "#d4511f"],
    Pattern: {
        Body: { FlankIndex: 0, MidIndex: 1, BellyIndex: 2, BellyCut: 0.3, BellySoftness: 0.07, FlankCut: 0.7, FlankSoftness: 0.1 },
        Surface: { Roughness: 0.24, Metallic: 0.08, Sheen: 0.22, SheenTint: 6, Iridescence: 0.0 },
        Patch: { Scale: 2.6, PrimaryColour: 3, SecondaryColour: 4, Threshold: 0.44, Warp: 2.2, SecondaryThreshold: 0.2, Seed: 21, LevelMin: 0.06 },
        Spot: { Count: 22, Colour: 4, Size: 0.34, Jitter: 0.9, Aspect: 1, LevelMin: 0.36, LevelMax: 1.2 },
        Scale: { Enabled: true, Count: 34, Strength: 0.3, RoughnessJitter: 0.45, OutlineColour: 5, Aspect: 0.88 },
        Gill: KoiGills,
        Eye: { Iris: 4, Limbus: 1, PupilCos: 0.94, IrisCos: 0.5, Sclera: 5 },
    },
    FinStyle: { BaseIndex: 0, TipIndex: 4, EdgeIndex: 7, RayIndex: 5, Translucency: 0.32, RayLine: 0.24, EdgeStrength: 0.28, TipStart: 0.62 },
    ...KoiBaseFins({ BaseIndex: 0, TipIndex: 4, EdgeIndex: 7, RayIndex: 5, Translucency: 0.32, RayLine: 0.24, EdgeStrength: 0.28, TipStart: 0.62 }),
    Eyes: KoiEyes,
    Barbels: KoiBarbels,
    Behaviour: KoiBehaviour,
};

const OgonKoi = {
    Id: "ogon-koi",
    Name: "Yamabuki ogon koi",
    Section: "Koi",
    Environment: "ClearLagoon",
    Seed: 34,
    Body: KoiBody,
    Palette: ["#f2b21c", "#f8c534", "#fbd75a", "#b9780e", "#4a2e05", "#fff1bd", "#d69a1e", "#ffe98c"],
    Pattern: {
        Body: { FlankIndex: 0, MidIndex: 1, BellyIndex: 2, BellyCut: 0.24, BellySoftness: 0.09, FlankCut: 0.74, FlankSoftness: 0.14 },
        Surface: { Roughness: 0.17, Metallic: 0.86, Sheen: 0.5, SheenTint: 5, Iridescence: 0.08 },
        Scale: { Enabled: true, Count: 36, Strength: 0.44, RoughnessJitter: 0.5, OutlineColour: 3, Aspect: 0.88 },
        Gill: { Count: 3, FirstS: 0.155, Spacing: 0.02, Span: 0.44, Colour: 3, Darkness: 0.38, Slant: 0.16, Curve: 0.2 },
        Eye: { Iris: 4, Limbus: 1, PupilCos: 0.94, IrisCos: 0.5, Sclera: 5 },
    },
    FinStyle: { BaseIndex: 1, TipIndex: 2, EdgeIndex: 3, RayIndex: 3, Translucency: 0.2, RayLine: 0.26, EdgeStrength: 0.22, TipStart: 0.5 },
    ...KoiBaseFins({ BaseIndex: 1, TipIndex: 2, EdgeIndex: 3, RayIndex: 3, Translucency: 0.2, RayLine: 0.26, EdgeStrength: 0.22, TipStart: 0.5 }),
    Eyes: KoiEyes,
    Barbels: KoiBarbels,
    Behaviour: KoiBehaviour,
};

const TanchoKoi = {
    Id: "tancho-koi",
    Name: "Tancho koi",
    Section: "Koi",
    Environment: "ClearLagoon",
    Seed: 35,
    Body: KoiBody,
    Palette: ["#f6f2e8", "#f9f6ef", "#fbf9f4", "#d9351a", "#b52a12", "#c7bfae", "#f2e8d2", "#e2551f"],
    Pattern: {
        Body: { FlankIndex: 0, MidIndex: 1, BellyIndex: 2, BellyCut: 0.3, BellySoftness: 0.07, FlankCut: 0.7, FlankSoftness: 0.1 },
        Surface: { Roughness: 0.24, Metallic: 0.08, Sheen: 0.22, SheenTint: 6, Iridescence: 0.0 },
        Mark: { Enabled: true, S: 0.085, Theta: 0, RadiusS: 0.052, RadiusTheta: 0.62, Colour: 3, EdgeColour: 4, EdgeThickness: 0.16, LevelMin: 0.42, LevelMax: 1.2 },
        Scale: { Enabled: true, Count: 34, Strength: 0.3, RoughnessJitter: 0.45, OutlineColour: 5, Aspect: 0.88 },
        Gill: KoiGills,
        Eye: { Iris: 4, Limbus: 1, PupilCos: 0.94, IrisCos: 0.5, Sclera: 5 },
    },
    FinStyle: { BaseIndex: 0, TipIndex: 0, EdgeIndex: 5, RayIndex: 5, Translucency: 0.34, RayLine: 0.24, EdgeStrength: 0.18, TipStart: 0.55 },
    ...KoiBaseFins({ BaseIndex: 0, TipIndex: 0, EdgeIndex: 5, RayIndex: 5, Translucency: 0.34, RayLine: 0.24, EdgeStrength: 0.18, TipStart: 0.55 }),
    Eyes: KoiEyes,
    Barbels: KoiBarbels,
    Behaviour: KoiBehaviour,
};

const AsagiKoi = {
    Id: "asagi-koi",
    Name: "Asagi koi",
    Section: "Koi",
    Environment: "ClearLagoon",
    Seed: 36,
    Body: KoiBody,
    Palette: ["#4c6f92", "#7d9dba", "#e3682a", "#e77a3a", "#20364e", "#e6eef3", "#9cb9cf", "#f0f5f8"],
    Pattern: {
        Body: { FlankIndex: 0, MidIndex: 1, BellyIndex: 2, BellyCut: 0.42, BellySoftness: 0.06, FlankCut: 0.52, FlankSoftness: 0.06 },
        Surface: { Roughness: 0.22, Metallic: 0.14, Sheen: 0.3, SheenTint: 7, Iridescence: 0.06 },
        Scale: { Enabled: true, Count: 38, Strength: 0.62, RoughnessJitter: 0.55, OutlineColour: 5, Aspect: 0.9 },
        Gill: { Count: 3, FirstS: 0.155, Spacing: 0.02, Span: 0.46, Colour: 4, Darkness: 0.32, Slant: 0.16, Curve: 0.2 },
        Eye: { Iris: 4, Limbus: 1, PupilCos: 0.94, IrisCos: 0.5, Sclera: 5 },
    },
    FinStyle: { BaseIndex: 1, TipIndex: 5, EdgeIndex: 5, RayIndex: 4, Translucency: 0.3, RayLine: 0.26, EdgeStrength: 0.4, TipStart: 0.5 },
    ...KoiBaseFins({ BaseIndex: 1, TipIndex: 5, EdgeIndex: 5, RayIndex: 4, Translucency: 0.3, RayLine: 0.26, EdgeStrength: 0.4, TipStart: 0.5 }),
    Eyes: KoiEyes,
    Barbels: KoiBarbels,
    Behaviour: KoiBehaviour,
};

const ButterflyKoi = {
    Id: "butterfly-koi",
    Name: "Butterfly koi",
    Section: "Koi",
    Environment: "ClearLagoon",
    Seed: 37,
    Body: KoiBody,
    Palette: ["#f4efe4", "#f8f4eb", "#faf7f1", "#e8632a", "#d94f1e", "#cdbfa9", "#f0e2c8", "#c98a4a"],
    Pattern: {
        Body: { FlankIndex: 0, MidIndex: 1, BellyIndex: 2, BellyCut: 0.3, BellySoftness: 0.07, FlankCut: 0.7, FlankSoftness: 0.1 },
        Surface: { Roughness: 0.22, Metallic: 0.1, Sheen: 0.3, SheenTint: 6, Iridescence: 0.04 },
        Patch: { Scale: 2.4, PrimaryColour: 3, SecondaryColour: 4, Threshold: 0.46, Warp: 2.4, SecondaryThreshold: 0.2, Seed: 41, LevelMin: 0.06 },
        Scale: { Enabled: true, Count: 34, Strength: 0.28, RoughnessJitter: 0.45, OutlineColour: 5, Aspect: 0.88 },
        Gill: KoiGills,
        Eye: { Iris: 4, Limbus: 1, PupilCos: 0.94, IrisCos: 0.5, Sclera: 5 },
    },
    FinStyle: { BaseIndex: 0, TipIndex: 0, EdgeIndex: 5, RayIndex: 5, Translucency: 0.56, RayLine: 0.2, EdgeStrength: 0.16, TipStart: 0.45 },
    ...KoiBaseFins(
        { BaseIndex: 0, TipIndex: 0, EdgeIndex: 5, RayIndex: 5, Translucency: 0.56, RayLine: 0.2, EdgeStrength: 0.16, TipStart: 0.45 },
        { Shape: "Veil", Length: 0.44, Fan: 54, RootFraction: 0.58, RayCount: 20, RaySteps: 16, Wave: 0.05, WaveFrequency: 2.2, WavePhase: 0.5, Curl: 0.08, Flutter: 0.018, FlutterWaves: 2.4 },
    ),
    Eyes: KoiEyes,
    Barbels: KoiBarbels,
    Behaviour: { SwimAmplitude: 0.03, SwimSpeed: 0.78, SwimWave: 4.6, SwimBaseWeight: 0.2, SwimTailWeight: 1.0, FlutterScale: 2.4, FinFlutter: 0.016, BarbelSway: 0.014 },
};
ButterflyKoi.Fins[0] = { Type: "Dorsal", StartS: 0.34, EndS: 0.7, Height: 0.18, Sweep: 0.7, RayCount: 16, RaySteps: 12, LengthProfile: [[0, 0.4], [0.15, 0.95], [0.5, 1.0], [0.82, 0.72], [1, 0.24]], Flutter: 0.016, FlutterWaves: 2.2, TipCurl: 0.12 };
ButterflyKoi.Fins[1] = { Type: "Pectoral", PositionS: 0.265, Width: 0.105, Span: 0.3, Sweep: 0.68, Fan: 0.34, Droop: 0.24, RayCount: 15, RaySteps: 14, LengthProfile: [[0, 0.56], [0.26, 1.0], [0.68, 0.88], [1, 0.42]], Flutter: 0.014, TipCurl: 0.16 };
ButterflyKoi.Fins[2] = { Type: "Pelvic", PositionS: 0.56, Width: 0.055, Span: 0.2, Sweep: 0.68, Fan: 0.3, Droop: 0.28, RayCount: 10, RaySteps: 12, LengthProfile: [[0, 0.55], [0.3, 1.0], [0.72, 0.8], [1, 0.3]], Flutter: 0.014, TipCurl: 0.14 };
ButterflyKoi.Fins[3] = { Type: "Anal", StartS: 0.72, EndS: 0.82, Height: 0.14, Sweep: 0.62, RayCount: 11, RaySteps: 12, LengthProfile: [[0, 0.5], [0.25, 1.0], [0.7, 0.82], [1, 0.24]], Flutter: 0.014, FlutterWaves: 2.2, TipCurl: 0.1 };

//------------------------------------------------------------------------------------------------------------------------
//                                                    TIGER FISH SPECIES
//------------------------------------------------------------------------------------------------------------------------

const GoliathTigerfish = {
    Id: "goliath-tigerfish",
    Name: "Goliath tigerfish",
    Section: "Tiger Fish",
    Environment: "DeepReef",
    Seed: 51,
    Body: {
        HalfHeight: [[0, 0.012], [0.03, 0.045], [0.1, 0.085], [0.24, 0.118], [0.42, 0.128], [0.6, 0.106], [0.76, 0.072], [0.88, 0.044], [0.96, 0.028], [1, 0.024]],
        HalfWidth: [[0, 0.012], [0.03, 0.04], [0.1, 0.076], [0.24, 0.1], [0.42, 0.106], [0.6, 0.084], [0.76, 0.052], [0.88, 0.03], [0.96, 0.02], [1, 0.017]],
        CrossSectionExponent: 2.15,
    },
    Palette: ["#a9b8c2", "#d3dde2", "#f6f8f8", "#26323a", "#0e161c", "#eef2f3", "#c0ccd4", "#e0521e"],
    Pattern: {
        Body: { FlankIndex: 0, MidIndex: 1, BellyIndex: 2, BellyCut: 0.3, BellySoftness: 0.1, FlankCut: 0.72, FlankSoftness: 0.2 },
        Surface: { Roughness: 0.15, Metallic: 0.72, Sheen: 0.5, SheenTint: 5, Iridescence: 0.16 },
        Bar: {
            Bars: [[0.17, 0.009, 3, 0.2], [0.25, 0.01, 3, 0.18], [0.33, 0.01, 3, 0.2], [0.41, 0.01, 3, 0.22], [0.49, 0.009, 3, 0.24], [0.57, 0.008, 3, 0.26], [0.65, 0.008, 3, 0.28], [0.73, 0.007, 3, 0.3], [0.81, 0.006, 3, 0.34]],
            EdgeColour: 0, EdgeWidth: 0, Softness: 0.01,
        },
        Scale: { Enabled: true, Count: 56, Strength: 0.42, RoughnessJitter: 0.55, OutlineColour: 5, Aspect: 0.85 },
        Gill: { Count: 4, FirstS: 0.155, Spacing: 0.024, Span: 0.36, Colour: 3, Darkness: 0.45, Slant: 0.14, Curve: 0.24 },
        Eye: { Iris: 4, Limbus: 1, PupilCos: 0.9, IrisCos: 0.6, Sclera: 5 },
    },
    FinStyle: { BaseIndex: 7, TipIndex: 7, EdgeIndex: 3, RayIndex: 3, Translucency: 0.2, RayLine: 0.3, EdgeStrength: 0.55, TipStart: 0.6 },
    Fins: [
        { Type: "Dorsal", StartS: 0.32, EndS: 0.47, Height: 0.125, Sweep: 0.55, RayCount: 10, RaySteps: 8, LengthProfile: [[0, 0.5], [0.2, 1.0], [0.58, 0.62], [1, 0.12]], Flutter: 0.004, Style: { EdgeStrength: 0.6 } },
        { Type: "Dorsal", StartS: 0.74, EndS: 0.8, Height: 0.075, Sweep: 0.62, RayCount: 6, RaySteps: 6, LengthProfile: [[0, 0.36], [0.3, 1.0], [0.72, 0.55], [1, 0.14]], Flutter: 0.004 },
        { Type: "Pectoral", PositionS: 0.255, Width: 0.11, Span: 0.21, Sweep: 0.55, Fan: 0.36, Droop: 0.26, RayCount: 12, LengthProfile: [[0, 0.58], [0.3, 1.0], [0.7, 0.78], [1, 0.32]], Flutter: 0.004 },
        { Type: "Pelvic", PositionS: 0.56, Width: 0.05, Span: 0.1, Sweep: 0.55, Fan: 0.3, Droop: 0.3, RayCount: 6, Flutter: 0.004 },
        { Type: "Anal", StartS: 0.74, EndS: 0.8, Height: 0.075, Sweep: 0.56, RayCount: 7, RaySteps: 6, LengthProfile: [[0, 0.42], [0.3, 1.0], [0.75, 0.56], [1, 0.14]], Flutter: 0.004 },
        { Type: "Caudal", Shape: "LongForked", Length: 0.28, Fan: 42, RootFraction: 0.72, RayCount: 17, Flutter: 0.007, FlutterWaves: 1.8, Style: { TipIndex: 3, TipStart: 0.68 } },
    ],
    Eyes: { S: 0.085, Theta: 1.02, Radius: 0.019, Socket: 0.36, ForwardTilt: 0.24 },
    Teeth: { S: 0.062, PerRow: 11, Rows: 2, PerRowRow2: 9, Length: 0.036, Width: 0.012, RowSpacing: 0.016, Arc: 1.0, Tilt: 0.26, Shape: "Needle", Sides: 4 },
    Behaviour: { SwimAmplitude: 0.036, SwimSpeed: 1.1, SwimWave: 4.8, SwimBaseWeight: 0.12, SwimTailWeight: 1.08, FlutterScale: 1.1, FinFlutter: 0.004 },
};

const TigerBarb = {
    Id: "tiger-barb",
    Name: "Tiger barb",
    Section: "Tiger Fish",
    Environment: "ClearLagoon",
    Seed: 52,
    Body: {
        HalfHeight: [[0, 0.012], [0.03, 0.05], [0.1, 0.098], [0.24, 0.15], [0.4, 0.166], [0.56, 0.146], [0.72, 0.1], [0.86, 0.058], [0.95, 0.034], [1, 0.026]],
        HalfWidth: [[0, 0.012], [0.03, 0.04], [0.1, 0.072], [0.24, 0.088], [0.4, 0.092], [0.56, 0.078], [0.72, 0.052], [0.86, 0.03], [0.95, 0.018], [1, 0.014]],
        CrossSectionExponent: 2.05,
    },
    Palette: ["#e8902a", "#f0ad43", "#f8e6c8", "#131313", "#d8451a", "#f3bd5f", "#8f5412", "#f6d9a0"],
    Pattern: {
        Body: { FlankIndex: 0, MidIndex: 1, BellyIndex: 2, BellyCut: 0.34, BellySoftness: 0.07, FlankCut: 0.72, FlankSoftness: 0.12 },
        Surface: { Roughness: 0.2, Metallic: 0.34, Sheen: 0.36, SheenTint: 5, Iridescence: 0.1 },
        Bar: {
            Bars: [[0.13, 0.026, 3, 0.0], [0.34, 0.03, 3, 0.0], [0.55, 0.03, 3, 0.0], [0.76, 0.026, 3, 0.0]],
            EdgeColour: 0, EdgeWidth: 0, Softness: 0.01,
        },
        Scale: { Enabled: true, Count: 40, Strength: 0.42, RoughnessJitter: 0.5, OutlineColour: 6, Aspect: 0.85 },
        Gill: { Count: 3, FirstS: 0.16, Spacing: 0.024, Span: 0.4, Colour: 6, Darkness: 0.34, Slant: 0.14, Curve: 0.22 },
        Eye: { Iris: 4, Limbus: 1, PupilCos: 0.92, IrisCos: 0.62, Sclera: 5 },
    },
    FinStyle: { BaseIndex: 4, TipIndex: 4, EdgeIndex: 3, RayIndex: 6, Translucency: 0.24, RayLine: 0.26, EdgeStrength: 0.5, TipStart: 0.55 },
    Fins: [
        { Type: "Dorsal", StartS: 0.36, EndS: 0.47, Height: 0.17, Sweep: 0.5, RayCount: 10, RaySteps: 8, LengthProfile: [[0, 0.5], [0.2, 1.0], [0.6, 0.68], [1, 0.16]], Flutter: 0.007, Style: { EdgeStrength: 0.95, EdgeIndex: 3 } },
        { Type: "Dorsal", StartS: 0.7, EndS: 0.78, Height: 0.06, Sweep: 0.55, RayCount: 6, RaySteps: 6, Flutter: 0.007, Style: { BaseIndex: 3, TipIndex: 3 } },
        { Type: "Pectoral", PositionS: 0.27, Width: 0.1, Span: 0.15, Sweep: 0.5, Fan: 0.36, Droop: 0.28, RayCount: 10, LengthProfile: [[0, 0.66], [0.3, 1.0], [0.7, 0.82], [1, 0.42]], Flutter: 0.006 },
        { Type: "Pelvic", PositionS: 0.58, Width: 0.05, Span: 0.1, Sweep: 0.5, Fan: 0.32, Droop: 0.3, RayCount: 6, Flutter: 0.006 },
        { Type: "Anal", StartS: 0.7, EndS: 0.8, Height: 0.12, Sweep: 0.5, RayCount: 8, RaySteps: 8, LengthProfile: [[0, 0.42], [0.25, 1.0], [0.68, 0.72], [1, 0.18]], Flutter: 0.007, Style: { EdgeStrength: 0.9, EdgeIndex: 3 } },
        { Type: "Caudal", Shape: "Forked", Length: 0.25, Fan: 48, RootFraction: 0.62, RayCount: 16, Flutter: 0.009, FlutterWaves: 1.8, Style: { TipIndex: 3, TipStart: 0.72, EdgeStrength: 0.5, EdgeIndex: 3 } },
    ],
    Eyes: { S: 0.085, Theta: 1.0, Radius: 0.03, Socket: 0.34, ForwardTilt: 0.26 },
    Behaviour: { SwimAmplitude: 0.04, SwimSpeed: 1.35, SwimWave: 5.2, SwimBaseWeight: 0.16, SwimTailWeight: 1.0, FlutterScale: 1.4, FinFlutter: 0.007 },
};

const SiameseTigerfish = {
    Id: "siamese-tigerfish",
    Name: "Siamese tigerfish",
    Section: "Tiger Fish",
    Environment: "ClearLagoon",
    Seed: 53,
    Body: {
        HalfHeight: [[0, 0.014], [0.03, 0.055], [0.1, 0.1], [0.24, 0.152], [0.42, 0.17], [0.58, 0.148], [0.74, 0.1], [0.87, 0.056], [0.95, 0.034], [1, 0.028]],
        HalfWidth: [[0, 0.014], [0.03, 0.04], [0.1, 0.066], [0.24, 0.08], [0.42, 0.084], [0.58, 0.07], [0.74, 0.046], [0.87, 0.026], [0.95, 0.016], [1, 0.012]],
        CrossSectionExponent: 2.05,
    },
    Palette: ["#e2b13a", "#eec757", "#f4e6bd", "#17130a", "#0a0803", "#f8f0d2", "#a07b1e", "#f6d77a"],
    Pattern: {
        Body: { FlankIndex: 0, MidIndex: 1, BellyIndex: 2, BellyCut: 0.22, BellySoftness: 0.08, FlankCut: 0.7, FlankSoftness: 0.1 },
        Surface: { Roughness: 0.2, Metallic: 0.4, Sheen: 0.34, SheenTint: 5, Iridescence: 0.1 },
        Bar: {
            Bars: [[0.15, 0.034, 3, 0.0], [0.3, 0.04, 3, 0.0], [0.46, 0.042, 3, 0.0], [0.62, 0.038, 3, 0.0], [0.78, 0.032, 3, 0.0]],
            EdgeColour: 0, EdgeWidth: 0, Softness: 0.012,
        },
        Scale: { Enabled: true, Count: 50, Strength: 0.36, RoughnessJitter: 0.5, OutlineColour: 6, Aspect: 0.85 },
        Gill: { Count: 3, FirstS: 0.16, Spacing: 0.024, Span: 0.4, Colour: 3, Darkness: 0.4, Slant: 0.14, Curve: 0.22 },
        Eye: { Iris: 4, Limbus: 1, PupilCos: 0.92, IrisCos: 0.58, Sclera: 5 },
    },
    FinStyle: { BaseIndex: 6, TipIndex: 1, EdgeIndex: 3, RayIndex: 3, Translucency: 0.2, RayLine: 0.26, EdgeStrength: 0.45, TipStart: 0.58 },
    Fins: [
        { Type: "Dorsal", StartS: 0.3, EndS: 0.62, Height: 0.14, Sweep: 0.36, SpineOverhang: 0.42, SpineCount: 9, SpineSharpness: 0.5, RayCount: 14, RaySteps: 10, LengthProfile: [[0, 0.36], [0.12, 0.82], [0.5, 0.92], [0.86, 0.72], [1, 0.14]], Flutter: 0.003, Style: { EdgeStrength: 0.55 } },
        { Type: "Pectoral", PositionS: 0.265, Width: 0.11, Span: 0.19, Sweep: 0.52, Fan: 0.36, Droop: 0.28, RayCount: 12, LengthProfile: [[0, 0.6], [0.3, 1.0], [0.7, 0.82], [1, 0.36]], Flutter: 0.003 },
        { Type: "Pelvic", PositionS: 0.56, Width: 0.05, Span: 0.11, Sweep: 0.52, Fan: 0.32, Droop: 0.3, RayCount: 6, Flutter: 0.003 },
        { Type: "Anal", StartS: 0.6, EndS: 0.79, Height: 0.14, Sweep: 0.44, SpineOverhang: 0.34, SpineCount: 5, SpineSharpness: 0.5, RayCount: 11, RaySteps: 10, LengthProfile: [[0, 0.34], [0.16, 0.86], [0.55, 0.96], [0.86, 0.7], [1, 0.14]], Flutter: 0.003, Style: { EdgeStrength: 0.55 } },
        { Type: "Caudal", Shape: "Rounded", Length: 0.21, Fan: 52, RootFraction: 0.74, RayCount: 17, Flutter: 0.006, FlutterWaves: 1.6, Style: { BaseIndex: 6, TipIndex: 1, EdgeStrength: 0.5, EdgeIndex: 3 } },
    ],
    Eyes: { S: 0.088, Theta: 1.0, Radius: 0.024, Socket: 0.34, ForwardTilt: 0.26 },
    Teeth: { S: 0.066, PerRow: 8, Rows: 1, Length: 0.018, Width: 0.014, Arc: 0.6, Tilt: 0.34, Shape: "Blade", Sides: 4 },
    Behaviour: { SwimAmplitude: 0.036, SwimSpeed: 0.88, SwimWave: 4.9, SwimBaseWeight: 0.16, SwimTailWeight: 1.0, FlutterScale: 1.2, FinFlutter: 0.004 },
};

//------------------------------------------------------------------------------------------------------------------------
//                                                    EXOTIC SPECIES
//------------------------------------------------------------------------------------------------------------------------

const Mandarinfish = {
    Id: "mandarinfish",
    Name: "Mandarinfish",
    Section: "Exotic",
    Environment: "ClearLagoon",
    Seed: 61,
    Body: {
        HalfHeight: [[0, 0.014], [0.03, 0.042], [0.1, 0.074], [0.24, 0.102], [0.4, 0.112], [0.58, 0.094], [0.74, 0.062], [0.88, 0.036], [0.95, 0.031], [1, 0.03]],
        HalfWidth: [[0, 0.012], [0.03, 0.036], [0.1, 0.06], [0.24, 0.076], [0.4, 0.08], [0.58, 0.066], [0.74, 0.042], [0.88, 0.024], [0.95, 0.016], [1, 0.013]],
        CrossSectionExponent: 2.1,
    },
    Palette: ["#2487cc", "#3aa6dd", "#f5941f", "#ffa62b", "#0f4f80", "#ffbe55", "#8ff0f4", "#1c6cb2"],
    Pattern: {
        Body: { FlankIndex: 0, MidIndex: 1, BellyIndex: 2, BellyCut: 0.2, BellySoftness: 0.09, FlankCut: 0.62, FlankSoftness: 0.1 },
        Surface: { Roughness: 0.2, Metallic: 0.1, Sheen: 0.42, SheenTint: 6, Iridescence: 0.36 },
        Maze: { Enabled: true, Scale: 2.0, LineColour: 3, Width: 0.2, Warp: 1.25, Contrast: 1.1, HaloColour: 1, HaloWidth: 3.6 },
        Gill: { Count: 2, FirstS: 0.17, Spacing: 0.03, Span: 0.36, Colour: 4, Darkness: 0.4, Slant: 0.14, Curve: 0.2 },
        Eye: { Iris: 3, Limbus: 1, PupilCos: 0.9, IrisCos: 0.62, Sclera: 6 },
    },
    FinStyle: { BaseIndex: 0, TipIndex: 3, EdgeIndex: 3, RayIndex: 3, Translucency: 0.52, RayLine: 0.22, EdgeStrength: 0.3, TipStart: 0.3, SpotCount: 16, SpotIndex: 3, SpotSize: 0.13 },
    Fins: [
        { Type: "Dorsal", StartS: 0.34, EndS: 0.45, Height: 0.11, Sweep: 0.4, SpineOverhang: 0.35, SpineCount: 4, SpineSharpness: 0.6, RayCount: 8, RaySteps: 8, Flutter: 0.01, Style: { SpotCount: 0, TipStart: 0.42 } },
        { Type: "Dorsal", StartS: 0.47, EndS: 0.78, Height: 0.115, Sweep: 0.48, RayCount: 14, RaySteps: 10, LengthProfile: [[0, 0.42], [0.14, 0.85], [0.5, 1.0], [0.86, 0.74], [1, 0.16]], Flutter: 0.012, FlutterWaves: 1.8 },
        { Type: "Pectoral", PositionS: 0.27, Width: 0.12, Span: 0.2, Sweep: 0.34, Fan: 0.62, Droop: 0.1, FlankAngle: 0.05, RayCount: 13, RaySteps: 12, LengthProfile: [[0, 0.64], [0.24, 1.0], [0.62, 0.96], [0.86, 0.74], [1, 0.42]], Flutter: 0.01, FlutterRadial: 0.22 },
        { Type: "Pelvic", PositionS: 0.5, Width: 0.055, Span: 0.16, Sweep: 0.5, Fan: 0.36, Droop: 0.28, RayCount: 8, Flutter: 0.01 },
        { Type: "Anal", StartS: 0.66, EndS: 0.82, Height: 0.1, Sweep: 0.46, RayCount: 11, RaySteps: 10, LengthProfile: [[0, 0.46], [0.3, 1.0], [0.74, 0.76], [1, 0.2]], Flutter: 0.012, FlutterWaves: 1.8 },
        { Type: "Caudal", Shape: "Fan", Length: 0.23, Fan: 58, RootFraction: 0.52, RayCount: 18, RaySteps: 14, Flutter: 0.014, FlutterWaves: 2.0, Style: { BaseIndex: 0, TipIndex: 3, TipStart: 0.42 } },
    ],
    Eyes: { S: 0.085, Theta: 0.86, Radius: 0.022, Socket: 0.32, ForwardTilt: 0.3 },
    Behaviour: { SwimAmplitude: 0.026, SwimSpeed: 0.62, SwimWave: 4.8, SwimBaseWeight: 0.2, SwimTailWeight: 0.9, FlutterScale: 1.8, FinFlutter: 0.01 },
};

const Lionfish = {
    Id: "lionfish",
    Name: "Red lionfish",
    Section: "Exotic",
    Environment: "DeepReef",
    Seed: 62,
    Body: {
        HalfHeight: [[0, 0.014], [0.03, 0.05], [0.1, 0.092], [0.24, 0.13], [0.4, 0.14], [0.58, 0.116], [0.74, 0.078], [0.87, 0.046], [0.95, 0.032], [1, 0.028]],
        HalfWidth: [[0, 0.014], [0.03, 0.042], [0.1, 0.07], [0.24, 0.088], [0.4, 0.092], [0.58, 0.076], [0.74, 0.048], [0.87, 0.028], [0.95, 0.018], [1, 0.014]],
        CrossSectionExponent: 2.1,
    },
    Palette: ["#ecd0b2", "#f4e3cf", "#f8f0e4", "#d7b08a", "#8a3a26", "#f6ead8", "#5e2618", "#c9a27c"],
    Pattern: {
        Body: { FlankIndex: 0, MidIndex: 1, BellyIndex: 2, BellyCut: 0.26, BellySoftness: 0.08, FlankCut: 0.66, FlankSoftness: 0.12 },
        Surface: { Roughness: 0.3, Metallic: 0.06, Sheen: 0.16, SheenTint: 5, Iridescence: 0.04 },
        Bar: {
            Bars: [[0.14, 0.007, 4, 0.0], [0.245, 0.009, 4, 0.0], [0.35, 0.01, 4, 0.0], [0.455, 0.01, 4, 0.0], [0.56, 0.009, 4, 0.0], [0.665, 0.008, 4, 0.0], [0.77, 0.007, 4, 0.0], [0.87, 0.005, 4, 0.0]],
            EdgeColour: 6, EdgeWidth: 0.006, Softness: 0.012,
        },
        Scale: { Enabled: true, Count: 44, Strength: 0.2, RoughnessJitter: 0.4, OutlineColour: 3, Aspect: 0.85 },
        Gill: { Count: 3, FirstS: 0.16, Spacing: 0.024, Span: 0.38, Colour: 6, Darkness: 0.38, Slant: 0.14, Curve: 0.2 },
        Eye: { Iris: 4, Limbus: 1, PupilCos: 0.92, IrisCos: 0.58, Sclera: 5 },
    },
    FinStyle: { BaseIndex: 0, TipIndex: 5, EdgeIndex: 4, RayIndex: 3, Translucency: 0.56, RayLine: 0.34, EdgeStrength: 0.5, TipStart: 0.62, Bands: 7, BandIndex: 4, BandAxis: 0, BandWidth: 0.4 },
    Fins: [
        { Type: "Dorsal", StartS: 0.27, EndS: 0.82, Height: 0.28, Sweep: 0.24, SpineOverhang: 0.62, SpineCount: 12, SpineSharpness: 0.34, RayCount: 15, RaySteps: 12, RootSteps: 60, LengthProfile: [[0, 0.34], [0.1, 0.7], [0.24, 0.84], [0.55, 0.94], [0.84, 0.82], [1, 0.24]], Flutter: 0.012 },
        { Type: "Pectoral", PositionS: 0.265, Width: 0.17, Span: 0.36, Sweep: 0.26, Fan: 0.82, Droop: -0.12, FlankAngle: -0.18, RayCount: 15, RaySteps: 12, RootSteps: 56, LengthProfile: [[0, 0.72], [0.2, 1.0], [0.5, 0.96], [0.8, 0.82], [1, 0.5]], Flutter: 0.014, FlutterRadial: 0.42, Style: { Bands: 7, BandIndex: 4, BandAxis: 0, BandWidth: 0.42, EdgeStrength: 0.45 } },
        { Type: "Pelvic", PositionS: 0.5, Width: 0.05, Span: 0.22, Sweep: 0.42, Fan: 0.3, Droop: 0.34, RayCount: 7, LengthProfile: [[0, 0.56], [0.3, 1.0], [0.72, 0.72], [1, 0.16]], Flutter: 0.012 },
        { Type: "Anal", StartS: 0.6, EndS: 0.84, Height: 0.19, Sweep: 0.26, SpineOverhang: 0.46, SpineCount: 7, SpineSharpness: 0.38, RayCount: 11, RaySteps: 12, LengthProfile: [[0, 0.36], [0.2, 0.72], [0.56, 0.9], [0.86, 0.76], [1, 0.22]], Flutter: 0.012 },
        { Type: "Caudal", Shape: "Rounded", Length: 0.19, Fan: 56, RootFraction: 0.7, RayCount: 16, RaySteps: 12, Flutter: 0.01, FlutterWaves: 1.8, Style: { Bands: 5, BandIndex: 4, BandAxis: 1, BandWidth: 0.4, TipStart: 0.34, Translucency: 0.56 } },
    ],
    Eyes: { S: 0.092, Theta: 0.82, Radius: 0.016, Socket: 0.34, ForwardTilt: 0.3 },
    Barbels: [
        { S: 0.085, Theta: 0.42, Length: 0.06, Radius: 0.005, Forward: 0.5, Outward: 1.0, Droop: -0.2, Sides: 2, Sway: 0.8 },
        { S: 0.05, Theta: 1.5, Length: 0.035, Radius: 0.004, Forward: 0.8, Outward: 0.6, Droop: 0.1, Sides: 2, Sway: 0.6 },
    ],
    Behaviour: { SwimAmplitude: 0.016, SwimSpeed: 0.55, SwimWave: 4.2, SwimBaseWeight: 0.16, SwimTailWeight: 0.85, FlutterScale: 1.9, FinFlutter: 0.012 },
};

const MoorishIdol = {
    Id: "moorish-idol",
    Name: "Moorish idol",
    Section: "Exotic",
    Environment: "ClearLagoon",
    Seed: 63,
    Body: {
        HalfHeight: [[0, 0.012], [0.04, 0.052], [0.12, 0.108], [0.25, 0.158], [0.42, 0.178], [0.58, 0.156], [0.74, 0.102], [0.87, 0.054], [0.95, 0.032], [1, 0.028]],
        HalfWidth: [[0, 0.012], [0.04, 0.036], [0.12, 0.052], [0.25, 0.06], [0.42, 0.062], [0.58, 0.052], [0.74, 0.036], [0.87, 0.022], [0.95, 0.015], [1, 0.013]],
        CrossSectionExponent: 2.0,
    },
    Rostrum: { Shape: "Spear", Length: 0.085, Width: 0.024, Thickness: 0.02, Exponent: 2.2, RootInset: 0.018, Curve: -0.02 },
    Palette: ["#f2f0e4", "#f8f6ec", "#fbf9f2", "#141414", "#f2c11c", "#2a6ea8", "#e3dfd0", "#d9b63a"],
    Pattern: {
        Body: { FlankIndex: 0, MidIndex: 1, BellyIndex: 2, BellyCut: 0.2, BellySoftness: 0.1, FlankCut: 0.86, FlankSoftness: 0.1 },
        Surface: { Roughness: 0.22, Metallic: 0.12, Sheen: 0.34, SheenTint: 5, Iridescence: 0.14 },
        Bar: {
            Bars: [[0.125, 0.02, 3, 0.0], [0.35, 0.07, 3, 0.0], [0.63, 0.07, 4, 0.0], [0.76, 0.016, 3, 0.0]],
            EdgeColour: 5, EdgeWidth: 0.006, Softness: 0.008,
        },
        Scale: { Enabled: false, Count: 38, Strength: 0.16, RoughnessJitter: 0.4, OutlineColour: 6, Aspect: 0.85 },
        Gill: { Count: 3, FirstS: 0.15, Spacing: 0.02, Span: 0.42, Colour: 3, Darkness: 0.3, Slant: 0.14, Curve: 0.2 },
        Eye: { Iris: 4, Limbus: 1, PupilCos: 0.92, IrisCos: 0.58, Sclera: 5 },
    },
    FinStyle: { BaseIndex: 0, TipIndex: 0, EdgeIndex: 3, RayIndex: 3, Translucency: 0.42, RayLine: 0.26, EdgeStrength: 0.4, TipStart: 0.5, Bands: 3, BandIndex: 3, BandAxis: 0, BandWidth: 0.34 },
    Fins: [
        { Type: "Dorsal", StartS: 0.28, EndS: 0.66, Height: 0.16, Sweep: 0.52, RayCount: 16, RaySteps: 12, RootSteps: 60, LengthProfile: [[0, 0.44], [0.16, 0.92], [0.56, 0.62], [0.72, 1.62], [0.88, 1.2], [1, 0.12]], Flutter: 0.012, FlutterWaves: 2.0, Style: { Bands: 3, BandIndex: 3, BandAxis: 0, BandWidth: 0.3, TipIndex: 0, EdgeStrength: 0.45 } },
        { Type: "Pectoral", PositionS: 0.27, Width: 0.1, Span: 0.15, Sweep: 0.45, Fan: 0.45, Droop: 0.24, RayCount: 11, LengthProfile: [[0, 0.66], [0.3, 1.0], [0.7, 0.84], [1, 0.42]], Flutter: 0.008 },
        { Type: "Pelvic", PositionS: 0.48, Width: 0.04, Span: 0.15, Sweep: 0.62, Fan: 0.28, Droop: 0.34, RayCount: 6, LengthProfile: [[0, 0.6], [0.3, 1.0], [0.72, 0.76], [1, 0.22]], Flutter: 0.01, Style: { BaseIndex: 3, TipIndex: 3, Bands: 0 } },
        { Type: "Anal", StartS: 0.52, EndS: 0.76, Height: 0.14, Sweep: 0.5, RayCount: 13, RaySteps: 10, LengthProfile: [[0, 0.46], [0.24, 0.94], [0.7, 0.66], [0.88, 0.52], [1, 0.12]], Flutter: 0.012, FlutterWaves: 2.0, Style: { Bands: 3, BandIndex: 3, BandAxis: 0, BandWidth: 0.3 } },
        { Type: "Caudal", Shape: "Truncate", Length: 0.18, Fan: 46, RootFraction: 0.74, RayCount: 15, Flutter: 0.006, Style: { Bands: 0, BaseIndex: 3, TipIndex: 3, EdgeStrength: 0.2 } },
    ],
    Eyes: { S: 0.082, Theta: 1.02, Radius: 0.019, Socket: 0.34, ForwardTilt: 0.26 },
    Behaviour: { SwimAmplitude: 0.022, SwimSpeed: 0.8, SwimWave: 4.4, SwimBaseWeight: 0.18, SwimTailWeight: 0.95, FlutterScale: 1.9, FinFlutter: 0.012 },
};

const EmperorAngelfish = {
    Id: "emperor-angelfish",
    Name: "Emperor angelfish",
    Section: "Exotic",
    Environment: "ClearLagoon",
    Seed: 64,
    Body: {
        HalfHeight: [[0, 0.014], [0.035, 0.056], [0.11, 0.108], [0.25, 0.158], [0.42, 0.176], [0.58, 0.152], [0.74, 0.098], [0.87, 0.052], [0.95, 0.032], [1, 0.028]],
        HalfWidth: [[0, 0.014], [0.035, 0.04], [0.11, 0.056], [0.25, 0.064], [0.42, 0.066], [0.58, 0.056], [0.74, 0.038], [0.87, 0.023], [0.95, 0.015], [1, 0.012]],
        CrossSectionExponent: 2.0,
    },
    Palette: ["#1d4a97", "#2a5fb5", "#1a3f85", "#0d1224", "#f2c63a", "#132e6a", "#3b73d2", "#f7de7a"],
    Pattern: {
        Body: { FlankIndex: 0, MidIndex: 1, BellyIndex: 2, BellyCut: 0.24, BellySoftness: 0.1, FlankCut: 0.7, FlankSoftness: 0.16 },
        Surface: { Roughness: 0.2, Metallic: 0.3, Sheen: 0.4, SheenTint: 6, Iridescence: 0.24 },
        Band: { Count: 8, Colour: 4, Width: 0.34, Softness: 0.05, WaveAmplitude: 0.03, WaveFrequency: 2.0, WavePhase: 0.5, Level: 0 },
        Mark: { Enabled: true, S: 0.072, Theta: 1.05, RadiusS: 0.055, RadiusTheta: 0.52, Colour: 3, EdgeColour: 3, EdgeThickness: 0.1, LevelMin: -0.2, LevelMax: 1.2 },
        Scale: { Enabled: true, Count: 58, Strength: 0.22, RoughnessJitter: 0.45, OutlineColour: 6, Aspect: 0.85 },
        Gill: { Count: 2, FirstS: 0.165, Spacing: 0.028, Span: 0.38, Colour: 5, Darkness: 0.34, Slant: 0.14, Curve: 0.2 },
        Eye: { Iris: 4, Limbus: 3, PupilCos: 0.91, IrisCos: 0.6, Sclera: 5 },
    },
    FinStyle: { BaseIndex: 0, TipIndex: 4, EdgeIndex: 3, RayIndex: 6, Translucency: 0.42, RayLine: 0.24, EdgeStrength: 0.42, TipStart: 0.58, Bands: 5, BandIndex: 4, BandAxis: 0, BandWidth: 0.36 },
    Fins: [
        { Type: "Dorsal", StartS: 0.24, EndS: 0.78, Height: 0.14, Sweep: 0.58, RayCount: 18, RaySteps: 12, RootSteps: 62, LengthProfile: [[0, 0.4], [0.14, 0.86], [0.5, 0.9], [0.86, 0.84], [0.94, 1.28], [1, 0.14]], Flutter: 0.012, FlutterWaves: 2.0, Style: { Bands: 5, BandIndex: 4, BandAxis: 0, BandWidth: 0.34, TipIndex: 4, TipStart: 0.6, EdgeStrength: 0.46 } },
        { Type: "Pectoral", PositionS: 0.27, Width: 0.11, Span: 0.18, Sweep: 0.48, Fan: 0.46, Droop: 0.22, RayCount: 12, LengthProfile: [[0, 0.64], [0.28, 1.0], [0.7, 0.86], [1, 0.44]], Flutter: 0.009, Style: { Bands: 4, BandIndex: 4, BandAxis: 0, BandWidth: 0.32, BaseIndex: 4, TipIndex: 4, EdgeStrength: 0.3 } },
        { Type: "Pelvic", PositionS: 0.5, Width: 0.045, Span: 0.16, Sweep: 0.6, Fan: 0.3, Droop: 0.32, RayCount: 6, LengthProfile: [[0, 0.6], [0.3, 1.0], [0.72, 0.76], [1, 0.2]], Flutter: 0.01, Style: { BaseIndex: 4, TipIndex: 4, Bands: 0, TipStart: 0.7 } },
        { Type: "Anal", StartS: 0.52, EndS: 0.77, Height: 0.15, Sweep: 0.56, RayCount: 15, RaySteps: 12, RootSteps: 56, LengthProfile: [[0, 0.44], [0.2, 0.92], [0.66, 0.86], [0.86, 0.74], [1, 0.14]], Flutter: 0.012, FlutterWaves: 2.0, Style: { Bands: 5, BandIndex: 4, BandAxis: 0, BandWidth: 0.34, TipIndex: 4, TipStart: 0.62, EdgeStrength: 0.46 } },
        { Type: "Caudal", Shape: "Rounded", Length: 0.18, Fan: 52, RootFraction: 0.72, RayCount: 16, RaySteps: 12, Flutter: 0.008, FlutterWaves: 1.8, Style: { BaseIndex: 4, TipIndex: 4, Bands: 0, EdgeStrength: 0.4, EdgeIndex: 3, TipStart: 0.6 } },
    ],
    Eyes: { S: 0.082, Theta: 1.0, Radius: 0.018, Socket: 0.34, ForwardTilt: 0.26 },
    Teeth: { S: 0.062, PerRow: 8, Rows: 1, Length: 0.006, Width: 0.006, Arc: 0.7, Tilt: 0.3, Shape: "Needle", Sides: 4 },
    Behaviour: { SwimAmplitude: 0.02, SwimSpeed: 0.72, SwimWave: 4.4, SwimBaseWeight: 0.18, SwimTailWeight: 0.95, FlutterScale: 1.9, FinFlutter: 0.012 },
};

const Clownfish = {
    Id: "clownfish",
    Name: "Clownfish",
    Section: "Exotic",
    Environment: "ClearLagoon",
    Seed: 65,
    Body: {
        HalfHeight: [[0, 0.016], [0.035, 0.056], [0.11, 0.098], [0.25, 0.136], [0.42, 0.15], [0.58, 0.132], [0.74, 0.094], [0.87, 0.056], [0.95, 0.036], [1, 0.03]],
        HalfWidth: [[0, 0.016], [0.035, 0.046], [0.11, 0.076], [0.25, 0.09], [0.42, 0.094], [0.58, 0.08], [0.74, 0.054], [0.87, 0.03], [0.95, 0.018], [1, 0.014]],
        CrossSectionExponent: 2.1,
    },
    Palette: ["#e8641c", "#f07d2c", "#f5923e", "#141414", "#f8f6ee", "#d4521a", "#b8400f", "#fffaf0"],
    Pattern: {
        Body: { FlankIndex: 0, MidIndex: 1, BellyIndex: 2, BellyCut: 0.28, BellySoftness: 0.08, FlankCut: 0.76, FlankSoftness: 0.1 },
        Surface: { Roughness: 0.22, Metallic: 0.08, Sheen: 0.24, SheenTint: 7, Iridescence: 0.0 },
        Bar: {
            Bars: [[0.115, 0.034, 4, 0.0], [0.4, 0.05, 4, 0.0], [0.79, 0.038, 4, 0.0]],
            EdgeColour: 3, EdgeWidth: 0.013, Softness: 0.007,
        },
        Scale: { Enabled: true, Count: 42, Strength: 0.2, RoughnessJitter: 0.4, OutlineColour: 6, Aspect: 0.85 },
        Gill: { Count: 2, FirstS: 0.165, Spacing: 0.028, Span: 0.4, Colour: 6, Darkness: 0.22, Slant: 0.14, Curve: 0.22 },
        Eye: { Iris: 4, Limbus: 1, PupilCos: 0.925, IrisCos: 0.56, Sclera: 5 },
    },
    FinStyle: { BaseIndex: 0, TipIndex: 1, EdgeIndex: 3, RayIndex: 3, Translucency: 0.28, RayLine: 0.26, EdgeStrength: 0.86, TipStart: 0.4 },
    Fins: [
        { Type: "Dorsal", StartS: 0.3, EndS: 0.68, Height: 0.115, Sweep: 0.36, SpineOverhang: 0.2, SpineCount: 9, SpineSharpness: 0.5, RayCount: 13, RaySteps: 10, LengthProfile: [[0, 0.58], [0.2, 0.96], [0.8, 0.9], [1, 0.28]], Flutter: 0.008 },
        { Type: "Pectoral", PositionS: 0.27, Width: 0.105, Span: 0.17, Sweep: 0.36, Fan: 0.5, Droop: 0.26, RayCount: 11, LengthProfile: [[0, 0.68], [0.3, 1.0], [0.72, 0.86], [1, 0.46]], Flutter: 0.007 },
        { Type: "Pelvic", PositionS: 0.5, Width: 0.05, Span: 0.12, Sweep: 0.46, Fan: 0.34, Droop: 0.32, RayCount: 7, Flutter: 0.007 },
        { Type: "Anal", StartS: 0.62, EndS: 0.8, Height: 0.1, Sweep: 0.4, SpineOverhang: 0.16, SpineCount: 3, SpineSharpness: 0.6, RayCount: 10, RaySteps: 8, LengthProfile: [[0, 0.52], [0.24, 0.96], [0.78, 0.86], [1, 0.24]], Flutter: 0.008 },
        { Type: "Caudal", Shape: "Rounded", Length: 0.185, Fan: 58, RootFraction: 0.78, RayCount: 16, RaySteps: 12, Flutter: 0.009, FlutterWaves: 1.8, Style: { EdgeStrength: 0.9, EdgeIndex: 3 } },
    ],
    Eyes: { S: 0.088, Theta: 1.0, Radius: 0.022, Socket: 0.34, ForwardTilt: 0.26 },
    Behaviour: { SwimAmplitude: 0.032, SwimSpeed: 1.05, SwimWave: 5.0, SwimBaseWeight: 0.18, SwimTailWeight: 1.0, FlutterScale: 1.4, FinFlutter: 0.008 },
};

const RegalBlueTang = {
    Id: "regal-blue-tang",
    Name: "Regal blue tang",
    Section: "Exotic",
    Environment: "ClearLagoon",
    Seed: 66,
    Body: {
        HalfHeight: [[0, 0.014], [0.035, 0.056], [0.11, 0.104], [0.25, 0.15], [0.42, 0.168], [0.58, 0.146], [0.74, 0.094], [0.87, 0.05], [0.95, 0.032], [1, 0.028]],
        HalfWidth: [[0, 0.014], [0.035, 0.038], [0.11, 0.052], [0.25, 0.06], [0.42, 0.062], [0.58, 0.054], [0.74, 0.036], [0.87, 0.022], [0.95, 0.015], [1, 0.012]],
        CrossSectionExponent: 2.0,
    },
    Palette: ["#1e5bd6", "#2f78ee", "#3f8df5", "#0f1730", "#f6d21f", "#1a4bb8", "#5a9cff", "#fbe45a"],
    Pattern: {
        Body: { FlankIndex: 0, MidIndex: 1, BellyIndex: 2, BellyCut: 0.22, BellySoftness: 0.1, FlankCut: 0.72, FlankSoftness: 0.14 },
        Surface: { Roughness: 0.2, Metallic: 0.24, Sheen: 0.4, SheenTint: 6, Iridescence: 0.22 },
        Bar: { Bars: [[0.106, 0.022, 3, 0.0]], EdgeColour: 0, EdgeWidth: 0, Softness: 0.008 },
        Mark: { Enabled: true, S: 0.52, Theta: 0.2, RadiusS: 0.33, RadiusTheta: 0.15, Colour: 3, EdgeColour: 3, EdgeThickness: 0.05, LevelMin: 0.4, LevelMax: 1.2 },
        Scale: { Enabled: true, Count: 54, Strength: 0.2, RoughnessJitter: 0.45, OutlineColour: 6, Aspect: 0.85 },
        Gill: { Count: 2, FirstS: 0.16, Spacing: 0.026, Span: 0.38, Colour: 5, Darkness: 0.3, Slant: 0.14, Curve: 0.2 },
        Eye: { Iris: 4, Limbus: 3, PupilCos: 0.92, IrisCos: 0.58, Sclera: 5 },
    },
    FinStyle: { BaseIndex: 1, TipIndex: 4, EdgeIndex: 3, RayIndex: 5, Translucency: 0.44, RayLine: 0.24, EdgeStrength: 0.5, TipStart: 0.66 },
    Fins: [
        { Type: "Dorsal", StartS: 0.24, EndS: 0.82, Height: 0.09, Sweep: 0.52, RayCount: 19, RaySteps: 10, RootSteps: 62, LengthProfile: [[0, 0.42], [0.14, 0.92], [0.5, 0.96], [0.86, 0.82], [1, 0.12]], Flutter: 0.008, FlutterWaves: 1.8, Style: { BaseIndex: 1, TipIndex: 5, TipStart: 0.55, EdgeIndex: 3, EdgeStrength: 0.55 } },
        { Type: "Pectoral", PositionS: 0.27, Width: 0.1, Span: 0.16, Sweep: 0.46, Fan: 0.44, Droop: 0.22, RayCount: 11, LengthProfile: [[0, 0.64], [0.3, 1.0], [0.7, 0.84], [1, 0.42]], Flutter: 0.007, Style: { BaseIndex: 4, TipIndex: 4, EdgeStrength: 0.2, TipStart: 0.7 } },
        { Type: "Pelvic", PositionS: 0.5, Width: 0.04, Span: 0.11, Sweep: 0.56, Fan: 0.3, Droop: 0.32, RayCount: 6, Flutter: 0.007, Style: { BaseIndex: 4, TipIndex: 4, TipStart: 0.7 } },
        { Type: "Anal", StartS: 0.46, EndS: 0.82, Height: 0.1, Sweep: 0.52, RayCount: 15, RaySteps: 10, LengthProfile: [[0, 0.44], [0.2, 0.94], [0.76, 0.86], [1, 0.12]], Flutter: 0.008, FlutterWaves: 1.8, Style: { BaseIndex: 1, TipIndex: 5, TipStart: 0.55, EdgeIndex: 3, EdgeStrength: 0.55 } },
        { Type: "Caudal", Shape: "Truncate", Length: 0.17, Fan: 48, RootFraction: 0.74, RayCount: 15, Flutter: 0.007, Style: { BaseIndex: 4, TipIndex: 7, EdgeIndex: 4, TipStart: 0.5, EdgeStrength: 0.3 } },
    ],
    Eyes: { S: 0.086, Theta: 1.0, Radius: 0.019, Socket: 0.34, ForwardTilt: 0.26 },
    Behaviour: { SwimAmplitude: 0.024, SwimSpeed: 0.85, SwimWave: 4.6, SwimBaseWeight: 0.18, SwimTailWeight: 0.95, FlutterScale: 1.7, FinFlutter: 0.008 },
};

const YellowTang = {
    Id: "yellow-tang",
    Name: "Yellow tang",
    Section: "Exotic",
    Environment: "ClearLagoon",
    Seed: 67,
    Body: {
        HalfHeight: [[0, 0.012], [0.04, 0.055], [0.12, 0.108], [0.26, 0.158], [0.42, 0.184], [0.58, 0.164], [0.74, 0.112], [0.87, 0.062], [0.95, 0.038], [1, 0.032]],
        HalfWidth: [[0, 0.012], [0.04, 0.036], [0.12, 0.05], [0.26, 0.06], [0.42, 0.064], [0.58, 0.054], [0.74, 0.036], [0.87, 0.022], [0.95, 0.015], [1, 0.012]],
        CrossSectionExponent: 2.05,
    },
    Rostrum: { Shape: "Spear", Length: 0.075, Width: 0.026, Thickness: 0.02, Exponent: 2.4, RootInset: 0.02, Curve: -0.02 },
    Palette: ["#f6d61c", "#f9e13a", "#fbe453", "#c9a20c", "#fff2a0", "#e8b810", "#d4ab12", "#fff7c4"],
    Pattern: {
        Body: { FlankIndex: 0, MidIndex: 1, BellyIndex: 2, BellyCut: 0.2, BellySoftness: 0.1, FlankCut: 0.72, FlankSoftness: 0.14 },
        Surface: { Roughness: 0.22, Metallic: 0.16, Sheen: 0.36, SheenTint: 4, Iridescence: 0.08 },
        Scale: { Enabled: true, Count: 56, Strength: 0.24, RoughnessJitter: 0.45, OutlineColour: 3, Aspect: 0.85 },
        Speckle: { Frequency: 60, Colour: 3, Strength: 0.14 },
        Gill: { Count: 2, FirstS: 0.16, Spacing: 0.026, Span: 0.4, Colour: 3, Darkness: 0.26, Slant: 0.14, Curve: 0.2 },
        Eye: { Iris: 4, Limbus: 1, PupilCos: 0.92, IrisCos: 0.56, Sclera: 5 },
    },
    FinStyle: { BaseIndex: 0, TipIndex: 1, EdgeIndex: 0, RayIndex: 3, Translucency: 0.44, RayLine: 0.22, EdgeStrength: 0.18, TipStart: 0.5 },
    Fins: [
        { Type: "Dorsal", StartS: 0.23, EndS: 0.86, Height: 0.165, Sweep: 0.34, RayCount: 19, RaySteps: 10, RootSteps: 64, LengthProfile: [[0, 0.18], [0.08, 0.72], [0.2, 0.92], [0.55, 1.0], [0.86, 0.8], [1, 0.12]], Flutter: 0.009, FlutterWaves: 1.6 },
        { Type: "Pectoral", PositionS: 0.3, Width: 0.1, Span: 0.145, Sweep: 0.42, Fan: 0.46, Droop: 0.24, RayCount: 11, LengthProfile: [[0, 0.66], [0.3, 1.0], [0.7, 0.84], [1, 0.42]], Flutter: 0.007 },
        { Type: "Pelvic", PositionS: 0.52, Width: 0.04, Span: 0.12, Sweep: 0.55, Fan: 0.3, Droop: 0.32, RayCount: 6, Flutter: 0.007 },
        { Type: "Anal", StartS: 0.44, EndS: 0.86, Height: 0.15, Sweep: 0.34, RayCount: 16, RaySteps: 10, RootSteps: 58, LengthProfile: [[0, 0.24], [0.12, 0.82], [0.5, 0.96], [0.86, 0.78], [1, 0.12]], Flutter: 0.009, FlutterWaves: 1.6 },
        { Type: "Caudal", Shape: "Spade", Length: 0.2, Fan: 54, RootFraction: 0.74, RayCount: 15, Flutter: 0.007, Style: { BaseIndex: 0, TipIndex: 1, EdgeStrength: 0.2, TipStart: 0.4 } },
    ],
    Eyes: { S: 0.09, Theta: 1.02, Radius: 0.017, Socket: 0.34, ForwardTilt: 0.26 },
    Teeth: { S: 0.068, PerRow: 6, Rows: 1, Length: 0.005, Width: 0.006, Arc: 0.7, Tilt: 0.26, Shape: "Needle", Sides: 4 },
    Behaviour: { SwimAmplitude: 0.022, SwimSpeed: 0.9, SwimWave: 4.6, SwimBaseWeight: 0.18, SwimTailWeight: 0.95, FlutterScale: 1.7, FinFlutter: 0.009 },
};

const ClownTriggerfish = {
    Id: "clown-triggerfish",
    Name: "Clown triggerfish",
    Section: "Exotic",
    Environment: "ClearLagoon",
    Seed: 68,
    Body: {
        HalfHeight: [[0, 0.018], [0.03, 0.062], [0.12, 0.124], [0.28, 0.176], [0.45, 0.192], [0.62, 0.164], [0.78, 0.108], [0.9, 0.058], [0.97, 0.036], [1, 0.03]],
        HalfWidth: [[0, 0.016], [0.04, 0.05], [0.15, 0.088], [0.35, 0.104], [0.55, 0.096], [0.75, 0.064], [0.9, 0.034], [1, 0.022]],
        CrossSectionExponent: 2.15,
    },
    Palette: ["#12161d", "#1d232e", "#2b323e", "#f2c21c", "#f6f3e8", "#0a0d12", "#3c4452", "#fbe9a0"],
    Pattern: {
        Body: { FlankIndex: 0, MidIndex: 1, BellyIndex: 2, BellyCut: 0.24, BellySoftness: 0.1, FlankCut: 0.66, FlankSoftness: 0.14 },
        Surface: { Roughness: 0.26, Metallic: 0.14, Sheen: 0.2, SheenTint: 6, Iridescence: 0.06 },
        Spot: { Count: 10, Colour: 4, Size: 0.52, Jitter: 0.85, Aspect: 1.0, LevelMin: -0.1, LevelMax: 0.42 },
        Patch: { Scale: 4.4, PrimaryColour: 7, SecondaryColour: 3, Threshold: 0.56, Warp: 1.4, SecondaryThreshold: 0.34, Seed: 13, LevelMin: 0.66 },
        Scale: { Enabled: true, Count: 50, Strength: 0.22, RoughnessJitter: 0.45, OutlineColour: 6, Aspect: 0.85 },
        Gill: { Count: 2, FirstS: 0.165, Spacing: 0.028, Span: 0.38, Colour: 5, Darkness: 0.6, Slant: 0.14, Curve: 0.2 },
        Eye: { Iris: 4, Limbus: 1, PupilCos: 0.92, IrisCos: 0.58, Sclera: 5 },
    },
    FinStyle: { BaseIndex: 0, TipIndex: 3, EdgeIndex: 3, RayIndex: 6, Translucency: 0.26, RayLine: 0.24, EdgeStrength: 0.7, TipStart: 0.68 },
    Fins: [
        { Type: "Dorsal", StartS: 0.28, EndS: 0.74, Height: 0.135, Sweep: 0.4, SpineOverhang: 0.22, SpineCount: 3, SpineSharpness: 0.7, RayCount: 16, RaySteps: 10, LengthProfile: [[0, 0.5], [0.16, 0.92], [0.56, 0.84], [0.86, 0.86], [1, 0.2]], Flutter: 0.006 },
        { Type: "Pectoral", PositionS: 0.28, Width: 0.1, Span: 0.15, Sweep: 0.4, Fan: 0.52, Droop: 0.26, RayCount: 11, LengthProfile: [[0, 0.66], [0.3, 1.0], [0.7, 0.84], [1, 0.46]], Flutter: 0.006, Style: { BaseIndex: 3, TipIndex: 7, EdgeIndex: 0, EdgeStrength: 0.4, TipStart: 0.66 } },
        { Type: "Pelvic", PositionS: 0.52, Width: 0.045, Span: 0.13, Sweep: 0.5, Fan: 0.3, Droop: 0.34, RayCount: 6, Flutter: 0.006, Style: { BaseIndex: 0, TipIndex: 3, TipStart: 0.5 } },
        { Type: "Anal", StartS: 0.58, EndS: 0.82, Height: 0.125, Sweep: 0.4, RayCount: 12, RaySteps: 10, LengthProfile: [[0, 0.46], [0.2, 0.9], [0.7, 0.84], [1, 0.2]], Flutter: 0.006 },
        { Type: "Caudal", Shape: "Truncate", Length: 0.185, Fan: 46, RootFraction: 0.72, RayCount: 15, Flutter: 0.006, Style: { BaseIndex: 0, TipIndex: 3, TipStart: 0.56, EdgeStrength: 0.85 } },
    ],
    Eyes: { S: 0.1, Theta: 0.94, Radius: 0.022, Socket: 0.34, ForwardTilt: 0.28 },
    Teeth: { S: 0.07, PerRow: 4, Rows: 1, Length: 0.02, Width: 0.014, Arc: 0.66, Tilt: 0.36, Shape: "Blade", Sides: 4 },
    Behaviour: { SwimAmplitude: 0.026, SwimSpeed: 0.82, SwimWave: 4.6, SwimBaseWeight: 0.16, SwimTailWeight: 0.95, FlutterScale: 1.5, FinFlutter: 0.006 },
};

const Seahorse = {
    Id: "seahorse",
    Name: "Seahorse",
    Section: "Exotic",
    Environment: "ClearLagoon",
    Seed: 69,
    Body: {
        HalfHeight: [[0, 0.038], [0.06, 0.078], [0.14, 0.086], [0.26, 0.096], [0.4, 0.118], [0.52, 0.106], [0.65, 0.072], [0.8, 0.042], [0.92, 0.024], [1, 0.008]],
        HalfWidth: [[0, 0.032], [0.1, 0.06], [0.3, 0.076], [0.5, 0.07], [0.7, 0.046], [0.9, 0.02], [1, 0.007]],
        CrossSectionExponent: 2.25,
        SpinePath: [
            [0.0, 0.47, 0.15],
            [0.08, 0.465, 0.045],
            [0.18, 0.385, -0.005],
            [0.32, 0.285, 0.035],
            [0.46, 0.165, 0.07],
            [0.58, 0.045, 0.02],
            [0.7, -0.055, -0.085],
            [0.8, -0.1, -0.2],
            [0.9, -0.04, -0.285],
            [1.0, 0.06, -0.235],
        ],
        Rings: { Count: 27, Strength: 0.055, StartS: 0.2, EndS: 0.985, Sharpness: 0.7 },
    },
    Rostrum: { Shape: "Spear", Length: 0.18, Width: 0.036, Thickness: 0.036, Exponent: 2.0, RootInset: 0.022, Curve: 0.015 },
    Palette: ["#dfa436", "#f0bd4a", "#f6d77a", "#9c6a24", "#fff2c8", "#b8832a", "#7c5218", "#ffe9a8"],
    Pattern: {
        Body: { FlankIndex: 0, MidIndex: 1, BellyIndex: 2, BellyCut: 0.26, BellySoftness: 0.08, FlankCut: 0.68, FlankSoftness: 0.14 },
        Surface: { Roughness: 0.3, Metallic: 0.08, Sheen: 0.2, SheenTint: 4, Iridescence: 0.06 },
        Patch: { Scale: 4.6, PrimaryColour: 5, SecondaryColour: 6, Threshold: 0.58, Warp: 1.8, SecondaryThreshold: 0.24, Seed: 17, LevelMin: 0.3 },
        Speckle: { Frequency: 62, Colour: 4, Strength: 0.42 },
        Scale: { Enabled: true, Count: 60, Strength: 0.4, RoughnessJitter: 0.5, OutlineColour: 3, Aspect: 0.55 },
        Gill: { Count: 1, FirstS: 0.15, Spacing: 0.02, Span: 0.3, Colour: 3, Darkness: 0.3, Slant: 0.1, Curve: 0.2 },
        Eye: { Iris: 3, Limbus: 1, PupilCos: 0.9, IrisCos: 0.62, Sclera: 4 },
    },
    FinStyle: { BaseIndex: 2, TipIndex: 4, EdgeIndex: 3, RayIndex: 3, Translucency: 0.6, RayLine: 0.36, EdgeStrength: 0.16, TipStart: 0.5 },
    Fins: [
        { Type: "Dorsal", StartS: 0.42, EndS: 0.52, Height: 0.115, Sweep: 0.52, RayCount: 18, RaySteps: 12, RootSteps: 40, LengthProfile: [[0, 0.62], [0.25, 1.0], [0.7, 0.86], [1, 0.28]], Flutter: 0.02, FlutterWaves: 2.2 },
        { Type: "Pectoral", PositionS: 0.165, Width: 0.045, Span: 0.07, Sweep: 0.32, Fan: 0.5, Droop: 0.22, RayCount: 9, LengthProfile: [[0, 0.7], [0.3, 1.0], [0.7, 0.82], [1, 0.4]], Flutter: 0.014 },
    ],
    Eyes: { S: 0.095, Theta: 0.95, Radius: 0.024, Socket: 0.3, ForwardTilt: 0.24 },
    Spines: [
        { S: 0.022, Theta: 0.0, Length: 0.055, Width: 0.02, Tilt: -0.15, Sides: 1 },
        { S: 0.03, Theta: 0.42, Length: 0.04, Width: 0.015, Tilt: -0.2, Sides: 2 },
        { S: 0.04, Theta: 0.85, Length: 0.03, Width: 0.013, Tilt: -0.2, Sides: 2 },
    ],
    Behaviour: { SwimAmplitude: 0.006, SwimSpeed: 0.5, SwimWave: 2.4, SwimBaseWeight: 0.03, SwimTailWeight: 0.12, FlutterScale: 2.4, FinFlutter: 0.018 },
};

const OceanSunfish = {
    Id: "ocean-sunfish",
    Name: "Ocean sunfish",
    Section: "Exotic",
    Environment: "DeepReef",
    Seed: 70,
    Body: {
        HalfHeight: [[0, 0.02], [0.05, 0.09], [0.14, 0.17], [0.3, 0.235], [0.5, 0.255], [0.7, 0.21], [0.85, 0.13], [0.95, 0.062], [1, 0.03]],
        HalfWidth: [[0, 0.016], [0.1, 0.066], [0.3, 0.092], [0.5, 0.098], [0.7, 0.076], [0.9, 0.04], [1, 0.02]],
        CrossSectionExponent: 2.6,
    },
    Palette: ["#6c7f8f", "#93a5b2", "#d5dfe4", "#3d4d5a", "#1e2a34", "#b8c5cd", "#aeb9b8", "#e8eef1"],
    Pattern: {
        Body: { FlankIndex: 0, MidIndex: 1, BellyIndex: 2, BellyCut: 0.36, BellySoftness: 0.08, FlankCut: 0.66, FlankSoftness: 0.14 },
        Surface: { Roughness: 0.34, Metallic: 0.18, Sheen: 0.2, SheenTint: 7, Iridescence: 0.1 },
        Patch: { Scale: 2.2, PrimaryColour: 6, SecondaryColour: 3, Threshold: 0.56, Warp: 1.9, SecondaryThreshold: 0.24, Seed: 23, LevelMin: 0.28 },
        Speckle: { Frequency: 38, Colour: 5, Strength: 0.3 },
        Scale: { Enabled: true, Count: 36, Strength: 0.12, RoughnessJitter: 0.4, OutlineColour: 5, Aspect: 0.9 },
        Gill: { Count: 1, FirstS: 0.185, Spacing: 0.02, Span: 0.3, Colour: 3, Darkness: 0.3, Slant: 0.12, Curve: 0.2 },
        Eye: { Iris: 4, Limbus: 1, PupilCos: 0.94, IrisCos: 0.5, Sclera: 5 },
    },
    FinStyle: { BaseIndex: 0, TipIndex: 1, EdgeIndex: 3, RayIndex: 6, Translucency: 0.14, RayLine: 0.14, EdgeStrength: 0.3, TipStart: 0.62 },
    Fins: [
        { Type: "Dorsal", StartS: 0.43, EndS: 0.63, Height: 0.36, Sweep: 0.55, RayCount: 15, RaySteps: 12, RootSteps: 54, LengthProfile: [[0, 0.34], [0.18, 0.9], [0.5, 1.0], [0.76, 0.7], [0.9, 0.42], [1, 0.1]], Flutter: 0.008, FlutterWaves: 1.8, Style: { EdgeStrength: 0.34 } },
        { Type: "Pectoral", PositionS: 0.34, Width: 0.07, Span: 0.105, Sweep: 0.32, Fan: 0.42, Droop: 0.28, RayCount: 10, LengthProfile: [[0, 0.68], [0.3, 1.0], [0.7, 0.86], [1, 0.44]], Flutter: 0.007 },
        { Type: "Anal", StartS: 0.43, EndS: 0.63, Height: 0.34, Sweep: 0.55, RayCount: 15, RaySteps: 12, RootSteps: 54, LengthProfile: [[0, 0.34], [0.18, 0.9], [0.5, 1.0], [0.76, 0.7], [0.9, 0.42], [1, 0.1]], Flutter: 0.008, FlutterWaves: 1.8, Style: { EdgeStrength: 0.34 } },
        { Type: "Caudal", Shape: "Clavus", Length: 0.09, Fan: 42, RootFraction: 1.0, RootHeight: 0.135, RayCount: 14, RaySteps: 8, Flutter: 0.006, Style: { EdgeStrength: 0.4 } },
    ],
    Eyes: { S: 0.125, Theta: 1.05, Radius: 0.021, Socket: 0.36, ForwardTilt: 0.22 },
    Teeth: { S: 0.066, PerRow: 2, Rows: 1, Length: 0.022, Width: 0.016, Arc: 0.34, Tilt: 0.5, Shape: "Beak", Sides: 4 },
    Behaviour: { SwimAmplitude: 0.02, SwimSpeed: 0.42, SwimWave: 3.4, SwimBaseWeight: 0.14, SwimTailWeight: 0.5, FlutterScale: 1.8, FinFlutter: 0.008 },
};

const Anglerfish = {
    Id: "anglerfish",
    Name: "Humpback anglerfish",
    Section: "Exotic",
    Environment: "Abyss",
    Seed: 71,
    Body: {
        HalfHeight: [[0, 0.022], [0.05, 0.074], [0.15, 0.14], [0.3, 0.195], [0.48, 0.222], [0.66, 0.172], [0.82, 0.098], [0.94, 0.046], [1, 0.024]],
        HalfWidth: [[0, 0.02], [0.08, 0.082], [0.25, 0.128], [0.45, 0.14], [0.65, 0.104], [0.85, 0.054], [1, 0.022]],
        CrossSectionExponent: 2.1,
    },
    Lure: { S: 0.058, Theta: 0.0, Length: 0.27, Arch: 0.86, Forward: 1.0, Drop: 0.4, BulbRadius: 0.036, FilamentRadius: 0.011, Sway: 0.012 },
    Palette: ["#33221a", "#3a271d", "#4a3324", "#1a100c", "#5ff2d6", "#0d0806", "#6b4a32", "#8fe8cf"],
    Pattern: {
        Body: { FlankIndex: 0, MidIndex: 1, BellyIndex: 2, BellyCut: 0.28, BellySoftness: 0.1, FlankCut: 0.66, FlankSoftness: 0.14 },
        Surface: { Roughness: 0.52, Metallic: 0.04, Sheen: 0.16, SheenTint: 6, Iridescence: 0.0 },
        Patch: { Scale: 3.4, PrimaryColour: 6, SecondaryColour: 3, Threshold: 0.58, Warp: 1.8, SecondaryThreshold: 0.3, Seed: 31, LevelMin: 0.15 },
        Speckle: { Frequency: 44, Colour: 3, Strength: 0.26 },
        Gill: { Count: 1, FirstS: 0.17, Spacing: 0.02, Span: 0.3, Colour: 3, Darkness: 0.5, Slant: 0.1, Curve: 0.2 },
        Glow: { Colour: 4, Intensity: 3.0 },
        Eye: { Iris: 7, Limbus: 0, PupilCos: 0.9, IrisCos: 0.52, Sclera: 6 },
    },
    FinStyle: { BaseIndex: 0, TipIndex: 1, EdgeIndex: 3, RayIndex: 6, Translucency: 0.24, RayLine: 0.2, EdgeStrength: 0.24, TipStart: 0.6 },
    Fins: [
        { Type: "Dorsal", StartS: 0.6, EndS: 0.78, Height: 0.13, Sweep: 0.6, RayCount: 8, RaySteps: 8, LengthProfile: [[0, 0.5], [0.25, 1.0], [0.7, 0.64], [1, 0.18]], Flutter: 0.006 },
        { Type: "Pectoral", PositionS: 0.36, Width: 0.08, Span: 0.11, Sweep: 0.42, Fan: 0.36, Droop: 0.24, RayCount: 9, LengthProfile: [[0, 0.7], [0.3, 1.0], [0.7, 0.78], [1, 0.44]], Flutter: 0.006 },
        { Type: "Pelvic", PositionS: 0.54, Width: 0.04, Span: 0.08, Sweep: 0.5, Fan: 0.3, Droop: 0.4, RayCount: 5, Flutter: 0.006 },
        { Type: "Anal", StartS: 0.64, EndS: 0.82, Height: 0.11, Sweep: 0.58, RayCount: 7, RaySteps: 8, LengthProfile: [[0, 0.5], [0.25, 1.0], [0.7, 0.62], [1, 0.18]], Flutter: 0.006 },
        { Type: "Caudal", Shape: "Rounded", Length: 0.17, Fan: 48, RootFraction: 0.7, RayCount: 12, Flutter: 0.007 },
    ],
    Eyes: { S: 0.108, Theta: 0.98, Radius: 0.015, Socket: 0.38, ForwardTilt: 0.24 },
    Teeth: { S: 0.062, PerRow: 11, Rows: 2, PerRowRow2: 9, Length: 0.042, Width: 0.014, RowSpacing: 0.018, Arc: 1.05, Tilt: 0.22, Shape: "Needle", Sides: 4 },
    Behaviour: { SwimAmplitude: 0.024, SwimSpeed: 0.4, SwimWave: 4.2, SwimBaseWeight: 0.16, SwimTailWeight: 0.9, FlutterScale: 1.3, FinFlutter: 0.006 },
};

const Sailfish = {
    Id: "sailfish",
    Name: "Indo-Pacific sailfish",
    Section: "Exotic",
    Environment: "DeepReef",
    Seed: 72,
    Body: {
        HalfHeight: [[0, 0.008], [0.03, 0.036], [0.1, 0.08], [0.24, 0.115], [0.42, 0.112], [0.6, 0.082], [0.78, 0.046], [0.92, 0.028], [1, 0.022]],
        HalfWidth: [[0, 0.008], [0.05, 0.042], [0.2, 0.076], [0.45, 0.086], [0.7, 0.05], [0.9, 0.022], [1, 0.013]],
        CrossSectionExponent: 2.1,
    },
    Rostrum: { Shape: "Sword", Length: 0.42, Width: 0.03, Thickness: 0.015, Exponent: 2.6, RootInset: 0.022, Curve: 0.015 },
    Palette: ["#1c4f9e", "#93b2cf", "#f4f7f9", "#148fe0", "#0f1e3a", "#e8eef4", "#2a63ba", "#bfd4e8"],
    Pattern: {
        Body: { FlankIndex: 0, MidIndex: 1, BellyIndex: 2, BellyCut: 0.4, BellySoftness: 0.08, FlankCut: 0.68, FlankSoftness: 0.16 },
        Surface: { Roughness: 0.18, Metallic: 0.52, Sheen: 0.5, SheenTint: 5, Iridescence: 0.26 },
        Stripe: { Count: 15, Colour: 3, Width: 0.24, Softness: 0.06, Slant: 0.04, Warp: 0.3, WarpFrequency: 2.4, Level: 0.42 },
        Spot: { Count: 28, Colour: 4, Size: 0.22, Jitter: 0.95, Aspect: 1.0, LevelMin: 0.62, LevelMax: 1.2 },
        Scale: { Enabled: true, Count: 58, Strength: 0.26, RoughnessJitter: 0.45, OutlineColour: 6, Aspect: 0.85 },
        Gill: { Count: 3, FirstS: 0.15, Spacing: 0.022, Span: 0.36, Colour: 4, Darkness: 0.3, Slant: 0.14, Curve: 0.22 },
        Eye: { Iris: 4, Limbus: 1, PupilCos: 0.92, IrisCos: 0.58, Sclera: 5 },
    },
    FinStyle: { BaseIndex: 1, TipIndex: 3, EdgeIndex: 3, RayIndex: 3, Translucency: 0.52, RayLine: 0.26, EdgeStrength: 0.4, TipStart: 0.56, Bands: 6, BandIndex: 3, BandAxis: 0, BandWidth: 0.34 },
    Fins: [
        { Type: "Dorsal", StartS: 0.21, EndS: 0.57, Height: 0.28, Sweep: 0.22, RayCount: 20, RaySteps: 12, RootSteps: 68, RootInset: 0.004, LengthProfile: [[0, 0.24], [0.07, 0.78], [0.2, 0.96], [0.46, 1.0], [0.72, 0.74], [0.9, 0.38], [1, 0.1]], Flutter: 0.014, FlutterWaves: 2.2, Style: { BaseIndex: 1, TipIndex: 3, EdgeStrength: 0.42 } },
        { Type: "Dorsal", StartS: 0.68, EndS: 0.74, Height: 0.05, Sweep: 0.6, RayCount: 6, RaySteps: 6, LengthProfile: [[0, 0.4], [0.3, 1.0], [0.75, 0.56], [1, 0.14]], Flutter: 0.008, Style: { Bands: 0 } },
        { Type: "Pectoral", PositionS: 0.27, Width: 0.08, Span: 0.27, Sweep: 0.66, Fan: 0.24, Droop: 0.36, RayCount: 13, LengthProfile: [[0, 0.5], [0.24, 1.0], [0.6, 0.7], [0.86, 0.34], [1, 0.1]], Flutter: 0.008, Style: { Bands: 0, BaseIndex: 0, TipIndex: 4, TipStart: 0.55, Translucency: 0.26 } },
        { Type: "Pelvic", PositionS: 0.42, Width: 0.035, Span: 0.21, Sweep: 0.68, Fan: 0.24, Droop: 0.5, RayCount: 5, LengthProfile: [[0, 0.8], [0.3, 1.0], [0.7, 0.66], [1, 0.12]], Flutter: 0.022, FlutterWaves: 1.6, Style: { Bands: 0, BaseIndex: 0, TipIndex: 4, TipStart: 0.5 } },
        { Type: "Anal", StartS: 0.68, EndS: 0.76, Height: 0.065, Sweep: 0.56, RayCount: 7, RaySteps: 8, LengthProfile: [[0, 0.42], [0.3, 1.0], [0.72, 0.6], [1, 0.14]], Flutter: 0.008, Style: { Bands: 3, BaseIndex: 1, TipIndex: 3, TipStart: 0.6 } },
        { Type: "Caudal", Shape: "LongForked", Length: 0.27, Fan: 42, RootFraction: 0.6, RayCount: 17, Flutter: 0.01, FlutterWaves: 1.8, Style: { Bands: 0, BaseIndex: 0, TipIndex: 4, TipStart: 0.72 } },
    ],
    Eyes: { S: 0.078, Theta: 1.02, Radius: 0.017, Socket: 0.36, ForwardTilt: 0.22 },
    Teeth: { S: 0.058, PerRow: 12, Rows: 2, PerRowRow2: 8, Length: 0.014, Width: 0.006, RowSpacing: 0.011, Arc: 0.62, Tilt: 0.3, Shape: "Needle", Sides: 4 },
    Behaviour: { SwimAmplitude: 0.026, SwimSpeed: 1.05, SwimWave: 4.2, SwimBaseWeight: 0.1, SwimTailWeight: 1.05, FlutterScale: 1.6, FinFlutter: 0.014 },
};

const BettaFish = {
    Id: "betta-fish",
    Name: "Halfmoon betta",
    Section: "Exotic",
    Environment: "Studio",
    Seed: 73,
    Body: {
        HalfHeight: [[0, 0.01], [0.04, 0.034], [0.14, 0.068], [0.34, 0.088], [0.55, 0.074], [0.78, 0.048], [1, 0.028]],
        HalfWidth: [[0, 0.008], [0.1, 0.04], [0.4, 0.056], [0.7, 0.036], [1, 0.015]],
        CrossSectionExponent: 2.1,
    },
    Palette: ["#232f9e", "#3d49c4", "#6a3fc0", "#171c62", "#d8323c", "#8a4ee0", "#e85a3a", "#ff9a6a"],
    Pattern: {
        Body: { FlankIndex: 0, MidIndex: 1, BellyIndex: 2, BellyCut: 0.24, BellySoftness: 0.09, FlankCut: 0.72, FlankSoftness: 0.14 },
        Surface: { Roughness: 0.16, Metallic: 0.42, Sheen: 0.6, SheenTint: 5, Iridescence: 0.42 },
        Ribbon: { Centre: 0.5, Slope: -0.12, WaveAmplitude: 0.05, WaveFrequency: 1.4, HalfWidth: 0.07, OuterColour: 5, InnerColour: 6, InnerFraction: 0.62 },
        Scale: { Enabled: true, Count: 46, Strength: 0.3, RoughnessJitter: 0.5, OutlineColour: 5, Aspect: 0.85 },
        Gill: { Count: 2, FirstS: 0.155, Spacing: 0.026, Span: 0.38, Colour: 3, Darkness: 0.34, Slant: 0.14, Curve: 0.2 },
        Eye: { Iris: 4, Limbus: 1, PupilCos: 0.9, IrisCos: 0.62, Sclera: 5 },
    },
    FinStyle: { BaseIndex: 2, TipIndex: 4, EdgeIndex: 4, RayIndex: 5, Translucency: 0.64, RayLine: 0.28, EdgeStrength: 0.24, TipStart: 0.32 },
    Fins: [
        { Type: "Dorsal", StartS: 0.5, EndS: 0.76, Height: 0.25, Sweep: 0.68, RayCount: 17, RaySteps: 14, RootSteps: 56, LengthProfile: [[0, 0.5], [0.2, 1.0], [0.6, 0.96], [0.86, 0.72], [1, 0.26]], Flutter: 0.021, FlutterWaves: 2.4 },
        { Type: "Pectoral", PositionS: 0.27, Width: 0.085, Span: 0.12, Sweep: 0.38, Fan: 0.5, Droop: 0.24, RayCount: 10, LengthProfile: [[0, 0.68], [0.3, 1.0], [0.7, 0.84], [1, 0.46]], Flutter: 0.01 },
        { Type: "Pelvic", PositionS: 0.43, Width: 0.04, Span: 0.18, Sweep: 0.68, Fan: 0.26, Droop: 0.44, RayCount: 5, LengthProfile: [[0, 0.7], [0.3, 1.0], [0.7, 0.7], [1, 0.16]], Flutter: 0.016, FlutterWaves: 1.8 },
        { Type: "Anal", StartS: 0.56, EndS: 0.87, Height: 0.25, Sweep: 0.6, RayCount: 17, RaySteps: 14, RootSteps: 58, RootTheta: 3.14159, LengthProfile: [[0, 0.42], [0.24, 1.0], [0.7, 0.86], [1, 0.22]], Flutter: 0.021, FlutterWaves: 2.4 },
        { Type: "Caudal", Shape: "Veil", Length: 0.42, Fan: 62, RootFraction: 0.6, RootHeight: 0.048, RayCount: 20, RaySteps: 16, RootSteps: 72, Wave: 0.05, WaveFrequency: 2.4, WavePhase: 0.6, Curl: 0.06, Flutter: 0.022, FlutterWaves: 2.6, Style: { BaseIndex: 2, TipIndex: 4, TipStart: 0.34, Translucency: 0.66, EdgeStrength: 0.26 } },
    ],
    Eyes: { S: 0.09, Theta: 1.02, Radius: 0.02, Socket: 0.34, ForwardTilt: 0.26 },
    Behaviour: { SwimAmplitude: 0.028, SwimSpeed: 0.85, SwimWave: 5.0, SwimBaseWeight: 0.16, SwimTailWeight: 0.9, FlutterScale: 2.6, FinFlutter: 0.02 },
};

const Pufferfish = {
    Id: "pufferfish",
    Name: "White-spotted puffer",
    Section: "Exotic",
    Environment: "ClearLagoon",
    Seed: 74,
    Body: {
        HalfHeight: [[0, 0.022], [0.06, 0.092], [0.16, 0.162], [0.3, 0.212], [0.46, 0.226], [0.62, 0.198], [0.78, 0.138], [0.9, 0.074], [1, 0.036]],
        HalfWidth: [[0, 0.02], [0.08, 0.1], [0.25, 0.166], [0.45, 0.18], [0.65, 0.14], [0.85, 0.07], [1, 0.022]],
        CrossSectionExponent: 2.0,
    },
    BodySpikes: { Count: 96, Length: 0.022, Width: 0.0085, Tilt: 0.22, StartS: 0.08, EndS: 0.9, ArcFrom: 0.16, ArcTo: 2.96, Sides: 2, Seed: 5 },
    Palette: ["#5c6c4a", "#808f62", "#f2f0dc", "#22281b", "#10140b", "#e4e0c4", "#3f4a32", "#c9c9a8"],
    Pattern: {
        Body: { FlankIndex: 0, MidIndex: 1, BellyIndex: 2, BellyCut: 0.34, BellySoftness: 0.09, FlankCut: 0.66, FlankSoftness: 0.14 },
        Surface: { Roughness: 0.36, Metallic: 0.06, Sheen: 0.1, SheenTint: 5, Iridescence: 0.0 },
        Patch: { Scale: 3.2, PrimaryColour: 6, SecondaryColour: 3, Threshold: 0.54, Warp: 1.7, SecondaryThreshold: 0.28, Seed: 27, LevelMin: 0.2 },
        Speckle: { Frequency: 64, Colour: 4, Strength: 0.46 },
        Scale: { Enabled: true, Count: 40, Strength: 0.14, RoughnessJitter: 0.45, OutlineColour: 5, Aspect: 0.85 },
        Gill: { Count: 1, FirstS: 0.175, Spacing: 0.02, Span: 0.3, Colour: 3, Darkness: 0.3, Slant: 0.12, Curve: 0.2 },
        Eye: { Iris: 4, Limbus: 1, PupilCos: 0.9, IrisCos: 0.62, Sclera: 5 },
    },
    FinStyle: { BaseIndex: 1, TipIndex: 2, EdgeIndex: 3, RayIndex: 3, Translucency: 0.34, RayLine: 0.24, EdgeStrength: 0.24, TipStart: 0.56 },
    Fins: [
        { Type: "Dorsal", StartS: 0.71, EndS: 0.81, Height: 0.13, Sweep: 0.36, RayCount: 10, RaySteps: 10, LengthProfile: [[0, 0.56], [0.24, 1.0], [0.7, 0.86], [1, 0.32]], Flutter: 0.01 },
        { Type: "Pectoral", PositionS: 0.33, Width: 0.08, Span: 0.115, Sweep: 0.34, Fan: 0.5, Droop: 0.22, RayCount: 10, LengthProfile: [[0, 0.66], [0.3, 1.0], [0.7, 0.86], [1, 0.44]], Flutter: 0.008 },
        { Type: "Anal", StartS: 0.71, EndS: 0.81, Height: 0.12, Sweep: 0.36, RayCount: 9, RaySteps: 10, LengthProfile: [[0, 0.56], [0.24, 1.0], [0.7, 0.86], [1, 0.32]], Flutter: 0.01 },
        { Type: "Caudal", Shape: "Rounded", Length: 0.165, Fan: 50, RootFraction: 0.8, RayCount: 14, Flutter: 0.009 },
    ],
    Eyes: { S: 0.1, Theta: 0.84, Radius: 0.028, Socket: 0.32, ForwardTilt: 0.3 },
    Teeth: { S: 0.07, PerRow: 2, Rows: 1, Length: 0.024, Width: 0.022, Arc: 0.36, Tilt: 0.52, Shape: "Beak", Sides: 4 },
    Behaviour: { SwimAmplitude: 0.018, SwimSpeed: 0.7, SwimWave: 5.4, SwimBaseWeight: 0.14, SwimTailWeight: 0.4, FlutterScale: 1.5, FinFlutter: 0.01 },
};

// Puffer spines get the skin colour from their own surface shading; keep the spike tint dark-tipped via the palette.

export const FishSpecies = [
    GreatWhiteShark,
    TigerShark,
    WhaleShark,
    HammerheadShark,
    ShortfinMako,
    BlueShark,
    ZebraShark,
    NurseShark,
    GoblinShark,
    ThresherShark,
    BaskingShark,
    BlacktipReefShark,
    KohakuKoi,
    ShowaKoi,
    TaishoSanke,
    OgonKoi,
    TanchoKoi,
    AsagiKoi,
    ButterflyKoi,
    GoliathTigerfish,
    TigerBarb,
    SiameseTigerfish,
    Mandarinfish,
    Lionfish,
    MoorishIdol,
    EmperorAngelfish,
    Clownfish,
    RegalBlueTang,
    YellowTang,
    ClownTriggerfish,
    Seahorse,
    OceanSunfish,
    Anglerfish,
    Sailfish,
    BettaFish,
    Pufferfish,
];

export function FindSpecies(Identifier)
{
    return FishSpecies.find((Species) => Species.Id === Identifier) || FishSpecies[0];
}

export function ListSections()
{
    const Sections = [];
    for (const Species of FishSpecies)
    {
        if (!Sections.includes(Species.Section)) Sections.push(Species.Section);
    }
    return Sections;
}

// 📝 Deterministic species index helper for callers that select a random specimen from a fixed seed.
export function SelectSpeciesByIndex(Index, Count)
{
    const Span = Count > 0 ? Count : FishSpecies.length;
    const Wrapped = ((Index % Span) + Span) % Span;
    return FishSpecies[Wrapped];
}
