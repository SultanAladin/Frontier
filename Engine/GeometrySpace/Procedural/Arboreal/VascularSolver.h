/*============================================================================================================================================
                                                              VASCULARSOLVER.H
============================================================================================================================================*/
// 🧩 Pipe-model girth solver: derives every wood radius from the shoots it feeds, then fits the bole to its species girth

#pragma once

//------------------------------------------------------------------------------------------------------------------------
//                                                        INCLUDES
//------------------------------------------------------------------------------------------------------------------------

#include "Engine/GeometrySpace/Procedural/Arboreal/GrowthSite.h"

namespace Frontier::GeometrySpace::Arboreal
{

//------------------------------------------------------------------------------------------------------------------------
//                                                       CONSTANTS
//------------------------------------------------------------------------------------------------------------------------

inline constexpr float LateralRadiusCeiling = 0.78f; // [-] - Widest lateral, relative to its support, that still leaves room for a welded collar

//------------------------------------------------------------------------------------------------------------------------
//                                                    PUBLIC FUNCTIONS
//------------------------------------------------------------------------------------------------------------------------

// Write LimbStation::Radius for every limb of the site. Runs once, after all growth rules.
void SolveLimbRadii(GrowthSite& Site);

} // namespace Frontier::GeometrySpace::Arboreal
