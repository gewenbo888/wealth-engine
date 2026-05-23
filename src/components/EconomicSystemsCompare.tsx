"use client";

import { useMemo, useState } from "react";
import { T, useLang } from "./lang";
import { ECON_SYSTEMS, ECON_AXES, type EconSystem, type EconAxis } from "./content";

const SIZE = 360;
const CX = SIZE / 2;
const CY = SIZE / 2;
const R = 132;
const RINGS = [25, 50, 75, 100];

/** Vertex coordinate for an axis index (0..5) at a given 0..100 value. */
function vertex(i: number, value: number): { x: number; y: number } {
  // Start at top (−90°) and go clockwise around the hexagon.
  const angle = -Math.PI / 2 + (i * 2 * Math.PI) / ECON_AXES.length;
  const rad = (value / 100) * R;
  return { x: CX + rad * Math.cos(angle), y: CY + rad * Math.sin(angle) };
}

function polygonPoints(sys: EconSystem): string {
  return ECON_AXES.map((ax: EconAxis, i: number) => {
    const v = sys.scores[ax.key];
    const p = vertex(i, v);
    return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
  }).join(" ");
}

function ringPoints(value: number): string {
  return ECON_AXES.map((_, i) => {
    const p = vertex(i, value);
    return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
  }).join(" ");
}

export default function EconomicSystemsCompare() {
  const { lang } = useLang();
  const [selected, setSelected] = useState<string[]>(["capitalism", "socialism"]);

  const selectedSystems = useMemo(
    () => ECON_SYSTEMS.filter((s) => selected.includes(s.key)),
    [selected]
  );

  function toggle(key: string) {
    setSelected((prev) => {
      if (prev.includes(key)) {
        // never drop below one selection
        return prev.length > 1 ? prev.filter((k) => k !== key) : prev;
      }
      // cap at three overlays
      if (prev.length >= 3) return [...prev.slice(1), key];
      return [...prev, key];
    });
  }

  return (
    <div className="holo rounded-2xl p-5 md:p-8">
      <div className="mb-6">
        <p className="label-mono mb-2">Section 03 · 经济制度</p>
        <h3 className="display text-2xl text-ghost-50 md:text-3xl">
          <T v={{ en: "Capitalism, Socialism & Hybrid Systems", zh: "资本主义、社会主义与混合制度" }} />
        </h3>
        <p className="mt-2 max-w-2xl text-sm text-ghost-300">
          <T
            v={{
              en: "Every system trades some virtues for others. Overlay one to three to read the shape of the bargain.",
              zh: "每种制度都以某些优点换取另一些。叠加一至三种，读出其取舍的形状。",
            }}
          />
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        {/* RADAR */}
        <div className="flex items-center justify-center">
          <svg
            viewBox={`0 0 ${SIZE} ${SIZE}`}
            className="h-auto w-full max-w-[420px]"
            role="img"
            aria-label="Economic systems radar"
          >
            {/* concentric hex gridlines */}
            {RINGS.map((ring) => (
              <polygon
                key={ring}
                points={ringPoints(ring)}
                fill="none"
                stroke="#bf8f30"
                strokeOpacity={ring === 100 ? 0.32 : 0.14}
                strokeWidth={ring === 100 ? 1 : 0.6}
              />
            ))}

            {/* axis spokes */}
            {ECON_AXES.map((ax, i) => {
              const p = vertex(i, 100);
              return (
                <line
                  key={ax.key}
                  x1={CX}
                  y1={CY}
                  x2={p.x}
                  y2={p.y}
                  stroke="#bf8f30"
                  strokeOpacity={0.18}
                  strokeWidth={0.6}
                />
              );
            })}

            {/* selected polygons */}
            {selectedSystems.map((sys) => (
              <polygon
                key={sys.key}
                points={polygonPoints(sys)}
                fill={sys.accent}
                fillOpacity={0.13}
                stroke={sys.accent}
                strokeWidth={1.6}
                strokeLinejoin="round"
                style={{ filter: `drop-shadow(0 0 6px ${sys.accent}66)` }}
              />
            ))}

            {/* vertex dots for each selected system */}
            {selectedSystems.map((sys) =>
              ECON_AXES.map((ax, i) => {
                const p = vertex(i, sys.scores[ax.key]);
                return (
                  <circle
                    key={`${sys.key}-${ax.key}`}
                    cx={p.x}
                    cy={p.y}
                    r={2.2}
                    fill={sys.accent}
                  />
                );
              })
            )}

            {/* axis labels */}
            {ECON_AXES.map((ax, i) => {
              const p = vertex(i, 118);
              const anchor =
                p.x < CX - 4 ? "end" : p.x > CX + 4 ? "start" : "middle";
              return (
                <text
                  key={ax.key}
                  x={p.x}
                  y={p.y}
                  textAnchor={anchor}
                  dominantBaseline="middle"
                  className={`mono ${lang === "zh" ? "zh" : ""}`}
                  fill="#cbc4b2"
                  fontSize={9}
                  letterSpacing={0.3}
                >
                  {ax.name[lang]}
                </text>
              );
            })}
          </svg>
        </div>

        {/* CONTROLS + LEGEND */}
        <div className="flex flex-col gap-5">
          <div>
            <p className="label-mono mb-3">
              <T v={{ en: "Select 1–3 to overlay", zh: "选择 1–3 项叠加" }} />
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {ECON_SYSTEMS.map((sys) => {
                const on = selected.includes(sys.key);
                return (
                  <button
                    key={sys.key}
                    onClick={() => toggle(sys.key)}
                    aria-pressed={on}
                    className={`group flex items-start gap-3 rounded-lg border px-3 py-2.5 text-left transition ${
                      on
                        ? "border-transparent bg-void-800"
                        : "border-void-700 bg-void-900/40 hover:border-void-600"
                    }`}
                    style={on ? { boxShadow: `inset 0 0 0 1px ${sys.accent}55` } : undefined}
                  >
                    <span
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 rounded-sm border"
                      style={{
                        backgroundColor: on ? sys.accent : "transparent",
                        borderColor: sys.accent,
                        boxShadow: on ? `0 0 8px ${sys.accent}88` : "none",
                      }}
                    />
                    <span className="min-w-0">
                      <span
                        className="block truncate text-sm font-medium"
                        style={{ color: on ? sys.accent : "#ece6d8" }}
                      >
                        <T v={sys.name} />
                      </span>
                      <span className="mono block truncate text-[0.68rem] text-ghost-500">
                        <T v={sys.tag} />
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rule-gold" />

          <div className="flex flex-col gap-3">
            {selectedSystems.map((sys) => (
              <div key={sys.key} className="flex items-start gap-2.5">
                <span
                  className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: sys.accent, boxShadow: `0 0 6px ${sys.accent}aa` }}
                />
                <p className="text-sm leading-relaxed text-ghost-200">
                  <span className="font-medium" style={{ color: sys.accent }}>
                    <T v={sys.name} />
                  </span>
                  <span className="text-ghost-500"> — </span>
                  <T v={sys.gloss} />
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
