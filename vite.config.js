import { fileURLToPath, URL } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import svgr from "vite-plugin-svgr";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), svgr()],
  resolve: {
    alias: {
      // import { HeroImage } from "@images";
      "@images": fileURLToPath(new URL("./src/images", import.meta.url)),
    },
  },
});
