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
        // Elegant Italian Barbershop Palette (White Background)
        'luxury-black': '#1A1A1A', // Deep black for text and accents
        'luxury-graphite': '#2C2C2C', // Dark grey for cards and sections
        'luxury-emerald': '#2C5530', // Italian dark green
        'luxury-emerald-light': '#3D6B42', // Lighter Italian green
        'luxury-gold': '#D4AF37', // Elegant Italian gold
        'luxury-leather': '#3E2723', // Rich brown leather
        'luxury-white': '#FFFFFF', // Pure white background
        'luxury-cream': '#F5F5DC', // Cream for subtle accents
        'luxury-ivory': '#FFFEF7', // Ivory for soft backgrounds
        // Legacy names for backward compatibility
        'barber-gold': '#D4AF37',
        'barber-olive': '#2C5530',
        'barber-dark': '#1A1A1A',
        'barber-light': '#FFFFFF',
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
