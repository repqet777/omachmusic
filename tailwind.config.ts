import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        mono: ['ui-monospace', 'monospace'],
      },
      colors: {
        omach: {
          black: '#0a0a0a',
          panel: '#111111',
          border: '#1f1f1f',
          muted: '#6b6b6b',
          accent: '#e8e8e8',
        },
      },
    },
  },
  plugins: [],
};

export default config;
