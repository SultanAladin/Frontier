/*============================================================================================================================================
                                                          THUMBNAILBAKE.JS
============================================================================================================================================*/
// 🧩 Offscreen thumbnail renderer: bakes a still of each species into a small WebGL2 canvas, then disposes the temporary GPU upload.

import { FishRenderer, EnvironmentPresets } from "./FishRenderer.js";
import { BuildRotationY } from "./RenderMath.js";

export class ThumbnailBake
{
    constructor()
    {
        this.Canvas = document.createElement("canvas");
        this.Canvas.width = 168;
        this.Canvas.height = 112;
        this.Gl = this.Canvas.getContext("webgl2", {
            alpha: false,
            antialias: true,
            preserveDrawingBuffer: true,
            powerPreference: "high-performance",
        });
        this.Renderer = null;
        if (this.Gl)
        {
            try
            {
                this.Renderer = new FishRenderer(this.Gl);
            }
            catch (ErrorInformation)
            {
                console.warn("Thumbnail renderer unavailable:", ErrorInformation);
                this.Renderer = null;
            }
        }
    }

    // Render one species and return a small PNG data URL; returns an empty string when WebGL2 is unavailable.
    Bake(Species, Options = {})
    {
        if (!this.Renderer) return "";
        const Gl = this.Gl;
        const EnvironmentName = Species.Environment || "DeepReef";
        this.Renderer.SetEnvironment(EnvironmentName);
        try
        {
            const Info = this.Renderer.UploadSpecies(Species, { Seed: Species.Seed, Quality: Options.Quality ?? 0.55, FinDetail: 0.7, VaryBody: false, VaryFinLength: false, SwimMotion: false });
            const Size = Info.Size;
            const Target = Info.Centre.slice();
            // 📝 Frame each species from its own bounds so tall seahorses and long threshers both fill the thumbnail.
            const Extent = Math.max(Size[0], Size[1] * 1.15, Size[2] * 0.82);
            const Azimuth = Options.Azimuth ?? 0.86;
            const Elevation = Options.Elevation ?? 0.16;
            this.Renderer.Render({
                Time: 0.9,
                Azimuth,
                Elevation,
                Distance: Extent * 2.05,
                Target,
                FieldOfView: (34 * Math.PI) / 180,
                ModelMatrix: BuildRotationY(Options.RotationY ?? 0),
                Motion: { Enabled: false, Amplitude: 0, Speed: 0, Flutter: 0 },
            });
            return this.Canvas.toDataURL("image/png");
        }
        catch (ErrorInformation)
        {
            console.warn("Thumbnail bake failed for", Species.Id, ErrorInformation);
            return "";
        }
    }

    Dispose()
    {
        if (this.Renderer)
        {
            this.Renderer.Dispose();
            this.Renderer = null;
        }
    }
}

export function EnvironmentNameForSpecies(Species)
{
    return EnvironmentPresets[Species.Environment] ? Species.Environment : "DeepReef";
}
