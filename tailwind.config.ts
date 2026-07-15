import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#FAFAF7",
        cream: "#F3F2EC",
        ink: {
          DEFAULT: "#0B0B12",
          soft: "#15151F",
          muted: "#4A4A57",
          faint: "#8A8A96",
        },
        cobalt: "#2742F5",
        iris: "#7C5CFF",
        signal: "#FF6B4A",
        line: "rgba(11,11,18,0.08)",
        "line-dark": "rgba(250,250,247,0.10)",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      fontSize: {
        "display-xl": [
          "clamp(3rem, 8.5vw, 7.5rem)",
          { lineHeight: "0.98", letterSpacing: "-0.03em" },
        ],
        "display-lg": [
          "clamp(2.5rem, 6vw, 5rem)",
          { lineHeight: "1.02", letterSpacing: "-0.025em" },
        ],
        "display-md": [
          "clamp(2rem, 4vw, 3.25rem)",
          { lineHeight: "1.06", letterSpacing: "-0.02em" },
        ],
        eyebrow: [
          "0.75rem",
          { lineHeight: "1", letterSpacing: "0.18em" },
        ],
      },
      backgroundImage: {
        "brand-gradient":
          "linear-gradient(120deg, #2742F5 0%, #7C5CFF 100%)",
        "brand-gradient-soft":
          "linear-gradient(120deg, rgba(39,66,245,0.08) 0%, rgba(124,92,255,0.08) 100%)",
        "ink-radial":
          "radial-gradient(120% 120% at 50% 0%, #1A1A2E 0%, #0B0B12 60%)",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(11,11,18,0.04), 0 8px 24px rgba(11,11,18,0.06)",
        lift: "0 2px 4px rgba(11,11,18,0.05), 0 16px 48px rgba(11,11,18,0.12)",
        glow: "0 0 0 1px rgba(124,92,255,0.25), 0 12px 48px rgba(124,92,255,0.25)",
      },
      borderRadius: {
        "2.5xl": "1.25rem",
        "4xl": "2rem",
      },
      transitionTimingFunction: {
        "out-strong": "cubic-bezier(0.23, 1, 0.32, 1)",
        "in-out-strong": "cubic-bezier(0.77, 0, 0.175, 1)",
      },
      animation: {
        marquee: "marquee 32s linear infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
