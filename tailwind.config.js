/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { ink: "#080B12", teal: "#2dd4bf", cyan: "#22d3ee", azure: "#3b82f6" },
      fontFamily: { display: ["Sora", "Inter", "sans-serif"], sans: ["Inter", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
};
