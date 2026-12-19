import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // GitHub Pages serves this repository under /academic-os/.
  // For local development, Vite handles this base path automatically.
  base: "/academic-os/",
  plugins: [react()],
});