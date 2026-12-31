/* ==========================================================================
   PixelFolio — GSAP Animations, Counters, Typing & Swiper (animations.js)
   Respects prefers-reduced-motion and ensures zero-latency content access.
   ========================================================================== */

(function () {
  function isReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function initCounters() {
    const counters = document.querySelectorAll('[data-pf-count]');
    if (!counters.length) return;

    const animateCounter = (el) => {
      if (el.dataset.counted === 'true') return;
      el.dataset.counted = 'true';
      const target = parseFloat(el.getAttribute('data-pf-count')) || 0;
      const suffix = el.getAttribute('data-pf-suffix') || '';

      if (isReducedMotion()) {
        el.textContent = `${target}${suffix}`;
        return;
      }

      const obj = { val: 0 };
      if (window.gsap) {
        window.gsap.to(obj, {
          val: target,
          duration: 1.25,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = `${Math.round(obj.val)}${suffix}`;
          }
        });
      } else {
        el.textContent = `${target}${suffix}`;
      }
    };

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateCounter(entry.target);
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.25 }
      );
      counters.forEach((c) => obs.observe(c));
    } else {
      counters.forEach(animateCounter);
    }
  }

  function initSkillBars() {
    const bars = document.querySelectorAll('[data-skill-level]');
    if (!bars.length) return;

    const fillBar = (bar) => {
      const level = bar.getAttribute('data-skill-level') || '80';
      bar.style.width = `${level}%`;
    };

    if (isReducedMotion() || !('IntersectionObserver' in window)) {
      bars.forEach(fillBar);
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            fillBar(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    bars.forEach((b) => obs.observe(b));
  }

  function initTypingRole() {
    const target = document.getElementById('pfHeroTyped');
    if (!target) return;

    const rolesAttr = target.getAttribute('data-roles');
    const roles = rolesAttr
      ? rolesAttr.split('|')
      : ['Frontend Architect', 'Retro UI Engineer', 'Creative Technologist', 'Design Systems Lead'];

    if (isReducedMotion()) {
      target.textContent = roles[0];
      return;
    }

    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = false;

    function tick() {
      const current = roles[roleIdx];
      if (!deleting) {
        charIdx++;
        target.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
          deleting = true;
          setTimeout(tick, 1800);
          return;
        }
        setTimeout(tick, 68);
      } else {
        charIdx--;
        target.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          setTimeout(tick, 320);
          return;
        }
        setTimeout(tick, 36);
      }
    }

    target.textContent = roles[0];
    setTimeout(() => {
      deleting = true;
      tick();
    }, 2000);
  }

  function initGsapReveals() {
    if (isReducedMotion() || !window.gsap || !window.ScrollTrigger) return;

    window.gsap.registerPlugin(window.ScrollTrigger);

    // Hero entrance
    const heroItems = document.querySelectorAll('.pf-hero-reveal');
    if (heroItems.length) {
      window.gsap.from(heroItems, {
        opacity: 0,
        y: 20,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity'
      });
    }

    // Section scroll reveals
    document.querySelectorAll('.pf-reveal').forEach((el) => {
      window.gsap.from(el, {
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true
        },
        opacity: 0,
        y: 22,
        duration: 0.5,
        ease: 'power2.out',
        clearProps: 'transform,opacity'
      });
    });

    // Staggered card grids
    document.querySelectorAll('[data-pf-stagger]').forEach((grid) => {
      const cards = grid.querySelectorAll('.pf-stagger-item');
      if (!cards.length) return;
      window.gsap.from(cards, {
        scrollTrigger: {
          trigger: grid,
          start: 'top 86%',
          once: true
        },
        opacity: 0,
        y: 20,
        duration: 0.45,
        stagger: 0.07,
        ease: 'power2.out',
        clearProps: 'transform,opacity'
      });
    });
  }

  function initSwipers() {
    if (!window.Swiper) return;
    const sliders = document.querySelectorAll('.pf-testimonial-swiper');
    sliders.forEach((el) => {
      new window.Swiper(el, {
        slidesPerView: 1,
        spaceBetween: 24,
        loop: true,
        grabCursor: true,
        keyboard: { enabled: true },
        pagination: {
          el: el.querySelector('.swiper-pagination'),
          clickable: true
        },
        navigation: {
          nextEl: document.querySelector('[data-pf-swiper-next]'),
          prevEl: document.querySelector('[data-pf-swiper-prev]')
        },
        breakpoints: {
          768: { slidesPerView: 2 },
          1200: { slidesPerView: 2 }
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initCounters();
    initSkillBars();
    initTypingRole();
    initGsapReveals();
    initSwipers();
  });
})();
