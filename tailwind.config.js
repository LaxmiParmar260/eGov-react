/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#f26522',
        'primary-dark': '#d4541a',
        'blue-dark': '#0d3b6e',
        'blue-mid': '#1a5276',
        'blue-light': '#2e86c1',
        'brand-blue': '#0e165d',
        'sky-blue': '#1577bd',
        teal: '#4bb5c3',
        'bg-light': '#f8fafc',
      },
      fontFamily: {
        sans: ['"DM Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
