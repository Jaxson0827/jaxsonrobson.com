import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "-apple-system", "sans-serif"],
      },
      colors: {
        background: "#FFFFFF",
        foreground: "#111827",
        "foreground-muted": "#374151",
        accent: "#1E3A5F",
      },
    },
  },
  plugins: [],
};

export default config;
