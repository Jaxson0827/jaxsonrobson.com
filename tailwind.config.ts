import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ["var(--font-lora)", "Georgia", "serif"],
        sans: ["var(--font-lato)", "system-ui", "-apple-system", "sans-serif"],
      },
      colors: {
        // Warm paper and warm near-black, plus the greys between them.
        cream: "#F7F7EF",
        ink: "#252222",
        card: "#2F2B2B",
        ash: "#CAC9C3",
        // Muted text: "smoke" on cream, "dust" on ink. Both pass WCAG AA.
        smoke: "#5E5A55",
        dust: "#A9A59D",
      },
      maxWidth: { page: "72rem" },
      screens: {
        // Tall enough desktop windows for the project cards to stack while
        // pinned. Smaller screens show the cards one after another.
        stack: { raw: "(min-width: 1024px) and (min-height: 700px)" },
      },
    },
  },
  plugins: [],
};

export default config;
