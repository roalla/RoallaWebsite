const { homeContent } = require('./tailwind.content')

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: homeContent,
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: 'var(--roalla-color-brand)',
          light: '#33c3d1',
          dark: 'var(--roalla-color-brand-mid)',
          lighter: 'rgba(0, 180, 197, 0.1)',
          soft: 'rgba(0, 180, 197, 0.25)',
          glow: 'rgba(0, 180, 197, 0.45)',
          darker: 'var(--roalla-color-brand-deep)',
        },
        'brand-gold': {
          DEFAULT: 'var(--roalla-color-accent)',
          light: '#f7d045',
          dark: '#d4a80f',
        },
        'brand-muted': '#64748b',
        surface: {
          DEFAULT: '#ffffff',
          elevated: '#f8fafc',
          card: '#ffffff',
          muted: '#f1f5f9',
        },
        ink: {
          DEFAULT: '#0f172a',
          secondary: '#475569',
          muted: '#64748b',
          600: '#2a3566',
          700: '#1c2650',
          800: '#121a36',
          900: '#0a1024',
          950: '#050816',
        },
        brand: {
          50: '#e6f8fa',
          100: '#c2eef3',
          300: '#5fd3df',
          400: '#26c3d2',
          500: '#00b4c5',
          600: '#008f9c',
          700: '#007a87',
          800: '#005f6c',
        },
        gold: {
          300: '#f9dc6b',
          400: '#f7d045',
          500: '#f5c518',
          600: '#d4a80f',
          700: '#8a6d00',
        },
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        'pulse-ring': {
          '0%': { boxShadow: '0 0 0 0 rgb(0 180 197 / 0.5)' },
          '100%': { boxShadow: '0 0 0 12px rgb(0 180 197 / 0)' },
        },
        'panel-in': {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'none' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        marquee: 'marquee 40s linear infinite',
        'pulse-ring': 'pulse-ring 2.4s ease-out infinite',
        'panel-in': 'panel-in 0.18s ease-out both',
      },
      fontFamily: {
        sans: ['var(--roalla-font-body)'],
        serif: ['var(--roalla-font-display)'],
        display: ['var(--roalla-font-display)'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      boxShadow: {
        card: '0 1px 3px 0 rgb(15 23 42 / 0.06), 0 1px 2px -1px rgb(15 23 42 / 0.06)',
        'card-hover':
          '0 14px 36px -8px rgb(0 180 197 / 0.28), 0 8px 16px -6px rgb(15 23 42 / 0.12), 0 0 0 1px rgb(0 180 197 / 0.12)',
      },
    },
  },
  plugins: [],
}
