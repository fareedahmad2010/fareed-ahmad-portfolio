(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const cards = [...document.querySelectorAll('.concept-card, .service-feature-card, .ai-type-card')];
  let observer;

  if (cards.length && 'IntersectionObserver' in window && !reduceMotion.matches) {
    observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.target.classList.toggle('is-in-view', entry.isIntersecting));
    }, { threshold: 0.12, rootMargin: '0px 0px -18px 0px' });
    cards.forEach((card, index) => {
      card.style.setProperty('--card-delay', `${(index % 2) * 130}ms`);
      observer.observe(card);
    });
    document.documentElement.classList.add('showcase-motion');
    reduceMotion.addEventListener('change', (event) => {
      if (event.matches) {
        observer.disconnect();
        document.documentElement.classList.remove('showcase-motion');
      }
    });
  }

  document.querySelectorAll('.concept-collection').forEach((collection) => {
    const filters = collection.querySelector('.concept-filters');
    const buttons = [...collection.querySelectorAll('[data-concept-filter]')];
    const items = [...collection.querySelectorAll('.concept-card')];
    const status = collection.querySelector('[data-concept-status]');
    if (!filters || !buttons.length) return;
    filters.hidden = false;
    buttons.forEach((button) => button.addEventListener('click', () => {
      const selected = button.dataset.conceptFilter;
      buttons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
      let count = 0;
      items.forEach((item) => {
        const show = selected === 'all' || item.dataset.concept === selected;
        item.hidden = !show;
        if (show) {
          item.style.setProperty('--card-delay', `${(count % 2) * 130}ms`);
          count++;
        }
      });
      if (status) status.textContent = `${count} website ${count === 1 ? 'concept' : 'concepts'} shown.`;
    }));
  });

  const rail = document.querySelector('.section-rail');
  if (rail) {
    const links = [...rail.querySelectorAll('a[href^="#"]')];
    const sections = links.map((link) => document.getElementById(link.hash.slice(1)));
    let frame = 0;
    const update = () => {
      frame = 0;
      const marker = window.innerHeight * 0.4;
      let active = 0;
      sections.forEach((section, index) => {
        if (section && section.getBoundingClientRect().top <= marker) active = index;
      });
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable > 0 && window.scrollY >= scrollable - 3) active = links.length - 1;
      links.forEach((link, index) => {
        if (index === active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
      rail.style.setProperty('--rail-progress', `${scrollable > 0 ? Math.min(100, window.scrollY / scrollable * 100) : 0}%`);
    };
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('hashchange', schedule);
    update();
  }
})();
