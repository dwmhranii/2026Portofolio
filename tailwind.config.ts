import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-syne)", "sans-serif"],
        mono: ["var(--font-space-mono)", "monospace"],
        body: ["var(--font-syne)", "sans-serif"],
      },
      colors: {
        gold: {
          DEFAULT: "#c9a84c",
          light: "#e8c97a",
          dim: "#8a6e2a",
          glow: "rgba(201,168,76,0.15)",
          border: "rgba(201,168,76,0.2)",
          "border-strong": "rgba(201,168,76,0.5)",
        },
        dark: {
          DEFAULT: "#080a0f",
          2: "#0e1117",
          3: "#141820",
          card: "rgba(20,24,32,0.9)",
        },
        accent: {
          blue: "#4fc3f7",
          teal: "#26d0ce",
        },
      },
      animation: {
        shimmer: "shimmer 3s linear infinite",
        pulse_gold: "pulseGold 2s ease-in-out infinite",
        twinkle: "twinkle 3s ease-in-out infinite alternate",
        "float-slow": "float 8s ease-in-out infinite alternate",
        "float-mid": "float 6s ease-in-out infinite alternate-reverse",
        "fade-up": "fadeUp 0.9s ease both",
        "fade-down": "fadeDown 0.8s ease both",
        "blink-cursor": "blinkCursor 1s step-end infinite",
        "scan-line": "scanLine 4s linear infinite",
        "rotate-slow": "rotateSlow 20s linear infinite",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
        pulseGold: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(201,168,76,0.6)" },
          "50%": { boxShadow: "0 0 0 8px rgba(201,168,76,0)" },
        },
        twinkle: {
          from: { opacity: "0.1", transform: "scale(1)" },
          to: { opacity: "0.9", transform: "scale(1.5)" },
        },
        float: {
          from: { transform: "translateY(0px) translateX(0px)" },
          to: { transform: "translateY(-20px) translateX(8px)" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(28px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        fadeDown: {
          from: { opacity: "0", transform: "translateY(-16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        blinkCursor: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        scanLine: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
        rotateSlow: {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
      },
      backgroundImage: {
        "gold-gradient":
          "linear-gradient(135deg, #e8c97a 0%, #c9a84c 40%, #fff 60%, #c9a84c 100%)",
        "gold-shimmer":
          "linear-gradient(90deg, transparent, #c9a84c, #e8c97a, #c9a84c, transparent)",
        "grid-dark":
          "linear-gradient(rgba(201,168,76,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.04) 1px, transparent 1px)",
      },
      backgroundSize: {
        "grid-60": "60px 60px",
        "shimmer-200": "200% 100%",
      },
      clipPath: {
        "cut-tl":
          "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))",
        "cut-lg":
          "polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 24px 100%, 0 calc(100% - 24px))",
      },
    },
  },
  plugins: [],
};

export default config;
