/*============================================================================================================================================
                                                            VEGETABLEREGISTER.CPP
============================================================================================================================================*/
// 🧩 Joins the libraries, grows a specimen from its catalogue entry and finds the rule behind the token

//------------------------------------------------------------------------------------------------------------------------
//                                                      INCLUDES
//------------------------------------------------------------------------------------------------------------------------

#include "Engine/GeometrySpace/Procedural/VegetableFlora/VegetableRegister.h"

#include "Engine/GeometrySpace/Procedural/DrylandFlora/Contiguous/ContiguousRegister.h"
#include "Engine/GeometrySpace/Procedural/DrylandFlora/VantageSelection.h"

#include <algorithm>
#include <vector>

namespace Frontier::GeometrySpace::VegetableFlora
{

//------------------------------------------------------------------------------------------------------------------------
//                                                 INTERNAL FUNCTIONS
//------------------------------------------------------------------------------------------------------------------------

namespace
{

[[nodiscard]] std::vector<VegetableEntry> JoinLibraries()
{
    std::vector<VegetableEntry> Joined {};
    for (const std::span<const VegetableEntry> Library : { EnumerateCerealCrops(), EnumeratePotherbs(), EnumerateRootCrops(), EnumerateFruitVegetables() })
    {
        Joined.insert(Joined.end(), Library.begin(), Library.end());
    }
    return Joined;
}

// Finds the growth rule of a token across the four libraries.
const Contiguous::ContiguousGrowthRule* RetrieveRule(std::string_view Token) noexcept
{
    for (const std::span<const Contiguous::ContiguousGrowthRule> Library : { EnumerateCerealRules(), EnumeratePotherbRules(), EnumerateRootcropRules(), EnumerateFruitVegetableRules() })
    {
        for (const Contiguous::ContiguousGrowthRule& Rule : Library)
        {
            if (Rule.Token == Token) return &Rule;
        }
    }
    return nullptr;
}

} // namespace

//------------------------------------------------------------------------------------------------------------------------
//                                                   PUBLIC FUNCTIONS
//------------------------------------------------------------------------------------------------------------------------

std::span<const VegetableEntry> EnumerateVegetableFlora() noexcept
{
    static const std::vector<VegetableEntry> Joined = JoinLibraries();
    return Joined;
}

const VegetableEntry* RetrieveVegetableEntry(std::string_view Token) noexcept
{
    for (const VegetableEntry& Entry : EnumerateVegetableFlora())
    {
        if (Entry.Token == Token) return &Entry;
    }
    return nullptr;
}

Contiguous::ContiguousSurface ConstructSpecimen(const VegetableEntry& Entry, const GrowthSettings& Settings)
{
    const Contiguous::ContiguousGrowthRule* Rule = RetrieveRule(Entry.Token);
    if (Rule == nullptr) return Contiguous::ContiguousSurface {};
    uint64_t Salt = 0xCBF29CE484222325ull; // [-] - FNV-1a over the token keeps equal seeds of two species apart
    for (const char Letter : Entry.Token) Salt = (Salt ^ static_cast<uint8_t>(Letter)) * 0x100000001B3ull;
    Contiguous::ContiguousSurface Skin(std::clamp(Settings.Detail, 0.4f, 2.0f));
    Rule->Grow(Skin, Settings, Contiguous::GrowthRandom(Salt).Derive(Settings.Seed));
    Skin.ResolveNormals();
    DrylandFlora::SelectVantages(Skin);
    return Skin;
}

} // namespace Frontier::GeometrySpace::VegetableFlora
