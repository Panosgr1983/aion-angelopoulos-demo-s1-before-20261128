/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        "deep": "hsl(188 18% 12%)",
        "deepSoft": "hsl(188 18% 19%)",
        "ink": "hsl(188 18% 12%)",
        "surface": "hsl(188 14% 98%)",
        "mute": "hsl(188 12% 94%)",
        "line": "hsl(188 12% 78%)",
        "accent": "hsl(8 62% 42%)",
        "accentSoft": "hsl(8 50% 68%)",
        "paper": "#FFFFFF"
},
      fontFamily: { display: ['"Sora"', 'Georgia', 'serif'], body: ['Manrope', 'system-ui', 'sans-serif'] },
      boxShadow: { soft: '0 30px 60px -34px rgba(0,0,0,0.45)' },
      keyframes: {
        fadeUp: { '0%': { opacity: '0', transform: 'translateY(20px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
      },
      animation: { fadeUp: 'fadeUp 0.9s cubic-bezier(0.22,1,0.36,1) both' },
    },
  },
  plugins: [],
}
