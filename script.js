/* ===================================================================
   KC Construction — interactions & elegant animations
   Vanilla JS, no dependencies. Respects prefers-reduced-motion.
   =================================================================== */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Header: light over hero → solid past it. Mobile CTA reveals too ---------- */
  var header = document.getElementById('siteHeader');
  var hero = document.getElementById('home');
  var mobileCta = document.getElementById('mobileCta');
  function updateHeader() {
    var heroBottom = hero ? hero.offsetTop + hero.offsetHeight : 600;
    var threshold = heroBottom - header.offsetHeight - 8;
    var past = window.scrollY >= threshold;
    header.classList.toggle('solid', past);
    if (mobileCta) mobileCta.classList.toggle('show', past);
  }
  window.addEventListener('scroll', updateHeader, { passive: true });
  window.addEventListener('resize', updateHeader);
  updateHeader();

  /* ---------- Hero headline: masked line reveal on load ---------- */
  var heroTitle = document.getElementById('heroTitle');
  if (heroTitle) {
    // setTimeout (not rAF) so the reveal still fires if the tab loads in the background
    setTimeout(function () { heroTitle.classList.add('in'); }, reduceMotion ? 0 : 80);
  }

  /* ---------- Mobile nav ---------- */
  var toggle = document.getElementById('navToggle');
  var mobileNav = document.getElementById('mobileNav');
  function closeNav() {
    toggle.classList.remove('open');
    mobileNav.classList.remove('open');
    header.classList.remove('nav-open');
    toggle.setAttribute('aria-expanded', 'false');
    mobileNav.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  function openNav() {
    toggle.classList.add('open');
    mobileNav.classList.add('open');
    header.classList.add('nav-open');
    toggle.setAttribute('aria-expanded', 'true');
    mobileNav.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  if (toggle && mobileNav) {
    toggle.addEventListener('click', function () {
      if (mobileNav.classList.contains('open')) closeNav(); else openNav();
    });
    mobileNav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeNav); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileNav.classList.contains('open')) closeNav();
    });
  }

  /* ---------- Background videos: honour reduced motion ---------- */
  if (reduceMotion) {
    document.querySelectorAll('.hero-video, .cta-video').forEach(function (v) {
      v.removeAttribute('autoplay');
      v.pause();
    });
  }

  /* ---------- Signature: cinematic hero parallax ---------- */
  var finePointer = window.matchMedia('(pointer: fine)').matches;
  if (!reduceMotion) {
    var heroInner = document.querySelector('.hero-inner');
    var heroEl = document.getElementById('home');
    var pTicking = false;
    function parallax() {
      var y = window.scrollY;
      var h = heroEl.offsetHeight || 1;
      if (heroInner && y < h) {
        heroInner.style.transform = 'translate3d(0,' + (y * 0.18).toFixed(1) + 'px,0)';
        heroInner.style.opacity = Math.max(0, 1 - (y / h) * 1.15).toFixed(3);
      }
      pTicking = false;
    }
    window.addEventListener('scroll', function () {
      if (!pTicking) { window.requestAnimationFrame(parallax); pTicking = true; }
    }, { passive: true });
    parallax();
  }

  /* ---------- Signature: magnetic CTAs (precise-pointer devices only) ---------- */
  if (finePointer && !reduceMotion) {
    document.querySelectorAll('.btn-lg').forEach(function (btn) {
      btn.addEventListener('mousemove', function (e) {
        var r = btn.getBoundingClientRect();
        var mx = e.clientX - (r.left + r.width / 2);
        var my = e.clientY - (r.top + r.height / 2);
        btn.style.transform = 'translate(' + (mx * 0.3).toFixed(1) + 'px,' + (my * 0.45).toFixed(1) + 'px)';
      });
      btn.addEventListener('mouseleave', function () { btn.style.transform = ''; });
    });
  }

  /* ---------- Scroll-spy: highlight the section you're viewing ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a'));
  var spyMap = {};
  navLinks.forEach(function (a) {
    var id = a.getAttribute('href');
    if (id && id.charAt(0) === '#') {
      var sec = document.querySelector(id);
      if (sec) spyMap[id] = a;
    }
  });
  if ('IntersectionObserver' in window && Object.keys(spyMap).length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          navLinks.forEach(function (a) { a.classList.remove('active'); });
          var link = spyMap['#' + entry.target.id];
          if (link) link.classList.add('active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    Object.keys(spyMap).forEach(function (id) { spy.observe(document.querySelector(id)); });
  }

  /* ---------- Scroll reveal ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var delay = parseInt(el.getAttribute('data-reveal-delay') || '0', 10);
          setTimeout(function () { el.classList.add('is-visible'); }, delay);
          io.unobserve(el);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Contact form (Formspree, AJAX) ---------- */
  var form = document.querySelector('.contact-form');
  var statusEl = document.getElementById('formStatus');
  var submitBtn = document.getElementById('submitBtn');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      statusEl.className = 'form-status';
      statusEl.textContent = '';
      if (!form.checkValidity()) { form.reportValidity(); return; }

      var action = form.getAttribute('action') || '';
      if (action.indexOf('YOUR_FORM_ID') !== -1) {
        statusEl.className = 'form-status error';
        statusEl.textContent = 'Form not connected yet — add your Formspree ID to go live.';
        return;
      }

      var label = submitBtn.querySelector('.btn-label');
      var original = label.textContent;
      submitBtn.classList.add('is-loading');
      label.textContent = 'Sending…';

      fetch(action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(function (res) {
          if (res.ok) {
            form.reset();
            statusEl.className = 'form-status success';
            statusEl.textContent = 'Thanks — we’ll be in touch shortly.';
          } else {
            return res.json().then(function (data) {
              throw new Error((data && data.errors && data.errors[0] && data.errors[0].message) || 'error');
            });
          }
        })
        .catch(function () {
          statusEl.className = 'form-status error';
          statusEl.textContent = 'Something went wrong. Please call us on 01 234 5678.';
        })
        .finally(function () {
          submitBtn.classList.remove('is-loading');
          label.textContent = original;
        });
    });
  }
})();
