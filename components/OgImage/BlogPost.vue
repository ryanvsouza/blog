<script setup lang="ts">
defineProps({
	title: { type: String, required: false, default: "Rhyzzor's Blog" },
	description: {
		type: String,
		required: false,
		default: "Chronicles of code, systems & adventures",
	},
});
</script>

<template>
  <div
    style="display: flex; width: 100%; height: 100%; padding: 18px; background: linear-gradient(135deg, #f6d98c, #a8752a 50%, #5a3a10)"
  >
    <div
      style="display: flex; width: 100%; height: 100%; padding: 6px; background: #120a02"
    >
      <div
        style="display: flex; flex-direction: column; justify-content: space-between; width: 100%; height: 100%; padding: 48px 60px 36px; background: linear-gradient(to bottom, #2a1f14, #0f0b07); border: 2px solid #c9963c"
      >
        <div style="display: flex; flex-direction: column">
          <div
            style="display: flex; font-family: 'MedievalSharp'; font-size: 60px; line-height: 1.15; color: #f0c860"
          >
            {{ title }}
          </div>
          <div style="display: flex; margin-top: 24px; font-size: 30px; line-height: 1.4; color: #e6cf98">
            {{ description }}
          </div>
        </div>

        <div
          style="display: flex; justify-content: space-between; align-items: center; padding-top: 16px; border-top: 2px solid #7a5010; font-family: 'MedievalSharp'; font-size: 30px; color: #c9963c"
        >
          <div style="display: flex; align-items: center">
            <img src="/ui/crest.svg" width="72" height="72" />
            <span style="margin-left: 16px">Rhyzzor's Blog</span>
          </div>
          <span>blog.rhyzzor.com</span>
        </div>
      </div>
    </div>
  </div>
</template>
