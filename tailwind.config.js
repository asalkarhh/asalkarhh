/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: '#1F3A2E',
        cream: '#F5E9D7',
        gold: '#C8A96B',
        wood: '#6B4F3A',
        beige: '#EFE3D0',
        leaf: '#5E7C61',
        clay: '#B9825B',
        ink: '#18221D',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        marathi: ['Mukta', '"Noto Sans Devanagari"', 'sans-serif'],
      },
      boxShadow: {
        premium: '0 24px 70px rgba(31, 58, 46, 0.14)',
        soft: '0 14px 40px rgba(31, 58, 46, 0.10)',
      },
      backgroundImage: {
        'paper-grain':
          'radial-gradient(circle at 20% 20%, rgba(200,169,107,0.16), transparent 28%), radial-gradient(circle at 80% 0%, rgba(107,79,58,0.12), transparent 30%)',
      },
    },
  },
  plugins: [],
};
