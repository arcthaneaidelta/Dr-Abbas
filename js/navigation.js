/* ============================================================
   NAVIGATION — The concierge of the website
   "Precision Minimalism" — Elegant scroll states and mobile menu
   ============================================================ */

(function() {
  'use strict';

  const nav = document.querySelector('.nav');
  const hamburger = document.querySelector('.nav__hamburger');
  const mobileMenu = document.querySelector('.nav__mobile-menu');
  const scrollProgress = document.querySelector('.scroll-progress');
  
  if (!nav) return;

  // Scroll states
  function handleScroll() {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    
    // Update progress bar
    if (scrollProgress && docHeight > 0) {
      const progress = Math.min(1, Math.max(0, scrollY / docHeight));
      scrollProgress.style.transform = `scaleX(${progress})`;
    }

    // Update nav styling based on scroll depth
    if (scrollY > 50) {
      nav.classList.add('nav--solid');
      nav.classList.remove('nav--transparent');
    } else {
      nav.classList.remove('nav--solid');
      nav.classList.add('nav--transparent');
    }

    // Shrink nav slightly after further scrolling (luxury detail)
    if (scrollY > 300) {
      nav.classList.add('nav--scrolled');
    } else {
      nav.classList.remove('nav--scrolled');
    }
  }

  // Mobile menu toggle
  function toggleMobileMenu() {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    
    // Prevent scrolling when menu is open
    if (mobileMenu.classList.contains('active')) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }

  // Smooth scroll for anchor links
  function handleSmoothScroll(e) {
    const targetId = this.getAttribute('href');
    if (!targetId || targetId === '#' || !targetId.startsWith('#')) return;
    
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      e.preventDefault();
      
      // Close mobile menu if open
      if (mobileMenu.classList.contains('active')) {
        toggleMobileMenu();
      }

      // Calculate offset (account for fixed nav)
      const navHeight = nav.offsetHeight;
      const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navHeight;
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  }

  // Event Listeners
  window.addEventListener('scroll', handleScroll, { passive: true });
  
  if (hamburger) {
    hamburger.addEventListener('click', toggleMobileMenu);
  }
  
  // Attach smooth scroll to all local anchors
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', handleSmoothScroll);
  });

  // Initial check
  handleScroll();
})();
