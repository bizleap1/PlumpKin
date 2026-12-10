/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        warm: {
          pumpkin: '#E87A24',
          cream: '#FAF5EE',
          cocoa: '#4A3222',
          cocoaDeep: '#382519',
        },
        soft: {
          apricot: '#F29F67',
        },
        natural: {
          green: '#306D29',
          greenDark: '#25561F',
        },
        muted: {
          sage: '#8FA382',
        },
        oat: {
          foam: '#F2E6D5',
          tint: '#F6EFE4',
        },
        sky: {
          blue: '#60C1E5',
          mist: '#EBF5F7',
        },
        peach: {
          tint: '#FDECE0',
        },
        sage: {
          mist: '#EBF1E8',
        },
      },
      fontFamily: {
        display: ['"Montserrat"', 'sans-serif'],
        sans: ['"DM Sans"', 'sans-serif'],
      },
      maxWidth: {
        container: '1440px',
      },
      borderRadius: {
        card: '12px',
        btn: '8px',
      },
      transitionDuration: {
        brand: '220ms',
      },
    },
  },
  plugins: [],
};
