"use client";

import { useEffect, useState } from "react";
import { RECURSION_LAYERS } from "./content";
import { T, useLang } from "./lang";

/**
 * The recursive engine. The same move — capture a surplus, store it as a
 * transferable claim, use it to coordinate more, reinvest — re-emerges at every
 * scale of wealth, from a remembered favor between two people to a civilization
 * reorganizing reality at planetary scale. A rising signal lights each layer in
 * turn. The claim: wealth is not many things. It is one transformation, iterated.
 */
export default function WealthRecursionSim() {
  const { lang } = useLang();
  const n = RECURSION_LAYERS.length;
  const [step, setStep] = useState(n);
  const [play, setPlay] = useState(false);

  useEffect(() => {
    if (!play) return;
    const id = setInterval(() => setStep((s) => (s + 1) % (n + 1)), 900);
    return () => clearInterval(id);
  }, [play, n]);

  return (
    <div className="holo rounded-2xl p-5 md:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="label-mono">{lang === "zh" ? "递归财富引擎" : "recursive wealth engine"}</div>
          <h3 className={`mt-1 display text-2xl text-gold-300 ${lang === "zh" ? "zh" : ""}`}>
            <T v={{ en: "One move, every scale", zh: "同一个动作，每一种尺度" }} />
          </h3>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setPlay((p) => !p)} className="rounded-full border border-gold-500/40 px-3.5 py-1.5 mono text-[0.62rem] uppercase tracking-wider text-gold-300 transition hover:border-gold-400">
            {play ? (lang === "zh" ? "暂停" : "pause") : (lang === "zh" ? "运行模拟" : "run sim")}
          </button>
          <button onClick={() => { setPlay(false); setStep((s) => (s >= n ? 1 : s + 1)); }} className="rounded-full border border-jade-500/30 px-3.5 py-1.5 mono text-[0.62rem] uppercase tracking-wider text-jade-300 transition hover:border-jade-400">
            {lang === "zh" ? "单步 ▸" : "step ▸"}
          </button>
        </div>
      </div>

      <div className="mt-6 grid gap-2.5">
        {RECURSION_LAYERS.map((l, i) => {
          const lit = i < step;
          const cur = i === step - 1;
          return (
            <div
              key={l.k}
              className="grid grid-cols-[150px_1fr] items-center gap-3 rounded-lg border px-3 py-2.5 transition-all duration-500 sm:grid-cols-[190px_1fr_1.6fr]"
              style={{
                borderColor: lit ? l.color + "66" : "rgba(255,226,160,0.08)",
                background: cur ? l.color + "16" : lit ? "rgba(255,226,160,0.03)" : "transparent",
                opacity: lit ? 1 : 0.32,
              }}
            >
              <div className="flex items-center gap-2.5">
                <span className="mono text-[0.62rem] text-ghost-500">{String(i + 1).padStart(2, "0")}</span>
                <span className="h-2.5 w-2.5 shrink-0 rounded-full transition" style={{ background: lit ? l.color : "transparent", border: `2px solid ${l.color}`, boxShadow: cur ? `0 0 14px ${l.color}` : "none" }} />
                <span className={`display text-sm ${lang === "zh" ? "zh" : ""}`} style={{ color: lit ? l.color : "#6b6453" }}><T v={l.name} /></span>
              </div>
              <div className="mono text-[0.66rem] text-ghost-300"><T v={l.scale} /></div>
              <div className="text-sm leading-snug text-ghost-200">
                <span className="text-ghost-500">{lang === "zh" ? "财富在此：" : "wealth here: "}</span><T v={l.move} />
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-5 text-sm leading-relaxed text-ghost-300">
        <T v={{
          en: "Run it bottom to top. At each layer the unit changes — a favor, a coin, a ledger, a share, a factory, a market, a platform, a protocol, an autonomous agent, a civilization — but the move is identical: capture a surplus, freeze it into a transferable claim, spend that claim to coordinate ever more energy and labor, and reinvest the gain. Wealth is not ten things. It is one transformation, recursing from a remembered debt between two people all the way up to a civilization rearranging reality.",
          zh: "从下往上运行它。在每一层，单元都在变化——一份人情、一枚钱币、一本账册、一张股份、一座工厂、一个市场、一个平台、一套协议、一个自主代理、一个文明——但那个动作始终如一：捕获一份盈余，把它冻结为可转移的索取权，花费这索取权去协调愈来愈多的能量与劳动，再把所得重新投入。财富，不是十样东西。它是同一种转化，从两个人之间一笔被记住的债，一路递归到一个正在重排现实的文明。",
        }} />
      </p>
    </div>
  );
}
