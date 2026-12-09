<template>
  <header class="banner">
    <div class="torch-holder" aria-hidden="true">
      <span v-for="n in 6" :key="n" class="ember" />
      <img src="/ui/torch.svg" alt="" class="torch" width="32" height="80" />
    </div>

    <NuxtLink to="/" class="banner-title">
      <img src="/ui/crest.svg" alt="" width="96" height="96" class="crest" />
      <div>
        <component :is="route.path === '/' ? 'h1' : 'p'" class="site-name">Rhyzzor's Blog</component>
        <p class="banner-subtitle">~ chronicles of code, systems &amp; adventures ~</p>
      </div>
    </NuxtLink>

    <div class="torch-holder torch-right" aria-hidden="true">
      <span v-for="n in 6" :key="n" class="ember" />
      <img src="/ui/torch.svg" alt="" class="torch" width="32" height="80" />
    </div>
  </header>
</template>

<script lang="ts" setup>
const route = useRoute();
</script>

<style>
.banner {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 24px 34px;
  background:
    url("/ui/battlement.svg") repeat-x bottom,
    radial-gradient(ellipse at center, rgba(255, 140, 40, 0.25) 0%, transparent 65%),
    url("/ui/stone.svg");
}

.banner-title {
  display: flex;
  align-items: center;
  gap: 14px;
  text-decoration: none;
}

.banner-title:hover {
  text-decoration: none;
}

.banner-title .site-name {
  font-family: var(--font-logo);
  font-size: 38px;
  font-weight: 900;
  line-height: 1.1;
  color: var(--gold);
  background: linear-gradient(to bottom, #fff3c4 0%, #f0c860 45%, #a8752a 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  filter: drop-shadow(2px 3px 0 #000) drop-shadow(0 0 10px rgba(255, 140, 40, 0.5));
}

.banner-subtitle {
  font-family: var(--font-title);
  font-size: 14px;
  color: #e6cf98;
  text-shadow: 1px 1px 0 #000;
}

.torch {
  filter: drop-shadow(0 0 8px #ff8a2a);
  animation: flicker 1.8s ease-in-out infinite alternate;
}

.torch-right .torch {
  animation-delay: -0.9s;
}

.torch-holder {
  position: relative;
}

.ember {
  position: absolute;
  top: 14px;
  left: 15px;
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: #ffc04a;
  box-shadow: 0 0 4px #ff8a2a;
  opacity: 0;
  animation: ember 2.4s ease-out infinite;
}

.ember:nth-child(2) { animation-delay: 0.4s; --drift: -10px; }
.ember:nth-child(3) { animation-delay: 0.8s; --drift: 8px; }
.ember:nth-child(4) { animation-delay: 1.2s; --drift: -4px; }
.ember:nth-child(5) { animation-delay: 1.6s; --drift: 12px; }
.ember:nth-child(6) { animation-delay: 2s; --drift: -8px; }

@keyframes ember {
  0% { opacity: 1; transform: translate(0, 0); }
  100% { opacity: 0; transform: translate(var(--drift, 5px), -50px); }
}

.crest {
  transition: transform 0.4s;
  animation: crest-glow 3s ease-in-out infinite alternate;
}

.banner-title:hover .crest {
  transform: rotate(-8deg) scale(1.08);
}

@keyframes crest-glow {
  from { filter: drop-shadow(3px 4px 4px #000); }
  to { filter: drop-shadow(3px 4px 4px #000) drop-shadow(0 0 12px rgba(255, 160, 50, 0.6)); }
}

@keyframes flicker {
  0% { filter: drop-shadow(0 0 6px #ff8a2a); transform: scale(1, 1); }
  40% { filter: drop-shadow(0 0 12px #ffa040); transform: scale(1.02, 0.98); }
  100% { filter: drop-shadow(0 0 8px #ff7020); transform: scale(0.99, 1.02); }
}

@media (prefers-reduced-motion: reduce) {
  .torch {
    animation: none;
  }
}

@media (max-width: 700px) {
  .torch-holder {
    display: none;
  }

  .banner {
    justify-content: center;
    padding: 14px 10px 30px;
  }

  .banner-title {
    flex-direction: column;
    gap: 6px;
    text-align: center;
  }

  .crest {
    width: 64px;
    height: 64px;
  }

  .banner-title .site-name {
    font-size: 26px;
  }
}
</style>
