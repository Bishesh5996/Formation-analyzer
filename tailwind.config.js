export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Merriweather", "serif"],
        body: ["Source Sans 3", "sans-serif"]
      },
      colors: {
        ink: "#1f2937",
        stone: "#f1efe8",
        grass: "#113a2d",
        sand: "#d8c9a9",
        accent: "#8c3b2f"
      }
    }
  },
  plugins: []
};
