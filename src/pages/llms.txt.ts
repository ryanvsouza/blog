import { projects } from "../lib/projects";
import { getPosts } from "../lib/posts";
import { SITE } from "../lib/site";

// plain-text index for AI search and answer tools (llmstxt.org)
export async function GET() {
	const posts = await getPosts();

	const body = [
		`# ${SITE.name}`,
		"",
		`> ${SITE.description}`,
		"",
		"## Projects",
		...projects.map(
			(project) =>
				`- ${project.url ? `[${project.name}](${project.url})` : project.name}: ${project.description}`,
		),
		"",
		"## Posts",
		...posts.map(
			(post) =>
				`- [${post.data.title}](${SITE.url}/blog/${post.id}): ${post.data.description}`,
		),
		"",
	].join("\n");

	return new Response(body, {
		headers: { "Content-Type": "text/plain; charset=utf-8" },
	});
}
