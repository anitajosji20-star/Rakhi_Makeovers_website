/**
 * RAKHI'S MAKEOVERS .2ND — Form Handling
 * Validation + EmailJS Integration
 */

(function () {
  'use strict';

  /* ========== EmailJS Config — Replace with your credentials ========== */
  const EMAILJS_CONFIG = {
    publicKey: 'YOUR_PUBLIC_KEY',
    serviceId: 'YOUR_SERVICE_ID',
    appointmentTemplateId: 'YOUR_APPOINTMENT_TEMPLATE_ID',
    contactTemplateId: 'YOUR_CONTACT_TEMPLATE_ID'
  };

  document.addEventListener('DOMContentLoaded', init);

  function init() {
    initEmailJS();
    initAppointmentForm();
    initContactForm();
    setMinDate();
  }

  function initEmailJS() {
    if (typeof emailjs !== 'undefined' && EMAILJS_CONFIG.publicKey !== 'YOUR_PUBLIC_KEY') {
      emailjs.init(EMAILJS_CONFIG.publicKey);
    }
  }

  function setMinDate() {
    const dateInputs = document.querySelectorAll('input[type="date"]');
    const today = new Date().toISOString().split('T')[0];
    dateInputs.forEach(input => {
      input.setAttribute('min', today);
    });
  }

  /* ========== Validation Helpers ========== */
  function validateField(field) {
    const value = field.value.trim();
    const type = field.getAttribute('data-validate') || field.type;
    const errorEl = field.parentElement.querySelector('.error-message');
    let isValid = true;
    let message = '';

    field.classList.remove('error');

    if (field.hasAttribute('required') && !value) {
      isValid = false;
      message = 'This field is required.';
    } else if (type === 'email' && value && !window.isValidEmail(value)) {
      isValid = false;
      message = 'Please enter a valid email address.';
    } else if (type === 'phone' && value) {
      const phoneRegex = /^[+]?[\d\s-]{10,15}$/;
      if (!phoneRegex.test(value)) {
        isValid = false;
        message = 'Please enter a valid phone number.';
      }
    } else if (type === 'name' && value && value.length < 2) {
      isValid = false;
      message = 'Name must be at least 2 characters.';
    }

    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.toggle('show', !isValid);
    }

    if (!isValid) field.classList.add('error');
    return isValid;
  }

  function validateForm(form) {
    const fields = form.querySelectorAll('[data-validate], [required]');
    let isValid = true;

    fields.forEach(field => {
      if (!validateField(field)) isValid = false;
    });

    return isValid;
  }

  /* ========== Appointment Form ========== */
  function initAppointmentForm() {
    const form = document.getElementById('appointmentForm');
    if (!form) return;

    const fields = form.querySelectorAll('[data-validate], [required]');
    fields.forEach(field => {
      field.addEventListener('blur', () => validateField(field));
      field.addEventListener('input', () => {
        if (field.classList.contains('error')) validateField(field);
      });
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      if (!validateForm(form)) return;

      const submitBtn = form.querySelector('[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

      const formData = {
        name: form.querySelector('[name="name"]').value.trim(),
        phone: form.querySelector('[name="phone"]').value.trim(),
        email: form.querySelector('[name="email"]').value.trim(),
        service: form.querySelector('[name="service"]').value,
        date: form.querySelector('[name="date"]').value,
        time: form.querySelector('[name="time"]').value,
        message: form.querySelector('[name="message"]')?.value.trim() || 'N/A',
        to_email: window.SALON_CONFIG?.email || 'info@rakhismakeovers.com'
      };

      try {
        if (typeof emailjs !== 'undefined' && EMAILJS_CONFIG.publicKey !== 'YOUR_PUBLIC_KEY') {
          await emailjs.send(
            EMAILJS_CONFIG.serviceId,
            EMAILJS_CONFIG.appointmentTemplateId,
            formData
          );
        } else {
          // Fallback: simulate success when EmailJS not configured
          await new Promise(resolve => setTimeout(resolve, 1200));
          console.info('EmailJS not configured. Form data:', formData);
        }

        window.showSuccessModal(
          'Appointment Booked!',
          'Thank you! We have received your appointment request and will confirm shortly via phone or email.'
        );
        form.reset();
        setMinDate();
      } catch (error) {
        console.error('Form submission error:', error);
        alert('Something went wrong. Please call us directly or try again later.');
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
      }
    });
  }

  /* ========== Contact Form ========== */
  function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    const fields = form.querySelectorAll('[data-validate], [required]');
    fields.forEach(field => {
      field.addEventListener('blur', () => validateField(field));
      field.addEventListener('input', () => {
        if (field.classList.contains('error')) validateField(field);
      });
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      if (!validateForm(form)) return;

      const submitBtn = form.querySelector('[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

      const formData = {
        name: form.querySelector('[name="name"]').value.trim(),
        email: form.querySelector('[name="email"]').value.trim(),
        phone: form.querySelector('[name="phone"]')?.value.trim() || 'N/A',
        subject: form.querySelector('[name="subject"]')?.value.trim() || 'General Inquiry',
        message: form.querySelector('[name="message"]').value.trim(),
        to_email: window.SALON_CONFIG?.email || 'info@rakhismakeovers.com'
      };

      try {
        if (typeof emailjs !== 'undefined' && EMAILJS_CONFIG.publicKey !== 'YOUR_PUBLIC_KEY') {
          await emailjs.send(
            EMAILJS_CONFIG.serviceId,
            EMAILJS_CONFIG.contactTemplateId,
            formData
          );
        } else {
          await new Promise(resolve => setTimeout(resolve, 1200));
          console.info('EmailJS not configured. Form data:', formData);
        }

        window.showSuccessModal(
          'Message Sent!',
          'Thank you for contacting us. We will get back to you within 24 hours.'
        );
        form.reset();
      } catch (error) {
        console.error('Contact form error:', error);
        alert('Something went wrong. Please call us directly or try again later.');
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
      }
    });
  }
})();
