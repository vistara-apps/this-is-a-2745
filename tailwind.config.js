/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(220 70% 45%)',
        accent: 'hsl(180 60% 40%)',
        bg: 'hsl(222 20% 95%)',
        surface: 'hsl(222 20% 100%)',
        'text-primary': 'hsl(220 5% 25%)',
        'text-secondary': 'hsl(220 5% 45%)',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(220, 5%, 15%, 0.1)',
        'dropdown': '0 8px 24px hsla(220, 5%, 15%, 0.2)',
      },
    },
  },
  plugins: [],
}