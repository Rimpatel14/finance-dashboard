/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class", // ✅ VERY IMPORTANT for your toggle

  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],

  theme: {
    extend: {
      colors: {
        primary: "#3b82f6",
        secondary: "#22c55e",
        danger: "#ef4444",
      },

      boxShadow: {
        soft: "0 4px 20px rgba(0,0,0,0.1)",
      },

      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
      },
    },
  },

  plugins: [],
};