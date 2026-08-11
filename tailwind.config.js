/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        earth: {
          50: '#f7f9f4',
          100: '#edf2e6',
          200: '#d8e4c8',
          300: '#b8cfa0',
          400: '#94b574',
          500: '#739a52',
          600: '#5a7a3f',
          700: '#476033',
          800: '#3a4d2b',
          900: '#314026',
        },
        leaf: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 4px 20px rgba(0, 0, 0, 0.06)',
        card: '0 2px 12px rgba(45, 74, 31, 0.08)',
      },
    },
  },
  plugins: [],
};
