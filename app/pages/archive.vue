<template>
  <section class="box">
    <div class="box-title"><h1><AppIcon name="bookshelf" /> News Archive</h1></div>
    <div class="box-body">
      <p class="tag-filter">
        <strong>Filter by tag:</strong>
        <NuxtLink to="/archive" :class="{ active: !activeTag }">all</NuxtLink>
        <NuxtLink
          v-for="tag in allTags"
          :key="tag"
          :to="{ path: '/archive', query: { tag } }"
          :class="{ active: tag === activeTag }"
        >
          {{ tag }}
        </NuxtLink>
      </p>

      <table v-for="[year, yearPosts] in postsByYear" :key="year" class="table archive-table">
        <thead>
          <tr>
            <th colspan="3">{{ year }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="post in yearPosts" :key="post.id">
            <td class="archive-date">{{ dateFormat(post.date) }}</td>
            <td>
              <NuxtLink :to="post.path">{{ post.title }}</NuxtLink>
              <span v-if="post.lang !== 'en'" class="lang-badge">{{ post.lang }}</span>
            </td>
            <td class="archive-tags">{{ post.tags.join(", ") }}</td>
          </tr>
        </tbody>
      </table>

      <p v-if="!postsByYear.length">No chronicles found for this tag.</p>
    </div>
  </section>
</template>

<script lang="ts" setup>
const route = useRoute();

const { data: posts } = await useAsyncData("archive", () =>
	queryCollection("blog").order("date", "DESC").all(),
);

const activeTag = computed(() =>
	typeof route.query.tag === "string" ? route.query.tag : null,
);

const allTags = computed(() =>
	[...new Set((posts.value ?? []).flatMap((post) => post.tags))].toSorted(),
);

const postsByYear = computed(() => {
	const filtered = (posts.value ?? []).filter(
		(post) => !activeTag.value || post.tags.includes(activeTag.value),
	);

	// posts are already sorted by date DESC, so years come out in order
	const byYear = new Map<number, typeof filtered>();
	for (const post of filtered) {
		const year = parseDate(post.date).getUTCFullYear();
		byYear.set(year, [...(byYear.get(year) ?? []), post]);
	}
	return [...byYear];
});

useSeoMeta({
	title: "News Archive",
	description: "Every post of Rhyzzor's Blog, grouped by year and tag.",
});
</script>

<style>
.tag-filter a {
  display: inline-block;
  margin: 2px 2px 0 0;
  padding: 0 6px;
  font-size: 11px;
  border: 1px solid #b8955a;
  background: rgba(160, 120, 50, 0.15);
}

.tag-filter a.active {
  color: var(--gold);
  background: #5a1a0c;
}

.archive-table + .archive-table {
  margin-top: 10px;
}

.archive-date {
  width: 90px;
  white-space: nowrap;
}

.archive-tags {
  width: 30%;
  font-size: 11px;
  color: #6b4a1a;
}

@media (max-width: 700px) {
  .archive-tags {
    display: none;
  }
}
</style>
