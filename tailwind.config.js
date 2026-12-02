/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#050505",
        "bg-elev": "#0c0c0c",
        "bg-card": "#111111",
        line: "rgba(255,255,255,0.08)",
        "line-strong": "rgba(255,255,255,0.14)",
        muted: "rgba(255,255,255,0.55)",
        "muted-2": "rgba(255,255,255,0.35)",
        "muted-3": "rgba(255,255,255,0.2)",
        accent: "#60a5fa",
      },
      fontFamily: {
        serif: ["Instrument Serif", "Georgia", "serif"],
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        mono: ["Martian Mono", "Space Mono", "monospace"],
        display: ["Outfit", "sans-serif"],
      },
    },
  },
  plugins: [],
};
