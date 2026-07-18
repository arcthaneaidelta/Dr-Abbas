/* ============================================================
   CURSOR — Desktop only, subtle magnetic attraction
   "Precision Minimalism" — The cursor almost disappears
   ============================================================ */

(function() {
  'use strict';

  // Only initialize on non-touch devices
  if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) {
    return; // Touch device, no custom cursor needed
  }
  
  // Note: The PRD specifies very subtle cursor enhancement, not a giant glowing circle.
  // Implementing this via CSS hover states (scale, brightness) on the interactive elements
  // is often smoother and more native than overriding the cursor entirely, which can cause lag.
  // 
  // For the specific "magnetic attraction", we will add a small movement to elements
  // themselves when hovered, creating the illusion of magnetism without cursor lag.
  
  const magneticElements = document.querySelectorAll('.btn, .card, .nav__link');
  
  magneticElements.forEach(elem => {
    elem.addEventListener('mousemove', (e) => {
      const rect = elem.getBoundingClientRect();
      // Calculate cursor position relative to the center of the element
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      // Calculate magnetic pull (subtle)
      let strength = 2;
      if (elem.classList.contains('btn')) strength = 3;
      if (elem.tagName === 'IMG') strength = 1;
      
      const moveX = (x / (rect.width / 2)) * strength;
      const moveY = (y / (rect.height / 2)) * strength;
      
      elem.style.transform = `translate(${moveX}px, ${moveY}px) scale(1.02)`;
    });
    
    elem.addEventListener('mouseleave', () => {
      // Reset transform cleanly
      elem.style.transform = '';
    });
  });

})();
