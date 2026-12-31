/* ==========================================================================
   PixelFolio — Shared Header & Footer Partials (partials.js)
   Renders consistent accessible navigation, edition switcher, theme toggle,
   mobile offcanvas drawer, and footer across all 18 static HTML pages.
   ========================================================================== */

(function () {
  function getCurrentPage() {
    const file = window.location.pathname.split('/').pop() || 'index.html';
    return file.toLowerCase();
  }

  function getActiveEditionHome() {
    const edition = window.PixelFolioTheme ? window.PixelFolioTheme.getEdition() : 'arcade';
    return `index-${edition}.html`;
  }

  function isActive(target, currentPage) {
    if (Array.isArray(target)) return target.includes(currentPage) ? 'active' : '';
    return currentPage === target ? 'active' : '';
  }

  function renderHeader() {
    const container = document.getElementById('pf-header');
    if (!container) return;

    const currentPage = getCurrentPage();
    const isDemoLanding = currentPage === 'index.html' || currentPage === '';
    const editionHome = getActiveEditionHome();

    const navLinks = isDemoLanding
      ? `
        <li class="nav-item"><a class="pf-nav-link" href="#editions">Editions</a></li>
        <li class="nav-item"><a class="pf-nav-link" href="#features">Features</a></li>
        <li class="nav-item"><a class="pf-nav-link" href="portfolio.html">Portfolio</a></li>
        <li class="nav-item"><a class="pf-nav-link" href="documentation.html">Docs</a></li>
        <li class="nav-item"><a class="pf-nav-link" href="style-guide.html">Style Guide</a></li>
      `
      : `
        <li class="nav-item"><a class="pf-nav-link ${isActive(['index-arcade.html', 'index-handheld.html', 'index-cyber.html'], currentPage)}" href="${editionHome}">Home</a></li>
        <li class="nav-item"><a class="pf-nav-link ${isActive('about.html', currentPage)}" href="about.html">About</a></li>
        <li class="nav-item"><a class="pf-nav-link ${isActive(['services.html', 'service-details.html'], currentPage)}" href="services.html">Services</a></li>
        <li class="nav-item"><a class="pf-nav-link ${isActive(['portfolio.html', 'portfolio-details.html'], currentPage)}" href="portfolio.html">Portfolio</a></li>
        <li class="nav-item"><a class="pf-nav-link ${isActive(['blog.html', 'blog-details.html'], currentPage)}" href="blog.html">Blog</a></li>
        <li class="nav-item dropdown">
          <a class="pf-nav-link dropdown-toggle ${isActive(['experience.html', 'pricing.html', 'testimonials.html', 'style-guide.html', 'documentation.html', 'contact.html'], currentPage)}" href="experience.html" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Pages
          </a>
          <ul class="dropdown-menu pf-dropdown-menu">
            <li><a class="dropdown-item pf-dropdown-item ${isActive('experience.html', currentPage)}" href="experience.html"><span>Experience</span><i class="ti ti-timeline"></i></a></li>
            <li><a class="dropdown-item pf-dropdown-item ${isActive('pricing.html', currentPage)}" href="pricing.html"><span>Pricing</span><i class="ti ti-coin"></i></a></li>
            <li><a class="dropdown-item pf-dropdown-item ${isActive('testimonials.html', currentPage)}" href="testimonials.html"><span>Testimonials</span><i class="ti ti-message-star"></i></a></li>
            <li><a class="dropdown-item pf-dropdown-item ${isActive('contact.html', currentPage)}" href="contact.html"><span>Contact</span><i class="ti ti-mail"></i></a></li>
            <li><hr class="dropdown-divider my-1"></li>
            <li><a class="dropdown-item pf-dropdown-item ${isActive('style-guide.html', currentPage)}" href="style-guide.html"><span>Style Guide</span><i class="ti ti-palette"></i></a></li>
            <li><a class="dropdown-item pf-dropdown-item ${isActive('documentation.html', currentPage)}" href="documentation.html"><span>Documentation</span><i class="ti ti-book"></i></a></li>
            <li><a class="dropdown-item pf-dropdown-item" href="index.html"><span>All Demos</span><i class="ti ti-layout-grid"></i></a></li>
          </ul>
        </li>
      `;

    const mobileLinks = `
      <a class="pf-dropdown-item py-2" href="index.html">Demo Selection <i class="ti ti-layout-grid"></i></a>
      <a class="pf-dropdown-item py-2" href="${editionHome}">Edition Home <i class="ti ti-home"></i></a>
      <a class="pf-dropdown-item py-2" href="about.html">About <i class="ti ti-user"></i></a>
      <a class="pf-dropdown-item py-2" href="services.html">Services <i class="ti ti-wand"></i></a>
      <a class="pf-dropdown-item py-2" href="portfolio.html">Portfolio <i class="ti ti-briefcase"></i></a>
      <a class="pf-dropdown-item py-2" href="experience.html">Experience <i class="ti ti-timeline"></i></a>
      <a class="pf-dropdown-item py-2" href="pricing.html">Pricing <i class="ti ti-coin"></i></a>
      <a class="pf-dropdown-item py-2" href="testimonials.html">Testimonials <i class="ti ti-message-star"></i></a>
      <a class="pf-dropdown-item py-2" href="blog.html">Blog <i class="ti ti-article"></i></a>
      <a class="pf-dropdown-item py-2" href="contact.html">Contact <i class="ti ti-mail"></i></a>
      <a class="pf-dropdown-item py-2" href="style-guide.html">Style Guide <i class="ti ti-palette"></i></a>
      <a class="pf-dropdown-item py-2" href="documentation.html">Documentation <i class="ti ti-book"></i></a>
    `;

    container.innerHTML = `
      <a class="pf-skip-link" href="#main-content">Skip to main content</a>
      <header class="pf-header" id="pfTopHeader">
        <div class="container">
          <nav class="pf-navbar" aria-label="Primary navigation">
            <a class="pf-brand" href="${isDemoLanding ? 'index.html' : editionHome}">
              <span class="pf-brand-mark" aria-hidden="true">
                <i class="ti ti-device-gamepad-2 fs-5"></i>
              </span>
              <span>PixelFolio</span>
            </a>

            <ul class="pf-nav-list d-none d-lg-flex">
              ${navLinks}
            </ul>

            <div class="pf-header-actions">
              <div class="dropdown d-none d-sm-block">
                <button class="pf-icon-btn dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false" aria-label="Switch portfolio edition">
                  <i class="ti ti-layers-intersect"></i>
                  <span data-pf-active-edition>Arcade</span>
                </button>
                <ul class="dropdown-menu dropdown-menu-end pf-dropdown-menu">
                  <li>
                    <button type="button" class="dropdown-item pf-dropdown-item" data-pf-set-edition="arcade">
                      <span>01. Colorful Arcade</span>
                      <span class="pf-edition-swatch" style="background:#7546FF"></span>
                    </button>
                  </li>
                  <li>
                    <button type="button" class="dropdown-item pf-dropdown-item" data-pf-set-edition="handheld">
                      <span>02. Handheld Olive</span>
                      <span class="pf-edition-swatch" style="background:#8BAC0F"></span>
                    </button>
                  </li>
                  <li>
                    <button type="button" class="dropdown-item pf-dropdown-item" data-pf-set-edition="cyber">
                      <span>03. Cyber Arcade</span>
                      <span class="pf-edition-swatch" style="background:#00E5FF"></span>
                    </button>
                  </li>
                  <li><hr class="dropdown-divider my-1"></li>
                  <li>
                    <a class="dropdown-item pf-dropdown-item" href="index.html">
                      <span>Demo Gallery</span>
                      <i class="ti ti-external-link"></i>
                    </a>
                  </li>
                </ul>
              </div>

              <button type="button" class="pf-icon-btn" data-pf-theme-toggle aria-label="Toggle color theme">
                <i class="ti ti-moon-stars"></i>
                <span class="d-none d-xl-inline" data-pf-theme-label>Dark</span>
              </button>

              <a class="pf-btn pf-btn-primary pf-btn-sm d-none d-md-inline-flex" href="contact.html">
                <span>Start Quest</span>
                <i class="ti ti-arrow-right"></i>
              </a>

              <button class="pf-icon-btn d-lg-none" type="button" data-bs-toggle="offcanvas" data-bs-target="#pfMobileDrawer" aria-controls="pfMobileDrawer" aria-label="Open navigation menu">
                <i class="ti ti-menu-2 fs-5"></i>
              </button>
            </div>
          </nav>
        </div>
      </header>

      <div class="offcanvas offcanvas-end" tabindex="-1" id="pfMobileDrawer" aria-labelledby="pfMobileDrawerLabel" style="background: var(--pf-surface); color: var(--pf-ink); border-left: var(--pf-border-width) solid var(--pf-border);">
        <div class="offcanvas-header border-bottom" style="border-color: var(--pf-border-subtle) !important;">
          <h5 class="offcanvas-title pf-pixel fs-6" id="pfMobileDrawerLabel">MENU</h5>
          <button type="button" class="pf-icon-btn" data-bs-dismiss="offcanvas" aria-label="Close navigation menu">
            <i class="ti ti-x"></i>
          </button>
        </div>
        <div class="offcanvas-body d-flex flex-column justify-content-between gap-4">
          <div class="d-flex flex-column gap-1">
            ${mobileLinks}
          </div>
          <div class="pt-3 border-top" style="border-color: var(--pf-border-subtle) !important;">
            <p class="pf-pixel mb-2" style="font-size:0.6rem;">EDITION</p>
            <div class="d-grid gap-2 mb-3">
              <button type="button" class="pf-btn pf-btn-secondary pf-btn-sm" data-pf-set-edition="arcade">01. Colorful Arcade</button>
              <button type="button" class="pf-btn pf-btn-secondary pf-btn-sm" data-pf-set-edition="handheld">02. Handheld Olive</button>
              <button type="button" class="pf-btn pf-btn-secondary pf-btn-sm" data-pf-set-edition="cyber">03. Cyber Arcade</button>
            </div>
            <a href="contact.html" class="pf-btn pf-btn-primary w-100">Start New Quest</a>
          </div>
        </div>
      </div>
    `;
  }

  function renderFooter() {
    const container = document.getElementById('pf-footer');
    if (!container) return;

    const year = new Date().getFullYear();

    container.innerHTML = `
      <footer class="pf-footer">
        <div class="container">
          <div class="row g-4 pb-4 border-bottom" style="border-color: var(--pf-border-subtle) !important;">
            <div class="col-lg-4 col-md-6">
              <a class="pf-brand mb-3" href="index.html">
                <span class="pf-brand-mark" aria-hidden="true">
                  <i class="ti ti-device-gamepad-2 fs-5"></i>
                </span>
                <span>PixelFolio</span>
              </a>
              <p class="pf-text-muted mb-3" style="max-width: 34ch;">
                Retro-gaming-inspired portfolio HTML5 template featuring Colorful Arcade, Game Boy Handheld, and Cyber Arcade editions.
              </p>
              <div class="d-flex flex-wrap gap-2">
                <a class="pf-icon-btn" href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
                  <i class="ti ti-brand-github"></i>
                </a>
                <a class="pf-icon-btn" href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
                  <i class="ti ti-brand-linkedin"></i>
                </a>
                <a class="pf-icon-btn" href="https://dribbble.com" target="_blank" rel="noopener noreferrer" aria-label="Dribbble profile">
                  <i class="ti ti-brand-dribbble"></i>
                </a>
                <a class="pf-icon-btn" href="https://x.com" target="_blank" rel="noopener noreferrer" aria-label="X profile">
                  <i class="ti ti-brand-x"></i>
                </a>
              </div>
            </div>

            <div class="col-lg-2 col-6">
              <h2 class="h6 pf-pixel mb-3" style="font-size:0.65rem;">EDITIONS</h2>
              <ul class="list-unstyled d-flex flex-column gap-1 mb-0">
                <li><a class="pf-footer-link" href="index.html">Demo Hub</a></li>
                <li><a class="pf-footer-link" href="index-arcade.html">Arcade Edition</a></li>
                <li><a class="pf-footer-link" href="index-handheld.html">Handheld Edition</a></li>
                <li><a class="pf-footer-link" href="index-cyber.html">Cyber Edition</a></li>
              </ul>
            </div>

            <div class="col-lg-3 col-6">
              <h2 class="h6 pf-pixel mb-3" style="font-size:0.65rem;">PORTFOLIO</h2>
              <ul class="list-unstyled d-flex flex-column gap-1 mb-0">
                <li><a class="pf-footer-link" href="about.html">About & Stats</a></li>
                <li><a class="pf-footer-link" href="services.html">Services & Power-Ups</a></li>
                <li><a class="pf-footer-link" href="portfolio.html">Featured Projects</a></li>
                <li><a class="pf-footer-link" href="experience.html">Experience Timeline</a></li>
                <li><a class="pf-footer-link" href="pricing.html">Quest Packages</a></li>
              </ul>
            </div>

            <div class="col-lg-3 col-md-6">
              <h2 class="h6 pf-pixel mb-3" style="font-size:0.65rem;">RESOURCES</h2>
              <ul class="list-unstyled d-flex flex-column gap-1 mb-0">
                <li><a class="pf-footer-link" href="testimonials.html">Client Testimonials</a></li>
                <li><a class="pf-footer-link" href="blog.html">Developer Journal</a></li>
                <li><a class="pf-footer-link" href="style-guide.html">Design Style Guide</a></li>
                <li><a class="pf-footer-link" href="documentation.html">Template Docs</a></li>
                <li><a class="pf-footer-link" href="contact.html">Contact Form</a></li>
              </ul>
            </div>
          </div>

          <div class="pt-4 d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3">
            <p class="mb-0 pf-mono small pf-text-muted">
              &copy; ${year} PixelFolio by Alex Mercer. Crafted with HTML5, Bootstrap 5.3 &amp; GSAP.
            </p>
            <div class="pf-meta-row">
              <a class="pf-footer-link" href="documentation.html">Documentation</a>
              <span class="pf-meta-sep" aria-hidden="true">/</span>
              <a class="pf-footer-link" href="style-guide.html">Style Guide</a>
              <span class="pf-meta-sep" aria-hidden="true">/</span>
              <a class="pf-footer-link" href="404.html">404 Screen</a>
            </div>
          </div>
        </div>
      </footer>

      <button type="button" class="pf-back-to-top" id="pfBackToTop" aria-label="Back to top">
        <i class="ti ti-arrow-up fs-5"></i>
      </button>
    `;
  }

  renderHeader();
  renderFooter();

  if (window.PixelFolioTheme) {
    window.PixelFolioTheme.syncUI();
  }
})();
