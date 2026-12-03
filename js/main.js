$(document).ready(function () {
  if (!document.getElementById('visual_wrap')) return;

  new Swiper('#visual_wrap', {
    effect: 'fade',
    spaceBetween: 0,
    centeredSlides: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
    loop: false,
    speed: 500,
  });
});
