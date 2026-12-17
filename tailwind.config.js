/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: { extend: { colors: { ink: '#090909', gold: '#c8a96b' }, fontFamily: { display: ['Georgia', 'serif'] } } },
  plugins: [],
}
