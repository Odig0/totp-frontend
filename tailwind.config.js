/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0078D4',
        secondary: '#005A9E',
        accent: '#50E6FF',
        'bg-light': '#E6F2FF',
      },
    },
  },
  plugins: [],
}
