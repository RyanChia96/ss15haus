/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Cool concrete neutrals + one signal-orange accent. No cream, no brass.
        paper: { DEFAULT: '#F4F5F3', 2: '#EBEDEA' },
        ink: { DEFAULT: '#16181B', soft: '#2A2E33' },
        muted: '#5B6168',
        accent: { DEFAULT: '#C2410C', hover: '#9A3412', bright: '#FB923C', tint: '#FBEDE6' },
        graphite: { DEFAULT: '#1C2024', 2: '#252A30', text: '#E6E8EA', muted: '#A3A9B0' },
        line: { DEFAULT: 'rgba(22, 24, 27, 0.12)', strong: 'rgba(22, 24, 27, 0.22)', dark: 'rgba(230, 232, 234, 0.14)' },
        wa: '#25D366',
      },
      fontFamily: {
        sans: ['"Inter Variable"', 'system-ui', 'sans-serif'],
        display: ['"Inter Variable"', 'system-ui', 'sans-serif'],
      },
      maxWidth: { wrap: '1200px', prose: '68ch' },
      spacing: { gutter: 'clamp(20px, 5vw, 64px)' },
      borderRadius: { card: '12px' },
    },
  },
  plugins: [],
};
