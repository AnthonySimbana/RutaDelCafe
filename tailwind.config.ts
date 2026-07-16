import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#241812",
          50: "#f6f2ee",
          100: "#e9dfd4",
          200: "#cdb79f",
          300: "#a8886a",
          400: "#7a5a43",
          500: "#4e3626",
          600: "#3a281c",
          700: "#241812",
          800: "#170f0b",
          900: "#0c0806",
        },
        paper: {
          DEFAULT: "#EFE6D3",
          light: "#F8F3E7",
          dark: "#E2D5B8",
        },
        stamp: {
          DEFAULT: "#A33B2E",
          light: "#C45444",
          dark: "#7A2A20",
        },
        leaf: {
          DEFAULT: "#2F5233",
          light: "#436B47",
          dark: "#1F3A22",
        },
        gold: {
          DEFAULT: "#C99A3E",
          light: "#DCB769",
          dark: "#9C7726",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        mono: ["var(--font-space-mono)", "monospace"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
      backgroundImage: {
        grain: "url('/grain.svg')",
      },
      boxShadow: {
        stamp: "0 2px 12px rgba(36, 24, 18, 0.18)",
      },
    },
  },
  plugins: [],
};
export default config;
