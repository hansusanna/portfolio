<template>
  <section class="py-5 bg-light">
    <div class="container d-flex flex-column flex-lg-row align-items-center gap-4">
      <div class="col-12 col-lg-6 d-flex flex-column gap-3">
        <h1 class="display-5 fw-bold lh-1 hero-title">{{ title }}</h1>
        <p class="lead text-body-secondary">{{ lead }}</p>
        <div class="d-flex gap-2">
          <a href="#projects" class="btn btn-primary btn-lg">Projects</a>
          <a href="#contact" class="btn btn-outline-secondary btn-lg">Contact</a>
        </div>
      </div>
      <div class="col-12 col-lg-6">
        <div class="swiper mySwiper rounded-4 shadow-sm">
          <div class="swiper-wrapper">
            <div class="swiper-slide"><img src="/src/assets/images/project-1.jpg" class="img-fluid w-100" alt="1"/></div>
            <div class="swiper-slide"><img src="/src/assets/images/project-2.jpg" class="img-fluid w-100" alt="2"/></div>
            <div class="swiper-slide"><img src="/src/assets/images/project-3.jpg" class="img-fluid w-100" alt="3"/></div>
          </div>
          <div class="swiper-pagination"></div>
          <div class="swiper-button-prev"></div>
          <div class="swiper-button-next"></div>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup>
defineProps({ title:String, lead:String })
</script>
