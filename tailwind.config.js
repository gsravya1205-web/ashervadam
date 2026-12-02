/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: '#FDFCFA',
          100: '#FAF8F5',
          200: '#F4F0EA',
          300: '#EAE5DC',
        },
        taupe: {
          200: '#DDD5C9',
          300: '#C9BCA9',
          400: '#B59E82',
          500: '#A38A6C',
          600: '#8A7154',
          700: '#6D5840',
        },
        stone: {
          100: '#F1EFEA',
          200: '#E6E3DC',
          300: '#D4CFC7',
          400: '#A39E95',
          500: '#78736B',
          600: '#56524C',
          800: '#2E2C29',
        },
        clinic: {
          navy: '#1B2D45',
          sapphire: '#244A73',
          teal: '#2D6E7E',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        pill: '9999px',
      },
      boxShadow: {
        soft: '0 20px 60px -15px rgba(46, 44, 41, 0.08)',
        taupe: '0 16px 40px -12px rgba(163, 138, 108, 0.22)',
      },
    },
  },
  plugins: [],
};
