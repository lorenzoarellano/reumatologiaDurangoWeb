import type { Config } from 'tailwindcss'
import forms from '@tailwindcss/forms'
import typography from '@tailwindcss/typography'

export default <Config>{
  content: [
    './components/**/*.{js,vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './plugins/**/*.{js,ts}',
    './app.vue',
    './error.vue'
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#4e5b7f',
          50: '#f4f5f8',
          100: '#e9ebf1',
          200: '#d3d7e3',
          300: '#b3bad0',
          400: '#8e98b8',
          500: '#4e5b7f',
          600: '#454f6e',
          700: '#3a435c',
          800: '#32394e',
          900: '#2c3243'
        },
        secondary: {
          DEFAULT: '#98a6bf',
          50: '#f6f7f9',
          100: '#eceef3',
          200: '#d6dbe5',
          300: '#b3bdd0',
          400: '#98a6bf',
          500: '#7388a6',
          600: '#5e7291',
          700: '#4d5d77',
          800: '#424f64',
          900: '#3a4454'
        },
        accent: {
          DEFAULT: '#e62e20',
          50: '#fef3f2',
          100: '#fee4e2',
          200: '#fdcdca',
          300: '#fba9a4',
          400: '#f67770',
          500: '#e62e20',
          600: '#d42c1f',
          700: '#b22318',
          800: '#932118',
          900: '#7a211a'
        },
        cream: {
          DEFAULT: '#0b8abf',
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0b8abf',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e'
        }
      },
      fontFamily: {
        oswald: ['Oswald', 'sans-serif'],
        opensans: ['Open Sans', 'sans-serif']
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'slide-down': 'slideDown 0.6s ease-out forwards',
        'scale-in': 'scaleIn 0.5s ease-out forwards',
        'float': 'float 3s ease-in-out infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' }
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))'
      }
    }
  },
  plugins: [forms, typography]
}
