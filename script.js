/* ===== PORTFOLIO SCRIPT ===== */
(function () {
  'use strict';

  const root      = document.documentElement;
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');
  const navItems  = document.querySelectorAll('.nav-link');
  const themeBtn  = document.getElementById('theme-toggle');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ===== TEMA CLARO / ESCURO =====
  function initTheme() {
    if (!themeBtn) return;
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', next === 'dark' ? '#0b0b0c' : '#ffffff');
    });
  }

  // ===== NAVBAR =====
  function onScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 8);
  }

  function closeMenu() {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  }

  function initMenu() {
    hamburger.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      hamburger.classList.toggle('open', open);
      hamburger.setAttribute('aria-expanded', String(open));
    });
    navItems.forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('click', e => {
      if (navLinks.classList.contains('open') && !navbar.contains(e.target)) closeMenu();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeMenu();
    });
  }

  // ===== LINK ATIVO =====
  function initActiveNav() {
    const map = new Map();
    navItems.forEach(link => {
      const section = document.querySelector(link.getAttribute('href'));
      if (section) map.set(section, link);
    });

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navItems.forEach(l => l.classList.remove('active'));
        const link = map.get(entry.target);
        if (link) link.classList.add('active');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    map.forEach((_, section) => observer.observe(section));
  }

  // ===== REVEAL =====
  function initReveal() {
    const items = document.querySelectorAll('.reveal');
    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach(el => el.classList.add('visible'));
      return;
    }

    // Stagger entre irmãos de um mesmo grid
    document.querySelectorAll('.hero-content, .feature-grid, .case-list, .stack-grid, .project-grid, .edu-list')
      .forEach(parent => {
        parent.querySelectorAll(':scope > .reveal').forEach((child, i) => {
          child.style.transitionDelay = `${Math.min(i, 6) * 70}ms`;
        });
      });

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });

    items.forEach(el => observer.observe(el));
  }

  // ===== CONTADOR DAS MÉTRICAS =====
  function initCounters() {
    if (reduceMotion) return;
    document.querySelectorAll('.count[data-target]').forEach(el => {
      const target = parseInt(el.dataset.target, 10);
      el.textContent = '0';
      const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const duration = 1200;
        const tick = now => {
          const p = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(target * eased);
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
      observer.observe(el);
    });
  }

  function init() {
    initTheme();
    initMenu();
    initActiveNav();
    initReveal();
    initCounters();
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
