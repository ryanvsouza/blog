import { type CollectionEntry, getCollection } from "astro:content";

export type Post = CollectionEntry<"blog">;

export const getPosts = async (): Promise<Post[]> =>
	(await getCollection("blog")).sort(
		(a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
	);

export const getTags = (posts: Post[]): string[] =>
	[...new Set(posts.flatMap((post) => post.data.tags))].sort();

// fixed zone so the build machine and the reader see the same date
export const formatDate = (date: Date, withTime = false): string =>
	new Intl.DateTimeFormat("pt-BR", {
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
		timeZone: "UTC",
		...(withTime && {
			hour: "2-digit",
			minute: "2-digit",
			hour12: false,
		}),
	}).format(date);

export const readingTime = (text: string): string => {
	const words = text.trim().split(/\s+/).length;
	return `${Math.max(1, Math.ceil(words / 200))} min read`;
};
