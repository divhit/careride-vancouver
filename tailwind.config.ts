import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Deep forest green - healing, nature, trust
        forest: {
          50: '#f2f7f5',
          100: '#e0ebe6',
          200: '#c3d8d0',
          300: '#9bbfb2',
          400: '#6fa08f',
          500: '#4f8474',
          600: '#3d6a5d',
          700: '#34564c',
          800: '#2c463f',
          900: '#1B4332',
          950: '#0f2a1f',
        },
        // Warm cream - comfort, softness
        cream: {
          50: '#FFFDF9',
          100: '#FDF8F3',
          200: '#FAF0E6',
          300: '#F5E6D3',
          400: '#EDD9C0',
          500: '#E5CBAC',
          600: '#D4B896',
          700: '#C4A57F',
          800: '#A88B65',
          900: '#8B7250',
        },
        // Terracotta accent - warmth, humanity
        terracotta: {
          50: '#fef5f2',
          100: '#fde9e3',
          200: '#fcd5ca',
          300: '#f8b8a5',
          400: '#f29273',
          500: '#E07A5F',
          600: '#cc5a3d',
          700: '#ab4830',
          800: '#8d3e2c',
          900: '#753729',
        },
        // Sage green - secondary calm
        sage: {
          50: '#f4f7f5',
          100: '#e6ede9',
          200: '#cddcd4',
          300: '#a8c4b4',
          400: '#95B8A6',
          500: '#6a9a82',
          600: '#527d68',
          700: '#436555',
          800: '#385246',
          900: '#30453c',
        },
        // Soft gold - premium accent
        gold: {
          50: '#fdf9f3',
          100: '#f9f0e1',
          200: '#f2dfc3',
          300: '#e9c99c',
          400: '#D4A574',
          500: '#c88f5a',
          600: '#b7764a',
          700: '#985e3f',
          800: '#7c4d38',
          900: '#664030',
        },
        // Keep primary as an alias for forest for compatibility
        primary: {
          50: '#f2f7f5',
          100: '#e0ebe6',
          200: '#c3d8d0',
          300: '#9bbfb2',
          400: '#6fa08f',
          500: '#4f8474',
          600: '#3d6a5d',
          700: '#34564c',
          800: '#2c463f',
          900: '#1B4332',
          950: '#0f2a1f',
        },
      },
      fontFamily: {
        display: ['var(--font-fraunces)', 'Georgia', 'serif'],
        sans: ['var(--font-outfit)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['4.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-lg': ['3.75rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-md': ['3rem', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        'display-sm': ['2.25rem', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(27, 67, 50, 0.07), 0 10px 20px -2px rgba(27, 67, 50, 0.04)',
        'soft-lg': '0 10px 40px -10px rgba(27, 67, 50, 0.12), 0 20px 25px -5px rgba(27, 67, 50, 0.05)',
        'soft-xl': '0 25px 50px -12px rgba(27, 67, 50, 0.15)',
        'inner-soft': 'inset 0 2px 4px 0 rgba(27, 67, 50, 0.05)',
        'glow': '0 0 40px -10px rgba(224, 122, 95, 0.4)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'fade-in-down': 'fadeInDown 0.6s ease-out forwards',
        'scale-in': 'scaleIn 0.5s ease-out forwards',
        'slide-in-right': 'slideInRight 0.6s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 4s ease-in-out infinite',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-organic': 'linear-gradient(135deg, var(--tw-gradient-stops))',
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
}

export default config
