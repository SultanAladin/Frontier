# ====================================================================================================
#                                                        BUILDSITE.PY
# ====================================================================================================
# 🧩 Assembles the static preview site from the rendered frames and the measured scene record.
#
# The site is a plain static bundle: no CDN, no external font, no network call at run time. Images and
# the glTF viewing copies are copied into Site/assets, and the measured numbers from
# Results/SceneMetrics.json are injected into index.html so the page never guesses at a statistic.

import json
import os
import shutil

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, ".."))
IMAGES = os.path.join(ROOT, "Images")
SITE = os.path.join(ROOT, "Site")
ASSETS = os.path.join(SITE, "assets")
RESULTS = os.path.join(ROOT, "Results")


SCENE_FRAMES = {
    "desert": [
        ("desert_hero", "The galleon and the coaster",
         "A 38 m carvel hull heeled into a deflation flat, torn open along the starboard side, with a "
         "64 m welded steel coaster stranded on the lee dune behind it."),
        ("desert_breach", "Deck, bulwark and carved breach",
         "Low along the starboard quarter: the breach volumes have deleted planking and left frames "
         "standing proud, the cap rail runs on its posts, and deck stores have slid to the low side."),
        ("desert_wide", "Broadside",
         "The whole hull in one frame: sheer line, wales, ragged breach forward, stepped castles aft, "
         "and the keel line disappearing into the sand."),
        ("desert_coaster", "Coaster deck study",
         "Welded plate with butt seams and raised strakes, portholes, railing runs, corrugated "
         "containers, and the funnel of the steel coaster."),
    ],
    "abyss": [
        ("abyss_hero", "Forward half on its beam",
         "The welded bow section rolled onto its side in 21 m of water, main deck facing the reef, "
         "with the rippled surface overhead and coral taking the plate."),
        ("abyss_propeller", "Stern, propeller and rudder",
         "The after half's bronze propeller and rudder still in place, wheelhouse block, funnel, and "
         "containers holding their lashings."),
        ("abyss_wide", "Reef panorama",
         "Both freighter halves and the collapsed wooden brig across the limestone shelf."),
    ],
}

HOTSPOTS = {
    "desert_hero": [
        (31.0, 55.0, "Carved shell", "Planking deleted inside a breach volume; the solidified shell exposes torn edges and the frames behind them."),
        (64.0, 54.0, "Worked deck", "Individual cambered planks with staggered butt joints; sand has drifted into the low side."),
        (49.0, 23.0, "Standing mast", "Tapered lower mast with hoops, top platform, shroud fan, and a ratline ladder."),
        (76.0, 16.0, "Steel coaster", "Welded shell with plate seams and raised strakes, deck railing, funnel, and vents."),
        (22.0, 31.0, "Quarterdeck", "Planked castle with a tumblehome wall, dark stern lights, and a capped rail."),
    ],
    "abyss_hero": [
        (42.0, 74.0, "Surface swell", "A 12 m swell surface seen from below through a 1.333 transmission shader."),
        (68.0, 55.0, "Colonised plate", "Branching coral and sea fans seated on the shell normal, algae fillets on the welds."),
        (30.0, 44.0, "Fracture face", "The torn end of the forward half: frames, deck edge, and plate lips left open."),
        (26.0, 62.0, "Silt plain", "Fine silt with ripples, fallen debris, and the shadow of the hull."),
    ],
}


def CopyAssets():
    os.makedirs(ASSETS, exist_ok=True)
    Copied = []
    for SceneName, Frames in SCENE_FRAMES.items():
        for FrameName, Title, Caption in Frames:
            Source = os.path.join(IMAGES, FrameName + ".png")
            if not os.path.exists(Source):
                continue
            Destination = os.path.join(ASSETS, FrameName + ".png")
            shutil.copy2(Source, Destination)
            Copied.append(FrameName)
    for Record in ("SceneMetrics.json", "RenderLog.jsonl"):
        Source = os.path.join(RESULTS, Record)
        if os.path.exists(Source):
            shutil.copy2(Source, os.path.join(ASSETS, Record))
    for Model in os.listdir(ASSETS) if os.path.isdir(ASSETS) else []:
        if Model.endswith(".glb"):
            Copied.append(Model)
    return Copied


def LoadMetrics():
    Path = os.path.join(RESULTS, "SceneMetrics.json")
    if not os.path.exists(Path):
        return {}
    with open(Path) as Handle:
        return {Record["scene"]: Record for Record in json.load(Handle)}


def LoadRenderLog():
    Path = os.path.join(RESULTS, "RenderLog.jsonl")
    if not os.path.exists(Path):
        return {}
    Entries = {}
    with open(Path) as Handle:
        for Line in Handle:
            Line = Line.strip()
            if not Line:
                continue
            Record = json.loads(Line)
            Entries[Record["view"]] = Record
    return Entries


def SwatchRow(Material):
    Colour = Material["colour"]
    Hex = "#%02x%02x%02x" % (int(255 * min(1.0, Colour[0] ** (1 / 2.2))),
                             int(255 * min(1.0, Colour[1] ** (1 / 2.2))),
                             int(255 * min(1.0, Colour[2] ** (1 / 2.2))))
    return ("<tr><td><span class='swatch' style='background:%s'></span>%s</td>"
            "<td class='num'>%.3f</td><td class='num'>%.3f</td><td class='num'>%.3f</td></tr>"
            % (Hex, Material["name"], Material["metallic"], Material["roughness"], Material["ior"]))


def BuildFrameBlock(FrameName, Title, Caption, Metrics, RenderLog):
    if not os.path.exists(os.path.join(ASSETS, FrameName + ".png")):
        return ""
    Hotspots = HOTSPOTS.get(FrameName, [])
    HotspotHtml = ""
    for Index, (X, Y, Label, Text) in enumerate(Hotspots):
        HotspotHtml += (
            "<button class='hotspot' style='left:%s%%;top:%s%%' data-label='%s' data-text='%s'>"
            "<span>%d</span></button>" % (X, Y, Label, Text, Index + 1))
    Render = RenderLog.get(FrameName, {})
    Meta = ""
    if Render:
        Meta = ("<span>%s × %s px</span><span>%s samples</span><span>%.0f s CPU</span>"
                % (Render.get("resolution", ["", ""])[0], Render.get("resolution", ["", ""])[1],
                   Render.get("samples", ""), Render.get("seconds", 0)))
    return ("<figure class='frame' id='%s'>"
            "<div class='viewport'><img src='assets/%s.png' alt='%s' loading='lazy'>%s</div>"
            "<figcaption><h3>%s</h3><p>%s</p><div class='meta'>%s</div></figcaption>"
            "</figure>" % (FrameName, FrameName, Title, HotspotHtml, Title, Caption, Meta))


def BuildSceneSection(SceneName, Title, Standfirst, Metrics, RenderLog):
    Frames = SCENE_FRAMES[SceneName]
    Figures = "".join(BuildFrameBlock(Name, TitleText, Caption, Metrics, RenderLog)
                      for Name, TitleText, Caption in Frames)
    Record = Metrics.get(SceneName, {})
    if not Record:
        return "<section class='scene'><h2>%s</h2>%s</section>" % (Title, Figures)

    Materials = Record.get("materials", [])
    Swatches = "".join(SwatchRow(Entry) for Entry in Materials)
    Size = Record.get("size_m", [0, 0, 0])
    Stats = """
      <div class='statgrid'>
        <div><b>%s</b><span>triangles, modifiers evaluated</span></div>
        <div><b>%s</b><span>mesh objects</span></div>
        <div><b>%.0f × %.0f × %.0f m</b><span>world bounds</span></div>
        <div><b>%.1f MB</b><span>glTF binary</span></div>
      </div>""" % (format(Record["triangles"], ","), Record["mesh_objects"], Size[0], Size[1],
                   Size[2], Record["glb_bytes"] / 1e6)
    Table = """
      <details class='panel'><summary>Flat material archive · %d materials</summary>
        <table class='materials'><thead><tr><th>Material</th><th>Metallic</th><th>Roughness</th>
        <th>IOR</th></tr></thead><tbody>%s</tbody></table>
      </details>""" % (len(Materials), Swatches)
    Download = ("<a class='download' href='assets/wreck_%s.glb' download>Download %s .glb</a>"
                % (SceneName, SceneName))
    return ("<section class='scene' id='%s'><header><h2>%s</h2><p class='standfirst'>%s</p>%s%s</header>"
            "%s%s</section>" % (SceneName, Title, Standfirst, Stats, Table, Figures, Download))


def BuildPage():
    Metrics = LoadMetrics()
    RenderLog = LoadRenderLog()
    Available = [Name for Name in os.listdir(ASSETS) if Name.endswith(".png")] if os.path.isdir(ASSETS) else []
    Missing = [Frame for Scene in SCENE_FRAMES.values() for Frame, _, _ in Scene
               if Frame + ".png" not in Available]

    DesertSection = BuildSceneSection(
        "desert", "01 · Desert wreck",
        "A carvel-built galleon hull broken open on a deflation flat, with a rusted steel coaster stranded "
        "on the dune behind it. Both hulls are continuous lofts with carved breaches, not assembled boxes.",
        Metrics, RenderLog)
    AbyssSection = BuildSceneSection(
        "abyss", "02 · Abyssal wreck",
        "A welded freighter snapped in two on a reef shelf, bow half resting on its beam, propeller and "
        "rudder still on the after half, coral colonising the plate in 20 m of water.",
        Metrics, RenderLog)

    Desert = Metrics.get("desert", {})
    Abyss = Metrics.get("abyss", {})
    TotalTriangles = Desert.get("triangles", 0) + Abyss.get("triangles", 0)

    Notice = ""
    if Missing:
        Notice = ("<p class='notice'>Render queue still running: %s</p>" % ", ".join(Missing))

    Page = TEMPLATE
    Page = Page.replace("{{DESERT}}", DesertSection)
    Page = Page.replace("{{ABYSS}}", AbyssSection)
    Page = Page.replace("{{TOTAL_TRIANGLES}}", format(TotalTriangles, ","))
    Page = Page.replace("{{DESERT_TRIANGLES}}", format(Desert.get("triangles", 0), ","))
    Page = Page.replace("{{ABYSS_TRIANGLES}}", format(Abyss.get("triangles", 0), ","))
    Page = Page.replace("{{NOTICE}}", Notice)
    Ratio = (100.0 * Abyss.get("triangles", 0) / TotalTriangles) if TotalTriangles else 100.0
    Page = Page.replace("{{DESERT_BAR}}", "%.0f" % 100.0)
    Page = Page.replace("{{ABYSS_BAR}}", "%.0f" % Ratio)
    return Page


TEMPLATE = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Shipwreck Surfaces · Desert and Abyss</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<header class="masthead">
  <div class="mark">FRONTIER · EXHIBIT</div>
  <h1>Shipwreck Surfaces</h1>
  <p class="lede">Two playable-scale wrecks built from continuous lofts: a timber galleon broken in the
  dunes and a welded freighter snapped on a reef. Flat physical materials, no sampled bitmaps, no
  generated imagery. Every surface below is procedural geometry rendered with Cycles.</p>
  <div class="pills">
    <span>{{TOTAL_TRIANGLES}} triangles</span>
    <span>Desert {{DESERT_TRIANGLES}}</span>
    <span>Abyss {{ABYSS_TRIANGLES}}</span>
    <span>flat PBR only</span>
    <span>glTF export</span>
  </div>
  {{NOTICE}}
</header>

<nav class="chapters">
  <a href="#desert">01 Desert</a>
  <a href="#abyss">02 Abyss</a>
  <a href="#pipeline">03 Pipeline</a>
  <a href="#use">04 Use in engine</a>
</nav>

<main>
{{DESERT}}
{{ABYSS}}

<section class="pipeline" id="pipeline">
  <h2>03 · Geometry pipeline</h2>
  <p class="standfirst">Six generators turn a hull specification into plating, structure, damage, growth,
  and light. Nothing is modelled by hand, so every dimension stays consistent and every wreck can be
  re-rolled with a new seed.</p>
  <div class="steps">
    <article><h3>Station loft</h3><p>An analytic section per station: keel rocker, superelliptic bilge,
    flare, tumblehome, cambered deck ribbon. Two mirrored quad grids, no poles.</p></article>
    <article><h3>Strakes and seams</h3><p>Plank joints are valleys cut into the girth parameter; steel
    hulls get welded butt seams and eight raised strakes instead. Relief, not texture.</p></article>
    <article><h3>Frames and fittings</h3><p>Transverse frames, wales, bulwarks with cap rails and posts,
    masts with hoops and tops, shrouds with ratlines, containers, cranes, propellers.</p></article>
    <article><h3>Damage</h3><p>Breach volumes delete faces; a ragged pass displaces the open boundary
    and solidify exposes plate thickness, leaving torn lips rather than a clean cut.</p></article>
    <article><h3>Ground and growth</h3><p>One analytic ground field feeds both the fine sand patch and
    the surrounding dune ring, so no seam can open. Coral seats on the shell normal.</p></article>
    <article><h3>Medium and light</h3><p>Dust or water volumes with noise-stretched density for shafts,
    one physical sun, flat materials carrying a per-vertex weathering field.</p></article>
  </div>
  <div class="bars">
    <div class="bar"><span>Desert</span><i style="width:{{DESERT_BAR}}%"></i><em>{{DESERT_TRIANGLES}}</em></div>
    <div class="bar"><span>Abyss</span><i style="width:{{ABYSS_BAR}}%"></i><em>{{ABYSS_TRIANGLES}}</em></div>
  </div>
</section>

<section class="pipeline" id="use">
  <h2>04 · Using these in an engine</h2>
  <div class="twocol">
    <div>
      <h3>What you get</h3>
      <ul>
        <li>Binary glTF per scene with flat Principled materials carried as PBR factors.</li>
        <li>Metres, Z-up in Blender, Y-up after export, origin at the wreck centre.</li>
        <li>Separate hull halves, fittings, ground, and growth objects for LOD and streaming.</li>
        <li>Generator scripts: re-run with another seed for a different wreck of the same class.</li>
      </ul>
    </div>
    <div>
      <h3>AAA notes</h3>
      <ul>
        <li>Hull shells are quad-dominant lofts: decimate with planar collapse and keep the silhouette.</li>
        <li>Frames and fittings are already batched per material, so draw calls stay low.</li>
        <li>Weathering lives in a vertex colour attribute: multiply it into your material or bake to a mask.</li>
        <li>Breach edges are open after solidify: keep them two-sided or patch for collision.</li>
      </ul>
    </div>
  </div>
</section>
</main>

<footer>
  <p>Generated with Blender 5.0 (bpy) headless on CPU. Frames rendered with Cycles and denoised with
  OpenImageDenoise. Flat materials, no image maps, no AI-generated imagery.</p>
  <p class="small">Reproduce: <code>Generate/PrepareRuntime.sh</code> then
  <code>Generate/RenderAll.sh</code> and <code>Generate/ExportInterchange.py</code>, then
  <code>python3 Generate/BuildSite.py</code>.</p>
</footer>
<div class="lightbox" id="lightbox"><img alt=""><button class="close">×</button></div>
<script src="app.js"></script>
</body>
</html>
"""


def Main():
    Copied = CopyAssets()
    Page = BuildPage()
    with open(os.path.join(SITE, "index.html"), "w") as Handle:
        Handle.write(Page)
    print("site written with %d assets" % len(Copied))


if __name__ == "__main__":
    Main()
