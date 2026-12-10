/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        void: {
          DEFAULT: "#050714",
          deep: "#03040c",
          panel: "#0a1130",
          line: "#101a3d",
        },
        cyan: {
          glow: "#2ef2ff",
          soft: "#7df9ff",
        },
        violet: {
          glow: "#a93eff",
          soft: "#c98bff",
        },
        signal: "#ff2bd6",
        ink: {
          DEFAULT: "#eaf2ff",
          muted: "#7e8aa8",
          faint: "#4b5577",
        },
      },
      fontFamily: {
        display: ["Orbitron", "sans-serif"],
        body: ["Rajdhani", "sans-serif"],
        mono: ["Space Grotesk", "monospace"],
      },
      backgroundImage: {
        "grid-lines":
          "linear-gradient(rgba(46,242,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(46,242,255,0.06) 1px, transparent 1px)",
        "radial-fade":
          "radial-gradient(circle at 50% 30%, rgba(169,62,255,0.18), transparent 60%)",
      },
      boxShadow: {
        "glow-cyan": "0 0 20px rgba(46,242,255,0.45), 0 0 50px rgba(46,242,255,0.15)",
        "glow-violet": "0 0 20px rgba(169,62,255,0.45), 0 0 50px rgba(169,62,255,0.15)",
        "glow-signal": "0 0 20px rgba(255,43,214,0.4)",
      },
      keyframes: {
        "border-spin": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: 1 },
          "50%": { opacity: 0.55 },
        },
        flicker: {
          "0%, 100%": { opacity: 1 },
          "92%": { opacity: 1 },
          "93%": { opacity: 0.4 },
          "94%": { opacity: 1 },
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
      },
      animation: {
        "border-spin": "border-spin 6s linear infinite",
        float: "float 6s ease-in-out infinite",
        "pulse-glow": "pulse-glow 2.5s ease-in-out infinite",
        flicker: "flicker 4s linear infinite",
        scan: "scan 3s linear infinite",
      },
    },
  },
  plugins: [],
};
