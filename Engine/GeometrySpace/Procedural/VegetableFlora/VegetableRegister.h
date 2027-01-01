/*============================================================================================================================================
                                                           VEGETABLEREGISTER.H
============================================================================================================================================*/
// 🧩 One catalogue of the kitchen-garden crops: the four species libraries and the register that joins them

#pragma once

//------------------------------------------------------------------------------------------------------------------------
//                                                      INCLUDES
//------------------------------------------------------------------------------------------------------------------------

#include "Engine/GeometrySpace/Procedural/DrylandFlora/Contiguous/ContiguousRegister.h"
#include "Engine/GeometrySpace/Procedural/DrylandFlora/Contiguous/ContiguousSurface.h"

#include <span>
#include <string_view>

namespace Frontier::GeometrySpace::VegetableFlora
{

//------------------------------------------------------------------------------------------------------------------------
//                                                       SETTINGS
//------------------------------------------------------------------------------------------------------------------------

using Contiguous::GrowthSettings;

//------------------------------------------------------------------------------------------------------------------------
//                                                      STRUCTURES
//------------------------------------------------------------------------------------------------------------------------

struct VegetableEntry
{
    std::string_view Token          {}; // [-] - Stable programmatic key
    std::string_view VernacularName {}; // [-] - English name
    std::string_view BotanicalName  {}; // [-] - Accepted binomial
    std::string_view Taxon          {}; // [-] - Plant family
    std::string_view Assemblage     {}; // [-] - Heading in the catalogue
    std::string_view Range          {}; // [-] - Region and season in words
    std::string_view Diagnosis      {}; // [-] - Features that tell it from its relatives
};

//------------------------------------------------------------------------------------------------------------------------
//                                                    LIBRARIES
//------------------------------------------------------------------------------------------------------------------------

[[nodiscard]] std::span<const VegetableEntry> EnumerateCerealCrops() noexcept;        // [-] - CerealLibrary.cpp
[[nodiscard]] std::span<const VegetableEntry> EnumeratePotherbs() noexcept;           // [-] - PotherbLibrary.cpp
[[nodiscard]] std::span<const VegetableEntry> EnumerateRootCrops() noexcept;          // [-] - RootcropLibrary.cpp
[[nodiscard]] std::span<const VegetableEntry> EnumerateFruitVegetables() noexcept;    // [-] - FruitVegetableLibrary.cpp

//------------------------------------------------------------------------------------------------------------------------
//                                                 GROWTH RULES
//------------------------------------------------------------------------------------------------------------------------

// One rule per catalogue entry, keyed by the same token. Defined at the foot of each library.
[[nodiscard]] std::span<const Contiguous::ContiguousGrowthRule> EnumerateCerealRules() noexcept;        // [-] - CerealLibrary.cpp
[[nodiscard]] std::span<const Contiguous::ContiguousGrowthRule> EnumeratePotherbRules() noexcept;       // [-] - PotherbLibrary.cpp
[[nodiscard]] std::span<const Contiguous::ContiguousGrowthRule> EnumerateRootcropRules() noexcept;      // [-] - RootcropLibrary.cpp
[[nodiscard]] std::span<const Contiguous::ContiguousGrowthRule> EnumerateFruitVegetableRules() noexcept; // [-] - FruitVegetableLibrary.cpp

//------------------------------------------------------------------------------------------------------------------------
//                                                  PUBLIC FUNCTIONS
//------------------------------------------------------------------------------------------------------------------------

// All species in the order of the libraries. The span stays valid for the whole run.
[[nodiscard]] std::span<const VegetableEntry> EnumerateVegetableFlora() noexcept;
[[nodiscard]] const VegetableEntry*           RetrieveVegetableEntry(std::string_view Token) noexcept;

// Grow one individual. Equal entries and settings give identical geometry; normals and vantages are resolved. Thread-safe.
[[nodiscard]] Contiguous::ContiguousSurface ConstructSpecimen(const VegetableEntry& Entry, const GrowthSettings& Settings);

} // namespace Frontier::GeometrySpace::VegetableFlora
