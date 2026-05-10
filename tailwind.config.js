/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#3b82f6',
        background: '#ffffff',
        surfaceSecondary: '#f1f5f9',
        textPrimary: '#000000',
        textSecondary: '#64748b',
        border: '#e2e8f0',
      }
    },
  },
  plugins: [],
}
