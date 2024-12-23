/** @type {import('tailwindcss').Config} */
import tailwindcssAnimate from "tailwindcss-animate";

export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
    extend: {
      screens: {
        xxl: "1440px",
        "4xl": "2133px",
        "3xl": "1920px",
      },
      colors: {
        primary: "#FC7B24",
        "primary-light": "#FFF3EB",

        border: {
          DEFAULT: "#E5E5E5",
          "bon-jour": "#E6E2E2",
          shark: "#232323",
          iron: "#CECECE",
          "wild-sand": "#F3F3F3",
        },

        danger: "#F04438",
        seashell: "#F1F1F1",
        alabaster: "#FAFAFA",
        "mountain-mist": "#8F8F8F",
        boulder: "#7B7B7B",
        alto: "#D7D7D7",
        "cod-gray": "#121212",
        dark: "#111",
        "wild-sand": "#F6F6F6",
      },
      backgroundImage: {
        "primary-linear": "linear-gradient(180deg, #FA8A7B 0%, #F9A845 100%)",
        "secondary-linear": "linear-gradient(#fff8f2 0%, #ffe1d0 100%)",
        "hover-secondary-linear": "linear-gradient(#ffe1d0 0%, #fff8f2 100%)",
        "primary-gradient":
          "linear-gradient(162deg, #FFA060 6.75%, #FF6903 87.65%)",
        "secondary-gradient":
          "linear-gradient(0deg, #121212 -1.52%, #646464 98.48%)",

        "hover-primary-gradient":
          "linear-gradient(-162deg, #FFA060 6.75%, #FF6903 87.65%)",
        "hover-secondary-gradient":
          "linear-gradient(45deg, #121212 -1.52%, #646464 98.48%)",
      },
      boxShadow: {
        "primary-shadow": "0px 2px 4px 0px rgba(255, 255, 255, 0.25) inset",
      },
      borderRadius: {
        complete: "50%",
      },
      fontFamily: {
        FoundersGrotesk: [
          "FoundersGrotesk-Regular",
          "FoundersGrotesk-Light",
          "FoundersGrotesk-Medium",
          "FoundersGrotesk-Semibold",
          "FoundersGrotesk-Bold",
        ],
        foundersGroteskMedium: ["FoundersGrotesk-Medium", "sans-serif"],
        "dm-sans": ["DM Sans", "serif"],
        inter: ["Inter", "serif"],
      },
      padding: {
        3.2: "13.5px",
      },
    },
  },
  plugins: [tailwindcssAnimate],
};
