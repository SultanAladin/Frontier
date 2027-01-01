/*============================================================================================================================================
                                                         VEGETABLEFORMULATION.CPP
============================================================================================================================================*/
// 🧩 The crop organs as plain numbers, built on the shared growth organs of the dryland flora

//------------------------------------------------------------------------------------------------------------------------
//                                                      INCLUDES
//------------------------------------------------------------------------------------------------------------------------

#include "Engine/GeometrySpace/Procedural/VegetableFlora/VegetableFormulation.h"

#include <algorithm>

namespace Frontier::GeometrySpace::VegetableFlora
{

using Contiguous::DecodePigment;

//------------------------------------------------------------------------------------------------------------------------
//                                                   PUBLIC FUNCTIONS
//------------------------------------------------------------------------------------------------------------------------

Contiguous::BladeShape FormulateCropLeaf(float Length, float Width, float FootWidth, float WidestPosition, uint32_t Foot, uint32_t Middle, uint32_t Tip)
{
    Contiguous::BladeShape Leaf = Contiguous::FormulateLeaf(Length, Width, FootWidth, WidestPosition, Foot, Middle, Tip);
    Leaf.Thickness   = std::clamp(Width * 0.06f, 0.0006f, 0.0022f); // [m] - Crop leaves are fleshy
    Leaf.Ribbing     = Width * 0.06f;                               // [m] - Midrib raised below
    Leaf.RibShare    = 0.55f;
    Leaf.RibPigment  = DecodePigment(Foot);
    Leaf.Variation   = 0.14f;
    Leaf.Undulation  = 0.10f;                                       // [-] - A soft crumple along the margin
    Leaf.Waves       = 6.0f;
    return Leaf;
}

Contiguous::BladeShape FormulateCropBlade(float Length, float Width, float Fold, float Bend, uint32_t Foot, uint32_t Middle, uint32_t Tip)
{
    Contiguous::BladeShape Blade = Contiguous::FormulateGrassBlade(Length, Width, Fold, Bend, Foot, Middle, Tip);
    Blade.Thickness    = Width * 0.07f;    // [m] - Fleshy monocot blade
    Blade.VeinSpacing  = Width * 0.22f;    // [m] - Parallel veins stand out on the cereals
    Blade.Variation    = 0.14f;
    return Blade;
}

Contiguous::BladeShape FormulateGourdLeaf(float Length, float Width, uint32_t Foot, uint32_t Middle, uint32_t Tip)
{
    Contiguous::BladeShape Leaf = Contiguous::FormulateLeaf(Length, Width, 0.85f, 0.30f, Foot, Middle, Tip);
    Leaf.Thickness   = std::clamp(Width * 0.045f, 0.0006f, 0.0016f);
    Leaf.TipPower    = 2.2f;
    Leaf.TipExponent = 0.6f;
    Leaf.Lobing      = 0.22f;             // [-] - Five shallow lobes
    Leaf.LobeCount   = 5.0f;
    Leaf.Undulation  = 0.16f;
    Leaf.Waves       = 5.0f;
    Leaf.ToothCount  = 10u;              // [cnt] - Rough marginal teeth
    Leaf.Tooth       = { .Length = Width * 0.045f, .Radius = 0.0004f, .Sides = 3u, .Segments = 2u, .Tissue = Contiguous::TissueCategory::Lamina, .FootPigment = DecodePigment(Middle), .TipPigment = DecodePigment(Tip) };
    Leaf.SpeckShare  = 0.10f;            // [0-1] - Rough, pale-blotched surface
    Leaf.SpeckSize   = Width * 0.030f;
    Leaf.RibShare    = 0.34f;            // [-] - Palmate veins reach into every lobe
    Leaf.RibPigment  = DecodePigment(Middle);
    Leaf.Variation   = 0.16f;
    return Leaf;
}

Contiguous::FlowerShape FormulateBrassicaFlower(float Length, float Width, uint32_t Foot, uint32_t Middle, uint32_t Tip)
{
    Contiguous::FlowerShape Flower = Contiguous::FormulateOpenFlower(4u, Length, Width, Foot, Middle, Tip, 6u);
    Flower.Opening           = 1.30f;
    Flower.Petal.WidestPosition = 0.70f;
    Flower.Petal.Fold        = 0.10f;
    Flower.Petal.Undulation  = 0.04f;
    Flower.StyleLength       = Length * 0.35f;
    return Flower;
}

Contiguous::FlowerShape FormulateUmbelFlower(float Length, uint32_t Foot, uint32_t Middle, uint32_t Tip, uint32_t Stamens)
{
    Contiguous::FlowerShape Flower = Contiguous::FormulateOpenFlower(5u, Length, Length * 0.62f, Foot, Middle, Tip, Stamens);
    Flower.Petal.TipExponent   = 0.55f;
    Flower.Petal.Notch         = 0.18f; // [-] - The notched tips of umbel petals
    Flower.StyleLength         = Length * 0.25f;
    return Flower;
}

Contiguous::FlowerShape FormulateAlliumFlower(float Length, uint32_t Foot, uint32_t Middle, uint32_t Tip)
{
    Contiguous::FlowerShape Flower = Contiguous::FormulateOpenFlower(6u, Length, Length * 0.34f, Foot, Middle, Tip, 6u);
    Flower.Opening               = 0.85f;
    Flower.Petal.FootWidth       = 0.75f;
    Flower.Petal.WidestPosition  = 0.30f;
    Flower.Petal.TipExponent     = 0.6f;
    Flower.StamenSpread          = 0.35f;
    Flower.StyleLength           = Length * 0.15f;
    return Flower;
}

Contiguous::FlowerShape FormulatePapilionaceousFlower(float Length, float Width, uint32_t Standard, uint32_t Wing, uint32_t Keel, bool Boss)
{
    Contiguous::FlowerShape Flower = Contiguous::FormulateOpenFlower(5u, Length, Width, Standard, Wing, Keel, 10u);
    Flower.UpperScale  = 1.25f;          // [-] - Banner stands largest
    Flower.LateralScale = 1.00f;         // [-] - Wings
    Flower.LowerScale  = 0.72f;          // [-] - Keel
    Flower.Opening     = 1.05f;
    Flower.Petal.Bend  = -0.35f;
    Flower.Petal.Fold  = 0.45f;
    Flower.Stamens     = 10u;
    Flower.StamenSpread = 0.30f;
    Flower.Stamen.FootPigment = DecodePigment(0xE8E2B8u);
    Flower.Stamen.TipPigment  = DecodePigment(0xE8E2B8u);
    Flower.StyleLength = Length * 0.35f;
    if (Boss)
    {
        Flower.BossEnabled  = true;
        Flower.BossPigment  = DecodePigment(0x2A1620u);
    }
    return Flower;
}

Contiguous::FruitShape FormulatePod(float Length, float Radius, uint32_t Seeds, uint32_t Foot, uint32_t Middle, uint32_t Tip, float Beak)
{
    Contiguous::FruitShape Pod = Contiguous::FormulateBerry(Length, Radius, Foot, Middle, Tip, Beak);
    Pod.Flatness   = 0.38f;              // [-] - A pod is flattened between the seeds
    Pod.Seeds      = Seeds;              // [cnt] - The peas swell the wall between constrictions
    Pod.SeedRelief = 0.45f;
    Pod.Rows       = 10u;
    Pod.Columns    = 12u;
    return Pod;
}

Contiguous::FruitShape FormulateBerryFruit(float Length, float Radius, uint32_t Foot, uint32_t Middle, uint32_t Tip, float Beak)
{
    Contiguous::FruitShape Berry = Contiguous::FormulateBerry(Length, Radius, Foot, Middle, Tip, Beak);
    Berry.FootRatio = 0.30f;
    Berry.TipRatio  = 0.12f;
    Berry.Rows      = 12u;
    Berry.Columns   = 14u;
    return Berry;
}

Contiguous::FlowerShape FormulateSunflowerHead(float Length, float Width, float Disc, uint32_t Foot, uint32_t Middle, uint32_t Tip, uint32_t Eye)
{
    Contiguous::FlowerShape Flower = Contiguous::FormulateDaisy(34u, 2u, Length, Width, Disc, Foot, Middle, Tip, Eye);
    Flower.DiscHeight   = Disc * 0.55f;  // [m] - The disc domes outward as the florets open
    Flower.FloretLength = Disc * 0.22f;
    Flower.Opening      = 1.35f;
    Flower.Petal.Undulation = 0.08f;
    Flower.ScaleCount   = 22u;           // [cnt] - Green phyllaries behind the rays
    return Flower;
}

Contiguous::FruitShape FormulateMaizeCob(float Length, float Radius, uint32_t Rows, uint32_t Foot, uint32_t Middle, uint32_t Tip, uint32_t Silk)
{
    Contiguous::FruitShape Cob {};
    Cob.Length      = Length;
    Cob.Radius      = Radius;
    Cob.FootRatio   = 0.35f;
    Cob.TipRatio    = 0.30f;
    Cob.Ribs        = Rows;              // [cnt] - Even rows of kernels round the cob
    Cob.RibDepth    = 0.14f;
    Cob.BeakLength  = Length * 0.45f;    // [m] - The styles hang out as a silk brush
    Cob.BeakRadius  = Radius * 0.16f;
    Cob.Rows        = 18u;
    Cob.Columns     = 16u;
    Cob.Tissue      = Contiguous::TissueCategory::Fruit;
    Cob.FootPigment = DecodePigment(Foot);
    Cob.Pigment     = DecodePigment(Middle);
    Cob.TipPigment  = DecodePigment(Tip);
    Cob.BeakPigment = DecodePigment(Silk);
    return Cob;
}

Contiguous::SpikeletShape FormulateEarSpikelet(float Length, float Radius, uint32_t Awns, float AwnLength, uint32_t Glume, uint32_t Awn)
{
    Contiguous::SpikeletShape Spikelet {};
    Spikelet.Length    = Length;
    Spikelet.Radius    = Radius;
    Spikelet.Awns      = Awns;
    Spikelet.AwnLength = AwnLength;
    Spikelet.AwnSpread = 0.18f;
    Spikelet.Pigment   = DecodePigment(Glume);
    Spikelet.AwnPigment = DecodePigment(Awn);
    return Spikelet;
}

} // namespace Frontier::GeometrySpace::VegetableFlora
