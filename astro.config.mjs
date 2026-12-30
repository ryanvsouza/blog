import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
	site: "https://blog.rhyzzor.com",
	// matches the URLs the Nuxt blog already had (/about, /blog/<slug>); Vercel serves them with cleanUrls
	trailingSlash: "never",
	build: { format: "file" },
	integrations: [sitemap()],
	markdown: { shikiConfig: { theme: "nord" } },
});
