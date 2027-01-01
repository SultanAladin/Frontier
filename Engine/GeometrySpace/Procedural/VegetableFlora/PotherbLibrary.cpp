/*============================================================================================================================================
                                                              POTHERBLIBRARY.CPP
============================================================================================================================================*/
// 🧩 Growth rules, one closed skin each: the leaf and stem crops of the kitchen garden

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

using Contiguous::BladeShape;
using Contiguous::ContiguousSurface;
using Contiguous::DecodePigment;
using Contiguous::GrowthRandom;
using Contiguous::GrowthSettings;
using Contiguous::HeadCategory;
using Contiguous::RosettePlan;
using Contiguous::RosetteShape;
using Contiguous::StalkShape;
using Contiguous::StalkCategory;
using Contiguous::TissueCategory;
using Contiguous::TussockPlan;

//------------------------------------------------------------------------------------------------------------------------
//                                                     GROWTH RULES
//------------------------------------------------------------------------------------------------------------------------

namespace
{

void GrowLettuce(ContiguousSurface& Skin, const GrowthSettings& Settings, GrowthRandom Random)
{
    RosettePlan Plan {};
    // Loose leaves that crumple as they open outward
    Plan.Rosette.LeafCount  = 30u;
    Plan.Rosette.Leaf       = FormulateCropLeaf(0.22f, 0.140f, 0.45f, 0.42f, 0xA2B478u, 0x86A45Cu, 0x9CB26Eu);
    Plan.Rosette.Leaf.Undulation = 0.22f; Plan.Rosette.Leaf.Waves = 9.0f; Plan.Rosette.Leaf.Lobing = 0.12f; Plan.Rosette.Leaf.LobeCount = 3.0f;
    Plan.Rosette.CoreRadius = 0.028f; Plan.Rosette.CoreHeight = 0.022f;
    Plan.Rosette.InnerAngle = 0.48f; Plan.Rosette.OuterAngle = 1.38f; Plan.Rosette.YoungScale = 0.42f;
    Plan.Rosette.YoungPigment = DecodePigment(0xB2C284u); // [0-1] - Heart leaves stay pale
    // A loose raceme of small daisy heads when it bolts
    Plan.Stalk.Category = StalkCategory::Raceme;
    Plan.Stalk.Axis = Contiguous::FormulateTwig(0.62f, 0.0060f, 0.0036f, 0x9EB070u, 0xB2BC80u, 26u, 8u, 0.25f, 0.10f);
    Plan.Stalk.Flowers = 16u; Plan.Stalk.FlowerFrom = 0.45f; Plan.Stalk.FlowerAngle = 1.05f; Plan.Stalk.BranchLength = 0.0f;
    Plan.Stalk.Flower = Contiguous::FormulateDaisy(11u, 2u, 0.0072f, 0.0026f, 0.0032f, 0xD8C88Au, 0xEEDC8Cu, 0xE8D68Au, 0xC2A448u);
    Plan.Stalk.BudShare = 0.25f;
    Plan.Stalks = 1u; Plan.Terminal = true;
    Plan.Root = { .TapLength = 0.20f, .TapSpread = 0.55f, .TapTip = 0.10f, .LateralCount = 12u, .LateralLength = 0.16f, .LateralRadius = 0.05f, .LateralDip = 0.55f, .BranchCount = 3u, .Pigment = DecodePigment(0xB09878u), .TipPigment = DecodePigment(0xD2BC9Cu) };
    Contiguous::GrowRosettePlant(Skin, Settings, Plan, Random);
}

void GrowCabbage(ContiguousSurface& Skin, const GrowthSettings& Settings, GrowthRandom Random)
{
    RosettePlan Plan {};
    // Thick leaves that cup inward and shut over the heart
    Plan.Rosette.LeafCount  = 24u;
    Plan.Rosette.Leaf       = FormulateCropLeaf(0.24f, 0.180f, 0.55f, 0.35f, 0x8EA468u, 0x6E9050u, 0x84A060u);
    Plan.Rosette.Leaf.Fold  = 1.05f; Plan.Rosette.Leaf.FoldTip = 0.85f; // [rad] - The gutter closes the leaf over its midrib
    Plan.Rosette.Leaf.Thickness = 0.0022f;
    Plan.Rosette.CoreRadius = 0.030f; Plan.Rosette.CoreHeight = 0.026f;
    Plan.Rosette.InnerAngle = 0.30f; Plan.Rosette.OuterAngle = 1.30f; Plan.Rosette.YoungScale = 0.46f;
    Plan.Rosette.YoungPigment = DecodePigment(0xB8C87Cu); // [0-1] - The heart is pale green
    // Bolt: tall raceme of the four-petal yellow flowers
    Plan.Stalk.Category = StalkCategory::Raceme;
    Plan.Stalk.Axis = Contiguous::FormulateTwig(0.72f, 0.0070f, 0.0040f, 0x9AA868u, 0xA8B274u, 30u, 9u, 0.20f, 0.08f);
    Plan.Stalk.Flowers = 22u; Plan.Stalk.FlowerFrom = 0.40f; Plan.Stalk.FlowerAngle = 1.10f;
    Plan.Stalk.Flower = FormulateBrassicaFlower(0.013f, 0.0090f, 0xE4DC9Eu, 0xE8D04Cu, 0xE2C842u);
    Plan.Stalk.BudShare = 0.20f; Plan.Stalk.FruitShare = 0.10f;
    Plan.Stalk.Fruit = { .Length = 0.048f, .Radius = 0.0028f, .Flatness = 0.55f, .BeakLength = 0.005f, .BeakRadius = 0.0008f, .Rows = 8u, .Columns = 8u, .Tissue = TissueCategory::Papery, .FootPigment = DecodePigment(0x9AA462u), .Pigment = DecodePigment(0xC2B274u), .TipPigment = DecodePigment(0xB4A466u) };
    Plan.Stalks = 1u; Plan.Terminal = true;
    Plan.Root = { .TapLength = 0.22f, .TapSpread = 0.60f, .TapTip = 0.10f, .LateralCount = 14u, .LateralLength = 0.20f, .LateralRadius = 0.045f, .LateralDip = 0.55f, .BranchCount = 3u, .Pigment = DecodePigment(0xA88E6Au), .TipPigment = DecodePigment(0xC8B088u) };
    Contiguous::GrowRosettePlant(Skin, Settings, Plan, Random);
}

void GrowKale(ContiguousSurface& Skin, const GrowthSettings& Settings, GrowthRandom Random)
{
    RosettePlan Plan {};
    // Open rosette of blue-green leaves, deeply curled at the margin
    Plan.Rosette.LeafCount  = 26u;
    Plan.Rosette.Leaf       = FormulateCropLeaf(0.26f, 0.130f, 0.50f, 0.45f, 0x7E9C68u, 0x5C7C50u, 0x6E8C5Eu);
    Plan.Rosette.Leaf.Lobing = 0.38f; Plan.Rosette.Leaf.LobeCount = 7.0f; Plan.Rosette.Leaf.Undulation = 0.30f; Plan.Rosette.Leaf.Waves = 10.0f;
    Plan.Rosette.Leaf.RibShare = 0.7f; Plan.Rosette.Leaf.RibPigment = DecodePigment(0xA8BC8Eu);
    Plan.Rosette.CoreRadius = 0.026f; Plan.Rosette.CoreHeight = 0.030f;
    Plan.Rosette.InnerAngle = 0.40f; Plan.Rosette.OuterAngle = 1.34f; Plan.Rosette.YoungScale = 0.44f;
    Plan.Stalk.Category = StalkCategory::Raceme;
    Plan.Stalk.Axis = Contiguous::FormulateTwig(0.66f, 0.0060f, 0.0036f, 0x8EA066u, 0xA0AC70u, 26u, 8u, 0.25f, 0.10f);
    Plan.Stalk.Flowers = 20u; Plan.Stalk.FlowerFrom = 0.42f; Plan.Stalk.FlowerAngle = 1.08f;
    Plan.Stalk.Flower = FormulateBrassicaFlower(0.013f, 0.0092f, 0xE4DC9Eu, 0xE8D04Cu, 0xE2C842u);
    Plan.Stalk.BudShare = 0.22f;
    Plan.Stalks = 1u; Plan.Terminal = true;
    Plan.Root = { .TapLength = 0.24f, .TapSpread = 0.60f, .TapTip = 0.10f, .LateralCount = 14u, .LateralLength = 0.20f, .LateralRadius = 0.045f, .LateralDip = 0.55f, .BranchCount = 3u, .Pigment = DecodePigment(0xA88E6Au), .TipPigment = DecodePigment(0xC8B088u) };
    Contiguous::GrowRosettePlant(Skin, Settings, Plan, Random);
}

void GrowChard(ContiguousSurface& Skin, const GrowthSettings& Settings, GrowthRandom Random)
{
    RosettePlan Plan {};
    // Broad blades on wide crimson midribs
    Plan.Rosette.LeafCount  = 22u;
    Plan.Rosette.Leaf       = FormulateCropLeaf(0.30f, 0.160f, 0.60f, 0.38f, 0x7E9C5Eu, 0x5C8848u, 0x6E9454u);
    Plan.Rosette.Leaf.Ribbing = 0.0055f; Plan.Rosette.Leaf.RibShare = 0.85f; Plan.Rosette.Leaf.RibPigment = DecodePigment(0x9E3A5Eu);
    Plan.Rosette.Leaf.Undulation = 0.18f; Plan.Rosette.Leaf.Waves = 8.0f;
    Plan.Rosette.Leaf.FootPigment = DecodePigment(0x9E3A5Eu); // [0-1] - The stalk of the leaf is red to its foot
    Plan.Rosette.CoreRadius = 0.030f; Plan.Rosette.CoreHeight = 0.024f;
    Plan.Rosette.InnerAngle = 0.34f; Plan.Rosette.OuterAngle = 1.32f; Plan.Rosette.YoungScale = 0.42f;
    // Tall branching panicle of wind flowers
    Plan.Stalk.Category = StalkCategory::Panicle;
    Plan.Stalk.Axis = Contiguous::FormulateTwig(0.85f, 0.0070f, 0.0038f, 0x8E9A5Eu, 0xA8AC6Eu, 34u, 9u, 0.28f, 0.10f);
    Plan.Stalk.Branches = 5u; Plan.Stalk.BranchLength = 0.16f; Plan.Stalk.BranchAngle = 0.72f;
    Plan.Stalk.Flowers = 26u; Plan.Stalk.FlowerFrom = 0.42f; Plan.Stalk.FlowerAngle = 1.15f;
    Plan.Stalk.Flower = FormulateUmbelFlower(0.0032f, 0xC2C284u, 0xC8C484u, 0xB8B470u, 5u);
    Plan.Stalk.BudShare = 0.30f;
    Plan.Stalks = 1u; Plan.Terminal = true;
    Plan.Root = { .TapLength = 0.30f, .TapSpread = 0.55f, .TapTip = 0.14f, .LateralCount = 12u, .LateralLength = 0.18f, .LateralRadius = 0.06f, .LateralDip = 0.60f, .BranchCount = 3u, .Pigment = DecodePigment(0xA8825Eu), .TipPigment = DecodePigment(0xC8A878u) };
    Contiguous::GrowRosettePlant(Skin, Settings, Plan, Random);
}

void GrowSpinach(ContiguousSurface& Skin, const GrowthSettings& Settings, GrowthRandom Random)
{
    RosettePlan Plan {};
    // Low rosette of spade-shaped leaves
    Plan.Rosette.LeafCount  = 24u;
    Plan.Rosette.Leaf       = FormulateCropLeaf(0.14f, 0.085f, 0.22f, 0.62f, 0x7C9A54u, 0x5E8A44u, 0x6E9450u);
    Plan.Rosette.Leaf.TipExponent = 0.85f; Plan.Rosette.Leaf.Fold = 0.35f;
    Plan.Rosette.CoreRadius = 0.018f; Plan.Rosette.CoreHeight = 0.014f;
    Plan.Rosette.InnerAngle = 0.42f; Plan.Rosette.OuterAngle = 1.36f; Plan.Rosette.YoungScale = 0.40f;
    Plan.Stalk.Category = StalkCategory::Raceme;
    Plan.Stalk.Axis = Contiguous::FormulateTwig(0.48f, 0.0045f, 0.0028f, 0x8E9E60u, 0x9EA868u, 20u, 7u, 0.22f, 0.10f);
    Plan.Stalk.Flowers = 12u; Plan.Stalk.FlowerFrom = 0.45f; Plan.Stalk.FlowerAngle = 1.10f;
    Plan.Stalk.Flower = FormulateUmbelFlower(0.0026f, 0x9EB06Au, 0xA6B470u, 0x9AAC62u, 5u);
    Plan.Stalk.BudShare = 0.35f;
    Plan.Stalks = 1u; Plan.Terminal = true;
    Plan.Root = { .TapLength = 0.18f, .TapSpread = 0.50f, .TapTip = 0.10f, .LateralCount = 10u, .LateralLength = 0.13f, .LateralRadius = 0.045f, .LateralDip = 0.55f, .BranchCount = 3u, .Pigment = DecodePigment(0xB09878u), .TipPigment = DecodePigment(0xD2BC9Cu) };
    Contiguous::GrowRosettePlant(Skin, Settings, Plan, Random);
}

void GrowLeek(ContiguousSurface& Skin, const GrowthSettings& Settings, GrowthRandom Random)
{
    TussockPlan Plan {};
    // A fan of broad blades rolled shut, pale where the sheath clasps
    Plan.CrownRadius = 0.030f; Plan.CrownHeight = 0.012f; Plan.Blades = 9u; Plan.InnerAngle = 0.42f; Plan.OuterAngle = 0.72f; Plan.DeadShare = 0.0f;
    Plan.Blade = FormulateCropBlade(0.46f, 0.042f, 2.35f, 0.25f, 0xD8D2A6u, 0x8CA662u, 0x9AB06Au); // [rad] - Folded nearly shut over the white shank
    Plan.Blade.VeinSpacing = 0.006f; Plan.Blade.FootUntil = 0.30f; Plan.Blade.Rows = 40u; Plan.Blade.Columns = 12u;
    Plan.Culms = 1u; Plan.Culm = Contiguous::FormulateTwig(0.90f, 0.0080f, 0.0050f, 0xDAD4A8u, 0xB4BC84u, 34u, 10u, 0.08f, 0.10f); Plan.CulmLeaves = 0u;
    Plan.Head = HeadCategory::Umbel; Plan.HeadLength = 0.0f; Plan.HeadBranches = 0u; Plan.HeadBranchLength = 0.055f; Plan.HeadFlowers = 90u; Plan.PedicelSpread = 0.28f; Plan.HeadAngle = 1.30f;
    Plan.Flower = FormulateAlliumFlower(0.0060f, 0xE4DCECu, 0xC8B8E2u, 0xBCA8D6u); Plan.BudShare = 0.15f;
    Plan.Root = Contiguous::FormulateGrassRoot(0.38f, 26u);
    Contiguous::GrowTussock(Skin, Settings, Plan, Random);
}

void GrowCelery(ContiguousSurface& Skin, const GrowthSettings& Settings, GrowthRandom Random)
{
    TussockPlan Plan {};
    // Thick pale petioles that open into divided leaves
    Plan.CrownRadius = 0.032f; Plan.CrownHeight = 0.014f; Plan.Blades = 18u; Plan.InnerAngle = 0.10f; Plan.OuterAngle = 0.95f; Plan.DeadShare = 0.10f;
    Plan.Feathered.Leaf = { .Length = 0.042f, .Width = 0.020f, .Thickness = 0.0008f, .FootWidth = 0.55f, .WidestPosition = 0.55f, .TipPower = 2.2f, .TipExponent = 0.6f, .Fold = 0.30f, .Undulation = 0.10f, .Rows = 7u, .Columns = 7u, .FootPigment = DecodePigment(0x8EA86Cu), .Pigment = DecodePigment(0x6E9450u), .TipPigment = DecodePigment(0x7E9C5Eu) };
    Plan.Feathered.Leaflets = 3u; Plan.Feathered.RachisLength = 0.20f; Plan.Feathered.RachisRadius = 0.0038f; Plan.Feathered.PerSite = 2u; Plan.Feathered.Sites = 5u; Plan.Feathered.Angle = 0.85f;
    Plan.Feathered.Leaf.FootPigment = DecodePigment(0xD2D2A2u); // [0-1] - The petiole is pale to its tip
    Plan.Culms = 6u; Plan.Culm = Contiguous::FormulateTwig(0.55f, 0.0035f, 0.0022f, 0xD6D0A0u, 0xB2B87Cu, 28u, 9u, 0.15f, 0.12f); Plan.CulmLeaves = 0u;
    Plan.Head = HeadCategory::Umbel; Plan.HeadLength = 0.0f; Plan.HeadBranches = 0u; Plan.HeadBranchLength = 0.030f; Plan.HeadFlowers = 30u; Plan.PedicelSpread = 0.22f; Plan.HeadAngle = 1.20f;
    Plan.Flower = FormulateUmbelFlower(0.0026f, 0xE4E2C4u, 0xE8E4C8u, 0xD8D4B2u, 5u); Plan.BudShare = 0.30f;
    Plan.Root = Contiguous::FormulateFibrousRoot(0.30f, 16u, 0xA88E68u, 0xC8AC80u); Plan.Root.TapLength = 0.16f;
    Contiguous::GrowTussock(Skin, Settings, Plan, Random);
}

} // namespace

//------------------------------------------------------------------------------------------------------------------------
//                                                   PUBLIC FUNCTIONS
//------------------------------------------------------------------------------------------------------------------------

std::span<const Contiguous::ContiguousGrowthRule> EnumeratePotherbRules() noexcept
{
    static constexpr std::array<Contiguous::ContiguousGrowthRule, 7u> Rules
    {{
        { "lettuce", GrowLettuce },
        { "cabbage", GrowCabbage },
        { "kale",    GrowKale    },
        { "chard",   GrowChard   },
        { "spinach", GrowSpinach },
        { "leek",    GrowLeek    },
        { "celery",  GrowCelery  },
    }};
    return Rules;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                       CATALOGUE
//------------------------------------------------------------------------------------------------------------------------

std::span<const VegetableEntry> EnumeratePotherbs() noexcept
{
    static constexpr std::array<VegetableEntry, 7u> Entries
    {{
        { "lettuce", "Garden lettuce", "Lactuca sativa", "Asteraceae", "Leaf and stem crops", "Egypt to the eastern Mediterranean; a cool-season leaf crop",
          "Loose rosette of crumpled pale-hearted leaves; a tall raceme of small daisy heads when it bolts." },
        { "cabbage", "Cabbage", "Brassica oleracea var. capitata", "Brassicaceae", "Leaf and stem crops", "Atlantic coasts of Europe; grown worldwide in the cool season",
          "Thick leaves that cup inward and shut over a pale heart; bolts into a tall raceme of four-petal yellow flowers." },
        { "kale", "Kale", "Brassica oleracea var. sabellica", "Brassicaceae", "Leaf and stem crops", "Eastern Mediterranean; hardiest of the cabbages",
          "Open rosette of deeply curled blue-green leaves held on long stems; the same yellow raceme when it bolts." },
        { "chard", "Swiss chard", "Beta vulgaris subsp. vulgaris", "Amaranthaceae", "Leaf and stem crops", "The Mediterranean; grown for its leaves, not its root",
          "Broad blades on wide crimson midribs that branch from the crown; a tall branching panicle of wind flowers." },
        { "spinach", "Spinach", "Spinacia oleracea", "Amaranthaceae", "Leaf and stem crops", "Persia; a fast cool-season leaf crop",
          "Low rosette of spade-shaped leaves on slender stalks; small green flowers in the leaf axils of the bolted stem." },
        { "leek", "Leek", "Allium ampeloprasum", "Amaryllidaceae", "Leaf and stem crops", "The Mediterranean; blanched in the field for its white shank",
          "A fan of broad blades rolled shut, pale where the sheath clasps; a tall globe of lilac star flowers." },
        { "celery", "Celery", "Apium graveolens", "Apiaceae", "Leaf and stem crops", "Marshes of Europe and Asia; blanched for its thick petioles",
          "Thick pale petioles that open into divided leaves; the whole plant rises from one shallow crown." },
    }};
    return Entries;
}

} // namespace Frontier::GeometrySpace::VegetableFlora
