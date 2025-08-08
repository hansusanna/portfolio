<template>
  <section class="py-5 bg-light">
    <div class="container">
      <h2 class="h2 fw-bold mb-4">{{ title }}</h2>
      <ul class="timeline list-unstyled">
        <li><span class="badge text-bg-dark">2025</span> Vue/SCSS/Git 학습 고도화</li>
        <li><span class="badge text-bg-dark">2020–2024</span> 면세점/금융/공공 프로젝트</li>
        <li><span class="badge text-bg-dark">2015–2019</span> 대학·공공 웹 접근성</li>
      </ul>
    </div>
  </section>
</template>
<script setup>
defineProps({ title:String })
</script>
