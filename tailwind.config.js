/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        script: ['"Great Vibes"', 'cursive'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      colors: {
        ivory: '#fbf7f1',
        rose: {
          50: '#fdf6f3',
          100: '#fbe9e2',
          200: '#f5cdbe',
          300: '#eaa48b',
          400: '#d77a5b',
          500: '#b85a3d',
          600: '#8e4530',
        },
        gold: {
          400: '#c9a86a',
          500: '#b08d4c',
          600: '#8c6d36',
        },
        ink: '#2a221f',
      },
      backgroundImage: {
        'soft-radial':
          'radial-gradient(circle at 20% 10%, #fbe9e2 0%, transparent 60%), radial-gradient(circle at 80% 80%, #f5cdbe 0%, transparent 55%), linear-gradient(180deg, #fbf7f1 0%, #f7ede4 100%)',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
        shimmer: 'shimmer 2.4s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};
