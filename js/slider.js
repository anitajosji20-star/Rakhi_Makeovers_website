/**
 * RAKHI'S MAKEOVERS .2ND — Slider
 * Testimonials Swiper
 */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', init);

  function init() {
    initTestimonialSlider();
    initReviewSlider();
  }

  function initTestimonialSlider() {
    const el = document.querySelector('.testimonial-swiper');
    if (!el || typeof Swiper === 'undefined') return;

    new Swiper('.testimonial-swiper', {
      slidesPerView: 1,
      spaceBetween: 30,
      loop: true,
      autoplay: {
        delay: 5000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true
      },
      pagination: {
        el: '.testimonial-pagination',
        clickable: true
      },
      navigation: {
        nextEl: '.testimonial-next',
        prevEl: '.testimonial-prev'
      },
      effect: 'fade',
      fadeEffect: { crossFade: true },
      a11y: {
        prevSlideMessage: 'Previous testimonial',
        nextSlideMessage: 'Next testimonial'
      }
    });
  }

  function initReviewSlider() {
    const el = document.querySelector('.reviews-swiper');
    if (!el || typeof Swiper === 'undefined') return;

    new Swiper('.reviews-swiper', {
      slidesPerView: 1,
      spaceBetween: 24,
      loop: true,
      autoplay: {
        delay: 4000,
        disableOnInteraction: false
      },
      pagination: {
        el: '.reviews-pagination',
        clickable: true
      },
      breakpoints: {
        576: { slidesPerView: 1 },
        768: { slidesPerView: 2 },
        992: { slidesPerView: 3 }
      }
    });
  }
})();
