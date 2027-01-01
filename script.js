(() => {
  const header = document.querySelector('.site-header');
  const searchBtn = document.querySelector('#search-btn');
  const searchBar = document.querySelector('.search-bar-container');
  const formBtn = document.querySelector('#login-btn');
  const loginForm = document.querySelector('.login-form-container');
  const formClose = document.querySelector('#form-close');
  const menu = document.querySelector('#menu-bar');
  const navbar = document.querySelector('.site-nav');

  const closeOverlays = () => {
    if (searchBar) searchBar.classList.remove('active');
    if (navbar) navbar.classList.remove('active');
    if (menu) menu.classList.remove('fa-times');
  };

  // Navbar backdrop on scroll
  const updateHeaderState = () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', updateHeaderState, { passive: true });
  updateHeaderState();

  // Mobile menu
  if (menu && navbar) {
    menu.addEventListener('click', () => {
      menu.classList.toggle('fa-times');
      navbar.classList.toggle('active');
      if (searchBar) searchBar.classList.remove('active');
    });
  }

  // Search toggle
  if (searchBtn && searchBar) {
    searchBtn.addEventListener('click', () => {
      searchBar.classList.toggle('active');
      if (navbar) navbar.classList.remove('active');
      const input = searchBar.querySelector('input');
      if (searchBar.classList.contains('active') && input) {
        setTimeout(() => input.focus(), 60);
      }
    });
  }

  // Login modal toggle
  if (formBtn && loginForm) {
    formBtn.addEventListener('click', () => {
      loginForm.classList.add('active');
      closeOverlays();
    });
  }

  if (formClose && loginForm) {
    formClose.addEventListener('click', () => {
      loginForm.classList.remove('active');
    });
  }

  if (loginForm) {
    loginForm.addEventListener('click', (e) => {
      if (e.target === loginForm) loginForm.classList.remove('active');
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeOverlays();
      if (loginForm) loginForm.classList.remove('active');
    }
  });

  // Close mobile nav when clicking an in-page link
  if (navbar) {
    navbar.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navbar.classList.remove('active');
        if (menu) menu.classList.remove('fa-times');
      });
    });
  }

  // Active nav link highlight on home sections
  const sectionLinks = document.querySelectorAll('.site-nav a[href^="#"]');
  if (sectionLinks.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            sectionLinks.forEach((a) => {
              a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0.01 }
    );

    sectionLinks.forEach((link) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) observer.observe(target);
    });
  }

  // Cinematic 4-scene scroll hero (loops smoothly back to scene 1)
  const track = document.querySelector('#heroTrack');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (track && !reducedMotion) {
    const panelSlides = Array.from(track.querySelectorAll('.hero-panel-slide'));
    const backdropSlides = Array.from(track.querySelectorAll('.hero-backdrop-slide'));
    const headlineLayer = track.querySelector('.hero-headline-layer');
    const wipeSheen = track.querySelector('.hero-wipe-sheen');
    const dots = Array.from(track.querySelectorAll('.hero-dot'));
    const sceneLabel = track.querySelector('#heroSceneLabel');
    const sceneTitles = [
      '01 / 04 · Udaipur Palace',
      '02 / 04 · Jaipur Heritage',
      '03 / 04 · Royal Suites',
      '04 / 04 · Himalayan Retreat',
      '01 / 04 · Udaipur Palace'
    ];

    const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
    const smoothstep = (t) => t * t * (3 - 2 * t);

    let ticking = false;

    const renderHero = () => {
      ticking = false;
      const rect = track.getBoundingClientRect();
      const maxScroll = Math.max(1, track.offsetHeight - window.innerHeight);
      const progress = clamp(-rect.top / maxScroll, 0, 1);

      // 4 transitions: 0->1, 1->2, 2->3, 3->4 (scene 4 is duplicate of scene 0 for smooth loop)
      const segments = 4;
      const scaled = progress * segments;
      const activeIdx = Math.min(segments, Math.floor(scaled));
      const localT = scaled - Math.floor(scaled);

      // Headline grows, fades, and sits behind incoming wipe panels, returning cleanly on loop
      if (headlineLayer) {
        const introFade = 1 - smoothstep(clamp(progress / 0.30, 0, 1));
        const loopFade = smoothstep(clamp((progress - 0.86) / 0.14, 0, 1));
        const combinedOpacity = Math.max(introFade, loopFade);
        const grow = 1 + smoothstep(clamp(progress / 0.40, 0, 1)) * 0.28 * (1 - loopFade);
        const driftY = -28 * smoothstep(clamp(progress / 0.40, 0, 1)) * (1 - loopFade);
        headlineLayer.style.opacity = combinedOpacity.toFixed(3);
        headlineLayer.style.transform = `translate3d(0, ${driftY.toFixed(1)}px, 0) scale(${grow.toFixed(3)})`;
      }

      // Layered diagonal/vertical panel wipes + parallax zoom
      panelSlides.forEach((slide, i) => {
        const img = slide.querySelector('img');
        if (i === 0) {
          slide.style.clipPath = 'inset(0% 0% 0% 0%)';
          if (img) {
            const z = 1.02 + clamp(scaled, 0, 1) * 0.10;
            img.style.transform = `scale(${z.toFixed(3)}) translate3d(0, ${(clamp(scaled, 0, 1) * -18).toFixed(1)}px, 0)`;
          }
          return;
        }

        const start = i - 1;
        const p = clamp(scaled - start, 0, 1);
        const eased = smoothstep(p);

        // Alternate subtle layered wipe directions
        if (i % 2 === 1) {
          const right = (1 - eased) * 100;
          slide.style.clipPath = `polygon(0% 0%, ${Math.max(0, 100 - right).toFixed(2)}% 0%, ${Math.max(0, 100 - right * 0.88).toFixed(2)}% 100%, 0% 100%)`;
        } else {
          const top = (1 - eased) * 100;
          slide.style.clipPath = `inset(${top.toFixed(2)}% 0% 0% 0%)`;
        }

        if (img) {
          const zoom = 1.14 - eased * 0.12 + clamp(scaled - i, 0, 1) * 0.08;
          const parallaxY = (1 - eased) * 24 - clamp(scaled - i, 0, 1) * 16;
          img.style.transform = `scale(${zoom.toFixed(3)}) translate3d(0, ${parallaxY.toFixed(1)}px, 0)`;
        }
      });

      // Dimmed outer backdrop cross-fade + gentle zoom
      backdropSlides.forEach((slide, i) => {
        const img = slide.querySelector('img');
        if (i === 0) {
          slide.style.opacity = '1';
        } else {
          const p = clamp(scaled - (i - 1), 0, 1);
          slide.style.opacity = smoothstep(p).toFixed(3);
        }
        if (img) {
          const localZoom = 1.08 + clamp(scaled - Math.max(0, i - 1), 0, 1) * 0.09;
          img.style.transform = `scale(${localZoom.toFixed(3)})`;
        }
      });

      // Subtle traveling light sheen across transitions
      if (wipeSheen) {
        const sweep = -110 + localT * 220;
        const sheenOpacity = Math.sin(localT * Math.PI) * 0.85;
        wipeSheen.style.transform = `translateX(${sweep.toFixed(1)}%)`;
        wipeSheen.style.opacity = sheenOpacity.toFixed(3);
      }

      // Indicators (looped index wraps 4 -> 0)
      const displayIdx = Math.min(4, activeIdx + (localT > 0.55 ? 1 : 0));
      const dotIdx = displayIdx % 4;
      dots.forEach((dot, idx) => dot.classList.toggle('active', idx === dotIdx));
      if (sceneLabel) sceneLabel.textContent = sceneTitles[displayIdx] || sceneTitles[0];
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(renderHero);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    renderHero();

    // Allow clicking dots to jump to a scene smoothly
    dots.forEach((dot, idx) => {
      dot.style.cursor = 'pointer';
      dot.addEventListener('click', () => {
        const maxScroll = Math.max(1, track.offsetHeight - window.innerHeight);
        const targetY = track.offsetTop + (idx / 4) * maxScroll;
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      });
    });
  }
})();
