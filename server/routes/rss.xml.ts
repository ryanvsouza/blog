import parseDate from "~/utils/parse-date";

const escapeXml = (value: string) =>
	value
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;")
		.replaceAll("'", "&apos;");

export default defineEventHandler(async (event) => {
	const site = useSiteConfig(event);
	const posts = await queryCollection(event, "blog")
		.order("date", "DESC")
		.all();

	const items = posts
		.map((post) => {
			const url = `${site.url}${post.path}`;
			const categories = post.tags
				.map((tag) => `<category>${escapeXml(tag)}</category>`)
				.join("");

			return `<item><title>${escapeXml(post.title)}</title><link>${url}</link><guid isPermaLink="true">${url}</guid><pubDate>${parseDate(post.date).toUTCString()}</pubDate><description>${escapeXml(post.description ?? "")}</description>${categories}</item>`;
		})
		.join("");

	setHeader(event, "content-type", "application/rss+xml; charset=utf-8");

	return `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${escapeXml(site.name)}</title><link>${site.url}</link><description>${escapeXml(site.description ?? "")}</description><language>en</language><atom:link href="${site.url}/rss.xml" rel="self" type="application/rss+xml"/>${items}</channel></rss>`;
});
