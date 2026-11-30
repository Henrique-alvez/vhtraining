/**
 * VH Training Center - Smooth Testimonial Carousel
 */

class TestimonialCarousel {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    if (!this.container) return;

    this.track = this.container.querySelector('.testimonial-track');
    this.slides = this.container.querySelectorAll('.testimonial-card');
    this.dotsContainer = this.container.querySelector('.carousel-dots');
    this.prevBtn = this.container.querySelector('.carousel-prev');
    this.nextBtn = this.container.querySelector('.carousel-next');

    this.currentIndex = 0;
    this.totalSlides = this.slides.length;
    this.autoPlayTimer = null;
    this.autoPlayDelay = 6000;

    // Touch variables
    this.startX = 0;
    this.currentX = 0;
    this.isDragging = false;

    this.init();
  }

  init() {
    this.createDots();
    this.bindEvents();
    this.updateCarousel();
    this.startAutoPlay();
  }

  createDots() {
    if (!this.dotsContainer) return;
    this.dotsContainer.innerHTML = '';
    for (let i = 0; i < this.totalSlides; i++) {
      const dot = document.createElement('button');
      dot.className = `carousel-dot ${i === 0 ? 'active' : ''}`;
      dot.setAttribute('aria-label', `Ir para depoimento ${i + 1}`);
      dot.addEventListener('click', () => {
        this.goToSlide(i);
        this.resetAutoPlay();
      });
      this.dotsContainer.appendChild(dot);
    }
  }

  bindEvents() {
    if (this.prevBtn) {
      this.prevBtn.addEventListener('click', () => {
        this.prevSlide();
        this.resetAutoPlay();
      });
    }

    if (this.nextBtn) {
      this.nextBtn.addEventListener('click', () => {
        this.nextSlide();
        this.resetAutoPlay();
      });
    }

    // Pause on hover
    this.container.addEventListener('mouseenter', () => this.stopAutoPlay());
    this.container.addEventListener('mouseleave', () => this.startAutoPlay());

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      const rect = this.container.getBoundingClientRect();
      const inView = rect.top < window.innerHeight && rect.bottom > 0;
      if (inView) {
        if (e.key === 'ArrowLeft') this.prevSlide();
        if (e.key === 'ArrowRight') this.nextSlide();
      }
    });

    // Touch & Swipe Support
    this.track.addEventListener('touchstart', (e) => {
      this.startX = e.touches[0].clientX;
      this.isDragging = true;
      this.stopAutoPlay();
    }, { passive: true });

    this.track.addEventListener('touchmove', (e) => {
      if (!this.isDragging) return;
      this.currentX = e.touches[0].clientX;
    }, { passive: true });

    this.track.addEventListener('touchend', () => {
      if (!this.isDragging) return;
      this.isDragging = false;
      const diffX = this.startX - this.currentX;
      if (Math.abs(diffX) > 40) {
        if (diffX > 0) {
          this.nextSlide();
        } else {
          this.prevSlide();
        }
      }
      this.startAutoPlay();
    });
  }

  goToSlide(index) {
    this.currentIndex = index;
    if (this.currentIndex >= this.totalSlides) this.currentIndex = 0;
    if (this.currentIndex < 0) this.currentIndex = this.totalSlides - 1;
    this.updateCarousel();
  }

  nextSlide() {
    this.goToSlide(this.currentIndex + 1);
  }

  prevSlide() {
    this.goToSlide(this.currentIndex - 1);
  }

  updateCarousel() {
    if (!this.track) return;
    this.track.style.transform = `translateX(-${this.currentIndex * 100}%)`;

    // Update dots
    const dots = this.dotsContainer ? this.dotsContainer.querySelectorAll('.carousel-dot') : [];
    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === this.currentIndex);
    });
  }

  startAutoPlay() {
    this.stopAutoPlay();
    this.autoPlayTimer = setInterval(() => {
      this.nextSlide();
    }, this.autoPlayDelay);
  }

  stopAutoPlay() {
    if (this.autoPlayTimer) {
      clearInterval(this.autoPlayTimer);
      this.autoPlayTimer = null;
    }
  }

  resetAutoPlay() {
    this.stopAutoPlay();
    this.startAutoPlay();
  }
}

window.TestimonialCarousel = TestimonialCarousel;
