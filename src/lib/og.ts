import { readFileSync } from "node:fs";
import { join } from "node:path";
import { Resvg } from "@resvg/resvg-js";
import satori from "satori";

const fonts = [
	{
		name: "Bagel Fat One",
		data: readFileSync(
			join(
				process.cwd(),
				"node_modules/@fontsource/bagel-fat-one/files/bagel-fat-one-latin-400-normal.woff",
			),
		),
		weight: 400 as const,
	},
];

const el = (
	style: Record<string, string | number>,
	children?: unknown,
): unknown => ({
	type: "div",
	props: { style: { display: "flex", ...style }, children },
});

// a cream sheet on kraft cardboard, with the site name on a red paper strip
export const renderOg = async (
	title: string,
	description: string,
): Promise<Uint8Array<ArrayBuffer>> => {
	const tree = el(
		{
			width: 1200,
			height: 630,
			boxSizing: "border-box",
			flexDirection: "column",
			justifyContent: "space-between",
			padding: "56px 72px",
			background: "#fbf4e4",
			border: "18px solid #d3ad78",
			fontFamily: "Bagel Fat One",
		},
		[
			el({ flexDirection: "column" }, [
				el(
					{
						fontSize: title.length > 60 ? 54 : 68,
						lineHeight: 1.1,
						color: "#2b2118",
					},
					title,
				),
				el(
					{ marginTop: 24, fontSize: 32, lineHeight: 1.4, color: "#6f5d4a" },
					description,
				),
			]),
			el(
				{
					justifyContent: "space-between",
					alignItems: "center",
					fontSize: 28,
					color: "#fbf4e4",
				},
				[
					el(
						{ padding: "2px 22px", background: "#e8553d", borderRadius: 6 },
						"Rhyzzor",
					),
					el({ color: "#6f5d4a" }, "blog.rhyzzor.com"),
				],
			),
		],
	);

	// biome-ignore lint/suspicious/noExplicitAny: satori takes a React-like tree, built by hand here
	const svg = await satori(tree as any, { width: 1200, height: 630, fonts });
	// copy into a plain ArrayBuffer-backed array so Response accepts it
	return new Uint8Array(new Resvg(svg).render().asPng());
};
