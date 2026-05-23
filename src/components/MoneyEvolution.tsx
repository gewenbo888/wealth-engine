"use client";

import { useState, useEffect, useRef } from "react";
import { T, useLang } from "./lang";
import { MONEY_FORMS, VALUE_SOURCES } from "./content";

const CYCLE_MS = 4200;

export default function MoneyEvolution() {
  const { lang } = useLang();
  const [sel, setSel] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const forms = MONEY_FORMS;
  const n = forms.length;
  const current = forms[sel];

  useEffect(() => {
    if (paused) return;
    timer.current = setInterval(() => {
      setSel((s) => (s + 1) % n);
    }, CYCLE_MS);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [paused, n]);

  // Teaching point: where does this form's value come from? Group the
  // "physical" sources (intrinsic+scarcity) vs the "abstract" sources
  // (trust+consensus+state+network) to surface the historical shift.
  const physical = current.scores.intrinsic + current.scores.scarcity;
  const abstract =
    current.scores.trust + current.scores.consensus + current.scores.state + current.scores.network;
  const tiltAbstract = abstract / (physical * 2 + abstract); // 0..1, weight toward abstract

  return (
    <div
      className="holo rounded-2xl p-5 md:p-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="label-mono">Money &amp; the Nature of Value · 货币与价值的本质</div>
      <h3 className="mt-1 display text-2xl text-gold-300 md:text-3xl">
        <T v={{ en: "What gives money value?", zh: "是什么赋予货币价值？" }} />
      </h3>

      {/* Timeline of money forms */}
      <div className="mt-5">
        <div className="mb-2 flex items-center justify-between text-[0.6rem]">
          <span className="mono uppercase tracking-wider text-ghost-500">
            <T v={{ en: "ancient", zh: "古老" }} />
          </span>
          <span className="mono uppercase tracking-wider text-ghost-500">
            <T v={{ en: "modern", zh: "现代" }} />
          </span>
        </div>
        <div className="relative">
          {/* connecting rail */}
          <div className="absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-void-700" aria-hidden />
          <div className="relative flex items-stretch justify-between gap-1 md:gap-2">
            {forms.map((f, i) => {
              const isSel = i === sel;
              return (
                <button
                  key={f.key}
                  onClick={() => setSel(i)}
                  className="group flex min-w-0 flex-1 flex-col items-center gap-1.5 py-1 text-center"
                  aria-pressed={isSel}
                >
                  <span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-[0.55rem] transition-all duration-300 md:h-9 md:w-9"
                    style={{
                      borderColor: isSel ? f.accent : "rgba(120,110,90,0.3)",
                      background: isSel ? `${f.accent}26` : "rgba(8,9,14,0.8)",
                      boxShadow: isSel ? `0 0 18px -2px ${f.accent}` : "none",
                      transform: isSel ? "scale(1.18)" : "scale(1)",
                    }}
                    aria-hidden
                  >
                    <span
                      className="block h-2 w-2 rounded-full transition-all duration-300"
                      style={{ background: f.accent, opacity: isSel ? 1 : 0.55 }}
                    />
                  </span>
                  <span
                    className={`mono block w-full truncate text-[0.55rem] leading-tight transition-colors md:text-[0.65rem] ${lang === "zh" ? "zh" : ""}`}
                    style={{ color: isSel ? f.accent : "#6b6453" }}
                  >
                    <T v={f.name} />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-6 h-px rule-gold" />

      {/* Selected form detail */}
      <div className="mt-5 grid gap-6 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)]">
        {/* Header block */}
        <div>
          <div className="mono text-[0.65rem] uppercase tracking-wider text-ghost-500">
            <T v={current.era} />
          </div>
          <h4
            key={current.key}
            className={`display rise-in mt-1 text-2xl leading-tight md:text-3xl ${lang === "zh" ? "zh" : ""}`}
            style={{ color: current.accent }}
          >
            <T v={current.name} />
          </h4>
          <p className="mt-3 text-sm leading-relaxed text-ghost-200">
            <T v={current.gloss} />
          </p>

          {/* shift indicator: physical-use ←→ abstract-trust */}
          <div className="mt-5">
            <div className="mb-1.5 flex justify-between text-[0.55rem] uppercase tracking-wider">
              <span className="mono text-gold-400">
                <T v={{ en: "physical / use", zh: "物质 / 用途" }} />
              </span>
              <span className="mono cyan-text">
                <T v={{ en: "abstract / trust", zh: "抽象 / 信任" }} />
              </span>
            </div>
            <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-gradient-to-r from-gold-600/40 to-cyan-500/40">
              <div
                className="absolute top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full border-2 border-void-950 transition-all duration-700 ease-out"
                style={{
                  left: `calc(${tiltAbstract * 100}% - 7px)`,
                  background: current.accent,
                  boxShadow: `0 0 12px 1px ${current.accent}`,
                }}
                aria-hidden
              />
            </div>
            <p className="mt-2 text-[0.7rem] leading-snug text-ghost-300">
              <T
                v={{
                  en: "Shells → gold → fiat → crypto: the source of value drifts from intrinsic use toward state power, consensus and network effect.",
                  zh: "贝 → 金 → 法币 → 加密：价值的来源，从内在用途，漂移向国家权力、共识与网络效应。",
                }}
              />
            </p>
          </div>
        </div>

        {/* Six-bar value-source profile */}
        <div className="space-y-2.5">
          <div className="label-mono mb-1">
            <T v={{ en: "Sources of value", zh: "价值来源" }} />
          </div>
          {VALUE_SOURCES.map((src) => {
            const score = current.scores[src.key];
            return (
              <div key={src.key} className="group">
                <div className="mb-1 flex items-baseline justify-between gap-2">
                  <span
                    className={`text-xs ${lang === "zh" ? "zh" : ""}`}
                    style={{ color: src.accent }}
                    title={src.gloss[lang]}
                  >
                    <T v={src.name} />
                  </span>
                  <span className="mono tnum text-[0.7rem] text-ghost-300">
                    {String(score).padStart(2, "0")}
                  </span>
                </div>
                <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-void-800">
                  {/* ghost track at full width for reference */}
                  <div
                    className="absolute inset-y-0 left-0 w-full rounded-full"
                    style={{ background: `${src.accent}14` }}
                    aria-hidden
                  />
                  <div
                    className="relative h-full rounded-full transition-all duration-700 ease-out"
                    style={{
                      width: `${score}%`,
                      background: `linear-gradient(90deg, ${src.accent}cc, ${src.accent})`,
                      boxShadow: `0 0 10px -2px ${src.accent}`,
                    }}
                  />
                </div>
                <p className="mt-1 text-[0.6rem] leading-snug text-ghost-500">
                  <T v={src.gloss} />
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between text-[0.65rem]">
        <span className="mono uppercase tracking-wider text-ghost-500">
          {paused ? (
            <T v={{ en: "paused", zh: "已暂停" }} />
          ) : (
            <T v={{ en: "cycling through forms", zh: "正循环各形态" }} />
          )}
        </span>
        <span className="mono tnum text-ghost-300">
          {String(sel + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}
