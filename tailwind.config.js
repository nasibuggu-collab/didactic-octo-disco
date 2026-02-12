/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        discord: {
          dark: '#0a0a0a',
          card: '#1a1a1a',
          hover: '#2a2a2a',
          border: '#2a2a2a',
          primary: '#5865F2',
          'primary-hover': '#4752C4',
          secondary: '#7289DA',
          danger: '#ed4245',
          success: '#3ba55d',
          warning: '#faa61a',
          text: {
            primary: '#ffffff',
            secondary: '#b5bac1',
            muted: '#6d6d6d',
          }
        },
        insta: {
          blue: '#00b0f4',
          pink: '#eb459e',
        }
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Helvetica Neue', 'sans-serif'],
      },
    },
  },
  plugins: [],
}