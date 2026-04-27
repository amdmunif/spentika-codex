/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#eef5ff",
          100: "#d9e9ff",
          600: "#1557c0",
          700: "#0f4aa3",
          900: "#0a2d63"
        },
        accent: "#14b8a6"
      },
      boxShadow: {
        soft: "0 18px 40px rgba(15, 74, 163, 0.12)"
      }
    }
  },
  plugins: []
};
