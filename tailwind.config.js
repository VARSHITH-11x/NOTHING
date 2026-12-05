/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: {
          50: '#F6F7F9',
          100: '#ECEEF1',
          200: '#D5DAE1',
          300: '#B0B9C6',
          400: '#8593A6',
          500: '#64748B',
          600: '#4A5568',
          700: '#374151',
          800: '#1E2530',
          900: '#151A23',
          950: '#0D1117',
        },
        accent: {
          50: '#EEF5FF',
          100: '#DCE9FE',
          200: '#C0D7FD',
          300: '#94BCFB',
          400: '#6199F7',
          500: '#3C78EF',
          600: '#255BE4',
          700: '#1C47D1',
          800: '#1D3CA9',
          900: '#1D3785',
        },
        success: { 500: '#16A34A', 600: '#15803D' },
        warning: { 500: '#D97706', 600: '#B45309' },
        danger: { 500: '#DC2626', 600: '#B91C1C' },
      },
      keyframes: {
        'fade-in': { from: { opacity: '0', transform: 'translateY(4px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        'pulse-soft': { '0%, 100%': { opacity: '1' }, '50%': { opacity: '0.45' } },
      },
      animation: {
        'fade-in': 'fade-in 200ms ease-out',
        'pulse-soft': 'pulse-soft 1.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
