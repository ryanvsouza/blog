<template>
  <section class="box">
    <div class="box-title"><span><AppIcon name="scroll" /> News Ticker</span></div>
    <div class="box-body ticker-list">
      <p v-for="post in posts" :key="post.id">
        <span class="ticker-date">{{ dateFormat(post.date) }}</span>
        <NuxtLink :to="post.path">{{ post.title }}</NuxtLink>
        <span v-if="post.lang !== 'en'" class="lang-badge">{{ post.lang }}</span>
      </p>
    </div>
  </section>

  <h2 class="section-heading">Latest News</h2>

  <article v-for="(post, i) in posts" :key="post.id" class="box">
    <div class="box-title">
      <span>
        <AppIcon name="quill" /> {{ post.title }}
        <span v-if="post.lang !== 'en'" class="lang-badge">{{ post.lang }}</span>
      </span>
      <small>{{ dateFormat(post.date) }}</small>
    </div>
    <div class="box-body">
      <p>
        <span v-if="i === 0" class="blink">NEW! </span>
        {{ post.description }}
      </p>
      <p class="read-more">
        <NuxtLink :to="post.path" class="button">Read more »</NuxtLink>
      </p>
    </div>
  </article>
</template>

<script lang="ts" setup>
const { data: posts } = await useAsyncData("blog", () =>
	queryCollection("blog").order("date", "DESC").all(),
);
</script>

<style>
.read-more {
  text-align: right;
}

.ticker-list p {
  margin: 0;
  padding: 2px 0;
  border-bottom: 1px solid #c4a468;
}

.ticker-list p:last-child {
  border-bottom: 0;
}

.ticker-date {
  display: inline-block;
  min-width: 80px;
  color: #6b4a1a;
  font-size: 11px;
}
</style>
