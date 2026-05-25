/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Bebas Neue'", "Impact", "sans-serif"],
        body: ["'Epilogue'", "system-ui", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
      colors: {
        signal: {
          50: "#fff7ed",
          100: "#ffedd5",
          400: "#fb923c",
          500: "#f97316",
          600: "#ea6a00",
        },
        ink: {
          50: "#fafafa",
          100: "#f5f5f4",
          200: "#e7e5e4",
          300: "#a8a29e",
          400: "#78716c",
          500: "#57534e",
          700: "#292524",
          800: "#1c1917",
          900: "#0f0e0d",
          950: "#080706",
        },
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease forwards",
        "slide-up": "slideUp 0.4s cubic-bezier(0.16,1,0.3,1) forwards",
        "tick": "tick 1s steps(1) infinite",
        "pulse-dot": "pulseDot 2s ease infinite",
        "bar-grow": "barGrow 0.6s cubic-bezier(0.16,1,0.3,1) forwards",
      },
      keyframes: {
        fadeIn: { from: { opacity: 0 }, to: { opacity: 1 } },
        slideUp: { from: { opacity: 0, transform: "translateY(16px)" }, to: { opacity: 1, transform: "translateY(0)" } },
        pulseDot: { "0%,100%": { opacity: 1 }, "50%": { opacity: 0.3 } },
        barGrow: { from: { transform: "scaleY(0)", transformOrigin: "bottom" }, to: { transform: "scaleY(1)", transformOrigin: "bottom" } },
      },
    },
  },
  plugins: [],
};
