import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    // Keep Vite 5 browser targets and preserve both backdrop-filter declarations.
    target: ["es2020", "edge88", "firefox78", "chrome87", "safari14"],
    cssMinify: "esbuild",
  },
  server: {
    port: 5174,
    /**
     * SPA fallback for /d/{slug} URLs — Vite serves index.html for any
     * non-asset path so the in-page router (spec-source.ts) can read the slug.
     */
    middlewareMode: false,
  },
  preview: {
    port: 5174,
  },
});
