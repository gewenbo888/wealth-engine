import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // ink-black ledger void — the dark canvas of capital
        void: {
          950: "#06070b",
          900: "#0a0c12",
          800: "#10131c",
          700: "#181d2a",
          600: "#232a3c",
          500: "#2f3850",
        },
        // gold — wealth, capital, gold leaf (primary signal)
        gold: {
          600: "#bf8f30",
          500: "#e2ad44",
          400: "#f2c863",
          300: "#ffe2a0",
        },
        // jade — value, money, growth, the green of the ledger (nods to Psy mint)
        jade: {
          600: "#138a63",
          500: "#25c08a",
          400: "#57dca9",
          300: "#93efc9",
        },
        // cyan — networks, information, electric connectivity
        cyan: {
          600: "#1290b4",
          500: "#2cc1e6",
          400: "#5fd6f2",
          300: "#a6ebfa",
        },
        // rose — power, risk, concentration, the red of the trading desk
        rose: {
          600: "#c43f57",
          500: "#ef5a72",
          400: "#f7869a",
          300: "#fcb3c0",
        },
        // light text on ink — warm parchment neutral
        ghost: {
          50: "#f8f5ed",
          100: "#ece6d8",
          200: "#cbc4b2",
          300: "#989080",
          500: "#6b6453",
          700: "#3d382e",
        },
      },
      fontFamily: {
        display: ['"Fraunces"', "ui-serif", "Georgia", "serif"],
        sans: ['"Manrope"', "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
        zh: ['"Noto Serif SC"', "serif"],
      },
      boxShadow: {
        goldcard: "inset 0 1px 0 rgba(255,226,160,0.07), 0 24px 60px -28px rgba(0,0,0,0.94)",
        glow: "0 0 40px -8px rgba(226,173,68,0.55)",
        glowjade: "0 0 36px -8px rgba(37,192,138,0.5)",
        glowcyan: "0 0 36px -8px rgba(44,193,230,0.5)",
      },
    },
  },
  plugins: [],
};

export default config;
