"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { T, useLang } from "./lang";
import { PROD_ERAS, type ProdEra } from "./content";

const GOLD = "#e2ad44";
const JADE = "#25c08a";

/** Map a value onto a 0..1 fraction of a shared log scale. */
function logFrac(value: number, min: number, max: number): number {
  const lo = Math.log10(Math.max(min, 1));
  const hi = Math.log10(max);
  const v = Math.log10(Math.max(value, 1));
  return Math.max(0, Math.min(1, (v - lo) / (hi - lo)));
}

function fmtInt(n: number): string {
  return n.toLocaleString("en-US");
}

export default function EnergyLaborFlow() {
  const { lang } = useLang();
  const eras = PROD_ERAS;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  // shared scales so bars are comparable across eras
  const { wMin, wMax, oMin, oMax } = useMemo(() => {
    const w = eras.map((e) => e.watts);
    const o = eras.map((e) => e.output);
    return {
      wMin: Math.min(...w),
      wMax: Math.max(...w),
      oMin: Math.min(...o),
      oMax: Math.max(...o),
    };
  }, [eras]);

  // slow auto-cycle through eras unless paused
  useEffect(() => {
    if (paused) return;
    timer.current = setInterval(() => {
      setActive((a) => (a + 1) % eras.length);
    }, 2600);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [paused, eras.length]);

  const cur: ProdEra = eras[active];
  const servants = Math.round(cur.watts / 100); // a human body ≈ 100 W
  const figures = Math.min(servants, 60);

  return (
    <div className="holo rounded-2xl p-5 md:p-8">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="label-mono mb-2">Section 04 · 能量 × 劳动</p>
          <h3 className="display text-2xl text-ghost-50 md:text-3xl">
            <T v={{ en: "Energy, Labor & Production", zh: "能量、劳动与生产" }} />
          </h3>
          <p className="mt-2 max-w-2xl text-sm text-ghost-300">
            <T
              v={{
                en: "Wealth is transformed energy organized by labor. Output per person tracks the energy each person commands.",
                zh: "财富是被劳动组织起来的、转化的能量。人均产出，紧随每个人所调遣的能量。",
              }}
            />
          </p>
        </div>
        <button
          onClick={() => setPaused((p) => !p)}
          className="mono rounded-full border border-gold-500/30 px-4 py-1.5 text-[0.7rem] text-gold-300 transition hover:border-gold-500/60 hover:bg-gold-500/10"
          aria-pressed={paused}
        >
          {paused ? <T v={{ en: "▶ Resume", zh: "▶ 继续" }} /> : <T v={{ en: "❚❚ Pause", zh: "❚❚ 暂停" }} />}
        </button>
      </div>

      {/* legend for the two bar series */}
      <div className="mono mb-4 flex items-center gap-5 text-[0.68rem]">
        <span className="flex items-center gap-1.5 text-ghost-300">
          <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: GOLD }} />
          <T v={{ en: "Energy commanded (W)", zh: "调遣的能量 (W)" }} />
        </span>
        <span className="flex items-center gap-1.5 text-ghost-300">
          <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: JADE }} />
          <T v={{ en: "Output per person (×)", zh: "人均产出 (×)" }} />
        </span>
        <span className="text-ghost-500">
          <T v={{ en: "log scale", zh: "对数刻度" }} />
        </span>
      </div>

      {/* ERA COLUMNS */}
      <div className="terminal grid grid-cols-6 gap-1.5 rounded-xl p-3 md:gap-3 md:p-5">
        {eras.map((era, i) => {
          const on = i === active;
          const wf = logFrac(era.watts, wMin, wMax);
          const of = logFrac(era.output, oMin, oMax);
          return (
            <button
              key={era.key}
              onClick={() => {
                setActive(i);
                setPaused(true);
              }}
              aria-pressed={on}
              className="group flex flex-col items-center transition"
            >
              {/* paired bars */}
              <div className="flex h-40 w-full items-end justify-center gap-1 md:h-48 md:gap-1.5">
                <div className="flex h-full flex-1 items-end justify-center">
                  <div
                    className="w-full max-w-[22px] rounded-t-sm transition-all duration-500"
                    style={{
                      height: `${Math.max(wf * 100, 3)}%`,
                      backgroundColor: GOLD,
                      opacity: on ? 1 : 0.42,
                      boxShadow: on ? `0 0 12px ${GOLD}88` : "none",
                    }}
                  />
                </div>
                <div className="flex h-full flex-1 items-end justify-center">
                  <div
                    className="w-full max-w-[22px] rounded-t-sm transition-all duration-500"
                    style={{
                      height: `${Math.max(of * 100, 3)}%`,
                      backgroundColor: JADE,
                      opacity: on ? 1 : 0.42,
                      boxShadow: on ? `0 0 12px ${JADE}88` : "none",
                    }}
                  />
                </div>
              </div>

              {/* raw values */}
              <div className="mono mt-2 flex w-full flex-col items-center gap-0.5 text-center text-[0.6rem] leading-tight md:text-[0.66rem]">
                <span className="tnum" style={{ color: GOLD }}>
                  {fmtInt(era.watts)} W
                </span>
                <span className="tnum" style={{ color: JADE }}>
                  ×{fmtInt(era.output)}
                </span>
              </div>

              {/* era name */}
              <span
                className={`mt-2 text-center text-[0.66rem] font-medium leading-tight transition md:text-xs ${
                  lang === "zh" ? "zh" : ""
                }`}
                style={{ color: on ? era.accent : "#989080" }}
              >
                {era.name[lang]}
              </span>
              <span className="mono text-center text-[0.56rem] text-ghost-500 md:text-[0.6rem]">
                {era.era[lang]}
              </span>
            </button>
          );
        })}
      </div>

      {/* DETAIL PANEL for the active era */}
      <div key={cur.key} className="rise-in mt-6 grid gap-6 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div>
          <div className="mb-2 flex items-baseline gap-3">
            <span
              className={`display text-xl text-ghost-50 md:text-2xl ${lang === "zh" ? "zh" : ""}`}
              style={{ color: cur.accent }}
            >
              {cur.name[lang]}
            </span>
            <span className="mono text-[0.7rem] text-ghost-500">{cur.era[lang]}</span>
          </div>
          <p className="text-sm leading-relaxed text-ghost-200">
            <T v={cur.gloss} />
          </p>

          <div className="mt-4 flex items-end gap-2">
            <span className="label-mono">
              <T v={{ en: "Productivity multiplier", zh: "生产率乘数" }} />
            </span>
          </div>
          <div className="mono mt-1 flex items-baseline gap-1">
            <span className="tnum gold-text text-4xl font-semibold md:text-5xl">
              ×{fmtInt(cur.output)}
            </span>
            <span className="text-xs text-ghost-500">
              <T v={{ en: "vs a forager", zh: "相对采集者" }} />
            </span>
          </div>
        </div>

        {/* invisible energy servants */}
        <div className="terminal rounded-xl p-4">
          <p className="label-mono mb-1">
            <T v={{ en: "Invisible energy servants", zh: "无形的能量仆从" }} />
          </p>
          <div className="mono mb-3 flex items-baseline gap-1.5">
            <span className="tnum jade-text text-3xl font-semibold md:text-4xl">
              {fmtInt(servants)}
            </span>
            <span className="text-xs text-ghost-500">
              <T v={{ en: "human-equivalents (≈100 W each)", zh: "个人力当量（每个 ≈100 W）" }} />
            </span>
          </div>
          <div className="flex flex-wrap gap-1">
            {Array.from({ length: figures }).map((_, i) => (
              <span
                key={i}
                className="h-2 w-2 rounded-full"
                style={{
                  backgroundColor: cur.accent,
                  opacity: 0.85,
                  boxShadow: `0 0 4px ${cur.accent}66`,
                }}
              />
            ))}
            {servants > figures && (
              <span className="mono ml-1 self-center text-[0.6rem] text-ghost-500">
                +{fmtInt(servants - figures)}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
