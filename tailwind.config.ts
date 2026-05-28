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
        joey: {
          coral: "#FF7061",
          "coral-dark": "#FF6F61",
          cream: "#FFF8EE",
          gold: "#FFBE61",
          "gold-light": "#FFC063",
          teal: "#0094A2",
          "teal-light": "#E6F4F6",
          peach: "#f2e1d6",
          pink: "#FC8CC7",
          black: "#151414",
          muted: "#525150",
        },
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "Helvetica", "Arial", "sans-serif"],
      },
      borderRadius: {
        joey: "5px",
      },
    },
  },
  plugins: [],
};

export default config;
