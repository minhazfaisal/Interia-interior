(() => {
  const scene = document.getElementById('heroScene');
  const furniture = document.getElementById('furnitureLayer');
  const wordmark = document.getElementById('wordmarkLayer');
  const header = document.getElementById('heroHeader');
  const searchToggle = document.getElementById('searchToggle');
  const searchDrawer = document.getElementById('searchDrawer');
  const searchInput = document.getElementById('q');

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion && scene && furniture) {
    scene.addEventListener('mousemove', (event) => {
      const rect = scene.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / rect.width - 0.5) * -18;
      const ny = ((event.clientY - rect.top) / rect.height - 0.5) * -10;

      furniture.style.setProperty('--furn-x', `${nx.toFixed(1)}px`);
      furniture.style.setProperty('--furn-y', `${ny.toFixed(1)}px`);
    });

    scene.addEventListener('mouseleave', () => {
      furniture.style.setProperty('--furn-x', '0px');
      furniture.style.setProperty('--furn-y', '0px');
    });
  }

  window.addEventListener(
    'scroll',
    () => {
      const y = window.scrollY;
      if (header) {
        header.classList.toggle('is-scrolled', y > 30);
      }
      if (!prefersReducedMotion && wordmark) {
        wordmark.style.setProperty('--wm-y', `${Math.min(y * 0.2, 85)}px`);
      }
    },
    { passive: true }
  );

  if (searchToggle && searchDrawer) {
    searchToggle.addEventListener('click', () => {
      const isOpen = searchDrawer.classList.toggle('open');
      searchToggle.setAttribute('aria-expanded', String(isOpen));
      if (isOpen && searchInput) {
        setTimeout(() => searchInput.focus(), 180);
      }
    });
  }
})();