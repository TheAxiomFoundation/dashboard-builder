import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/gallery/builder/",
  plugins: [react()],
  build: {
    // Keep Vite 5 browser targets and preserve both backdrop-filter declarations.
    target: ["es2020", "edge88", "firefox78", "chrome87", "safari14"],
    cssMinify: "esbuild",
  },
  server: {
    port: 5173,
  },
});
