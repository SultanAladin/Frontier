import { useEffect, useRef, useState } from "react";
import {
  Car,
  Video,
  ChevronRight,
  Dices,
  GitBranch,
  Leaf,
  LocateFixed,
  Maximize,
  Minimize,
  Mouse,
  RotateCcw,
  Shuffle,
  SlidersHorizontal,
  Trees,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { createWorld, type Settings } from "./engine";
import type { VehicleTelemetry } from "./vehicle";

const initial: Settings = {
  tide: 0.17,
  haze: 0.95,
  beams: 1.05,
  season: 1,
  leaves: true,
  speed: 7,
  audio: false,
  quality: 1,
  colossal: false,
  splines: false,
  algae: true,
  fallen: true,
  arches: true,
  vines: true,
  wind: 1.0,
  direction: 32,
  driving: false,
};

const seasons = ["Spring", "Summer", "Autumn", "Winter"];

const compass = Array.from({ length: 109 }, (_, i) => {
  const x = (i - 54) * 5;
  return (
    <span
      key={i}
      className={x % 45 === 0 ? "major" : x % 15 === 0 ? "medium" : ""}
      style={{ left: x * 3.4 }}
    >
      {x % 45 === 0
        ? ["N", "NE", "E", "SE", "S", "SW", "W", "NW"][((x + 360) / 45) % 8]
        : null}
    </span>
  );
});

const defaultSeed =
  Number(new URLSearchParams(location.search).get("seed")) || 48271;

export default function App() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const map = useRef<HTMLCanvasElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const world = useRef<ReturnType<typeof createWorld> | null>(null);

  const [seed, setSeed] = useState(defaultSeed);
  const [entry, setEntry] = useState(String(seed));
  const [panel, panelSet] = useState(false);
  const [full, setFull] = useState(false);
  const [hidden, hide] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState("");
  const [telemetry, setTelemetry] = useState<VehicleTelemetry | null>(null);
  const [routes, setRoutes] = useState<
    { id: string; name: string; color: string; kind: string; length: number }[]
  >([]);

  const options = useRef({ ...initial });
  const [opt, setOpt] = useState({ ...initial });

  function update(values: Partial<Settings>) {
    Object.assign(options.current, values);
    setOpt({ ...options.current });
    if ("audio" in values) world.current?.audio(!!values.audio);
    if ("driving" in values && !values.driving) setTelemetry(null);
  }

  function changeSeed(n: number) {
    n = Math.max(1, Math.min(999999999, Math.floor(n)));
    setEntry(String(n));
    if (seed === n) return;
    setLoaded(false);
    setSeed(n);
    const url = new URL(location.href);
    url.searchParams.set("seed", String(n));
    history.replaceState(null, "", url);
  }

  function shuffle() {
    changeSeed(Math.floor(10000 + Math.random() * 90000));
  }

  useEffect(() => {
    let active = true;
    const id = requestAnimationFrame(() => {
      if (!active) return;
      try {
        const w = createWorld(
          canvas.current!,
          map.current!,
          strip.current!,
          seed,
          options.current,
          () => setLoaded(true),
          (t) => {
            if (active) setTelemetry(t);
          },
        );
        world.current = w;
        setRoutes(w.routes);
        if (options.current.audio) w.audio(true);
      } catch (e) {
        console.error(e);
        setError("Could not start the 3D renderer. Enable WebGL 2 and reload.");
      }
    });
    return () => {
      active = false;
      cancelAnimationFrame(id);
      world.current?.destroy();
      world.current = null;
    };
  }, [seed]);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.repeat) return;
      if (e.key === "Escape") {
        panelSet(false);
        hide(false);
      }
      if (e.code === "KeyH") hide((h) => !h);
      if (e.code === "KeyR") shuffle();
      if (e.code === "KeyM") update({ audio: !options.current.audio });
      if (e.code === "KeyP") update({ splines: !options.current.splines });
      if (e.code === "KeyC") update({ colossal: !options.current.colossal });
      if (e.code === "KeyV") update({ driving: !options.current.driving });
      if (e.code === "Tab") {
        e.preventDefault();
        panelSet((h) => !h);
      }
    };
    const fs = () => setFull(!!document.fullscreenElement);
    window.addEventListener("keydown", key);
    document.addEventListener("fullscreenchange", fs);
    return () => {
      window.removeEventListener("keydown", key);
      document.removeEventListener("fullscreenchange", fs);
    };
  });

  const audio = () => update({ audio: !opt.audio });

  const range = (
    name: keyof Pick<
      Settings,
      "haze" | "beams" | "tide" | "speed" | "wind" | "direction"
    >,
    label: string,
    min: number,
    max: number,
    step: number,
    unit: string,
  ) => (
    <label>
      {label}
      <output>
        {unit === "%"
          ? Math.round(opt[name] * 100)
          : opt[name].toFixed(name === "tide" ? 2 : 0)}
        {unit}
      </output>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={opt[name]}
        onChange={(e) => update({ [name]: +e.target.value })}
      />
    </label>
  );

  const toggle = (
    name: keyof Pick<
      Settings,
      | "leaves"
      | "algae"
      | "vines"
      | "arches"
      | "fallen"
      | "splines"
      | "colossal"
    >,
    label: string,
  ) => (
    <label className="checkRow">
      {label}
      <input
        type="checkbox"
        checked={opt[name]}
        onChange={() => update({ [name]: !opt[name] })}
      />
    </label>
  );

  return (
    <main>
      <canvas
        ref={canvas}
        className="scene"
        tabIndex={0}
        aria-label="Hollow Mire 3D environment. Drag to look, WASD to move or drive."
      />
      <div className={"hud " + (hidden ? "hiddenUI" : "")}>
        <header>
          <div className="brand">
            <svg viewBox="0 0 52 37" fill="currentColor">
              <path d="M10 1h42l-7 8H5zm-1 13h29l-6 8H4zM4 27h17l-8 9H0z" />
            </svg>
            FRONTIER
          </div>
          <div className="compass">
            <div ref={strip}>{compass}</div>
            <i />
          </div>
          <nav>
            <div className="mode">
              <button
                title="Free camera (V)"
                className={!opt.driving ? "chosen" : ""}
                onClick={() => update({ driving: false })}
              >
                <Video />
                <span>Free Cam</span>
              </button>
              <button
                title="Drive 4×4 (V)"
                className={opt.driving ? "chosen" : ""}
                onClick={() => update({ driving: true })}
              >
                <Car />
                <span>Drive 4×4</span>
              </button>
            </div>
            <button
              title={
                opt.colossal
                  ? "Switch to Normal trees (C)"
                  : "Switch to Giant Colossal trees (C)"
              }
              className={`pillBtn ${opt.colossal ? "active" : ""}`}
              onClick={() => update({ colossal: !opt.colossal })}
            >
              <Trees />
              <span>{opt.colossal ? "Colossal" : "Normal"}</span>
            </button>
            <button
              title="Toggle editor-style road & river splines (P)"
              className={`pillBtn ${opt.splines ? "active" : ""}`}
              onClick={() => update({ splines: !opt.splines })}
            >
              <GitBranch />
              <span>Splines</span>
            </button>
            <button
              title={opt.audio ? "Mute audio (M)" : "Enable ambience (M)"}
              className={opt.audio ? "active" : ""}
              onClick={audio}
            >
              {opt.audio ? <Volume2 /> : <VolumeX />}
            </button>
            <button
              title="Environment settings (Tab)"
              className={panel ? "active" : ""}
              onClick={() => panelSet(!panel)}
            >
              <SlidersHorizontal />
            </button>
            <button
              title={full ? "Exit fullscreen" : "Fullscreen"}
              onClick={() =>
                document.fullscreenElement
                  ? document.exitFullscreen()
                  : document.documentElement
                      .requestFullscreen()
                      .catch(() => hide(true))
              }
            >
              {full ? <Minimize /> : <Maximize />}
            </button>
          </nav>
        </header>

        <section className="title">
          <div className="kicker">
            <i />
            <i />
            <i />
            SWAMP PROTOTYPE / 02
          </div>
          <h1>HOLLOW MIRE</h1>
          <div className="meta">
            <button title="Edit seed" onClick={() => panelSet(true)}>
              <Dices />
              Seed <b>{seed}</b>
            </button>
            <button
              className="shuffle"
              title="Generate new seed (R)"
              onClick={shuffle}
            >
              <Shuffle />
            </button>
            <em />
            <button
              title="Change season"
              onClick={() => {
                const season = (opt.season + 1) % 4;
                update({ season, leaves: season !== 3 });
              }}
            >
              <Leaf />
              {seasons[opt.season]}
            </button>
            <em />
            <span className="routeCount">3 routes · 2 cutoffs</span>
          </div>
        </section>

        {telemetry && opt.driving && (
          <div className="telemetry">
            <div className="speedVal">
              <strong>{Math.round(telemetry.speedKph)}</strong>
              <span>km/h</span>
            </div>
            <div
              className={`surfaceBadge s-${telemetry.surface.replace(/\s+/g, "-")}`}
            >
              {telemetry.surface}
            </div>
            <div className="mudMeter">
              <span>Mud</span>
              <div>
                <i style={{ width: `${Math.round(telemetry.mud * 100)}%` }} />
              </div>
            </div>
          </div>
        )}

        <footer>
          <span>
            <kbd>W</kbd>
            <kbd>A</kbd>
            <kbd>S</kbd>
            <kbd>D</kbd>
            {opt.driving ? "Drive" : "Move"}
          </span>
          <span>
            <Mouse size={17} />
            {opt.driving ? "Orbit" : "Look"}
          </span>
          {opt.driving ? (
            <>
              <span>
                <kbd>Space</kbd>Brake
              </span>
              <span>
                <kbd>F</kbd>Re-center
              </span>
            </>
          ) : (
            <span>
              <kbd>Q</kbd>
              <kbd>E</kbd>Down / Up
            </span>
          )}
          {!opt.driving && (
            <span>
              <kbd>Shift</kbd> Boost
            </span>
          )}
          <span>
            <kbd>H</kbd> HUD
          </span>
        </footer>

        <div className="radar">
          <canvas ref={map} width="400" height="400" />
          <i />
        </div>

        <div
          className="stick"
          onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
          onPointerMove={(e) => {
            if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
            const rect = e.currentTarget.getBoundingClientRect();
            world.current?.stick(
              Math.max(-1, Math.min(1, (e.clientX - rect.left - 50) / 40)),
              Math.max(-1, Math.min(1, (rect.top + 50 - e.clientY) / 40)),
            );
          }}
          onLostPointerCapture={() => world.current?.stick(0, 0)}
        />

        {panel && (
          <aside>
            <div className="panelTitle">
              Environment
              <button title="Close" onClick={() => panelSet(false)}>
                <X />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                changeSeed(+entry);
              }}
            >
              <input
                aria-label="Seed"
                value={entry}
                onChange={(e) =>
                  setEntry(e.target.value.replace(/\D/g, "").slice(0, 9))
                }
              />
              <button>
                Load seed <ChevronRight />
              </button>
            </form>

            <div className="seasons">
              {seasons.map((s, i) => (
                <button
                  key={s}
                  className={opt.season === i ? "selected" : ""}
                  onClick={() => update({ season: i, leaves: i !== 3 })}
                >
                  {s}
                </button>
              ))}
            </div>

            <div className="sectionLabel">Swamp Features</div>
            {toggle("colossal", "Giant colossal trees (C)")}
            {toggle("splines", "Editor splines overlay (P)")}
            {toggle("leaves", "Canopy foliage")}
            {toggle("vines", "Hanging vines")}
            {toggle("algae", "Floating algae & duckweed")}
            {toggle("arches", "Root arches over road & river")}
            {toggle("fallen", "Fallen mossy trees")}

            <div className="sectionLabel">Atmosphere & Physics</div>
            {range("wind", "Interactive wind", 0, 2.5, 0.05, "%")}
            {range("direction", "Wind direction", 0, 359, 1, "°")}
            {range("tide", "Water level", -0.32, 0.52, 0.01, " m")}
            {range("haze", "Volumetric fog", 0, 2, 0.02, "%")}
            {range("beams", "Light shafts", 0, 2, 0.02, "%")}
            {range("speed", "Camera speed", 1, 24, 1, " m/s")}

            <label>
              Render scale
              <select
                value={opt.quality}
                onChange={(e) => update({ quality: +e.target.value })}
              >
                <option value="0.6">Performance</option>
                <option value="1">Balanced</option>
                <option value="1.5">High</option>
              </select>
            </label>

            {routes.length > 0 && (
              <div className="routeLegend">
                <div className="sectionLabel">Routes → 1 Exit</div>
                {routes.map((rt) => (
                  <div className="routeItem" key={rt.id}>
                    <i style={{ background: rt.color }} />
                    <span>{rt.name}</span>
                    <b>{Math.round(rt.length)}m</b>
                  </div>
                ))}
                <div className="routeItem">
                  <i style={{ background: "#22d3ee" }} />
                  <span>Main River Channel</span>
                  <b>Ford</b>
                </div>
              </div>
            )}

            <div className="actions">
              <button onClick={() => world.current?.reset()}>
                <LocateFixed />
                Reset view
              </button>
              <button onClick={() => update({ ...initial, audio: opt.audio })}>
                <RotateCcw />
                Defaults
              </button>
            </div>
            {opt.driving && (
              <div className="actions" style={{ marginTop: 8 }}>
                <button
                  style={{ width: "100%" }}
                  onClick={() => world.current?.resetCar()}
                >
                  <Car />
                  Snap 4×4 to Nearest Route (F)
                </button>
              </div>
            )}
            <p>
              Drag to look or double-click for mouse lock. Press V for the
              drivable off-road 4×4, P for editor splines, C for colossal trees,
              M for ambient audio.
            </p>
          </aside>
        )}
      </div>
      {!loaded && (
        <div className="loader">
          {error || "BUILDING HOLLOW MIRE · ITERATION 2"}
        </div>
      )}
    </main>
  );
}
