/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#eef7f4',
          100: '#d4ebe3',
          200: '#a9d7c7',
          300: '#7ec3ab',
          400: '#53af8f',
          500: '#2d8a6b',
          600: '#226d54',
          700: '#19523f',
          800: '#11382b',
          900: '#092018',
        },
        gold: {
          50: '#fdf4ef',
          100: '#fae3d6',
          200: '#f4c5ac',
          300: '#eea37d',
          400: '#e67e4d',
          500: '#d1602c',
          600: '#ad491e',
          700: '#853617',
          800: '#5e2612',
          900: '#3d190d',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 10px rgba(9, 32, 24, 0.06)',
        elevated: '0 10px 30px rgba(9, 32, 24, 0.12)',
      },
    },
  },
  plugins: [],
};