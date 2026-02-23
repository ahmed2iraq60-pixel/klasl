/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./App.tsx",
    "./index.tsx"
  ],
  theme: {
    extend: {
      colors: {
        turquoise: '#d4af37',
        gold: '#f2c94c',
      }
    },
  },
  plugins: [],
}
