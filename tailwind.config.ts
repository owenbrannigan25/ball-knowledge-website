import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#050A0F",
        night: "#061017",
        navy: "#0B1620",
        card: "#101C25",
        cream: "#F8F2E7",
        muted: "#A7B0B8",
        line: "rgba(255,255,255,0.10)",
        yellow: "#FFD84D",
        pitch: "#22C55E",
        teal: "#2DD4BF",
        sky: "#60A5FA",
        coral: "#FF7A66"
      },
      boxShadow: {
        phone: "0 26px 80px rgba(0,0,0,0.48)",
        glow: "0 0 70px rgba(45,212,191,0.20)"
      },
      fontFamily: {
        display: ["var(--font-display)", "Arial Black", "Impact", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
