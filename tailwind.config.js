/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          purple: "#7B2D8E",
          "purple-light": "#9B4DB8",
          "purple-soft": "rgba(123, 45, 142, 0.08)",
          magenta: "#C2185B",
          dark: "#1A1A2E",
        },
      },
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
    },
  },
  plugins: [],
};
