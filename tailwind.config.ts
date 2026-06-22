import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./lib/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: { sans: ["Inter", "ui-sans-serif", "system-ui"] },
      boxShadow: { glow: "0 0 80px rgba(129, 140, 248, 0.35)" },
      animation: { orbit: "orbit 18s linear infinite", float: "float 6s ease-in-out infinite" },
      keyframes: {
        orbit: { to: { transform: "rotate(360deg)" } },
        float: { "0%, 100%": { transform: "translateY(0px)" }, "50%": { transform: "translateY(-14px)" } }
      }
    }
  },
  plugins: []
};
export default config;
