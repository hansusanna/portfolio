document.getElementById('year').textContent = new Date().getFullYear();

const swiper = new Swiper('.mySwiper', {
  loop: true,
  slidesPerView: 'auto',
  centeredSlides: true,
  spaceBetween: 16, // 1rem
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
  on: {
    // center slide emphasis (scale effect)
    slideChangeTransitionStart() {
      document.querySelectorAll('.mySwiper .swiper-slide').forEach((el) => {
        el.style.transform = 'scale(0.95)';
      });
      const active = document.querySelector('.mySwiper .swiper-slide-active');
      if (active) active.style.transform = 'scale(1.05)';
    },
  },
});
