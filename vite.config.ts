import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import fs from "fs";
import path from "path";

export default defineConfig(({ command }) => {
  // Use root "/" automatically in dev and on Vercel (VERCEL=1); preserve "/Shanmukhportfolio/" for GitHub Pages deploy
  const base =
    command === "serve"
      ? "/"
      : process.env.VITE_BASE_PATH ||
        (process.env.VERCEL ? "/" : "/shanmukhportfoliotest/");

  return {
    base,
    plugins: [
      react(),
      tailwindcss(),
      {
        name: "gh-pages-404",
        closeBundle() {
          const outDir = path.resolve(import.meta.dirname, "dist");
          const indexHtml = path.join(outDir, "index.html");
          const notFoundHtml = path.join(outDir, "404.html");
          if (fs.existsSync(indexHtml)) {
            fs.copyFileSync(indexHtml, notFoundHtml);
          }
        },
      },
    ],
    resolve: {
      alias: {
        "@": path.resolve(import.meta.dirname, "src"),
      },
    },
    server: {
      host: "0.0.0.0",
      port: 3000,
      allowedHosts: true,
    },
    build: {
      outDir: "dist",
      emptyOutDir: true,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (!id.includes("node_modules")) return;
            if (
              id.includes("/node_modules/react/") ||
              id.includes("/node_modules/react-dom/") ||
              id.includes("/node_modules/scheduler/") ||
              id.includes("/node_modules/wouter/")
            ) {
              return "vendor-react";
            }
            if (
              id.includes("/node_modules/framer-motion/") ||
              id.includes("/node_modules/motion-dom/") ||
              id.includes("/node_modules/motion-utils/")
            ) {
              return "vendor-motion";
            }
            if (id.includes("/node_modules/lenis/")) {
              return "vendor-lenis";
            }
            if (id.includes("/node_modules/lucide-react/")) {
              return "vendor-icons";
            }
            if (
              id.includes("/node_modules/@radix-ui/") ||
              id.includes("/node_modules/class-variance-authority/") ||
              id.includes("/node_modules/clsx/") ||
              id.includes("/node_modules/tailwind-merge/")
            ) {
              return "vendor-ui";
            }
          },
        },
      },
    },
  };
});
