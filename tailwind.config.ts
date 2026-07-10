import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#F8F4EE",
        ivory: "#FFFDF8",
        beige: "#E8DDD0",
        champagne: "#E4D4C4",
        gold: {
          DEFAULT: "#C9A96A",
          light: "#DDC08F",
          dark: "#A9834E",
        },
        ink: "#3A332B",
        "ink-soft": "#6B6055",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        script: ["var(--font-cormorant)", "serif"],
        body: ["var(--font-poppins)", "sans-serif"],
        "arabic-display": ["var(--font-cairo)", "sans-serif"],
        "arabic-body": ["var(--font-ibm-arabic)", "sans-serif"],
      },
      backgroundImage: {
        "cream-radial":
          "radial-gradient(circle at 50% 20%, #FFFDF8 0%, #F8F4EE 45%, #E8DDD0 100%)",
        "gold-line":
          "linear-gradient(90deg, transparent 0%, #C9A96A 50%, transparent 100%)",
        "champagne-soft":
          "linear-gradient(180deg, #FFFDF8 0%, #F8F4EE 50%, #E4D4C4 100%)",
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(169, 131, 78, 0.25)",
        card: "0 8px 30px -8px rgba(58, 51, 43, 0.12)",
        gold: "0 0 0 1px rgba(201, 169, 106, 0.35), 0 8px 30px -8px rgba(201, 169, 106, 0.35)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-18px) rotate(4deg)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0) translateX(0)" },
          "50%": { transform: "translateY(-12px) translateX(6px)" },
        },
        sparkle: {
          "0%, 100%": { opacity: "0.2", transform: "scale(0.8)" },
          "50%": { opacity: "1", transform: "scale(1.15)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "pulse-soft": {
          "0%, 100%": { transform: "scale(1)", opacity: "1" },
          "50%": { transform: "scale(1.12)", opacity: "0.85" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        "float-slow": "float-slow 10s ease-in-out infinite",
        sparkle: "sparkle 3.2s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite",
        "pulse-soft": "pulse-soft 2.4s ease-in-out infinite",
        "fade-up": "fade-up 0.8s ease-out forwards",
      },
      letterSpacing: {
        widest2: "0.35em",
      },
    },
  },
  plugins: [],
};

export default config;
