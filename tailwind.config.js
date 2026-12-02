/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#05070a',
        surface: '#0b0f14',
        'surface-elevated': '#101720',
        border: 'rgba(0, 255, 156, 0.35)',
        'border-bright': 'rgba(0, 255, 156, 0.6)',
        heading: '#f2fff7',
        text: '#eaf5ee',
        muted: '#b4c7bb',
        caption: '#9fb5a8',
        matrix: '#00ff9c',
        cyber: '#00e5ff',
        amber: '#ffb800',
        alert: '#ff3b5c',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      borderRadius: {
        panel: '10px',
        card: '12px',
      },
      boxShadow: {
        'matrix-glow': '0 0 0 1px rgba(0, 255, 156, 0.6), 0 0 24px -4px rgba(0, 255, 156, 0.28)',
        'terminal-glow': '0 0 36px -14px rgba(0, 255, 156, 0.2)',
      },
    },
  },
  plugins: [],
};
