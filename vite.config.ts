import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    chunkSizeWarningLimit: 750,
    rolldownOptions: {
      output: {
        manualChunks(rawId) {
          const id = rawId.replace(/\\/g, "/");
          if (id.includes("/node_modules/three/")) {
            return "three-core";
          }
          if (id.includes("/node_modules/@react-three/")) {
            return "r3f-vendor";
          }
          if (
            id.includes("/node_modules/gsap/") ||
            id.includes("/node_modules/lenis/")
          ) {
            return "motion-vendor";
          }
        },
      },
    },
  },
});
