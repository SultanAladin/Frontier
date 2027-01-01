/*============================================================================================================================================
                                                           VEGETABLEGENERATOR.H
============================================================================================================================================*/
// 🧩 Offers the crop species to ProceduralGeometryRegistry as "vegetable.<token>" generators producing PolygonNetwork

#pragma once

//------------------------------------------------------------------------------------------------------------------------
//                                                      INCLUDES
//------------------------------------------------------------------------------------------------------------------------

#include "Engine/GeometrySpace/Procedural/ProceduralGeometry.h"
#include "Engine/GeometrySpace/Procedural/VegetableFlora/VegetableRegister.h"

#include <string>
#include <vector>

namespace Frontier::GeometrySpace::VegetableFlora
{

//------------------------------------------------------------------------------------------------------------------------
//                                                     GENERATOR
//------------------------------------------------------------------------------------------------------------------------

class VegetableGenerator final : public IProceduralGeometryGenerator
{
public:
    // 📝 Entries live in EnumerateVegetableFlora and outlive every generator
    explicit VegetableGenerator(const VegetableEntry& SpeciesDefinition);

    [[nodiscard]] std::string_view                               QueryTypeId() const noexcept override { return TypeToken; }
    [[nodiscard]] std::string_view                               QueryDisplayName() const noexcept override { return Species.VernacularName; }
    [[nodiscard]] ProceduralGeometryDomain                       QueryDomain() const noexcept override { return ProceduralGeometryDomain::Botanical; }
    [[nodiscard]] std::span<const ProceduralParameterDescriptor> QueryParameterSchema() const noexcept override { return Schema; }
    [[nodiscard]] ProceduralParameterSet                         BuildDefaultParameters() const override;
    [[nodiscard]] bool Generate(const ProceduralParameterSet& Params, ProceduralGeometryOutput& OutResult) const override;

private:
    const VegetableEntry&                      Species;      // [-] - Definition grown by this generator
    std::string                                TypeToken {}; // [-] - "vegetable.<token>"
    std::vector<ProceduralParameterDescriptor> Schema    {}; // [-] - Seed, detail, maturity, flowering, drought
};

//------------------------------------------------------------------------------------------------------------------------
//                                                  PUBLIC FUNCTIONS
//------------------------------------------------------------------------------------------------------------------------

[[nodiscard]] GrowthSettings InterpretVegetableSettings(const ProceduralParameterSet& Params);

// Grow a species, verify that its skin is one closed piece and convert it. Returns false with a diagnostic when it is not.
[[nodiscard]] bool GenerateVegetableFlora(const VegetableEntry& Species, const GrowthSettings& Settings, uint64_t ContentHash, ProceduralGeometryOutput& OutResult);

// Register one generator per species. Returns the number of generators that were taken in.
uint32_t RegisterVegetableGenerators(ProceduralGeometryRegistry& Registry);

} // namespace Frontier::GeometrySpace::VegetableFlora
