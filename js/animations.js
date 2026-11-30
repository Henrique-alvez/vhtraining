/**
 * VH Training Center - Cinematic GSAP & ScrollTrigger Animations
 */

function initAnimations() {
  // Check if GSAP is available
  const hasGSAP = typeof gsap !== 'undefined';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobile = window.innerWidth < 768;

  if (prefersReducedMotion) {
    document.querySelectorAll('.word-animate, .hero-content, .hero-visual-wrapper').forEach(el => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    return;
  }

  /* --------------------------------------------------------------------------
     1. HERO CINEMATIC ENTRANCE SEQUENCE
     -------------------------------------------------------------------------- */
  if (hasGSAP) {
    if (typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
    }

    const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    // Initial states (optimizing transforms for mobile performance)
    gsap.set('.hero-bg', { opacity: 0 });
    gsap.set('.athlete-stage', { opacity: 0, y: isMobile ? 25 : 0, x: isMobile ? 0 : 40, scale: isMobile ? 1 : 0.96 });
    gsap.set('.word-animate', { y: isMobile ? 30 : 50, opacity: 0, rotateX: isMobile ? 0 : -25 });
    gsap.set('.hero-subtitle', { opacity: 0, y: 20 });
    gsap.set('.hero-actions .btn', { opacity: 0, y: 15 });
    gsap.set('.hero-floating-stat', { opacity: 0, scale: 0.85 });

    // Step 1: Background appears gradually
    heroTl.to('.hero-bg', { opacity: 1, duration: isMobile ? 0.8 : 1.2, ease: 'power2.inOut' })

    // Step 2: Athlete enters smoothly
    .to('.athlete-stage', { opacity: 1, x: 0, y: 0, scale: 1, duration: isMobile ? 0.8 : 1.1, ease: 'power3.out' }, "-=0.5")

    // Step 3: Title appears word-by-word
    .to('.word-animate', {
      y: 0,
      opacity: 1,
      rotateX: 0,
      stagger: isMobile ? 0.08 : 0.12,
      duration: isMobile ? 0.6 : 0.85
    }, "-=0.6")

    // Step 4: The word TRANSFORMA receives electric blue neon surge
    .add(() => {
      const transformaEl = document.querySelector('.transforma-glow');
      if (transformaEl) {
        transformaEl.classList.add('anim-neon-pulse');
      }
    }, "-=0.3")

    // Step 5: Subtitle and buttons reveal
    .to('.hero-subtitle', { opacity: 1, y: 0, duration: 0.7 }, "-=0.4")
    .to('.hero-actions .btn', {
      opacity: 1,
      y: 0,
      stagger: 0.15,
      duration: 0.6
    }, "-=0.4")
    .to('.hero-floating-stat', { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.7)' }, "-=0.2");

    /* --------------------------------------------------------------------------
       2. SCROLL TRIGGER ANIMATIONS ACROSS SECTIONS
       -------------------------------------------------------------------------- */
    if (typeof ScrollTrigger !== 'undefined') {
      // Benefits items stagger
      gsap.from('.benefit-item', {
        scrollTrigger: {
          trigger: '.benefits-section',
          start: 'top 85%'
        },
        y: 30,
        opacity: 0,
        stagger: 0.1,
        duration: 0.7,
        ease: 'power2.out'
      });

      // About Section split reveal
      gsap.from('.about-visual', {
        scrollTrigger: {
          trigger: '.about-section',
          start: 'top 75%'
        },
        x: -40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
      });

      gsap.from('.about-content > *', {
        scrollTrigger: {
          trigger: '.about-section',
          start: 'top 75%'
        },
        y: 30,
        opacity: 0,
        stagger: 0.12,
        duration: 0.8,
        ease: 'power3.out'
      });

      // Service Cards Stagger & Depth Reveal
      gsap.from('.service-card', {
        scrollTrigger: {
          trigger: '.services-grid',
          start: 'top 80%'
        },
        y: 50,
        opacity: 0,
        stagger: 0.15,
        duration: 0.85,
        ease: 'power3.out'
      });

      // Process Steps & Connecting Line Reveal
      gsap.from('.process-step', {
        scrollTrigger: {
          trigger: '.process-timeline',
          start: 'top 80%'
        },
        y: 40,
        opacity: 0,
        stagger: 0.2,
        duration: 0.8,
        ease: 'power2.out'
      });

      // Testimonials reveal
      gsap.from('.testimonial-visual-card', {
        scrollTrigger: {
          trigger: '.testimonials-section',
          start: 'top 75%'
        },
        x: -40,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out'
      });

      gsap.from('.testimonial-carousel-wrapper', {
        scrollTrigger: {
          trigger: '.testimonials-section',
          start: 'top 75%'
        },
        x: 40,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out'
      });

      // Stats Counters on Scroll
      const counters = document.querySelectorAll('.counter-number');
      counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'), 10) || 0;
        ScrollTrigger.create({
          trigger: counter,
          start: 'top 85%',
          once: true,
          onEnter: () => {
            gsap.to(counter, {
              innerHTML: target,
              duration: 2,
              snap: { innerHTML: 1 },
              ease: 'power2.out'
            });
          }
        });
      });
    }

  } else {
    // Fallback if GSAP is offline or blocked
    document.querySelectorAll('.word-animate, .hero-content, .hero-visual-wrapper, .service-card, .process-step').forEach(el => {
      el.style.opacity = '1';
      el.style.transform = 'none';
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
  }

  /* --------------------------------------------------------------------------
     3. MAGNETIC BUTTONS (Desktop Only)
     -------------------------------------------------------------------------- */
  if (window.matchMedia('(pointer: fine)').matches && window.innerWidth > 1024) {
    const magneticBtns = document.querySelectorAll('.btn-primary, .btn-secondary, .floating-whatsapp');
    magneticBtns.forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
      });

      btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate(0px, 0px)';
      });
    });
  }
}

window.initAnimations = initAnimations;
