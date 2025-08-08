<template>
  <section class="py-5 bg-light">
    <div class="container">
      <h2 class="h2 fw-bold mb-4">{{ title }}</h2>
      <div class="row g-4">
        <div class="col-12 col-md-6" v-for="(q,i) in quotes" :key="i">
          <blockquote class="p-4 border rounded-4 h-100">
            <p class="mb-2">“{{ q.text }}”</p>
            <footer class="small text-body-secondary">— {{ q.by }}</footer>
          </blockquote>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup>
defineProps({ title:String })
const quotes = [
  { text: '요구사항 변화에도 일정과 품질을 균형 있게 맞춤', by: 'PM, 금융권 리뉴얼' },
  { text: '접근성/반응형/성능을 고려해 완성도를 높임', by: 'UX 리드, 공공기관' }
]
</script>
