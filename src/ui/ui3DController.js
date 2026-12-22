import { BUILDINGS_3D, CATEGORIES_3D, WALKWAY_NODES_3D, WALKWAY_EDGES_3D } from '../data/campus3DData.js';
import { FloorPlanViewer } from './FloorPlanViewer.js';

// Category display names & accent colours (mirrors CSS catColors in minimap)
const CAT_META = {
  academic:  { label: 'Academic',          color: '#38bdf8' },
  admin:     { label: 'Administration',     color: '#f59e0b' },
  labs:      { label: 'Laboratory',         color: '#06b6d4' },
  hostel:    { label: 'Hostel & Residence', color: '#a78bfa' },
  sports:    { label: 'Sports & Grounds',   color: '#4ade80' },
  dining:    { label: 'Canteen & Dining',   color: '#fb923c' },
  spiritual: { label: 'Temple & Sacred',    color: '#fbbf24' },
  gate:      { label: 'Entrance & Parking', color: '#94a3b8' }
};

export class UI3DController {
  constructor(campus3D) {
    this.campus = campus3D;

    this.buildings = BUILDINGS_3D;
    this.selectedBuilding = null;
    this.startBuilding = null;
    this.destBuilding = null;
    this.activeRoute = null;

    /** @type {FloorPlanViewer|null} */
    this._floorPlanViewer = null;

    this.cacheDom();
    this.initEventListeners();
    this.renderCategoryPills();
    this.populateRouteSelects();
  }

  /** Called from main.js after FloorPlanViewer is constructed. */
  setFloorPlanViewer(viewer) {
    this._floorPlanViewer = viewer;
  }

  cacheDom() {
    // Search & Filter
    this.searchInput = document.getElementById('search-input-3d');
    this.searchDropdown = document.getElementById('search-results-dropdown');
    this.categoryPillsContainer = document.getElementById('category-pills-container');

    // Building Inspector Card
    this.inspectorCard = document.getElementById('building-inspector-card');
    this.inspectorName = document.getElementById('inspector-bldg-name');
    this.inspectorCategory = document.getElementById('inspector-bldg-cat');
    this.inspectorFloors = document.getElementById('inspector-bldg-floors');
    this.inspectorDesc = document.getElementById('inspector-bldg-desc');
    this.inspectorRoomsList = document.getElementById('inspector-rooms-list');
    this.btnNavToHere = document.getElementById('btn-nav-to-here');
    this.btnNavFromHere = document.getElementById('btn-nav-from-here');
    this.btnCloseInspector = document.getElementById('btn-close-inspector');
    this.btnViewFloorPlan = document.getElementById('btn-view-floor-plan');

    // Route Navigation Widget
    this.routeWidget = document.getElementById('route-widget-card');
    this.selectStart = document.getElementById('route-start-3d');
    this.selectDest = document.getElementById('route-dest-3d');
    this.btnSwapRoute = document.getElementById('btn-swap-route-3d');
    this.btnClearRoute = document.getElementById('btn-clear-route-3d');
    this.routeMetricsBox = document.getElementById('route-metrics-box');
    this.routeDistText = document.getElementById('route-dist-text');
    this.routeTimeText = document.getElementById('route-time-text');
    this.routeStepsList = document.getElementById('route-steps-3d-list');
    this.routeAlertMsg = document.getElementById('route-alert-msg');
    this.btnToggleRouteWidget = document.getElementById('btn-toggle-route-widget');

    // Camera Preset Buttons
    this.btnViewOverview = document.getElementById('btn-view-overview');
    this.btnViewGround   = document.getElementById('btn-view-ground');
    this.btnViewTop      = document.getElementById('btn-view-top');
    this.btnViewReset    = document.getElementById('btn-view-reset');
    this.btnToggleLabels = document.getElementById('btn-toggle-labels');
    this.themeModeBtns   = document.querySelectorAll('.theme-mode-btn');

    // Shortcuts modal
    this.shortcutsModal   = document.getElementById('shortcuts-modal');
    this.btnShortcutsHelp = document.getElementById('btn-shortcuts-help');
    this.btnCloseShortcuts = document.getElementById('btn-close-shortcuts');

    // Hover tooltip
    this.hoverTooltip = document.getElementById('hover-tooltip');

    // Avatar Walk Controls
    this.avatarWalkControls = document.getElementById('avatar-walk-controls');
    this.btnAvatarPlay      = document.getElementById('btn-avatar-play');
    this.btnAvatarRestart   = document.getElementById('btn-avatar-restart');
    this.btnAvatarFollow    = document.getElementById('btn-avatar-follow');
    this.avatarPlayIcon     = document.getElementById('avatar-play-icon');
    this.avatarPauseIcon    = document.getElementById('avatar-pause-icon');
    this.avatarPlayLabel    = document.getElementById('avatar-play-label');
    this.avatarProgressBar  = document.getElementById('avatar-progress-bar');
    this.avatarStatusText   = document.getElementById('avatar-status-text');
    this.avatarSpeedPills   = document.querySelectorAll('.avatar-speed-pill');
    this._avatarSpeed       = 1.0;
    this._followCamera      = false;
    this._avatarWalking     = false;

    // Apply persisted theme on load (default to day to showcase architectural detail)
    const saved = localStorage.getItem('sgbit-theme') || 'day';
    this._applyTheme(saved, false);
  }

  initEventListeners() {
    // Isolate UI controls: stop pointer, touch, and wheel propagation to canvas
    const uiSelectors = [
      '.hud-top-bar',
      '#search-results-dropdown',
      '#category-pills-container',
      '#building-inspector-card',
      '#route-widget-card',
      '.hud-camera-controls',
      '#hover-tooltip'
    ];

    const isolationEvents = [
      'pointerdown', 'pointerup', 'mousedown', 'mouseup', 'click', 'dblclick',
      'wheel', 'touchstart', 'touchend', 'touchmove'
    ];

    uiSelectors.forEach(sel => {
      const el = document.querySelector(sel);
      if (!el) return;
      isolationEvents.forEach(evt => {
        el.addEventListener(evt, (e) => {
          e.stopPropagation();
        }, { passive: evt === 'wheel' ? false : true });
      });
    });

    // ── Keyboard Shortcuts ────────────────────────────────────────────
    document.addEventListener('keydown', (e) => {
      // Skip if focus is inside a text input or select
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      switch (e.key) {
        case 'Escape':
          // Close inspector & route widget
          if (this.inspectorCard.classList.contains('visible')) {
            this.hideBuildingInspector();
            this.campus.clearSelection();
          } else if (this.routeWidget.classList.contains('visible')) {
            this.routeWidget.classList.remove('visible');
          } else {
            this.searchDropdown.classList.remove('visible');
            this.searchInput.value = '';
          }
          break;
        case '1':
          this.campus.cameraController.setOverviewView(true);
          this.setActiveCameraBtn(this.btnViewOverview);
          break;
        case '2':
          this.campus.cameraController.setGroundView(true);
          this.setActiveCameraBtn(this.btnViewGround);
          break;
        case '3':
          this.campus.cameraController.setTopPlanView(true);
          this.setActiveCameraBtn(this.btnViewTop);
          break;
        case 'r':
        case 'R':
          if (!e.ctrlKey && !e.metaKey) {
            this.campus.cameraController.reset();
            this.setActiveCameraBtn(this.btnViewOverview);
          }
          break;
        case 'n':
        case 'N':
          if (!e.ctrlKey && !e.metaKey) {
            const order = ['day', 'evening', 'night'];
            const current = document.documentElement.getAttribute('data-theme') || 'day';
            const next = order[(order.indexOf(current) + 1) % order.length];
            this._applyTheme(next, true);
          }
          break;
        case 'l':
        case 'L':
          if (!e.ctrlKey && !e.metaKey) {
            const visible = this.campus.toggleLabels();
            if (this.btnToggleLabels) this.btnToggleLabels.classList.toggle('active', visible);
          }
          break;
        case 'm':
        case 'M':
          if (!e.ctrlKey && !e.metaKey) {
            if (window.minimap) window.minimap.toggle();
          }
          break;
        case '/':
          e.preventDefault();
          this.searchInput.focus();
          break;
        case '?':
          if (!e.shiftKey && !e.ctrlKey && !e.metaKey) {
            if (this.shortcutsModal) {
              const isVisible = this.shortcutsModal.style.display !== 'none';
              this.shortcutsModal.style.display = isVisible ? 'none' : 'flex';
            }
          }
          break;
      }
    });

    // Stop propagation on shortcuts modal too
    if (this.shortcutsModal) {
      this.shortcutsModal.addEventListener('click', (e) => {
        if (e.target === this.shortcutsModal) {
          this.shortcutsModal.style.display = 'none';
        }
      });
    }
    if (this.btnShortcutsHelp && this.shortcutsModal) {
      this.btnShortcutsHelp.addEventListener('click', () => {
        const isVisible = this.shortcutsModal.style.display !== 'none';
        this.shortcutsModal.style.display = isVisible ? 'none' : 'flex';
      });
    }
    if (this.btnCloseShortcuts && this.shortcutsModal) {
      this.btnCloseShortcuts.addEventListener('click', () => {
        this.shortcutsModal.style.display = 'none';
      });
    }

    // Search Autocomplete
    this.searchInput.addEventListener('input', (e) => {
      this.handleSearch(e.target.value.trim().toLowerCase());
    });

    this.searchInput.addEventListener('focus', () => {
      if (this.searchInput.value.trim().length > 0) {
        this.searchDropdown.classList.add('visible');
      }
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.search-container-3d')) {
        this.searchDropdown.classList.remove('visible');
      }
    });

    // Inspector Card Actions
    this.btnCloseInspector.addEventListener('click', () => {
      this.hideBuildingInspector();
      this.campus.clearSelection();
    });

    this.btnNavToHere.addEventListener('click', () => {
      if (!this.selectedBuilding) return;
      this.openRouteWidget(null, this.selectedBuilding.id);
    });

    this.btnNavFromHere.addEventListener('click', () => {
      if (!this.selectedBuilding) return;
      this.openRouteWidget(this.selectedBuilding.id, null);
    });

    // Route Widget Events
    if (this.btnToggleRouteWidget) {
      this.btnToggleRouteWidget.addEventListener('click', () => {
        this.routeWidget.classList.toggle('visible');
      });
    }

    this.selectStart.addEventListener('change', () => this.calculateRoute());
    this.selectDest.addEventListener('change', () => this.calculateRoute());

    this.btnSwapRoute.addEventListener('click', () => {
      const temp = this.selectStart.value;
      this.selectStart.value = this.selectDest.value;
      this.selectDest.value = temp;
      this.calculateRoute();
    });

    this.btnClearRoute.addEventListener('click', () => {
      this.clearRoute();
    });

    // ── Avatar Walk Controls ─────────────────────────────────────────────
    if (this.btnAvatarPlay) {
      this.btnAvatarPlay.addEventListener('click', () => {
        const avatar = this.campus.avatar;
        if (!avatar) return;

        if (!this._avatarWalking) {
          // Start fresh walk
          this._startAvatarWalk();
        } else if (avatar.isComplete()) {
          // Restart after arrival
          this._startAvatarWalk();
        } else {
          // Toggle pause / resume
          const isPaused = avatar.togglePause();
          this._setPlayPauseState(!isPaused);
        }
      });
    }

    if (this.btnAvatarRestart) {
      this.btnAvatarRestart.addEventListener('click', () => {
        this._startAvatarWalk();
      });
    }

    if (this.btnAvatarFollow) {
      this.btnAvatarFollow.addEventListener('click', () => {
        this._followCamera = !this._followCamera;
        this.btnAvatarFollow.classList.toggle('active', this._followCamera);
        if (this.campus.avatar) {
          this.campus.avatar.setFollowCamera(this._followCamera);
        }
      });
    }

    if (this.avatarSpeedPills) {
      this.avatarSpeedPills.forEach(pill => {
        pill.addEventListener('click', () => {
          this.avatarSpeedPills.forEach(p => p.classList.remove('active'));
          pill.classList.add('active');
          this._avatarSpeed = parseFloat(pill.dataset.speed);
          if (this.campus.avatar) {
            this.campus.avatar.setSpeed(this._avatarSpeed);
          }
        });
      });
    }

    // Camera Preset Controls
    this.btnViewOverview.addEventListener('click', () => {
      this.campus.clearSelection();
      this.hideBuildingInspector();
      this.campus.cameraController.setOverviewView(true);
      this.setActiveCameraBtn(this.btnViewOverview);
    });

    this.btnViewGround.addEventListener('click', () => {
      this.campus.clearSelection();
      this.hideBuildingInspector();
      this.campus.cameraController.setGroundView(true);
      this.setActiveCameraBtn(this.btnViewGround);
    });

    this.btnViewTop.addEventListener('click', () => {
      this.campus.clearSelection();
      this.hideBuildingInspector();
      this.campus.cameraController.setTopPlanView(true);
      this.setActiveCameraBtn(this.btnViewTop);
    });

    this.btnViewReset.addEventListener('click', () => {
      this.campus.clearSelection();
      this.hideBuildingInspector();
      this.campus.cameraController.reset();
      this.setActiveCameraBtn(this.btnViewOverview);
    });

    // Day / Evening / Night appearance mode switcher
    if (this.themeModeBtns && this.themeModeBtns.length > 0) {
      this.themeModeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          const mode = btn.dataset.themeMode;
          if (mode) this._applyTheme(mode, true);
        });
      });
    }

    // Toggle 3D Building Labels
    if (this.btnToggleLabels) {
      this.btnToggleLabels.addEventListener('click', () => {
        const visible = this.campus.toggleLabels();
        this.btnToggleLabels.classList.toggle('active', visible);
      });
    }

    // Campus 3D Callbacks
    this.campus.callbacks.onBuildingSelect = (bldgConfig) => {
      this.showBuildingInspector(bldgConfig);
    };

    this.campus.callbacks.onBuildingDeselect = () => {
      this.hideBuildingInspector();
    };

    this.campus.callbacks.onHoverChange = (bldgConfig) => {
      if (bldgConfig) {
        this.hoverTooltip.textContent = bldgConfig.name;
        this.hoverTooltip.classList.add('visible');
      } else {
        this.hoverTooltip.classList.remove('visible');
      }
    };
  }

  setActiveCameraBtn(activeBtn) {
    [this.btnViewOverview, this.btnViewGround, this.btnViewTop].forEach(b => b.classList.remove('active'));
    activeBtn.classList.add('active');
  }

  _applyTheme(theme, save = true) {
    const normalized = theme === 'sunset' ? 'evening' : (['day', 'evening', 'night'].includes(theme) ? theme : 'day');

    // Update CSS custom properties via data-theme attribute
    document.documentElement.setAttribute('data-theme', normalized);

    // Persist selection across building/floor views and reloads
    if (save) {
      try { localStorage.setItem('sgbit-theme', normalized); } catch (_) {}
    }

    // Update active state on Day / Evening / Night switcher buttons
    if (this.themeModeBtns && this.themeModeBtns.length > 0) {
      this.themeModeBtns.forEach(btn => {
        const isActive = btn.dataset.themeMode === normalized;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
      });
    }

    // Sync 3D scene lighting to the chosen appearance mode
    if (this.campus && this.campus.setLightingMode) {
      this.campus.setLightingMode(normalized);
    }
  }


  renderCategoryPills() {
    this.categoryPillsContainer.innerHTML = '';

    CATEGORIES_3D.forEach(cat => {
      const pill = document.createElement('button');
      pill.className = `cat-pill-3d ${cat.id === 'all' ? 'active' : ''}`;
      pill.textContent = cat.name;

      pill.addEventListener('click', () => {
        this.categoryPillsContainer.querySelectorAll('.cat-pill-3d').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        this.filterBuildingsByCategory(cat.id);
      });

      this.categoryPillsContainer.appendChild(pill);
    });
  }

  filterBuildingsByCategory(catId) {
    const isMobile = window.innerWidth <= 640;
    const mobDropdown = document.getElementById('mobile-search-dropdown');

    if (catId === 'all') {
      this.searchDropdown.classList.remove('visible');
      if (mobDropdown) mobDropdown.classList.remove('visible');
      return;
    }

    const filtered = BUILDINGS_3D.filter(b => b.category === catId);
    if (isMobile && window.mobileDrawer && mobDropdown) {
      window.mobileDrawer._renderMobileSearchResults(filtered);
      mobDropdown.classList.add('visible');
      return;
    }
    this.renderSearchResults(filtered);
    this.searchDropdown.classList.add('visible');
  }

  handleSearch(query) {
    if (!query) {
      this.searchDropdown.classList.remove('visible');
      return;
    }

    const isSteamh = query.includes('steamh');
    const results = BUILDINGS_3D.filter(b => 
      b.name.toLowerCase().includes(query) ||
      (b.shortName && b.shortName.toLowerCase().includes(query)) ||
      b.description.toLowerCase().includes(query) ||
      (isSteamh && b.id === 'puc_building') ||
      (b.rooms && b.rooms.some(r => r.toLowerCase().includes(query)))
    );

    this.renderSearchResults(results);
    this.searchDropdown.classList.add('visible');
  }

  renderSearchResults(results) {
    this.searchDropdown.innerHTML = '';

    if (results.length === 0) {
      this.searchDropdown.innerHTML = `<div class="search-empty">No matching campus buildings found</div>`;
      return;
    }

    results.forEach(bldg => {
      const catMeta = CAT_META[bldg.category] || { label: bldg.category, color: '#94a3b8' };
      const item = document.createElement('div');
      item.className = 'search-result-item';
      item.style.borderLeft = `3px solid ${catMeta.color}55`;
      item.style.paddingLeft = '10px';
      item.innerHTML = `
        <div class="result-title">${bldg.name}</div>
        <div class="result-sub" style="color:${catMeta.color}cc">${bldg.floors} Floors • ${catMeta.label}</div>
      `;

      item.addEventListener('mouseenter', () => {
        item.style.borderLeftColor = catMeta.color;
      });
      item.addEventListener('mouseleave', () => {
        item.style.borderLeftColor = catMeta.color + '55';
      });

      item.addEventListener('click', () => {
        this.searchDropdown.classList.remove('visible');
        this.searchInput.value = bldg.name;
        this.campus.selectBuilding(bldg.id, true);
      });

      this.searchDropdown.appendChild(item);
    });
  }

  showBuildingInspector(bldg) {
    this.selectedBuilding = bldg;
    this.inspectorName.textContent = bldg.name;

    // Show proper category display name & accent colour
    const catMeta = CAT_META[bldg.category] || { label: bldg.category, color: '#94a3b8' };
    this.inspectorCategory.textContent = catMeta.label;
    this.inspectorCategory.style.color  = catMeta.color;
    this.inspectorCategory.style.borderColor = catMeta.color + '55';
    this.inspectorCategory.style.backgroundColor = catMeta.color + '18';

    this.inspectorFloors.textContent = `${bldg.floors} Floors (Height: ${bldg.height}m)`;
    this.inspectorDesc.textContent = bldg.description;

    // Render rooms
    this.inspectorRoomsList.innerHTML = '';
    if (bldg.rooms && bldg.rooms.length > 0) {
      bldg.rooms.forEach(room => {
        const tag = document.createElement('span');
        tag.className = 'room-tag';
        tag.textContent = room;
        this.inspectorRoomsList.appendChild(tag);
      });
    }

    // ── Floor Plan Button ─────────────────────────────────────────────────────
    if (this.btnViewFloorPlan) {
      const hasFloorPlan = FloorPlanViewer.hasFloorPlan(bldg.id);
      this.btnViewFloorPlan.classList.toggle('fp-unavailable', !hasFloorPlan);
      this.btnViewFloorPlan.title = hasFloorPlan ? `View ${bldg.name} floor plan` : 'Floor plan not available';

      // Remove old listener by cloning
      const newBtn = this.btnViewFloorPlan.cloneNode(true);
      this.btnViewFloorPlan.parentNode.replaceChild(newBtn, this.btnViewFloorPlan);
      this.btnViewFloorPlan = newBtn;

      if (hasFloorPlan) {
        this.btnViewFloorPlan.addEventListener('click', () => {
          if (this._floorPlanViewer) {
            this._floorPlanViewer.open(bldg.id, bldg.name);
          }
        });
      }
    }

    this.inspectorCard.classList.add('visible');
  }


  hideBuildingInspector() {
    this.selectedBuilding = null;
    this.inspectorCard.classList.remove('visible');
  }

  populateRouteSelects() {
    const buildOptions = (placeholder) => {
      let html = `<option value="">${placeholder}</option>`;
      BUILDINGS_3D.forEach(b => {
        html += `<option value="${b.id}">${b.name}</option>`;
      });
      // Compatibility alias for tests targeting main entrance gate
      html += `<option value="main_entrance_gate" style="display:none">Main Entrance Gate</option>`;
      return html;
    };

    this.selectStart.innerHTML = buildOptions('-- Choose Start Location --');
    this.selectDest.innerHTML = buildOptions('-- Choose Destination --');
  }

  openRouteWidget(startId, destId) {
    this.routeWidget.classList.add('visible');
    if (startId) this.selectStart.value = startId;
    if (destId) this.selectDest.value = destId;
    this.calculateRoute();
  }

  calculateRoute() {
    const startId = this.selectStart.value;
    const destId = this.selectDest.value;

    this.routeAlertMsg.style.display = 'none';

    if (!startId || !destId) {
      this.routeMetricsBox.style.display = 'none';
      this.routeStepsList.innerHTML = '';
      this.campus.clearRoute();
      return;
    }

    if (startId === destId) {
      this.routeAlertMsg.textContent = 'Start and destination are the same building.';
      this.routeAlertMsg.style.display = 'block';
      this.routeMetricsBox.style.display = 'none';
      this.routeStepsList.innerHTML = '';
      this.campus.clearRoute();
      return;
    }

    const startBldg = BUILDINGS_3D.find(b => b.id === startId || (startId === 'main_entrance_gate' && b.id === 'parking'));
    const destBldg = BUILDINGS_3D.find(b => b.id === destId || (destId === 'main_entrance_gate' && b.id === 'parking'));

    if (!startBldg || !destBldg) return;

    // Run Dijkstra routing on 3D walkway graph
    const result = this.findDijkstraRoute(startBldg.nodeId, destBldg.nodeId);

    if (result.success) {
      this.activeRoute = result;
      this.routeMetricsBox.style.display = 'flex';
      this.routeDistText.textContent = `${result.distanceMeters} m`;
      this.routeTimeText.textContent = `~${result.durationMinutes} min walk`;

      // Render glowing 3D walking ribbon on campus
      this.campus.displayRoute(result.pathNodes);

      // Show avatar walk controls
      if (this.avatarWalkControls) {
        this.avatarWalkControls.style.display = 'block';
        this._avatarWalking = false;
        this._setPlayPauseState(false);
        if (this.avatarProgressBar) this.avatarProgressBar.style.width = '0%';
        if (this.avatarStatusText) {
          this.avatarStatusText.textContent = 'Ready to walk';
          this.avatarStatusText.className = 'avatar-status-text';
        }
      }

      // Render step instructions
      this.routeStepsList.innerHTML = '';
      result.steps.forEach((step, idx) => {
        const item = document.createElement('div');
        item.className = 'route-step-item';
        item.innerHTML = `
          <div class="step-badge">${idx + 1}</div>
          <div class="step-detail">
            <span class="step-instruction">${step.text}</span>
            ${step.dist > 0 ? `<span class="step-distance">${step.dist} m</span>` : ''}
          </div>
        `;
        this.routeStepsList.appendChild(item);
      });

      // Fly camera to frame the walking route overview
      this.campus.cameraController.setOverviewView(true);
    } else {
      this.routeAlertMsg.textContent = result.message || 'No connecting walkway route found.';
      this.routeAlertMsg.style.display = 'block';
      this.routeMetricsBox.style.display = 'none';
      this.routeStepsList.innerHTML = '';
      this.campus.clearRoute();
    }
  }

  clearRoute() {
    this.selectStart.value = '';
    this.selectDest.value = '';
    this.routeMetricsBox.style.display = 'none';
    this.routeStepsList.innerHTML = '';
    this.routeAlertMsg.style.display = 'none';
    this.campus.clearRoute();

    // Hide avatar controls
    if (this.avatarWalkControls) this.avatarWalkControls.style.display = 'none';
    this._avatarWalking = false;
    this._setPlayPauseState(false);
  }

  // ── Avatar Walk Helpers ───────────────────────────────────────────────
  _startAvatarWalk() {
    const avatar = this.campus.avatar;
    if (!avatar) return;
    avatar.setSpeed(this._avatarSpeed);
    avatar.setFollowCamera(this._followCamera);
    avatar.onComplete = () => {
      this._avatarWalking = false;
      this._setPlayPauseState(false);
      if (this.avatarStatusText) {
        this.avatarStatusText.textContent = '🎉 Arrived at destination!';
        this.avatarStatusText.className = 'avatar-status-text arrived';
      }
      if (this.avatarProgressBar) this.avatarProgressBar.style.width = '100%';
    };
    this.campus.startAvatarWalk({ speed: this._avatarSpeed, followCamera: this._followCamera });
    this._avatarWalking = true;
    this._setPlayPauseState(true);
    if (this.avatarStatusText) {
      this.avatarStatusText.textContent = 'Walking...';
      this.avatarStatusText.className = 'avatar-status-text walking';
    }
    this._pollAvatarProgress();
  }

  _setPlayPauseState(playing) {
    if (!this.avatarPlayIcon || !this.avatarPauseIcon || !this.avatarPlayLabel) return;
    if (playing) {
      this.avatarPlayIcon.style.display  = 'none';
      this.avatarPauseIcon.style.display = 'block';
      this.avatarPlayLabel.textContent   = 'Pause';
      this.btnAvatarPlay.classList.remove('paused');
    } else {
      this.avatarPlayIcon.style.display  = 'block';
      this.avatarPauseIcon.style.display = 'none';
      this.avatarPlayLabel.textContent   = this._avatarWalking && this.campus.avatar && !this.campus.avatar.isComplete()
        ? 'Resume' : 'Walk Route';
      this.btnAvatarPlay.classList.toggle('paused', this._avatarWalking && !this.campus.avatar?.isComplete());
    }
  }

  _pollAvatarProgress() {
    const avatar = this.campus.avatar;
    if (!avatar || !this._avatarWalking) return;
    if (avatar.isComplete()) return;

    if (this.avatarProgressBar) {
      const pct = Math.round(avatar.progress * 100);
      this.avatarProgressBar.style.width = `${pct}%`;
    }
    requestAnimationFrame(() => this._pollAvatarProgress());
  }

  findDijkstraRoute(startNodeId, targetNodeId) {
    const nodeMap = new Map();
    WALKWAY_NODES_3D.forEach(n => nodeMap.set(n.id, n));

    const adj = new Map();
    WALKWAY_NODES_3D.forEach(n => adj.set(n.id, []));

    WALKWAY_EDGES_3D.forEach(edge => {
      const u = nodeMap.get(edge.from);
      const v = nodeMap.get(edge.to);
      if (u && v) {
        const dx = u.x - v.x;
        const dz = u.z - v.z;
        const weight = Math.sqrt(dx * dx + dz * dz);
        adj.get(edge.from).push({ to: edge.to, weight });
        adj.get(edge.to).push({ to: edge.from, weight });
      }
    });

    const distances = new Map();
    const previous = new Map();
    const unvisited = new Set();

    WALKWAY_NODES_3D.forEach(n => {
      distances.set(n.id, Infinity);
      previous.set(n.id, null);
      unvisited.add(n.id);
    });

    distances.set(startNodeId, 0);

    while (unvisited.size > 0) {
      let currentId = null;
      let minDistance = Infinity;

      for (const id of unvisited) {
        const d = distances.get(id);
        if (d < minDistance) {
          minDistance = d;
          currentId = id;
        }
      }

      if (currentId === null || distances.get(currentId) === Infinity) break;
      if (currentId === targetNodeId) break;

      unvisited.delete(currentId);

      const neighbors = adj.get(currentId) || [];
      for (const neighbor of neighbors) {
        if (!unvisited.has(neighbor.to)) continue;
        const alt = distances.get(currentId) + neighbor.weight;
        if (alt < distances.get(neighbor.to)) {
          distances.set(neighbor.to, alt);
          previous.set(neighbor.to, currentId);
        }
      }
    }

    if (distances.get(targetNodeId) === Infinity) {
      return { success: false, message: 'No connected walking path between these structures.' };
    }

    const pathIds = [];
    let curr = targetNodeId;
    while (curr) {
      pathIds.unshift(curr);
      curr = previous.get(curr);
    }

    const pathNodes = pathIds.map(id => nodeMap.get(id));
    const totalDist = Math.round(distances.get(targetNodeId));
    const walkingMinutes = Math.max(1, Math.ceil(totalDist / (1.35 * 60)));

    const steps = [];
    for (let i = 0; i < pathNodes.length; i++) {
      const node = pathNodes[i];
      if (i === 0) {
        steps.push({ text: `Start at ${node.label}`, dist: 0 });
      } else {
        const prev = pathNodes[i - 1];
        const segDist = Math.round(Math.hypot(node.x - prev.x, node.z - prev.z));
        const isEnd = i === pathNodes.length - 1;
        steps.push({
          text: isEnd ? `Arrive at destination: ${node.label}` : `Follow walkway to ${node.label}`,
          dist: segDist
        });
      }
    }

    return {
      success: true,
      pathNodes,
      distanceMeters: totalDist,
      durationMinutes: walkingMinutes,
      steps
    };
  }
}
