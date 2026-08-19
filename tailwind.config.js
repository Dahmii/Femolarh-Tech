/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#08090c",
          900: "#0d0f14",
          850: "#12151b",
          800: "#181c24",
          700: "#232833",
          600: "#333a48",
          500: "#4a5364"
        },
        mist: {
          400: "#8a92a3",
          300: "#aab1bf",
          200: "#cbd0d9",
          100: "#e9ebef"
        },
        volt: {
          700: "#1741c9",
          600: "#2456e8",
          500: "#3d6bff",
          400: "#6b8bff",
          300: "#a3b8ff"
        },
        amber: {
          600: "#d9781f",
          500: "#f0932b",
          400: "#f7a94f"
        }
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"]
      },
      borderRadius: {
        xl2: "1.25rem"
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(61,107,255,0.25), 0 8px 24px -8px rgba(61,107,255,0.45)",
        card: "0 1px 0 rgba(255,255,255,0.04) inset, 0 12px 24px -16px rgba(0,0,0,0.6)"
      }
    }
  },
  plugins: []
};
