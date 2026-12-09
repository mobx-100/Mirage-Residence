import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        porcelain: {
          50: '#F8FAFD',
          100: '#F2F6FA',
          200: '#E8EEF5',
          300: '#D8E3EE',
        },
        navy: {
          950: '#070E18',
          900: '#0C1625',
          800: '#152336',
          700: '#22354D',
        },
        azure: {
          300: '#8EC1EA',
          400: '#5C98CC',
          500: '#2E6495',
          600: '#1F4B73',
        },
        coolgrey: {
          200: '#D7E0EA',
          300: '#BAC7D6',
          400: '#7B8CA1',
          500: '#566579',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        editorial: '0.22em',
        widest: '0.32em',
      },
    },
  },
  plugins: [],
};

export default config;
