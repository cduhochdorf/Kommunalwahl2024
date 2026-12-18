import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Turquoise of the CDU corporate design: lines and link underlines
        accent: "#52b7c1",
        // Gold of the CDU corporate design: the "Ihre Stimmen" badge
        gold: "#ffa600",
        // Light and dark shades of the turquoise for badges
        turquoise: {
          100: "#dcf1f3",
          200: "#b8e3e7",
          800: "#1f5f66",
          900: "#184a50",
        },
        // Dark blue of the CDU corporate design (700) with lighter and darker shades;
        // 900 is the page background and 800 the card background in dark mode
        brand: {
          50: "#f3f6f8",
          100: "#e3e9ee",
          200: "#c9d4dd",
          300: "#a3b4c2",
          400: "#758da0",
          500: "#577085",
          600: "#435a6e",
          700: "#2d3c4b",
          800: "#22303f",
          900: "#18232f",
          950: "#101a25",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
