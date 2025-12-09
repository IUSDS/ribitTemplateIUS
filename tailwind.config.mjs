/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary2: "#f41e1e",
        primary: "#0B204F",
        BluePrimary: "#0b204f",
        secondary: "#1b1b1b",
        textPrimary: "#7b7e86",
        primaryLight: "#0B204F",
        primaryDark: "#f41e1e",
        textPrimaryLight: "#7b7e86",
        textPrimaryDark: "",
      },
      fontFamily: {
        sans: ["Kanit", "sans-serif"],
      },
    },
  },
  darkMode: "class",
  plugins: [],
};

