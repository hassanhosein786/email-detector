/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#09111f",
        mist: "#eff5ff",
        panel: "#0f1b2d",
        signal: "#36d399",
        alert: "#f97316",
        threat: "#ef4444",
        accent: "#38bdf8"
      },
      boxShadow: {
        glow: "0 20px 60px rgba(56, 189, 248, 0.18)"
      },
      backgroundImage: {
        grid: "radial-gradient(circle at 1px 1px, rgba(148, 163, 184, 0.15) 1px, transparent 0)"
      }
    }
  },
  plugins: []
};

