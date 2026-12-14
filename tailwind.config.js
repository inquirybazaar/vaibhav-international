/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#2183c7",
          50: "#f5faff",
          100: "#e8f4fe",
          200: "#cfe8fb",
          300: "#a9d6f7",
          400: "#72bdee",
          500: "#3ea1e0",
          600: "#2183c7",
          700: "#1a68a0",
          800: "#154f7b",
          900: "#0e3a5d",
        },
        // taken from the gold "V" in the logo
        gold: {
          DEFAULT: "#d0a14c", // mid tone
          ink: "#241703", // text on a gold fill
          deep: "#8a5a14", // gold text on a light background
          bright: "#b07d24", // hover for gold text
          soft: "#fbf3df", // light hover / active tint
        },
        ice: "#f4faff",
        ink: "#10243b",
      },
      fontFamily: {
        sans: ["var(--font-barlow)", "system-ui", "-apple-system", '"Segoe UI"', "sans-serif"],
        serif: ["var(--font-lora)", "Georgia", "serif"],
        heading: ["var(--font-lora)", "Georgia", "serif"],
      },
      backgroundImage: {
        // metallic sheen of the logo "V"
        gold: "linear-gradient(135deg, #e8b558 0%, #fad071 35%, #d0a14c 70%, #c28d3b 100%)",
      },
      boxShadow: {
        glass: "0 10px 40px -12px rgba(33, 131, 199, 0.25)",
        soft: "0 6px 24px -8px rgba(33, 131, 199, 0.18)",
      },
      keyframes: {
        floaty: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        floaty: "floaty 6s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite",
      },
    },
  },
  plugins: [],
};