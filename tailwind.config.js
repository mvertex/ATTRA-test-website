/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: "#1D6FBD",
          sky: "#3FA3E8",
          coral: "#FF6B5B",
          yellow: "#FFD34E",
          mint: "#3ECFB2",
          dark: "#0D1F35",
          light: "#F0F7FF",
        },
      },
      fontFamily: {
        display: ["'Syne'", "sans-serif"],
        body: ["'DM Sans'", "sans-serif"],
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "3rem",
      },
    },
  },
  plugins: [],
}

