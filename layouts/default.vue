<template>
  <div class="site">
    <AppHeader />

    <div class="ticker" aria-hidden="true">
      <span>
        † Hail, traveler! † New chronicles about code, systems and life † This realm is best viewed in 1024x768 †
      </span>
    </div>

    <div class="columns">
      <aside class="sidebar">
        <AppNav />
      </aside>

      <main class="main">
        <slot />
      </main>
    </div>

    <footer class="footer">
      <div class="web-buttons">
        <NuxtLink to="/" title="Link to this blog with this button"><img src="/buttons/rhyzzor.svg" alt="Rhyzzor's Blog" width="88" height="31" /></NuxtLink>
        <NuxtLink to="https://nuxt.com" target="_blank"><img src="/buttons/nuxt.svg" alt="Powered by Nuxt" width="88" height="31" /></NuxtLink>
        <NuxtLink to="https://vercel.com" target="_blank"><img src="/buttons/vercel.svg" alt="Hosted on Vercel" width="88" height="31" /></NuxtLink>
        <NuxtLink to="/rss.xml" external target="_blank"><img src="/buttons/rss.svg" alt="RSS feed" width="88" height="31" /></NuxtLink>
        <img src="/buttons/brasil.svg" alt="Made in Brasil" width="88" height="31" />
      </div>
      <p>
        © 2025 - {{ new Date().getFullYear() }} Rhyzzor · Icons by
        <a href="https://game-icons.net" target="_blank">game-icons.net</a>
        (<a href="https://creativecommons.org/licenses/by/3.0/" target="_blank">CC BY 3.0</a>)
      </p>
    </footer>
  </div>
</template>

<style>
.site {
  width: 100%;
  max-width: 900px;
  margin: 0 auto;
  border: 14px solid transparent;
  border-image: url("/ui/frame.svg") 14 stretch;
  background: #1e1a15;
  box-shadow: 0 0 40px #000;
}

.ticker {
  overflow: hidden;
  white-space: nowrap;
  background: #0a0806;
  color: var(--gold);
  font-family: var(--font-title);
  font-size: 13px;
  padding: 3px 0;
  border-top: 2px solid #c9963c;
  border-bottom: 2px solid #c9963c;
}

.ticker span {
  display: inline-block;
  padding-left: 100%;
  animation: ticker 25s linear infinite;
}

@keyframes ticker {
  to {
    transform: translateX(-100%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .ticker span {
    animation: none;
    padding-left: 8px;
  }
}

.columns {
  display: grid;
  grid-template-columns: 190px minmax(0, 1fr);
  gap: 10px;
  padding: 12px;
  background: url("/ui/stone.svg");
}

.web-buttons {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 6px;
  margin-bottom: 8px;
}

.web-buttons img {
  display: block;
  image-rendering: pixelated;
}

.web-buttons a:hover img {
  filter: brightness(1.2);
}

.footer a {
  color: var(--gold);
}

.footer {
  text-align: center;
  font-size: 10px;
  color: #c9b48a;
  padding: 8px;
  border-top: 2px solid #c9963c;
  background: #0a0806;
}

@media (max-width: 700px) {
  .site {
    border-width: 8px;
  }

  .columns {
    grid-template-columns: minmax(0, 1fr);
    padding: 6px;
  }
}
</style>
