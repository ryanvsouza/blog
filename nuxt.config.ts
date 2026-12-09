import { definePerson } from "nuxt-schema-org/schema";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	compatibilityDate: "2024-11-01",
	devtools: { enabled: true },
	routeRules: {
		// content only changes on deploy, so every page is built once; /_og/ images are built with them
		"/": { prerender: true },
		"/about": { prerender: true },
		"/projects": { prerender: true },
		"/blog/**": { prerender: true },
		"/rss.xml": { prerender: true },
		// the tag filter reads the query string, so the archive renders per request
		"/archive": { prerender: false },
		"/blog": { redirect: { to: "/archive", statusCode: 301 } },
	},
	nitro: { prerender: { crawlLinks: true } },
	// every page with an OG image is prerendered, so no runtime renderer (and no signing secret) is needed
	ogImage: { zeroRuntime: true, defaults: { height: 630 } },
	// the OG renderer only sees @nuxt/fonts families marked global
	fonts: { families: [{ name: "MedievalSharp", weights: [400], global: true }] },
	// keep AI search and answer bots, block the ones that only collect training data
	robots: { blockAiBots: "training" },
	// a static blog has nothing to gain from polling visitors' browsers for a new version
	skewProtection: { enabled: false },
	site: {
		url: "https://blog.rhyzzor.com",
		name: "Rhyzzor's Blog",
		description: "A blog to share my interests and document my journey.",
	},
	schemaOrg: {
		identity: definePerson({
			name: "Rhyzzor",
			alternateName: "Ryan Vieira",
			description: "Software Engineer",
			image: "https://github.com/ryanvsouza.png",
			url: "https://blog.rhyzzor.com",
			sameAs: [
				"https://twitter.com/rhyzzor",
				"https://github.com/ryanvsouza",
				"https://linkedin.com/in/ryanvsouza",
				"https://bot.rhyzzor.com",
			],
		}),
	},
	seo: {
		meta: {
			googleSiteVerification: "vXDc6EPwMC39SuQCnExHo4Ybip4nlYNthSWahECVZak",
			author: "Rhyzzor",
			ogType: "website",
			themeColor: [
				{ content: "#0d0f1a" },
			],
		},
	},
	content: {
		// node:sqlite (Node 22.5+) instead of the native better-sqlite3 package
		experimental: { sqliteConnector: "native" },
		renderer: {
			anchorLinks: false,
		},
		build: {
			markdown: {
				highlight: {
					langs: ["js", "ts", "go", "python", "bash", "cpp", "json"],
					theme: "nord",
				},
			},
		},
	},
	css: ["@/assets/css/main.css"],
	modules: [
		"@nuxtjs/seo",
		"@nuxt/content",
		"@nuxt/fonts",
		"@nuxt/image",
		"nuxt-og-image",
	],
});
