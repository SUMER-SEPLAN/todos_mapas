/**
 * ============================================================================
 * PORTAL PROJETOS DIGITAIS SUMER — CONTROLADOR PRINCIPAL
 * Estúdio de Mapas & BI, Tela Cheia com troca de projeto, Copiar Link,
 * Compartilhamento, Painel de Status, Panorama Energético, Notícias e Vídeos.
 * ============================================================================
 */
(function () {
  'use strict';

  const DATA = window.SUMER_DATA;
  if (!DATA) return;

  const TYPE_LABELS = {
    mapa: 'Mapa Interativo',
    powerbi: 'Painel Power BI',
    portal: 'Portal / Sistema'
  };

  const state = {
    studioMode: 'mapa', // Inicia em MAPAS INTERATIVOS (visibilidade máxima)
    studioCategory: 'Todos',
    studioSearch: '',
    activeProjectId: DATA.projects[0].id,
    isFullscreen: false,
    trackerStatus: 'todos',
    trackerType: 'todos',
    trackerSearch: '',
    newsCategory: 'todas',
    shareTarget: null
  };

  // Referências DOM
  const els = {
    modeTabs: document.querySelectorAll('.mode-tab'),
    studioCats: document.getElementById('studio-cats'),
    studioSearchInput: document.getElementById('studio-search-input'),
    railHeading: document.getElementById('rail-heading-label'),
    railCount: document.getElementById('rail-count-label'),
    railList: document.getElementById('studio-rail-list'),
    stepperCounter: document.getElementById('stepper-counter'),
    btnPrev: document.getElementById('btn-prev-project'),
    btnNext: document.getElementById('btn-next-project'),

    viewport: document.getElementById('studio-viewport'),
    vpCode: document.getElementById('vp-code'),
    vpType: document.getElementById('vp-type'),
    vpStatusPill: document.getElementById('vp-status-pill'),
    vpTitle: document.getElementById('vp-title'),
    vpDesc: document.getElementById('vp-description'),
    vpScope: document.getElementById('vp-scope'),
    vpTech: document.getElementById('vp-tech'),
    vpResponsible: document.getElementById('vp-responsible'),
    vpUpdated: document.getElementById('vp-updated'),

    iframe: document.getElementById('studio-iframe'),
    loader: document.getElementById('viewport-loader'),
    loaderText: document.getElementById('viewport-loader-text'),
    externalBox: document.getElementById('viewport-external'),
    extCode: document.getElementById('ext-code'),
    extTitle: document.getElementById('ext-title'),
    extDesc: document.getElementById('ext-desc'),
    extOpenBtn: document.getElementById('ext-open-btn'),
    extCopyBtn: document.getElementById('ext-copy-btn'),

    btnCopy: document.getElementById('btn-copy-link'),
    btnCopyLabel: document.getElementById('btn-copy-label'),
    btnShare: document.getElementById('btn-share-project'),
    btnRepo: document.getElementById('btn-repo-link'),
    btnOpenOrig: document.getElementById('btn-open-original'),
    btnFullscreen: document.getElementById('btn-fullscreen'),
    btnFsLabel: document.getElementById('btn-fs-label'),
    iconFsExpand: document.getElementById('icon-fs-expand'),
    iconFsCompress: document.getElementById('icon-fs-compress'),
    btnQuickFullscreen: document.getElementById('btn-quick-fullscreen'),

    btnFsPrev: document.getElementById('btn-fs-prev'),
    btnFsNext: document.getElementById('btn-fs-next'),
    fsSelect: document.getElementById('fs-project-select'),

    mapsGallery: document.getElementById('maps-gallery'),
    bentoGrid: document.getElementById('bento-bi-grid'),
    statusSummary: document.getElementById('status-summary-grid'),
    trackerTypeFilters: document.getElementById('tracker-type-filters'),
    trackerSearch: document.getElementById('tracker-search-input'),
    trackerTbody: document.getElementById('tracker-tbody'),
    trackerShowing: document.getElementById('tracker-showing-count'),

    energyCards: document.getElementById('energy-cards'),
    pillarsGrid: document.getElementById('pillars-grid'),
    teamUnitsGrid: document.getElementById('team-units-grid'),
    newsFilters: document.getElementById('news-filters'),
    newsLead: document.getElementById('news-lead-container'),
    newsGrid: document.getElementById('news-grid'),
    videosGrid: document.getElementById('videos-grid'),

    shareModal: document.getElementById('share-modal'),
    shareModalTitle: document.getElementById('share-modal-title'),
    shareOrigInput: document.getElementById('share-original-url'),
    sharePortalInput: document.getElementById('share-portal-url'),
    shareCopyOrig: document.getElementById('share-copy-original'),
    shareCopyPortal: document.getElementById('share-copy-portal'),
    shareWhatsapp: document.getElementById('share-whatsapp'),
    shareLinkedin: document.getElementById('share-linkedin'),
    shareNative: document.getElementById('share-native'),

    videoModal: document.getElementById('video-modal'),
    videoModalTitle: document.getElementById('video-modal-title'),
    videoModalIframe: document.getElementById('video-modal-iframe'),

    toast: document.getElementById('toast'),
    toastMsg: document.getElementById('toast-message'),
    mobileNavBtn: document.getElementById('btn-mobile-nav'),
    subnavLinks: document.getElementById('subnav-links')
  };

  let loaderTimer = null;
  let toastTimer = null;

  // ---------------------------------------------------------------------------
  // Utilitários
  // ---------------------------------------------------------------------------
  function getStatusMeta(statusKey) {
    return DATA.statusMeta[statusKey] || DATA.statusMeta.em_andamento;
  }

  function renderStatusPill(statusKey, theme = 'dark', extraClass = '', useShort = false) {
    const m = getStatusMeta(statusKey);
    const style =
      theme === 'dark'
        ? `background:${m.bgDark};border-color:${m.borderDark};color:${m.color};`
        : `background:${m.bgLight};border-color:${m.color}44;color:${m.textLight};`;
    const text = useShort ? m.shortLabel : m.label;
    return `<span class="status-pill ${extraClass}" style="${style}"><span class="status-pill__dot" style="background:${m.color};"></span>${text}</span>`;
  }

  function showToast(message) {
    if (!els.toast || !els.toastMsg) return;
    els.toastMsg.textContent = message;
    els.toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.classList.remove('is-visible');
    }, 2800);
  }

  async function copyToClipboard(text, successMsg = 'Link copiado para a área de transferência!') {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      showToast(successMsg);
      return true;
    } catch {
      showToast('Não foi possível copiar automaticamente. Copie pelo campo de compartilhamento.');
      return false;
    }
  }

  function getPortalDeepLink(projectId) {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('projeto', projectId);
      url.hash = 'estudio-mapas';
      return url.toString();
    } catch {
      return `#estudio-mapas`;
    }
  }

  function getProjectById(id) {
    return DATA.projects.find((p) => p.id === id) || DATA.projects[0];
  }

  // ---------------------------------------------------------------------------
  // Filtragem do Estúdio
  // ---------------------------------------------------------------------------
  function getModeProjects(mode = state.studioMode) {
    if (mode === 'todos') return DATA.projects;
    return DATA.projects.filter((p) => p.type === mode);
  }

  function getFilteredStudioProjects() {
    const q = state.studioSearch.trim().toLowerCase();
    return getModeProjects().filter((p) => {
      const catOk = state.studioCategory === 'Todos' || p.category === state.studioCategory;
      const searchOk =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q) ||
        getStatusMeta(p.status).label.toLowerCase().includes(q);
      return catOk && searchOk;
    });
  }

  function updateCounters() {
    const counts = {
      mapa: DATA.projects.filter((p) => p.type === 'mapa').length,
      powerbi: DATA.projects.filter((p) => p.type === 'powerbi').length,
      portal: DATA.projects.filter((p) => p.type === 'portal').length,
      todos: DATA.projects.length
    };
    const mapSet = {
      'count-mode-mapa': counts.mapa,
      'count-mode-powerbi': counts.powerbi,
      'count-mode-portal': counts.portal,
      'count-mode-todos': counts.todos,
      'nav-maps-count': counts.mapa,
      'hero-total-projects': counts.todos
    };
    Object.entries(mapSet).forEach(([id, val]) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    });
  }

  // ---------------------------------------------------------------------------
  // Renderização das Categorias e Rail do Estúdio
  // ---------------------------------------------------------------------------
  function renderStudioCategories() {
    const modeItems = getModeProjects();
    const cats = ['Todos', ...Array.from(new Set(modeItems.map((p) => p.category)))];
    if (!cats.includes(state.studioCategory)) {
      state.studioCategory = 'Todos';
    }

    els.studioCats.innerHTML = cats
      .map((cat) => {
        const count =
          cat === 'Todos' ? modeItems.length : modeItems.filter((p) => p.category === cat).length;
        const active = state.studioCategory === cat ? 'is-active' : '';
        return `<button type="button" class="cat-pill ${active}" data-cat="${cat}">${cat} (${count})</button>`;
      })
      .join('');

    els.studioCats.querySelectorAll('.cat-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.studioCategory = btn.dataset.cat;
        renderStudioCategories();
        renderStudioRail(true);
      });
    });
  }

  function renderStudioRail(autoSelectFirstIfMissing = false) {
    const list = getFilteredStudioProjects();
    const modeLabelMap = {
      mapa: 'MAPAS INTERATIVOS',
      powerbi: 'PAINÉIS POWER BI',
      portal: 'PORTAIS & SISTEMAS',
      todos: 'TODOS OS PROJETOS'
    };

    els.railHeading.textContent = modeLabelMap[state.studioMode] || 'PROJETOS';
    els.railCount.textContent = `${list.length} ${list.length === 1 ? 'item' : 'itens'}`;

    if (list.length === 0) {
      els.railList.innerHTML =
        '<div style="padding:24px 16px;font-size:0.84rem;color:#9fb0c7;text-align:center;">Nenhum projeto encontrado para esse filtro.</div>';
      els.stepperCounter.textContent = '00 / 00';
      return;
    }

    const activeInList = list.some((p) => p.id === state.activeProjectId);
    if (!activeInList && autoSelectFirstIfMissing) {
      selectProject(list[0].id, { scroll: false });
      return;
    }

    els.railList.innerHTML = list
      .map((p) => {
        const active = p.id === state.activeProjectId ? 'is-active' : '';
        return `
          <button type="button" class="rail-item ${active}" data-project-id="${p.id}">
            <div class="rail-item__thumb">
              <img src="${p.thumb}" alt="${p.shortTitle}" loading="lazy">
            </div>
            <div class="rail-item__body">
              <div class="rail-item__meta">
                <span class="rail-item__code">${p.code}</span>
                ${renderStatusPill(p.status, 'dark', '', true)}
              </div>
              <span class="rail-item__title">${p.title}</span>
              <div class="rail-item__bottom">
                <span class="rail-item__cat">${p.category} · ${TYPE_LABELS[p.type]}</span>
              </div>
            </div>
          </button>
        `;
      })
      .join('');

    // Atualiza select de tela cheia
    els.fsSelect.innerHTML = list
      .map(
        (p) =>
          `<option value="${p.id}" ${p.id === state.activeProjectId ? 'selected' : ''}>${p.code} · ${p.title}</option>`
      )
      .join('');

    // Atualiza contador 01 / 12
    const idx = list.findIndex((p) => p.id === state.activeProjectId);
    const displayIdx = idx >= 0 ? String(idx + 1).padStart(2, '0') : '--';
    const displayTotal = String(list.length).padStart(2, '0');
    els.stepperCounter.textContent = `${displayIdx} / ${displayTotal}`;

    els.railList.querySelectorAll('.rail-item').forEach((btn) => {
      btn.addEventListener('click', () => selectProject(btn.dataset.projectId, { scroll: false }));
    });
  }

  // ---------------------------------------------------------------------------
  // Selecionar & Carregar Projeto no Estúdio
  // ---------------------------------------------------------------------------
  function selectProject(projectId, options = {}) {
    const project = getProjectById(projectId);
    if (!project) return;

    state.activeProjectId = project.id;

    // Se pediu para trocar de modo automaticamente (ex: clique vindo da tabela ou bento)
    if (options.switchMode && state.studioMode !== 'todos' && state.studioMode !== project.type) {
      state.studioMode = project.type;
      state.studioCategory = 'Todos';
      state.studioSearch = '';
      if (els.studioSearchInput) els.studioSearchInput.value = '';
      syncModeTabsUI();
      renderStudioCategories();
    }

    // Atualiza cabeçalho do Viewport
    const st = getStatusMeta(project.status);
    els.vpCode.textContent = project.code;
    els.vpType.textContent = `${TYPE_LABELS[project.type]} · ${project.category}`;
    els.vpStatusPill.innerHTML = `<span class="status-pill__dot" style="background:${st.color};"></span>${st.label}`;
    els.vpStatusPill.style.background = st.bgDark;
    els.vpStatusPill.style.borderColor = st.borderDark;
    els.vpStatusPill.style.color = st.color;

    els.vpTitle.textContent = project.title;
    els.vpDesc.textContent = project.description;
    els.vpScope.textContent = project.scope;
    els.vpTech.textContent = project.tech;
    els.vpResponsible.textContent = project.responsible;
    els.vpUpdated.textContent = `${project.updatedAt} (${project.progress}%)`;

    els.btnOpenOrig.href = project.url;

    if (project.repoUrl) {
      els.btnRepo.hidden = false;
      els.btnRepo.href = project.repoUrl;
    } else {
      els.btnRepo.hidden = true;
    }

    // Carrega Iframe ou Card Externo Seguro
    clearTimeout(loaderTimer);
    if (project.embeddable) {
      els.externalBox.hidden = true;
      els.loader.classList.remove('is-hidden');
      els.loaderText.textContent = `Carregando ${project.title}...`;
      els.iframe.style.opacity = '0.25';
      els.iframe.src = project.url;

      // Fallback caso o servidor externo demore ou não dispare load rápido
      loaderTimer = setTimeout(() => {
        els.loader.classList.add('is-hidden');
        els.iframe.style.opacity = '1';
      }, 3200);
    } else {
      els.iframe.src = 'about:blank';
      els.loader.classList.add('is-hidden');
      els.externalBox.hidden = false;
      els.extCode.textContent = `${project.code} · ${project.category}`;
      els.extTitle.textContent = project.title;
      els.extDesc.textContent = `${project.description} Por diretriz de segurança do domínio oficial (${new URL(project.url).hostname}), este conteúdo deve ser aberto em nova guia.`;
      els.extOpenBtn.href = project.url;
    }

    renderStudioRail(false);
    highlightActiveGalleryCard();

    if (options.scroll) {
      const target = document.getElementById('estudio-mapas');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    if (options.fullscreen && !state.isFullscreen) {
      toggleFullscreen(true);
    }
  }

  function stepProject(delta) {
    const list = getFilteredStudioProjects();
    if (!list.length) return;
    const currentIdx = list.findIndex((p) => p.id === state.activeProjectId);
    const nextIdx = currentIdx < 0 ? 0 : (currentIdx + delta + list.length) % list.length;
    selectProject(list[nextIdx].id, { scroll: false });
  }

  function syncModeTabsUI() {
    els.modeTabs.forEach((tab) => {
      const active = tab.dataset.mode === state.studioMode;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
  }

  // ---------------------------------------------------------------------------
  // Modo Tela Cheia (Native Fullscreen API + Fallback CSS com troca de projeto!)
  // ---------------------------------------------------------------------------
  function applyFullscreenUI(active) {
    state.isFullscreen = active;
    els.viewport.classList.toggle('is-fullscreen', active);
    document.body.style.overflow = active ? 'hidden' : '';
    els.iconFsExpand.style.display = active ? 'none' : 'block';
    els.iconFsCompress.style.display = active ? 'block' : 'none';
    els.btnFsLabel.textContent = active ? 'Sair Tela Cheia' : 'Tela Cheia';
  }

  function toggleFullscreen(forceState) {
    const wantFs = typeof forceState === 'boolean' ? forceState : !state.isFullscreen;
    if (wantFs) {
      applyFullscreenUI(true);
      if (els.viewport.requestFullscreen) {
        els.viewport.requestFullscreen().catch(() => {
          /* Mantém fallback CSS fullscreen sem erro */
        });
      }
    } else {
      applyFullscreenUI(false);
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    }
  }

  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement && state.isFullscreen) {
      applyFullscreenUI(false);
    }
  });

  // ---------------------------------------------------------------------------
  // Galeria Visual Exclusiva dos 12 Mapas Interativos
  // ---------------------------------------------------------------------------
  function renderMapsGallery() {
    const maps = DATA.projects.filter((p) => p.type === 'mapa');
    els.mapsGallery.innerHTML = maps
      .map(
        (m) => `
        <article class="map-card ${m.id === state.activeProjectId ? 'is-active' : ''}" data-map-id="${m.id}" tabindex="0">
          <div class="map-card__media">
            <img src="${m.thumb}" alt="Prévia do ${m.title}" loading="lazy">
            <div class="map-card__overlay"></div>
            <span class="map-card__cat">${m.category}</span>
            <span class="map-card__corner" aria-hidden="true">↗</span>
          </div>
          <div class="map-card__body">
            <h4 class="map-card__title">${m.title}</h4>
            <div class="map-card__foot">
              ${renderStatusPill(m.status, 'dark')}
              <button type="button" class="map-card__fs-btn" data-fs-map="${m.id}" title="Abrir em Tela Cheia">Tela Cheia</button>
            </div>
          </div>
        </article>
      `
      )
      .join('');

    els.mapsGallery.querySelectorAll('.map-card').forEach((card) => {
      const id = card.dataset.mapId;
      card.addEventListener('click', (e) => {
        if (e.target.closest('[data-fs-map]')) return;
        selectProject(id, { switchMode: true, scroll: true });
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectProject(id, { switchMode: true, scroll: true });
        }
      });
    });

    els.mapsGallery.querySelectorAll('[data-fs-map]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        selectProject(btn.dataset.fsMap, { switchMode: true, scroll: false, fullscreen: true });
      });
    });
  }

  function highlightActiveGalleryCard() {
    if (!els.mapsGallery) return;
    els.mapsGallery.querySelectorAll('.map-card').forEach((card) => {
      card.classList.toggle('is-active', card.dataset.mapId === state.activeProjectId);
    });
  }

  // ---------------------------------------------------------------------------
  // Bento Grid Arquitetural — Power BI, Portais & Sistemas
  // ---------------------------------------------------------------------------
  function renderBentoBI() {
    const items = DATA.projects.filter((p) => p.type !== 'mapa');
    els.bentoGrid.innerHTML = items
      .map((p) => {
        const hl = p.featured ? 'bento-cell--highlight' : '';
        const repoBtn = p.repoUrl
          ? `<a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="tool-btn">GitHub ↗</a>`
          : '';
        const viewBtn = p.embeddable
          ? `<button type="button" class="tool-btn tool-btn--primary" data-bento-open="${p.id}">Visualizar no Estúdio</button>`
          : `<a href="${p.url}" target="_blank" rel="noopener noreferrer" class="tool-btn tool-btn--primary">Acessar Portal Oficial ↗</a>`;

        return `
          <article class="bento-cell ${hl}">
            <div class="bento-cell__media">
              <img src="${p.thumb}" alt="Ilustração temática de ${p.title}" loading="lazy">
            </div>
            <div class="bento-cell__content">
              <div class="bento-cell__top">
                <span class="bento-cell__code">${p.code} · ${TYPE_LABELS[p.type]}</span>
                ${renderStatusPill(p.status, 'dark')}
              </div>
              <h3 class="bento-cell__title">${p.title}</h3>
              <p class="bento-cell__desc">${p.description}</p>
              <div class="bento-cell__meta">
                <span>${p.category}</span>
                <span>•</span>
                <span>${p.tech}</span>
              </div>
              <div class="bento-cell__actions">
                ${viewBtn}
                <button type="button" class="tool-btn" data-copy-url="${p.url}">Copiar Link</button>
                <button type="button" class="tool-btn" data-share-id="${p.id}">Compartilhar</button>
                ${repoBtn}
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    els.bentoGrid.querySelectorAll('[data-bento-open]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectProject(btn.dataset.bentoOpen, { switchMode: true, scroll: true });
      });
    });

    bindGlobalActionButtons(els.bentoGrid);
  }

  // ---------------------------------------------------------------------------
  // Painel de Acompanhamento & Status dos Projetos
  // ---------------------------------------------------------------------------
  function renderStatusSummary() {
    const cards = [
      { key: 'todos', label: 'Todos', color: '#0b4ea2', count: DATA.projects.length },
      {
        key: 'concluido',
        label: 'Concluídos',
        color: DATA.statusMeta.concluido.color,
        count: DATA.projects.filter((p) => p.status === 'concluido').length
      },
      {
        key: 'atualizacao_continua',
        label: 'Contínuos',
        color: DATA.statusMeta.atualizacao_continua.color,
        count: DATA.projects.filter((p) => p.status === 'atualizacao_continua').length
      },
      {
        key: 'em_andamento',
        label: 'Em Andamento',
        color: DATA.statusMeta.em_andamento.color,
        count: DATA.projects.filter((p) => p.status === 'em_andamento').length
      },
      {
        key: 'em_construcao',
        label: 'Em Construção',
        color: DATA.statusMeta.em_construcao.color,
        count: DATA.projects.filter((p) => p.status === 'em_construcao').length
      },
      {
        key: 'pausado',
        label: 'Pausados',
        color: DATA.statusMeta.pausado.color,
        count: DATA.projects.filter((p) => p.status === 'pausado').length
      }
    ];

    els.statusSummary.innerHTML = cards
      .map(
        (c) => `
        <button type="button" class="status-stat-btn ${state.trackerStatus === c.key ? 'is-active' : ''}" data-status-filter="${c.key}">
          <span class="status-stat-btn__label">
            <span class="status-pill__dot" style="background:${c.color};"></span>
            ${c.label}
          </span>
          <strong>${String(c.count).padStart(2, '0')}</strong>
        </button>
      `
      )
      .join('');

    els.statusSummary.querySelectorAll('[data-status-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.trackerStatus = btn.dataset.statusFilter;
        renderStatusSummary();
        renderTrackerTable();
      });
    });
  }

  function renderTrackerTable() {
    const q = state.trackerSearch.trim().toLowerCase();
    const filtered = DATA.projects.filter((p) => {
      const statusOk = state.trackerStatus === 'todos' || p.status === state.trackerStatus;
      const typeOk = state.trackerType === 'todos' || p.type === state.trackerType;
      const searchOk =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.scope.toLowerCase().includes(q) ||
        getStatusMeta(p.status).label.toLowerCase().includes(q);
      return statusOk && typeOk && searchOk;
    });

    if (els.trackerShowing) {
      els.trackerShowing.textContent = `Exibindo ${filtered.length} de ${DATA.projects.length} projetos`;
    }

    if (!filtered.length) {
      els.trackerTbody.innerHTML = `
        <tr>
          <td colspan="5" style="text-align:center;padding:28px;color:#475569;">
            Nenhum projeto cadastrado com esse filtro no momento.
          </td>
        </tr>
      `;
      return;
    }

    els.trackerTbody.innerHTML = filtered
      .map((p) => {
        const st = getStatusMeta(p.status);
        return `
          <tr>
            <td>
              <span class="tracker-proj-name">${p.title}</span>
              <span class="tracker-proj-sub">${p.code} · ${p.scope}</span>
            </td>
            <td>
              <span style="font-weight:600;color:#0b1220;display:block;font-size:0.82rem;">${TYPE_LABELS[p.type]}</span>
              <span style="font-size:0.75rem;color:#64748b;">${p.category}</span>
            </td>
            <td>${renderStatusPill(p.status, 'light')}</td>
            <td>
              <div class="progress-inline">
                <div class="progress-track">
                  <div class="progress-fill" style="width:${p.progress}%;background:${st.color};"></div>
                </div>
                <span class="progress-pct">${p.progress}%</span>
              </div>
            </td>
            <td>
              <div class="row-actions">
                <button type="button" class="row-btn row-btn--accent" data-tracker-open="${p.id}">Visualizar</button>
                <button type="button" class="row-btn" data-copy-url="${p.url}">Copiar</button>
                <button type="button" class="row-btn" data-share-id="${p.id}">Compartilhar</button>
                <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="row-btn" title="Abrir link original">↗</a>
              </div>
            </td>
          </tr>
        `;
      })
      .join('');

    els.trackerTbody.querySelectorAll('[data-tracker-open]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectProject(btn.dataset.trackerOpen, { switchMode: true, scroll: true });
      });
    });

    bindGlobalActionButtons(els.trackerTbody);
  }

  // ---------------------------------------------------------------------------
  // Panorama Energético & 4 Pilares da SUMER
  // ---------------------------------------------------------------------------
  function renderEnergyPanorama() {
    els.energyCards.innerHTML = DATA.energyHighlights
      .map(
        (item) => `
        <article class="energy-card">
          <div class="energy-card__val">${item.value}</div>
          <div class="energy-card__label">${item.label}</div>
          <p class="energy-card__detail">${item.detail}</p>
          <div class="energy-card__bench">${item.benchmark}</div>
        </article>
      `
      )
      .join('');

    els.pillarsGrid.innerHTML = DATA.pillars
      .map(
        (p) => `
        <article class="pillar-card">
          <span class="pillar-card__num">PILAR ${p.num}</span>
          <h4>${p.title}</h4>
          <p>${p.text}</p>
        </article>
      `
      )
      .join('');

    if (els.teamUnitsGrid && DATA.teamUnits) {
      els.teamUnitsGrid.innerHTML = DATA.teamUnits
        .map(
          (u, idx) => `
          <article class="team-unit ${idx === DATA.teamUnits.length - 1 ? 'team-unit--wide' : ''}">
            <span class="team-unit__sigla">${u.sigla}</span>
            <span class="team-unit__name">${u.unit}</span>
            <strong class="team-unit__members">${u.members}</strong>
          </article>
        `
        )
        .join('');
    }
  }

  // ---------------------------------------------------------------------------
  // Notícias Reais com Fotos de Eventos (Múltiplas Fontes & Filtro por Tema)
  // ---------------------------------------------------------------------------
  function renderNews() {
    const filtered =
      state.newsCategory === 'todas'
        ? DATA.news
        : DATA.news.filter((n) => n.category === state.newsCategory);

    const lead =
      state.newsCategory === 'todas'
        ? filtered.find((n) => n.featured) || filtered[0]
        : null;
    const rest = lead ? filtered.filter((n) => n.id !== lead.id) : filtered;

    els.newsLead.innerHTML = lead
      ? `
      <article class="news-lead">
        <div class="news-lead__media">
          <img src="${lead.image}" alt="${lead.imageAlt}" loading="lazy">
          <div class="news-photo-caption">${lead.people}</div>
        </div>
        <div class="news-lead__body">
          <div class="news-meta">
            <span class="news-tag">${lead.tag}</span>
            <span>${lead.date}</span>
            <span>·</span>
            <span>${lead.source}</span>
          </div>
          <h3 class="news-lead__title">${lead.title}</h3>
          <p class="news-lead__excerpt">${lead.excerpt}</p>
          ${lead.quote ? `<blockquote class="news-lead__quote">${lead.quote}</blockquote>` : ''}
          <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:4px;">
            <a href="${lead.url}" target="_blank" rel="noopener noreferrer" class="mag-btn mag-btn--primary mag-btn--sm">
              Ler matéria completa ↗
            </a>
            <button type="button" class="row-btn" data-copy-url="${lead.url}" style="height:36px;padding:0 14px;border-radius:999px;">
              Copiar link da matéria
            </button>
          </div>
        </div>
      </article>
    `
      : '';

    els.newsGrid.innerHTML = rest
      .map(
        (n) => `
        <article class="news-card">
          <div class="news-card__media">
            <img src="${n.image}" alt="${n.imageAlt}" loading="lazy">
            <div class="news-photo-caption">${n.people}</div>
          </div>
          <div class="news-card__body">
            <div class="news-meta">
              <span class="news-tag">${n.tag}</span>
              <span>${n.date}</span>
              <span>·</span>
              <span>${n.source}</span>
            </div>
            <h3 class="news-card__title">${n.title}</h3>
            <p class="news-card__excerpt">${n.excerpt}</p>
            <div class="news-card__foot">
              <a href="${n.url}" target="_blank" rel="noopener noreferrer" class="news-link">
                Acessar notícia ↗
              </a>
              <button type="button" class="row-btn" data-copy-url="${n.url}" title="Copiar link da matéria">
                Copiar link
              </button>
            </div>
          </div>
        </article>
      `
      )
      .join('');

    bindGlobalActionButtons(els.newsLead);
    bindGlobalActionButtons(els.newsGrid);
  }

  // ---------------------------------------------------------------------------
  // Entrevistas e Painéis em Vídeo (YouTube Modal Theater)
  // ---------------------------------------------------------------------------
  function renderVideos() {
    els.videosGrid.innerHTML = DATA.videos
      .map(
        (v) => `
        <article class="video-card">
          <button type="button" class="video-card__thumb" data-play-video="${v.id}" aria-label="Assistir: ${v.title}">
            <img src="assets/videos/${v.id}.jpg" alt="Miniatura do vídeo ${v.title}" loading="lazy">
            <span class="video-play-btn" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
            </span>
            <span class="video-duration">${v.duration}</span>
          </button>
          <div class="video-card__body">
            <span class="video-speaker">${v.speaker} · ${v.channel}</span>
            <h3 class="video-card__title">${v.title}</h3>
            <p class="video-card__desc">${v.description}</p>
            <div class="video-card__foot">
              <span>${v.date}</span>
              <a href="${v.url}" target="_blank" rel="noopener noreferrer">YouTube ↗</a>
            </div>
          </div>
        </article>
      `
      )
      .join('');

    els.videosGrid.querySelectorAll('[data-play-video]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const vid = DATA.videos.find((v) => v.id === btn.dataset.playVideo);
        if (!vid) return;
        openVideoModal(vid);
      });
    });
  }

  function openVideoModal(video) {
    els.videoModalTitle.textContent = `${video.title} — ${video.speaker}`;
    els.videoModalIframe.src = `https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`;
    els.videoModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeVideoModal() {
    els.videoModal.hidden = true;
    els.videoModalIframe.src = '';
    if (!state.isFullscreen) document.body.style.overflow = '';
  }

  // ---------------------------------------------------------------------------
  // Modal de Compartilhamento
  // ---------------------------------------------------------------------------
  function openShareModal(project) {
    state.shareTarget = project;
    const portalUrl = getPortalDeepLink(project.id);
    els.shareModalTitle.textContent = `Compartilhar · ${project.title}`;
    els.shareOrigInput.value = project.url;
    els.sharePortalInput.value = portalUrl;

    const text = encodeURIComponent(`${project.title} — Projetos Digitais SUMER / SEPLAN-PI`);
    const encodedUrl = encodeURIComponent(project.url);
    els.shareWhatsapp.href = `https://wa.me/?text=${text}%20${encodedUrl}`;
    els.shareLinkedin.href = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;

    els.shareModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeShareModal() {
    els.shareModal.hidden = true;
    if (!state.isFullscreen) document.body.style.overflow = '';
  }

  function bindGlobalActionButtons(root) {
    root.querySelectorAll('[data-copy-url]').forEach((btn) => {
      btn.addEventListener('click', () => {
        copyToClipboard(btn.dataset.copyUrl, 'Link original copiado!');
      });
    });
    root.querySelectorAll('[data-share-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const proj = getProjectById(btn.dataset.shareId);
        if (proj) openShareModal(proj);
      });
    });
  }

  // ---------------------------------------------------------------------------
  // Eventos & Inicialização
  // ---------------------------------------------------------------------------
  function bindEvents() {
    // Abas de modo do Estúdio
    els.modeTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        state.studioMode = tab.dataset.mode;
        state.studioCategory = 'Todos';
        syncModeTabsUI();
        renderStudioCategories();
        renderStudioRail(true);
      });
    });

    // Busca no Estúdio
    els.studioSearchInput.addEventListener('input', (e) => {
      state.studioSearch = e.target.value;
      renderStudioRail(true);
    });

    // Prev / Next
    els.btnPrev.addEventListener('click', () => stepProject(-1));
    els.btnNext.addEventListener('click', () => stepProject(1));
    els.btnFsPrev.addEventListener('click', () => stepProject(-1));
    els.btnFsNext.addEventListener('click', () => stepProject(1));
    els.fsSelect.addEventListener('change', (e) => selectProject(e.target.value, { scroll: false }));

    // Iframe load
    els.iframe.addEventListener('load', () => {
      clearTimeout(loaderTimer);
      els.loader.classList.add('is-hidden');
      els.iframe.style.opacity = '1';
    });

    // Copiar link original do projeto ativo
    els.btnCopy.addEventListener('click', async () => {
      const proj = getProjectById(state.activeProjectId);
      const ok = await copyToClipboard(proj.url, `Link copiado: ${proj.shortTitle}`);
      if (ok) {
        els.btnCopy.classList.add('tool-btn--copied');
        els.btnCopyLabel.textContent = 'Copiado!';
        setTimeout(() => {
          els.btnCopy.classList.remove('tool-btn--copied');
          els.btnCopyLabel.textContent = 'Copiar Link';
        }, 1800);
      }
    });

    els.extCopyBtn.addEventListener('click', () => {
      const proj = getProjectById(state.activeProjectId);
      copyToClipboard(proj.url, `Link copiado: ${proj.shortTitle}`);
    });

    // Compartilhar projeto ativo
    els.btnShare.addEventListener('click', () => {
      openShareModal(getProjectById(state.activeProjectId));
    });

    // Tela Cheia
    els.btnFullscreen.addEventListener('click', () => toggleFullscreen());
    if (els.btnQuickFullscreen) {
      els.btnQuickFullscreen.addEventListener('click', () => {
        selectProject(state.activeProjectId, { scroll: false, fullscreen: true });
      });
    }

    // Chip direto no Hero para o Mapa Geoelétrico
    const chipGeo = document.getElementById('chip-open-geoeletrico');
    if (chipGeo) {
      chipGeo.addEventListener('click', () => {
        selectProject('mapa-geoeletrico-pi', { switchMode: true, scroll: true });
      });
    }

    // Filtros da tabela de Acompanhamento
    els.trackerTypeFilters.querySelectorAll('[data-type]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.trackerType = btn.dataset.type;
        els.trackerTypeFilters.querySelectorAll('[data-type]').forEach((b) => {
          b.classList.toggle('is-active', b === btn);
        });
        renderTrackerTable();
      });
    });

    els.trackerSearch.addEventListener('input', (e) => {
      state.trackerSearch = e.target.value;
      renderTrackerTable();
    });

    // Filtros da seção de Notícias
    if (els.newsFilters) {
      els.newsFilters.querySelectorAll('[data-news-cat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.newsCategory = btn.dataset.newsCat;
          els.newsFilters.querySelectorAll('[data-news-cat]').forEach((b) => {
            b.classList.toggle('is-active', b === btn);
          });
          renderNews();
        });
      });
    }

    // Modais
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.closeModal === 'share-modal') closeShareModal();
        if (btn.dataset.closeModal === 'video-modal') closeVideoModal();
      });
    });

    els.shareModal.addEventListener('click', (e) => {
      if (e.target === els.shareModal) closeShareModal();
    });
    els.videoModal.addEventListener('click', (e) => {
      if (e.target === els.videoModal) closeVideoModal();
    });

    els.shareCopyOrig.addEventListener('click', () => {
      copyToClipboard(els.shareOrigInput.value, 'Link original copiado!');
    });
    els.shareCopyPortal.addEventListener('click', () => {
      copyToClipboard(els.sharePortalInput.value, 'Link direto do portal copiado!');
    });
    els.shareNative.addEventListener('click', async () => {
      if (!state.shareTarget) return;
      if (navigator.share) {
        try {
          await navigator.share({
            title: state.shareTarget.title,
            text: state.shareTarget.description,
            url: state.shareTarget.url
          });
        } catch {
          /* Usuário cancelou compartilhamento nativo */
        }
      } else {
        copyToClipboard(state.shareTarget.url, 'Link copiado para compartilhar!');
      }
    });

    // Menu mobile da subnav
    if (els.mobileNavBtn && els.subnavLinks) {
      els.mobileNavBtn.addEventListener('click', () => {
        const open = els.subnavLinks.classList.toggle('is-open');
        els.mobileNavBtn.setAttribute('aria-expanded', String(open));
      });
      els.subnavLinks.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => {
          els.subnavLinks.classList.remove('is-open');
          els.mobileNavBtn.setAttribute('aria-expanded', 'false');
        });
      });
    }

    // Atalhos de teclado (ESC fecha modais/tela cheia; setas alternam projetos em tela cheia)
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!els.videoModal.hidden) return closeVideoModal();
        if (!els.shareModal.hidden) return closeShareModal();
        if (state.isFullscreen) return toggleFullscreen(false);
      }
      if (state.isFullscreen && e.key === 'ArrowRight') stepProject(1);
      if (state.isFullscreen && e.key === 'ArrowLeft') stepProject(-1);
    });
  }

  function handleInitialDeepLink() {
    try {
      const params = new URLSearchParams(window.location.search);
      const projParam = params.get('projeto');
      if (projParam && DATA.projects.some((p) => p.id === projParam)) {
        selectProject(projParam, { switchMode: true, scroll: true });
        return;
      }
    } catch {
      /* ignora erro de URL */
    }
    selectProject(DATA.projects[0].id, { scroll: false });
  }

  document.addEventListener('DOMContentLoaded', () => {
    updateCounters();
    renderStudioCategories();
    renderMapsGallery();
    renderBentoBI();
    renderStatusSummary();
    renderTrackerTable();
    renderEnergyPanorama();
    renderNews();
    renderVideos();
    bindEvents();
    handleInitialDeepLink();
  });
})();
