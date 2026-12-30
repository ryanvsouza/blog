import { renderOg } from "../../lib/og";

export async function GET() {
	const png = await renderOg(
		"I build software, products and videos.",
		"Projects and notes by Ryan Vieira (Rhyzzor)",
	);
	return new Response(png, { headers: { "Content-Type": "image/png" } });
}
