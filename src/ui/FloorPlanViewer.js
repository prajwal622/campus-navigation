/**
 * FloorPlanViewer.js
 * Interactive SVG floor plan viewer for SGBIT campus buildings.
 * Renders room layouts per floor in a full-screen modal with:
 *  - Floor selector tabs
 *  - Room hover tooltips
 *  - Room click highlights
 *  - Pan & zoom via wheel/touch
 *  - Animated entrance transition
 *  - Legend panel
 */
import { FLOOR_PLANS, FLOOR_PLAN_LEGEND } from '../data/floorPlanData.js';

// SVG viewport dimensions (logical, rooms are defined in this space)
const SVG_W = 560;
const SVG_H = 420;

// Compass directions for building orientation label
const COMPASS_LABELS = ['N', 'E', 'S', 'W'];

export class FloorPlanViewer {
  constructor() {
    this._modalEl = null;
    this._svgEl = null;
    this._currentBuilding = null;
    this._currentFloorIdx = 0;
    this._hoveredRoom = null;
    this._selectedRoom = null;

    // Pan / zoom state
    this._scale = 1;
    this._tx = 0;
    this._ty = 0;
    this._isPanning = false;
    this._panStart = null;

    this._buildDOM();
    this._attachEvents();
  }

  // ─── DOM Construction ─────────────────────────────────────────────────────

  _buildDOM() {
    // ── Modal Overlay ────────────────────────────────────────────────────────
    const modal = document.createElement('div');
    modal.id = 'floor-plan-modal';
    modal.className = 'fp-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Building Floor Plan');
    modal.style.display = 'none';

    modal.innerHTML = `
      <div class="fp-card" id="fp-card">
        <!-- Header ─────────────────────────────────────────── -->
        <div class="fp-header">
          <div class="fp-header-left">
            <div class="fp-header-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="3" width="18" height="18" rx="1"/>
                <path d="M3 9h18M3 15h18M9 3v18M15 3v18"/>
              </svg>
            </div>
            <div>
              <div class="fp-bldg-name" id="fp-bldg-name">Building Name</div>
              <div class="fp-bldg-sub" id="fp-bldg-sub">Floor Plan</div>
            </div>
          </div>
          <div class="fp-header-right">
            <button class="fp-zoom-btn" id="fp-zoom-in" title="Zoom In">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                <line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/>
              </svg>
            </button>
            <button class="fp-zoom-btn" id="fp-zoom-out" title="Zoom Out">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                <line x1="8" y1="11" x2="14" y2="11"/>
              </svg>
            </button>
            <button class="fp-zoom-btn" id="fp-zoom-reset" title="Reset View">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-4.95"/>
              </svg>
            </button>
            <button class="fp-close-btn" id="fp-close-btn" aria-label="Close Floor Plan">✕</button>
          </div>
        </div>

        <!-- Floor Selector Tabs ─────────────────────────────── -->
        <div class="fp-floor-tabs" id="fp-floor-tabs" role="tablist"></div>

        <!-- Main Body ─────────────────────────────────────────── -->
        <div class="fp-body">
          <!-- SVG Viewport ─────────────────────── -->
          <div class="fp-svg-wrap" id="fp-svg-wrap">
            <svg class="fp-svg" id="fp-svg"
              viewBox="0 0 ${SVG_W} ${SVG_H}"
              xmlns="http://www.w3.org/2000/svg">

              <!-- Background grid -->
              <defs>
                <pattern id="fp-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(148,163,184,0.12)" stroke-width="0.5"/>
                </pattern>
                <filter id="fp-room-glow">
                  <feGaussianBlur stdDeviation="2" result="blur"/>
                  <feComposite in="SourceGraphic" in2="blur" operator="over"/>
                </filter>
              </defs>
              <rect width="${SVG_W}" height="${SVG_H}" fill="url(#fp-grid)" rx="6"/>

              <!-- Building outline -->
              <rect id="fp-building-outline"
                x="18" y="18" width="${SVG_W-36}" height="${SVG_H-36}"
                fill="rgba(30,41,59,0.4)" stroke="rgba(148,163,184,0.3)"
                stroke-width="1.5" rx="4"/>

              <!-- Rooms layer -->
              <g id="fp-rooms-layer"></g>

              <!-- Compass Rose (top-right) -->
              <g transform="translate(${SVG_W-30},30)">
                <circle r="16" fill="rgba(15,23,42,0.7)" stroke="rgba(148,163,184,0.3)" stroke-width="1"/>
                <text y="-8" text-anchor="middle" fill="#38bdf8" font-size="7" font-family="Inter,sans-serif" font-weight="700">N</text>
                <text y="12" text-anchor="middle" fill="rgba(148,163,184,0.7)" font-size="6" font-family="Inter,sans-serif">S</text>
                <text x="9" y="3" text-anchor="middle" fill="rgba(148,163,184,0.7)" font-size="6" font-family="Inter,sans-serif">E</text>
                <text x="-9" y="3" text-anchor="middle" fill="rgba(148,163,184,0.7)" font-size="6" font-family="Inter,sans-serif">W</text>
                <line x1="0" y1="-6" x2="0" y2="-12" stroke="#38bdf8" stroke-width="1.5" stroke-linecap="round"/>
                <line x1="0" y1="6" x2="0" y2="12" stroke="rgba(148,163,184,0.5)" stroke-width="1" stroke-linecap="round"/>
              </g>
            </svg>

            <!-- Room tooltip ─────────────────────────────────── -->
            <div class="fp-room-tooltip" id="fp-room-tooltip"></div>
          </div>

          <!-- Sidebar ──────────────────────────────── -->
          <div class="fp-sidebar">
            <!-- Selected Room Info -->
            <div class="fp-room-info-panel" id="fp-room-info-panel">
              <div class="fp-room-info-icon" id="fp-room-info-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                  <rect x="3" y="3" width="18" height="18" rx="2"/>
                  <path d="M9 3v18M3 9h6M3 15h6"/>
                </svg>
              </div>
              <div class="fp-room-info-content">
                <div class="fp-room-info-name" id="fp-room-info-name">Tap a room to inspect</div>
                <div class="fp-room-info-hint" id="fp-room-info-hint">Click any shaded area on the floor plan</div>
              </div>
            </div>

            <!-- Room Count -->
            <div class="fp-stat-row" id="fp-stat-row">
              <div class="fp-stat">
                <span class="fp-stat-num" id="fp-stat-rooms">—</span>
                <span class="fp-stat-label">Rooms</span>
              </div>
              <div class="fp-stat">
                <span class="fp-stat-num" id="fp-stat-floor">—</span>
                <span class="fp-stat-label">Floor</span>
              </div>
              <div class="fp-stat">
                <span class="fp-stat-num" id="fp-stat-total">—</span>
                <span class="fp-stat-label">Total Floors</span>
              </div>
            </div>

            <!-- Legend ─────────────────────────────── -->
            <div class="fp-legend">
              <div class="fp-legend-title">Room Categories</div>
              <div class="fp-legend-list" id="fp-legend-list"></div>
            </div>
          </div>
        </div>

        <!-- Footer hint ────────────────────────────────────────── -->
        <div class="fp-footer">
          <span>🖱 Scroll to zoom &nbsp;·&nbsp; Drag to pan &nbsp;·&nbsp; Click room to inspect</span>
        </div>
      </div>
    `;

    document.body.appendChild(modal);
    this._modalEl = modal;

    // Cache key elements
    this._cardEl      = document.getElementById('fp-card');
    this._svgEl       = document.getElementById('fp-svg');
    this._roomsLayer  = document.getElementById('fp-rooms-layer');
    this._floorTabs   = document.getElementById('fp-floor-tabs');
    this._bldgNameEl  = document.getElementById('fp-bldg-name');
    this._bldgSubEl   = document.getElementById('fp-bldg-sub');
    this._tooltipEl   = document.getElementById('fp-room-tooltip');
    this._svgWrap     = document.getElementById('fp-svg-wrap');
    this._roomInfoName = document.getElementById('fp-room-info-name');
    this._roomInfoHint = document.getElementById('fp-room-info-hint');
    this._roomInfoIcon = document.getElementById('fp-room-info-icon');
    this._statRooms   = document.getElementById('fp-stat-rooms');
    this._statFloor   = document.getElementById('fp-stat-floor');
    this._statTotal   = document.getElementById('fp-stat-total');
    this._legendList  = document.getElementById('fp-legend-list');

    this._buildLegend();
  }

  _buildLegend() {
    this._legendList.innerHTML = FLOOR_PLAN_LEGEND.map(item => `
      <div class="fp-legend-item">
        <span class="fp-legend-swatch" style="background:${item.color}; border: 1px solid ${item.color.replace('0.', '0.6').replace('rgba', 'rgba')}"></span>
        <span class="fp-legend-label">${item.label}</span>
      </div>
    `).join('');
  }

  // ─── Event Wiring ──────────────────────────────────────────────────────────

  _attachEvents() {
    // Close button
    document.getElementById('fp-close-btn').addEventListener('click', () => this.close());

    // Click outside card to close
    this._modalEl.addEventListener('click', (e) => {
      if (e.target === this._modalEl) this.close();
    });

    // ESC key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this._modalEl.style.display !== 'none') {
        this.close();
      }
    });

    // Zoom buttons
    document.getElementById('fp-zoom-in').addEventListener('click', () => this._zoom(1.3));
    document.getElementById('fp-zoom-out').addEventListener('click', () => this._zoom(1/1.3));
    document.getElementById('fp-zoom-reset').addEventListener('click', () => this._resetView());

    // Mouse wheel zoom
    this._svgWrap.addEventListener('wheel', (e) => {
      e.preventDefault();
      const delta = e.deltaY > 0 ? 1/1.15 : 1.15;
      this._zoom(delta, e.clientX, e.clientY);
    }, { passive: false });

    // Mouse pan
    this._svgWrap.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return;
      this._isPanning = true;
      this._panStart = { x: e.clientX - this._tx, y: e.clientY - this._ty };
      this._svgWrap.style.cursor = 'grabbing';
    });
    window.addEventListener('mousemove', (e) => {
      if (!this._isPanning) return;
      this._tx = e.clientX - this._panStart.x;
      this._ty = e.clientY - this._panStart.y;
      this._applyTransform();
    });
    window.addEventListener('mouseup', () => {
      this._isPanning = false;
      this._svgWrap.style.cursor = 'grab';
    });

    // Touch pinch-zoom + pan (supports smooth 2-finger pan+zoom and 2→1 finger transitions)
    let lastTouchDist = null;
    let lastTouchMid = null;
    this._svgWrap.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) {
        this._isPanning = true;
        this._panStart = { x: e.touches[0].clientX - this._tx, y: e.touches[0].clientY - this._ty };
        lastTouchDist = null;
        lastTouchMid = null;
      } else if (e.touches.length === 2) {
        this._isPanning = false;
        lastTouchDist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        lastTouchMid = {
          x: (e.touches[0].clientX + e.touches[1].clientX) / 2,
          y: (e.touches[0].clientY + e.touches[1].clientY) / 2,
        };
      }
    }, { passive: true });

    this._svgWrap.addEventListener('touchmove', (e) => {
      e.preventDefault();
      if (e.touches.length === 1 && this._isPanning && this._panStart) {
        this._tx = e.touches[0].clientX - this._panStart.x;
        this._ty = e.touches[0].clientY - this._panStart.y;
        this._applyTransform();
      } else if (e.touches.length === 2 && lastTouchDist !== null && lastTouchDist > 0) {
        const dist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        const factor = dist / lastTouchDist;
        const mid = {
          x: (e.touches[0].clientX + e.touches[1].clientX) / 2,
          y: (e.touches[0].clientY + e.touches[1].clientY) / 2,
        };
        if (lastTouchMid) {
          this._tx += mid.x - lastTouchMid.x;
          this._ty += mid.y - lastTouchMid.y;
        }
        this._zoom(factor, mid.x, mid.y);
        lastTouchDist = dist;
        lastTouchMid = mid;
      }
    }, { passive: false });

    this._svgWrap.addEventListener('touchend', (e) => {
      if (e.touches.length === 1) {
        this._isPanning = true;
        this._panStart = { x: e.touches[0].clientX - this._tx, y: e.touches[0].clientY - this._ty };
        lastTouchDist = null;
        lastTouchMid = null;
      } else if (e.touches.length === 0) {
        this._isPanning = false;
        this._panStart = null;
        lastTouchDist = null;
        lastTouchMid = null;
      }
    });

    this._svgWrap.addEventListener('touchcancel', () => {
      this._isPanning = false;
      this._panStart = null;
      lastTouchDist = null;
      lastTouchMid = null;
    });
  }

  // ─── Pan / Zoom Helpers ────────────────────────────────────────────────────

  _zoom(factor, cx, cy) {
    const wrap = this._svgWrap.getBoundingClientRect();
    const ox = (cx !== undefined ? cx : wrap.left + wrap.width / 2) - wrap.left;
    const oy = (cy !== undefined ? cy : wrap.top + wrap.height / 2) - wrap.top;

    const newScale = Math.min(Math.max(this._scale * factor, 0.5), 5);
    const sf = newScale / this._scale;
    this._tx = ox - sf * (ox - this._tx);
    this._ty = oy - sf * (oy - this._ty);
    this._scale = newScale;
    this._applyTransform();
  }

  _resetView() {
    this._scale = 1;
    this._tx = 0;
    this._ty = 0;
    this._applyTransform();
  }

  _applyTransform() {
    this._svgEl.style.transform = `translate(${this._tx}px, ${this._ty}px) scale(${this._scale})`;
    this._svgEl.style.transformOrigin = '0 0';
  }

  // ─── Public API ───────────────────────────────────────────────────────────

  /** Open the viewer for a building. */
  open(buildingId, buildingName) {
    const plan = FLOOR_PLANS[buildingId];
    if (!plan) {
      console.warn(`[FloorPlanViewer] No floor plan data for: ${buildingId}`);
      return false;
    }

    this._currentBuilding = plan;
    this._currentFloorIdx = 0;
    this._selectedRoom = null;
    this._resetView();

    this._bldgNameEl.textContent = plan.name || buildingName;
    this._bldgSubEl.textContent = `${plan.floors.length} Floor${plan.floors.length !== 1 ? 's' : ''}`;

    this._buildFloorTabs(plan.floors);
    this._renderFloor(0);
    this._updateStats(0, plan.floors.length);
    this._resetRoomInfo();

    // Animate in
    this._modalEl.style.display = 'flex';
    requestAnimationFrame(() => {
      this._modalEl.classList.add('fp-visible');
    });

    return true;
  }

  /** Close the viewer. */
  close() {
    this._modalEl.classList.remove('fp-visible');
    setTimeout(() => {
      this._modalEl.style.display = 'none';
    }, 280);
  }

  /** Returns true if a floor plan exists for this building. */
  static hasFloorPlan(buildingId) {
    return !!FLOOR_PLANS[buildingId];
  }

  // ─── Floor Tabs ───────────────────────────────────────────────────────────

  _buildFloorTabs(floors) {
    this._floorTabs.innerHTML = '';
    floors.forEach((floor, idx) => {
      const btn = document.createElement('button');
      btn.className = `fp-floor-tab ${idx === 0 ? 'active' : ''}`;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');

      // Floor icon
      const floorNum = floor.level === 0 ? 'G' : floor.level;
      btn.innerHTML = `
        <span class="fp-tab-num">${floorNum}</span>
        <span class="fp-tab-label">${floor.label}</span>
      `;
      btn.addEventListener('click', () => {
        this._floorTabs.querySelectorAll('.fp-floor-tab').forEach(t => {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        this._currentFloorIdx = idx;
        this._selectedRoom = null;
        this._resetView();
        this._renderFloor(idx);
        this._updateStats(idx, floors.length);
        this._resetRoomInfo();
      });

      this._floorTabs.appendChild(btn);
    });
  }

  // ─── Floor Rendering ──────────────────────────────────────────────────────

  _renderFloor(floorIdx) {
    const floor = this._currentBuilding.floors[floorIdx];
    if (!floor) return;

    this._roomsLayer.innerHTML = '';
    this._selectedRoom = null;

    floor.rooms.forEach((room, ri) => {
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('class', 'fp-room-group');
      g.setAttribute('data-id', room.id);
      g.setAttribute('role', 'button');
      g.setAttribute('aria-label', room.label);
      g.style.cursor = 'pointer';

      // Room rectangle
      const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      rect.setAttribute('x', room.x);
      rect.setAttribute('y', room.y);
      rect.setAttribute('width', room.w);
      rect.setAttribute('height', room.h);
      rect.setAttribute('fill', room.color || 'rgba(100,116,139,0.12)');
      rect.setAttribute('stroke', this._strokeForFill(room.color));
      rect.setAttribute('stroke-width', '1.2');
      rect.setAttribute('rx', '3');
      rect.style.transition = 'fill 0.18s, stroke 0.18s';
      g.appendChild(rect);

      // Room label text
      if (room.w > 40 && room.h > 22) {
        const lines = this._wrapText(room.label, room.w - 10);
        const lineH = 9;
        const totalH = lines.length * lineH;
        const cy = room.y + room.h / 2 - totalH / 2 + lineH * 0.8;

        lines.forEach((line, li) => {
          const txt = document.createElementNS('http://www.w3.org/2000/svg', 'text');
          txt.setAttribute('x', room.x + room.w / 2);
          txt.setAttribute('y', cy + li * lineH);
          txt.setAttribute('text-anchor', 'middle');
          txt.setAttribute('dominant-baseline', 'auto');
          txt.setAttribute('font-size', room.w < 80 ? '6' : '7.5');
          txt.setAttribute('font-family', 'Inter, sans-serif');
          txt.setAttribute('font-weight', '500');
          txt.setAttribute('fill', 'rgba(248,250,252,0.88)');
          txt.setAttribute('pointer-events', 'none');
          txt.textContent = line;
          g.appendChild(txt);
        });
      }

      // Hover & click events
      g.addEventListener('mouseenter', (e) => {
        if (this._selectedRoom !== room.id) {
          rect.setAttribute('fill', this._hoverFill(room.color));
          rect.setAttribute('stroke', 'rgba(56,189,248,0.8)');
        }
        this._showTooltip(room.label, e);
      });

      g.addEventListener('mouseleave', () => {
        if (this._selectedRoom !== room.id) {
          rect.setAttribute('fill', room.color || 'rgba(100,116,139,0.12)');
          rect.setAttribute('stroke', this._strokeForFill(room.color));
        }
        this._hideTooltip();
      });

      g.addEventListener('mousemove', (e) => {
        this._moveTooltip(e);
      });

      g.addEventListener('click', () => {
        this._selectRoom(room, rect, floor.rooms);
      });

      // Animate in with stagger
      g.style.opacity = '0';
      g.style.transform = 'scale(0.92)';
      g.style.transformOrigin = `${room.x + room.w/2}px ${room.y + room.h/2}px`;
      g.style.transition = `opacity 0.25s ease ${ri * 20}ms, transform 0.25s ease ${ri * 20}ms`;

      this._roomsLayer.appendChild(g);

      requestAnimationFrame(() => {
        setTimeout(() => {
          g.style.opacity = '1';
          g.style.transform = 'scale(1)';
        }, 16 + ri * 18);
      });
    });
  }

  // ─── Room Selection ───────────────────────────────────────────────────────

  _selectRoom(room, clickedRect, allRooms) {
    // Deselect previous
    this._roomsLayer.querySelectorAll('.fp-room-group').forEach(g => {
      const r = g.querySelector('rect');
      const rid = g.dataset.id;
      const rd = allRooms.find(x => x.id === rid);
      if (r && rd && rid !== room.id) {
        r.setAttribute('fill', rd.color || 'rgba(100,116,139,0.12)');
        r.setAttribute('stroke', this._strokeForFill(rd.color));
        r.setAttribute('stroke-width', '1.2');
      }
    });

    this._selectedRoom = room.id;
    clickedRect.setAttribute('fill', 'rgba(56,189,248,0.35)');
    clickedRect.setAttribute('stroke', '#38bdf8');
    clickedRect.setAttribute('stroke-width', '2');

    // Update info panel
    this._roomInfoName.textContent = room.label;
    this._roomInfoHint.textContent = `~${room.w * room.h / 100 | 0} m²  approx.`;
    this._roomInfoIcon.style.color = '#38bdf8';
  }

  _resetRoomInfo() {
    this._roomInfoName.textContent = 'Tap a room to inspect';
    this._roomInfoHint.textContent = 'Click any shaded area on the floor plan';
    this._roomInfoIcon.style.color = 'var(--text-muted, #484f58)';
  }

  // ─── Tooltip ──────────────────────────────────────────────────────────────

  _showTooltip(label, e) {
    this._tooltipEl.textContent = label;
    this._tooltipEl.style.opacity = '1';
    this._moveTooltip(e);
  }

  _moveTooltip(e) {
    const wrap = this._svgWrap.getBoundingClientRect();
    const x = e.clientX - wrap.left + 12;
    const y = e.clientY - wrap.top - 10;
    this._tooltipEl.style.left = `${Math.min(x, wrap.width - 200)}px`;
    this._tooltipEl.style.top = `${Math.max(y, 4)}px`;
  }

  _hideTooltip() {
    this._tooltipEl.style.opacity = '0';
  }

  // ─── Stats Update ─────────────────────────────────────────────────────────

  _updateStats(floorIdx, totalFloors) {
    const floor = this._currentBuilding.floors[floorIdx];
    this._statRooms.textContent = floor ? floor.rooms.length : '—';
    this._statFloor.textContent = floor ? (floor.level === 0 ? 'G' : floor.level) : '—';
    this._statTotal.textContent = totalFloors;
  }

  // ─── Colour Helpers ───────────────────────────────────────────────────────

  _strokeForFill(color) {
    if (!color) return 'rgba(148,163,184,0.3)';
    return color.replace(/[\d.]+\)$/, (m) => {
      const alpha = parseFloat(m) * 3;
      return `${Math.min(alpha, 0.75)})`;
    });
  }

  _hoverFill(color) {
    if (!color) return 'rgba(56,189,248,0.18)';
    return color.replace(/[\d.]+\)$/, (m) => {
      const alpha = Math.min(parseFloat(m) * 1.8, 0.55);
      return `${alpha})`;
    });
  }

  // ─── Text Wrapping ────────────────────────────────────────────────────────

  _wrapText(text, maxW) {
    // Approximate: ~6.5px per char at font-size 7.5
    const charsPerLine = Math.floor(maxW / 6.5);
    if (charsPerLine <= 0) return [text];
    if (text.length <= charsPerLine) return [text];

    const words = text.split(' ');
    const lines = [];
    let current = '';
    for (const word of words) {
      if ((current + ' ' + word).trim().length <= charsPerLine) {
        current = (current + ' ' + word).trim();
      } else {
        if (current) lines.push(current);
        current = word;
      }
    }
    if (current) lines.push(current);
    return lines.slice(0, 3); // max 3 lines
  }
}
