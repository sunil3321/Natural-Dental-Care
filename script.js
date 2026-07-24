/* =====================================================
   Natural Dental Care - script.js
   Interactive UI Logic
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Navbar scroll effect ──────────────────────── */
  const navbar = document.getElementById('navbar');
  const scrollTopBtn = document.getElementById('scroll-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    if (window.scrollY > 400) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
    updateActiveNav();
  }, { passive: true });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ── Active nav links on scroll ───────────────── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

  function updateActiveNav() {
    const scrollPos = window.scrollY + 120;
    sections.forEach(section => {
      if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + section.id) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  /* ── Mobile nav ────────────────────────────────── */
  const hamburger = document.getElementById('nav-hamburger');
  const mobileOverlay = document.getElementById('mobile-nav-overlay');
  const mobileClose = document.getElementById('mobile-nav-close');
  const mobileLinks = document.querySelectorAll('.mobile-nav-panel a');

  function openMobileNav() {
    mobileOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeMobileNav() {
    mobileOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', openMobileNav);
  mobileClose.addEventListener('click', closeMobileNav);
  mobileOverlay.addEventListener('click', e => {
    if (e.target === mobileOverlay) closeMobileNav();
  });
  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMobileNav);
  });

  /* ── Smooth scroll for anchor links ───────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ── Services Tab Switcher ─────────────────────── */
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.service-tab-panel');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanels.forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('tab-' + target).classList.add('active');
    });
  });

  /* ── Gallery Slider ────────────────────────────── */
  const galTrack = document.getElementById('gallery-track');
  const galSlides = document.querySelectorAll('.gallery-slide');
  const galDots = document.querySelectorAll('.g-dot');
  const galPrevBtn = document.getElementById('gal-prev');
  const galNextBtn = document.getElementById('gal-next');
  let currentGalSlide = 0;

  if (galTrack && galSlides.length > 0) {
    function goToGalSlide(idx) {
      currentGalSlide = (idx + galSlides.length) % galSlides.length;
      galTrack.style.transform = `translateX(-${currentGalSlide * 100}%)`;
      galDots.forEach((d, i) => d.classList.toggle('active', i === currentGalSlide));
    }

    galPrevBtn.addEventListener('click', () => goToGalSlide(currentGalSlide - 1));
    galNextBtn.addEventListener('click', () => goToGalSlide(currentGalSlide + 1));
    galDots.forEach((dot, i) => dot.addEventListener('click', () => goToGalSlide(i)));
  }

  const galleryItems = document.querySelectorAll('.gallery-item');

  /* ── Lightbox ──────────────────────────────────── */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const imgSrc = item.querySelector('img').src;
      const altText = item.querySelector('img').alt;
      lightboxImg.src = imgSrc;
      lightboxImg.alt = altText;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeLightbox();
      closeModal();
      closeMobileNav();
    }
  });

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    lightboxImg.src = '';
  }

  /* ── Testimonials Slider ───────────────────────── */
  const track = document.getElementById('testimonials-track');
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.t-dot');
  const prevBtn = document.getElementById('test-prev');
  const nextBtn = document.getElementById('test-next');
  let currentSlide = 0;
  let autoplayInterval;

  function goToSlide(idx) {
    currentSlide = (idx + slides.length) % slides.length;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));
  }

  prevBtn.addEventListener('click', () => { goToSlide(currentSlide - 1); resetAutoplay(); });
  nextBtn.addEventListener('click', () => { goToSlide(currentSlide + 1); resetAutoplay(); });
  dots.forEach((dot, i) => dot.addEventListener('click', () => { goToSlide(i); resetAutoplay(); }));

  function startAutoplay() {
    autoplayInterval = setInterval(() => goToSlide(currentSlide + 1), 5000);
  }
  function resetAutoplay() {
    clearInterval(autoplayInterval);
    startAutoplay();
  }
  startAutoplay();

  /* ── Booking Modal ─────────────────────────────── */
  const modalOverlay = document.getElementById('modal-overlay');
  const bookingBtns = document.querySelectorAll('[data-open-modal]');
  const modalCloseBtn = document.getElementById('modal-close');
  const bookingForm = document.getElementById('booking-form');
  const modalSuccess = document.getElementById('modal-success');

  function openModal() {
    modalOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    bookingForm.style.display = '';
    modalSuccess.style.display = 'none';
  }
  function closeModal() {
    modalOverlay.classList.remove('open');
    document.body.style.overflow = '';
    bookingForm.reset();
  }

  bookingBtns.forEach(btn => btn.addEventListener('click', openModal));
  modalCloseBtn.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', e => {
    if (e.target === modalOverlay) closeModal();
  });

  bookingForm.addEventListener('submit', e => {
    e.preventDefault();
    const submitBtn = bookingForm.querySelector('.form-submit');
    submitBtn.textContent = 'Booking...';
    submitBtn.disabled = true;
    setTimeout(() => {
      bookingForm.style.display = 'none';
      modalSuccess.style.display = 'block';
    }, 1200);
    setTimeout(() => closeModal(), 4000);
  });

  /* ── Scroll Reveal (Intersection Observer) ──── */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => revealObserver.observe(el));

  /* ── Counter Animation (Hero Stats) ────────────── */
  const counters = document.querySelectorAll('.count-up');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => counterObserver.observe(counter));

  function animateCounter(el) {
    const target = parseInt(el.dataset.target);
    const duration = 1800;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = Math.floor(current) + (el.dataset.suffix || '');
      if (current >= target) clearInterval(timer);
    }, 16);
  }

  /* ── FAQ accordion smooth ──────────────────────── */
  document.querySelectorAll('.faq-item').forEach(item => {
    item.addEventListener('toggle', () => {
      if (item.open) {
        document.querySelectorAll('.faq-item[open]').forEach(other => {
          if (other !== item) other.removeAttribute('open');
        });
      }
    });
  });

  /* ── Hero image carousel (subtle) ─────────────── */
  // Simple auto-background image cycling if multiple images
  const heroBgImages = [
    'https://images.jdmagicbox.com/comp/warangal/k3/9999px870.x870.220106175829.z5k3/catalogue/-ut617t0f38.jpg',
    'https://images.jdmagicbox.com/comp/warangal/v5/9999px870.x870.230316200003.y3v5/catalogue/natural-dental-care-hanamkonda-warangal-dentists-bb1xjl1r82.jpg',
    'hero.jpg'
  ];
  const heroImg = document.getElementById('hero-main-img');
  let heroIdx = 0;
  if (heroImg) {
    setInterval(() => {
      heroIdx = (heroIdx + 1) % heroBgImages.length;
      heroImg.style.opacity = '0';
      setTimeout(() => {
        heroImg.src = heroBgImages[heroIdx];
        heroImg.style.opacity = '1';
      }, 400);
    }, 6000);
    heroImg.style.transition = 'opacity 0.4s ease';
  }

  /* ── Contact Quick Message Form ────────────────── */
  const quickForm = document.getElementById('contact-quick-form');
  const quickSuccess = document.getElementById('quick-form-success');

  if (quickForm) {
    quickForm.addEventListener('submit', e => {
      e.preventDefault();
      const submitBtn = quickForm.querySelector('.btn-submit-message');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;

      setTimeout(() => {
        quickForm.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        quickSuccess.style.display = 'block';

        // Hide success message after 4 seconds
        setTimeout(() => {
          quickSuccess.style.display = 'none';
        }, 4000);
      }, 1000);
    });
  }

});
