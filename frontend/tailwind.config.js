/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FFFDF7',
          100: '#FFF8ED',
          200: '#F5EDD8',
          300: '#EBE0C4',
          400: '#D4C4A0',
          500: '#BDA87A',
        },
        charcoal: {
          800: '#2C2C2C',
          900: '#1A1A1A',
        },
        gold: {
          400: '#C8A96E',
          500: '#B8943F',
          600: '#9A7B2E',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Cormorant Garamond"', '"Garamond"', 'serif'],
        body: ['"Lato"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
