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
        'bg-card': '#0D1A0D',
        'border-subtle': '#1A2A1A',
        'accent': '#4A7C59',
        'accent-hover': '#6B8F3E',
        'accent-highlight': '#8DB33A',
        'accent-subtle': '#4A5C2A',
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
