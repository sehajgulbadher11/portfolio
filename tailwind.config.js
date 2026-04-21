/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['Space Grotesk', 'monospace'],
      },
      colors: {
        background: '#050505',
        'neon-cyan': '#00f0ff',
        'neon-blue': '#003cff',
        'neon-magenta': '#ff003c',
        glass: 'rgba(255, 255, 255, 0.05)',
      },
      backgroundImage: {
        'glass-gradient': 'linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.02))',
      }
    },
  },
  plugins: [],
}
