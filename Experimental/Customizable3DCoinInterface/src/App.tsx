import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowDownToLine,
  Undo2,
  Redo2,
  Pencil,
  RotateCcw,
  ChevronDown,
  Box,
  Maximize,
  Minimize,
  Minus,
  Plus,
  Rotate3D,
  Hand,
  SlidersHorizontal,
  ALargeSmall,
  CircleDashed,
  Diamond,
  Layers,
  Type,
} from "lucide-react";
import { fields, initial, marks, metals, presets, type Design } from "./design";
import { render, start, type Pose } from "./mint";

function Mark({ name }: { name: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 100 100" fill="currentColor">
      <path d={marks[name]} />
    </svg>
  );
}
function Select({
  value,
  options,
  onChange,
  icon,
  label,
}: {
  value: string;
  options: string[];
  onChange: (s: string) => void;
  icon?: ReactNode;
  label: string;
}) {
  return (
    <label className="select">
      {icon}
      <span>{value}</span>
      <ChevronDown size={15} />
      <select
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}
function Group({
  title,
  children,
  open = true,
}: {
  title: string;
  children: ReactNode;
  open?: boolean;
}) {
  const [show, toggle] = useState(open);
  return (
    <section>
      <button
        className="groupTitle"
        aria-expanded={show}
        onClick={() => toggle(!show)}
      >
        {title}
        <ChevronDown
          size={16}
          style={{ transform: show ? "" : "rotate(-90deg)" }}
        />
      </button>
      {show && <div className="groupBody">{children}</div>}
    </section>
  );
}
type Field = keyof typeof fields;
const views: Record<string, Partial<Pose>> = {
  "3D View": { angle: start.angle, tilt: start.tilt },
  "Front view": { angle: 0, tilt: 0 },
  "Side view": { angle: 1.32, tilt: 0 },
  "Reverse view": { angle: Math.PI, tilt: 0 },
};
export default function App() {
  const [history, setHistory] = useState({ list: [initial], index: 0 }),
    { list, index } = history,
    d = list[index];
  const [pose, move] = useState(start),
    [spinning, spin] = useState(false),
    [expanded, expand] = useState(false),
    [editing, edit] = useState(false),
    [busy, setBusy] = useState(false),
    [dragging, drag] = useState(false),
    [sliding, slide] = useState(false);
  const coin = useRef<HTMLCanvasElement>(null),
    pointer = useRef({ x: 0, y: 0, angle: 0, tilt: 0 }),
    sliderStart = useRef<number | null>(null);
  function change(part: Partial<Design>, replace = false) {
    setHistory(({ index, list }) => {
      const updated = { ...list[index], ...part };
      if (JSON.stringify(updated) === JSON.stringify(list[index]))
        return { index, list };
      const copy = list.slice(0, index + (replace ? 0 : 1));
      copy.push(updated);
      return { list: copy, index: copy.length - 1 };
    });
  }
  function undo(by: number) {
    setHistory((h) => ({
      ...h,
      index: Math.min(h.list.length - 1, Math.max(0, h.index + by)),
    }));
  }
  function resetView() {
    spin(false);
    move(start);
  }
  function zoom(by: number) {
    move((p) => ({ ...p, zoom: Math.max(40, Math.min(200, p.zoom + by)) }));
  }
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") expand(false);
      if (
        (e.ctrlKey || e.metaKey) &&
        e.key.toLowerCase() === "z" &&
        !(e.target instanceof HTMLInputElement)
      ) {
        e.preventDefault();
        undo(e.shiftKey ? 1 : -1);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);
  useEffect(() => {
    if (!spinning) return;
    let id = 0,
      t = performance.now();
    function loop(now: number) {
      const dt = Math.min(100, now - t);
      t = now;
      move((p) => ({ ...p, angle: p.angle + dt * 0.00068 }));
      id = requestAnimationFrame(loop);
    }
    id = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(id);
  }, [spinning]);
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      if (coin.current)
        render(
          coin.current,
          d,
          pose,
          spinning || dragging || sliding ? 460 : 1540,
        );
    });
    return () => cancelAnimationFrame(id);
  }, [pose.angle, pose.tilt, d, spinning, dragging, sliding]);
  function download() {
    setBusy(true);
    spin(false);
    setTimeout(() => {
      const c = document.createElement("canvas");
      render(c, d, pose, 2560, true);
      c.toBlob((blob) => {
        setBusy(false);
        if (!blob) return;
        const url = URL.createObjectURL(blob),
          a = document.createElement("a");
        a.href = url;
        a.download = `${d.name}.png`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 10000);
      });
    }, 50);
  }
  const currentView =
    Object.keys(views).find(
      (v) => views[v].angle === pose.angle && views[v].tilt === pose.tilt,
    ) || "3D View";
  return (
    <div className={"app " + (expanded ? "expanded" : "")}>
      <header>
        <div className="brand">
          <svg
            width="34"
            height="34"
            viewBox="0 0 34 34"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <g transform="rotate(-24 17 17)">
              <ellipse cx="17" cy="10" rx="13" ry="6" />
              <path d="M4 10v7a13 6 0 0 0 26 0v-7M4 17v7a13 6 0 0 0 26 0v-7" />
            </g>
          </svg>
          Mintform
        </div>
        <i />
        {editing ? (
          <input
            autoFocus
            aria-label="Project name"
            className="name"
            defaultValue={d.name}
            maxLength={35}
            onFocus={(e) => e.target.select()}
            onBlur={(e) => {
              change({ name: e.target.value.trim() || d.name });
              edit(false);
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") e.currentTarget.value = d.name;
              if (["Enter", "Escape"].includes(e.key)) e.currentTarget.blur();
            }}
          />
        ) : (
          <button className="project" onClick={() => edit(true)}>
            <span>{d.name}</span>
            <Pencil size={14} />
          </button>
        )}
        <div className="actions">
          <button title="Undo" disabled={!index} onClick={() => undo(-1)}>
            <Undo2 />
          </button>
          <button
            title="Redo"
            disabled={index === list.length - 1}
            onClick={() => undo(1)}
          >
            <Redo2 />
          </button>
          <i />
          <button className="export" disabled={busy} onClick={download}>
            <ArrowDownToLine size={17} />
            {busy ? "Rendering…" : "Export PNG"}
          </button>
        </div>
      </header>
      <main>
        <div
          className="stage"
          onWheel={(e) => {
            if (e.ctrlKey) return;
            zoom(e.deltaY > 0 ? -10 : 10);
          }}
        >
          <div className="dots" />
          <div className="view">
            <Select
              value={currentView}
              options={Object.keys(views)}
              label="View angle"
              onChange={(v) => {
                spin(false);
                move({ ...pose, ...views[v] });
              }}
              icon={<Box size={17} />}
            />
          </div>
          <button
            className="expand"
            title={expanded ? "Exit full view" : "Expand view"}
            onClick={() => expand(!expanded)}
          >
            {expanded ? <Minimize /> : <Maximize />}
          </button>
          <div className="workspace">
            <div
              className="model"
              style={{ transform: `scale(${pose.zoom / 100})` }}
            >
              <div className="shadow" />
              <canvas
                ref={coin}
                aria-label="Interactive 3D coin — drag to rotate"
                onPointerDown={(e) => {
                  spin(false);
                  e.currentTarget.setPointerCapture(e.pointerId);
                  pointer.current = { x: e.clientX, y: e.clientY, ...pose };
                  drag(true);
                }}
                onPointerMove={(e) => {
                  if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
                  const p = pointer.current;
                  move({
                    ...pose,
                    angle: p.angle + (e.clientX - p.x) * 0.008,
                    tilt: Math.min(
                      1.5,
                      Math.max(-1.5, p.tilt - (e.clientY - p.y) * 0.007),
                    ),
                  });
                }}
                onLostPointerCapture={() => drag(false)}
              />
            </div>
          </div>
          <div className="bottom">
            <div className="tools">
              <button
                title="Zoom out"
                disabled={pose.zoom <= 40}
                onClick={() => zoom(-10)}
              >
                <Minus />
              </button>
              <button
                className="zoom"
                title="Actual size"
                onClick={() => move({ ...pose, zoom: 100 })}
              >
                {pose.zoom}%
              </button>
              <button
                title="Zoom in"
                disabled={pose.zoom >= 200}
                onClick={() => zoom(10)}
              >
                <Plus />
              </button>
              <i />
              <button
                className={spinning ? "active" : ""}
                aria-pressed={spinning}
                onClick={() => spin(!spinning)}
              >
                <Rotate3D />
                Auto-rotate
              </button>
              <i />
              <button title="Reset view" onClick={resetView}>
                <RotateCcw />
              </button>
            </div>
            <div className="hint">
              <Hand size={14} /> Drag to rotate <b>·</b> Scroll to zoom
            </div>
          </div>
        </div>
        <aside>
          <div className="panelTitle">
            <SlidersHorizontal size={18} />
            Customize
            <button
              title="Reset design"
              onClick={() => {
                change(initial);
                resetView();
              }}
            >
              <RotateCcw size={14} />
              Reset
            </button>
          </div>
          <Group title="Material">
            <div className="metals">
              {metals.map(({ name, colors }, i) => (
                <button
                  key={name}
                  aria-pressed={i === d.metal}
                  onClick={() =>
                    change({
                      metal: i,
                      bottom:
                        d.bottom === metals[d.metal].text
                          ? metals[i].text
                          : d.bottom,
                    })
                  }
                >
                  <span
                    style={{
                      background: `linear-gradient(130deg, #${colors[1]}, #${colors[4]} 26%, #${colors[6]} 41%, #${colors[3]} 65%, #${colors[2]} 79%, #${colors[5]})`,
                    }}
                  />
                  {name}
                </button>
              ))}
            </div>
            <div className="row">
              <span>Finish</span>
              <Select
                label="Finish"
                value={d.finish}
                options={["Brushed", "Polished", "Matte"]}
                onChange={(finish) => change({ finish })}
                icon={<div className={"sample " + d.finish} />}
              />
            </div>
          </Group>
          <Group title="Logo">
            <Select
              label="Logo design"
              value={d.mark}
              options={Object.keys(marks)}
              icon={<Mark name={d.mark} />}
              onChange={(mark) => change({ mark })}
            />
            {d.mark !== "None" && (
              <div className="size">
                Size
                <input
                  aria-label="Logo size"
                  type="range"
                  value={d.size}
                  min={50}
                  max={125}
                  style={{
                    background: `linear-gradient(to right,var(--gold) ${(d.size - 50) / 0.75}%,#37383c 0)`,
                  }}
                  onPointerDown={(e) => {
                    e.currentTarget.setPointerCapture(e.pointerId);
                    sliderStart.current = index;
                    slide(true);
                  }}
                  onLostPointerCapture={() => {
                    sliderStart.current = null;
                    slide(false);
                  }}
                  onPointerUp={() => {
                    sliderStart.current = null;
                    slide(false);
                  }}
                  onChange={(e) =>
                    change(
                      { size: +e.target.value },
                      sliderStart.current !== null &&
                        index > sliderStart.current,
                    )
                  }
                />
                <output>{d.size}%</output>
              </div>
            )}
          </Group>
          <Group title="Inscriptions">
            {(Object.keys(fields) as Field[]).map((f) => (
              <div className="row inscription" key={f}>
                <span>{fields[f]}</span>
                <div className="combo">
                  <input
                    value={d[f]}
                    aria-label={fields[f]}
                    maxLength={f === "year" ? 12 : f === "center" ? 16 : 44}
                    placeholder="None"
                    onChange={(e) => change({ [f]: e.target.value })}
                  />
                  <label>
                    <ChevronDown size={15} />
                    <select
                      aria-label={fields[f] + " presets"}
                      value={d[f]}
                      onChange={(e) => change({ [f]: e.target.value })}
                    >
                      {d[f] && !presets[f].includes(d[f]) && (
                        <option value={d[f]}>Custom: {d[f]}</option>
                      )}
                      {presets[f].map((v) => (
                        <option key={v}>{v}</option>
                      ))}
                      <option value="">None</option>
                    </select>
                  </label>
                </div>
              </div>
            ))}
          </Group>
          <Group title="Details">
            <div className="row">
              <span>Typeface</span>
              <Select
                label="Typeface"
                icon={<Type size={16} />}
                value={d.font}
                options={["Modern", "Classic", "Technical"]}
                onChange={(font) => change({ font })}
              />
            </div>
            <div className="row">
              <span>Relief</span>
              <Select
                label="Relief"
                icon={<ALargeSmall size={17} />}
                value={d.style}
                options={["Raised", "Engraved"]}
                onChange={(style) => change({ style })}
              />
            </div>
            <div className="row">
              <span>Border</span>
              <Select
                label="Border"
                icon={<CircleDashed size={16} />}
                value={d.border}
                options={["Double ring", "Single ring", "Beaded", "None"]}
                onChange={(border) => change({ border })}
              />
            </div>
            <div className="row">
              <span>Accents</span>
              <Select
                label="Accents"
                icon={<Diamond size={16} />}
                value={d.accent}
                options={["Star", "Dot", "Diamond", "None"]}
                onChange={(accent) => change({ accent })}
              />
            </div>
            <div className="row">
              <span>Edge</span>
              <Select
                label="Edge"
                icon={<Layers size={16} />}
                value={d.edge}
                options={["Reeded", "Smooth", "Faceted"]}
                onChange={(edge) => change({ edge })}
              />
            </div>
            <div className="row">
              <span>Divider lines</span>
              <button
                role="switch"
                aria-label="Divider lines"
                aria-checked={d.lines}
                onClick={() => change({ lines: !d.lines })}
              >
                <span />
              </button>
            </div>
          </Group>
        </aside>
      </main>
    </div>
  );
}
