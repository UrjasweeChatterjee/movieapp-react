/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#fff1f3',
          100: '#ffe4e8',
          200: '#fecdd5',
          300: '#fda4b3',
          400: '#fb7189',
          500: '#f43f5e',
          600: '#e11d48',
          700: '#be123c',
          800: '#9f1239',
          900: '#881337',
        },
        dark: {
          900: '#0a0a0f',
          800: '#111118',
          700: '#1a1a27',
          600: '#22223a',
          500: '#2e2e4a',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in':       'fadeIn 0.4s ease-out',
        'slide-up':      'slideUp 0.4s ease-out',
        'skeleton-pulse': 'skeletonPulse 1.5s ease-in-out infinite',
        'spin-slow':     'spin 2s linear infinite',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: 0 },
          to:   { opacity: 1 },
        },
        slideUp: {
          from: { opacity: 0, transform: 'translateY(20px)' },
          to:   { opacity: 1, transform: 'translateY(0)' },
        },
        skeletonPulse: {
          '0%, 100%': { opacity: 0.4 },
          '50%':      { opacity: 0.8 },
        },
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #0a0a0f 0%, #1a0a1f 50%, #0a0a0f 100%)',
      },
      boxShadow: {
        'glow':      '0 0 20px rgba(244, 63, 94, 0.3)',
        'glow-lg':   '0 0 40px rgba(244, 63, 94, 0.4)',
        'card':      '0 4px 24px rgba(0,0,0,0.4)',
        'card-hover':'0 12px 40px rgba(0,0,0,0.6)',
      },
    },
  },
  plugins: [],
}
