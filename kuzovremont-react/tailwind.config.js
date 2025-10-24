// tailwind.config.js
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Основной шрифт
        sans: [
          'GT Eesti Pro Display',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'sans-serif'
        ],
        // SF Pro для специальных элементов
        sf: [
          'SF Pro Display',
          'system-ui',
          'sans-serif'
        ],
        // Gotham Pro как альтернатива
        gotham: [
          'Gotham Pro',
          'system-ui',
          'sans-serif'
        ],
      },
      fontWeight: {
        thin: 100,
        light: 300,
        normal: 400,
        medium: 500,
        bold: 700,
        black: 900,
      },
    },
  },
  plugins: [],
}