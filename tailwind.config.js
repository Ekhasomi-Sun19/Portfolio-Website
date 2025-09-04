/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#00FFFF", // Aqua color from your existing design
        dark: "#000000",
        light: "#FFFFFF",
      },
    },
  },
  plugins: [],
}