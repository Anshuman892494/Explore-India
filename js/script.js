/* Explore India - main JS */

(function () {
  'use strict';

  const FALLBACK_IMAGE = 'assets/images/placeholder-india.svg';

  const REGION_META = {
    'North India': {
      color: '#0E4D3A',
      description: 'Snow-capped Himalayan valleys, Mughal masterpieces, royal pink cities, and sacred river ghats.'
    },
    'South India': {
      color: '#1D6F8A',
      description: 'Emerald backwaters, misty coffee hills, Vijayanagara ruins, coastal temples, and sunlit promenades.'
    },
    'East India': {
      color: '#C46210',
      description: 'Tea-scented Himalayan slopes, tidal mangrove forests, monumental sun chariots, and coral islands.'
    },
    'West India': {
      color: '#A64B2A',
      description: 'Golden Thar forts, salt deserts, palm-lined beaches, Sahyadri cliffs, and ancient rock-cut caves.'
    },
    'Central India': {
      color: '#6B6B2F',
      description: 'Carved heritage temples, serene Buddhist stupas, wild sal forests, and thunderous plateau waterfalls.'
    },
    'Northeast India': {
      color: '#2F7D57',
      description: 'Living root bridges, floating lakes, high-altitude monasteries, lush rice valleys, and rhino wetlands.'
    }
  };

  const REGIONS_ORDER = Object.keys(REGION_META);

  const CATEGORIES_ORDER = [
    'All Places',
    'Historical Places',
    'Beaches',
    'Hill Stations',
    'Mountains',
    'Religious Places',
    'Wildlife & Nature',
    'Lakes & Waterfalls',
    'Cultural Destinations'
  ];

  // Current filter and modal state
  const state = {
    searchQuery: '',
    region: 'All Regions',
    category: 'All Places',
    stateFilter: null, // Used by Popular cards / "Show in Main Explorer"
    statesTab: 'all', // 'all' | 'state' | 'ut'
    selectedExplorerState: null, // Highlighted chip inside Indian States Explorer
    galleryCategory: 'All',
    activeGalleryItems: [],
    lightboxIndex: -1,
    lastFocusedElement: null
  };

  // DOM elements
  const els = {
    header: document.getElementById('site-header'),
    navToggle: document.getElementById('nav-toggle'),
    navMenu: document.getElementById('nav-menu'),
    navLinks: Array.from(document.querySelectorAll('.nav-link')),
    heroSection: document.getElementById('home'),
    heroSlides: document.getElementById('hero-slides'),
    heroBgImage: document.getElementById('hero-bg-image'),
    heroDots: document.getElementById('hero-dots'),
    heroSlideLabel: document.getElementById('hero-slide-label'),
    heroPrevBtn: document.getElementById('hero-prev-btn'),
    heroNextBtn: document.getElementById('hero-next-btn'),
    aboutImg1: document.getElementById('about-img-1'),
    aboutImg2: document.getElementById('about-img-2'),
    heroSearchForm: document.getElementById('hero-search-form'),
    heroSearchInput: document.getElementById('hero-search-input'),
    popularGrid: document.getElementById('popular-grid'),
    explorerSearch: document.getElementById('explorer-search'),
    searchClearBtn: document.getElementById('search-clear-btn'),
    resultCount: document.getElementById('result-count'),
    stateFilterChip: document.getElementById('state-filter-chip'),
    stateFilterLabel: document.getElementById('state-filter-label'),
    clearStateFilterBtn: document.getElementById('clear-state-filter'),
    resetAllBtn: document.getElementById('reset-all-filters'),
    regionTabs: document.getElementById('region-tabs'),
    categoryPills: document.getElementById('category-pills'),
    destinationsOutput: document.getElementById('destinations-output'),
    statesTabButtons: Array.from(document.querySelectorAll('[data-states-tab]')),
    statesGrid: document.getElementById('states-grid'),
    statesResultsPanel: document.getElementById('states-results-panel'),
    experiencesGrid: document.getElementById('experiences-grid'),
    galleryFilters: document.getElementById('gallery-filters'),
    galleryGrid: document.getElementById('gallery-grid'),
    infoGrid: document.getElementById('info-grid'),
    footerCategoryLinks: document.getElementById('footer-category-links'),
    backToTop: document.getElementById('back-to-top'),
    toast: document.getElementById('toast'),
    // Modal
    modal: document.getElementById('destination-modal'),
    modalDialog: document.getElementById('modal-dialog'),
    modalImage: document.getElementById('modal-image'),
    modalBadges: document.getElementById('modal-badges'),
    modalTitle: document.getElementById('modal-title'),
    modalLocation: document.getElementById('modal-location'),
    modalQuickGrid: document.getElementById('modal-quick-grid'),
    modalDescription: document.getElementById('modal-description'),
    modalSignificance: document.getElementById('modal-significance'),
    modalAttractions: document.getElementById('modal-attractions'),
    modalFood: document.getElementById('modal-food'),
    modalFacts: document.getElementById('modal-facts'),
    modalMapsLink: document.getElementById('modal-maps-link'),
    modalCloseBtn: document.getElementById('modal-close-btn'),
    modalDoneBtn: document.getElementById('modal-done-btn'),
    // Lightbox
    lightbox: document.getElementById('gallery-lightbox'),
    lightboxCounter: document.getElementById('lightbox-counter'),
    lightboxImg: document.getElementById('lightbox-img'),
    lightboxMeta: document.getElementById('lightbox-meta'),
    lightboxTitle: document.getElementById('lightbox-title'),
    lightboxDesc: document.getElementById('lightbox-desc'),
    lightboxCloseBtn: document.getElementById('lightbox-close-btn'),
    lightboxPrevBtn: document.getElementById('lightbox-prev-btn'),
    lightboxNextBtn: document.getElementById('lightbox-next-btn')
  };

  // Helper functions
  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function debounce(fn, delay) {
    let timer = null;
    return function (...args) {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => fn.apply(this, args), delay);
    };
  }

  function attachImageFallback(root = document) {
    const imgs = root.querySelectorAll ? root.querySelectorAll('img') : [root];
    imgs.forEach((img) => {
      if (img.dataset.fallbackBound === '1') return;
      img.dataset.fallbackBound = '1';
      img.addEventListener('error', function handleImgError() {
        const originalSrc = img.getAttribute('src') || '';
        if (!originalSrc || originalSrc.includes(FALLBACK_IMAGE)) return;
        // Retry once if the image host rate-limits the first load
        if (img.dataset.retryAttempted !== '1' && /^https?:\/\//i.test(originalSrc)) {
          img.dataset.retryAttempted = '1';
          const delay = 1400 + Math.floor(Math.random() * 1600);
          window.setTimeout(() => {
            if (img.dataset.fallbackApplied === '1') return;
            if ((img.getAttribute('src') || '') === originalSrc) {
              img.src = originalSrc;
            }
          }, delay);
          return;
        }
        if (img.dataset.fallbackApplied === '1') return;
        img.dataset.fallbackApplied = '1';
        img.src = FALLBACK_IMAGE;
      });
    });
  }

  function showToast(message) {
    if (!els.toast) return;
    els.toast.textContent = message;
    els.toast.classList.add('is-visible');
    window.clearTimeout(showToast._timer);
    showToast._timer = window.setTimeout(() => {
      els.toast.classList.remove('is-visible');
    }, 2800);
  }

  function getPinSvg() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>';
  }

  function getArrowSvg() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>';
  }

  function scrollToSection(id) {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function updateBodyScrollLock() {
    const locked = els.modal.classList.contains('is-open') || els.lightbox.classList.contains('is-open');
    document.body.classList.toggle('no-scroll', locked);
  }

  function getDestinationsByState(stateName) {
    return DESTINATIONS.filter((d) => d.state.toLowerCase() === stateName.toLowerCase());
  }

  function getInfoIconSvg(iconKey) {
    const icons = {
      sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>',
      compass: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon></svg>',
      heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>',
      bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>',
      leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"></path><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path></svg>',
      camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path><circle cx="12" cy="13" r="4"></circle></svg>'
    };
    return icons[iconKey] || icons.compass;
  }

  // Filter logic
  function getFilteredDestinations() {
    const query = state.searchQuery.trim().toLowerCase();

    return DESTINATIONS.filter((dest) => {
      if (state.region !== 'All Regions' && dest.region !== state.region) {
        return false;
      }

      if (state.category !== 'All Places') {
        const matchesCat =
          dest.category === state.category ||
          (Array.isArray(dest.categories) && dest.categories.includes(state.category));
        if (!matchesCat) return false;
      }

      if (state.stateFilter && dest.state.toLowerCase() !== state.stateFilter.toLowerCase()) {
        return false;
      }

      if (query) {
        const haystack = [
          dest.name,
          dest.city,
          dest.state,
          dest.region,
          dest.category,
          ...(dest.categories || []),
          dest.shortDescription
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }

      return true;
    });
  }

  // Destination card HTML
  function createDestinationCardHtml(dest) {
    return `
      <article class="dest-card" data-dest-id="${escapeHtml(dest.id)}" tabindex="0" role="button" aria-label="View details for ${escapeHtml(dest.name)}, ${escapeHtml(dest.state)}">
        <div class="dest-card__media">
          <img
            class="dest-card__img"
            src="${escapeHtml(dest.image)}"
            alt="${escapeHtml(dest.imageAlt)}"
            loading="lazy"
            decoding="async"
            referrerpolicy="no-referrer"
          >
        </div>
        <div class="dest-card__body">
          <div class="dest-card__meta-row">
            <span class="dest-card__state">${escapeHtml(dest.state)}</span>
            <span class="dest-card__cat-label">${escapeHtml(dest.category)}</span>
          </div>
          <h3 class="dest-card__title">${escapeHtml(dest.name)}</h3>
          <p class="dest-card__desc">${escapeHtml(dest.shortDescription)}</p>
          <div class="dest-card__footer">
            <span class="dest-card__btn">View Details ${getArrowSvg()}</span>
          </div>
        </div>
      </article>
    `;
  }

  // Render sections
  function hydrateSiteMedia() {
    if (typeof SITE_MEDIA === 'undefined') return;
    if (els.heroBgImage && SITE_MEDIA.hero) {
      els.heroBgImage.src = SITE_MEDIA.hero.url;
      els.heroBgImage.alt = SITE_MEDIA.hero.alt;
    }
    if (els.aboutImg1 && SITE_MEDIA.about1) {
      els.aboutImg1.src = SITE_MEDIA.about1.url;
      els.aboutImg1.alt = SITE_MEDIA.about1.alt;
    }
    if (els.aboutImg2 && SITE_MEDIA.about2) {
      els.aboutImg2.src = SITE_MEDIA.about2.url;
      els.aboutImg2.alt = SITE_MEDIA.about2.alt;
    }
    attachImageFallback(document.body);
  }

  // Hero image slideshow
  function initHeroSlideshow() {
    if (!els.heroSlides || typeof SITE_MEDIA === 'undefined') return;

    const featuredIds = ['taj-mahal', 'dal-lake', 'munnar', 'alleppey', 'goa-beaches', 'rishikesh'];
    const slidesData = [
      {
        url: SITE_MEDIA.hero.url,
        alt: SITE_MEDIA.hero.alt,
        label: 'Pangong Tso, Ladakh'
      }
    ];

    featuredIds.forEach((id) => {
      const d = DESTINATIONS.find((item) => item.id === id);
      if (d && d.image) {
        slidesData.push({
          url: d.image,
          alt: d.imageAlt,
          label: `${d.name}, ${d.state}`
        });
      }
    });

    if (slidesData.length < 2) return;

    // Reuse the first hero img and append the rest
    const slideImgs = [els.heroBgImage];
    slidesData.slice(1).forEach((slide) => {
      const img = document.createElement('img');
      img.className = 'hero__slide';
      img.src = slide.url;
      img.alt = slide.alt;
      img.decoding = 'async';
      img.setAttribute('referrerpolicy', 'no-referrer');
      els.heroSlides.appendChild(img);
      slideImgs.push(img);
    });
    attachImageFallback(els.heroSlides);

    // Dots
    els.heroDots.innerHTML = slidesData
      .map(
        (slide, idx) =>
          `<button type="button" class="hero__dot${idx === 0 ? ' is-active' : ''}" data-hero-dot="${idx}" aria-label="Show slide ${idx + 1}: ${escapeHtml(slide.label)}" aria-pressed="${idx === 0}"></button>`
      )
      .join('');

    const dotBtns = Array.from(els.heroDots.querySelectorAll('.hero__dot'));
    let currentIndex = 0;
    let timerId = null;
    const INTERVAL_MS = 5000;
    const prefersReducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function goToSlide(nextIndex) {
      const total = slidesData.length;
      currentIndex = (nextIndex + total) % total;
      slideImgs.forEach((img, idx) => {
        img.classList.toggle('is-active', idx === currentIndex);
      });
      dotBtns.forEach((dot, idx) => {
        const active = idx === currentIndex;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-pressed', String(active));
      });
      if (els.heroSlideLabel) {
        els.heroSlideLabel.textContent = slidesData[currentIndex].label;
      }
    }

    function stopAuto() {
      if (timerId !== null) {
        window.clearInterval(timerId);
        timerId = null;
      }
    }

    function startAuto() {
      if (prefersReducedMotion) return;
      stopAuto();
      timerId = window.setInterval(() => {
        if (!document.hidden && !document.body.classList.contains('no-scroll')) {
          goToSlide(currentIndex + 1);
        }
      }, INTERVAL_MS);
    }

    if (els.heroPrevBtn) {
      els.heroPrevBtn.addEventListener('click', () => {
        goToSlide(currentIndex - 1);
        startAuto();
      });
    }

    if (els.heroNextBtn) {
      els.heroNextBtn.addEventListener('click', () => {
        goToSlide(currentIndex + 1);
        startAuto();
      });
    }

    els.heroDots.addEventListener('click', (e) => {
      const dot = e.target.closest('[data-hero-dot]');
      if (!dot) return;
      goToSlide(Number(dot.dataset.heroDot));
      startAuto();
    });

    // Pause on hover
    if (els.heroSection) {
      els.heroSection.addEventListener('mouseenter', stopAuto);
      els.heroSection.addEventListener('mouseleave', startAuto);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopAuto();
      else startAuto();
    });

    goToSlide(0);
    startAuto();
  }

  function renderPopularDestinations() {
    const html = POPULAR_HIGHLIGHTS.map((item) => {
      const count = getDestinationsByState(item.targetState).length;
      const countLabel = count > 0 ? `${count} ${count === 1 ? 'place' : 'places'}` : 'Explore';
      return `
        <button type="button" class="popular-card" data-popular-state="${escapeHtml(item.targetState)}" aria-label="Explore destinations in ${escapeHtml(item.name)}">
          <div class="popular-card__media">
            <img class="popular-card__img" src="${escapeHtml(item.image)}" alt="${escapeHtml(item.imageAlt)}" loading="lazy" decoding="async" referrerpolicy="no-referrer">
          </div>
          <div class="popular-card__body">
            <span class="popular-card__meta">${escapeHtml(item.region)} &middot; ${countLabel}</span>
            <h3 class="popular-card__title">${escapeHtml(item.name)}</h3>
            <p class="popular-card__desc">${escapeHtml(item.tagline)}</p>
          </div>
        </button>
      `;
    }).join('');

    els.popularGrid.innerHTML = html;
    attachImageFallback(els.popularGrid);
  }

  function renderRegionTabs() {
    const tabs = ['All Regions', ...REGIONS_ORDER];
    els.regionTabs.innerHTML = tabs
      .map((region) => {
        const count =
          region === 'All Regions'
            ? DESTINATIONS.length
            : DESTINATIONS.filter((d) => d.region === region).length;
        const activeClass = state.region === region ? ' is-active' : '';
        const label = region === 'All Regions' ? 'All' : region.replace(' India', '');
        return `
          <button
            type="button"
            class="region-tab${activeClass}"
            data-region="${escapeHtml(region)}"
            role="tab"
            aria-selected="${state.region === region}"
          >
            ${escapeHtml(label)}<span class="region-tab__count">${count}</span>
          </button>
        `;
      })
      .join('');
  }

  function renderCategoryPills() {
    els.categoryPills.innerHTML = CATEGORIES_ORDER.map((category) => {
      const activeClass = state.category === category ? ' is-active' : '';
      return `
        <button
          type="button"
          class="category-pill${activeClass}"
          data-category="${escapeHtml(category)}"
          aria-pressed="${state.category === category}"
        >
          ${escapeHtml(category)}
        </button>
      `;
    }).join('');
  }

  function renderFooterCategories() {
    els.footerCategoryLinks.innerHTML = CATEGORIES_ORDER.filter((c) => c !== 'All Places')
      .map(
        (category) => `
        <li>
          <button type="button" data-footer-category="${escapeHtml(category)}">${escapeHtml(category)}</button>
        </li>`
      )
      .join('');
  }

  function renderDestinations() {
    const filtered = getFilteredDestinations();
    const hasActiveFilter =
      state.searchQuery.trim() !== '' ||
      state.region !== 'All Regions' ||
      state.category !== 'All Places' ||
      Boolean(state.stateFilter);

    // Update count and active state chip
    els.resultCount.innerHTML = `Showing <strong>${filtered.length}</strong> of ${DESTINATIONS.length} destinations`;
    els.searchClearBtn.hidden = state.searchQuery.trim() === '';

    if (state.stateFilter) {
      els.stateFilterChip.hidden = false;
      els.stateFilterLabel.textContent = `State: ${state.stateFilter}`;
    } else {
      els.stateFilterChip.hidden = true;
    }

    if (filtered.length === 0) {
      els.destinationsOutput.innerHTML = `
        <div class="empty-state">
          <div class="empty-state__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </div>
          <h3 class="empty-state__title">No matching destinations found</h3>
          <p class="empty-state__desc">
            Try searching for another city, state, or category such as <strong>Kerala</strong>, <strong>Mountains</strong>, <strong>Taj Mahal</strong>, or <strong>Beaches</strong>.
          </p>
          <button type="button" class="btn btn--primary" data-action="reset-all">Reset All Filters</button>
        </div>
      `;
      return;
    }

    // Group by region when no filter is active
    if (!hasActiveFilter) {
      const groupedHtml = REGIONS_ORDER.map((region) => {
        const items = filtered.filter((d) => d.region === region);
        if (items.length === 0) return '';
        const meta = REGION_META[region];
        return `
          <div class="region-group">
            <div class="region-group__header">
              <div>
                <h3 class="region-group__title">${escapeHtml(region)}</h3>
                <p class="region-group__desc">${escapeHtml(meta.description)}</p>
              </div>
              <span class="region-group__count">${items.length} ${items.length === 1 ? 'place' : 'places'}</span>
            </div>
            <div class="destinations-grid">
              ${items.map(createDestinationCardHtml).join('')}
            </div>
          </div>
        `;
      }).join('');

      els.destinationsOutput.innerHTML = `<div class="regions-stack">${groupedHtml}</div>`;
    } else {
      els.destinationsOutput.innerHTML = `
        <div class="destinations-grid">
          ${filtered.map(createDestinationCardHtml).join('')}
        </div>
      `;
    }

    attachImageFallback(els.destinationsOutput);
  }

  function renderStatesExplorer() {
    const list = STATES_AND_UTS.filter((entry) => {
      if (state.statesTab === 'all') return true;
      return entry.type === state.statesTab;
    });

    // Default to Rajasthan on first load
    if (!state.selectedExplorerState) {
      state.selectedExplorerState = 'Rajasthan';
    }

    els.statesTabButtons.forEach((btn) => {
      const active = btn.dataset.statesTab === state.statesTab;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    els.statesGrid.innerHTML = list
      .map((entry) => {
        const count = getDestinationsByState(entry.name).length;
        const meta = REGION_META[entry.region] || { color: '#0E4D3A' };
        const isActive = state.selectedExplorerState === entry.name;
        const emptyClass = count === 0 ? ' state-chip--empty' : '';
        return `
          <button
            type="button"
            class="state-chip${emptyClass}${isActive ? ' is-active' : ''}"
            data-state-name="${escapeHtml(entry.name)}"
            aria-pressed="${isActive}"
            title="${escapeHtml(entry.name)} (${escapeHtml(entry.region)}) — ${count} featured"
          >
            <span class="state-chip__name">${escapeHtml(entry.name)}</span>
            <span class="state-chip__count">${count}</span>
          </button>
        `;
      })
      .join('');

    renderStateExplorerResults();
  }

  function renderStateExplorerResults() {
    const selectedName = state.selectedExplorerState;
    const entry = STATES_AND_UTS.find((s) => s.name === selectedName);
    if (!entry) {
      els.statesResultsPanel.innerHTML = '';
      return;
    }

    const matches = getDestinationsByState(entry.name);
    const typeLabel = entry.type === 'ut' ? 'Union Territory' : 'State';

    if (matches.length === 0) {
      els.statesResultsPanel.innerHTML = `
        <div class="states-results-panel__head">
          <div>
            <h3 class="states-results-panel__title">${escapeHtml(entry.name)}</h3>
            <p class="states-results-panel__meta">${typeLabel} &middot; ${escapeHtml(entry.region)}</p>
          </div>
        </div>
        <div class="states-empty-note">
          <p>
            Our initial 50-destination showcase doesn't have a standalone card for <strong>${escapeHtml(entry.name)}</strong> yet. Explore nearby highlights across <strong>${escapeHtml(entry.region)}</strong> to plan your route!
          </p>
          <button type="button" class="btn btn--primary btn--sm" data-browse-region="${escapeHtml(entry.region)}">
            Browse ${escapeHtml(entry.region)} ${getArrowSvg()}
          </button>
        </div>
      `;
      return;
    }

    els.statesResultsPanel.innerHTML = `
      <div class="states-results-panel__head">
        <div>
          <h3 class="states-results-panel__title">${escapeHtml(entry.name)}</h3>
          <p class="states-results-panel__meta">${typeLabel} &middot; ${escapeHtml(entry.region)} &middot; ${matches.length} featured ${matches.length === 1 ? 'destination' : 'destinations'}</p>
        </div>
        <button type="button" class="btn btn--outline btn--sm" data-open-state-in-explorer="${escapeHtml(entry.name)}">
          View in Explorer ${getArrowSvg()}
        </button>
      </div>
      <div class="destinations-grid">
        ${matches.map(createDestinationCardHtml).join('')}
      </div>
    `;

    attachImageFallback(els.statesResultsPanel);
  }

  function renderExperiences() {
    els.experiencesGrid.innerHTML = TRAVEL_EXPERIENCES.map(
      (exp) => `
      <button type="button" class="exp-card" data-exp-category="${escapeHtml(exp.filterCategory)}" aria-label="Explore ${escapeHtml(exp.title)} destinations">
        <div class="exp-card__media">
          <img class="exp-card__img" src="${escapeHtml(exp.image)}" alt="${escapeHtml(exp.imageAlt)}" loading="lazy" decoding="async" referrerpolicy="no-referrer">
        </div>
        <div class="exp-card__body">
          <h3 class="exp-card__title">${escapeHtml(exp.title)}</h3>
          <p class="exp-card__desc">${escapeHtml(exp.description)}</p>
          <span class="exp-card__link">View ${escapeHtml(exp.filterCategory)} &rarr;</span>
        </div>
      </button>
    `
    ).join('');

    attachImageFallback(els.experiencesGrid);
  }

  function renderGallery() {
    const categories = ['All', ...new Set(GALLERY_ITEMS.map((item) => item.category))];
    els.galleryFilters.innerHTML = categories
      .map(
        (cat) => `
        <button
          type="button"
          class="category-pill${state.galleryCategory === cat ? ' is-active' : ''}"
          data-gallery-cat="${escapeHtml(cat)}"
          aria-pressed="${state.galleryCategory === cat}"
        >
          ${escapeHtml(cat)}
        </button>
      `
      )
      .join('');

    state.activeGalleryItems =
      state.galleryCategory === 'All'
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.category === state.galleryCategory);

    els.galleryGrid.innerHTML = state.activeGalleryItems
      .map(
        (item, idx) => `
          <button
            type="button"
            class="gallery-item"
            data-gallery-index="${idx}"
            aria-label="Open photo: ${escapeHtml(item.title)}, ${escapeHtml(item.location)}"
          >
            <div class="gallery-item__media">
              <img class="gallery-item__img" src="${escapeHtml(item.image)}" alt="${escapeHtml(item.alt)}" loading="lazy" decoding="async" referrerpolicy="no-referrer">
            </div>
            <div class="gallery-item__caption">
              <span class="gallery-item__title">${escapeHtml(item.title)}</span>
              <span class="gallery-item__loc">${escapeHtml(item.location)}</span>
            </div>
          </button>
        `
      )
      .join('');

    attachImageFallback(els.galleryGrid);
  }

  function renderTravelInfo() {
    els.infoGrid.innerHTML = TRAVEL_INFO.map((card) => {
      const iconClass = card.accent ? 'info-card__icon info-card__icon--accent' : 'info-card__icon';
      let contentHtml = '';

      if (card.seasons) {
        contentHtml = `
          <div class="season-pills">
            ${card.seasons
              .map(
                (s) => `
                <div class="season-row">
                  <div class="season-row__head">${escapeHtml(s.name)} <span>${escapeHtml(s.months)}</span></div>
                  <p>${escapeHtml(s.note)}</p>
                </div>
              `
              )
              .join('')}
          </div>
        `;
      } else {
        contentHtml = `
          <ul class="info-card__list">
            ${card.tips.map((tip) => `<li>${escapeHtml(tip)}</li>`).join('')}
          </ul>
        `;
      }

      return `
        <article class="info-card">
          <div class="${iconClass}">${getInfoIconSvg(card.icon)}</div>
          <h3 class="info-card__title">${escapeHtml(card.title)}</h3>
          ${contentHtml}
        </article>
      `;
    }).join('');
  }

  // Filter helpers
  function setSearchQuery(value, syncHero = true) {
    state.searchQuery = value;
    if (els.explorerSearch.value !== value) {
      els.explorerSearch.value = value;
    }
    if (syncHero && els.heroSearchInput.value !== value) {
      els.heroSearchInput.value = value;
    }
    renderDestinations();
  }

  function applyStateFilter(stateName, shouldScroll = true) {
    state.searchQuery = '';
    state.region = 'All Regions';
    state.category = 'All Places';
    state.stateFilter = stateName;
    els.heroSearchInput.value = '';
    els.explorerSearch.value = '';
    renderRegionTabs();
    renderCategoryPills();
    renderDestinations();
    if (shouldScroll) scrollToSection('destinations');
  }

  function applyCategoryFilter(category, shouldScroll = true) {
    state.searchQuery = '';
    state.region = 'All Regions';
    state.stateFilter = null;
    state.category = category;
    els.heroSearchInput.value = '';
    els.explorerSearch.value = '';
    renderRegionTabs();
    renderCategoryPills();
    renderDestinations();
    if (shouldScroll) scrollToSection('destinations');
  }

  function applyRegionFilter(region, shouldScroll = true) {
    state.searchQuery = '';
    state.stateFilter = null;
    state.category = 'All Places';
    state.region = region;
    els.heroSearchInput.value = '';
    els.explorerSearch.value = '';
    renderRegionTabs();
    renderCategoryPills();
    renderDestinations();
    if (shouldScroll) scrollToSection('destinations');
  }

  function resetAllFilters() {
    state.searchQuery = '';
    state.region = 'All Regions';
    state.category = 'All Places';
    state.stateFilter = null;
    els.heroSearchInput.value = '';
    els.explorerSearch.value = '';
    renderRegionTabs();
    renderCategoryPills();
    renderDestinations();
  }

  // Details popup
  function openDestinationModal(destId, triggerEl) {
    const dest = DESTINATIONS.find((d) => d.id === destId);
    if (!dest) return;

    state.lastFocusedElement = triggerEl || document.activeElement;

    els.modalImage.dataset.fallbackApplied = '0';
    els.modalImage.dataset.retryAttempted = '0';
    els.modalImage.src = dest.image;
    els.modalImage.alt = dest.imageAlt;

    const allBadges = [dest.category, ...(dest.categories || []).filter((c) => c !== dest.category)];
    els.modalBadges.innerHTML = allBadges
      .slice(0, 3)
      .map(
        (badge, idx) =>
          `<span class="modal__badge${idx > 0 ? ' modal__badge--subtle' : ''}">${escapeHtml(badge)}</span>`
      )
      .join('');

    els.modalTitle.textContent = dest.name;
    els.modalLocation.innerHTML = `${getPinSvg()}${escapeHtml(dest.city)}, ${escapeHtml(dest.state)} &middot; ${escapeHtml(dest.region)}`;

    els.modalQuickGrid.innerHTML = `
      <div class="modal__stat">
        <div class="modal__stat-label">Best Time to Visit</div>
        <div class="modal__stat-value">${escapeHtml(dest.bestTime)}</div>
      </div>
      <div class="modal__stat">
        <div class="modal__stat-label">State / Territory</div>
        <div class="modal__stat-value">${escapeHtml(dest.state)}</div>
      </div>
      <div class="modal__stat">
        <div class="modal__stat-label">Region</div>
        <div class="modal__stat-value">${escapeHtml(dest.region)}</div>
      </div>
    `;

    els.modalDescription.textContent = dest.description;
    els.modalSignificance.textContent = dest.significance;

    els.modalAttractions.innerHTML = dest.attractions
      .map((item) => `<span class="info-chip">${escapeHtml(item)}</span>`)
      .join('');

    els.modalFood.innerHTML = dest.localFood
      .map((food) => `<span class="info-chip info-chip--food">${escapeHtml(food)}</span>`)
      .join('');

    els.modalFacts.innerHTML = dest.facts.map((fact) => `<li>${escapeHtml(fact)}</li>`).join('');

    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(dest.mapsQuery)}`;
    els.modalMapsLink.href = mapsUrl;

    els.modal.classList.add('is-open');
    els.modal.setAttribute('aria-hidden', 'false');
    els.modalDialog.scrollTop = 0;
    updateBodyScrollLock();
    els.modalCloseBtn.focus();
  }

  function closeDestinationModal() {
    if (!els.modal.classList.contains('is-open')) return;
    els.modal.classList.remove('is-open');
    els.modal.setAttribute('aria-hidden', 'true');
    updateBodyScrollLock();
    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === 'function') {
      state.lastFocusedElement.focus();
    }
  }

  // Gallery lightbox
  function updateLightboxContent() {
    const items = state.activeGalleryItems;
    if (!items.length || state.lightboxIndex < 0) return;
    const item = items[state.lightboxIndex];
    els.lightboxImg.dataset.fallbackApplied = '0';
    els.lightboxImg.dataset.retryAttempted = '0';
    els.lightboxImg.src = item.image;
    els.lightboxImg.alt = item.alt;
    els.lightboxCounter.textContent = `${state.lightboxIndex + 1} / ${items.length}`;
    els.lightboxMeta.textContent = `${item.category} · ${item.location}`;
    els.lightboxTitle.textContent = item.title;
    els.lightboxDesc.textContent = item.caption;
  }

  function openLightbox(index, triggerEl) {
    if (!state.activeGalleryItems.length) return;
    state.lastFocusedElement = triggerEl || document.activeElement;
    state.lightboxIndex = index;
    updateLightboxContent();
    els.lightbox.classList.add('is-open');
    els.lightbox.setAttribute('aria-hidden', 'false');
    updateBodyScrollLock();
    els.lightboxCloseBtn.focus();
  }

  function closeLightbox() {
    if (!els.lightbox.classList.contains('is-open')) return;
    els.lightbox.classList.remove('is-open');
    els.lightbox.setAttribute('aria-hidden', 'true');
    state.lightboxIndex = -1;
    updateBodyScrollLock();
    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === 'function') {
      state.lastFocusedElement.focus();
    }
  }

  function stepLightbox(delta) {
    const total = state.activeGalleryItems.length;
    if (!total) return;
    state.lightboxIndex = (state.lightboxIndex + delta + total) % total;
    updateLightboxContent();
  }

  // Navbar scroll and active link
  function closeMobileNav() {
    els.header.classList.remove('is-menu-open');
    els.navToggle.setAttribute('aria-expanded', 'false');
  }

  function handleScrollUi() {
    const y = window.scrollY;
    els.header.classList.toggle('is-scrolled', y > 40);
    els.backToTop.classList.toggle('is-visible', y > 520);
  }

  function setupActiveNavObserver() {
    const sectionIds = els.navLinks.map((link) => link.getAttribute('href').slice(1));
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          els.navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
          });
        });
      },
      { rootMargin: '-32% 0px -56% 0px', threshold: 0.01 }
    );

    sections.forEach((section) => observer.observe(section));
  }

  // Event listeners
  function bindEvents() {
    // Scroll state
    window.addEventListener('scroll', handleScrollUi, { passive: true });
    handleScrollUi();

    // Mobile menu toggle
    els.navToggle.addEventListener('click', () => {
      const open = els.header.classList.toggle('is-menu-open');
      els.navToggle.setAttribute('aria-expanded', String(open));
    });

    els.navLinks.forEach((link) => {
      link.addEventListener('click', closeMobileNav);
    });

    // Back-to-top
    els.backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Hero search submit
    els.heroSearchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      state.region = 'All Regions';
      state.category = 'All Places';
      state.stateFilter = null;
      renderRegionTabs();
      renderCategoryPills();
      setSearchQuery(els.heroSearchInput.value, false);
      scrollToSection('destinations');
    });

    // Explorer search
    const debouncedExplorerSearch = debounce((value) => {
      setSearchQuery(value, true);
    }, 140);

    els.explorerSearch.addEventListener('input', (e) => {
      debouncedExplorerSearch(e.target.value);
    });

    els.searchClearBtn.addEventListener('click', () => {
      setSearchQuery('', true);
      els.explorerSearch.focus();
    });

    els.clearStateFilterBtn.addEventListener('click', () => {
      state.stateFilter = null;
      renderDestinations();
    });

    els.resetAllBtn.addEventListener('click', resetAllFilters);

    // Region tabs
    els.regionTabs.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-region]');
      if (!btn) return;
      state.region = btn.dataset.region;
      renderRegionTabs();
      renderDestinations();
    });

    // Category pills
    els.categoryPills.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-category]');
      if (!btn) return;
      state.category = btn.dataset.category;
      renderCategoryPills();
      renderDestinations();
    });

    // Popular highlights
    els.popularGrid.addEventListener('click', (e) => {
      const card = e.target.closest('[data-popular-state]');
      if (!card) return;
      applyStateFilter(card.dataset.popularState, true);
    });

    // Experiences cards
    els.experiencesGrid.addEventListener('click', (e) => {
      const card = e.target.closest('[data-exp-category]');
      if (!card) return;
      applyCategoryFilter(card.dataset.expCategory, true);
    });

    // Footer category shortcuts
    els.footerCategoryLinks.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-footer-category]');
      if (!btn) return;
      applyCategoryFilter(btn.dataset.footerCategory, true);
    });

    // States Explorer tabs
    els.statesTabButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.statesTab = btn.dataset.statesTab;
        renderStatesExplorer();
      });
    });

    // States Explorer chips
    els.statesGrid.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-state-name]');
      if (!chip) return;
      state.selectedExplorerState = chip.dataset.stateName;
      renderStatesExplorer();
    });

    // States Explorer inline results actions
    els.statesResultsPanel.addEventListener('click', (e) => {
      const regionBtn = e.target.closest('[data-browse-region]');
      if (regionBtn) {
        applyRegionFilter(regionBtn.dataset.browseRegion, true);
        return;
      }
      const openStateBtn = e.target.closest('[data-open-state-in-explorer]');
      if (openStateBtn) {
        applyStateFilter(openStateBtn.dataset.openStateInExplorer, true);
        return;
      }
      const card = e.target.closest('[data-dest-id]');
      if (card) {
        openDestinationModal(card.dataset.destId, card);
      }
    });

    // Main Destinations grid click / empty reset
    els.destinationsOutput.addEventListener('click', (e) => {
      const resetBtn = e.target.closest('[data-action="reset-all"]');
      if (resetBtn) {
        resetAllFilters();
        return;
      }
      const card = e.target.closest('[data-dest-id]');
      if (card) {
        openDestinationModal(card.dataset.destId, card);
      }
    });

    // Keyboard open for cards
    document.addEventListener('keydown', (e) => {
      const target = e.target;
      if ((e.key === 'Enter' || e.key === ' ') && target.matches && target.matches('.dest-card[data-dest-id]')) {
        e.preventDefault();
        openDestinationModal(target.dataset.destId, target);
      }
    });

    // Gallery filters & lightbox trigger
    els.galleryFilters.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-gallery-cat]');
      if (!btn) return;
      state.galleryCategory = btn.dataset.galleryCat;
      renderGallery();
    });

    els.galleryGrid.addEventListener('click', (e) => {
      const item = e.target.closest('[data-gallery-index]');
      if (!item) return;
      openLightbox(Number(item.dataset.galleryIndex), item);
    });

    // Modal controls
    els.modalCloseBtn.addEventListener('click', closeDestinationModal);
    els.modalDoneBtn.addEventListener('click', closeDestinationModal);
    els.modal.addEventListener('click', (e) => {
      if (e.target === els.modal) closeDestinationModal();
    });

    // Lightbox controls
    els.lightboxCloseBtn.addEventListener('click', closeLightbox);
    els.lightboxPrevBtn.addEventListener('click', () => stepLightbox(-1));
    els.lightboxNextBtn.addEventListener('click', () => stepLightbox(1));
    els.lightbox.addEventListener('click', (e) => {
      if (e.target === els.lightbox) closeLightbox();
    });

    // Swipe support on mobile
    let touchStartX = 0;
    els.lightbox.addEventListener(
      'touchstart',
      (e) => {
        touchStartX = e.changedTouches[0].screenX;
      },
      { passive: true }
    );
    els.lightbox.addEventListener(
      'touchend',
      (e) => {
        const diff = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(diff) > 50) {
          stepLightbox(diff < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (els.lightbox.classList.contains('is-open')) {
          closeLightbox();
        } else if (els.modal.classList.contains('is-open')) {
          closeDestinationModal();
        } else if (els.header.classList.contains('is-menu-open')) {
          closeMobileNav();
        }
      } else if (els.lightbox.classList.contains('is-open')) {
        if (e.key === 'ArrowRight') stepLightbox(1);
        if (e.key === 'ArrowLeft') stepLightbox(-1);
      }
    });

    // Social placeholder notice
    document.querySelectorAll('[data-social]').forEach((btn) => {
      btn.addEventListener('click', () => {
        showToast(`${btn.dataset.social} link placeholder — static frontend demo.`);
      });
    });

    // Fallback for modal & lightbox images
    attachImageFallback(els.modalImage);
    attachImageFallback(els.lightboxImg);
  }

  // Start app
  function init() {
    hydrateSiteMedia();
    initHeroSlideshow();
    renderPopularDestinations();
    renderRegionTabs();
    renderCategoryPills();
    renderDestinations();
    renderStatesExplorer();
    renderExperiences();
    renderGallery();
    renderTravelInfo();
    renderFooterCategories();
    bindEvents();
    setupActiveNavObserver();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
