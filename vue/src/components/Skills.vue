<template>
  <section class="py-5">
    <div class="container">
      <h2 class="h2 fw-bold mb-4">{{ title }}</h2>
      <div class="d-flex flex-wrap gap-2">
        <span class="badge text-bg-primary" v-for="b in badges" :key="b">{{ b }}</span>
      </div>
    </div>
  </section>
</template>
<script setup>
defineProps({ title:String })
const badges = ['HTML5','CSS3/SCSS','Bootstrap 5','JavaScript','Vue.js','Swiper 11','Git','Accessibility','SEO']
</script>
