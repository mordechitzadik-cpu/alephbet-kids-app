/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        // טקסט כללי
        sans: ['"Noto Sans Hebrew"', "ui-sans-serif", "system-ui", "Arial"],
        // כותרות/טקסטים בולטים
        display: ['"Fredoka"', '"Noto Sans Hebrew"', "ui-sans-serif", "system-ui", "Arial"]
      },
      boxShadow: {
        soft: "0 6px 24px rgba(0,0,0,0.08)",
        pop: "0 10px 30px rgba(0,0,0,0.15)"
      },
      keyframes: {
        pop: { '0%': { transform: 'scale(0.95)' }, '100%': { transform: 'scale(1)' } },
        wiggle: { '0%,100%': { transform: 'rotate(-2deg)' }, '50%': { transform: 'rotate(2deg)' } }
      },
      animation: {
        pop: 'pop .15s ease-out',
        wiggle: 'wiggle .7s ease-in-out infinite'
      }
    }
  },
  plugins: []
}
