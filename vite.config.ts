import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import config from "./hub.config.json" with { type: "json" };

export default defineConfig({
  // Caminhos relativos: o build funciona em qualquer subpasta (ex.: GitHub Pages).
  base: "./",
  plugins: [react()],
  server: { port: config.hub.port, strictPort: true },
  preview: { port: config.hub.port, strictPort: true },
});
