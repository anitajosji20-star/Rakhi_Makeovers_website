/**
 * RAKHI'S MAKEOVERS .2ND — Gallery
 * Filter + Lightbox (GLightbox)
 */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', init);

  function init() {
    initGalleryFilter();
    initLightbox();
  }

  /* ========== Gallery Filter ========== */
  function initGalleryFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    if (!filterBtns.length || !galleryItems.length) return;

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');

        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        galleryItems.forEach(item => {
          const category = item.getAttribute('data-category');
          const show = filter === 'all' || category === filter;

          if (show) {
            item.style.display = '';
            item.style.animation = 'fadeIn 0.5s ease';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });

    // Inject fade animation
    if (!document.getElementById('galleryAnimStyle')) {
      const style = document.createElement('style');
      style.id = 'galleryAnimStyle';
      style.textContent = '@keyframes fadeIn{from{opacity:0;transform:scale(0.95)}to{opacity:1;transform:scale(1)}}';
      document.head.appendChild(style);
    }
  }

  /* ========== Lightbox ========== */
  function initLightbox() {
    if (typeof GLightbox !== 'undefined') {
      GLightbox({
        selector: '.glightbox',
        touchNavigation: true,
        loop: true,
        autoplayVideos: false,
        openEffect: 'zoom',
        closeEffect: 'fade',
        cssEffects: {
          fade: { in: 'fadeIn', out: 'fadeOut' },
          zoom: { in: 'zoomIn', out: 'zoomOut' }
        }
      });
    }
  }
})();
