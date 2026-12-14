/*============================================================================================================================================
                                                          FISHRENDERER.JS
============================================================================================================================================*/
// 🧩 WebGL2 renderer for procedural sea fish: shader compilation, VAO upload, uniform binding, underwater backdrop and stable readback for captures.

import {
    FishVertexSource,
    FishFragmentSource,
    BackgroundVertexSource,
    BackgroundFragmentSource,
    MaxFinStyles,
} from "./FishShaders.js";
import { NormalizeSpeciesSpecification, ClampSwimSettings } from "./FishSchema.js";
import { BuildFishGeometry } from "./FishGeometry.js";
import { BuildOrbitCamera, BuildRotationY, MultiplyMatrices } from "./RenderMath.js";
import { DecodeHexLinear, ClampRange } from "./ProfileCurves.js";

//------------------------------------------------------------------------------------------------------------------------
//                                                    DEFAULT ENVIRONMENT PRESETS
//------------------------------------------------------------------------------------------------------------------------

export const EnvironmentPresets = {
    DeepReef: {
        Name: "Deep reef",
        WaterTop: "#1d6d86",
        WaterBottom: "#04131f",
        WaterGlow: "#7fd4e8",
        RayColour: "#b8ecf5",
        WaterParams: [0.55, 0.35, 0.8, 0.55],
        KeyDirection: [0.35, 0.92, 0.42],
        KeyColour: "#fff3dc",
        FillDirection: [-0.55, 0.1, 0.55],
        FillColour: "#3f7fa6",
        RimDirection: [-0.2, 0.45, -0.85],
        RimColour: "#9fe6ff",
        EnvironmentTop: "#7fb8c9",
        EnvironmentBottom: "#0a2434",
    },
    Abyss: {
        Name: "Abyssal night",
        WaterTop: "#0a1f36",
        WaterBottom: "#01050c",
        WaterGlow: "#2b7fa8",
        RayColour: "#4f9fc4",
        WaterParams: [0.18, 0.1, 1.0, 0.72],
        KeyDirection: [0.25, 0.9, 0.45],
        KeyColour: "#bfe6ff",
        FillDirection: [-0.5, -0.1, 0.4],
        FillColour: "#1a4560",
        RimDirection: [-0.2, 0.3, -0.9],
        RimColour: "#6fd0ff",
        EnvironmentTop: "#33627d",
        EnvironmentBottom: "#020a14",
    },
    ClearLagoon: {
        Name: "Clear lagoon",
        WaterTop: "#2ea8b8",
        WaterBottom: "#0d5a70",
        WaterGlow: "#bff3f2",
        RayColour: "#e6fffd",
        WaterParams: [0.85, 0.65, 0.35, 0.4],
        KeyDirection: [0.42, 0.88, 0.32],
        KeyColour: "#fff8e8",
        FillDirection: [-0.6, 0.15, 0.55],
        FillColour: "#5fc3cf",
        RimDirection: [-0.25, 0.5, -0.8],
        RimColour: "#d6fbff",
        EnvironmentTop: "#a8dfe4",
        EnvironmentBottom: "#1b6a7c",
    },
    Studio: {
        Name: "Dark studio",
        WaterTop: "#1b2129",
        WaterBottom: "#070a0e",
        WaterGlow: "#63748a",
        RayColour: "#8fa3bd",
        WaterParams: [0.22, 0.12, 0.55, 0.6],
        KeyDirection: [0.4, 0.85, 0.4],
        KeyColour: "#ffffff",
        FillDirection: [-0.5, 0.25, 0.55],
        FillColour: "#7a90a8",
        RimDirection: [-0.25, 0.55, -0.8],
        RimColour: "#c8dcf0",
        EnvironmentTop: "#8a97a6",
        EnvironmentBottom: "#121820",
    },
};

//------------------------------------------------------------------------------------------------------------------------
//                                                    GL HELPERS
//------------------------------------------------------------------------------------------------------------------------

function CompileShader(Gl, Type, Source, Label)
{
    const Shader = Gl.createShader(Type);
    Gl.shaderSource(Shader, Source);
    Gl.compileShader(Shader);
    if (!Gl.getShaderParameter(Shader, Gl.COMPILE_STATUS))
    {
        const Information = Gl.getShaderInfoLog(Shader);
        console.error(`${Label} shader compilation failed: ${Information}`);
        if (typeof globalThis.__SeaFishShaderErrors !== "undefined") globalThis.__SeaFishShaderErrors.push(`${Label} shader: ${Information}`);
        Gl.deleteShader(Shader);
        throw new Error(`${Label} shader compilation failed: ${Information}`);
    }
    return Shader;
}

function LinkProgram(Gl, VertexSource, FragmentSource, Label)
{
    const Vertex = CompileShader(Gl, Gl.VERTEX_SHADER, VertexSource, `${Label} vertex`);
    const Fragment = CompileShader(Gl, Gl.FRAGMENT_SHADER, FragmentSource, `${Label} fragment`);
    const Program = Gl.createProgram();
    Gl.attachShader(Program, Vertex);
    Gl.attachShader(Program, Fragment);
    Gl.linkProgram(Program);
    if (!Gl.getProgramParameter(Program, Gl.LINK_STATUS))
    {
        console.error(`${Label} program link failed: ${Gl.getProgramInfoLog(Program)}`);
        if (typeof globalThis.__SeaFishShaderErrors !== "undefined") globalThis.__SeaFishShaderErrors.push(`${Label} link: ${Gl.getProgramInfoLog(Program)}`);
        const Information = Gl.getProgramInfoLog(Program);
        Gl.deleteProgram(Program);
        throw new Error(`${Label} program link failed: ${Information}`);
    }
    Gl.deleteShader(Vertex);
    Gl.deleteShader(Fragment);
    const Uniforms = {};
    const UniformCount = Gl.getProgramParameter(Program, Gl.ACTIVE_UNIFORMS);
    for (let Index = 0; Index < UniformCount; Index++)
    {
        const ActiveUniform = Gl.getActiveUniform(Program, Index);
        if (!ActiveUniform) continue;
        const Name = ActiveUniform.name.replace(/\[0\]$/, "");
        Uniforms[Name] = Gl.getUniformLocation(Program, ActiveUniform.name);
    }
    return { Program, Uniforms };
}

function DecodeEnvironment(Preset)
{
    return {
        WaterTop: DecodeHexLinear(Preset.WaterTop),
        WaterBottom: DecodeHexLinear(Preset.WaterBottom),
        WaterGlow: DecodeHexLinear(Preset.WaterGlow),
        RayColour: DecodeHexLinear(Preset.RayColour),
        WaterParams: Preset.WaterParams.slice(),
        KeyDirection: Preset.KeyDirection,
        KeyColour: DecodeHexLinear(Preset.KeyColour),
        FillDirection: Preset.FillDirection,
        FillColour: DecodeHexLinear(Preset.FillColour),
        RimDirection: Preset.RimDirection,
        RimColour: DecodeHexLinear(Preset.RimColour),
        EnvironmentTop: DecodeHexLinear(Preset.EnvironmentTop),
        EnvironmentBottom: DecodeHexLinear(Preset.EnvironmentBottom),
    };
}

//------------------------------------------------------------------------------------------------------------------------
//                                                    RENDERER
//------------------------------------------------------------------------------------------------------------------------

export class FishRenderer
{
    constructor(Gl)
    {
        this.Gl = Gl;
        this.FishShader = LinkProgram(Gl, FishVertexSource, FishFragmentSource, "Fish");
        this.BackgroundShader = LinkProgram(Gl, BackgroundVertexSource, BackgroundFragmentSource, "Background");
        this.CurrentGeometry = null;
        this.CurrentSpecification = null;
        this.PartBuffers = [];
        this.FinStyleBuffer = Gl.createBuffer();
        this.GlowBuffer = Gl.createBuffer();
        this.PaletteBuffer = Gl.createBuffer();
        this.EyeCentreBuffer = Gl.createBuffer();
        this.EyeAxisBuffer = Gl.createBuffer();
        this.BackgroundBuffer = Gl.createBuffer();
        Gl.bindBuffer(Gl.ARRAY_BUFFER, this.BackgroundBuffer);
        Gl.bufferData(Gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), Gl.STATIC_DRAW);
        this.BackgroundVertexArray = Gl.createVertexArray();
        Gl.bindVertexArray(this.BackgroundVertexArray);
        Gl.bindBuffer(Gl.ARRAY_BUFFER, this.BackgroundBuffer);
        Gl.enableVertexAttribArray(0);
        Gl.vertexAttribPointer(0, 2, Gl.FLOAT, false, 0, 0);
        Gl.bindVertexArray(null);
        this.Environment = DecodeEnvironment(EnvironmentPresets.DeepReef);
        this.EnvironmentKey = "DeepReef";
        this.LastEnvironmentHex = null;
        this.FishGlow = 0;
        this.FishEyeCentre = new Float32Array(6);
        this.RecordedTime = null;
        this.Transform = new Float32Array(16);
        this.LastUploadProfile = { VertexCount: 0, TriangleCount: 0, PartCount: 0 };
    }

    static IsSupported()
    {
        if (typeof document === "undefined") return false;
        const Probe = document.createElement("canvas");
        return Boolean(Probe.getContext("webgl2"));
    }

    SetEnvironment(PresetName)
    {
        const Preset = EnvironmentPresets[PresetName] || EnvironmentPresets.DeepReef;
        this.EnvironmentKey = EnvironmentPresets[PresetName] ? PresetName : "DeepReef";
        const HexSignature = [Preset.WaterTop, Preset.WaterBottom, Preset.WaterGlow, Preset.RayColour, Preset.KeyColour, Preset.FillColour, Preset.RimColour, Preset.EnvironmentTop, Preset.EnvironmentBottom].join("|");
        if (HexSignature !== this.LastEnvironmentHex)
        {
            this.Environment = DecodeEnvironment(Preset);
            this.LastEnvironmentHex = HexSignature;
        }
        this.Environment.WaterParams = Preset.WaterParams.slice();
        return this.EnvironmentKey;
    }

    SetEnvironmentColours(Overrides)
    {
        const Base = EnvironmentPresets[this.EnvironmentKey] || EnvironmentPresets.DeepReef;
        const Merged = Object.assign({}, Base, Overrides);
        const Decoded = DecodeEnvironment(Merged);
        // 📝 Colour override keeps the preset's numeric lighting vectors unless explicitly supplied.
        this.Environment = Decoded;
        return Merged;
    }

    // Build and upload GPU buffers for one species specification.
    UploadSpecies(Species, Options = {})
    {
        const Gl = this.Gl;
        const Geometry = BuildFishGeometry(Species, Options);
        const Specification = NormalizeSpeciesSpecification(Species, Options.Seed);
        this.DisposeGeometry();
        this.CurrentGeometry = Geometry;
        this.CurrentSpecification = Specification;
        this.PartBuffers = [];
        for (const Part of Geometry.Parts)
        {
            const VertexArray = Gl.createVertexArray();
            Gl.bindVertexArray(VertexArray);
            const BindAttribute = (Location, Data, Size, Stride = 0, Offset = 0) =>
            {
                const Buffer = Gl.createBuffer();
                Gl.bindBuffer(Gl.ARRAY_BUFFER, Buffer);
                Gl.bufferData(Gl.ARRAY_BUFFER, Data, Gl.STATIC_DRAW);
                Gl.enableVertexAttribArray(Location);
                Gl.vertexAttribPointer(Location, Size, Gl.FLOAT, false, Stride, Offset);
                return Buffer;
            };
            // 📝 Part.Parts interleaves 5 floats per vertex (kind, flutter amplitude, flutter phase, side, body coordinate); the first four feed aPart and the fifth feeds aSwimS from the same buffer.
            const PartBuffer = BindAttribute(4, Part.Parts, 4, 20, 0);
            Gl.enableVertexAttribArray(6);
            Gl.vertexAttribPointer(6, 1, Gl.FLOAT, false, 20, 16);
            const Buffers = [
                PartBuffer,
                BindAttribute(0, Part.Positions, 3),
                BindAttribute(1, Part.Normals, 3),
                BindAttribute(2, Part.Tangents, 3),
                BindAttribute(3, Part.Uvs, 2),
                BindAttribute(5, Part.Styles, 1),
            ];
            const IndexBuffer = Gl.createBuffer();
            Gl.bindBuffer(Gl.ELEMENT_ARRAY_BUFFER, IndexBuffer);
            Gl.bufferData(Gl.ELEMENT_ARRAY_BUFFER, Part.Indices, Gl.STATIC_DRAW);
            Gl.bindVertexArray(null);
            this.PartBuffers.push({
                VertexArray,
                Buffers,
                IndexBuffer,
                IndexCount: Part.Indices.length,
                Name: Part.Name,
                PartKind: Part.PartKind,
            });
        }

        // Pack fin styles into the shader's vec4 arrays (A/B/C/D per slot).
        const Data = Specification.UniformProfile;
        const FinArrayA = new Float32Array(MaxFinStyles * 4);
        const FinArrayB = new Float32Array(MaxFinStyles * 4);
        const FinArrayC = new Float32Array(MaxFinStyles * 4);
        const FinArrayD = new Float32Array(MaxFinStyles * 4);
        for (let Index = 0; Index < MaxFinStyles; Index++)
        {
            FinArrayA.set(Data.FinStyleA[Index], Index * 4);
            FinArrayB.set(Data.FinStyleB[Index], Index * 4);
            FinArrayC.set(Data.FinStyleC[Index], Index * 4);
            FinArrayD.set(Data.FinStyleD[Index], Index * 4);
        }
        this.FinStyleA = FinArrayA;
        this.FinStyleB = FinArrayB;
        this.FinStyleC = FinArrayC;
        this.FinStyleD = FinArrayD;
        this.FishGlow = Data.Glow.slice();
        Gl.bindBuffer(Gl.ARRAY_BUFFER, this.FinStyleBuffer);
        Gl.bufferData(Gl.ARRAY_BUFFER, new Float32Array(MaxFinStyles * 16), Gl.DYNAMIC_DRAW);
        Gl.bindBuffer(Gl.ARRAY_BUFFER, this.PaletteBuffer);
        Gl.bufferData(Gl.ARRAY_BUFFER, Data.Palette, Gl.DYNAMIC_DRAW);
        Gl.bindBuffer(Gl.ARRAY_BUFFER, this.GlowBuffer);
        Gl.bufferData(Gl.ARRAY_BUFFER, new Float32Array(this.FishGlow), Gl.DYNAMIC_DRAW);

        const Anchors = Geometry.EyeAnchors || [];
        this.FishEyeCentre = new Float32Array(6);
        const EyeAxes = new Float32Array(6);
        Anchors.forEach((Anchor, Index) =>
        {
            if (Index >= 2) return;
            this.FishEyeCentre.set(Anchor.Centre, Index * 3);
            EyeAxes.set(Anchor.Axis, Index * 3);
        });
        Gl.bindBuffer(Gl.ARRAY_BUFFER, this.EyeCentreBuffer);
        Gl.bufferData(Gl.ARRAY_BUFFER, this.FishEyeCentre, Gl.DYNAMIC_DRAW);
        Gl.bindBuffer(Gl.ARRAY_BUFFER, this.EyeAxisBuffer);
        Gl.bufferData(Gl.ARRAY_BUFFER, EyeAxes, Gl.DYNAMIC_DRAW);
        this.EyeAxesData = EyeAxes;
        this.LastUploadProfile = {
            VertexCount: Geometry.Stats.VertexCount,
            TriangleCount: Geometry.Stats.TriangleCount,
            PartCount: Geometry.Stats.PartCount,
            Bounds: Geometry.Bounds,
            Centre: Geometry.Centre,
            Size: Geometry.Size,
        };
        return this.LastUploadProfile;
    }

    DisposeGeometry()
    {
        if (!this.PartBuffers) return;
        const Gl = this.Gl;
        for (const Part of this.PartBuffers)
        {
            for (const Buffer of Part.Buffers) Gl.deleteBuffer(Buffer);
            Gl.deleteBuffer(Part.IndexBuffer);
            Gl.deleteVertexArray(Part.VertexArray);
        }
        this.PartBuffers = [];
        this.CurrentGeometry = null;
        this.CurrentSpecification = null;
    }

    // Render the active species. Time is frozen when TimeOverride is supplied so captures stay deterministic.
    Render(View = {})
    {
        const Gl = this.Gl;
        const Width = Gl.drawingBufferWidth;
        const Height = Gl.drawingBufferHeight;
        const Aspect = Width / Math.max(1, Height);
        Gl.viewport(0, 0, Width, Height);
        Gl.clearColor(0.02, 0.05, 0.08, 1);
        Gl.clear(Gl.COLOR_BUFFER_BIT | Gl.DEPTH_BUFFER_BIT);
        Gl.disable(Gl.CULL_FACE);
        Gl.enable(Gl.DEPTH_TEST);
        Gl.depthFunc(Gl.LEQUAL);
        Gl.disable(Gl.BLEND);

        const Time = View.Time ?? 0;
        const Environment = this.Environment;

        // Underwater backdrop
        Gl.depthMask(false);
        Gl.disable(Gl.DEPTH_TEST);
        Gl.useProgram(this.BackgroundShader.Program);
        const BackgroundUniforms = this.BackgroundShader.Uniforms;
        const MotionRequested = (View.Motion ?? {}).Enabled !== false;
        Gl.uniform1f(BackgroundUniforms.uTime, MotionRequested ? Time : 0.0);
        Gl.uniform1f(BackgroundUniforms.uAspect, Aspect);
        Gl.uniform3fv(BackgroundUniforms.uWaterTop, Environment.WaterTop);
        Gl.uniform3fv(BackgroundUniforms.uWaterBottom, Environment.WaterBottom);
        Gl.uniform3fv(BackgroundUniforms.uWaterGlow, Environment.WaterGlow);
        Gl.uniform3fv(BackgroundUniforms.uRayColour, Environment.RayColour);
        Gl.uniform4fv(BackgroundUniforms.uWaterParams, Environment.WaterParams);
        Gl.bindVertexArray(this.BackgroundVertexArray);
        Gl.drawArrays(Gl.TRIANGLE_STRIP, 0, 4);
        Gl.bindVertexArray(null);
        Gl.depthMask(true);
        Gl.enable(Gl.DEPTH_TEST);

        if (!this.CurrentSpecification || this.PartBuffers.length === 0) return this.LastUploadProfile;

        const Specification = this.CurrentSpecification;
        const Data = Specification.UniformProfile;
        const Swim = ClampSwimSettings(Specification.Species);
        const Motion = View.Motion ?? { Enabled: true, Amplitude: 1, Speed: 1, Flutter: 1 };
        const MotionEnabled = Motion.Enabled !== false;

        const Target = View.Target || (this.CurrentGeometry ? this.CurrentGeometry.Centre : [0, 0, 0]);
        const Azimuth = View.Azimuth ?? 0.62;
        const Elevation = View.Elevation ?? 0.14;
        const Distance = View.Distance ?? 2.35;
        const RotationY = View.RotationY ?? 0;
        const Fov = View.FieldOfView ?? (38 * Math.PI) / 180;
        const Camera = BuildOrbitCamera(Azimuth, Elevation, Distance, Target, Fov, Aspect);
        const Model = View.ModelMatrix || BuildRotationY(RotationY);
        const ViewProjection = Camera.ViewProjection;

        Gl.useProgram(this.FishShader.Program);
        const Uniforms = this.FishShader.Uniforms;
        Gl.uniformMatrix4fv(Uniforms.uViewProjection, false, ViewProjection);
        Gl.uniformMatrix4fv(Uniforms.uModel, false, Model);
        // 📝 Swim phase freezes when motion is disabled so identical stills hash identically for determinism checks.
        Gl.uniform1f(Uniforms.uTime, MotionEnabled ? Time : 0.0);
        Gl.uniform1f(Uniforms.uSwimAmplitude, MotionEnabled ? Swim.Amplitude * Motion.Amplitude : 0);
        Gl.uniform1f(Uniforms.uSwimSpeed, MotionEnabled ? Swim.Speed * Motion.Speed : 0);
        Gl.uniform1f(Uniforms.uSwimWave, Swim.Wave);
        Gl.uniform1f(Uniforms.uSwimBaseWeight, Swim.BaseWeight);
        Gl.uniform1f(Uniforms.uSwimTailWeight, Swim.TailWeight);
        Gl.uniform1f(Uniforms.uFlutterScale, MotionEnabled ? Swim.FlutterScale * Motion.Flutter : 0);
        Gl.uniform3fv(Uniforms.uCameraPosition, Camera.Eye);

        Gl.uniform3fv(Uniforms.uKeyDirection, Environment.KeyDirection);
        Gl.uniform3fv(Uniforms.uKeyColour, Environment.KeyColour);
        Gl.uniform3fv(Uniforms.uFillDirection, Environment.FillDirection);
        Gl.uniform3fv(Uniforms.uFillColour, Environment.FillColour);
        Gl.uniform3fv(Uniforms.uRimDirection, Environment.RimDirection);
        Gl.uniform3fv(Uniforms.uRimColour, Environment.RimColour);
        Gl.uniform3fv(Uniforms.uEnvironmentTop, Environment.EnvironmentTop);
        Gl.uniform3fv(Uniforms.uEnvironmentBottom, Environment.EnvironmentBottom);
        Gl.uniform1f(Uniforms.uTime, Time);

        Gl.activeTexture(Gl.TEXTURE0);
        Gl.bindBuffer(Gl.ARRAY_BUFFER, this.PaletteBuffer);
        Gl.bufferSubData(Gl.ARRAY_BUFFER, 0, Data.Palette);
        Gl.uniform3fv(Uniforms.uPalette, Data.Palette);
        Gl.uniform4fv(Uniforms.uBodyGradient, Data.BodyGradient);
        Gl.uniform4fv(Uniforms.uBodyLevels, Data.BodyLevels);
        Gl.uniform4fv(Uniforms.uBodySurface, Data.BodySurface);
        Gl.uniform4fv(Uniforms.uStripeA, Data.StripeA);
        Gl.uniform4fv(Uniforms.uStripeB, Data.StripeB);
        Gl.uniform4fv(Uniforms.uBandA, Data.BandA);
        Gl.uniform4fv(Uniforms.uBandB, Data.BandB);
        Gl.uniform4fv(Uniforms.uBarData, Data.BarData);
        Gl.uniform4fv(Uniforms.uBarEdge, Data.BarEdge);
        Gl.uniform4fv(Uniforms.uRibbonA, Data.RibbonA);
        Gl.uniform4fv(Uniforms.uRibbonB, Data.RibbonB);
        Gl.uniform4fv(Uniforms.uSpotA, Data.SpotA);
        Gl.uniform4fv(Uniforms.uSpotB, Data.SpotB);
        Gl.uniform4fv(Uniforms.uSpotLines, Data.SpotLines);
        Gl.uniform4fv(Uniforms.uPatchA, Data.PatchA);
        Gl.uniform4fv(Uniforms.uPatchB, Data.PatchB);
        Gl.uniform4fv(Uniforms.uPatchC, Data.PatchC);
        Gl.uniform4fv(Uniforms.uMazeA, Data.MazeA);
        Gl.uniform4fv(Uniforms.uMazeB, Data.MazeB);
        Gl.uniform4fv(Uniforms.uMarkA, Data.MarkA);
        Gl.uniform4fv(Uniforms.uMarkB, Data.MarkB);
        Gl.uniform4fv(Uniforms.uMarkC, Data.MarkC);
        Gl.uniform4fv(Uniforms.uScaleA, Data.ScaleA);
        Gl.uniform4fv(Uniforms.uScaleB, Data.ScaleB);
        Gl.uniform4fv(Uniforms.uSpeckle, Data.Speckle);
        Gl.uniform4fv(Uniforms.uGillA, Data.GillA);
        Gl.uniform4fv(Uniforms.uGillB, Data.GillB);
        Gl.uniform4fv(Uniforms.uGlow, Data.Glow);
        Gl.uniform4fv(Uniforms.uEyeShape, Data.EyeShape);
        Gl.uniform4fv(Uniforms.uEyeData, Data.EyeData);
        Gl.uniform3fv(Uniforms.uEyeCentre, this.FishEyeCentre);
        Gl.uniform3fv(Uniforms.uEyeAxis, this.EyeAxesData || new Float32Array(6));
        Gl.uniform4fv(Uniforms.uPartHints, [Specification.HammerS, 0, 0, 0]);

        const FinPacked = new Float32Array(MaxFinStyles * 16);
        for (let Index = 0; Index < MaxFinStyles; Index++)
        {
            FinPacked.set(this.FinStyleA.subarray(Index * 4, Index * 4 + 4), Index * 4);
            FinPacked.set(this.FinStyleB.subarray(Index * 4, Index * 4 + 4), (MaxFinStyles + Index) * 4);
            FinPacked.set(this.FinStyleC.subarray(Index * 4, Index * 4 + 4), (MaxFinStyles * 2 + Index) * 4);
            FinPacked.set(this.FinStyleD.subarray(Index * 4, Index * 4 + 4), (MaxFinStyles * 3 + Index) * 4);
        }
        Gl.bindBuffer(Gl.ARRAY_BUFFER, this.FinStyleBuffer);
        Gl.bufferSubData(Gl.ARRAY_BUFFER, 0, FinPacked);
        Gl.uniform4fv(Uniforms.uFinStyleA, this.FinStyleA);
        Gl.uniform4fv(Uniforms.uFinStyleB, this.FinStyleB);
        Gl.uniform4fv(Uniforms.uFinStyleC, this.FinStyleC);
        Gl.uniform4fv(Uniforms.uFinStyleD, this.FinStyleD);

        for (const Part of this.PartBuffers)
        {
            Gl.bindVertexArray(Part.VertexArray);
            Gl.drawElements(Gl.TRIANGLES, Part.IndexCount, Gl.UNSIGNED_INT, 0);
        }
        Gl.bindVertexArray(null);
        return this.LastUploadProfile;
    }

    Dispose()
    {
        this.DisposeGeometry();
        const Gl = this.Gl;
        Gl.deleteBuffer(this.FinStyleBuffer);
        Gl.deleteBuffer(this.GlowBuffer);
        Gl.deleteBuffer(this.PaletteBuffer);
        Gl.deleteBuffer(this.EyeCentreBuffer);
        Gl.deleteBuffer(this.EyeAxisBuffer);
        Gl.deleteBuffer(this.BackgroundBuffer);
        Gl.deleteVertexArray(this.BackgroundVertexArray);
        Gl.deleteProgram(this.FishShader.Program);
        Gl.deleteProgram(this.BackgroundShader.Program);
    }
}

