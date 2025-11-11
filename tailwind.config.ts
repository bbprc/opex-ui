import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
    extend: {
      colors: {
        gray: {
          50: "#fafafa",
          100: "#f4f4f5",
          200: "#e4e4e7",
          500: "#71717a",
          700: "#3f3f46",
          800: "#27272a",
        },
      },
    },
  },
  plugins: [],
} satisfies Config;