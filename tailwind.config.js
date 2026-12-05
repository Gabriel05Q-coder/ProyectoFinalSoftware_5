/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ola: {
          bg: '#FDFBD4',
          'bg-soft': '#F7F4C8',
          beige: '#F3F0D9',
          card: '#FFFFFF',
          primary: '#527B45',
          'primary-dark': '#254C32',
          'primary-light': '#6E9E5F',
          soft: '#A8BE83',
          'soft-light': '#D6E5BE',
          border: '#E3DFBA',
          accent: '#E69526',
          'accent-light': '#FFF5DB',
          alert: '#DC3545',
          'alert-bg': '#FDE8E9'
        }
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(37, 76, 50, 0.07)',
        'card': '0 6px 18px rgba(37, 76, 50, 0.08)',
        'modal': '0 20px 40px rgba(25, 45, 30, 0.25)',
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      }
    },
  },
  plugins: [],
}
