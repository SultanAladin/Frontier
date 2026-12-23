/*============================================================================================================================================
                                                             PREVIEWEXPORT.CPP
============================================================================================================================================*/
// 🧩 C interface compiled to WebAssembly so the browser preview displays geometry grown by the engine sources themselves

//------------------------------------------------------------------------------------------------------------------------
//                                                        INCLUDES
//------------------------------------------------------------------------------------------------------------------------

#include "Engine/GeometrySpace/Procedural/Arboreal/TreeConstruction.h"
#include "Engine/GeometrySpace/Procedural/Arboreal/TreeSpeciesRegistry.h"
#include "Engine/GeometrySpace/Procedural/Herbaceous/PlantSpeciesRegistry.h"
#include "Engine/GeometrySpace/Procedural/Herbaceous/StandConstruction.h"

#include <algorithm>
#include <array>
#include <cmath>
#include <cstdint>
#include <string>
#include <vector>

using namespace Frontier::GeometrySpace;
using namespace Frontier::GeometrySpace::Arboreal;

//------------------------------------------------------------------------------------------------------------------------
//                                                       STRUCTURES
//------------------------------------------------------------------------------------------------------------------------

namespace
{

// 📝 Tightly packed streams that a browser uploads to the graphics device without further conversion
struct PreviewPart
{
    std::vector<float>    Positions  {}; // [m]   - X, Y, Z per vertex
    std::vector<int8_t>   Normals    {}; // [-]   - Signed normalised X, Y, Z, spare
    std::vector<uint8_t>  Pigments   {}; // [0-1] - Square-root encoded albedo, exposure in the last channel
    std::vector<uint8_t>  Attributes {}; // [idx] - Limb category, ramification order, limb hash, spare
    std::vector<uint32_t> Triangles  {}; // [idx] - Triangle corners
    std::vector<uint32_t> Edges      {}; // [idx] - Polygon edges without quad diagonals
};

constexpr uint32_t TreeLibrary        = 0u;  // [idx] - Every other index addresses the plant library
constexpr uint8_t  FruitCategory      = 7u;  // [idx] - Follows the last LimbCategory
constexpr uint8_t  PlantCategoryStart = 16u; // [idx] - Offset separating plant organs from limb categories

GrowthConfiguration            PendingTree      {};
Herbaceous::StandConfiguration PendingStand     {};
std::array<float, 10u>         LatestStatistics {};
std::vector<PreviewPart>       LatestParts(2u);     // [-] - 0 wood or stems, 1 foliage
std::string                    TextFootprint    {}; // [-] - Backing store of the latest published text
bool                           EdgesEnabled     = true; // [-] - Wireframe edges; front ends without a wireframe save their memory

[[nodiscard]] uint8_t EncodeUnit(float Operand) noexcept
{
    return static_cast<uint8_t>(std::clamp(Operand, 0.0f, 1.0f) * 255.0f + 0.5f);
}

// Append one surface to a part. Resolve returns category, order and hash for the limb or organ behind a vertex.
template <typename ResolverType>
void PackSurface(const PolygonSurface& Surface, const ResolverType& Resolve, bool FoliageCondition, PreviewPart& Part)
{
    const uint32_t FirstVertex = static_cast<uint32_t>(Part.Positions.size() / 3u);
    Part.Positions.reserve(Surface.Vertices.size() * 3u);
    Part.Normals.reserve(Surface.Vertices.size() * 4u);
    Part.Pigments.reserve(Surface.Vertices.size() * 4u);
    Part.Attributes.reserve(Surface.Vertices.size() * 4u);
    Part.Triangles.reserve(Surface.Faces.size() * 6u);
    const auto EncodeSigned = [](float Operand) { return static_cast<int8_t>(std::lround(Operand * 127.0f)); };
    const auto EncodeAlbedo = [](float Operand) { return EncodeUnit(std::sqrt(std::max(0.0f, Operand))); };
    for (const SurfaceVertex& Entry : Surface.Vertices)
    {
        const std::array<uint8_t, 3u> Traits = Resolve(Entry.LimbIndex);
        Part.Positions.insert(Part.Positions.end(), { Entry.Position.X, Entry.Position.Y, Entry.Position.Z });
        Part.Normals.insert(Part.Normals.end(), { EncodeSigned(Entry.Normal.X), EncodeSigned(Entry.Normal.Y), EncodeSigned(Entry.Normal.Z), int8_t { 0 } });
        Part.Pigments.insert(Part.Pigments.end(), { EncodeAlbedo(Entry.Albedo.X), EncodeAlbedo(Entry.Albedo.Y), EncodeAlbedo(Entry.Albedo.Z), EncodeUnit(Entry.Exposure) });
        Part.Attributes.insert(Part.Attributes.end(), { Traits[0], Traits[1], Traits[2], uint8_t { 0 } });
    }
    for (const SurfaceFace& Entry : Surface.Faces)
    {
        Part.Triangles.insert(Part.Triangles.end(), { FirstVertex + Entry.Corners[0], FirstVertex + Entry.Corners[1], FirstVertex + Entry.Corners[2] });
        const uint32_t CornerCount = Entry.Corners[3] == VacantCorner ? 3u : 4u;
        if (CornerCount == 4u) Part.Triangles.insert(Part.Triangles.end(), { FirstVertex + Entry.Corners[0], FirstVertex + Entry.Corners[2], FirstVertex + Entry.Corners[3] });
        for (uint32_t CornerIndex = 0u; CornerIndex < CornerCount && EdgesEnabled; ++CornerIndex)
        {
            const uint32_t Origin      = Entry.Corners[CornerIndex];
            const uint32_t Destination = Entry.Corners[(CornerIndex + 1u) % CornerCount];
            // 📝 Closed wood visits every edge twice in opposite directions; leaf sheets have open margins and keep all edges
            if (FoliageCondition || Origin < Destination) Part.Edges.insert(Part.Edges.end(), { FirstVertex + Origin, FirstVertex + Destination });
        }
    }
}

// Keep only the faces of a contiguous organ region: one fern frond registers its tissue, spores and stalk in sequence.
[[nodiscard]] PolygonSurface ExtractOrgans(const PolygonSurface& Surface, uint32_t FirstOrgan, uint32_t LastOrgan)
{
    PolygonSurface        Kept {};
    std::vector<uint32_t> Links(Surface.Vertices.size(), VacantCorner);
    for (const SurfaceFace& Entry : Surface.Faces)
    {
        const uint32_t Organ = Surface.Vertices[Entry.Corners[0]].LimbIndex;
        if (Organ < FirstOrgan || Organ > LastOrgan) continue;
        SurfaceFace Face = Entry;
        for (uint32_t& Corner : Face.Corners)
        {
            if (Corner == VacantCorner) continue;
            if (Links[Corner] == VacantCorner) Links[Corner] = Kept.AppendVertex(Surface.Vertices[Corner]);
            Corner = Links[Corner];
        }
        Kept.Faces.push_back(Face);
    }
    return Kept;
}

[[nodiscard]] const char* PublishText(std::string_view Text)
{
    TextFootprint.assign(Text);
    return TextFootprint.c_str();
}

} // namespace

//------------------------------------------------------------------------------------------------------------------------
//                                                    PUBLIC FUNCTIONS
//------------------------------------------------------------------------------------------------------------------------

#define ARBOREAL_EXPORT(Symbol) extern "C" __attribute__((export_name(#Symbol), used))

// 📝 Library 0 holds the trees, library 1 the swamp plants; both answer the same questions
ARBOREAL_EXPORT(QuerySpeciesCount) uint32_t QuerySpeciesCount(uint32_t Library)
{
    return static_cast<uint32_t>(Library == TreeLibrary ? TreeSpeciesRegistry::Global().QuerySpecies().size() : Herbaceous::PlantSpeciesRegistry::Global().QuerySpecies().size());
}

// Field: 0 token, 1 vernacular name, 2 botanical name, 3 habit summary, 4 assemblage.
ARBOREAL_EXPORT(QuerySpeciesText) const char* QuerySpeciesText(uint32_t Library, uint32_t SpeciesIndex, uint32_t Field)
{
    const auto Select = [Field](const auto& Species)
    {
        const std::string* Texts[] = { &Species.Token, &Species.VernacularName, &Species.BotanicalName, &Species.HabitSummary, &Species.Assemblage };
        return PublishText(*Texts[std::min(Field, 4u)]);
    };
    return Library == TreeLibrary ? Select(*TreeSpeciesRegistry::Global().QuerySpecies()[SpeciesIndex]) : Select(*Herbaceous::PlantSpeciesRegistry::Global().QuerySpecies()[SpeciesIndex]);
}

// Report whether a tree species bears fruit, so front ends can hide controls without effect.
ARBOREAL_EXPORT(QueryFruitBearing) uint32_t QueryFruitBearing(uint32_t Library, uint32_t SpeciesIndex)
{
    return Library == TreeLibrary && TreeSpeciesRegistry::Global().QuerySpecies()[SpeciesIndex]->Fruiting.Blueprint != nullptr ? 1u : 0u;
}

ARBOREAL_EXPORT(QueryParameterCount) uint32_t QueryParameterCount(uint32_t Library)
{
    return static_cast<uint32_t>(Library == TreeLibrary ? QueryGrowthParameters().size() : Herbaceous::QueryStandParameters().size());
}

// Field: 0 key, 1 label, 2 group.
ARBOREAL_EXPORT(QueryParameterText) const char* QueryParameterText(uint32_t Library, uint32_t ParameterIndex, uint32_t Field)
{
    const auto Select = [Field](const auto& Entry) { return PublishText(Field == 0u ? Entry.Key : (Field == 1u ? Entry.Label : Entry.Group)); };
    return Library == TreeLibrary ? Select(QueryGrowthParameters()[ParameterIndex]) : Select(Herbaceous::QueryStandParameters()[ParameterIndex]);
}

// Field: 0 minimum, 1 maximum, 2 typical setting.
ARBOREAL_EXPORT(QueryParameterBound) float QueryParameterBound(uint32_t Library, uint32_t ParameterIndex, uint32_t Field)
{
    const auto Select = [Field](const auto& Entry, float Typical) { return Field == 0u ? Entry.Minimum : (Field == 1u ? Entry.Maximum : Typical); };
    if (Library == TreeLibrary)
    {
        const GrowthParameterEntry& Entry = QueryGrowthParameters()[ParameterIndex];
        return Select(Entry, GrowthConfiguration {}.*Entry.Field);
    }
    const Herbaceous::StandParameterEntry& Entry = Herbaceous::QueryStandParameters()[ParameterIndex];
    return Select(Entry, Herbaceous::StandConfiguration {}.*Entry.Field);
}

ARBOREAL_EXPORT(ConfigureParameter) void ConfigureParameter(uint32_t Library, uint32_t ParameterIndex, float Setting)
{
    if (Library == TreeLibrary) PendingTree.*QueryGrowthParameters()[ParameterIndex].Field = Setting;
    else                        PendingStand.*Herbaceous::QueryStandParameters()[ParameterIndex].Field = Setting;
}

ARBOREAL_EXPORT(GrowSpecimen) void GrowSpecimen(uint32_t Library, uint32_t SpeciesIndex, uint32_t Seed, uint32_t Detail)
{
    const DetailTier Tier = static_cast<DetailTier>(std::min(Detail, 3u));
    const auto       Count = [](uint32_t Entry) { return static_cast<float>(Entry); };
    LatestParts.assign(2u, {});
    if (Library == TreeLibrary)
    {
        PendingTree.Seed   = Seed;
        PendingTree.Detail = Tier;
        TreeGeometry          Geometry = ConstructTree(*TreeSpeciesRegistry::Global().QuerySpecies()[SpeciesIndex], PendingTree);
        const TreeStatistics& Entry    = Geometry.Statistics;
        const auto            Resolve  = [&](uint32_t LimbIndex)
        {
            const Limb& Bearer = Geometry.Limbs.QueryLimb(LimbIndex);
            return std::array<uint8_t, 3u> { static_cast<uint8_t>(Bearer.Category), Bearer.RamificationOrder, static_cast<uint8_t>(Bearer.StreamSalt) };
        };
        LatestStatistics = { Count(Entry.LimbCount), Count(Entry.LeafCount), Count(Entry.WoodTriangles), Count(Entry.FoliageTriangles + Entry.FruitTriangles), Count(Entry.WeldedJunctions), Count(Entry.FruitCount), 0.0f, Entry.Height, Entry.Spread, Count(Entry.FruitTriangles) };
        PackSurface(Geometry.Wood, Resolve, false, LatestParts[0]);
        Geometry.Wood = {}; // 📝 Every surface is released once packed; browsers on small devices have little memory
        PackSurface(Geometry.Foliage, Resolve, true, LatestParts[1]);
        Geometry.Foliage = {};
        PackSurface(Geometry.Fruit, [](uint32_t) { return std::array<uint8_t, 3u> { FruitCategory, uint8_t { 0 }, uint8_t { 0 } }; }, true, LatestParts[1]);
        return;
    }

    PendingStand.Seed   = Seed;
    PendingStand.Detail = Tier;
    const Herbaceous::StandGeometry    Geometry = Herbaceous::ConstructStand(*Herbaceous::PlantSpeciesRegistry::Global().QuerySpecies()[SpeciesIndex], PendingStand);
    const Herbaceous::StandStatistics& Entry    = Geometry.Statistics;
    const auto                         Resolve  = [&](uint32_t OrganIndex)
    {
        const Herbaceous::OrganEntry& Organ = Geometry.Organs[OrganIndex];
        return std::array<uint8_t, 3u> { static_cast<uint8_t>(PlantCategoryStart + static_cast<uint8_t>(Organ.Category)), uint8_t { 0 }, static_cast<uint8_t>(Organ.ShootIndex) };
    };
    LatestStatistics = { Count(Entry.ShootCount), Count(Entry.LaminaCount), Count(Entry.StemTriangles), Count(Entry.FoliageTriangles), 0.0f, Count(Entry.BloomCount), Entry.WaterElevation, Entry.Height, Entry.Spread, 0.0f };
    PackSurface(Geometry.Stems, Resolve, false, LatestParts[0]);
    PackSurface(Geometry.Foliage, Resolve, true, LatestParts[1]);
}

// Toggle the polygon edge stream.
ARBOREAL_EXPORT(ConfigureEdges) void ConfigureEdges(uint32_t Enabled)
{
    EdgesEnabled = Enabled != 0u;
}

// Grow one organ at natural density. Trees: Study 0 = foliage spray, 1 = fruit cluster. Plants: Study 0 = one mature leaf of the stand.
// Returns 0 when the species has no such organ.
ARBOREAL_EXPORT(GrowStudy) uint32_t GrowStudy(uint32_t Library, uint32_t SpeciesIndex, uint32_t Seed, uint32_t Study)
{
    constexpr float MacroResolution = 2.5f; // [-] - Every needle, scale and awl leaf modelled on its own
    LatestParts.assign(2u, {});
    if (Library == TreeLibrary)
    {
        const TreeSpecies& Species = *TreeSpeciesRegistry::Global().QuerySpecies()[SpeciesIndex];
        const GrowthRandom Random(Seed);
        PolygonSurface     Organ {};
        LeafSite           Site  {};
        Site.Facing  = { 0.0f, 0.0f, 1.0f };
        Site.Pigment = Species.Foliage.SunPigment;
        uint32_t Count = 1u;
        if (Study == 0u)
        {
            if (Species.Foliage.Blueprint == nullptr) return 0u;
            Species.Foliage.Blueprint->ConstructLeaf(Site, MacroResolution, Random.Derive(1u), Organ);
            PackSurface(Organ, [](uint32_t) { return std::array<uint8_t, 3u> { static_cast<uint8_t>(LimbCategory::Twig), uint8_t { 0 }, uint8_t { 0 } }; }, true, LatestParts[1]);
        }
        else
        {
            if (Species.Fruiting.Blueprint == nullptr) return 0u;
            Count = Species.Fruiting.Blueprint->ConstructCluster(Site, MacroResolution, Random.Derive(3u), Organ);
            PackSurface(Organ, [](uint32_t) { return std::array<uint8_t, 3u> { FruitCategory, uint8_t { 0 }, uint8_t { 0 } }; }, true, LatestParts[1]);
        }
        LatestStatistics    = {};
        LatestStatistics[1] = static_cast<float>(Count);
        LatestStatistics[3] = static_cast<float>(Organ.CountTriangles());
        return 1u;
    }

    PendingStand.Seed   = Seed;
    PendingStand.Detail = DetailTier::Cinematic;
    const Herbaceous::StandGeometry Geometry = Herbaceous::ConstructStand(*Herbaceous::PlantSpeciesRegistry::Global().QuerySpecies()[SpeciesIndex], PendingStand);
    std::vector<uint32_t> Laminae;
    for (uint32_t OrganIndex = 0u; OrganIndex < Geometry.Organs.size(); ++OrganIndex)
    {
        if (Geometry.Organs[OrganIndex].Category == Herbaceous::OrganCategory::Lamina) Laminae.push_back(OrganIndex);
    }
    if (Laminae.empty()) return 0u;
    const uint32_t       Selected = Laminae[Laminae.size() * 2u / 5u];
    const PolygonSurface Stalk    = ExtractOrgans(Geometry.Stems, Selected, Selected + 2u);
    const PolygonSurface Tissue   = ExtractOrgans(Geometry.Foliage, Selected, Selected + 2u);
    const auto           Resolve  = [&](uint32_t OrganIndex) { return std::array<uint8_t, 3u> { static_cast<uint8_t>(PlantCategoryStart + static_cast<uint8_t>(Geometry.Organs[OrganIndex].Category)), uint8_t { 0 }, uint8_t { 0 } }; };
    PackSurface(Stalk, Resolve, false, LatestParts[0]);
    PackSurface(Tissue, Resolve, true, LatestParts[1]);
    LatestStatistics    = {};
    LatestStatistics[1] = 1.0f;
    LatestStatistics[2] = static_cast<float>(Stalk.CountTriangles());
    LatestStatistics[3] = static_cast<float>(Tissue.CountTriangles());
    return 1u;
}

// Release the streams of the latest specimen once the front end has copied them.
ARBOREAL_EXPORT(ReleaseSpecimen) void ReleaseSpecimen()
{
    LatestParts.clear();
    LatestParts.shrink_to_fit();
    LatestParts.resize(2u);
}

// Stream: 0 positions, 1 normals, 2 pigments, 3 attributes, 4 triangle corners, 5 polygon edges.
ARBOREAL_EXPORT(ExtractStream) const void* ExtractStream(uint32_t PartIndex, uint32_t Stream)
{
    const PreviewPart& Part      = LatestParts[PartIndex];
    const void*        Streams[] = { Part.Positions.data(), Part.Normals.data(), Part.Pigments.data(), Part.Attributes.data(), Part.Triangles.data(), Part.Edges.data() };
    return Streams[std::min(Stream, 5u)];
}

// Count scalars, not bytes, of one stream.
ARBOREAL_EXPORT(MeasureStream) uint32_t MeasureStream(uint32_t PartIndex, uint32_t Stream)
{
    const PreviewPart& Part      = LatestParts[PartIndex];
    const std::size_t  Extents[] = { Part.Positions.size(), Part.Normals.size(), Part.Pigments.size(), Part.Attributes.size(), Part.Triangles.size(), Part.Edges.size() };
    return static_cast<uint32_t>(Extents[std::min(Stream, 5u)]);
}

// Field: 0 limbs or shoots, 1 leaves, 2 wood or stem triangles, 3 foliage triangles, 4 welded junctions, 5 flowers or fruits, 6 water elevation, 7 height, 8 spread, 9 fruit triangles, which close the foliage stream.
ARBOREAL_EXPORT(QueryStatistic) float QueryStatistic(uint32_t Field)
{
    return LatestStatistics[std::min(Field, 9u)];
}
