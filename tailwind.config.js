/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        charcoal: '#0b0b0c',
        'charcoal-2': '#121215',
        'metallic': '#d8dadd',
        accent: '#ff6a00'
      },
      boxShadow: {
        'soft-metal': '0 6px 30px rgba(0,0,0,0.6)'
      }
    },
  },
  plugins: [],
}
