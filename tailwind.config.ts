import type { Config } from 'tailwindcss'

const config: Config = {
  future: {
    hoverOnlyWhenSupported: true,
  },
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: '#000000',
          surface: '#0a0a0a',
          elevated: '#141414',
          input: '#1a1a1a',
        },
        ink: {
          DEFAULT: '#ebebeb',
          muted: '#888888',
          subtle: '#555555',
          dim: '#333333',
        },
        red: {
          DEFAULT: '#e1261c',
          dark: '#a41b14',
          deep: '#7a1410',
          soft: 'rgba(225, 38, 28, 0.15)',
          glow: 'rgba(225, 38, 28, 0.55)',
        },
        line: {
          DEFAULT: 'rgba(255, 255, 255, 0.08)',
          strong: 'rgba(255, 255, 255, 0.15)',
          accent: 'rgba(225, 38, 28, 0.3)',
        },
      },
      fontFamily: {
        sans: ['var(--font-geist)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        mono: ['var(--font-geist-mono)', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        'display-xl': ['clamp(44px, 8vw, 132px)', { lineHeight: '0.95', letterSpacing: '-0.045em' }],
        'display-lg': ['clamp(32px, 5vw, 84px)', { lineHeight: '1.02', letterSpacing: '-0.035em' }],
        'display-md': ['clamp(26px, 4vw, 56px)', { lineHeight: '1.08', letterSpacing: '-0.03em' }],
      },
      animation: {
        'bar-fill': 'barFill 2s cubic-bezier(0.4, 0, 0.2, 1) 0.3s forwards',
        'blink': 'blink 1.2s ease-in-out infinite',
        'fade-in': 'fadeIn 0.8s ease forwards',
        'rise': 'rise 1s cubic-bezier(0.2, 0.8, 0.2, 1) forwards',
        'scroll-nudge': 'scrollNudge 1.8s ease-in-out infinite',
        'cta-in': 'ctaIn 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) 2.4s forwards',
        'spin-slow': 'spin 16s linear infinite',
      },
      keyframes: {
        barFill: {
          to: { transform: 'scaleX(1)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.2' },
        },
        fadeIn: {
          to: { opacity: '1' },
        },
        rise: {
          to: { transform: 'translateY(0)' },
        },
        scrollNudge: {
          '0%, 100%': { transform: 'rotate(45deg) translate(0, 0)', opacity: '1' },
          '50%': { transform: 'rotate(45deg) translate(3px, 3px)', opacity: '0.4' },
        },
        ctaIn: {
          to: { transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
