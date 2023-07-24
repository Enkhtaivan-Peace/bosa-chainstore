/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './styles/_base.css'
  ],
  darkMode: 'class',
  purge: {
    enabled: true,
    content: ['./**/*.jsx'],
  },
  theme: {
    screens: {
      'sm': '640px',
      // => @media (min-width: 640px) { ... }
      'md': '768px',
      // => @media (min-width: 768px) { ... }
      'lg': '1024px',
      // => @media (min-width: 1024px) { ... }
      'xl': '1280px',
      // => @media (min-width: 1280px) { ... }
      '2xl': '1536px',
      '3xl': '1600px',
    },
    colors: {
      'white': '#fff',
      'blue': '#1fb6ff',
      'purple': '#7e5bef',
      'pink': '#ff49db',
      'orange': '#ff7849',
      'green': '#13ce66',
      'yellow': '#ffc82c',
      'gray-dark': '#273444',
      gray: {
        100: '#f7fafc',
        600: '#8c8c8c',
        900: '#1a202c',
      },
    },
    spacing: {
      px: '1px',
      0: '0',
      0.5: '0.125rem',
      1: '0.25rem',
      1.5: '0.375rem',
      2: '0.5rem',
      2.5: '0.625rem',
      3: '0.75rem',
      3.5: '0.875rem',
      4: '1rem',
      5: '1.25rem',
      6: '1.5rem',
      7: '1.75rem',
      8: '2rem',
      9: '2.25rem',
      10: '2.5rem',
      11: '2.75rem',
      12: '3rem',
      14: '3.5rem',
      16: '4rem',
      20: '5rem',
      24: '6rem',
      28: '7rem',
      32: '8rem',
      36: '9rem',
      40: '10rem',
      44: '11rem',
      48: '12rem',
      52: '13rem',
      56: '14rem',
      60: '15rem',
      64: '16rem',
      72: '18rem',
      80: '20rem',
      96: '24rem',
    },
    fontFamily: {
      notoRegular: ['Noto-Regular', 'sans-serif'],
      notoMedium: ['Noto-Medium', 'sans-serif'],
      notoBold: ['Noto-Bold', 'sans-serif'],
      noto: ['Noto-Medium', 'sans-serif'],
      
      railwayLight: ['Railway-Light', 'sans-serif'],
      railwayMedium: ['Railway-Medium', 'sans-serif'],
      railwayBold: ['Railway-Bold', 'sans-serif'],

      robotoLight: ['Roboto-Light', 'sans-serif'],
      robotoRegular: ['Roboto-Regular', 'sans-serif'],
      robotoMedium: ['Roboto-Medium', 'sans-serif'],
      robotoBold: ['Roboto-Bold', 'sans-serif'],
    },
    fontSize: {
      sm: '0.8rem',
      base: '16px',
      xl: '18px',
      '2xl': '24px',
      '3xl': '30px',
      '4xl': '2.441rem',
      '5xl': '3.052rem',
    },
    fontWeight: {
      thin: '100',
      hairline: '100',
      extralight: '200',
      light: '300',
      normal: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
      extrabold: '800',
      'extra-bold': '800',
      black: '900',
    },
    lineHeight: {
      'extra-loose': '2.5',
      'semi-regular': '24px',
      'regular': '27px',
      'medium': '35px',
      'wide': '45px',
      '12': '3rem',
    },
    letterSpacing: {
      tightest: '-.075em',
      tighter: '-.05em',
      tight: '-.025em',
      normal: '0',
      wide: '.025em',
      wider: '.05em',
      widest: '.1em',
      widest: '.25em',
    },
    textIndent: {
      '128': '32rem',
    },

    borderRadius: {
      'none': '0',
      'sm': '0.125rem',
      DEFAULT: '0.25rem',
      'md': '0.375rem',
      'lg': '0.5rem',
      'full': '9999px',
    },
    borderWidth: {
      DEFAULT: '1px',
      '0': '0',
      '2': '2px',
      '3': '3px',
      '4': '4px',
      '6': '6px',
      '8': '8px',
    },
    gridTemplateColumns: {
      '16': 'repeat(16, minmax(0, 1fr))',
      'footer': '200px minmax(900px, 1fr) 100px',
    },

    boxShadow: {
      '3xl': '0 35px 60px -15px rgba(0, 0, 0, 0.3)',
    },
    backgroundImage: {
      'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      'gradient-conic':
        'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
    },
    blur: {
      xs: '2px',
    },
    brightness: {
      25: '.25',
      175: '1.75',
    },
    contrast: {
      25: '.25',
    },
    dropShadow: {
      '3xl': '0 35px 35px rgba(0, 0, 0, 0.25)',
      '4xl': [
          '0 35px 35px rgba(0, 0, 0, 0.25)',
          '0 45px 65px rgba(0, 0, 0, 0.15)'
      ]
    },
    grayscale: {
      50: '50%',
    },
    hueRotate: {
      '-270': '-270deg',
      270: '270deg',
    },

    extend: {
      
    },
  },
 
  plugins: [],
}
