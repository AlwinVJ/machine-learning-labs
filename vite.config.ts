import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { TanStackRouterVite } from "@tanstack/router-plugin/vite";

// https://vite.dev/config/
export default defineConfig({
  base: process.env["VITE_BASE_PATH"] || "/",
  resolve: {
    tsconfigPaths: true,
  },
  plugins: [TanStackRouterVite({ autoCodeSplitting: true }), react(), tailwindcss()],
});
