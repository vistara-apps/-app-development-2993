/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(200 10% 95%)',
        text: 'hsl(200 10% 20%)',
        muted: 'hsl(200 10% 50%)',
        accent: 'hsl(46 90% 50%)',
        primary: 'hsl(146 60% 40%)',
        surface: 'hsl(200 10% 100%)',
      },
      borderRadius: {
        'lg': '12px',
        'md': '8px',
        'sm': '4px',
        'xl': '16px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 2px 6px hsla(0, 0%, 0%, 0.08)',
        'modal': '0 8px 24px hsla(0, 0%, 0%, 0.12)',
      }
    },
  },
  plugins: [],
}