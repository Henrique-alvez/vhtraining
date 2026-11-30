/**
 * VH TRAINING CENTER - OFFICIAL PREMIUM INTERACTION & ANIMATION ENGINE
 * Cinema-Grade GSAP & ScrollTrigger Animations | 3D Tilt | Magnetic Buttons
 */

document.addEventListener('DOMContentLoaded', () => {
  const isTouchDevice = window.matchMedia('(pointer: coarse)').matches || window.innerWidth <= 1024;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGSAP = typeof gsap !== 'undefined';

  /* ==========================================================================
     1. HEADER SCROLL & MOBILE DRAWER
     ========================================================================== */
  const header = document.getElementById('siteHeader');
  const handleScroll = () => {
    if (window.scrollY > 30) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link, .mobile-drawer .btn');

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      mobileDrawer.classList.toggle('active');
      document.body.style.overflow = mobileDrawer.classList.contains('active') ? 'hidden' : '';
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        mobileDrawer.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  /* ==========================================================================
     2. CINEMATIC HERO OPENING SEQUENCE (GSAP)
     ========================================================================== */
  if (hasGSAP && !prefersReducedMotion) {
    if (typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
    }

    const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    // Initial hidden states
    gsap.set('.hero-bg-lights', { opacity: 0 });
    gsap.set('.hero-badge', { opacity: 0, y: -15 });
    gsap.set('.hero-word', { y: '120%', opacity: 0, rotate: 2 });
    gsap.set('.hero-subtitle', { opacity: 0, y: 20 });
    gsap.set('.hero-actions .btn', { opacity: 0, y: 20 });
    gsap.set('.hero-visual', { opacity: 0, scale: 1.05, y: 30 });
    gsap.set('.hero-stat-pill', { opacity: 0, scale: 0.8 });

    // Step 1: Lights fade in
    heroTl.to('.hero-bg-lights', { opacity: 1, duration: 1.2, ease: 'power2.inOut' })
      
      // Step 2: Badge and athlete slide in smoothly
      .to('.hero-badge', { opacity: 1, y: 0, duration: 0.6 }, "-=0.8")
      .to('.hero-visual', { opacity: 1, scale: 1, y: 0, duration: 1.1, ease: 'power4.out' }, "-=0.6")

      // Step 3: Title words reveal up from the clipping mask
      .to('.hero-word', {
        y: '0%',
        opacity: 1,
        rotate: 0,
        stagger: 0.07,
        duration: 0.85,
        ease: 'power4.out'
      }, "-=0.8")

      // Step 4: Subtitle and buttons
      .to('.hero-subtitle', { opacity: 1, y: 0, duration: 0.6 }, "-=0.4")
      .to('.hero-actions .btn', {
        opacity: 1,
        y: 0,
        stagger: 0.12,
        duration: 0.55
      }, "-=0.4")

      // Step 5: Floating stat pill pops in with spring back
      .to('.hero-stat-pill', {
        opacity: 1,
        scale: 1,
        duration: 0.6,
        ease: 'back.out(1.7)'
      }, "-=0.2");

    /* ==========================================================================
       3. ADVANCED SCROLLTRIGGER REVEALS ACROSS SECTIONS
       ========================================================================== */
    if (typeof ScrollTrigger !== 'undefined') {
      // Benefits Stagger
      gsap.from('.benefit-card', {
        scrollTrigger: {
          trigger: '.benefits-section',
          start: 'top 85%'
        },
        y: 35,
        opacity: 0,
        stagger: 0.1,
        duration: 0.7,
        ease: 'power3.out'
      });

      // About Section Split Reveal
      gsap.from('.about-visual', {
        scrollTrigger: {
          trigger: '.about-section',
          start: 'top 75%'
        },
        x: -40,
        opacity: 0,
        duration: 0.9,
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

      // Service Cards Stagger & Depth
      gsap.from('.service-card', {
        scrollTrigger: {
          trigger: '.services-grid',
          start: 'top 80%'
        },
        y: 50,
        opacity: 0,
        stagger: 0.12,
        duration: 0.85,
        ease: 'power3.out'
      });

      // Process Section Connecting Laser Line & Step Stagger
      const processProgress = document.getElementById('processProgress');
      ScrollTrigger.create({
        trigger: '.process-section',
        start: 'top 75%',
        onEnter: () => {
          if (processProgress) processProgress.style.width = '100%';
        }
      });

      gsap.from('.process-step', {
        scrollTrigger: {
          trigger: '.process-flex',
          start: 'top 80%'
        },
        y: 40,
        opacity: 0,
        stagger: 0.18,
        duration: 0.8,
        ease: 'power3.out'
      });

      // Testimonials Reveal
      gsap.from('.testimonial-visual-card', {
        scrollTrigger: {
          trigger: '.testimonials-section',
          start: 'top 75%'
        },
        x: -35,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out'
      });

      gsap.from('.testimonial-carousel-container', {
        scrollTrigger: {
          trigger: '.testimonials-section',
          start: 'top 75%'
        },
        x: 35,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out'
      });

      // Stats Numeric Counters on Scroll
      const counters = document.querySelectorAll('.counter');
      counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'), 10) || 0;
        ScrollTrigger.create({
          trigger: counter,
          start: 'top 85%',
          once: true,
          onEnter: () => {
            gsap.to(counter, {
              innerText: target,
              duration: 1.8,
              snap: { innerText: 1 },
              ease: 'power2.out'
            });
          }
        });
      });
    }

  } else {
    // Graceful Fallback if GSAP is blocked or prefers-reduced-motion is on
    document.querySelectorAll('.hero-word, .hero-badge, .hero-subtitle, .hero-actions .btn, .hero-visual, .hero-stat-pill').forEach(el => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
  }

  /* ==========================================================================
     4. INTERACTIVE 3D TILT & SPECULAR SPOTLIGHT (Desktop Only)
     ========================================================================== */
  if (!isTouchDevice) {
    const cards = document.querySelectorAll('.service-card');
    cards.forEach(card => {
      const spotlight = card.querySelector('.service-card-spotlight');

      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const tiltX = ((y - centerY) / centerY) * -9; // Max 9 deg tilt
        const tiltY = ((x - centerX) / centerX) * 9;

        card.style.transform = `perspective(1000px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) translateY(-8px) scale3d(1.02, 1.02, 1.02)`;

        if (spotlight) {
          spotlight.style.left = `${x}px`;
          spotlight.style.top = `${y}px`;
        }
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0) scale3d(1, 1, 1)`;
      });
    });

    /* ==========================================================================
       5. MAGNETIC BUTTONS (Desktop Only)
       ========================================================================== */
    const magneticBtns = document.querySelectorAll('.btn-magnetic');
    magneticBtns.forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.22}px, ${y * 0.22}px) translateY(-2px)`;
      });

      btn.addEventListener('mouseleave', () => {
        btn.style.transform = `translate(0px, 0px) translateY(0)`;
      });
    });
  }

  /* ==========================================================================
     6. ACTIVE NAV LINK ON SCROLL
     ========================================================================== */
  const sections = document.querySelectorAll('section[id]');
  const desktopLinks = document.querySelectorAll('.nav-link');
  
  if ('IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          desktopLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    }, { threshold: 0.35 });

    sections.forEach(sec => navObserver.observe(sec));
  }

  /* ==========================================================================
     7. BOOKING MODAL & DIRECT WHATSAPP DISPATCHER
     ========================================================================== */
  const modal = document.getElementById('bookingModal');
  const closeBtn = document.getElementById('modalCloseBtn');
  const form = document.getElementById('bookingForm');
  const serviceSelect = document.getElementById('serviceSelect');
  const whatsappNumber = "5511999999999";

  const openModal = (service = null) => {
    if (service && serviceSelect) {
      serviceSelect.value = service;
    }
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-open-modal="booking"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const service = btn.getAttribute('data-service');
      openModal(service);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
      closeModal();
    }
  });

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('athleteName').value.trim();
      const phone = document.getElementById('athletePhone').value.trim();
      const service = serviceSelect.value;
      const period = document.getElementById('preferredPeriod').value;

      if (!name || !phone) {
        alert('Por favor, preencha seu nome e WhatsApp.');
        return;
      }

      const message = `⚡ *NOVO AGENDAMENTO | VH TRAINING CENTER*\n\n` +
                      `👤 *Atleta:* ${name}\n` +
                      `📱 *Contato:* ${phone}\n` +
                      `🎯 *Serviço de Interesse:* ${service}\n` +
                      `⏰ *Melhor Período:* ${period}\n\n` +
                      `_Enviado pelo site oficial VH Training Center_`;

      const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
      window.open(waUrl, '_blank');
      closeModal();
      form.reset();
    });
  }

  /* ==========================================================================
     8. DYNAMIC TESTIMONIAL CAROUSEL
     ========================================================================== */
  const testimonials = [
    {
      quote: `"O trabalho desenvolvido na VH Training Center me proporcionou uma evolução física notável dentro de campo. A atenção individualizada aos detalhes e a metodologia aplicada fazem total diferença na minha velocidade e recuperação pós-jogo."`,
      author: "Depoimento de atleta",
      tag: "Performance no Futebol"
    },
    {
      quote: `"Após um período de lesão, a reabilitação esportiva na VH Training Center me devolveu a confiança necessária para competir em alto nível novamente. Um atendimento de altíssimo padrão e profissionais extremamente dedicados."`,
      author: "Depoimento de atleta",
      tag: "Reabilitação & Preparação"
    },
    {
      quote: `"A avaliação inicial e o planejamento sob medida elevaram minha potência muscular e resistência a outro patamar. Para quem busca resultado de verdade e profissionalismo, a VH Training Center é a melhor escolha."`,
      author: "Depoimento de atleta",
      tag: "Preparação Física"
    }
  ];

  let currentTestimonial = 0;
  const quoteEl = document.getElementById('testimonialQuote');
  const authorEl = document.getElementById('testimonialAuthor');
  const tagEl = document.getElementById('testimonialTag');
  const dots = document.querySelectorAll('.carousel-dot');
  const prevBtn = document.getElementById('prevTestimonial');
  const nextBtn = document.getElementById('nextTestimonial');

  function renderTestimonial(index) {
    if (!quoteEl) return;
    currentTestimonial = index;
    if (currentTestimonial >= testimonials.length) currentTestimonial = 0;
    if (currentTestimonial < 0) currentTestimonial = testimonials.length - 1;

    const data = testimonials[currentTestimonial];
    quoteEl.style.opacity = '0';
    quoteEl.style.transform = 'translateY(8px)';

    setTimeout(() => {
      quoteEl.innerText = data.quote;
      authorEl.innerText = data.author;
      tagEl.innerText = data.tag;
      quoteEl.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
      quoteEl.style.opacity = '1';
      quoteEl.style.transform = 'translateY(0)';
    }, 150);

    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === currentTestimonial);
    });
  }

  if (prevBtn) prevBtn.addEventListener('click', () => renderTestimonial(currentTestimonial - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => renderTestimonial(currentTestimonial + 1));

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => renderTestimonial(idx));
  });

  // Autoplay carousel every 7s with pause on hover
  let carouselTimer = setInterval(() => {
    renderTestimonial(currentTestimonial + 1);
  }, 7000);

  const carouselBox = document.getElementById('testimonialCard');
  if (carouselBox) {
    carouselBox.addEventListener('mouseenter', () => clearInterval(carouselTimer));
    carouselBox.addEventListener('mouseleave', () => {
      clearInterval(carouselTimer);
      carouselTimer = setInterval(() => renderTestimonial(currentTestimonial + 1), 7000);
    });
  }
});
