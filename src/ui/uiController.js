import { CATEGORIES } from '../data/campusData.js';

export class UIController {
  constructor(options) {
    this.storage = options.storageService;
    this.router = options.routerService;
    this.map = options.mapController;

    // State
    this.locations = [];
    this.nodes = [];
    this.edges = [];
    this.selectedCategory = 'all';
    this.searchQuery = '';
    this.selectedLocation = null;
    this.startLocation = null;
    this.destLocation = null;
    this.currentRoute = null;

    // Editor mode state
    this.isPickingLocationCoord = false;
    this.editingLocation = null;

    this.cacheDom();
    this.initEventListeners();
    this.loadData();
  }

  cacheDom() {
    // Tabs & Panels
    this.tabButtons = document.querySelectorAll('.sidebar-tab-btn');
    this.tabPanels = document.querySelectorAll('.tab-panel');

    // Search & Filter
    this.searchInput = document.getElementById('search-input');
    this.categoryFiltersContainer = document.getElementById('category-filters');
    this.locationsList = document.getElementById('locations-list');
    this.locationCountBadge = document.getElementById('location-count-badge');

    // Location Detail Card
    this.locationDetailModal = document.getElementById('location-detail-panel');
    this.detailTitle = document.getElementById('detail-title');
    this.detailCategoryBadge = document.getElementById('detail-category-badge');
    this.detailFloorRoom = document.getElementById('detail-floor-room');
    this.detailDesc = document.getElementById('detail-desc');
    this.detailCoords = document.getElementById('detail-coords');
    this.btnNavTo = document.getElementById('btn-nav-to');
    this.btnNavFrom = document.getElementById('btn-nav-from');
    this.btnEditLocation = document.getElementById('btn-edit-location');
    this.btnCloseDetail = document.getElementById('btn-close-detail');

    // Directions
    this.startSelect = document.getElementById('route-start-select');
    this.destSelect = document.getElementById('route-dest-select');
    this.btnSwapRoute = document.getElementById('btn-swap-route');
    this.btnClearRoute = document.getElementById('btn-clear-route');
    this.routeSummary = document.getElementById('route-summary');
    this.routeDistance = document.getElementById('route-distance');
    this.routeTime = document.getElementById('route-time');
    this.routeStepsContainer = document.getElementById('route-steps-container');
    this.routeErrorMsg = document.getElementById('route-error-msg');

    // Controls
    this.btnZoomIn = document.getElementById('btn-zoom-in');
    this.btnZoomOut = document.getElementById('btn-zoom-out');
    this.btnResetView = document.getElementById('btn-reset-view');
    this.btnToggleLabels = document.getElementById('btn-toggle-labels');
    this.btnToggleNetwork = document.getElementById('btn-toggle-network');
    this.coordReadout = document.getElementById('coord-readout');

    // Sidebar Mobile Toggle
    this.btnToggleSidebar = document.getElementById('btn-toggle-sidebar');
    this.btnCloseSidebar = document.getElementById('btn-close-sidebar');
    this.sidebar = document.getElementById('app-sidebar');
    this.sidebarOverlay = document.getElementById('sidebar-overlay');

    // Editor & Data Management
    this.locationForm = document.getElementById('location-form');
    this.inputLocId = document.getElementById('loc-id');
    this.inputLocName = document.getElementById('loc-name');
    this.selectLocCategory = document.getElementById('loc-category');
    this.inputLocDesc = document.getElementById('loc-desc');
    this.inputLocX = document.getElementById('loc-x');
    this.inputLocY = document.getElementById('loc-y');
    this.inputLocFloor = document.getElementById('loc-floor');
    this.inputLocRoom = document.getElementById('loc-room');
    this.selectLocNode = document.getElementById('loc-node');
    this.btnPickCoord = document.getElementById('btn-pick-coord');
    this.btnCancelEdit = document.getElementById('btn-cancel-edit');
    this.btnSaveLocation = document.getElementById('btn-save-location');
    this.btnDeleteLocation = document.getElementById('btn-delete-location');

    this.btnExportJson = document.getElementById('btn-export-json');
    this.fileImportInput = document.getElementById('file-import-json');
    this.btnImportJson = document.getElementById('btn-import-json');
    this.btnResetData = document.getElementById('btn-reset-data');

    // Toast Container
    this.toastContainer = document.getElementById('toast-container');
  }

  loadData() {
    this.locations = this.storage.getLocations();
    this.nodes = this.storage.getNodes();
    this.edges = this.storage.getEdges();

    this.renderCategoryFilters();
    this.renderLocationsList();
    this.populateLocationSelects();
    this.populateEditorFormNodes();

    this.map.renderMarkers(this.locations);
    this.map.renderNetwork(this.nodes, this.edges);
  }

  initEventListeners() {
    // Tab switching
    this.tabButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        this.tabButtons.forEach(b => b.classList.remove('active'));
        this.tabPanels.forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        const target = btn.dataset.tab;
        const panel = document.getElementById(`panel-${target}`);
        if (panel) panel.classList.add('active');

        // Toggle path network visualization in edit/routes tabs
        if (target === 'editor') {
          this.map.showPathNetwork = true;
          this.map.editorMode = true;
          this.map.renderNetwork(this.nodes, this.edges);
        } else {
          this.map.editorMode = false;
        }
      });
    });

    // Search input
    this.searchInput.addEventListener('input', (e) => {
      this.searchQuery = e.target.value.trim().toLowerCase();
      this.renderLocationsList();
    });

    // Mobile sidebar toggle
    if (this.btnToggleSidebar) {
      this.btnToggleSidebar.addEventListener('click', () => {
        const isOpen = this.sidebar.classList.toggle('open');
        if (this.sidebarOverlay) this.sidebarOverlay.classList.toggle('active', isOpen);
      });
    }

    if (this.btnCloseSidebar) {
      this.btnCloseSidebar.addEventListener('click', () => {
        this.sidebar.classList.remove('open');
        if (this.sidebarOverlay) this.sidebarOverlay.classList.remove('active');
      });
    }

    if (this.sidebarOverlay) {
      this.sidebarOverlay.addEventListener('click', () => {
        this.sidebar.classList.remove('open');
        this.sidebarOverlay.classList.remove('active');
      });
    }

    // Map Controls
    this.btnZoomIn.addEventListener('click', () => this.map.zoomIn());
    this.btnZoomOut.addEventListener('click', () => this.map.zoomOut());
    this.btnResetView.addEventListener('click', () => this.map.resetView());

    this.btnToggleLabels.addEventListener('click', () => {
      const visible = this.map.toggleLabels();
      this.btnToggleLabels.classList.toggle('active', visible);
      this.showToast(visible ? 'Labels enabled' : 'Labels hidden');
    });

    this.btnToggleNetwork.addEventListener('click', () => {
      this.map.togglePathNetwork();
      this.btnToggleNetwork.classList.toggle('active', this.map.showPathNetwork);
      this.map.renderNetwork(this.nodes, this.edges);
      this.showToast(this.map.showPathNetwork ? 'Path Network Visible' : 'Path Network Hidden');
    });

    // Location Detail Panel Actions
    this.btnCloseDetail.addEventListener('click', () => {
      this.hideLocationDetail();
    });

    this.btnNavTo.addEventListener('click', () => {
      if (!this.selectedLocation) return;
      this.setRouteDestination(this.selectedLocation);
      this.switchToTab('directions');
      this.hideLocationDetail();
    });

    this.btnNavFrom.addEventListener('click', () => {
      if (!this.selectedLocation) return;
      this.setRouteStart(this.selectedLocation);
      this.switchToTab('directions');
      this.hideLocationDetail();
    });

    this.btnEditLocation.addEventListener('click', () => {
      if (!this.selectedLocation) return;
      this.openLocationInEditor(this.selectedLocation);
      this.switchToTab('editor');
      this.hideLocationDetail();
    });

    // Route Select Events
    this.startSelect.addEventListener('change', () => this.calculateCurrentRoute());
    this.destSelect.addEventListener('change', () => this.calculateCurrentRoute());

    this.btnSwapRoute.addEventListener('click', () => {
      const temp = this.startSelect.value;
      this.startSelect.value = this.destSelect.value;
      this.destSelect.value = temp;
      this.calculateCurrentRoute();
    });

    this.btnClearRoute.addEventListener('click', () => {
      this.clearCurrentRoute();
    });

    // Editor Form Events
    this.btnPickCoord.addEventListener('click', () => {
      this.isPickingLocationCoord = true;
      this.btnPickCoord.classList.add('picking');
      this.btnPickCoord.textContent = 'Click map to place pin...';
      this.showToast('Click anywhere on the satellite map to position this location');
    });

    this.btnCancelEdit.addEventListener('click', () => {
      this.resetLocationForm();
    });

    this.locationForm.addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleSaveLocation();
    });

    this.btnDeleteLocation.addEventListener('click', () => {
      this.handleDeleteLocation();
    });

    // JSON Data Export/Import/Reset
    this.btnExportJson.addEventListener('click', () => {
      const dataStr = this.storage.exportData();
      const blob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `sgbit_campus_navigation_${Date.now()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      this.showToast('Campus layout exported to JSON file');
    });

    this.btnImportJson.addEventListener('click', () => {
      this.fileImportInput.click();
    });

    this.fileImportInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (evt) => {
        const success = this.storage.importData(evt.target.result);
        if (success) {
          this.loadData();
          this.showToast('Campus layout imported successfully');
        } else {
          this.showToast('Failed to import JSON data. Invalid format.', 'error');
        }
      };
      reader.readAsText(file);
    });

    this.btnResetData.addEventListener('click', () => {
      if (confirm('Reset campus locations and paths to default configuration?')) {
        const defaults = this.storage.resetToDefaults();
        this.locations = defaults.locations;
        this.nodes = defaults.nodes;
        this.edges = defaults.edges;
        this.loadData();
        this.clearCurrentRoute();
        this.map.resetView();
        this.showToast('Campus layout reset to defaults');
      }
    });

    // Map Callback hooks
    this.map.onLocationClick = (loc) => {
      this.showLocationDetail(loc);
    };

    this.map.onMapClick = (coords) => {
      if (this.isPickingLocationCoord) {
        this.inputLocX.value = coords.x;
        this.inputLocY.value = coords.y;
        this.isPickingLocationCoord = false;
        this.btnPickCoord.classList.remove('picking');
        this.btnPickCoord.textContent = '📍 Pick on Map';
        this.showToast(`Coordinates selected: (${coords.x}, ${coords.y})`);
      }
    };

    this.map.onCoordinateHover = (coords) => {
      if (this.coordReadout) {
        this.coordReadout.textContent = `X: ${coords.x} | Y: ${coords.y}`;
      }
    };
  }

  switchToTab(tabName) {
    const tabBtn = document.querySelector(`.sidebar-tab-btn[data-tab="${tabName}"]`);
    if (tabBtn) tabBtn.click();
  }

  renderCategoryFilters() {
    this.categoryFiltersContainer.innerHTML = '';
    CATEGORIES.forEach(cat => {
      const btn = document.createElement('button');
      btn.className = `filter-chip ${this.selectedCategory === cat.id ? 'active' : ''}`;
      btn.dataset.category = cat.id;
      btn.textContent = cat.name;
      btn.addEventListener('click', () => {
        this.selectedCategory = cat.id;
        this.categoryFiltersContainer.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
        btn.classList.add('active');
        this.renderLocationsList();
      });
      this.categoryFiltersContainer.appendChild(btn);
    });
  }

  renderLocationsList() {
    const filtered = this.locations.filter(loc => {
      const matchesCat = this.selectedCategory === 'all' || loc.category === this.selectedCategory;
      const matchesQuery = !this.searchQuery || 
        loc.name.toLowerCase().includes(this.searchQuery) ||
        (loc.description && loc.description.toLowerCase().includes(this.searchQuery)) ||
        (loc.roomNumber && loc.roomNumber.toLowerCase().includes(this.searchQuery));
      return matchesCat && matchesQuery;
    });

    this.locationCountBadge.textContent = `${filtered.length} locations`;
    this.locationsList.innerHTML = '';

    if (filtered.length === 0) {
      this.locationsList.innerHTML = `
        <div class="empty-state">
          <p>No campus locations found matching your search.</p>
        </div>
      `;
      return;
    }

    filtered.forEach(loc => {
      const item = document.createElement('div');
      item.className = `location-item ${this.selectedLocation && this.selectedLocation.id === loc.id ? 'selected' : ''}`;
      
      const catObj = CATEGORIES.find(c => c.id === loc.category) || { name: 'Facility' };

      item.innerHTML = `
        <div class="loc-item-icon ${loc.category}">
          <span>📍</span>
        </div>
        <div class="loc-item-info">
          <h4 class="loc-item-name">${loc.name}</h4>
          <span class="loc-item-cat">${catObj.name}${loc.roomNumber ? ` • ${loc.roomNumber}` : ''}</span>
        </div>
        <div class="loc-item-arrow">
          <span>➔</span>
        </div>
      `;

      item.addEventListener('click', () => {
        this.showLocationDetail(loc);
        this.map.panTo(loc.coordinates.x, loc.coordinates.y);
      });

      this.locationsList.appendChild(item);
    });
  }

  populateLocationSelects() {
    const buildOptions = (placeholder) => {
      let html = `<option value="">${placeholder}</option>`;
      this.locations.forEach(loc => {
        html += `<option value="${loc.id}">${loc.name}</option>`;
      });
      return html;
    };

    const curStart = this.startSelect.value;
    const curDest = this.destSelect.value;

    this.startSelect.innerHTML = buildOptions('-- Choose Starting Point --');
    this.destSelect.innerHTML = buildOptions('-- Choose Destination --');

    if (curStart) this.startSelect.value = curStart;
    if (curDest) this.destSelect.value = curDest;
  }

  populateEditorFormNodes() {
    let html = `<option value="">-- Nearest Path Node (Auto) --</option>`;
    this.nodes.forEach(node => {
      html += `<option value="${node.id}">${node.label || node.id}</option>`;
    });
    this.selectLocNode.innerHTML = html;
  }

  showLocationDetail(loc) {
    this.selectedLocation = loc;
    this.detailTitle.textContent = loc.name;
    
    const catObj = CATEGORIES.find(c => c.id === loc.category) || { name: 'Campus Place' };
    this.detailCategoryBadge.textContent = catObj.name;
    this.detailFloorRoom.textContent = `${loc.floor || 'Ground'} ${loc.roomNumber ? `| ${loc.roomNumber}` : ''}`;
    this.detailDesc.textContent = loc.description || 'No description provided.';
    this.detailCoords.textContent = `Coordinates: (${loc.coordinates.x}, ${loc.coordinates.y})`;

    this.locationDetailModal.classList.add('visible');
    this.renderLocationsList();
  }

  hideLocationDetail() {
    this.selectedLocation = null;
    this.locationDetailModal.classList.remove('visible');
    this.renderLocationsList();
  }

  setRouteStart(location) {
    this.startLocation = location;
    this.startSelect.value = location.id;
    this.calculateCurrentRoute();
  }

  setRouteDestination(location) {
    this.destLocation = location;
    this.destSelect.value = location.id;
    this.calculateCurrentRoute();
  }

  calculateCurrentRoute() {
    const startId = this.startSelect.value;
    const destId = this.destSelect.value;

    this.routeErrorMsg.textContent = '';
    this.routeErrorMsg.style.display = 'none';

    if (!startId || !destId) {
      this.routeSummary.style.display = 'none';
      this.routeStepsContainer.innerHTML = '';
      this.map.clearRoute();
      return;
    }

    if (startId === destId) {
      this.routeErrorMsg.textContent = 'Starting point and destination are the same.';
      this.routeErrorMsg.style.display = 'block';
      this.routeSummary.style.display = 'none';
      this.routeStepsContainer.innerHTML = '';
      this.map.clearRoute();
      return;
    }

    const startLoc = this.locations.find(l => l.id === startId);
    const destLoc = this.locations.find(l => l.id === destId);

    if (!startLoc || !destLoc) return;

    // Resolve node IDs
    let startNodeId = startLoc.nodeId;
    if (!startNodeId) {
      const nearest = this.router.findNearestNode(startLoc.coordinates, this.nodes);
      startNodeId = nearest ? nearest.id : null;
    }

    let destNodeId = destLoc.nodeId;
    if (!destNodeId) {
      const nearest = this.router.findNearestNode(destLoc.coordinates, this.nodes);
      destNodeId = nearest ? nearest.id : null;
    }

    const routeResult = this.router.findRoute(startNodeId, destNodeId, this.nodes, this.edges);

    if (routeResult.success) {
      this.currentRoute = routeResult;
      this.routeSummary.style.display = 'flex';
      this.routeDistance.textContent = `${routeResult.distanceMeters} m`;
      this.routeTime.textContent = `~${routeResult.durationMinutes} min walk`;

      // Set markers state on map
      this.map.startLocationId = startLoc.id;
      this.map.destinationLocationId = destLoc.id;
      this.map.renderMarkers(this.locations);
      this.map.renderRoute(routeResult);

      // Render step-by-step
      this.routeStepsContainer.innerHTML = '';
      routeResult.steps.forEach((step, idx) => {
        const stepEl = document.createElement('div');
        stepEl.className = 'route-step';
        stepEl.innerHTML = `
          <div class="step-num">${idx + 1}</div>
          <div class="step-info">
            <p class="step-text">${step.text}</p>
            ${step.distance > 0 ? `<span class="step-dist">${step.distance} m</span>` : ''}
          </div>
        `;
        this.routeStepsContainer.appendChild(stepEl);
      });

      // Pan to show route
      const midX = (startLoc.coordinates.x + destLoc.coordinates.x) / 2;
      const midY = (startLoc.coordinates.y + destLoc.coordinates.y) / 2;
      this.map.panTo(midX, midY, 1.1);

      this.showToast(`Route found: ${routeResult.distanceMeters}m (~${routeResult.durationMinutes} min walk)`);
    } else {
      this.routeSummary.style.display = 'none';
      this.routeStepsContainer.innerHTML = '';
      this.routeErrorMsg.textContent = routeResult.message;
      this.routeErrorMsg.style.display = 'block';
      this.map.clearRoute();
    }
  }

  clearCurrentRoute() {
    this.startSelect.value = '';
    this.destSelect.value = '';
    this.routeSummary.style.display = 'none';
    this.routeStepsContainer.innerHTML = '';
    this.routeErrorMsg.style.display = 'none';
    this.map.clearRoute();
    this.map.renderMarkers(this.locations);
    this.showToast('Route cleared');
  }

  openLocationInEditor(loc) {
    this.editingLocation = loc;
    this.inputLocId.value = loc.id;
    this.inputLocId.readOnly = true;
    this.inputLocName.value = loc.name;
    this.selectLocCategory.value = loc.category || 'other';
    this.inputLocDesc.value = loc.description || '';
    this.inputLocX.value = loc.coordinates.x;
    this.inputLocY.value = loc.coordinates.y;
    this.inputLocFloor.value = loc.floor || '';
    this.inputLocRoom.value = loc.roomNumber || '';
    this.selectLocNode.value = loc.nodeId || '';

    this.btnDeleteLocation.style.display = 'inline-block';
    this.btnSaveLocation.textContent = 'Update Location';
  }

  resetLocationForm() {
    this.editingLocation = null;
    this.locationForm.reset();
    this.inputLocId.readOnly = false;
    this.btnDeleteLocation.style.display = 'none';
    this.btnSaveLocation.textContent = 'Add Location';
    this.isPickingLocationCoord = false;
    this.btnPickCoord.classList.remove('picking');
    this.btnPickCoord.textContent = '📍 Pick on Map';
  }

  handleSaveLocation() {
    const id = this.inputLocId.value.trim().toLowerCase().replace(/[^a-z0-9_-]/g, '_');
    const name = this.inputLocName.value.trim();
    const category = this.selectLocCategory.value;
    const description = this.inputLocDesc.value.trim();
    const x = parseInt(this.inputLocX.value, 10);
    const y = parseInt(this.inputLocY.value, 10);
    const floor = this.inputLocFloor.value.trim();
    const roomNumber = this.inputLocRoom.value.trim();
    const nodeId = this.selectLocNode.value || null;

    if (!id || !name || isNaN(x) || isNaN(y)) {
      this.showToast('Please provide valid ID, Name, and Map Coordinates.', 'error');
      return;
    }

    const locationObj = {
      id,
      name,
      category,
      description,
      coordinates: { x, y },
      floor,
      roomNumber,
      nodeId
    };

    if (this.editingLocation) {
      this.locations = this.storage.updateLocation(locationObj);
      this.showToast(`Updated location: ${name}`);
    } else {
      const exists = this.locations.some(l => l.id === id);
      if (exists) {
        this.showToast(`Location ID "${id}" already exists. Use a unique ID.`, 'error');
        return;
      }
      this.locations = this.storage.addLocation(locationObj);
      this.showToast(`Added new location: ${name}`);
    }

    this.loadData();
    this.resetLocationForm();
  }

  handleDeleteLocation() {
    if (!this.editingLocation) return;
    if (confirm(`Are you sure you want to delete "${this.editingLocation.name}"?`)) {
      this.locations = this.storage.deleteLocation(this.editingLocation.id);
      this.showToast(`Deleted location: ${this.editingLocation.name}`);
      this.loadData();
      this.resetLocationForm();
    }
  }

  showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast-msg ${type}`;
    toast.textContent = message;
    this.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('fade-out');
      setTimeout(() => toast.remove(), 400);
    }, 3200);
  }
}
