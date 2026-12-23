/* ============================================================
   VOYAGER — Discover Japan
   Vanilla JS interactions
============================================================ */
(function () {
  'use strict';

  /* ---------------------------------------------------------
     1. HERO TABS / FEATURE COLUMNS  <->  RIGHT SIDE COUNTERS
  --------------------------------------------------------- */
  var features = Array.prototype.slice.call(
    document.querySelectorAll('.feature')
  );
  var indicators = Array.prototype.slice.call(
    document.querySelectorAll('.ind-item')
  );

  function setActive(index) {
    features.forEach(function (el) {
      el.classList.toggle('active', Number(el.dataset.index) === index);
    });
    indicators.forEach(function (el) {
      el.classList.toggle('active', Number(el.dataset.index) === index);
    });
  }

  features.forEach(function (el) {
    el.addEventListener('click', function () {
      setActive(Number(el.dataset.index));
    });
  });

  indicators.forEach(function (el) {
    function activate() {
      setActive(Number(el.dataset.index));
    }
    el.addEventListener('click', activate);
    el.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ' || event.key === 'Spacebar') {
        event.preventDefault();
        activate();
      }
    });
  });

  /* ---------------------------------------------------------
     2. NAV ACTIVE STATE
  --------------------------------------------------------- */
  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll('.nav-link')
  );

  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.forEach(function (item) {
        item.classList.remove('active');
      });
      link.classList.add('active');
    });
  });

  /* ---------------------------------------------------------
     3. WATCH VIDEO — MODAL
  --------------------------------------------------------- */
  var modal = document.getElementById('videoModal');
  var openBtn = document.getElementById('watchVideo');

  function openModal() {
    if (!modal) return;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (openBtn) {
    openBtn.addEventListener('click', openModal);
  }

  var closeTriggers = document.querySelectorAll('[data-close]');
  Array.prototype.forEach.call(closeTriggers, function (el) {
    el.addEventListener('click', closeModal);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && modal && modal.classList.contains('open')) {
      closeModal();
    }
  });

  /* ---------------------------------------------------------
     4. JOURNEY CARD KEYBOARD ACCESSIBILITY
  --------------------------------------------------------- */
  var journeyCards = document.querySelectorAll('.journey-card');
  Array.prototype.forEach.call(journeyCards, function (card) {
    card.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        card.classList.add('is-pressed');
        setTimeout(function () {
          card.classList.remove('is-pressed');
        }, 200);
      }
    });
  });

})();
