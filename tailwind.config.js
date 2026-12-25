/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: {
          DEFAULT: '#FAF8F4',
          soft: '#FCFBF8',
          warm: '#F5F0E6',
        },
        champagne: {
          50: '#FBF7F0',
          100: '#F3EBDD',
          200: '#E7D8BF',
          300: '#D4BC94',
          400: '#C4A56E',
          500: '#A88753',
          600: '#8C6E3E',
          700: '#6F552E',
        },
        stone: {
          ink: '#24211D',
          body: '#4F4A42',
          muted: '#736C62',
          line: '#E6DEC9',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        luxury: '0 20px 60px -20px rgba(36, 33, 29, 0.08)',
        card: '0 10px 35px -12px rgba(36, 33, 29, 0.06)',
        gold: '0 12px 30px -10px rgba(168, 135, 83, 0.28)',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slowScale: {
          '0%': { transform: 'scale(1.05)' },
          '100%': { transform: 'scale(1)' },
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.75s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'slow-scale': 'slowScale 16s ease-out forwards',
      },
    },
  },
  plugins: [],
};
