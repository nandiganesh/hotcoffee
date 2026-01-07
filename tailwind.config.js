/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0b0908',
        'ink-soft': '#151211',
        cream: '#f5eee6',
        'cream-soft': '#e6d9c8',
        coffee: {
          50: '#f9f4f0',
          100: '#f0e4d9',
          200: '#ddc2a4',
          300: '#c29b6a',
          400: '#a6743d',
          500: '#8b5a2b',
          600: '#6e4521',
          700: '#54331a',
          800: '#3a2211',
          900: '#24140a',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 24px 80px rgba(0, 0, 0, 0.45)',
        card: '0 18px 50px rgba(0, 0, 0, 0.35)',
      },
      backgroundImage: {
        'hero-texture':
          'radial-gradient(circle at top, rgba(255,255,255,0.12), transparent 55%), radial-gradient(circle at bottom, rgba(0,0,0,0.7), #050302)',
      },
    },
  },
  plugins: [],
};
