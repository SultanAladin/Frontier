/*============================================================================================================================================
                                                             ROOTCROPLIBRARY.CPP
============================================================================================================================================*/
// 🧩 Growth rules, one closed skin each: the root and bulb crops of the kitchen garden

//------------------------------------------------------------------------------------------------------------------------
//                                                      INCLUDES
//------------------------------------------------------------------------------------------------------------------------

#include "Engine/GeometrySpace/Procedural/DrylandFlora/Contiguous/ContiguousRegister.h"
#include "Engine/GeometrySpace/Procedural/DrylandFlora/Contiguous/OrganFormulation.h"
#include "Engine/GeometrySpace/Procedural/VegetableFlora/VegetableFormulation.h"
#include "Engine/GeometrySpace/Procedural/VegetableFlora/VegetableRegister.h"

#include <array>

namespace Frontier::GeometrySpace::VegetableFlora
{

using Contiguous::ContiguousSurface;
using Contiguous::DecodePigment;
using Contiguous::GrowthRandom;
using Contiguous::GrowthSettings;
using Contiguous::HeadCategory;
using Contiguous::RootShape;
using Contiguous::RosettePlan;
using Contiguous::RosetteShape;
using Contiguous::StalkCategory;
using Contiguous::StalkShape;
using Contiguous::TissueCategory;
using Contiguous::TussockPlan;

//------------------------------------------------------------------------------------------------------------------------
//                                                     GROWTH RULES
//------------------------------------------------------------------------------------------------------------------------

namespace
{

void GrowCarrot(ContiguousSurface& Skin, const GrowthSettings& Settings, GrowthRandom Random)
{
    TussockPlan Plan {};
    // Feathery divided leaves over the orange shoulder
    Plan.CrownRadius = 0.032f; Plan.CrownHeight = 0.012f; Plan.Blades = 44u; Plan.InnerAngle = 0.30f; Plan.OuterAngle = 1.15f; Plan.DeadShare = 0.10f;
    Plan.Feathered.Leaf = { .Length = 0.020f, .Width = 0.0060f, .Thickness = 0.0005f, .FootWidth = 0.45f, .WidestPosition = 0.6f, .TipPower = 2.4f, .TipExponent = 0.5f, .Fold = 0.25f, .Rows = 6u, .Columns = 6u, .FootPigment = DecodePigment(0x8EA66Cu), .Pigment = DecodePigment(0x6E8E50u), .TipPigment = DecodePigment(0x7E9C5Eu) };
    Plan.Feathered.Leaflets = 5u; Plan.Feathered.RachisLength = 0.16f; Plan.Feathered.RachisRadius = 0.0016f; Plan.Feathered.PerSite = 2u; Plan.Feathered.Sites = 1u; Plan.Feathered.Terminal = true;
    Plan.Culms = 1u; Plan.Culm = Contiguous::FormulateTwig(0.75f, 0.0050f, 0.0030f, 0x8E9E60u, 0x9EAA6Cu, 30u, 8u, 0.18f, 0.05f); Plan.CulmLeaves = 0u;
    Plan.Head = HeadCategory::Umbel; Plan.HeadLength = 0.0f; Plan.HeadBranches = 0u; Plan.HeadBranchLength = 0.055f; Plan.HeadFlowers = 96u; Plan.PedicelSpread = 0.30f; Plan.HeadAngle = 1.15f;
    Plan.Flower = FormulateUmbelFlower(0.0028f, 0xE8E4C8u, 0xF0ECD4u, 0xE0DABEu, 5u);
    Plan.BudShare = 0.10f; Plan.FruitShare = 0.35f;
    Plan.Fruit = { .Length = 0.0040f, .Radius = 0.0022f, .FootRatio = 0.5f, .TipRatio = 0.5f, .ThornCount = 16u, .Thorn = { .Length = 0.0016f, .Radius = 0.0002f, .Sides = 3u, .Segments = 1u, .Tissue = TissueCategory::Thorn, .FootPigment = DecodePigment(0xC2AE84u), .TipPigment = DecodePigment(0xD2C294u) }, .Rows = 6u, .Columns = 7u, .Tissue = TissueCategory::Papery, .FootPigment = DecodePigment(0xB8A47Eu), .Pigment = DecodePigment(0xC2B088u), .TipPigment = DecodePigment(0xAE9C74u) };
    // The swollen taproot with hair-fine feeders
    Plan.Root = { .TapLength = 0.34f, .TapSpread = 1.25f, .TapTip = 0.10f, .LateralCount = 20u, .LateralLength = 0.22f, .LateralRadius = 0.012f, .LateralDip = 0.75f, .BranchCount = 2u, .Pigment = DecodePigment(0xC46A2Eu), .TipPigment = DecodePigment(0xD8904Eu) };
    Contiguous::GrowTussock(Skin, Settings, Plan, Random);
}

void GrowRadish(ContiguousSurface& Skin, const GrowthSettings& Settings, GrowthRandom Random)
{
    RosettePlan Plan {};
    // Rough, lobed leaves above a red root that swells at the soil
    Plan.Rosette.LeafCount  = 18u;
    Plan.Rosette.Leaf       = FormulateCropLeaf(0.115f, 0.055f, 0.30f, 0.55f, 0x8CA45Eu, 0x6E8E4Cu, 0x7E9C56u);
    Plan.Rosette.Leaf.Lobing = 0.42f; Plan.Rosette.Leaf.LobeCount = 4.0f; Plan.Rosette.Leaf.Undulation = 0.16f; Plan.Rosette.Leaf.Waves = 5.0f;
    Plan.Rosette.Leaf.RibShare = 0.6f; Plan.Rosette.Leaf.RibPigment = DecodePigment(0xA2B878u);
    Plan.Rosette.CoreRadius = 0.024f; Plan.Rosette.CoreHeight = 0.016f;
    Plan.Rosette.InnerAngle = 0.38f; Plan.Rosette.OuterAngle = 1.28f; Plan.Rosette.YoungScale = 0.5f;
    Plan.Stalk.Category = StalkCategory::Raceme;
    Plan.Stalk.Axis = Contiguous::FormulateTwig(0.52f, 0.0040f, 0.0026f, 0x8E9E60u, 0x9EAA6Cu, 24u, 7u, 0.20f, 0.08f);
    Plan.Stalk.Flowers = 16u; Plan.Stalk.FlowerFrom = 0.42f; Plan.Stalk.FlowerAngle = 1.10f;
    Plan.Stalk.Flower = FormulateBrassicaFlower(0.011f, 0.0080f, 0xD8C8E0u, 0xE2D2E8u, 0xDAC6E0u);
    Plan.Stalk.BudShare = 0.25f; Plan.Stalk.FruitShare = 0.25f;
    Plan.Stalk.Fruit = { .Length = 0.036f, .Radius = 0.0048f, .FootRatio = 0.35f, .TipRatio = 0.45f, .BeakLength = 0.014f, .BeakRadius = 0.0009f, .Rows = 9u, .Columns = 9u, .Tissue = TissueCategory::Fruit, .FootPigment = DecodePigment(0x9AA462u), .Pigment = DecodePigment(0xB0B474u), .TipPigment = DecodePigment(0xA4A868u) };
    Plan.Stalks = 1u; Plan.Terminal = true;
    Plan.Root = { .TapLength = 0.18f, .TapSpread = 1.35f, .TapTip = 0.10f, .LateralCount = 14u, .LateralLength = 0.16f, .LateralRadius = 0.020f, .LateralDip = 0.80f, .BranchCount = 2u, .Pigment = DecodePigment(0xC2383Eu), .TipPigment = DecodePigment(0xD2605Eu) };
    Contiguous::GrowRosettePlant(Skin, Settings, Plan, Random);
}

void GrowBeetroot(ContiguousSurface& Skin, const GrowthSettings& Settings, GrowthRandom Random)
{
    RosettePlan Plan {};
    // Red-ribbed leaves like chard, over a root that swells below the soil
    Plan.Rosette.LeafCount  = 20u;
    Plan.Rosette.Leaf       = FormulateCropLeaf(0.20f, 0.095f, 0.55f, 0.40f, 0x7E6A56u, 0x5C4A3Eu, 0x6A5448u);
    Plan.Rosette.Leaf.Ribbing = 0.0038f; Plan.Rosette.Leaf.RibShare = 0.8f; Plan.Rosette.Leaf.RibPigment = DecodePigment(0x8A2C48u);
    Plan.Rosette.Leaf.FootPigment = DecodePigment(0x8A2C48u);
    Plan.Rosette.CoreRadius = 0.028f; Plan.Rosette.CoreHeight = 0.014f;
    Plan.Rosette.InnerAngle = 0.36f; Plan.Rosette.OuterAngle = 1.30f; Plan.Rosette.YoungScale = 0.44f;
    Plan.Stalk.Category = StalkCategory::Panicle;
    Plan.Stalk.Axis = Contiguous::FormulateTwig(0.80f, 0.0060f, 0.0034f, 0x7A6A52u, 0x949262u, 32u, 8u, 0.26f, 0.10f);
    Plan.Stalk.Branches = 4u; Plan.Stalk.BranchLength = 0.15f; Plan.Stalk.BranchAngle = 0.70f;
    Plan.Stalk.Flowers = 24u; Plan.Stalk.FlowerFrom = 0.45f; Plan.Stalk.FlowerAngle = 1.15f;
    Plan.Stalk.Flower = FormulateUmbelFlower(0.0030f, 0x9AA262u, 0xA6AC6Cu, 0x94A05Eu, 5u);
    Plan.Stalk.BudShare = 0.30f;
    Plan.Stalks = 1u; Plan.Terminal = true;
    Plan.Root = { .TapLength = 0.30f, .TapSpread = 1.30f, .TapTip = 0.10f, .LateralCount = 16u, .LateralLength = 0.20f, .LateralRadius = 0.016f, .LateralDip = 0.80f, .BranchCount = 2u, .Pigment = DecodePigment(0x6E2438u), .TipPigment = DecodePigment(0x8A3A50u) };
    Contiguous::GrowRosettePlant(Skin, Settings, Plan, Random);
}

void GrowTurnip(ContiguousSurface& Skin, const GrowthSettings& Settings, GrowthRandom Random)
{
    RosettePlan Plan {};
    // Lyrate leaves: lobed low down, rounded at the top
    Plan.Rosette.LeafCount  = 20u;
    Plan.Rosette.Leaf       = FormulateCropLeaf(0.20f, 0.110f, 0.35f, 0.60f, 0x9CB080u, 0x7E9E68u, 0x92AA74u);
    Plan.Rosette.Leaf.Lobing = 0.40f; Plan.Rosette.Leaf.LobeCount = 5.0f; Plan.Rosette.Leaf.WidestPosition = 0.62f; Plan.Rosette.Leaf.TipExponent = 0.8f;
    Plan.Rosette.Leaf.Undulation = 0.14f; Plan.Rosette.Leaf.Waves = 6.0f;
    Plan.Rosette.Leaf.RibShare = 0.6f; Plan.Rosette.Leaf.RibPigment = DecodePigment(0xB4C48Eu);
    Plan.Rosette.CoreRadius = 0.026f; Plan.Rosette.CoreHeight = 0.016f;
    Plan.Rosette.InnerAngle = 0.36f; Plan.Rosette.OuterAngle = 1.30f; Plan.Rosette.YoungScale = 0.46f;
    Plan.Stalk.Category = StalkCategory::Raceme;
    Plan.Stalk.Axis = Contiguous::FormulateTwig(0.62f, 0.0050f, 0.0030f, 0x8E9E60u, 0x9EAA6Cu, 26u, 8u, 0.20f, 0.08f);
    Plan.Stalk.Flowers = 18u; Plan.Stalk.FlowerFrom = 0.42f; Plan.Stalk.FlowerAngle = 1.10f;
    Plan.Stalk.Flower = FormulateBrassicaFlower(0.012f, 0.0088f, 0xE4DC9Eu, 0xE8D04Cu, 0xE2C842u);
    Plan.Stalk.BudShare = 0.25f; Plan.Stalk.FruitShare = 0.20f;
    Plan.Stalk.Fruit = { .Length = 0.044f, .Radius = 0.0026f, .Flatness = 0.55f, .BeakLength = 0.005f, .BeakRadius = 0.0007f, .Rows = 8u, .Columns = 8u, .Tissue = TissueCategory::Papery, .FootPigment = DecodePigment(0x9AA462u), .Pigment = DecodePigment(0xC2B274u), .TipPigment = DecodePigment(0xB4A466u) };
    Plan.Stalks = 1u; Plan.Terminal = true;
    Plan.Root = { .TapLength = 0.24f, .TapSpread = 1.20f, .TapTip = 0.10f, .LateralCount = 14u, .LateralLength = 0.18f, .LateralRadius = 0.018f, .LateralDip = 0.80f, .BranchCount = 2u, .Pigment = DecodePigment(0xC8B8B0u), .TipPigment = DecodePigment(0xDCD0C6u) };
    Contiguous::GrowRosettePlant(Skin, Settings, Plan, Random);
}

void GrowOnion(ContiguousSurface& Skin, const GrowthSettings& Settings, GrowthRandom Random)
{
    TussockPlan Plan {};
    // Two or three tubes that swell at the foot into a brown-skinned bulb
    Plan.CrownRadius = 0.046f; Plan.CrownHeight = 0.044f; Plan.Blades = 9u; Plan.InnerAngle = 0.30f; Plan.OuterAngle = 0.55f; Plan.DeadShare = 0.0f;
    Plan.Blade = FormulateCropBlade(0.48f, 0.026f, 2.95f, 0.55f, 0xB08C50u, 0x749450u, 0x86A05Cu); // [rad] - Folded into a tube; the foot keeps the golden bulb skin
    Plan.Blade.Thickness = 0.0014f; Plan.Blade.VeinSpacing = 0.004f; Plan.Blade.Rows = 36u; Plan.Blade.Columns = 10u;
    Plan.Culms = 1u; Plan.Culm = Contiguous::FormulateTwig(0.95f, 0.0070f, 0.0044f, 0x92A45Eu, 0xA2AC64u, 36u, 9u, 0.06f, 0.06f); Plan.CulmLeaves = 0u;
    Plan.Head = HeadCategory::Umbel; Plan.HeadLength = 0.0f; Plan.HeadBranches = 0u; Plan.HeadBranchLength = 0.075f; Plan.HeadFlowers = 110u; Plan.PedicelSpread = 0.30f; Plan.HeadAngle = 1.35f;
    Plan.Flower = FormulateAlliumFlower(0.0055f, 0xE8E4DCu, 0xE4E0D4u, 0xD8D4C6u); Plan.BudShare = 0.15f;
    Plan.Root = Contiguous::FormulateGrassRoot(0.30f, 22u);
    Contiguous::GrowTussock(Skin, Settings, Plan, Random);
}

} // namespace

//------------------------------------------------------------------------------------------------------------------------
//                                                   PUBLIC FUNCTIONS
//------------------------------------------------------------------------------------------------------------------------

std::span<const Contiguous::ContiguousGrowthRule> EnumerateRootcropRules() noexcept
{
    static constexpr std::array<Contiguous::ContiguousGrowthRule, 5u> Rules
    {{
        { "carrot",   GrowCarrot   },
        { "radish",   GrowRadish   },
        { "beetroot", GrowBeetroot },
        { "turnip",   GrowTurnip   },
        { "onion",    GrowOnion    },
    }};
    return Rules;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                       CATALOGUE
//------------------------------------------------------------------------------------------------------------------------

std::span<const VegetableEntry> EnumerateRootCrops() noexcept
{
    static constexpr std::array<VegetableEntry, 5u> Entries
    {{
        { "carrot", "Carrot", "Daucus carota subsp. sativus", "Apiaceae", "Root and bulb crops", "Afghanistan; grown worldwide in the cool season",
          "Feathery divided leaves over an orange shoulder; a flat lifting umbel on a bristly stalk when it bolts." },
        { "radish", "Radish", "Raphanus sativus", "Brassicaceae", "Root and bulb crops", "The Mediterranean and eastern Asia; the fastest of the roots",
          "Rough, lobed leaves above a red root that swells at the soil; lilac flowers on a loose raceme." },
        { "beetroot", "Beetroot", "Beta vulgaris subsp. vulgaris", "Amaranthaceae", "Root and bulb crops", "The Mediterranean; grown for its swollen taproot",
          "Red-ribbed leaves like chard; a root that swells below the soil and a stiff branched panicle when it bolts." },
        { "turnip", "Turnip", "Brassica rapa subsp. rapa", "Brassicaceae", "Root and bulb crops", "Eurasia; an ancient crop of cool damp ground",
          "Lyrate leaves, lobed low down and rounded at the top, over a pale root; yellow raceme when it bolts." },
        { "onion", "Onion", "Allium cepa", "Amaryllidaceae", "Root and bulb crops", "Central Asia; grown worldwide as a store crop",
          "Two or three tubes that swell at the foot into a brown-skinned bulb; a tall naked scape with a globe of star flowers." },
    }};
    return Entries;
}

} // namespace Frontier::GeometrySpace::VegetableFlora
