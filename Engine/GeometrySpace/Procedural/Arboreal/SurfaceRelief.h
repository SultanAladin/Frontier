/*============================================================================================================================================
                                                              SURFACERELIEF.H
============================================================================================================================================*/
// 🧩 Modelled section relief: buttress flutes, swollen feet, bark furrows, stem undulation, fused strands and shed bark

#pragma once

//------------------------------------------------------------------------------------------------------------------------
//                                                        INCLUDES
//------------------------------------------------------------------------------------------------------------------------

#include "Engine/GeometrySpace/Procedural/Arboreal/GrowthSite.h"

namespace Frontier::GeometrySpace::Arboreal
{

//------------------------------------------------------------------------------------------------------------------------
//                                                     BUTTRESS FLUTING
//------------------------------------------------------------------------------------------------------------------------

// 📝 Raises one ridge per ButtressLobe; the space between ridges stays hollow, which cuts the deep flutes of old cypress
struct ButtressProfile
{
    float FlareRadius = 0.80f; // [m]     - Outward growth at the soil line
    float FlareHeight = 1.60f; // [m]     - Height over which the flare fades
    float FlareShape  = 1.15f; // [-]     - 1 = exponential, higher = rounder shoulder
    float ValleyDepth = 0.60f; // [0-1]   - Share of the flare missing between ridges
    float FluteClimb  = 3.50f; // [m]     - Height over which shallow flutes continue up the bole
    float FluteDepth  = 0.14f; // [-]     - Depth of those flutes relative to the wood radius
    float Twist       = 0.05f; // [rad/m] - Spiral grain of the ridges
};

class ButtressFluting final : public ISurfaceRelief
{
public:
    explicit ButtressFluting(ButtressProfile Settings) : Profile(Settings) {}
    void Accumulate(const ReliefQuery& Query, ReliefSample& Sample) const noexcept override;

private:
    ButtressProfile Profile {};
};

//------------------------------------------------------------------------------------------------------------------------
//                                                      BASAL SWELLING
//------------------------------------------------------------------------------------------------------------------------

// 📝 Positive swell grows the bottle foot of tupelo; negative swell pinches the bole where stilt roots take over its load
struct SwellingProfile
{
    float SwellRadius    = 0.55f; // [m]   - Outward growth at the soil line
    float SwellHeight    = 2.60f; // [m]   - Height of the shoulder where the bole returns to normal girth
    float ShoulderShape  = 1.30f; // [-]   - Higher values tighten the bottle neck
    float RelativeSwell  = 0.0f;  // [-]   - Additional growth relative to the wood radius (may be negative)
    float LobeModulation = 0.18f; // [0-1] - How much the buttress lobes show through
};

class BasalSwelling final : public ISurfaceRelief
{
public:
    explicit BasalSwelling(SwellingProfile Settings) : Profile(Settings) {}
    void Accumulate(const ReliefQuery& Query, ReliefSample& Sample) const noexcept override;

private:
    SwellingProfile Profile {};
};

//------------------------------------------------------------------------------------------------------------------------
//                                                       BARK FURROWS
//------------------------------------------------------------------------------------------------------------------------

// 📝 The zero set of lattice noise forms a closed network of cracks; stretching it along the pith yields bark plates
struct FurrowProfile
{
    float Depth      = 0.012f; // [m]   - Furrow depth on a mature bole
    float Frequency  = 11.0f;  // [1/m] - Plates per metre around the stem
    float Elongation = 5.0f;   // [-]   - Plate length : width
    float CrackWidth = 0.20f;  // [0-1] - Share of a plate taken by the furrow
    float FullRadius = 0.28f;  // [m]   - Wood radius at which bark reaches full depth
};

class BarkFurrow final : public ISurfaceRelief
{
public:
    explicit BarkFurrow(FurrowProfile Settings) : Profile(Settings) {}
    void Accumulate(const ReliefQuery& Query, ReliefSample& Sample) const noexcept override;

private:
    FurrowProfile Profile {};
};

//------------------------------------------------------------------------------------------------------------------------
//                                                      STEM UNDULATION
//------------------------------------------------------------------------------------------------------------------------

struct UndulationProfile
{
    float Amplitude   = 0.07f; // [-]   - Bulge height relative to the wood radius
    float Frequency   = 1.6f;  // [1/m] - Bulges per metre
    float BurlHeight  = 0.22f; // [-]   - Height of occasional burls relative to the wood radius
    float BurlShare   = 0.16f; // [0-1] - How readily burls form
};

class StemUndulation final : public ISurfaceRelief
{
public:
    explicit StemUndulation(UndulationProfile Settings) : Profile(Settings) {}
    void Accumulate(const ReliefQuery& Query, ReliefSample& Sample) const noexcept override;

private:
    UndulationProfile Profile {};
};

//------------------------------------------------------------------------------------------------------------------------
//                                                       STRAND FUSION
//------------------------------------------------------------------------------------------------------------------------

// 📝 Reads as a bole that was once many separate roots: rounded columns wind upward and merge
struct StrandProfile
{
    float StrandCount  = 9.0f;  // [cnt]  - Columns around the bole
    float StrandHeight = 0.26f; // [-]    - Relief relative to the wood radius
    float Winding      = 0.55f; // [rad]  - Sideways swing of each column
    float FadeHeight   = 6.5f;  // [m]    - Height at which columns dissolve into the crown
};

class StrandFusion final : public ISurfaceRelief
{
public:
    explicit StrandFusion(StrandProfile Settings) : Profile(Settings) {}
    void Accumulate(const ReliefQuery& Query, ReliefSample& Sample) const noexcept override;

private:
    StrandProfile Profile {};
};

//------------------------------------------------------------------------------------------------------------------------
//                                                        SHED BARK
//------------------------------------------------------------------------------------------------------------------------

struct SheddingProfile
{
    float Thickness = 0.016f; // [m]   - Step between bark and bare sapwood
    float Coverage  = 0.55f;  // [0-1] - Share of the surface already bare
    float Frequency = 1.4f;   // [1/m] - Patches per metre
};

class BarkShedding final : public ISurfaceRelief
{
public:
    explicit BarkShedding(SheddingProfile Settings) : Profile(Settings) {}
    void Accumulate(const ReliefQuery& Query, ReliefSample& Sample) const noexcept override;

private:
    SheddingProfile Profile {};
};

} // namespace Frontier::GeometrySpace::Arboreal
