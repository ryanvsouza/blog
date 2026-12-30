import { getPosts } from "../../../lib/posts";
import { renderOg } from "../../../lib/og";

export async function getStaticPaths() {
	const posts = await getPosts();
	return posts.map((post) => ({ params: { slug: post.id }, props: { post } }));
}

export async function GET({
	props,
}: { props: { post: Awaited<ReturnType<typeof getPosts>>[number] } }) {
	const { title, description } = props.post.data;
	const png = await renderOg(title, description);
	return new Response(png, { headers: { "Content-Type": "image/png" } });
}
