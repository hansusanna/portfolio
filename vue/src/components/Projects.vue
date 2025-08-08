<template>
  <section id="projects" class="py-5">
    <div class="container">
      <h2 class="h2 fw-bold mb-4">{{ title }}</h2>
      <div class="row g-4">
        <div v-for="(item,idx) in list" :key="idx" class="col-12 col-md-6 col-lg-4">
          <article class="card h-100 shadow-sm project-card">
            <img :src="item.thumb" class="card-img-top" :alt="item.title" />
            <div class="card-body d-flex flex-column gap-2">
              <h3 class="h5 card-title">{{ item.title }}</h3>
              <p class="card-text small text-body-secondary">{{ item.desc }}</p>
              <ul class="list-inline small m-0">
                <li v-for="(t,i) in item.tags" :key="i" class="list-inline-item badge text-bg-light">{{ t }}</li>
              </ul>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup>
defineProps({ title:String, list:Array })
</script>
