<template>
  <div>
    <HeaderBar :brand="t('brand')" :nav="t('nav')" :lang="lang" @switch="switchLang"/>
    <Hero :title="t('hero.title')" :lead="t('hero.lead')" />
    <Projects :title="t('sections.projects')" :list="projects.list"/>
    <Timeline :title="t('sections.timeline')" />
    <Skills :title="t('sections.skills')" />
    <Testimonials :title="t('sections.testimonials')" />
    <SiteFooter />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import HeaderBar from './components/HeaderBar.vue'
import Hero from './components/Hero.vue'
import Projects from './components/Projects.vue'
import Timeline from './components/Timeline.vue'
import Skills from './components/Skills.vue'
import Testimonials from './components/Testimonials.vue'
import SiteFooter from './components/SiteFooter.vue'
import ko from './i18n/ko.json'
import en from './i18n/en.json'

const dict = { ko, en }
const lang = ref('ko')
const site = ref(dict[lang.value].site)
const projects = ref(dict[lang.value].projects)

function t(path){
  return path.split('.').reduce((o,k)=>o?.[k], site.value)
}
function switchLang(next){
  lang.value = next
  site.value = dict[next].site
  projects.value = dict[next].projects
  document.documentElement.lang = next === 'ko' ? 'ko' : 'en'
}
onMounted(()=>{ document.documentElement.lang = 'ko' })
</script>
