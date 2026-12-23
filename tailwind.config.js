/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#0A1A33',
        'navy-2': '#0C2340',
        ink: '#101828',
        body: '#475467',
        muted: '#667085',
        canvas: '#F7F8FA',
        hairline: '#E4E7EC',
        accent: '#2563EB',
        'accent-soft': '#93C5FD',
      },
      fontFamily: {
        display: ['Manrope', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(16,24,40,0.04), 0 8px 24px -8px rgba(16,24,40,0.09)',
        lift: '0 4px 8px rgba(16,24,40,0.05), 0 20px 44px -12px rgba(16,24,40,0.16)',
      },
    },
  },
  plugins: [],
};
