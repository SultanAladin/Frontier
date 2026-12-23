/*============================================================================================================================================
                                                              FERNBLUEPRINT.H
============================================================================================================================================*/
// 🧩 Fern leaves: pinnate to bipinnate fronds with rounded lobes, fertile pinnae and chaffy stalks, and unrolling fiddleheads

#pragma once

//------------------------------------------------------------------------------------------------------------------------
//                                                        INCLUDES
//------------------------------------------------------------------------------------------------------------------------

#include "Engine/GeometrySpace/Procedural/Herbaceous/PlantSpecies.h"

namespace Frontier::GeometrySpace::Herbaceous
{

//------------------------------------------------------------------------------------------------------------------------
//                                                      FROND LAMINA
//------------------------------------------------------------------------------------------------------------------------

// 📝 One blade carries a whole frond, a pinna or a pinnule alike: a curved midrib with margins that swing between sinus and lobe
struct BladeCut
{
    uint32_t LobeCount  = 0u;    // [cnt] - Lobes on each side, 0 = undivided
    float    LobeDepth  = 0.60f; // [0-1] - Depth of the cuts toward the midrib
    float    LobeLean   = 0.35f; // [-]   - Forward lean of the lobes relative to the half width
    float    ToothDepth = 0.0f;  // [0-1] - Fine teeth along an undivided margin
    float    TipShape   = 2.4f;  // [-]   - Higher values keep the blade broad until close to its tip
    float    FootWidth  = 0.85f; // [-]   - Width at the foot relative to the widest part
    uint32_t RowCount   = 9u;    // [cnt] - Rows of an undivided blade at hero detail
};

struct FrondProfile
{
    float          StipeLength    = 0.28f;          // [m]   - Bare stalk below the first pinna
    float          RachisLength   = 0.85f;          // [m]   - Leafy part
    float          RachisRadius   = 0.0042f;        // [m]   - Stalk thickness at the foot
    uint32_t       PinnaPairs     = 22u;            // [cnt] - Pinna pairs
    float          PinnaLength    = 0.125f;         // [m]   - Longest pinna
    float          PinnaWidth     = 0.030f;         // [m]   - Pinna width
    float          WidestPosition = 0.40f;          // [0-1] - Position of the longest pinnae
    float          FootShare      = 0.55f;          // [-]   - Length of the lowest pinnae relative to the longest
    float          TipExponent    = 1.7f;           // [-]   - 1 = triangular frond tip, higher = abruptly rounded
    float          PinnaAngle     = 74.0f;          // [°]   - Opening between rachis and pinna
    float          PinnaLift      = 0.16f;          // [-]   - Shallow V between both ranks
    float          PinnaDroop     = 0.22f;          // [-]   - Sag of the pinna tips
    float          PinnaSweep     = 0.10f;          // [-]   - Bend of the pinnae toward the frond tip
    BladeCut       Cut            {};               // [-]   - Margin of pinnae, or of pinnules when PinnuleCount > 0
    uint32_t       PinnuleCount   = 0u;             // [cnt] - Separate leaflets per side of a pinna (bipinnate fronds)
    float          PinnuleLength  = 0.045f;         // [m]   - Longest pinnule
    float          PinnuleWidth   = 0.014f;         // [m]   - Pinnule width
    float          PinnuleAngle   = 72.0f;          // [°]   - Opening between pinna axis and pinnule
    float          RachisWing     = 0.0f;           // [m]   - Leafy wing along the rachis (sensitive fern)
    GrowthInterval ArchAngle      { 62.0f, 22.0f }; // [°]   - Bend of the rachis
    float          ArchOnset      = 1.7f;           // [-]   - Concentration of the bend near the tip
    float          FertileShare   = 0.0f;           // [0-1] - Fronds that carry spores
    float          FertileStart   = 0.0f;           // [0-1] - Position above which pinnae of such fronds contract into spore beads
    float          BeadRadius     = 0.0016f;        // [m]   - Spore bead
    Axis3D         FertilePigment { 0.20f, 0.08f, 0.03f };  // [0-1] - Spore beads
    uint32_t       ScaleCount     = 0u;             // [cnt] - Chaffy scales on the stalk
    Axis3D         ScalePigment   { 0.22f, 0.11f, 0.045f }; // [0-1] - Chaffy scales
    Axis3D         RachisTint     { 0.95f, 0.80f, 0.55f };  // [-]   - Pigment multiplier of the stalk
};

class FrondLamina final : public ILaminaBlueprint
{
public:
    explicit FrondLamina(FrondProfile Settings) : Profile(Settings) {}

    void ConstructLamina(PlantSite& Site, const LaminaSite& Leaf, GrowthRandom Random) const override;
    [[nodiscard]] float EstimateRadius() const noexcept override { return 0.7f * (Profile.StipeLength + Profile.RachisLength); }

private:
    FrondProfile Profile {};
};

//------------------------------------------------------------------------------------------------------------------------
//                                                     CROZIER LAMINA
//------------------------------------------------------------------------------------------------------------------------

// 📝 Fiddlehead: the young frond unrolls from a spiral whose radius shrinks toward the centre, wrapped in wool or scales
struct CrozierProfile
{
    GrowthInterval StemLength   { 0.16f, 0.09f };           // [m]   - Straight stalk below the coil
    float          StemRadius   = 0.0050f;                  // [m]   - Stalk thickness
    float          CoilRadius   = 0.021f;                   // [m]   - Outer radius of the coil
    float          Turns        = 2.3f;                     // [-]   - Windings
    uint32_t       BudCount     = 22u;                      // [cnt] - Folded pinnae on each side of the coil
    float          BudLength    = 0.011f;                   // [m]   - Folded pinna
    uint32_t       WoolCount    = 140u;                     // [cnt] - Hairs or scales
    float          WoolLength   = 0.007f;                   // [m]   - Hair length
    Axis3D         WoolPigment  { 0.42f, 0.24f, 0.10f };    // [0-1] - Hairs or scales
};

class CrozierLamina final : public ILaminaBlueprint
{
public:
    explicit CrozierLamina(CrozierProfile Settings) : Profile(Settings) {}

    void ConstructLamina(PlantSite& Site, const LaminaSite& Leaf, GrowthRandom Random) const override;
    [[nodiscard]] float EstimateRadius() const noexcept override { return 2.0f * Profile.CoilRadius; }

private:
    CrozierProfile Profile {};
};

} // namespace Frontier::GeometrySpace::Herbaceous
