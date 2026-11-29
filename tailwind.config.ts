import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "#000000",
        surface: {
          base: "#000000",
          card: "#181818",
          raised: "#1F1F1F",
          border: "#272727",
          subtle: "#313131",
          gold: "#131209",
        },
        brand: {
          deep: "#0A1540",
          accent: "#2563EB",
          accentHover: "#1D4ED8",
          cyan: "#38BDF8",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      spacing: {
        "spacing-0": "0px",
        "spacing-50": "2px",
        "spacing-100": "4px",
        "spacing-150": "6px",
        "spacing-200": "8px",
        "spacing-250": "10px",
        "spacing-300": "12px",
        "spacing-400": "16px",
        "spacing-500": "20px",
        "spacing-600": "24px",
        "spacing-700": "32px",
        "spacing-800": "40px",
        "spacing-900": "48px",
      },
      transitionTimingFunction: {
        b7: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
