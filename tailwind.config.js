/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Barlow Condensed"', "Inter", "sans-serif"],
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
      },
      colors: {
        apex: {
          base: "#0F1115",
          elevated: "#161920",
          surface: "#1D222C",
          surfaceHover: "#252B37",
          cobaltBand: "#121B2B",
          goldBand: "#191713",
          footer: "#0B0D11",
          border: "#282E3A",
          borderStrong: "#3C4454",
          borderGold: "#7D6633",
          text: "#F1F3F6",
          secondary: "#B6BCC7",
          muted: "#8C94A2",
          gold: "#D8B768",
          goldHover: "#E7C878",
          goldInk: "#111214",
          cobalt: "#355992",
          cobaltHover: "#2A497A",
          cobaltLight: "#6B95D6",
          cobaltSoft: "#A7B9DC",
          green: "#45A557",
          greenText: "#5CC470",
        },
      },
    },
  },
  plugins: [],
};
