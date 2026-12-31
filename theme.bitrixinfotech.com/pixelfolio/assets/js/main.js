/* ==========================================================================
   PixelFolio — Main Application Script (main.js)
   Handles sticky header, back-to-top, resume download, smooth anchors,
   code copy buttons, and dynamic inner detail pages.
   ========================================================================== */

(function () {
  function initScrollChrome() {
    const header = document.getElementById('pfTopHeader');
    const backBtn = document.getElementById('pfBackToTop');

    const onScroll = () => {
      const y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle('is-scrolled', y > 24);
      if (backBtn) backBtn.classList.toggle('is-visible', y > 420);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (backBtn) {
      backBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  function initSmoothAnchors() {
    document.addEventListener('click', (event) => {
      const anchor = event.target.closest('a[href^="#"]');
      if (!anchor) return;
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      event.preventDefault();
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });

      // Close mobile drawer if open
      const drawerEl = document.getElementById('pfMobileDrawer');
      if (drawerEl && window.bootstrap) {
        const instance = window.bootstrap.Offcanvas.getInstance(drawerEl);
        if (instance) instance.hide();
      }
    });
  }

  function initResumeDownload() {
    document.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-pf-download-resume]');
      if (!btn) return;
      event.preventDefault();

      const resumeContent = [
        'ALEX MERCER — FRONTEND ARCHITECT & RETRO UI ENGINEER',
        'Location: Portland, OR | Email: hello@pixelfolio.dev | Portfolio: pixelfolio.dev',
        '========================================================================',
        '',
        'SUMMARY',
        '8+ years designing and engineering responsive web applications, creative',
        'design systems, and interactive game-inspired digital products.',
        '',
        'CORE SKILLS',
        '- Frontend: Semantic HTML5, CSS3 Custom Properties, Bootstrap 5.3, ES6+ JS',
        '- Motion & UI: GSAP + ScrollTrigger, Swiper.js, Web Audio API, Canvas 2D',
        '- Design Systems: WCAG AA Accessibility, Multi-Theme Token Architecture',
        '',
        'EXPERIENCE',
        '2023–Present | Lead UI Engineer, PixelForge Interactive',
        '2020–2023    | Senior Frontend Developer, WaveChip Studios',
        '2018–2020    | Interactive Web Designer, NorthCoast Digital',
        '',
        'EDUCATION',
        'B.S. in Interactive Media & Computer Science — Oregon Tech Institute'
      ].join('\n');

      const blob = new Blob([resumeContent], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Alex-Mercer-PixelFolio-Resume.html';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      const labelSpan = btn.querySelector('[data-pf-resume-label]');
      if (labelSpan) {
        const prev = labelSpan.textContent;
        labelSpan.textContent = 'Resume Downloaded!';
        setTimeout(() => {
          labelSpan.textContent = prev;
        }, 2400);
      }
    });
  }

  function initCopyCodeButtons() {
    document.querySelectorAll('[data-pf-copy-target]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const selector = btn.getAttribute('data-pf-copy-target');
        const codeEl = document.querySelector(selector);
        if (!codeEl) return;
        try {
          await navigator.clipboard.writeText(codeEl.textContent.trim());
          const prev = btn.innerHTML;
          btn.innerHTML = '<i class="ti ti-check"></i><span>Copied</span>';
          setTimeout(() => {
            btn.innerHTML = prev;
          }, 1800);
        } catch (_) {
          // Clipboard fallback silently ignored
        }
      });
    });
  }

  function renderPortfolioDetailsPage() {
    const root = document.getElementById('pfPortfolioDetailRoot');
    if (!root || !window.PIXELFOLIO_DATA) return;

    const projects = window.PIXELFOLIO_DATA.projects;
    const params = new URLSearchParams(window.location.search);
    const id = params.get('project') || 'arcade-quest';
    const currentIndex = Math.max(0, projects.findIndex((p) => p.id === id));
    const project = projects[currentIndex] || projects[0];
    const nextProject = projects[(currentIndex + 1) % projects.length];
    const related = projects.filter((p) => p.id !== project.id).slice(0, 2);

    const titleEl = document.getElementById('pfDetailPageTitle');
    const crumbEl = document.getElementById('pfDetailCrumb');
    if (titleEl) titleEl.textContent = project.title;
    if (crumbEl) crumbEl.textContent = project.title;
    document.title = `${project.title} — PixelFolio Case Study`;

    root.innerHTML = `
      <div class="row g-4 mb-5">
        <div class="col-12">
          <div class="pf-card p-0 overflow-hidden">
            <div class="pf-window-bar">
              <div class="pf-window-dots" aria-hidden="true">
                <span class="pf-window-dot pf-dot-1"></span>
                <span class="pf-window-dot pf-dot-2"></span>
                <span class="pf-window-dot pf-dot-3"></span>
              </div>
              <span>STAGE ${project.number} // ${project.category.toUpperCase()}</span>
              <span>${project.year}</span>
            </div>
            <div class="pf-screen-fx">
              <img src="${project.image}" alt="${project.title} showcase banner" class="w-100" style="max-height: 540px; object-fit: cover;">
            </div>
          </div>
        </div>
      </div>

      <div class="row g-4 mb-5">
        <div class="col-lg-8">
          <div class="pf-card mb-4">
            <p class="pf-kicker"><span class="pf-kicker-num">01</span> PROJECT OVERVIEW</p>
            <h2 class="h3 mb-3">${project.title}</h2>
            <p class="pf-text-muted mb-4">${project.summary}</p>
            <div class="row g-4">
              <div class="col-md-6">
                <h3 class="h5 mb-2">The Challenge</h3>
                <p class="pf-text-muted mb-0">${project.challenge}</p>
              </div>
              <div class="col-md-6">
                <h3 class="h5 mb-2">The Solution</h3>
                <p class="pf-text-muted mb-0">${project.solution}</p>
              </div>
            </div>
          </div>

          <div class="pf-card mb-4">
            <p class="pf-kicker"><span class="pf-kicker-num">02</span> DESIGN &amp; BUILD PROCESS</p>
            <h3 class="h4 mb-3">Quest Milestones</h3>
            <div class="d-flex flex-column gap-3">
              ${project.process
                .map(
                  (step, idx) => `
                  <div class="d-flex align-items-start gap-3 p-3 border" style="border-color: var(--pf-border-subtle) !important; background: var(--pf-bg);">
                    <span class="pf-kicker-num flex-shrink-0">0${idx + 1}</span>
                    <p class="mb-0">${step}</p>
                  </div>
                `
                )
                .join('')}
            </div>
          </div>

          <div class="pf-card">
            <p class="pf-kicker"><span class="pf-kicker-num">03</span> VISUAL GALLERY</p>
            <div class="row g-3">
              ${project.gallery
                .map(
                  (imgSrc, idx) => `
                  <div class="col-sm-6">
                    <div class="border overflow-hidden" style="border-width: 2px !important; border-color: var(--pf-border) !important;">
                      <img src="${imgSrc}" alt="${project.title} screenshot ${idx + 1}" class="w-100" style="aspect-ratio: 4/3; object-fit: cover;" loading="lazy">
                    </div>
                  </div>
                `
                )
                .join('')}
            </div>
          </div>
        </div>

        <div class="col-lg-4">
          <div class="pf-card mb-4">
            <p class="pf-kicker"><span class="pf-kicker-num">SPECS</span> METADATA</p>
            <dl class="row mb-0 g-2">
              <dt class="col-5 pf-mono small pf-text-muted">Client</dt>
              <dd class="col-7 fw-semibold mb-2">${project.client}</dd>
              <dt class="col-5 pf-mono small pf-text-muted">Role</dt>
              <dd class="col-7 fw-semibold mb-2">${project.role}</dd>
              <dt class="col-5 pf-mono small pf-text-muted">Timeline</dt>
              <dd class="col-7 fw-semibold mb-2 pf-tabular">${project.duration}</dd>
              <dt class="col-5 pf-mono small pf-text-muted">Category</dt>
              <dd class="col-7 fw-semibold mb-2">${project.category}</dd>
              <dt class="col-5 pf-mono small pf-text-muted">Stack</dt>
              <dd class="col-7 pf-mono small mb-0">${project.tags.join(' · ')}</dd>
            </dl>
          </div>

          <div class="pf-card mb-4">
            <p class="pf-kicker"><span class="pf-kicker-num">XP</span> OUTCOMES</p>
            <div class="d-flex flex-column gap-3">
              ${project.results
                .map(
                  (r) => `
                  <div class="p-3 border" style="border-color: var(--pf-border) !important; background: var(--pf-bg);">
                    <div class="pf-stat-value">${r.value}</div>
                    <div class="pf-stat-label">${r.label}</div>
                  </div>
                `
                )
                .join('')}
            </div>
          </div>

          <div class="pf-card">
            <h3 class="h5 mb-2">Need a Similar Build?</h3>
            <p class="pf-text-muted small mb-3">Let's scope your interface architecture, performance goals, and launch timeline.</p>
            <a href="contact.html" class="pf-btn pf-btn-primary w-100">Start This Quest <i class="ti ti-arrow-right"></i></a>
          </div>
        </div>
      </div>

      <div class="pf-card mb-5 d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
        <div>
          <span class="pf-mono small pf-text-muted">NEXT STAGE</span>
          <h3 class="h4 mb-0">${nextProject.title}</h3>
        </div>
        <a href="portfolio-details.html?project=${nextProject.id}" class="pf-btn pf-btn-accent">
          <span>Load Next Project</span>
          <i class="ti ti-arrow-right"></i>
        </a>
      </div>

      <div>
        <h3 class="h4 mb-4">Related Quests</h3>
        <div class="row g-4">
          ${related
            .map(
              (rel) => `
              <div class="col-md-6">
                <article class="pf-card pf-card-interactive pf-project-card">
                  <div class="pf-project-thumb pf-screen-fx">
                    <img src="${rel.image}" alt="${rel.title}" loading="lazy">
                  </div>
                  <div class="pf-project-body">
                    <div class="pf-meta-row mb-2">
                      <span>Stage ${rel.number}</span>
                      <span class="pf-meta-sep" aria-hidden="true">/</span>
                      <span>${rel.category}</span>
                    </div>
                    <h4 class="h5 mb-2">${rel.title}</h4>
                    <p class="pf-text-muted small mb-3">${rel.summary}</p>
                    <a href="portfolio-details.html?project=${rel.id}" class="pf-btn pf-btn-secondary pf-btn-sm mt-auto align-self-start">
                      <span>Inspect Case Study</span>
                      <i class="ti ti-arrow-up-right"></i>
                    </a>
                  </div>
                </article>
              </div>
            `
            )
            .join('')}
        </div>
      </div>
    `;
  }

  function renderServiceDetailsPage() {
    const root = document.getElementById('pfServiceDetailRoot');
    if (!root || !window.PIXELFOLIO_DATA) return;

    const services = window.PIXELFOLIO_DATA.services;
    const params = new URLSearchParams(window.location.search);
    const id = params.get('service') || 'frontend-dev';
    const service = services.find((s) => s.id === id) || services[0];
    const related = services.filter((s) => s.id !== service.id).slice(0, 3);

    const titleEl = document.getElementById('pfServicePageTitle');
    const crumbEl = document.getElementById('pfServiceCrumb');
    if (titleEl) titleEl.textContent = service.title;
    if (crumbEl) crumbEl.textContent = service.title;
    document.title = `${service.title} — PixelFolio Services`;

    root.innerHTML = `
      <div class="row g-4 mb-5">
        <div class="col-lg-8">
          <div class="pf-card mb-4">
            <div class="d-flex align-items-center gap-3 mb-3">
              <div class="pf-service-icon ${service.colorClass} mb-0">
                <i class="ti ${service.icon}"></i>
              </div>
              <div>
                <div class="pf-service-num mb-1">POWER-UP ${service.number}</div>
                <h2 class="h3 mb-0">${service.title}</h2>
              </div>
            </div>
            <p class="lead mb-4">${service.tagline}</p>

            <h3 class="h5 mb-3">Key Benefits</h3>
            <ul class="pf-feature-list mt-0 mb-4">
              ${service.benefits.map((b) => `<li><i class="ti ti-circle-check text-success mt-1"></i><span>${b}</span></li>`).join('')}
            </ul>

            <h3 class="h5 mb-3">Core Capabilities</h3>
            <div class="row g-3">
              ${service.features
                .map(
                  (f) => `
                  <div class="col-sm-6">
                    <div class="p-3 border h-100" style="border-color: var(--pf-border) !important; background: var(--pf-bg);">
                      <i class="ti ti-sparkles mb-2 d-inline-block" style="color: var(--pf-primary);"></i>
                      <p class="mb-0 fw-semibold small">${f}</p>
                    </div>
                  </div>
                `
                )
                .join('')}
            </div>
          </div>

          <div class="pf-card">
            <p class="pf-kicker"><span class="pf-kicker-num">FLOW</span> DELIVERY WORKFLOW</p>
            <div class="row g-3">
              ${service.workflow
                .map(
                  (w) => `
                  <div class="col-md-6">
                    <div class="p-3 border h-100" style="border-color: var(--pf-border) !important; background: var(--pf-bg);">
                      <span class="pf-pixel d-inline-block mb-2" style="font-size:0.6rem; color: var(--pf-primary);">${w.step}</span>
                      <h4 class="h6 mb-1">${w.title}</h4>
                      <p class="small pf-text-muted mb-0">${w.desc}</p>
                    </div>
                  </div>
                `
                )
                .join('')}
            </div>
          </div>
        </div>

        <div class="col-lg-4">
          <div class="pf-card mb-4">
            <p class="pf-kicker"><span class="pf-kicker-num">LOOT</span> DELIVERABLES</p>
            <div class="d-flex justify-content-between align-items-baseline mb-3 pb-3 border-bottom" style="border-color: var(--pf-border-subtle) !important;">
              <div>
                <div class="pf-mono small pf-text-muted">Starting Investment</div>
                <div class="pf-price-amount">${service.priceFrom}</div>
              </div>
              <div class="text-end">
                <div class="pf-mono small pf-text-muted">Estimated Sprint</div>
                <div class="fw-bold pf-tabular">${service.timeline}</div>
              </div>
            </div>
            <ul class="pf-feature-list mt-0">
              ${service.deliverables.map((d) => `<li><i class="ti ti-package mt-1"></i><span>${d}</span></li>`).join('')}
            </ul>
            <a href="contact.html?package=full-campaign" class="pf-btn pf-btn-primary w-100">
              <span>Book This Service</span>
              <i class="ti ti-arrow-right"></i>
            </a>
          </div>

          <div class="pf-card">
            <h3 class="h5 mb-3">Other Services</h3>
            <div class="d-flex flex-column gap-2">
              ${related
                .map(
                  (r) => `
                  <a href="service-details.html?service=${r.id}" class="d-flex align-items-center justify-content-between p-2 border" style="border-color: var(--pf-border-subtle) !important;">
                    <span class="fw-semibold small">${r.number}. ${r.title}</span>
                    <i class="ti ti-arrow-right"></i>
                  </a>
                `
                )
                .join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderBlogDetailsPage() {
    const root = document.getElementById('pfBlogDetailRoot');
    if (!root || !window.PIXELFOLIO_DATA) return;

    const posts = window.PIXELFOLIO_DATA.blogPosts;
    const params = new URLSearchParams(window.location.search);
    const id = params.get('post') || 'pixel-css-grid';
    const post = posts.find((p) => p.id === id) || posts[0];
    const related = posts.filter((p) => p.id !== post.id);

    const titleEl = document.getElementById('pfBlogPageTitle');
    const crumbEl = document.getElementById('pfBlogCrumb');
    if (titleEl) titleEl.textContent = post.title;
    if (crumbEl) crumbEl.textContent = post.category;
    document.title = `${post.title} — PixelFolio Journal`;

    const shareUrl = encodeURIComponent(window.location.href);
    const shareTitle = encodeURIComponent(post.title);

    root.innerHTML = `
      <div class="row g-4">
        <div class="col-lg-8">
          <article class="pf-card mb-4">
            <div class="pf-meta-row mb-3">
              <span>${post.category}</span>
              <span class="pf-meta-sep" aria-hidden="true">·</span>
              <span>${post.date}</span>
              <span class="pf-meta-sep" aria-hidden="true">·</span>
              <span>${post.readTime}</span>
              <span class="pf-meta-sep" aria-hidden="true">·</span>
              <span>By ${post.author}</span>
            </div>

            <div class="border mb-4 overflow-hidden" style="border-width: 2px !important; border-color: var(--pf-border) !important;">
              <img src="${post.image}" alt="${post.title}" class="w-100" style="max-height: 440px; object-fit: cover;">
            </div>

            <p class="lead mb-4">${post.excerpt}</p>

            ${post.sections
              .map(
                (sec) => `
                <section id="${sec.id}" class="mb-4 pb-3 border-bottom" style="border-color: var(--pf-border-subtle) !important;">
                  <h2 class="h4 mb-3">${sec.heading}</h2>
                  <p class="pf-text-muted mb-0">${sec.body}</p>
                </section>
              `
              )
              .join('')}

            <div class="d-flex flex-wrap align-items-center justify-content-between gap-3 pt-2">
              <div class="d-flex align-items-center gap-3">
                <div class="pf-avatar-pixel">
                  <span class="pf-pixel" style="font-size:0.75rem;">AM</span>
                </div>
                <div>
                  <div class="fw-bold">${post.author}</div>
                  <div class="small pf-text-muted">Frontend Architect &amp; Retro UI Engineer</div>
                </div>
              </div>

              <div class="d-flex align-items-center gap-2">
                <span class="pf-mono small pf-text-muted me-1">Share:</span>
                <a class="pf-icon-btn" href="https://x.com/intent/tweet?text=${shareTitle}&url=${shareUrl}" target="_blank" rel="noopener noreferrer" aria-label="Share on X">
                  <i class="ti ti-brand-x"></i>
                </a>
                <a class="pf-icon-btn" href="https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}" target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn">
                  <i class="ti ti-brand-linkedin"></i>
                </a>
              </div>
            </div>
          </article>
        </div>

        <aside class="col-lg-4">
          <div class="pf-toc-box">
            <div class="pf-card mb-4">
              <p class="pf-kicker"><span class="pf-kicker-num">TOC</span> IN THIS ARTICLE</p>
              <nav aria-label="Table of contents">
                ${post.sections
                  .map((sec) => `<a class="pf-toc-link" href="#${sec.id}">${sec.heading}</a>`)
                  .join('')}
              </nav>
            </div>

            <div class="pf-card">
              <p class="pf-kicker"><span class="pf-kicker-num">MORE</span> RELATED ARTICLES</p>
              <div class="d-flex flex-column gap-3">
                ${related
                  .map(
                    (r) => `
                    <a href="blog-details.html?post=${r.id}" class="d-flex flex-column gap-1 pb-2 border-bottom" style="border-color: var(--pf-border-subtle) !important;">
                      <span class="pf-mono small pf-text-muted">${r.category} · ${r.readTime}</span>
                      <span class="fw-bold">${r.title}</span>
                    </a>
                  `
                  )
                  .join('')}
              </div>
            </div>
          </div>
        </aside>
      </div>
    `;
  }

  document.addEventListener('DOMContentLoaded', () => {
    initScrollChrome();
    initSmoothAnchors();
    initResumeDownload();
    initCopyCodeButtons();
    renderPortfolioDetailsPage();
    renderServiceDetailsPage();
    renderBlogDetailsPage();
  });
})();
