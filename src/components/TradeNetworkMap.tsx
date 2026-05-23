"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { T, useLang } from "./lang";
import {
  TRADE_ERAS,
  TRADE_NODES,
  TRADE_ROUTES,
  type TradeEra,
  type TradeNode,
  type TradeRoute,
} from "./content";

/* ------------------------------------------------------------------
   Geometry: viewBox 0..100 (x) × 0..64 (y). Node x,y are 0..100 →
   y is rescaled to the 64-tall canvas. We pre-compute, for every
   route, the two endpoints + a lifted quadratic control point so the
   arc bows toward the top of the frame (great-circle feel).
------------------------------------------------------------------ */

const VB_W = 100;
const VB_H = 64;
const ALL = "all";
const AUTO_MS = 4000;

type Pt = { x: number; y: number };

const nodeById: Record<string, TradeNode> = Object.fromEntries(
  TRADE_NODES.map((n) => [n.id, n]),
);

function nodePt(n: TradeNode): Pt {
  return { x: n.x, y: (n.y / 100) * VB_H };
}

/** Quadratic control point lifted perpendicular to the chord so arcs bow. */
function control(a: Pt, b: Pt): Pt {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  // perpendicular, always lifting upward (toward y=0)
  const nx = -dy / len;
  let ny = dx / len;
  if (ny > 0) ny = -ny; // force the bow to lift up
  const lift = Math.min(18, 6 + len * 0.22);
  return { x: mx + nx * lift * Math.sign(ny || -1) * 0, y: my + ny * lift };
}

/** Point on quadratic Bézier at parameter t. */
function quadAt(a: Pt, c: Pt, b: Pt, t: number): Pt {
  const mt = 1 - t;
  return {
    x: mt * mt * a.x + 2 * mt * t * c.x + t * t * b.x,
    y: mt * mt * a.y + 2 * mt * t * c.y + t * t * b.y,
  };
}

type Arc = {
  route: TradeRoute;
  a: Pt;
  c: Pt;
  b: Pt;
  d: string;
  era: string;
  accent: string;
};

const ARCS: Arc[] = TRADE_ROUTES.map((route) => {
  const fromN = nodeById[route.from];
  const toN = nodeById[route.to];
  const a = nodePt(fromN);
  const b = nodePt(toN);
  const c = control(a, b);
  const accent =
    TRADE_ERAS.find((e) => e.key === route.era)?.accent ?? "#e2ad44";
  return {
    route,
    a,
    c,
    b,
    d: `M ${a.x} ${a.y} Q ${c.x} ${c.y} ${b.x} ${b.y}`,
    era: route.era,
    accent,
  };
});

/* Hub weight = degree in the full graph; drives node radius + pulse. */
const DEGREE: Record<string, number> = (() => {
  const d: Record<string, number> = {};
  for (const r of TRADE_ROUTES) {
    d[r.from] = (d[r.from] ?? 0) + 1;
    d[r.to] = (d[r.to] ?? 0) + 1;
  }
  return d;
})();

export default function TradeNetworkMap() {
  const { lang } = useLang();
  const [era, setEra] = useState<string>("silk");
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState<string | null>(null);
  const [tick, setTick] = useState(0); // animation frame driver

  const auto = useRef<ReturnType<typeof setInterval> | null>(null);
  const raf = useRef<number>(0);
  const start = useRef<number>(0);

  // Auto-advance through eras (silk→…→digital→all→silk), pausable.
  const order = useMemo(() => [...TRADE_ERAS.map((e) => e.key), ALL], []);
  useEffect(() => {
    if (paused) return;
    auto.current = setInterval(() => {
      setEra((cur) => {
        const i = order.indexOf(cur);
        return order[(i + 1) % order.length];
      });
    }, AUTO_MS);
    return () => {
      if (auto.current) clearInterval(auto.current);
    };
  }, [paused, order]);

  // Single rAF loop drives packet positions + node pulse phase.
  useEffect(() => {
    start.current = performance.now();
    const loop = (now: number) => {
      setTick((now - start.current) / 1000);
      raf.current = requestAnimationFrame(loop);
    };
    raf.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf.current);
  }, []);

  const showAll = era === ALL;
  const activeEra: TradeEra | undefined = TRADE_ERAS.find((e) => e.key === era);

  // Which arcs are "lit" this era.
  const activeArcs = useMemo(
    () => ARCS.filter((arc) => showAll || arc.era === era),
    [era, showAll],
  );

  // Value packets: cap total for perf — spread evenly across active arcs.
  const PACKET_CAP = 26;
  const packetArcs = useMemo(
    () => activeArcs.slice(0, PACKET_CAP),
    [activeArcs],
  );

  const litNodeIds = useMemo(() => {
    const s = new Set<string>();
    for (const arc of activeArcs) {
      s.add(arc.route.from);
      s.add(arc.route.to);
    }
    return s;
  }, [activeArcs]);

  const routeCount = activeArcs.length;
  const hubCount = litNodeIds.size;

  return (
    <div
      className="holo rounded-2xl p-5 md:p-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        setPaused(false);
        setHover(null);
      }}
    >
      <div className="label-mono">Networks, Trade &amp; Globalization · 网络 · 贸易 · 全球化</div>
      <h3 className="mt-1 display text-2xl text-gold-300 md:text-3xl">
        <T v={{ en: "Wealth Is Connectivity", zh: "财富即连接" }} />
      </h3>
      <p className="mt-2 max-w-2xl text-sm text-ghost-300">
        <T
          v={{
            en: "Value does not live in places — it lives in the links between them. Whoever owns the hub owns the toll.",
            zh: "价值不在于某地，而在于连接彼此的链路。谁掌握枢纽，谁就掌握过路费。",
          }}
        />
      </p>

      {/* ERA FILTER TABS */}
      <div className="mt-5 flex flex-wrap gap-1.5">
        {TRADE_ERAS.map((e) => {
          const active = e.key === era;
          return (
            <button
              key={e.key}
              onClick={() => setEra(e.key)}
              aria-pressed={active}
              className="group rounded-full border px-3 py-1.5 text-[0.7rem] transition-all duration-300"
              style={{
                borderColor: active ? e.accent : "rgba(120,110,90,0.22)",
                background: active ? `${e.accent}22` : "rgba(8,9,14,0.5)",
                color: active ? e.accent : "#989080",
                boxShadow: active ? `0 0 18px -4px ${e.accent}88` : "none",
              }}
            >
              <span className={`mono ${lang === "zh" ? "zh" : ""}`}>
                <T v={e.name} />
              </span>
            </button>
          );
        })}
        <button
          onClick={() => setEra(ALL)}
          aria-pressed={showAll}
          className="rounded-full border px-3 py-1.5 text-[0.7rem] transition-all duration-300"
          style={{
            borderColor: showAll ? "#f2c863" : "rgba(120,110,90,0.22)",
            background: showAll ? "#f2c86322" : "rgba(8,9,14,0.5)",
            color: showAll ? "#f2c863" : "#989080",
            boxShadow: showAll ? "0 0 18px -4px #f2c86388" : "none",
          }}
        >
          <span className="mono">
            <T v={{ en: "All eras", zh: "全部时代" }} />
          </span>
        </button>
      </div>

      {/* ---------------- THE MAP ---------------- */}
      <div className="relative mt-5 overflow-hidden rounded-xl terminal">
        <svg
          viewBox={`0 0 ${VB_W} ${VB_H}`}
          className="block h-auto w-full"
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label="World trade network map"
        >
          <defs>
            <radialGradient id="tnm-glow" cx="50%" cy="42%" r="62%">
              <stop offset="0%" stopColor="#101522" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#06070b" stopOpacity="1" />
            </radialGradient>
            <filter id="tnm-soft" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="0.7" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Background field */}
          <rect x="0" y="0" width={VB_W} height={VB_H} fill="url(#tnm-glow)" />

          {/* Graticule — longitude lines */}
          {Array.from({ length: 11 }).map((_, i) => {
            const x = (i / 10) * VB_W;
            return (
              <line
                key={`lon-${i}`}
                x1={x}
                y1={0}
                x2={x}
                y2={VB_H}
                stroke="#2a2f3d"
                strokeWidth={0.12}
                strokeOpacity={i === 5 ? 0.55 : 0.3}
              />
            );
          })}
          {/* Graticule — latitude lines (bowed for a globe hint) */}
          {Array.from({ length: 7 }).map((_, i) => {
            const y = (i / 6) * VB_H;
            const bow = Math.sin((i / 6) * Math.PI) * 1.6;
            return (
              <path
                key={`lat-${i}`}
                d={`M 0 ${y} Q ${VB_W / 2} ${y - bow} ${VB_W} ${y}`}
                fill="none"
                stroke="#2a2f3d"
                strokeWidth={0.12}
                strokeOpacity={i === 3 ? 0.5 : 0.28}
              />
            );
          })}

          {/* ROUTES — drawn twice: a soft wide under-glow + the flowing line */}
          {ARCS.map((arc, i) => {
            const lit = showAll || arc.era === era;
            const op = lit ? 1 : 0.08;
            return (
              <g key={`arc-${i}`} style={{ transition: "opacity 0.6s" }} opacity={op}>
                {/* under-glow halo */}
                {lit && (
                  <path
                    d={arc.d}
                    fill="none"
                    stroke={arc.accent}
                    strokeWidth={1.4}
                    strokeOpacity={0.12}
                    strokeLinecap="round"
                    filter="url(#tnm-soft)"
                  />
                )}
                {/* flowing dashed line */}
                <path
                  className={lit ? "flow" : undefined}
                  d={arc.d}
                  fill="none"
                  stroke={arc.accent}
                  strokeWidth={lit ? 0.42 : 0.22}
                  strokeOpacity={lit ? 0.85 : 0.5}
                  strokeLinecap="round"
                />
              </g>
            );
          })}

          {/* VALUE PACKETS — dots travelling along active arcs */}
          {packetArcs.map((arc, i) => {
            // two packets per arc, phase-offset, looping 0..1
            const speed = 0.12 + ((i % 5) * 0.018);
            return [0, 0.5].map((phase, j) => {
              const t = (tick * speed + phase + i * 0.07) % 1;
              const p = quadAt(arc.a, arc.c, arc.b, t);
              // fade in/out near the endpoints so packets "arrive"
              const edge = Math.sin(t * Math.PI);
              return (
                <g key={`pk-${i}-${j}`}>
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={0.95}
                    fill={arc.accent}
                    opacity={0.18 * edge}
                  />
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={0.38}
                    fill="#fff"
                    opacity={0.55 + 0.45 * edge}
                  />
                </g>
              );
            });
          })}

          {/* NODES */}
          {TRADE_NODES.map((n) => {
            const p = nodePt(n);
            const lit = litNodeIds.has(n.id) || (showAll === false && n.era === era);
            const deg = DEGREE[n.id] ?? 1;
            const r = 0.7 + Math.min(deg, 6) * 0.18;
            const isHover = hover === n.id;
            const showLabel = lit || isHover;
            const pulse = lit ? 1 + 0.35 * (0.5 + 0.5 * Math.sin(tick * 2.2 + p.x)) : 0;
            return (
              <g
                key={n.id}
                opacity={lit ? 1 : 0.22}
                style={{ transition: "opacity 0.6s", cursor: "pointer" }}
                onMouseEnter={() => setHover(n.id)}
                onMouseLeave={() => setHover((h) => (h === n.id ? null : h))}
              >
                {/* pulse halo for lit hubs */}
                {lit && (
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={r * (2.4 + pulse)}
                    fill={n.accent}
                    opacity={0.06}
                  />
                )}
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={r + (isHover ? 0.5 : 0)}
                  fill={n.accent}
                  filter="url(#tnm-soft)"
                />
                <circle cx={p.x} cy={p.y} r={r * 0.45} fill="#fff" opacity={0.85} />

                {showLabel && (
                  <g>
                    <text
                      x={p.x}
                      y={p.y - r - 1.1}
                      textAnchor="middle"
                      className={`mono ${lang === "zh" ? "zh" : ""}`}
                      fontSize={2.05}
                      fill={isHover ? "#ffe2a0" : "#cbc4b2"}
                      style={{ pointerEvents: "none" }}
                    >
                      {n.name[lang]}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </svg>

        {/* corner ticks for that terminal feel */}
        <div className="pointer-events-none absolute left-2 top-2 h-3 w-3 border-l border-t border-gold-500/30" />
        <div className="pointer-events-none absolute right-2 top-2 h-3 w-3 border-r border-t border-gold-500/30" />
        <div className="pointer-events-none absolute bottom-2 left-2 h-3 w-3 border-b border-l border-gold-500/30" />
        <div className="pointer-events-none absolute bottom-2 right-2 h-3 w-3 border-b border-r border-gold-500/30" />
      </div>

      {/* ---------------- ACTIVE ERA READOUT ---------------- */}
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <div
            className="display text-xl md:text-2xl"
            style={{ color: showAll ? "#f2c863" : activeEra?.accent ?? "#f2c863" }}
          >
            {showAll ? (
              <T v={{ en: "All eras", zh: "全部时代" }} />
            ) : activeEra ? (
              <T v={activeEra.name} />
            ) : null}
          </div>
          <p className="mt-1 max-w-xl text-xs leading-relaxed text-ghost-200 md:text-sm">
            {showAll ? (
              <T
                v={{
                  en: "Five thousand years of routes, layered. Each new network did not replace the old hub — it bought it, or built atop it.",
                  zh: "五千年的航路，层层叠加。每一张新网络都未曾取代旧枢纽——而是买下它，或在其上重建。",
                }}
              />
            ) : activeEra ? (
              <T v={activeEra.gloss} />
            ) : null}
          </p>
        </div>

        <div className="shrink-0 text-right">
          <div className="mono tnum text-[0.7rem] text-ghost-300">
            <span style={{ color: showAll ? "#f2c863" : activeEra?.accent }}>
              {String(hubCount).padStart(2, "0")}
            </span>{" "}
            <T v={{ en: "hubs", zh: "枢纽" }} /> ·{" "}
            <span style={{ color: showAll ? "#f2c863" : activeEra?.accent }}>
              {String(routeCount).padStart(2, "0")}
            </span>{" "}
            <T v={{ en: "routes", zh: "航路" }} />
          </div>
          <div className="mono mt-1 text-[0.6rem] uppercase tracking-wider text-ghost-500">
            {paused ? (
              <T v={{ en: "paused — flow resumes on exit", zh: "暂停——离开后继续流动" }} />
            ) : (
              <T v={{ en: "auto-advancing eras", zh: "时代自动推进" }} />
            )}
          </div>
        </div>
      </div>

      <div className="mt-4 h-px rule-gold" />
      <p className="mt-3 text-[0.65rem] leading-relaxed text-ghost-500">
        <T
          v={{
            en: "Chang'an's caravans, Venice's galleys, the Dutch joint-stock fleet, the shipping container, the fiber-optic cable — the same machine, run at higher voltage. The toll booth simply moved from the oasis to the server rack.",
            zh: "长安的驼队、威尼斯的桨帆船、荷兰的股份制船队、集装箱、光缆——同一台机器，以更高的电压运行。收费亭，只是从绿洲挪到了服务器机架。",
          }}
        />
      </p>
    </div>
  );
}
