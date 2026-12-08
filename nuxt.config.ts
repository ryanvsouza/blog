import { definePerson } from "nuxt-schema-org/schema";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	compatibilityDate: "2024-11-01",
	devtools: { enabled: true },
	robots: {
		allow: "*",
	},
	ogImage: {
		componentOptions: {
			global: true,
		},
	},
	site: {
		url: "https://blog.rhyzzor.com",
		name: "Rhyzzor's Blog",
	},
	schemaOrg: {
		debug: true,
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
			description: "A blog to document my journey",
			ogDescription: "A blog to document my journey",
			twitterDescription: "A blog to document my journey",
			themeColor: [
				{ content: "#0d0f1a" },
			],
		},
	},
	content: {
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
