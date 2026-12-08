<template>
  <section class="box">
    <div class="box-title"><span><AppIcon name="chest" /> Projects</span></div>
    <div class="box-body">
      <p>
        Welcome to my projects showcase. Here you'll find a collection of my work including open-source NPM packages
        and projects I've developed. Each project represents my approach to solving specific problems with clean,
        maintainable code.
      </p>

      <table class="table projects-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Type</th>
            <th>Description</th>
            <th>Tech</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="project in projects" :key="project.name">
            <td>
              <NuxtLink :to="project.link" target="_blank" rel="noopener noreferrer">{{ project.name }}</NuxtLink>
            </td>
            <td><span class="type-tag" :class="`type-${project.type}`">{{ project.type }}</span></td>
            <td>{{ project.description }}</td>
            <td>{{ project.technologies.join(", ") }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<script lang="ts" setup>
useSeoMeta({
	description:
		"Explore my portfolio of open-source NPM packages and projects including CLI tools, bots, and web applications.",
	ogDescription:
		"Explore my portfolio of open-source NPM packages and projects including CLI tools, bots, and web applications.",
	robots: "index, follow",
});

const projects = [
	{
		name: "translate-table",
		description:
			"A powerful CLI tool for translating PostgreSQL table content to multiple languages.",
		link: "https://www.npmjs.com/package/translate-table",
		type: "npm",
		technologies: ["TypeScript", "PostgreSQL", "CLI"],
	},
	{
		name: "Rhyzzor Bot",
		description:
			"Simplify character creation, track stats, manage inventory, and focus on what matters most - your adventure!",
		link: "https://bot.rhyzzor.com",
		type: "bot",
		technologies: ["Next.js", "Discord.js", "Turso"],
	},
];
</script>

<style>
.type-tag {
  font-size: 10px;
  font-weight: bold;
  text-transform: uppercase;
  color: #fff;
  padding: 0 4px;
  border: 1px outset #999;
}

.type-npm {
  background: #cb3837;
}

.type-web {
  background: #3182ce;
}

.type-bot {
  background: #5865f2;
}

@media (max-width: 700px) {
  .projects-table th:last-child,
  .projects-table td:last-child {
    display: none;
  }
}
</style>
