/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./*.html",
    "./js/**/*.js",
    "./templates/**/*.mjs",
    "./content/**/*.mjs"
  ],
  theme: {
    extend: {
      colors: {
        boop: "#FF8FA3",
        boopDark: "#EC6D84",
        biscuit: "#F2B45A",
        cocoa: "#4B2E2A",
        mint: "#BFE8D5",
        cream: "#FFF7EC",
        ink: "#1E1B2E"
      },
      fontFamily: {
        heading: ["Fredoka", "sans-serif"],
        body: ["Nunito", "sans-serif"]
      },
      boxShadow: {
        snoot: "0 6px 0 #4B2E2A",
        "snoot-sm": "0 4px 0 #4B2E2A",
        "snoot-soft": "0 14px 34px -10px rgba(75, 46, 42, 0.14)",
        card: "0 10px 28px -8px rgba(75, 46, 42, 0.10)"
      }
    }
  },
  plugins: []
};
