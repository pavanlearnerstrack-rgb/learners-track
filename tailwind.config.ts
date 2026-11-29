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
        brand: {
          navy: "#0A1540",
          primary: "#283B8E",
          primaryHover: "#1C2B72",
          accent: "#FFD400",
          accentHover: "#E6BE00",
          accentTint: "#FFF6CC",
          tint: "#F4F6FB",
          line: "#E3E7F1",
          slate: "#555F80",
          ok: "#0F7B57",
        },
        surface: {
          light: "#FFFFFF",
          subtle: "#FAFBFD",
          mist: "#F4F6FB",
          dark: "#0A1540",
          darkCard: "#111C4E",
          darkBorder: "#1C2B72",
        },
        track: {
          dev: "#283B8E",
          data: "#0A1540",
          eng: "#9A5300",
          sec: "#0F7B57",
          biz: "#1C2B72",
          sci: "#2C3557",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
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
