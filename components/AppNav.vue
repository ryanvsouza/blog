<template>
  <nav class="box menu-box">
    <details open>
      <summary class="box-title"><span><AppIcon name="scroll" /> News</span></summary>
      <ul class="menu">
        <li><NuxtLink to="/"><AppIcon name="quill" /> Latest News</NuxtLink></li>
      </ul>
    </details>

    <details open>
      <summary class="box-title"><span><AppIcon name="shield" /> About</span></summary>
      <ul class="menu">
        <li><NuxtLink to="/projects"><AppIcon name="chest" /> Projects</NuxtLink></li>
      </ul>
    </details>

    <details open>
      <summary class="box-title"><span><AppIcon name="swords" /> Community</span></summary>
      <ul class="menu">
        <li><NuxtLink to="https://github.com/rhyzzor" target="_blank"><AppIcon name="castle" /> GitHub</NuxtLink></li>
        <li><NuxtLink to="https://www.linkedin.com/in/ryanvsouza/" target="_blank"><AppIcon name="banner" /> LinkedIn</NuxtLink></li>
        <li><NuxtLink to="https://bot.rhyzzor.com" target="_blank"><AppIcon name="potion" /> Rhyzzor Bot</NuxtLink></li>
      </ul>
    </details>
  </nav>

  <section class="box status-box">
    <div class="box-title"><span><AppIcon name="torch" /> Status</span></div>
    <div class="box-body status">
      <p>Server: <span class="online">● Online</span></p>
      <p>Posts written:</p>
      <p class="counter">{{ String(postCount ?? 0).padStart(6, "0") }}</p>
    </div>
  </section>
</template>

<script lang="ts" setup>
const { data: postCount } = await useAsyncData("post-count", () =>
	queryCollection("blog").count(),
);
</script>

<style>
.menu-box summary {
  cursor: pointer;
  list-style: none;
}

.menu-box summary::-webkit-details-marker {
  display: none;
}

.menu {
  list-style: none;
  padding: 0;
}

.menu li {
  border-bottom: 1px solid #c4a468;
}

.menu li:last-child {
  border-bottom: 0;
}

.menu a {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 8px;
}

.menu a:hover,
.menu a.router-link-exact-active {
  background: linear-gradient(to right, rgba(201, 150, 60, 0.45), transparent);
  text-decoration: none;
}

.status {
  text-align: center;
}

.online {
  color: #1a8f1a;
  font-weight: bold;
}

.counter {
  display: inline-block;
  font-family: "Courier New", monospace;
  font-size: 16px;
  letter-spacing: 3px;
  background: #000;
  color: #ff3b3b;
  border: 2px inset #888;
  padding: 1px 6px;
}

@media (max-width: 700px) {
  .menu-box {
    display: flex;
    flex-wrap: wrap;
  }

  .menu-box details {
    flex: 1 1 auto;
  }

  .menu-box summary {
    display: none;
  }

  .menu-box .menu {
    display: flex;
  }

  .menu-box .menu li {
    flex: 1;
    border: 0;
  }

  .menu-box .menu a {
    flex-direction: column;
    gap: 2px;
    padding: 6px 2px;
    font-size: 10px;
    text-align: center;
  }

  .menu-box .menu a .icon {
    width: 24px;
    height: 24px;
  }

  .status-box {
    display: none;
  }
}
</style>
