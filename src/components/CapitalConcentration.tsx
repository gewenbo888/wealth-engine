"use client";

import { useMemo, useState } from "react";
import { T, useLang } from "./lang";
import {
  WEALTH_DISTS,
  ELITE_TYPES,
  type WealthDist,
  type EliteType,
} from "./content";

const ROSE = "#ef5a72";

/* Square Lorenz plot geometry (SVG user units). */
const PLOT = 280;
const PAD = 40;
const X0 = PAD;
const Y0 = PLOT + PAD; // bottom-left origin
const W = PLOT;

/** Population brackets the four `shares` slots map onto (cumulative %). */
const POP_BREAKS = [0, 50, 90, 99, 100] as const;

type LorenzPoint = { px: number; py: number; popPct: number; wealthPct: number };

/** Build cumulative Lorenz points from a distribution's four shares. */
function lorenzPoints(d: WealthDist): LorenzPoint[] {
  const pts: LorenzPoint[] = [{ px: X0, py: Y0, popPct: 0, wealthPct: 0 }];
  let cumWealth = 0;
  for (let i = 0; i < d.shares.length; i++) {
    cumWealth += d.shares[i];
    const popPct = POP_BREAKS[i + 1];
    pts.push({
      px: X0 + (popPct / 100) * W,
      py: Y0 - (Math.min(cumWealth, 100) / 100) * W,
      popPct,
      wealthPct: Math.min(cumWealth, 100),
    });
  }
  return pts;
}

/** Path string ("M..L..") through a set of Lorenz points. */
function lorenzPath(pts: LorenzPoint[]): string {
  return pts
    .map((p, i) => `${i === 0 ? "M" : "L"}${p.px.toFixed(1)},${p.py.toFixed(1)}`)
    .join(" ");
}

/** Closed area between the Lorenz curve and the equality diagonal (the Gini area). */
function giniAreaPath(pts: LorenzPoint[]): string {
  const curve = pts.map((p) => `L${p.px.toFixed(1)},${p.py.toFixed(1)}`).join(" ");
  // start bottom-left, trace curve to top-right, return along diagonal
  return `M${X0},${Y0} ${curve} L${X0},${Y0} Z`;
}

const SHARE_LABELS: { en: string; zh: string }[] = [
  { en: "Bottom 50%", zh: "底层 50%" },
  { en: "Next 40%", zh: "其上 40%" },
  { en: "Top 10% (excl. 1%)", zh: "前 10%（不含 1%）" },
  { en: "Top 1%", zh: "前 1%" },
];

export default function CapitalConcentration() {
  const { lang } = useLang();
  const [activeKey, setActiveKey] = useState<string>(WEALTH_DISTS[0].key);

  const dist = useMemo<WealthDist>(
    () => WEALTH_DISTS.find((d) => d.key === activeKey) ?? WEALTH_DISTS[0],
    [activeKey]
  );

  const pts = useMemo(() => lorenzPoints(dist), [dist]);
  const maxShare = Math.max(...dist.shares);

  return (
    <div className="holo rounded-2xl p-5 md:p-8">
      <div className="mb-6">
        <p className="label-mono mb-2">Section 08 · 权力 × 精英</p>
        <h3 className="display text-2xl text-ghost-50 md:text-3xl">
          <T v={{ en: "Power, Elites & Civilization", zh: "权力、精英与文明" }} />
        </h3>
        <p className="mt-2 max-w-2xl text-sm text-ghost-300">
          <T
            v={{
              en: "Wealth becomes power; power defends wealth. Left unchecked, the loop concentrates — the curve bows away from equality.",
              zh: "财富化为权力，权力守护财富。若不加约束，循环便不断集中——曲线，由平等向外弯曲。",
            }}
          />
        </p>
      </div>

      {/* DISTRIBUTION SELECTOR */}
      <div className="mb-6 flex flex-wrap gap-2">
        {WEALTH_DISTS.map((d) => {
          const on = d.key === activeKey;
          return (
            <button
              key={d.key}
              onClick={() => setActiveKey(d.key)}
              aria-pressed={on}
              className={`mono rounded-full border px-3 py-1.5 text-[0.7rem] transition ${
                on ? "border-transparent" : "border-void-700 text-ghost-500 hover:border-void-600"
              }`}
              style={
                on
                  ? {
                      color: d.accent,
                      backgroundColor: `${d.accent}1a`,
                      boxShadow: `inset 0 0 0 1px ${d.accent}66`,
                    }
                  : undefined
              }
            >
              {d.name[lang]}
            </button>
          );
        })}
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        {/* LORENZ CURVE */}
        <div className="terminal rounded-xl p-4">
          <svg
            viewBox={`0 0 ${PLOT + PAD * 2} ${PLOT + PAD * 1.5}`}
            className="h-auto w-full"
            role="img"
            aria-label="Lorenz curve of wealth concentration"
          >
            {/* plot frame */}
            <rect
              x={X0}
              y={Y0 - W}
              width={W}
              height={W}
              fill="none"
              stroke="#bf8f30"
              strokeOpacity={0.18}
              strokeWidth={0.8}
            />
            {/* faint quartile gridlines */}
            {[25, 50, 75].map((g) => (
              <g key={g}>
                <line
                  x1={X0 + (g / 100) * W}
                  y1={Y0 - W}
                  x2={X0 + (g / 100) * W}
                  y2={Y0}
                  stroke="#bf8f30"
                  strokeOpacity={0.08}
                  strokeWidth={0.6}
                />
                <line
                  x1={X0}
                  y1={Y0 - (g / 100) * W}
                  x2={X0 + W}
                  y2={Y0 - (g / 100) * W}
                  stroke="#bf8f30"
                  strokeOpacity={0.08}
                  strokeWidth={0.6}
                />
              </g>
            ))}

            {/* the Gini area (rose, low opacity) */}
            <path
              d={giniAreaPath(pts)}
              fill={ROSE}
              fillOpacity={0.16}
              stroke="none"
              style={{ transition: "all 0.6s cubic-bezier(0.2,0.7,0.2,1)" }}
            />

            {/* line of perfect equality */}
            <line
              x1={X0}
              y1={Y0}
              x2={X0 + W}
              y2={Y0 - W}
              stroke="#6b6453"
              strokeWidth={1}
              strokeDasharray="4 5"
            />

            {/* Lorenz curve */}
            <path
              d={lorenzPath(pts)}
              fill="none"
              stroke={dist.accent}
              strokeWidth={2.2}
              strokeLinejoin="round"
              strokeLinecap="round"
              style={{
                transition: "all 0.6s cubic-bezier(0.2,0.7,0.2,1)",
                filter: `drop-shadow(0 0 6px ${dist.accent}88)`,
              }}
            />

            {/* curve vertex dots */}
            {pts.map((p, i) => (
              <circle
                key={i}
                cx={p.px}
                cy={p.py}
                r={2.6}
                fill={dist.accent}
                style={{ transition: "all 0.6s cubic-bezier(0.2,0.7,0.2,1)" }}
              />
            ))}

            {/* axis labels */}
            <text
              x={X0 + W / 2}
              y={Y0 + 26}
              textAnchor="middle"
              className={`mono ${lang === "zh" ? "zh" : ""}`}
              fill="#989080"
              fontSize={9}
            >
              {lang === "zh" ? "人口累计 →" : "cumulative population →"}
            </text>
            <text
              x={X0 - 14}
              y={Y0 - W / 2}
              textAnchor="middle"
              transform={`rotate(-90 ${X0 - 14} ${Y0 - W / 2})`}
              className={`mono ${lang === "zh" ? "zh" : ""}`}
              fill="#989080"
              fontSize={9}
            >
              {lang === "zh" ? "财富累计 →" : "cumulative wealth →"}
            </text>
          </svg>
        </div>

        {/* GINI + SHARE BARS + GLOSS */}
        <div className="flex flex-col gap-5">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="label-mono mb-1">
                <T v={{ en: "Gini coefficient", zh: "基尼系数" }} />
              </p>
              <div className="mono flex items-baseline gap-2">
                <span className="rose-text tnum text-5xl font-semibold md:text-6xl">
                  {dist.gini.toFixed(2)}
                </span>
                <span className="text-xs text-ghost-500">
                  <T v={{ en: "0 = equal · 1 = total", zh: "0 = 平等 · 1 = 全归一人" }} />
                </span>
              </div>
            </div>
            <div className="text-right">
              <span
                className={`display block text-lg leading-tight md:text-xl ${lang === "zh" ? "zh" : ""}`}
                style={{ color: dist.accent }}
              >
                {dist.name[lang]}
              </span>
              <span className="mono text-[0.7rem] text-ghost-500">{dist.era[lang]}</span>
            </div>
          </div>

          {/* share bars */}
          <div className="flex flex-col gap-2.5">
            {dist.shares.map((share, i) => {
              const isTop = i === dist.shares.length - 1;
              const color = isTop ? ROSE : dist.accent;
              return (
                <div key={i}>
                  <div className="mb-1 flex items-center justify-between text-[0.68rem]">
                    <span className={`text-ghost-300 ${lang === "zh" ? "zh" : ""}`}>
                      {SHARE_LABELS[i][lang]}
                    </span>
                    <span className="mono tnum" style={{ color }}>
                      {share}%
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-void-800">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${(share / maxShare) * 100}%`,
                        background: color,
                        boxShadow: `0 0 8px ${color}66`,
                        transition: "width 0.6s cubic-bezier(0.2,0.7,0.2,1)",
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="rule-gold" />

          <p key={dist.key} className="rise-in text-sm leading-relaxed text-ghost-200">
            <T v={dist.gloss} />
          </p>
        </div>
      </div>

      {/* ELITE TYPES */}
      <div className="mt-8">
        <p className="label-mono mb-1">
          <T v={{ en: "Which base of wealth each elite rode", zh: "每种精英所骑乘的财富之基" }} />
        </p>
        <p className="mb-4 max-w-2xl text-sm text-ghost-300">
          <T
            v={{
              en: "Different ages crown different elites — but each rides a base of wealth, and bends the rules to defend it.",
              zh: "不同的时代加冕不同的精英——但每一种都骑乘着一份财富之基，并扭曲规则以守护它。",
            }}
          />
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ELITE_TYPES.map((elite: EliteType, i: number) => (
            <div
              key={i}
              className="rounded-xl border border-void-700 bg-void-900/40 p-4 transition hover:border-void-600"
              style={{ borderLeft: `2px solid ${elite.accent}` }}
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <span
                  className={`display text-base leading-tight md:text-lg ${lang === "zh" ? "zh" : ""}`}
                  style={{ color: elite.accent }}
                >
                  {elite.name[lang]}
                </span>
              </div>
              <span
                className="mono inline-block rounded-full px-2 py-0.5 text-[0.62rem]"
                style={{ backgroundColor: `${elite.accent}1a`, color: elite.accent }}
              >
                <T v={elite.basis} />
              </span>
              <p className="mt-2.5 text-[0.82rem] leading-relaxed text-ghost-300">
                <T v={elite.gloss} />
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
