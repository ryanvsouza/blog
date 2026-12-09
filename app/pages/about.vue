<template>
  <section class="box">
    <div class="box-title"><h1><AppIcon name="shield" /> About the Author</h1></div>
    <div class="box-body about">
      <img src="https://github.com/ryanvsouza.png" alt="Ryan Vieira" width="96" height="96" class="avatar" />
      <p>
        I'm <strong>Ryan Vieira</strong>, also known as <strong>Rhyzzor</strong>, a software developer from Brazil.
        I work mostly with TypeScript, Node.js and PostgreSQL, and I like digging into how things work under the hood:
        databases, runtimes and the systems in between.
      </p>
      <p>
        This blog is where I write down what I learn while building real projects. Posts come from things I actually
        used or ran into at work and in side projects, so they include the setup, the trade-offs and the mistakes.
      </p>
      <p>
        Find me on <NuxtLink to="https://github.com/ryanvsouza" target="_blank">GitHub</NuxtLink> and
        <NuxtLink to="https://www.linkedin.com/in/ryanvsouza/" target="_blank">LinkedIn</NuxtLink>, or follow new posts
        through the <NuxtLink to="/rss.xml" external target="_blank">RSS feed</NuxtLink>.
      </p>
    </div>
  </section>
</template>

<script lang="ts" setup>
useSeoMeta({
	title: "About the Author",
	description:
		"Ryan Vieira (Rhyzzor), a software developer from Brazil writing about TypeScript, Node.js, databases and systems.",
});

useSchemaOrg([defineWebPage({ "@type": "ProfilePage" })]);
</script>

<style>
.about .avatar {
  float: left;
  margin: 0 12px 6px 0;
  border: 3px ridge #c9963c;
}

.about::after {
  content: "";
  display: block;
  clear: both;
}
</style>
