'use strict';

(function () {
  const data = window.WILD_ATLAS_DATA || { animals: [], stories: [], quizQuestions: [] };
  const animals = Array.isArray(data.animals) ? data.animals : [];
  const stories = Array.isArray(data.stories) ? data.stories : [];
  const quizQuestions = Array.isArray(data.quizQuestions) ? data.quizQuestions : [];

  const STATUS_CLASS_MAP = {
    EN: 'status-pill-en',
    VU: 'status-pill-vu',
    LC: 'status-pill-lc'
  };

  const STATUS_PRIORITY = {
    EN: 1,
    VU: 2,
    LC: 3
  };

  const STORAGE_KEYS = {
    theme: 'wildatlas-theme',
    favorites: 'wildatlas-favorites',
    bestRecord: 'wildatlas-quiz-best-record',
    contributions: 'wildatlas-contributions'
  };

  const MAX_COMPARE = 3;

  const state = {
    searchQuery: '',
    selectedClass: 'all',
    selectedHabitat: 'all',
    selectedStatus: 'all',
    sortBy: 'default',
    favoritesOnly: false,
    viewMode: 'grid',
    favorites: [],
    compareIds: [],
    contributions: [],
    spotlightIndex: 0,
    spotlightAutoplay: true,
    autoplayTimer: null,
    quizPool: [],
    quizLimit: 8,
    quizIndex: 0,
    quizScore: 0,
    quizAnswered: false,
    bestRecord: { percent: 0, score: 0, total: 0 },
    activeModalAnimalId: null,
    lastFocusedElement: null,
    toastTimer: null
  };

  const dom = {
    scrollProgress: document.getElementById('scroll-progress'),
    themeToggle: document.getElementById('theme-toggle'),
    menuToggle: document.getElementById('menu-toggle'),
    navMenu: document.getElementById('nav-menu'),
    favoritesNavBtn: document.getElementById('favorites-nav-btn'),
    favoritesCountBadge: document.getElementById('favorites-count-badge'),
    compareNavBtn: document.getElementById('compare-nav-btn'),
    compareCountBadge: document.getElementById('compare-count-badge'),
    speciesCount: document.getElementById('stat-species-count'),
    heroBestScore: document.getElementById('hero-best-score'),
    heroSearchForm: document.getElementById('hero-search-form'),
    heroSearchInput: document.getElementById('hero-search-input'),
    randomSpeciesHeroBtn: document.getElementById('random-species-hero-btn'),
    spotlightImg: document.getElementById('spotlight-img'),
    spotlightBadge: document.getElementById('spotlight-badge'),
    spotlightRegion: document.getElementById('spotlight-region'),
    spotlightTitle: document.getElementById('spotlight-title'),
    spotlightCaption: document.getElementById('spotlight-caption'),
    spotlightDetailBtn: document.getElementById('spotlight-detail-btn'),
    spotlightDots: document.getElementById('spotlight-dots'),
    spotlightCounter: document.getElementById('spotlight-counter'),
    carouselAutoplayBtn: document.getElementById('carousel-autoplay-btn'),
    carouselPrev: document.getElementById('carousel-prev'),
    carouselNext: document.getElementById('carousel-next'),
    searchInput: document.getElementById('search-input'),
    clearSearchBtn: document.getElementById('clear-search'),
    habitatFilter: document.getElementById('habitat-filter'),
    statusFilter: document.getElementById('status-filter'),
    sortSelect: document.getElementById('sort-select'),
    classChips: document.querySelectorAll('#class-filters .filter-chip'),
    favoritesOnlyToggle: document.getElementById('favorites-only-toggle'),
    resultsCount: document.getElementById('results-count'),
    randomSpeciesBtn: document.getElementById('random-species-btn'),
    viewModeToggle: document.getElementById('view-mode-toggle'),
    inlineResetBtn: document.getElementById('inline-reset-btn'),
    animalGrid: document.getElementById('animal-grid'),
    emptyState: document.getElementById('empty-state'),
    resetFiltersBtn: document.getElementById('reset-filters-btn'),
    habitatTriggers: document.querySelectorAll('.habitat-filter-trigger'),
    habitatCounts: document.querySelectorAll('[data-habitat-count]'),
    insightsPanel: document.getElementById('insights-panel'),
    storiesGrid: document.getElementById('stories-grid'),
    compareTray: document.getElementById('compare-tray'),
    compareTrayCount: document.getElementById('compare-tray-count'),
    compareTrayList: document.getElementById('compare-tray-list'),
    openCompareModalBtn: document.getElementById('open-compare-modal-btn'),
    clearCompareBtn: document.getElementById('clear-compare-btn'),
    animalModal: document.getElementById('animal-modal'),
    modalCloseBtn: document.getElementById('modal-close-btn'),
    modalImage: document.getElementById('modal-image'),
    modalPhotoCredit: document.getElementById('modal-photo-credit'),
    modalClassBadge: document.getElementById('modal-class-badge'),
    modalStatusBadge: document.getElementById('modal-status-badge'),
    modalTitle: document.getElementById('modal-title'),
    modalScientific: document.getElementById('modal-scientific'),
    modalSummary: document.getElementById('modal-summary'),
    modalHabitat: document.getElementById('modal-habitat'),
    modalDiet: document.getElementById('modal-diet'),
    modalLifespan: document.getElementById('modal-lifespan'),
    modalSize: document.getElementById('modal-size'),
    modalRegion: document.getElementById('modal-region'),
    modalFactText: document.getElementById('modal-fact-text'),
    modalFavBtn: document.getElementById('modal-fav-btn'),
    modalCompareBtn: document.getElementById('modal-compare-btn'),
    modalCopyBtn: document.getElementById('modal-copy-btn'),
    compareModal: document.getElementById('compare-modal'),
    compareModalClose: document.getElementById('compare-modal-close'),
    compareTableWrap: document.getElementById('compare-table-wrap'),
    storyModal: document.getElementById('story-modal'),
    storyModalClose: document.getElementById('story-modal-close'),
    storyModalImg: document.getElementById('story-modal-img'),
    storyModalTag: document.getElementById('story-modal-tag'),
    storyModalTitle: document.getElementById('story-modal-title'),
    storyModalDate: document.getElementById('story-modal-date'),
    storyModalParagraphs: document.getElementById('story-modal-paragraphs'),
    quizCountSelect: document.getElementById('quiz-count-select'),
    quizProgressText: document.getElementById('quiz-progress-text'),
    quizScoreBadge: document.getElementById('quiz-score-badge'),
    quizProgressFill: document.getElementById('quiz-progress-fill'),
    quizQuestionView: document.getElementById('quiz-question-view'),
    quizQuestion: document.getElementById('quiz-question'),
    quizOptions: document.getElementById('quiz-options'),
    quizFeedback: document.getElementById('quiz-feedback'),
    quizNextBtn: document.getElementById('quiz-next-btn'),
    quizResultView: document.getElementById('quiz-result-view'),
    quizResultTitle: document.getElementById('quiz-result-title'),
    quizResultDesc: document.getElementById('quiz-result-desc'),
    quizRestartBtn: document.getElementById('quiz-restart-btn'),
    contributeForm: document.getElementById('contribute-form'),
    formStatus: document.getElementById('form-status'),
    savedContributionsWrap: document.getElementById('saved-contributions-wrap'),
    savedContributionsList: document.getElementById('saved-contributions-list'),
    newsletterForm: document.getElementById('newsletter-form'),
    newsletterEmail: document.getElementById('newsletter-email'),
    newsletterStatus: document.getElementById('newsletter-status'),
    toast: document.getElementById('toast'),
    backToTopBtn: document.getElementById('back-to-top')
  };

  function safeGetStorage(key, fallback) {
    try {
      const value = window.localStorage.getItem(key);
      return value !== null ? value : fallback;
    } catch (_err) {
      return fallback;
    }
  }

  function safeSetStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (_err) {
      // Bỏ qua nếu môi trường hạn chế localStorage
    }
  }

  function normalizeText(value) {
    return String(value || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toLowerCase()
      .trim();
  }

  function showToast(message) {
    if (!dom.toast) return;
    dom.toast.textContent = message;
    dom.toast.hidden = false;
    if (state.toastTimer) {
      window.clearTimeout(state.toastTimer);
    }
    state.toastTimer = window.setTimeout(() => {
      dom.toast.hidden = true;
    }, 2800);
  }

  function applyTheme(theme) {
    const safeTheme = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', safeTheme);
    if (dom.themeToggle) {
      dom.themeToggle.setAttribute('aria-pressed', String(safeTheme === 'dark'));
    }
    safeSetStorage(STORAGE_KEYS.theme, safeTheme);
  }

  function initPersistedState() {
    const storedTheme = safeGetStorage(STORAGE_KEYS.theme, '');
    if (storedTheme === 'dark' || storedTheme === 'light') {
      applyTheme(storedTheme);
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      applyTheme('dark');
    } else {
      applyTheme('light');
    }

    try {
      const favRaw = safeGetStorage(STORAGE_KEYS.favorites, '[]');
      const parsed = JSON.parse(favRaw);
      if (Array.isArray(parsed)) {
        const validIds = new Set(animals.map((a) => a.id));
        state.favorites = parsed.filter((id) => typeof id === 'string' && validIds.has(id));
      }
    } catch (_err) {
      state.favorites = [];
    }

    try {
      const recRaw = safeGetStorage(STORAGE_KEYS.bestRecord, '');
      if (recRaw) {
        const rec = JSON.parse(recRaw);
        if (rec && Number.isFinite(rec.percent) && Number.isFinite(rec.score) && Number.isFinite(rec.total)) {
          state.bestRecord = rec;
        }
      }
    } catch (_err) {
      state.bestRecord = { percent: 0, score: 0, total: 0 };
    }

    try {
      const contribRaw = safeGetStorage(STORAGE_KEYS.contributions, '[]');
      const parsed = JSON.parse(contribRaw);
      if (Array.isArray(parsed)) {
        state.contributions = parsed
          .filter((item) => item && typeof item.species === 'string' && typeof item.animalClass === 'string')
          .slice(0, 10);
      }
    } catch (_err) {
      state.contributions = [];
    }
  }

  function updateHeaderBadges() {
    if (dom.favoritesCountBadge) {
      dom.favoritesCountBadge.textContent = String(state.favorites.length);
    }
    if (dom.compareCountBadge) {
      dom.compareCountBadge.textContent = String(state.compareIds.length);
    }
    if (dom.heroBestScore) {
      dom.heroBestScore.textContent = state.bestRecord.total > 0
        ? `${state.bestRecord.percent}% (${state.bestRecord.score}/${state.bestRecord.total})`
        : 'Chưa thi';
    }
  }

  function toggleFavorite(animalId) {
    const animal = animals.find((a) => a.id === animalId);
    if (!animal) return;

    const index = state.favorites.indexOf(animalId);
    if (index === -1) {
      state.favorites.push(animalId);
      showToast(`Đã lưu "${animal.name}" vào danh sách yêu thích.`);
    } else {
      state.favorites.splice(index, 1);
      showToast(`Đã bỏ lưu "${animal.name}".`);
    }

    safeSetStorage(STORAGE_KEYS.favorites, JSON.stringify(state.favorites));
    updateHeaderBadges();
    renderAnimals();
    syncModalActionButtons();
  }

  function toggleCompare(animalId) {
    const animal = animals.find((a) => a.id === animalId);
    if (!animal) return;

    const index = state.compareIds.indexOf(animalId);
    if (index !== -1) {
      state.compareIds.splice(index, 1);
      showToast(`Đã gỡ "${animal.name}" khỏi danh sách so sánh.`);
    } else {
      if (state.compareIds.length >= MAX_COMPARE) {
        showToast(`Chỉ so sánh tối đa ${MAX_COMPARE} loài cùng lúc.`);
        return;
      }
      state.compareIds.push(animalId);
      showToast(`Đã thêm "${animal.name}" vào bảng so sánh.`);
    }

    updateHeaderBadges();
    renderCompareTray();
    renderAnimals();
    syncModalActionButtons();
  }

  function renderCompareTray() {
    if (!dom.compareTray || !dom.compareTrayCount || !dom.compareTrayList) return;
    if (state.compareIds.length === 0) {
      dom.compareTray.hidden = true;
      document.body.classList.remove('has-compare-tray');
      dom.compareTrayList.replaceChildren();
      return;
    }

    dom.compareTray.hidden = false;
    document.body.classList.add('has-compare-tray');
    dom.compareTrayCount.textContent = String(state.compareIds.length);
    dom.compareTrayList.replaceChildren();

    state.compareIds.forEach((id) => {
      const animal = animals.find((a) => a.id === id);
      if (!animal) return;

      const chip = document.createElement('span');
      chip.className = 'compare-chip';

      const nameSpan = document.createElement('span');
      nameSpan.textContent = animal.name;

      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.setAttribute('aria-label', `Gỡ ${animal.name} khỏi so sánh`);
      removeBtn.textContent = '×';
      removeBtn.addEventListener('click', () => toggleCompare(animal.id));

      chip.appendChild(nameSpan);
      chip.appendChild(removeBtn);
      dom.compareTrayList.appendChild(chip);
    });
  }

  function getFilteredAndSortedAnimals() {
    const query = normalizeText(state.searchQuery);

    const filtered = animals.filter((animal) => {
      if (state.favoritesOnly && !state.favorites.includes(animal.id)) {
        return false;
      }
      if (state.selectedClass !== 'all' && animal.animalClass !== state.selectedClass) {
        return false;
      }
      if (state.selectedHabitat !== 'all' && animal.habitat !== state.selectedHabitat) {
        return false;
      }
      if (state.selectedStatus !== 'all' && animal.status !== state.selectedStatus) {
        return false;
      }
      if (!query) {
        return true;
      }
      const searchable = normalizeText(
        [animal.name, animal.scientificName, animal.region, animal.habitatLabel, animal.summary].join(' ')
      );
      return searchable.includes(query);
    });

    if (state.sortBy === 'name-asc') {
      filtered.sort((a, b) => a.name.localeCompare(b.name, 'vi'));
    } else if (state.sortBy === 'status-priority') {
      filtered.sort((a, b) => (STATUS_PRIORITY[a.status] || 99) - (STATUS_PRIORITY[b.status] || 99));
    } else if (state.sortBy === 'lifespan-desc') {
      filtered.sort((a, b) => (b.maxLifespan || 0) - (a.maxLifespan || 0));
    }

    return filtered;
  }

  function hasActiveFilter() {
    return (
      state.searchQuery.trim() !== '' ||
      state.selectedClass !== 'all' ||
      state.selectedHabitat !== 'all' ||
      state.selectedStatus !== 'all' ||
      state.sortBy !== 'default' ||
      state.favoritesOnly
    );
  }

  function createAnimalCard(animal) {
    const isFav = state.favorites.includes(animal.id);
    const isComp = state.compareIds.includes(animal.id);

    const card = document.createElement('article');
    card.className = 'animal-card';

    const media = document.createElement('div');
    media.className = 'animal-card-media';

    const img = document.createElement('img');
    img.src = animal.image;
    img.alt = animal.alt;
    img.width = 960;
    img.height = 640;
    img.loading = 'lazy';

    const floatingActions = document.createElement('div');
    floatingActions.className = 'card-floating-actions';

    const favBtn = document.createElement('button');
    favBtn.type = 'button';
    favBtn.className = `card-icon-btn${isFav ? ' is-favorited' : ''}`;
    favBtn.setAttribute('aria-pressed', String(isFav));
    favBtn.setAttribute('aria-label', isFav ? `Bỏ lưu ${animal.name}` : `Lưu ${animal.name} vào yêu thích`);
    favBtn.title = isFav ? 'Bỏ yêu thích' : 'Lưu yêu thích';
    favBtn.textContent = '♥';
    favBtn.addEventListener('click', () => toggleFavorite(animal.id));

    const compareBtn = document.createElement('button');
    compareBtn.type = 'button';
    compareBtn.className = `card-icon-btn${isComp ? ' is-compared' : ''}`;
    compareBtn.setAttribute('aria-pressed', String(isComp));
    compareBtn.setAttribute('aria-label', isComp ? `Gỡ ${animal.name} khỏi so sánh` : `So sánh ${animal.name}`);
    compareBtn.title = isComp ? 'Đang trong bảng so sánh' : 'Thêm vào so sánh';
    compareBtn.textContent = '⇄';
    compareBtn.addEventListener('click', () => toggleCompare(animal.id));

    floatingActions.appendChild(favBtn);
    floatingActions.appendChild(compareBtn);
    media.appendChild(img);
    media.appendChild(floatingActions);

    const body = document.createElement('div');
    body.className = 'animal-card-body';

    const meta = document.createElement('div');
    meta.className = 'animal-card-meta';

    const classBadge = document.createElement('span');
    classBadge.className = 'badge';
    classBadge.textContent = animal.classLabel;

    const statusBadge = document.createElement('span');
    statusBadge.className = `status-pill ${STATUS_CLASS_MAP[animal.status] || 'status-pill-lc'}`;
    statusBadge.textContent = animal.statusLabel;

    meta.appendChild(classBadge);
    meta.appendChild(statusBadge);

    const title = document.createElement('h3');
    title.className = 'animal-card-title';
    title.textContent = animal.name;

    const sci = document.createElement('p');
    sci.className = 'animal-card-sci';
    sci.textContent = animal.scientificName;

    const factMeta = document.createElement('p');
    factMeta.className = 'animal-card-facts';
    factMeta.textContent = `Tuổi thọ: ${animal.lifespan}`;

    const desc = document.createElement('p');
    desc.className = 'animal-card-desc';
    desc.textContent = animal.summary;

    const detailBtn = document.createElement('button');
    detailBtn.type = 'button';
    detailBtn.className = 'btn btn-outline btn-full';
    detailBtn.textContent = 'Xem hồ sơ sinh học';
    detailBtn.addEventListener('click', () => openAnimalModal(animal, detailBtn));

    body.appendChild(meta);
    body.appendChild(title);
    body.appendChild(sci);
    body.appendChild(factMeta);
    body.appendChild(desc);
    body.appendChild(detailBtn);

    card.appendChild(media);
    card.appendChild(body);
    return card;
  }

  function renderAnimals() {
    if (!dom.animalGrid || !dom.resultsCount || !dom.emptyState) return;

    const list = getFilteredAndSortedAnimals();
    dom.animalGrid.replaceChildren();

    if (dom.inlineResetBtn) {
      dom.inlineResetBtn.hidden = !hasActiveFilter();
    }

    if (list.length === 0) {
      dom.resultsCount.textContent = 'Hiển thị 0 loài phù hợp';
      dom.emptyState.hidden = false;
      return;
    }

    dom.emptyState.hidden = true;
    dom.resultsCount.textContent = `Hiển thị ${list.length} / ${animals.length} loài động vật`;

    const fragment = document.createDocumentFragment();
    list.forEach((animal) => {
      fragment.appendChild(createAnimalCard(animal));
    });
    dom.animalGrid.appendChild(fragment);
  }

  function renderSpotlight() {
    const spotlightAnimals = animals.slice(0, 6);
    if (!spotlightAnimals.length || !dom.spotlightImg) return;

    const safeIndex = ((state.spotlightIndex % spotlightAnimals.length) + spotlightAnimals.length) % spotlightAnimals.length;
    state.spotlightIndex = safeIndex;
    const item = spotlightAnimals[safeIndex];

    dom.spotlightImg.src = item.image;
    dom.spotlightImg.alt = item.alt;
    dom.spotlightBadge.textContent = `${item.classLabel} • ${item.statusLabel}`;
    dom.spotlightRegion.textContent = item.region;
    dom.spotlightTitle.textContent = item.name;
    dom.spotlightCaption.textContent = item.summary;
    if (dom.spotlightCounter) {
      dom.spotlightCounter.textContent = `${safeIndex + 1} / ${spotlightAnimals.length}`;
    }

    if (dom.spotlightDots) {
      dom.spotlightDots.replaceChildren();
      spotlightAnimals.forEach((entry, idx) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = `dot-btn${idx === safeIndex ? ' is-active' : ''}`;
        dot.setAttribute('aria-label', `Xem ảnh ${entry.name}`);
        dot.setAttribute('aria-selected', String(idx === safeIndex));
        dot.addEventListener('click', () => {
          state.spotlightIndex = idx;
          renderSpotlight();
        });
        dom.spotlightDots.appendChild(dot);
      });
    }
  }

  function renderHabitatCounts() {
    dom.habitatCounts.forEach((el) => {
      const habitat = el.dataset.habitatCount;
      const count = animals.filter((a) => a.habitat === habitat).length;
      el.textContent = `${count} loài tiêu biểu`;
    });
  }

  function createInsightCard(titleText, rows) {
    const card = document.createElement('article');
    card.className = 'insight-card';

    const title = document.createElement('h3');
    title.textContent = titleText;
    card.appendChild(title);

    const total = Math.max(1, animals.length);
    rows.forEach((row) => {
      const rowEl = document.createElement('div');
      rowEl.className = 'insight-row';

      const line = document.createElement('div');
      line.className = 'insight-label-line';
      const labelSpan = document.createElement('span');
      labelSpan.textContent = row.label;
      const valueSpan = document.createElement('span');
      const pct = Math.round((row.count / total) * 100);
      valueSpan.textContent = `${row.count} loài (${pct}%)`;
      line.appendChild(labelSpan);
      line.appendChild(valueSpan);

      const track = document.createElement('div');
      track.className = 'insight-track';
      const fill = document.createElement('div');
      fill.className = 'insight-fill';
      fill.style.width = `${pct}%`;
      track.appendChild(fill);

      rowEl.appendChild(line);
      rowEl.appendChild(track);
      card.appendChild(rowEl);
    });

    return card;
  }

  function renderInsights() {
    if (!dom.insightsPanel || !animals.length) return;
    dom.insightsPanel.replaceChildren();

    const statusRows = [
      { label: 'Nguy cấp (EN)', count: animals.filter((a) => a.status === 'EN').length },
      { label: 'Sắp nguy cấp (VU)', count: animals.filter((a) => a.status === 'VU').length },
      { label: 'Ít quan tâm (LC)', count: animals.filter((a) => a.status === 'LC').length }
    ];

    const classRows = [
      { label: 'Thú có vú', count: animals.filter((a) => a.animalClass === 'mammal').length },
      { label: 'Sinh vật biển', count: animals.filter((a) => a.animalClass === 'marine').length },
      { label: 'Chim', count: animals.filter((a) => a.animalClass === 'bird').length },
      { label: 'Bò sát', count: animals.filter((a) => a.animalClass === 'reptile').length }
    ];

    dom.insightsPanel.appendChild(createInsightCard('Thống kê theo Sách Đỏ IUCN', statusRows));
    dom.insightsPanel.appendChild(createInsightCard('Phân bố theo Nhóm lớp', classRows));
  }

  function renderContributions() {
    if (!dom.savedContributionsWrap || !dom.savedContributionsList) return;
    dom.savedContributionsList.replaceChildren();

    if (state.contributions.length === 0) {
      dom.savedContributionsWrap.hidden = true;
      return;
    }

    dom.savedContributionsWrap.hidden = false;
    state.contributions.forEach((item, index) => {
      const li = document.createElement('li');
      li.className = 'saved-contribution-item';

      const textSpan = document.createElement('span');
      textSpan.textContent = `${item.species} (${item.animalClass}) — bởi ${item.name}`;

      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'saved-contribution-remove';
      removeBtn.setAttribute('aria-label', `Xóa đề xuất ${item.species}`);
      removeBtn.textContent = '×';
      removeBtn.addEventListener('click', () => {
        state.contributions.splice(index, 1);
        safeSetStorage(STORAGE_KEYS.contributions, JSON.stringify(state.contributions));
        renderContributions();
        showToast(`Đã xóa đề xuất "${item.species}".`);
      });

      li.appendChild(textSpan);
      li.appendChild(removeBtn);
      dom.savedContributionsList.appendChild(li);
    });
  }

  function renderStories() {
    if (!dom.storiesGrid) return;
    dom.storiesGrid.replaceChildren();

    stories.forEach((story) => {
      const card = document.createElement('article');
      card.className = 'story-card';

      const img = document.createElement('img');
      img.src = story.image;
      img.alt = story.alt;
      img.className = 'story-card-img';
      img.width = 960;
      img.height = 640;
      img.loading = 'lazy';

      const body = document.createElement('div');
      body.className = 'story-card-body';

      const meta = document.createElement('div');
      meta.className = 'story-card-meta';
      const tag = document.createElement('span');
      tag.className = 'badge';
      tag.textContent = story.tag;
      const date = document.createElement('span');
      date.textContent = story.date;
      meta.appendChild(tag);
      meta.appendChild(date);

      const title = document.createElement('h3');
      title.textContent = story.title;

      const excerpt = document.createElement('p');
      excerpt.textContent = story.excerpt;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-outline';
      btn.textContent = 'Đọc chuyên đề';
      btn.addEventListener('click', () => openStoryModal(story, btn));

      body.appendChild(meta);
      body.appendChild(title);
      body.appendChild(excerpt);
      body.appendChild(btn);

      card.appendChild(img);
      card.appendChild(body);
      dom.storiesGrid.appendChild(card);
    });
  }

  function syncClassButtons() {
    dom.classChips.forEach((btn) => {
      const isMatch = btn.dataset.class === state.selectedClass;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', String(isMatch));
    });
  }

  function syncFavoritesOnlyBtn() {
    if (!dom.favoritesOnlyToggle) return;
    dom.favoritesOnlyToggle.classList.toggle('is-active', state.favoritesOnly);
    dom.favoritesOnlyToggle.setAttribute('aria-pressed', String(state.favoritesOnly));
  }

  function resetAllFilters() {
    state.searchQuery = '';
    state.selectedClass = 'all';
    state.selectedHabitat = 'all';
    state.selectedStatus = 'all';
    state.sortBy = 'default';
    state.favoritesOnly = false;

    if (dom.searchInput) dom.searchInput.value = '';
    if (dom.heroSearchInput) dom.heroSearchInput.value = '';
    if (dom.clearSearchBtn) dom.clearSearchBtn.hidden = true;
    if (dom.habitatFilter) dom.habitatFilter.value = 'all';
    if (dom.statusFilter) dom.statusFilter.value = 'all';
    if (dom.sortSelect) dom.sortSelect.value = 'default';

    syncClassButtons();
    syncFavoritesOnlyBtn();
    renderAnimals();
  }

  function syncModalActionButtons() {
    if (!state.activeModalAnimalId) return;
    const isFav = state.favorites.includes(state.activeModalAnimalId);
    const isComp = state.compareIds.includes(state.activeModalAnimalId);

    if (dom.modalFavBtn) {
      dom.modalFavBtn.textContent = isFav ? '♥ Đã lưu yêu thích' : '♥ Lưu yêu thích';
    }
    if (dom.modalCompareBtn) {
      dom.modalCompareBtn.textContent = isComp ? '⇄ Gỡ khỏi so sánh' : '⇄ Thêm vào so sánh';
    }
  }

  function openModalElement(modalEl, focusTarget, triggerEl) {
    if (!modalEl) return;
    if (dom.navMenu && dom.menuToggle) {
      dom.navMenu.classList.remove('is-open');
      dom.menuToggle.setAttribute('aria-expanded', 'false');
    }
    state.lastFocusedElement = triggerEl || document.activeElement;
    modalEl.hidden = false;
    document.body.style.overflow = 'hidden';
    if (focusTarget && typeof focusTarget.focus === 'function') {
      focusTarget.focus();
    }
  }

  function openRandomAnimalModal(triggerEl) {
    if (!animals.length) return;
    const pool = animals.length > 1 && state.activeModalAnimalId
      ? animals.filter((a) => a.id !== state.activeModalAnimalId)
      : animals;
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    if (chosen) openAnimalModal(chosen, triggerEl);
  }

  function copyActiveAnimalSummary() {
    if (!state.activeModalAnimalId) return;
    const animal = animals.find((a) => a.id === state.activeModalAnimalId);
    if (!animal) return;

    const text = [
      `${animal.name} (${animal.scientificName})`,
      `Nhóm: ${animal.classLabel} | Bảo tồn: ${animal.statusLabel}`,
      `Môi trường: ${animal.habitatLabel}`,
      `Phân bố: ${animal.region}`,
      `Kích thước: ${animal.size}`,
      `Sự thật thú vị: ${animal.funFact}`
    ].join('\n');

    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(text).then(
        () => showToast(`Đã sao chép hồ sơ "${animal.name}".`),
        () => showToast('Không thể truy cập bảng nhớ tạm trên trình duyệt này.')
      );
      return;
    }

    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      showToast(`Đã sao chép hồ sơ "${animal.name}".`);
    } catch (_err) {
      showToast('Trình duyệt không hỗ trợ sao chép tự động.');
    }
  }

  function startSpotlightAutoplay() {
    stopSpotlightAutoplay();
    if (!state.spotlightAutoplay) return;
    state.autoplayTimer = window.setInterval(() => {
      state.spotlightIndex += 1;
      renderSpotlight();
    }, 5000);
  }

  function stopSpotlightAutoplay() {
    if (state.autoplayTimer) {
      window.clearInterval(state.autoplayTimer);
      state.autoplayTimer = null;
    }
  }

  function closeAllModals() {
    [dom.animalModal, dom.compareModal, dom.storyModal].forEach((m) => {
      if (m) m.hidden = true;
    });
    state.activeModalAnimalId = null;
    document.body.style.overflow = '';
    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === 'function') {
      state.lastFocusedElement.focus();
    }
  }

  function openAnimalModal(animal, triggerEl) {
    if (!dom.animalModal) return;
    state.activeModalAnimalId = animal.id;

    dom.modalImage.src = animal.image;
    dom.modalImage.alt = animal.alt;
    dom.modalPhotoCredit.textContent = animal.photoCredit;
    dom.modalClassBadge.textContent = animal.classLabel;
    dom.modalStatusBadge.className = `status-pill ${STATUS_CLASS_MAP[animal.status] || 'status-pill-lc'}`;
    dom.modalStatusBadge.textContent = animal.statusLabel;
    dom.modalTitle.textContent = animal.name;
    dom.modalScientific.textContent = animal.scientificName;
    dom.modalSummary.textContent = animal.summary;
    dom.modalHabitat.textContent = animal.habitatLabel;
    dom.modalDiet.textContent = animal.diet;
    dom.modalLifespan.textContent = animal.lifespan;
    dom.modalSize.textContent = animal.size;
    dom.modalRegion.textContent = animal.region;
    dom.modalFactText.textContent = animal.funFact;

    syncModalActionButtons();
    openModalElement(dom.animalModal, dom.modalCloseBtn, triggerEl);
  }

  function openCompareModal(triggerEl) {
    if (!dom.compareModal || !dom.compareTableWrap) return;
    const selectedAnimals = state.compareIds
      .map((id) => animals.find((a) => a.id === id))
      .filter(Boolean);

    dom.compareTableWrap.replaceChildren();

    if (selectedAnimals.length === 0) {
      const msg = document.createElement('p');
      msg.textContent = 'Bạn chưa chọn loài nào để so sánh. Hãy bấm biểu tượng ⇄ trên các thẻ động vật.';
      dom.compareTableWrap.appendChild(msg);
      openModalElement(dom.compareModal, dom.compareModalClose, triggerEl);
      return;
    }

    const table = document.createElement('table');
    table.className = 'compare-table';
    const tbody = document.createElement('tbody');

    const rows = [
      {
        label: 'Loài',
        renderCell: (a) => {
          const td = document.createElement('td');
          const img = document.createElement('img');
          img.src = a.image;
          img.alt = a.alt;
          img.className = 'compare-head-img';
          const strong = document.createElement('strong');
          strong.textContent = a.name;
          td.appendChild(img);
          td.appendChild(strong);
          return td;
        }
      },
      { label: 'Tên khoa học', getValue: (a) => a.scientificName },
      { label: 'Nhóm lớp', getValue: (a) => a.classLabel },
      { label: 'Bảo tồn (IUCN)', getValue: (a) => a.statusLabel },
      { label: 'Môi trường sống', getValue: (a) => a.habitatLabel },
      { label: 'Thức ăn', getValue: (a) => a.diet },
      { label: 'Tuổi thọ', getValue: (a) => a.lifespan },
      { label: 'Kích thước / Tốc độ', getValue: (a) => a.size },
      { label: 'Phân bố', getValue: (a) => a.region }
    ];

    rows.forEach((row) => {
      const tr = document.createElement('tr');
      const th = document.createElement('th');
      th.scope = 'row';
      th.textContent = row.label;
      tr.appendChild(th);

      selectedAnimals.forEach((animal) => {
        if (row.renderCell) {
          tr.appendChild(row.renderCell(animal));
        } else {
          const td = document.createElement('td');
          td.textContent = row.getValue(animal);
          tr.appendChild(td);
        }
      });

      tbody.appendChild(tr);
    });

    table.appendChild(tbody);
    dom.compareTableWrap.appendChild(table);
    openModalElement(dom.compareModal, dom.compareModalClose, triggerEl);
  }

  function openStoryModal(story, triggerEl) {
    if (!dom.storyModal) return;
    dom.storyModalImg.src = story.image;
    dom.storyModalImg.alt = story.alt;
    dom.storyModalTag.textContent = story.tag;
    dom.storyModalTitle.textContent = story.title;
    dom.storyModalDate.textContent = story.date;
    dom.storyModalParagraphs.replaceChildren();

    story.paragraphs.forEach((text) => {
      const p = document.createElement('p');
      p.textContent = text;
      dom.storyModalParagraphs.appendChild(p);
    });

    openModalElement(dom.storyModal, dom.storyModalClose, triggerEl);
  }

  function shuffleArray(items) {
    const arr = items.slice();
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const temp = arr[i];
      arr[i] = arr[j];
      arr[j] = temp;
    }
    return arr;
  }

  function buildRandomizedQuizSession(limit) {
    const shuffledQuestions = shuffleArray(quizQuestions);
    const count = Math.min(Math.max(1, limit), shuffledQuestions.length);

    return shuffledQuestions.slice(0, count).map((item) => {
      const indexedOptions = item.options.map((text, idx) => ({
        text,
        isCorrect: idx === item.correctIndex
      }));
      const shuffledOptions = shuffleArray(indexedOptions);
      const newCorrectIndex = shuffledOptions.findIndex((opt) => opt.isCorrect);

      return {
        question: item.question,
        options: shuffledOptions.map((opt) => opt.text),
        correctIndex: newCorrectIndex,
        explanation: item.explanation
      };
    });
  }

  function startNewQuizSession() {
    state.quizPool = buildRandomizedQuizSession(state.quizLimit);
    state.quizIndex = 0;
    state.quizScore = 0;
    state.quizAnswered = false;
    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    if (!state.quizPool.length || !dom.quizQuestionView || !dom.quizResultView) return;

    const total = state.quizPool.length;
    if (state.quizIndex >= total) {
      dom.quizQuestionView.hidden = true;
      dom.quizResultView.hidden = false;
      dom.quizProgressText.textContent = `Hoàn thành ${total} / ${total} câu`;
      dom.quizProgressFill.style.width = '100%';
      const percent = Math.round((state.quizScore / total) * 100);
      dom.quizResultTitle.textContent = `Bạn đạt ${state.quizScore} / ${total} điểm (${percent}%)`;

      const isBetterRecord =
        percent > state.bestRecord.percent ||
        (percent === state.bestRecord.percent && state.quizScore > state.bestRecord.score);

      if (isBetterRecord) {
        state.bestRecord = { percent, score: state.quizScore, total };
        safeSetStorage(STORAGE_KEYS.bestRecord, JSON.stringify(state.bestRecord));
        updateHeaderBadges();
        dom.quizResultDesc.textContent = 'Kỷ lục mới! Bấm Làm lại để thử sức với bộ câu hỏi ngẫu nhiên khác.';
      } else if (percent >= 70) {
        dom.quizResultDesc.textContent = 'Rất tốt! Bạn am hiểu sâu sắc về thế giới động vật hoang dã.';
      } else {
        dom.quizResultDesc.textContent = 'Hãy khám phá thêm hồ sơ các loài ở trên rồi bấm Làm lại với bộ câu hỏi mới nhé.';
      }
      return;
    }

    const current = state.quizPool[state.quizIndex];
    state.quizAnswered = false;

    dom.quizQuestionView.hidden = false;
    dom.quizResultView.hidden = true;
    dom.quizProgressText.textContent = `Câu ${state.quizIndex + 1} / ${total}`;
    dom.quizScoreBadge.textContent = `Điểm: ${state.quizScore}`;
    dom.quizProgressFill.style.width = `${((state.quizIndex + 1) / total) * 100}%`;
    dom.quizQuestion.textContent = current.question;
    dom.quizFeedback.hidden = true;
    dom.quizFeedback.textContent = '';
    dom.quizNextBtn.hidden = true;

    dom.quizOptions.replaceChildren();
    current.options.forEach((optionText, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-option-btn';
      btn.textContent = optionText;
      btn.addEventListener('click', () => handleQuizAnswer(idx));
      dom.quizOptions.appendChild(btn);
    });
  }

  function handleQuizAnswer(selectedIndex) {
    if (state.quizAnswered) return;
    state.quizAnswered = true;

    const current = state.quizPool[state.quizIndex];
    const buttons = dom.quizOptions.querySelectorAll('.quiz-option-btn');
    const isCorrect = selectedIndex === current.correctIndex;

    if (isCorrect) {
      state.quizScore += 1;
      dom.quizScoreBadge.textContent = `Điểm: ${state.quizScore}`;
    }

    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === current.correctIndex) {
        btn.classList.add('is-correct');
      } else if (idx === selectedIndex && !isCorrect) {
        btn.classList.add('is-wrong');
      }
    });

    dom.quizFeedback.textContent = `${isCorrect ? 'Chính xác! ' : 'Chưa đúng. '}${current.explanation}`;
    dom.quizFeedback.hidden = false;
    dom.quizNextBtn.textContent =
      state.quizIndex + 1 >= state.quizPool.length ? 'Xem kết quả' : 'Câu tiếp theo';
    dom.quizNextBtn.hidden = false;
  }

  function setFieldError(inputEl, errorEl, message) {
    if (!inputEl || !errorEl) return;
    if (message) {
      inputEl.classList.add('is-invalid');
      inputEl.setAttribute('aria-invalid', 'true');
      errorEl.textContent = message;
    } else {
      inputEl.classList.remove('is-invalid');
      inputEl.removeAttribute('aria-invalid');
      errorEl.textContent = '';
    }
  }

  function validateContributeForm() {
    const nameInput = document.getElementById('contributor-name');
    const emailInput = document.getElementById('contributor-email');
    const speciesInput = document.getElementById('species-name');
    const classInput = document.getElementById('species-class');
    const notesInput = document.getElementById('species-notes');

    const nameVal = nameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const speciesVal = speciesInput.value.trim();
    const classVal = classInput.value.trim();
    const notesVal = notesInput.value.trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    let isValid = true;

    if (nameVal.length < 2) {
      setFieldError(nameInput, document.getElementById('error-name'), 'Vui lòng nhập họ tên tối thiểu 2 ký tự.');
      isValid = false;
    } else {
      setFieldError(nameInput, document.getElementById('error-name'), '');
    }

    if (!emailRegex.test(emailVal)) {
      setFieldError(emailInput, document.getElementById('error-email'), 'Vui lòng nhập địa chỉ email hợp lệ.');
      isValid = false;
    } else {
      setFieldError(emailInput, document.getElementById('error-email'), '');
    }

    if (speciesVal.length < 2) {
      setFieldError(speciesInput, document.getElementById('error-species'), 'Vui lòng nhập tên loài muốn đề xuất.');
      isValid = false;
    } else {
      setFieldError(speciesInput, document.getElementById('error-species'), '');
    }

    if (!classVal) {
      setFieldError(classInput, document.getElementById('error-class'), 'Vui lòng chọn nhóm phân loại.');
      isValid = false;
    } else {
      setFieldError(classInput, document.getElementById('error-class'), '');
    }

    if (notesVal.length < 15) {
      setFieldError(notesInput, document.getElementById('error-notes'), 'Vui lòng mô tả ít nhất 15 ký tự.');
      isValid = false;
    } else {
      setFieldError(notesInput, document.getElementById('error-notes'), '');
    }

    return {
      isValid,
      payload: {
        name: nameVal,
        species: speciesVal,
        animalClass: classVal
      }
    };
  }

  function bindEvents() {
    if (dom.themeToggle) {
      dom.themeToggle.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        applyTheme(current === 'dark' ? 'light' : 'dark');
      });
    }

    if (dom.menuToggle && dom.navMenu) {
      dom.menuToggle.addEventListener('click', () => {
        const isOpen = dom.navMenu.classList.toggle('is-open');
        dom.menuToggle.setAttribute('aria-expanded', String(isOpen));
      });

      dom.navMenu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          dom.navMenu.classList.remove('is-open');
          dom.menuToggle.setAttribute('aria-expanded', 'false');
        });
      });
    }

    if (dom.favoritesNavBtn) {
      dom.favoritesNavBtn.addEventListener('click', () => {
        state.favoritesOnly = !state.favoritesOnly;
        syncFavoritesOnlyBtn();
        renderAnimals();
        const explorer = document.getElementById('explorer');
        if (explorer) explorer.scrollIntoView({ behavior: 'smooth' });
      });
    }

    if (dom.compareNavBtn) {
      dom.compareNavBtn.addEventListener('click', () => openCompareModal(dom.compareNavBtn));
    }

    if (dom.heroSearchForm && dom.heroSearchInput) {
      dom.heroSearchForm.addEventListener('submit', (event) => {
        event.preventDefault();
        state.searchQuery = dom.heroSearchInput.value.trim();
        if (dom.searchInput) dom.searchInput.value = state.searchQuery;
        if (dom.clearSearchBtn) dom.clearSearchBtn.hidden = state.searchQuery.length === 0;
        renderAnimals();
        const explorer = document.getElementById('explorer');
        if (explorer) explorer.scrollIntoView({ behavior: 'smooth' });
      });
    }

    if (dom.randomSpeciesHeroBtn) {
      dom.randomSpeciesHeroBtn.addEventListener('click', () => openRandomAnimalModal(dom.randomSpeciesHeroBtn));
    }

    if (dom.randomSpeciesBtn) {
      dom.randomSpeciesBtn.addEventListener('click', () => openRandomAnimalModal(dom.randomSpeciesBtn));
    }

    if (dom.viewModeToggle && dom.animalGrid) {
      dom.viewModeToggle.addEventListener('click', () => {
        state.viewMode = state.viewMode === 'grid' ? 'list' : 'grid';
        const isList = state.viewMode === 'list';
        dom.animalGrid.classList.toggle('is-list-view', isList);
        dom.viewModeToggle.setAttribute('aria-pressed', String(isList));
        dom.viewModeToggle.textContent = isList ? '▦ Dạng lưới' : '☰ Dạng danh sách';
      });
    }

    if (dom.carouselAutoplayBtn) {
      dom.carouselAutoplayBtn.addEventListener('click', () => {
        state.spotlightAutoplay = !state.spotlightAutoplay;
        dom.carouselAutoplayBtn.setAttribute('aria-pressed', String(state.spotlightAutoplay));
        dom.carouselAutoplayBtn.textContent = state.spotlightAutoplay ? '❚❚' : '▶';
        dom.carouselAutoplayBtn.setAttribute(
          'aria-label',
          state.spotlightAutoplay ? 'Tạm dừng trình chiếu tự động' : 'Phát trình chiếu tự động'
        );
        if (state.spotlightAutoplay) {
          startSpotlightAutoplay();
          showToast('Đã bật tự động chuyển ảnh.');
        } else {
          stopSpotlightAutoplay();
          showToast('Đã tạm dừng tự động chuyển ảnh.');
        }
      });
    }

    if (dom.carouselPrev) {
      dom.carouselPrev.addEventListener('click', () => {
        state.spotlightIndex -= 1;
        renderSpotlight();
        startSpotlightAutoplay();
      });
    }

    if (dom.carouselNext) {
      dom.carouselNext.addEventListener('click', () => {
        state.spotlightIndex += 1;
        renderSpotlight();
        startSpotlightAutoplay();
      });
    }

    if (dom.spotlightDetailBtn) {
      dom.spotlightDetailBtn.addEventListener('click', () => {
        const spotlightAnimals = animals.slice(0, 6);
        const item = spotlightAnimals[state.spotlightIndex];
        if (item) openAnimalModal(item, dom.spotlightDetailBtn);
      });
    }

    if (dom.searchInput) {
      dom.searchInput.addEventListener('input', (event) => {
        state.searchQuery = event.target.value;
        if (dom.clearSearchBtn) {
          dom.clearSearchBtn.hidden = state.searchQuery.trim().length === 0;
        }
        renderAnimals();
      });
    }

    if (dom.clearSearchBtn && dom.searchInput) {
      dom.clearSearchBtn.addEventListener('click', () => {
        state.searchQuery = '';
        dom.searchInput.value = '';
        dom.clearSearchBtn.hidden = true;
        dom.searchInput.focus();
        renderAnimals();
      });
    }

    if (dom.habitatFilter) {
      dom.habitatFilter.addEventListener('change', (event) => {
        state.selectedHabitat = event.target.value;
        renderAnimals();
      });
    }

    if (dom.statusFilter) {
      dom.statusFilter.addEventListener('change', (event) => {
        state.selectedStatus = event.target.value;
        renderAnimals();
      });
    }

    if (dom.sortSelect) {
      dom.sortSelect.addEventListener('change', (event) => {
        state.sortBy = event.target.value;
        renderAnimals();
      });
    }

    dom.classChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        state.selectedClass = chip.dataset.class || 'all';
        syncClassButtons();
        renderAnimals();
      });
    });

    if (dom.favoritesOnlyToggle) {
      dom.favoritesOnlyToggle.addEventListener('click', () => {
        state.favoritesOnly = !state.favoritesOnly;
        syncFavoritesOnlyBtn();
        renderAnimals();
      });
    }

    if (dom.resetFiltersBtn) dom.resetFiltersBtn.addEventListener('click', resetAllFilters);
    if (dom.inlineResetBtn) dom.inlineResetBtn.addEventListener('click', resetAllFilters);

    dom.habitatTriggers.forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const habitat = trigger.dataset.habitat || 'all';
        state.selectedHabitat = habitat;
        if (dom.habitatFilter) dom.habitatFilter.value = habitat;
        renderAnimals();
        const explorerSection = document.getElementById('explorer');
        if (explorerSection) explorerSection.scrollIntoView({ behavior: 'smooth' });
      });
    });

    if (dom.openCompareModalBtn) {
      dom.openCompareModalBtn.addEventListener('click', () => openCompareModal(dom.openCompareModalBtn));
    }

    if (dom.clearCompareBtn) {
      dom.clearCompareBtn.addEventListener('click', () => {
        state.compareIds = [];
        updateHeaderBadges();
        renderCompareTray();
        renderAnimals();
        syncModalActionButtons();
        showToast('Đã xóa danh sách so sánh.');
      });
    }

    if (dom.modalFavBtn) {
      dom.modalFavBtn.addEventListener('click', () => {
        if (state.activeModalAnimalId) toggleFavorite(state.activeModalAnimalId);
      });
    }

    if (dom.modalCompareBtn) {
      dom.modalCompareBtn.addEventListener('click', () => {
        if (state.activeModalAnimalId) toggleCompare(state.activeModalAnimalId);
      });
    }

    if (dom.modalCopyBtn) {
      dom.modalCopyBtn.addEventListener('click', copyActiveAnimalSummary);
    }

    [dom.modalCloseBtn, dom.compareModalClose, dom.storyModalClose].forEach((btn) => {
      if (btn) btn.addEventListener('click', closeAllModals);
    });

    [dom.animalModal, dom.compareModal, dom.storyModal].forEach((backdrop) => {
      if (backdrop) {
        backdrop.addEventListener('click', (event) => {
          if (event.target === backdrop) closeAllModals();
        });
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeAllModals();
      }
    });

    if (dom.quizCountSelect) {
      dom.quizCountSelect.addEventListener('change', (event) => {
        const val = Number.parseInt(event.target.value, 10);
        state.quizLimit = Number.isFinite(val) && val > 0 ? val : 8;
        startNewQuizSession();
        showToast(`Đã tạo lượt mới gồm ${state.quizPool.length} câu hỏi ngẫu nhiên.`);
      });
    }

    if (dom.quizNextBtn) {
      dom.quizNextBtn.addEventListener('click', () => {
        state.quizIndex += 1;
        renderQuizQuestion();
      });
    }

    if (dom.quizRestartBtn) {
      dom.quizRestartBtn.addEventListener('click', () => {
        startNewQuizSession();
        showToast('Đã xáo trộn bộ câu hỏi và đáp án mới!');
      });
    }

    if (dom.contributeForm && dom.formStatus) {
      dom.contributeForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const result = validateContributeForm();
        dom.formStatus.hidden = false;

        if (!result.isValid) {
          dom.formStatus.className = 'form-status is-error';
          dom.formStatus.textContent = 'Vui lòng kiểm tra lại các thông tin được đánh dấu đỏ ở trên.';
          return;
        }

        state.contributions.unshift({
          name: result.payload.name,
          species: result.payload.species,
          animalClass: result.payload.animalClass
        });
        state.contributions = state.contributions.slice(0, 10);
        safeSetStorage(STORAGE_KEYS.contributions, JSON.stringify(state.contributions));
        renderContributions();

        dom.formStatus.className = 'form-status is-success';
        dom.formStatus.textContent = `Cảm ơn ${result.payload.name}! Đề xuất loài "${result.payload.species}" (${result.payload.animalClass}) đã được lưu.`;
        showToast(`Đã gửi đề xuất loài "${result.payload.species}" thành công.`);
        dom.contributeForm.reset();
      });
    }

    if (dom.newsletterForm && dom.newsletterEmail && dom.newsletterStatus) {
      dom.newsletterForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const email = dom.newsletterEmail.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

        if (!emailRegex.test(email)) {
          dom.newsletterStatus.className = 'newsletter-status is-error';
          dom.newsletterStatus.textContent = 'Vui lòng nhập email hợp lệ.';
          return;
        }

        dom.newsletterStatus.className = 'newsletter-status is-success';
        dom.newsletterStatus.textContent = `Đã đăng ký nhận bản tin cho ${email}.`;
        showToast('Đăng ký bản tin thành công!');
        dom.newsletterForm.reset();
      });
    }

    window.addEventListener('scroll', () => {
      if (dom.backToTopBtn) {
        dom.backToTopBtn.hidden = window.scrollY < 420;
      }
      if (dom.scrollProgress) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
        dom.scrollProgress.style.width = `${pct}%`;
      }
    });

    if (dom.backToTopBtn) {
      dom.backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  function init() {
    initPersistedState();
    if (dom.speciesCount) {
      dom.speciesCount.textContent = `${animals.length} loài`;
    }
    updateHeaderBadges();
    renderSpotlight();
    renderHabitatCounts();
    renderInsights();
    renderStories();
    renderContributions();
    renderCompareTray();
    bindEvents();
    renderAnimals();
    startNewQuizSession();
    startSpotlightAutoplay();
  }

  init();
})();
