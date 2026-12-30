export interface Project {
	name: string;
	description: string;
	tech: string[];
	status: string;
	// color of the paper the card is cut from, and the text color on it
	paper: string;
	on: string;
	// bento columns out of 6
	span: 2 | 3 | 4;
	// live site; projects without one show no link
	url?: string;
	// file in public/img/projects, shown in a browser frame
	image?: string;
	// drawn in CSS when there is no screenshot
	visual?: "terminal" | "paper";
}

// Only public-safe info: no client names, no private repository links.
export const projects: Project[] = [
	{
		name: "Mencio",
		description:
			"Desktop app that listens to your meeting, warns when someone says your name and shows what your notes say about it. Transcription runs locally and no audio is recorded.",
		tech: ["Rust", "Tauri", "Whisper"],
		status: "In development",
		paper: "#264653",
		on: "#fbf4e4",
		span: 3,
		url: "https://mencio.rhyzzor.com",
		image: "mencio.jpg",
	},
	{
		name: "Dá pra Viver?",
		description:
			"Site of my Instagram and TikTok channel about small businesses, with a free calculator for each business and spreadsheets sold through Mercado Pago.",
		tech: ["Astro", "Fastify", "PostgreSQL"],
		status: "Live",
		paper: "#f2b134",
		on: "#2b2118",
		span: 3,
		url: "https://dapraviver.rhyzzor.com",
		image: "dapraviver.jpg",
	},
	{
		name: "Estúdio de Papel",
		description:
			"Paper-craft animation studio that makes the videos, art and voices for my Instagram and TikTok.",
		tech: ["Animation", "Automation"],
		status: "Ongoing",
		paper: "#e8553d",
		on: "#fbf4e4",
		span: 4,
		visual: "paper",
	},
	{
		name: "translate-table",
		description:
			"CLI that translates the content of PostgreSQL tables into multiple languages.",
		tech: ["TypeScript", "PostgreSQL", "CLI"],
		status: "npm package",
		paper: "#86b98a",
		on: "#2b2118",
		span: 2,
		url: "https://www.npmjs.com/package/translate-table",
		visual: "terminal",
	},
];
