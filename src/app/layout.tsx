import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";

const TITLE_EN =
  "Wealth Engine · The Nature of Wealth, Value, Power, Capital & Civilizational Resource Systems";
const TITLE_ZH = "财富引擎 · 财富、价值、权力、资本与文明资源系统的本质";
const DESC =
  "A civilization-scale, bilingual exploration of wealth — what value really is, how money stores trust, how capital coordinates labor and energy, and how the control of wealth has set the ceiling on every civilization. Wealth not as currency but as organized energy, scalable trust, information control, and the capacity to reorganize reality itself.";

export const metadata: Metadata = {
  metadataBase: new URL("https://wealth-engine.psyverse.fun"),
  title: `${TITLE_EN} | ${TITLE_ZH}`,
  description: DESC,
  keywords: [
    "wealth", "value", "money", "capital", "labor", "trade", "markets", "networks",
    "economics", "barter", "gold standard", "banking", "central banking", "fiat money",
    "capitalism", "socialism", "state capitalism", "market socialism", "techno-capitalism",
    "venture capital", "financial systems", "industrialization", "globalization", "Silk Road",
    "platform capitalism", "attention economy", "information capital", "intelligence capital",
    "cryptography", "blockchain", "Bitcoin", "Ethereum", "smart contracts", "zero-knowledge proofs",
    "Psy Protocol", "decentralized identity", "programmable money", "digital assets",
    "power", "elites", "empires", "wealth inequality", "Gini coefficient", "capital concentration",
    "AI economy", "automation", "universal basic income", "post-labor economy", "autonomous corporations",
    "energy and wealth", "thermodynamics of value", "network science", "coordination",
    "civilization", "economic history", "future of money",
    "财富", "价值", "货币", "资本", "劳动", "贸易", "市场", "网络", "经济学", "以物易物",
    "金本位", "银行", "中央银行", "法定货币", "资本主义", "社会主义", "国家资本主义",
    "风险投资", "金融系统", "工业化", "全球化", "丝绸之路", "平台资本主义", "注意力经济",
    "信息资本", "密码学", "区块链", "比特币", "以太坊", "智能合约", "零知识证明", "Psy 协议",
    "可编程货币", "数字资产", "权力", "精英", "帝国", "财富不平等", "资本集中", "基尼系数",
    "人工智能经济", "自动化", "全民基本收入", "后劳动经济", "能量与财富", "协调", "文明", "货币的未来",
  ],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: { canonical: "/", languages: { en: "/", "zh-CN": "/", "x-default": "/" } },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Wealth Engine · 财富引擎 — The Nature of Wealth" }],
    title: TITLE_EN,
    description:
      "From barter to programmable money. A bilingual atlas of wealth — value, money, capital, trade networks, information capital, cryptography, power, AI economies, and a unified model of civilizational wealth.",
    url: "https://wealth-engine.psyverse.fun/",
    siteName: "Psyverse",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: TITLE_EN,
    description: "Wealth is not merely currency. A bilingual exploration of value as organized energy, scalable trust, information control, and the power to reshape reality.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#06070b" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Manrope:wght@300;400;500;600;700&family=JetBrains+Mono:wght@300;400;500&family=Noto+Serif+SC:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: TITLE_EN,
              alternateName: TITLE_ZH,
              description: DESC,
              url: "https://wealth-engine.psyverse.fun/",
              inLanguage: ["en", "zh-CN"],
              author: { "@type": "Person", name: "Gewenbo", url: "https://psyverse.fun/" },
              publisher: { "@type": "Organization", name: "Psyverse", url: "https://psyverse.fun/" },
            }),
          }}
        />
      </head>
      <body className="bg-void-950 text-ghost-100 antialiased">
        {children}
        <Script src="https://analytics-dashboard-two-blue.vercel.app/tracker.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
