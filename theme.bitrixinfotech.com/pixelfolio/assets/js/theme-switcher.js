/* ==========================================================================
   PixelFolio — Edition & Theme Switcher (theme-switcher.js)
   Persists user preference in localStorage and syncs data-edition / data-theme.
   ========================================================================== */

(function () {
  const EDITION_KEY = 'pf_edition';
  const THEME_KEY = 'pf_theme';
  const VALID_EDITIONS = ['arcade', 'handheld', 'cyber'];
  const VALID_THEMES = ['light', 'dark'];

  function getUrlParam(name) {
    try {
      return new URLSearchParams(window.location.search).get(name);
    } catch (_) {
      return null;
    }
  }

  function detectPageDefaultEdition() {
    const path = window.location.pathname.toLowerCase();
    if (path.includes('index-arcade')) return 'arcade';
    if (path.includes('index-handheld')) return 'handheld';
    if (path.includes('index-cyber')) return 'cyber';
    return null;
  }

  function getInitialEdition() {
    const pageDefault = detectPageDefaultEdition();
    if (pageDefault) {
      localStorage.setItem(EDITION_KEY, pageDefault);
      return pageDefault;
    }
    const queryEdition = getUrlParam('edition');
    if (VALID_EDITIONS.includes(queryEdition)) {
      localStorage.setItem(EDITION_KEY, queryEdition);
      return queryEdition;
    }
    const htmlAttr = document.documentElement.getAttribute('data-edition');
    const saved = localStorage.getItem(EDITION_KEY);
    if (VALID_EDITIONS.includes(saved)) return saved;
    if (VALID_EDITIONS.includes(htmlAttr)) return htmlAttr;
    return 'arcade';
  }

  function getInitialTheme(edition) {
    const saved = localStorage.getItem(THEME_KEY);
    if (VALID_THEMES.includes(saved)) return saved;
    if (edition === 'cyber') return 'dark';
    return 'light';
  }

  function applyState(edition, theme) {
    const html = document.documentElement;
    html.setAttribute('data-edition', edition);
    html.setAttribute('data-theme', theme);
    html.setAttribute('data-bs-theme', theme);
    localStorage.setItem(EDITION_KEY, edition);
    localStorage.setItem(THEME_KEY, theme);
    updateControls(edition, theme);
    document.dispatchEvent(new CustomEvent('pf:themechange', { detail: { edition, theme } }));
  }

  function updateControls(edition, theme) {
    const themeToggleBtns = document.querySelectorAll('[data-pf-theme-toggle]');
    themeToggleBtns.forEach((btn) => {
      const icon = btn.querySelector('i');
      const label = btn.querySelector('[data-pf-theme-label]');
      if (icon) {
        icon.className = theme === 'dark' ? 'ti ti-sun' : 'ti ti-moon-stars';
      }
      if (label) {
        label.textContent = theme === 'dark' ? 'Light' : 'Dark';
      }
      btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme');
      btn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    });

    const editionLabels = {
      arcade: 'Arcade',
      handheld: 'Handheld',
      cyber: 'Cyber'
    };

    document.querySelectorAll('[data-pf-active-edition]').forEach((el) => {
      el.textContent = editionLabels[edition] || 'Arcade';
    });

    document.querySelectorAll('[data-pf-set-edition]').forEach((item) => {
      const target = item.getAttribute('data-pf-set-edition');
      item.classList.toggle('active', target === edition);
    });
  }

  function switchEdition(edition) {
    if (!VALID_EDITIONS.includes(edition)) return;
    const path = window.location.pathname.toLowerCase();
    const defaultTheme = edition === 'cyber' ? 'dark' : 'light';

    localStorage.setItem(EDITION_KEY, edition);
    localStorage.setItem(THEME_KEY, defaultTheme);

    // If currently on one of the 3 edition homepages, navigate to the selected edition homepage
    if (path.includes('index-arcade') || path.includes('index-handheld') || path.includes('index-cyber')) {
      window.location.href = `index-${edition}.html`;
      return;
    }

    applyState(edition, defaultTheme);
  }

  function toggleTheme() {
    const currentEdition = document.documentElement.getAttribute('data-edition') || 'arcade';
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
    applyState(currentEdition, nextTheme);
  }

  // Apply immediately before first paint to eliminate FOUC
  const initEdition = getInitialEdition();
  const initTheme = getInitialTheme(initEdition);
  document.documentElement.setAttribute('data-edition', initEdition);
  document.documentElement.setAttribute('data-theme', initTheme);
  document.documentElement.setAttribute('data-bs-theme', initTheme);

  window.PixelFolioTheme = {
    getEdition: () => document.documentElement.getAttribute('data-edition') || 'arcade',
    getTheme: () => document.documentElement.getAttribute('data-theme') || 'light',
    setEdition: switchEdition,
    toggleTheme: toggleTheme,
    syncUI: () => updateControls(
      document.documentElement.getAttribute('data-edition') || 'arcade',
      document.documentElement.getAttribute('data-theme') || 'light'
    )
  };

  document.addEventListener('click', (event) => {
    const toggleBtn = event.target.closest('[data-pf-theme-toggle]');
    if (toggleBtn) {
      event.preventDefault();
      toggleTheme();
      return;
    }

    const editionBtn = event.target.closest('[data-pf-set-edition]');
    if (editionBtn) {
      event.preventDefault();
      const targetEdition = editionBtn.getAttribute('data-pf-set-edition');
      switchEdition(targetEdition);
    }
  });
})();
