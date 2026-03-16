export default {
  darkMode: "class", // enables dark mode via a CSS class
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#2563eb",   // Blue
        secondary: "#f59e0b", // Amber
        accent: "#10b981",    // Green
      },
    },
  },
  plugins: [],
};