import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#00696f',
        'primary-container': '#0ea5ae',
        'on-primary': '#ffffff',
        'on-primary-container': '#003437',
        'inverse-primary': '#5ed8e1',
        'primary-fixed': '#7df4fe',
        'primary-fixed-dim': '#5ed8e1',
        'on-primary-fixed': '#002022',
        'on-primary-fixed-variant': '#004f54',

        secondary: '#4953bc',
        'secondary-container': '#8792fe',
        'on-secondary': '#ffffff',
        'on-secondary-container': '#17228f',
        'secondary-fixed': '#e0e0ff',
        'secondary-fixed-dim': '#bdc2ff',
        'on-secondary-fixed': '#000767',
        'on-secondary-fixed-variant': '#2f3aa3',

        tertiary: '#a43073',
        'tertiary-container': '#e868ac',
        'on-tertiary': '#ffffff',
        'on-tertiary-container': '#5e003d',
        'tertiary-fixed': '#ffd8e7',
        'tertiary-fixed-dim': '#ffafd3',
        'on-tertiary-fixed': '#3d0026',
        'on-tertiary-fixed-variant': '#85145a',

        error: '#ba1a1a',
        'error-container': '#ffdad6',
        'on-error': '#ffffff',
        'on-error-container': '#93000a',

        surface: '#f5fafa',
        'surface-dim': '#d6dbdb',
        'surface-bright': '#f5fafa',
        'surface-container-lowest': '#ffffff',
        'surface-container-low': '#eff5f5',
        'surface-container': '#eaefef',
        'surface-container-high': '#e4e9e9',
        'surface-container-highest': '#dee3e4',
        'surface-variant': '#dee3e4',
        'surface-tint': '#00696f',
        'on-surface': '#171d1d',
        'on-surface-variant': '#3d494a',
        'inverse-surface': '#2c3132',
        'inverse-on-surface': '#ecf2f2',

        background: '#F5F3EF',
        'on-background': '#171d1d',

        outline: '#6d797a',
        'outline-variant': '#bcc9ca',

        'brand-dark': '#1A1918',
      },
      fontFamily: {
        'h1-editorial': ['Newsreader', 'Georgia', 'serif'],
        'h2-bold': ['Manrope', 'sans-serif'],
        'h3-bold': ['Manrope', 'sans-serif'],
        'body-main': ['Manrope', 'sans-serif'],
        'pill-callout': ['Manrope', 'sans-serif'],
        'label-caps': ['Manrope', 'sans-serif'],
        sans: ['Manrope', 'sans-serif'],
      },
      fontSize: {
        'h1-editorial': ['48px', { lineHeight: '1.2', letterSpacing: '-0.02em', fontWeight: '500' }],
        'h2-bold': ['32px', { lineHeight: '1.3', fontWeight: '800' }],
        'h3-bold': ['24px', { lineHeight: '1.4', fontWeight: '700' }],
        'body-main': ['16px', { lineHeight: '1.6', fontWeight: '400' }],
        'pill-callout': ['14px', { lineHeight: '1', letterSpacing: '0.02em', fontWeight: '600' }],
        'label-caps': ['12px', { lineHeight: '1', letterSpacing: '0.05em', fontWeight: '700' }],
      },
      spacing: {
        'sidebar-width': '260px',
        'container-padding': '32px',
        gutter: '24px',
        'card-gap': '24px',
        unit: '8px',
        'topbar-height': '72px',
      },
      borderRadius: {
        DEFAULT: '0.5rem',
        sm: '0.25rem',
        md: '0.75rem',
        lg: '1rem',
        xl: '1.5rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
        full: '9999px',
      },
      boxShadow: {
        card: '0px 4px 20px rgba(0,0,0,0.04)',
        'card-hover': '0px 8px 30px rgba(0,0,0,0.08)',
        'card-subtle': '0_2px_10px_rgba(0,0,0,0.02)',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        shimmer: 'shimmer 2s infinite linear',
      },
    },
  },
  plugins: [],
}

export default config
