import { defineConfig } from "astro/config";

// Served by GitHub Pages at the ravefort.com custom domain, from the root.
export default defineConfig({
  site: "https://ravefort.com",
  // GitHub Pages serves /demo/ and redirects /demo, so routes always end in a slash.
  trailingSlash: "always",
});
