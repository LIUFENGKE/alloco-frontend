import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";
import tailwindScrollbarHide from "tailwind-scrollbar-hide";

const config: Config = {
    darkMode: ["class"],
    content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    screens: {
      xs:"500px",
      sm: "600px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
    extend: {
      fontFamily: {
        main: ['var(--font-inter)', 'sans-serif'],
        inter: ['var(--font-inter)', 'sans-serif'],
        atkinson: ['var(--font-atkinson)', 'sans-serif'],
        detail: ['var(--font-detail)', 'var(--font-inter)', 'sans-serif'],
      },
      colors: {
        primary: '#17260D',
        white: '#ffffff',
        black: '#000000',
        body: '#FCFCFC',
        green:"#9BFF36"
      },
      borderRadius: {
        'rounded-10': '10px',
        'rounded-40': '40px',
        xxs:'0.5vw',
        xs: '2vw',
        sm: '4vw',
        md: '5vw',
        lg: '6vw',
      },
     
      fontSize: {
        'xs-btn': '1.25vw',
        'btn': '1vw',
        'btn-md': '1.8vw',
        'btn-sm': '3.8vw',
        'black-btn': '0.6vw',
      },
      spacing: {
        'xs-btn-x': '0.8vw',
        'xs-btn-y': '0.4vw',
        'btn-x': '1.2vw',
        'btn-y': '0.4vw',
        'btn-x-md': '1.35vw',
        'btn-y-md': '0.5vw',
        'btn-x-sm': '3.5vw',
        'btn-y-sm': '1vw',
      },
      keyframes: {
        "product-copy-rise": {
          "0%": { opacity: "0", transform: "translateY(26px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "product-etp-device": {
          "0%": { opacity: "0", transform: "translate(-50%, 22px) rotate(1deg) scale(0.96)" },
          "100%": { opacity: "1", transform: "translate(-50%, 0) rotate(0deg) scale(1)" },
        },
        "product-liquidity-reveal": {
          "0%": { opacity: "0", transform: "translateX(-28px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        "product-line-dot": {
          "0%": { opacity: "0", transform: "scale(0.65)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        "product-line-draw": {
          "0%": { opacity: "0", strokeDashoffset: "1" },
          "10%": { opacity: "1" },
          "100%": { opacity: "1", strokeDashoffset: "0" },
        },
        "product-stock-card": {
          "0%": { opacity: "0", transform: "translateX(-42px) translateY(18px) rotate(-4deg) scale(0.94)" },
          "100%": { opacity: "1", transform: "translateX(0) translateY(0) rotate(0deg) scale(1)" },
        },
      },
    },
  },
  plugins: [tailwindcssAnimate, tailwindScrollbarHide],
};
export default config;
