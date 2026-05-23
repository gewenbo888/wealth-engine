"use client";

import { useState, useEffect, useRef } from "react";
import { T, useLang } from "./lang";
import { ASSET_SHIFT, INFO_ASSETS } from "./content";

/* Geometry for the SVG area/line chart. The viewBox is fixed; the
   container scales it responsively via width:100%. */
const VB_W = 720;
const VB_H = 360;
const PAD_L = 46;
const PAD_R = 22;
const PAD_T = 22;
const PAD_B = 40;
const PLOT_W = VB_W - PAD_L - PAD_R;
const PLOT_H = VB_H - PAD_T - PAD_B;

const Y_TICKS = [0, 25, 50, 75, 100];

/** Assets whose marginal copy-cost is ~zero — tagged ×∞ to convey
    infinite copyability / weightlessness. Brand & Attention are not
    freely copyable in the same way. */
const COPYABLE = new Set(["Software", "Patents & IP", "Data", "Algorithms & models", "Network"]);

export default function InformationCapital() {
  const { lang } = useLang();

  const years = ASSET_SHIFT.map((d) => d.year);
  const minYear = Math.min(...years);
  const maxYear = Math.max(...years);
  const spanYear = maxYear - minYear || 1;

  const xOf = (year: number) => PAD_L + ((year - minYear) / spanYear) * PLOT_W;
  const yOf = (pct: number) => PAD_T + (1 - pct / 100) * PLOT_H;

  // Path commands.
  const linePts = ASSET_SHIFT.map((d) => `${xOf(d.year)},${yOf(d.intangible)}`);
  const linePath = `M ${linePts.join(" L ")}`;
  const baseY = yOf(0);
  const intangibleArea = `M ${xOf(minYear)},${baseY} L ${linePts.join(" L ")} L ${xOf(maxYear)},${baseY} Z`;
  // Tangible (complementary) area = region above the line up to 100%.
  const topPts = ASSET_SHIFT.map((d) => `${xOf(d.year)},${yOf(d.intangible)}`).reverse();
  const tangibleArea = `M ${xOf(minYear)},${yOf(100)} L ${xOf(maxYear)},${yOf(100)} L ${topPts.join(" L ")} Z`;

  // Animate the draw-in: a clipPath rectangle that widens on mount.
  const [revealed, setRevealed] = useState(false);
  const lineRef = useRef<SVGPathElement | null>(null);
  const [lineLen, setLineLen] = useState(0);

  useEffect(() => {
    if (lineRef.current) setLineLen(lineRef.current.getTotalLength());
    const id = requestAnimationFrame(() => setRevealed(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const first = ASSET_SHIFT[0];
  const last = ASSET_SHIFT[ASSET_SHIFT.length - 1];

  return (
    <div className="holo rounded-2xl p-5 md:p-8">
      <div className="label-mono">Information, Technology &amp; Intelligence Capital · 信息、技术与智能资本</div>
      <h3 className="mt-1 display text-2xl text-gold-300 md:text-3xl">
        <T v={{ en: "Wealth Dematerialized", zh: "财富的非物质化" }} />
      </h3>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ghost-300">
        <T
          v={{
            en: "The most valuable assets stopped being physical things. Value migrated off the balance sheet of matter and into logic, data and attention — weightless, and copyable at zero cost.",
            zh: "最有价值的资产，不再是有形之物。价值从物质的资产负债表上迁出，流入逻辑、数据与注意力——无重量，且以零成本被复制。",
          }}
        />
      </p>

      {/* ============================== PART 1 — chart ============================== */}
      <div className="mt-6 terminal rounded-xl p-3 md:p-4">
        <div className="mb-2 flex items-center justify-between">
          <span className="label-mono">
            <T v={{ en: "Intangible share of corporate value", zh: "无形资产占企业价值之比" }} />
          </span>
          <span className="mono tnum text-[0.65rem] text-ghost-500">S&amp;P 500 · 1975–2020</span>
        </div>

        <svg
          viewBox={`0 0 ${VB_W} ${VB_H}`}
          className="block h-auto w-full"
          role="img"
          aria-label="Rising share of intangible assets, 1975 to 2020"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <linearGradient id="ic-intan" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f2c863" stopOpacity="0.55" />
              <stop offset="55%" stopColor="#e2ad44" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#bf8f30" stopOpacity="0.04" />
            </linearGradient>
            <linearGradient id="ic-line" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#bf8f30" />
              <stop offset="100%" stopColor="#ffe2a0" />
            </linearGradient>
            <clipPath id="ic-reveal">
              <rect
                x={PAD_L}
                y={0}
                height={VB_H}
                width={revealed ? PLOT_W : 0}
                style={{ transition: "width 1600ms cubic-bezier(0.22,1,0.36,1)" }}
              />
            </clipPath>
          </defs>

          {/* gridlines + Y labels */}
          {Y_TICKS.map((tk) => {
            const y = yOf(tk);
            return (
              <g key={tk}>
                <line
                  x1={PAD_L}
                  x2={VB_W - PAD_R}
                  y1={y}
                  y2={y}
                  stroke="rgba(120,110,90,0.16)"
                  strokeWidth={1}
                />
                <text
                  x={PAD_L - 8}
                  y={y + 3.5}
                  textAnchor="end"
                  className="mono"
                  fontSize={10}
                  fill="#6b6453"
                >
                  {tk}%
                </text>
              </g>
            );
          })}

          {/* dim tangible region above the line (the shrinking "physical" share) */}
          <g clipPath="url(#ic-reveal)">
            <path d={tangibleArea} fill="rgba(120,110,90,0.07)" />
            {/* filled intangible area */}
            <path d={intangibleArea} fill="url(#ic-intan)" />
          </g>

          {/* the rising line — animated by stroke-dashoffset */}
          <path
            ref={lineRef}
            d={linePath}
            fill="none"
            stroke="url(#ic-line)"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              filter: "drop-shadow(0 0 6px rgba(226,173,68,0.45))",
              strokeDasharray: lineLen || undefined,
              strokeDashoffset: lineLen ? (revealed ? 0 : lineLen) : undefined,
              transition: "stroke-dashoffset 1700ms cubic-bezier(0.22,1,0.36,1)",
            }}
          />

          {/* data dots + value labels */}
          {ASSET_SHIFT.map((d, i) => {
            const cx = xOf(d.year);
            const cy = yOf(d.intangible);
            return (
              <g
                key={d.year}
                style={{
                  opacity: revealed ? 1 : 0,
                  transition: `opacity 500ms ease ${700 + i * 130}ms`,
                }}
              >
                <circle cx={cx} cy={cy} r={6} fill="#06070b" stroke="#f2c863" strokeWidth={2} />
                <circle cx={cx} cy={cy} r={2} fill="#ffe2a0" />
                <text
                  x={cx}
                  y={cy - 12}
                  textAnchor="middle"
                  className="mono tnum"
                  fontSize={11}
                  fill="#ffe2a0"
                  fontWeight={600}
                >
                  {d.intangible}%
                </text>
              </g>
            );
          })}

          {/* X axis year labels */}
          {ASSET_SHIFT.map((d) => (
            <text
              key={d.year}
              x={xOf(d.year)}
              y={VB_H - PAD_B + 22}
              textAnchor="middle"
              className="mono tnum"
              fontSize={10}
              fill="#6b6453"
            >
              {d.year}
            </text>
          ))}

          {/* axis baseline */}
          <line
            x1={PAD_L}
            x2={VB_W - PAD_R}
            y1={baseY}
            y2={baseY}
            stroke="rgba(120,110,90,0.4)"
            strokeWidth={1}
          />
        </svg>

        <p className="mt-2 text-center text-[0.72rem] leading-snug text-ghost-300">
          <T
            v={{
              en: `Intangible assets rose from ${first.intangible}% to ${last.intangible}% of corporate value between ${first.year} and ${last.year} — the balance sheet of capitalism turned to thought.`,
              zh: `${first.year} 至 ${last.year} 年间，无形资产从企业价值的 ${first.intangible}% 升至 ${last.intangible}%——资本主义的资产负债表，转向了思想本身。`,
            }}
          />
        </p>
      </div>

      <div className="mt-6 h-px rule-gold" />

      {/* ============================== PART 2 — asset cards ============================== */}
      <div className="mt-6">
        <div className="label-mono mb-3">
          <T v={{ en: "The new commanding assets", zh: "新的统治性资产" }} />
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {INFO_ASSETS.map((asset) => {
            const copyable = COPYABLE.has(asset.name.en);
            return (
              <div
                key={asset.name.en}
                className="group relative overflow-hidden rounded-xl border bg-void-900/50 p-4 transition-all duration-300 hover:-translate-y-0.5"
                style={{ borderColor: `${asset.accent}33`, borderTopColor: asset.accent, borderTopWidth: 2 }}
              >
                {/* weightless shimmer sweep on hover */}
                <span
                  className="pointer-events-none absolute inset-0 -translate-x-full opacity-0 transition-all duration-700 group-hover:translate-x-full group-hover:opacity-100"
                  style={{
                    background: `linear-gradient(105deg, transparent 30%, ${asset.accent}1f 50%, transparent 70%)`,
                  }}
                  aria-hidden
                />
                <div className="relative flex items-start justify-between gap-2">
                  <span className="flex items-center gap-2">
                    <span
                      className="h-2 w-2 shrink-0 rounded-full"
                      style={{ background: asset.accent, boxShadow: `0 0 8px ${asset.accent}` }}
                      aria-hidden
                    />
                    <span
                      className={`display text-lg leading-tight ${lang === "zh" ? "zh" : ""}`}
                      style={{ color: asset.accent }}
                    >
                      <T v={asset.name} />
                    </span>
                  </span>
                  {copyable && (
                    <span
                      className="mono shrink-0 rounded-full border px-1.5 py-0.5 text-[0.6rem] leading-none"
                      style={{ borderColor: `${asset.accent}55`, color: asset.accent }}
                      title={lang === "zh" ? "可零成本无限复制" : "infinitely copyable at zero cost"}
                    >
                      ×∞
                    </span>
                  )}
                </div>
                <p className="relative mt-2.5 text-[0.78rem] leading-relaxed text-ghost-300">
                  <T v={asset.gloss} />
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
