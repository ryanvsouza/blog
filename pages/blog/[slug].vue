<template>
  <article v-if="post" class="box">
    <div class="box-title">
      <h1>
        <AppIcon name="scroll" /> {{ post.title }}
        <span v-if="post.lang !== 'en'" class="lang-badge">{{ post.lang }}</span>
      </h1>
    </div>
    <div class="box-body">
      <table class="table post-info">
        <tbody>
          <tr>
            <td><strong>Author:</strong></td>
            <td><NuxtLink to="/about" rel="author">Ryan Vieira (Rhyzzor)</NuxtLink></td>
          </tr>
          <tr>
            <td><strong>Created at:</strong></td>
            <td>{{ dateFormat(post.date, true) }}</td>
          </tr>
          <tr v-if="post.updated">
            <td><strong>Updated at:</strong></td>
            <td>{{ dateFormat(post.updated, true) }}</td>
          </tr>
          <tr>
            <td><strong>Reading time:</strong></td>
            <td>{{ calculateReadingTime(post.rawbody) }}</td>
          </tr>
          <tr v-if="post.tags.length">
            <td><strong>Tags:</strong></td>
            <td>
              <template v-for="(tag, i) in post.tags" :key="tag">
                <NuxtLink :to="{ path: '/archive', query: { tag } }">{{ tag }}</NuxtLink>
                <span v-if="i < post.tags.length - 1">, </span>
              </template>
            </td>
          </tr>
        </tbody>
      </table>

      <ContentRenderer :value="post" class="content" tag="section" />

      <p class="back"><NuxtLink to="/" class="button">« Back to news</NuxtLink></p>
    </div>
  </article>

  <AppNotFound v-else />
</template>

<script lang="ts" setup>
const route = useRoute();
const slug = route.params.slug as string;

const { data: post } = await useAsyncData(route.path, () => {
	return queryCollection("blog").path(`/blog/${slug}`).first();
});

if (post.value) {
	defineOgImage("BlogPost", {
		title: post.value.title,
		description: post.value.description,
	});
}

useHead(post.value?.head ?? {});
// nuxt-seo-utils also sets html lang; html attrs merge with lower priority applied last, so "low" makes the post lang win
useHead(
	{ htmlAttrs: { lang: post.value?.lang ?? "en" } },
	{ tagPriority: "low" },
);
const publishedAt = post.value && parseDate(post.value.date).toISOString();
const modifiedAt =
	post.value && parseDate(post.value.updated ?? post.value.date).toISOString();

useSchemaOrg([
	defineArticle({
		"@type": "BlogPosting",
		headline: post.value?.title,
		description: post.value?.description,
		datePublished: publishedAt,
		dateModified: modifiedAt,
		inLanguage: post.value?.lang,
		keywords: post.value?.tags,
	}),
]);

useSeoMeta({
	...post.value?.seo,
	ogType: "article",
	ogDescription: post.value?.description,
	twitterDescription: post.value?.description,
	ogLocale: post.value?.lang === "pt-BR" ? "pt_BR" : "en_US",
	articlePublishedTime: publishedAt,
	articleModifiedTime: modifiedAt,
	articleTag: post.value?.tags,
});
</script>

<style>
.post-info {
  width: auto;
}

.content {
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 13px;
  line-height: 1.6;
  text-align: justify;
}

.content h2 {
  font-size: 20px;
}

.content h3 {
  font-size: 17px;
}

.content h2,
.content h3 {
  margin-top: 6px;
  font-family: var(--font-title);
  font-weight: normal;
  color: #6b2412;
  border-bottom: 1px dotted var(--gold-dark);
}

.content img {
  max-width: 100%;
  border: 3px ridge var(--gold-dark);
}

.content blockquote {
  border-left: 4px solid var(--gold-dark);
  background: var(--parchment-dark);
  padding: 6px 10px;
  font-style: italic;
}

@media (max-width: 700px) {
  .content {
    text-align: left;
  }
}

.back {
  border-top: 1px dotted var(--gold-dark);
  padding-top: 8px;
}
</style>
