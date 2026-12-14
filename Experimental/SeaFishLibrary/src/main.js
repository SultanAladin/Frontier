/*============================================================================================================================================
                                                          MAIN.JS
============================================================================================================================================*/
// 🧩 Sea Fish Library application: catalogue browsing, WebGL2 specimen viewer, procedural variation controls and PNG snapshot export.

import { FishSpecies, FindSpecies } from "./FishSpecies.js";
import { RetrieveFishFacts } from "./FishFacts.js";
import { FishRenderer, EnvironmentPresets } from "./FishRenderer.js";
import { BuildRotationY } from "./RenderMath.js";
import { ThumbnailBake } from "./ThumbnailBake.js";
import { CreateSeededSequence } from "./ProfileCurves.js";

//------------------------------------------------------------------------------------------------------------------------
//                                                    STATE
//------------------------------------------------------------------------------------------------------------------------

const Query = new URLSearchParams(window.location.search);

const InitialState = {
    SelectedId: FindSpecies(Query.get("species") || FishSpecies[0].Id).Id,
    Section: Query.get("section") || "All",
    Search: "",
    Environment: "auto",
    Seed: 1,
    RotationY: 0,
    AutoRotate: true,
    SwimEnabled: true,
    SwimAmplitude: 1.0,
    SwimSpeed: 1.0,
    Flutter: 1.0,
    Camera: { Azimuth: 0.72, Elevation: 0.14, Zoom: 1.0 },
    Time: 0,
    Paused: false,
    SpeciesSeeds: {},
    Thumbnails: {},
    SpeciesEnvironments: {},
    UiRevision: 0,
};

const State = Object.assign({}, InitialState);

const Dom = {
    App: document.getElementById("app"),
    SpeciesList: null,
    SearchInput: null,
    SectionTabs: null,
    Canvas: null,
    LoadingOverlay: null,
    NoSupport: null,
    TitleSection: null,
    TitleName: null,
    TitleLatin: null,
    Hud: null,
    Controls: null,
    Facts: null,
    Inspector: null,
    TopStats: null,
};

let Renderer = null;
let Gl = null;
let Camera = { Azimuth: State.Camera.Azimuth, Elevation: State.Camera.Elevation, Zoom: State.Camera.Zoom, TargetZoom: State.Camera.Zoom };
let CurrentGeometryInfo = null;
let DragState = null;
let LastFrameTime = performance.now();
let LastSpeciesKey = "";

//------------------------------------------------------------------------------------------------------------------------
//                                                    HELPERS
//------------------------------------------------------------------------------------------------------------------------

function EscapeHtml(Text)
{
    return String(Text).replace(/[&<>"']/g, (Character) =>
    {
        switch (Character)
        {
            case "&": return "&amp;";
            case "<": return "&lt;";
            case ">": return "&gt;";
            case "\"": return "&quot;";
            default: return "&#39;";
        }
    });
}

function SelectedSpecies()
{
    return FindSpecies(State.SelectedId);
}

function EffectiveSeed(Species)
{
    const Base = State.SpeciesSeeds[Species.Id] ?? Species.Seed ?? 1;
    return (Base + State.Seed - 1) >>> 0;
}

function EffectiveEnvironment(Species)
{
    if (State.Environment !== "auto") return State.Environment;
    return State.SpeciesEnvironments[Species.Id] || Species.Environment || "DeepReef";
}

function VisibleSpecies()
{
    const Term = State.Search.trim().toLowerCase();
    return FishSpecies.filter((Species) =>
    {
        if (State.Section !== "All" && Species.Section !== State.Section) return false;
        if (!Term) return true;
        const Facts = RetrieveFishFacts(Species.Id);
        return (Species.Name + " " + Species.Section + " " + Facts.Scientific + " " + Facts.Habitat).toLowerCase().includes(Term);
    });
}

function FormatCount(Value)
{
    return Value >= 1000 ? (Value / 1000).toFixed(1).replace(/\.0$/, "") + "k" : String(Value);
}

//------------------------------------------------------------------------------------------------------------------------
//                                                    DOM CONSTRUCTION
//------------------------------------------------------------------------------------------------------------------------

function BuildShell()
{
    Dom.App.innerHTML = `
        <header class="TopBar">
            <div class="BrandMark">
                <strong>Sea Fish Library</strong>
                <span>Procedural Specimens</span>
            </div>
            <div class="TopBarSpacer"></div>
            <div class="TopStat Optional" id="TopStatSpecies"><b>${FishSpecies.length}</b><span>Species</span></div>
            <div class="TopStat" id="TopStatGeometry"><b>-</b><span>Geometry</span></div>
            <div class="TopStat Optional" id="TopStatParts"><b>-</b><span>Parts</span></div>
            <button type="button" class="TopAction" id="SnapshotButton">Save PNG</button>
        </header>
        <aside class="LibraryPanel">
            <div class="PanelHeader"><h2>Specimen Catalogue</h2><span class="Count" id="CatalogueCount">${FishSpecies.length} / ${FishSpecies.length}</span></div>
            <div class="SearchRow"><input class="SearchInput" id="SearchInput" type="search" placeholder="Search species, Latin name, habitat..." autocomplete="off" /></div>
            <div class="SectionTabs" id="SectionTabs"></div>
            <div class="SpeciesList" id="SpeciesList"></div>
        </aside>
        <main class="StageColumn">
            <div class="ViewportFrame">
                <canvas class="ViewportCanvas" id="ViewportCanvas"></canvas>
                <div class="ViewportVignette"></div>
                <div class="ViewportTitle">
                    <span class="SectionPill" id="TitleSection"></span>
                    <h1 id="TitleName"></h1>
                    <div class="Latin" id="TitleLatin"></div>
                </div>
                <button type="button" class="NavigationArrow Previous" id="PreviousSpecies" aria-label="Previous species">&#8249;</button>
                <button type="button" class="NavigationArrow Next" id="NextSpecies" aria-label="Next species">&#8250;</button>
                <div class="ViewportControls" id="ViewportControls"></div>
                <div class="ViewportHud" id="ViewportHud"></div>
                <div class="LoadingOverlay" id="LoadingOverlay">Constructing specimen...</div>
                <div class="NoSupportMessage" id="NoSupport">This library renders with WebGL2. Enable hardware acceleration or open it in a current browser to view the procedural specimens.</div>
            </div>
            <section class="FactsStrip" id="FactsStrip"></section>
        </main>
        <aside class="InspectorPanel" id="InspectorPanel"></aside>
    `;

    Dom.SpeciesList = document.getElementById("SpeciesList");
    Dom.SearchInput = document.getElementById("SearchInput");
    Dom.SectionTabs = document.getElementById("SectionTabs");
    Dom.Canvas = document.getElementById("ViewportCanvas");
    Dom.LoadingOverlay = document.getElementById("LoadingOverlay");
    Dom.NoSupport = document.getElementById("NoSupport");
    Dom.TitleSection = document.getElementById("TitleSection");
    Dom.TitleName = document.getElementById("TitleName");
    Dom.TitleLatin = document.getElementById("TitleLatin");
    Dom.Hud = document.getElementById("ViewportHud");
    Dom.Controls = document.getElementById("ViewportControls");
    Dom.Facts = document.getElementById("FactsStrip");
    Dom.Inspector = document.getElementById("InspectorPanel");
    Dom.TopStats = {
        Geometry: document.getElementById("TopStatGeometry"),
        Parts: document.getElementById("TopStatParts"),
    };

    document.getElementById("SnapshotButton").addEventListener("click", SaveSnapshot);
    document.getElementById("PreviousSpecies").addEventListener("click", () => StepSpecies(-1));
    document.getElementById("NextSpecies").addEventListener("click", () => StepSpecies(1));
    Dom.SearchInput.addEventListener("input", () =>
    {
        State.Search = Dom.SearchInput.value;
        RenderCatalogue();
    });
}

function BuildSectionTabs()
{
    const Sections = ["All", "Sharks", "Koi", "Tiger Fish", "Exotic"];
    Dom.SectionTabs.innerHTML = Sections.map((Section) =>
        `<button type="button" class="SectionTab ${Section === State.Section ? "Selected" : ""}" data-section="${EscapeHtml(Section)}">${EscapeHtml(Section)}</button>`,
    ).join("");
    Dom.SectionTabs.querySelectorAll(".SectionTab").forEach((Button) =>
    {
        Button.addEventListener("click", () =>
        {
            State.Section = Button.dataset.section;
            BuildSectionTabs();
            RenderCatalogue();
        });
    });
}

function RenderCatalogue()
{
    const Visible = VisibleSpecies();
    document.getElementById("CatalogueCount").textContent = `${Visible.length} / ${FishSpecies.length}`;
    if (Visible.length === 0)
    {
        Dom.SpeciesList.innerHTML = `<div class="EmptyMessage">No specimen matches "${EscapeHtml(State.Search)}".</div>`;
        return;
    }
    const Groups = [];
    for (const Species of Visible)
    {
        let Group = Groups.find((Entry) => Entry.Section === Species.Section);
        if (!Group)
        {
            Group = { Section: Species.Section, Members: [] };
            Groups.push(Group);
        }
        Group.Members.push(Species);
    }
    Dom.SpeciesList.innerHTML = Groups.map((Group) =>
        `<div class="SectionLabel">${EscapeHtml(Group.Section)}</div>` +
        Group.Members.map((Species) =>
        {
            const Facts = RetrieveFishFacts(Species.Id);
            const Thumbnail = State.Thumbnails[Species.Id];
            const Selected = Species.Id === State.SelectedId ? "Selected" : "";
            const ImageTag = Thumbnail
                ? `<img class="SpeciesThumb" src="${Thumbnail}" alt="" draggable="false" />`
                : `<span class="SpeciesThumb"></span>`;
            return `
                <button type="button" class="SpeciesCard ${Selected}" data-species="${EscapeHtml(Species.Id)}">
                    ${ImageTag}
                    <span class="SpeciesCardBody">
                        <span class="SpeciesCardName">${EscapeHtml(Species.Name)}</span>
                        <span class="SpeciesCardLatin">${EscapeHtml(Facts.Scientific)}</span>
                        <span class="SpeciesCardMeta">${EscapeHtml(Facts.Size)}</span>
                    </span>
                </button>
            `;
        }).join(""),
    ).join("");
    Dom.SpeciesList.querySelectorAll(".SpeciesCard").forEach((Card) =>
    {
        Card.addEventListener("click", () => SelectSpecies(Card.dataset.species));
    });
    const ActiveCard = Dom.SpeciesList.querySelector(".SpeciesCard.Selected");
    if (ActiveCard && typeof ActiveCard.scrollIntoView === "function")
    {
        ActiveCard.scrollIntoView({ block: "nearest" });
    }
}

function RenderTitleAndFacts()
{
    const Species = SelectedSpecies();
    const Facts = RetrieveFishFacts(Species.Id);
    Dom.TitleSection.textContent = Species.Section;
    Dom.TitleName.textContent = Species.Name;
    Dom.TitleLatin.textContent = Facts.Scientific;
    Dom.Facts.innerHTML = `
        <div class="FactCell"><span>Typical size</span><b>${EscapeHtml(Facts.Size)}</b></div>
        <div class="FactCell"><span>Habitat</span><b>${EscapeHtml(Facts.Habitat)}</b></div>
        <div class="FactCell"><span>Defining trait</span><p>${EscapeHtml(Facts.Trait)}</p></div>
        <div class="FactCell"><span>Procedural anatomy</span><p>${DescribeAnatomy(Species)}</p></div>
    `;
}

function DescribeAnatomy(Species)
{
    const Counts = {};
    for (const Fin of Species.Fins || []) Counts[Fin.Type] = (Counts[Fin.Type] || 0) + 1;
    const Parts = [];
    if (Counts.Dorsal) Parts.push(`${Counts.Dorsal} dorsal`);
    if (Counts.Pectoral) Parts.push(`${Counts.Pectoral} pectoral pair`);
    if (Counts.Pelvic) Parts.push(`${Counts.Pelvic} pelvic pair`);
    if (Counts.Anal) Parts.push(`${Counts.Anal} anal`);
    if (Counts.Caudal) Parts.push(`${Counts.Caudal} caudal`);
    const Extras = [];
    if (Species.Hammer) Extras.push("cephalofoil");
    if (Species.Rostrum) Extras.push("specialised rostrum");
    if (Species.Teeth) Extras.push("dentition");
    if (Species.Barbels && Species.Barbels.length) Extras.push(`${Species.Barbels.length} barbel set${Species.Barbels.length > 1 ? "s" : ""}`);
    if (Species.Lure) Extras.push("bioluminescent lure");
    if (Species.BodySpikes) Extras.push("body spines");
    if (Species.Spines && Species.Spines.length) Extras.push("cranial spines");
    if (Species.Body.Ridges) Extras.push("longitudinal keels");
    if (Species.Body.Rings) Extras.push("ringed armour");
    return EscapeHtml(`${Parts.join(", ")}${Extras.length ? "; " + Extras.join(", ") : ""}.`);
}

function RenderHud()
{
    const Species = SelectedSpecies();
    const Info = CurrentGeometryInfo;
    const Statistics = Info ? Info.Statistics : { VertexCount: 0, TriangleCount: 0, PartCount: 0 };
    Dom.Hud.innerHTML = `
        <span class="HudChip"><b>${FormatCount(Statistics.VertexCount)}</b> verts</span>
        <span class="HudChip"><b>${FormatCount(Statistics.TriangleCount)}</b> tris</span>
        <span class="HudChip"><b>${Statistics.PartCount}</b> parts</span>
        <span class="HudChip">seed <b>${EffectiveSeed(Species)}</b></span>
        <span class="HudChip">${EscapeHtml(EnvironmentPresets[EffectiveEnvironment(Species)].Name)}</span>
    `;
    Dom.TopStats.Geometry.querySelector("b").textContent = Info ? FormatCount(Statistics.TriangleCount) + " tris" : "-";
    if (Dom.TopStats.Parts) Dom.TopStats.Parts.querySelector("b").textContent = Info ? String(Statistics.PartCount) : "-";
}

function RenderViewportControls()
{
    Dom.Controls.innerHTML = `
        <button type="button" class="PillButton ${State.AutoRotate ? "Active" : ""}" data-action="rotate">Turn table</button>
        <button type="button" class="PillButton ${State.SwimEnabled ? "Active" : ""}" data-action="swim">Swim</button>
        <button type="button" class="PillButton" data-action="reset">Reset view</button>
    `;
    Dom.Controls.querySelectorAll(".PillButton").forEach((Button) =>
    {
        Button.addEventListener("click", () =>
        {
            const Action = Button.dataset.action;
            if (Action === "rotate")
            {
                State.AutoRotate = !State.AutoRotate;
            }
            else if (Action === "swim")
            {
                State.SwimEnabled = !State.SwimEnabled;
            }
            else if (Action === "reset")
            {
                Camera.Azimuth = InitialState.Camera.Azimuth;
                Camera.Elevation = InitialState.Camera.Elevation;
                Camera.Zoom = 1.0;
                Camera.TargetZoom = 1.0;
                State.RotationY = 0;
            }
            RenderViewportControls();
        });
    });
}

//------------------------------------------------------------------------------------------------------------------------
//                                                    INSPECTOR
//------------------------------------------------------------------------------------------------------------------------

function SliderRowHtml(Label, Action, Minimum, Maximum, Step, Value, Display)
{
    return `
        <div class="SliderRow">
            <label>${EscapeHtml(Label)}</label>
            <input type="range" min="${Minimum}" max="${Maximum}" step="${Step}" value="${Value}" data-action="${EscapeHtml(Action)}" />
            <output>${EscapeHtml(Display)}</output>
        </div>
    `;
}

function RenderInspector()
{
    const Species = SelectedSpecies();
    const EnvironmentName = EffectiveEnvironment(Species);
    const Swatches = (Species.Palette || []).slice(0, 8).map((Hex) => `<span class="PaletteSwatch" style="background:${EscapeHtml(Hex)}" title="${EscapeHtml(Hex)}"></span>`).join("");
    const EnvironmentButtons = ["auto", ...Object.keys(EnvironmentPresets)].map((Name) =>
    {
        const Label = Name === "auto" ? "Auto" : EnvironmentPresets[Name].Name;
        return `<button type="button" class="ChipButton ${State.Environment === Name ? "Active" : ""}" data-environment="${EscapeHtml(Name)}">${EscapeHtml(Label)}</button>`;
    }).join("");
    const AutoEnvironment = State.Environment === "auto" && State.SpeciesEnvironments[Species.Id] ? `<p class="InspectorNote">Custom offset for this specimen. Auto uses the species habitat by default: ${EscapeHtml(EnvironmentPresets[Species.Environment || "DeepReef"].Name)}.</p>` : `<p class="InspectorNote">Auto selects a lighting environment matching each species' habitat.</p>`;

    Dom.Inspector.innerHTML = `
        <div class="InspectorSection">
            <h3>Palette <em>${(Species.Palette || []).length} pigments</em></h3>
            <div class="PaletteStrip">${Swatches}</div>
            <p class="InspectorNote">Every colour on the specimen - skin, fins, eye and glow - is derived procedurally from this palette plus the pattern recipe.</p>
        </div>
        <div class="InspectorSection">
            <h3>Environment <em>${EscapeHtml(EnvironmentPresets[EnvironmentName].Name)}</em></h3>
            <div class="ChipGrid">${EnvironmentButtons}</div>
            ${AutoEnvironment}
        </div>
        <div class="InspectorSection">
            <h3>Procedural variation <em>seed ${EffectiveSeed(Species)}</em></h3>
            <div class="SliderRow">
                <label>Mutation seed</label>
                <input type="range" min="1" max="64" step="1" value="${State.Seed}" data-action="seed" />
                <output>${State.Seed}</output>
            </div>
            <div class="SeedRow">
                <div class="SeedDisplay" id="SeedDisplay">${EscapeHtml(Species.Id.slice(0, 12))} #${FormatSeed(EffectiveSeed(Species))}</div>
                <button type="button" class="ActionButton Warm" id="RandomSeedButton">Reseed</button>
            </div>
            <p class="InspectorNote">Each seed shifts body depth, fin proportions, surface patches and spot placement deterministically for this species.</p>
        </div>
        <div class="InspectorSection">
            <h3>Swimming motion</h3>
            <div class="ToggleRow"><span>Animate swimming</span><button type="button" class="ToggleSwitch ${State.SwimEnabled ? "Active" : ""}" id="SwimToggle" aria-label="Toggle swimming"></button></div>
            ${SliderRowHtml("Wave amplitude", "swimAmplitude", 0, 2, 0.05, State.SwimAmplitude, State.SwimAmplitude.toFixed(2))}
            ${SliderRowHtml("Tail cadence", "swimSpeed", 0.2, 2.4, 0.05, State.SwimSpeed, State.SwimSpeed.toFixed(2))}
            ${SliderRowHtml("Fin flutter", "flutter", 0, 2.5, 0.05, State.Flutter, State.Flutter.toFixed(2))}
        </div>
        <div class="InspectorSection">
            <h3>Specimen controls</h3>
            <div class="ChipGrid">
                <button type="button" class="ActionButton" id="ResetSeedButton">Reset variation</button>
                <button type="button" class="ActionButton Warm" id="InspectorSnapshot">Save PNG</button>
            </div>
            <p class="InspectorNote">Drag the viewport to orbit, scroll to zoom. Save PNG captures the current view at full viewport resolution.</p>
        </div>
    `;

    Dom.Inspector.querySelectorAll(".ChipButton[data-environment]").forEach((Button) =>
    {
        Button.addEventListener("click", () =>
        {
            const Name = Button.dataset.environment;
            State.Environment = Name;
            if (Name !== "auto") delete State.SpeciesEnvironments[Species.Id];
            RenderInspector();
            RenderHud();
        });
    });
    Dom.Inspector.querySelectorAll('input[type="range"]').forEach((Input) =>
    {
        Input.addEventListener("input", () =>
        {
            const Action = Input.dataset.action;
            const Numeric = Number(Input.value);
            if (Action === "seed")
            {
                State.Seed = Math.max(1, Math.round(Numeric));
                RebuildGeometry();
                RenderInspector();
            }
            else if (Action === "swimAmplitude") State.SwimAmplitude = Numeric;
            else if (Action === "swimSpeed") State.SwimSpeed = Numeric;
            else if (Action === "flutter") State.Flutter = Numeric;
            if (Action !== "seed")
            {
                const Output = Input.parentElement.querySelector("output");
                if (Output) Output.textContent = Numeric.toFixed(2);
            }
        });
    });
    const SwimToggle = document.getElementById("SwimToggle");
    if (SwimToggle)
    {
        SwimToggle.addEventListener("click", () =>
        {
            State.SwimEnabled = !State.SwimEnabled;
            SwimToggle.classList.toggle("Active", State.SwimEnabled);
            RenderViewportControls();
        });
    }
    document.getElementById("RandomSeedButton").addEventListener("click", () =>
    {
        const Sequence = CreateSeededSequence(EffectiveSeed(Species) ^ (Date.now() & 0xffff));
        State.Seed = 1 + Math.floor(Sequence() * 64);
        RebuildGeometry();
        RenderInspector();
    });
    document.getElementById("ResetSeedButton").addEventListener("click", () =>
    {
        State.Seed = 1;
        delete State.SpeciesSeeds[Species.Id];
        RebuildGeometry();
        RenderInspector();
    });
    document.getElementById("InspectorSnapshot").addEventListener("click", SaveSnapshot);
}

function FormatSeed(Seed)
{
    return String(Seed).padStart(4, "0");
}

//------------------------------------------------------------------------------------------------------------------------
//                                                    RENDER LIFECYCLE
//------------------------------------------------------------------------------------------------------------------------

function UploadCurrentSpecies()
{
    if (!Renderer) return;
    const Species = SelectedSpecies();
    const Seed = EffectiveSeed(Species);
    const GeometryKey = `${Species.Id}:${Seed}`;
    if (GeometryKey === LastSpeciesKey)
    {
        RenderHud();
        return;
    }
    LastSpeciesKey = GeometryKey;
    Dom.LoadingOverlay.classList.remove("Hidden");
    try
    {
        const Info = Renderer.UploadSpecies(Species, { Seed, Quality: 1 });
        const BoundsCentre = Info.Centre.slice();
        const Size = Info.Size;
        // 📝 Centre the framing on the visual mass rather than the full tail-to-snout extent so bills and sail fins stay in frame.
        const Extent = Math.max(Size[0] * 1.15, Size[1] * 1.12, Size[2] * 0.78);
        CurrentGeometryInfo = {
            Statistics: {
                VertexCount: Info.VertexCount,
                TriangleCount: Info.TriangleCount,
                PartCount: Info.PartCount,
            },
            Target: BoundsCentre,
            Extent,
            Size,
            Seed,
        };
        Renderer.SetEnvironment(EffectiveEnvironment(Species));
    }
    catch (ErrorInformation)
    {
        console.error("Specimen upload failed:", ErrorInformation);
    }
    RenderHud();
    window.setTimeout(() => Dom.LoadingOverlay.classList.add("Hidden"), 30);
}

function RebuildGeometry()
{
    LastSpeciesKey = "";
    UploadCurrentSpecies();
}

function SelectSpecies(Identifier)
{
    if (!FindSpecies(Identifier)) return;
    State.SelectedId = FindSpecies(Identifier).Id;
    State.RotationY = 0;
    Camera.Azimuth = InitialState.Camera.Azimuth;
    Camera.Elevation = InitialState.Camera.Elevation;
    Camera.Zoom = 1.0;
    Camera.TargetZoom = 1.0;
    LastSpeciesKey = "";
    RenderCatalogue();
    RenderTitleAndFacts();
    RenderInspector();
    RenderViewportControls();
    UploadCurrentSpecies();
}

function StepSpecies(Offset)
{
    const Ordered = VisibleSpecies();
    if (Ordered.length === 0) return;
    const CurrentIndex = Math.max(0, Ordered.findIndex((Species) => Species.Id === State.SelectedId));
    const NextIndex = (CurrentIndex + Offset + Ordered.length) % Ordered.length;
    SelectSpecies(Ordered[NextIndex].Id);
}

// Draw the current frame. Time advance and turntable rotation only run while the viewer is not paused.
function RenderFrame(AdvanceTime = true)
{
    if (!Renderer || !Gl) return;
    if (AdvanceTime && !State.Paused)
    {
        const Now = performance.now();
        const DeltaSeconds = Math.min(0.05, (Now - LastFrameTime) / 1000);
        LastFrameTime = Now;
        State.Time += DeltaSeconds;
        State.RotationY += State.AutoRotate ? DeltaSeconds * 0.32 : 0;
        Camera.Zoom += (Camera.TargetZoom - Camera.Zoom) * Math.min(1, DeltaSeconds * 10);
    }
    if (!CurrentGeometryInfo) return;
    Renderer.SetEnvironment(EffectiveEnvironment(SelectedSpecies()));
    Renderer.Render({
        Time: State.Time,
        Azimuth: Camera.Azimuth,
        Elevation: Camera.Elevation,
        Distance: (CurrentGeometryInfo.Extent * 2.2) / Math.max(0.45, Camera.Zoom),
        Target: CurrentGeometryInfo.Target,
        FieldOfView: (36 * Math.PI) / 180,
        ModelMatrix: BuildRotationY(State.RotationY),
        Motion: {
            Enabled: State.SwimEnabled,
            Amplitude: State.SwimAmplitude,
            Speed: State.SwimSpeed,
            Flutter: State.Flutter,
        },
    });
}

function Animate()
{
    window.requestAnimationFrame(Animate);
    if (State.Paused) return;
    RenderFrame(true);
}

//------------------------------------------------------------------------------------------------------------------------
//                                                    POINTER INTERACTION
//------------------------------------------------------------------------------------------------------------------------

function InstallPointerControls()
{
    const Canvas = Dom.Canvas;
    Canvas.addEventListener("pointerdown", (Event) =>
    {
        Canvas.setPointerCapture(Event.pointerId);
        DragState = { PointerId: Event.pointerId, X: Event.clientX, Y: Event.clientY };
        Canvas.classList.add("Dragging");
    });
    Canvas.addEventListener("pointermove", (Event) =>
    {
        if (!DragState || DragState.PointerId !== Event.pointerId) return;
        const DeltaX = Event.clientX - DragState.X;
        const DeltaY = Event.clientY - DragState.Y;
        DragState.X = Event.clientX;
        DragState.Y = Event.clientY;
        // 📝 Pointer drag either orbits the camera or turns the specimen itself; with the turntable on, drags spin the fish in place.
        if (State.AutoRotate)
        {
            State.RotationY += DeltaX * 0.0085;
            Camera.Elevation = Math.max(-1.15, Math.min(1.15, Camera.Elevation + DeltaY * 0.006));
        }
        else
        {
            Camera.Azimuth -= DeltaX * 0.0085;
            Camera.Elevation = Math.max(-1.15, Math.min(1.15, Camera.Elevation + DeltaY * 0.006));
        }
    });
    const EndDrag = (Event) =>
    {
        if (!DragState || DragState.PointerId !== Event.pointerId) return;
        DragState = null;
        Canvas.classList.remove("Dragging");
    };
    Canvas.addEventListener("pointerup", EndDrag);
    Canvas.addEventListener("pointercancel", EndDrag);
    Canvas.addEventListener("wheel", (Event) =>
    {
        Event.preventDefault();
        Camera.TargetZoom = Math.max(0.5, Math.min(3.2, Camera.TargetZoom * Math.exp(-Event.deltaY * 0.0012)));
    }, { passive: false });
    Canvas.addEventListener("dblclick", () =>
    {
        Camera.Azimuth = InitialState.Camera.Azimuth;
        Camera.Elevation = InitialState.Camera.Elevation;
        Camera.TargetZoom = 1.0;
        State.RotationY = 0;
    });
    window.addEventListener("keydown", (Event) =>
    {
        if (Event.target && ["INPUT", "TEXTAREA"].includes(Event.target.tagName)) return;
        if (Event.key === "ArrowLeft") StepSpecies(-1);
        else if (Event.key === "ArrowRight") StepSpecies(1);
        else if (Event.key === " ") { Event.preventDefault(); State.SwimEnabled = !State.SwimEnabled; RenderViewportControls(); }
        else if (Event.key === "r" || Event.key === "R") { State.AutoRotate = !State.AutoRotate; RenderViewportControls(); }
    });
}

//------------------------------------------------------------------------------------------------------------------------
//                                                    SNAPSHOT EXPORT
//------------------------------------------------------------------------------------------------------------------------

function SaveSnapshot()
{
    if (!Renderer || !Gl) return;
    const Species = SelectedSpecies();
    // 📝 Re-render before readback so the preserved drawing buffer contains the exact current frame.
    RenderFrame(false);
    const DataUrl = Dom.Canvas.toDataURL("image/png");
    const Link = document.createElement("a");
    Link.href = DataUrl;
    Link.download = `${Species.Id}-seed-${EffectiveSeed(Species)}.png`;
    Link.click();
}

//------------------------------------------------------------------------------------------------------------------------
//                                                    THUMBNAIL PROGRESSION
//------------------------------------------------------------------------------------------------------------------------

function BakeThumbnails()
{
    if (!Renderer) return;
    const Bake = new ThumbnailBake();
    let Index = 0;
    const Pending = FishSpecies.slice();
    // 📝 One thumbnail per animation frame keeps the interaction responsive while the catalogue fills in.
    const ProcessNext = () =>
    {
        if (State.Paused) return;
        const Start = performance.now();
        while (Index < Pending.length && performance.now() - Start < 26)
        {
            const Species = Pending[Index];
            const Thumbnail = Bake.Bake(Species);
            if (Thumbnail)
            {
                State.Thumbnails[Species.Id] = Thumbnail;
            }
            Index++;
        }
        const Card = Dom.SpeciesList.querySelector(`.SpeciesCard[data-species="${SpeciesIdAt(Index - 1)}"] .SpeciesThumb`);
        for (let Update = Math.max(0, Index - 3); Update < Index; Update++)
        {
            const Species = Pending[Update];
            const Node = Dom.SpeciesList ? Dom.SpeciesList.querySelector(`.SpeciesCard[data-species="${Species.Id}"] .SpeciesThumb`) : null;
            if (Node && State.Thumbnails[Species.Id])
            {
                const Image = document.createElement("img");
                Image.className = "SpeciesThumb";
                Image.alt = "";
                Image.draggable = false;
                Image.src = State.Thumbnails[Species.Id];
                Node.replaceWith(Image);
            }
        }
        void Card;
        if (Index < Pending.length) window.requestAnimationFrame(ProcessNext);
        else Bake.Dispose();
    };
    window.requestAnimationFrame(ProcessNext);
}

function SpeciesIdAt(Index)
{
    return FishSpecies[Math.max(0, Math.min(FishSpecies.length - 1, Index))]?.Id || "";
}

//------------------------------------------------------------------------------------------------------------------------
//                                                    AUTOMATION BRIDGE
//------------------------------------------------------------------------------------------------------------------------

function InstallAutomationBridge()
{
    window.__SeaFishLibrary = {
        ListSpecies: () => FishSpecies.map((Species) => ({ Id: Species.Id, Name: Species.Name, Section: Species.Section })),
        SelectSpecies: (Identifier) => { SelectSpecies(Identifier); return State.SelectedId; },
        SetSeed: (Seed) => { State.Seed = Seed; RebuildGeometry(); RenderInspector(); return EffectiveSeed(SelectedSpecies()); },
        SetEnvironment: (Name) => { State.Environment = Name; RenderInspector(); RenderHud(); return EffectiveEnvironment(SelectedSpecies()); },
        SetSwimming: (Enabled) => { State.SwimEnabled = Boolean(Enabled); RenderViewportControls(); return State.SwimEnabled; },
        SetAutoRotate: (Enabled) => { State.AutoRotate = Boolean(Enabled); RenderViewportControls(); return State.AutoRotate; },
        SetCamera: (Azimuth, Elevation, Zoom) =>
        {
            Camera.Azimuth = Azimuth;
            Camera.Elevation = Elevation;
            Camera.Zoom = Zoom;
            Camera.TargetZoom = Zoom;
        },
        SetRotation: (Radians) => { State.RotationY = Radians; },
        Pause: () => { State.Paused = true; },
        Resume: () => { State.Paused = false; LastFrameTime = performance.now(); },
        Advance: (Seconds) => { State.Time += Seconds; },
        RenderNow: (TimeOverride) => { State.Time = TimeOverride ?? State.Time; RenderFrame(false); },
        Snapshot: () => { RenderFrame(false); return Dom.Canvas.toDataURL("image/png"); },
        SnapshotAt: (Time, Options = {}) =>
        {
            State.Time = Time;
            if (Options.Azimuth !== undefined) Camera.Azimuth = Options.Azimuth;
            if (Options.Elevation !== undefined) Camera.Elevation = Options.Elevation;
            if (Options.Zoom !== undefined) { Camera.Zoom = Options.Zoom; Camera.TargetZoom = Options.Zoom; }
            if (Options.RotationY !== undefined) State.RotationY = Options.RotationY;
            if (Options.Swim !== undefined) State.SwimEnabled = Options.Swim;
            RenderFrame(false);
            return Dom.Canvas.toDataURL("image/png");
        },
        ThumbnailsReady: () => Object.keys(State.Thumbnails).length,
        GeometryInfo: () => CurrentGeometryInfo ? JSON.parse(JSON.stringify(CurrentGeometryInfo)) : null,
        State: () => ({ SelectedId: State.SelectedId, Seed: State.Seed, Environment: EffectiveEnvironment(SelectedSpecies()), AutoRotate: State.AutoRotate, SwimEnabled: State.SwimEnabled }),
        CaptureSpecies: (Identifier, Options) => CaptureSpeciesStill(Identifier, Options),
        Dispose: () => { Renderer?.Dispose(); },
    };
}

// Offscreen capture of any species at a chosen resolution without disturbing the visible selection.
function CaptureSpeciesStill(Identifier, Options = {})
{
    const Species = FindSpecies(Identifier);
    const Width = Options.Width ?? 1280;
    const Height = Options.Height ?? 800;
    const Canvas = document.createElement("canvas");
    Canvas.width = Width;
    Canvas.height = Height;
    const GlContext = Canvas.getContext("webgl2", { alpha: false, antialias: true, preserveDrawingBuffer: true });
    if (!GlContext) return null;
    const TempRenderer = new FishRenderer(GlContext);
    TempRenderer.SetEnvironment(Options.Environment || Species.Environment || "DeepReef");
    const Seed = Options.Seed ?? Species.Seed ?? 1;
    const Info = TempRenderer.UploadSpecies(Species, { Seed, Quality: Options.Quality ?? 1 });
    const Extent = Math.max(Info.Size[0] * 1.15, Info.Size[1] * 1.12, Info.Size[2] * 0.78);
    TempRenderer.Render({
        Time: Options.Time ?? 1.2,
        Azimuth: Options.Azimuth ?? 0.72,
        Elevation: Options.Elevation ?? 0.14,
        Distance: (Extent * 2.2) / (Options.Zoom ?? 1.0),
        Target: Info.Centre,
        FieldOfView: (36 * Math.PI) / 180,
        ModelMatrix: BuildRotationY(Options.RotationY ?? 0),
        Motion: Options.Motion ?? { Enabled: false, Amplitude: 0, Speed: 0, Flutter: 0 },
    });
    const DataUrl = Canvas.toDataURL("image/png");
    TempRenderer.Dispose();
    return { DataUrl, VertexCount: Info.VertexCount, TriangleCount: Info.TriangleCount, PartCount: Info.PartCount, Bounds: Info.Bounds };
}

//------------------------------------------------------------------------------------------------------------------------
//                                                    BOOT
//------------------------------------------------------------------------------------------------------------------------

function ResizeCanvas()
{
    if (!Dom.Canvas) return;
    const Ratio = Math.min(2, window.devicePixelRatio || 1);
    const Rect = Dom.Canvas.getBoundingClientRect();
    const Width = Math.max(2, Math.round(Rect.width * Ratio));
    const Height = Math.max(2, Math.round(Rect.height * Ratio));
    if (Dom.Canvas.width !== Width || Dom.Canvas.height !== Height)
    {
        Dom.Canvas.width = Width;
        Dom.Canvas.height = Height;
    }
}

function InitializeRenderer()
{
    Gl = Dom.Canvas.getContext("webgl2", {
        alpha: false,
        antialias: true,
        preserveDrawingBuffer: true,
        powerPreference: "high-performance",
    });
    if (!Gl)
    {
        Dom.NoSupport.classList.add("Visible");
        return false;
    }
    try
    {
        Renderer = new FishRenderer(Gl);
    }
    catch (ErrorInformation)
    {
        console.error("Renderer initialization failed:", ErrorInformation);
        Dom.NoSupport.classList.add("Visible");
        Dom.NoSupport.textContent = "The WebGL2 shaders failed to compile on this device: " + ErrorInformation.message;
        return false;
    }
    return true;
}

function Boot()
{
    BuildShell();
    BuildSectionTabs();
    RenderCatalogue();
    RenderTitleAndFacts();
    RenderInspector();
    RenderViewportControls();
    ResizeCanvas();
    const RendererReady = InitializeRenderer();
    window.addEventListener("resize", () =>
    {
        ResizeCanvas();
        RenderFrame(false);
    });
    if (RendererReady)
    {
        InstallPointerControls();
        UploadCurrentSpecies();
        InstallAutomationBridge();
        RenderFrame(false);
        if (!Query.has("still")) window.requestAnimationFrame(Animate);
        if (!Query.has("nothumbs")) window.setTimeout(BakeThumbnails, 120);
    }
    else
    {
        RenderHud();
    }
}

Boot();
