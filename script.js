(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  const EMAIL = 'mathampranav@gmail.com';

  const API_BASE = (
    window.PORTFOLIO_API_BASE ||
    (
      location.hostname === 'localhost' ||
      location.hostname === '127.0.0.1'
        ? 'http://127.0.0.1:8000'
        : ''
    )
  ).replace(/\/$/, '');

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;


  // ==========================================
  // FALLBACK PROJECT DATA
  // ==========================================

  const FALLBACK_PROJECTS = [

    {
      key: 'thyroid',
      category: 'ai',
      image: 'thyroid.png',
      label: 'AI / computer vision',
      featured: 'IEEE · 2026',
      title: 'Thyroid Nodule Detection Engine',
      meta: 'Deep learning · Medical imaging',

      description:
        'An ultrasound image analysis project using an EfficientNet-based classification pipeline and Grad-CAM visual explanations.',

      tags: [
        'Python',
        'TensorFlow',
        'EfficientNet',
        'OpenCV',
        'Flask'
      ],

      github: 'https://github.com/PRANAV-MS25',

      role: 'End-to-end implementation',

      long_description:
        'An end-to-end deep learning system for ultrasound analysis. The image pipeline prepares inputs for an EfficientNet-based classifier, while Grad-CAM visualisations help explain which image regions influenced a prediction.',

      pipeline: [
        'Image preprocessing',
        'EfficientNet classifier',
        'Class prediction',
        'Grad-CAM visualisation',
        'Flask interface'
      ]
    },

    {
      key: 'buspass',
      category: 'software',
      image: 'buspass.png',
      label: 'Python / Django',
      title: 'BusPass Automation Engine',
      meta: 'Full-stack web application',

      description:
        'A digital transit-pass platform with user roles, application workflows, database-backed records, and QR pass generation.',

      tags: [
        'Python',
        'Django',
        'SQLite',
        'QR generation'
      ],

      github: 'https://github.com/PRANAV-MS25/Mybuspass_project',

      role: 'Full-stack developer',

      long_description:
        'A web-based transit pass manager with role-based sign-in, approval workflows, database-backed records, and digital QR pass generation.',

      pipeline: [
        'Django application',
        'Role-based access',
        'Approval workflow',
        'SQLite records',
        'QR pass generation'
      ]
    },

    {
      key: 'traffic',
      category: 'systems',
      image: 'NeuroSphere-X.png',
      label: 'Real-time systems',
      title: 'NeuroSphere-X Smart City',
      meta: 'Urban technology · Telemetry',

      description:
        'An urban monitoring concept using a FastAPI backend, WebSocket telemetry, and a live dashboard for streaming information.',

      tags: [
        'FastAPI',
        'React',
        'WebSockets',
        'Python'
      ],

      github:
        'https://github.com/PRANAV-MS25/-URban-Tech-NeuroSphere-X-',

      role: 'Backend and systems development',

      long_description:
        'An urban monitoring dashboard concept combining asynchronous FastAPI endpoints, WebSocket-based telemetry, and a React interface for live system information.',

      pipeline: [
        'FastAPI endpoints',
        'WebSocket stream',
        'Telemetry processing',
        'React dashboard'
      ]
    },

    {
      key: 'railway',
      category: 'software',
      image: 'railway.png',
      label: 'Cross-platform application',
      title: 'Railway Reservation System',
      meta: 'Application development',

      description:
        'A ticket-booking application concept covering passenger details, seat allocation, schedules, and cancellation workflows.',

      tags: [
        'Flutter',
        'Firebase',
        'Node.js',
        'SQL'
      ],

      github: null,
      github_label: 'Private / unavailable',

      role: 'Application developer',

      long_description:
        'A cross-platform ticket-booking application concept covering passenger records, booking states, seat allocation, schedules, and cancellations.',

      pipeline: [
        'Flutter interface',
        'Booking workflow',
        'Backend services',
        'Passenger records'
      ]
    },

    {
      key: 'nutri',
      category: 'ai',
      image: 'Nutri-AI.png',
      label: 'Computer vision',
      title: 'Nutri-AI Nutrition Vision',
      meta: 'Applied AI · Food analysis',

      description:
        'A food-image analysis concept that combines computer vision with nutrition data lookup to support meal insights.',

      tags: [
        'Python',
        'OpenCV',
        'Node.js',
        'Nutrition API'
      ],

      github: null,
      github_label: 'Active build',

      role: 'AI / computer vision development',

      long_description:
        'A computer-vision application concept that recognises food from images and connects the result to nutrition information for meal insights.',

      pipeline: [
        'Image capture',
        'Image recognition',
        'Food lookup',
        'Nutrition information'
      ]
    }

  ];


  // ==========================================
  // INTERESTS
  // ==========================================

  const INTERESTS = [

    {
      icon: '🎧',
      kind: 'HOBBY',
      title: 'Music',
      text: 'A good soundtrack for focus, long debugging sessions, and downtime.'
    },

    {
      icon: '🚴',
      kind: 'HOBBY',
      title: 'Weekend rides',
      text: 'Getting outdoors, clearing my head, and enjoying the road.'
    },

    {
      icon: '📚',
      kind: 'HOBBY',
      title: 'Reading',
      text: 'Making time for stories and fresh perspectives away from a screen.'
    },

    {
      icon: '📈',
      kind: 'INTEREST',
      title: 'Markets and businesses',
      text: 'Following how companies grow and how markets respond.'
    },

    {
      icon: '🧪',
      kind: 'INTEREST',
      title: 'Trying new technology',
      text: 'Learning by building small experiments with tools that solve real problems.'
    },

    {
      icon: '🧭',
      kind: 'INTEREST',
      title: 'Finding better ways',
      text: 'Exploring ideas, workflows, and teams where I can keep improving.'
    }

  ];


  // ==========================================
  // SECURITY HELPERS
  // ==========================================

  const escapeHTML = (value = '') =>
    String(value).replace(/[&<>"']/g, char => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[char]));


  const safeURL = value => {

    try {

      const url = new URL(value, location.href);

      return ['http:', 'https:'].includes(url.protocol)
        ? url.href
        : null;

    } catch {

      return null;

    }

  };


  // ==========================================
  // API CONNECTION
  // ==========================================

  async function api(path, options = {}) {

    const controller = new AbortController();

    const timeout = window.setTimeout(
      () => controller.abort(),
      9000
    );

    try {

      const response = await fetch(
        `${API_BASE}${path}`,
        {
          ...options,
          signal: controller.signal,
          headers: {
            'Content-Type': 'application/json',
            ...(options.headers || {})
          }
        }
      );

      const payload = await response.json().catch(() => ({}));

      if (!response.ok) {

        throw new Error(
          payload.detail || `Request failed (${response.status})`
        );

      }

      return payload;

    } finally {

      window.clearTimeout(timeout);

    }

  }


  // ==========================================
  // INDIA TIMEZONE
  // ==========================================

  function currentMonthInIndia() {

    const parts = new Intl.DateTimeFormat(
      'en-US',
      {
        timeZone: 'Asia/Kolkata',
        month: 'numeric'
      }
    ).formatToParts(new Date());

    return Number(
      parts.find(part => part.type === 'month')?.value ||
      new Date().getMonth() + 1
    );

  }


  // ==========================================
  // SEASON ENGINE
  // ==========================================

  function seasonForMonth(month) {

    const seasons = {

      winter: {
        key: 'winter',
        label: 'Winter mode',
        symbol: '❄️',
        mood: 'Snowfall · Calm · Focus',
        description: 'A quiet winter scene with soft snowfall.',
        effect: 'snow',
        overline: 'THE WINTER EDITION'
      },

      spring: {
        key: 'spring',
        label: 'Spring mode',
        symbol: '🌸',
        mood: 'Petals · Breeze · Renewal',
        description: 'A lighter scene with drifting petals and a fresh breeze.',
        effect: 'petals',
        overline: 'THE SPRING EDITION'
      },

      summer: {
        key: 'summer',
        label: 'Summer mode',
        symbol: '☀️',
        mood: 'Sunshine · Warmth · Energy',
        description: 'Golden light, warm air, and a subtle heat shimmer.',
        effect: 'heat',
        overline: 'THE SUMMER EDITION'
      },

      monsoon: {
        key: 'monsoon',
        label: 'Monsoon mode',
        symbol: '🌧️',
        mood: 'Rain · Rhythm · Reset',
        description: 'A deep-blue rainy atmosphere with soft, animated rain.',
        effect: 'rain',
        overline: 'THE MONSOON EDITION'
      },

      autumn: {
        key: 'autumn',
        label: 'Autumn mode',
        symbol: '🍂',
        mood: 'Cool air · Falling leaves · Ease',
        description: 'A calmer, cooler scene with drifting autumn leaves.',
        effect: 'leaves',
        overline: 'THE AUTUMN EDITION'
      }

    };


    if ([12, 1, 2].includes(month)) {
      return seasons.winter;
    }

    if (month === 3) {
      return seasons.spring;
    }

    if ([4, 5, 6, 7, 8].includes(month)) {
      return seasons.summer;
    }

    if ([9, 10].includes(month)) {
      return seasons.monsoon;
    }

    return seasons.autumn;

  }


  let activeSeason = seasonForMonth(currentMonthInIndia());

  let weatherAnimation = null;

  let weatherParticles = [];

  let canvasWidth = 0;

  let canvasHeight = 0;

  let pixelRatio = 1;

  let lastFrameTime = 0;


  // ==========================================
  // UPDATE SEASONAL UI
  // ==========================================

  function updateSeasonUI(season, monthName, monthNumber) {

    activeSeason = {
      ...season,
      key: season.key || season.season || 'winter'
    };

    document.body.dataset.season = activeSeason.key;

    document.documentElement.style.setProperty(
      '--season-accent',
      activeSeason.accent || '#a6d9f5'
    );

    const currentMonthName =
      monthName ||
      new Intl.DateTimeFormat(
        'en-US',
        {
          month: 'short',
          timeZone: 'Asia/Kolkata'
        }
      ).format(new Date()).toUpperCase();

    $('#seasonDate').textContent =
      `${currentMonthName} ${new Date().toLocaleDateString(
        'en-US',
        {
          timeZone: 'Asia/Kolkata',
          year: 'numeric'
        }
      )}`;

    $('#seasonSymbol').textContent =
      activeSeason.symbol || activeSeason.emoji || '✦';

    $('#seasonTitle').textContent =
      activeSeason.label ||
      activeSeason.title ||
      `${activeSeason.key} mode`;

    $('#seasonDescription').textContent =
      activeSeason.description ||
      'A new seasonal atmosphere is active.';

    $('#seasonMood').textContent =
      activeSeason.mood ||
      activeSeason.atmosphere ||
      'A fresh seasonal atmosphere';

    $('#seasonOverline').textContent =
      activeSeason.overline ||
      'THE CURRENT SEASON';

    initWeatherParticles();

  }


  // ==========================================
  // LOAD SEASON FROM BACKEND
  // ==========================================

  async function loadSeason() {

    try {

      const data = await api('/api/season');

      updateSeasonUI(
        data,
        data.month_name?.slice(0, 3).toUpperCase(),
        data.month
      );

    } catch (error) {

      const month = currentMonthInIndia();

      const fallback = seasonForMonth(month);

      updateSeasonUI(
        fallback,
        new Intl.DateTimeFormat(
          'en-US',
          {
            month: 'short',
            timeZone: 'Asia/Kolkata'
          }
        ).format(new Date()).toUpperCase(),
        month
      );

      console.info(
        'Season API unavailable; using the local calendar fallback.',
        error.message
      );

    }

  }


  // ==========================================
  // CANVAS RESIZE
  // ==========================================

  function resizeCanvases() {

    pixelRatio = Math.min(
      window.devicePixelRatio || 1,
      1.5
    );

    for (const id of ['ambientCanvas', 'seasonCanvas']) {

      const canvas = document.getElementById(id);

      if (!canvas) continue;

      canvas.width = Math.floor(
        window.innerWidth * pixelRatio
      );

      canvas.height = Math.floor(
        window.innerHeight * pixelRatio
      );

      canvas.style.width = `${window.innerWidth}px`;

      canvas.style.height = `${window.innerHeight}px`;

      canvas.getContext('2d').setTransform(
        pixelRatio,
        0,
        0,
        pixelRatio,
        0,
        0
      );

    }

    canvasWidth = window.innerWidth;

    canvasHeight = window.innerHeight;

    initWeatherParticles();

  }


  // ==========================================
  // WEATHER PARTICLES
  // ==========================================

  function initWeatherParticles() {

    if (prefersReducedMotion) return;

    const effect =
      activeSeason.effect ||
      activeSeason.weather_effect ||
      'snow';

    const baseCount =
      window.innerWidth < 700 ? 24 : 48;

    const count =
      effect === 'rain'
        ? Math.round(baseCount * 1.35)
        : baseCount;

    weatherParticles = Array.from(
      { length: count },
      () => ({

        x: Math.random() * Math.max(
          canvasWidth,
          window.innerWidth
        ),

        y: Math.random() * Math.max(
          canvasHeight,
          window.innerHeight
        ),

        size:
          effect === 'rain'
            ? 7 + Math.random() * 13
            : 1.2 + Math.random() * 3.2,

        speed:
          effect === 'rain'
            ? 370 + Math.random() * 520
            : 18 + Math.random() * 50,

        drift: (Math.random() - 0.5) * 25,

        rotation: Math.random() * Math.PI * 2,

        spin: (Math.random() - 0.5) * 1.5,

        alpha: 0.18 + Math.random() * 0.55

      })
    );

  }


  // ==========================================
  // BACKGROUND DOT FIELD
  // ==========================================

  function drawAmbient() {

    const canvas = $('#ambientCanvas');

    const ctx = canvas.getContext('2d');

    ctx.clearRect(
      0,
      0,
      canvasWidth,
      canvasHeight
    );

    const gap =
      window.innerWidth < 700 ? 48 : 39;

    const time = performance.now() * 0.00025;

    for (
      let y = gap / 2;
      y < canvasHeight;
      y += gap
    ) {

      for (
        let x = gap / 2;
        x < canvasWidth;
        x += gap
      ) {

        const shimmer =
          (
            Math.sin(x * 0.013 + time) +
            Math.cos(y * 0.015 - time)
          ) * 0.5;

        ctx.fillStyle =
          `rgba(190,211,222,${0.045 + Math.max(0, shimmer) * 0.035})`;

        ctx.beginPath();

        ctx.arc(x, y, 1, 0, Math.PI * 2);

        ctx.fill();

      }

    }

  }


  // ==========================================
  // SEASONAL WEATHER EFFECTS
  // ==========================================

  function drawWeather(deltaSeconds) {

    const canvas = $('#seasonCanvas');

    const ctx = canvas.getContext('2d');

    ctx.clearRect(
      0,
      0,
      canvasWidth,
      canvasHeight
    );

    if (prefersReducedMotion || document.hidden) return;

    const effect =
      activeSeason.effect ||
      activeSeason.weather_effect ||
      'snow';

    const accent =
      activeSeason.accent ||
      '#a6d9f5';

    const dt = Math.min(deltaSeconds, 0.04);


    // SUMMER HEAT WAVES

    if (effect === 'heat') {

      const time = performance.now() * 0.0004;

      ctx.save();

      ctx.strokeStyle = 'rgba(255,198,115,.12)';

      ctx.lineWidth = 1;

      for (let i = 0; i < 8; i++) {

        const y =
          canvasHeight * 0.2 +
          i * canvasHeight * 0.085;

        ctx.beginPath();

        for (
          let x = 0;
          x <= canvasWidth;
          x += 24
        ) {

          const wave =
            Math.sin(x * 0.009 + time + i) * 4;

          if (x === 0) {
            ctx.moveTo(x, y + wave);
          } else {
            ctx.lineTo(x, y + wave);
          }

        }

        ctx.stroke();

      }

      ctx.restore();

    }


    // PARTICLE ANIMATION

    weatherParticles.forEach(p => {

      p.y += p.speed * dt;

      p.x += (
        p.drift +
        (effect === 'rain' ? 42 : Math.sin(p.y * 0.01) * 6)
      ) * dt;

      p.rotation += p.spin * dt;

      if (p.y > canvasHeight + 24) {

        p.y = -24;

        p.x = Math.random() * canvasWidth;

      }

      if (p.x > canvasWidth + 20) {
        p.x = -20;
      }

      if (p.x < -20) {
        p.x = canvasWidth + 20;
      }

      ctx.save();

      ctx.globalAlpha = p.alpha;


      // MONSOON RAIN

      if (effect === 'rain') {

        ctx.strokeStyle = 'rgba(139,202,223,.55)';

        ctx.lineWidth = 1;

        ctx.beginPath();

        ctx.moveTo(p.x, p.y);

        ctx.lineTo(
          p.x - 3,
          p.y + p.size * 1.8
        );

        ctx.stroke();

      }


      // AUTUMN LEAVES AND SPRING PETALS

      else if (
        effect === 'leaves' ||
        effect === 'petals'
      ) {

        ctx.translate(p.x, p.y);

        ctx.rotate(p.rotation);

        ctx.fillStyle =
          effect === 'leaves'
            ? 'rgba(218,151,82,.68)'
            : 'rgba(222,162,187,.62)';

        ctx.beginPath();

        ctx.ellipse(
          0,
          0,
          p.size * 1.55,
          p.size * 0.72,
          0.25,
          0,
          Math.PI * 2
        );

        ctx.fill();

        ctx.strokeStyle = 'rgba(255,238,208,.26)';

        ctx.lineWidth = 0.7;

        ctx.beginPath();

        ctx.moveTo(-p.size, 0);

        ctx.lineTo(p.size, 0);

        ctx.stroke();

      }


      // SUMMER FLOATING HEAT PARTICLES

      else if (effect === 'heat') {

        ctx.fillStyle = 'rgba(255,211,142,.38)';

        ctx.beginPath();

        ctx.arc(
          p.x,
          p.y,
          p.size * 0.65,
          0,
          Math.PI * 2
        );

        ctx.fill();

      }


      // WINTER SNOW

      else {

        ctx.fillStyle = accent;

        ctx.beginPath();

        ctx.arc(
          p.x,
          p.y,
          p.size,
          0,
          Math.PI * 2
        );

        ctx.fill();

        if (p.size > 3) {

          ctx.strokeStyle = 'rgba(255,255,255,.34)';

          ctx.lineWidth = 0.7;

          ctx.beginPath();

          ctx.moveTo(
            p.x - p.size * 1.4,
            p.y
          );

          ctx.lineTo(
            p.x + p.size * 1.4,
            p.y
          );

          ctx.moveTo(
            p.x,
            p.y - p.size * 1.4
          );

          ctx.lineTo(
            p.x,
            p.y + p.size * 1.4
          );

          ctx.stroke();

        }

      }

      ctx.restore();

    });

  }


  // ==========================================
  // ANIMATION LOOP
  // ==========================================

  function animate(now) {

    if (prefersReducedMotion) return;

    const delta = lastFrameTime
      ? (now - lastFrameTime) / 1000
      : 0.016;

    lastFrameTime = now;

    drawWeather(delta);

    weatherAnimation = requestAnimationFrame(animate);

  }


  function startAnimation() {

    if (
      prefersReducedMotion ||
      weatherAnimation ||
      document.hidden
    ) return;

    lastFrameTime = 0;

    weatherAnimation = requestAnimationFrame(animate);

  }


  function stopAnimation() {

    if (weatherAnimation) {

      cancelAnimationFrame(weatherAnimation);

      weatherAnimation = null;

    }

  }


  // ==========================================
  // PROJECT RENDERING
  // ==========================================

  function renderProjects(projects) {

    window.loadedProjects = projects;

    const grid = $('#projectsGrid');

    grid.innerHTML = projects.map((project, index) => {

      const image =
        safeURL(project.image || '') ||
        project.image ||
        '';

      const github = safeURL(project.github || '');

      const tags = (project.tags || [])
        .map(tag => `<span>${escapeHTML(tag)}</span>`)
        .join('');

      const category = escapeHTML(
        project.category || 'software'
      );

      const repoLink = github
        ? `
          <a class="project-repo"
             href="${escapeHTML(github)}"
             target="_blank"
             rel="noopener">
            Repository ↗
          </a>
        `
        : `
          <span class="project-repo disabled">
            ${escapeHTML(
              project.github_label ||
              project.ghLabel ||
              'Not public'
            )}
          </span>
        `;

      return `

        <article
          class="project-card panel reveal ${index % 2 ? 'reveal-delay-1' : ''}"
          data-category="${category}"
          data-project="${escapeHTML(project.key)}"
        >

          <div class="project-cover">

            <img
              src="${escapeHTML(image)}"
              alt="${escapeHTML(project.title)} project preview"
              loading="lazy"
              onerror="this.style.display='none'"
            >

            <span class="project-category">
              ${escapeHTML(project.label || category)}
            </span>

            ${
              project.featured
                ? `<span class="project-featured">${escapeHTML(project.featured)}</span>`
                : ''
            }

          </div>

          <div class="project-content">

            <div class="project-meta">
              ${String(index + 1).padStart(2, '0')} ·
              ${escapeHTML(project.meta || 'PROJECT')}
            </div>

            <h3>${escapeHTML(project.title)}</h3>

            <p>${escapeHTML(project.description)}</p>

            <div class="skill-tags">
              ${tags}
            </div>

            <div class="project-actions">

              <button
                class="project-detail-button"
                type="button"
                data-open-project="${escapeHTML(project.key)}"
              >
                Explore the build ↗
              </button>

              ${repoLink}

            </div>

          </div>

        </article>

      `;

    }).join('');

    $('#projectCount').textContent =
      `${projects.length.toString().padStart(2, '0')} PROJECTS IN THE COLLECTION`;

    observeReveals(grid);

  }


  async function loadPortfolioData() {

    try {

      const data = await api('/api/portfolio');

      if (
        Array.isArray(data.projects) &&
        data.projects.length
      ) {

        renderProjects(data.projects);

      } else {

        renderProjects(FALLBACK_PROJECTS);

      }

    } catch (error) {

      renderProjects(FALLBACK_PROJECTS);

      console.info(
        'Portfolio API unavailable; using the bundled project catalogue.',
        error.message
      );

    }

  }


  // ==========================================
  // INTEREST CARDS
  // ==========================================

  function renderInterests() {

    $('#interestsGrid').innerHTML =
      INTERESTS.map(item => `

        <article class="interest-card panel reveal">

          <span class="interest-icon" aria-hidden="true">
            ${item.icon}
          </span>

          <span class="interest-kind">
            ${item.kind}
          </span>

          <h3>${escapeHTML(item.title)}</h3>

          <p>${escapeHTML(item.text)}</p>

        </article>

      `).join('');

  }


  // ==========================================
  // SCROLL REVEAL
  // ==========================================

  function observeReveals(root = document) {

    const elements = $$(
      '.reveal:not([data-observed])',
      root
    );

    if (
      !('IntersectionObserver' in window) ||
      prefersReducedMotion
    ) {

      elements.forEach(el => {
        el.classList.add('is-visible');
      });

      return;

    }

    elements.forEach(el => {

      el.dataset.observed = 'true';

      revealObserver.observe(el);

    });

  }


  const revealObserver =
    'IntersectionObserver' in window
      ? new IntersectionObserver(
          entries => entries.forEach(entry => {

            if (entry.isIntersecting) {

              entry.target.classList.add('is-visible');

              revealObserver.unobserve(entry.target);

            }

          }),
          {
            threshold: 0.1,
            rootMargin: '0px 0px -35px 0px'
          }
        )
      : null;


  // ==========================================
  // NAVIGATION
  // ==========================================

  function setupNavigation() {

    const nav = $('#mainNav');

    const menu = $('#menuBtn');

    menu.addEventListener('click', () => {

      const open = !nav.classList.contains('open');

      nav.classList.toggle('open', open);

      menu.setAttribute('aria-expanded', String(open));

      menu.textContent = open ? '×' : '☰';

    });


    nav.addEventListener('click', event => {

      if (event.target.closest('a')) {

        nav.classList.remove('open');

        menu.setAttribute('aria-expanded', 'false');

        menu.textContent = '☰';

      }

    });


    const sections = [
      'about',
      'projects',
      'stack',
      'experience',
      'contact'
    ]
      .map(id => document.getElementById(id))
      .filter(Boolean);


    const progress = $('#progress');


    const onScroll = () => {

      const max =
        document.documentElement.scrollHeight -
        window.innerHeight;

      progress.style.width =
        `${max > 0 ? window.scrollY / max * 100 : 0}%`;

      let current = '';

      sections.forEach(section => {

        if (
          section.getBoundingClientRect().top <
          window.innerHeight * 0.38
        ) {

          current = section.id;

        }

      });

      $$('.main-nav a[href^="#"]').forEach(link => {

        link.classList.toggle(
          'active',
          link.getAttribute('href') === `#${current}`
        );

      });

    };


    window.addEventListener(
      'scroll',
      onScroll,
      { passive: true }
    );

    onScroll();

  }


  // ==========================================
  // ACCENT COLOURS
  // ==========================================

  function setupAccents() {

    const setAccent = accent => {

      if (
        !['amber', 'ice', 'rose'].includes(accent)
      ) return;

      document.documentElement.dataset.accent = accent;

      $$('.accent-switch button').forEach(button => {

        button.classList.toggle(
          'active',
          button.dataset.accent === accent
        );

      });

      try {

        localStorage.setItem('pm-accent', accent);

      } catch {}

    };


    $$('.accent-switch button').forEach(button => {

      button.addEventListener('click', () => {
        setAccent(button.dataset.accent);
      });

    });


    let saved = 'amber';

    try {

      saved = localStorage.getItem('pm-accent') || 'amber';

    } catch {}


    setAccent(saved);

  }


  // ==========================================
  // PROJECT FILTERS
  // ==========================================

  function setupProjectFilters() {

    $$('.filter-button').forEach(button => {

      button.addEventListener('click', () => {

        $$('.filter-button').forEach(item => {
          item.classList.remove('active');
        });

        button.classList.add('active');

        const filter = button.dataset.filter;

        $$('.project-card').forEach(card => {

          card.classList.toggle(
            'filtered-out',
            filter !== 'all' &&
            card.dataset.category !== filter
          );

        });

        const visible =
          $$('.project-card:not(.filtered-out)').length;

        $('#projectCount').textContent =
          `${visible.toString().padStart(2, '0')} PROJECTS SHOWN`;

      });

    });

  }


  // ==========================================
  // PROJECT MODAL
  // ==========================================

  let lastModalFocus = null;


  function openProject(key) {

    const project =
      FALLBACK_PROJECTS.find(item => item.key === key) ||
      window.loadedProjects?.find(item => item.key === key);

    if (!project) return;

    lastModalFocus = document.activeElement;

    $('#modalEyebrow').textContent =
      project.label || 'PROJECT DETAILS';

    $('#modalTitle').textContent =
      project.title || 'Project';

    $('#modalDescription').textContent =
      project.long_description ||
      project.description ||
      '';

    $('#modalRole').textContent =
      project.role || 'Project contribution';

    $('#modalTags').innerHTML =
      (project.tags || [])
        .map(tag => `<span>${escapeHTML(tag)}</span>`)
        .join('');

    $('#modalPipeline').innerHTML =
      (project.pipeline || [])
        .map(step => `<span>${escapeHTML(step)}</span>`)
        .join('');

    const github = safeURL(project.github || '');

    const link = $('#modalGithub');

    if (github) {

      link.href = github;

      link.style.display = 'inline-flex';

    } else {

      link.removeAttribute('href');

      link.style.display = 'none';

    }

    $('#projectModal').classList.add('open');

    $('#projectModal').setAttribute('aria-hidden', 'false');

    document.body.style.overflow = 'hidden';

    $('#modalClose').focus();

  }


  function closeProject() {

    $('#projectModal').classList.remove('open');

    $('#projectModal').setAttribute('aria-hidden', 'true');

    document.body.style.overflow = '';

    if (lastModalFocus?.focus) {
      lastModalFocus.focus();
    }

  }


  function setupProjectModal() {

    $('#projectsGrid').addEventListener('click', event => {

      const trigger = event.target.closest(
        '[data-open-project]'
      );

      if (trigger) {
        openProject(trigger.dataset.openProject);
      }

    });


    $('#projectModal').addEventListener('click', event => {

      if (
        event.target.matches('[data-close-modal]') ||
        event.target.closest('#modalClose')
      ) {

        closeProject();

      }

    });

  }


  // ==========================================
  // COPY EMAIL
  // ==========================================

  async function copyEmail() {

    try {

      await navigator.clipboard.writeText(EMAIL);

      return true;

    } catch {

      return false;

    }

  }


  function setupCopyEmail() {

    $('#copyEmail').addEventListener('click', async () => {

      const button = $('#copyEmail');

      const success = await copyEmail();

      button.textContent =
        success ? 'copied!' : 'copy unavailable';

      window.setTimeout(() => {
        button.textContent = 'copy email';
      }, 1700);

    });

  }


  // ==========================================
  // INTERACTIVE TERMINAL
  // ==========================================

  function addTerminalLine(text, kind = 'normal') {

    const line = document.createElement('p');

    if (kind === 'prompt') {

      const prefix = document.createElement('span');

      prefix.className = 'terminal-prompt';

      prefix.textContent = '$ ';

      line.append(prefix);

    }

    line.textContent = text;

    $('#terminalOutput').append(line);

    $('#terminalOutput').scrollTop =
      $('#terminalOutput').scrollHeight;

  }


  function runTerminal(raw) {

    const command = raw.trim().toLowerCase();

    if (!command) return;

    addTerminalLine(raw, 'prompt');

    const actions = {

      help: () => addTerminalLine(
        'Commands: help · whoami · projects · stack · season · contact · resume · github · clear'
      ),

      whoami: () => addTerminalLine(
        'Pranav Matham — B.E. CSE · Python · Full Stack · AI/ML'
      ),

      projects: () => {

        addTerminalLine(
          'Featured work: Thyroid Detection, BusPass, NeuroSphere-X, Railway Reservation, Nutri-AI.'
        );

        document.querySelector('#projects').scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth'
        });

      },

      stack: () => {

        addTerminalLine(
          'Python · Django · FastAPI · Flask · React · SQL · TensorFlow · OpenCV · Git'
        );

        document.querySelector('#stack').scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth'
        });

      },

      season: () => addTerminalLine(
        `${activeSeason.label || activeSeason.key}: ${activeSeason.description}`
      ),

      contact: () => {

        addTerminalLine(EMAIL);

        document.querySelector('#contact').scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth'
        });

      },

      resume: () => {

        addTerminalLine('Opening résumé…');

        window.open(
          'Pranav_Matham_Resume.pdf',
          '_blank',
          'noopener'
        );

      },

      github: () => {

        addTerminalLine('Opening GitHub…');

        window.open(
          'https://github.com/PRANAV-MS25',
          '_blank',
          'noopener'
        );

      },

      clear: () => {

        $$('.terminal-output p').forEach((line, index) => {

          if (index > 0) {
            line.remove();
          }

        });

      }

    };

    (
      actions[command] ||
      (() => addTerminalLine(
        `Unknown command: ${raw}. Type help to see available commands.`
      ))
    )();

  }


  function setupTerminal() {

    $('#terminalForm').addEventListener('submit', event => {

      event.preventDefault();

      const input = $('#terminalInput');

      runTerminal(input.value);

      input.value = '';

    });


    $$('.terminal-shortcuts button').forEach(button => {

      button.addEventListener('click', () => {
        runTerminal(button.dataset.command);
      });

    });


    $('#terminalOutput').addEventListener('click', () => {
      $('#terminalInput').focus();
    });

  }


  // ==========================================
  // COMMAND PALETTE
  // ==========================================

  const paletteActions = [

    ...[
      ['about', 'About'],
      ['projects', 'Projects'],
      ['stack', 'Stack'],
      ['experience', 'Journey'],
      ['interests', 'Interests'],
      ['contact', 'Contact']
    ].map(([id, label]) => ({

      label: `Go to ${label}`,

      type: 'SECTION',

      run: () => document.getElementById(id).scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      })

    })),

    {
      label: 'Open résumé',
      type: 'LINK',
      run: () => window.open(
        'Pranav_Matham_Resume.pdf',
        '_blank',
        'noopener'
      )
    },

    {
      label: 'Open GitHub',
      type: 'LINK',
      run: () => window.open(
        'https://github.com/PRANAV-MS25',
        '_blank',
        'noopener'
      )
    },

    {
      label: 'Copy email address',
      type: 'ACTION',
      run: copyEmail
    },

    {
      label: 'Use amber accent',
      type: 'THEME',
      run: () => document.documentElement.dataset.accent = 'amber'
    },

    {
      label: 'Use ice accent',
      type: 'THEME',
      run: () => document.documentElement.dataset.accent = 'ice'
    },

    {
      label: 'Use rose accent',
      type: 'THEME',
      run: () => document.documentElement.dataset.accent = 'rose'
    }

  ];


  function setupPalette() {

    const palette = $('#commandPalette');

    const input = $('#paletteInput');

    const list = $('#paletteResults');

    let matches = paletteActions;

    let selected = 0;


    const render = () => {

      const query = input.value.trim().toLowerCase();

      matches = paletteActions.filter(item =>
        item.label.toLowerCase().includes(query) ||
        item.type.toLowerCase().includes(query)
      );

      selected = 0;

      list.innerHTML = matches.length
        ? matches.map((item, index) => `

            <li
              data-index="${index}"
              class="${index === 0 ? 'selected' : ''}"
            >

              <span>${escapeHTML(item.label)}</span>

              <small>${item.type}</small>

            </li>

          `).join('')
        : '<li>No matching action</li>';

    };


    const open = () => {

      palette.classList.add('open');

      palette.setAttribute('aria-hidden', 'false');

      input.value = '';

      render();

      input.focus();

    };


    const close = () => {

      palette.classList.remove('open');

      palette.setAttribute('aria-hidden', 'true');

    };


    const choose = () => {

      const item = matches[selected];

      close();

      if (item) {
        window.setTimeout(() => item.run(), 70);
      }

    };


    $('#openPalette').addEventListener('click', open);

    input.addEventListener('input', render);


    input.addEventListener('keydown', event => {

      if (event.key === 'ArrowDown') {

        selected = Math.min(
          selected + 1,
          matches.length - 1
        );

        event.preventDefault();

      } else if (event.key === 'ArrowUp') {

        selected = Math.max(
          0,
          selected - 1
        );

        event.preventDefault();

      } else if (event.key === 'Enter') {

        choose();

        return;

      }

      $$('li', list).forEach((item, index) => {

        item.classList.toggle(
          'selected',
          index === selected
        );

      });

    });


    list.addEventListener('click', event => {

      const item = event.target.closest('[data-index]');

      if (item) {

        selected = Number(item.dataset.index);

        choose();

      }

    });


    palette.addEventListener('click', event => {

      if (event.target === palette) {
        close();
      }

    });


    window.addEventListener('keydown', event => {

      if (
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === 'k'
      ) {

        event.preventDefault();

        palette.classList.contains('open')
          ? close()
          : open();

      }

      if (event.key === 'Escape') {

        close();

        if ($('#projectModal').classList.contains('open')) {
          closeProject();
        }

      }

    });

  }


  // ==========================================
  // CONTACT FORM
  // ==========================================

  function setupContactForm() {

    const form = $('#contactForm');

    const status = $('#formStatus');

    const button = form.querySelector(
      'button[type="submit"]'
    );


    form.addEventListener('submit', async event => {

      event.preventDefault();

      const formData = new FormData(form);

      const payload = {

        name: String(
          formData.get('name') || ''
        ).trim(),

        email: String(
          formData.get('email') || ''
        ).trim(),

        message: String(
          formData.get('message') || ''
        ).trim(),

        website: String(
          formData.get('website') || ''
        )

      };


      if (
        payload.name.length < 2 ||
        payload.message.length < 10
      ) {

        status.textContent =
          'Please add your name and a little more detail to the message.';

        status.className = 'form-status error';

        return;

      }


      button.disabled = true;

      button.querySelector('span').textContent = 'Sending…';

      status.textContent = 'Sending your message securely…';

      status.className = 'form-status';


      try {

        const result = await api(
          '/api/contact',
          {
            method: 'POST',
            body: JSON.stringify(payload)
          }
        );

        status.textContent =
          result.message ||
          'Message sent. Thank you for reaching out.';

        status.className = 'form-status success';

        form.reset();

      } catch (error) {

        status.textContent =
          error.message === 'Failed to fetch' ||
          error.name === 'AbortError'
            ? 'The contact service is unavailable right now. Please email me directly at mathampranav@gmail.com.'
            : error.message;

        status.className = 'form-status error';

      } finally {

        button.disabled = false;

        button.querySelector('span').textContent = 'Send message';

      }

    });

  }


  // ==========================================
  // CARD SPOTLIGHT
  // ==========================================

  function setupCardSpotlight() {

    if (
      prefersReducedMotion ||
      !window.matchMedia('(pointer:fine)').matches
    ) return;

    document.addEventListener('pointermove', event => {

      const card = event.target.closest('.panel');

      if (!card) return;

      const rect = card.getBoundingClientRect();

      card.style.setProperty(
        '--mx',
        `${event.clientX - rect.left}px`
      );

      card.style.setProperty(
        '--my',
        `${event.clientY - rect.top}px`
      );

    });

  }


  // ==========================================
  // WALKING CAT
  // ==========================================

  function setupCat() {

    const cat = $('#walkingCat');

    const image = $('#catSprite');

    const bubble = $('#catBubble');

    const emoji = $('.cat-emoji', cat);


    let x = Math.max(
      8,
      window.innerWidth - 110
    );

    let direction = -1;

    let last = performance.now();

    let message = 0;


    const messages = [

      'pspsps... 🐾',
      'reviewing your code…',
      'deploying good vibes 🚀',
      'git commit -m "purrfect"',
      'no bugs. allegedly. 🐛',
      'take a small break ☕'

    ];


    image.addEventListener('error', () => {
      cat.classList.add('emoji');
    });


    const pet = () => {

      message = (message + 1) % messages.length;

      bubble.textContent = messages[message];

      bubble.classList.add('show');

      window.setTimeout(() => {
        bubble.classList.remove('show');
      }, 2200);

    };


    cat.addEventListener('click', pet);


    cat.addEventListener('keydown', event => {

      if (
        event.key === 'Enter' ||
        event.key === ' '
      ) {

        event.preventDefault();

        pet();

      }

    });


    if (prefersReducedMotion) return;


    const move = now => {

      const dt = Math.min(
        0.05,
        (now - last) / 1000
      );

      last = now;

      const max = Math.max(
        8,
        window.innerWidth - 64
      );

      x += direction * 28 * dt;


      if (x >= max) {

        x = max;

        direction = -1;

      }


      if (x <= 8) {

        x = 8;

        direction = 1;

      }


      cat.style.transform =
        `translate3d(${x}px,0,0)`;


      const flip =
        direction > 0
          ? 'scaleX(-1)'
          : 'scaleX(1)';

      image.style.transform = flip;

      emoji.style.transform = flip;


      requestAnimationFrame(move);

    };


    requestAnimationFrame(move);

  }


  // ==========================================
  // INITIALIZE EVERYTHING
  // ==========================================

  function init() {

    renderInterests();

    observeReveals();

    setupNavigation();

    setupAccents();

    setupProjectFilters();

    setupProjectModal();

    setupCopyEmail();

    setupTerminal();

    setupPalette();

    setupContactForm();

    setupCardSpotlight();

    setupCat();


    // Seasonal and backend initialization

    loadSeason();

    loadPortfolioData();

    resizeCanvases();

    drawAmbient();

    startAnimation();


    $('#footerYear').textContent =
      String(new Date().getFullYear());


    window.addEventListener('resize', () => {

      resizeCanvases();

      drawAmbient();

    });


    document.addEventListener('visibilitychange', () => {

      if (document.hidden) {

        stopAnimation();

      } else {

        loadSeason();

        startAnimation();

      }

    });


    // Refresh season information once an hour.

    window.setInterval(
      loadSeason,
      60 * 60 * 1000
    );

  }


  if (document.readyState === 'loading') {

    document.addEventListener(
      'DOMContentLoaded',
      init,
      { once: true }
    );

  } else {

    init();

  }

})();