import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    container: {
      center: true,
      padding: "1rem",
      screens: {
        "2xl": "1320px"
      }
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))"
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))"
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))"
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))"
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))"
        },
        forge: {
          ember: "#ff5a1f",
          laser: "#ff2d2d",
          steel: "#b8c0cc",
          graphite: "#0b0d10",
          carbon: "#11151b"
        }
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        display: ["var(--font-space-grotesk)", "Space Grotesk", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 40px rgba(255, 90, 31, 0.18)",
        steel: "0 18px 70px rgba(0, 0, 0, 0.45)"
      },
      backgroundImage: {
        "radial-forge": "radial-gradient(circle at 50% 0%, rgba(255,90,31,0.22), transparent 34%)"
      },
      keyframes: {
        scan: {
          "0%": { transform: "translateX(-18%)" },
          "100%": { transform: "translateX(118%)" }
        },
        spark: {
          "0%": { opacity: "0", transform: "translateY(0) scale(0.6)" },
          "18%": { opacity: "0.9" },
          "100%": { opacity: "0", transform: "translateY(-80px) scale(0.15)" }
        },
        gridMove: {
          "0%": { backgroundPosition: "0 0" },
          "100%": { backgroundPosition: "64px 64px" }
        },
        pulseBeam: {
          "0%, 100%": { opacity: "0.22", transform: "scaleX(0.86)" },
          "50%": { opacity: "0.85", transform: "scaleX(1)" }
        }
      },
      animation: {
        scan: "scan 3.8s ease-in-out infinite",
        spark: "spark 2.8s ease-out infinite",
        gridMove: "gridMove 18s linear infinite",
        pulseBeam: "pulseBeam 2.6s ease-in-out infinite"
      }
    }
  },
  plugins: [tailwindcssAnimate]
};

export default config;
