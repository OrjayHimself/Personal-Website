/* ============================================================
   RidwanBiomed — main.js
   Sticky nav, mobile menu, smooth scroll, active nav link
   ============================================================ */

(function () {
  'use strict';

  /* ---------- 1. STICKY NAV ----------
     Add/remove .scrolled on the nav when the page is
     scrolled more than 80px. Styling lives in nav.css. */
  var nav = document.querySelector('.site-nav');

  function updateNavState() {
    if (!nav) return;
    if (window.scrollY > 80) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', updateNavState, { passive: true });
  updateNavState(); // run once on load (handles mid-page reloads)

  /* ---------- 2. MOBILE MENU ---------- */
  var hamburger = document.querySelector('.nav-hamburger');
  var mobileNav = document.querySelector('.mobile-nav');

  function closeMobileMenu() {
    if (!hamburger || !mobileNav) return;
    hamburger.classList.remove('open');
    mobileNav.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  }

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', function (e) {
      e.stopPropagation();
      var isOpen = mobileNav.classList.toggle('open');
      hamburger.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
    });

    // Close on any nav link click
    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMobileMenu);
    });

    // Close on click outside the menu area
    document.addEventListener('click', function (e) {
      if (
        mobileNav.classList.contains('open') &&
        !mobileNav.contains(e.target) &&
        !hamburger.contains(e.target)
      ) {
        closeMobileMenu();
      }
    });
  }

  /* ---------- 3. SMOOTH SCROLL ----------
     Anchor links (#section) scroll smoothly with an 80px
     offset to compensate for the fixed nav. */
  var NAV_OFFSET = 80;

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#' || targetId.length < 2) return;
      var target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      var top =
        target.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });

  /* ---------- 4. ACTIVE NAV LINK ----------
     Compare the current page URL to nav link hrefs and add
     .active to the matching link (desktop + mobile). */
  var currentPage =
    window.location.pathname.split('/').pop() || 'index.html';

  document
    .querySelectorAll('.nav-links a, .mobile-nav a')
    .forEach(function (link) {
      var href = link.getAttribute('href');
      if (!href || href.indexOf('#') === 0 || /^https?:/i.test(href)) return;
      var linkPage = href.split('/').pop().split('#')[0];
      if (linkPage === currentPage) {
        link.classList.add('active');
      }
    });
})();
