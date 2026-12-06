/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['"Playfair Display"', 'serif'],
        display: ['Cinzel', 'serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        /* Brand palette */
        burgundy: '#683A46',
        rose: '#C5757C',
        raspberry: '#A1525F',
        blush: '#F9AAAD',
        plum: '#462037',
        midnight: '#140E1C',

        noir: {
          DEFAULT: '#140E1C',
          pure: '#0D0912',
          base: '#140E1C',
          surface: '#1B1324',
          card: '#201729',
          hover: '#2A1D33',
          elevated: '#33243D',
          border: 'rgba(249, 170, 173, 0.12)',
        },
        wine: {
          deep: '#2A1522',
          dark: '#462037',
          DEFAULT: '#683A46',
          medium: '#7D4655',
          light: '#A1525F',
          ruby: '#C5757C',
          vibrant: '#F9AAAD',
          glow: 'rgba(197, 117, 124, 0.22)',
        },
        champagne: {
          muted: '#A89AA3',
          light: '#D4C7CD',
          white: '#F8F2F4',
        },
      },
      boxShadow: {
        'wine-sm': '0 2px 12px rgba(104, 58, 70, 0.28)',
        'wine-md': '0 10px 35px rgba(104, 58, 70, 0.35)',
        'wine-lg': '0 20px 60px rgba(197, 117, 124, 0.28)',
        'wine-glow': '0 0 45px rgba(249, 170, 173, 0.20)',
        'card-3d': '0 25px 60px -15px rgba(0, 0, 0, 0.75), 0 0 35px rgba(104, 58, 70, 0.20)',
      }
    },
  },
  plugins: [],
}
