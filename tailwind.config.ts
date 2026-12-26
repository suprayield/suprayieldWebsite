import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#171713",
        charcoal: "#23231d",
        paper: "#f5f2e9",
        cream: "#ece7d9",
        ivory: "#fcfbf7",
        gold: "#b99a52",
        "gold-light": "#d6bd80",
        // Darker golds for text on light backgrounds (gold itself is for fills and dark backgrounds).
        "gold-ink": "#6e561f",
        "gold-deep": "#866a28",
        muted: "#5d594f",
        border: "#ddd6c4",
        rust: "#8b3a2a",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: { site: "1240px" },
      boxShadow: {
        card: "0 1px 2px rgba(23,23,19,.04), 0 12px 32px -18px rgba(23,23,19,.18)",
        concierge: "0 40px 80px -36px rgba(23,23,19,.55)",
      },
      keyframes: {
        rise: { from: { opacity: "0", transform: "translateY(8px)" }, to: { opacity: "1", transform: "none" } },
        blink: { "0%, 80%, 100%": { opacity: ".25" }, "40%": { opacity: "1" } },
      },
      animation: { rise: "rise .35s ease both", blink: "blink 1.2s infinite both" },
    },
  },
  plugins: [],
};

export default config;
