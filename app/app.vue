<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script lang="ts" setup>
useHead({
	htmlAttrs: {
		lang: "en",
	},
	link: [
		{ rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
		{ rel: "icon", href: "/favicon.ico", sizes: "48x48" },
		{ rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
		{
			rel: "alternate",
			type: "application/rss+xml",
			title: "Rhyzzor's Blog",
			href: "/rss.xml",
		},
	],
});

// Gold sparks on click, a nod to 2000s cursor effects
onMounted(() => {
	if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

	document.addEventListener("click", (event) => {
		for (let i = 0; i < 8; i++) {
			const spark = document.createElement("span");
			const angle = (Math.PI * 2 * i) / 8;
			spark.className = "spark";
			spark.style.left = `${event.clientX - 3}px`;
			spark.style.top = `${event.clientY - 3}px`;
			spark.style.setProperty("--dx", `${Math.cos(angle) * 28}px`);
			spark.style.setProperty("--dy", `${Math.sin(angle) * 28}px`);
			spark.addEventListener("animationend", () => spark.remove());
			document.body.appendChild(spark);
		}
	});
});
</script>
