/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#0B2545',
          steel: '#1F4E79',
          orange: '#E8721C',
          smoke: '#F4F6F8',
          slate: '#5A6472',
          white: '#FFFFFF',
        }
      },
      fontFamily: {
        sans: ['"Work Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Work Sans"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
