/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        leaf: {
          50:  '#f0faf0',
          100: '#dcf5dc',
          200: '#b8eab8',
          300: '#85d485',
          400: '#4db84d',
          500: '#2e9e2e',
          600: '#1f7a1f',
          700: '#185918',
          800: '#174717',
          900: '#133b13',
        },
        earth: {
          50:  '#fdf8f0',
          100: '#f7edda',
          200: '#eed9b3',
          300: '#e2be82',
          400: '#d39e50',
          500: '#c4872f',
          600: '#a86e24',
          700: '#8a5620',
          800: '#714623',
          900: '#5d3b20',
        },
        cream: '#fdfaf4',
      },
    },
  },
  plugins: [],
};