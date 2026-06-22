/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        gold: {
          400: '#FDE047',
          500: '#EAB308',
          600: '#CA8A04',
          accent: '#D4AF37', // Classic gold
        }
      },
      backgroundImage: {
        'cinematic-gradient': 'linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.8) 60%, rgba(0,0,0,1) 100%)',
      }
    },
  },
  plugins: [],
}
