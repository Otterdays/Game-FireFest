/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'game-primary': '#0066CC',
        'game-secondary': '#90EE90',
        'game-accent': '#FF6B35',
      },
    },
  },
  plugins: [],
};
