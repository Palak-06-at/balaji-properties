import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FAF7F1',
        cream: '#F5EFE4',
        beige: '#EBE1D1',
        sand: '#D8C9B2',
        sage: {
          DEFAULT: '#7C8F76',
          light: '#E9EFE5',
          dark: '#5C6E57',
          deep: '#3F4B3B',
        },
        ink: '#232220',
        graphite: '#3B3A36',
        muted: '#6F6A61',
<<<<<<< HEAD
        brick: '#B0241C',
=======
>>>>>>> b3197578ca2ec384a5a5688467a88b2f0661fc8d
        line: '#E4DACA',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      maxWidth: { shell: '1240px' },
      boxShadow: {
        soft: '0 24px 70px -40px rgba(35,34,32,0.45)',
        card: '0 2px 20px -12px rgba(35,34,32,0.35)',
      },
      transitionTimingFunction: { smooth: 'cubic-bezier(0.22, 1, 0.36, 1)' },
      keyframes: {
        fadeUp: { '0%': { opacity: '0', transform: 'translateY(12px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: { '0%': { transform: 'translateY(24px)', opacity: '0' }, '100%': { transform: 'translateY(0)', opacity: '1' } },
        slideIn: { '0%': { transform: 'translateX(28px)', opacity: '0' }, '100%': { transform: 'translateX(0)', opacity: '1' } },
      },
      animation: {
        fadeUp: 'fadeUp 0.7s cubic-bezier(0.22,1,0.36,1) both',
        fadeIn: 'fadeIn 0.4s ease-out both',
        slideUp: 'slideUp 0.45s cubic-bezier(0.22,1,0.36,1) both',
        slideIn: 'slideIn 0.45s cubic-bezier(0.22,1,0.36,1) both',
      },
    },
  },
  plugins: [],
} satisfies Config
