(() => {
  /**
   * API-ready room catalog.
   * Replace fetchRooms() with a real fetch('/api/rooms?...') call later
   * without changing any of the rendering or filtering logic below.
   */
  const MOCK_ROOMS = [
    {
      id: 'single-gkp',
      name: 'Single Comfort Room',
      hotel: 'The Radiant, Gorakhpur',
      category: 'Standard',
      pricePerNight: 3700,
      maxGuests: 1,
      bedType: '1 Single Bed',
      sizeSqFt: 290,
      image: 'images/imag6.jpg',
      photos: ['images/imag6.jpg'],
      description: 'A quiet, sunlit sanctuary ideal for solo travelers featuring crisp linens, work desk, and serene courtyard ambiance.',
      amenities: [
        { icon: 'fa-wifi', label: 'Free Wi-Fi' },
        { icon: 'fa-shower', label: 'Private Bath' },
        { icon: 'fa-mug-hot', label: 'Tea & Coffee' },
        { icon: 'fa-snowflake', label: 'A/C' },
      ],
      policy: 'Free cancellation up to 24 hours before check-in.',
      unavailableRanges: [],
    },
    {
      id: 'double-gkp',
      name: 'Double Classic Room',
      hotel: 'Radisson Blu, Gorakhpur',
      category: 'Standard',
      pricePerNight: 4500,
      maxGuests: 2,
      bedType: '1 Queen Bed',
      sizeSqFt: 360,
      image: 'images/088.jpg',
      photos: ['images/088.jpg'],
      description: 'Designed for couples seeking effortless comfort, complete with a plush queen bed, smart TV, and curated minibar.',
      amenities: [
        { icon: 'fa-wifi', label: 'Free Wi-Fi' },
        { icon: 'fa-tv', label: 'Smart TV' },
        { icon: 'fa-wine-glass', label: 'Minibar' },
        { icon: 'fa-utensils', label: 'Breakfast' },
      ],
      policy: 'Free cancellation up to 48 hours before check-in.',
      unavailableRanges: [],
    },
    {
      id: 'suite-gkp',
      name: 'City View Suite',
      hotel: 'Nirvana Sarovar Portico, Gorakhpur',
      category: 'Suite',
      pricePerNight: 7800,
      maxGuests: 3,
      bedType: '1 King Bed + Lounge',
      sizeSqFt: 540,
      image: 'images/Wh1.jpg',
      photos: ['images/Wh1.jpg', 'images/Wh9.jpg', 'images/Wh.jpg'],
      description: 'Spacious suite pairing a king bedroom with a sunlit living area, early check-in option, and panoramic city skyline views.',
      amenities: [
        { icon: 'fa-wifi', label: 'Fiber Wi-Fi' },
        { icon: 'fa-couch', label: 'Living Area' },
        { icon: 'fa-utensils', label: 'Breakfast' },
        { icon: 'fa-concierge-bell', label: '24/7 Service' },
      ],
      policy: 'Free cancellation up to 48 hours before check-in.',
      unavailableRanges: [],
    },
    {
      id: 'deluxe-luxury',
      name: 'Deluxe Room',
      hotel: 'Where2Stay Heritage Palace',
      category: 'Deluxe',
      pricePerNight: 34000,
      maxGuests: 2,
      bedType: '1 King Bed',
      sizeSqFt: 480,
      image: 'images/08.jpg',
      photos: ['images/08.jpg'],
      description: 'An upgraded luxury sanctuary offering bespoke linens, marble rain shower, artisanal coffee bar, and serene panoramic views.',
      amenities: [
        { icon: 'fa-wifi', label: 'High-speed Wi-Fi' },
        { icon: 'fa-shower', label: 'Rain Shower' },
        { icon: 'fa-utensils', label: 'Breakfast' },
        { icon: 'fa-tv', label: '55" Smart TV' },
      ],
      policy: 'Free cancellation up to 48 hours before check-in.',
      unavailableRanges: [],
    },
    {
      id: 'executive-suite',
      name: 'Executive Suite',
      hotel: 'Where2Stay Grand Collection',
      category: 'Suite',
      pricePerNight: 54000,
      maxGuests: 3,
      bedType: '1 King + Sofa Lounge',
      sizeSqFt: 760,
      image: 'images/Wh7.jpg',
      photos: ['images/Wh7.jpg', 'images/Wh3.jpg', 'images/Wh11.jpg', 'images/Wh14.jpg'],
      description: 'Pairs a private study and spacious parlor with exclusive Executive Lounge privileges, evening cocktails, and 24/7 butler service.',
      amenities: [
        { icon: 'fa-laptop', label: 'Private Study' },
        { icon: 'fa-cocktail', label: 'Lounge Access' },
        { icon: 'fa-bath', label: 'Soaking Tub' },
        { icon: 'fa-concierge-bell', label: 'Butler' },
      ],
      policy: 'Flexible date changes & free cancellation up to 48 hours prior.',
      unavailableRanges: [],
    },
    {
      id: 'presidential-suite',
      name: 'Presidential Suite',
      hotel: 'Where2Stay Royal Residence',
      category: 'Suite',
      pricePerNight: 70000,
      maxGuests: 4,
      bedType: 'Master King + Guest Room',
      sizeSqFt: 1450,
      image: 'images/Wh5.jpg',
      photos: ['images/Wh5.jpg', 'images/Wh6.jpg', 'images/Wh8.jpg'],
      description: 'Multi-room residence featuring a grand parlor, private dining room for six, sweeping terrace, and dedicated chauffeur support.',
      amenities: [
        { icon: 'fa-crown', label: 'Personal Butler' },
        { icon: 'fa-car', label: 'Chauffeur' },
        { icon: 'fa-spa', label: 'Spa Ritual' },
        { icon: 'fa-utensils', label: 'Private Dining' },
      ],
      policy: 'Priority support & free cancellation up to 72 hours prior.',
      unavailableRanges: [],
    },
    {
      id: 'luxury-villa',
      name: 'Luxury Villa',
      hotel: 'Where2Stay Garden Estate',
      category: 'Villa',
      pricePerNight: 85000,
      maxGuests: 6,
      bedType: '3 King Suites',
      sizeSqFt: 2200,
      image: 'images/Wh10.jpg',
      photos: ['images/Wh10.jpg', 'images/Wh13.jpg'],
      description: 'A secluded estate villa surrounded by manicured gardens with a private plunge pool, courtyard dining pavilion, and personal host.',
      amenities: [
        { icon: 'fa-swimming-pool', label: 'Private Pool' },
        { icon: 'fa-tree', label: 'Garden Courtyard' },
        { icon: 'fa-utensils', label: 'Personal Chef' },
        { icon: 'fa-spa', label: 'Spa Access' },
      ],
      policy: 'Free date modification · Cancellation varies by season.',
      unavailableRanges: [],
    },
  ];

  async function fetchRooms() {
    // Future swap: return (await fetch('/api/rooms')).json();
    return MOCK_ROOMS;
  }

  function nightsBetween(checkIn, checkOut) {
    if (!checkIn || !checkOut) return 0;
    const d1 = new Date(checkIn);
    const d2 = new Date(checkOut);
    const diff = Math.round((d2 - d1) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 0;
  }

  function rangesOverlap(aStart, aEnd, bStart, bEnd) {
    if (!aStart || !aEnd || !bStart || !bEnd) return false;
    return aStart < bEnd && bStart < aEnd;
  }

  function formatINR(amount) {
    return '₹' + Number(amount).toLocaleString('en-IN');
  }

  function readInitialParams() {
    const params = new URLSearchParams(window.location.search);
    let saved = {};
    try {
      saved = JSON.parse(localStorage.getItem('luxuryBookingSearch') || '{}');
    } catch (e) {}

    return {
      checkIn: params.get('checkIn') || saved.checkIn || '',
      checkOut: params.get('checkOut') || saved.checkOut || '',
      guests: Number(params.get('guests') || saved.guests || 2),
      room: params.get('room') || saved.room || '',
    };
  }

  function mapRoomParamToCategory(roomParam) {
    const r = (roomParam || '').toLowerCase();
    if (r.includes('villa')) return 'Villa';
    if (r.includes('suite') || r.includes('executive') || r.includes('presidential')) return 'Suite';
    if (r.includes('deluxe')) return 'Deluxe';
    if (r.includes('single') || r.includes('double')) return 'Standard';
    return 'all';
  }

  const form = document.getElementById('srSearchForm');
  const checkInEl = document.getElementById('srCheckIn');
  const checkOutEl = document.getElementById('srCheckOut');
  const guestsEl = document.getElementById('srGuests');
  const categoryEl = document.getElementById('srCategory');
  const sortEl = document.getElementById('srSort');
  const listEl = document.getElementById('srResultsList');
  const emptyEl = document.getElementById('srEmptyState');
  const summaryTitle = document.getElementById('srSummaryTitle');
  const summaryMeta = document.getElementById('srSummaryMeta');
  const resetBtn = document.getElementById('srResetBtn');

  // Detail modal elements
  const modal = document.getElementById('srDetailModal');
  const modalClose = document.getElementById('srModalClose');
  const modalSelectBtn = document.getElementById('srModalSelectBtn');
  const modalImg = document.getElementById('srModalImg');
  const modalPrev = document.getElementById('srModalPrev');
  const modalNext = document.getElementById('srModalNext');
  const modalCounter = document.getElementById('srModalCounter');
  const modalThumbs = document.getElementById('srModalThumbs');
  let modalPhotos = [];
  let modalPhotoIdx = 0;

  function setModalPhoto(index) {
    if (!modalPhotos.length || !modalImg) return;
    modalPhotoIdx = (index + modalPhotos.length) % modalPhotos.length;
    modalImg.src = modalPhotos[modalPhotoIdx];
    modalCounter.textContent = `${modalPhotoIdx + 1} / ${modalPhotos.length}`;
    modalThumbs.querySelectorAll('.rd-thumb').forEach((t, i) => {
      t.classList.toggle('active', i === modalPhotoIdx);
    });
  }

  const today = new Date().toISOString().split('T')[0];
  checkInEl.min = today;
  checkOutEl.min = today;

  // Populate initial search criteria
  const initial = readInitialParams();
  if (initial.checkIn) checkInEl.value = initial.checkIn;
  if (initial.checkOut) checkOutEl.value = initial.checkOut;
  if (initial.guests) {
    const match = Array.from(guestsEl.options).find((o) => Number(o.value) === initial.guests);
    if (match) guestsEl.value = match.value;
  }
  categoryEl.value = mapRoomParamToCategory(initial.room);

  let allRooms = [];
  let activeModalRoom = null;

  function selectRoomAndProceed(room) {
    const search = {
      checkIn: checkInEl.value,
      checkOut: checkOutEl.value,
      guests: Number(guestsEl.value),
      room: room.name,
      hotel: room.hotel,
      pricePerNight: room.pricePerNight,
    };

    try {
      localStorage.setItem('luxuryBookingSearch', JSON.stringify(search));
      localStorage.setItem('selectedRoom', JSON.stringify(room));
    } catch (e) {}

    const params = new URLSearchParams(window.location.search);
    const fromBooking = params.get('from') === 'booking';
    let existingBooking = null;
    try {
      existingBooking = JSON.parse(localStorage.getItem('hotelBooking') || 'null');
    } catch (e) {}

    // If guest details were already entered (came from "Book Your Stay" -> registration.html),
    // merge the chosen room and proceed directly to payment.html!
    if (fromBooking && existingBooking && existingBooking.firstName && existingBooking.email) {
      existingBooking.roomType = room.name;
      existingBooking.hotel = room.hotel;
      existingBooking.pricePerNight = room.pricePerNight;
      existingBooking.checkIn = search.checkIn || existingBooking.checkIn;
      existingBooking.checkOut = search.checkOut || existingBooking.checkOut;
      existingBooking.guests = String(search.guests || existingBooking.guests || 2);
      try {
        localStorage.setItem('hotelBooking', JSON.stringify(existingBooking));
      } catch (e) {}
      window.location.href = 'payment.html';
      return;
    }

    const qs = new URLSearchParams({
      room: room.id,
      roomName: room.name,
      hotel: room.hotel,
      price: String(room.pricePerNight),
      checkIn: search.checkIn,
      checkOut: search.checkOut,
      guests: String(search.guests),
      from: 'results',
    });

    window.location.href = `registration.html?${qs.toString()}`;
  }

  function openRoomModal(room) {
    activeModalRoom = room;
    modalPhotos = (room.photos && room.photos.length) ? room.photos : [room.image];
    modalImg.alt = room.name;

    const multi = modalPhotos.length > 1;
    modalPrev.hidden = !multi;
    modalNext.hidden = !multi;
    modalCounter.hidden = !multi;
    modalThumbs.hidden = !multi;

    if (multi) {
      modalThumbs.innerHTML = modalPhotos
        .map(
          (src, i) =>
            `<button type="button" class="rd-thumb${i === 0 ? ' active' : ''}" aria-label="View photo ${i + 1}"><img src="${src}" alt="${room.name} photo ${i + 1}"></button>`
        )
        .join('');
      modalThumbs.querySelectorAll('.rd-thumb').forEach((btn, i) => {
        btn.addEventListener('click', () => setModalPhoto(i));
      });
    } else {
      modalThumbs.innerHTML = '';
    }

    setModalPhoto(0);

    document.getElementById('srModalHotel').textContent = room.hotel;
    document.getElementById('srModalTitle').textContent = room.name;
    document.getElementById('srModalPrice').textContent = `${formatINR(room.pricePerNight)} / night`;
    document.getElementById('srModalDesc').textContent = room.description;
    document.getElementById('srModalPolicy').textContent = room.policy;

    document.getElementById('srModalSpecs').innerHTML = `
      <div class="rd-spec"><span>Room Size</span><strong>${room.sizeSqFt} sq ft</strong></div>
      <div class="rd-spec"><span>Bed Type</span><strong>${room.bedType}</strong></div>
      <div class="rd-spec"><span>Max Guests</span><strong>Up to ${room.maxGuests}</strong></div>
      <div class="rd-spec"><span>Category</span><strong>${room.category}</strong></div>
    `;

    document.getElementById('srModalAmenities').innerHTML = room.amenities
      .map((a) => `<li><i class="fas ${a.icon}" aria-hidden="true"></i>${a.label}</li>`)
      .join('');

    modal.style.display = 'flex';
  }

  function renderResults() {
    const checkIn = checkInEl.value;
    const checkOut = checkOutEl.value;
    const guests = Number(guestsEl.value) || 1;
    const category = categoryEl.value;
    const sortBy = sortEl.value;
    const nights = nightsBetween(checkIn, checkOut);

    // Filter rooms by capacity, category, and date availability
    let filtered = allRooms.filter((room) => {
      if (room.maxGuests < guests) return false;
      if (category !== 'all' && room.category !== category) return false;
      if (checkIn && checkOut) {
        if (checkOut <= checkIn) return false;
        const blocked = (room.unavailableRanges || []).some((r) =>
          rangesOverlap(checkIn, checkOut, r.start, r.end)
        );
        if (blocked) return false;
      }
      return true;
    });

    // Sort
    if (sortBy === 'price-asc') {
      filtered.sort((a, b) => a.pricePerNight - b.pricePerNight);
    } else if (sortBy === 'price-desc') {
      filtered.sort((a, b) => b.pricePerNight - a.pricePerNight);
    } else if (sortBy === 'capacity-desc') {
      filtered.sort((a, b) => b.maxGuests - a.maxGuests);
    }

    // Update summary copy
    const stayText = nights > 0 ? `${nights} night${nights > 1 ? 's' : ''}` : 'Flexible dates';
    summaryTitle.textContent =
      filtered.length > 0
        ? `${filtered.length} Available Room${filtered.length > 1 ? 's' : ''}`
        : 'No Matching Rooms';
    summaryMeta.textContent = `${guests} guest${guests > 1 ? 's' : ''} · ${stayText}${checkIn && checkOut ? ` (${checkIn} to ${checkOut})` : ''}`;

    if (filtered.length === 0) {
      listEl.innerHTML = '';
      listEl.hidden = true;
      emptyEl.hidden = false;
      return;
    }

    emptyEl.hidden = true;
    listEl.hidden = false;

    listEl.innerHTML = filtered
      .map(
        (room) => `
        <article class="sr-card">
          <div class="sr-card-media">
            <img src="${room.image}" alt="${room.name} at ${room.hotel}" loading="lazy">
            <span class="sr-card-badge">${room.category}</span>
          </div>

          <div class="sr-card-body">
            <p class="sr-card-hotel">${room.hotel}</p>
            <h2 class="sr-card-title">${room.name}</h2>
            <p class="sr-card-desc">${room.description}</p>

            <div class="sr-card-specs">
              <span><i class="fas fa-bed" aria-hidden="true"></i>${room.bedType}</span>
              <span><i class="fas fa-user-friends" aria-hidden="true"></i>Up to ${room.maxGuests} guest${room.maxGuests > 1 ? 's' : ''}</span>
              <span><i class="fas fa-ruler-combined" aria-hidden="true"></i>${room.sizeSqFt} sq ft</span>
            </div>

            <ul class="sr-card-amenities">
              ${room.amenities.map((a) => `<li><i class="fas ${a.icon}" aria-hidden="true"></i>${a.label}</li>`).join('')}
            </ul>
          </div>

          <div class="sr-card-side">
            <div class="sr-price-block">
              <span class="sr-price">${formatINR(room.pricePerNight)}</span>
              <span class="sr-per-night">per night</span>
              ${nights > 0 ? `<span class="sr-total">${formatINR(room.pricePerNight * nights)} total (${nights}n)</span>` : ''}
            </div>

            <div class="sr-card-actions">
              <button type="button" class="btn-editorial-outline" data-view="${room.id}">View details</button>
              <button type="button" class="btn-editorial" data-select="${room.id}">Select room</button>
            </div>
          </div>
        </article>
      `
      )
      .join('');

    listEl.querySelectorAll('[data-view]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const room = allRooms.find((r) => r.id === btn.dataset.view);
        if (room) openRoomModal(room);
      });
    });

    listEl.querySelectorAll('[data-select]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const room = allRooms.find((r) => r.id === btn.dataset.select);
        if (room) selectRoomAndProceed(room);
      });
    });
  }

  // Events
  checkInEl.addEventListener('change', () => {
    checkOutEl.min = checkInEl.value || today;
    if (checkOutEl.value && checkOutEl.value <= checkInEl.value) {
      checkOutEl.value = '';
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const qs = new URLSearchParams({
      checkIn: checkInEl.value,
      checkOut: checkOutEl.value,
      guests: guestsEl.value,
    });
    window.history.replaceState({}, '', `search-results.html?${qs.toString()}`);
    renderResults();
  });

  categoryEl.addEventListener('change', renderResults);
  sortEl.addEventListener('change', renderResults);

  resetBtn.addEventListener('click', () => {
    checkInEl.value = '';
    checkOutEl.value = '';
    guestsEl.value = '2';
    categoryEl.value = 'all';
    sortEl.value = 'recommended';
    window.history.replaceState({}, '', 'search-results.html');
    renderResults();
  });

  modalPrev.addEventListener('click', () => setModalPhoto(modalPhotoIdx - 1));
  modalNext.addEventListener('click', () => setModalPhoto(modalPhotoIdx + 1));
  modalClose.addEventListener('click', () => {
    modal.style.display = 'none';
  });
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.style.display = 'none';
  });
  document.addEventListener('keydown', (e) => {
    if (modal.style.display !== 'flex') return;
    if (e.key === 'Escape') modal.style.display = 'none';
    if (e.key === 'ArrowLeft') setModalPhoto(modalPhotoIdx - 1);
    if (e.key === 'ArrowRight') setModalPhoto(modalPhotoIdx + 1);
  });
  modalSelectBtn.addEventListener('click', () => {
    if (activeModalRoom) selectRoomAndProceed(activeModalRoom);
  });

  // Mobile nav toggle on inner page
  const menuBtn = document.getElementById('menu-bar');
  const siteNav = document.querySelector('.site-nav');
  if (menuBtn && siteNav) {
    menuBtn.addEventListener('click', () => {
      siteNav.classList.toggle('active');
    });
  }

  // Initialize
  fetchRooms().then((rooms) => {
    allRooms = rooms;
    renderResults();
  });
})();
