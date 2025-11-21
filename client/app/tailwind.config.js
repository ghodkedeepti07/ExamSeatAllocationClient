/* @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx,html}"],
  theme: {
    extend: {
      colors: {
        'secondary': '160 84% 39%'
      },
      boxShadow: {
        'xl': '0 1.5rem 2rem -0.25rem hsla(0, 0%, 0%, 0.03)'
      },
      checkbox: {
        'bg': '#4f46e5'
      },
      sidebar: {
        'width': '256px'
      },
      grid: {
        'gap': '1rem'
      },
      cubicBezier: {
        'val': 'cubic-bezier(0.16, 1, 0.3, 1)'
      }
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: ["light", "dark", "cupcake"],
    base: true,
    styled: true,
    utils: true
  },
};
