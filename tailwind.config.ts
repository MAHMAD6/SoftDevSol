import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { accent: "#5E0ED7" },
      fontFamily: { sans: ["var(--font-inter)", "Inter", "sans-serif"] },
    },
  },
  plugins: [],
};
export default config;
