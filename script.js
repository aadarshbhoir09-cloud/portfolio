/**
 * Personal Portfolio JavaScript — Aadarsh Bhoir (AADARSH.)
 * Pure Vanilla JavaScript with safe DOM manipulation and no external dependencies.
 */

document.addEventListener('DOMContentLoaded', () => {
  document.documentElement.classList.add('js-enabled');

  const navToggle = document.getElementById('nav-toggle');
  const primaryNav = document.getElementById('primary-navigation');
  const navLinks = document.querySelectorAll('.nav-link');
  const themeToggle = document.getElementById('theme-toggle');
  const resumeBtn = document.getElementById('download-resume-btn');
  const resumeStatus = document.getElementById('resume-status');
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');
  const currentYearEl = document.getElementById('current-year');

  // 1. Set current copyright year safely
  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }

  // 2. Validate external URLs (allow only http:, https:, mailto:)
  const isSafeUrl = (rawUrl) => {
    if (!rawUrl || rawUrl.startsWith('#')) {
      return true;
    }
    try {
      const parsed = new URL(rawUrl, window.location.href);
      return ['http:', 'https:', 'mailto:'].includes(parsed.protocol);
    } catch {
      return false;
    }
  };

  document.querySelectorAll('a[href]').forEach((anchor) => {
    const href = anchor.getAttribute('href');
    if (href && !isSafeUrl(href)) {
      anchor.setAttribute('href', '#');
    }
  });

  // 3. Dark / Light Theme Toggle (stores only non-sensitive 'dark' or 'light' string)
  const applyTheme = (theme) => {
    const validTheme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', validTheme);
    if (themeToggle) {
      const isLight = validTheme === 'light';
      themeToggle.setAttribute('aria-pressed', String(isLight));
      themeToggle.setAttribute(
        'aria-label',
        isLight ? 'Switch to dark mode' : 'Switch to light mode'
      );
    }
  };

  try {
    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme === 'light' || savedTheme === 'dark') {
      applyTheme(savedTheme);
    }
  } catch {
    // Ignore storage access errors in restricted browsing modes
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const nextTheme = current === 'light' ? 'dark' : 'light';
      applyTheme(nextTheme);
      try {
        localStorage.setItem('portfolio-theme', nextTheme);
      } catch {
        // Ignore storage write errors
      }
    });
  }

  // 4. Mobile Navigation Toggle
  if (navToggle && primaryNav) {
    const closeMenu = () => {
      navToggle.setAttribute('aria-expanded', 'false');
      primaryNav.classList.remove('is-open');
    };

    navToggle.addEventListener('click', () => {
      const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!isExpanded));
      primaryNav.classList.toggle('is-open', !isExpanded);
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    if (resumeBtn) {
      resumeBtn.addEventListener('click', closeMenu);
    }

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && primaryNav.classList.contains('is-open')) {
        closeMenu();
        navToggle.focus();
      }
    });
  }

  // 5. Active Navigation State & Scroll Reveal via IntersectionObserver
  const sections = document.querySelectorAll('main section[id]');
  if (sections.length > 0 && 'IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const activeId = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((section) => navObserver.observe(section));
  }

  const revealElements = document.querySelectorAll('.reveal');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (revealElements.length > 0) {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealElements.forEach((el) => el.classList.add('is-visible'));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealElements.forEach((el) => revealObserver.observe(el));
    }
  }

  // 6. Resume Placeholder Handler
  if (resumeBtn && resumeStatus) {
    resumeBtn.addEventListener('click', (event) => {
      const href = resumeBtn.getAttribute('href');
      if (!href || href === '#resume-placeholder') {
        event.preventDefault();
        resumeStatus.textContent =
          'Resume placeholder: Add your PDF to portfolio/resume/ and update the link in index.html.';
      }
    });
  }

  // 7. Contact Form Client-Side Validation (Static UI only)
  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const fullName = document.getElementById('full-name')?.value.trim() || '';
      const email = document.getElementById('email')?.value.trim() || '';
      const subject = document.getElementById('subject')?.value.trim() || '';
      const message = document.getElementById('message')?.value.trim() || '';
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      formFeedback.classList.remove('is-error', 'is-success');

      if (!fullName || !email || !subject || !message) {
        formFeedback.textContent = 'Please complete all required fields before submitting.';
        formFeedback.classList.add('is-error');
        return;
      }

      if (!emailPattern.test(email)) {
        formFeedback.textContent = 'Please enter a valid email address.';
        formFeedback.classList.add('is-error');
        return;
      }

      formFeedback.textContent =
        'Form validated! Note: This is a static frontend website. Connect a backend or trusted form service (like Formspree) to send messages.';
      formFeedback.classList.add('is-success');
      contactForm.reset();
    });
  }
});
