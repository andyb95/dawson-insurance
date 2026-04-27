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
        navy: "#0a2463",
        "navy-mid": "#163d7a",
        "navy-light": "#1e5fa8",
        blue: {
          brand: "#1d6fb5",
          accent: "#3a86ff",
          pale: "#e8f4fd",
          lightest: "#f0f7ff",
        },
        gold: "#f0a500",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gradient-hero": "linear-gradient(135deg, #0a2463 0%, #163d7a 50%, #1e5fa8 100%)",
      },
      boxShadow: {
        card: "0 4px 24px rgba(10,36,99,0.10)",
        "card-hover": "0 8px 40px rgba(10,36,99,0.18)",
      },
    },
  },
  plugins: [],
};
export default config;
