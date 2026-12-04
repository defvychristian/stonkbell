/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0a0f0a',
        panel: '#101710',
        panel2: '#161f16',
        line: '#243024',
        neon: '#a6ff00',
        neonDim: '#7cc400',
        gold: '#ffd60a',
        muted: '#9db09d',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['Archivo', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
