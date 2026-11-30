/**
 * VH Training Center - Optimized Electric Particle & Speed Lines Engine
 * High-performance, zero-lag canvas with IntersectionObserver
 */

class AthleticParticles {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d', { alpha: true });
    this.particles = [];
    this.isMobile = window.innerWidth < 768;
    this.numParticles = this.isMobile ? 12 : 35;
    this.width = 0;
    this.height = 0;
    this.animationFrameId = null;
    this.isVisible = true;

    this.init();
  }

  init() {
    this.resize();
    window.addEventListener('resize', () => {
      this.isMobile = window.innerWidth < 768;
      this.resize();
    }, { passive: true });

    // Generate particles
    for (let i = 0; i < this.numParticles; i++) {
      this.particles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        length: Math.random() * 35 + 15,
        speed: Math.random() * 2.5 + 1.2,
        opacity: Math.random() * 0.4 + 0.15,
        thickness: Math.random() * 1.5 + 0.5,
        color: Math.random() > 0.4 ? '#086BFF' : '#00D2FF'
      });
    }

    // Performance: Pause canvas when off-screen to save 100% battery and GPU
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          this.isVisible = entry.isIntersecting;
          if (this.isVisible && !this.animationFrameId) {
            this.animate();
          } else if (!this.isVisible && this.animationFrameId) {
            cancelAnimationFrame(this.animationFrameId);
            this.animationFrameId = null;
          }
        });
      }, { threshold: 0.05 });

      observer.observe(this.canvas);
    }

    this.animate();
  }

  resize() {
    if (!this.canvas) return;
    this.width = this.canvas.width = this.canvas.parentElement.offsetWidth || window.innerWidth;
    this.height = this.canvas.height = this.canvas.parentElement.offsetHeight || 450;
  }

  animate() {
    if (!this.isVisible) return;

    this.ctx.clearRect(0, 0, this.width, this.height);

    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      this.ctx.beginPath();
      this.ctx.moveTo(p.x, p.y);
      this.ctx.lineTo(p.x - p.length, p.y + p.length * 0.35);
      this.ctx.strokeStyle = p.color;
      this.ctx.lineWidth = p.thickness;
      this.ctx.globalAlpha = p.opacity;
      this.ctx.stroke();

      // Move particle
      p.x += p.speed * 2;
      p.y -= p.speed * 0.7;

      // Wrap around
      if (p.x > this.width + 50) {
        p.x = -50;
        p.y = Math.random() * this.height;
      }
      if (p.y < -50) {
        p.y = this.height + 50;
        p.x = Math.random() * this.width;
      }
    }

    this.animationFrameId = requestAnimationFrame(() => this.animate());
  }

  destroy() {
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
  }
}

window.AthleticParticles = AthleticParticles;
