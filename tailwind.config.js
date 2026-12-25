// `brand` and `ink` values live in src/index.css as CSS variables.
const themed = (name) => `rgb(var(--${name}) / <alpha-value>)`;
const scale = (name) => Object.fromEntries([50, 100, 200, 300, 400, 500, 600, 700, 800, 900].map((n) => [n, themed(`${name}-${n}`)]));

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}", "./public/index.html"],
  theme: {
    screens: { sm: "576px", md: "768px", lg: "992px", xl: "1200px" },
    extend: {
      fontFamily: {
        display: ["Montserrat", "Tajawal", "Segoe UI", "system-ui", "sans-serif"],
        body: ["Montserrat", "Tajawal", "Segoe UI", "system-ui", "sans-serif"],
        script: ["Caveat", "Tajawal", "cursive"], // handwritten quote
      },
      colors: {
        brand: { ...scale("brand"), bright: "#46A862" }, // green; `bright` on dark backgrounds only
        ink: scale("ink"), // text
        accent: { 500: "#CB0A12", 600: "#A6080F" }, // red, for the main button only
        mist: { 100: "#F4F7F2" }, // soft section background
      },
    },
  },
  plugins: [require("tailwindcss-rtl")],
};
