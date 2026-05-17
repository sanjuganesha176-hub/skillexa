module.exports = {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx,html}'
  ],
  theme: {
    extend: {
      colors: {
        primary: '#6D28D9',
        accent: '#06B6D4',
        surface: '#0b1221',
        surface2: '#111827'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui']
      },
      boxShadow: {
        glow: '0 20px 60px rgba(99,102,241,0.15)'
      }
    }
  },
  plugins: []
}
