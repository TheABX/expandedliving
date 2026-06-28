import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: "#0c0c0c",
          50: "#141414",
          100: "#1a1a1a",
          200: "#222222",
        },
        cream: {
          DEFAULT: "#f5f2eb",
          dark: "#ebe6dc",
        },
        gold: {
          DEFAULT: "#c5a368",
          light: "#d4bc8a",
          dark: "#a88b4a",
          muted: "rgba(197, 163, 104, 0.12)",
        },
      },
      fontFamily: {
        sans: [
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
      boxShadow: {
        gold: "0 0 28px rgba(197, 163, 104, 0.22)",
        "gold-lg": "0 8px 36px rgba(197, 163, 104, 0.28)",
        premium: "0 4px 24px rgba(0, 0, 0, 0.35)",
      },
      letterSpacing: {
        widest: "0.2em",
      },
    },
  },
  plugins: [],
};

export default config;
