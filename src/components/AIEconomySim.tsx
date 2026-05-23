"use client";

import { useMemo, useState } from "react";
import { T, useLang } from "./lang";
import {
  AI_LEVERS,
  POSTLABOR_SCENARIOS,
  type AILever,
  type PostLaborScenario,
} from "./content";

const GOLD = "#e2ad44";
const JADE = "#25c08a";

type LeverKey = AILever["key"];
type LeverState = Record<LeverKey, number>;

/* Quadrant field geometry: x = ownership concentration, y = automation. */
const FIELD = 260;
const FPAD = 28;
const FX0 = FPAD;
const FY0 = FIELD + FPAD; // bottom-left origin (automation grows upward)

/* Map a scenario key to its corner of the (ownership, automation) field. */
const SCENARIO_REGIONS: { key: string; cx: number; cy: number; label: { en: string; zh: string } }[] = [
  // low ownership-concentration (broad), high automation
  { key: "abundance", cx: 0.22, cy: 0.78, label: { en: "abundance", zh: "丰裕" } },
  // high ownership-concentration, high automation
  { key: "feudal", cx: 0.78, cy: 0.78, label: { en: "feudal", zh: "封建" } },
  // broad ownership / dividend, lower automation pressure (rentier sits low-left)
  { key: "rentier", cx: 0.22, cy: 0.28, label: { en: "rentier", zh: "食利" } },
  // concentrated-ish but balanced, moderate automation (human-meaning low-right)
  { key: "hybrid", cx: 0.78, cy: 0.28, label: { en: "hybrid", zh: "混合" } },
];

const DEFAULTS: LeverState = {
  automation: 60,
  ownership: 55,
  redistribution: 30,
  access: 45,
};

/** Total output rises strongly with automation. */
function computeOutput(s: LeverState): number {
  // base economy + automation leverage; can exceed 100
  return Math.round(25 + s.automation * 0.95);
}

/**
 * Shared prosperity: how broadly the surplus reaches people.
 * Broad ownership, redistribution and open access raise it.
 * Automation pulls it DOWN unless those three compensate.
 */
function computeShared(s: LeverState): number {
  const broadOwnership = 100 - s.ownership; // broad = high
  // compensating sharing forces, weighted
  const sharing =
    0.45 * broadOwnership + 0.4 * s.redistribution + 0.15 * s.access;
  // automation displaces labor income; its bite is offset by how strong sharing is
  const automationBite = (s.automation / 100) * (60 - 0.5 * sharing);
  const raw = 0.55 * sharing + 0.45 * (100 - s.automation) + 30 - automationBite;
  return Math.max(0, Math.min(100, Math.round(raw)));
}

/** Map levers + shared-prosperity onto one of the four post-labor scenarios. */
function pickScenario(s: LeverState, shared: number): string {
  const broad = 100 - s.ownership;
  const highAuto = s.automation >= 55;
  if (highAuto && shared >= 60) return "abundance";
  if (highAuto && shared < 40) return "feudal";
  // ownership-driven sharing (dividend / sovereign fund), not labor
  if (s.redistribution >= 60 && broad >= 50 && shared >= 45) return "rentier";
  return "hybrid";
}

function Gauge({
  label,
  sub,
  value,
  max,
  color,
}: {
  label: { en: string; zh: string };
  sub: { en: string; zh: string };
  value: number;
  max: number;
  color: string;
}) {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <div>
      <div className="mb-1.5 flex items-end justify-between">
        <div>
          <p className="label-mono mb-0.5">
            <T v={label} />
          </p>
          <p className="text-[0.66rem] text-ghost-500">
            <T v={sub} />
          </p>
        </div>
        <span className="mono tnum text-2xl font-semibold" style={{ color }}>
          {value}
        </span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-void-800">
        <div
          className="h-full rounded-full"
          style={{
            width: `${pct}%`,
            background: color,
            boxShadow: `0 0 10px ${color}88`,
            transition: "width 0.45s cubic-bezier(0.2,0.7,0.2,1)",
          }}
        />
      </div>
    </div>
  );
}

export default function AIEconomySim() {
  const { lang } = useLang();
  const [levers, setLevers] = useState<LeverState>(DEFAULTS);

  const output = useMemo(() => computeOutput(levers), [levers]);
  const shared = useMemo(() => computeShared(levers), [levers]);
  const scenarioKey = useMemo(
    () => pickScenario(levers, shared),
    [levers, shared]
  );
  const scenario = useMemo<PostLaborScenario>(
    () =>
      POSTLABOR_SCENARIOS.find((p) => p.key === scenarioKey) ??
      POSTLABOR_SCENARIOS[0],
    [scenarioKey]
  );

  // marker position: x = ownership concentration, y = automation (up)
  const markerX = FX0 + (levers.ownership / 100) * FIELD;
  const markerY = FY0 - (levers.automation / 100) * FIELD;

  function setLever(key: LeverKey, val: number) {
    setLevers((prev) => ({ ...prev, [key]: val }));
  }

  return (
    <div className="holo rounded-2xl p-5 md:p-8">
      <div className="mb-6">
        <p className="label-mono mb-2">Section 09 · AI × 后劳动</p>
        <h3 className="display text-2xl text-ghost-50 md:text-3xl">
          <T v={{ en: "AI, Automation & Post-Labor Economies", zh: "AI、自动化与后劳动经济" }} />
        </h3>
        <p className="mt-2 max-w-2xl text-sm text-ghost-300">
          <T
            v={{
              en: "The same machines can build broad abundance or techno-feudalism. The outcome turns on who owns them — and how the gains are shared.",
              zh: "同样的机器，既能建起广泛的丰裕，也能筑成技术封建。结局取决于：谁拥有它们——以及收益如何被分享。",
            }}
          />
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        {/* LEVERS */}
        <div className="flex flex-col gap-5">
          {AI_LEVERS.map((lever: AILever) => {
            const val = levers[lever.key];
            return (
              <div key={lever.key}>
                <div className="mb-1 flex items-baseline justify-between gap-3">
                  <span className={`text-sm font-medium text-ghost-100 ${lang === "zh" ? "zh" : ""}`}>
                    {lever.name[lang]}
                  </span>
                  <span className="mono tnum text-sm text-gold-300">{val}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={val}
                  onChange={(e) => setLever(lever.key, Number(e.target.value))}
                  aria-label={lever.name[lang]}
                  className="ai-slider h-1.5 w-full cursor-pointer appearance-none rounded-full"
                  style={{
                    background: `linear-gradient(90deg, ${GOLD} 0%, ${GOLD} ${val}%, #1a1c24 ${val}%, #1a1c24 100%)`,
                  }}
                />
                <div className="mono mt-1 flex justify-between text-[0.62rem] text-ghost-500">
                  <span className={lang === "zh" ? "zh" : ""}>{lever.lo[lang]}</span>
                  <span className={lang === "zh" ? "zh" : ""}>{lever.hi[lang]}</span>
                </div>
                <p className="mt-1 text-[0.72rem] leading-snug text-ghost-300">
                  <T v={lever.gloss} />
                </p>
              </div>
            );
          })}

          <style jsx>{`
            .ai-slider::-webkit-slider-thumb {
              -webkit-appearance: none;
              appearance: none;
              width: 16px;
              height: 16px;
              border-radius: 50%;
              background: #f2c863;
              box-shadow: 0 0 8px ${GOLD};
              cursor: pointer;
              border: none;
            }
            .ai-slider::-moz-range-thumb {
              width: 16px;
              height: 16px;
              border-radius: 50%;
              background: #f2c863;
              box-shadow: 0 0 8px ${GOLD};
              cursor: pointer;
              border: none;
            }
          `}</style>
        </div>

        {/* FIELD + METRICS + SCENARIO */}
        <div className="flex flex-col gap-5">
          {/* quadrant field */}
          <div className="terminal rounded-xl p-4">
            <svg
              viewBox={`0 0 ${FIELD + FPAD * 2} ${FIELD + FPAD * 2}`}
              className="h-auto w-full"
              role="img"
              aria-label="Post-labor scenario field"
            >
              {/* scenario regions, faintly shaded */}
              {SCENARIO_REGIONS.map((r) => {
                const sc = POSTLABOR_SCENARIOS.find((p) => p.key === r.key);
                const accent = sc?.accent ?? GOLD;
                const active = r.key === scenarioKey;
                const rx = FX0 + (r.cx - 0.25) * FIELD;
                const ry = FY0 - (r.cy + 0.25) * FIELD;
                return (
                  <g key={r.key}>
                    <rect
                      x={rx}
                      y={ry}
                      width={FIELD * 0.5}
                      height={FIELD * 0.5}
                      fill={accent}
                      fillOpacity={active ? 0.16 : 0.05}
                      stroke={accent}
                      strokeOpacity={active ? 0.4 : 0.12}
                      strokeWidth={0.8}
                      rx={6}
                      style={{ transition: "all 0.35s ease" }}
                    />
                    <text
                      x={FX0 + r.cx * FIELD}
                      y={FY0 - r.cy * FIELD}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      className={`mono ${lang === "zh" ? "zh" : ""}`}
                      fill={accent}
                      fillOpacity={active ? 0.95 : 0.4}
                      fontSize={9}
                    >
                      {r.label[lang]}
                    </text>
                  </g>
                );
              })}

              {/* axis frame */}
              <rect
                x={FX0}
                y={FY0 - FIELD}
                width={FIELD}
                height={FIELD}
                fill="none"
                stroke="#bf8f30"
                strokeOpacity={0.18}
                strokeWidth={0.8}
                rx={4}
              />

              {/* current-state marker */}
              <circle
                cx={markerX}
                cy={markerY}
                r={14}
                fill={scenario.accent}
                fillOpacity={0.18}
                style={{ transition: "all 0.35s cubic-bezier(0.2,0.7,0.2,1)" }}
              />
              <circle
                cx={markerX}
                cy={markerY}
                r={5}
                fill={scenario.accent}
                stroke="#06070b"
                strokeWidth={1.5}
                style={{
                  transition: "all 0.35s cubic-bezier(0.2,0.7,0.2,1)",
                  filter: `drop-shadow(0 0 8px ${scenario.accent})`,
                }}
              />

              {/* axis labels */}
              <text
                x={FX0 + FIELD / 2}
                y={FY0 + 20}
                textAnchor="middle"
                className={`mono ${lang === "zh" ? "zh" : ""}`}
                fill="#989080"
                fontSize={9}
              >
                {lang === "zh" ? "所有权集中度 →" : "ownership concentration →"}
              </text>
              <text
                x={FX0 - 14}
                y={FY0 - FIELD / 2}
                textAnchor="middle"
                transform={`rotate(-90 ${FX0 - 14} ${FY0 - FIELD / 2})`}
                className={`mono ${lang === "zh" ? "zh" : ""}`}
                fill="#989080"
                fontSize={9}
              >
                {lang === "zh" ? "自动化 →" : "automation →"}
              </text>
            </svg>
          </div>

          {/* metrics */}
          <div className="flex flex-col gap-4">
            <Gauge
              label={{ en: "Total output", zh: "总产出" }}
              sub={{ en: "wealth machines produce", zh: "机器生产的财富" }}
              value={output}
              max={120}
              color={GOLD}
            />
            <Gauge
              label={{ en: "Shared prosperity", zh: "共享的繁荣" }}
              sub={{ en: "how broadly surplus reaches people", zh: "盈余触及人群的广度" }}
              value={shared}
              max={100}
              color={JADE}
            />
          </div>
        </div>
      </div>

      {/* SCENARIO VERDICT */}
      <div className="mt-8">
        <div className="rule-gold mb-5" />
        <div
          key={scenario.key}
          className="rise-in rounded-xl border p-5 md:p-6"
          style={{
            borderColor: `${scenario.accent}55`,
            background: `linear-gradient(120deg, ${scenario.accent}14, transparent 70%)`,
          }}
        >
          <p className="label-mono mb-2">
            <T v={{ en: "Resulting economy", zh: "由此而来的经济" }} />
          </p>
          <h4
            className={`display text-2xl leading-tight md:text-3xl ${lang === "zh" ? "zh" : ""}`}
            style={{ color: scenario.accent, textShadow: `0 0 18px ${scenario.accent}55` }}
          >
            {scenario.name[lang]}
          </h4>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ghost-200">
            <T v={scenario.gloss} />
          </p>
        </div>
      </div>
    </div>
  );
}
