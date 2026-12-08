<template>
  <div>
    <section class="box">
      <div class="box-title"><span><AppIcon name="castle" /> Welcome, traveler!</span></div>
      <div class="box-body">
        <p>
          I'm a software developer from Brazil. This blog serves as a personal journal where I
          share my interests and document my journey - both in my career and life. It's a space to reflect on my
          experiences and keep track of everything I've learned and accomplished along the way.
        </p>
        <p>
          This is the <NuxtLink to="https://github.com/ryanvsouza/blog" target="_blank">blog repository</NuxtLink>, you can
          see the source code of this blog.
        </p>
      </div>
    </section>

    <AppListPosts />
  </div>
</template>

<script lang="ts" setup>
defineOgImage({
	component: "BlogPost",
	props: {
		title: "Rhyzzor's Blog",
	},
});

useSeoMeta({
	description: "A blog to share my interests and document my journey.",
	ogDescription: "A blog to share my interests and document my journey.",
	robots: "index, follow",
});
</script>

