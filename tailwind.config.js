/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#6C63FF',
          dark: '#5A52D5',
          light: '#8B85FF',
        },
        secondary: {
          DEFAULT: '#FF6584',
          dark: '#E5576F',
          light: '#FF8BA3',
        },
        dark: {
          DEFAULT: '#1A1A2E',
          light: '#16213E',
        },
        success: '#4CAF50',
        warning: '#FFC107',
        danger: '#F44336',
      },
    },
  },
  plugins: [],
}
