document.getElementById('year').textContent = new Date().getFullYear();

const swiper = new Swiper('.mySwiper', {
  loop: true,
  slidesPerView: 'auto',
  centeredSlides: true,
  spaceBetween: 16,
  pagination: { el: '.swiper-pagination', clickable: true },
  navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
  autoplay: { delay: 3000, disableOnInteraction: false },
  on:{
    slideChangeTransitionStart(){
      document.querySelectorAll('.mySwiper .swiper-slide').forEach(el=>el.style.transform='scale(0.95)');
      const active=document.querySelector('.mySwiper .swiper-slide-active');
      if(active) active.style.transform='scale(1.05)';
    }
  }
});

// Lang buttons
document.getElementById('lang-ko').addEventListener('click', ()=>{ i18nLoad('ko') });
document.getElementById('lang-en').addEventListener('click', ()=>{ i18nLoad('en') });

// Initial load
i18nLoad('ko');
