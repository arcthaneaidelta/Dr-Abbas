/* ============================================================
   LOADER — The first luxury moment
   ============================================================ */
(function() {
  'use strict';

  const loader  = document.getElementById('loader');
  const bar     = document.getElementById('loader-bar');
  if (!loader) return;

  // Animate progress bar
  if (bar) {
    requestAnimationFrame(() => {
      bar.style.width = '70%';
    });
  }

  function hideLoader() {
    if (bar) bar.style.width = '100%';
    setTimeout(() => {
      loader.classList.add('loaded');
      document.body.classList.add('loaded');
      setTimeout(() => { loader.style.display = 'none'; }, 900);
    }, 300);
  }

  const minTime   = 1800;
  const startTime = Date.now();

  window.addEventListener('load', function() {
    const remaining = Math.max(0, minTime - (Date.now() - startTime));
    setTimeout(hideLoader, remaining);
  });

  setTimeout(hideLoader, 3500);
})();
