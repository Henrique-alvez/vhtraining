/**
 * VH Training Center - 3D Tilt & Specular Reflection Engine
 */

class TiltCard {
  constructor(element, options = {}) {
    this.el = element;
    this.options = Object.assign({
      maxTilt: 12,
      perspective: 1000,
      scale: 1.02,
      speed: 400
    }, options);

    this.glow = this.el.querySelector('.service-glow-follow');
    this.bindEvents();
  }

  bindEvents() {
    this.onMouseEnter = this.handleMouseEnter.bind(this);
    this.onMouseMove = this.handleMouseMove.bind(this);
    this.onMouseLeave = this.handleMouseLeave.bind(this);

    this.el.addEventListener('mouseenter', this.onMouseEnter);
    this.el.addEventListener('mousemove', this.onMouseMove);
    this.el.addEventListener('mouseleave', this.onMouseLeave);
  }

  handleMouseEnter() {
    this.el.style.transition = 'none';
  }

  handleMouseMove(e) {
    const rect = this.el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const tiltX = ((y - centerY) / centerY) * -this.options.maxTilt;
    const tiltY = ((x - centerX) / centerX) * this.options.maxTilt;

    this.el.style.transform = `perspective(${this.options.perspective}px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) scale3d(${this.options.scale}, ${this.options.scale}, ${this.options.scale})`;

    if (this.glow) {
      this.glow.style.left = `${x}px`;
      this.glow.style.top = `${y}px`;
    }
  }

  handleMouseLeave() {
    this.el.style.transition = `transform ${this.options.speed}ms cubic-bezier(0.16, 1, 0.3, 1)`;
    this.el.style.transform = `perspective(${this.options.perspective}px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
  }
}

function initTilt() {
  if (window.matchMedia('(pointer: fine)').matches && window.innerWidth > 1024) {
    const cards = document.querySelectorAll('.service-card, .tilt-target');
    cards.forEach(card => new TiltCard(card));
  }
}

window.initTilt = initTilt;
