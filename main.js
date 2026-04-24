// ============================================
//   MARIAM SAFWAT – PORTFOLIO MAIN JS
// ============================================

document.addEventListener('DOMContentLoaded', function () {

  // ---- Navbar shrink on scroll ----
  const nav = document.getElementById('mainNav');
  window.addEventListener('scroll', function () {
    if (window.scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });

  // ---- Active nav link on scroll ----
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', function () {
    let current = '';
    sections.forEach(function (section) {
      const sectionTop = section.offsetTop - 80;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(function (link) {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  });

  // ---- Smooth close navbar on mobile link click ----
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      const navCollapse = document.getElementById('navMenu');
      if (navCollapse.classList.contains('show')) {
        const bsCollapse = new bootstrap.Collapse(navCollapse, { toggle: false });
        bsCollapse.hide();
      }
    });
  });

  // ---- Animate progress bars when in view ----
  const progressBars = document.querySelectorAll('.progress-bar');

  function animateBars() {
    progressBars.forEach(function (bar) {
      const rect = bar.closest('.progress').getBoundingClientRect();
      if (rect.top < window.innerHeight - 60) {
        const target = bar.style.width;
        bar.style.width = '0%';
        setTimeout(function () {
          bar.style.width = target;
        }, 100);
      }
    });
  }

  // Run once on load + on scroll
  animateBars();
  window.addEventListener('scroll', animateBars, { once: true });

  // ---- Fade-in sections on scroll ----
  const fadeEls = document.querySelectorAll('.skill-card, .project-card, .about-card');

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  fadeEls.forEach(function (el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });

  // ---- Contact form prevent default ----
  const contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"]');
      btn.textContent = 'Message Sent ✓';
      btn.style.background = '#0bc47d';
      setTimeout(function () {
        btn.innerHTML = 'Send Message <i class="fas fa-paper-plane ms-2"></i>';
        btn.style.background = '';
      }, 3000);
    });
  }

});