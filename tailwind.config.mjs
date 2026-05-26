/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        bordo: {
          DEFAULT: '#7A1F2B',
          dark: '#5A1620',
          light: '#A23341',
        },
        ink: '#0B0B0B',
        cream: '#FAF8F5',
      },
      fontFamily: {
        sans: ['Onest', 'system-ui', 'sans-serif'],
        display: ['Unbounded', 'Onest', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
