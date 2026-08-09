// City Care Hospital - main.js
// Handles mobile nav toggle (shared across all pages)

document.addEventListener('DOMContentLoaded', function () {
  const toggleBtn = document.querySelector('.menu-toggle');
  const navList = document.querySelector('nav ul');

  if (toggleBtn && navList) {
    toggleBtn.addEventListener('click', function () {
      navList.classList.toggle('show');
      const expanded = navList.classList.contains('show');
      toggleBtn.setAttribute('aria-expanded', expanded);
    });
  }

  // ---------- Gallery Lightbox ----------
  const thumbnails = document.querySelectorAll('.gallery-item img');
  const lightbox = document.getElementById('lightbox');

  if (thumbnails.length > 0 && lightbox) {
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const closeBtn = document.querySelector('.lightbox-close');

    thumbnails.forEach(function (thumb) {
      thumb.addEventListener('click', function () {
        lightbox.classList.add('open');
        lightboxImg.src = thumb.src;
        lightboxImg.alt = thumb.alt;
        lightboxCaption.textContent = thumb.alt;
        lightbox.setAttribute('aria-hidden', 'false');
      });
    });

    function closeLightbox() {
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', closeLightbox);
    }
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeLightbox();
    });
  }

  // ---------- Contact Form Validation ----------
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const feedback = document.getElementById('form-feedback');
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!name || !email || !message) {
        feedback.textContent = 'Please fill in all required fields.';
        feedback.className = 'form-feedback error';
        return;
      }
      if (!emailPattern.test(email)) {
        feedback.textContent = 'Please enter a valid email address.';
        feedback.className = 'form-feedback error';
        return;
      }
      feedback.textContent = 'Thank you! Your message has been sent successfully. We will get back to you soon.';
      feedback.className = 'form-feedback success';
      contactForm.reset();
    });
  }

  // ---------- Appointment Form Validation ----------
  const appointmentForm = document.getElementById('appointment-form');
  if (appointmentForm) {
    appointmentForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const feedback = document.getElementById('appointment-feedback');
      const name = document.getElementById('patient-name').value.trim();
      const phone = document.getElementById('patient-phone').value.trim();
      const dept = document.getElementById('department').value;
      const date = document.getElementById('preferred-date').value;
      const phonePattern = /^[0-9+()\s-]{6,}$/;

      if (!name || !phone || !dept || !date) {
        feedback.textContent = 'Please complete all required fields.';
        feedback.className = 'form-feedback error';
        return;
      }
      if (!phonePattern.test(phone)) {
        feedback.textContent = 'Please enter a valid phone number.';
        feedback.className = 'form-feedback error';
        return;
      }
      feedback.textContent = 'Appointment request received! Our team will call you to confirm your booking.';
      feedback.className = 'form-feedback success';
      appointmentForm.reset();
    });
  }
});
