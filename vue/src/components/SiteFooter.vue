<template>
  <footer class="py-4 border-top small">
    <div class="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
      <span>© <span>{{ year }}</span> HDFS Brandified</span>
      <ul class="list-inline m-0">
        <li class="list-inline-item"><a class="link-secondary" href="#top">Top</a></li>
        <li class="list-inline-item"><a class="link-secondary" href="#projects">Projects</a></li>
        <li class="list-inline-item"><a class="link-secondary" href="#contact">Contact</a></li>
      </ul>
    </div>
  </footer>
</template>
<script setup>
const year = new Date().getFullYear()
</script>
