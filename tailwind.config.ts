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
        bg: "#080808",
        surface: {
          DEFAULT: "#111111",
          card: "#161616",
          hover: "#1F1F1F",
          border: "#262626",
        },
        gold: {
          DEFAULT: "#C8A96B",
          hover: "#D4B97F",
          muted: "#967A43",
          light: "#F0E4C9",
        },
        luxury: {
          light: "#F5F5F0",
          muted: "#858585",
          dim: "#404040",
        },
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      boxShadow: {
        "gold-glow": "0 0 25px rgba(200, 169, 107, 0.15)",
        "gold-glow-lg": "0 0 50px rgba(200, 169, 107, 0.25)",
        "card": "0 10px 30px -10px rgba(0, 0, 0, 0.5)",
      },
      backgroundImage: {
        "radial-gradient": "radial-gradient(circle at center, var(--tw-gradient-stops))",
        "gold-gradient": "linear-gradient(135deg, #C8A96B 0%, #D4B97F 50%, #967A43 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
