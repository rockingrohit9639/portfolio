import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://imrohitsaini.com",
  integrations: [sitemap({ filter: (page) => !page.includes("/meme") })],
});
