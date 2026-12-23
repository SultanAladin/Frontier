/*============================================================================================================================================
                                                             FERNBLUEPRINT.CPP
============================================================================================================================================*/
// 🧩 Construction of fern fronds, spore-bearing pinnae and fiddleheads

//------------------------------------------------------------------------------------------------------------------------
//                                                        INCLUDES
//------------------------------------------------------------------------------------------------------------------------

#include "Engine/GeometrySpace/Procedural/Herbaceous/FernBlueprint.h"

#include "Engine/GeometrySpace/Procedural/Herbaceous/PlantSite.h"

#include <algorithm>
#include <array>

namespace Frontier::GeometrySpace::Herbaceous
{

using namespace Arboreal;

//------------------------------------------------------------------------------------------------------------------------
//                                                   INTERNAL FUNCTIONS
//------------------------------------------------------------------------------------------------------------------------

namespace
{

struct BladePose
{
    Axis3D Foot      {};             // [m]   - Insertion
    Axis3D Outward   {};             // [-]   - Initial direction of the midrib
    Axis3D Upper     {};             // [-]   - Upper side, perpendicular to Outward
    Axis3D Sweep     {};             // [-]   - Direction the blade bends toward inside its own plane
    float  Length    = 0.1f;         // [m]   - Midrib length
    float  HalfWidth = 0.01f;        // [m]   - Largest half width
    float  Droop     = 0.0f;         // [-]   - Fall of the tip relative to Length
    float  Curve     = 0.0f;         // [-]   - In-plane bend relative to Length
};

[[nodiscard]] Axis3D EvaluateMidrib(const BladePose& Pose, float Along) noexcept
{
    return Pose.Foot + Pose.Outward * (Pose.Length * Along) - Pose.Upper * (Pose.Length * Pose.Droop * Along * Along) + Pose.Sweep * (Pose.Length * Pose.Curve * Along * Along);
}

// Loft one blade. A lobe is drawn with a sinus, two shoulders and a crest, which reads as rounded instead of saw-toothed.
void AppendBlade(PlantSite& Site, const BladePose& Pose, const BladeCut& Cut, Axis3D Pigment, uint32_t OrganIndex)
{
    constexpr std::array<std::array<float, 2u>, 4u> Fine   {{ {{ 0.0f, 0.0f }}, {{ 0.20f, 0.86f }}, {{ 0.52f, 1.0f }}, {{ 0.84f, 0.76f }} }}; // [-] - Position inside the lobe, share of the cut that is filled
    constexpr std::array<std::array<float, 2u>, 2u> Coarse {{ {{ 0.0f, 0.0f }}, {{ 0.55f, 1.0f }} }};
    const bool     Detailed    = Site.Resolution > 0.7f && Pose.HalfWidth > 0.0035f;
    const uint32_t LobeCount   = Cut.LobeCount > 0u ? Site.ResolveSegments(Cut.LobeCount, 3u) : 0u;
    const uint32_t RowsPerLobe = Detailed ? 4u : 2u;
    const uint32_t RowCount    = LobeCount > 0u ? LobeCount * RowsPerLobe : Site.ResolveSegments(Cut.RowCount, 3u);
    const Axis3D   Breadth     = EvaluateCross(Pose.Outward, Pose.Upper);

    std::array<uint32_t, 3u> Preceding {};
    for (uint32_t RowIndex = 0u; RowIndex <= RowCount; ++RowIndex)
    {
        float Along  = static_cast<float>(RowIndex) / static_cast<float>(RowCount);
        float Filled = 1.0f;
        if (LobeCount > 0u && RowIndex < RowCount)
        {
            const std::array<float, 2u>& Row = Detailed ? Fine[RowIndex % 4u] : Coarse[RowIndex % 2u];
            Along  = (static_cast<float>(RowIndex / RowsPerLobe) + Row[0]) / static_cast<float>(LobeCount);
            Filled = RowIndex == 0u ? 0.6f : Row[1];
        }
        const float  Taper  = std::pow(std::max(0.0f, 1.0f - std::pow(Along, Cut.TipShape)), 0.75f) * Blend(Cut.FootWidth, 1.0f, EvaluateRamp(0.0f, 0.22f, Along));
        const float  Tooth  = 1.0f + (LobeCount == 0u ? Cut.ToothDepth * ((RowIndex & 1u) != 0u ? 1.0f : -1.0f) : 0.0f);
        const float  Width  = std::max(0.00025f, Pose.HalfWidth * Taper * Tooth * (1.0f - Cut.LobeDepth * (LobeCount > 0u ? 1.0f - Filled : 0.0f)));
        const Axis3D Axis   = EvaluateMidrib(Pose, Along);
        const Axis3D Lean   = Pose.Outward * (LobeCount > 0u ? Cut.LobeLean * Pose.HalfWidth * Taper * Filled : 0.0f);
        const Axis3D Fall   = Pose.Upper * (0.16f * Width);
        const Axis3D Margin = Pigment * Blend(0.80f, 1.03f, Filled);
        const std::array<uint32_t, 3u> Present
        {
            Site.AppendSheetVertex(Axis - Breadth * Width + Lean - Fall, Margin, { 0.0f, Along }, OrganIndex),
            Site.AppendSheetVertex(Axis, Pigment * 1.12f, { 0.5f, Along }, OrganIndex),
            Site.AppendSheetVertex(Axis + Breadth * Width + Lean - Fall, Margin, { 1.0f, Along }, OrganIndex),
        };
        if (RowIndex > 0u)
        {
            Site.Foliage.AppendQuad(Preceding[0], Preceding[1], Present[1], Present[0]);
            Site.Foliage.AppendQuad(Preceding[1], Preceding[2], Present[2], Present[1]);
        }
        Preceding = Present;
    }
}

// Append one spore bead as a rounded octahedron.
void AppendBead(PlantSite& Site, Axis3D Centre, float Radius, Axis3D Pigment, uint32_t OrganIndex)
{
    const std::array<Axis3D, 6u> Directions {{ { 1.0f, 0.0f, 0.0f }, { 0.0f, 1.0f, 0.0f }, { -1.0f, 0.0f, 0.0f }, { 0.0f, -1.0f, 0.0f }, { 0.0f, 0.0f, 1.0f }, { 0.0f, 0.0f, -1.0f } }};
    const uint32_t First = static_cast<uint32_t>(Site.Foliage.Vertices.size());
    for (const Axis3D& Direction : Directions) (void)Site.AppendSheetVertex(Centre + Direction * Radius, Pigment * (1.0f + 0.18f * Direction.Z), { 0.5f, 0.5f }, OrganIndex);
    for (uint32_t SideIndex = 0u; SideIndex < 4u; ++SideIndex)
    {
        const uint32_t Successor = (SideIndex + 1u) % 4u;
        Site.Foliage.AppendTriangle(First + SideIndex, First + Successor, First + 4u);
        Site.Foliage.AppendTriangle(First + Successor, First + SideIndex, First + 5u);
    }
}

// Append one narrow hair or chaffy scale.
void AppendScale(PlantSite& Site, Axis3D Foot, Axis3D Direction, float Length, float Width, Axis3D Pigment, uint32_t OrganIndex)
{
    const Axis3D   Across = SelectPerpendicular(Direction) * (0.5f * Width);
    const uint32_t Left   = Site.AppendSheetVertex(Foot - Across, Pigment * 0.85f, { 0.0f, 0.0f }, OrganIndex);
    const uint32_t Right  = Site.AppendSheetVertex(Foot + Across, Pigment * 0.85f, { 1.0f, 0.0f }, OrganIndex);
    const uint32_t Tip    = Site.AppendSheetVertex(Foot + Direction * Length, Pigment * 1.15f, { 0.5f, 1.0f }, OrganIndex);
    Site.Foliage.AppendTriangle(Left, Right, Tip);
}

} // namespace

//------------------------------------------------------------------------------------------------------------------------
//                                                      FROND LAMINA
//------------------------------------------------------------------------------------------------------------------------

void FrondLamina::ConstructLamina(PlantSite& Site, const LaminaSite& Leaf, GrowthRandom Random) const
{
    const uint32_t FirstVertex = static_cast<uint32_t>(Site.Foliage.Vertices.size());
    const uint32_t FirstFace   = static_cast<uint32_t>(Site.Foliage.Faces.size());
    const uint32_t OrganIndex  = Site.RegisterOrgan(OrganCategory::Lamina, Leaf.ShootIndex);
    const uint32_t PairCount   = Site.ResolveSegments(Profile.PinnaPairs, 8u);
    const uint32_t StipeSteps  = Site.ResolveSegments(6u, 2u);
    const float    Total       = (Profile.StipeLength + Profile.RachisLength) * Leaf.Scale;
    const float    StipeShare  = Profile.StipeLength / (Profile.StipeLength + Profile.RachisLength);
    const float    Thickening  = std::sqrt(static_cast<float>(Profile.PinnaPairs) / static_cast<float>(PairCount));
    const float    Widening    = Thickening * Site.Configuration.LeafWidth;
    const bool     Fertile     = Random.NextChance(Profile.FertileShare);

    // ① Rachis. Pinnae hang from the same poses the tube is lofted through; the whole frond twists a little on its way out
    ArcProfile Arc {};
    Arc.Length    = Total;
    Arc.Bend      = Random.SampleInterval(Profile.ArchAngle) * Site.Configuration.Arch * RadiansPerDegree;
    Arc.Onset     = Profile.ArchOnset;
    Arc.Sway      = 0.20f * Site.Configuration.Variation;
    Arc.StepCount = PairCount + StipeSteps + 4u;
    std::vector<LeafBasis>   Poses = PlantSite::TraceArc(Leaf.Basis, Arc, Random);
    const float              Twist = 0.45f * Random.NextSigned() * Site.Configuration.Variation;
    const Axis3D             Stalk = HadamardMultiply(Leaf.Pigment, Profile.RachisTint);
    std::vector<TubeStation> Stations;
    for (std::size_t PoseIndex = 0u; PoseIndex < Poses.size(); ++PoseIndex)
    {
        const float Fraction = static_cast<float>(PoseIndex) / static_cast<float>(Poses.size() - 1u);
        LeafBasis&  Pose     = Poses[PoseIndex];
        Pose.Facing   = RotateAround(Pose.Facing, Pose.Heading, Twist * Fraction);
        Pose.Sideways = EvaluateCross(Pose.Heading, Pose.Facing);
        Stations.push_back({ Pose.Origin, Profile.RachisRadius * std::sqrt(Leaf.Scale) * Blend(1.0f, 0.13f, std::pow(Fraction, 0.75f)), WitherToward(Leaf, Blend(Stalk * 0.72f, Stalk, EvaluateRamp(0.0f, 0.5f, Fraction)), 0.7f * Fraction) });
    }
    Site.ConstructTube(Stations, Site.ResolveSegments(Profile.RachisRadius > 0.007f ? 9u : 7u, 3u), Site.RegisterOrgan(OrganCategory::Petiole, Leaf.ShootIndex));

    const auto SamplePose = [&](float Fraction)
    {
        const float       Row    = Saturate(Fraction) * static_cast<float>(Poses.size() - 1u);
        const std::size_t Lower  = std::min(static_cast<std::size_t>(Row), Poses.size() - 2u);
        LeafBasis         Sample = Poses[Lower];
        Sample.Origin = Blend(Poses[Lower].Origin, Poses[Lower + 1u].Origin, Row - static_cast<float>(Lower));
        return Sample;
    };
    for (uint32_t ScaleIndex = 0u; ScaleIndex < Site.ResolveSegments(Profile.ScaleCount, 0u); ++ScaleIndex)
    {
        // 📝 Chaff is densest at the foot of the stalk
        const float     Fraction = StipeShare * 1.2f * std::pow(Random.NextUnit(), 1.7f);
        const LeafBasis Pose     = SamplePose(Fraction);
        const Axis3D    Radial   = RotateAround(Pose.Facing, Pose.Heading, Random.NextUnit() * τ);
        AppendScale(Site, Pose.Origin + Radial * (0.8f * Profile.RachisRadius), NormalizeAxis(Radial * 0.8f + Pose.Heading * Random.NextBetween(0.2f, 1.2f), Radial), Random.NextBetween(0.006f, 0.014f) * Leaf.Scale, 0.0022f, Profile.ScalePigment * Random.NextBetween(0.7f, 1.3f), OrganIndex);
    }
    if (Profile.RachisWing > 0.0f)
    {
        BladePose Wing {};
        for (uint32_t StepIndex = 0u; StepIndex + 1u < PairCount; ++StepIndex)
        {
            const float     Fraction = static_cast<float>(StepIndex) / static_cast<float>(PairCount);
            const LeafBasis Lower    = SamplePose(StipeShare + (1.0f - StipeShare) * Fraction);
            const LeafBasis Upper    = SamplePose(StipeShare + (1.0f - StipeShare) * (Fraction + 1.0f / static_cast<float>(PairCount)));
            Wing.Foot      = Lower.Origin;
            Wing.Outward   = NormalizeAxis(Upper.Origin - Lower.Origin, Lower.Heading);
            Wing.Upper     = NormalizeAxis(RejectFrom(Lower.Facing, Wing.Outward), Lower.Facing);
            Wing.Length    = 1.05f * Mathematics::EvaluateDistance(Lower.Origin, Upper.Origin);
            Wing.HalfWidth = Profile.RachisWing * Leaf.Scale * EvaluateRamp(-0.05f, 0.45f, Fraction);
            AppendBlade(Site, Wing, BladeCut { .TipShape = 9.0f, .FootWidth = 1.0f, .RowCount = 2u }, Leaf.Pigment, OrganIndex);
        }
    }

    // ② Pinnae
    for (uint32_t PairIndex = 0u; PairIndex <= PairCount; ++PairIndex)
    {
        const bool  Terminal = PairIndex == PairCount;
        const float Fraction = Terminal ? 1.0f : (static_cast<float>(PairIndex) + 0.4f) / static_cast<float>(PairCount);
        const float Outline  = Terminal ? 0.16f : std::max(0.05f, Fraction < Profile.WidestPosition
            ? Blend(Profile.FootShare, 1.0f, EvaluateRamp(0.0f, Profile.WidestPosition, Fraction))
            : std::pow(std::max(0.0f, 1.0f - std::pow((Fraction - Profile.WidestPosition) / (1.0f - Profile.WidestPosition), Profile.TipExponent)), 0.85f));
        for (uint32_t Half = 0u; Half < (Terminal ? 1u : 2u); ++Half)
        {
            const float     Side    = Half == 0u ? 1.0f : -1.0f;
            const LeafBasis Origin  = SamplePose(StipeShare + (1.0f - StipeShare) * (Fraction + 0.012f * static_cast<float>(Half)));
            const float     Opening = Terminal ? 0.0f : (Profile.PinnaAngle * Blend(1.08f, 0.58f, Fraction) + 5.0f * Random.NextSigned()) * RadiansPerDegree;
            const Axis3D    Rolled  = RotateAround(Origin.Facing, Origin.Heading, 0.16f * Random.NextSigned());

            BladePose Pose {};
            Pose.Foot      = Origin.Origin;
            Pose.Outward   = NormalizeAxis(Origin.Heading * std::cos(Opening) + Origin.Sideways * (Side * std::sin(Opening)) + Origin.Facing * (Profile.PinnaLift + 0.09f * Random.NextSigned()), Origin.Heading);
            Pose.Upper     = NormalizeAxis(RejectFrom(Rolled, Pose.Outward), Origin.Facing);
            Pose.Sweep     = NormalizeAxis(RejectFrom(RejectFrom(Origin.Heading, Pose.Outward), Pose.Upper), Origin.Heading);
            Pose.Length    = std::max(0.006f, Profile.PinnaLength * Leaf.Scale * Outline * Random.NextBetween(0.92f, 1.06f));
            Pose.HalfWidth = 0.5f * Profile.PinnaWidth * Leaf.Scale * std::pow(Outline, 0.55f) * Widening;
            Pose.Droop     = Profile.PinnaDroop * Random.NextBetween(0.5f, 1.5f) * Site.Configuration.Arch;
            Pose.Curve     = Profile.PinnaSweep;
            const Axis3D Pigment = WitherToward(Leaf, Leaf.Pigment * Random.NextBetween(0.91f, 1.09f), StipeShare + (1.0f - StipeShare) * Fraction);

            if (Fertile && Fraction >= Profile.FertileStart)
            {
                // 📝 Spore-bearing pinnae lose their green tissue and shrink into short, branched strings of beads
                const float    Extent    = 0.42f * Pose.Length;
                const uint32_t BeadCount = Site.ResolveSegments(static_cast<uint32_t>(std::clamp(Extent / (1.5f * Profile.BeadRadius), 4.0f, 34.0f)), 4u);
                Pose.Outward = NormalizeAxis(Pose.Outward + Origin.Heading * 0.9f, Pose.Outward);
                Pose.Upper   = NormalizeAxis(RejectFrom(Pose.Upper, Pose.Outward), Origin.Facing);
                const Axis3D Breadth = EvaluateCross(Pose.Outward, Pose.Upper);
                for (uint32_t BeadIndex = 0u; BeadIndex < BeadCount; ++BeadIndex)
                {
                    const float  Along = (static_cast<float>(BeadIndex) + 0.5f) / static_cast<float>(BeadCount);
                    const Axis3D Axis  = Pose.Foot + Pose.Outward * (Extent * Along);
                    for (const float Flank : { -1.0f, 0.0f, 1.0f })
                    {
                        const float Reach = Profile.BeadRadius * Leaf.Scale * 1.7f * Blend(1.3f, 0.5f, Along);
                        AppendBead(Site, Axis + Breadth * (Flank * Reach) + Pose.Upper * (Reach * 0.5f * Random.NextSigned()), Profile.BeadRadius * Leaf.Scale * Random.NextBetween(0.8f, 1.2f), Profile.FertilePigment * Random.NextBetween(0.75f, 1.25f), OrganIndex);
                    }
                }
                continue;
            }
            if (Profile.PinnuleCount == 0u || Terminal)
            {
                AppendBlade(Site, Pose, Profile.Cut, Pigment, OrganIndex);
                continue;
            }

            // 📝 Bipinnate: the pinna is a wiry axis whose pinnules shorten toward its tip, ending in one leaflet
            const uint32_t PinnuleCount = std::max(3u, static_cast<uint32_t>(static_cast<float>(Site.ResolveSegments(Profile.PinnuleCount, 3u)) * std::sqrt(Outline) + 0.5f));
            const Axis3D   Breadth      = EvaluateCross(Pose.Outward, Pose.Upper);
            const float    PinnuleScale = Leaf.Scale * std::pow(Outline, 0.6f);
            const std::array<TubeStation, 3u> Wire
            {{
                { EvaluateMidrib(Pose, 0.0f), 0.26f * Profile.RachisRadius * std::sqrt(Leaf.Scale), Stalk },
                { EvaluateMidrib(Pose, 0.5f), 0.18f * Profile.RachisRadius * std::sqrt(Leaf.Scale), Stalk },
                { EvaluateMidrib(Pose, 1.0f), 0.08f * Profile.RachisRadius * std::sqrt(Leaf.Scale), Stalk },
            }};
            Site.ConstructTube(Wire, 3u, OrganIndex);
            for (uint32_t PinnuleIndex = 0u; PinnuleIndex <= PinnuleCount; ++PinnuleIndex)
            {
                const float Along = (static_cast<float>(PinnuleIndex) + 0.5f) / (static_cast<float>(PinnuleCount) + 0.5f);
                const float Size  = PinnuleScale * std::pow(std::max(0.05f, 1.0f - std::pow(Along, 2.2f)), 0.6f) * Blend(0.86f, 1.0f, EvaluateRamp(0.0f, 0.25f, Along));
                for (const float Flank : { 1.0f, -1.0f })
                {
                    const bool  Ending = PinnuleIndex == PinnuleCount;
                    const float Tilt   = Ending ? 0.0f : (Profile.PinnuleAngle * Blend(1.0f, 0.72f, Along) + 6.0f * Random.NextSigned()) * RadiansPerDegree;
                    BladePose   Leaflet {};
                    Leaflet.Foot      = EvaluateMidrib(Pose, std::min(1.0f, Along + (Flank > 0.0f ? 0.0f : 0.012f)));
                    Leaflet.Outward   = NormalizeAxis(Pose.Outward * std::cos(Tilt) + Breadth * (Flank * std::sin(Tilt)) + Pose.Upper * (0.05f + 0.10f * Random.NextSigned()), Pose.Outward);
                    Leaflet.Upper     = NormalizeAxis(RejectFrom(Pose.Upper, Leaflet.Outward), Pose.Upper);
                    Leaflet.Sweep     = NormalizeAxis(RejectFrom(RejectFrom(Pose.Outward, Leaflet.Outward), Leaflet.Upper), Pose.Outward);
                    Leaflet.Length    = Profile.PinnuleLength * std::max(0.25f * PinnuleScale, Size) * Random.NextBetween(0.90f, 1.08f);
                    Leaflet.HalfWidth = 0.5f * Profile.PinnuleWidth * std::max(0.35f * PinnuleScale, Size) * Widening;
                    Leaflet.Droop     = 0.14f;
                    Leaflet.Curve     = 0.10f;
                    AppendBlade(Site, Leaflet, Profile.Cut, Pigment * Random.NextBetween(0.94f, 1.06f), OrganIndex);
                    if (Ending) break;
                }
            }
        }
    }
    Site.Foliage.EvaluateNormals(FirstVertex, FirstFace);
    ++Site.Statistics.LaminaCount;
}

//------------------------------------------------------------------------------------------------------------------------
//                                                     CROZIER LAMINA
//------------------------------------------------------------------------------------------------------------------------

void CrozierLamina::ConstructLamina(PlantSite& Site, const LaminaSite& Leaf, GrowthRandom Random) const
{
    const uint32_t FirstVertex = static_cast<uint32_t>(Site.Foliage.Vertices.size());
    const uint32_t FirstFace   = static_cast<uint32_t>(Site.Foliage.Faces.size());
    const uint32_t OrganIndex  = Site.RegisterOrgan(OrganCategory::Lamina, Leaf.ShootIndex);
    const uint32_t StemSteps   = Site.ResolveSegments(8u, 3u);
    const uint32_t CoilSteps   = Site.ResolveSegments(52u, 14u);
    const float    StemLength  = std::max(0.02f, Random.SampleInterval(Profile.StemLength)) * Leaf.Scale;
    const float    Unrolled    = Random.NextBetween(0.72f, 1.0f); // 📝 Later fiddleheads have already released their outer winding

    ArcProfile Arc {};
    Arc.Length    = StemLength;
    Arc.Bend      = 8.0f * RadiansPerDegree;
    Arc.StepCount = StemSteps;
    std::vector<LeafBasis> Poses = PlantSite::TraceArc(Leaf.Basis, Arc, Random);
    const float            Δφ    = Profile.Turns * Unrolled * τ / static_cast<float>(CoilSteps);
    for (uint32_t StepIndex = 0u; StepIndex < CoilSteps; ++StepIndex)
    {
        const float Fraction = static_cast<float>(StepIndex) / static_cast<float>(CoilSteps);
        LeafBasis   Pose     = Poses.back();
        PitchBasis(Pose, -Δφ); // 📝 Fiddleheads coil toward their upper side
        Pose.Origin = Pose.Origin + Pose.Heading * (Profile.CoilRadius * Leaf.Scale * Blend(1.0f, 0.16f, std::pow(Fraction, 0.8f)) * Δφ) + Pose.Sideways * (0.0006f * Leaf.Scale * static_cast<float>(StepIndex & 1u));
        Poses.push_back(Pose);
    }

    std::vector<TubeStation> Stations;
    for (std::size_t PoseIndex = 0u; PoseIndex < Poses.size(); ++PoseIndex)
    {
        const float Fraction = static_cast<float>(PoseIndex) / static_cast<float>(Poses.size() - 1u);
        Stations.push_back({ Poses[PoseIndex].Origin, Profile.StemRadius * std::sqrt(Leaf.Scale) * Blend(1.05f, 0.42f, Fraction), Leaf.Pigment * Blend(0.70f, 1.10f, Fraction) });
    }
    Site.ConstructTube(Stations, Site.ResolveSegments(8u, 4u), Site.RegisterOrgan(OrganCategory::Petiole, Leaf.ShootIndex));

    // ① Folded pinnae clasp both flanks of the coil
    for (uint32_t BudIndex = 0u; BudIndex < Site.ResolveSegments(Profile.BudCount, 6u); ++BudIndex)
    {
        const float     Fraction = (static_cast<float>(BudIndex) + 0.5f) / static_cast<float>(Site.ResolveSegments(Profile.BudCount, 6u));
        const LeafBasis Pose     = Poses[StemSteps + static_cast<std::size_t>(Fraction * static_cast<float>(CoilSteps - 1u))];
        for (const float Side : { 1.0f, -1.0f })
        {
            BladePose Bud {};
            Bud.Foot      = Pose.Origin + Pose.Sideways * (Side * 0.6f * Profile.StemRadius * Leaf.Scale);
            Bud.Outward   = NormalizeAxis(Pose.Sideways * (0.65f * Side) + Pose.Facing * 0.9f + Pose.Heading * 0.35f, Pose.Facing);
            Bud.Upper     = NormalizeAxis(RejectFrom(Pose.Sideways * -Side, Bud.Outward), Pose.Heading);
            Bud.Length    = Profile.BudLength * Leaf.Scale * Blend(1.0f, 0.45f, Fraction);
            Bud.HalfWidth = 0.26f * Bud.Length;
            Bud.Droop     = -0.45f;
            AppendBlade(Site, Bud, BladeCut { .RowCount = 4u }, Leaf.Pigment * Random.NextBetween(0.9f, 1.15f), OrganIndex);
        }
    }

    // ② Wool or scales
    for (uint32_t WoolIndex = 0u; WoolIndex < Site.ResolveSegments(Profile.WoolCount, 0u); ++WoolIndex)
    {
        const std::size_t PoseIndex = std::min(static_cast<std::size_t>(Random.NextUnit() * static_cast<float>(Poses.size())), Poses.size() - 1u);
        const LeafBasis&  Pose      = Poses[PoseIndex];
        const Axis3D      Radial    = RotateAround(Pose.Facing, Pose.Heading, Random.NextUnit() * τ);
        AppendScale(Site, Pose.Origin + Radial * (0.8f * Stations[PoseIndex].Radius), NormalizeAxis(Radial + Pose.Heading * (0.8f * Random.NextSigned()), Radial), Profile.WoolLength * Leaf.Scale * Random.NextBetween(0.5f, 1.3f), 0.0009f, Profile.WoolPigment * Random.NextBetween(0.75f, 1.25f), OrganIndex);
    }
    Site.Foliage.EvaluateNormals(FirstVertex, FirstFace);
    ++Site.Statistics.LaminaCount;
}

} // namespace Frontier::GeometrySpace::Herbaceous
