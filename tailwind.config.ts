import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        /* ── Brand (taken from the Horizon Group logo + Instagram yellow) ── */
        brand: {
          50: "#EFF6FF",
          100: "#DCEBFD",
          200: "#B9D6FA",
          300: "#86B8F4",
          400: "#3F92E6",
          500: "#1A73D1",
          600: "#1560B8", // primary
          700: "#114D94",
          800: "#0E3D74",
          900: "#0A2A50",
          950: "#061A33",
        },
        sky: {
          DEFAULT: "#2AA6E0", // logo swirl accent
        },
        sun: {
          DEFAULT: "#FFC72C", // brand yellow
          soft: "#FFF4D1",
          deep: "#E5A800",
        },

        /* ── Semantic tokens (switch automatically in dark mode) ── */
        surface: "rgb(var(--surface) / <alpha-value>)",
        subtle: "rgb(var(--subtle) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)",

        /* ── Legacy tokens (still used by the admin dashboard) ── */
        navy: {
          DEFAULT: "#0D2B55",
          dark: "#071829",
        },
        blue: {
          DEFAULT: "#1A5FB4",
          light: "#3A82D8",
        },
        gold: {
          DEFAULT: "#F0A500",
          light: "#FBBF24",
        },
        "off-white": "#F7F8FC",
        "gray-horizon": {
          100: "#EEF0F5",
          300: "#C5CAD8",
          500: "#7A819A",
          700: "#3C4160",
        },
        text: "#0D1B2E",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        site: "1180px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(10,42,80,0.04), 0 1px 1px rgba(10,42,80,0.03)",
        lift: "0 12px 32px -12px rgba(10,42,80,0.18)",
      },
    },
  },
  plugins: [],
};

export default config;
