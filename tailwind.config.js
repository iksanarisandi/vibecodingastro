/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Playful color palette
        'vibe-purple': '#8B5CF6',
        'vibe-pink': '#EC4899',
        'vibe-blue': '#3B82F6',
        'vibe-green': '#10B981',
        'vibe-yellow': '#F59E0B',
        'vibe-orange': '#F97316',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
      },
    },
  },
  plugins: [],
}