/* ===== Preloader ===== */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('preloader').classList.add('hidden');
    initAnimations();
  }, 1200);
});

/* ===== Smooth Scroll (Lenis) ===== */
const lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
requestAnimationFrame(raf);

/* ===== Navbar Scroll ===== */
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 80);
});

/* Smooth anchor links */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    if (target) lenis.scrollTo(target, { offset: -60 });
    // close mobile nav
    document.querySelector('.mobile-nav')?.classList.remove('active');
    document.querySelector('.hamburger')?.classList.remove('active');
  });
});

/* ===== Hamburger ===== */
const hamburger = document.querySelector('.hamburger');
const mobileNav = document.querySelector('.mobile-nav');
hamburger?.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  mobileNav.classList.toggle('active');
});

/* ===== GSAP + ScrollTrigger Animations ===== */
gsap.registerPlugin(ScrollTrigger);

function initAnimations() {
  /* Hero entrance */
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  tl.to('.hero-tag', { opacity: 1, y: 0, duration: 0.8, delay: 0.2 })
    .to('.hero-title', { opacity: 1, y: 0, duration: 1 }, '-=0.4')
    .to('.hero-sub', { opacity: 1, y: 0, duration: 0.8 }, '-=0.5')
    .to('.hero-btn', { opacity: 1, y: 0, duration: 0.8 }, '-=0.4');

  /* Set initial states */
  gsap.set(['.hero-tag', '.hero-title', '.hero-sub', '.hero-btn'], { y: 30 });

  /* Hero parallax */
  gsap.to('.hero-bg', {
    y: '25%',
    ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
  });

  /* About section */
  gsap.from('.about-text .section-tag', {
    x: 60, opacity: 0, duration: 1,
    scrollTrigger: { trigger: '.about-text', start: 'top 75%' }
  });
  gsap.from('.about-text .section-title', {
    x: 60, opacity: 0, duration: 1, delay: 0.15,
    scrollTrigger: { trigger: '.about-text', start: 'top 75%' }
  });
  gsap.from('.about-text .section-desc', {
    x: 60, opacity: 0, duration: 1, delay: 0.3,
    scrollTrigger: { trigger: '.about-text', start: 'top 75%' }
  });
  gsap.from('.about-stat', {
    y: 30, opacity: 0, duration: 0.8, stagger: 0.15,
    scrollTrigger: { trigger: '.about-stat-row', start: 'top 85%' }
  });

  /* Services cards */
  gsap.from('.service-card', {
    y: 50, opacity: 0, duration: 0.7, stagger: 0.12,
    scrollTrigger: { trigger: '.services-grid', start: 'top 80%' }
  });

  /* Portfolio items */
  gsap.from('.portfolio-item', {
    y: 40, opacity: 0, duration: 0.6, stagger: 0.1,
    scrollTrigger: { trigger: '.portfolio-grid', start: 'top 80%' }
  });

  /* Process steps */
  gsap.from('.step', {
    y: 50, opacity: 0, duration: 0.7, stagger: 0.15,
    scrollTrigger: { trigger: '.process-steps', start: 'top 80%' }
  });

  /* Contact form */
  gsap.from('.contact-inner', {
    y: 40, opacity: 0, duration: 1,
    scrollTrigger: { trigger: '.contact', start: 'top 70%' }
  });
}

/* ===== Swiper Testimonials ===== */
const testimonialSwiper = new Swiper('.testimonials .swiper', {
  slidesPerView: 1,
  spaceBetween: 40,
  loop: true,
  autoplay: { delay: 5000, disableOnInteraction: false },
  speed: 800,
  effect: 'fade',
  fadeEffect: { crossFade: true },
  pagination: { el: '.swiper-pagination', clickable: true }
});

/* ===== Lightbox ===== */
const lightbox = document.getElementById('lightbox');
const lbImg = lightbox?.querySelector('img');
const lbCaption = lightbox?.querySelector('.lightbox-caption');

document.querySelectorAll('.portfolio-item').forEach(item => {
  item.addEventListener('click', () => {
    const img = item.querySelector('img');
    const title = item.querySelector('h4')?.textContent || '';
    if (lbImg) lbImg.src = img.src;
    if (lbCaption) lbCaption.textContent = title;
    lightbox.classList.add('active');
    lenis.stop();
  });
});

function closeLightbox() {
  lightbox?.classList.remove('active');
  lenis.start();
}
lightbox?.addEventListener('click', (e) => {
  if (e.target === lightbox || e.target.closest('.lightbox-close')) closeLightbox();
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });

/* ===== Contact Form ===== */
document.getElementById('contactForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const msg = document.querySelector('.success-msg');
  msg.classList.add('show');
  e.target.reset();
  setTimeout(() => msg.classList.remove('show'), 3000);
});

/* ===== Lazy Loading Images ===== */
if ('IntersectionObserver' in window) {
  const imgObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) {
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
        }
        imgObserver.unobserve(img);
      }
    });
  }, { rootMargin: '200px' });
  document.querySelectorAll('img[data-src]').forEach(img => imgObserver.observe(img));
}

/* ===== Counter Animation ===== */
function animateCounters() {
  document.querySelectorAll('.counter').forEach(el => {
    const target = parseInt(el.getAttribute('data-target'));
    const suffix = el.getAttribute('data-suffix') || '';
    let current = 0;
    const increment = target / 60;
    const update = () => {
      current += increment;
      if (current < target) {
        el.textContent = Math.ceil(current) + suffix;
        requestAnimationFrame(update);
      } else {
        el.textContent = target + suffix;
      }
    };
    update();
  });
}

ScrollTrigger.create({
  trigger: '.about-stat-row',
  start: 'top 85%',
  once: true,
  onEnter: animateCounters
});
