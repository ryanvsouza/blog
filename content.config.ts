import { defineCollection, defineContentConfig, z } from "@nuxt/content";
import { asSeoCollection } from "@nuxtjs/seo/content";

export default defineContentConfig({
	collections: {
		blog: defineCollection(
			asSeoCollection({
				type: "page",
				source: "blog/*.md",
				schema: z.object({
					date: z.date(),
					updated: z.date().optional(),
					rawbody: z.string(),
					lang: z.enum(["en", "pt-BR"]).default("en"),
					tags: z.array(z.string()).default([]),
				}),
			}),
		),
	},
});
