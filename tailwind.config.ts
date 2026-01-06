import type { Config } from 'tailwindcss';
import typography from '@tailwindcss/typography';

const config: Config = {
  content: ['./app/**/*.{ts,tsx,mdx}', './components/**/*.{ts,tsx}', './content/**/*.{ts,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        navy: '#0B1C2D',
        accent: '#3AA6FF',
        violet: '#7C3AED',
        surface: '#F7F9FC',
        ink: '#0F172A',
        border: '#E2E8F0'
      },
      boxShadow: {
        soft: '0 10px 30px rgba(15, 23, 42, 0.08)',
        glow: '0 0 0 1px rgba(58, 166, 255, 0.2), 0 10px 30px rgba(58, 166, 255, 0.15)'
      },
      borderRadius: {
        xl: '20px',
        lg: '16px',
        md: '12px'
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: [typography]
};

export default config;
