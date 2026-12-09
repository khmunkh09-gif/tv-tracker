/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-dark': 'var(--app-bg)',
        'surface-dark': 'var(--app-surface)',
        'charcoal': 'var(--app-charcoal)',
        'elevated': 'var(--app-elevated)',
        'border-dark': 'var(--app-border)',
        'accent-rose': '#f43f5e',
        'accent': '#f43f5e',
        'accentSoft': '#fda4af',
        'obsidian': 'var(--app-bg)',
      },
      backgroundImage: {
        'linear-to-r': 'linear-gradient(to right, var(--tw-gradient-stops))',
        'linear-to-t': 'linear-gradient(to top, var(--tw-gradient-stops))',
        'linear-to-br': 'linear-gradient(to bottom right, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}