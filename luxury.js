(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Sticky Navbar scroll state
  const header = document.querySelector('.lux-header, .site-header');
  const updateHeader = () => {
    if (!header || document.body.classList.contains('inner-page')) return;
    header.classList.toggle('scrolled', window.scrollY > 48);
  };
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  // 2. Mobile Hamburger Menu
  const menuBtn = document.getElementById('luxMenuBtn') || document.getElementById('menu-bar');
  const nav = document.getElementById('luxNav') || document.querySelector('.site-nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      const openClass = nav.classList.contains('lux-nav') ? 'open' : 'active';
      const isOpen = nav.classList.toggle(openClass);
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });
    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('open', 'active');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. Hero Cinema Reel (smooth video-like Ken Burns crossfade)
  const reelSlides = Array.from(document.querySelectorAll('#heroReel .reel-slide'));
  if (reelSlides.length > 1 && !reducedMotion) {
    let idx = 0;
    setInterval(() => {
      reelSlides[idx].classList.remove('active');
      idx = (idx + 1) % reelSlides.length;
      reelSlides[idx].classList.add('active');
    }, 6200);
  }

  // 4. Lenis Smooth Scrolling + GSAP ScrollTrigger (progressive enhancement)
  if (!reducedMotion && typeof window.Lenis === 'function') {
    const lenis = new window.Lenis({
      duration: 1.15,
      smoothWheel: true,
    });
    if (window.gsap && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);
      lenis.on('scroll', window.ScrollTrigger.update);
      window.gsap.ticker.add((time) => lenis.raf(time * 1000));
      window.gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (t) => {
        lenis.raf(t);
        requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);
    }
  }

  // 5. GSAP Animations or IntersectionObserver fallback
  const reveals = document.querySelectorAll('.reveal');
  if (!reducedMotion && window.gsap && window.ScrollTrigger) {
    const gsap = window.gsap;
    gsap.registerPlugin(window.ScrollTrigger);

    // Hero entrance
    const heroLines = document.querySelectorAll('.lux-hero-eyebrow, .lux-hero-title, .lux-hero-sub, .lux-hero-ctas, .booking-bar');
    if (heroLines.length) {
      gsap.from(heroLines, {
        y: 34,
        opacity: 0,
        duration: 1.05,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }

    // Subtle hero parallax
    const heroBg = document.querySelector('.lux-hero-bg');
    if (heroBg) {
      gsap.to(heroBg, {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: '.lux-hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }

    // Section reveals
    reveals.forEach((el) => {
      el.classList.add('is-visible');
      gsap.from(el, {
        y: 32,
        opacity: 0,
        duration: 0.9,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          once: true,
        },
      });
    });
  } else if (!reducedMotion && 'IntersectionObserver' in window) {
    const obs = new IntersectionObserver(
      (entries, o) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            o.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => obs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  // 6. Animated Counters
  const counters = document.querySelectorAll('[data-counter]');
  if (counters.length) {
    const animateCounter = (el) => {
      const target = Number(el.dataset.counter);
      const suffix = el.dataset.suffix || '';
      if (reducedMotion) {
        el.textContent = target.toLocaleString() + suffix;
        return;
      }
      const start = performance.now();
      const duration = 1600;
      const tick = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = Math.round(target * eased).toLocaleString() + suffix;
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    if ('IntersectionObserver' in window) {
      const cObs = new IntersectionObserver(
        (entries, o) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              animateCounter(e.target);
              o.unobserve(e.target);
            }
          });
        },
        { threshold: 0.4 }
      );
      counters.forEach((c) => cObs.observe(c));
    } else {
      counters.forEach(animateCounter);
    }
  }

  // 7. Testimonial Slider
  const tSlides = Array.from(document.querySelectorAll('.testimonial-slide'));
  const tPrev = document.getElementById('tPrev');
  const tNext = document.getElementById('tNext');
  if (tSlides.length > 0) {
    let tIdx = 0;
    const setSlide = (n) => {
      tIdx = (n + tSlides.length) % tSlides.length;
      tSlides.forEach((s, i) => s.classList.toggle('active', i === tIdx));
    };
    tPrev?.addEventListener('click', () => setSlide(tIdx - 1));
    tNext?.addEventListener('click', () => setSlide(tIdx + 1));
    if (!reducedMotion) {
      setInterval(() => setSlide(tIdx + 1), 7000);
    }
  }

  // 8. Booking Search Bar (wires straight to registration.html with saved dates/room)
  const bookingForm = document.getElementById('heroBookingForm');
  if (bookingForm) {
    const today = new Date().toISOString().split('T')[0];
    const checkIn = document.getElementById('hbCheckIn');
    const checkOut = document.getElementById('hbCheckOut');
    if (checkIn) checkIn.min = today;
    if (checkOut) checkOut.min = today;
    checkIn?.addEventListener('change', () => {
      if (checkOut) checkOut.min = checkIn.value || today;
    });
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const payload = {
        checkIn: checkIn?.value || '',
        checkOut: checkOut?.value || '',
        guests: document.getElementById('hbGuests')?.value || '2',
        room: document.getElementById('hbRoom')?.value || '',
      };
      localStorage.setItem('luxuryBookingSearch', JSON.stringify(payload));
      const qs = new URLSearchParams(payload);
      window.location.href = `search-results.html?${qs.toString()}`;
    });
  }

  // 9. Rich Room & Hotel Details Modal on home.html
  const ROOM_DETAILS = {
    'Deluxe Room': {
      price: '₹34,000 / night',
      desc: 'An upgraded sanctuary thoughtfully designed for unhurried rest, featuring generous floor space, bespoke Egyptian-cotton linens, acoustic privacy, and serene panoramic city or garden views.',
      photos: [
        { src: 'images/08.jpg', alt: 'Deluxe Room bedroom overview' },
        { src: 'images/deluxe rooms.jpg', alt: 'Deluxe Room interior seating and lighting' },
        { src: 'images/double-bed.jpeg', alt: 'Deluxe Room plush bedding detail' },
        { src: 'images/Wh1.jpg', alt: 'Deluxe Room lounge corner' },
      ],
      specs: [
        { label: 'Room Size', value: '480 sq ft' },
        { label: 'Bed Type', value: '1 King Bed' },
        { label: 'Capacity', value: 'Up to 2 Guests' },
        { label: 'Check-in / Out', value: '3:00 PM / 11:00 AM' },
        { label: 'View', value: 'City & Garden' },
      ],
      amenities: [
        { icon: 'fa-wifi', text: 'High-speed Wi-Fi' },
        { icon: 'fa-mug-hot', text: 'Artisanal tea & coffee bar' },
        { icon: 'fa-utensils', text: 'Complimentary breakfast' },
        { icon: 'fa-shower', text: 'Marble rain shower' },
        { icon: 'fa-tv', text: '55" Smart TV & sound' },
        { icon: 'fa-snowflake', text: 'Climate control A/C' },
        { icon: 'fa-concierge-bell', text: '24-hour room service' },
        { icon: 'fa-lock', text: 'In-room electronic safe' },
        { icon: 'fa-wine-glass', text: 'Curated minibar' },
        { icon: 'fa-tshirt', text: 'Robes, slippers & laundry' },
      ],
      hotelAbout:
        'Where2Stay curates India’s finest heritage and modern luxury hotels—combining serene architecture, warm regional hospitality, fine dining restaurants, and restorative spa sanctuaries under one seamless booking experience.',
      hotelHighlights: ['Fine Dining Restaurant', 'Full-Service Spa', 'Outdoor Pool', '24/7 Concierge', 'Valet Parking'],
      policy: 'Free cancellation up to 48 hours before check-in · Taxes may apply.',
    },
    'Executive Suite': {
      price: '₹54,000 / night',
      desc: 'Designed for discerning business and leisure guests, the Executive Suite pairs a separate living parlor and private work study with exclusive Executive Lounge privileges and evening turndown service.',
      photos: [
        { src: 'images/07.webp', alt: 'Executive Suite living and bedroom area' },
        { src: 'images/executive room.jpg', alt: 'Executive Suite furnishings and workspace' },
        { src: 'images/jw-room.jpeg', alt: 'Executive Suite panoramic window view' },
        { src: 'images/Wh2.jpg', alt: 'Executive Suite lounge detail' },
      ],
      specs: [
        { label: 'Suite Size', value: '760 sq ft' },
        { label: 'Bed Type', value: '1 King + Sofa Lounge' },
        { label: 'Capacity', value: 'Up to 3 Guests' },
        { label: 'Check-in / Out', value: '2:00 PM / 12:00 PM' },
        { label: 'Access', value: 'Executive Lounge' },
      ],
      amenities: [
        { icon: 'fa-wifi', text: 'Priority fiber Wi-Fi' },
        { icon: 'fa-laptop', text: 'Private executive study' },
        { icon: 'fa-cocktail', text: 'Evening lounge cocktails' },
        { icon: 'fa-bath', text: 'Deep soaking tub & shower' },
        { icon: 'fa-utensils', text: 'Complimentary breakfast' },
        { icon: 'fa-concierge-bell', text: '24/7 butler assistance' },
        { icon: 'fa-tv', text: 'Dual 55" Smart TVs' },
        { icon: 'fa-car', text: 'Airport transfer option' },
        { icon: 'fa-tshirt', text: 'Complimentary pressing (2 pcs)' },
        { icon: 'fa-lock', text: 'Laptop-size safe' },
      ],
      hotelAbout:
        'Our partner properties feature dedicated business lounges, private meeting rooms, award-winning dining tables, wellness spas, and attentive concierge teams ready to plan every detail of your stay.',
      hotelHighlights: ['Executive Lounge', 'Business Centre', 'Spa & Fitness', 'Fine Dining', 'Express Check-in'],
      policy: 'Flexible date changes & free cancellation up to 48 hours before arrival.',
    },
    'Presidential Suite': {
      price: '₹70,000 / night',
      desc: 'Expansive multi-room luxury crafted for unforgettable stays—complete with a grand reception parlor, private dining table for six, sweeping terrace, and round-the-clock dedicated butler and chauffeur support.',
      photos: [
        { src: 'images/06.jpg', alt: 'Presidential Suite master bedroom' },
        { src: 'images/presidential room.jpg', alt: 'Presidential Suite grand parlor' },
        { src: 'images/suit-room.jpeg', alt: 'Presidential Suite lounge area' },
        { src: 'images/Wh4.jpg', alt: 'Presidential Suite luxury finishing' },
      ],
      specs: [
        { label: 'Suite Size', value: '1,450 sq ft' },
        { label: 'Bed Type', value: 'Master King + Guest Room' },
        { label: 'Capacity', value: 'Up to 4 Guests' },
        { label: 'Check-in / Out', value: 'Flexible (24/7 Desk)' },
        { label: 'Outdoor Space', value: 'Private Terrace' },
      ],
      amenities: [
        { icon: 'fa-crown', text: 'Dedicated personal butler' },
        { icon: 'fa-car', text: 'Chauffeur airport pickup' },
        { icon: 'fa-utensils', text: 'In-suite private dining' },
        { icon: 'fa-bath', text: 'Jacuzzi & marble bath' },
        { icon: 'fa-couch', text: 'Grand reception parlor' },
        { icon: 'fa-wine-glass', text: 'Premium bar & cellar' },
        { icon: 'fa-wifi', text: 'Dedicated high-speed Wi-Fi' },
        { icon: 'fa-spa', text: 'Complimentary spa ritual' },
        { icon: 'fa-tv', text: 'Home-theatre entertainment' },
        { icon: 'fa-shield-alt', text: 'Private foyer & security' },
      ],
      hotelAbout:
        'Reserved for guests seeking absolute privacy and iconic hospitality, Where2Stay’s signature residences pair timeless palace craftsmanship with seamless concierge access to dining, wellness, and curated city tours.',
      hotelHighlights: ['Private Check-in', 'Helipad / Chauffeur', 'Signature Spa', 'Private Dining', 'Late Check-out'],
      policy: 'Priority support & flexible cancellation up to 72 hours before arrival.',
    },
    'Luxury Villa': {
      price: '₹85,000 / night (Demo)',
      desc: 'A secluded estate residence wrapped in lush landscaped gardens—featuring a private plunge pool, shaded courtyard dining pavilion, multiple bedrooms, and bespoke on-call culinary and wellness service.',
      photos: [
        { src: 'images/09.jpg', alt: 'Luxury Villa main suite interior' },
        { src: 'images/suite rooms.jpg', alt: 'Luxury Villa spacious living suite' },
        { src: 'images/lake-palace-room.jpeg', alt: 'Luxury Villa heritage bedroom' },
        { src: 'images/umaid-bhawan-room.jpeg', alt: 'Luxury Villa royal lounge' },
      ],
      specs: [
        { label: 'Villa Size', value: '2,200 sq ft' },
        { label: 'Bedrooms', value: '2–3 King Suites' },
        { label: 'Capacity', value: 'Up to 6 Guests' },
        { label: 'Private Pool', value: 'Temperature-controlled' },
        { label: 'Garden', value: 'Walled Courtyard' },
      ],
      amenities: [
        { icon: 'fa-swimming-pool', text: 'Private plunge pool' },
        { icon: 'fa-utensils', text: 'Personal chef on request' },
        { icon: 'fa-spa', text: 'Private spa & wellness access' },
        { icon: 'fa-tree', text: 'Landscaped garden courtyard' },
        { icon: 'fa-concierge-bell', text: 'Dedicated villa host' },
        { icon: 'fa-wifi', text: 'Estate-wide Wi-Fi' },
        { icon: 'fa-car', text: 'Private driveway & valet' },
        { icon: 'fa-cocktail', text: 'Sunset patio & minibar' },
        { icon: 'fa-baby', text: 'Family-friendly extra beds' },
        { icon: 'fa-tv', text: 'Smart entertainment system' },
      ],
      hotelAbout:
        'Set across peaceful heritage grounds, our villa collection is ideal for families, honeymooners, and extended retreats looking for complete seclusion with full five-star resort services just steps away.',
      hotelHighlights: ['Private Plunge Pool', 'Resort Spa Access', 'Kids & Family Friendly', 'Curated Excursions', '24/7 Host'],
      policy: 'Free date modification · Cancellation policy depends on selected dates.',
    },
  };

  const roomModal = document.getElementById('roomDetailModal');
  const roomModalClose = document.getElementById('roomDetailClose');
  const rdImg = document.getElementById('rdImg');
  const rdThumbs = document.getElementById('rdThumbs');
  const rdCounter = document.getElementById('rdCounter');
  const rdPrev = document.getElementById('rdPrev');
  const rdNext = document.getElementById('rdNext');
  let rdPhotos = [];
  let rdPhotoIdx = 0;

  const setRdPhoto = (index) => {
    if (!rdPhotos.length || !rdImg) return;
    rdPhotoIdx = (index + rdPhotos.length) % rdPhotos.length;
    rdImg.src = rdPhotos[rdPhotoIdx].src;
    rdImg.alt = rdPhotos[rdPhotoIdx].alt;
    if (rdCounter) rdCounter.textContent = `${rdPhotoIdx + 1} / ${rdPhotos.length}`;
    if (rdThumbs) {
      rdThumbs.querySelectorAll('.rd-thumb').forEach((t, i) => {
        t.classList.toggle('active', i === rdPhotoIdx);
      });
    }
  };

  const closeRoomModal = () => {
    if (roomModal) roomModal.style.display = 'none';
  };

  document.querySelectorAll('[data-room-detail]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!roomModal) return;
      const name = btn.dataset.name || 'Deluxe Room';
      const data = ROOM_DETAILS[name];

      document.getElementById('rdTitle').textContent = name;
      document.getElementById('rdPrice').textContent = (data && data.price) || btn.dataset.price || '';
      document.getElementById('rdDesc').textContent = (data && data.desc) || btn.dataset.desc || '';

      rdPhotos = (data && data.photos) || [{ src: btn.dataset.img || '', alt: name }];
      if (rdThumbs) {
        rdThumbs.innerHTML = rdPhotos
          .map(
            (p, i) =>
              `<button type="button" class="rd-thumb${i === 0 ? ' active' : ''}" aria-label="View photo ${i + 1}"><img src="${p.src}" alt="${p.alt}"></button>`
          )
          .join('');
        rdThumbs.querySelectorAll('.rd-thumb').forEach((thumb, i) => {
          thumb.addEventListener('click', () => setRdPhoto(i));
        });
      }
      setRdPhoto(0);

      const specsEl = document.getElementById('rdSpecs');
      if (specsEl && data) {
        specsEl.innerHTML = data.specs
          .map((s) => `<div class="rd-spec"><span>${s.label}</span><strong>${s.value}</strong></div>`)
          .join('');
      }

      const amenitiesEl = document.getElementById('rdAmenities');
      if (amenitiesEl && data) {
        amenitiesEl.innerHTML = data.amenities
          .map((a) => `<li><i class="fas ${a.icon}" aria-hidden="true"></i>${a.text}</li>`)
          .join('');
      }

      const hotelAboutEl = document.getElementById('rdHotelAbout');
      if (hotelAboutEl && data) hotelAboutEl.textContent = data.hotelAbout;

      const highlightsEl = document.getElementById('rdHotelHighlights');
      if (highlightsEl && data) {
        highlightsEl.innerHTML = data.hotelHighlights
          .map((h) => `<span>&bull; ${h}</span>`)
          .join('');
      }

      const policyEl = document.getElementById('rdPolicy');
      if (policyEl && data) policyEl.textContent = data.policy;

      const bookBtn = document.getElementById('rdBookBtn');
      if (bookBtn) {
        bookBtn.onclick = () => {
          try {
            const existing = JSON.parse(localStorage.getItem('luxuryBookingSearch') || '{}');
            localStorage.setItem('luxuryBookingSearch', JSON.stringify({ ...existing, room: name }));
          } catch (e) {}
        };
      }

      roomModal.style.display = 'flex';
    });
  });

  rdPrev?.addEventListener('click', () => setRdPhoto(rdPhotoIdx - 1));
  rdNext?.addEventListener('click', () => setRdPhoto(rdPhotoIdx + 1));
  roomModalClose?.addEventListener('click', closeRoomModal);
  roomModal?.addEventListener('click', (e) => {
    if (e.target === roomModal) closeRoomModal();
  });
  document.addEventListener('keydown', (e) => {
    if (!roomModal || roomModal.style.display !== 'flex') return;
    if (e.key === 'Escape') closeRoomModal();
    if (e.key === 'ArrowLeft') setRdPhoto(rdPhotoIdx - 1);
    if (e.key === 'ArrowRight') setRdPhoto(rdPhotoIdx + 1);
  });

  // 10. Newsletter inline confirmation
  const newsForm = document.getElementById('footerNewsletter');
  const newsStatus = document.getElementById('footerNewsletterStatus');
  if (newsForm && newsStatus) {
    newsForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = newsForm.querySelector('input[type="email"]')?.value.trim();
      if (!email) return;
      newsStatus.textContent = `Thank you — ${email} is subscribed to our private journal.`;
      newsForm.reset();
    });
  }

  // 11. Sign In button (Clerk modal if configured, else login.html)
  const signInBtn = document.getElementById('luxSignInBtn');
  if (signInBtn) {
    signInBtn.addEventListener('click', () => {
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
