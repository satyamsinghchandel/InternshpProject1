/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        "4k": "1920px",
      },
      fontSize: {
        "hero-4k": "5rem",
      },
    },
  },
  plugins: [],
}
