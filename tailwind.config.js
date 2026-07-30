/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { ocean: '#0E7F9D', aqua: '#009797', ink: '#12333e' },
      fontFamily: { sans: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'] },
      boxShadow: { float: '0 18px 45px -20px rgba(14, 127, 157, 0.32)' }
    }
  },
  plugins: []
}
