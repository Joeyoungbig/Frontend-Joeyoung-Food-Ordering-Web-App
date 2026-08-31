/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-gold': '#D99100',
        'brand-gold-light': '#F5B21A',
        'brand-brown': '#2B1206',
        'brand-black': '#0A0A0A',
        'brand-cream': '#FFF8E8',
        'brand-bg': '#F8F7F4',
        'brand-gray': '#6B7280',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      keyframes: {
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.92)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0) rotate(-2deg)' },
          '50%': { transform: 'translateY(-9px) rotate(2deg)' },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.7s ease-out both',
        'fade-in': 'fade-in 1s ease-out both',
        'scale-in': 'scale-in 0.8s ease-out both',
        float: 'float 5s ease-in-out infinite',
        'float-slow': 'float-slow 7s ease-in-out infinite',
      },
      boxShadow: {
        'hero': '0 25px 60px -12px rgba(43, 18, 6, 0.35)',
        'hero-gold': '0 20px 45px -12px rgba(217, 145, 0, 0.45)',
        'card-float': '0 18px 40px -10px rgba(43, 18, 6, 0.3)',
      },
    },
  },
  plugins: [],
}
