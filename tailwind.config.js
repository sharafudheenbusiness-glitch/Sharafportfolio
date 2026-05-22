/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          500: "#3b82f6",
          600: "#2563eb",
          700: "#1d4ed8"
        }
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(59,130,246,.3), 0 8px 30px rgba(37,99,235,.25)"
      },
      backgroundImage: {
        "radial-grid":
          "radial-gradient(circle at top, rgba(59,130,246,0.16), transparent 50%)"
      }
    }
  },
  plugins: []
};
