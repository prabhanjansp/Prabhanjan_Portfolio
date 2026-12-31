import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  build: {
    target: "es2022",
    sourcemap: false,
    chunkSizeWarningLimit: 1050,
    rollupOptions: {
      output: {
        manualChunks(id) {
          const normalized = id.replace(/\\/g, "/");
          if (normalized.includes("node_modules/three/")) {
            return "three-core";
          }
          if (
            normalized.includes("@react-three") ||
            normalized.includes("three-stdlib")
          ) {
            return "r3f-vendor";
          }
          if (normalized.includes("node_modules/firebase")) {
            return "firebase-vendor";
          }
          if (
            normalized.includes("node_modules/framer-motion") ||
            normalized.includes("node_modules/gsap")
          ) {
            return "animation-vendor";
          }
          return undefined;
        },
      },
    },
  },
});
