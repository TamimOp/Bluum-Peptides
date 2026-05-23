import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const wpTarget = "https://newblwm.zssections.com";

const wpProxy = {
  target: wpTarget,
  changeOrigin: true,
  secure: true,
  cookieDomainRewrite: "",
};

// Map a dedicated localhost path to the real WP checkout/cart pages so the
// React app can hand the shopper off without any client-side routing conflict.
const proxyToWpPath = (wpPath) => ({
  ...wpProxy,
  rewrite: (path) => path.replace(/^\/wp-handoff[^?]*/, wpPath),
});

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules")) {
            return "vendor";
          }
        },
      },
    },
  },
  server: {
    port: 5173,
    open: true,
    proxy: {
      "/wp-json": wpProxy,
      "/wp-admin": wpProxy,
      "/wp-content": wpProxy,
      "/wp-includes": wpProxy,
      "/wc-ajax": wpProxy,
      "/wp-handoff-checkout": proxyToWpPath("/checkout"),
      "/wp-handoff-cart": proxyToWpPath("/cart"),
    },
  },
});
