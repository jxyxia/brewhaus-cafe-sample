/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bricolage Grotesque"', "system-ui", "sans-serif"],
        body: ['"Bricolage Grotesque"', "system-ui", "sans-serif"],
        hand: ["Caveat", "cursive"],
      },
      colors: {
        chalk: "#FBF8F1",
        ink: "#17130F",
        mural: "#F6CE3B",
        pendant: "#EE7A2C",
        brick: "#E5432F",
        sky: "#4BA3E3",
        bloom: "#E8559A",
        leaf: "#3E8E5A",
        biscoff: "#B9773A",
      },
    },
  },
  plugins: [],
};
