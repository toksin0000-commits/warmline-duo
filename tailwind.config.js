/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'gentle-pulse': 'gentle-pulse 4s ease-in-out infinite',
        'slide-up': 'slide-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slide-in-right': 'slide-in-right 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'envelope-appear': 'envelope-appear 2.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) scale(1)' },
          '50%': { transform: 'translateY(-12px) scale(1.02)' },
        },
        'gentle-pulse': {
          '0%, 100%': { opacity: '0.3', transform: 'scale(1)' },
          '50%': { opacity: '0.6', transform: 'scale(1.08)' },
        },
        'slide-up': {
          'from': {
            opacity: '0',
            transform: 'translateY(30px) scale(0.98)',
            filter: 'blur(4px)',
          },
          'to': {
            opacity: '1',
            transform: 'translateY(0) scale(1)',
            filter: 'blur(0)',
          },
        },
        'slide-in-right': {
          'from': {
            opacity: '0',
            transform: 'translateX(50px) rotate(5deg)',
            filter: 'blur(4px)',
          },
          'to': {
            opacity: '1',
            transform: 'translateX(0) rotate(0)',
            filter: 'blur(0)',
          },
        },
        'envelope-appear': {
          '0%': {
            opacity: '0',
            transform: 'translate(200px, -150px) rotate(-15deg) scale(0.2)',
            filter: 'blur(20px)',
          },
          '40%': {
            opacity: '0.8',
            transform: 'translate(-20px, 30px) rotate(8deg) scale(1.1)',
            filter: 'blur(0)',
          },
          '70%': {
            opacity: '1',
            transform: 'translate(10px, -8px) rotate(-3deg) scale(0.98)',
          },
          '100%': {
            opacity: '1',
            transform: 'translate(0, 0) rotate(0) scale(1)',
          },
        },
      },
    },
  },
  plugins: [],
}