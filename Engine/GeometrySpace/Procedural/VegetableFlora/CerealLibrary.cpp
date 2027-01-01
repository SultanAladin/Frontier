/*============================================================================================================================================
                                                              CEREALLIBRARY.CPP
============================================================================================================================================*/
// 🧩 Growth rules, one closed skin each: the seed crops of the kitchen garden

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
using Contiguous::ShrubPlan;
using Contiguous::TissueCategory;
using Contiguous::TussockPlan;

//------------------------------------------------------------------------------------------------------------------------
//                                                     GROWTH RULES
//------------------------------------------------------------------------------------------------------------------------

namespace
{

void GrowWheat(ContiguousSurface& Skin, const GrowthSettings& Settings, GrowthRandom Random)
{
    TussockPlan Plan {};
    Plan.CrownRadius = 0.055f; Plan.CrownHeight = 0.018f; Plan.Blades = 320u; Plan.InnerAngle = 0.06f; Plan.OuterAngle = 0.82f; Plan.DeadShare = 0.16f;
    Plan.Blade = FormulateCropBlade(0.30f, 0.0062f, 0.35f, 0.95f, 0x94A462u, 0x7E9450u, 0x98A45Cu);
    Plan.Culms = 26u; Plan.Culm = Contiguous::FormulateTwig(0.95f, 0.0022f, 0.0012f, 0xB8A468u, 0xCDB874u, 24u, 6u, 0.18f, 0.05f); Plan.CulmLeaves = 3u;
    Plan.Head = HeadCategory::Brush; Plan.HeadLength = 0.130f; Plan.HeadBranches = 22u; Plan.HeadBranchLength = 0.0f; Plan.HeadAngle = 0.34f; Plan.Spikelets = 1u;
    Plan.Spikelet = FormulateEarSpikelet(0.0095f, 0.0014f, 1u, 0.062f, 0xC9A65Cu, 0xDCC48Eu); Plan.BudShare = 0.10f;
    Plan.Root = Contiguous::FormulateGrassRoot(0.55f, 34u);
    Contiguous::GrowTussock(Skin, Settings, Plan, Random);
}

void GrowBarley(ContiguousSurface& Skin, const GrowthSettings& Settings, GrowthRandom Random)
{
    TussockPlan Plan {};
    Plan.CrownRadius = 0.052f; Plan.CrownHeight = 0.017f; Plan.Blades = 300u; Plan.InnerAngle = 0.06f; Plan.OuterAngle = 0.78f; Plan.DeadShare = 0.14f;
    Plan.Blade = FormulateCropBlade(0.26f, 0.0058f, 0.42f, 0.85f, 0x8C9C58u, 0x769048u, 0x90A054u);
    Plan.Culms = 24u; Plan.Culm = Contiguous::FormulateTwig(0.85f, 0.0020f, 0.0011f, 0xB4A262u, 0xC8B470u, 22u, 6u, 0.16f, 0.05f); Plan.CulmLeaves = 3u;
    Plan.Head = HeadCategory::Brush; Plan.HeadLength = 0.085f; Plan.HeadBranches = 26u; Plan.HeadBranchLength = 0.0f; Plan.HeadAngle = 0.40f; Plan.Spikelets = 1u;
    // Three long awns stand out of every triple spikelet
    Plan.Spikelet = FormulateEarSpikelet(0.0090f, 0.0013f, 3u, 0.100f, 0xC0A45Cu, 0xD8C48Cu); Plan.BudShare = 0.10f;
    Plan.Root = Contiguous::FormulateGrassRoot(0.52f, 32u);
    Contiguous::GrowTussock(Skin, Settings, Plan, Random);
}

void GrowRye(ContiguousSurface& Skin, const GrowthSettings& Settings, GrowthRandom Random)
{
    TussockPlan Plan {};
    Plan.CrownRadius = 0.060f; Plan.CrownHeight = 0.019f; Plan.Blades = 280u; Plan.InnerAngle = 0.05f; Plan.OuterAngle = 0.75f; Plan.DeadShare = 0.15f;
    Plan.Blade = FormulateCropBlade(0.38f, 0.0072f, 0.30f, 0.90f, 0x8CA482u, 0x74946Eu, 0x88A078u);
    Plan.Culms = 20u; Plan.Culm = Contiguous::FormulateTwig(1.35f, 0.0026f, 0.0014f, 0xA8B088u, 0xBDBE8Eu, 30u, 7u, 0.22f, 0.04f); Plan.CulmLeaves = 3u;
    Plan.Head = HeadCategory::Brush; Plan.HeadLength = 0.110f; Plan.HeadBranches = 28u; Plan.HeadBranchLength = 0.0f; Plan.HeadAngle = 0.38f; Plan.Spikelets = 1u;
    Plan.Spikelet = FormulateEarSpikelet(0.0105f, 0.0015f, 3u, 0.048f, 0xB0A060u, 0xC8B47Eu); Plan.BudShare = 0.10f;
    Plan.Root = Contiguous::FormulateGrassRoot(0.85f, 36u);
    Contiguous::GrowTussock(Skin, Settings, Plan, Random);
}

void GrowOat(ContiguousSurface& Skin, const GrowthSettings& Settings, GrowthRandom Random)
{
    TussockPlan Plan {};
    Plan.CrownRadius = 0.052f; Plan.CrownHeight = 0.017f; Plan.Blades = 280u; Plan.InnerAngle = 0.06f; Plan.OuterAngle = 0.86f; Plan.DeadShare = 0.18f;
    Plan.Blade = FormulateCropBlade(0.32f, 0.0080f, 0.55f, 1.15f, 0x9AA472u, 0x829458u, 0x96A462u);
    Plan.Culms = 22u; Plan.Culm = Contiguous::FormulateTwig(0.90f, 0.0022f, 0.0012f, 0xB4AC78u, 0xC4B884u, 24u, 6u, 0.20f, 0.05f); Plan.CulmLeaves = 3u;
    // Open panicle of hanging spikelets
    Plan.Head = HeadCategory::Panicle; Plan.HeadLength = 0.240f; Plan.HeadBranches = 12u; Plan.HeadBranchLength = 0.140f; Plan.HeadAngle = 0.75f; Plan.Spikelets = 3u;
    Plan.Spikelet = FormulateEarSpikelet(0.0105f, 0.0017f, 1u, 0.028f, 0xD0BC84u, 0xC0AC74u); Plan.Spikelet.AwnSpread = 0.30f; Plan.BudShare = 0.10f;
    Plan.Root = Contiguous::FormulateGrassRoot(0.55f, 32u);
    Contiguous::GrowTussock(Skin, Settings, Plan, Random);
}

void GrowRice(ContiguousSurface& Skin, const GrowthSettings& Settings, GrowthRandom Random)
{
    TussockPlan Plan {};
    Plan.CrownRadius = 0.070f; Plan.CrownHeight = 0.022f; Plan.Blades = 420u; Plan.InnerAngle = 0.05f; Plan.OuterAngle = 0.95f; Plan.DeadShare = 0.12f;
    Plan.Blade = FormulateCropBlade(0.50f, 0.0088f, 0.50f, 1.60f, 0x7C9450u, 0x648440u, 0x7A8E4Eu);
    Plan.Culms = 26u; Plan.Culm = Contiguous::FormulateTwig(0.85f, 0.0024f, 0.0013f, 0x9AA470u, 0xAEB47Cu, 22u, 6u, 0.16f, 0.04f); Plan.CulmLeaves = 4u;
    Plan.Head = HeadCategory::Panicle; Plan.HeadLength = 0.200f; Plan.HeadBranches = 11u; Plan.HeadBranchLength = 0.110f; Plan.HeadAngle = 0.62f; Plan.Spikelets = 6u;
    Plan.Spikelet = FormulateEarSpikelet(0.0092f, 0.0019f, 1u, 0.016f, 0xD2B478u, 0xC0A468u); Plan.BudShare = 0.12f;
    Plan.Root = Contiguous::FormulateGrassRoot(0.48f, 34u); Plan.Root.LateralDip = 1.05f;
    Contiguous::GrowTussock(Skin, Settings, Plan, Random);
}

void GrowMaize(ContiguousSurface& Skin, const GrowthSettings& Settings, GrowthRandom Random)
{
    ShrubPlan Plan {};
    Plan.Stems = 1u; Plan.StandRadius = 0.008f; Plan.Splay = 0.06f;
    Plan.Tiers = { { Contiguous::FormulateTwig(1.90f, 0.026f, 0.016f, 0x92A45Eu, 0xA8B268u, 46u, 12u, 0.10f, 0.05f, 0.04f), 0u } };
    Plan.Tiers[0].Axis.Ringing = 0.16f; Plan.Tiers[0].Axis.RingSpacing = 0.16f; // [m] - The nodes swell along the stalk
    // Long arching blades that clasp the stalk at their foot
    Plan.Foliage.Leaf = FormulateCropBlade(0.85f, 0.075f, 0.55f, 1.30f, 0x8AA45Au, 0x6E9448u, 0x84A052u);
    Plan.Foliage.Leaf.FootWidth = 1.0f; Plan.Foliage.Leaf.FootPigment = DecodePigment(0x92A45Eu); Plan.Foliage.Leaf.VeinSpacing = 0.0075f;
    Plan.FoliageFrom = 0u; Plan.Foliage.Sites = 12u; Plan.Foliage.PerSite = 1u; Plan.Foliage.Angle = 1.28f; Plan.Foliage.From = 0.10f;
    // The tassel: a plume of narrow papery branches with hanging anthers
    Plan.Flower = Contiguous::FormulateOpenFlower(6u, 0.030f, 0.0042f, 0xC2B074u, 0xCDBC80u, 0xC6B478u, 9u);
    Plan.Flower.Whorls = 2u; Plan.Flower.Opening = 0.55f; Plan.Flower.OpeningStep = 0.20f; Plan.Flower.InnerScale = 0.85f;
    Plan.Flower.Petal.Tissue = TissueCategory::Papery; Plan.Flower.Petal.Fold = 0.55f; Plan.Flower.Petal.Bend = -0.85f;
    Plan.Flower.Stamen.Length = 0.012f; Plan.Flower.Stamen.Radius = 0.0005f; Plan.Flower.Stamen.KnobRadius = 0.0009f; Plan.Flower.Stamen.KnobLength = 0.0024f;
    Plan.Flower.Stamen.KnobPigment = DecodePigment(0xD8B868u);
    Plan.FlowerShare = 1.0f; Plan.Umbel = 20u; Plan.Pedicel = 0.055f; Plan.PedicelRadius = 0.0007f; Plan.PedicelPigment = DecodePigment(0xC2B074u);
    // Ears hug the stalk with rows of kernels and a silk brush
    Plan.Fruit = FormulateMaizeCob(0.190f, 0.038f, 14u, 0xC8B068u, 0xD2A852u, 0xC8A050u, 0xD8C088u);
    Plan.Fruits = 2u; Plan.FruitShare = 0.90f;
    // Husk bracts of folded green paper beside the ears
    Plan.Thorn = { .Length = 0.085f, .Radius = 0.0030f, .Flatness = 0.14f, .Sway = 0.05f, .Droop = 0.55f, .Sides = 4u, .Segments = 3u, .Tissue = TissueCategory::Papery, .FootPigment = DecodePigment(0x9EAE6Au), .TipPigment = DecodePigment(0xAAB472u) };
    Plan.Thorns = 9u; Plan.ThornsPerSite = 2u; Plan.ThornFrom = 0u;
    // Fibrous roots with a few stout braces near the collar
    Plan.Root = Contiguous::FormulateGrassRoot(0.90f, 26u); Plan.Root.LateralRadius = 0.045f; Plan.Root.LateralDip = 0.55f;
    Contiguous::GrowShrub(Skin, Settings, Plan, Random);
}

void GrowSorghum(ContiguousSurface& Skin, const GrowthSettings& Settings, GrowthRandom Random)
{
    TussockPlan Plan {};
    Plan.CrownRadius = 0.050f; Plan.CrownHeight = 0.016f; Plan.Blades = 160u; Plan.InnerAngle = 0.06f; Plan.OuterAngle = 0.88f; Plan.DeadShare = 0.14f;
    Plan.Blade = FormulateCropBlade(0.55f, 0.048f, 0.50f, 1.10f, 0x8CA45Eu, 0x749250u, 0x86A058u); Plan.Blade.FootWidth = 1.0f;
    Plan.Culms = 9u; Plan.Culm = Contiguous::FormulateTwig(1.45f, 0.0080f, 0.0042f, 0xA8B06Cu, 0xBCB878u, 34u, 9u, 0.12f, 0.04f); Plan.CulmLeaves = 5u;
    Plan.Head = HeadCategory::Panicle; Plan.HeadLength = 0.220f; Plan.HeadBranches = 14u; Plan.HeadBranchLength = 0.075f; Plan.HeadAngle = 0.55f; Plan.Spikelets = 6u;
    Plan.Spikelet = FormulateEarSpikelet(0.0060f, 0.0021f, 1u, 0.009f, 0xB87C54u, 0xA86848u); Plan.BudShare = 0.10f;
    Plan.Root = Contiguous::FormulateGrassRoot(0.95f, 34u);
    Contiguous::GrowTussock(Skin, Settings, Plan, Random);
}

void GrowPearlMillet(ContiguousSurface& Skin, const GrowthSettings& Settings, GrowthRandom Random)
{
    TussockPlan Plan {};
    Plan.CrownRadius = 0.055f; Plan.CrownHeight = 0.017f; Plan.Blades = 220u; Plan.InnerAngle = 0.05f; Plan.OuterAngle = 0.86f; Plan.DeadShare = 0.16f;
    Plan.Blade = FormulateCropBlade(0.55f, 0.030f, 0.60f, 1.05f, 0x92A260u, 0x7A9250u, 0x8EA058u);
    Plan.Culms = 14u; Plan.Culm = Contiguous::FormulateTwig(1.60f, 0.0060f, 0.0034f, 0xB0A878u, 0xC2B484u, 36u, 8u, 0.14f, 0.04f); Plan.CulmLeaves = 5u;
    // Cylindrical brush that bristles with fine hairs
    Plan.Head = HeadCategory::Brush; Plan.HeadLength = 0.220f; Plan.HeadBranches = 80u; Plan.HeadBranchLength = 0.0f; Plan.HeadAngle = 0.55f; Plan.Spikelets = 1u;
    Plan.Spikelet = FormulateEarSpikelet(0.0055f, 0.0016f, 1u, 0.006f, 0xB8A46Cu, 0xC8B484u); Plan.Spikelet.Plumes = 24u; Plan.Spikelet.PlumeLength = 0.0075f; Plan.Spikelet.AwnPigment = DecodePigment(0xD8C8A4u); Plan.BudShare = 0.10f;
    Plan.Root = Contiguous::FormulateGrassRoot(1.05f, 36u);
    Contiguous::GrowTussock(Skin, Settings, Plan, Random);
}

void GrowSunflower(ContiguousSurface& Skin, const GrowthSettings& Settings, GrowthRandom Random)
{
    ShrubPlan Plan {};
    Plan.Stems = 1u; Plan.StandRadius = 0.010f; Plan.Splay = 0.08f;
    Plan.Tiers = { { Contiguous::FormulateTwig(1.70f, 0.017f, 0.012f, 0x86A05Eu, 0x9AA868u, 40u, 12u, 0.10f, 0.05f), 0u } };
    // Rough cordate leaves on long petioles
    Plan.Foliage.Leaf = FormulateGourdLeaf(0.520f, 0.400f, 0x8AA45Eu, 0x5E8A42u, 0x6E9448u);
    Plan.Foliage.Leaf.FootWidth = 0.55f; Plan.Foliage.Leaf.Ribbing = 0.0035f;
    Plan.Foliage.Leaf.SpeckShare = 0.08f; Plan.Foliage.Leaf.SpeckSize = 0.005f; Plan.Foliage.Leaf.Undulation = 0.04f; Plan.Foliage.Leaf.Waves = 4.0f;
    Plan.FoliageFrom = 0u; Plan.Foliage.Sites = 12u; Plan.Foliage.PerSite = 1u; Plan.Foliage.Angle = 1.22f; Plan.Foliage.From = 0.10f;
    // One great head of golden rays round a domed disc of tube florets
    Plan.Flower = FormulateSunflowerHead(0.115f, 0.036f, 0.052f, 0xE0B838u, 0xEFCF3Cu, 0xE8C43Cu, 0x7A4A26u);
    Plan.FlowerShare = 1.0f; Plan.Umbel = 1u; Plan.Pedicel = 0.010f; Plan.PedicelRadius = 0.0028f; Plan.PedicelPigment = DecodePigment(0x86A05Eu);
    // Seeds are the florets themselves; a few ripe heads nod
    Plan.FruitShare = 0.0f;
    Plan.Root = Contiguous::FormulateFibrousRoot(0.70f, 18u, 0x8A6C48u, 0xB89A70u); Plan.Root.TapLength = 0.55f; Plan.Root.LateralRadius = 0.030f;
    Contiguous::GrowShrub(Skin, Settings, Plan, Random);
}

} // namespace

//------------------------------------------------------------------------------------------------------------------------
//                                                   PUBLIC FUNCTIONS
//------------------------------------------------------------------------------------------------------------------------

std::span<const Contiguous::ContiguousGrowthRule> EnumerateCerealRules() noexcept
{
    static constexpr std::array<Contiguous::ContiguousGrowthRule, 9u> Rules
    {{
        { "wheat",         GrowWheat         },
        { "barley",        GrowBarley        },
        { "rye",           GrowRye           },
        { "oat",           GrowOat           },
        { "rice",          GrowRice          },
        { "maize",         GrowMaize         },
        { "sorghum",       GrowSorghum       },
        { "pearl_millet",  GrowPearlMillet   },
        { "sunflower",     GrowSunflower     },
    }};
    return Rules;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                       CATALOGUE
//------------------------------------------------------------------------------------------------------------------------

std::span<const VegetableEntry> EnumerateCerealCrops() noexcept
{
    static constexpr std::array<VegetableEntry, 9u> Entries
    {{
        { "wheat", "Bread wheat", "Triticum aestivum", "Poaceae", "Seed crops", "Fertile Crescent; grown worldwide in the cool season",
          "Flat blue-green blades sheathing the culm; a two-ranked golden ear whose long awns stand beyond the glumes." },
        { "barley", "Barley", "Hordeum vulgare", "Poaceae", "Seed crops", "Western Asia and northeast Africa; the hardiest of the cereals",
          "Erect culms that nod only at harvest; every spikelet carries three thread-fine awns as long as the ear itself." },
        { "rye", "Rye", "Secale cereale", "Poaceae", "Seed crops", "Southwestern Asia; grown to the northern edge of cultivation",
          "Tall grey-green straw; a slender head that bristles with short awns and holds itself upright." },
        { "oat", "Oat", "Avena sativa", "Poaceae", "Seed crops", "Fertile Crescent; a cool-season crop of damp ground",
          "An open, spreading panicle of pale spikelets that hang two by two on fine twisted stalks." },
        { "rice", "Rice", "Oryza sativa", "Poaceae", "Seed crops", "Southern China; grown flooded in the tropics and subtropics",
          "Long drooping blades in airy clumps; a nodding panicle of golden husks that carry the grain." },
        { "maize", "Maize", "Zea mays", "Poaceae", "Seed crops", "Mesoamerica; the tallest of the kitchen cereals",
          "A single stout stalk with clasping arching blades, a tassel of papery branches on top and ears of kernel rows hugged by husks." },
        { "sorghum", "Sorghum", "Sorghum bicolor", "Poaceae", "Seed crops", "Northeast Africa; the drought crop of the dry tropics",
          "Broad maize-like blades on few, tall culms; a dense red-brown panicle of round grain." },
        { "pearl_millet", "Pearl millet", "Cenchrus americanus", "Poaceae", "Seed crops", "The Sahel; grown where the rain lasts barely a season",
          "Slender tall culms crowned by a grey cylindrical brush that bristles with fine hairs." },
        { "sunflower", "Sunflower", "Helianthus annuus", "Asteraceae", "Seed crops", "North America; a summer crop of open ground",
          "Rough cordate leaves on a stiff stalk; one great head of golden rays round a domed disc of tube florets." },
    }};
    return Entries;
}

} // namespace Frontier::GeometrySpace::VegetableFlora
