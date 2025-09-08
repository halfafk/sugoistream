/** @type {import('tailwindcss').Config} */

const colors = {
  primary: "#219EBC",
  background: "#131515",
  lightbg: "#2B2C28",
  card: "#2B2C28",
  btnbg: "#3a3a3e",
  yellow: "#F9ED69",
  purple: "#B1B2FF",
  pink: "#F2BED1",
  lighttext: "#ccc",
};
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: colors,
    },
  },
  plugins: [],
};
