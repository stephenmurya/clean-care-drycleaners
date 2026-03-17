import type { Config } from "tailwindcss";
import defaultTheme from "tailwindcss/defaultTheme";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#10B981",
          dark: "#059669",
          soft: "#ECFDF5",
        },
        ocean: {
          DEFAULT: "#3B82F6",
          soft: "#EFF6FF",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", ...defaultTheme.fontFamily.sans],
        heading: ["var(--font-heading)", ...defaultTheme.fontFamily.sans],
      },
      boxShadow: {
        soft: "0 20px 60px -35px rgba(15, 23, 42, 0.32)",
      },
      backgroundImage: {
        "hero-glow":
          "radial-gradient(circle at top left, rgba(16, 185, 129, 0.18), transparent 35%), radial-gradient(circle at top right, rgba(59, 130, 246, 0.14), transparent 30%), linear-gradient(180deg, rgba(255,255,255,0.96), rgba(249,250,251,0.98))",
      },
    },
  },
  plugins: [],
};

export default config;
