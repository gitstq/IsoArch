/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        iso: {
          bg: 'var(--iso-bg)',
          surface: 'var(--iso-surface)',
          border: 'var(--iso-border)',
          text: 'var(--iso-text)',
          muted: 'var(--iso-muted)',
          accent: 'var(--iso-accent)',
          'accent-hover': 'var(--iso-accent-hover)',
        },
      },
    },
  },
  plugins: [],
};
