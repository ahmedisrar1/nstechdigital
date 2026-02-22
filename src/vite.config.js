// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Anything starting with /api goes to Apache (XAMPP)
      "/api": {
        target: "http://localhost",      // Apache on port 80
        changeOrigin: true,
        secure: false,
        rewrite: (p) => p.replace(/^\/api/, "/codeelevate"),
        // /api/contact.php  ->  http://localhost/codeelevate/contact.php
      },
    },
  },
});
