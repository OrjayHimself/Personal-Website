/* ============================================================
   RidwanBiomed — animations.js
   IntersectionObserver scroll animations + stats count-up
   ============================================================ */

(function () {
  'use strict';

  /* ---------- 5. SCROLL ANIMATIONS ----------
     Elements marked with [data-animate] get .visible when
     they scroll into view (threshold 0.15). Children of
     grids marked [data-stagger] receive incremental
     100ms transition delays. */

  // Assign stagger delays to children of [data-stagger] containers
  document.querySelectorAll('[data-stagger]').forEach(function (grid) {
    Array.prototype.forEach.call(grid.children, function (child, i) {
      child.style.setProperty('--stagger-delay', i * 100 + 'ms');
    });
  });

  var animated = document.querySelectorAll('[data-animate]');

  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    animated.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    // Fallback: show everything immediately
    animated.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  /* ---------- 6. COUNT-UP ANIMATION (home page stats) ----------
     Each .stat-number has data-target (the final number) and
     optional data-suffix ('+'). Counts 0 → target over 1500ms
     with ease-out, using requestAnimationFrame. The suffix
     appears only after the count completes. */

  var DURATION = 1500;

  function easeOut(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function countUp(el) {
    var target = parseInt(el.getAttribute('data-target'), 10);
    var suffix = el.getAttribute('data-suffix') || '';
    if (isNaN(target)) return;

    var start = null;

    function step(timestamp) {
      if (start === null) start = timestamp;
      var progress = Math.min((timestamp - start) / DURATION, 1);
      var value = Math.round(easeOut(progress) * target);
      el.textContent = String(value);

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        // '+' (suffix) appears after the count finishes
        el.textContent = String(target) + suffix;
      }
    }

    requestAnimationFrame(step);
  }

  var statsSection = document.querySelector('.stats-row');

  if (statsSection) {
    var statNumbers = statsSection.querySelectorAll('.stat-number');

    if ('IntersectionObserver' in window) {
      var statsObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              statNumbers.forEach(countUp);
              statsObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.3 }
      );

      statsObserver.observe(statsSection);
    } else {
      statNumbers.forEach(function (el) {
        var target = el.getAttribute('data-target') || '';
        var suffix = el.getAttribute('data-suffix') || '';
        el.textContent = target + suffix;
      });
    }
  }
})();
