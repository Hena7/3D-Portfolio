import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#050816",
        surface: "#0f172a",
        "surface-2": "#17223b",
        border: "#263451",
        primary: {
          DEFAULT: "#22d3ee",
          dark: "#0e7490",
          glow: "rgba(34,211,238,0.3)",
        },
        accent: {
          violet: "#8b5cf6",
          pink: "#ff006e",
          emerald: "#34d399",
          "emerald-light": "#5dfdc7",
          amber: "#ffb800",
          "amber-light": "#ffcf52",
          cyan: "#22d3ee",
        },
        text: {
          primary: "var(--color-text-primary)",
          secondary: "var(--color-text-secondary)",
          muted: "var(--color-text-muted)",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-orbitron)", "monospace"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 8s ease-in-out infinite",
        glow: "glow 2s ease-in-out infinite alternate",
        shimmer: "shimmer 2.5s linear infinite",
        "spin-slow": "spin 8s linear infinite",
        "pulse-glow": "pulseGlow 2s ease-in-out infinite",
        "slide-up": "slideUp 0.6s ease-out",
        "fade-in": "fadeIn 0.8s ease-out",
        marquee: "marquee 25s linear infinite",
        "gradient-x": "gradientX 4s ease infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        glow: {
          "0%": { boxShadow: "0 0 5px #22d3ee, 0 0 10px #22d3ee" },
          "100%": {
            boxShadow: "0 0 20px #22d3ee, 0 0 40px #22d3ee, 0 0 60px #22d3ee",
          },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.5" },
        },
        slideUp: {
          "0%": { transform: "translateY(30px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        gradientX: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "neon-gradient":
          "linear-gradient(135deg, #22d3ee 0%, #60a5fa 48%, #8b5cf6 100%)",
        "amber-gradient":
          "linear-gradient(135deg, #ffb800 0%, #ff7700 100%)",
        "glass-gradient":
          "linear-gradient(rgba(255,255,255,0.05), rgba(255,255,255,0.02))",
        "card-gradient":
          "linear-gradient(135deg, rgba(15,23,42,0.8) 0%, rgba(23,34,59,0.6) 100%)",
      },
      backdropBlur: {
        xs: "2px",
      },
      boxShadow: {
        neon: "0 0 16px rgba(34,211,238,0.24)",
        "neon-violet":
          "0 0 20px rgba(139,92,246,0.4), 0 0 40px rgba(139,92,246,0.1)",
        "neon-amber":
          "0 0 20px rgba(255,184,0,0.4), 0 0 40px rgba(255,184,0,0.1)",
        "neon-pink":
          "0 0 20px rgba(255,0,110,0.4), 0 0 40px rgba(255,0,110,0.1)",
        glass:
          "0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)",
        card: "0 4px 24px rgba(0,0,0,0.5), 0 1px 0 rgba(255,255,255,0.05)",
        "card-hover":
          "0 8px 40px rgba(139,92,246,0.2), 0 0 0 1px rgba(139,92,246,0.25)",
      },
    },
  },
  plugins: [],
};

export default config;
