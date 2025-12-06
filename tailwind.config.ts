import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#264B91',
          dark: '#1a3668',
          light: '#3461b8',
        },
        secondary: {
          DEFAULT: '#C72424',
          dark: '#9b1c1c',
          light: '#e02b2b',
        },
        accent: {
          DEFAULT: '#FFD000',
          dark: '#ccb000',
          light: '#ffe033',
        },
        background: {
          DEFAULT: '#FFFFFF',
          secondary: '#F1F2F3',
        },
      },
      fontFamily: {
        nunito: ['Nunito', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
