import { BUILDINGS_3D, WALKWAY_NODES_3D, WALKWAY_EDGES_3D } from '../data/campus3DData.js';

/**
 * MinimapController
 * Renders a live 2D overhead canvas minimap in the bottom-right corner.
 * Shows buildings (colour-coded by category), walkway network, and a live
 * camera-viewport indicator that follows the OrbitControls target.
 */
export class MinimapController {
  constructor(campus3D) {
    this.campus = campus3D;

    // Canvas dimensions
    this.W = 188;
    this.H = 152;

    // Campus world bounds (metres)
    this.worldMinX = -155;
    this.worldMaxX = 100;
    this.worldMinZ = -100;
    this.worldMaxZ = 105;

    // Category accent colours (hex strings)
    this.catColors = {
      academic:   '#38bdf8',
      admin:      '#f59e0b',
      labs:       '#06b6d4',
      hostel:     '#a78bfa',
      sports:     '#4ade80',
      dining:     '#fb923c',
      spiritual:  '#fbbf24',
      gate:       '#94a3b8'
    };

    this._buildCanvas();
    this._buildToggle();
    this.visible = true;
    this._drawn = false; // static background drawn once
  }

  /* ── Canvas DOM Setup ──────────────────────────────────────────── */
  _buildCanvas() {
    // Wrapper
    this.wrapper = document.createElement('div');
    this.wrapper.id = 'minimap-wrapper';
    this.wrapper.style.cssText = `
      position: absolute;
      bottom: 72px;
      right: 12px;
      width: ${this.W}px;
      background: rgba(13,17,23,0.90);
      border: 1px solid rgba(56,189,248,0.25);
      border-radius: 10px;
      box-shadow: 0 8px 24px rgba(0,0,0,0.65), 0 0 0 1px rgba(56,189,248,0.08);
      overflow: hidden;
      z-index: 45;
      transition: opacity 0.25s ease, transform 0.25s ease;
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
    `;

    // Title strip
    const title = document.createElement('div');
    title.style.cssText = `
      padding: 5px 9px 4px;
      font-size: 0.60rem;
      font-weight: 700;
      letter-spacing: 0.07em;
      text-transform: uppercase;
      color: rgba(56,189,248,0.75);
      font-family: "Outfit","Inter",sans-serif;
      border-bottom: 1px solid rgba(255,255,255,0.06);
      display: flex;
      align-items: center;
      gap: 5px;
    `;
    title.innerHTML = `
      <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
      </svg>
      Campus Map
      <span style="margin-left:auto;opacity:0.55;font-size:0.55rem;letter-spacing:0.04em;">N↑</span>
    `;
    this.wrapper.appendChild(title);

    // Canvas
    this.canvas = document.createElement('canvas');
    this.canvas.width  = this.W;
    this.canvas.height = this.H;
    this.canvas.style.cssText = `display: block; width: ${this.W}px; height: ${this.H}px;`;
    this.wrapper.appendChild(this.canvas);
    this.ctx = this.canvas.getContext('2d');

    // Compass cardinal labels overlay
    const compass = document.createElement('div');
    compass.style.cssText = `
      position: absolute;
      bottom: 4px;
      right: 6px;
      font-size: 0.48rem;
      font-weight: 700;
      color: rgba(148,163,184,0.50);
      font-family: "Inter",sans-serif;
      pointer-events: none;
    `;
    compass.textContent = 'S';
    this.wrapper.appendChild(compass);

    document.querySelector('.app-3d-root').appendChild(this.wrapper);
  }

  _buildToggle() {
    this.toggleBtn = document.createElement('button');
    this.toggleBtn.id = 'btn-toggle-minimap';
    this.toggleBtn.title = 'Toggle Minimap';
    this.toggleBtn.style.cssText = `
      position: absolute;
      bottom: 236px;
      right: 12px;
      width: 28px;
      height: 28px;
      border-radius: 6px;
      background: rgba(13,17,23,0.85);
      border: 1px solid rgba(255,255,255,0.12);
      color: rgba(148,163,184,0.8);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 50;
      transition: all 0.18s ease;
      backdrop-filter: blur(8px);
    `;
    this.toggleBtn.innerHTML = `
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="3" y="3" width="7" height="7" rx="1"/>
        <rect x="14" y="3" width="7" height="7" rx="1"/>
        <rect x="3" y="14" width="7" height="7" rx="1"/>
        <rect x="14" y="14" width="7" height="7" rx="1"/>
      </svg>
    `;
    this.toggleBtn.addEventListener('click', () => this.toggle());
    this.toggleBtn.addEventListener('mouseenter', () => {
      this.toggleBtn.style.borderColor = 'rgba(56,189,248,0.45)';
      this.toggleBtn.style.color = '#38bdf8';
    });
    this.toggleBtn.addEventListener('mouseleave', () => {
      this.toggleBtn.style.borderColor = 'rgba(255,255,255,0.12)';
      this.toggleBtn.style.color = 'rgba(148,163,184,0.8)';
    });
    document.querySelector('.app-3d-root').appendChild(this.toggleBtn);
  }

  /* ── Coordinate Mapping ────────────────────────────────────────── */
  worldToMap(wx, wz) {
    const pad = 8;
    const uw = this.W - pad * 2;
    const uh = this.H - pad * 2;
    const nx = (wx - this.worldMinX) / (this.worldMaxX - this.worldMinX);
    const nz = (wz - this.worldMinZ) / (this.worldMaxZ - this.worldMinZ);
    return {
      x: pad + nx * uw,
      y: pad + nz * uh
    };
  }

  /* ── Static Background (buildings + walkways) drawn once ────────── */
  _drawStatic() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.W, this.H);

    // Background tint
    ctx.fillStyle = 'rgba(10,14,20,0.92)';
    ctx.fillRect(0, 0, this.W, this.H);

    // Subtle grid
    ctx.strokeStyle = 'rgba(255,255,255,0.035)';
    ctx.lineWidth = 0.5;
    for (let gx = 0; gx < this.W; gx += 18) {
      ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, this.H); ctx.stroke();
    }
    for (let gy = 0; gy < this.H; gy += 15) {
      ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(this.W, gy); ctx.stroke();
    }

    // Walkway edges
    ctx.strokeStyle = 'rgba(56,189,248,0.14)';
    ctx.lineWidth = 1.0;
    WALKWAY_EDGES_3D.forEach(edge => {
      const u = WALKWAY_NODES_3D.find(n => n.id === edge.from);
      const v = WALKWAY_NODES_3D.find(n => n.id === edge.to);
      if (!u || !v) return;
      const a = this.worldToMap(u.x, u.z);
      const b = this.worldToMap(v.x, v.z);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    });

    // Buildings
    BUILDINGS_3D.forEach(b => {
      if (!b.dimensions) return;
      const p = this.worldToMap(b.position.x, b.position.z);
      const totalW = this.W - 16;
      const totalH = this.H - 16;
      const worldW  = this.worldMaxX - this.worldMinX;
      const worldH  = this.worldMaxZ - this.worldMinZ;
      const bw = (b.dimensions.width  / worldW) * totalW;
      const bd = (b.dimensions.depth / worldH) * totalH;

      const col = this.catColors[b.category] || '#94a3b8';
      ctx.save();
      ctx.translate(p.x, p.y);
      if (b.rotationY) ctx.rotate(-b.rotationY);

      // Building fill
      ctx.fillStyle = col + '30';
      ctx.strokeStyle = col + 'aa';
      ctx.lineWidth = 0.8;
      ctx.fillRect(-bw / 2, -bd / 2, bw, bd);
      ctx.strokeRect(-bw / 2, -bd / 2, bw, bd);
      ctx.restore();
    });

    // Walkway nodes (small dots)
    WALKWAY_NODES_3D.forEach(n => {
      const p = this.worldToMap(n.x, n.z);
      ctx.beginPath();
      ctx.arc(p.x, p.y, 1.1, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(56,189,248,0.25)';
      ctx.fill();
    });

    // North arrow indicator
    const nPos = this.worldToMap(-4, this.worldMinZ + 4);
    ctx.fillStyle = 'rgba(248,250,252,0.35)';
    ctx.font = 'bold 7px Inter,sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('N', nPos.x, nPos.y + 7);

    this._staticImageData = ctx.getImageData(0, 0, this.W, this.H);
    this._drawn = true;
  }

  /* ── Live update: camera viewport + active route overlay ───────── */
  update() {
    if (!this.visible) return;
    if (!this._drawn) this._drawStatic();

    const ctx = this.ctx;

    // Restore static background
    ctx.putImageData(this._staticImageData, 0, 0);

    // Camera target indicator (where the user is looking)
    const target = this.campus.cameraController.controls.target;
    const tp = this.worldToMap(target.x, target.z);

    // Camera field-of-view footprint ring
    const camPos = this.campus.camera.position;
    const dist = camPos.distanceTo(target);
    const fovRadius = Math.max(4, dist * 0.12);
    const worldW = this.worldMaxX - this.worldMinX;
    const totalW = this.W - 16;
    const radiusPx = (fovRadius / worldW) * totalW;

    ctx.beginPath();
    ctx.arc(tp.x, tp.y, Math.max(3, radiusPx), 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(56,189,248,0.35)';
    ctx.lineWidth = 1.0;
    ctx.setLineDash([2, 3]);
    ctx.stroke();
    ctx.setLineDash([]);

    // Camera eye line to target
    const camP = this.worldToMap(camPos.x, camPos.z);
    ctx.beginPath();
    ctx.moveTo(camP.x, camP.y);
    ctx.lineTo(tp.x, tp.y);
    ctx.strokeStyle = 'rgba(56,189,248,0.18)';
    ctx.lineWidth = 0.8;
    ctx.stroke();

    // Camera position dot
    ctx.beginPath();
    ctx.arc(camP.x, camP.y, 2.2, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(14,165,233,0.6)';
    ctx.fill();

    // Camera target crosshair
    ctx.beginPath();
    ctx.arc(tp.x, tp.y, 3.0, 0, Math.PI * 2);
    ctx.fillStyle = '#38bdf8';
    ctx.fill();

    // Active route overlay
    if (this.campus.pathVisualizer?.curve) {
      const pts = this.campus.pathVisualizer.curve.getPoints(60);
      ctx.beginPath();
      pts.forEach((pt, i) => {
        const mp = this.worldToMap(pt.x, pt.z);
        if (i === 0) ctx.moveTo(mp.x, mp.y);
        else ctx.lineTo(mp.x, mp.y);
      });
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 1.8;
      ctx.setLineDash([]);
      ctx.stroke();

      // Animated pulse dot along route
      const loopT = 4.0;
      const progress = (this.campus.pathVisualizer.time % loopT) / loopT;
      const pulsePt = this.campus.pathVisualizer.curve.getPointAt(progress);
      const mp = this.worldToMap(pulsePt.x, pulsePt.z);
      ctx.beginPath();
      ctx.arc(mp.x, mp.y, 2.5, 0, Math.PI * 2);
      ctx.fillStyle = '#fff';
      ctx.fill();
    }

    // Selected building highlight
    if (this.campus.selectedBuildingId) {
      const b = BUILDINGS_3D.find(b => b.id === this.campus.selectedBuildingId);
      if (b && b.dimensions) {
        const sp = this.worldToMap(b.position.x, b.position.z);
        const col = this.catColors[b.category] || '#94a3b8';
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, 4.5, 0, Math.PI * 2);
        ctx.strokeStyle = col;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, 2.0, 0, Math.PI * 2);
        ctx.fillStyle = col;
        ctx.fill();
      }
    }

    // Walking avatar position on minimap
    const avatar = this.campus.avatar;
    if (avatar && avatar.active && avatar.group && avatar.group.visible) {
      const ap = this.worldToMap(avatar.group.position.x, avatar.group.position.z);
      // Outer pulse ring
      ctx.beginPath();
      ctx.arc(ap.x, ap.y, 5.0, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(16,185,129,0.55)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      // Inner solid dot (person icon)
      ctx.beginPath();
      ctx.arc(ap.x, ap.y, 2.8, 0, Math.PI * 2);
      ctx.fillStyle = '#10b981';
      ctx.fill();
      // Direction indicator
      const dir = avatar._lastDir;
      if (dir && (dir.x !== 0 || dir.z !== 0)) {
        const angle = Math.atan2(dir.z, dir.x);
        ctx.beginPath();
        ctx.moveTo(ap.x, ap.y);
        ctx.lineTo(ap.x + Math.cos(angle) * 5, ap.y + Math.sin(angle) * 5);
        ctx.strokeStyle = '#6ee7b7';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
    }
  }

  toggle() {
    this.visible = !this.visible;
    this.wrapper.style.opacity = this.visible ? '1' : '0';
    this.wrapper.style.transform = this.visible ? 'scale(1)' : 'scale(0.92)';
    this.wrapper.style.pointerEvents = this.visible ? 'auto' : 'none';
    this.toggleBtn.style.color = this.visible ? '#38bdf8' : 'rgba(148,163,184,0.8)';
    this.toggleBtn.style.borderColor = this.visible ? 'rgba(56,189,248,0.45)' : 'rgba(255,255,255,0.12)';
  }

  /** Called from the main animation loop each frame */
  tick() {
    this.update();
  }
}
