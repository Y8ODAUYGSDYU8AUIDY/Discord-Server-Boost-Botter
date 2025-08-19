import forms from '@tailwindcss/forms'
import typography from '@tailwindcss/typography'
import lineClamp from '@tailwindcss/line-clamp'

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Onest', 'Plus Jakarta Sans', 'Inter', 'ui-sans-serif', 'system-ui'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial'],
      },
      colors: {
        brand: {
          50: '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
        },
      },
      boxShadow: {
        glow: '0 0 0 3px rgb(99 102 241 / 0.35), 0 10px 30px -10px rgb(99 102 241 / 0.45)',
      },
      backgroundImage: {
        'aurora': 'radial-gradient(1200px 600px at 10% 20%, rgba(99,102,241,0.25), transparent), radial-gradient(800px 400px at 90% 10%, rgba(244,63,94,0.25), transparent), radial-gradient(600px 300px at 60% 90%, rgba(20,184,166,0.25), transparent)',
      },
    },
  },
  plugins: [forms, typography, lineClamp],
}