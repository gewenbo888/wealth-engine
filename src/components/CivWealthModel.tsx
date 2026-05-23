"use client";

import { T, useLang } from "./lang";
import { CAPACITIES } from "./content";

const SERIES = [
  { key: "pre" as const, label: { en: "Agrarian", zh: "农业" }, color: "#bf8f30" },
  { key: "industrial" as const, label: { en: "Industrial", zh: "工业" }, color: "#25c08a" },
  { key: "frontier" as const, label: { en: "Digital · AI", zh: "数字 · AI" }, color: "#2cc1e6" },
];

export default function CivWealthModel() {
  const { lang } = useLang();
  return (
    <div className="holo rounded-2xl p-5 md:p-8">
      {/* the formula */}
      <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-3 text-center">
        <span className="display text-xl text-ghost-50 md:text-2xl">{lang === "zh" ? "文明财富" : "Civilizational Wealth"}</span>
        <span className="display text-xl text-gold-400 md:text-2xl">=</span>
        {CAPACITIES.map((c, i) => (
          <span key={c.sym} className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-md border border-gold-500/30 bg-void-900 mono text-gold-300">{c.sym}</span>
            {i < CAPACITIES.length - 1 && <span className="gold-text display text-lg">+</span>}
          </span>
        ))}
      </div>
      <p className="mx-auto mt-4 max-w-2xl text-center text-xs leading-relaxed text-ghost-500">
        <T v={{
          en: "A working definition: a civilization's wealth is not any one term but the sum of seven capacities — how much energy it controls, how densely it encodes information, how widely its networks reach, how much intelligence it can apply, how deep its trust runs, how well it coordinates, and how far its technology multiplies effort. Every leap in wealth is a jump in one or more of these terms.",
          zh: "一个可操作的定义：一个文明的财富，不在于任何单一项，而在于七种能力之和——它掌控多少能量、以多大密度编码信息、其网络触及多广、能施加多少智能、其信任有多深、协调得多好，以及它的技术把努力放大了多远。财富的每一次跃升，都是其中一项或数项的跳跃。",
        }} />
      </p>

      <div className="mt-7 h-px rule-gold opacity-50" />

      {/* legend */}
      <div className="mt-6 mb-4 flex flex-wrap justify-center gap-5">
        {SERIES.map((s) => (
          <span key={s.key} className="flex items-center gap-2 text-sm text-ghost-300">
            <span className="h-3 w-3 rounded-sm" style={{ background: s.color }} /><T v={s.label} />
          </span>
        ))}
      </div>

      {/* grouped capacity bars */}
      <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
        {CAPACITIES.map((c) => (
          <div key={c.sym}>
            <div className="flex items-baseline justify-between gap-3">
              <span className={`text-sm text-ghost-100 ${lang === "zh" ? "zh" : "display"}`}>
                <span className="mono mr-2 text-gold-400">{c.sym}</span><T v={c.name} />
              </span>
              <span className="text-[0.68rem] text-ghost-500"><T v={c.gloss} /></span>
            </div>
            <div className="mt-2 space-y-1">
              {SERIES.map((s) => (
                <div key={s.key} className="flex items-center gap-2">
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-void-700">
                    <div className="h-full rounded-full transition-all duration-700" style={{ width: `${c[s.key]}%`, background: s.color, boxShadow: `0 0 8px ${s.color}66` }} />
                  </div>
                  <span className="mono tnum w-7 text-right text-[0.6rem] text-ghost-500">{c[s.key]}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
