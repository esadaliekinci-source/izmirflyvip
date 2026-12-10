import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  // hover effects only on devices that really hover: on phones they stuck after a tap and re-ran on every touch
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      colors: {
        // Slightly cool off-white: body text stays easy on the eyes; gold is kept for headings and accents.
        white: "#F3F5FA",
        ink: "#070707",
        // neutral blacks/greys (no blue tint)
        navy: { DEFAULT: "#0C0C0C", 800: "#151515", 700: "#202020" },
        gold: { DEFAULT: "#D4AF5A", light: "#F0DCA0", dark: "#A77F2E" },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
      boxShadow: {
        glow: "0 12px 40px -12px rgba(212,175,90,.55)",
        card: "0 24px 60px -24px rgba(0,0,0,.65)",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        road: {
          from: { backgroundPosition: "0 0" },
          to: { backgroundPosition: "-120px 0" },
        },
        shimmer: {
          from: { transform: "translateX(-100%)" },
          to: { transform: "translateX(100%)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        road: "road 1.4s linear infinite",
        shimmer: "shimmer 2.2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
