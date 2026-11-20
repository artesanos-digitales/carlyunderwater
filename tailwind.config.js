/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        // Rounded, bubbly display — matches Carly's IG titles
        display: ['Fredoka', 'system-ui', 'sans-serif'],
        // Warm humanist body
        sans: ['Nunito', 'system-ui', 'sans-serif'],
        // Handwritten accents / kickers
        script: ['Caveat', 'cursive'],
      },
      colors: {
        // Soft sea blue sampled from the watercolor artwork (dominant)
        carly: {
          50: '#eef6f8',
          100: '#d9edf1',
          200: '#b7dde4',
          300: '#8ecad6',
          400: '#63b0c0',
          500: '#3a8498', // dominant
          600: '#2f6b7d',
          700: '#285765',
          navy: '#1f3a44', // deep contrast / footer
        },
        foam: '#eef5f3', // watery paper — light page base
        sand: '#f6ead3', // warm cream section base
        // Salmon / coral-pink accent (shells + starfish)
        coral: {
          DEFAULT: '#ef8a84',
          soft: '#f9d6cf',
          deep: '#e16a79',
        },
        // Extra watercolor motif tints (decorations + small accents)
        shell: '#8690d4', // periwinkle conch
        mint: '#b9e0cd',
        sun: '#f2d58a',
        pink: '#e8669a',
        ink: '#2b4a54', // primary text (deep slate-teal)
      },
      boxShadow: {
        sticker: '0 10px 30px -12px rgba(58, 132, 152, 0.35)',
        'sticker-lg': '0 24px 60px -20px rgba(58, 132, 152, 0.4)',
        glow: '0 0 0 4px rgba(58, 132, 152, 0.14)',
      },
      borderRadius: {
        blob: '2rem',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'rise-slow': 'rise 14s linear infinite',
        sway: 'sway 8s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-16px)' },
        },
        sway: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
      },
    },
  },
  plugins: [],
}
