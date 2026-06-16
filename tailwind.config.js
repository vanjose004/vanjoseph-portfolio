/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-dark': '#0A0A0A',
        'bg-card': '#111111',
        'border-subtle': '#222222',
        'accent': '#E65C00',
        'accent-glow': '#FF7A2F',
        'text-primary': '#FFFFFF',
        'text-secondary': '#9CA3AF',
        'success': '#10B981',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
