import withMT from "@material-tailwind/react/utils/withMT";
/** @type {import('tailwindcss').Config} */
export default withMT({
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@material-tailwind/react/components/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@material-tailwind/react/theme/components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Luxury Italian Barbershop Palette
        'luxury-black': '#0E0E0E',
        'luxury-graphite': '#121212',
        'luxury-emerald': '#0F3D2E',
        'luxury-emerald-light': '#124734',
        'luxury-gold': '#C9A24D',
        'luxury-leather': '#3A2F2F',
        'luxury-white': '#EDEDED',
        // Legacy names for backward compatibility
        'barber-gold': '#C9A24D',
        'barber-olive': '#124734',
        'barber-dark': '#0E0E0E',
        'barber-light': '#EDEDED',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Cinzel', 'Playfair Display', 'Cormorant', 'serif'],
        heading: ['Cinzel', 'Playfair Display', 'Cormorant', 'serif'],
      },
      letterSpacing: {
        'luxury': '0.15em',
        'luxury-wide': '0.2em',
      },
      borderRadius: {
        'luxury': '6px',
      },
      screens: {
        'xs': '475px',
      },
    },
  },
  plugins: [],
})
