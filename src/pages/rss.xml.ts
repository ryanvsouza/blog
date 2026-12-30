import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getPosts } from "../lib/posts";
import { SITE } from "../lib/site";

export async function GET(context: APIContext) {
	const posts = await getPosts();

	return rss({
		title: "Rhyzzor's Blog",
		description: SITE.description,
		site: context.site ?? SITE.url,
		customData: "<language>en</language>",
		items: posts.map((post) => ({
			title: post.data.title,
			description: post.data.description,
			pubDate: post.data.date,
			link: `/blog/${post.id}`,
			categories: post.data.tags,
		})),
	});
}
