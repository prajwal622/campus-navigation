import { BUILDINGS_3D } from '../data/campus3DData.js';
import { FloorPlanViewer } from './FloorPlanViewer.js';

const CAT_META = {
  academic:  { label: 'Academic',          color: '#38bdf8' },
  admin:     { label: 'Administration',     color: '#f59e0b' },
  labs:      { label: 'Laboratory',         color: '#06b6d4' },
  hostel:    { label: 'Hostel & Residence', color: '#a78bfa' },
  sports:    { label: 'Sports & Grounds',   color: '#4ade80' },
  dining:    { label: 'Canteen & Dining',   color: '#fb923c' },
  spiritual: { label: 'Temple & Sacred',    color: '#fbbf24' },
  gate:      { label: 'Entrance & Parking', color: '#94a3b8' },
};

/**
 * MobileDrawerController
 * Manages the mobile bottom-sheet drawer UX, mobile bottom nav,
 * mobile search bar, and routes all mobile interactions back to
 * the 3D campus and the existing desktop ui3DController.
 */
export class MobileDrawerController {
  constructor(campus3D, ui3DController) {
    this.campus = campus3D;
    this.ui = ui3DController;

    this._drawerOpen    = false;
    this._activeTab     = 'route';
    this._avatarWalking = false;
    this._avatarSpeed   = 1.0;
    this._followCamera  = false;
    this._selectedBuilding = null;

    this._isDragging   = false;
    this._dragStartY   = 0;
    this._dragCurrentY = 0;

    this._cacheDom();
    this._wireEvents();
    this._populateSelects();
    this._syncCameraNavBtns('overview');
    if (this.navLabels && this.campus) {
      this.navLabels.classList.toggle('active', Boolean(this.campus.labelsVisible));
    }
  }

  _cacheDom() {
    this.drawer       = document.getElementById('mobile-bottom-drawer');
    this.scrim        = document.getElementById('mobile-drawer-scrim');
    this.btnClose     = document.getElementById('btn-mobile-drawer-close');
    this.drawerHandle = document.getElementById('mobile-drawer-handle');

    this.tabRoute       = document.getElementById('mob-tab-route');
    this.tabInspector   = document.getElementById('mob-tab-inspector');
    this.panelRoute     = document.getElementById('mob-panel-route');
    this.panelInspector = document.getElementById('mob-panel-inspector');

    this.navOverview = document.getElementById('mob-btn-overview');
    this.navGround   = document.getElementById('mob-btn-ground');
    this.navSitePlan = document.getElementById('mob-btn-siteplan');
    this.navRoute    = document.getElementById('mob-btn-route');
    this.navLabels   = document.getElementById('mob-btn-labels');

    this.mobSelectStart = document.getElementById('mob-route-start');
    this.mobSelectDest  = document.getElementById('mob-route-dest');
    this.mobBtnSwap     = document.getElementById('mob-btn-swap');
    this.mobMetrics     = document.getElementById('mob-route-metrics');
    this.mobDist        = document.getElementById('mob-route-dist');
    this.mobTime        = document.getElementById('mob-route-time');
    this.mobAlert       = document.getElementById('mob-route-alert');
    this.mobSteps       = document.getElementById('mob-route-steps');

    this.mobAvatarControls = document.getElementById('mob-avatar-controls');
    this.mobBtnWalk        = document.getElementById('mob-btn-walk');
    this.mobBtnRestart     = document.getElementById('mob-btn-restart-walk');
    this.mobBtnFollow      = document.getElementById('mob-btn-follow');
    this.mobPlayIcon       = document.getElementById('mob-play-icon');
    this.mobPauseIcon      = document.getElementById('mob-pause-icon');
    this.mobWalkLabel      = document.getElementById('mob-walk-label');
    this.mobProgressBar    = document.getElementById('mob-progress-bar');
    this.mobStatusText     = document.getElementById('mob-status-text');
    this.mobSpeedPills     = document.querySelectorAll('.mob-speed');

    this.mobInspectorEmpty   = document.getElementById('mob-inspector-empty');
    this.mobInspectorContent = document.getElementById('mob-inspector-content');
    this.mobBldgCat          = document.getElementById('mob-bldg-cat');
    this.mobBldgName         = document.getElementById('mob-bldg-name');
    this.mobBldgFloors       = document.getElementById('mob-bldg-floors');
    this.mobBldgDesc         = document.getElementById('mob-bldg-desc');
    this.mobBldgRooms        = document.getElementById('mob-bldg-rooms');
    this.mobBtnNavTo         = document.getElementById('mob-btn-nav-to');
    this.mobBtnNavFrom       = document.getElementById('mob-btn-nav-from');
    this.mobBtnFloorPlan     = document.getElementById('mob-btn-floor-plan');
    this.mobBtnClearInspector = document.getElementById('mob-btn-clear-inspector');

    this.mobSearchInput    = document.getElementById('mobile-search-input');
    this.mobSearchDropdown = document.getElementById('mobile-search-dropdown');
  }

  _wireEvents() {
    if (this.btnClose) this.btnClose.addEventListener('click', () => this.closeDrawer());
    if (this.scrim)    this.scrim.addEventListener('click',    () => this.closeDrawer());

    this._initDragToClose();

    if (this.tabRoute)     this.tabRoute.addEventListener('click',     () => this._switchTab('route'));
    if (this.tabInspector) this.tabInspector.addEventListener('click', () => this._switchTab('inspector'));

    // Bottom nav
    if (this.navOverview) {
      this.navOverview.addEventListener('click', () => {
        this.campus.cameraController.setOverviewView(true);
        this._syncCameraNavBtns('overview');
      });
    }
    if (this.navGround) {
      this.navGround.addEventListener('click', () => {
        this.campus.cameraController.setGroundView(true);
        this._syncCameraNavBtns('ground');
      });
    }
    if (this.navSitePlan) {
      this.navSitePlan.addEventListener('click', () => {
        this.campus.cameraController.setTopPlanView(true);
        this._syncCameraNavBtns('siteplan');
      });
    }
    if (this.navRoute) {
      this.navRoute.addEventListener('click', () => this.openDrawer('route'));
    }
    if (this.navLabels) {
      this.navLabels.addEventListener('click', () => {
        const visible = this.campus.toggleLabels();
        this.navLabels.classList.toggle('active', visible);
      });
    }

    // Route selects
    if (this.mobSelectStart) this.mobSelectStart.addEventListener('change', () => this._calculateMobileRoute());
    if (this.mobSelectDest)  this.mobSelectDest.addEventListener('change',  () => this._calculateMobileRoute());
    if (this.mobBtnSwap) {
      this.mobBtnSwap.addEventListener('click', () => {
        const tmp = this.mobSelectStart.value;
        this.mobSelectStart.value = this.mobSelectDest.value;
        this.mobSelectDest.value = tmp;
        this._calculateMobileRoute();
      });
    }

    // Avatar
    if (this.mobBtnWalk) {
      this.mobBtnWalk.addEventListener('click', () => {
        const av = this.campus.avatar;
        if (!av) return;
        if (!this._avatarWalking) { this._startMobileWalk(); }
        else if (av.isComplete()) { this._startMobileWalk(); }
        else { const p = av.togglePause(); this._setMobilePlayState(!p); }
      });
    }
    if (this.mobBtnRestart) this.mobBtnRestart.addEventListener('click', () => this._startMobileWalk());
    if (this.mobBtnFollow) {
      this.mobBtnFollow.addEventListener('click', () => {
        this._followCamera = !this._followCamera;
        this.mobBtnFollow.classList.toggle('active', this._followCamera);
        if (this.campus.avatar) this.campus.avatar.setFollowCamera(this._followCamera);
      });
    }
    if (this.mobSpeedPills) {
      this.mobSpeedPills.forEach(p => {
        p.addEventListener('click', () => {
          this.mobSpeedPills.forEach(x => x.classList.remove('active'));
          p.classList.add('active');
          this._avatarSpeed = parseFloat(p.dataset.speed);
          if (this.campus.avatar) this.campus.avatar.setSpeed(this._avatarSpeed);
        });
      });
    }

    // Inspector actions
    if (this.mobBtnNavTo) {
      this.mobBtnNavTo.addEventListener('click', () => {
        if (!this._selectedBuilding) return;
        this._switchTab('route');
        if (this.mobSelectDest) this.mobSelectDest.value = this._selectedBuilding.id;
        this._calculateMobileRoute();
      });
    }
    if (this.mobBtnNavFrom) {
      this.mobBtnNavFrom.addEventListener('click', () => {
        if (!this._selectedBuilding) return;
        this._switchTab('route');
        if (this.mobSelectStart) this.mobSelectStart.value = this._selectedBuilding.id;
        this._calculateMobileRoute();
      });
    }
    if (this.mobBtnClearInspector) {
      this.mobBtnClearInspector.addEventListener('click', () => {
        this._selectedBuilding = null;
        this.campus.clearSelection();
        this._showInspectorEmpty();
      });
    }
    if (this.mobBtnFloorPlan) {
      this.mobBtnFloorPlan.addEventListener('click', () => {
        if (!this._selectedBuilding || !FloorPlanViewer.hasFloorPlan(this._selectedBuilding.id)) return;
        const viewer = this.ui && this.ui._floorPlanViewer;
        if (viewer) {
          viewer.open(this._selectedBuilding.id, this._selectedBuilding.name);
        }
      });
    }

    // Isolate mobile search & drawer events so touches never leak to 3D canvas
    ['.mobile-search-bar', '.mobile-bottom-nav', '#mobile-bottom-drawer'].forEach(sel => {
      const el = document.querySelector(sel);
      if (!el) return;
      ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'wheel', 'touchstart', 'touchmove', 'touchend'].forEach(evt => {
        el.addEventListener(evt, (e) => e.stopPropagation(), { passive: true });
      });
    });

    // Mobile search
    if (this.mobSearchInput) {
      this.mobSearchInput.addEventListener('input', e => this._handleMobileSearch(e.target.value.trim().toLowerCase()));
      this.mobSearchInput.addEventListener('focus', () => {
        if (this.mobSearchInput.value.trim().length > 0) this.mobSearchDropdown.classList.add('visible');
      });
    }
    document.addEventListener('click', e => {
      if (!e.target.closest('.mobile-search-bar') && this.mobSearchDropdown) {
        this.mobSearchDropdown.classList.remove('visible');
      }
    });

    // Augment campus callbacks
    const prevSelect   = this.campus.callbacks.onBuildingSelect;
    const prevDeselect = this.campus.callbacks.onBuildingDeselect;
    this.campus.callbacks.onBuildingSelect = (b) => {
      if (prevSelect) prevSelect(b);
      this._onBuildingSelected(b);
    };
    this.campus.callbacks.onBuildingDeselect = () => {
      if (prevDeselect) prevDeselect();
      this._onBuildingDeselected();
    };
  }

  _initDragToClose() {
    if (!this.drawerHandle || !this.drawer) return;
    this.drawerHandle.addEventListener('touchstart', e => {
      this._isDragging = true;
      this._dragStartY = e.touches[0].clientY;
      this._dragCurrentY = 0;
      this.drawer.style.transition = 'none';
    }, { passive: true });
    this.drawerHandle.addEventListener('touchmove', e => {
      if (!this._isDragging) return;
      const dy = e.touches[0].clientY - this._dragStartY;
      if (dy < 0) return;
      this._dragCurrentY = dy;
      this.drawer.style.transform = `translateY(${dy}px)`;
    }, { passive: true });
    this.drawerHandle.addEventListener('touchend', () => {
      if (!this._isDragging) return;
      this._isDragging = false;
      this.drawer.style.transition = '';
      if (this._dragCurrentY > 90) {
        this.closeDrawer();
      } else {
        this.drawer.style.transform = '';
      }
      this._dragCurrentY = 0;
    }, { passive: true });
  }

  openDrawer(tab = 'route') {
    this._switchTab(tab);
    this._drawerOpen = true;
    this.drawer.style.transform = '';
    this.drawer.classList.add('open');
    this.scrim.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  closeDrawer() {
    this._drawerOpen = false;
    this.drawer.style.transform = '';
    this.drawer.classList.remove('open');
    this.scrim.classList.remove('open');
    document.body.style.overflow = '';
  }

  isOpen() { return this._drawerOpen; }

  _switchTab(tab) {
    this._activeTab = tab;
    const isRoute = tab === 'route';
    if (this.tabRoute)     this.tabRoute.classList.toggle('active', isRoute);
    if (this.tabInspector) this.tabInspector.classList.toggle('active', !isRoute);
    if (this.tabRoute)     this.tabRoute.setAttribute('aria-selected', String(isRoute));
    if (this.tabInspector) this.tabInspector.setAttribute('aria-selected', String(!isRoute));
    if (this.panelRoute)     this.panelRoute.classList.toggle('active', isRoute);
    if (this.panelInspector) this.panelInspector.classList.toggle('active', !isRoute);
  }

  _onBuildingSelected(bldg) {
    if (!this._isMobileWidth()) return;
    this._selectedBuilding = bldg;
    const catMeta = CAT_META[bldg.category] || { label: bldg.category, color: '#94a3b8' };
    if (this.mobBldgCat) {
      this.mobBldgCat.textContent = catMeta.label;
      this.mobBldgCat.style.color = catMeta.color;
      this.mobBldgCat.style.borderColor = catMeta.color + '55';
      this.mobBldgCat.style.backgroundColor = catMeta.color + '18';
    }
    if (this.mobBldgName)   this.mobBldgName.textContent   = bldg.name;
    if (this.mobBldgFloors) this.mobBldgFloors.textContent = `${bldg.floors} Floors (Height: ${bldg.height}m)`;
    if (this.mobBldgDesc)   this.mobBldgDesc.textContent   = bldg.description;
    if (this.mobBldgRooms) {
      this.mobBldgRooms.innerHTML = '';
      (bldg.rooms || []).forEach(r => {
        const tag = document.createElement('span');
        tag.className = 'room-tag';
        tag.textContent = r;
        this.mobBldgRooms.appendChild(tag);
      });
    }
    if (this.mobBtnFloorPlan) {
      const hasFP = FloorPlanViewer.hasFloorPlan(bldg.id);
      this.mobBtnFloorPlan.classList.toggle('fp-unavailable', !hasFP);
      this.mobBtnFloorPlan.title = hasFP ? `View ${bldg.name} floor plan` : 'Floor plan not available';
    }
    this._showInspectorContent();
    this.openDrawer('inspector');
  }

  _onBuildingDeselected() {
    if (!this._isMobileWidth()) return;
    this._selectedBuilding = null;
    this._showInspectorEmpty();
  }

  _showInspectorEmpty() {
    if (this.mobInspectorEmpty)   this.mobInspectorEmpty.style.display = 'block';
    if (this.mobInspectorContent) this.mobInspectorContent.style.display = 'none';
  }

  _showInspectorContent() {
    if (this.mobInspectorEmpty)   this.mobInspectorEmpty.style.display = 'none';
    if (this.mobInspectorContent) this.mobInspectorContent.style.display = 'block';
  }

  _populateSelects() {
    const buildOptions = (ph) => {
      let h = `<option value="">${ph}</option>`;
      BUILDINGS_3D.forEach(b => { h += `<option value="${b.id}">${b.name}</option>`; });
      return h;
    };
    if (this.mobSelectStart) this.mobSelectStart.innerHTML = buildOptions('-- Choose Start --');
    if (this.mobSelectDest)  this.mobSelectDest.innerHTML  = buildOptions('-- Choose Destination --');
  }

  _calculateMobileRoute() {
    const startId = this.mobSelectStart?.value;
    const destId  = this.mobSelectDest?.value;
    if (this.mobAlert) this.mobAlert.style.display = 'none';

    if (!startId || !destId) {
      if (this.mobMetrics) this.mobMetrics.style.display = 'none';
      if (this.mobSteps)   this.mobSteps.innerHTML = '';
      if (this.mobAvatarControls) this.mobAvatarControls.style.display = 'none';
      this.campus.clearRoute();
      return;
    }
    if (startId === destId) {
      if (this.mobAlert) { this.mobAlert.textContent = 'Start and destination are the same.'; this.mobAlert.style.display = 'block'; }
      if (this.mobMetrics) this.mobMetrics.style.display = 'none';
      this.campus.clearRoute();
      return;
    }

    const startBldg = BUILDINGS_3D.find(b => b.id === startId);
    const destBldg  = BUILDINGS_3D.find(b => b.id === destId);
    if (!startBldg || !destBldg) return;

    const result = this.ui.findDijkstraRoute(startBldg.nodeId, destBldg.nodeId);

    if (result.success) {
      if (this.mobMetrics) this.mobMetrics.style.display = 'flex';
      if (this.mobDist)    this.mobDist.textContent = `${result.distanceMeters} m`;
      if (this.mobTime)    this.mobTime.textContent = `~${result.durationMinutes} min walk`;
      this.campus.displayRoute(result.pathNodes);

      if (this.mobAvatarControls) {
        this.mobAvatarControls.style.display = 'block';
        this._avatarWalking = false;
        this._setMobilePlayState(false);
        if (this.mobProgressBar) this.mobProgressBar.style.width = '0%';
        if (this.mobStatusText)  { this.mobStatusText.textContent = 'Ready to walk'; this.mobStatusText.className = 'avatar-status-text'; }
      }

      if (this.mobSteps) {
        this.mobSteps.innerHTML = '';
        result.steps.forEach((step, idx) => {
          const item = document.createElement('div');
          item.className = 'route-step-item';
          item.innerHTML = `<div class="step-badge">${idx + 1}</div><div class="step-detail"><span class="step-instruction">${step.text}</span>${step.dist > 0 ? `<span class="step-distance">${step.dist} m</span>` : ''}</div>`;
          this.mobSteps.appendChild(item);
        });
      }

      this.campus.cameraController.setOverviewView(true);
      this._syncCameraNavBtns('overview');
    } else {
      if (this.mobAlert) { this.mobAlert.textContent = result.message || 'No route found.'; this.mobAlert.style.display = 'block'; }
      if (this.mobMetrics) this.mobMetrics.style.display = 'none';
      if (this.mobSteps)   this.mobSteps.innerHTML = '';
      if (this.mobAvatarControls) this.mobAvatarControls.style.display = 'none';
      this.campus.clearRoute();
    }
  }

  _startMobileWalk() {
    const av = this.campus.avatar;
    if (!av) return;
    av.setSpeed(this._avatarSpeed);
    av.setFollowCamera(this._followCamera);
    av.onComplete = () => {
      this._avatarWalking = false;
      this._setMobilePlayState(false);
      if (this.mobStatusText) { this.mobStatusText.textContent = '🎉 Arrived!'; this.mobStatusText.className = 'avatar-status-text arrived'; }
      if (this.mobProgressBar) this.mobProgressBar.style.width = '100%';
    };
    this.campus.startAvatarWalk({ speed: this._avatarSpeed, followCamera: this._followCamera });
    this._avatarWalking = true;
    this._setMobilePlayState(true);
    if (this.mobStatusText) { this.mobStatusText.textContent = 'Walking...'; this.mobStatusText.className = 'avatar-status-text walking'; }
    this._pollProgress();
  }

  _setMobilePlayState(playing) {
    if (!this.mobPlayIcon || !this.mobPauseIcon) return;
    this.mobPlayIcon.style.display  = playing ? 'none'  : 'block';
    this.mobPauseIcon.style.display = playing ? 'block' : 'none';
    if (this.mobWalkLabel) this.mobWalkLabel.textContent =
      playing ? 'Pause'
      : (this._avatarWalking && this.campus.avatar && !this.campus.avatar.isComplete() ? 'Resume' : 'Walk Route');
    if (this.mobBtnWalk) this.mobBtnWalk.classList.toggle('paused', this._avatarWalking && !this.campus.avatar?.isComplete() && !playing);
  }

  _pollProgress() {
    const av = this.campus.avatar;
    if (!av || !this._avatarWalking || av.isComplete()) return;
    if (this.mobProgressBar) this.mobProgressBar.style.width = `${Math.round(av.progress * 100)}%`;
    requestAnimationFrame(() => this._pollProgress());
  }

  _handleMobileSearch(query) {
    if (!query) { this.mobSearchDropdown.classList.remove('visible'); return; }
    const isSteamh = query.includes('steamh');
    const results = BUILDINGS_3D.filter(b =>
      b.name.toLowerCase().includes(query) ||
      (b.shortName && b.shortName.toLowerCase().includes(query)) ||
      b.description.toLowerCase().includes(query) ||
      (isSteamh && b.id === 'puc_building') ||
      (b.rooms && b.rooms.some(r => r.toLowerCase().includes(query)))
    );
    this._renderMobileSearchResults(results);
    this.mobSearchDropdown.classList.add('visible');
  }

  _renderMobileSearchResults(results) {
    this.mobSearchDropdown.innerHTML = '';
    if (results.length === 0) { this.mobSearchDropdown.innerHTML = `<div class="search-empty">No matching buildings found</div>`; return; }
    results.forEach(bldg => {
      const catMeta = CAT_META[bldg.category] || { label: bldg.category, color: '#94a3b8' };
      const item = document.createElement('div');
      item.className = 'search-result-item';
      item.style.cssText = `border-left: 3px solid ${catMeta.color}55; padding-left: 10px;`;
      item.innerHTML = `<div class="result-title">${bldg.name}</div><div class="result-sub" style="color:${catMeta.color}cc">${bldg.floors} Floors • ${catMeta.label}</div>`;
      item.addEventListener('click', () => {
        this.mobSearchDropdown.classList.remove('visible');
        if (this.mobSearchInput) this.mobSearchInput.value = bldg.name;
        this.campus.selectBuilding(bldg.id, true);
      });
      this.mobSearchDropdown.appendChild(item);
    });
  }

  _syncCameraNavBtns(active) {
    [
      ['overview', this.navOverview],
      ['ground',   this.navGround],
      ['siteplan', this.navSitePlan],
    ].forEach(([k, btn]) => { if (btn) btn.classList.toggle('active', k === active); });
  }

  _isMobileWidth() { return window.innerWidth <= 640; }
}
