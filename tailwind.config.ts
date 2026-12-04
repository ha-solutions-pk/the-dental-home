import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep plum — the clinic's primary colour (warm, homely, boutique;
        // deliberately NOT the previous clinic's teal). Honey-gold accent, warm cream base.
        plum: {
          50: "#f6f0f6",
          100: "#efe7ef",
          200: "#dccfdc",
          300: "#bfa8bf",
          400: "#9a7d9b",
          500: "#7d5f7e",
          600: "#6b4d75",
          700: "#523d5c",
          800: "#3d2b45",
          900: "#2b1f30",
        },
        // Honey — the accent (buttons, highlights).
        honey: {
          DEFAULT: "#c08a1e",
          dark: "#9a6d14",
          light: "#f7ead0",
        },
        cream: "#faf5ec",
        sand: "#f0e7d6",
        gold: "#d9a441",
        ink: "#241d26",
        muted: "#5f555e",
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', '"Public Sans"', "sans-serif"],
        sans: ['"Public Sans"', "-apple-system", "BlinkMacSystemFont", '"Segoe UI"', "Roboto", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
