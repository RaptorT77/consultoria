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
          orange: '#FE3800',        // Exact audited Industrial Orange from hcaa.com.mx
          'orange-hover': '#D93000', // Hover state from hcaa.com.mx
          navy: '#000000',          // Pure Black (--bg-dark) from hcaa.com.mx
          dark: '#111111',          // Primary body/heading dark text (--text-dark) from hcaa.com.mx
          slate: '#666666',         // Muted secondary text (--text-muted) from hcaa.com.mx
          border: '#E5E5E5',        // Light border (--border-light) from hcaa.com.mx
          'border-dark': '#333333', // Dark border (--border-dark) from hcaa.com.mx
          steel: '#111111',         // Supporting tech dark
          smoke: '#F8FAFC',         // Off-white surface
          white: '#FFFFFF',         // Pure White (--bg-light) from hcaa.com.mx
        }
      },
      fontFamily: {
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        'hcaa': '1200px',          // Exact container max-width from hcaa.com.mx
        'xosol': '1200px',
      }
    },
  },
  plugins: [],
}
