/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          primary: '#FF6B35',
          secondary: '#F7931E',
          accent: '#FDC500',
          dark: '#2D3142',
          light: '#F4F4F9'
        }
      },
    },
    plugins: [],
  }