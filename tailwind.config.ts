import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        chalk: "#fffaf1",
        ink: "#1d2b2a",
        seed: "#f6bf3b",
        leaf: "#2f8f6f",
        lagoon: "#147d83",
        coral: "#e86f51",
        skywash: "#eaf6f5"
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "Segoe UI",
          "Arial",
          "sans-serif"
        ]
      },
      boxShadow: {
        soft: "0 20px 70px rgba(29, 43, 42, 0.10)"
      }
    }
  },
  plugins: []
};

export default config;
