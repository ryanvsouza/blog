import { definePerson } from "nuxt-schema-org/schema";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	compatibilityDate: "2024-11-01",
	devtools: { enabled: true },
	routeRules: {
		// ponytail: content only changes on deploy, so cache every page at the edge until the next one
		"/**": { isr: true },
		// the tag filter reads the query string, which ISR ignores
		"/archive": { isr: false },
		"/blog": { redirect: { to: "/archive", statusCode: 301 } },
	},
	ogImage: {
		fonts: ["MedievalSharp:400"],
		componentOptions: {
			global: true,
		},
	},
	site: {
		url: "https://blog.rhyzzor.com",
		name: "Rhyzzor's Blog",
		description: "A blog to share my interests and document my journey.",
		defaultLocale: "en",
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
