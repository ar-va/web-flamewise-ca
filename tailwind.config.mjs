/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      fontFamily: {
        // Fifty Fifty for big, elegant editorial headers
        display: ['"Fifty Fifty"', 'serif'],
        // Montserrat for structural, architectural elements
        montserrat: ['Montserrat', 'sans-serif'],
        // Lato for highly readable body paragraphs and form inputs
        sans: ['Lato', 'sans-serif'], 
      },
    },
  },
  plugins: [],
}