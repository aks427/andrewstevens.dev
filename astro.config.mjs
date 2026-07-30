import { defineConfig } from "astro/config";
import react from "@astrojs/react";

export default defineConfig({
  site: "https://andrewstevens.dev",
  trailingSlash: "always",
  integrations: [react()],
  markdown: {
    shikiConfig: {
      theme: "everforest-light",
      wrap: true
    }
  }
});
