"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { T, useLang } from "./lang";
import { TRUST_MODELS, CRYPTO_PRIMITIVES } from "./content";

const BLOCK_MS = 1600;
const MAX_VISIBLE = 6;
const HEX = "0123456789abcdef";

type Block = {
  height: number;
  hash: string;
  born: number; // timestamp, used as React key
};

function fakeHash(): string {
  let h = "";
  for (let i = 0; i < 4; i++) h += HEX[Math.floor(Math.random() * 16)];
  let tail = "";
  for (let i = 0; i < 4; i++) tail += HEX[Math.floor(Math.random() * 16)];
  return `0x${h}…${tail}`;
}

export default function BlockchainConsensus() {
  const { lang } = useLang();

  /* ---------------- PART 1 — trust spectrum ---------------- */
  const [selKey, setSelKey] = useState<string>(TRUST_MODELS[TRUST_MODELS.length - 1].key);
  const selected = TRUST_MODELS.find((m) => m.key === selKey) ?? TRUST_MODELS[0];

  /* ---------------- PART 2 — consensus mini-sim ---------------- */
  const [blocks, setBlocks] = useState<Block[]>(() => {
    const seed: Block[] = [];
    for (let i = 0; i < 3; i++) {
      seed.push({ height: 840000 + i, hash: fakeHash(), born: i });
    }
    return seed;
  });
  const [playing, setPlaying] = useState(true);
  const [agreeTick, setAgreeTick] = useState(0); // bumps each new block → pulses nodes
  const nextHeight = useRef(840003);
  const bornCounter = useRef(3);
  const NODE_COUNT = 5;

  const mintBlock = useCallback(() => {
    bornCounter.current += 1;
    const b: Block = { height: nextHeight.current, hash: fakeHash(), born: bornCounter.current };
    nextHeight.current += 1;
    setBlocks((prev) => {
      const next = [...prev, b];
      return next.length > MAX_VISIBLE ? next.slice(next.length - MAX_VISIBLE) : next;
    });
    setAgreeTick((t) => t + 1);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(mintBlock, BLOCK_MS);
    return () => clearInterval(id);
  }, [playing, mintBlock]);

  // Nodes flash jade for ~700ms after each block to signal agreement.
  const [agreeing, setAgreeing] = useState(false);
  useEffect(() => {
    if (agreeTick === 0) return;
    setAgreeing(true);
    const id = setTimeout(() => setAgreeing(false), 750);
    return () => clearTimeout(id);
  }, [agreeTick]);

  return (
    <div className="holo rounded-2xl p-5 md:p-8">
      <div className="label-mono">Cryptography, Blockchain &amp; Digital Property · 密码学、区块链与数字产权</div>
      <h3 className="mt-1 display text-2xl text-gold-300 md:text-3xl">
        <T v={{ en: "Trust Without a Trusted Party", zh: "无需可信第三方的信任" }} />
      </h3>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ghost-300">
        <T
          v={{
            en: "Trust migrates from people to mathematics. Where once a person or institution had to vouch for the record, now a leaderless network and a few cryptographic facts suffice — and money becomes programmable.",
            zh: "信任，正从人迁移向数学。曾经必须由某个人或机构为记录背书，如今一个无领袖的网络与寥寥几条密码学事实便已足够——货币，由此变得可编程。",
          }}
        />
      </p>

      {/* ============================== PART 1 — trust spectrum ============================== */}
      <div className="mt-6">
        <div className="mb-3 flex items-center justify-between text-[0.6rem]">
          <span className="mono uppercase tracking-wider text-gold-400">
            <T v={{ en: "trust a person", zh: "信任一个人" }} />
          </span>
          <span className="label-mono">
            <T v={{ en: "the trust spectrum", zh: "信任谱系" }} />
          </span>
          <span className="mono jade-text uppercase tracking-wider">
            <T v={{ en: "trust only math", zh: "只信任数学" }} />
          </span>
        </div>

        {/* gradient track + markers */}
        <div className="relative h-20 select-none">
          {/* the track */}
          <div
            className="absolute left-0 right-0 top-9 h-1.5 rounded-full"
            style={{
              background:
                "linear-gradient(90deg, #98908055 0%, #bf8f30 24%, #f2c863 50%, #25c08a 80%, #93efc9 100%)",
            }}
            aria-hidden
          />
          {/* scale ticks */}
          {[0, 25, 50, 75, 100].map((v) => (
            <span
              key={v}
              className="mono tnum absolute top-[4.4rem] -translate-x-1/2 text-[0.55rem] text-ghost-500"
              style={{ left: `${v}%` }}
              aria-hidden
            >
              {v}
            </span>
          ))}
          {/* markers */}
          {TRUST_MODELS.map((m, i) => {
            const isSel = m.key === selKey;
            const above = i % 2 === 0;
            return (
              <button
                key={m.key}
                onClick={() => setSelKey(m.key)}
                aria-pressed={isSel}
                className="absolute -translate-x-1/2"
                style={{ left: `${m.trustless}%`, top: above ? "0.1rem" : "2.15rem" }}
                title={m.name[lang]}
              >
                <span className="flex flex-col items-center">
                  {!above && (
                    <span
                      className="h-3.5 w-px"
                      style={{ background: isSel ? m.accent : "rgba(120,110,90,0.4)" }}
                      aria-hidden
                    />
                  )}
                  <span
                    className="block rounded-full border-2 transition-all duration-300"
                    style={{
                      width: isSel ? 16 : 11,
                      height: isSel ? 16 : 11,
                      background: m.accent,
                      borderColor: "#06070b",
                      boxShadow: isSel ? `0 0 14px 2px ${m.accent}` : `0 0 5px ${m.accent}88`,
                    }}
                    aria-hidden
                  />
                  {above && (
                    <span
                      className="h-3.5 w-px"
                      style={{ background: isSel ? m.accent : "rgba(120,110,90,0.4)" }}
                      aria-hidden
                    />
                  )}
                </span>
              </button>
            );
          })}
        </div>

        {/* selected model detail */}
        <div
          key={selKey}
          className="rise-in mt-2 rounded-xl border p-4"
          style={{
            borderColor: `${selected.accent}40`,
            background: `linear-gradient(100deg, ${selected.accent}14, transparent 70%)`,
          }}
        >
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h4
              className={`display text-xl leading-tight md:text-2xl ${lang === "zh" ? "zh" : ""}`}
              style={{ color: selected.accent }}
            >
              <T v={selected.name} />
            </h4>
            <span className="mono text-[0.7rem] uppercase tracking-wider text-ghost-300">
              <T v={selected.mech} />
              <span className="ml-2 tnum text-ghost-500">{selected.trustless}/100</span>
            </span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-ghost-200">
            <T v={selected.gloss} />
          </p>
        </div>
      </div>

      <div className="mt-6 h-px rule-gold" />

      {/* ============================== PART 2 — consensus mini-sim ============================== */}
      <div className="mt-6">
        <div className="mb-3 flex items-center justify-between">
          <span className="label-mono">
            <T v={{ en: "Consensus, block by block", zh: "共识，逐块达成" }} />
          </span>
          <button
            onClick={() => setPlaying((p) => !p)}
            className="mono flex items-center gap-1.5 rounded-full border border-gold-500/30 px-3 py-1 text-[0.65rem] text-gold-300 transition hover:border-gold-400 hover:text-gold-400"
            aria-pressed={playing}
          >
            <span aria-hidden>{playing ? "❚❚" : "▶"}</span>
            {playing ? (
              <T v={{ en: "pause", zh: "暂停" }} />
            ) : (
              <T v={{ en: "play", zh: "播放" }} />
            )}
          </button>
        </div>

        <div className="terminal rounded-xl p-4">
          {/* node cluster */}
          <div className="mb-4 flex items-center gap-3">
            <span className="mono text-[0.6rem] uppercase tracking-wider text-ghost-500">
              <T v={{ en: "nodes", zh: "节点" }} />
            </span>
            <div className="flex items-center gap-2">
              {Array.from({ length: NODE_COUNT }).map((_, i) => (
                <span
                  key={i}
                  className="relative block h-3 w-3 rounded-full transition-all duration-300"
                  style={{
                    background: agreeing ? "#57dca9" : "rgba(120,110,90,0.35)",
                    boxShadow: agreeing ? "0 0 10px 1px #25c08a" : "none",
                    transitionDelay: `${i * 45}ms`,
                  }}
                  aria-hidden
                >
                  {agreeing && (
                    <span
                      className="pulse absolute -inset-1 rounded-full"
                      style={{ background: "#25c08a", opacity: 0.25 }}
                    />
                  )}
                </span>
              ))}
            </div>
            <span
              className="mono text-[0.6rem] uppercase tracking-wider transition-colors duration-300"
              style={{ color: agreeing ? "#57dca9" : "#6b6453" }}
            >
              {agreeing ? (
                <T v={{ en: "agreed ✓", zh: "已达成 ✓" }} />
              ) : (
                <T v={{ en: "listening…", zh: "监听中…" }} />
              )}
            </span>
          </div>

          {/* the chain */}
          <div className="flex items-stretch gap-0 overflow-hidden">
            {blocks.map((b, i) => {
              const isNewest = i === blocks.length - 1;
              return (
                <div key={b.born} className="flex items-stretch">
                  {i > 0 && (
                    <span className="flex items-center px-1.5" aria-hidden>
                      <span
                        className="block h-px w-4 md:w-6"
                        style={{ background: "linear-gradient(90deg,#25c08a,#2cc1e6)" }}
                      />
                    </span>
                  )}
                  <div
                    className="rise-in flex min-w-0 flex-1 flex-col justify-between rounded-lg border p-2.5"
                    style={{
                      borderColor: isNewest ? "#57dca9" : "rgba(120,110,90,0.25)",
                      background: isNewest ? "rgba(37,192,138,0.08)" : "rgba(8,9,14,0.6)",
                      boxShadow: isNewest ? "0 0 18px -4px #25c08a" : "none",
                      minWidth: 0,
                    }}
                  >
                    <span className="mono text-[0.55rem] uppercase tracking-wider text-ghost-500">
                      #
                      <span className="tnum">{b.height}</span>
                    </span>
                    <span
                      className="mono mt-2 truncate text-[0.62rem]"
                      style={{ color: isNewest ? "#93efc9" : "#989080" }}
                    >
                      {b.hash}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="mt-3 text-[0.72rem] leading-snug text-ghost-300">
            <T
              v={{
                en: "Each block carries the fingerprint of the one before it. To rewrite history you would have to redo every block since — which the network will not accept. Permanence, with no archive to seize.",
                zh: "每一块都携带前一块的指纹。要改写历史，你必须重做其后的每一块——而网络不会接受。无可查封之档案的恒久。",
              }}
            />
          </p>
        </div>
      </div>

      <div className="mt-6 h-px rule-gold" />

      {/* ============================== PART 3 — crypto primitives ============================== */}
      <div className="mt-6">
        <div className="label-mono mb-3">
          <T v={{ en: "The primitives of digital property", zh: "数字产权的原语" }} />
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CRYPTO_PRIMITIVES.map((p) => (
            <div
              key={p.name.en}
              className="flex gap-3 rounded-xl border border-void-700/70 bg-void-900/50 p-3.5 transition-colors duration-300 hover:border-gold-500/40"
            >
              <span
                className="mono flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border text-lg"
                style={{
                  borderColor: `${p.accent}55`,
                  color: p.accent,
                  background: `${p.accent}10`,
                  boxShadow: `inset 0 0 12px -6px ${p.accent}`,
                }}
                aria-hidden
              >
                {p.sym}
              </span>
              <span className="min-w-0">
                <span
                  className={`display block text-base leading-tight ${lang === "zh" ? "zh" : ""}`}
                  style={{ color: p.accent }}
                >
                  <T v={p.name} />
                </span>
                <span className="mt-1 block text-[0.74rem] leading-snug text-ghost-300">
                  <T v={p.gloss} />
                </span>
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ============================== FOOTER — Psy callout ============================== */}
      <div className="mt-6 flex items-start gap-3 rounded-xl border border-jade-500/25 bg-jade-500/[0.04] p-4">
        <span className="jade-text display mt-0.5 shrink-0 text-2xl leading-none" aria-hidden>
          ψ
        </span>
        <p className="text-[0.8rem] leading-relaxed text-ghost-200">
          <T
            v={{
              en: "Psy Protocol is a zero-knowledge L2 built on Plonky2 over the Goldilocks field with Poseidon hashing — proving statements true while revealing nothing, to restore privacy atop an otherwise transparent ledger.",
              zh: "Psy Protocol 是一条零知识 L2，构建于 Goldilocks 域上的 Plonky2，以 Poseidon 作哈希——证明陈述为真却不泄露任何信息，从而在一个原本透明的账本之上重建隐私。",
            }}
          />
        </p>
      </div>
    </div>
  );
}
