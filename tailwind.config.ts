import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#070B14",
        foreground: "#FFFFFF",
        surface: {
          DEFAULT: "#111C2E",
          dark: "#070B14",
          secondary: "#0B1220",
          section: "#101827",
          card: "#111C2E",
          border: "rgba(255, 255, 255, 0.08)",
        },
        text: {
          primary: "#FFFFFF",
          secondary: "#A0AEC0",
          muted: "#64748B",
        },
        brand: {
          purple: "#8B5CF6",
          "purple-light": "#A78BFA",
          "purple-dark": "#7C3AED",
          "purple-subtle": "rgba(139, 92, 246, 0.15)",
          blue: "#3B82F6",
          "blue-light": "#60A5FA",
          cyan: "#06B6D4",
          "cyan-light": "#22D3EE",
          orange: "#8B5CF6",
          "orange-light": "#A78BFA",
          "orange-dark": "#7C3AED",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        display: ["var(--font-space-grotesk)", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "hero-glow": "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(139, 92, 246, 0.25), rgba(6, 182, 212, 0.15), transparent)",
        "card-glass": "linear-gradient(135deg, rgba(17, 28, 46, 0.75) 0%, rgba(11, 18, 32, 0.85) 100%)",
        "accent-gradient": "linear-gradient(135deg, #8B5CF6 0%, #3B82F6 50%, #06B6D4 100%)",
      },
      boxShadow: {
        soft: "0 10px 30px -10px rgba(0, 0, 0, 0.6), 0 0 1px 1px rgba(255, 255, 255, 0.08)",
        "soft-lg": "0 20px 40px -15px rgba(139, 92, 246, 0.25), 0 0 1px 1px rgba(255, 255, 255, 0.08)",
        "soft-xl": "0 25px 60px -15px rgba(139, 92, 246, 0.35), 0 0 1px 1px rgba(255, 255, 255, 0.12)",
        glow: "0 0 35px -5px rgba(139, 92, 246, 0.45)",
        "glow-cyan": "0 0 35px -5px rgba(6, 182, 212, 0.45)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float-slow": "float 6s ease-in-out infinite",
        "glow-slow": "glow 3s ease-in-out infinite alternate",
        "marquee": "marquee 35s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        glow: {
          "0%": { filter: "drop-shadow(0 0 15px rgba(139, 92, 246, 0.4))" },
          "100%": { filter: "drop-shadow(0 0 30px rgba(6, 182, 212, 0.5))" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
