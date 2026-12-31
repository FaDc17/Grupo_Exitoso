/* ==========================================================================
   PixelFolio — Interactive Category Filters (filters.js)
   Handles Skills Inventory, Portfolio Showcase, and Blog Category Filtering.
   ========================================================================== */

(function () {
  function initFilterGroup(groupEl) {
    const targetSelector = groupEl.getAttribute('data-pf-filter-target');
    const itemsContainer = document.querySelector(targetSelector);
    if (!itemsContainer) return;

    const buttons = groupEl.querySelectorAll('[data-filter]');
    const items = itemsContainer.querySelectorAll('[data-category]');
    const emptyState = document.querySelector(`${targetSelector}-empty`);

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filterValue = btn.getAttribute('data-filter');

        buttons.forEach((b) => {
          b.classList.remove('is-active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-pressed', 'true');

        let visibleCount = 0;
        const visibleEls = [];

        items.forEach((item) => {
          const cats = (item.getAttribute('data-category') || '')
            .split(',')
            .map((c) => c.trim().toLowerCase());
          const match = filterValue === 'all' || cats.includes(filterValue.toLowerCase());

          if (match) {
            item.classList.remove('d-none');
            visibleCount++;
            visibleEls.push(item);
          } else {
            item.classList.add('d-none');
          }
        });

        if (emptyState) {
          emptyState.classList.toggle('d-none', visibleCount > 0);
        }

        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!reducedMotion && window.gsap && visibleEls.length) {
          window.gsap.fromTo(
            visibleEls,
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 0.32, stagger: 0.04, ease: 'power2.out', clearProps: 'transform,opacity' }
          );
        }

        // Re-animate any skill progress bars inside visible cards
        visibleEls.forEach((el) => {
          el.querySelectorAll('[data-skill-level]').forEach((bar) => {
            const pct = bar.getAttribute('data-skill-level') || '85';
            bar.style.width = `${pct}%`;
          });
        });
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-pf-filter-group]').forEach(initFilterGroup);
  });
})();
