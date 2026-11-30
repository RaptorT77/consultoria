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
          navy: '#051934',       // Exact audited dark navy from xosol.com
          orange: '#F36F21',     // Exact audited brand orange from xosol.com
          steel: '#1F4E79',      // Supporting industrial steel blue
          smoke: '#F2F5F8',      // Exact audited alternate block background from xosol.com
          slate: '#5A6472',      // Secondary text color
          dark: '#3B3735',       // Body text color from xosol.com
          white: '#FFFFFF',
        }
      },
      fontFamily: {
        sans: ['"Work Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Work Sans"', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        'xosol': '1170px',       // Exact container max-width from xosol.com
      }
    },
  },
  plugins: [],
}
