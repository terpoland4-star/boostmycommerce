// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://boostmycommerce.hamadine-services.com",
  // Pages générées en HTML statique (dossier/index.html), servies telles quelles par nginx.
  output: "static",
  trailingSlash: "never",
  build: { format: "directory" },
  compressHTML: true,
  integrations: [
    sitemap({
      filter: (page) => !page.includes("/404"),
      changefreq: "monthly",
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
