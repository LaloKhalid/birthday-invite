/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['Quicksand', 'system-ui', 'sans-serif'],
      },
      colors: {
        blush: {
          50:  '#fff0f3',
          100: '#ffd6e0',
          200: '#ffb3c6',
          300: '#ff8fab',
          400: '#ff6b8e',
          500: '#ff4d73',
        },
        gold: {
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#f5d563',
          500: '#d4af37',
          600: '#b8960c',
        },
        petal:     '#FFD1DC',
        cream:     '#FFF8F3',
        champagne: '#F7E7CE',
        lavender:  '#E8E0FF',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        glow:       '0 0 20px rgba(212,175,55,0.4), 0 0 40px rgba(255,182,193,0.3)',
        'glow-lg':  '0 0 40px rgba(212,175,55,0.8), 0 0 80px rgba(255,182,193,0.5)',
        rose:       '0 8px 25px rgba(255,133,161,0.4)',
        'rose-lg':  '0 12px 35px rgba(255,133,161,0.5)',
        card:       '0 8px 32px rgba(255,182,193,0.2)',
        'card-lg':  '0 16px 40px rgba(255,182,193,0.3)',
      },
      animation: {
        shimmer:        'shimmer 3s linear infinite',
        float:          'float 4s ease-in-out infinite',
        twinkle:        'twinkle 2s ease-in-out infinite',
        'pulse-glow':   'pulseGlow 2s ease-in-out infinite',
        'gradient':     'gradientShift 10s ease infinite',
      },
      keyframes: {
        shimmer: {
          '0%':   { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition:  '200% center' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-20px)' },
        },
        twinkle: {
          '0%, 100%': { opacity: '1',   transform: 'scale(1)' },
          '50%':      { opacity: '0.3', transform: 'scale(0.8)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(212,175,55,0.4), 0 0 40px rgba(255,182,193,0.3)' },
          '50%':      { boxShadow: '0 0 40px rgba(212,175,55,0.8), 0 0 80px rgba(255,182,193,0.5)' },
        },
        gradientShift: {
          '0%':   { backgroundPosition: '0% 50%' },
          '50%':  { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
      },
    },
  },
  plugins: [],
}
