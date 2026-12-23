/*============================================================================================================================================
                                                       HERBACEOUSGROWTHVALIDATION.CPP
============================================================================================================================================*/
// 🧩 Validates determinism, closed stems, water behaviour, extremes, registry integration and runtime extension of the plant generators

//------------------------------------------------------------------------------------------------------------------------
//                                                        INCLUDES
//------------------------------------------------------------------------------------------------------------------------

#include "Engine/GeometrySpace/Procedural/Herbaceous/HerbaceousGenerator.h"

#include <cmath>
#include <cstdio>
#include <cstring>
#include <memory>

using namespace Frontier::GeometrySpace;
using namespace Frontier::GeometrySpace::Herbaceous;

//------------------------------------------------------------------------------------------------------------------------
//                                                   INTERNAL FUNCTIONS
//------------------------------------------------------------------------------------------------------------------------

namespace
{

uint32_t FailureCount = 0u; // [cnt] - Failed expectations

void Confirm(bool Condition, const char* Expectation, const std::string& Subject)
{
    if (Condition) return;
    ++FailureCount;
    std::printf("FAILED  %s  [%s]\n", Expectation, Subject.c_str());
}

[[nodiscard]] uint64_t DigestGeometry(const StandGeometry& Geometry)
{
    uint64_t Digest = 0xCBF29CE484222325ull;
    for (const PolygonSurface* Surface : { &Geometry.Stems, &Geometry.Foliage })
    {
        for (const Arboreal::SurfaceVertex& Entry : Surface->Vertices)
        {
            uint32_t Bits[3];
            std::memcpy(Bits, &Entry.Position, sizeof(Bits));
            for (const uint32_t Word : Bits) Digest = (Digest ^ Word) * 0x100000001B3ull;
        }
    }
    return Digest;
}

[[nodiscard]] bool SoundCondition(const StandGeometry& Geometry)
{
    for (const PolygonSurface* Surface : { &Geometry.Stems, &Geometry.Foliage })
    {
        for (const Arboreal::SurfaceVertex& Entry : Surface->Vertices)
        {
            const bool Finite = std::isfinite(Entry.Position.X) && std::isfinite(Entry.Position.Y) && std::isfinite(Entry.Position.Z)
                             && std::abs(Arboreal::EvaluateLength(Entry.Normal) - 1.0f) < 1.0e-2f && Entry.Exposure >= 0.0f && Entry.Exposure <= 1.0f && Entry.LimbIndex < Geometry.Organs.size();
            if (!Finite) return false;
        }
    }
    return Geometry.Stems.Faces.empty() || Arboreal::AuditSurface(Geometry.Stems).ClosedManifoldCondition();
}

// 📝 A habit defined outside the engine: one bare stake per shoot. It proves that new rules need no pipeline change
class StakeGrowth final : public IShootRule
{
public:
    [[nodiscard]] std::string_view QueryRuleToken() const noexcept override { return "stake"; }

    void Grow(PlantSite& Site, ShootSite& Shoot, GrowthRandom Random) const override
    {
        const TubeStation Stations[] =
        {
            { Shoot.Position, 0.01f, { 0.3f, 0.2f, 0.1f } },
            { Shoot.Position + Axis3D { 0.02f * Random.NextSigned(), 0.0f, 0.6f }, 0.006f, { 0.3f, 0.2f, 0.1f } },
        };
        Site.ConstructTube(Stations, 6u, Site.RegisterOrgan(OrganCategory::Stem, Shoot.ShootIndex));
    }
};

void ValidateSpecies(const PlantSpecies& Species)
{
    uint64_t FirstDigest = 0u;
    for (uint32_t Seed = 1u; Seed <= 6u; ++Seed)
    {
        StandConfiguration Configuration {};
        Configuration.Seed = Seed;
        const StandGeometry    Geometry = ConstructStand(Species, Configuration);
        const StandStatistics& Counted  = Geometry.Statistics;
        const uint64_t         Digest   = DigestGeometry(Geometry);
        Confirm(SoundCondition(Geometry), "stems are closed and every vertex is finite with a unit normal", Species.Token);
        Confirm(!Species.Assemblage.empty(), "species belongs to a group", Species.Token);
        Confirm(Counted.LaminaCount > 0u && Counted.FoliageTriangles > 1000u, "the stand carries leaves", Species.Token);
        if (Seed == 1u)
        {
            FirstDigest = Digest;
            Confirm(DigestGeometry(ConstructStand(Species, Configuration)) == Digest, "equal seeds reproduce the stand exactly", Species.Token);
            std::printf("%-20s %4.2f m x %4.2f m | %3u shoots | %6u leaves | %3u flower heads | %7u + %7u tris\n", Species.Token.c_str(), static_cast<double>(Counted.Height), static_cast<double>(Counted.Spread),
                Counted.ShootCount, Counted.LaminaCount, Counted.BloomCount, Counted.StemTriangles, Counted.FoliageTriangles);
        }
        else
        {
            Confirm(Digest != FirstDigest, "different seeds grow different stands", Species.Token);
        }
    }

    for (const bool Upper : { false, true })
    {
        StandConfiguration Configuration {};
        Configuration.Seed   = 11u;
        for (const StandParameterEntry& Entry : QueryStandParameters()) Configuration.*Entry.Field = Upper ? Entry.Maximum : Entry.Minimum;
        Confirm(SoundCondition(ConstructStand(Species, Configuration)), Upper ? "largest settings stay valid" : "smallest settings stay valid", Species.Token);
    }
    for (const DetailTier Tier : { DetailTier::Distant, DetailTier::Standard })
    {
        StandConfiguration Configuration {};
        Configuration.Detail          = Tier;
        Configuration.Stature         = std::nanf("");
        Configuration.GroundElevation = [](float X, float Y) { return 0.08f * std::sin(3.0f * X) * std::cos(2.0f * Y); };
        Confirm(SoundCondition(ConstructStand(Species, Configuration)), "coarse tiers, malformed input and uneven ground stay valid", Species.Token);
    }
}

// 📝 Floating pads must follow the real water surface instead of a height baked into the species
void ValidateWater()
{
    const PlantSpecies* Lily = PlantSpeciesRegistry::Global().FindSpecies("white_water_lily");
    Confirm(Lily != nullptr, "white water lily is registered", "water");
    if (Lily == nullptr) return;
    for (const float Elevation : { 0.25f, 0.90f })
    {
        StandConfiguration Configuration {};
        Configuration.WaterElevation = Elevation;
        const StandGeometry Geometry  = ConstructStand(*Lily, Configuration);
        bool                Afloat    = true;
        for (const Arboreal::SurfaceVertex& Entry : Geometry.Foliage.Vertices)
        {
            if (Geometry.Organs[Entry.LimbIndex].Category == OrganCategory::Lamina) Afloat = Afloat && std::abs(Entry.Position.Z - Elevation) < 0.06f;
        }
        Confirm(Afloat, "lily pads lie on the given water surface", "water");
    }
}

// 📝 Floating plants share one film: a second plant may never be placed inside the footprint of the first
void ValidateFilm()
{
    const StandConfiguration Configuration {};
    PlantSite                Site(*PlantSpeciesRegistry::Global().FindSpecies("duckweed"), Configuration);
    Confirm(Site.ClaimFilm({ 0.0f, 0.0f, 0.0f }, 0.004f), "open water can be claimed", "film");
    Confirm(!Site.ClaimFilm({ 0.006f, 0.0f, 0.0f }, 0.004f), "overlapping plants are refused", "film");
    Confirm(Site.ClaimFilm({ 0.009f, 0.0f, 0.0f }, 0.004f), "neighbouring plants fit side by side", "film");
}

void ValidateEngineIntegration()
{
    const ProceduralGeometryRegistry& Registry = ProceduralGeometryRegistry::Global();
    for (const std::unique_ptr<const PlantSpecies>& Species : PlantSpeciesRegistry::Global().QuerySpecies())
    {
        const std::string TypeToken = "herbaceous." + Species->Token;
        Confirm(Registry.FindGenerator(TypeToken) != nullptr, "species is reachable through ProceduralGeometryRegistry", TypeToken);
        ProceduralGeometryAsset Asset(TypeToken);
        Asset.AccessParameters().SetSeed("seed", 7u);
        Asset.AccessParameters().SetEnum("detail_tier", 0u);
        Confirm(Asset.EnsureUpToDate(), "asset builds through the engine interface", TypeToken);
        Confirm(!Asset.EnsureUpToDate(), "unchanged parameters hit the asset memory", TypeToken);
        Confirm(Asset.QueryOutput().Network.VerifyNetworkIntegrity(), "half-edge network passes VerifyNetworkIntegrity", TypeToken);
        Confirm(Asset.QueryOutput().SubParts.size() == 3u && Asset.QueryOutput().TriangleCount > 200u, "three part groups are published", TypeToken);
    }
}

void ValidateExtension()
{
    PlantSpecies Species {};
    Species.Token         = "stake";
    Species.ShootSequence = { std::make_shared<StakeGrowth>() };
    PlantSpeciesRegistry Registry {};
    Confirm(Registry.RegisterSpecies(Species), "external species registers", "extension");
    Confirm(!Registry.RegisterSpecies(Species), "duplicate tokens are rejected", "extension");
    const StandGeometry Geometry = ConstructStand(*Registry.FindSpecies("stake"), {});
    Confirm(SoundCondition(Geometry) && !Geometry.Stems.Faces.empty(), "external rule yields closed stems", "extension");
}

} // namespace

//------------------------------------------------------------------------------------------------------------------------
//                                                          MAIN
//------------------------------------------------------------------------------------------------------------------------

int main()
{
    for (const std::unique_ptr<const PlantSpecies>& Species : PlantSpeciesRegistry::Global().QuerySpecies()) ValidateSpecies(*Species);
    ValidateWater();
    ValidateFilm();
    ValidateEngineIntegration();
    ValidateExtension();
    std::printf("%s: %u failed expectations\n", FailureCount == 0u ? "PASSED" : "FAILED", FailureCount);
    return FailureCount == 0u ? 0 : 1;
}
