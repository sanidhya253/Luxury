/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F7F3EE',
        sand: '#EAE0D5',
        champagne: '#B49A75',
        'champagne-light': '#C9B491',
        'champagne-dark': '#8E764F',
        ink: '#24211F',
        'ink-soft': '#3A3531',
        muted: '#85776C',
        'muted-light': '#A89A8E',
        charcoal: '#1A1816',
        'charcoal-soft': '#2A2724',
      },
      fontFamily: {
        // Editorial serif for headlines
        cormorant: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        // Expressive display serif for selected headings
        playfair: ['"Playfair Display"', 'Georgia', 'serif'],
        // Clean sans for body
        manrope: ['Manrope', 'system-ui', 'sans-serif'],
        dmsans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        'editorial': '0.18em',
        'wide-luxe': '0.32em',
        'ultra-wide': '0.45em',
      },
      fontSize: {
        'hero': ['clamp(2.75rem, 9vw, 8.5rem)', { lineHeight: '0.95', letterSpacing: '-0.01em' }],
        'display': ['clamp(2.25rem, 6vw, 5.5rem)', { lineHeight: '1.02', letterSpacing: '-0.005em' }],
        'editorial': ['clamp(1.75rem, 4vw, 3.5rem)', { lineHeight: '1.1' }],
      },
      animation: {
        'fade-in': 'fadeIn 1.2s ease-out forwards',
        'shimmer': 'shimmer 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
