<template>
  <header class="navbar sticky-top bg-white border-bottom">
    <div class="container d-flex align-items-center justify-content-between">
      <a class="navbar-brand fw-bold" href="#">{{ brand }}</a>
      <div class="d-flex gap-2">
        <button class="btn btn-sm btn-outline-secondary" @click="$emit('switch','ko')">KO</button>
        <button class="btn btn-sm btn-outline-secondary" @click="$emit('switch','en')">EN</button>
      </div>
    </div>
  </header>
</template>
<script setup>
defineProps({ brand:String, nav:Object, lang:String })
</script>
