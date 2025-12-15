/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        accent: '#111827'
      },
      boxShadow: {
        soft: '0 10px 40px rgba(0,0,0,0.08)'
      },
      fontFamily: {
        display: ['Sora', 'sans-serif'],
        body: ['Sora', 'sans-serif']
      }
    }
  },
  plugins: []
};
