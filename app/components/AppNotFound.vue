<template>
  <section class="box">
    <div class="box-title"><span><AppIcon name="swords" /> Error 404</span></div>
    <div class="box-body not-found">
      <p><strong>Page not found!</strong></p>
      <p>Sorry, the page you are looking for does not exist or was moved.</p>
      <NuxtLink to="/" class="button">« Return to the castle</NuxtLink>
    </div>
  </section>
</template>

<style>
.not-found {
  text-align: center;
  padding: 40px 10px;
}
</style>
