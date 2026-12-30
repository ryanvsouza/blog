export const SITE = {
	url: "https://blog.rhyzzor.com",
	name: "Rhyzzor",
	title: "Rhyzzor — projects and notes by Ryan Vieira",
	description:
		"Projects by Ryan Vieira (Rhyzzor): desktop apps, SaaS prototypes, a paper-craft animation studio, and a blog about what I learn building them.",
	author: "Ryan Vieira",
	alternateName: "Rhyzzor",
	github: "https://github.com/ryanvsouza",
	linkedin: "https://www.linkedin.com/in/ryanvsouza/",
	twitter: "https://twitter.com/rhyzzor",
	avatar: "https://github.com/ryanvsouza.png",
	googleSiteVerification: "vXDc6EPwMC39SuQCnExHo4Ybip4nlYNthSWahECVZak",
};

export const person = {
	"@type": "Person",
	"@id": `${SITE.url}/#person`,
	name: SITE.alternateName,
	alternateName: SITE.author,
	description: "Software Engineer",
	image: SITE.avatar,
	url: SITE.url,
	sameAs: [SITE.twitter, SITE.github, SITE.linkedin],
};
