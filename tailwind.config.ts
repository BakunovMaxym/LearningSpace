import type { Config } from "tailwindcss";

export default {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { fontFamily: { sans: ["var(--font-manrope)", "sans-serif"], serif: ["var(--font-literata)", "serif"] } } },
  plugins: [],
} satisfies Config;
