/* ===== PORTFOLIO SCRIPT ===== */

(function () {
  'use strict';

  // ===== DOM REFS =====
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');
  const navItems  = document.querySelectorAll('.nav-link');
  const sections  = document.querySelectorAll('section[id]');
  const reveals   = document.querySelectorAll('.reveal');

  // ===== NAVBAR SCROLL SHADOW =====
  function onScroll() {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    updateActiveNav();
    checkReveals();
  }

  // ===== ACTIVE NAV ON SCROLL =====
  function updateActiveNav() {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 90;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navItems.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href === '#' + current) {
        link.classList.add('active');
      }
    });
  }

  // ===== SMOOTH SCROLL =====
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (!target) return;
        e.preventDefault();

        // Close mobile menu if open
        if (navLinks.classList.contains('open')) {
          navLinks.classList.remove('open');
          hamburger.classList.remove('open');
        }

        const offset = 64;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      });
    });
  }

  // ===== HAMBURGER MENU =====
  function initHamburger() {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('open');
    });

    // Close menu on outside click
    document.addEventListener('click', (e) => {
      if (
        navLinks.classList.contains('open') &&
        !navbar.contains(e.target)
      ) {
        navLinks.classList.remove('open');
        hamburger.classList.remove('open');
      }
    });
  }

  // ===== SCROLL REVEAL =====
  function checkReveals() {
    const windowHeight = window.innerHeight;
    reveals.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < windowHeight - 60) {
        el.classList.add('visible');
      }
    });
  }

  // Stagger reveals within the same parent grid/flex
  function staggerReveals() {
    const parents = document.querySelectorAll(
      '.stats-grid, .projects-grid, .edu-grid, .contact-socials, .hero-container, .sobre-text, .skills-hard'
    );
    parents.forEach(parent => {
      const children = parent.querySelectorAll(':scope > .reveal');
      children.forEach((child, i) => {
        child.style.transitionDelay = `${i * 80}ms`;
      });
    });
  }

  // ===== TYPING CURSOR BLINK IN HERO =====
  function initTerminalBlink() {
    const terminal = document.querySelector('.contact-terminal');
    if (!terminal) return;
    const text = terminal.textContent;
    let showCursor = true;
    setInterval(() => {
      showCursor = !showCursor;
      terminal.textContent = showCursor ? text + '█' : text;
    }, 600);
  }

  // ===== KEYBOARD NAVIGATION =====
  function initKeyboard() {
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (navLinks.classList.contains('open')) {
          navLinks.classList.remove('open');
          hamburger.classList.remove('open');
        }
      }
    });
  }

  // ===== SUBTLE PARALLAX ON HERO GRID =====
  function initParallax() {
    const grid = document.querySelector('.hero-bg-grid');
    if (!grid) return;
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrolled = window.scrollY;
          grid.style.transform = `translateY(${scrolled * 0.25}px)`;
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  // ===== INIT =====
  function init() {
    staggerReveals();
    checkReveals(); // Reveal anything already in view on load
    initSmoothScroll();
    initHamburger();
    initTerminalBlink();
    initKeyboard();
    initParallax();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', checkReveals, { passive: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
