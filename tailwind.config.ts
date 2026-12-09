import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { brand: "#ff5a0a", ink: "#000000", panel: "#0d0d0d", line: "#2a2a2a" },
      fontFamily: { heading: ["var(--font-oswald)", "sans-serif"], body: ["var(--font-inter)", "sans-serif"] },
      maxWidth: { container: "1080px" },
    },
  },
  plugins: [],
};
export default config;
