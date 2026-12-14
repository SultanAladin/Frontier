/*============================================================================================================================================
                                                          RENDERMATH.JS
============================================================================================================================================*/
// 🧩 Minimal column-major 4x4 matrix and vector routines for orbit cameras and model transforms.

export function CreateIdentityMatrix()
{
    const Output = new Float32Array(16);
    Output[0] = 1;
    Output[5] = 1;
    Output[10] = 1;
    Output[15] = 1;
    return Output;
}

export function MultiplyMatrices(Left, Right)
{
    const Output = new Float32Array(16);
    for (let Column = 0; Column < 4; Column++)
    {
        for (let Row = 0; Row < 4; Row++)
        {
            let Accumulator = 0;
            for (let Step = 0; Step < 4; Step++)
            {
                Accumulator += Left[Step * 4 + Row] * Right[Column * 4 + Step];
            }
            Output[Column * 4 + Row] = Accumulator;
        }
    }
    return Output;
}

export function BuildTranslationScale(Scale, Translation)
{
    const Output = CreateIdentityMatrix();
    Output[0] = Scale;
    Output[5] = Scale;
    Output[10] = Scale;
    Output[12] = Translation[0];
    Output[13] = Translation[1];
    Output[14] = Translation[2];
    return Output;
}

export function BuildRotationY(Angle)
{
    const Output = CreateIdentityMatrix();
    const Cosine = Math.cos(Angle);
    const Sine = Math.sin(Angle);
    Output[0] = Cosine;
    Output[2] = -Sine;
    Output[8] = Sine;
    Output[10] = Cosine;
    return Output;
}

export function BuildRotationX(Angle)
{
    const Output = CreateIdentityMatrix();
    const Cosine = Math.cos(Angle);
    const Sine = Math.sin(Angle);
    Output[5] = Cosine;
    Output[6] = Sine;
    Output[9] = -Sine;
    Output[10] = Cosine;
    return Output;
}

export function BuildPerspective(FieldOfViewRadians, Aspect, Near, Far)
{
    const Output = new Float32Array(16);
    const Focal = 1 / Math.tan(FieldOfViewRadians / 2);
    Output[0] = Focal / Aspect;
    Output[5] = Focal;
    Output[10] = (Far + Near) / (Near - Far);
    Output[11] = -1;
    Output[14] = (2 * Far * Near) / (Near - Far);
    return Output;
}

export function BuildLookAt(Eye, Target, Up)
{
    const ZAxis = NormalizeVector([Eye[0] - Target[0], Eye[1] - Target[1], Eye[2] - Target[2]]);
    const XAxis = NormalizeVector(CrossVector(Up, ZAxis));
    const YAxis = CrossVector(ZAxis, XAxis);
    const Output = new Float32Array(16);
    Output[0] = XAxis[0];
    Output[1] = YAxis[0];
    Output[2] = ZAxis[0];
    Output[4] = XAxis[1];
    Output[5] = YAxis[1];
    Output[6] = ZAxis[1];
    Output[8] = XAxis[2];
    Output[9] = YAxis[2];
    Output[10] = ZAxis[2];
    Output[12] = -DotVector(XAxis, Eye);
    Output[13] = -DotVector(YAxis, Eye);
    Output[14] = -DotVector(ZAxis, Eye);
    Output[15] = 1;
    return Output;
}

export function NormalizeVector(Vector)
{
    const Magnitude = Math.hypot(Vector[0], Vector[1], Vector[2]) || 1;
    return [Vector[0] / Magnitude, Vector[1] / Magnitude, Vector[2] / Magnitude];
}

export function CrossVector(Left, Right)
{
    return [
        Left[1] * Right[2] - Left[2] * Right[1],
        Left[2] * Right[0] - Left[0] * Right[2],
        Left[0] * Right[1] - Left[1] * Right[0],
    ];
}

export function DotVector(Left, Right)
{
    return Left[0] * Right[0] + Left[1] * Right[1] + Left[2] * Right[2];
}

// Orbit camera around a target point in spherical coordinates.
export function BuildOrbitCamera(Azimuth, Elevation, Distance, Target, FieldOfViewRadians, Aspect)
{
    const ClampedElevation = Math.max(-1.45, Math.min(1.45, Elevation));
    const Horizontal = Math.cos(ClampedElevation) * Distance;
    const Eye = [
        Target[0] + Math.sin(Azimuth) * Horizontal,
        Target[1] + Math.sin(ClampedElevation) * Distance,
        Target[2] + Math.cos(Azimuth) * Horizontal,
    ];
    const View = BuildLookAt(Eye, Target, [0, 1, 0]);
    const Projection = BuildPerspective(FieldOfViewRadians, Aspect, 0.02, 40);
    return {
        Eye,
        View,
        Projection,
        ViewProjection: MultiplyMatrices(Projection, View),
    };
}
