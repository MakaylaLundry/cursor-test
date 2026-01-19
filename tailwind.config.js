/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'pink-muted': '#F5D7D7',
        'pink-accent': '#E8C4C4',
        'pink-hover': '#D4A5A5',
        'charcoal': '#2C2C2C',
        'slate-muted': '#8B8B9E',
        'lavender-gray': '#A5A5B8',
        'warm-white': '#FAFAF9',
        'rose-accent': '#E8B4B4',
      },
      fontFamily: {
        'sans': ['Inter', 'Source Sans 3', 'IBM Plex Sans', 'system-ui', 'sans-serif'],
        'serif': ['Georgia', 'serif'],
        'mono': ['Monaco', 'Courier New', 'monospace'],
      },
    },
  },
  plugins: [],
}
