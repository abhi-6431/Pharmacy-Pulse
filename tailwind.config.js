/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#087F5B',
          50: '#ECFDF5',
          100: '#D3F9E7',
          200: '#A7F3D0',
          300: '#6EE7B7',
          400: '#34D399',
          500: '#12B886',
          600: '#087F5B',
          700: '#066649',
          800: '#054E38',
          900: '#043D2C',
        },
        secondary: '#12B886',
        surface: '#F7FAF9',
        navy: {
          DEFAULT: '#101C2C',
          light: '#1A2B42',
          lighter: '#243854',
        },
        mint: '#D3F9E7',
        ink: '#263238',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        inter: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 4px 20px -2px rgba(16, 28, 44, 0.06), 0 2px 8px -2px rgba(16, 28, 44, 0.04)',
        glass: '0 8px 32px 0 rgba(8, 127, 91, 0.08)',
        elevated: '0 16px 40px -8px rgba(16, 28, 44, 0.12)',
      },
      animation: {
        'gradient-slow': 'gradientMove 12s ease infinite',
      },
      keyframes: {
        gradientMove: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
    },
  },
  plugins: [],
};
