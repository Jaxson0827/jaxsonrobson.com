import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-archivo)", "system-ui", "-apple-system", "sans-serif"],
      },
      colors: {
        // Layout fluid: the blue dye fabricators paint on steel before
        // scribing cut lines into it. The scribe exposes the bright metal.
        layout: { DEFAULT: "#262E87", deep: "#1C2266" },
        scribe: "#E6ECFA",
        ink: "#171B2E",
        steel: "#545C73",
        mill: "#D5DAE5",
      },
      maxWidth: { page: "70rem" },
    },
  },
  plugins: [],
};

export default config;
