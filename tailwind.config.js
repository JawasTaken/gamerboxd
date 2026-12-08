/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        gamer: {
          background: "#0B101A",
          panel: "#131C2B",
          card: "#1D2B42",
          blue: "#315D91",
          text: "#E7EDF7",
          muted: "#929FB2"
        }
      }
    }
  },
  plugins: []
};
