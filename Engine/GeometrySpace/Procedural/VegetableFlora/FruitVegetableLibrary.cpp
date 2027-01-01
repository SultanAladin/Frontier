/*============================================================================================================================================
                                                          FRUITVEGETABLELIBRARY.CPP
============================================================================================================================================*/
// 🧩 Growth rules, one closed skin each: the fruit, pod and flower crops of the kitchen garden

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
using Contiguous::LeafSpray;
using Contiguous::RosettePlan;
using Contiguous::RosetteShape;
using Contiguous::ShrubPlan;
using Contiguous::StalkCategory;
using Contiguous::StalkShape;
using Contiguous::TissueCategory;
using Contiguous::TussockPlan;

//------------------------------------------------------------------------------------------------------------------------
//                                                     GROWTH RULES
//------------------------------------------------------------------------------------------------------------------------

namespace
{

void GrowTomato(ContiguousSurface& Skin, const GrowthSettings& Settings, GrowthRandom Random)
{
    ShrubPlan Plan {};
    // A few floppy hairy stems from one rootstock
    Plan.Stems = 3u; Plan.StandRadius = 0.030f; Plan.Splay = 0.62f;
    Plan.Tiers = { { Contiguous::FormulateTwig(0.52f, 0.0085f, 0.0050f, 0x86A05Au, 0x94AA62u, 26u, 8u, 0.45f, 0.30f), 4u, 0.75f, 0.30f, 0.90f, 0.70f } };
    // Hairs all over the young stems
    Plan.Thorn = { .Length = 0.0035f, .Radius = 0.00022f, .Sway = 0.15f, .Sides = 3u, .Segments = 1u, .Tissue = TissueCategory::Wool, .FootPigment = DecodePigment(0xC8C49Au), .TipPigment = DecodePigment(0xD8D2A4u) };
    Plan.Thorns = 26u; Plan.ThornsPerSite = 3u; Plan.ThornFrom = 0u;
    // Divided leaves with a big end leaflet
    Plan.Foliage.Leaf = FormulateCropLeaf(0.055f, 0.028f, 0.45f, 0.55f, 0x7C9A54u, 0x5E8A46u, 0x6E9450u);
    Plan.Foliage.Leaflets = 4u; Plan.Foliage.RachisLength = 0.11f; Plan.Foliage.RachisRadius = 0.0012f; Plan.Foliage.PerSite = 1u; Plan.Foliage.Sites = 6u; Plan.FoliageFrom = 0u; Plan.Foliage.Angle = 0.95f;
    // Yellow star flowers whose anthers form a cone
    Plan.Flower = Contiguous::FormulateOpenFlower(5u, 0.011f, 0.0075f, 0xD8C846u, 0xE8D84Au, 0xE0D048u, 5u);
    Plan.Flower.Opening = 1.35f; Plan.Flower.Petal.FootWidth = 0.30f;
    Plan.Flower.Stamen.Length = 0.008f; Plan.Flower.StamenSpread = 0.28f;
    Plan.Flower.Stamen.FootPigment = DecodePigment(0xD8C846u); Plan.Flower.Stamen.TipPigment = DecodePigment(0xD8C846u);
    Plan.Flower.Stamen.KnobPigment = DecodePigment(0xC09020u);
    Plan.FlowerShare = 0.60f; Plan.Umbel = 4u; Plan.Pedicel = 0.018f; Plan.PedicelRadius = 0.0011f; Plan.PedicelPigment = DecodePigment(0x86A05Au);
    // Glossy red berries in hanging clusters
    Plan.Fruit = FormulateBerryFruit(0.048f, 0.042f, 0x9E3A28u, 0xC83824u, 0xD24A32u);
    Plan.Fruit.BeakPigment = DecodePigment(0x6E8C54u);
    Plan.Fruits = 5u; Plan.FruitShare = 0.55f;
    Plan.Root = { .TapLength = 0.30f, .TapSpread = 0.75f, .TapTip = 0.12f, .LateralCount = 14u, .LateralLength = 0.28f, .LateralRadius = 0.05f, .LateralDip = 0.55f, .BranchCount = 3u, .Pigment = DecodePigment(0xA88E6Au), .TipPigment = DecodePigment(0xC8B088u) };
    Contiguous::GrowShrub(Skin, Settings, Plan, Random);
}

void GrowChilli(ContiguousSurface& Skin, const GrowthSettings& Settings, GrowthRandom Random)
{
    ShrubPlan Plan {};
    Plan.Stems = 2u; Plan.StandRadius = 0.022f; Plan.Splay = 0.55f;
    Plan.Tiers = { { Contiguous::FormulateTwig(0.38f, 0.0060f, 0.0036f, 0x86A05Au, 0x94AA62u, 20u, 7u, 0.30f, 0.25f), 3u, 0.72f, 0.28f, 0.90f, 0.68f } };
    // Smooth lance leaves
    Plan.Foliage.Leaf = FormulateCropLeaf(0.095f, 0.040f, 0.28f, 0.55f, 0x7C9A54u, 0x5E8A46u, 0x6E9450u);
    Plan.FoliageFrom = 0u; Plan.Foliage.Sites = 5u; Plan.Foliage.Angle = 0.95f;
    // Nodding white flowers
    Plan.Flower = Contiguous::FormulateOpenFlower(6u, 0.0085f, 0.0050f, 0xE4E2D4u, 0xE8E6DAu, 0xE0DCCCu, 5u);
    Plan.Flower.Opening = 1.05f;
    Plan.FlowerShare = 0.55f; Plan.Umbel = 1u; Plan.Pedicel = 0.014f; Plan.PedicelRadius = 0.0009f; Plan.PedicelPigment = DecodePigment(0x86A05Au);
    // Pendulous tapered pods that ripen from green to red
    Plan.Fruit = FormulateBerryFruit(0.062f, 0.019f, 0xA03A20u, 0xC03818u, 0xB03014u, 0.008f);
    Plan.Fruit.TipRatio = 0.42f; Plan.Fruit.Curve = 0.18f;
    Plan.Fruits = 3u; Plan.FruitShare = 0.60f;
    Plan.Root = { .TapLength = 0.24f, .TapSpread = 0.65f, .TapTip = 0.12f, .LateralCount = 12u, .LateralLength = 0.20f, .LateralRadius = 0.05f, .LateralDip = 0.55f, .BranchCount = 3u, .Pigment = DecodePigment(0xA88E6Au), .TipPigment = DecodePigment(0xC8B088u) };
    Contiguous::GrowShrub(Skin, Settings, Plan, Random);
}

void GrowAubergine(ContiguousSurface& Skin, const GrowthSettings& Settings, GrowthRandom Random)
{
    ShrubPlan Plan {};
    Plan.Stems = 2u; Plan.StandRadius = 0.028f; Plan.Splay = 0.58f;
    Plan.Tiers = { { Contiguous::FormulateTwig(0.44f, 0.0080f, 0.0048f, 0x7A8C56u, 0x88965Eu, 22u, 8u, 0.35f, 0.25f), 3u, 0.70f, 0.28f, 0.90f, 0.66f } };
    // Big coarse felted leaves
    Plan.Foliage.Leaf = FormulateCropLeaf(0.170f, 0.115f, 0.50f, 0.45f, 0x7A8E5Eu, 0x5C7A48u, 0x6E8C54u);
    Plan.Foliage.Leaf.SpeckShare = 0.20f; Plan.Foliage.Leaf.SpeckSize = 0.008f; Plan.Foliage.Leaf.Undulation = 0.16f; Plan.Foliage.Leaf.Waves = 7.0f;
    Plan.Foliage.Leaf.Lobing = 0.30f; Plan.Foliage.Leaf.LobeCount = 4.0f;
    Plan.FoliageFrom = 0u; Plan.Foliage.Sites = 5u; Plan.Foliage.Angle = 1.0f;
    // Violet flowers with yellow anther cones
    Plan.Flower = Contiguous::FormulateOpenFlower(5u, 0.016f, 0.013f, 0x6A4890u, 0x7A5AA2u, 0x6A4E94u, 5u);
    Plan.Flower.Opening = 1.15f;
    Plan.Flower.Stamen.KnobPigment = DecodePigment(0xD8B03Cu);
    Plan.FlowerShare = 0.55f; Plan.Umbel = 2u; Plan.Pedicel = 0.020f; Plan.PedicelRadius = 0.0013f; Plan.PedicelPigment = DecodePigment(0x7A8C56u);
    // The great glossy fruit, its foot clasped by the green calyx
    Plan.Fruit = FormulateBerryFruit(0.095f, 0.036f, 0x382848u, 0x442C54u, 0x382848u, 0.010f);
    Plan.Fruit.BeakPigment = DecodePigment(0x6E8C54u);
    Plan.Fruit.FootPigment = DecodePigment(0x6E8C54u); // [-] - The calyx keeps its green over the fruit foot
    Plan.Fruits = 2u; Plan.FruitShare = 0.55f;
    Plan.Root = { .TapLength = 0.28f, .TapSpread = 0.70f, .TapTip = 0.12f, .LateralCount = 13u, .LateralLength = 0.24f, .LateralRadius = 0.05f, .LateralDip = 0.55f, .BranchCount = 3u, .Pigment = DecodePigment(0xA88E6Au), .TipPigment = DecodePigment(0xC8B088u) };
    Contiguous::GrowShrub(Skin, Settings, Plan, Random);
}

void GrowCucumber(ContiguousSurface& Skin, const GrowthSettings& Settings, GrowthRandom Random)
{
    ShrubPlan Plan {};
    // Creeping bristly stems that keep to the soil
    Plan.Stems = 7u; Plan.StandRadius = 0.040f; Plan.Splay = 1.15f; Plan.Ground = 1.0f;
    Plan.Tiers = { { Contiguous::FormulateTwig(0.55f, 0.0045f, 0.0028f, 0x86A05Au, 0x92A860u, 28u, 7u, 0.55f, 0.55f), 2u, 0.80f, 0.25f, 0.90f, 0.70f } };
    // Tendrils coil from every site
    Plan.Thorn = { .Length = 0.075f, .Radius = 0.00035f, .Hook = 2.30f, .HookOnset = 0.35f, .Sway = 0.10f, .Sides = 3u, .Segments = 4u, .Tissue = TissueCategory::Lamina, .FootPigment = DecodePigment(0x86A05Au), .TipPigment = DecodePigment(0x92A860u) };
    Plan.Thorns = 10u; Plan.ThornsPerSite = 1u; Plan.ThornFrom = 0u;
    Plan.Foliage.Leaf = FormulateGourdLeaf(0.180f, 0.150f, 0x86A05Eu, 0x6A8E4Cu, 0x7A9C56u);
    Plan.Foliage.Leaf.Undulation = 0.05f; Plan.Foliage.Leaf.SpeckShare = 0.12f; Plan.Foliage.Leaf.SpeckSize = 0.005f;
    Plan.FoliageFrom = 0u; Plan.Foliage.Sites = 6u; Plan.Foliage.Angle = 1.28f;
    // Golden bells at the leaf axils
    Plan.Flower = Contiguous::FormulateBell(0.028f, 0.020f, 0xE8C43Cu, 0xEFC838u, 0xE0B836u);
    Plan.FlowerShare = 0.55f; Plan.Umbel = 1u; Plan.Pedicel = 0.010f; Plan.PedicelRadius = 0.0010f; Plan.PedicelPigment = DecodePigment(0x86A05Au);
    // Warty green fruit that hangs under the stem
    Plan.Fruit = FormulateBerryFruit(0.190f, 0.024f, 0x38702Cu, 0x3E7A2Eu, 0x446E30u, 0.006f);
    Plan.Fruit.BeakPigment = DecodePigment(0x5A7A36u);
    Plan.Fruit.Flatness = 0.95f; Plan.Fruit.Curve = 0.22f;
    Plan.Fruit.ThornCount = 46u;
    Plan.Fruit.Thorn = { .Length = 0.0022f, .Radius = 0.00028f, .Sway = 0.10f, .Sides = 3u, .Segments = 1u, .Tissue = TissueCategory::Thorn, .FootPigment = DecodePigment(0x4A6A2Cu), .TipPigment = DecodePigment(0x5A7A36u) };
    Plan.Fruits = 3u; Plan.FruitShare = 0.70f;
    Plan.Root = { .TapLength = 0.24f, .TapSpread = 0.75f, .TapTip = 0.12f, .LateralCount = 14u, .LateralLength = 0.28f, .LateralRadius = 0.04f, .LateralDip = 0.60f, .BranchCount = 3u, .Pigment = DecodePigment(0xA88E6Au), .TipPigment = DecodePigment(0xC8B088u) };
    Contiguous::GrowShrub(Skin, Settings, Plan, Random);
}

void GrowPumpkin(ContiguousSurface& Skin, const GrowthSettings& Settings, GrowthRandom Random)
{
    ShrubPlan Plan {};
    // Great sprawling hairy vines
    Plan.Stems = 5u; Plan.StandRadius = 0.055f; Plan.Splay = 1.20f; Plan.Ground = 1.0f;
    Plan.Tiers = { { Contiguous::FormulateTwig(0.85f, 0.0075f, 0.0045f, 0x8A9E58u, 0x96AA60u, 40u, 9u, 0.60f, 0.50f), 2u, 0.85f, 0.25f, 0.92f, 0.72f } };
    Plan.Thorn = { .Length = 0.0050f, .Radius = 0.00035f, .Sway = 0.15f, .Sides = 3u, .Segments = 1u, .Tissue = TissueCategory::Thorn, .FootPigment = DecodePigment(0xC4BE8Eu), .TipPigment = DecodePigment(0xD2CC9Eu) };
    Plan.Thorns = 20u; Plan.ThornsPerSite = 2u; Plan.ThornFrom = 0u;
    Plan.Foliage.Leaf = FormulateGourdLeaf(0.300f, 0.270f, 0x86A05Eu, 0x688C4Au, 0x789A54u);
    Plan.Foliage.Leaf.Undulation = 0.04f; Plan.Foliage.Leaf.SpeckShare = 0.06f; Plan.Foliage.Leaf.SpeckSize = 0.007f;
    Plan.FoliageFrom = 0u; Plan.Foliage.Sites = 5u; Plan.Foliage.Angle = 1.32f;
    // Great trumpets of golden paper
    Plan.Flower = Contiguous::FormulateBell(0.075f, 0.048f, 0xE8B838u, 0xEFC43Au, 0xE0B036u);
    Plan.FlowerShare = 0.50f; Plan.Umbel = 1u; Plan.Pedicel = 0.030f; Plan.PedicelRadius = 0.0022f; Plan.PedicelPigment = DecodePigment(0x8A9E58u);
    // The fruit: a ribbed globe on a ridged stalk
    Plan.Fruit = FormulateBerryFruit(0.170f, 0.185f, 0xC87828u, 0xD08432u, 0xC87828u);
    Plan.Fruit.BeakPigment = DecodePigment(0xB89044u);
    Plan.Fruit.FootRatio = 0.12f; Plan.Fruit.Ribs = 10u; Plan.Fruit.RibDepth = 0.06f;
    Plan.Fruits = 2u; Plan.FruitShare = 0.85f;
    Plan.Root = { .TapLength = 0.30f, .TapSpread = 0.80f, .TapTip = 0.12f, .LateralCount = 15u, .LateralLength = 0.32f, .LateralRadius = 0.045f, .LateralDip = 0.60f, .BranchCount = 3u, .Pigment = DecodePigment(0xA88E6Au), .TipPigment = DecodePigment(0xC8B088u) };
    Contiguous::GrowShrub(Skin, Settings, Plan, Random);
}

void GrowPea(ContiguousSurface& Skin, const GrowthSettings& Settings, GrowthRandom Random)
{
    ShrubPlan Plan {};
    // Weak climbing stems that hold on by tendrils
    Plan.Stems = 8u; Plan.StandRadius = 0.025f; Plan.Splay = 0.85f;
    Plan.Tiers = { { Contiguous::FormulateTwig(0.48f, 0.0032f, 0.0020f, 0x8CA45Eu, 0x9AAC66u, 24u, 7u, 0.45f, 0.35f), 2u, 0.78f, 0.25f, 0.90f, 0.70f } };
    // Tendrils coil from every site
    Plan.Thorn = { .Length = 0.055f, .Radius = 0.00030f, .Hook = 2.40f, .HookOnset = 0.30f, .Sway = 0.10f, .Sides = 3u, .Segments = 4u, .Tissue = TissueCategory::Lamina, .FootPigment = DecodePigment(0x8CA45Eu), .TipPigment = DecodePigment(0x9AAC66u) };
    Plan.Thorns = 12u; Plan.ThornsPerSite = 1u; Plan.ThornFrom = 0u;
    // Pinnate leaves with a big end leaflet
    Plan.Foliage.Leaf = FormulateCropLeaf(0.042f, 0.026f, 0.40f, 0.55f, 0x8CA45Eu, 0x6E9450u, 0x7E9C56u);
    Plan.Foliage.Leaflets = 3u; Plan.Foliage.RachisLength = 0.075f; Plan.Foliage.RachisRadius = 0.0008f; Plan.Foliage.PerSite = 2u; Plan.Foliage.Sites = 5u; Plan.FoliageFrom = 0u; Plan.Foliage.Angle = 0.95f;
    // White standard, pale wings and keel
    Plan.Flower = FormulatePapilionaceousFlower(0.013f, 0.010f, 0xE8E4DCu, 0xE4D8D4u, 0xD8C2C4u, false);
    Plan.FlowerShare = 0.55f; Plan.Umbel = 2u; Plan.Pedicel = 0.014f; Plan.PedicelRadius = 0.0009f; Plan.PedicelPigment = DecodePigment(0x8CA45Eu);
    // Straight pods that fatten over their seeds
    Plan.Fruit = FormulatePod(0.075f, 0.011f, 6u, 0x6E9450u, 0x7AA050u, 0x74A04Cu);
    Plan.Fruits = 3u; Plan.FruitShare = 0.70f;
    Plan.Root = { .TapLength = 0.30f, .TapSpread = 0.60f, .TapTip = 0.14f, .LateralCount = 12u, .LateralLength = 0.22f, .LateralRadius = 0.04f, .LateralDip = 0.60f, .BranchCount = 3u, .Pigment = DecodePigment(0xA88E6Au), .TipPigment = DecodePigment(0xC8B088u) };
    Contiguous::GrowShrub(Skin, Settings, Plan, Random);
}

void GrowBroadBean(ContiguousSurface& Skin, const GrowthSettings& Settings, GrowthRandom Random)
{
    ShrubPlan Plan {};
    // Stiff square stems in a clump
    Plan.Stems = 5u; Plan.StandRadius = 0.030f; Plan.Splay = 0.45f;
    Plan.Tiers = { { Contiguous::FormulateTwig(0.62f, 0.0080f, 0.0050f, 0x86A05Au, 0x94AA62u, 30u, 8u, 0.22f, 0.15f), 2u, 0.70f, 0.30f, 0.90f, 0.72f } };
    // Great unpaired leaflets
    Plan.Foliage.Leaf = FormulateCropLeaf(0.115f, 0.060f, 0.42f, 0.52f, 0x7E9C56u, 0x5E8C48u, 0x6E9450u);
    Plan.FoliageFrom = 0u; Plan.Foliage.Sites = 4u; Plan.Foliage.Angle = 1.0f;
    // White standard with a black boss over dark wings
    Plan.Flower = FormulatePapilionaceousFlower(0.016f, 0.014f, 0xE8E2D8u, 0x6E5252u, 0x5C4244u, true);
    Plan.FlowerShare = 0.50f; Plan.Umbel = 3u; Plan.Pedicel = 0.006f; Plan.PedicelRadius = 0.0012f; Plan.PedicelPigment = DecodePigment(0x86A05Au);
    // Thick fleshy pods that stand up round the stem
    Plan.Fruit = FormulatePod(0.150f, 0.021f, 4u, 0x5A7A3Cu, 0x647C40u, 0x5A7A3Cu, 0.008f);
    Plan.Fruit.Curve = 0.25f;
    Plan.Fruits = 3u; Plan.FruitShare = 0.55f;
    Plan.Root = { .TapLength = 0.32f, .TapSpread = 0.65f, .TapTip = 0.14f, .LateralCount = 12u, .LateralLength = 0.24f, .LateralRadius = 0.045f, .LateralDip = 0.60f, .BranchCount = 3u, .Pigment = DecodePigment(0xA88E6Au), .TipPigment = DecodePigment(0xC8B088u) };
    Contiguous::GrowShrub(Skin, Settings, Plan, Random);
}

void GrowBroccoli(ContiguousSurface& Skin, const GrowthSettings& Settings, GrowthRandom Random)
{
    RosettePlan Plan {};
    // Glabrous, waxy, blue-green leaves that cup like cabbage but stay open
    Plan.Rosette.LeafCount  = 20u;
    Plan.Rosette.Leaf       = FormulateCropLeaf(0.26f, 0.170f, 0.55f, 0.40f, 0x8CA468u, 0x6E9454u, 0x82A060u);
    Plan.Rosette.Leaf.Fold  = 0.65f; Plan.Rosette.Leaf.FoldTip = 0.55f;
    Plan.Rosette.Leaf.SpeckShare = 0.14f; Plan.Rosette.Leaf.SpeckSize = 0.004f; // [0-1] - The waxy bloom
    Plan.Rosette.Leaf.Undulation = 0.16f; Plan.Rosette.Leaf.Waves = 7.0f; Plan.Rosette.Leaf.Lobing = 0.22f; Plan.Rosette.Leaf.LobeCount = 4.0f;
    Plan.Rosette.CoreRadius = 0.030f; Plan.Rosette.CoreHeight = 0.026f;
    Plan.Rosette.InnerAngle = 0.34f; Plan.Rosette.OuterAngle = 1.30f; Plan.Rosette.YoungScale = 0.44f;
    // The head: thick branches crowded with green buds
    Plan.Stalk.Category = StalkCategory::Tiered;
    Plan.Stalk.Axis = Contiguous::FormulateTwig(0.34f, 0.0110f, 0.0070f, 0x8CA468u, 0x96AC70u, 18u, 9u, 0.10f, 0.10f);
    Plan.Stalk.Branches = 9u; Plan.Stalk.BranchLength = 0.075f; Plan.Stalk.BranchAngle = 0.55f; Plan.Stalk.BranchRise = 0.45f;
    Plan.Stalk.Flowers = 18u; Plan.Stalk.FlowerFrom = 0.25f; Plan.Stalk.FlowerAngle = 0.90f;
    Plan.Stalk.Flower = FormulateBrassicaFlower(0.0085f, 0.0062f, 0x8CA45Cu, 0x9AB060u, 0x8CA45Cu);
    Plan.Stalk.BudShare = 0.85f; // [0-1] - The curd is buds before it ever flowers
    Plan.Stalks = 1u; Plan.Terminal = true;
    Plan.Root = { .TapLength = 0.26f, .TapSpread = 0.62f, .TapTip = 0.10f, .LateralCount = 14u, .LateralLength = 0.22f, .LateralRadius = 0.045f, .LateralDip = 0.55f, .BranchCount = 3u, .Pigment = DecodePigment(0xA88E6Au), .TipPigment = DecodePigment(0xC8B088u) };
    Contiguous::GrowRosettePlant(Skin, Settings, Plan, Random);
}

void GrowAsparagus(ContiguousSurface& Skin, const GrowthSettings& Settings, GrowthRandom Random)
{
    TussockPlan Plan {};
    // Thick pale spears and feathery ferns from one crown
    Plan.CrownRadius = 0.048f; Plan.CrownHeight = 0.020f; Plan.Blades = 90u; Plan.InnerAngle = 0.16f; Plan.OuterAngle = 0.95f; Plan.DeadShare = 0.14f;
    Plan.Feathered.Leaf = { .Length = 0.014f, .Width = 0.0016f, .Thickness = 0.0004f, .FootWidth = 0.9f, .WidestPosition = 0.2f, .TipPower = 1.6f, .TipExponent = 0.9f, .Fold = 0.0f, .Rows = 5u, .Columns = 4u, .FootPigment = DecodePigment(0x86A462u), .Pigment = DecodePigment(0x6E9450u), .TipPigment = DecodePigment(0x7E9C5Eu) };
    Plan.Feathered.Leaflets = 6u; Plan.Feathered.RachisLength = 0.34f; Plan.Feathered.RachisRadius = 0.0013f; Plan.Feathered.PerSite = 4u; Plan.Feathered.Sites = 4u; Plan.Feathered.Angle = 0.95f;
    // The spears: thick fleshy columns tipped with tight bracted scales
    Plan.Culms = 12u; Plan.Culm = Contiguous::FormulateTwig(0.30f, 0.0075f, 0.0030f, 0xD2D0A4u, 0x94AA62u, 16u, 9u, 0.10f, 0.35f);
    Plan.Culm.Ringing = 0.35f; Plan.Culm.RingSpacing = 0.020f; // [m] - The bracts ride up the spear
    Plan.CulmLeaves = 0u;
    Plan.Head = HeadCategory::Flower; Plan.FruitShare = 0.0f; Plan.BudShare = 0.0f;
    Plan.Flower = FormulateUmbelFlower(0.0032f, 0xD8DC98u, 0xC2C484u, 0xB2B478u, 6u);
    Plan.Root = { .TapLength = 0.22f, .TapSpread = 1.0f, .TapTip = 0.30f, .LateralCount = 24u, .LateralLength = 0.45f, .LateralRadius = 0.045f, .LateralDip = 1.05f, .BranchCount = 3u, .Pigment = DecodePigment(0xB09068u), .TipPigment = DecodePigment(0xCCAC7Eu) };
    Contiguous::GrowTussock(Skin, Settings, Plan, Random);
}

} // namespace

//------------------------------------------------------------------------------------------------------------------------
//                                                   PUBLIC FUNCTIONS
//------------------------------------------------------------------------------------------------------------------------

std::span<const Contiguous::ContiguousGrowthRule> EnumerateFruitVegetableRules() noexcept
{
    static constexpr std::array<Contiguous::ContiguousGrowthRule, 9u> Rules
    {{
        { "tomato",      GrowTomato      },
        { "chilli",      GrowChilli      },
        { "aubergine",   GrowAubergine   },
        { "cucumber",    GrowCucumber    },
        { "pumpkin",     GrowPumpkin     },
        { "pea",         GrowPea         },
        { "broad_bean",  GrowBroadBean   },
        { "broccoli",    GrowBroccoli    },
        { "asparagus",   GrowAsparagus   },
    }};
    return Rules;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                       CATALOGUE
//------------------------------------------------------------------------------------------------------------------------

std::span<const VegetableEntry> EnumerateFruitVegetables() noexcept
{
    static constexpr std::array<VegetableEntry, 9u> Entries
    {{
        { "tomato", "Tomato", "Solanum lycopersicum", "Solanaceae", "Fruit, pod and flower crops", "The Andes; grown worldwide in the warm season",
          "Floppy hairy stems and divided leaves; yellow star flowers with anthers joined into a cone, then glossy red berries in hanging clusters." },
        { "chilli", "Chilli pepper", "Capsicum annuum", "Solanaceae", "Fruit, pod and flower crops", "Southern Mexico to Bolivia; grown in every warm garden",
          "Smooth lance leaves on a compact bush; nodding white flowers, then pendulous tapered pods that ripen from green to red." },
        { "aubergine", "Aubergine", "Solanum melongena", "Solanaceae", "Fruit, pod and flower crops", "India and China; a crop of long hot summers",
          "Big coarse felted leaves; violet flowers with yellow anther cones and one great glossy fruit clasped by a green calyx." },
        { "cucumber", "Cucumber", "Cucumis sativus", "Cucurbitaceae", "Fruit, pod and flower crops", "The Himalayan foothills; grown worldwide in the warm season",
          "Creeping bristly stems with tendrils and rough five-lobed leaves; golden bells at the axils and warty green fruit." },
        { "pumpkin", "Pumpkin", "Cucurbita pepo", "Cucurbitaceae", "Fruit, pod and flower crops", "North America; grown for its fruit in one long season",
          "Great sprawling hairy vines with rough lobed leaves; trumpets of golden paper and a ribbed globe on a ridged stalk." },
        { "pea", "Garden pea", "Pisum sativum", "Fabaceae", "Fruit, pod and flower crops", "The Mediterranean; a cool-season crop that climbs by tendrils",
          "Weak climbing stems, pinnate leaves ending in coiled tendrils; white standard flowers, then straight pods that fatten over their seeds." },
        { "broad_bean", "Broad bean", "Vicia faba", "Fabaceae", "Fruit, pod and flower crops", "The Mediterranean; grown through winter in mild climates",
          "Stiff square stems with great unpaired leaflets; white standard flowers marked with a black boss, then thick fleshy pods that stand up round the stem." },
        { "broccoli", "Broccoli", "Brassica oleracea var. italica", "Brassicaceae", "Fruit, pod and flower crops", "The eastern Mediterranean; grown for its bud clusters",
          "Glabrous, waxy, blue-green leaves that cup but stay open; thick branches crowded into a green curd of buds before they ever flower." },
        { "asparagus", "Asparagus", "Asparagus officinalis", "Asparagaceae", "Fruit, pod and flower crops", "Seashores of Europe and Asia; a perennial of raised crowns",
          "Thick pale spears tipped with tight bracted scales that open into feathery ferns; the whole plant rises from one spreading crown." },
    }};
    return Entries;
}

} // namespace Frontier::GeometrySpace::VegetableFlora
