(() => {
  const root = document.documentElement;
  const menu = document.querySelector('.entry-menu');
  if (!menu) return;

  const closeMenu = () => {
    if (!root.classList.contains('entry-menu-open')) return;
    root.classList.remove('entry-menu-open');
    window.dispatchEvent(new Event('entry-menu-closed'));
  };

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      closeMenu();
    });
  });

  window.addEventListener('hashchange', () => {
    if (location.hash === '#entry' || !location.hash) {
      root.classList.add('entry-menu-open');
    } else {
      closeMenu();
    }
  });
})();
