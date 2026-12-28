import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: "#3FBAC2",
        brandDark: "#2F9AA1",
        accent: "#3FBAC2",
        accentDark: "#2F9AA1",
        darkbar: "#111111",
        charcoal: "#111111",
        footerbg: "#1C1D1B",
        steel: "#1C1D1B",
        pagebg: "#F5F5F5",
        mist: "#F5F5F5",
        heading: "#1B1D1F",
        bodytxt: "#4B4F58",
        muted: "#8D9299",
        line: "#E2E4E6",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "var(--font-cairo)", "sans-serif"],
        arabic: ["var(--font-cairo)", "var(--font-inter)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
