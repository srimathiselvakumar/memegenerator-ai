/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: "#0a0a0a",
        neonPurple: "#b145ff",
        neonBlue: "#2de1ff",
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px #b145ff, 0 0 10px #b145ff' },
          '100%': { boxShadow: '0 0 20px #2de1ff, 0 0 30px #2de1ff' },
        }
      }
    },
  },
  plugins: [],
}
