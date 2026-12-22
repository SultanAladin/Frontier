/*============================================================================================================================================
                                                             PREVIEWEXPORT.CPP
============================================================================================================================================*/
// 🧩 C interface compiled to WebAssembly so the browser preview displays geometry grown by the engine sources themselves

//------------------------------------------------------------------------------------------------------------------------
//                                                        INCLUDES
//------------------------------------------------------------------------------------------------------------------------

#include "Engine/GeometrySpace/Procedural/Arboreal/TreeConstruction.h"
#include "Engine/GeometrySpace/Procedural/Arboreal/TreeSpeciesRegistry.h"

#include <algorithm>
#include <cmath>
#include <cstdint>
#include <string>
#include <vector>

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

GrowthConfiguration      PendingConfiguration {};
TreeStatistics           LatestStatistics     {};
std::vector<PreviewPart> LatestParts(2u);      // [-] - 0 wood, 1 foliage
std::string              TextFootprint        {};     // [-] - Backing store of the latest published text

[[nodiscard]] uint8_t EncodeUnit(float Operand) noexcept
{
    return static_cast<uint8_t>(std::clamp(Operand, 0.0f, 1.0f) * 255.0f + 0.5f);
}

void PackSurface(const PolygonSurface& Surface, const LimbNetwork& Limbs, bool FoliageCondition, PreviewPart& Part)
{
    Part = {};
    Part.Positions.reserve(Surface.Vertices.size() * 3u);
    Part.Normals.reserve(Surface.Vertices.size() * 4u);
    Part.Pigments.reserve(Surface.Vertices.size() * 4u);
    Part.Attributes.reserve(Surface.Vertices.size() * 4u);
    Part.Triangles.reserve(Surface.Faces.size() * 6u);
    const auto EncodeSigned = [](float Operand) { return static_cast<int8_t>(std::lround(Operand * 127.0f)); };
    const auto EncodeAlbedo = [](float Operand) { return EncodeUnit(std::sqrt(std::max(0.0f, Operand))); };
    for (const SurfaceVertex& Entry : Surface.Vertices)
    {
        const Limb& Bearer = Limbs.QueryLimb(Entry.LimbIndex);
        Part.Positions.insert(Part.Positions.end(), { Entry.Position.X, Entry.Position.Y, Entry.Position.Z });
        Part.Normals.insert(Part.Normals.end(), { EncodeSigned(Entry.Normal.X), EncodeSigned(Entry.Normal.Y), EncodeSigned(Entry.Normal.Z), int8_t { 0 } });
        Part.Pigments.insert(Part.Pigments.end(), { EncodeAlbedo(Entry.Albedo.X), EncodeAlbedo(Entry.Albedo.Y), EncodeAlbedo(Entry.Albedo.Z), EncodeUnit(Entry.Exposure) });
        Part.Attributes.insert(Part.Attributes.end(), { static_cast<uint8_t>(Bearer.Category), Bearer.RamificationOrder, static_cast<uint8_t>(Bearer.StreamSalt), uint8_t { 0 } });
    }
    for (const SurfaceFace& Entry : Surface.Faces)
    {
        Part.Triangles.insert(Part.Triangles.end(), { Entry.Corners[0], Entry.Corners[1], Entry.Corners[2] });
        const uint32_t CornerCount = Entry.Corners[3] == VacantCorner ? 3u : 4u;
        if (CornerCount == 4u) Part.Triangles.insert(Part.Triangles.end(), { Entry.Corners[0], Entry.Corners[2], Entry.Corners[3] });
        for (uint32_t CornerIndex = 0u; CornerIndex < CornerCount; ++CornerIndex)
        {
            const uint32_t Origin      = Entry.Corners[CornerIndex];
            const uint32_t Destination = Entry.Corners[(CornerIndex + 1u) % CornerCount];
            // 📝 Closed wood visits every edge twice in opposite directions; leaf sheets have open margins and keep all edges
            if (FoliageCondition || Origin < Destination) Part.Edges.insert(Part.Edges.end(), { Origin, Destination });
        }
    }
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

ARBOREAL_EXPORT(QuerySpeciesCount) uint32_t QuerySpeciesCount()
{
    return static_cast<uint32_t>(TreeSpeciesRegistry::Global().QuerySpecies().size());
}

// Field: 0 token, 1 vernacular name, 2 botanical name, 3 habit summary.
ARBOREAL_EXPORT(QuerySpeciesText) const char* QuerySpeciesText(uint32_t SpeciesIndex, uint32_t Field)
{
    const TreeSpecies& Species = *TreeSpeciesRegistry::Global().QuerySpecies()[SpeciesIndex];
    const std::string* Texts[] = { &Species.Token, &Species.VernacularName, &Species.BotanicalName, &Species.HabitSummary };
    return PublishText(*Texts[std::min(Field, 3u)]);
}

ARBOREAL_EXPORT(QueryParameterCount) uint32_t QueryParameterCount()
{
    return static_cast<uint32_t>(QueryGrowthParameters().size());
}

// Field: 0 key, 1 label, 2 group.
ARBOREAL_EXPORT(QueryParameterText) const char* QueryParameterText(uint32_t ParameterIndex, uint32_t Field)
{
    const GrowthParameterEntry& Entry = QueryGrowthParameters()[ParameterIndex];
    return PublishText(Field == 0u ? Entry.Key : (Field == 1u ? Entry.Label : Entry.Group));
}

// Field: 0 minimum, 1 maximum, 2 typical setting.
ARBOREAL_EXPORT(QueryParameterBound) float QueryParameterBound(uint32_t ParameterIndex, uint32_t Field)
{
    const GrowthParameterEntry& Entry = QueryGrowthParameters()[ParameterIndex];
    return Field == 0u ? Entry.Minimum : (Field == 1u ? Entry.Maximum : GrowthConfiguration {}.*Entry.Field);
}

ARBOREAL_EXPORT(ConfigureParameter) void ConfigureParameter(uint32_t ParameterIndex, float Setting)
{
    PendingConfiguration.*QueryGrowthParameters()[ParameterIndex].Field = Setting;
}

ARBOREAL_EXPORT(GrowTree) uint32_t GrowTree(uint32_t SpeciesIndex, uint32_t Seed, uint32_t Detail)
{
    PendingConfiguration.Seed   = Seed;
    PendingConfiguration.Detail = static_cast<DetailTier>(std::min(Detail, 2u));
    const TreeGeometry Geometry = ConstructTree(*TreeSpeciesRegistry::Global().QuerySpecies()[SpeciesIndex], PendingConfiguration);
    LatestStatistics            = Geometry.Statistics;
    PackSurface(Geometry.Wood, Geometry.Limbs, false, LatestParts[0]);
    PackSurface(Geometry.Foliage, Geometry.Limbs, true, LatestParts[1]);
    return LatestStatistics.WoodTriangles + LatestStatistics.FoliageTriangles;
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

// Field: 0 limbs, 1 leaves, 2 wood triangles, 3 foliage triangles, 4 welded junctions, 5 freestanding limbs, 6 retired limbs, 7 height, 8 spread.
ARBOREAL_EXPORT(QueryStatistic) float QueryStatistic(uint32_t Field)
{
    const TreeStatistics& Entry = LatestStatistics;
    const float Table[] =
    {
        static_cast<float>(Entry.LimbCount),        static_cast<float>(Entry.LeafCount),       static_cast<float>(Entry.WoodTriangles),
        static_cast<float>(Entry.FoliageTriangles), static_cast<float>(Entry.WeldedJunctions), static_cast<float>(Entry.FreestandingLimbs),
        static_cast<float>(Entry.RetiredLimbs),     Entry.Height,                              Entry.Spread,
    };
    return Table[std::min(Field, 8u)];
}
