/**
 * RAKHI'S MAKEOVERS .2ND — Main JavaScript
 * Core functionality, navigation, animations, utilities
 */

(function () {
  'use strict';

  /* ========== CONFIG — Edit business details here ========== */
  const CONFIG = {
    phone: '+91 8448498489',
    phoneDisplay: '+91 8448498489',
    whatsapp: '+91 8448498489',
    email: 'info@rakhismakeovers.com',
    address: 'A-2/64,first floor Main Market,sector 17,Rohini,Delhi,110089',
    mapUrl: 'https://maps.google.com/?q=123+Beauty+Lane+Mumbai',
    instagram: 'https://instagram.com/rakhismakeovers',
    facebook: 'https://facebook.com/rakhismakeovers',
    googleReviews: 'https://g.page/r/rakhismakeovers/review'
  };

  window.SALON_CONFIG = CONFIG;

  /* ========== DOM Ready ========== */
  document.addEventListener('DOMContentLoaded', init);

  function init() {
    initLoader();
    initNavbar();
    initThemeToggle();
    initSearchPopup();
    initSmoothScroll();
    initCounters();
    initBackToTop();
    initFloatingButtons();
    initCookieConsent();
    initNewsletter();
    initRippleEffect();
    initActiveNavLink();
    setContactLinks();
  }

  /* ========== Loading Screen ========== */
  function initLoader() {
    const loader = document.getElementById('loader');
    if (!loader) return;

    window.addEventListener('load', () => {
      setTimeout(() => {
        loader.classList.add('hidden');
        document.body.classList.remove('loading');
      }, 800);
    });
  }

  /* ========== Sticky Navbar ========== */
  function initNavbar() {
    const navbar = document.querySelector('.navbar-custom');
    if (!navbar) return;

    const toggleScrolled = () => {
      if (window.scrollY > 60) {
        navbar.classList.add('scrolled');
      } else if (!navbar.classList.contains('inner-page')) {
        navbar.classList.remove('scrolled');
      }
    };

    window.addEventListener('scroll', toggleScrolled, { passive: true });
    toggleScrolled();

    // Close mobile menu on link click
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const navCollapse = document.querySelector('.navbar-collapse');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (navCollapse && navCollapse.classList.contains('show')) {
          const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
          if (bsCollapse) bsCollapse.hide();
        }
      });
    });
  }

  /* ========== Dark Mode Toggle ========== */
  function initThemeToggle() {
    const toggle = document.querySelector('.theme-toggle');
    if (!toggle) return;

    const savedTheme = localStorage.getItem('salon-theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(toggle, savedTheme);

    toggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('salon-theme', next);
      updateThemeIcon(toggle, next);
    });
  }

  function updateThemeIcon(btn, theme) {
    const icon = btn.querySelector('i');
    if (icon) {
      icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
  }

  /* ========== Search Popup ========== */
  function initSearchPopup() {
    const popup = document.getElementById('searchPopup');
    const toggle = document.querySelector('.search-toggle');
    const closeBtn = document.querySelector('.search-close');
    const input = document.getElementById('searchInput');
    const results = document.getElementById('searchResults');

    if (!popup || !toggle) return;

    const searchData = [
      { title: 'Home', url: 'index.html' },
      { title: 'About Us', url: 'about.html' },
      { title: 'Services', url: 'services.html' },
      { title: 'Gallery', url: 'gallery.html' },
      { title: 'Packages', url: 'packages.html' },
      { title: 'Book Appointment', url: 'appointment.html' },
      { title: 'Contact', url: 'contact.html' },
      { title: 'Hair Cut', url: 'services.html#hair-cut' },
      { title: 'Bridal Makeup', url: 'services.html#bridal-makeup' },
      { title: 'Facial', url: 'services.html#facial' },
      { title: 'Packages & Pricing', url: 'packages.html' }
    ];

    toggle.addEventListener('click', () => popup.classList.add('active'));
    closeBtn?.addEventListener('click', closeSearch);
    popup.addEventListener('click', (e) => {
      if (e.target === popup) closeSearch();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeSearch();
    });

    input?.addEventListener('input', () => {
      const query = input.value.trim().toLowerCase();
      if (query.length < 2) {
        results.classList.remove('active');
        results.innerHTML = '';
        return;
      }

      const filtered = searchData.filter(item =>
        item.title.toLowerCase().includes(query)
      );

      if (filtered.length) {
        results.innerHTML = filtered.map(item =>
          `<a href="${item.url}" class="search-result-item d-block">${item.title}</a>`
        ).join('');
        results.classList.add('active');
      } else {
        results.innerHTML = '<div class="search-result-item">No results found</div>';
        results.classList.add('active');
      }
    });

    function closeSearch() {
      popup.classList.remove('active');
      if (input) input.value = '';
      results?.classList.remove('active');
    }
  }

  /* ========== Smooth Scroll ========== */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  /* ========== Animated Counters ========== */
  function initCounters() {
    const counters = document.querySelectorAll('.counter-number');
    if (!counters.length) return;

    const animateCounter = (el) => {
      const target = parseInt(el.getAttribute('data-target'), 10);
      const suffix = el.getAttribute('data-suffix') || '';
      const prefix = el.getAttribute('data-prefix') || '';
      const duration = 2000;
      const start = performance.now();

      const update = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = Math.floor(eased * target);
        el.textContent = prefix + value.toLocaleString() + suffix;

        if (progress < 1) requestAnimationFrame(update);
      };

      requestAnimationFrame(update);
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
  }

  /* ========== Back to Top ========== */
  function initBackToTop() {
    const btn = document.getElementById('backToTop');
    if (!btn) return;

    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        btn.classList.add('visible');
      } else {
        btn.classList.remove('visible');
      }
    }, { passive: true });

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ========== Floating Buttons ========== */
  function initFloatingButtons() {
    const callBtn = document.querySelector('.float-call');
    const waBtn = document.querySelector('.float-whatsapp');

    if (callBtn) {
      callBtn.href = `tel:${CONFIG.phone}`;
      callBtn.setAttribute('aria-label', 'Call us');
    }

    if (waBtn) {
      waBtn.href = `https://wa.me/${CONFIG.whatsapp}?text=Hi!%20I%20would%20like%20to%20book%20an%20appointment%20at%20RAKHI'S%20MAKEOVERS%20.2ND`;
      waBtn.setAttribute('target', '_blank');
      waBtn.setAttribute('rel', 'noopener noreferrer');
      waBtn.setAttribute('aria-label', 'Chat on WhatsApp');
    }
  }

  /* ========== Cookie Consent ========== */
  function initCookieConsent() {
    const banner = document.getElementById('cookieConsent');
    const acceptBtn = document.getElementById('acceptCookies');
    if (!banner) return;

    if (!localStorage.getItem('cookies-accepted')) {
      setTimeout(() => banner.classList.add('show'), 1500);
    }

    acceptBtn?.addEventListener('click', () => {
      localStorage.setItem('cookies-accepted', 'true');
      banner.classList.remove('show');
    });
  }

  /* ========== Newsletter ========== */
  function initNewsletter() {
    const form = document.getElementById('newsletterForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = form.querySelector('input[type="email"]');
      const email = emailInput?.value.trim();

      if (!email || !isValidEmail(email)) {
        alert('Please enter a valid email address.');
        return;
      }

      showSuccessModal('Thank You!', 'You have been subscribed to our newsletter.');
      form.reset();
    });
  }

  /* ========== Ripple Effect ========== */
  function initRippleEffect() {
    document.querySelectorAll('.btn-rose, .btn-outline-rose').forEach(btn => {
      btn.addEventListener('click', function (e) {
        const rect = this.getBoundingClientRect();
        const ripple = document.createElement('span');
        ripple.style.cssText = `
          position:absolute;border-radius:50%;background:rgba(255,255,255,0.4);
          width:100px;height:100px;margin-top:-50px;margin-left:-50px;
          animation:rippleAnim 0.6s ease-out;pointer-events:none;
          left:${e.clientX - rect.left}px;top:${e.clientY - rect.top}px;
        `;
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
      });
    });

    if (!document.getElementById('rippleStyle')) {
      const style = document.createElement('style');
      style.id = 'rippleStyle';
      style.textContent = '@keyframes rippleAnim{to{transform:scale(4);opacity:0}}';
      document.head.appendChild(style);
    }
  }

  /* ========== Active Nav Link ========== */
  function initActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
      const href = link.getAttribute('href');
      if (href === currentPage || (currentPage === '' && href === 'index.html')) {
        link.classList.add('active');
      }
    });
  }

  /* ========== Set Contact Links ========== */
  function setContactLinks() {
    document.querySelectorAll('[data-phone]').forEach(el => {
      el.href = `tel:${CONFIG.phone}`;
      if (el.textContent.trim() === '' || el.hasAttribute('data-phone-display')) {
        el.textContent = CONFIG.phoneDisplay;
      }
    });

    document.querySelectorAll('[data-whatsapp]').forEach(el => {
      el.href = `https://wa.me/${CONFIG.whatsapp}?text=Hi!%20I%20would%20like%20to%20book%20an%20appointment.`;
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener noreferrer');
    });

    document.querySelectorAll('[data-email]').forEach(el => {
      el.href = `mailto:${CONFIG.email}`;
      if (el.hasAttribute('data-email-display')) {
        el.textContent = CONFIG.email;
      }
    });

    document.querySelectorAll('[data-directions]').forEach(el => {
      el.href = CONFIG.mapUrl;
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener noreferrer');
    });

    document.querySelectorAll('[data-instagram]').forEach(el => {
      el.href = CONFIG.instagram;
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener noreferrer');
    });

    document.querySelectorAll('[data-facebook]').forEach(el => {
      el.href = CONFIG.facebook;
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener noreferrer');
    });

    document.querySelectorAll('[data-google-reviews]').forEach(el => {
      el.href = CONFIG.googleReviews;
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener noreferrer');
    });
  }

  /* ========== Utilities ========== */
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  window.showSuccessModal = function (title, message) {
    const modal = document.getElementById('successModal');
    if (!modal) return;

    const titleEl = modal.querySelector('.success-title');
    const msgEl = modal.querySelector('.success-message');
    if (titleEl) titleEl.textContent = title;
    if (msgEl) msgEl.textContent = message;

    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');

    const closeModal = () => {
      modal.classList.remove('active');
      modal.setAttribute('aria-hidden', 'true');
    };

    modal.querySelector('.success-close')?.addEventListener('click', closeModal, { once: true });
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    }, { once: true });
  };

  window.isValidEmail = isValidEmail;

  /* ========== Initialize AOS ========== */
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 80
    });
  }
})();
