import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
    headers: {
      "X-Frame-Options": "DENY",
      "Content-Security-Policy": "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://app.cal.com https://cal.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://app.cal.com; font-src 'self' https://fonts.gstatic.com https://app.cal.com; img-src 'self' data: https://grainy-gradients.vercel.app https://app.cal.com https://cal.com https://i.ytimg.com; connect-src 'self' https://n8n.carrillodynamics.com https://buy.stripe.com https://app.cal.com https://cal.com; frame-src 'self' https://cal.com https://app.cal.com https://www.youtube-nocookie.com https://www.youtube.com https://hvac.carrillodynamics.com https://waste.carrillodynamics.com https://construction.carrillodynamics.com https://landscaping.carrillodynamics.com;"
    }
  },
  preview: {
    headers: {
      "X-Frame-Options": "DENY",
      "Content-Security-Policy": "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://app.cal.com https://cal.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://app.cal.com; font-src 'self' https://fonts.gstatic.com https://app.cal.com; img-src 'self' data: https://grainy-gradients.vercel.app https://app.cal.com https://cal.com https://i.ytimg.com; connect-src 'self' https://n8n.carrillodynamics.com https://buy.stripe.com https://app.cal.com https://cal.com; frame-src 'self' https://cal.com https://app.cal.com https://www.youtube-nocookie.com https://www.youtube.com https://hvac.carrillodynamics.com https://waste.carrillodynamics.com https://construction.carrillodynamics.com https://landscaping.carrillodynamics.com;"
    }
  },
  plugins: [react()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    chunkSizeWarningLimit: 1000,
  },
}));
