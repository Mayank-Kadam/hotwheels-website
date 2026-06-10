/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'hotwheels-red': '#E32636',
        'hotwheels-yellow': '#FFCD00',
        'hotwheels-orange': '#F15A24',
        'hotwheels-blue': '#00A3E0',
        'dark-bg': '#111111',
      },
    },
  },
  plugins: [],
}