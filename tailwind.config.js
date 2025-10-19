/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        'custom-gradient': 'radial-gradient(circle at center, rgba(255,255,255,0.15) 0%, transparent 60%), linear-gradient(to right, #061534, #061534)',
      },
    },
    
  },
  plugins: [],
}

