/*============================================================================================================================================
                                                           SWAMPPLANTLIBRARY.CPP
============================================================================================================================================*/
// 🧩 Species definitions. Each one only lists rules, blueprints and proportions; no species-specific code exists anywhere else

//------------------------------------------------------------------------------------------------------------------------
//                                                        INCLUDES
//------------------------------------------------------------------------------------------------------------------------

#include "Engine/GeometrySpace/Procedural/Herbaceous/SwampPlantLibrary.h"

#include "Engine/ColourSpace/TransferFunction.h"
#include "Engine/GeometrySpace/Procedural/Herbaceous/BloomBlueprint.h"
#include "Engine/GeometrySpace/Procedural/Herbaceous/FernBlueprint.h"
#include "Engine/GeometrySpace/Procedural/Herbaceous/FloatletBlueprint.h"
#include "Engine/GeometrySpace/Procedural/Herbaceous/LaminaBlueprint.h"
#include "Engine/GeometrySpace/Procedural/Herbaceous/ShootGrowth.h"

#include <memory>

namespace Frontier::GeometrySpace::Herbaceous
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

} // namespace

//------------------------------------------------------------------------------------------------------------------------
//                                                    WHITE WATER LILY
//------------------------------------------------------------------------------------------------------------------------

PlantSpecies FormulateWhiteWaterLily()
{
    PlantSpecies Species {};
    Species.Token          = "white_water_lily";
    Species.VernacularName = "White water lily";
    Species.BotanicalName  = "Nymphaea odorata";
    Species.HabitSummary   = "Round slit pads crowding the surface on slack stalks, with fragrant many-petalled flowers between them";
    Species.Assemblage     = "Floating leaves";
    Species.WaterDepth     = 0.55f;
    Species.Stand          = { .ShootCount = { 6.0f, 1.0f }, .Radius = 0.85f, .Evenness = 0.9f, .EdgeVigour = 0.80f };
    Species.ShootSequence  =
    {
        std::make_shared<RosetteGrowth>(RosetteProfile
        {
            .Lamina = std::make_shared<PolarLamina>(PolarProfile
            {
                .Length = 0.125f,
                .Outline = { { 0.0f, 0.97f }, { 30.0f, 1.0f }, { 70.0f, 1.0f }, { 110.0f, 1.0f }, { 145.0f, 1.02f }, { 163.0f, 1.03f }, { 170.0f, 0.90f }, { 173.5f, 0.45f }, { 176.0f, 0.06f } },
                .RingCount = 7u, .Refinement = 5u, .Cup = { 0.010f, 0.016f }, .RimCurl = 0.018f, .Undulation = 0.012f, .WaveCount = 7.0f, .VeinCount = 18u, .VeinRelief = 0.006f,
                .VeinTint = { 1.22f, 1.16f, 1.05f }, .RimTint = { 1.16f, 0.90f, 0.82f },
            }),
            .LeafCount = { 9.0f, 2.0f }, .LeafScale = { 1.0f, 0.24f }, .FootSpread = 0.02f, .PetioleRadius = 0.0032f, .FloatingShare = 1.0f, .FloatingReach = { 0.38f, 0.26f },
        }),
        std::make_shared<ScapeGrowth>(ScapeProfile
        {
            .Bloom = std::make_shared<WhorledBloom>(BloomProfile
            {
                .Whorls =
                {
                    { .Count = 4u, .Length = 0.056f, .Width = 0.022f, .OpeningAngle = 82.0f, .CurlAngle = -14.0f, .Cup = 0.30f, .WidestPosition = 0.50f, .TipShape = 0.80f, .Pigment = DecodePigment(0xA6B48Au), .FootPigment = DecodePigment(0x7C8E54u) },
                    { .Count = 8u, .Length = 0.058f, .Width = 0.019f, .OpeningAngle = 70.0f, .CurlAngle = -20.0f, .Cup = 0.36f, .WidestPosition = 0.52f, .TipShape = 0.90f, .Pigment = DecodePigment(0xF6F4EEu), .FootPigment = DecodePigment(0xE8ECCCu) },
                    { .Count = 8u, .Length = 0.052f, .Width = 0.017f, .OpeningAngle = 53.0f, .CurlAngle = -24.0f, .Cup = 0.40f, .WidestPosition = 0.52f, .TipShape = 0.90f, .Pigment = DecodePigment(0xFAF8F2u), .FootPigment = DecodePigment(0xF0F0D8u) },
                    { .Count = 8u, .Length = 0.043f, .Width = 0.014f, .OpeningAngle = 36.0f, .CurlAngle = -24.0f, .Cup = 0.44f, .WidestPosition = 0.52f, .TipShape = 0.95f, .Pigment = DecodePigment(0xFCFAF2u), .FootPigment = DecodePigment(0xF6F0CCu) },
                },
                .Openness = { 0.84f, 0.30f }, .DiscRadius = 0.0065f, .DiscHeight = 0.007f, .DiscPigment = DecodePigment(0xD8B430u), .StamenCount = 64u, .StamenLength = 0.017f, .StamenPigment = DecodePigment(0xF2C832u),
            }),
            .Count = { 1.2f, 0.6f }, .Share = 0.62f, .Radius = 0.0030f, .FloatingEnabled = true,
        }),
    };
    Species.Pigment =
    {
        .Lamina = DecodePigment(0x4E7A34u), .YoungLamina = DecodePigment(0x7E8E46u), .Withered = DecodePigment(0x9A8238u), .Stem = DecodePigment(0x6A7A40u), .StemFoot = DecodePigment(0x5E4A34u),
        .Variation = 0.13f, .WitheredShare = 0.07f, .TipWithering = 0.02f,
    };
    return Species;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                      SPATTERDOCK
//------------------------------------------------------------------------------------------------------------------------

PlantSpecies FormulateSpatterdock()
{
    PlantSpecies Species {};
    Species.Token          = "spatterdock";
    Species.VernacularName = "Spatterdock";
    Species.BotanicalName  = "Nuphar advena";
    Species.HabitSummary   = "Thick heart-shaped leaves, some afloat and most held above the water, around yellow globe flowers";
    Species.Assemblage     = "Floating leaves";
    Species.WaterDepth     = 0.42f;
    Species.Stand          = { .ShootCount = { 7.0f, 1.5f }, .Radius = 0.80f, .Evenness = 0.85f };
    Species.ShootSequence  =
    {
        std::make_shared<RosetteGrowth>(RosetteProfile
        {
            .Lamina = std::make_shared<PolarLamina>(PolarProfile
            {
                .Length = 0.190f,
                .Outline = { { 0.0f, 1.0f }, { 14.0f, 0.95f }, { 40.0f, 0.76f }, { 80.0f, 0.62f }, { 120.0f, 0.64f }, { 146.0f, 0.68f }, { 158.0f, 0.60f }, { 166.0f, 0.30f }, { 170.0f, 0.06f } },
                .RingCount = 7u, .Refinement = 4u, .Cup = { 0.02f, 0.05f }, .Fold = 0.16f, .Droop = { 0.10f, 0.12f }, .Undulation = 0.030f, .WaveCount = 6.0f, .VeinCount = 26u, .VeinRelief = 0.007f,
                .VeinTint = { 1.35f, 1.28f, 1.10f },
            }),
            .LeafCount = { 8.0f, 2.0f }, .LeafScale = { 1.0f, 0.22f }, .YoungOpening = 5.0f, .OldOpening = 34.0f, .FootSpread = 0.03f, .PetioleLength = { 0.24f, 0.11f }, .PetioleRadius = 0.0062f,
            .PetioleArch = 16.0f, .LevelShare = 0.62f, .FloatingShare = 0.30f, .FloatingReach = { 0.48f, 0.24f },
        }),
        std::make_shared<ScapeGrowth>(ScapeProfile
        {
            .Bloom = std::make_shared<WhorledBloom>(BloomProfile
            {
                .Whorls =
                {
                    { .Count = 3u, .Length = 0.026f, .Width = 0.024f, .OpeningAngle = 62.0f, .CurlAngle = -74.0f, .Cup = 0.55f, .WidestPosition = 0.62f, .TipShape = 0.55f, .Pigment = DecodePigment(0x8A9A34u), .FootPigment = DecodePigment(0x6C8234u) },
                    { .Count = 3u, .Length = 0.027f, .Width = 0.025f, .OpeningAngle = 50.0f, .CurlAngle = -70.0f, .Cup = 0.55f, .WidestPosition = 0.62f, .TipShape = 0.55f, .Pigment = DecodePigment(0xEEC21Eu), .FootPigment = DecodePigment(0xC8A41Cu) },
                },
                .Openness = { 0.80f, 0.24f }, .DiscRadius = 0.0095f, .DiscHeight = 0.013f, .DiscFoot = 0.80f, .DiscPigment = DecodePigment(0xB8AC34u), .StamenCount = 40u, .StamenLength = 0.008f, .StamenPigment = DecodePigment(0xDCAE20u),
            }),
            .Count = { 1.4f, 0.6f }, .Share = 0.75f, .Height = { 0.16f, 0.07f }, .Radius = 0.0050f, .LeanAngle = { 12.0f, 9.0f }, .UprightShare = 0.7f,
        }),
    };
    Species.Pigment =
    {
        .Lamina = DecodePigment(0x4C7C2Eu), .YoungLamina = DecodePigment(0x86A048u), .Withered = DecodePigment(0x8E7A34u), .Stem = DecodePigment(0x6E8A3Cu), .StemFoot = DecodePigment(0x5A5A34u),
        .Variation = 0.12f, .WitheredShare = 0.05f, .TipWithering = 0.03f,
    };
    return Species;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                     AMERICAN LOTUS
//------------------------------------------------------------------------------------------------------------------------

PlantSpecies FormulateAmericanLotus()
{
    PlantSpecies Species {};
    Species.Token          = "american_lotus";
    Species.VernacularName = "American lotus";
    Species.BotanicalName  = "Nelumbo lutea";
    Species.HabitSummary   = "Shield leaves on tall stalks above a floating understorey, pale yellow flowers and flat-topped pods";
    Species.Assemblage     = "Floating leaves";
    Species.WaterDepth     = 0.60f;
    Species.Stand          = { .ShootCount = { 9.0f, 2.0f }, .Radius = 1.25f, .Evenness = 0.85f };
    Species.ShootSequence  =
    {
        std::make_shared<RosetteGrowth>(RosetteProfile
        {
            .Lamina = std::make_shared<PolarLamina>(PolarProfile
            {
                .Length = 0.235f, .Outline = { { 0.0f, 0.98f }, { 45.0f, 1.0f }, { 90.0f, 1.02f }, { 135.0f, 1.0f }, { 180.0f, 0.98f } }, .ShieldEnabled = true, .RingCount = 9u, .Refinement = 8u,
                .Cup = { 0.16f, 0.15f }, .Undulation = 0.040f, .WaveCount = 4.0f, .VeinCount = 21u, .VeinRelief = 0.010f, .VeinTint = { 1.32f, 1.24f, 1.14f }, .RimTint = { 1.06f, 1.02f, 0.92f },
            }),
            .LeafCount = { 4.0f, 1.2f }, .LeafScale = { 1.0f, 0.26f }, .YoungOpening = 2.0f, .OldOpening = 15.0f, .FootSpread = 0.05f, .PetioleLength = { 0.62f, 0.26f }, .PetioleRadius = 0.0062f,
            .PetioleArch = 9.0f, .LevelShare = 0.97f, .FloatingShare = 0.26f, .FloatingReach = { 0.50f, 0.25f },
        }),
        std::make_shared<ScapeGrowth>(ScapeProfile
        {
            .Bloom = std::make_shared<WhorledBloom>(BloomProfile
            {
                .Whorls =
                {
                    { .Count = 8u, .Length = 0.108f, .Width = 0.054f, .OpeningAngle = 72.0f, .CurlAngle = -30.0f, .Cup = 0.42f, .WidestPosition = 0.60f, .TipShape = 0.62f, .Pigment = DecodePigment(0xF4E9A8u), .FootPigment = DecodePigment(0xDDE0A0u) },
                    { .Count = 7u, .Length = 0.098f, .Width = 0.050f, .OpeningAngle = 48.0f, .CurlAngle = -34.0f, .Cup = 0.46f, .WidestPosition = 0.60f, .TipShape = 0.62f, .Pigment = DecodePigment(0xF8EEB4u), .FootPigment = DecodePigment(0xECE6A4u) },
                    { .Count = 5u, .Length = 0.082f, .Width = 0.040f, .OpeningAngle = 28.0f, .CurlAngle = -30.0f, .Cup = 0.48f, .WidestPosition = 0.60f, .TipShape = 0.66f, .Pigment = DecodePigment(0xFAF1BEu), .FootPigment = DecodePigment(0xF0E8A8u) },
                },
                .Openness = { 0.80f, 0.34f }, .DiscRadius = 0.021f, .DiscHeight = 0.027f, .DiscFoot = 0.42f, .DiscPigment = DecodePigment(0xDCC84Au), .StamenCount = 90u, .StamenLength = 0.024f, .StamenPigment = DecodePigment(0xF0CE58u),
            }),
            .Count = { 1.0f, 0.4f }, .Share = 0.42f, .Height = { 0.86f, 0.16f }, .Radius = 0.0055f, .LeanAngle = { 4.0f, 4.0f }, .UprightShare = 0.6f,
        }),
        std::make_shared<ScapeGrowth>(ScapeProfile
        {
            .Bloom = std::make_shared<WhorledBloom>(BloomProfile { .DiscRadius = 0.046f, .DiscHeight = 0.060f, .DiscFoot = 0.22f, .DiscPigment = DecodePigment(0x76823Eu) }),
            .Count = { 1.0f, 0.3f }, .Share = 0.30f, .Height = { 0.80f, 0.18f }, .Radius = 0.0055f, .LeanAngle = { 5.0f, 5.0f }, .NodAngle = { 30.0f, 26.0f },
        }),
    };
    Species.Pigment =
    {
        .Lamina = DecodePigment(0x5C8C56u), .YoungLamina = DecodePigment(0x88AC66u), .Withered = DecodePigment(0x94803Eu), .Stem = DecodePigment(0x6E8C48u), .StemFoot = DecodePigment(0x5E5C3Cu),
        .Variation = 0.10f, .WitheredShare = 0.05f, .TipWithering = 0.02f,
    };
    return Species;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                     WATER HYACINTH
//------------------------------------------------------------------------------------------------------------------------

PlantSpecies FormulateWaterHyacinth()
{
    PlantSpecies Species {};
    Species.Token          = "water_hyacinth";
    Species.VernacularName = "Water hyacinth";
    Species.BotanicalName  = "Pontederia crassipes";
    Species.HabitSummary   = "Free-floating rosettes buoyed by inflated stalks, trailing dark roots, with lavender flower spikes";
    Species.Assemblage     = "Floating leaves";
    Species.WaterDepth     = 0.45f;
    Species.Stand          = { .ShootCount = { 24.0f, 4.0f }, .Radius = 0.60f, .Evenness = 0.95f, .VigourSpread = 0.22f, .Anchor = ShootAnchor::WaterSurface };
    Species.ShootSequence  =
    {
        std::make_shared<RosetteGrowth>(RosetteProfile
        {
            .Lamina = std::make_shared<PolarLamina>(PolarProfile
            {
                .Length = 0.082f,
                .Outline = { { 0.0f, 0.78f }, { 25.0f, 0.79f }, { 60.0f, 0.71f }, { 95.0f, 0.70f }, { 130.0f, 0.44f }, { 155.0f, 0.24f }, { 178.0f, 0.12f } },
                .RingCount = 6u, .Refinement = 4u, .Cup = { 0.06f, 0.06f }, .Fold = 0.05f, .Undulation = 0.022f, .WaveCount = 4.0f, .VeinCount = 24u, .VeinRelief = 0.006f, .VeinTint = { 1.16f, 1.12f, 1.05f },
            }),
            .LeafCount = { 9.0f, 2.0f }, .LeafScale = { 1.0f, 0.18f }, .YoungOpening = 9.0f, .OldOpening = 72.0f, .FootSpread = 0.020f, .PetioleLength = { 0.105f, 0.030f }, .PetioleRadius = 0.0048f,
            .PetioleBulge = 2.2f, .PetioleArch = -40.0f, .LevelShare = 0.34f,
        }),
        std::make_shared<RosetteGrowth>(RosetteProfile
        {
            .Lamina = std::make_shared<FrondLamina>(FrondProfile
            {
                .StipeLength = 0.02f, .RachisLength = 0.19f, .RachisRadius = 0.0010f, .PinnaPairs = 26u, .PinnaLength = 0.013f, .PinnaWidth = 0.0016f, .WidestPosition = 0.35f, .FootShare = 0.8f, .PinnaDroop = 0.4f, .Cut = { .RowCount = 2u },
                .ArchAngle = { 6.0f, 6.0f }, .RachisTint = { 0.8f, 0.8f, 0.8f },
            }),
            .LeafCount = { 9.0f, 2.0f }, .YoungOpening = 158.0f, .OldOpening = 172.0f, .FootSpread = 0.022f, .LaminaPigment = DecodePigment(0x3A2E3Cu),
        }),
        std::make_shared<ScapeGrowth>(ScapeProfile
        {
            .Bloom = std::make_shared<WhorledBloom>(BloomProfile
            {
                .Whorls = { { .Count = 6u, .Length = 0.027f, .Width = 0.017f, .OpeningAngle = 66.0f, .CurlAngle = 24.0f, .Cup = 0.30f, .WidestPosition = 0.58f, .TipShape = 0.62f, .Pigment = DecodePigment(0xB49CDCu), .FootPigment = DecodePigment(0x8E70C4u) } },
                .Openness = { 0.90f, 0.14f }, .DiscRadius = 0.0024f, .DiscHeight = 0.005f, .DiscPigment = DecodePigment(0xD8C85Au), .StamenCount = 6u, .StamenLength = 0.012f, .StamenPigment = DecodePigment(0xE8DCF0u),
            }),
            .Count = { 1.0f, 0.0f }, .Share = 0.42f, .Height = { 0.24f, 0.05f }, .Radius = 0.0040f, .LeanAngle = { 5.0f, 5.0f }, .UprightShare = 0.4f, .TierCount = 5u, .TierSize = 3u, .TierSpacing = 0.017f, .PedicelLength = 0.012f,
        }),
    };
    Species.Pigment =
    {
        .Lamina = DecodePigment(0x5E9434u), .YoungLamina = DecodePigment(0x8CB848u), .Withered = DecodePigment(0x8C7434u), .Stem = DecodePigment(0x84AC4Au), .StemFoot = DecodePigment(0x6E8A3Eu),
        .Variation = 0.11f, .WitheredShare = 0.05f, .TipWithering = 0.03f,
    };
    return Species;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                    COMMON DUCKWEED
//------------------------------------------------------------------------------------------------------------------------

PlantSpecies FormulateDuckweed()
{
    PlantSpecies Species {};
    Species.Token          = "duckweed";
    Species.VernacularName = "Common duckweed";
    Species.BotanicalName  = "Lemna minor";
    Species.HabitSummary   = "A single packed layer of thousands of tiny lenses, each group trailing one root per frond";
    Species.Assemblage     = "Duckweeds and floating ferns";
    Species.WaterDepth     = 0.25f;
    Species.Stand          = { .ShootCount = { 1.0f, 0.0f }, .Radius = 0.0f, .VigourSpread = 0.0f, .Anchor = ShootAnchor::WaterSurface };
    Species.ShootSequence  =
    {
        std::make_shared<FloatingMatGrowth>(FloatingMatProfile
        {
            .Floatlet = std::make_shared<LensFloatlet>(LensProfile { .Length = 0.0044f, .WidthRatio = 0.68f, .Convexity = 0.15f, .FrondCount = { 2.9f, 1.3f }, .RootLength = 0.016f, .SideCount = 9u, .UnderPigment = DecodePigment(0x8A9A4Au) }),
            .PlantCount = { 7000.0f, 400.0f }, .Radius = 0.34f, .Packing = 0.62f, .DriftScale = 6.0f, .Openness = 0.36f,
        }),
    };
    Species.Pigment =
    {
        .Lamina = DecodePigment(0x7EA838u), .YoungLamina = DecodePigment(0xA6CA54u), .Withered = DecodePigment(0xB8A650u), .Stem = DecodePigment(0x82A83Cu), .StemFoot = DecodePigment(0x6A7C34u),
        .Variation = 0.16f, .WitheredShare = 0.03f, .TipWithering = 0.00f,
    };
    return Species;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                     GIANT DUCKWEED
//------------------------------------------------------------------------------------------------------------------------

PlantSpecies FormulateGiantDuckweed()
{
    PlantSpecies Species {};
    Species.Token          = "giant_duckweed";
    Species.VernacularName = "Giant duckweed";
    Species.BotanicalName  = "Spirodela polyrhiza";
    Species.HabitSummary   = "Round, broad fronds in twos to fives with a reddish rim, wine-red underside and tufts of roots";
    Species.Assemblage     = "Duckweeds and floating ferns";
    Species.WaterDepth     = 0.25f;
    Species.Stand          = { .ShootCount = { 1.0f, 0.0f }, .Radius = 0.0f, .VigourSpread = 0.0f, .Anchor = ShootAnchor::WaterSurface };
    Species.ShootSequence  =
    {
        std::make_shared<FloatingMatGrowth>(FloatingMatProfile
        {
            .Floatlet = std::make_shared<LensFloatlet>(LensProfile { .Length = 0.0086f, .WidthRatio = 0.86f, .Convexity = 0.09f, .Thickness = 0.06f, .FrondCount = { 3.4f, 1.4f }, .RootCount = 8u, .RootLength = 0.022f, .SideCount = 13u, .RimTint = { 1.0f, 0.78f, 0.74f }, .UnderPigment = DecodePigment(0x7A3040u) }),
            .PlantCount = { 2600.0f, 200.0f }, .Radius = 0.40f, .Packing = 0.64f, .DriftScale = 4.6f, .Openness = 0.36f,
        }),
    };
    Species.Pigment =
    {
        .Lamina = DecodePigment(0x6A9A34u), .YoungLamina = DecodePigment(0x92BA4Cu), .Withered = DecodePigment(0xB09A48u), .Stem = DecodePigment(0x82A83Cu), .StemFoot = DecodePigment(0x6A7C34u),
        .Variation = 0.13f, .WitheredShare = 0.03f, .TipWithering = 0.00f,
    };
    return Species;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                     STAR DUCKWEED
//------------------------------------------------------------------------------------------------------------------------

PlantSpecies FormulateStarDuckweed()
{
    PlantSpecies Species {};
    Species.Token          = "star_duckweed";
    Species.VernacularName = "Star duckweed";
    Species.BotanicalName  = "Lemna trisulca";
    Species.HabitSummary   = "Translucent stalked fronds joined at right angles into chains that hang tangled below the surface";
    Species.Assemblage     = "Duckweeds and floating ferns";
    Species.WaterDepth     = 0.22f;
    Species.Stand          = { .ShootCount = { 1.0f, 0.0f }, .Radius = 0.0f, .VigourSpread = 0.0f, .Anchor = ShootAnchor::WaterSurface };
    Species.ShootSequence  =
    {
        std::make_shared<FloatingMatGrowth>(FloatingMatProfile
        {
            .Floatlet = std::make_shared<LensFloatlet>(LensProfile { .Length = 0.0095f, .WidthRatio = 0.44f, .Convexity = 0.05f, .Thickness = 0.03f, .FrondCount = { 5.0f, 2.0f }, .Arrangement = LensArrangement::Chain, .RootCount = 0u, .SideCount = 11u, .UnderPigment = DecodePigment(0x6E8E48u) }),
            .PlantCount = { 760.0f, 80.0f }, .Radius = 0.26f, .DriftScale = 6.5f, .Openness = 0.34f, .SubmergedDepth = 0.016f,
        }),
    };
    Species.Pigment =
    {
        .Lamina = DecodePigment(0x7A9E50u), .YoungLamina = DecodePigment(0x9EBE6Eu), .Withered = DecodePigment(0x9A9458u), .Stem = DecodePigment(0x82A83Cu), .StemFoot = DecodePigment(0x6A7C34u),
        .Variation = 0.14f, .WitheredShare = 0.03f, .TipWithering = 0.00f,
    };
    return Species;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                       WATERMEAL
//------------------------------------------------------------------------------------------------------------------------

PlantSpecies FormulateWatermeal()
{
    PlantSpecies Species {};
    Species.Token          = "watermeal";
    Species.VernacularName = "Watermeal";
    Species.BotanicalName  = "Wolffia columbiana";
    Species.HabitSummary   = "The smallest flowering plant: rootless green grains barely a millimetre long, scattered like meal";
    Species.Assemblage     = "Duckweeds and floating ferns";
    Species.WaterDepth     = 0.20f;
    Species.Stand          = { .ShootCount = { 1.0f, 0.0f }, .Radius = 0.0f, .VigourSpread = 0.0f, .Anchor = ShootAnchor::WaterSurface };
    Species.ShootSequence  =
    {
        std::make_shared<FloatingMatGrowth>(FloatingMatProfile
        {
            .Floatlet = std::make_shared<LensFloatlet>(LensProfile { .Length = 0.00125f, .WidthRatio = 0.80f, .Convexity = 0.40f, .Thickness = 0.52f, .FrondCount = { 1.5f, 0.8f }, .RootCount = 0u, .SideCount = 8u, .UnderPigment = DecodePigment(0x9AB048u) }),
            .PlantCount = { 15000.0f, 900.0f }, .Radius = 0.110f, .Packing = 0.84f, .DriftScale = 17.0f, .Openness = 0.40f,
        }),
    };
    Species.Pigment =
    {
        .Lamina = DecodePigment(0x86B03Eu), .YoungLamina = DecodePigment(0xA8CC5Cu), .Withered = DecodePigment(0xB8AC5Cu), .Stem = DecodePigment(0x82A83Cu), .StemFoot = DecodePigment(0x6A7C34u),
        .Variation = 0.15f, .WitheredShare = 0.02f, .TipWithering = 0.00f,
    };
    return Species;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                     MOSQUITO FERN
//------------------------------------------------------------------------------------------------------------------------

PlantSpecies FormulateMosquitoFern()
{
    PlantSpecies Species {};
    Species.Token          = "mosquito_fern";
    Species.VernacularName = "Mosquito fern";
    Species.BotanicalName  = "Azolla caroliniana";
    Species.HabitSummary   = "Floating fern of tiny overlapping scales, green in shade and flushing crimson at its sunlit edges";
    Species.Assemblage     = "Duckweeds and floating ferns";
    Species.WaterDepth     = 0.25f;
    Species.Stand          = { .ShootCount = { 1.0f, 0.0f }, .Radius = 0.0f, .VigourSpread = 0.0f, .Anchor = ShootAnchor::WaterSurface };
    Species.ShootSequence  =
    {
        std::make_shared<FloatingMatGrowth>(FloatingMatProfile
        {
            .Floatlet = std::make_shared<ScaleFloatlet>(ScaleFloatletProfile {}),
            .PlantCount = { 1700.0f, 150.0f }, .Radius = 0.32f, .Packing = 0.72f, .DriftScale = 5.0f, .Openness = 0.34f,
        }),
    };
    Species.Pigment =
    {
        .Lamina = DecodePigment(0x5E8A48u), .YoungLamina = DecodePigment(0x86AA5Cu), .Withered = DecodePigment(0x8A5A3Au), .Stem = DecodePigment(0x82A83Cu), .StemFoot = DecodePigment(0x6A7C34u),
        .Variation = 0.15f, .WitheredShare = 0.03f, .TipWithering = 0.00f,
    };
    return Species;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                     WATER SPANGLES
//------------------------------------------------------------------------------------------------------------------------

PlantSpecies FormulateWaterSpangles()
{
    PlantSpecies Species {};
    Species.Token          = "water_spangles";
    Species.VernacularName = "Water spangles";
    Species.BotanicalName  = "Salvinia minima";
    Species.HabitSummary   = "Floating fern with paired, folded, velvety leaves and feathery brown filaments hanging beneath";
    Species.Assemblage     = "Duckweeds and floating ferns";
    Species.WaterDepth     = 0.25f;
    Species.Stand          = { .ShootCount = { 1.0f, 0.0f }, .Radius = 0.0f, .VigourSpread = 0.0f, .Anchor = ShootAnchor::WaterSurface };
    Species.ShootSequence  =
    {
        std::make_shared<FloatingMatGrowth>(FloatingMatProfile
        {
            .Floatlet = std::make_shared<PairedFloatlet>(PairedFloatletProfile {}),
            .PlantCount = { 460.0f, 40.0f }, .Radius = 0.38f, .Packing = 0.62f, .DriftScale = 4.0f, .Openness = 0.34f,
        }),
    };
    Species.Pigment =
    {
        .Lamina = DecodePigment(0x76A450u), .YoungLamina = DecodePigment(0x9EC468u), .Withered = DecodePigment(0x9A7E46u), .Stem = DecodePigment(0x82A83Cu), .StemFoot = DecodePigment(0x6A7C34u),
        .Variation = 0.13f, .WitheredShare = 0.05f, .TipWithering = 0.02f,
    };
    return Species;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                 MIXED DUCKWEED CARPET
//------------------------------------------------------------------------------------------------------------------------

PlantSpecies FormulateDuckweedCarpet()
{
    PlantSpecies Species {};
    Species.Token          = "duckweed_carpet";
    Species.VernacularName = "Mixed duckweed carpet";
    Species.BotanicalName  = "Spirodela, Lemna, Wolffia, Azolla";
    Species.HabitSummary   = "How swamp water really looks: giant and common duckweed, mosquito fern and watermeal sharing one film";
    Species.Assemblage     = "Duckweeds and floating ferns";
    Species.WaterDepth     = 0.30f;
    Species.Stand          = { .ShootCount = { 1.0f, 0.0f }, .Radius = 0.0f, .VigourSpread = 0.0f, .Anchor = ShootAnchor::WaterSurface };
    Species.ShootSequence  =
    {
        std::make_shared<FloatingMatGrowth>(FloatingMatProfile
        {
            .Floatlet = std::make_shared<LensFloatlet>(LensProfile { .Length = 0.0086f, .WidthRatio = 0.86f, .Convexity = 0.09f, .Thickness = 0.06f, .FrondCount = { 3.4f, 1.4f }, .RootCount = 8u, .RootLength = 0.022f, .SideCount = 13u, .RimTint = { 1.0f, 0.78f, 0.74f }, .UnderPigment = DecodePigment(0x7A3040u) }),
            .PlantCount = { 420.0f, 60.0f }, .Radius = 0.36f, .Packing = 0.70f, .DriftScale = 5.0f, .Openness = 0.44f, .Pigment = DecodePigment(0x6A9A34u),
        }),
        std::make_shared<FloatingMatGrowth>(FloatingMatProfile
        {
            .Floatlet = std::make_shared<ScaleFloatlet>(ScaleFloatletProfile {}),
            .PlantCount = { 170.0f, 40.0f }, .Radius = 0.36f, .Packing = 0.86f, .DriftScale = 7.0f, .Openness = 0.55f, .Pigment = DecodePigment(0x5E8A48u),
        }),
        std::make_shared<FloatingMatGrowth>(FloatingMatProfile
        {
            .Floatlet = std::make_shared<LensFloatlet>(LensProfile { .Length = 0.0044f, .WidthRatio = 0.68f, .Convexity = 0.15f, .FrondCount = { 2.9f, 1.3f }, .RootLength = 0.016f, .SideCount = 9u, .UnderPigment = DecodePigment(0x8A9A4Au) }),
            .PlantCount = { 3600.0f, 200.0f }, .Radius = 0.37f, .Packing = 0.64f, .DriftScale = 5.0f, .Openness = 0.32f,
        }),
        std::make_shared<FloatingMatGrowth>(FloatingMatProfile
        {
            .Floatlet = std::make_shared<LensFloatlet>(LensProfile { .Length = 0.00125f, .WidthRatio = 0.80f, .Convexity = 0.40f, .Thickness = 0.52f, .FrondCount = { 1.5f, 0.8f }, .RootCount = 0u, .SideCount = 8u, .UnderPigment = DecodePigment(0x9AB048u) }),
            .PlantCount = { 7000.0f, 400.0f }, .Radius = 0.37f, .Packing = 0.90f, .DriftScale = 6.0f, .Openness = 0.36f, .Pigment = DecodePigment(0x9CC050u),
        }),
    };
    Species.Pigment =
    {
        .Lamina = DecodePigment(0x7EA838u), .YoungLamina = DecodePigment(0xA6CA54u), .Withered = DecodePigment(0xB8A650u), .Stem = DecodePigment(0x82A83Cu), .StemFoot = DecodePigment(0x6A7C34u),
        .Variation = 0.16f, .WitheredShare = 0.03f, .TipWithering = 0.00f,
    };
    return Species;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                      COMMON REED
//------------------------------------------------------------------------------------------------------------------------

PlantSpecies FormulateCommonReed()
{
    PlantSpecies Species {};
    Species.Token          = "common_reed";
    Species.VernacularName = "Common reed";
    Species.BotanicalName  = "Phragmites australis";
    Species.HabitSummary   = "Dense stand of tall jointed culms with streaming leaves and purple-brown plumes";
    Species.Assemblage     = "Reeds and sedges";
    Species.WaterDepth     = 0.22f;
    Species.Stand          = { .ShootCount = { 74.0f, 12.0f }, .Radius = 0.80f, .Evenness = 0.55f, .EdgeVigour = 0.70f, .VigourSpread = 0.17f };
    Species.ShootSequence  =
    {
        std::make_shared<CulmGrowth>(CulmProfile
        {
            .Height = { 2.75f, 0.35f }, .FootRadius = 0.0062f, .TipRadius = 0.0020f, .JointCount = 19u, .JointSwelling = 0.20f, .LeanAngle = { 3.5f, 3.5f }, .NodAngle = { 13.0f, 9.0f },
            .Lamina = std::make_shared<RibbonLamina>(RibbonProfile
            {
                .Length = 0.52f, .Width = 0.034f, .FootWidth = 0.62f, .WidestPosition = 0.22f, .TipShape = 1.30f, .ArchAngle = { 62.0f, 28.0f }, .ArchOnset = 1.6f, .FoldAngle = 12.0f, .TwistAngle = 65.0f,
                .BrokenShare = 0.05f, .SegmentCount = 11u,
            }),
            .LeafStart = 0.20f, .LeafFinish = 0.94f, .LeafOpening = 40.0f, .LeafFootScale = 0.75f, .LeafTipScale = 0.62f,
            .Bloom = std::make_shared<PanicleBloom>(PanicleProfile { .Length = 0.27f, .BranchCount = 38u, .BranchLength = 0.135f, .BranchAngle = 40.0f, .Pigment = DecodePigment(0x8A6C62u), .AgedPigment = DecodePigment(0xC0AC8Eu) }),
            .BloomShare = 0.62f,
        }),
    };
    Species.Pigment =
    {
        .Lamina = DecodePigment(0x6E8C46u), .YoungLamina = DecodePigment(0x92AC58u), .Withered = DecodePigment(0xB8A068u), .Stem = DecodePigment(0x96985Au), .StemFoot = DecodePigment(0x8E7E54u),
        .Variation = 0.13f, .WitheredShare = 0.08f, .TipWithering = 0.06f,
    };
    return Species;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                   BROADLEAF CATTAIL
//------------------------------------------------------------------------------------------------------------------------

PlantSpecies FormulateCattail()
{
    PlantSpecies Species {};
    Species.Token          = "broadleaf_cattail";
    Species.VernacularName = "Broadleaf cattail";
    Species.BotanicalName  = "Typha latifolia";
    Species.HabitSummary   = "Flat fans of tall blue-green straps around stiff stalks tipped with brown velvet spikes";
    Species.Assemblage     = "Reeds and sedges";
    Species.WaterDepth     = 0.28f;
    Species.Stand          = { .ShootCount = { 17.0f, 3.0f }, .Radius = 0.66f, .Evenness = 0.70f };
    Species.ShootSequence  =
    {
        std::make_shared<RosetteGrowth>(RosetteProfile
        {
            .Lamina = std::make_shared<RibbonLamina>(RibbonProfile
            {
                .Length = 2.05f, .Width = 0.021f, .FootWidth = 1.05f, .WidestPosition = 0.30f, .TipShape = 0.62f, .ArchAngle = { 34.0f, 26.0f }, .ArchOnset = 3.2f, .FoldAngle = 14.0f, .TwistAngle = 95.0f,
                .BrokenShare = 0.13f, .SegmentCount = 22u, .MidribTint = { 1.06f, 1.05f, 1.03f },
            }),
            .LeafCount = { 9.0f, 2.0f }, .LeafScale = { 1.0f, 0.13f }, .Arrangement = RosetteArrangement::Fan, .YoungOpening = 1.5f, .OldOpening = 13.0f, .FootSpread = 0.022f,
        }),
        std::make_shared<ScapeGrowth>(ScapeProfile
        {
            .Bloom = std::make_shared<VelvetSpike>(VelvetProfile { .Pigment = DecodePigment(0x4C3424u), .MalePigment = DecodePigment(0xA88E5Au), .FluffPigment = DecodePigment(0xDCD0B4u) }),
            .Count = { 1.0f, 0.0f }, .Share = 0.60f, .Height = { 1.62f, 0.18f }, .Radius = 0.0056f, .LeanAngle = { 2.0f, 2.0f }, .NodAngle = { 3.0f, 3.0f },
        }),
    };
    Species.Pigment =
    {
        .Lamina = DecodePigment(0x5E8450u), .YoungLamina = DecodePigment(0x84A45Cu), .Withered = DecodePigment(0xB09A60u), .Stem = DecodePigment(0x7E9A54u), .StemFoot = DecodePigment(0xB8B488u),
        .Variation = 0.10f, .WitheredShare = 0.07f, .TipWithering = 0.07f,
    };
    return Species;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                        SAWGRASS
//------------------------------------------------------------------------------------------------------------------------

PlantSpecies FormulateSawgrass()
{
    PlantSpecies Species {};
    Species.Token          = "sawgrass";
    Species.VernacularName = "Sawgrass";
    Species.BotanicalName  = "Cladium jamaicense";
    Species.HabitSummary   = "Fountain of stiff saw-edged blades with grey-green arcs, dead straw and rusty flower heads";
    Species.Assemblage     = "Reeds and sedges";
    Species.WaterDepth     = 0.12f;
    Species.Stand          = { .ShootCount = { 13.0f, 2.0f }, .Radius = 0.40f, .Evenness = 0.6f };
    Species.ShootSequence  =
    {
        std::make_shared<RosetteGrowth>(RosetteProfile
        {
            .Lamina = std::make_shared<RibbonLamina>(RibbonProfile
            {
                .Length = 1.55f, .Width = 0.0165f, .FootWidth = 1.15f, .WidestPosition = 0.18f, .TipShape = 1.50f, .ArchAngle = { 80.0f, 40.0f }, .ArchOnset = 2.0f, .FoldAngle = 30.0f, .TwistAngle = 60.0f,
                .BrokenShare = 0.07f, .ToothDepth = 0.09f, .SegmentCount = 24u,
            }),
            .LeafCount = { 28.0f, 5.0f }, .LeafScale = { 1.0f, 0.24f }, .YoungOpening = 3.0f, .OldOpening = 42.0f, .FootSpread = 0.035f,
        }),
        std::make_shared<ScapeGrowth>(ScapeProfile
        {
            .Bloom = std::make_shared<PanicleBloom>(PanicleProfile
            {
                .Length = 0.46f, .BranchCount = 30u, .BranchLength = 0.105f, .BranchAngle = 36.0f, .BranchDroop = 74.0f, .SpikeletCount = 9u, .SpikeletLength = 0.0085f, .SpikeletWidth = 0.0040f, .Leeward = 0.15f,
                .NodAngle = { 22.0f, 14.0f }, .Pigment = DecodePigment(0x8C5E38u), .AgedPigment = DecodePigment(0xA4825Au),
            }),
            .Count = { 1.0f, 0.2f }, .Share = 0.42f, .Height = { 1.42f, 0.2f }, .Radius = 0.0040f, .LeanAngle = { 7.0f, 6.0f }, .NodAngle = { 10.0f, 8.0f },
        }),
    };
    Species.Pigment =
    {
        .Lamina = DecodePigment(0x76905Au), .YoungLamina = DecodePigment(0x98AC68u), .Withered = DecodePigment(0xBCA470u), .Stem = DecodePigment(0x86965Au), .StemFoot = DecodePigment(0xA4925Eu),
        .Variation = 0.12f, .WitheredShare = 0.11f, .TipWithering = 0.09f,
    };
    return Species;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                     TUSSOCK SEDGE
//------------------------------------------------------------------------------------------------------------------------

PlantSpecies FormulateTussockSedge()
{
    PlantSpecies Species {};
    Species.Token          = "tussock_sedge";
    Species.VernacularName = "Tussock sedge";
    Species.BotanicalName  = "Carex stricta";
    Species.HabitSummary   = "Hair-fine fountains spilling from pedestals of old roots and straw";
    Species.Assemblage     = "Reeds and sedges";
    Species.WaterDepth     = 0.10f;
    Species.Stand          = { .ShootCount = { 3.0f, 0.8f }, .Radius = 0.52f, .Evenness = 1.0f, .EdgeVigour = 0.92f, .VigourSpread = 0.22f };
    Species.ShootSequence  =
    {
        std::make_shared<TussockGrowth>(TussockProfile
        {
            .Thatch = std::make_shared<RibbonLamina>(RibbonProfile { .Length = 0.46f, .Width = 0.0048f, .TipShape = 1.3f, .ArchAngle = { 78.0f, 24.0f }, .ArchOnset = 1.1f, .FoldAngle = 24.0f, .BrokenShare = 0.10f, .SegmentCount = 8u }),
            .ThatchCount = { 420.0f, 60.0f }, .Pigment = DecodePigment(0x4A3E2Cu),
        }),
        std::make_shared<RosetteGrowth>(RosetteProfile
        {
            .Lamina = std::make_shared<RibbonLamina>(RibbonProfile
            {
                .Length = 0.84f, .Width = 0.0050f, .FootWidth = 0.90f, .WidestPosition = 0.25f, .TipShape = 1.50f, .ArchAngle = { 104.0f, 36.0f }, .ArchOnset = 1.7f, .FoldAngle = 26.0f, .TwistAngle = 40.0f,
                .BrokenShare = 0.03f, .SegmentCount = 13u,
            }),
            .LeafCount = { 230.0f, 40.0f }, .LeafScale = { 1.0f, 0.22f }, .YoungOpening = 3.0f, .OldOpening = 46.0f, .FootSpread = 0.115f,
        }),
        std::make_shared<ScapeGrowth>(ScapeProfile
        {
            .Bloom = std::make_shared<FloretSpike>(FloretProfile
            {
                .Length = 0.052f, .CoreRadius = 0.0011f, .FloretCount = 54u, .FloretLength = 0.0042f, .FloretWidth = 0.0026f, .PetalCount = 2u, .NodAngle = { 26.0f, 16.0f }, .TipTaper = 0.5f,
                .Pigment = DecodePigment(0x7A5C34u), .BudPigment = DecodePigment(0x9A8A4Au), .CorePigment = DecodePigment(0x6E6A34u),
            }),
            .Count = { 13.0f, 4.0f }, .Share = 0.9f, .Height = { 0.66f, 0.10f }, .Radius = 0.0011f, .LeanAngle = { 20.0f, 14.0f }, .NodAngle = { 26.0f, 16.0f },
        }),
    };
    Species.Pigment =
    {
        .Lamina = DecodePigment(0x6C9040u), .YoungLamina = DecodePigment(0x94B454u), .Withered = DecodePigment(0xB49C62u), .Stem = DecodePigment(0x7E9648u), .StemFoot = DecodePigment(0x8C7A4Eu),
        .Variation = 0.14f, .WitheredShare = 0.05f, .TipWithering = 0.05f,
    };
    return Species;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                    WATER HORSETAIL
//------------------------------------------------------------------------------------------------------------------------

PlantSpecies FormulateWaterHorsetail()
{
    PlantSpecies Species {};
    Species.Token          = "water_horsetail";
    Species.VernacularName = "Water horsetail";
    Species.BotanicalName  = "Equisetum fluviatile";
    Species.HabitSummary   = "Ranks of hollow jointed stems ringed by whorls of thread-like branchlets";
    Species.Assemblage     = "Reeds and sedges";
    Species.WaterDepth     = 0.18f;
    Species.Stand          = { .ShootCount = { 32.0f, 6.0f }, .Radius = 0.46f, .Evenness = 0.65f, .VigourSpread = 0.22f };
    Species.ShootSequence  =
    {
        std::make_shared<CulmGrowth>(CulmProfile
        {
            .Height = { 0.72f, 0.16f }, .FootRadius = 0.0040f, .TipRadius = 0.0011f, .JointCount = 26u, .JointSwelling = 0.34f, .LeanAngle = { 3.0f, 3.0f }, .NodAngle = { 7.0f, 7.0f },
            .Lamina = std::make_shared<RibbonLamina>(RibbonProfile
            {
                .Length = 0.095f, .Width = 0.0017f, .FootWidth = 0.9f, .TipShape = 1.1f, .ArchAngle = { -26.0f, 14.0f }, .ArchOnset = 1.4f, .FoldAngle = 34.0f, .TwistAngle = 0.0f, .BrokenShare = 0.0f, .SegmentCount = 5u,
            }),
            .LeavesPerJoint = 13u, .LeafStart = 0.30f, .LeafFinish = 0.93f, .LeafOpening = 62.0f, .LeafFootScale = 0.55f, .LeafTipScale = 0.35f,
            .Bloom = std::make_shared<VelvetSpike>(VelvetProfile { .Length = 0.020f, .Radius = 0.0040f, .MaleLength = 0.002f, .MaleRadius = 0.0010f, .Fuzz = 0.16f, .FluffShare = 0.0f, .Pigment = DecodePigment(0x8A7444u), .MalePigment = DecodePigment(0x8A7444u) }),
            .BloomShare = 0.34f,
        }),
    };
    Species.Pigment =
    {
        .Lamina = DecodePigment(0x5C8A3Au), .YoungLamina = DecodePigment(0x84AE50u), .Withered = DecodePigment(0xA8965Au), .Stem = DecodePigment(0x6E9444u), .StemFoot = DecodePigment(0x7A7440u),
        .Variation = 0.11f, .WitheredShare = 0.03f, .TipWithering = 0.05f,
    };
    return Species;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                      PICKERELWEED
//------------------------------------------------------------------------------------------------------------------------

PlantSpecies FormulatePickerelweed()
{
    PlantSpecies Species {};
    Species.Token          = "pickerelweed";
    Species.VernacularName = "Pickerelweed";
    Species.BotanicalName  = "Pontederia cordata";
    Species.HabitSummary   = "Clump of glossy lance-heart leaves held upright, with crowded violet-blue spikes";
    Species.Assemblage     = "Marsh herbs";
    Species.WaterDepth     = 0.20f;
    Species.Stand          = { .ShootCount = { 9.0f, 2.0f }, .Radius = 0.42f, .Evenness = 0.75f };
    Species.ShootSequence  =
    {
        std::make_shared<RosetteGrowth>(RosetteProfile
        {
            .Lamina = std::make_shared<PolarLamina>(PolarProfile
            {
                .Length = 0.165f,
                .Outline = { { 0.0f, 1.0f }, { 7.0f, 0.88f }, { 18.0f, 0.66f }, { 40.0f, 0.44f }, { 80.0f, 0.335f }, { 120.0f, 0.34f }, { 148.0f, 0.38f }, { 164.0f, 0.30f }, { 174.0f, 0.08f } },
                .RingCount = 6u, .Refinement = 4u, .Cup = { 0.03f, 0.04f }, .Fold = 0.24f, .Droop = { 0.18f, 0.14f }, .Undulation = 0.012f, .WaveCount = 5.0f, .VeinCount = 30u, .VeinRelief = 0.004f,
                .VeinTint = { 1.10f, 1.08f, 1.03f },
            }),
            .LeafCount = { 6.0f, 1.6f }, .LeafScale = { 1.0f, 0.18f }, .YoungOpening = 3.0f, .OldOpening = 24.0f, .FootSpread = 0.022f, .PetioleLength = { 0.40f, 0.11f }, .PetioleRadius = 0.0052f,
            .PetioleArch = 12.0f, .LevelShare = 0.42f,
        }),
        std::make_shared<ScapeGrowth>(ScapeProfile
        {
            .Bloom = std::make_shared<FloretSpike>(FloretProfile
            {
                .Length = 0.105f, .CoreRadius = 0.0032f, .FloretCount = 84u, .FloretLength = 0.0105f, .FloretWidth = 0.0048f, .PetalCount = 5u, .NodAngle = { 5.0f, 5.0f }, .TipTaper = 0.45f,
                .Pigment = DecodePigment(0x7C70C8u), .BudPigment = DecodePigment(0x6C78A0u), .CorePigment = DecodePigment(0x7A8A54u),
            }),
            .Count = { 1.0f, 0.4f }, .Share = 0.66f, .Height = { 0.56f, 0.10f }, .Radius = 0.0045f, .LeanAngle = { 6.0f, 5.0f },
        }),
    };
    Species.Pigment =
    {
        .Lamina = DecodePigment(0x4C8032u), .YoungLamina = DecodePigment(0x82A846u), .Withered = DecodePigment(0x94803Au), .Stem = DecodePigment(0x6E9442u), .StemFoot = DecodePigment(0x6C7C40u),
        .Variation = 0.11f, .WitheredShare = 0.05f, .TipWithering = 0.03f,
    };
    return Species;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                  BROADLEAF ARROWHEAD
//------------------------------------------------------------------------------------------------------------------------

PlantSpecies FormulateArrowhead()
{
    PlantSpecies Species {};
    Species.Token          = "broadleaf_arrowhead";
    Species.VernacularName = "Broadleaf arrowhead";
    Species.BotanicalName  = "Sagittaria latifolia";
    Species.HabitSummary   = "Arrow-shaped leaves on arching stalks; white three-petalled flowers in whorls";
    Species.Assemblage     = "Marsh herbs";
    Species.WaterDepth     = 0.14f;
    Species.Stand          = { .ShootCount = { 7.0f, 1.5f }, .Radius = 0.40f, .Evenness = 0.8f };
    Species.ShootSequence  =
    {
        std::make_shared<RosetteGrowth>(RosetteProfile
        {
            .Lamina = std::make_shared<PolarLamina>(PolarProfile
            {
                .Length = 0.170f,
                .Outline = { { 0.0f, 1.0f }, { 7.0f, 0.86f }, { 20.0f, 0.60f }, { 45.0f, 0.36f }, { 80.0f, 0.275f }, { 112.0f, 0.32f }, { 136.0f, 0.52f }, { 150.0f, 0.86f }, { 154.0f, 0.90f }, { 160.0f, 0.46f }, { 168.0f, 0.19f }, { 176.0f, 0.05f } },
                .RingCount = 6u, .Refinement = 4u, .Cup = { 0.02f, 0.04f }, .Fold = 0.20f, .Droop = { 0.22f, 0.14f }, .Undulation = 0.012f, .WaveCount = 4.0f, .VeinCount = 16u, .VeinRelief = 0.006f,
                .VeinTint = { 1.22f, 1.18f, 1.06f },
            }),
            .LeafCount = { 7.0f, 2.0f }, .LeafScale = { 1.0f, 0.24f }, .YoungOpening = 5.0f, .OldOpening = 38.0f, .FootSpread = 0.018f, .PetioleLength = { 0.36f, 0.11f }, .PetioleRadius = 0.0044f,
            .PetioleArch = 20.0f, .LevelShare = 0.50f,
        }),
        std::make_shared<ScapeGrowth>(ScapeProfile
        {
            .Bloom = std::make_shared<WhorledBloom>(BloomProfile
            {
                .Whorls = { { .Count = 3u, .Length = 0.017f, .Width = 0.019f, .OpeningAngle = 74.0f, .CurlAngle = -10.0f, .Cup = 0.20f, .WidestPosition = 0.62f, .TipShape = 0.50f, .Pigment = DecodePigment(0xF8F7F2u), .FootPigment = DecodePigment(0xE6EAC8u) } },
                .Openness = { 0.92f, 0.12f }, .DiscRadius = 0.0038f, .DiscHeight = 0.0055f, .DiscFoot = 0.7f, .DiscPigment = DecodePigment(0xD6C23Eu), .StamenCount = 22u, .StamenLength = 0.0055f, .StamenPigment = DecodePigment(0xE8C83Au),
            }),
            .Count = { 1.0f, 0.4f }, .Share = 0.72f, .Height = { 0.54f, 0.09f }, .Radius = 0.0036f, .LeanAngle = { 7.0f, 6.0f }, .TierCount = 4u, .TierSize = 3u, .TierSpacing = 0.055f, .PedicelLength = 0.024f,
        }),
    };
    Species.Pigment =
    {
        .Lamina = DecodePigment(0x578C32u), .YoungLamina = DecodePigment(0x86B04Au), .Withered = DecodePigment(0xA08C3Eu), .Stem = DecodePigment(0x749C46u), .StemFoot = DecodePigment(0x7A8044u),
        .Variation = 0.12f, .WitheredShare = 0.05f, .TipWithering = 0.03f,
    };
    return Species;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                     LIZARD'S TAIL
//------------------------------------------------------------------------------------------------------------------------

PlantSpecies FormulateLizardsTail()
{
    PlantSpecies Species {};
    Species.Token          = "lizards_tail";
    Species.VernacularName = "Lizard's tail";
    Species.BotanicalName  = "Saururus cernuus";
    Species.HabitSummary   = "Leafy zigzag stems with heart-shaped leaves and nodding white tails";
    Species.Assemblage     = "Marsh herbs";
    Species.WaterDepth     = 0.10f;
    Species.Stand          = { .ShootCount = { 19.0f, 4.0f }, .Radius = 0.46f, .Evenness = 0.7f };
    Species.ShootSequence  =
    {
        std::make_shared<CulmGrowth>(CulmProfile
        {
            .Height = { 0.70f, 0.12f }, .FootRadius = 0.0042f, .TipRadius = 0.0021f, .JointCount = 10u, .JointSwelling = 0.30f, .LeanAngle = { 7.0f, 6.0f }, .NodAngle = { 10.0f, 10.0f },
            .Lamina = std::make_shared<PolarLamina>(PolarProfile
            {
                .Length = 0.105f,
                .Outline = { { 0.0f, 1.0f }, { 7.0f, 0.86f }, { 20.0f, 0.66f }, { 45.0f, 0.50f }, { 85.0f, 0.43f }, { 125.0f, 0.44f }, { 150.0f, 0.42f }, { 166.0f, 0.24f }, { 174.0f, 0.06f } },
                .RingCount = 5u, .Refinement = 3u, .Fold = 0.16f, .Droop = { 0.26f, 0.12f }, .Undulation = 0.014f, .WaveCount = 5.0f, .VeinCount = 14u, .VeinRelief = 0.010f, .VeinTint = { 1.20f, 1.16f, 1.06f },
            }),
            .RankedEnabled = false, .LeafStart = 0.15f, .LeafFinish = 0.95f, .LeafOpening = 50.0f, .LeafFootScale = 1.0f, .LeafTipScale = 0.72f, .PetioleLength = 0.055f,
            .Bloom = std::make_shared<FloretSpike>(FloretProfile
            {
                .Length = 0.150f, .CoreRadius = 0.0017f, .FloretCount = 170u, .FloretLength = 0.0098f, .FloretWidth = 0.0030f, .PetalCount = 4u, .NodAngle = { 118.0f, 34.0f }, .TipTaper = 0.34f,
                .Pigment = DecodePigment(0xF4F2E4u), .BudPigment = DecodePigment(0xC2CC94u), .CorePigment = DecodePigment(0xA8B47Au),
            }),
            .BloomShare = 0.72f,
        }),
    };
    Species.Pigment =
    {
        .Lamina = DecodePigment(0x5A8C38u), .YoungLamina = DecodePigment(0x88B050u), .Withered = DecodePigment(0xA08A40u), .Stem = DecodePigment(0x7E9A4Cu), .StemFoot = DecodePigment(0x7C6844u),
        .Variation = 0.12f, .WitheredShare = 0.04f, .TipWithering = 0.02f,
    };
    return Species;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                     BLUE FLAG IRIS
//------------------------------------------------------------------------------------------------------------------------

PlantSpecies FormulateBlueFlagIris()
{
    PlantSpecies Species {};
    Species.Token          = "blue_flag_iris";
    Species.VernacularName = "Blue flag iris";
    Species.BotanicalName  = "Iris virginica";
    Species.HabitSummary   = "Flat fans of sword leaves and violet-blue flowers with yellow-blazed falls";
    Species.Assemblage     = "Marsh herbs";
    Species.WaterDepth     = 0.06f;
    Species.Stand          = { .ShootCount = { 10.0f, 2.0f }, .Radius = 0.34f, .Evenness = 0.7f };
    Species.ShootSequence  =
    {
        std::make_shared<RosetteGrowth>(RosetteProfile
        {
            .Lamina = std::make_shared<RibbonLamina>(RibbonProfile
            {
                .Length = 0.80f, .Width = 0.027f, .FootWidth = 0.80f, .WidestPosition = 0.38f, .TipShape = 0.92f, .ArchAngle = { 32.0f, 30.0f }, .ArchOnset = 3.0f, .FoldAngle = 9.0f, .TwistAngle = 34.0f,
                .BrokenShare = 0.06f, .SegmentCount = 15u,
            }),
            .LeafCount = { 7.0f, 1.6f }, .LeafScale = { 1.0f, 0.17f }, .Arrangement = RosetteArrangement::Fan, .YoungOpening = 2.0f, .OldOpening = 24.0f, .FootSpread = 0.024f,
        }),
        std::make_shared<ScapeGrowth>(ScapeProfile
        {
            .Bloom = std::make_shared<WhorledBloom>(BloomProfile
            {
                .Whorls =
                {
                    { .Count = 3u, .Length = 0.066f, .Width = 0.034f, .OpeningAngle = 76.0f, .CurlAngle = 78.0f, .Cup = 0.24f, .WidestPosition = 0.66f, .TipShape = 0.55f, .Pigment = DecodePigment(0x6E62C2u), .FootPigment = DecodePigment(0xE4C850u) },
                    { .Count = 3u, .Length = 0.050f, .Width = 0.017f, .OpeningAngle = 24.0f, .CurlAngle = -16.0f, .Cup = 0.30f, .WidestPosition = 0.66f, .TipShape = 0.70f, .Pigment = DecodePigment(0x8478CEu), .FootPigment = DecodePigment(0xB4A8D8u) },
                    { .Count = 3u, .Length = 0.032f, .Width = 0.011f, .OpeningAngle = 62.0f, .CurlAngle = 30.0f, .Cup = 0.40f, .WidestPosition = 0.60f, .TipShape = 0.60f, .Pigment = DecodePigment(0xA498DAu), .FootPigment = DecodePigment(0xC8C0E0u) },
                },
                .Openness = { 0.92f, 0.12f }, .DiscRadius = 0.0032f, .DiscHeight = 0.010f, .DiscPigment = DecodePigment(0x7C9448u),
            }),
            .Count = { 1.2f, 0.5f }, .Share = 0.62f, .Height = { 0.66f, 0.10f }, .Radius = 0.0036f, .LeanAngle = { 5.0f, 5.0f }, .UprightShare = 0.7f,
        }),
    };
    Species.Pigment =
    {
        .Lamina = DecodePigment(0x5C8E48u), .YoungLamina = DecodePigment(0x86AE58u), .Withered = DecodePigment(0xAE985Au), .Stem = DecodePigment(0x74964Cu), .StemFoot = DecodePigment(0x8A7A54u),
        .Variation = 0.11f, .WitheredShare = 0.06f, .TipWithering = 0.06f,
    };
    return Species;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                     CINNAMON FERN
//------------------------------------------------------------------------------------------------------------------------

PlantSpecies FormulateCinnamonFern()
{
    PlantSpecies Species {};
    Species.Token          = "cinnamon_fern";
    Species.VernacularName = "Cinnamon fern";
    Species.BotanicalName  = "Osmundastrum cinnamomeum";
    Species.HabitSummary   = "Full vase of arching, deeply lobed fronds around cinnamon spore stalks and woolly fiddleheads";
    Species.Assemblage     = "Ferns";
    Species.WaterDepth     = 0.0f;
    Species.Stand          = { .ShootCount = { 1.0f, 0.0f }, .Radius = 0.45f, .Evenness = 1.0f };
    Species.ShootSequence  =
    {
        std::make_shared<CaudexGrowth>(CaudexProfile
        {
            .Height = { 0.075f, 0.02f }, .Radius = 0.055f, .StubCount = 90u, .StubLength = 0.055f, .StubRadius = 0.0052f, .RootCount = 44u, .RootReach = 0.16f, .Pigment = DecodePigment(0x2E241Cu), .StubPigment = DecodePigment(0x5E4630u),
        }),
        std::make_shared<RosetteGrowth>(RosetteProfile
        {
            .Lamina = std::make_shared<FrondLamina>(FrondProfile
            {
                .StipeLength = 0.21f, .RachisLength = 0.94f, .RachisRadius = 0.0048f, .PinnaPairs = 27u, .PinnaLength = 0.138f, .PinnaWidth = 0.040f, .WidestPosition = 0.42f, .FootShare = 0.50f, .PinnaAngle = 80.0f,
                .PinnaDroop = 0.14f, .PinnaSweep = 0.12f, .Cut = { .LobeCount = 13u, .LobeDepth = 0.72f, .LobeLean = 0.42f, .TipShape = 2.2f }, .ArchAngle = { 72.0f, 24.0f }, .ArchOnset = 1.9f, .ScaleCount = 90u, .ScalePigment = DecodePigment(0x9A6636u),
            }),
            .LeafCount = { 21.0f, 3.0f }, .LeafScale = { 1.0f, 0.15f }, .YoungOpening = 10.0f, .OldOpening = 58.0f, .FootSpread = 0.045f,
        }),
        std::make_shared<RosetteGrowth>(RosetteProfile
        {
            .Lamina = std::make_shared<FrondLamina>(FrondProfile
            {
                .StipeLength = 0.36f, .RachisLength = 0.36f, .RachisRadius = 0.0036f, .PinnaPairs = 20u, .PinnaLength = 0.085f, .WidestPosition = 0.30f, .FootShare = 0.8f, .PinnaAngle = 42.0f, .ArchAngle = { 8.0f, 6.0f },
                .FertileShare = 1.0f, .BeadRadius = 0.0021f, .FertilePigment = DecodePigment(0xA85C26u), .ScaleCount = 90u, .ScalePigment = DecodePigment(0x9A6636u), .RachisTint = { 1.0f, 0.60f, 0.45f },
            }),
            .LeafCount = { 4.0f, 1.6f }, .LeafScale = { 1.0f, 0.10f }, .YoungOpening = 2.0f, .OldOpening = 9.0f, .FootSpread = 0.02f, .LaminaPigment = DecodePigment(0xA8703Au),
        }),
        std::make_shared<RosetteGrowth>(RosetteProfile
        {
            .Lamina = std::make_shared<CrozierLamina>(CrozierProfile { .StemLength = { 0.15f, 0.10f }, .CoilRadius = 0.023f, .WoolCount = 320u, .WoolLength = 0.009f, .WoolPigment = DecodePigment(0xC08E58u) }),
            .LeafCount = { 4.0f, 1.5f }, .YoungOpening = 3.0f, .OldOpening = 16.0f, .FootSpread = 0.022f,
        }),
    };
    Species.Pigment =
    {
        .Lamina = DecodePigment(0x578838u), .YoungLamina = DecodePigment(0x86AC4Cu), .Withered = DecodePigment(0x96703Au), .Stem = DecodePigment(0x7E8C48u), .StemFoot = DecodePigment(0x5A4630u),
        .Variation = 0.10f, .WitheredShare = 0.05f, .TipWithering = 0.02f,
    };
    return Species;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                       ROYAL FERN
//------------------------------------------------------------------------------------------------------------------------

PlantSpecies FormulateRoyalFern()
{
    PlantSpecies Species {};
    Species.Token          = "royal_fern";
    Species.VernacularName = "Royal fern";
    Species.BotanicalName  = "Osmunda regalis";
    Species.HabitSummary   = "Tall airy crown of twice-divided fronds with rounded leaflets, some tipped with rust-brown spore plumes";
    Species.Assemblage     = "Ferns";
    Species.WaterDepth     = 0.05f;
    Species.Stand          = { .ShootCount = { 1.0f, 0.0f }, .Radius = 0.45f, .Evenness = 1.0f };
    Species.ShootSequence  =
    {
        std::make_shared<CaudexGrowth>(CaudexProfile
        {
            .Height = { 0.13f, 0.04f }, .Radius = 0.075f, .StubCount = 110u, .StubLength = 0.060f, .StubRadius = 0.0056f, .RootCount = 60u, .RootReach = 0.20f, .Pigment = DecodePigment(0x2A221Au), .StubPigment = DecodePigment(0x584028u),
        }),
        std::make_shared<RosetteGrowth>(RosetteProfile
        {
            .Lamina = std::make_shared<FrondLamina>(FrondProfile
            {
                .StipeLength = 0.42f, .RachisLength = 0.74f, .RachisRadius = 0.0050f, .PinnaPairs = 9u, .PinnaLength = 0.270f, .WidestPosition = 0.36f, .FootShare = 0.84f, .TipExponent = 2.4f, .PinnaAngle = 62.0f,
                .PinnaDroop = 0.12f, .Cut = { .ToothDepth = 0.04f, .TipShape = 3.6f, .FootWidth = 0.92f, .RowCount = 7u }, .PinnuleCount = 10u, .PinnuleLength = 0.058f, .PinnuleWidth = 0.0205f, .PinnuleAngle = 74.0f,
                .ArchAngle = { 44.0f, 20.0f }, .ArchOnset = 1.6f, .FertileShare = 0.34f, .FertileStart = 0.70f, .BeadRadius = 0.0024f, .FertilePigment = DecodePigment(0x8E5A2Cu), .ScaleCount = 40u, .RachisTint = { 1.05f, 0.92f, 0.62f },
            }),
            .LeafCount = { 19.0f, 3.0f }, .LeafScale = { 1.0f, 0.17f }, .YoungOpening = 5.0f, .OldOpening = 50.0f, .FootSpread = 0.06f,
        }),
        std::make_shared<RosetteGrowth>(RosetteProfile
        {
            .Lamina = std::make_shared<CrozierLamina>(CrozierProfile { .StemLength = { 0.24f, 0.14f }, .StemRadius = 0.0052f, .CoilRadius = 0.020f, .WoolCount = 110u, .WoolPigment = DecodePigment(0xA8764Au) }),
            .LeafCount = { 3.0f, 1.4f }, .YoungOpening = 3.0f, .OldOpening = 14.0f, .FootSpread = 0.03f, .LaminaPigment = DecodePigment(0x8A7A4Au),
        }),
    };
    Species.Pigment =
    {
        .Lamina = DecodePigment(0x5E9040u), .YoungLamina = DecodePigment(0x8CB254u), .Withered = DecodePigment(0xA8843Eu), .Stem = DecodePigment(0x8C9A50u), .StemFoot = DecodePigment(0x5A4630u),
        .Variation = 0.11f, .WitheredShare = 0.04f, .TipWithering = 0.02f,
    };
    return Species;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                   GIANT LEATHER FERN
//------------------------------------------------------------------------------------------------------------------------

PlantSpecies FormulateLeatherFern()
{
    PlantSpecies Species {};
    Species.Token          = "giant_leather_fern";
    Species.VernacularName = "Giant leather fern";
    Species.BotanicalName  = "Acrostichum danaeifolium";
    Species.HabitSummary   = "Man-high crown of thick stalks and undivided leathery pinnae, brown and dying at its skirt";
    Species.Assemblage     = "Ferns";
    Species.WaterDepth     = 0.12f;
    Species.Stand          = { .ShootCount = { 1.0f, 0.0f }, .Radius = 0.7f, .Evenness = 1.0f };
    Species.ShootSequence  =
    {
        std::make_shared<CaudexGrowth>(CaudexProfile
        {
            .Height = { 0.15f, 0.04f }, .Radius = 0.105f, .StubCount = 80u, .StubLength = 0.13f, .StubRadius = 0.0115f, .RootCount = 70u, .RootReach = 0.30f, .Pigment = DecodePigment(0x2E261Cu), .StubPigment = DecodePigment(0x6A5030u),
        }),
        std::make_shared<RosetteGrowth>(RosetteProfile
        {
            .Lamina = std::make_shared<FrondLamina>(FrondProfile
            {
                .StipeLength = 0.42f, .RachisLength = 1.62f, .RachisRadius = 0.0115f, .PinnaPairs = 25u, .PinnaLength = 0.275f, .PinnaWidth = 0.062f, .WidestPosition = 0.36f, .FootShare = 0.72f, .TipExponent = 2.6f, .PinnaAngle = 66.0f,
                .PinnaLift = 0.24f, .PinnaDroop = 0.20f, .PinnaSweep = 0.14f, .Cut = { .ToothDepth = 0.015f, .TipShape = 2.6f, .FootWidth = 0.62f, .RowCount = 14u }, .ArchAngle = { 46.0f, 20.0f }, .ArchOnset = 2.1f,
                .RachisTint = { 1.10f, 0.84f, 0.50f },
            }),
            .LeafCount = { 20.0f, 3.0f }, .LeafScale = { 1.0f, 0.18f }, .YoungOpening = 4.0f, .OldOpening = 56.0f, .FootSpread = 0.09f,
        }),
        std::make_shared<RosetteGrowth>(RosetteProfile
        {
            .Lamina = std::make_shared<CrozierLamina>(CrozierProfile { .StemLength = { 0.42f, 0.22f }, .StemRadius = 0.0110f, .CoilRadius = 0.040f, .Turns = 1.9f, .BudLength = 0.024f, .WoolCount = 60u, .WoolPigment = DecodePigment(0x6E4A2Au) }),
            .LeafCount = { 2.4f, 1.2f }, .YoungOpening = 2.0f, .OldOpening = 10.0f, .FootSpread = 0.03f,
        }),
    };
    Species.Pigment =
    {
        .Lamina = DecodePigment(0x44742Eu), .YoungLamina = DecodePigment(0x7AA046u), .Withered = DecodePigment(0x86602Eu), .Stem = DecodePigment(0x84803Eu), .StemFoot = DecodePigment(0x544030u),
        .Variation = 0.11f, .WitheredShare = 0.08f, .TipWithering = 0.03f,
    };
    return Species;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                      OSTRICH FERN
//------------------------------------------------------------------------------------------------------------------------

PlantSpecies FormulateOstrichFern()
{
    PlantSpecies Species {};
    Species.Token          = "ostrich_fern";
    Species.VernacularName = "Ostrich fern";
    Species.BotanicalName  = "Matteuccia struthiopteris";
    Species.HabitSummary   = "Perfect shuttlecock of plume-shaped fronds, widest near the top, around dark persistent spore fronds";
    Species.Assemblage     = "Ferns";
    Species.WaterDepth     = 0.0f;
    Species.Stand          = { .ShootCount = { 1.0f, 0.0f }, .Radius = 0.45f, .Evenness = 1.0f };
    Species.ShootSequence  =
    {
        std::make_shared<CaudexGrowth>(CaudexProfile
        {
            .Height = { 0.10f, 0.03f }, .Radius = 0.060f, .StubCount = 110u, .StubLength = 0.050f, .StubRadius = 0.0062f, .RootCount = 40u, .Pigment = DecodePigment(0x2A2018u), .StubPigment = DecodePigment(0x4A3626u),
        }),
        std::make_shared<RosetteGrowth>(RosetteProfile
        {
            .Lamina = std::make_shared<FrondLamina>(FrondProfile
            {
                .StipeLength = 0.09f, .RachisLength = 1.16f, .RachisRadius = 0.0056f, .PinnaPairs = 40u, .PinnaLength = 0.150f, .PinnaWidth = 0.031f, .WidestPosition = 0.70f, .FootShare = 0.10f, .TipExponent = 3.4f, .PinnaAngle = 74.0f,
                .PinnaDroop = 0.10f, .PinnaSweep = 0.16f, .Cut = { .LobeCount = 14u, .LobeDepth = 0.66f, .LobeLean = 0.55f, .TipShape = 2.4f }, .ArchAngle = { 48.0f, 16.0f }, .ArchOnset = 2.8f,
            }),
            .LeafCount = { 17.0f, 2.0f }, .LeafScale = { 1.0f, 0.10f }, .YoungOpening = 12.0f, .OldOpening = 30.0f, .FootSpread = 0.05f,
        }),
        std::make_shared<RosetteGrowth>(RosetteProfile
        {
            .Lamina = std::make_shared<FrondLamina>(FrondProfile
            {
                .StipeLength = 0.10f, .RachisLength = 0.32f, .RachisRadius = 0.0044f, .PinnaPairs = 24u, .PinnaLength = 0.080f, .WidestPosition = 0.6f, .FootShare = 0.4f, .PinnaAngle = 30.0f, .ArchAngle = { 12.0f, 8.0f },
                .FertileShare = 1.0f, .BeadRadius = 0.0023f, .FertilePigment = DecodePigment(0x5A3C24u),
            }),
            .LeafCount = { 4.0f, 1.5f }, .YoungOpening = 3.0f, .OldOpening = 14.0f, .FootSpread = 0.02f, .LaminaPigment = DecodePigment(0x6A4A2Cu),
        }),
        std::make_shared<RosetteGrowth>(RosetteProfile
        {
            .Lamina = std::make_shared<CrozierLamina>(CrozierProfile { .StemLength = { 0.09f, 0.05f }, .StemRadius = 0.0056f, .CoilRadius = 0.021f, .WoolCount = 40u }),
            .LeafCount = { 3.0f, 1.4f }, .YoungOpening = 4.0f, .OldOpening = 14.0f, .FootSpread = 0.025f,
        }),
    };
    Species.Pigment =
    {
        .Lamina = DecodePigment(0x4E8A34u), .YoungLamina = DecodePigment(0x82B24Au), .Withered = DecodePigment(0xA08440u), .Stem = DecodePigment(0x6E8A3Eu), .StemFoot = DecodePigment(0x4A3A28u),
        .Variation = 0.09f, .WitheredShare = 0.03f, .TipWithering = 0.02f,
    };
    return Species;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                   SOUTHERN LADY FERN
//------------------------------------------------------------------------------------------------------------------------

PlantSpecies FormulateLadyFern()
{
    PlantSpecies Species {};
    Species.Token          = "southern_lady_fern";
    Species.VernacularName = "Southern lady fern";
    Species.BotanicalName  = "Athyrium asplenioides";
    Species.HabitSummary   = "Soft lacy clump: every pinna is divided again into tiny toothed leaflets on reddish stalks";
    Species.Assemblage     = "Ferns";
    Species.WaterDepth     = 0.0f;
    Species.Stand          = { .ShootCount = { 2.0f, 0.6f }, .Radius = 0.30f, .Evenness = 1.0f };
    Species.ShootSequence  =
    {
        std::make_shared<CaudexGrowth>(CaudexProfile
        {
            .Height = { 0.045f, 0.015f }, .Radius = 0.035f, .StubCount = 50u, .StubLength = 0.034f, .StubRadius = 0.0032f, .RootCount = 26u, .Pigment = DecodePigment(0x2C221Au), .StubPigment = DecodePigment(0x523A28u),
        }),
        std::make_shared<RosetteGrowth>(RosetteProfile
        {
            .Lamina = std::make_shared<FrondLamina>(FrondProfile
            {
                .StipeLength = 0.17f, .RachisLength = 0.62f, .RachisRadius = 0.0032f, .PinnaPairs = 21u, .PinnaLength = 0.128f, .WidestPosition = 0.30f, .FootShare = 0.70f, .PinnaAngle = 76.0f, .PinnaDroop = 0.18f, .PinnaSweep = 0.14f,
                .Cut = { .LobeCount = 4u, .LobeDepth = 0.36f, .LobeLean = 0.40f, .TipShape = 2.4f }, .PinnuleCount = 12u, .PinnuleLength = 0.0205f, .PinnuleWidth = 0.0086f, .PinnuleAngle = 70.0f, .ArchAngle = { 66.0f, 24.0f },
                .ArchOnset = 1.6f, .ScaleCount = 50u, .RachisTint = { 1.30f, 0.62f, 0.50f },
            }),
            .LeafCount = { 15.0f, 3.0f }, .LeafScale = { 1.0f, 0.18f }, .YoungOpening = 8.0f, .OldOpening = 58.0f, .FootSpread = 0.028f,
        }),
        std::make_shared<RosetteGrowth>(RosetteProfile
        {
            .Lamina = std::make_shared<CrozierLamina>(CrozierProfile { .StemLength = { 0.10f, 0.06f }, .StemRadius = 0.0030f, .CoilRadius = 0.013f, .WoolCount = 90u, .WoolLength = 0.005f }),
            .LeafCount = { 3.0f, 1.4f }, .YoungOpening = 4.0f, .OldOpening = 18.0f, .FootSpread = 0.012f,
        }),
    };
    Species.Pigment =
    {
        .Lamina = DecodePigment(0x66963Eu), .YoungLamina = DecodePigment(0x92B858u), .Withered = DecodePigment(0xA88A44u), .Stem = DecodePigment(0x8A7C46u), .StemFoot = DecodePigment(0x5A4030u),
        .Variation = 0.12f, .WitheredShare = 0.04f, .TipWithering = 0.03f,
    };
    return Species;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                     SENSITIVE FERN
//------------------------------------------------------------------------------------------------------------------------

PlantSpecies FormulateSensitiveFern()
{
    PlantSpecies Species {};
    Species.Token          = "sensitive_fern";
    Species.VernacularName = "Sensitive fern";
    Species.BotanicalName  = "Onoclea sensibilis";
    Species.HabitSummary   = "Creeping colony of broad, coarsely lobed fronds with winged stalks and upright strings of spore beads";
    Species.Assemblage     = "Ferns";
    Species.WaterDepth     = 0.03f;
    Species.Stand          = { .ShootCount = { 22.0f, 4.0f }, .Radius = 0.52f, .Evenness = 0.8f, .VigourSpread = 0.24f };
    Species.ShootSequence  =
    {
        std::make_shared<CaudexGrowth>(CaudexProfile
        {
            .Height = { 0.018f, 0.006f }, .Radius = 0.010f, .StubCount = 9u, .StubLength = 0.026f, .StubRadius = 0.0022f, .RootCount = 9u, .RootReach = 0.07f, .Pigment = DecodePigment(0x2C241Cu), .StubPigment = DecodePigment(0x4A3828u),
        }),
        std::make_shared<RosetteGrowth>(RosetteProfile
        {
            .Lamina = std::make_shared<FrondLamina>(FrondProfile
            {
                .StipeLength = 0.25f, .RachisLength = 0.30f, .RachisRadius = 0.0026f, .PinnaPairs = 9u, .PinnaLength = 0.150f, .PinnaWidth = 0.050f, .WidestPosition = 0.10f, .FootShare = 0.92f, .TipExponent = 1.25f, .PinnaAngle = 66.0f,
                .PinnaDroop = 0.20f, .PinnaSweep = 0.16f, .Cut = { .LobeCount = 5u, .LobeDepth = 0.30f, .LobeLean = 0.20f, .TipShape = 2.8f, .FootWidth = 0.55f }, .RachisWing = 0.012f, .ArchAngle = { 52.0f, 22.0f }, .ArchOnset = 1.5f,
            }),
            .LeafCount = { 2.0f, 0.8f }, .LeafScale = { 1.0f, 0.20f }, .YoungOpening = 4.0f, .OldOpening = 28.0f, .FootSpread = 0.008f,
        }),
        std::make_shared<RosetteGrowth>(RosetteProfile
        {
            .Lamina = std::make_shared<FrondLamina>(FrondProfile
            {
                .StipeLength = 0.26f, .RachisLength = 0.12f, .RachisRadius = 0.0024f, .PinnaPairs = 8u, .PinnaLength = 0.100f, .WidestPosition = 0.4f, .FootShare = 0.8f, .PinnaAngle = 26.0f, .ArchAngle = { 4.0f, 4.0f },
                .FertileShare = 1.0f, .BeadRadius = 0.0028f, .FertilePigment = DecodePigment(0x4E3622u),
            }),
            .LeafCount = { 1.0f, 0.0f }, .Share = 0.34f, .YoungOpening = 1.0f, .OldOpening = 6.0f, .FootSpread = 0.006f, .LaminaPigment = DecodePigment(0x5E442Au),
        }),
        std::make_shared<RosetteGrowth>(RosetteProfile
        {
            .Lamina = std::make_shared<CrozierLamina>(CrozierProfile { .StemLength = { 0.11f, 0.06f }, .StemRadius = 0.0026f, .CoilRadius = 0.011f, .BudCount = 9u, .WoolCount = 24u }),
            .LeafCount = { 1.0f, 0.0f }, .Share = 0.25f, .YoungOpening = 3.0f, .OldOpening = 10.0f, .FootSpread = 0.006f,
        }),
    };
    Species.Pigment =
    {
        .Lamina = DecodePigment(0x6E9C46u), .YoungLamina = DecodePigment(0x9CBE60u), .Withered = DecodePigment(0xA88C48u), .Stem = DecodePigment(0x8A8A48u), .StemFoot = DecodePigment(0x4E3C2Au),
        .Variation = 0.12f, .WitheredShare = 0.05f, .TipWithering = 0.05f,
    };
    return Species;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                       MARSH FERN
//------------------------------------------------------------------------------------------------------------------------

PlantSpecies FormulateMarshFern()
{
    PlantSpecies Species {};
    Species.Token          = "marsh_fern";
    Species.VernacularName = "Marsh fern";
    Species.BotanicalName  = "Thelypteris palustris";
    Species.HabitSummary   = "Dense stand of slender, thin-textured fronds that twist and lean as they rise from creeping rhizomes";
    Species.Assemblage     = "Ferns";
    Species.WaterDepth     = 0.04f;
    Species.Stand          = { .ShootCount = { 46.0f, 7.0f }, .Radius = 0.52f, .Evenness = 0.6f, .VigourSpread = 0.22f };
    Species.ShootSequence  =
    {
        std::make_shared<CaudexGrowth>(CaudexProfile
        {
            .Height = { 0.018f, 0.006f }, .Radius = 0.010f, .StubCount = 9u, .StubLength = 0.026f, .StubRadius = 0.0022f, .RootCount = 9u, .RootReach = 0.07f, .Pigment = DecodePigment(0x2C241Cu), .StubPigment = DecodePigment(0x4A3828u),
        }),
        std::make_shared<RosetteGrowth>(RosetteProfile
        {
            .Lamina = std::make_shared<FrondLamina>(FrondProfile
            {
                .StipeLength = 0.25f, .RachisLength = 0.38f, .RachisRadius = 0.0019f, .PinnaPairs = 20u, .PinnaLength = 0.074f, .PinnaWidth = 0.0225f, .WidestPosition = 0.32f, .FootShare = 0.74f, .TipExponent = 1.9f, .PinnaAngle = 82.0f,
                .PinnaDroop = 0.10f, .Cut = { .LobeCount = 9u, .LobeDepth = 0.74f, .LobeLean = 0.30f, .TipShape = 2.4f }, .ArchAngle = { 34.0f, 22.0f }, .ArchOnset = 1.6f, .RachisTint = { 0.80f, 0.72f, 0.48f },
            }),
            .LeafCount = { 2.0f, 0.8f }, .LeafScale = { 1.0f, 0.18f }, .YoungOpening = 3.0f, .OldOpening = 20.0f, .FootSpread = 0.008f,
        }),
        std::make_shared<RosetteGrowth>(RosetteProfile
        {
            .Lamina = std::make_shared<CrozierLamina>(CrozierProfile { .StemLength = { 0.13f, 0.07f }, .StemRadius = 0.0017f, .CoilRadius = 0.0085f, .BudCount = 14u, .WoolCount = 20u }),
            .LeafCount = { 1.0f, 0.0f }, .Share = 0.22f, .YoungOpening = 3.0f, .OldOpening = 10.0f, .FootSpread = 0.006f,
        }),
    };
    Species.Pigment =
    {
        .Lamina = DecodePigment(0x6E9E4Cu), .YoungLamina = DecodePigment(0x98C064u), .Withered = DecodePigment(0xB09A54u), .Stem = DecodePigment(0x7E8A4Cu), .StemFoot = DecodePigment(0x3A2E22u),
        .Variation = 0.13f, .WitheredShare = 0.05f, .TipWithering = 0.04f,
    };
    return Species;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                  VIRGINIA CHAIN FERN
//------------------------------------------------------------------------------------------------------------------------

PlantSpecies FormulateChainFern()
{
    PlantSpecies Species {};
    Species.Token          = "virginia_chain_fern";
    Species.VernacularName = "Virginia chain fern";
    Species.BotanicalName  = "Woodwardia virginica";
    Species.HabitSummary   = "Upright glossy fronds on shiny purple-black stalks, standing in ranks along rhizomes in open water";
    Species.Assemblage     = "Ferns";
    Species.WaterDepth     = 0.12f;
    Species.Stand          = { .ShootCount = { 26.0f, 4.0f }, .Radius = 0.62f, .Evenness = 0.75f, .VigourSpread = 0.18f };
    Species.ShootSequence  =
    {
        std::make_shared<CaudexGrowth>(CaudexProfile
        {
            .Height = { 0.018f, 0.006f }, .Radius = 0.010f, .StubCount = 9u, .StubLength = 0.026f, .StubRadius = 0.0022f, .RootCount = 9u, .RootReach = 0.07f, .Pigment = DecodePigment(0x2C241Cu), .StubPigment = DecodePigment(0x4A3828u),
        }),
        std::make_shared<RosetteGrowth>(RosetteProfile
        {
            .Lamina = std::make_shared<FrondLamina>(FrondProfile
            {
                .StipeLength = 0.36f, .RachisLength = 0.54f, .RachisRadius = 0.0034f, .PinnaPairs = 17u, .PinnaLength = 0.132f, .PinnaWidth = 0.034f, .WidestPosition = 0.38f, .FootShare = 0.68f, .PinnaAngle = 72.0f, .PinnaLift = 0.22f,
                .PinnaDroop = 0.16f, .PinnaSweep = 0.12f, .Cut = { .LobeCount = 12u, .LobeDepth = 0.66f, .LobeLean = 0.45f, .TipShape = 2.3f }, .ArchAngle = { 36.0f, 16.0f }, .ArchOnset = 2.0f, .RachisTint = { 0.42f, 0.20f, 0.24f },
            }),
            .LeafCount = { 2.0f, 0.7f }, .LeafScale = { 1.0f, 0.16f }, .YoungOpening = 2.0f, .OldOpening = 18.0f, .FootSpread = 0.008f,
        }),
        std::make_shared<RosetteGrowth>(RosetteProfile
        {
            .Lamina = std::make_shared<CrozierLamina>(CrozierProfile { .StemLength = { 0.20f, 0.10f }, .StemRadius = 0.0030f, .CoilRadius = 0.013f, .WoolCount = 30u }),
            .LeafCount = { 1.0f, 0.0f }, .Share = 0.25f, .YoungOpening = 3.0f, .OldOpening = 10.0f, .FootSpread = 0.006f,
        }),
    };
    Species.Pigment =
    {
        .Lamina = DecodePigment(0x4A7C32u), .YoungLamina = DecodePigment(0x88A84Au), .Withered = DecodePigment(0x9A7236u), .Stem = DecodePigment(0x5A4636u), .StemFoot = DecodePigment(0x2E2220u),
        .Variation = 0.10f, .WitheredShare = 0.05f, .TipWithering = 0.03f,
    };
    return Species;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                   TOOTHED SWAMP FERN
//------------------------------------------------------------------------------------------------------------------------

PlantSpecies FormulateSwampFern()
{
    PlantSpecies Species {};
    Species.Token          = "toothed_swamp_fern";
    Species.VernacularName = "Toothed swamp fern";
    Species.BotanicalName  = "Telmatoblechnum serrulatum";
    Species.HabitSummary   = "Stiff ladder-like fronds of finely toothed leathery pinnae, new growth flushed coppery red";
    Species.Assemblage     = "Ferns";
    Species.WaterDepth     = 0.06f;
    Species.Stand          = { .ShootCount = { 24.0f, 4.0f }, .Radius = 0.55f, .Evenness = 0.7f, .VigourSpread = 0.20f };
    Species.ShootSequence  =
    {
        std::make_shared<CaudexGrowth>(CaudexProfile
        {
            .Height = { 0.018f, 0.006f }, .Radius = 0.010f, .StubCount = 9u, .StubLength = 0.026f, .StubRadius = 0.0022f, .RootCount = 9u, .RootReach = 0.07f, .Pigment = DecodePigment(0x2C241Cu), .StubPigment = DecodePigment(0x4A3828u),
        }),
        std::make_shared<RosetteGrowth>(RosetteProfile
        {
            .Lamina = std::make_shared<FrondLamina>(FrondProfile
            {
                .StipeLength = 0.30f, .RachisLength = 0.66f, .RachisRadius = 0.0036f, .PinnaPairs = 24u, .PinnaLength = 0.112f, .PinnaWidth = 0.0180f, .WidestPosition = 0.45f, .FootShare = 0.62f, .TipExponent = 2.8f, .PinnaAngle = 72.0f,
                .PinnaLift = 0.42f, .PinnaDroop = 0.10f, .PinnaSweep = 0.16f, .Cut = { .ToothDepth = 0.11f, .TipShape = 2.2f, .FootWidth = 0.80f, .RowCount = 27u }, .ArchAngle = { 20.0f, 12.0f }, .ArchOnset = 2.2f,
            }),
            .LeafCount = { 2.0f, 0.8f }, .LeafScale = { 1.0f, 0.18f }, .YoungOpening = 2.0f, .OldOpening = 16.0f, .FootSpread = 0.010f,
        }),
        std::make_shared<RosetteGrowth>(RosetteProfile
        {
            .Lamina = std::make_shared<CrozierLamina>(CrozierProfile { .StemLength = { 0.18f, 0.09f }, .StemRadius = 0.0032f, .CoilRadius = 0.014f, .WoolCount = 50u }),
            .LeafCount = { 1.0f, 0.0f }, .Share = 0.25f, .YoungOpening = 3.0f, .OldOpening = 10.0f, .FootSpread = 0.006f,
        }),
    };
    Species.Pigment =
    {
        .Lamina = DecodePigment(0x5C8A3Au), .YoungLamina = DecodePigment(0xB07A48u), .Withered = DecodePigment(0x9A7440u), .Stem = DecodePigment(0x8A7A48u), .StemFoot = DecodePigment(0x3E3024u),
        .Variation = 0.11f, .WitheredShare = 0.06f, .TipWithering = 0.04f,
    };
    return Species;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                    GIANT SWORD FERN
//------------------------------------------------------------------------------------------------------------------------

PlantSpecies FormulateSwordFern()
{
    PlantSpecies Species {};
    Species.Token          = "giant_sword_fern";
    Species.VernacularName = "Giant sword fern";
    Species.BotanicalName  = "Nephrolepis biserrata";
    Species.HabitSummary   = "Fountain of very long, narrow, pendulous fronds with dozens of close-set scalloped pinnae";
    Species.Assemblage     = "Ferns";
    Species.WaterDepth     = 0.0f;
    Species.Stand          = { .ShootCount = { 3.0f, 0.8f }, .Radius = 0.26f, .Evenness = 1.0f };
    Species.ShootSequence  =
    {
        std::make_shared<CaudexGrowth>(CaudexProfile
        {
            .Height = { 0.06f, 0.02f }, .Radius = 0.042f, .StubCount = 56u, .StubLength = 0.045f, .StubRadius = 0.0036f, .RootCount = 36u, .RootReach = 0.18f, .Pigment = DecodePigment(0x2E241Au), .StubPigment = DecodePigment(0x5A4028u),
        }),
        std::make_shared<RosetteGrowth>(RosetteProfile
        {
            .Lamina = std::make_shared<FrondLamina>(FrondProfile
            {
                .StipeLength = 0.20f, .RachisLength = 1.42f, .RachisRadius = 0.0042f, .PinnaPairs = 50u, .PinnaLength = 0.122f, .PinnaWidth = 0.0265f, .WidestPosition = 0.42f, .FootShare = 0.55f, .TipExponent = 2.4f, .PinnaAngle = 84.0f,
                .PinnaDroop = 0.24f, .PinnaSweep = 0.10f, .Cut = { .ToothDepth = 0.055f, .TipShape = 3.0f, .FootWidth = 1.0f, .RowCount = 15u }, .ArchAngle = { 108.0f, 30.0f }, .ArchOnset = 1.45f, .ScaleCount = 90u, .ScalePigment = DecodePigment(0x7A4E2Au),
            }),
            .LeafCount = { 12.0f, 3.0f }, .LeafScale = { 1.0f, 0.22f }, .YoungOpening = 6.0f, .OldOpening = 52.0f, .FootSpread = 0.032f,
        }),
        std::make_shared<RosetteGrowth>(RosetteProfile
        {
            .Lamina = std::make_shared<CrozierLamina>(CrozierProfile { .StemLength = { 0.20f, 0.12f }, .StemRadius = 0.0036f, .CoilRadius = 0.012f, .Turns = 2.8f, .WoolCount = 150u, .WoolLength = 0.006f }),
            .LeafCount = { 2.4f, 1.2f }, .YoungOpening = 5.0f, .OldOpening = 20.0f, .FootSpread = 0.012f,
        }),
    };
    Species.Pigment =
    {
        .Lamina = DecodePigment(0x5A9038u), .YoungLamina = DecodePigment(0x92BC50u), .Withered = DecodePigment(0xA08042u), .Stem = DecodePigment(0x8A8A48u), .StemFoot = DecodePigment(0x54402Cu),
        .Variation = 0.11f, .WitheredShare = 0.05f, .TipWithering = 0.04f,
    };
    return Species;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                    WHEKI TREE FERN
//------------------------------------------------------------------------------------------------------------------------

PlantSpecies FormulateWhekiTreeFern()
{
    PlantSpecies Species {};
    Species.Token          = "wheki_tree_fern";
    Species.VernacularName = "Wheki tree fern";
    Species.BotanicalName  = "Dicksonia squarrosa";
    Species.HabitSummary   = "Swamp-forest tree fern: slim black trunk bristling with old stalks, a wide lacy crown and a skirt of dead fronds";
    Species.Assemblage     = "Ferns";
    Species.WaterDepth     = 0.0f;
    Species.Stand          = { .ShootCount = { 1.0f, 0.0f }, .Radius = 0.4f, .Evenness = 1.0f };
    Species.ShootSequence  =
    {
        std::make_shared<CaudexGrowth>(CaudexProfile
        {
            .Height = { 1.90f, 0.35f }, .Radius = 0.072f, .StubCount = 620u, .StubLength = 0.105f, .StubRadius = 0.0068f, .RootCount = 90u, .RootReach = 0.26f, .Pigment = DecodePigment(0x2A211Bu), .StubPigment = DecodePigment(0x4E3A2Au),
        }),
        std::make_shared<RosetteGrowth>(RosetteProfile
        {
            .Lamina = std::make_shared<FrondLamina>(FrondProfile
            {
                .StipeLength = 0.18f, .RachisLength = 1.62f, .RachisRadius = 0.0105f, .PinnaPairs = 25u, .PinnaLength = 0.350f, .WidestPosition = 0.48f, .FootShare = 0.40f, .TipExponent = 2.2f, .PinnaAngle = 72.0f, .PinnaDroop = 0.18f,
                .PinnaSweep = 0.12f, .Cut = { .LobeCount = 6u, .LobeDepth = 0.52f, .LobeLean = 0.45f, .TipShape = 2.2f }, .PinnuleCount = 14u, .PinnuleLength = 0.066f, .PinnuleWidth = 0.0175f, .PinnuleAngle = 74.0f,
                .ArchAngle = { 82.0f, 18.0f }, .ArchOnset = 1.5f, .ScaleCount = 120u, .ScalePigment = DecodePigment(0x4A2E1Eu), .RachisTint = { 0.85f, 0.58f, 0.40f },
            }),
            .LeafCount = { 17.0f, 2.0f }, .LeafScale = { 1.0f, 0.12f }, .YoungOpening = 14.0f, .OldOpening = 64.0f, .FootSpread = 0.05f,
        }),
        std::make_shared<RosetteGrowth>(RosetteProfile
        {
            .Lamina = std::make_shared<FrondLamina>(FrondProfile
            {
                .StipeLength = 0.18f, .RachisLength = 1.30f, .RachisRadius = 0.0085f, .PinnaPairs = 18u, .PinnaLength = 0.240f, .PinnaWidth = 0.040f, .WidestPosition = 0.48f, .FootShare = 0.4f, .PinnaAngle = 40.0f, .PinnaDroop = 0.7f,
                .Cut = { .LobeCount = 9u, .LobeDepth = 0.80f }, .ArchAngle = { 50.0f, 20.0f }, .ArchOnset = 1.0f, .RachisTint = { 0.8f, 0.7f, 0.6f },
            }),
            .LeafCount = { 11.0f, 3.0f }, .LeafScale = { 1.0f, 0.2f }, .YoungOpening = 118.0f, .OldOpening = 152.0f, .FootSpread = 0.07f, .LaminaPigment = DecodePigment(0x8A6A42u),
        }),
        std::make_shared<RosetteGrowth>(RosetteProfile
        {
            .Lamina = std::make_shared<CrozierLamina>(CrozierProfile { .StemLength = { 0.20f, 0.10f }, .StemRadius = 0.0110f, .CoilRadius = 0.042f, .WoolCount = 420u, .WoolLength = 0.013f, .WoolPigment = DecodePigment(0x5A3622u) }),
            .LeafCount = { 4.0f, 1.4f }, .YoungOpening = 3.0f, .OldOpening = 16.0f, .FootSpread = 0.022f,
        }),
    };
    Species.Pigment =
    {
        .Lamina = DecodePigment(0x4A7E36u), .YoungLamina = DecodePigment(0x82AC4Cu), .Withered = DecodePigment(0x8E6E44u), .Stem = DecodePigment(0x6A6A3Cu), .StemFoot = DecodePigment(0x3E3024u),
        .Variation = 0.09f, .WitheredShare = 0.04f, .TipWithering = 0.03f,
    };
    return Species;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                    PUBLIC FUNCTIONS
//------------------------------------------------------------------------------------------------------------------------

void RegisterSwampPlantLibrary(PlantSpeciesRegistry& Registry)
{
    Registry.RegisterSpecies(FormulateWhiteWaterLily());
    Registry.RegisterSpecies(FormulateSpatterdock());
    Registry.RegisterSpecies(FormulateAmericanLotus());
    Registry.RegisterSpecies(FormulateWaterHyacinth());
    Registry.RegisterSpecies(FormulateDuckweed());
    Registry.RegisterSpecies(FormulateGiantDuckweed());
    Registry.RegisterSpecies(FormulateStarDuckweed());
    Registry.RegisterSpecies(FormulateWatermeal());
    Registry.RegisterSpecies(FormulateMosquitoFern());
    Registry.RegisterSpecies(FormulateWaterSpangles());
    Registry.RegisterSpecies(FormulateDuckweedCarpet());
    Registry.RegisterSpecies(FormulateCommonReed());
    Registry.RegisterSpecies(FormulateCattail());
    Registry.RegisterSpecies(FormulateSawgrass());
    Registry.RegisterSpecies(FormulateTussockSedge());
    Registry.RegisterSpecies(FormulateWaterHorsetail());
    Registry.RegisterSpecies(FormulatePickerelweed());
    Registry.RegisterSpecies(FormulateArrowhead());
    Registry.RegisterSpecies(FormulateLizardsTail());
    Registry.RegisterSpecies(FormulateBlueFlagIris());
    Registry.RegisterSpecies(FormulateCinnamonFern());
    Registry.RegisterSpecies(FormulateRoyalFern());
    Registry.RegisterSpecies(FormulateLeatherFern());
    Registry.RegisterSpecies(FormulateOstrichFern());
    Registry.RegisterSpecies(FormulateLadyFern());
    Registry.RegisterSpecies(FormulateSwordFern());
    Registry.RegisterSpecies(FormulateSensitiveFern());
    Registry.RegisterSpecies(FormulateMarshFern());
    Registry.RegisterSpecies(FormulateChainFern());
    Registry.RegisterSpecies(FormulateSwampFern());
    Registry.RegisterSpecies(FormulateWhekiTreeFern());
}

} // namespace Frontier::GeometrySpace::Herbaceous
