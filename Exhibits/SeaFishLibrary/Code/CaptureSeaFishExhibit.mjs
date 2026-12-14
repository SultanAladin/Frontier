/*============================================================================================================================================
                                                          CAPTURESEAFISHEXHIBIT.MJS
============================================================================================================================================*/
// 🧩 Renders the full Sea Fish Library exhibit through its own WebGL2 page in headless Chromium:
//    hero specimen stills, catalogue contact sheets, application screenshot, shader-compile log and swim-motion frame deltas.
//    Requires a Chromium/Playwright installation and the local server command shown in the exhibit README:
//      node Exhibits/SeaFishLibrary/Code/CaptureSeaFishExhibit.mjs [OutputRoot]
//    Environment overrides:
//      SEAFISH_PAGE_URL       page URL (default http://127.0.0.1:4180/index.html?nothumbs&still)
//      SEAFISH_CHROMIUM       executable override (default: puppeteer's bundled Chromium)
//      SEAFISH_NODE_MODULES   directory containing puppeteer packages (default: repository node_modules)

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";

const Here = path.dirname(fileURLToPath(import.meta.url));
const RepositoryRoot = path.resolve(Here, "..", "..", "..");
const OutputRoot = path.resolve(process.argv[2] || path.join(RepositoryRoot, "Exhibits", "SeaFishLibrary"));
const ImagesDirectory = path.join(OutputRoot, "Images");
const ResultsDirectory = path.join(OutputRoot, "Results");
const SheetDirectory = path.join(ImagesDirectory, "Sheets");
const PageUrl = process.env.SEAFISH_PAGE_URL || "http://127.0.0.1:4180/index.html?nothumbs&still";

fs.mkdirSync(SheetDirectory, { recursive: true });
fs.mkdirSync(ResultsDirectory, { recursive: true });

async function LoadPuppeteer()
{
    const Candidates = [
        process.env.SEAFISH_NODE_MODULES,
        path.join(RepositoryRoot, "node_modules"),
        "puppeteer",
    ].filter(Boolean);
    for (const Candidate of Candidates)
    {
        try
        {
            const Specifier = Candidate === "puppeteer" ? Candidate : path.join(Candidate, "puppeteer-core", "lib", "puppeteer", "puppeteer-core.js");
            const Module = await import(Specifier.startsWith("/") ? "file://" + Specifier : Specifier);
            return Module.default || Module;
        }
        catch (Error)
        {
            // Try the next candidate location.
        }
    }
    return null;
}

async function Run()
{
    const Puppeteer = await LoadPuppeteer();
    if (!Puppeteer)
    {
        console.error("puppeteer/puppeteer-core not found. Install it and rerun, or use the retained images in Images/.");
        process.exitCode = 2;
        return;
    }
    const LaunchOptions = {
        headless: process.env.SEAFISH_HEADLESS_SHELL ? "shell" : "new",
        args: ["--no-sandbox", "--enable-unsafe-swiftshader", "--use-gl=angle", "--use-angle=swiftshader", "--disable-dev-shm-usage", "--disable-gpu-watchdog"],
        defaultViewport: { width: 1440, height: 900, deviceScaleFactor: 1 },
    };
    if (process.env.SEAFISH_CHROMIUM) LaunchOptions.executablePath = process.env.SEAFISH_CHROMIUM;
    const Browser = await Puppeteer.launch(LaunchOptions);
    const Page = await Browser.newPage();
    const Logs = [];
    Page.on("console", (Message) => Logs.push(`[${Message.type()}] ${Message.text()}`));
    Page.on("pageerror", (Error) => Logs.push(`[pageerror] ${Error.message}`));
    await Page.evaluateOnNewDocument(() => { window.__SeaFishShaderErrors = []; });
    await Page.goto(PageUrl, { waitUntil: "domcontentloaded", timeout: 60000 });
    await Page.waitForFunction(() => Boolean(window.__SeaFishLibrary), { timeout: 60000 });
    await new Promise((Resolve) => setTimeout(Resolve, 800));

    const ShaderCapture = await Page.evaluate(() =>
    {
        const Library = window.__SeaFishLibrary;
        Library.Pause();
        const Report = { Species: Library.ListSpecies(), Renderer: Boolean(Library.GeometryInfo()), ShaderErrors: window.__SeaFishShaderErrors || [] };
        return Report;
    });

    const Manifest = {
        GeneratedAt: new Date().toISOString(),
        PageUrl,
        SpeciesCount: ShaderCapture.Species.length,
        Images: [],
        ShaderCompile: { Errors: ShaderCapture.ShaderErrors, Clean: ShaderCapture.ShaderErrors.length === 0 },
        MotionFrames: [],
    };

    // 1. Hero stills per species at presentation resolution.
    for (const Entry of ShaderCapture.Species)
    {
        const Still = await Page.evaluate((Id) =>
        {
            return window.__SeaFishLibrary.CaptureSpecies(Id, { Width: 1280, Height: 800, Time: 1.2, Azimuth: 0.76, Elevation: 0.14, Zoom: 1.0, Quality: 1 });
        }, Entry.Id);
        if (!Still)
        {
            console.error(`Capture missing for ${Entry.Id}`);
            continue;
        }
        const File = path.join(ImagesDirectory, `${Entry.Id}.png`);
        const ImageBuffer = Buffer.from(Still.DataUrl.split(",")[1], "base64");
        fs.writeFileSync(File, ImageBuffer);
        Manifest.Images.push({
            File: path.relative(RepositoryRoot, File),
            Species: Entry.Id,
            Width: 1280,
            Height: 800,
            Bytes: ImageBuffer.length,
            Sha256: createHash("sha256").update(ImageBuffer).digest("hex").slice(0, 16),
            VertexCount: Still.VertexCount,
            TriangleCount: Still.TriangleCount,
            PartCount: Still.PartCount,
        });
        process.stdout.write(`${Entry.Id} `);
    }
    console.log("\nSpecies stills written.");

    // 2. Application screenshot with full UI, catalogue thumbnails and an active specimen.
    const TotalSpecies = ShaderCapture.Species.length;
    const UiPage = await Browser.newPage();
    await UiPage.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
    await UiPage.goto(PageUrl.replace(/\?.*$/, "") + "?species=lionfish", { waitUntil: "domcontentloaded", timeout: 60000 });
    await UiPage.waitForFunction(() => Boolean(window.__SeaFishLibrary), { timeout: 60000 });
    // 📝 Thumbnail baking is deliberately incremental; wait for the complete set so the catalogue screenshot shows every specimen.
    await UiPage.waitForFunction((Expected) => window.__SeaFishLibrary.ThumbnailsReady() >= Expected, { timeout: 180000 }, TotalSpecies).catch(() => {});
    await UiPage.evaluate(() =>
    {
        const Library = window.__SeaFishLibrary;
        Library.Pause();
        Library.SelectSpecies("lionfish");
        Library.SetAutoRotate(false);
        Library.SetCamera(0.72, 0.12, 1.0);
        Library.SetRotation(0.35);
        Library.RenderNow(1.4);
    });
    await new Promise((Resolve) => setTimeout(Resolve, 400));
    const UiFile = path.join(ImagesDirectory, "Application.png");
    await UiPage.screenshot({ path: UiFile });
    Manifest.Images.push({ File: path.relative(RepositoryRoot, UiFile), Species: "application", Width: 1440, Height: 900, Bytes: fs.statSync(UiFile).size });
    await UiPage.close();
    console.log("Application screenshot written.");

    // 3. Motion validation: two frames of the same species at different swim times differ, and a still species with no motion stays identical.
    const MotionSpecies = ["great-white-shark", "kohaku-koi", "lionfish", "seahorse"];
    for (const Identifier of MotionSpecies)
    {
        const Frames = await Page.evaluate((Id) =>
        {
            const Library = window.__SeaFishLibrary;
            Library.SelectSpecies(Id);
            Library.SetSwimming(true);
            const First = Library.CaptureSpecies(Id, { Width: 320, Height: 200, Time: 0.0, Azimuth: 0.76, Elevation: 0.14, Zoom: 1.0, Motion: { Enabled: true, Amplitude: 1, Speed: 1, Flutter: 1 } });
            const Second = Library.CaptureSpecies(Id, { Width: 320, Height: 200, Time: 0.45, Azimuth: 0.76, Elevation: 0.14, Zoom: 1.0, Motion: { Enabled: true, Amplitude: 1, Speed: 1, Flutter: 1 } });
            const StillFirst = Library.CaptureSpecies(Id, { Width: 320, Height: 200, Time: 0.0, Azimuth: 0.76, Elevation: 0.14, Zoom: 1.0, Motion: { Enabled: false, Amplitude: 0, Speed: 0, Flutter: 0 } });
            const StillSecond = Library.CaptureSpecies(Id, { Width: 320, Height: 200, Time: 0.45, Azimuth: 0.76, Elevation: 0.14, Zoom: 1.0, Motion: { Enabled: false, Amplitude: 0, Speed: 0, Flutter: 0 } });
            return { First: First.DataUrl, Second: Second.DataUrl, StillFirst: StillFirst.DataUrl, StillSecond: StillSecond.DataUrl };
        }, Identifier);
        const Digest = (DataUrl) => createHash("sha256").update(Buffer.from(DataUrl.split(",")[1], "base64")).digest("hex").slice(0, 16);
        const AnimatedChanged = Digest(Frames.First) !== Digest(Frames.Second);
        const StaticIdentical = Digest(Frames.StillFirst) === Digest(Frames.StillSecond);
        Manifest.MotionFrames.push({
            Species: Identifier,
            AnimatedFirst: Digest(Frames.First),
            AnimatedSecond: Digest(Frames.Second),
            AnimatedChanged,
            StaticIdentical,
        });
    }

    // 4. Environment comparison: same species under each preset.
    const EnvironmentFrames = [];
    for (const EnvironmentName of ["DeepReef", "Abyss", "ClearLagoon", "Studio"])
    {
        const Frame = await Page.evaluate((Name) =>
        {
            const Library = window.__SeaFishLibrary;
            return Library.CaptureSpecies("great-white-shark", { Width: 640, Height: 400, Time: 1.0, Azimuth: 0.76, Elevation: 0.14, Zoom: 1.0, Environment: Name });
        }, EnvironmentName);
        const File = path.join(ImagesDirectory, "Environments", `${EnvironmentName}.png`);
        fs.mkdirSync(path.dirname(File), { recursive: true });
        fs.writeFileSync(File, Buffer.from(Frame.DataUrl.split(",")[1], "base64"));
        EnvironmentFrames.push({ Environment: EnvironmentName, File: path.relative(RepositoryRoot, File) });
    }
    Manifest.Environments = EnvironmentFrames;

    // 5. Seed variation: same species across seeds 1..4 via the catalogue seed override.
    const SeedFrames = [];
    for (const Seed of [1, 5, 17, 33])
    {
        const Frame = await Page.evaluate((ChosenSeed) =>
        {
            const Library = window.__SeaFishLibrary;
            return Library.CaptureSpecies("showa-koi", { Width: 640, Height: 400, Time: 1.0, Azimuth: 0.76, Elevation: 0.14, Zoom: 1.0, Seed: ChosenSeed });
        }, Seed);
        const File = path.join(ImagesDirectory, "Seeds", `showa-koi-seed-${Seed}.png`);
        fs.mkdirSync(path.dirname(File), { recursive: true });
        fs.writeFileSync(File, Buffer.from(Frame.DataUrl.split(",")[1], "base64"));
        SeedFrames.push({ Seed, File: path.relative(RepositoryRoot, File) });
    }
    Manifest.Seeds = SeedFrames;

    // Contact sheets from the species stills, per section and combined, via ImageMagick when installed.
    const SheetGroups = [
        ["SheetSharks", ShaderCapture.Species.filter((Entry) => Entry.Section === "Sharks").map((Entry) => Entry.Id)],
        ["SheetKoiAndTigerFish", ShaderCapture.Species.filter((Entry) => Entry.Section === "Koi" || Entry.Section === "Tiger Fish").map((Entry) => Entry.Id)],
        ["SheetExotic", ShaderCapture.Species.filter((Entry) => Entry.Section === "Exotic").map((Entry) => Entry.Id)],
        ["SheetAll36", ShaderCapture.Species.map((Entry) => Entry.Id)],
    ];
    try
    {
        const { spawnSync } = await import("node:child_process");
        const Montage = (OutputPath, Labels, Paths, Tile, Geometry) =>
        {
            const Arguments = ["-font", "DejaVu-Sans", "-background", "#0a1620", "-fill", "#cfe4ef", "-pointsize", "15", "-tile", Tile, "-geometry", Geometry];
            for (let Index = 0; Index < Paths.length; Index++) Arguments.push("-label", Labels[Index], Paths[Index]);
            Arguments.push(OutputPath);
            const Result = spawnSync("montage", Arguments, { encoding: "utf8" });
            if (Result.status !== 0) throw new Error(`montage failed for ${OutputPath}: ${Result.stderr || Result.error}`);
        };
        for (const [SheetName, Members] of SheetGroups)
        {
            const TempOutput = path.join(SheetDirectory, `${SheetName}.png`);
            Montage(TempOutput, Members, Members.map((Identifier) => path.join(ImagesDirectory, `${Identifier}.png`)), "4x", "480x300+6+6");
            // 📝 Sheets are saved as JPEG previews at 1920 px wide to keep repository weight reasonable; individual stills stay lossless PNG.
            const Resized = spawnSync("convert", [TempOutput, "-resize", "1920x>", "-quality", "90", path.join(SheetDirectory, `${SheetName}.jpg`)], { encoding: "utf8" });
            if (Resized.status !== 0) throw new Error(`convert failed for ${SheetName}: ${Resized.stderr}`);
            fs.unlinkSync(TempOutput);
        }
        Montage(path.join(SheetDirectory, "SheetEnvironments.png"), Manifest.Environments.map((Entry) => Entry.Environment),
            Manifest.Environments.map((Entry) => path.join(RepositoryRoot, Entry.File)), "4x1", "480x300+6+6");
        Montage(path.join(SheetDirectory, "SheetSeeds.png"), Manifest.Seeds.map((Entry) => `seed ${Entry.Seed}`),
            Manifest.Seeds.map((Entry) => path.join(RepositoryRoot, Entry.File)), "4x1", "480x300+6+6");
        Manifest.Sheets = [
            ...SheetGroups.map(([SheetName]) => path.relative(RepositoryRoot, path.join(SheetDirectory, `${SheetName}.jpg`))),
            path.relative(RepositoryRoot, path.join(SheetDirectory, "SheetEnvironments.png")),
            path.relative(RepositoryRoot, path.join(SheetDirectory, "SheetSeeds.png")),
        ];
    }
    catch (Error)
    {
        Manifest.Sheets = [];
        Manifest.SheetNote = "ImageMagick montage failed; sheets skipped (" + Error.message + "). Individual stills remain in Images/.";
    }

    Manifest.ConsoleLogs = Logs;
    Manifest.ShaderErrors = Logs.filter((Entry) => /SHADER|compile|link/i.test(Entry));
    fs.writeFileSync(path.join(ResultsDirectory, "SeaFishLibraryRenderCapture.json"), JSON.stringify(Manifest, null, 2));

    console.log("Capture manifest written:", path.relative(RepositoryRoot, path.join(ResultsDirectory, "SeaFishLibraryRenderCapture.json")));
    console.log("Animation frames:", JSON.stringify(Manifest.MotionFrames));
    await Browser.close();
}

Run().catch((Error) =>
{
    console.error(Error);
    process.exitCode = 1;
});
