/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './public/**/*.html',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './styles/_base.css',
  ],
  darkMode: 'class',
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
    container: {
      center:true,
      padding: '15px',
      screens: {
        sm: '640px', // Set max-width for small screens (e.g., mobile)
        md: '768px', // Set max-width for medium screens (e.g., tablet)
        lg: '1024px', // Set max-width for large screens (e.g., laptop)
        xl: '1320px', // Set max-width for extra-large screens (e.g., desktop)
      },
    },
    colors: {
      'transparent': 'rgba(0,0,0,0)',
      'white': '#fff',
      'blue': {
        'disabled': '#6c757d',
        'dark':'#343a40' 
      },
      gray: {
        'main': '#DDD',
        'lightest': '#999',
        'lighter': '#777',
        'base': '#555',
        'middle': '#444',
        'heavy': '#333',
        'transparent': 'rgba(0,0,0,0.6)',
        'transparent-light': 'rgba(0,0,0,0.2)',
      },
      green: {
        'base': '#018001',
        'lighter': '#5f9838'
      }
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
      railwayLight: ['Railway-Light', 'sans-serif'],
      railwayMedium: ['Railway-Medium', 'sans-serif'],
      railwayBold: ['Railway-Bold', 'sans-serif'],

      robotoLight: ['Roboto-Light', 'sans-serif'],
      robotoRegular: ['Roboto-Regular', 'sans-serif'],
      robotoMedium: ['Roboto-Medium', 'sans-serif'],
      robotoBold: ['Roboto-Bold', 'sans-serif'],

      ptSerif: ['PT-Serif-Light', 'sans-serif'],
      ptSerifItalic: ['PT-Serif-Light-Italic', 'sans-serif'],
    },
    fontSize: {
      'tiny': '12px',
      xs: '13px',
      sm: '14px',
      base: '16px',
      lg: '18px',
      xl: '20px',
      '2xl': '24px',
      '3xl': '25px',
      '4xl': '30px',
      '5xl': '40px',
    },
    fontWeight: {
      thin: '300',
      regular: '400',
      medium: '600',
      bold: '700'
    },
    lineHeight: {
      'extra-loose': '19px',
      'semi-regular': '22px',
      'regular': '24px',
      'medium': '27px',
      'medium-extra': '28px',
      'wide': '30px',
      'wide-extra': '36px',
      'widest': '45px'
    },
    letterSpacing: {
      tightest: '-.075em',
      tighter: '-.05em',
      tight: '-.025em',
      normal: '0',
      wide: '.025em',
      wider: '.05em',
      widest: '.1em',
      widest: '1px',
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
      backgroundImage: {
        'diamond': "url('/img/bg.jpg')",
        'market': "url('/img/cta2-bg.jpg')"
      },
    },
  },
 
  plugins: [],
}
