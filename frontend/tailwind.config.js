/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#3F4E4F",
        secondary: "#A27B5C",
        background: "#DCD7C9",
        ivory: "#F7F4EE",
      },
      boxShadow: {
        premium: "0 12px 28px rgba(32, 39, 40, 0.12)",
        float: "0 22px 40px rgba(32, 39, 40, 0.18)",
      },
      borderRadius: {
        luxe: "1.1rem",
        pill: "999px",
      },
      fontFamily: {
        display: ["Playfair Display", "serif"],
        body: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
