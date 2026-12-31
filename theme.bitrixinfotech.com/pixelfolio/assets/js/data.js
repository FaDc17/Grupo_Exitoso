/* ==========================================================================
   PixelFolio — Portfolio Content & Case Study Store (data.js)
   Centralized data for dynamic inner detail pages (Portfolio, Service, Blog).
   ========================================================================== */

window.PIXELFOLIO_DATA = {
  developer: {
    name: 'Alex Mercer',
    handle: 'Player One',
    role: 'Frontend Architect & Retro UI Engineer',
    location: 'Portland, OR',
    email: 'hello@pixelfolio.dev',
    yearsExp: 8,
    projectsShipped: 64,
    awardsWon: 14,
    clientRetention: '96%'
  },

  projects: [
    {
      id: 'arcade-quest',
      number: '01',
      title: 'Arcade Quest Analytics',
      category: 'Web Apps',
      year: '2026',
      client: 'PixelForge Interactive',
      duration: '8 Weeks',
      role: 'Lead UI Engineer',
      image: 'assets/images/projects/project-arcade-quest.jpg',
      summary: 'A retro-inspired indie game telemetry and global leaderboard dashboard engineered for 60fps real-time tournament tracking.',
      tags: ['HTML5', 'Bootstrap 5', 'Charting', 'WebSockets'],
      challenge: 'Indie arcade tournament organizers needed a live scorekeeping dashboard that felt playful for players while remaining scannable for broadcast commentators under fast-moving match conditions.',
      solution: 'Designed a high-contrast grid layout combining bold pixel-bordered leaderboard panels, tabular monospace scoring, and keyboard-navigable match filters that update with zero layout shift.',
      process: [
        'Audited broadcast overlay readability across 1080p and 4K arena screens.',
        'Built a custom tabular score component and modular card token system.',
        'Implemented delta animations for rank changes using GSAP.'
      ],
      results: [
        { label: 'Concurrent Viewers', value: '42,000+' },
        { label: 'Frame Stability', value: '60 FPS' },
        { label: 'Tournament Adoption', value: '+185%' }
      ],
      gallery: [
        'assets/images/projects/project-arcade-quest.jpg',
        'assets/images/projects/project-starlight-arena.jpg'
      ]
    },
    {
      id: 'chiptune-studio',
      number: '02',
      title: 'BitPulse Chiptune DAW',
      category: 'Web Apps',
      year: '2026',
      client: 'WaveChip Audio',
      duration: '12 Weeks',
      role: 'Frontend Architect',
      image: 'assets/images/projects/project-chiptune-studio.jpg',
      summary: 'A browser-native 8-bit synthesizer and 16-step pattern sequencer built with Web Audio API and crisp canvas waveform visualizers.',
      tags: ['Web Audio API', 'Canvas 2D', 'Vanilla JS', 'CSS Grid'],
      challenge: 'Web-based music sequencers often suffer from sluggish rotary controls, cluttered menus, and audio-visual drift during tempo changes.',
      solution: 'Engineered a sample-accurate Web Audio lookahead scheduler paired with tactile step-pad buttons, duty-cycle presets, and a real-time oscilloscope panel.',
      process: [
        'Prototyped hardware-inspired synth front panels with strict keyboard shortcuts.',
        'Built zero-dependency Canvas oscilloscope rendering at 60Hz.',
        'Optimized touch hit-areas for tablet music producers.'
      ],
      results: [
        { label: 'Monthly Tracks Created', value: '18,400' },
        { label: 'Audio Jitter', value: '< 2ms' },
        { label: 'User Retention', value: '74%' }
      ],
      gallery: [
        'assets/images/projects/project-chiptune-studio.jpg',
        'assets/images/projects/project-pixel-ui-kit.jpg'
      ]
    },
    {
      id: 'cyber-store',
      number: '03',
      title: 'NeoCircuitry Hardware Store',
      category: 'E-Commerce',
      year: '2025',
      client: 'NeoCircuitry Labs',
      duration: '6 Weeks',
      role: 'UI/UX & Frontend Lead',
      image: 'assets/images/projects/project-cyber-store.jpg',
      summary: 'High-converting dark-mode storefront for custom mechanical keyboards, artisan keycaps, and limited-edition retro hardware drops.',
      tags: ['Bootstrap 5.3', 'Swiper.html', 'GSAP', 'REST API'],
      challenge: 'Limited hardware drops generated massive traffic spikes that overwhelmed heavy SPA bundles and confused buyers during checkout.',
      solution: 'Crafted a lightweight static-first storefront with instant client-side switch filtering, crisp spec comparison tables, and sub-second page transitions.',
      process: [
        'Streamlined product configurator down to 3 decisive steps.',
        'Replaced heavy video carousels with responsive image galleries.',
        'Validated WCAG AA contrast across dark cyan and magenta highlights.'
      ],
      results: [
        { label: 'Checkout Conversion', value: '+44%' },
        { label: 'Lighthouse Score', value: '99/100' },
        { label: 'Drop Sellout Time', value: '11 Mins' }
      ],
      gallery: [
        'assets/images/projects/project-cyber-store.jpg',
        'assets/images/projects/project-arcade-quest.jpg'
      ]
    },
    {
      id: 'pixel-ui-kit',
      number: '04',
      title: 'Aurora Pixel Design System',
      category: 'Design Systems',
      year: '2025',
      client: 'Open Source / Internal',
      duration: '10 Weeks',
      role: 'Design Systems Engineer',
      image: 'assets/images/projects/project-pixel-ui-kit.jpg',
      summary: 'A multi-theme CSS custom property component library bridging playful retro-arcade geometry with enterprise accessibility.',
      tags: ['CSS Tokens', 'Bootstrap 5', 'Documentation', 'A11y'],
      challenge: 'Design teams wanted retro brutalist shadows and pixel accents without sacrificing keyboard focus visibility or responsive form ergonomics.',
      solution: 'Architected 40+ documented CSS components driven purely by semantic custom properties, supporting instant theme switching via data attributes.',
      process: [
        'Defined strict 60-30-10 token contrast matrices for light and dark palettes.',
        'Tested keyboard navigation across accordions, tabs, and modals.',
        'Published interactive live specimen docs with copyable markup.'
      ],
      results: [
        { label: 'GitHub Stars', value: '3,200+' },
        { label: 'Components', value: '48' },
        { label: 'WCAG Compliance', value: 'AA Pass' }
      ],
      gallery: [
        'assets/images/projects/project-pixel-ui-kit.jpg',
        'assets/images/projects/project-quest-ledger.jpg'
      ]
    },
    {
      id: 'starlight-arena',
      number: '05',
      title: 'Starlight Arena Web Game',
      category: 'Game UI',
      year: '2025',
      client: 'Nebula Arcade Co.',
      duration: '9 Weeks',
      role: 'Game UI & HUD Designer',
      image: 'assets/images/projects/project-starlight-arena.jpg',
      summary: 'Fast-paced 16-bit vertical space shooter featuring diegetic arcade cabinet framing, crisp pixel HUD, and gamepad support.',
      tags: ['Game UI', 'HTML5 Canvas', 'Gamepad API', 'Pixel Art'],
      challenge: 'Browser arcade games often lose players on mobile and desktop due to inconsistent HUD scaling and unreadable hit indicators.',
      solution: 'Designed a resolution-independent HUD frame with crisp pixel hearts, combo multipliers, and responsive virtual thumb controls for touch screens.',
      process: [
        'Mapped classic CRT arcade sightlines to modern 16:9 and 9:16 viewports.',
        'Added Web Gamepad API mapping with zero-latency button feedback.',
        'Balanced explosion color contrast so projectiles stay clearly visible.'
      ],
      results: [
        { label: 'Sessions Played', value: '210K+' },
        { label: 'Avg Session Time', value: '14m 20s' },
        { label: 'Community Rating', value: '4.9 / 5' }
      ],
      gallery: [
        'assets/images/projects/project-starlight-arena.jpg',
        'assets/images/projects/project-arcade-quest.jpg'
      ]
    },
    {
      id: 'quest-ledger',
      number: '06',
      title: 'HabitQuest Sprint Tracker',
      category: 'Web Apps',
      year: '2024',
      client: 'Chronicle Productivity',
      duration: '7 Weeks',
      role: 'Product Designer & Dev',
      image: 'assets/images/projects/project-quest-ledger.jpg',
      summary: 'A calm, olive-toned RPG habit and engineering sprint tracker turning daily milestones into measurable XP progression.',
      tags: ['LocalStorage', 'Vanilla ES6', 'Bootstrap Grid', 'UX'],
      challenge: 'Developers burned out by sterile Kanban boards wanted motivating daily feedback without noisy notifications or cartoon clutter.',
      solution: 'Created an editorial handheld-inspired interface with restrained XP bars, weekly sprint streaks, and offline-first browser persistence.',
      process: [
        'Interviewed 24 indie engineers on daily sprint planning habits.',
        'Designed high-contrast olive and cream palettes for all-day eye comfort.',
        'Built zero-latency keyboard capture for quick daily quest logging.'
      ],
      results: [
        { label: 'Daily Active Teams', value: '1,450' },
        { label: 'Task Completion', value: '+38%' },
        { label: 'Bundle Weight', value: '34 KB' }
      ],
      gallery: [
        'assets/images/projects/project-quest-ledger.jpg',
        'assets/images/projects/project-pixel-ui-kit.jpg'
      ]
    }
  ],

  services: [
    {
      id: 'frontend-dev',
      number: '01',
      icon: 'ti-code',
      colorClass: 'pf-icon-purple',
      title: 'Frontend Development',
      tagline: 'Semantic, lightning-fast HTML5, CSS3, and modular JavaScript engineered for 99+ Lighthouse performance.',
      priceFrom: '$2,400',
      timeline: '2–4 Weeks',
      tags: ['HTML5', 'CSS3', 'Vanilla JS', 'Bootstrap 5.3'],
      benefits: [
        'Clean, W3C-valid semantic markup ready for SEO and screen readers.',
        'Zero bloated runtime dependencies or fragile abstraction layers.',
        'Cross-browser tested from 320px mobile screens to 4K monitors.'
      ],
      features: [
        'Modular CSS Custom Properties theming architecture',
        'GSAP + ScrollTrigger choreographed page reveals',
        'Accessible interactive sliders, filters, and accordions',
        'Optimized image pipelines with crisp aspect-ratio containment'
      ],
      workflow: [
        { step: 'Stage 01', title: 'Architecture Audit', desc: 'Define semantic HTML structure, token hierarchy, and performance budgets.' },
        { step: 'Stage 02', title: 'Component Build', desc: 'Develop responsive Bootstrap grids and custom interactive modules.' },
        { step: 'Stage 03', title: 'Motion Polish', desc: 'Layer GPU-accelerated micro-interactions with reduced-motion guards.' },
        { step: 'Stage 04', title: 'QA & Launch', desc: 'Verify accessibility, keyboard traps, and mobile viewport integrity.' }
      ],
      deliverables: ['Production HTML/CSS/JS Repository', 'Theme Token Documentation', 'Lighthouse & A11y Audit Report', '30-Day Post-Launch Support']
    },
    {
      id: 'ui-engineering',
      number: '02',
      icon: 'ti-device-gamepad-2',
      colorClass: 'pf-icon-cyan',
      title: 'UI Engineering',
      tagline: 'Distinctive design systems, playful retro-modern interfaces, and tactile interactive components.',
      priceFrom: '$3,200',
      timeline: '3–5 Weeks',
      tags: ['Design Systems', 'Tokens', 'Micro-UI', 'WCAG AA'],
      benefits: [
        'Cohesive visual identity that avoids generic SaaS templates.',
        'Multi-theme variable support (light, dark, and brand editions).',
        'Strict typographic rhythm and tabular numeric alignment.'
      ],
      features: [
        'Custom CSS token palettes & contrast verification',
        'Interactive style guides with live code snippets',
        'Bespoke SVG pixel-art iconography & badges',
        'Responsive navigation, modals, and offcanvas drawers'
      ],
      workflow: [
        { step: 'Stage 01', title: 'Visual Direction', desc: 'Establish color distribution, grid rules, and typographic scale.' },
        { step: 'Stage 02', title: 'Token Matrix', desc: 'Encode semantic variables for surfaces, borders, and states.' },
        { step: 'Stage 03', title: 'Pattern Library', desc: 'Assemble reusable cards, forms, and interactive controls.' },
        { step: 'Stage 04', title: 'Handoff Kit', desc: 'Deliver documented HTML specimens ready for engineering teams.' }
      ],
      deliverables: ['Complete CSS Token System', 'Interactive Style Guide Page', 'SVG Icon Set', 'Responsive Pattern Templates']
    },
    {
      id: 'rapid-prototyping',
      number: '03',
      icon: 'ti-bolt',
      colorClass: 'pf-icon-yellow',
      title: 'Rapid Prototyping',
      tagline: 'Interactive browser prototypes built in days so founders can test real user flows before heavy engineering.',
      priceFrom: '$1,800',
      timeline: '1–2 Weeks',
      tags: ['Prototypes', 'User Flows', 'GSAP', 'Testing'],
      benefits: [
        'Validate product mechanics in a real browser instead of static slides.',
        'Share clickable preview links with investors and early users.',
        'Reusable production-grade HTML/CSS foundation.'
      ],
      features: [
        'Clickable multi-page user journeys in 7–10 days',
        'Interactive forms, filters, and stateful UI transitions',
        'Responsive mobile & desktop demonstration builds',
        'Clean code handoff with zero throwaway hacks'
      ],
      workflow: [
        { step: 'Stage 01', title: 'Quest Mapping', desc: 'Pinpoint the core user journey and high-risk assumptions.' },
        { step: 'Stage 02', title: 'Wireframe Sprint', desc: 'Draft layout hierarchy directly in responsive Bootstrap grids.' },
        { step: 'Stage 03', title: 'Interactive Wiring', desc: 'Connect client-side state, filters, and realistic sample data.' },
        { step: 'Stage 04', title: 'Demo Review', desc: 'Iterate based on live usability feedback sessions.' }
      ],
      deliverables: ['Hosted Interactive Prototype', 'Annotated UX Flow Summary', 'Reusable Front-End Assets', 'Technical Next-Steps Roadmap']
    },
    {
      id: 'product-strategy',
      number: '04',
      icon: 'ti-compass',
      colorClass: 'pf-icon-pink',
      title: 'Product Strategy',
      tagline: 'Conversion-focused positioning, information architecture, and gamified onboarding for creative tech products.',
      priceFrom: '$2,100',
      timeline: '2 Weeks',
      tags: ['UX Strategy', 'IA', 'Conversion', 'Gamification'],
      benefits: [
        'Clearer value proposition above the fold within 5 seconds.',
        'Structured funnel from discovery to contact or checkout.',
        'Meaningful progression loops that improve user retention.'
      ],
      features: [
        'Homepage narrative & section rhythm architecture',
        'Pricing tier psychology & CTA pathway optimization',
        'Portfolio & case-study storytelling templates',
        'Analytics & form conversion instrumentation'
      ],
      workflow: [
        { step: 'Stage 01', title: 'Discovery Raid', desc: 'Analyze audience motivations, competitors, and friction points.' },
        { step: 'Stage 02', title: 'IA Blueprint', desc: 'Structure sitemaps, navigation hierarchy, and page goals.' },
        { step: 'Stage 03', title: 'Copy & Flow', desc: 'Align headlines, proof metrics, and interactive touchpoints.' },
        { step: 'Stage 04', title: 'Launch Playbook', desc: 'Deliver actionable prioritization for engineering rollout.' }
      ],
      deliverables: ['Information Architecture Map', 'Conversion Funnel Wireframes', 'Content & Messaging Matrix', 'KPI Measurement Plan']
    }
  ],

  blogPosts: [
    {
      id: 'pixel-css-grid',
      title: 'Crafting Tactile Retro Borders & Pixel Grids with Modern CSS Variables',
      category: 'CSS & UI',
      date: 'Nov 12, 2026',
      readTime: '6 min read',
      author: 'Alex Mercer',
      image: 'assets/images/blog/blog-pixel-css.jpg',
      excerpt: 'How to pair Bootstrap 5.3 layout utilities with CSS custom properties to build multi-edition retro interfaces that remain crisp and accessible.',
      sections: [
        {
          id: 'why-tokens',
          heading: 'Why Semantic Tokens Beat Hardcoded Retro Styles',
          body: 'Retro gaming aesthetics rely on unmistakable borders, stepped shadows, and disciplined color contrast. When those values live inside semantic CSS custom properties such as --pf-surface, --pf-border, and --pf-shadow, switching an entire multi-page template from Colorful Arcade to Game Boy Olive takes one attribute change on the root element.'
        },
        {
          id: 'grid-rhythm',
          heading: 'Balancing Pixel Personality with Editorial Legibility',
          body: 'The most common mistake in retro-inspired web design is applying pixel display fonts to body paragraphs. Reserve Press Start 2P strictly for compact labels, stage badges, and counters while pairing Space Grotesk headings with Inter body prose at 1.65 line height.'
        },
        {
          id: 'contrast-math',
          heading: 'Checking WCAG Contrast Across Light and Dark Polarity',
          body: 'Bright arcade yellows and electric cyans look vibrant on dark navy, yet fail contrast checks on cream paper. Always define dedicated ink pairings (--pf-accent-ink, --pf-secondary-ink) so button text never loses legibility when switching themes.'
        }
      ]
    },
    {
      id: 'gsap-arcade-motion',
      title: 'Choreographing 60fps Arcade Micro-Interactions with GSAP ScrollTrigger',
      category: 'Motion',
      date: 'Oct 28, 2026',
      readTime: '5 min read',
      author: 'Alex Mercer',
      image: 'assets/images/blog/blog-gsap-motion.jpg',
      excerpt: 'Practical patterns for snappy staggered card reveals, animated XP bars, and respecting prefers-reduced-motion without hurting UX.',
      sections: [
        {
          id: 'compositor-first',
          heading: 'Animate Transform and Opacity Only',
          body: 'Classic arcade consoles felt responsive because every frame landed on time. On the web, sticking strictly to transform and opacity ensures GSAP ScrollTrigger animations remain locked at 60fps even on mid-range mobile devices.'
        },
        {
          id: 'stagger-timing',
          heading: 'Tuning Snappy Staggers Instead of Sluggish Fades',
          body: 'Long 1.2-second fades make a developer portfolio feel heavy. Keep card staggers around 0.08s with crisp power2.out easing and short 24px Y-offsets so sections settle before the visitor finishes scrolling.'
        },
        {
          id: 'reduced-motion',
          heading: 'Graceful Fallbacks for Reduced Motion Preferences',
          body: 'Always query window.matchMedia("(prefers-reduced-motion: reduce)") before registering ScrollTrigger timelines. When active, reveal every element immediately and skip floating sprite keyframes.'
        }
      ]
    },
    {
      id: 'handheld-ux-lessons',
      title: 'What 1989 Handheld Consoles Still Teach Us About Focused Product UX',
      category: 'Product UX',
      date: 'Oct 09, 2026',
      readTime: '7 min read',
      author: 'Alex Mercer',
      image: 'assets/images/blog/blog-handheld-ux.jpg',
      excerpt: 'Four shades of olive green forced game designers to master visual hierarchy, clear feedback, and zero-clutter navigation.',
      sections: [
        {
          id: 'four-shade-discipline',
          heading: 'Four Shades of Olive Force Better Hierarchy',
          body: 'Without gradients or drop-shadow blur to hide behind, every border, button state, and text block had to earn its pixels through spacing and contrast. Modern dashboards benefit hugely from that same restraint.'
        },
        {
          id: 'instant-feedback',
          heading: 'Tactile Feedback on Every Action',
          body: 'From A/B button presses to menu cursor chimes, classic handheld software never left players wondering whether an input registered. Micro-offset active states and instant validation messages bring that clarity to modern web forms.'
        },
        {
          id: 'mobile-constraints',
          heading: 'Designing Intentionally for Small Screens',
          body: 'A 320px phone screen is not a shrunk desktop monitor. Stack button groups, give filters comfortable 44px touch heights, and keep sticky bars compact so content stays front and center.'
        }
      ]
    }
  ],

  testimonials: [
    {
      name: 'Elena Rostova',
      role: 'VP of Product, PixelForge Interactive',
      quote: 'Alex delivered our live tournament dashboard ahead of schedule. Players loved the retro arcade polish, and broadcast commentators had zero trouble reading live stats at a glance.',
      project: 'Arcade Quest Analytics',
      initials: 'ER',
      accent: 'purple'
    },
    {
      name: 'Marcus Vance',
      role: 'Founder, WaveChip Audio',
      quote: 'Rarely do you find an engineer who respects both web audio timing and crisp visual craft. BitPulse Studio feels like a real piece of hardware right inside the browser.',
      project: 'BitPulse Chiptune DAW',
      initials: 'MV',
      accent: 'cyan'
    },
    {
      name: 'Kenji Takahashi',
      role: 'Creative Director, NeoCircuitry Labs',
      quote: 'Our keyboard drop checkout conversion jumped 44% on launch night. The site stayed rock solid under heavy traffic and achieved a 99 Lighthouse performance score.',
      project: 'NeoCircuitry Store',
      initials: 'KT',
      accent: 'yellow'
    },
    {
      name: 'Hannah Lindqvist',
      role: 'Head of Design, Chronicle Productivity',
      quote: 'HabitQuest proved gamification does not have to be noisy. Alex crafted a calm, handheld-inspired system our engineering team uses every single morning.',
      project: 'HabitQuest Sprint Tracker',
      initials: 'HL',
      accent: 'pink'
    }
  ],

  faqs: [
    {
      q: 'What makes PixelFolio different from standard portfolio templates?',
      a: 'PixelFolio includes three genuinely distinct retro gaming editions—Colorful Arcade, Game Boy Handheld, and Cyber Arcade—built on a shared semantic HTML5, Bootstrap 5.3, and CSS custom properties architecture with 18 complete pages.'
    },
    {
      q: 'Do I need React, Node.js, or Tailwind CSS to use this template?',
      a: 'No. Every page is crafted in pure static HTML5, CSS3, Bootstrap 5.3, and Vanilla ES6+ JavaScript. You can upload the files directly to GitHub Pages, Netlify, Vercel, or any traditional Apache/Nginx hosting.'
    },
    {
      q: 'How do I customize colors, fonts, or default edition?',
      a: 'Open assets/css/themes.css to adjust any CSS custom property (--pf-primary, --pf-bg, --pf-border), or change the data-edition and data-theme attributes in the HTML root or theme-switcher.js.'
    },
    {
      q: 'How does the contact form handle real email submissions?',
      a: 'assets/js/contact.js sends a real JSON POST request via fetch() to any endpoint specified in the form data-endpoint attribute—such as Formspree, Web3Forms, Getform, or your own backend API.'
    },
    {
      q: 'Are all animations accessible and mobile-friendly?',
      a: 'Yes. Every GSAP ScrollTrigger reveal respects prefers-reduced-motion, uses GPU-friendly transform/opacity properties, and is tested across breakpoints from 320px phones up to 1920px ultrawide displays.'
    },
    {
      q: 'Can clients switch between Light/Dark mode and editions?',
      a: 'Yes! The shared header includes both a Light/Dark theme toggle and an Edition Switcher dropdown that persists user preference automatically via localStorage.'
    }
  ]
};
