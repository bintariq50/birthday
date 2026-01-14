/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'Inter', 'sans-serif'],
      },
      colors: {
        brand: {
          dark: '#4a0e1c', // Rich Burgundy / Deep Romantic Red
          light: '#ffe6ea', // Soft Pink / Blush
          accent: '#ffb7c5', // Cherry Blossom Pink
          gold: '#ffd700', // Gold
        }
      },
      animation: {
        'fade-in': 'fadeIn 1s ease-in-out',
        'pulse-slow': 'pulse 3s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        }
      }
    },
  },
  plugins: [],
}
