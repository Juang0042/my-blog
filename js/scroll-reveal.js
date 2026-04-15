export function initScrollReveal() {
  const revealItems = document.querySelectorAll('.reveal-item');

  // Pre-compute index for each element within its section (avoid repeated DOM queries)
  const indexMap = new Map();
  const sectionGroups = new Map();

  revealItems.forEach(item => {
    const section = item.closest('section');
    if (!sectionGroups.has(section)) {
      sectionGroups.set(section, []);
    }
    const group = sectionGroups.get(section);
    indexMap.set(item, group.length);
    group.push(item);
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = (indexMap.get(entry.target) || 0) * 100;
        setTimeout(() => {
          entry.target.classList.add('revealed');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealItems.forEach(item => observer.observe(item));
}
