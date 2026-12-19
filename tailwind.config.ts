import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        zg: {
          bg: "#111315",
          surface: "#181B1F",
          surface2: "#1E2227",
          line: "#262B31",
          text: "#F3F5F7",
          muted: "#9CA3AF",
          green: "#16A34A",
          red: "#EF4444"
        }
      }
    }
  },
  plugins: []
};

export default config;
