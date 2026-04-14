/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', "system-ui", "sans-serif"],
        display: ['"Instrument Serif"', "Georgia", "serif"],
      },
      colors: {
        ink: {
          950: "#07080c",
          900: "#0c0e14",
          850: "#11141c",
          800: "#161a24",
          700: "#1e2433",
        },
        mist: {
          400: "#94a3b8",
          500: "#64748b",
          600: "#475569",
        },
        accent: {
          rose: "#f472b6",
          violet: "#a78bfa",
          cyan: "#22d3ee",
          amber: "#fbbf24",
        },
      },
      backgroundImage: {
        "glow-radial":
          "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(167, 139, 250, 0.22), transparent)",
        "glow-mesh":
          "radial-gradient(at 0% 0%, rgba(244, 114, 182, 0.12) 0px, transparent 50%), radial-gradient(at 100% 0%, rgba(34, 211, 238, 0.1) 0px, transparent 45%), radial-gradient(at 100% 100%, rgba(167, 139, 250, 0.12) 0px, transparent 50%)",
      },
      boxShadow: {
        card: "0 0 0 1px rgba(255,255,255,0.06), 0 24px 48px -12px rgba(0,0,0,0.55)",
        "card-hover":
          "0 0 0 1px rgba(255,255,255,0.1), 0 28px 56px -12px rgba(0,0,0,0.6)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        shimmer: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.55s ease-out forwards",
        "fade-in": "fade-in 0.4s ease-out forwards",
        shimmer: "shimmer 2.5s ease-in-out infinite",
        "pulse-soft": "pulse-soft 2.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
