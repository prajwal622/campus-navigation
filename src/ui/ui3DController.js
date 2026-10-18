import { BUILDINGS_3D, CATEGORIES_3D, WALKWAY_NODES_3D, WALKWAY_EDGES_3D } from '../data/campus3DData.js';

export class UI3DController {
  constructor(campus3D) {
    this.campus = campus3D;

    this.buildings = BUILDINGS_3D;
    this.selectedBuilding = null;
    this.startBuilding = null;
    this.destBuilding = null;
    this.activeRoute = null;

    this.cacheDom();
    this.initEventListeners();
    this.renderCategoryPills();
    this.populateRouteSelects();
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
    this.btnViewGround = document.getElementById('btn-view-ground');
    this.btnViewTop = document.getElementById('btn-view-top');
    this.btnViewReset = document.getElementById('btn-view-reset');
    this.btnToggleLighting = document.getElementById('btn-toggle-lighting');
    this.btnToggleLabels = document.getElementById('btn-toggle-labels');

    // Hover tooltip
    this.hoverTooltip = document.getElementById('hover-tooltip');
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

    // Camera Preset Controls
    this.btnViewOverview.addEventListener('click', () => {
      this.campus.cameraController.setOverviewView(true);
      this.setActiveCameraBtn(this.btnViewOverview);
    });

    this.btnViewGround.addEventListener('click', () => {
      this.campus.cameraController.setGroundView(true);
      this.setActiveCameraBtn(this.btnViewGround);
    });

    this.btnViewTop.addEventListener('click', () => {
      this.campus.cameraController.setTopPlanView(true);
      this.setActiveCameraBtn(this.btnViewTop);
    });

    this.btnViewReset.addEventListener('click', () => {
      this.campus.cameraController.reset();
      this.setActiveCameraBtn(this.btnViewOverview);
    });

    // Lighting Toggle (Day -> Sunset -> Night -> Day)
    const lightingModes = ['day', 'sunset', 'night'];
    let currentModeIdx = 0;
    this.btnToggleLighting.addEventListener('click', () => {
      currentModeIdx = (currentModeIdx + 1) % lightingModes.length;
      const mode = lightingModes[currentModeIdx];
      this.campus.setLightingMode(mode);
      
      const icons = { day: '☀️ Day', sunset: '🌅 Sunset', night: '🌙 Night' };
      this.btnToggleLighting.innerHTML = `<span>${icons[mode]}</span>`;
    });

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
    if (catId === 'all') {
      this.searchDropdown.classList.remove('visible');
      return;
    }

    const filtered = BUILDINGS_3D.filter(b => b.category === catId);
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
      const item = document.createElement('div');
      item.className = 'search-result-item';
      item.innerHTML = `
        <div class="result-title">${bldg.name}</div>
        <div class="result-sub">${bldg.floors} Floors • ${bldg.category.toUpperCase()}</div>
      `;

      item.addEventListener('click', () => {
        this.searchDropdown.classList.remove('visible');
        this.searchInput.value = bldg.name;
        this.campus.selectBuilding(bldg.id, false);
      });

      this.searchDropdown.appendChild(item);
    });
  }

  showBuildingInspector(bldg) {
    this.selectedBuilding = bldg;
    this.inspectorName.textContent = bldg.name;
    this.inspectorCategory.textContent = bldg.category.toUpperCase();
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

    const startBldg = BUILDINGS_3D.find(b => b.id === startId);
    const destBldg = BUILDINGS_3D.find(b => b.id === destId);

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
