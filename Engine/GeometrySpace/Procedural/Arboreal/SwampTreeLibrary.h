/*============================================================================================================================================
                                                             SWAMPTREELIBRARY.H
============================================================================================================================================*/
// 🧩 Initial wetland species: cypress, tupelo, mangrove, live oak, willow, red maple, strangler fig and a standing dead snag

#pragma once

//------------------------------------------------------------------------------------------------------------------------
//                                                        INCLUDES
//------------------------------------------------------------------------------------------------------------------------

#include "Engine/GeometrySpace/Procedural/Arboreal/TreeSpeciesRegistry.h"

namespace Frontier::GeometrySpace::Arboreal
{

//------------------------------------------------------------------------------------------------------------------------
//                                                    PUBLIC FUNCTIONS
//------------------------------------------------------------------------------------------------------------------------

[[nodiscard]] TreeSpecies FormulateBaldCypress();     // Taxodium distichum  - fluted buttress, knees, flat feathery crown
[[nodiscard]] TreeSpecies FormulateWaterTupelo();     // Nyssa aquatica      - bottle-shaped foot, straight bole, broad leaves
[[nodiscard]] TreeSpecies FormulateRedMangrove();     // Rhizophora mangle   - stilt roots, droppers, leaf rosettes
[[nodiscard]] TreeSpecies FormulateSwampLiveOak();    // Quercus virginiana  - short bole, massive sprawling boughs
[[nodiscard]] TreeSpecies FormulateBlackWillow();     // Salix nigra         - leaning stems, hanging whips, narrow leaves
[[nodiscard]] TreeSpecies FormulateSwampRedMaple();   // Acer rubrum         - opposite branching, lobed leaves turning scarlet
[[nodiscard]] TreeSpecies FormulateStranglerFig();    // Ficus aurea         - fused root lattice, aerial pillars, dense crown
[[nodiscard]] TreeSpecies FormulateCypressSnag();     // Taxodium distichum  - dead, hollow, shedding its bark

void RegisterSwampTreeLibrary(TreeSpeciesRegistry& Registry);

} // namespace Frontier::GeometrySpace::Arboreal
