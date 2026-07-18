/* ============================================================
   HERO CANVAS BACKGROUND — Slow moving abstract medical particles
   "Precision Minimalism" — Elegant, organic, performance-optimized
   ============================================================ */

(function() {
  'use strict';

  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let animationFrameId;
  let width, height;
  let particles = [];
  const particleCount = 28; // Keep it low and minimal

  const curves = {
    easeOutExpo: (t) => t === 1 ? 1 : 1 - Math.pow(2, -10 * t)
  };

  class Particle {
    constructor() {
      this.reset();
      this.y = Math.random() * height; // Distribute initial state
    }

    reset() {
      this.x = Math.random() * width;
      this.y = height + 10;
      this.size = Math.random() * 2 + 1; // Extremely tiny particles
      this.speed = Math.random() * 0.15 + 0.05; // Extremely slow
      this.opacity = Math.random() * 0.15 + 0.05; // Subtle opacity
      this.amplitude = Math.random() * 30 + 10;
      this.frequency = Math.random() * 0.002 + 0.001;
      this.angle = Math.random() * Math.PI * 2;
    }

    update() {
      this.y -= this.speed;
      this.angle += this.frequency;
      this.xOffset = Math.sin(this.angle) * this.amplitude;

      // Handle wrapping
      if (this.y < -10) {
        this.reset();
      }
    }

    draw() {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      
      // Warm ivory particles for light mode, muted blue-green for dark mode
      const color = isDark ? '107, 159, 143' : '74, 124, 111';
      ctx.beginPath();
      ctx.arc(this.x + this.xOffset, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${color}, ${this.opacity})`;
      ctx.fill();
    }
  }

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  function init() {
    resize();
    particles = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }
  }

  function animate() {
    // Respect reduced motion setting
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      ctx.clearRect(0, 0, width, height);
      return;
    }

    ctx.clearRect(0, 0, width, height);
    
    // Draw very subtle radial glow on background layer
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const gradient = ctx.createRadialGradient(
      width * 0.3, height * 0.3, 0,
      width * 0.3, height * 0.3, Math.max(width, height) * 0.8
    );
    
    if (isDark) {
      gradient.addColorStop(0, 'rgba(26, 26, 28, 0.2)');
      gradient.addColorStop(1, 'rgba(20, 20, 20, 0)');
    } else {
      gradient.addColorStop(0, 'rgba(250, 248, 245, 0.4)');
      gradient.addColorStop(1, 'rgba(240, 237, 232, 0)');
    }
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    particles.forEach(p => {
      p.update();
      p.draw();
    });

    animationFrameId = requestAnimationFrame(animate);
  }

  window.addEventListener('resize', resize);
  init();
  animate();
})();
