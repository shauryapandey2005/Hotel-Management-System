(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Mobile hamburger menu
  const hamburger = document.getElementById('hamburgerBtn');
  const navLinks = document.getElementById('primaryNav');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', String(open));
    });
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Light / Dark theme toggle
  const themeToggle = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('hms-theme');
  if (savedTheme === 'dark' || savedTheme === 'light') {
    document.documentElement.setAttribute('data-theme', savedTheme);
  }
  if (themeToggle) {
    const syncIcon = () => {
      const isDark =
        document.documentElement.getAttribute('data-theme') === 'dark' ||
        (!document.documentElement.getAttribute('data-theme') &&
          window.matchMedia('(prefers-color-scheme: dark)').matches);
      themeToggle.textContent = isDark ? '☀' : '☾';
      themeToggle.setAttribute(
        'aria-label',
        isDark ? 'Switch to light mode' : 'Switch to dark mode'
      );
    };
    syncIcon();
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('hms-theme', next);
      syncIcon();
    });
  }

  // Subtle hero parallax / scale on scroll
  const heroMedia = document.getElementById('heroMedia');
  const heroSection = document.querySelector('.hero');
  if (heroMedia && heroSection && !reducedMotion) {
    let ticking = false;
    const updateParallax = () => {
      ticking = false;
      const rect = heroSection.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      const progress = Math.min(1, Math.max(0, -rect.top / rect.height));
      const y = progress * 48;
      const scale = 1 + progress * 0.08;
      heroMedia.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
    };
    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(updateParallax);
        }
      },
      { passive: true }
    );
    updateParallax();
  }

  // Scroll-reveal via IntersectionObserver
  const reveals = document.querySelectorAll('.reveal');
  if (!reducedMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  // Newsletter / Guest Community signup
  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterStatus = document.getElementById('newsletterStatus');
  if (newsletterForm && newsletterStatus) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector('input[type="email"]');
      if (!input || !input.value.trim()) return;
      newsletterStatus.textContent = `Welcome to the guest community, ${input.value.trim()}.`;
      newsletterForm.reset();
    });
  }

  // EN / FR language toggle (lightweight copy swap)
  const dict = {
    en: {
      announce: 'Now welcoming guests — book your stay',
      login: 'Member / Guest Login',
      book: 'Book Now',
      heroTitle: 'A CENTURY OF HOSPITALITY.',
      heroTagline: "A stay built for what's next.",
      welcomeLabel: 'Welcome',
      ctaTitle: 'Join Our Guest Community',
      ctaSub: 'Receive seasonal privileges, private invitations, and member rates.',
      ctaBtn: 'Join Now',
    },
    fr: {
      announce: 'Nous accueillons désormais nos hôtes — réservez votre séjour',
      login: 'Connexion Membre / Hôte',
      book: 'Réserver',
      heroTitle: "UN SIÈCLE D'HOSPITALITÉ.",
      heroTagline: 'Un séjour pensé pour demain.',
      welcomeLabel: 'Bienvenue',
      ctaTitle: 'Rejoignez Notre Communauté',
      ctaSub: 'Recevez des privilèges de saison, des invitations privées et des tarifs membres.',
      ctaBtn: 'Rejoindre',
    },
  };

  const langButtons = document.querySelectorAll('[data-lang]');
  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.lang;
      if (!dict[lang]) return;
      langButtons.forEach((b) => b.classList.toggle('active', b === btn));
      document.documentElement.lang = lang;
      document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.dataset.i18n;
        if (dict[lang][key]) el.textContent = dict[lang][key];
      });
    });
  });

  // Hero cinematic video-motion reel (auto-advances with smooth crossfade + Ken Burns)
  const reel = document.getElementById('heroReel');
  if (reel) {
    const slides = Array.from(reel.querySelectorAll('.reel-slide'));
    const dots = Array.from(document.querySelectorAll('.reel-dot'));
    const toggleBtn = document.getElementById('reelToggle');
    let current = 0;
    let paused = reducedMotion;
    let timer = null;

    const showSlide = (idx) => {
      current = (idx + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle('active', i === current));
      dots.forEach((d, i) => d.classList.toggle('active', i === current));
    };

    const stopAuto = () => {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    };

    const startAuto = () => {
      stopAuto();
      if (!paused && slides.length > 1) {
        timer = setInterval(() => showSlide(current + 1), 6000);
      }
    };

    if (toggleBtn) {
      const syncBtn = () => {
        toggleBtn.textContent = paused ? '▶' : '❚❚';
        toggleBtn.setAttribute('aria-label', paused ? 'Play hero motion' : 'Pause hero motion');
        reel.classList.toggle('is-paused', paused);
      };
      syncBtn();
      toggleBtn.addEventListener('click', () => {
        paused = !paused;
        syncBtn();
        startAuto();
      });
    }

    dots.forEach((dot, idx) => {
      dot.addEventListener('click', () => {
        showSlide(idx);
        startAuto();
      });
    });

    startAuto();
  }

  // Member / Guest Login button handler (uses Clerk modal if configured, else login.html)
  const guestLoginBtn = document.getElementById('guestLoginBtn');
  if (guestLoginBtn) {
    guestLoginBtn.addEventListener('click', () => {
      if (window.clerkAuth && typeof window.clerkAuth.openSignIn === 'function') {
        window.clerkAuth.openSignIn({
          signUpUrl: 'signUp.html',
          forceRedirectUrl: window.location.href,
        });
      } else {
        window.location.href = 'login.html';
      }
    });
  }
})();
