import { MAP_DIMENSIONS } from '../data/campusData.js';

export class MapController {
  constructor(options) {
    this.container = options.container; // The outer viewport element
    this.stage = options.stage;         // The transformed 1280x860 layer
    this.mapImage = options.mapImage;
    this.svgLayer = options.svgLayer;
    this.markersLayer = options.markersLayer;
    this.nodesLayer = options.nodesLayer;
    
    // Callbacks
    this.onLocationClick = options.onLocationClick || (() => {});
    this.onMapClick = options.onMapClick || (() => {});
    this.onCoordinateHover = options.onCoordinateHover || (() => {});
    this.onNodeClick = options.onNodeClick || (() => {});

    // State
    this.scale = 1;
    this.minScale = 0.5;
    this.maxScale = 4.0;
    this.translateX = 0;
    this.translateY = 0;
    this.isDragging = false;
    this.dragStartX = 0;
    this.dragStartY = 0;
    this.hasMoved = false;

    // Touch pinch state
    this.initialPinchDistance = null;
    this.initialPinchScale = 1;

    // View options
    this.showLabels = true;
    this.showPathNetwork = false;
    this.editorMode = false;

    // Selected state
    this.selectedLocationId = null;
    this.startLocationId = null;
    this.destinationLocationId = null;

    this.initEvents();
  }

  initEvents() {
    // Mouse Dragging
    this.container.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return; // Primary button only
      this.isDragging = true;
      this.hasMoved = false;
      this.dragStartX = e.clientX - this.translateX;
      this.dragStartY = e.clientY - this.translateY;
      this.container.classList.add('grabbing');
    });

    window.addEventListener('mousemove', (e) => {
      // Coordinate tracking over container
      const rect = this.container.getBoundingClientRect();
      if (
        e.clientX >= rect.left && e.clientX <= rect.right &&
        e.clientY >= rect.top && e.clientY <= rect.bottom
      ) {
        const coords = this.screenToMap(e.clientX, e.clientY);
        this.onCoordinateHover(coords);
      }

      if (!this.isDragging) return;
      this.hasMoved = true;
      this.translateX = e.clientX - this.dragStartX;
      this.translateY = e.clientY - this.dragStartY;
      this.applyTransform();
    });

    window.addEventListener('mouseup', () => {
      if (this.isDragging) {
        this.isDragging = false;
        this.container.classList.remove('grabbing');
      }
    });

    // Click on stage
    this.stage.addEventListener('click', (e) => {
      if (this.hasMoved) return; // Prevent click firing after drag
      // Only fire if directly clicked on image or svg background, not a marker
      if (e.target.closest('.campus-marker') || e.target.closest('.network-node')) {
        return;
      }
      const coords = this.screenToMap(e.clientX, e.clientY);
      this.onMapClick(coords);
    });

    // Mouse Wheel Zoom centered on pointer
    this.container.addEventListener('wheel', (e) => {
      e.preventDefault();
      const zoomFactor = e.deltaY < 0 ? 1.15 : 0.87;
      this.zoomAtScreenPoint(zoomFactor, e.clientX, e.clientY);
    }, { passive: false });

    // Double click to zoom in
    this.container.addEventListener('dblclick', (e) => {
      if (e.target.closest('.campus-marker') || e.target.closest('.network-node')) return;
      this.zoomAtScreenPoint(1.4, e.clientX, e.clientY);
    });

    // Touch Support: Pan & Pinch Zoom
    this.container.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) {
        this.isDragging = true;
        this.hasMoved = false;
        this.dragStartX = e.touches[0].clientX - this.translateX;
        this.dragStartY = e.touches[0].clientY - this.translateY;
      } else if (e.touches.length === 2) {
        this.isDragging = false;
        this.initialPinchDistance = this.getTouchDistance(e.touches);
        this.initialPinchScale = this.scale;
      }
    }, { passive: true });

    this.container.addEventListener('touchmove', (e) => {
      if (e.touches.length === 1 && this.isDragging) {
        this.hasMoved = true;
        this.translateX = e.touches[0].clientX - this.dragStartX;
        this.translateY = e.touches[0].clientY - this.dragStartY;
        this.applyTransform();
      } else if (e.touches.length === 2 && this.initialPinchDistance) {
        const currentDist = this.getTouchDistance(e.touches);
        const factor = currentDist / this.initialPinchDistance;
        const newScale = Math.min(this.maxScale, Math.max(this.minScale, this.initialPinchScale * factor));
        
        // Midpoint of touches
        const midX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
        const midY = (e.touches[0].clientY + e.touches[1].clientY) / 2;
        
        const rect = this.container.getBoundingClientRect();
        const mouseX = midX - rect.left;
        const mouseY = midY - rect.top;
        
        const mapX = (mouseX - this.translateX) / this.scale;
        const mapY = (mouseY - this.translateY) / this.scale;
        
        this.scale = newScale;
        this.translateX = mouseX - mapX * this.scale;
        this.translateY = mouseY - mapY * this.scale;
        this.applyTransform();
      }
    }, { passive: true });

    this.container.addEventListener('touchend', (e) => {
      if (e.touches.length === 0) {
        this.isDragging = false;
        this.initialPinchDistance = null;
      } else if (e.touches.length === 1) {
        this.isDragging = true;
        this.dragStartX = e.touches[0].clientX - this.translateX;
        this.dragStartY = e.touches[0].clientY - this.translateY;
        this.initialPinchDistance = null;
      }
    });

    // Window resize observer
    window.addEventListener('resize', () => {
      this.clampTranslation();
      this.applyTransform();
    });
  }

  getTouchDistance(touches) {
    const dx = touches[0].clientX - touches[1].clientX;
    const dy = touches[0].clientY - touches[1].clientY;
    return Math.sqrt(dx * dx + dy * dy);
  }

  screenToMap(clientX, clientY) {
    const rect = this.container.getBoundingClientRect();
    const screenX = clientX - rect.left;
    const screenY = clientY - rect.top;
    const mapX = Math.round((screenX - this.translateX) / this.scale);
    const mapY = Math.round((screenY - this.translateY) / this.scale);
    return {
      x: Math.max(0, Math.min(MAP_DIMENSIONS.width, mapX)),
      y: Math.max(0, Math.min(MAP_DIMENSIONS.height, mapY))
    };
  }

  zoomAtScreenPoint(factor, clientX, clientY) {
    const rect = this.container.getBoundingClientRect();
    const pointX = clientX - rect.left;
    const pointY = clientY - rect.top;

    const newScale = Math.min(this.maxScale, Math.max(this.minScale, this.scale * factor));
    if (newScale === this.scale) return;

    // Keep point stationary in map coords
    const mapX = (pointX - this.translateX) / this.scale;
    const mapY = (pointY - this.translateY) / this.scale;

    this.scale = newScale;
    this.translateX = pointX - mapX * this.scale;
    this.translateY = pointY - mapY * this.scale;

    this.clampTranslation();
    this.applyTransform();
  }

  zoomIn() {
    const rect = this.container.getBoundingClientRect();
    this.zoomAtScreenPoint(1.25, rect.left + rect.width / 2, rect.top + rect.height / 2);
  }

  zoomOut() {
    const rect = this.container.getBoundingClientRect();
    this.zoomAtScreenPoint(0.8, rect.left + rect.width / 2, rect.top + rect.height / 2);
  }

  resetView() {
    const rect = this.container.getBoundingClientRect();
    const containerW = rect.width;
    const containerH = rect.height;

    // Fit map into container with slight padding
    const scaleX = (containerW - 32) / MAP_DIMENSIONS.width;
    const scaleY = (containerH - 32) / MAP_DIMENSIONS.height;
    this.scale = Math.min(scaleX, scaleY);
    this.scale = Math.min(this.maxScale, Math.max(this.minScale, this.scale));

    // Center map
    this.translateX = (containerW - MAP_DIMENSIONS.width * this.scale) / 2;
    this.translateY = (containerH - MAP_DIMENSIONS.height * this.scale) / 2;

    this.applyTransform();
  }

  clampTranslation() {
    // Keep at least part of the map visible in container
    const rect = this.container.getBoundingClientRect();
    const mapW = MAP_DIMENSIONS.width * this.scale;
    const mapH = MAP_DIMENSIONS.height * this.scale;
    const margin = 100;

    const minX = -mapW + margin;
    const maxX = rect.width - margin;
    const minY = -mapH + margin;
    const maxY = rect.height - margin;

    this.translateX = Math.min(maxX, Math.max(minX, this.translateX));
    this.translateY = Math.min(maxY, Math.max(minY, this.translateY));
  }

  applyTransform() {
    this.stage.style.transform = `translate(${this.translateX}px, ${this.translateY}px) scale(${this.scale})`;
  }

  panTo(x, y, targetScale = null) {
    const rect = this.container.getBoundingClientRect();
    const finalScale = targetScale || Math.max(this.scale, 1.25);
    this.scale = Math.min(this.maxScale, Math.max(this.minScale, finalScale));

    this.translateX = rect.width / 2 - x * this.scale;
    this.translateY = rect.height / 2 - y * this.scale;

    this.stage.style.transition = 'transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1)';
    this.applyTransform();
    setTimeout(() => {
      this.stage.style.transition = 'none';
    }, 450);
  }

  renderMarkers(locations) {
    this.markersLayer.innerHTML = '';

    locations.forEach(loc => {
      const markerEl = document.createElement('div');
      markerEl.className = 'campus-marker';
      markerEl.dataset.id = loc.id;
      markerEl.style.left = `${loc.coordinates.x}px`;
      markerEl.style.top = `${loc.coordinates.y}px`;

      const isSelected = loc.id === this.selectedLocationId;
      const isStart = loc.id === this.startLocationId;
      const isDest = loc.id === this.destinationLocationId;

      if (isSelected) markerEl.classList.add('selected');
      if (isStart) markerEl.classList.add('is-start');
      if (isDest) markerEl.classList.add('is-destination');

      // Pin badge icon
      let badgeContent = `<span class="marker-dot"></span>`;
      if (isStart) {
        badgeContent = `<span class="marker-flag start">A</span>`;
      } else if (isDest) {
        badgeContent = `<span class="marker-flag dest">B</span>`;
      }

      markerEl.innerHTML = `
        <div class="marker-pin ${loc.category || 'other'}">
          ${badgeContent}
          <div class="marker-ripple"></div>
        </div>
        <div class="marker-label ${this.showLabels ? 'visible' : ''}">
          <span class="label-name">${loc.name}</span>
        </div>
      `;

      markerEl.addEventListener('click', (e) => {
        e.stopPropagation();
        this.selectedLocationId = loc.id;
        this.onLocationClick(loc);
        this.renderMarkers(locations);
      });

      this.markersLayer.appendChild(markerEl);
    });
  }

  renderRoute(routeResult) {
    // Clear route elements in SVG
    const existingRoute = this.svgLayer.querySelector('.active-route-group');
    if (existingRoute) existingRoute.remove();

    if (!routeResult || !routeResult.success || !routeResult.coordinates || routeResult.coordinates.length < 2) {
      return;
    }

    const coords = routeResult.coordinates;
    const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    group.setAttribute('class', 'active-route-group');

    // Glow underlay
    const glowPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    const pathD = coords.reduce((acc, pt, i) => `${acc} ${i === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`, '');
    
    glowPath.setAttribute('d', pathD);
    glowPath.setAttribute('class', 'route-glow');
    group.appendChild(glowPath);

    // Main animated route path
    const mainPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    mainPath.setAttribute('d', pathD);
    mainPath.setAttribute('class', 'route-main-line');
    group.appendChild(mainPath);

    // Animated dash walking overlay
    const dashPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    dashPath.setAttribute('d', pathD);
    dashPath.setAttribute('class', 'route-dash-walking');
    group.appendChild(dashPath);

    // Waypoint dots
    coords.forEach((pt, index) => {
      const isFirst = index === 0;
      const isLast = index === coords.length - 1;
      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('cx', pt.x);
      circle.setAttribute('cy', pt.y);
      circle.setAttribute('r', isFirst || isLast ? '6' : '3.5');
      circle.setAttribute('class', isFirst ? 'route-pt-start' : isLast ? 'route-pt-dest' : 'route-pt-way');
      group.appendChild(circle);
    });

    this.svgLayer.appendChild(group);
  }

  clearRoute() {
    const existingRoute = this.svgLayer.querySelector('.active-route-group');
    if (existingRoute) existingRoute.remove();
    this.startLocationId = null;
    this.destinationLocationId = null;
  }

  renderNetwork(nodes, edges) {
    this.nodesLayer.innerHTML = '';
    const existingEdges = this.svgLayer.querySelector('.network-edges-group');
    if (existingEdges) existingEdges.remove();

    if (!this.showPathNetwork && !this.editorMode) {
      return;
    }

    const edgesGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    edgesGroup.setAttribute('class', 'network-edges-group');

    const nodeMap = new Map();
    nodes.forEach(n => nodeMap.set(n.id, n));

    // Render edges
    edges.forEach(edge => {
      const u = nodeMap.get(edge.from);
      const v = nodeMap.get(edge.to);
      if (u && v) {
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', u.x);
        line.setAttribute('y1', u.y);
        line.setAttribute('x2', v.x);
        line.setAttribute('y2', v.y);
        line.setAttribute('class', 'network-edge-line');
        edgesGroup.appendChild(line);
      }
    });

    this.svgLayer.insertBefore(edgesGroup, this.svgLayer.firstChild);

    // Render node handles
    nodes.forEach(node => {
      const nodeEl = document.createElement('div');
      nodeEl.className = 'network-node';
      nodeEl.style.left = `${node.x}px`;
      nodeEl.style.top = `${node.y}px`;
      nodeEl.title = `${node.label || node.id} (${node.x}, ${node.y})`;

      nodeEl.innerHTML = `<span class="node-dot"></span><span class="node-tag">${node.label || node.id}</span>`;
      nodeEl.addEventListener('click', (e) => {
        e.stopPropagation();
        this.onNodeClick(node);
      });

      this.nodesLayer.appendChild(nodeEl);
    });
  }

  toggleLabels(visible) {
    this.showLabels = visible !== undefined ? visible : !this.showLabels;
    const labels = this.markersLayer.querySelectorAll('.marker-label');
    labels.forEach(l => {
      if (this.showLabels) l.classList.add('visible');
      else l.classList.remove('visible');
    });
    return this.showLabels;
  }

  togglePathNetwork(show) {
    this.showPathNetwork = show !== undefined ? show : !this.showPathNetwork;
  }
}
