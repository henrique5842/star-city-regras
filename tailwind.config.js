/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Sora', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          DEFAULT: '#4f8cff',
          600: '#2f6fed',
          300: '#8fb3ff',
        },
        ink: {
          950: '#06070a',
          900: '#0b0d12',
          850: '#0f1219',
        },
      },
      keyframes: {
        up: { from: { opacity: 0, transform: 'translateY(10px)' }, to: { opacity: 1, transform: 'none' } },
        pop: { '0%': { transform: 'scale(0.9)' }, '60%': { transform: 'scale(1.08)' }, '100%': { transform: 'scale(1)' } },
      },
      animation: {
        up: 'up .3s ease both',
        pop: 'pop .3s ease',
      },
    },
  },
  plugins: [],
}
