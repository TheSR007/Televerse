/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          black: '#050A0E',
          yellow: '#FCEE09',
          pink: '#FF003C',
          cyan: '#00F0FF',
          white: '#FAFAFA',
          black2: '#000000',
          pink2: '#c5003c',
          pink3: '#880425',
          yellow2: '#f3e600',
          cyan2: '#55ead4',
        }
      },
      fontFamily: {
        batman: ['Batman', 'sans-serif'],
      },
    },
  },
  plugins: [],
}