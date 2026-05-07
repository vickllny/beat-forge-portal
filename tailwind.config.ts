import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/app/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          bg: "#070A12",
          panel: "#0E1324",
          card: "#111827",
          border: "#1F2937",
          cyan: "#22D3EE",
          purple: "#8B5CF6",
          green: "#22C55E",
          red: "#F43F5E",
          amber: "#F59E0B",
          text: "#E5E7EB",
          muted: "#9CA3AF",
        },
      },
      boxShadow: {
        neon: "0 0 24px rgba(34, 211, 238, 0.16)",
        purpleGlow: "0 0 24px rgba(139, 92, 246, 0.18)",
      },
      backgroundImage: {
        cyberGradient: "linear-gradient(135deg, #22D3EE 0%, #8B5CF6 100%)",
        cyberGlow:
          "radial-gradient(circle at top left, rgba(34, 211, 238, 0.18), transparent 35%), radial-gradient(circle at top right, rgba(139, 92, 246, 0.18), transparent 35%)",
        gridNoise:
          "linear-gradient(rgba(34, 211, 238, 0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(139, 92, 246, 0.05) 1px, transparent 1px)",
      },
      borderRadius: {
        card: "1rem",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        display: ["var(--font-space-grotesk)", "sans-serif"],
      },
      animation: {
        "rise-in": "riseIn 520ms ease-out both",
        "scan": "scan 3s linear infinite",
      },
      keyframes: {
        riseIn: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        scan: {
          "0%": { transform: "translateX(-40%)" },
          "100%": { transform: "translateX(140%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
