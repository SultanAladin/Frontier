/*============================================================================================================================================
                                                            SWAMPTREELIBRARY.CPP
============================================================================================================================================*/
// 🧩 Species definitions. Each one only lists rules and proportions; no species-specific code exists anywhere else

//------------------------------------------------------------------------------------------------------------------------
//                                                        INCLUDES
//------------------------------------------------------------------------------------------------------------------------

#include "Engine/GeometrySpace/Procedural/Arboreal/SwampTreeLibrary.h"

#include "Engine/ColourSpace/TransferFunction.h"
#include "Engine/GeometrySpace/Procedural/Arboreal/CrownGrowth.h"
#include "Engine/GeometrySpace/Procedural/Arboreal/LeafBlueprint.h"
#include "Engine/GeometrySpace/Procedural/Arboreal/RootGrowth.h"
#include "Engine/GeometrySpace/Procedural/Arboreal/SurfaceRelief.h"

#include <memory>

namespace Frontier::GeometrySpace::Arboreal
{

//------------------------------------------------------------------------------------------------------------------------
//                                                   INTERNAL FUNCTIONS
//------------------------------------------------------------------------------------------------------------------------

namespace
{

// Decode a display-referred 0xRRGGBB colour picked from reference photographs into scene-linear pigment.
[[nodiscard]] Axis3D DecodePigment(uint32_t Triplet) noexcept
{
    const auto Decode = [](uint32_t Channel) { return ColourSpace::DecodePiecewiseSrgbChannel(static_cast<float>(Channel & 0xFFu) / 255.0f); };
    return { Decode(Triplet >> 16u), Decode(Triplet >> 8u), Decode(Triplet) };
}

// 📝 Flutes shared by living cypress and its snag
[[nodiscard]] ButtressProfile FormulateCypressButtress() noexcept
{
    return { .FlareRadius = 0.86f, .FlareHeight = 1.45f, .FlareShape = 1.10f, .ValleyDepth = 0.66f, .FluteClimb = 3.8f, .FluteDepth = 0.17f, .Twist = 0.07f };
}

} // namespace

//------------------------------------------------------------------------------------------------------------------------
//                                                      BALD CYPRESS
//------------------------------------------------------------------------------------------------------------------------

TreeSpecies FormulateBaldCypress()
{
    TreeSpecies Species {};
    Species.Token          = "bald_cypress";
    Species.VernacularName = "Bald cypress";
    Species.BotanicalName  = "Taxodium distichum";
    Species.HabitSummary   = "Fluted buttress and breathing knees below a flat, feathery, storm-worn crown";

    CrownProfile Crown {};
    Crown.Envelope = { .Radius = { 4.5f, 0.7f }, .BasalFraction = 0.45f, .WidestFraction = 0.64f, .LowerReach = 0.55f, .UpperExponent = 3.8f, .Irregularity = 0.44f };
    Crown.Tiers =
    {
        {
            .Spacing = { 0.46f, 0.26f }, .DistalCrowding = 0.60f, .DistalBare = 0.01f, .ProximalAngle = { 88.0f, 12.0f }, .DistalAngle = { 62.0f, 15.0f },
            .MinimumLength = 0.50f, .MaximumLength = 7.0f, .EpitonyBias = 0.0f, .AbortShare = 0.12f, .SnappedShare = 0.05f, .StepLength = 0.16f,
            .Tropism = { .Sinuosity = 30.0f, .Wavelength = 1.3f, .CrookDensity = 0.35f, .CrookAngle = 30.0f, .ProximalLift = 5.0f, .MedialLift = -4.0f, .DistalLift = 3.0f,
                         .Plagiotropism = 0.30f, .CrowdingAvoidance = 18.0f, .InsertionRecoil = 0.55f },
        },
        {
            .Spacing = { 0.23f, 0.09f }, .ProximalBare = 0.16f, .Arrangement = LeafArrangement::Distichous, .ProximalAngle = { 62.0f, 12.0f }, .DistalAngle = { 42.0f, 10.0f },
            .LengthRatio = { 0.42f, 0.12f }, .LengthSkew = 0.62f, .MinimumLength = 0.28f, .MaximumLength = 2.4f, .EpitonyBias = 0.4f, .StepLength = 0.10f,
            .Tropism = { .Sinuosity = 42.0f, .Wavelength = 0.7f, .CrookDensity = 0.5f, .CrookAngle = 26.0f, .ProximalLift = -4.0f, .MedialLift = -8.0f, .DistalLift = 4.0f,
                         .Plagiotropism = 0.60f, .CrowdingAvoidance = 22.0f, .InsertionRecoil = 0.5f },
        },
        {
            .Spacing = { 0.118f, 0.045f }, .ProximalBare = 0.10f, .Arrangement = LeafArrangement::Distichous, .ProximalAngle = { 56.0f, 12.0f }, .DistalAngle = { 40.0f, 10.0f },
            .LengthRatio = { 0.36f, 0.12f }, .MinimumLength = 0.14f, .MaximumLength = 0.55f, .StepLength = 0.07f,
            .Tropism = { .Sinuosity = 50.0f, .Wavelength = 0.35f, .ProximalLift = -10.0f, .MedialLift = -18.0f, .DistalLift = -8.0f, .Plagiotropism = 0.5f, .CrowdingAvoidance = 0.0f },
        },
    };

    // 📝 Second crown rule: lower boughs that died in the shade and broke off long ago
    CrownProfile Stubs {};
    Stubs.BareEnabled = true;
    Stubs.Envelope    = { .BasalFraction = 0.17f, .UpperFraction = 0.47f };
    Stubs.Tiers =
    {
        {
            .Spacing = { 1.5f, 0.9f }, .ProximalAngle = { 84.0f, 12.0f }, .DistalAngle = { 74.0f, 12.0f }, .AbsoluteLength = { 1.2f, 0.7f }, .MinimumLength = 0.30f, .MaximumLength = 2.2f,
            .SnappedShare = 1.0f, .SnappedRetention = { 0.36f, 0.22f }, .StepLength = 0.08f,
            .Tropism = { .Sinuosity = 40.0f, .Wavelength = 0.6f, .MedialLift = -10.0f, .CrowdingAvoidance = 0.0f },
        },
    };

    Species.GrowthSequence =
    {
        std::make_shared<BoleGrowth>(BoleProfile
        {
            .Height = { 21.5f, 3.0f }, .Radius = { 0.40f, 0.07f }, .LeanAngle = { 1.5f, 1.8f }, .ForkFraction = { 0.87f, 0.06f }, .LeaderDeflection = { 26.0f, 18.0f },
            .Tropism = { .Sinuosity = 2.8f, .Wavelength = 4.5f, .CrookDensity = 0.05f, .CrookAngle = 9.0f, .CrowdingAvoidance = 0.0f }, .LobeCount = { 8.0f, 2.0f },
        }),
        std::make_shared<CrownGrowth>(Crown),
        std::make_shared<CrownGrowth>(Stubs),
        std::make_shared<SurfaceRootGrowth>(SurfaceRootProfile
        {
            .Reach = { 2.6f, 1.1f }, .RadiusRatio = { 0.40f, 0.10f }, .Emergence = 0.36f, .DescentLength = 1.15f, .ExposedShare = 0.50f, .Undulation = 0.06f, .Meander = 24.0f,
            .SectionAspect = 1.55f, .ForkShare = 0.65f, .ForkLevels = 2u,
        }),
        std::make_shared<PneumatophoreGrowth>(PneumatophoreProfile { .Count = { 17.0f, 7.0f }, .Distance = { 2.9f, 1.7f }, .Height = { 0.52f, 0.42f }, .Stoutness = 0.17f, .TwinShare = 0.38f }),
    };
    Species.SurfaceReliefs =
    {
        std::make_shared<ButtressFluting>(FormulateCypressButtress()),
        std::make_shared<StemUndulation>(UndulationProfile { .Amplitude = 0.045f, .Frequency = 1.4f, .BurlHeight = 0.12f, .BurlShare = 0.12f }),
        std::make_shared<BarkFurrow>(FurrowProfile { .Depth = 0.013f, .Frequency = 12.0f, .Elongation = 9.0f, .CrackWidth = 0.20f, .FullRadius = 0.26f }),
    };
    Species.Foliage =
    {
        .Blueprint = std::make_shared<DistichousSpray>(SprayProfile {}), .Arrangement = LeafArrangement::Distichous, .LeavesPerTwig = { 6.5f, 1.8f }, .ReferenceLength = 0.30f,
        .BareFraction = 0.08f, .TipCrowding = 0.05f, .InsertionAngle = { 50.0f, 14.0f }, .Scale = { 1.0f, 0.24f }, .LightOrientation = 0.72f, .HangAngle = 18.0f, .ShadeTolerance = 0.05f,
        .SunPigment = DecodePigment(0x6E8E3Eu), .ShadePigment = DecodePigment(0x3F602Cu), .YoungPigment = DecodePigment(0x98B254u), .SenescentPigment = DecodePigment(0xA85C28u),
        .SenescentShare = 0.03f, .PigmentVariation = 0.16f,
    };
    Species.BarkPigment =
    {
        .RidgePigment = DecodePigment(0x9A8A7Au), .FurrowPigment = DecodePigment(0x5A4234u), .TwigPigment = DecodePigment(0x7A5E46u), .StainPigment = DecodePigment(0x4A4034u),
        .LichenPigment = DecodePigment(0xA2A892u), .SapwoodPigment = DecodePigment(0xC4B6A0u), .StainElevation = 0.95f, .LichenCoverage = 0.20f,
    };
    Species.Vascular = { .PipeExponent = 2.3f, .TwigRadius = 0.0026f, .ShootsPerMetre = 3.0f, .BoleTaper = 0.44f };
    return Species;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                      WATER TUPELO
//------------------------------------------------------------------------------------------------------------------------

TreeSpecies FormulateWaterTupelo()
{
    TreeSpecies Species {};
    Species.Token          = "water_tupelo";
    Species.VernacularName = "Water tupelo";
    Species.BotanicalName  = "Nyssa aquatica";
    Species.HabitSummary   = "Swollen bottle foot narrowing into a clean bole; ascending crown of broad glossy leaves";

    CrownProfile Crown {};
    Crown.Envelope = { .Radius = { 4.3f, 0.6f }, .BasalFraction = 0.50f, .WidestFraction = 0.48f, .LowerReach = 0.58f, .UpperExponent = 2.1f, .Irregularity = 0.38f };
    Crown.Tiers =
    {
        {
            .Spacing = { 0.42f, 0.19f }, .DistalCrowding = 0.70f, .DistalBare = 0.01f, .ProximalAngle = { 66.0f, 12.0f }, .DistalAngle = { 38.0f, 10.0f }, .MinimumLength = 0.60f,
            .MaximumLength = 6.5f, .EpitonyBias = 0.0f, .StepLength = 0.16f,
            .Tropism = { .Sinuosity = 24.0f, .Wavelength = 1.4f, .CrookDensity = 0.25f, .CrookAngle = 26.0f, .ProximalLift = 7.0f, .MedialLift = 1.0f, .DistalLift = 5.0f,
                         .CrowdingAvoidance = 18.0f, .InsertionRecoil = 0.5f },
        },
        {
            .Spacing = { 0.255f, 0.10f }, .ProximalBare = 0.22f, .ProximalAngle = { 58.0f, 12.0f }, .DistalAngle = { 40.0f, 10.0f }, .LengthRatio = { 0.42f, 0.12f }, .LengthSkew = 0.55f,
            .MinimumLength = 0.35f, .MaximumLength = 2.6f, .StepLength = 0.11f,
            .Tropism = { .Sinuosity = 36.0f, .Wavelength = 0.8f, .CrookDensity = 0.4f, .CrookAngle = 24.0f, .ProximalLift = 4.0f, .DistalLift = 7.0f, .CrowdingAvoidance = 22.0f, .InsertionRecoil = 0.5f },
        },
        {
            .Spacing = { 0.145f, 0.05f }, .ProximalBare = 0.18f, .ProximalAngle = { 54.0f, 12.0f }, .DistalAngle = { 38.0f, 10.0f }, .LengthRatio = { 0.38f, 0.12f }, .MinimumLength = 0.20f,
            .MaximumLength = 0.70f, .StepLength = 0.08f,
            .Tropism = { .Sinuosity = 40.0f, .Wavelength = 0.4f, .ProximalLift = 8.0f, .MedialLift = 4.0f, .DistalLift = 12.0f, .CrowdingAvoidance = 0.0f },
        },
    };

    Species.GrowthSequence =
    {
        std::make_shared<BoleGrowth>(BoleProfile
        {
            .Height = { 19.5f, 2.4f }, .Radius = { 0.31f, 0.05f }, .LeanAngle = { 2.6f, 2.6f },
            .Tropism = { .Sinuosity = 4.6f, .Wavelength = 3.8f, .CrookDensity = 0.08f, .CrookAngle = 10.0f, .CrowdingAvoidance = 0.0f }, .LobeCount = { 6.0f, 1.6f },
        }),
        std::make_shared<CrownGrowth>(Crown),
        std::make_shared<SurfaceRootGrowth>(SurfaceRootProfile
        {
            .Reach = { 1.7f, 0.7f }, .RadiusRatio = { 0.42f, 0.10f }, .Emergence = 0.18f, .DescentLength = 0.95f, .ExposedShare = 0.42f, .Undulation = 0.04f, .Meander = 30.0f,
            .SectionAspect = 1.25f, .ForkShare = 0.55f, .ForkLevels = 1u,
        }),
    };
    Species.SurfaceReliefs =
    {
        std::make_shared<BasalSwelling>(SwellingProfile { .SwellRadius = 0.78f, .SwellHeight = 3.5f, .ShoulderShape = 1.45f, .LobeModulation = 0.17f }),
        std::make_shared<ButtressFluting>(ButtressProfile { .FlareRadius = 0.16f, .FlareHeight = 0.45f, .ValleyDepth = 0.70f, .FluteClimb = 2.4f, .FluteDepth = 0.06f }),
        std::make_shared<StemUndulation>(UndulationProfile { .Amplitude = 0.05f, .Frequency = 1.2f, .BurlHeight = 0.16f, .BurlShare = 0.13f }),
        std::make_shared<BarkFurrow>(FurrowProfile { .Depth = 0.012f, .Frequency = 13.0f, .Elongation = 3.6f, .CrackWidth = 0.17f, .FullRadius = 0.26f }),
    };
    Species.Foliage =
    {
        .Blueprint = std::make_shared<SimpleLamina>(LaminaProfile
        {
            .Length = 0.150f, .WidthRatio = 0.47f, .WidestPosition = 0.42f, .BasalShape = 0.75f, .TipShape = 1.25f, .PetioleLength = 0.034f, .PetioleRadius = 0.0013f, .FoldAngle = 15.0f,
            .CurlAngle = { 40.0f, 28.0f }, .Undulation = 0.05f, .WaveCount = 2.0f, .SegmentCount = 6u,
        }),
        .Arrangement = LeafArrangement::Spiral, .LeavesPerTwig = { 10.0f, 3.0f }, .ReferenceLength = 0.42f, .BareFraction = 0.25f, .TipCrowding = 0.55f, .InsertionAngle = { 58.0f, 14.0f },
        .Scale = { 1.0f, 0.26f }, .LightOrientation = 0.60f, .HangAngle = 20.0f, .ShadeTolerance = 0.09f,
        .SunPigment = DecodePigment(0x5F8436u), .ShadePigment = DecodePigment(0x2F5226u), .YoungPigment = DecodePigment(0x98AE52u), .SenescentPigment = DecodePigment(0xA83C22u),
        .SenescentShare = 0.03f, .PigmentVariation = 0.15f,
    };
    Species.BarkPigment =
    {
        .RidgePigment = DecodePigment(0x8E857Au), .FurrowPigment = DecodePigment(0x4A4038u), .TwigPigment = DecodePigment(0x6E5642u), .StainPigment = DecodePigment(0x4C463Au),
        .LichenPigment = DecodePigment(0xA8AE9Eu), .SapwoodPigment = DecodePigment(0xC8BCA8u), .StainElevation = 1.10f, .LichenCoverage = 0.24f,
    };
    Species.Vascular = { .PipeExponent = 2.3f, .TwigRadius = 0.0028f, .ShootsPerMetre = 2.5f, .BoleTaper = 0.26f };
    return Species;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                      RED MANGROVE
//------------------------------------------------------------------------------------------------------------------------

TreeSpecies FormulateRedMangrove()
{
    TreeSpecies Species {};
    Species.Token          = "red_mangrove";
    Species.VernacularName = "Red mangrove";
    Species.BotanicalName  = "Rhizophora mangle";
    Species.HabitSummary   = "Bole lifted out of the water by branching stilt roots; low dense crown of leaf rosettes";

    CrownProfile Crown {};
    Crown.Envelope = { .Radius = { 3.2f, 0.5f }, .BasalFraction = 0.40f, .WidestFraction = 0.40f, .LowerReach = 0.74f, .UpperExponent = 2.3f, .Irregularity = 0.34f };
    Crown.Tiers =
    {
        {
            .Spacing = { 0.28f, 0.13f }, .DistalCrowding = 0.70f, .DistalBare = 0.01f, .ProximalAngle = { 68.0f, 14.0f }, .DistalAngle = { 40.0f, 12.0f }, .MinimumLength = 0.45f,
            .MaximumLength = 4.6f, .EpitonyBias = 0.0f, .StepLength = 0.12f,
            .Tropism = { .Sinuosity = 48.0f, .Wavelength = 0.8f, .CrookDensity = 0.7f, .CrookAngle = 32.0f, .ProximalLift = 8.0f, .MedialLift = 3.0f, .DistalLift = 14.0f,
                         .CrowdingAvoidance = 24.0f, .InsertionRecoil = 0.7f },
        },
        {
            .Spacing = { 0.23f, 0.09f }, .ProximalBare = 0.28f, .Arrangement = LeafArrangement::Decussate, .ProximalAngle = { 56.0f, 14.0f }, .DistalAngle = { 40.0f, 12.0f },
            .LengthRatio = { 0.44f, 0.14f }, .LengthSkew = 0.5f, .MinimumLength = 0.25f, .MaximumLength = 1.6f, .StepLength = 0.09f,
            .Tropism = { .Sinuosity = 55.0f, .Wavelength = 0.5f, .CrookDensity = 0.8f, .CrookAngle = 28.0f, .ProximalLift = 12.0f, .MedialLift = 8.0f, .DistalLift = 18.0f,
                         .CrowdingAvoidance = 24.0f, .InsertionRecoil = 0.6f },
        },
        {
            .Spacing = { 0.16f, 0.05f }, .ProximalBare = 0.30f, .Arrangement = LeafArrangement::Decussate, .ProximalAngle = { 52.0f, 12.0f }, .DistalAngle = { 40.0f, 10.0f },
            .LengthRatio = { 0.42f, 0.14f }, .MinimumLength = 0.13f, .MaximumLength = 0.45f, .AbortShare = 0.15f, .StepLength = 0.06f,
            .Tropism = { .Sinuosity = 50.0f, .Wavelength = 0.3f, .ProximalLift = 20.0f, .MedialLift = 20.0f, .DistalLift = 34.0f, .CrowdingAvoidance = 0.0f },
        },
    };

    Species.GrowthSequence =
    {
        std::make_shared<BoleGrowth>(BoleProfile
        {
            .Height = { 7.4f, 1.0f }, .Radius = { 0.115f, 0.022f }, .LeanAngle = { 6.0f, 5.0f }, .StemCount = { 1.5f, 0.9f }, .StemElevation = { 2.0f, 0.5f }, .StemDivergence = { 30.0f, 8.0f },
            .Tropism = { .Sinuosity = 13.0f, .Wavelength = 1.6f, .CrookDensity = 0.30f, .CrookAngle = 18.0f, .ProximalLift = 2.0f, .CrowdingAvoidance = 0.0f }, .LobeCount = { 5.0f, 1.0f },
        }),
        std::make_shared<CrownGrowth>(Crown),
        std::make_shared<PropRootGrowth>(PropRootProfile
        {
            .Count = { 20.0f, 5.0f }, .Elevation = { 1.50f, 1.15f }, .Reach = { 1.75f, 0.95f }, .Radius = { 0.034f, 0.011f }, .ArchLift = 0.18f, .ForkCount = { 1.6f, 1.0f }, .ForkLevels = 2u,
            .SuspendedShare = 0.12f,
        }),
        std::make_shared<AerialRootGrowth>(AerialRootProfile
        {
            .Count = { 9.0f, 4.0f }, .ClusterSize = { 1.6f, 0.9f }, .Radius = { 0.009f, 0.003f }, .PillarShare = 0.20f, .PillarRadius = { 0.018f, 0.006f }, .HangingShare = { 0.5f, 0.3f },
        }),
    };
    Species.SurfaceReliefs =
    {
        std::make_shared<BasalSwelling>(SwellingProfile { .SwellRadius = 0.0f, .SwellHeight = 1.7f, .ShoulderShape = 0.8f, .RelativeSwell = -0.46f, .LobeModulation = 0.0f }),
        std::make_shared<StemUndulation>(UndulationProfile { .Amplitude = 0.07f, .Frequency = 2.2f, .BurlHeight = 0.16f, .BurlShare = 0.14f }),
        std::make_shared<BarkFurrow>(FurrowProfile { .Depth = 0.0042f, .Frequency = 24.0f, .Elongation = 2.2f, .CrackWidth = 0.13f, .FullRadius = 0.11f }),
    };
    Species.Foliage =
    {
        .Blueprint = std::make_shared<SimpleLamina>(LaminaProfile
        {
            .Length = 0.108f, .WidthRatio = 0.45f, .WidestPosition = 0.54f, .BasalShape = 1.0f, .TipShape = 0.80f, .PetioleLength = 0.016f, .PetioleRadius = 0.0017f, .FoldAngle = 11.0f,
            .CurlAngle = { 14.0f, 22.0f }, .Undulation = 0.02f, .SegmentCount = 6u,
        }),
        .Arrangement = LeafArrangement::Rosette, .LeavesPerTwig = { 8.0f, 2.0f }, .ReferenceLength = 0.20f, .BareFraction = 0.35f, .InsertionAngle = { 54.0f, 10.0f }, .Scale = { 1.0f, 0.20f },
        .LightOrientation = 0.30f, .HangAngle = 3.0f, .ShadeTolerance = 0.08f,
        .SunPigment = DecodePigment(0x5C8038u), .ShadePigment = DecodePigment(0x264A24u), .YoungPigment = DecodePigment(0x9CB84Au), .SenescentPigment = DecodePigment(0xC8AC34u),
        .SenescentShare = 0.05f, .PigmentVariation = 0.12f,
    };
    Species.BarkPigment =
    {
        .RidgePigment = DecodePigment(0x94867Au), .FurrowPigment = DecodePigment(0x604A3Eu), .TwigPigment = DecodePigment(0x7E5440u), .StainPigment = DecodePigment(0x5E4436u),
        .LichenPigment = DecodePigment(0xB0B2A6u), .SapwoodPigment = DecodePigment(0xC09478u), .StainElevation = 0.55f, .LichenCoverage = 0.22f,
    };
    Species.Vascular = { .PipeExponent = 2.4f, .TwigRadius = 0.0036f, .ShootsPerMetre = 2.0f, .BoleTaper = 0.12f };
    return Species;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                     SWAMP LIVE OAK
//------------------------------------------------------------------------------------------------------------------------

TreeSpecies FormulateSwampLiveOak()
{
    TreeSpecies Species {};
    Species.Token          = "swamp_live_oak";
    Species.VernacularName = "Swamp live oak";
    Species.BotanicalName  = "Quercus virginiana";
    Species.HabitSummary   = "Short massive bole dividing into crooked boughs that sprawl wider than the tree is tall";

    CrownProfile Crown {};
    Crown.Envelope = { .Radius = { 8.8f, 1.1f }, .BasalFraction = 0.16f, .WidestFraction = 0.32f, .LowerReach = 0.94f, .UpperExponent = 2.0f, .Irregularity = 0.30f };
    Crown.Tiers =
    {
        {
            .Spacing = { 0.44f, 0.24f }, .DistalCrowding = 1.10f, .DistalBare = 0.02f, .ProximalAngle = { 70.0f, 10.0f }, .DistalAngle = { 46.0f, 12.0f }, .MinimumLength = 1.20f,
            .MaximumLength = 12.0f, .EpitonyBias = 0.35f, .AbortShare = 0.04f, .StepLength = 0.20f,
            .Tropism = { .Sinuosity = 25.0f, .Wavelength = 1.9f, .CrookDensity = 0.30f, .CrookAngle = 34.0f, .ProximalLift = 2.0f, .MedialLift = -6.0f, .DistalLift = 10.0f,
                         .CrowdingAvoidance = 14.0f, .InsertionRecoil = 0.95f },
        },
        {
            .Spacing = { 0.45f, 0.19f }, .DistalCrowding = 0.55f, .ProximalBare = 0.22f, .ProximalAngle = { 60.0f, 14.0f }, .DistalAngle = { 42.0f, 12.0f }, .LengthRatio = { 0.42f, 0.13f },
            .LengthSkew = 0.45f, .MinimumLength = 0.60f, .MaximumLength = 4.0f, .EpitonyBias = 0.60f, .StepLength = 0.14f,
            .Tropism = { .Sinuosity = 38.0f, .Wavelength = 1.0f, .CrookDensity = 0.6f, .CrookAngle = 32.0f, .ProximalLift = 6.0f, .MedialLift = -2.0f, .DistalLift = 11.0f,
                         .CrowdingAvoidance = 20.0f, .InsertionRecoil = 0.8f },
        },
        {
            .Spacing = { 0.22f, 0.08f }, .ProximalBare = 0.16f, .ProximalAngle = { 56.0f, 14.0f }, .DistalAngle = { 40.0f, 12.0f }, .LengthRatio = { 0.42f, 0.13f }, .MinimumLength = 0.30f,
            .MaximumLength = 1.3f, .StepLength = 0.10f,
            .Tropism = { .Sinuosity = 46.0f, .Wavelength = 0.55f, .CrookDensity = 0.8f, .CrookAngle = 28.0f, .ProximalLift = 6.0f, .MedialLift = 2.0f, .DistalLift = 12.0f,
                         .CrowdingAvoidance = 18.0f, .InsertionRecoil = 0.5f },
        },
        {
            .Spacing = { 0.120f, 0.04f }, .ProximalBare = 0.14f, .ProximalAngle = { 52.0f, 12.0f }, .DistalAngle = { 38.0f, 12.0f }, .LengthRatio = { 0.42f, 0.12f }, .MinimumLength = 0.14f,
            .MaximumLength = 0.45f, .StepLength = 0.07f,
            .Tropism = { .Sinuosity = 50.0f, .Wavelength = 0.3f, .ProximalLift = 8.0f, .MedialLift = 6.0f, .DistalLift = 14.0f, .CrowdingAvoidance = 0.0f },
        },
    };

    Species.GrowthSequence =
    {
        std::make_shared<BoleGrowth>(BoleProfile
        {
            .Height = { 11.2f, 1.2f }, .LeaderShare = 0.95f, .Radius = { 0.60f, 0.09f }, .LeanAngle = { 4.5f, 4.0f }, .ForkFraction = { 0.22f, 0.04f }, .LeaderDeflection = { 30.0f, 12.0f },
            .Tropism = { .Sinuosity = 10.0f, .Wavelength = 2.3f, .CrookDensity = 0.14f, .CrookAngle = 20.0f, .MedialLift = -1.0f, .DistalLift = 5.0f, .CrowdingAvoidance = 0.0f },
            .LobeCount = { 6.0f, 1.4f },
        }),
        std::make_shared<CrownGrowth>(Crown),
        std::make_shared<SurfaceRootGrowth>(SurfaceRootProfile
        {
            .Reach = { 4.3f, 1.4f }, .RadiusRatio = { 0.30f, 0.08f }, .Emergence = 0.36f, .DescentLength = 1.05f, .ExposedShare = 0.60f, .Undulation = 0.075f, .Meander = 32.0f,
            .SectionAspect = 1.45f, .ForkShare = 0.75f, .ForkLevels = 2u,
        }),
    };
    Species.SurfaceReliefs =
    {
        std::make_shared<ButtressFluting>(ButtressProfile { .FlareRadius = 0.42f, .FlareHeight = 0.72f, .ValleyDepth = 0.44f, .FluteClimb = 1.6f, .FluteDepth = 0.08f }),
        std::make_shared<StemUndulation>(UndulationProfile { .Amplitude = 0.095f, .Frequency = 1.3f, .BurlHeight = 0.26f, .BurlShare = 0.20f }),
        std::make_shared<BarkFurrow>(FurrowProfile { .Depth = 0.018f, .Frequency = 11.0f, .Elongation = 2.6f, .CrackWidth = 0.23f, .FullRadius = 0.32f }),
    };
    Species.Foliage =
    {
        .Blueprint = std::make_shared<SimpleLamina>(LaminaProfile
        {
            .Length = 0.080f, .WidthRatio = 0.39f, .WidestPosition = 0.52f, .BasalShape = 0.90f, .TipShape = 0.72f, .PetioleLength = 0.0f, .FoldAngle = -13.0f, .CurlAngle = { 12.0f, 24.0f },
            .Undulation = 0.03f, .SegmentCount = 4u,
        }),
        .Arrangement = LeafArrangement::Spiral, .LeavesPerTwig = { 10.0f, 3.0f }, .ReferenceLength = 0.24f, .BareFraction = 0.12f, .TipCrowding = 0.35f, .InsertionAngle = { 56.0f, 16.0f },
        .Scale = { 1.0f, 0.24f }, .LightOrientation = 0.50f, .HangAngle = 4.0f, .ShadeTolerance = 0.07f,
        .SunPigment = DecodePigment(0x637838u), .ShadePigment = DecodePigment(0x2E4424u), .YoungPigment = DecodePigment(0x949C4Eu), .SenescentPigment = DecodePigment(0x947A3Cu),
        .SenescentShare = 0.04f, .PigmentVariation = 0.18f,
    };
    Species.BarkPigment =
    {
        .RidgePigment = DecodePigment(0x867A6Eu), .FurrowPigment = DecodePigment(0x3A302Au), .TwigPigment = DecodePigment(0x746656u), .StainPigment = DecodePigment(0x4A4236u),
        .LichenPigment = DecodePigment(0xAAB09Cu), .SapwoodPigment = DecodePigment(0xC2AE90u), .StainElevation = 0.40f, .LichenCoverage = 0.32f,
    };
    Species.Vascular = { .PipeExponent = 2.35f, .TwigRadius = 0.0025f, .ShootsPerMetre = 2.0f, .BoleTaper = 0.05f };
    return Species;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                      BLACK WILLOW
//------------------------------------------------------------------------------------------------------------------------

TreeSpecies FormulateBlackWillow()
{
    TreeSpecies Species {};
    Species.Token          = "black_willow";
    Species.VernacularName = "Black willow";
    Species.BotanicalName  = "Salix nigra";
    Species.HabitSummary   = "Several leaning stems from one stool, deeply furrowed, trailing curtains of narrow leaves";

    CrownProfile Crown {};
    Crown.Envelope = { .Radius = { 4.9f, 0.7f }, .BasalFraction = 0.30f, .WidestFraction = 0.50f, .LowerReach = 0.62f, .UpperExponent = 1.9f, .Irregularity = 0.42f };
    Crown.Tiers =
    {
        {
            .Spacing = { 0.52f, 0.22f }, .DistalCrowding = 0.70f, .DistalBare = 0.01f, .ProximalAngle = { 48.0f, 10.0f }, .DistalAngle = { 32.0f, 10.0f }, .MinimumLength = 0.70f,
            .MaximumLength = 6.5f, .EpitonyBias = 0.2f, .StepLength = 0.16f,
            .Tropism = { .Sinuosity = 22.0f, .Wavelength = 1.3f, .CrookDensity = 0.30f, .CrookAngle = 24.0f, .ProximalLift = 4.0f, .MedialLift = -4.0f, .DistalLift = -14.0f,
                         .CrowdingAvoidance = 14.0f, .InsertionRecoil = 0.45f },
        },
        {
            .Spacing = { 0.32f, 0.13f }, .ProximalBare = 0.20f, .ProximalAngle = { 46.0f, 12.0f }, .DistalAngle = { 34.0f, 10.0f }, .LengthRatio = { 0.42f, 0.12f }, .LengthSkew = 0.5f,
            .MinimumLength = 0.50f, .MaximumLength = 2.6f, .EpitonyBias = 0.2f, .StepLength = 0.11f,
            .Tropism = { .Sinuosity = 26.0f, .Wavelength = 0.9f, .ProximalLift = 2.0f, .MedialLift = -16.0f, .DistalLift = -34.0f, .CrowdingAvoidance = 14.0f, .InsertionRecoil = 0.3f },
        },
        {
            .Spacing = { 0.185f, 0.07f }, .ProximalBare = 0.10f, .ProximalAngle = { 44.0f, 12.0f }, .DistalAngle = { 32.0f, 10.0f }, .LengthRatio = { 0.66f, 0.22f }, .LengthSkew = 0.35f,
            .MinimumLength = 0.45f, .MaximumLength = 1.5f, .EpitonyBias = 0.0f, .StepLength = 0.10f,
            .Tropism = { .Sinuosity = 22.0f, .Wavelength = 0.6f, .ProximalLift = -26.0f, .MedialLift = -66.0f, .DistalLift = -30.0f, .CrowdingAvoidance = 0.0f },
        },
    };

    Species.GrowthSequence =
    {
        std::make_shared<BoleGrowth>(BoleProfile
        {
            .Height = { 12.2f, 1.5f }, .LeaderShare = 0.98f, .Radius = { 0.28f, 0.05f }, .LeanAngle = { 8.0f, 6.0f }, .StemCount = { 2.7f, 1.0f }, .StemElevation = { 0.60f, 0.35f },
            .StemDivergence = { 32.0f, 9.0f }, .StemVigour = { 0.86f, 0.13f },
            .Tropism = { .Sinuosity = 9.0f, .Wavelength = 2.2f, .CrookDensity = 0.16f, .CrookAngle = 18.0f, .ProximalLift = 2.6f, .MedialLift = 0.8f, .DistalLift = -1.0f, .CrowdingAvoidance = 0.0f },
            .LobeCount = { 6.0f, 2.0f },
        }),
        std::make_shared<CrownGrowth>(Crown),
        std::make_shared<SurfaceRootGrowth>(SurfaceRootProfile
        {
            .Reach = { 2.5f, 1.0f }, .RadiusRatio = { 0.32f, 0.10f }, .Emergence = 0.16f, .DescentLength = 0.60f, .ExposedShare = 0.50f, .Undulation = 0.06f, .Meander = 46.0f,
            .SectionAspect = 1.15f, .ForkShare = 0.80f, .ForkLevels = 2u,
        }),
        std::make_shared<PropRootGrowth>(PropRootProfile
        {
            .Count = { 22.0f, 8.0f }, .Elevation = { 0.36f, 0.22f }, .Reach = { 0.44f, 0.24f }, .Radius = { 0.011f, 0.004f }, .ArchLift = 0.10f, .ForkCount = { 1.0f, 0.8f }, .ForkLevels = 1u,
            .SuspendedShare = 0.0f,
        }),
    };
    Species.SurfaceReliefs =
    {
        std::make_shared<ButtressFluting>(ButtressProfile { .FlareRadius = 0.22f, .FlareHeight = 0.50f, .ValleyDepth = 0.50f, .FluteClimb = 1.2f, .FluteDepth = 0.07f }),
        std::make_shared<StemUndulation>(UndulationProfile { .Amplitude = 0.08f, .Frequency = 1.6f, .BurlHeight = 0.24f, .BurlShare = 0.20f }),
        std::make_shared<BarkFurrow>(FurrowProfile { .Depth = 0.019f, .Frequency = 11.0f, .Elongation = 4.8f, .CrackWidth = 0.25f, .FullRadius = 0.21f }),
    };
    Species.Foliage =
    {
        .Blueprint = std::make_shared<SimpleLamina>(LaminaProfile
        {
            .Length = 0.118f, .WidthRatio = 0.140f, .WidestPosition = 0.32f, .BasalShape = 0.80f, .TipShape = 1.30f, .PetioleLength = 0.007f, .PetioleRadius = 0.0007f, .FoldAngle = 15.0f,
            .CurlAngle = { 42.0f, 30.0f }, .SideCurve = 24.0f, .Undulation = 0.05f, .WaveCount = 2.0f, .SegmentCount = 5u,
        }),
        .Arrangement = LeafArrangement::Spiral, .LeavesPerTwig = { 27.0f, 7.0f }, .ReferenceLength = 0.80f, .BareFraction = 0.06f, .TipCrowding = 0.0f, .InsertionAngle = { 40.0f, 15.0f },
        .Scale = { 1.0f, 0.26f }, .LightOrientation = 0.42f, .HangAngle = 22.0f, .ShadeTolerance = 0.06f,
        .SunPigment = DecodePigment(0x8CA450u), .ShadePigment = DecodePigment(0x4E6E36u), .YoungPigment = DecodePigment(0xB0BE68u), .SenescentPigment = DecodePigment(0xCEB446u),
        .SenescentShare = 0.05f, .PigmentVariation = 0.15f,
    };
    Species.BarkPigment =
    {
        .RidgePigment = DecodePigment(0x7C6E60u), .FurrowPigment = DecodePigment(0x342A24u), .TwigPigment = DecodePigment(0x8E7446u), .StainPigment = DecodePigment(0x443C30u),
        .LichenPigment = DecodePigment(0x969C86u), .SapwoodPigment = DecodePigment(0xCDBB9Au), .StainElevation = 0.55f, .LichenCoverage = 0.20f,
    };
    Species.Vascular = { .PipeExponent = 2.25f, .TwigRadius = 0.0021f, .ShootsPerMetre = 2.0f, .BoleTaper = 0.18f };
    return Species;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                     SWAMP RED MAPLE
//------------------------------------------------------------------------------------------------------------------------

TreeSpecies FormulateSwampRedMaple()
{
    TreeSpecies Species {};
    Species.Token          = "swamp_red_maple";
    Species.VernacularName = "Swamp red maple";
    Species.BotanicalName  = "Acer rubrum";
    Species.HabitSummary   = "Flared foot on snaking surface roots; opposite branching and lobed leaves that turn scarlet in patches";

    CrownProfile Crown {};
    Crown.Envelope = { .Radius = { 3.9f, 0.55f }, .BasalFraction = 0.31f, .WidestFraction = 0.42f, .LowerReach = 0.62f, .UpperExponent = 1.8f, .Irregularity = 0.36f };
    Crown.Tiers =
    {
        {
            .Spacing = { 0.60f, 0.24f }, .DistalCrowding = 0.65f, .DistalBare = 0.01f, .Arrangement = LeafArrangement::Decussate, .ProximalAngle = { 54.0f, 10.0f }, .DistalAngle = { 34.0f, 10.0f },
            .MinimumLength = 0.60f, .MaximumLength = 5.6f, .EpitonyBias = 0.0f, .AbortShare = 0.18f, .StepLength = 0.15f,
            .Tropism = { .Sinuosity = 20.0f, .Wavelength = 1.4f, .CrookDensity = 0.20f, .CrookAngle = 22.0f, .ProximalLift = 8.0f, .MedialLift = 3.0f, .DistalLift = 5.0f,
                         .CrowdingAvoidance = 18.0f, .InsertionRecoil = 0.4f },
        },
        {
            .Spacing = { 0.36f, 0.13f }, .ProximalBare = 0.20f, .Arrangement = LeafArrangement::Decussate, .ProximalAngle = { 52.0f, 12.0f }, .DistalAngle = { 40.0f, 10.0f },
            .LengthRatio = { 0.42f, 0.12f }, .LengthSkew = 0.55f, .MinimumLength = 0.35f, .MaximumLength = 2.2f, .AbortShare = 0.14f, .StepLength = 0.11f,
            .Tropism = { .Sinuosity = 30.0f, .Wavelength = 0.8f, .CrookDensity = 0.3f, .CrookAngle = 20.0f, .ProximalLift = 5.0f, .MedialLift = 1.0f, .DistalLift = 8.0f,
                         .CrowdingAvoidance = 20.0f, .InsertionRecoil = 0.4f },
        },
        {
            .Spacing = { 0.27f, 0.08f }, .ProximalBare = 0.20f, .Arrangement = LeafArrangement::Decussate, .ProximalAngle = { 50.0f, 10.0f }, .DistalAngle = { 38.0f, 10.0f },
            .LengthRatio = { 0.38f, 0.12f }, .MinimumLength = 0.18f, .MaximumLength = 0.60f, .AbortShare = 0.16f, .StepLength = 0.08f,
            .Tropism = { .Sinuosity = 30.0f, .Wavelength = 0.4f, .ProximalLift = 8.0f, .MedialLift = 6.0f, .DistalLift = 14.0f, .CrowdingAvoidance = 0.0f },
        },
    };

    Species.GrowthSequence =
    {
        std::make_shared<BoleGrowth>(BoleProfile
        {
            .Height = { 14.6f, 1.8f }, .Radius = { 0.25f, 0.045f }, .LeanAngle = { 3.4f, 3.0f }, .StemCount = { 1.7f, 0.9f }, .StemElevation = { 0.75f, 0.40f }, .StemDivergence = { 22.0f, 5.0f },
            .Tropism = { .Sinuosity = 6.5f, .Wavelength = 3.0f, .CrookDensity = 0.10f, .CrookAngle = 12.0f, .ProximalLift = 2.2f, .MedialLift = 1.0f, .CrowdingAvoidance = 0.0f },
            .LobeCount = { 6.0f, 1.5f },
        }),
        std::make_shared<CrownGrowth>(Crown),
        std::make_shared<SurfaceRootGrowth>(SurfaceRootProfile
        {
            .Reach = { 3.2f, 1.2f }, .RadiusRatio = { 0.38f, 0.09f }, .Emergence = 0.36f, .DescentLength = 0.74f, .ExposedShare = 0.62f, .Undulation = 0.075f, .Meander = 38.0f,
            .SectionAspect = 1.60f, .ForkShare = 0.75f, .ForkLevels = 2u,
        }),
    };
    Species.SurfaceReliefs =
    {
        std::make_shared<ButtressFluting>(ButtressProfile { .FlareRadius = 0.38f, .FlareHeight = 0.70f, .ValleyDepth = 0.56f, .FluteClimb = 2.2f, .FluteDepth = 0.10f }),
        std::make_shared<StemUndulation>(UndulationProfile { .Amplitude = 0.06f, .Frequency = 1.5f, .BurlHeight = 0.17f, .BurlShare = 0.14f }),
        std::make_shared<BarkFurrow>(FurrowProfile { .Depth = 0.010f, .Frequency = 13.0f, .Elongation = 6.0f, .CrackWidth = 0.17f, .FullRadius = 0.23f }),
    };
    Species.Foliage =
    {
        .Blueprint = std::make_shared<PalmateLamina>(PalmateProfile {}), .Arrangement = LeafArrangement::Decussate, .LeavesPerTwig = { 9.0f, 2.0f }, .ReferenceLength = 0.36f,
        .BareFraction = 0.20f, .TipCrowding = 0.40f, .InsertionAngle = { 58.0f, 12.0f }, .Scale = { 1.0f, 0.24f }, .LightOrientation = 0.68f, .HangAngle = 14.0f, .ShadeTolerance = 0.09f,
        .SunPigment = DecodePigment(0x76943Au), .ShadePigment = DecodePigment(0x3A6028u), .YoungPigment = DecodePigment(0xB0662Eu), .SenescentPigment = DecodePigment(0xB82818u),
        .SenescentShare = 0.24f, .PigmentVariation = 0.14f,
    };
    Species.BarkPigment =
    {
        .RidgePigment = DecodePigment(0x9A948Au), .FurrowPigment = DecodePigment(0x4C443Cu), .TwigPigment = DecodePigment(0x844638u), .StainPigment = DecodePigment(0x4E483Cu),
        .LichenPigment = DecodePigment(0xB4BAAAu), .SapwoodPigment = DecodePigment(0xD0C2A8u), .StainElevation = 0.55f, .LichenCoverage = 0.30f,
    };
    Species.Vascular = { .PipeExponent = 2.3f, .TwigRadius = 0.0024f, .ShootsPerMetre = 2.5f, .BoleTaper = 0.22f };
    return Species;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                      STRANGLER FIG
//------------------------------------------------------------------------------------------------------------------------

TreeSpecies FormulateStranglerFig()
{
    TreeSpecies Species {};
    Species.Token          = "strangler_fig";
    Species.VernacularName = "Strangler fig";
    Species.BotanicalName  = "Ficus aurea";
    Species.HabitSummary   = "Bole fused from a lattice of descending roots; aerial pillars prop a broad, dense, dark crown";

    CrownProfile Crown {};
    Crown.Envelope = { .Radius = { 6.8f, 0.9f }, .BasalFraction = 0.36f, .WidestFraction = 0.36f, .LowerReach = 0.82f, .UpperExponent = 2.4f, .Irregularity = 0.30f };
    Crown.Tiers =
    {
        {
            .Spacing = { 0.50f, 0.24f }, .DistalCrowding = 0.90f, .DistalBare = 0.01f, .ProximalAngle = { 66.0f, 12.0f }, .DistalAngle = { 42.0f, 12.0f }, .MinimumLength = 1.0f,
            .MaximumLength = 10.0f, .EpitonyBias = 0.25f, .AbortShare = 0.05f, .StepLength = 0.19f,
            .Tropism = { .Sinuosity = 27.0f, .Wavelength = 1.6f, .CrookDensity = 0.30f, .CrookAngle = 30.0f, .ProximalLift = 4.0f, .MedialLift = -2.0f, .DistalLift = 7.0f,
                         .CrowdingAvoidance = 16.0f, .InsertionRecoil = 0.85f },
        },
        {
            .Spacing = { 0.34f, 0.14f }, .DistalCrowding = 0.6f, .ProximalBare = 0.22f, .ProximalAngle = { 58.0f, 12.0f }, .DistalAngle = { 42.0f, 12.0f }, .LengthRatio = { 0.44f, 0.13f },
            .LengthSkew = 0.5f, .MinimumLength = 0.50f, .MaximumLength = 3.0f, .StepLength = 0.13f,
            .Tropism = { .Sinuosity = 38.0f, .Wavelength = 0.9f, .CrookDensity = 0.5f, .CrookAngle = 28.0f, .ProximalLift = 5.0f, .MedialLift = 1.0f, .DistalLift = 10.0f,
                         .CrowdingAvoidance = 20.0f, .InsertionRecoil = 0.6f },
        },
        {
            .Spacing = { 0.165f, 0.06f }, .ProximalBare = 0.18f, .ProximalAngle = { 54.0f, 12.0f }, .DistalAngle = { 40.0f, 12.0f }, .LengthRatio = { 0.38f, 0.12f }, .MinimumLength = 0.22f,
            .MaximumLength = 0.90f, .StepLength = 0.09f,
            .Tropism = { .Sinuosity = 40.0f, .Wavelength = 0.45f, .ProximalLift = 8.0f, .MedialLift = 5.0f, .DistalLift = 16.0f, .CrowdingAvoidance = 0.0f },
        },
    };

    Species.GrowthSequence =
    {
        std::make_shared<BoleGrowth>(BoleProfile
        {
            .Height = { 13.0f, 1.5f }, .LeaderShare = 0.98f, .Radius = { 0.50f, 0.08f }, .LeanAngle = { 4.0f, 4.0f }, .ForkFraction = { 0.38f, 0.06f }, .LeaderDeflection = { 28.0f, 12.0f },
            .Tropism = { .Sinuosity = 8.0f, .Wavelength = 2.6f, .CrookDensity = 0.10f, .CrookAngle = 16.0f, .DistalLift = 3.0f, .CrowdingAvoidance = 0.0f }, .LobeCount = { 8.0f, 2.0f },
        }),
        std::make_shared<CrownGrowth>(Crown),
        std::make_shared<StranglerLatticeGrowth>(StranglerLatticeProfile
        {
            .Count = { 14.0f, 3.0f }, .Elevation = { 3.9f, 1.7f }, .RadiusRatio = { 0.25f, 0.11f }, .Wander = 0.85f, .ForkShare = 0.62f, .RunOut = { 2.4f, 1.2f },
        }),
        std::make_shared<SurfaceRootGrowth>(SurfaceRootProfile
        {
            .Reach = { 4.6f, 1.8f }, .RadiusRatio = { 0.27f, 0.08f }, .Emergence = 0.42f, .DescentLength = 1.0f, .ExposedShare = 0.62f, .Undulation = 0.08f, .Meander = 36.0f,
            .SectionAspect = 1.95f, .ForkShare = 0.75f, .ForkLevels = 2u,
        }),
        std::make_shared<AerialRootGrowth>(AerialRootProfile
        {
            .Count = { 20.0f, 6.0f }, .ClusterSize = { 3.0f, 1.7f }, .Radius = { 0.013f, 0.006f }, .PillarShare = 0.36f, .PillarRadius = { 0.080f, 0.038f }, .HangingShare = { 0.42f, 0.30f },
        }),
    };
    Species.SurfaceReliefs =
    {
        std::make_shared<StrandFusion>(StrandProfile { .StrandCount = 10.0f, .StrandHeight = 0.27f, .Winding = 0.60f, .FadeHeight = 6.8f }),
        std::make_shared<ButtressFluting>(ButtressProfile { .FlareRadius = 0.30f, .FlareHeight = 0.60f, .ValleyDepth = 0.42f, .FluteClimb = 1.5f, .FluteDepth = 0.0f }),
        std::make_shared<StemUndulation>(UndulationProfile { .Amplitude = 0.07f, .Frequency = 1.5f, .BurlHeight = 0.18f, .BurlShare = 0.15f }),
        std::make_shared<BarkFurrow>(FurrowProfile { .Depth = 0.0045f, .Frequency = 19.0f, .Elongation = 1.4f, .CrackWidth = 0.12f, .FullRadius = 0.28f }),
    };
    Species.Foliage =
    {
        .Blueprint = std::make_shared<SimpleLamina>(LaminaProfile
        {
            .Length = 0.118f, .WidthRatio = 0.51f, .WidestPosition = 0.48f, .BasalShape = 0.80f, .TipShape = 0.95f, .PetioleLength = 0.030f, .PetioleRadius = 0.0015f, .FoldAngle = 10.0f,
            .CurlAngle = { 18.0f, 22.0f }, .Undulation = 0.02f, .SegmentCount = 5u, .MidribTint = { 1.80f, 1.60f, 1.25f },
        }),
        .Arrangement = LeafArrangement::Spiral, .LeavesPerTwig = { 11.0f, 3.0f }, .ReferenceLength = 0.40f, .BareFraction = 0.22f, .TipCrowding = 0.60f, .InsertionAngle = { 60.0f, 14.0f },
        .Scale = { 1.0f, 0.24f }, .LightOrientation = 0.50f, .HangAngle = 8.0f, .ShadeTolerance = 0.075f,
        .SunPigment = DecodePigment(0x4C6E30u), .ShadePigment = DecodePigment(0x20401Eu), .YoungPigment = DecodePigment(0x94AA48u), .SenescentPigment = DecodePigment(0xC8A838u),
        .SenescentShare = 0.02f, .PigmentVariation = 0.14f,
    };
    Species.BarkPigment =
    {
        .RidgePigment = DecodePigment(0xAEA396u), .FurrowPigment = DecodePigment(0x62564Au), .TwigPigment = DecodePigment(0x8A7660u), .StainPigment = DecodePigment(0x605446u),
        .LichenPigment = DecodePigment(0xC4C8BAu), .SapwoodPigment = DecodePigment(0xCDBFA4u), .StainElevation = 0.35f, .LichenCoverage = 0.26f,
    };
    Species.Vascular = { .PipeExponent = 2.35f, .TwigRadius = 0.0030f, .ShootsPerMetre = 2.0f, .BoleTaper = 0.08f };
    return Species;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                      CYPRESS SNAG
//------------------------------------------------------------------------------------------------------------------------

TreeSpecies FormulateCypressSnag()
{
    TreeSpecies Species {};
    Species.Token          = "cypress_snag";
    Species.VernacularName = "Cypress snag";
    Species.BotanicalName  = "Taxodium distichum (dead)";
    Species.HabitSummary   = "Standing dead cypress: hollow broken top, snapped boughs and bark shed down to silver wood";

    CrownProfile Crown {};
    Crown.BareEnabled = true;
    Crown.Envelope    = { .Radius = { 4.0f, 0.7f }, .BasalFraction = 0.30f, .UpperFraction = 0.95f, .WidestFraction = 0.55f, .LowerReach = 0.65f, .UpperExponent = 5.0f, .Irregularity = 0.50f };
    Crown.Tiers =
    {
        {
            .Spacing = { 0.70f, 0.40f }, .DistalCrowding = 0.80f, .DistalBare = 0.05f, .ProximalAngle = { 84.0f, 14.0f }, .DistalAngle = { 62.0f, 16.0f }, .MinimumLength = 0.50f,
            .MaximumLength = 5.0f, .EpitonyBias = 0.0f, .AbortShare = 0.15f, .SnappedShare = 0.66f, .SnappedRetention = { 0.38f, 0.28f }, .StepLength = 0.13f,
            .Tropism = { .Sinuosity = 36.0f, .Wavelength = 1.1f, .CrookDensity = 0.55f, .CrookAngle = 34.0f, .ProximalLift = 6.0f, .MedialLift = -4.0f, .DistalLift = 4.0f,
                         .Plagiotropism = 0.25f, .CrowdingAvoidance = 16.0f, .InsertionRecoil = 0.8f },
        },
        {
            .Spacing = { 0.42f, 0.20f }, .ProximalBare = 0.24f, .Arrangement = LeafArrangement::Distichous, .ProximalAngle = { 62.0f, 14.0f }, .DistalAngle = { 44.0f, 12.0f },
            .LengthRatio = { 0.40f, 0.16f }, .MinimumLength = 0.24f, .MaximumLength = 1.8f, .AbortShare = 0.28f, .SnappedShare = 0.50f, .SnappedRetention = { 0.42f, 0.28f }, .StepLength = 0.09f,
            .Tropism = { .Sinuosity = 48.0f, .Wavelength = 0.6f, .CrookDensity = 0.8f, .CrookAngle = 30.0f, .MedialLift = -6.0f, .Plagiotropism = 0.4f, .CrowdingAvoidance = 14.0f, .InsertionRecoil = 0.6f },
        },
        {
            .Spacing = { 0.22f, 0.10f }, .ProximalBare = 0.18f, .ProximalAngle = { 56.0f, 14.0f }, .DistalAngle = { 42.0f, 12.0f }, .LengthRatio = { 0.42f, 0.16f }, .MinimumLength = 0.14f,
            .MaximumLength = 0.60f, .AbortShare = 0.35f, .SnappedShare = 0.15f, .StepLength = 0.07f,
            .Tropism = { .Sinuosity = 55.0f, .Wavelength = 0.4f, .MedialLift = -10.0f, .CrowdingAvoidance = 0.0f },
        },
    };

    Species.GrowthSequence =
    {
        std::make_shared<BoleGrowth>(BoleProfile
        {
            .Height = { 12.5f, 2.8f }, .Radius = { 0.38f, 0.06f }, .LeanAngle = { 4.0f, 3.5f },
            .Tropism = { .Sinuosity = 2.8f, .Wavelength = 4.0f, .CrookDensity = 0.05f, .CrookAngle = 9.0f, .CrowdingAvoidance = 0.0f }, .Termination = LimbTermination::Hollow, .LobeCount = { 8.0f, 2.0f },
        }),
        std::make_shared<CrownGrowth>(Crown),
        std::make_shared<SurfaceRootGrowth>(SurfaceRootProfile
        {
            .Reach = { 2.5f, 1.0f }, .RadiusRatio = { 0.42f, 0.10f }, .Emergence = 0.40f, .DescentLength = 1.10f, .ExposedShare = 0.55f, .Undulation = 0.07f, .Meander = 26.0f,
            .SectionAspect = 1.60f, .ForkShare = 0.70f, .ForkLevels = 2u,
        }),
        std::make_shared<PneumatophoreGrowth>(PneumatophoreProfile { .Count = { 11.0f, 5.0f }, .Distance = { 2.7f, 1.5f }, .Height = { 0.44f, 0.34f }, .Stoutness = 0.16f, .TwinShare = 0.30f }),
    };
    Species.SurfaceReliefs =
    {
        std::make_shared<ButtressFluting>(FormulateCypressButtress()),
        std::make_shared<StemUndulation>(UndulationProfile { .Amplitude = 0.05f, .Frequency = 1.4f, .BurlHeight = 0.12f, .BurlShare = 0.10f }),
        std::make_shared<BarkFurrow>(FurrowProfile { .Depth = 0.011f, .Frequency = 14.0f, .Elongation = 11.0f, .CrackWidth = 0.20f, .FullRadius = 0.24f }),
        std::make_shared<BarkShedding>(SheddingProfile { .Thickness = 0.018f, .Coverage = 0.60f, .Frequency = 1.2f }),
    };
    Species.BarkPigment =
    {
        .RidgePigment = DecodePigment(0x7C6E60u), .FurrowPigment = DecodePigment(0x46382Eu), .TwigPigment = DecodePigment(0xA2988Au), .StainPigment = DecodePigment(0x463C30u),
        .LichenPigment = DecodePigment(0x9AA08Cu), .SapwoodPigment = DecodePigment(0xBEB6A8u), .StainElevation = 0.90f, .LichenCoverage = 0.18f,
    };
    Species.Vascular = { .PipeExponent = 2.3f, .TwigRadius = 0.0030f, .ShootsPerMetre = 3.0f, .BoleTaper = 0.0f };
    return Species;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                    PUBLIC FUNCTIONS
//------------------------------------------------------------------------------------------------------------------------

void RegisterSwampTreeLibrary(TreeSpeciesRegistry& Registry)
{
    Registry.RegisterSpecies(FormulateBaldCypress());
    Registry.RegisterSpecies(FormulateWaterTupelo());
    Registry.RegisterSpecies(FormulateRedMangrove());
    Registry.RegisterSpecies(FormulateSwampLiveOak());
    Registry.RegisterSpecies(FormulateBlackWillow());
    Registry.RegisterSpecies(FormulateSwampRedMaple());
    Registry.RegisterSpecies(FormulateStranglerFig());
    Registry.RegisterSpecies(FormulateCypressSnag());
}

} // namespace Frontier::GeometrySpace::Arboreal
