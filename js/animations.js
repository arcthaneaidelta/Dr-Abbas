/* ============================================================
   ANIMATIONS — Scroll Reveals & Interactions
   "Precision Minimalism" — Elegant, staggered, cinematic
   ============================================================ */

(function() {
  'use strict';

  // Respect prefers-reduced-motion
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // If reduced motion is requested, immediately show all revealed elements
    document.querySelectorAll('.reveal, .reveal-image').forEach(el => {
      el.classList.add('visible');
    });
    return;
  }

  // Setup Intersection Observer for scroll reveals
  const revealOptions = {
    root: null,
    rootMargin: '0px 0px -10% 0px', // Trigger slightly before it comes into view
    threshold: 0.1
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Unobserve after revealing to prevent repeating animation
        observer.unobserve(entry.target);
      }
    });
  }, revealOptions);

  // Observe all elements with reveal classes
  document.querySelectorAll('.reveal, .reveal-image').forEach(el => {
    revealObserver.observe(el);
  });

  // ── Stats Counter Animation (if applicable) ──
  const countElements = document.querySelectorAll('.hero__trust-number');
  
  if (countElements.length > 0) {
    const countObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = entry.target;
          const endValue = parseInt(target.getAttribute('data-count'), 10);
          if (!isNaN(endValue)) {
            animateValue(target, 0, endValue, 1500);
            observer.unobserve(target);
          }
        }
      });
    }, { threshold: 0.5 });

    countElements.forEach(el => countObserver.observe(el));
  }

  function animateValue(obj, start, end, duration) {
    let startTimestamp = null;
    const easeOutExpo = t => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      const current = Math.floor(start + (end - start) * easeOutExpo(progress));
      
      // Format with plus sign if appropriate
      obj.innerHTML = current + (obj.hasAttribute('data-plus') ? '+' : '');
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        obj.innerHTML = end + (obj.hasAttribute('data-plus') ? '+' : '');
      }
    };
    
    window.requestAnimationFrame(step);
  }

})();
