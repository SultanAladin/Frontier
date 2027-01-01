/*============================================================================================================================================
                                                          VEGETABLEFORMULATION.H
============================================================================================================================================*/
// 🧩 Recurring organs of the crop species: foliage, brassica and umbel flowers, pods, berries and the ears of the cereals

#pragma once

//------------------------------------------------------------------------------------------------------------------------
//                                                      INCLUDES
//------------------------------------------------------------------------------------------------------------------------

#include "Engine/GeometrySpace/Procedural/DrylandFlora/Contiguous/OrganFormulation.h"

namespace Frontier::GeometrySpace::VegetableFlora
{

//------------------------------------------------------------------------------------------------------------------------
//                                                   PUBLIC FUNCTIONS
//------------------------------------------------------------------------------------------------------------------------

// Broad leaf of the potherbs: net-veined, midrib raised, eaten whole
[[nodiscard]] Contiguous::BladeShape FormulateCropLeaf(float Length, float Width, float FootWidth, float WidestPosition, uint32_t Foot, uint32_t Middle, uint32_t Tip);

// Long parallel-veined blade of the cereals and alliums
[[nodiscard]] Contiguous::BladeShape FormulateCropBlade(float Length, float Width, float Fold, float Bend, uint32_t Foot, uint32_t Middle, uint32_t Tip);

// Broad, rough, five-lobed leaf of the gourd family
[[nodiscard]] Contiguous::BladeShape FormulateGourdLeaf(float Length, float Width, uint32_t Foot, uint32_t Middle, uint32_t Tip);

// Four cross petals and six stamens of the cabbages and their relatives
[[nodiscard]] Contiguous::FlowerShape FormulateBrassicaFlower(float Length, float Width, uint32_t Foot, uint32_t Middle, uint32_t Tip);

// Small five-petal flower of the umbel family, held in flat heads
[[nodiscard]] Contiguous::FlowerShape FormulateUmbelFlower(float Length, uint32_t Foot, uint32_t Middle, uint32_t Tip, uint32_t Stamens = 5u);

// Six-petal star of the onions and leeks
[[nodiscard]] Contiguous::FlowerShape FormulateAlliumFlower(float Length, uint32_t Foot, uint32_t Middle, uint32_t Tip);

// Banner, wings and keel of the pea family; Boss darkens the banner foot
[[nodiscard]] Contiguous::FlowerShape FormulatePapilionaceousFlower(float Length, float Width, uint32_t Standard, uint32_t Wing, uint32_t Keel, bool Boss);

// Flat many-seeded pod of the pea family; the style stays on as a beak
[[nodiscard]] Contiguous::FruitShape FormulatePod(float Length, float Radius, uint32_t Seeds, uint32_t Foot, uint32_t Middle, uint32_t Tip, float Beak = 0.004f);

// Round, glossy berry fruit of the nightshades and gourds
[[nodiscard]] Contiguous::FruitShape FormulateBerryFruit(float Length, float Radius, uint32_t Foot, uint32_t Middle, uint32_t Tip, float Beak = 0.002f);

// Disc of tube florets ringed by ray petals; the disc dome carries the florets
[[nodiscard]] Contiguous::FlowerShape FormulateSunflowerHead(float Length, float Width, float Disc, uint32_t Foot, uint32_t Middle, uint32_t Tip, uint32_t Eye);

// Cob of the maize ear: rows of kernels, husk leaves beside it, styles as a silk beak
[[nodiscard]] Contiguous::FruitShape FormulateMaizeCob(float Length, float Radius, uint32_t Rows, uint32_t Foot, uint32_t Middle, uint32_t Tip, uint32_t Silk);

// Dense two-ranked ear of wheat, barley and rye; awns may stand well beyond the glumes
[[nodiscard]] Contiguous::SpikeletShape FormulateEarSpikelet(float Length, float Radius, uint32_t Awns, float AwnLength, uint32_t Glume, uint32_t Awn);

} // namespace Frontier::GeometrySpace::VegetableFlora
