/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    screens: {
      'xs': '320px',   // Extra small devices (iPhone SE, etc.)
      'sm': '375px',   // Small devices (iPhone 12/13 mini, etc.)
      'md': '390px',   // Medium devices (iPhone 12/13/14 Pro, etc.)
      'lg': '414px',   // Large devices (iPhone Plus, etc.)
      'xl': '428px',   // Extra large devices (iPhone Pro Max, etc.)
      'tablet': '640px', // Tablets and up
      'desktop': '1024px', // Desktop and up
    },
    extend: {
      colors: {
        pilates: {
          primary: '#597C8E', // Color principal
          dark: '#2F4156',    // Color principal oscuro
          light: '#C6D8E4',   // Color principal claro
          secondary: '#C8CAED', // Secundario
          white: '#FFFFFF',
          background: '#F3EEEB', // Off-white background
        }
      },
      spacing: {
        'safe-top': 'env(safe-area-inset-top)',
        'safe-bottom': 'env(safe-area-inset-bottom)',
        'safe-left': 'env(safe-area-inset-left)',
        'safe-right': 'env(safe-area-inset-right)',
      },
      animation: {
        'slide-up': 'slideUp 0.3s ease-out forwards',
        'slide-down': 'slideDown 0.3s ease-in forwards',
        'fade-in': 'fadeIn 0.2s ease-out forwards',
        'scale-out': 'scaleOut 0.2s ease-in forwards',
        'slide-in-left': 'slideInLeft 0.3s ease-out forwards',
        'spin-slow': 'spin 3s linear infinite',
      },
      keyframes: {
        slideInLeft: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(0)', opacity: '1' },
          '100%': { transform: 'translateY(100%)', opacity: '0' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleOut: {
          '0%': { opacity: '1', transform: 'scale(1)' },
          '100%': { opacity: '0', transform: 'scale(0.95)' },
        }
      }

    },
  },
  plugins: [],
}
