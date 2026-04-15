export function initNavigation() {
  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('nav-toggle');
  const navMobile = document.getElementById('nav-mobile');
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');

  // 1. Navigation bar style on scroll (throttled with requestAnimationFrame)
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        nav.classList.toggle('nav--scrolled', window.scrollY > 100);
        ticking = false;
      });
      ticking = true;
    }
  });

  // 2. Smooth scrolling with null check
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        // Close mobile menu
        navMobile.classList.remove('nav__list--open');
        navToggle.classList.remove('nav__toggle--open');
      }
    });
  });

  // 3. Mobile hamburger menu
  if (navToggle && navMobile) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMobile.classList.toggle('nav__list--open');
      navToggle.classList.toggle('nav__toggle--open');
      navToggle.setAttribute('aria-expanded', isOpen.toString());
    });
  }

  // 4. Active nav link highlighting (IntersectionObserver)
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          const isActive = link.getAttribute('href') === `#${id}`;
          link.classList.toggle('nav-link--active', isActive);
        });
      }
    });
  }, { threshold: 0.5 });

  sections.forEach(section => {
    if (section.id) sectionObserver.observe(section);
  });
}
