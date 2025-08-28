/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bakery': {
          50: '#fefcf9',
          100: '#fdf8f0',
          200: '#faf0d9',
          300: '#f5e4b8',
          400: '#eed38f',
          500: '#e5c066',
          600: '#d8a73d',
          700: '#b88a2e',
          800: '#946e2a',
          900: '#785a26',
        },
        'coffee': {
          50: '#fdf8f6',
          100: '#f2e8e5',
          200: '#e4d5d0',
          300: '#d1b8b0',
          400: '#b89487',
          500: '#a67c6e',
          600: '#95685a',
          700: '#7c5448',
          800: '#66463d',
          900: '#543b35',
        }
      },
      fontFamily: {
        'bakery': ['Playfair Display', 'serif'],
        'sans': ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'hero-pattern': "url('data:image/svg+xml,%3Csvg width=\"60\" height=\"60\" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"none\" fill-rule=\"evenodd\"%3E%3Cg fill=\"%23f5e4b8\" fill-opacity=\"0.1\"%3E%3Ccircle cx=\"30\" cy=\"30\" r=\"2\"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')",
      }
    },
  },
  plugins: [],
}

