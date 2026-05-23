"use client";

import { useState, useEffect, useRef } from "react";
import { T, useLang } from "./lang";
import { WEALTH_EPOCHS } from "./content";

const STEP_MS = 2500;

export default function SurplusLadder() {
  const { lang } = useLang();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  // Render bottom = oldest, top = newest. Reverse the array for display.
  const rungs = WEALTH_EPOCHS;
  const n = rungs.length;

  useEffect(() => {
    if (paused) return;
    timer.current = setInterval(() => {
      setActive((a) => (a + 1) % n);
    }, STEP_MS);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [paused, n]);

  return (
    <div
      className="holo rounded-2xl p-5 md:p-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="label-mono">The Origin of Wealth · 财富的起源</div>
      <h3 className="mt-1 display text-2xl text-gold-300 md:text-3xl">
        <T v={{ en: "The Surplus Ladder", zh: "盈余的阶梯" }} />
      </h3>
      <p className="mt-2 max-w-xl text-sm text-ghost-300">
        <T
          v={{
            en: "Each rung stores more coordination than the last — favor, surplus, money, credit, code. Wealth climbing into abstraction.",
            zh: "每一级，都比前一级储存更多的协调——人情、盈余、货币、信贷、代码。财富，正攀升入抽象。",
          }}
        />
      </p>

      <div className="mt-6 flex gap-4 md:gap-6">
        {/* Left vertical axis */}
        <div className="relative w-6 shrink-0 md:w-8">
          <div className="absolute inset-0 flex items-center justify-center">
            <span
              className="mono whitespace-nowrap text-[0.6rem] uppercase tracking-[0.3em] text-ghost-500"
              style={{ transform: "rotate(180deg)", writingMode: "vertical-rl" }}
            >
              <T v={{ en: "stored coordination →", zh: "被储存的协调 →" }} />
            </span>
          </div>
        </div>

        {/* Ladder — ascending: top of list rendered at top (newest), bottom oldest */}
        <div className="flex-1">
          <div className="flex flex-col-reverse gap-1.5">
            {rungs.map((rung, i) => {
              const isActive = i === active;
              // climbing indent: higher rungs shift right to suggest ascent
              const indentPct = (i / (n - 1)) * 22;
              return (
                <div key={rung.key} style={{ marginLeft: `${indentPct}%` }}>
                  <button
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    className="group block w-full text-left transition-all duration-300"
                    aria-pressed={isActive}
                  >
                    <div
                      className="relative flex items-center gap-3 rounded-lg border px-3 py-2.5 transition-all duration-300"
                      style={{
                        borderColor: isActive ? rung.accent : "rgba(120,110,90,0.18)",
                        background: isActive
                          ? `linear-gradient(90deg, ${rung.accent}22, transparent 80%)`
                          : "rgba(8,9,14,0.4)",
                        boxShadow: isActive ? `0 0 24px -6px ${rung.accent}66` : "none",
                      }}
                    >
                      {/* climbing marker / glow node */}
                      <span
                        className="relative flex h-2.5 w-2.5 shrink-0 items-center justify-center"
                        aria-hidden
                      >
                        <span
                          className="absolute h-2.5 w-2.5 rounded-full transition-all duration-300"
                          style={{
                            background: rung.accent,
                            opacity: isActive ? 1 : 0.35,
                            boxShadow: isActive ? `0 0 12px 2px ${rung.accent}` : "none",
                          }}
                        />
                        {isActive && (
                          <span
                            className="pulse absolute h-4 w-4 rounded-full"
                            style={{ background: rung.accent, opacity: 0.25 }}
                          />
                        )}
                      </span>

                      {/* rung index */}
                      <span className="mono tnum w-5 shrink-0 text-[0.65rem] text-ghost-500">
                        {String(i + 1).padStart(2, "0")}
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="mono block truncate text-[0.65rem] uppercase tracking-wider text-ghost-500">
                          <T v={rung.era} />
                        </span>
                        <span
                          className={`display block truncate text-base leading-tight md:text-lg ${lang === "zh" ? "zh" : ""}`}
                          style={{ color: isActive ? rung.accent : "#cbc4b2" }}
                        >
                          <T v={rung.name} />
                        </span>
                      </span>

                      {/* abstraction meter — fills with height up the ladder */}
                      <span className="hidden w-16 shrink-0 sm:block" aria-hidden>
                        <span className="block h-1 w-full overflow-hidden rounded-full bg-void-700">
                          <span
                            className="block h-full rounded-full transition-all duration-500"
                            style={{
                              width: `${((i + 1) / n) * 100}%`,
                              background: rung.accent,
                              opacity: isActive ? 1 : 0.5,
                            }}
                          />
                        </span>
                      </span>
                    </div>

                    {/* expanding gain text */}
                    <div
                      className="overflow-hidden transition-all duration-500 ease-out"
                      style={{
                        maxHeight: isActive ? 120 : 0,
                        opacity: isActive ? 1 : 0,
                      }}
                    >
                      <p
                        className="mt-1.5 border-l-2 pl-3 text-xs leading-relaxed text-ghost-200 md:text-sm"
                        style={{ borderColor: `${rung.accent}88` }}
                      >
                        <T v={rung.gain} />
                      </p>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-5 h-px rule-gold" />
      <div className="mt-3 flex items-center justify-between text-[0.65rem]">
        <span className="mono uppercase tracking-wider text-ghost-500">
          {paused ? (
            <T v={{ en: "paused — climb resumes on exit", zh: "暂停——离开后继续攀升" }} />
          ) : (
            <T v={{ en: "auto-climbing", zh: "自动攀升" }} />
          )}
        </span>
        <span className="mono tnum text-ghost-300">
          {String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}
