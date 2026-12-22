import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0f0e0c",
        paper: "#f5f1ea",
        cream: "#ede8de",
        gold: "#b8923a",
        "gold-light": "#d4af6a",
        sage: "#4a5c4e",
        rust: "#8b3a2a",
        // Darkened from #7a7367 so secondary text meets WCAG AA (4.5:1) on paper and cream.
        muted: "#6b6458",
        // Darker golds for text on light backgrounds (gold itself stays for fills and dark backgrounds).
        "gold-ink": "#7a5b14",
        "gold-deep": "#8f6f22",
        border: "#d4ccbc",
      },
      fontFamily: {
        cormorant: ["var(--font-cormorant)", "serif"],
        mono: ["var(--font-dm-mono)", "monospace"],
        archivo: ["var(--font-archivo)", "sans-serif"],
      },
      animation: {
        "float-card": "floatCard 4s ease-in-out infinite",
        "fade-up": "fadeUp 0.8s ease forwards",
      },
      keyframes: {
        floatCard: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
