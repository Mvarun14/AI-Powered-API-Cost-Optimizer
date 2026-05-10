/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0a0a0a',
        paper: '#fafaf7',
        vellum: '#f4f1ea',
        rule: '#e8e3d8',
        accent: {
          DEFAULT: '#ff5b1f',
          deep: '#d63e0a',
        },
        moss: '#2d4a32',
        plum: '#1a1626',
        gold: '#c9a961',
        soft: '#6b6657',
        whisper: '#b8b3a4',
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        sans: ['Geist', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'rise': 'rise 1s cubic-bezier(0.16, 1, 0.3, 1) both',
        'wipe': 'wipe 1.2s cubic-bezier(0.77, 0, 0.175, 1) both',
        'blink': 'blink 1.1s step-end infinite',
        'marquee': 'marquee 40s linear infinite',
        'pulse-ring': 'pulseRing 2s infinite',
        'page-in': 'pageIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) both',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        rise: {
          from: { opacity: '0', transform: 'translateY(28px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        wipe: {
          from: { clipPath: 'inset(0 100% 0 0)' },
          to: { clipPath: 'inset(0 0 0 0)' },
        },
        blink: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        pulseRing: {
          '0%': { boxShadow: '0 0 0 0 rgba(255,91,31,0.7)' },
          '70%': { boxShadow: '0 0 0 12px rgba(255,91,31,0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(255,91,31,0)' },
        },
        pageIn: {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
      },
      boxShadow: {
        'brutal': '8px 8px 0 #0a0a0a',
        'brutal-accent': '8px 8px 0 #ff5b1f',
        'brutal-sm': '4px 4px 0 #0a0a0a',
      },
      backgroundImage: {
        'mesh': 'radial-gradient(at 20% 0%, rgba(255,91,31,0.18) 0px, transparent 50%), radial-gradient(at 80% 0%, rgba(45,74,50,0.12) 0px, transparent 50%), radial-gradient(at 0% 50%, rgba(201,169,97,0.10) 0px, transparent 50%), radial-gradient(at 80% 100%, rgba(255,91,31,0.08) 0px, transparent 50%)',
      },
    },
  },
  plugins: [],
}
