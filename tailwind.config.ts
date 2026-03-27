import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        cormorant: ["var(--font-cormorant)", "Georgia", "serif"],
        zen: ["var(--font-zen)", "sans-serif"],
        shippori: ["var(--font-shippori)", "serif"],
      },
      colors: {
        ink: {
          DEFAULT: "#1a1714",
          soft: "#3d3830",
          muted: "#8a8078",
        },
        red: {
          DEFAULT: "#c0392b",
          deep: "#962d22",
          pale: "#f5e8e6",
        },
        cream: "#faf8f4",
        paper: "#f3efe8",
        border: "#e4ddd3",
        gold: "#c9a84c",
      },
      animation: {
        "fade-up": "fadeUp 0.8s ease both",
        "fade-in": "fadeIn 1.2s ease both",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
