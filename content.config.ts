import { defineCollection, defineContentConfig, z } from "@nuxt/content";
import { asSeoCollection } from "@nuxtjs/seo/content";

export default defineContentConfig({
	collections: {
		blog: defineCollection(
			asSeoCollection({
				type: "page",
				source: "blog/*.md",
				schema: z.object({
					// ISO strings: z.date() is stored date-only and drops the time
					date: z.string().datetime(),
					updated: z.string().datetime().optional(),
					rawbody: z.string(),
					lang: z.enum(["en", "pt-BR"]).default("en"),
					tags: z.array(z.string()).default([]),
				}),
			}),
		),
	},
});
