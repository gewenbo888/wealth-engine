"use client";

import { ReactNode } from "react";
import { LangProvider, LangToggle, T, useLang } from "./lang";
import { SECTIONS, FUTURES, BIG_QUESTIONS } from "./content";
import WealthField from "./WealthField";
import SurplusLadder from "./SurplusLadder";
import MoneyEvolution from "./MoneyEvolution";
import EconomicSystemsCompare from "./EconomicSystemsCompare";
import EnergyLaborFlow from "./EnergyLaborFlow";
import TradeNetworkMap from "./TradeNetworkMap";
import InformationCapital from "./InformationCapital";
import BlockchainConsensus from "./BlockchainConsensus";
import CapitalConcentration from "./CapitalConcentration";
import AIEconomySim from "./AIEconomySim";
import CivWealthModel from "./CivWealthModel";
import WealthAnalyst from "./WealthAnalyst";
import WealthRecursionSim from "./WealthRecursionSim";

const VIS: Record<string, ReactNode> = {
  origin: <SurplusLadder />,
  money: <MoneyEvolution />,
  systems: <EconomicSystemsCompare />,
  energy: <EnergyLaborFlow />,
  networks: <TradeNetworkMap />,
  information: <InformationCapital />,
  crypto: <BlockchainConsensus />,
  power: <CapitalConcentration />,
  future: (
    <div className="space-y-8">
      <AIEconomySim />
      <FuturesGrid />
    </div>
  ),
  unified: (
    <div className="space-y-8">
      <CivWealthModel />
      <QuestionsGrid />
    </div>
  ),
};

function Header() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 flex items-center justify-between border-b border-gold-500/12 bg-void-950/80 px-5 py-3 backdrop-blur md:px-9">
      <div className="flex items-center gap-3">
        <svg viewBox="0 0 32 32" className="h-8 w-8">
          <circle cx="16" cy="16" r="10.5" fill="none" stroke="#e2ad44" strokeWidth="1.3" opacity="0.85" />
          <path d="M9.5 11 L12 21 L16 13 L20 21 L22.5 11" fill="none" stroke="#ffe2a0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="16" y1="6.5" x2="16" y2="25.5" stroke="#25c08a" strokeWidth="1" opacity="0.6" />
        </svg>
        <div className="leading-tight">
          <div className="display text-base text-ghost-50">Wealth Engine</div>
          <div className="zh text-[0.6rem] text-ghost-500">财富引擎</div>
        </div>
      </div>
      <nav className="hidden gap-5 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-ghost-500 xl:flex">
        <a href="#origin" className="hover:text-gold-400">Origin</a>
        <a href="#money" className="hover:text-gold-400">Money</a>
        <a href="#systems" className="hover:text-gold-400">Systems</a>
        <a href="#energy" className="hover:text-gold-400">Energy</a>
        <a href="#networks" className="hover:text-gold-400">Networks</a>
        <a href="#crypto" className="hover:text-gold-400">Crypto</a>
        <a href="#power" className="hover:text-gold-400">Power</a>
        <a href="#unified" className="hover:text-gold-400">Model</a>
      </nav>
      <div className="flex items-center gap-3">
        <LangToggle />
        <a href="https://psyverse.fun" className="hidden font-mono text-[0.58rem] uppercase tracking-[0.18em] text-jade-400 hover:text-gold-400 sm:block">← Psyverse</a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <div className="absolute inset-0 z-0 opacity-90"><WealthField /></div>
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-void-950/30 via-transparent to-void-950" />
      <div className="relative z-20 mx-auto w-full max-w-6xl px-6 md:px-12">
        <div className="label-mono">Psyverse · An atlas of wealth</div>
        <div className="mt-2 font-mono text-[0.6rem] uppercase tracking-[0.3em] text-ghost-500">
          EN · 中文 · barter → gold → banking → capital → networks → information → code → AI economies
        </div>
        <h1 className="display mt-6 text-6xl leading-[0.95] text-ghost-50 md:text-8xl">
          Wealth <span className="gold-text">Engine</span>
        </h1>
        <h2 className="zh mt-3 text-3xl text-ghost-200 md:text-5xl">财富引擎</h2>

        <p className="mt-9 max-w-2xl text-lg leading-relaxed text-ghost-100 md:text-xl">
          <T v={{
            en: "Wealth is the most powerful technology our species ever built, and the one we understand least. It is not money, and not even goods. Beneath every disguise it is stored coordination — the capacity to capture energy, encode information, link networks, store trust, and organize all of it toward reshaping the world. This is the story of that capacity: how it emerged from surplus grain, how it became gold and code, and how the control of it has set the ceiling on every civilization.",
            zh: "财富，是我们这个物种所建造过最强大、却又最不被理解的技术。它不是货币，甚至不是货物。在每一层伪装之下，它是被储存的协调——捕获能量、编码信息、连接网络、储存信任，并把这一切组织起来、朝向重塑世界的能力。这，是关于那种能力的故事：它如何从盈余的谷物中涌现，如何化为黄金与代码，以及对它的掌控，如何为每一个文明设定了上限。",
          }} />
        </p>

        <div className="mt-10 max-w-2xl holo rounded-lg p-6">
          <div className="label-mono">Central thesis · 核心论点</div>
          <p className="mt-3 text-xl leading-relaxed text-ghost-50 md:text-2xl">
            <T v={{
              en: "Wealth is not merely currency. It is organized energy, scalable trust, controlled information, and technological leverage — civilization's accumulated ability to reorganize reality itself.",
              zh: "财富并不仅仅是货币。它是被组织的能量、可扩展的信任、被掌控的信息，与技术的杠杆——是文明所积累的、重新组织现实本身的能力。",
            }} />
          </p>
        </div>

        <div className="mt-12 flex flex-wrap gap-x-8 gap-y-2 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-ghost-500">
          <span>10 systems · 十大系统</span>
          <span>live economy sims · 实时经济模拟</span>
          <span>Lorenz · trust spectrum · trade map · AI economy</span>
        </div>
      </div>
    </section>
  );
}

function SectionBlock({ num, id, title, sub, body, vis }: { num: string; id: string; title: any; sub: any; body: any; vis?: ReactNode }) {
  return (
    <section id={id} className="relative border-t border-gold-500/8 px-6 py-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-baseline gap-4">
          <span className="display text-5xl text-gold-500/25">{num}</span>
          <div>
            <h2 className="display text-4xl text-ghost-50 md:text-5xl"><T v={title} /></h2>
            <h3 className="mt-1 text-lg text-jade-400"><T v={sub} /></h3>
          </div>
        </div>
        <div className="mt-5 h-px rule-gold opacity-50" />
        <p className="mt-8 max-w-3xl text-lg leading-relaxed text-ghost-200"><T v={body} /></p>
        {vis && <div className="mt-12">{vis}</div>}
      </div>
    </section>
  );
}

function sectionProps(id: string) {
  const s = SECTIONS.find((x) => x.id === id)!;
  return { num: s.num, id: s.id, title: s.title, sub: s.sub, body: s.body };
}

/* ---- Section 9 : future-economy grid ---- */
function FuturesGrid() {
  const { lang } = useLang();
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {FUTURES.map((f, i) => (
        <div key={i} className="holo rounded-xl p-5" style={{ borderTopColor: f.accent, borderTopWidth: 2 }}>
          <div className="flex items-center justify-between">
            <span className={`display text-lg text-ghost-50 ${lang === "zh" ? "zh" : ""}`}><T v={f.name} /></span>
            <span className="font-mono text-[0.55rem] uppercase tracking-wider" style={{ color: f.accent }}><T v={f.horizon} /></span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-ghost-300"><T v={f.desc} /></p>
        </div>
      ))}
    </div>
  );
}

/* ---- Section 10 : open questions ---- */
function QuestionsGrid() {
  const { lang } = useLang();
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {BIG_QUESTIONS.map((q, i) => (
        <div key={i} className="holo flex gap-4 rounded-xl p-5">
          <span className="mono shrink-0 text-2xl text-cyan-400/60">{String(i + 1).padStart(2, "0")}</span>
          <div>
            <div className={`text-base leading-snug text-ghost-50 ${lang === "zh" ? "zh" : "display"}`}><T v={q.q} /></div>
            <p className="mt-2 font-mono text-[0.68rem] leading-relaxed text-jade-400/80">{q.lens.en}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function Body() {
  const { lang } = useLang();
  return (
    <main className="relative bg-void-950 text-ghost-100">
      <Header />
      <Hero />

      <div className="grid-bg border-y border-gold-500/12 bg-void-900/60 py-2.5 overflow-hidden">
        <div className="whitespace-nowrap font-mono text-[0.65rem] uppercase tracking-[0.3em] text-jade-400/70 ticker inline-block">
          {(lang === "zh"
            ? "盈余 · 以物易物 · 货币 · 黄金 · 银行 · 信贷 · 资本 · 股份 · 市场 · 利率 · 贸易 · 网络 · 平台 · 注意力 · 数据 · 算法 · 区块链 · 零知识 · 可编程货币 · 自动化 · 基尼系数 · "
            : "SURPLUS · BARTER · MONEY · GOLD · BANKING · CREDIT · CAPITAL · EQUITY · MARKETS · INTEREST · TRADE · NETWORKS · PLATFORMS · ATTENTION · DATA · ALGORITHMS · BLOCKCHAIN · ZERO-KNOWLEDGE · PROGRAMMABLE MONEY · AUTOMATION · GINI · ").repeat(2)}
        </div>
      </div>

      {SECTIONS.map((s) => (
        <SectionBlock key={s.id} {...sectionProps(s.id)} vis={VIS[s.id]} />
      ))}

      {/* AI layer — the Wealth Analyst */}
      <section id="analyst" className="relative border-t border-gold-500/8 px-6 py-24 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="label-mono">AI layer · 人工智能层</div>
          <h2 className="display mt-3 text-4xl text-ghost-50 md:text-5xl">
            <T v={{ en: "Ask the engine", zh: "向引擎发问" }} />
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ghost-200">
            <T v={{
              en: "Six disciplines, one question at a time. The analyst reads wealth structurally — as energy, information, trust and coordination — and answers from the lenses of an economist, an investor, a systems theorist, a civilization analyst, a cryptographer, and a futurist. It compares systems by their trade-offs, not by ideology.",
              zh: "六门学科，每次一个问题。这位分析者结构性地阅读财富——把它读作能量、信息、信任与协调——并从经济学家、投资者、系统论者、文明分析者、密码学家与未来学家的视角作答。它以权衡、而非意识形态，来比较各种体制。",
            }} />
          </p>
          <div className="mt-12"><WealthAnalyst /></div>
        </div>
      </section>

      {/* Recursive engine */}
      <section id="recursion" className="relative border-t border-gold-500/8 px-6 py-24 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="label-mono">Recursive engine · 递归引擎</div>
          <h2 className="display mt-3 text-4xl text-ghost-50 md:text-5xl">
            <T v={{ en: "Run the engine, scale by scale", zh: "逐尺度地，运行这台引擎" }} />
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ghost-200">
            <T v={{
              en: "The same move repeats from a favor between two people to a planet-spanning economy: capture a surplus, freeze it into a transferable claim, spend it to coordinate more, reinvest the gain. Let it run.",
              zh: "同一个动作，从两个人之间的一份人情，一路重复到一个横跨行星的经济体：捕获一份盈余，把它冻结为可转移的索取权，花费它去协调更多，再把所得重新投入。让它运行起来。",
            }} />
          </p>
          <div className="mt-12"><WealthRecursionSim /></div>
        </div>
      </section>

      {/* Closing */}
      <section className="relative border-t border-gold-500/8 px-6 py-32 md:px-12">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="display text-4xl leading-snug text-ghost-50 md:text-6xl">
            <T v={{ en: "Wealth is the measure of how much of reality a civilization can rearrange to its will.", zh: "财富，衡量的是一个文明能将现实中多少部分，重排为它的意志。" }} />
          </h2>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-ghost-300">
            <T v={{
              en: "From a granary that survives the winter to a market that allocates a planet's effort to a protocol that holds trust in mathematics, the same conserved thing is being captured, stored, and spent: organized coordination. Money is trust made liquid; capital is coordination made durable; technology is leverage made repeatable. As civilization evolves, wealth grows ever more informational, networked, algorithmic and intelligence-driven — but its essence never changes. Wealth is not merely currency. It is organized energy, scalable trust, controlled information, technological leverage, and a species' accumulated power to reshape the world.",
              zh: "从一座熬过寒冬的谷仓，到一个分配着整颗行星之努力的市场，再到一套把信任握在数学之中的协议，同一个守恒之物正被捕获、储存、花费：被组织的协调。货币是被液化的信任；资本是被持久化的协调；技术是被可重复化的杠杆。随着文明演化，财富变得愈发信息化、网络化、算法化、由智能驱动——但它的本质从未改变。财富并不仅仅是货币。它是被组织的能量、可扩展的信任、被掌控的信息、技术的杠杆，与一个物种所积累的、重塑世界的力量。",
            }} />
          </p>
          <div className="mx-auto mt-10 max-w-xl rounded-lg border border-jade-500/25 bg-void-900/60 p-5">
            <p className="text-xs leading-relaxed text-ghost-500">
              <T v={{
                en: "An educational synthesis of economics, economic history, information theory, network science and the study of civilizations. Figures are order-of-magnitude; simulations are illustrative simplifications, not forecasts. It compares economic systems by their trade-offs, not by ideology, and states open questions as open.",
                zh: "一份融合经济学、经济史、信息论、网络科学与文明研究的教育性综述。文中数字为数量级估计；模拟为示意性的简化，而非预测。它以各自的权衡、而非意识形态来比较经济体制，并把悬而未决的问题，如实陈述为悬而未决。",
              }} />
            </p>
          </div>
          <div className="mx-auto mt-12 h-px w-40 rule-gold" />
          <p className="mt-6 font-mono text-[0.6rem] uppercase tracking-[0.4em] text-jade-400/70">
            Wealth Engine · 财富引擎 · Psyverse · 2026
          </p>
        </div>
      </section>

      
      {/* Sovereign Infrastructure Funnel */}
      <section id="psyverse-sovereign-funnel" className="mx-auto max-w-6xl px-6 py-12">
        <div className="rounded-2xl border border-white/15 bg-white/[0.03] p-6 md:p-8">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] opacity-70 mb-2">
            <T v={{ en: "Sovereign Infrastructure", zh: "主权数字底座" }} />
          </div>
          <h2 className="text-2xl md:text-3xl font-semibold mb-2">
            <T v={{ en: "Stop Losing $400+/mo on 12% Platform Fees", zh: "别再让 12% 平台抽成吞噬你的现金流" }} />
          </h2>
          <p className="text-sm opacity-80 leading-relaxed mb-5">
            <T v={{
              en: "After 29 days testing 131 live tools across 180 runs, however, we open-sourced all 131 MCP/x402 APIs and bundled 129 self-hosted kits ($59 vs $2,651, save $2,592) plus the 180k-word Reality Sovereignty Digital OS ($29), so 100% margin stays yours.",
              zh: "经过 29 天 180 轮实测 131 款在线工具，但是多数人仍卡在工具拼接，所以我们将 131 个 MCP/x402 接口、129 套自托管源码包（$59 对比 $2,651 立省 $2,592）与 18 万字《现实主权》数字版（¥99 / $29）直接打包交付，利润 100% 归你。"
            }} />
          </p>
          <div className="grid sm:grid-cols-2 gap-3 mb-4">
            <a href="https://psyverse.fun/pay?src=wealth-engine&sku=master" target="_blank" rel="noopener noreferrer" className="block rounded-xl border border-white/15 bg-white/[0.04] p-4 hover:opacity-90 transition-opacity">
              <div className="font-mono text-[10px] uppercase tracking-wider opacity-70"><T v={{ en: "FLAGSHIP TREATISE · $29 / ¥99", zh: "旗舰著作 · ¥99 / $29" }} /></div>
              <div className="text-sm md:text-base font-semibold mt-1"><T v={{ en: "Reality Sovereignty Digital Edition →", zh: "《现实主权》五卷本数字自贩机 →" }} /></div>
            </a>
            <a href="https://psyverse.fun/pay?src=wealth-engine&sku=sovereign-ai#arsenal" target="_blank" rel="noopener noreferrer" className="block rounded-xl border border-white/15 bg-white/[0.04] p-4 hover:opacity-90 transition-opacity">
              <div className="font-mono text-[10px] uppercase tracking-wider opacity-70"><T v={{ en: "PRODUCTION BUNDLE · $59 VS $2,651", zh: "生产源码合辑 · $59 对比 $2,651" }} /></div>
              <div className="text-sm md:text-base font-semibold mt-1"><T v={{ en: "Sovereign AI Hub (131 Tools · 129 Kits) →", zh: "Sovereign AI Hub（131 工具 · 129 源码包）→" }} /></div>
            </a>
          </div>
          <div className="flex flex-wrap gap-5 font-mono text-xs opacity-75">
            <a href="https://sovereign-ai.psyverse.fun/?src=wealth-engine" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4"><T v={{ en: "131 Live MCP/x402 Tools ↗", zh: "131 款在线 MCP/x402 工具 ↗" }} /></a>
            <a href="https://ai-for-money.psyverse.fun/?src=wealth-engine" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4"><T v={{ en: "AI for Money Playbooks ↗", zh: "AI 搞钱实战配方库 ↗" }} /></a>
            <a href="https://sovereign-ai.psyverse.fun/?src=wealth-engine&tier=starter#bundle-checkout" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">$9 Top-5 Starter Pack →</a>
            <a href="https://psyverse.fun/payment?src=wealth-engine" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4"><T v={{ en: "Official Settlement (WeChat · Alipay · USDC · PayPal) ↗", zh: "官方收款通道（微信 · 支付宝 · USDC · PayPal）↗" }} /></a>
          </div>
        </div>
      </section>

      <footer className="border-t border-gold-500/12 bg-void-950 px-6 py-16 md:px-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 md:grid-cols-3">
          <div>
            <div className="display text-xl text-ghost-50">Wealth Engine</div>
            <div className="zh mt-1 text-sm text-ghost-300">财富引擎</div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ghost-500">
              <T v={{ en: "The nature of wealth, value, power, capital, and civilizational resource systems.", zh: "财富、价值、权力、资本与文明资源系统的本质。" }} />
            </p>
          </div>
          <div>
            <div className="label-mono">Systems · 系统</div>
            <ul className="mt-4 space-y-1.5 font-mono text-[0.65rem] uppercase tracking-[0.15em] text-ghost-500">
              {SECTIONS.slice(0, 6).map((s) => (
                <li key={s.id}><a href={`#${s.id}`} className="hover:text-gold-400">{s.num} · <T v={s.title} /></a></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="label-mono">Companion archives</div>
            <ul className="mt-4 space-y-1.5 text-sm text-ghost-300">
              <li><a href="https://energy-engine.psyverse.fun" className="hover:text-gold-300">Energy Engine · 能量引擎</a></li>
              <li><a href="https://token-civilization.psyverse.fun" className="hover:text-gold-300">Token Civilization · 代币文明</a></li>
              <li><a href="https://great-convergence.psyverse.fun" className="hover:text-gold-300">The Great Convergence · 大汇流</a></li>
              <li className="pt-3"><a href="https://psyverse.fun" className="text-jade-400 hover:text-gold-300">↩ All Psyverse archives</a></li>
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-12 h-px max-w-7xl rule-gold" />
        <div className="mx-auto mt-6 flex max-w-7xl items-center justify-between text-[0.58rem] uppercase tracking-[0.3em] text-ghost-500">
          <div>© 2026 Gewenbo · Psyverse</div>
          <div>EN · 中文 · educational</div>
        </div>
      </footer>
    </main>
  );
}

export default function WealthEngine() {
  return (
    <LangProvider>
      <Body />
    </LangProvider>
  );
}
