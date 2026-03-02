/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        syne: ['Syne', 'sans-serif'],
      },
      colors: {
        accent:  '#00F5D4',
        accent2: '#7B61FF',
        accent3: '#FF6B6B',
        accent4: '#F59E0B',
        dark:    '#050A14',
        card:    '#0D1627',
        card2:   '#111827',
        border:  '#1E293B',
      },
      animation: {
        'spin-slow': 'spin 5s linear infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
