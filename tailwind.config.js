/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'selector',
  content: [
    "./**/*.{html,js}",
    "./index.html"
  ],
  safelist: ['blur-2xl'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Roboto', 'sans-serif'],
      },
      spacing: {
        '4.5': '1.125rem',
      },
      strokeWidth: {
        '1': '1',
        '1.5': '1.5',
        '2': '2'
      },
      backgroundImage: {
        'view-default': 'linear-gradient(to bottom, #666666, #1a1a1a)',
      },
      boxShadow: {
        notification: '0 0 0 2px rgba(0,0,0, .2)',
        notificationDark: '0 2px 3px -2px rgba(255,255,255, .2)',
        modal: '0 4px 64px rgba(0, 0, 0, 0.24)'
      },
      transitionDuration: {
        '400': '400ms'
      },
      screens: {
        'max-h-740': {'raw': '(max-height: 740px)'},
        'se': {'raw': '(max-height: 699px)'},
        'x': {'raw': '(min-height: 700px) and (max-height: 740px)'}
      },
    },
  },
  plugins: [
    function ({ addUtilities }) {
      addUtilities({
        '.touch-none': {
          'pointer-events': 'none',
          '-webkit-user-select': 'none',
          'user-select': 'none',
          '-webkit-touch-callout': 'none',
          'touch-action': 'manipulation',
        },
      })
    }
  ],
}