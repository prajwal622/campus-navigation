import * as THREE from 'three';
import { BUILDINGS_3D, WALKWAY_NODES_3D, WALKWAY_EDGES_3D } from '../data/campus3DData.js';
import { BuildingBuilder } from './buildingBuilder.js';
import { EnvironmentBuilder } from './environmentBuilder.js';
import { PathVisualizer3D } from './pathVisualizer3D.js';
import { CameraController } from './cameraController.js';
import { WalkingAvatar } from './WalkingAvatar.js';

export class Campus3D {
  constructor(canvasContainer, callbacks = {}) {
    this.container = canvasContainer;
    this.callbacks = callbacks; // onBuildingSelect, onHoverChange

    // Core Three.js components
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.cameraController = null;
    this.buildingBuilder = null;
    this.environmentBuilder = null;
    this.pathVisualizer = null;

    // Building registry & raycasting
    this.buildingGroups = new Map();
    this.interactiveMeshes = [];
    this.raycaster = new THREE.Raycaster();
    this.mouse = new THREE.Vector2();
    this.hoveredBuildingId = null;
    this.selectedBuildingId = null;
    this.selectionHighlight = null;
    this.labelsGroup = null;
    this.labelsVisible = true;

    // Time & Lighting
    this.clock = new THREE.Clock();
    this.currentLightingMode = 'day';
    this.sunLight = null;
    this.ambientLight = null;
    this.hemiLight = null;
    /** PointLights at each lamp post — enabled in night mode */
    this.streetPointLights = [];

    this.init();
  }

  init() {
    // Mobile / coarse-pointer detection for GPU & rendering optimization
    this.isMobileDevice = (
      window.innerWidth <= 768 ||
      (window.matchMedia && window.matchMedia('(pointer: coarse)').matches)
    );

    // 1. Scene (fog disabled so zoomed-out campus views stay sharp and clear)
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0xdbeafe); // Soft sky blue
    this.scene.fog = null;

    // 2. Camera
    const initW = Math.max(1, this.container.clientWidth || window.innerWidth);
    const initH = Math.max(1, this.container.clientHeight || window.innerHeight);
    const aspect = initW / initH;
    this.camera = new THREE.PerspectiveCamera(45, aspect, 0.5, 1200);
    this.camera.position.set(-85, 95, 145);

    // 3. WebGL Renderer (cap DPR on mobile to prevent excessive GPU fill-rate)
    this.renderer = new THREE.WebGLRenderer({
      antialias: !this.isMobileDevice || (window.devicePixelRatio || 1) < 2,
      logarithmicDepthBuffer: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.isMobileDevice ? 1.5 : 2));
    this.renderer.setSize(initW, initH);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.1;
    this.renderer.domElement.style.touchAction = 'none';
    this.container.appendChild(this.renderer.domElement);

    // 4. Camera Controller
    this.cameraController = new CameraController(this.camera, this.renderer.domElement);

    // 5. Lighting Setup
    this.setupLighting();

    // 6. Subsystem Builders
    this.buildingBuilder = new BuildingBuilder();
    this.environmentBuilder = new EnvironmentBuilder();
    this.pathVisualizer = new PathVisualizer3D(this.scene);

    // 7. Generate 3D Campus World
    this.buildWorld();

    // 7b. Add night-mode PointLights at each lamp post (off by default)
    this.setupStreetlightPointLights();

    // 8b. Walking Avatar (created after scene is built)
    this.avatar = new WalkingAvatar(this.scene, this.camera, this.cameraController);

    // 8. Event Listeners
    this.initEvents();

    // 9. Start Render Loop
    this.animate = this.animate.bind(this);
    requestAnimationFrame(this.animate);
  }

  setupStreetlightPointLights() {
    const positions = this.environmentBuilder.streetlightPositions;
    if (!positions || positions.length === 0) return;

    // Limit total PointLights for GPU performance (6 on mobile, 12 on desktop)
    const maxLights = this.isMobileDevice ? 6 : 12;
    const stride = Math.max(1, Math.ceil(positions.length / maxLights));
    const chosen = positions.filter((_, i) => i % stride === 0).slice(0, maxLights);

    chosen.forEach(pos => {
      const pl = new THREE.PointLight(0xfef9c3, 0, 16, 2);
      pl.position.set(pos.x, pos.y, pos.z);
      pl.castShadow = false; // off for performance
      pl.visible = false;
      this.scene.add(pl);
      this.streetPointLights.push(pl);
    });
  }

  setupLighting() {
    // Ambient Soft Fill Light
    this.ambientLight = new THREE.AmbientLight(0xffffff, 0.65);
    this.scene.add(this.ambientLight);

    // Hemisphere Sky/Ground Light
    this.hemiLight = new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 0.55);
    this.scene.add(this.hemiLight);

    // Directional Sun Light with Architectural Shadows
    this.sunLight = new THREE.DirectionalLight(0xfffbeb, 1.4);
    this.sunLight.position.set(-110, 160, 90);
    this.sunLight.castShadow = true;

    // Shadow Frustum Setup (1024 on mobile to save VRAM/bandwidth, 2048 on desktop)
    const shadowSize = this.isMobileDevice ? 1024 : 2048;
    this.sunLight.shadow.mapSize.width = shadowSize;
    this.sunLight.shadow.mapSize.height = shadowSize;
    this.sunLight.shadow.camera.near = 10;
    this.sunLight.shadow.camera.far = 400;

    const d = 160;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.0004;

    this.scene.add(this.sunLight);
  }

  buildWorld() {
    // A. Environment: ground, roads, walkways, trees, furniture, parking
    this.environmentBuilder.buildEnvironment(this.scene);

    // B. Architectural Buildings
    BUILDINGS_3D.forEach(bldgConfig => {
      const bldgGroup = this.buildingBuilder.buildBuilding(bldgConfig);
      this.scene.add(bldgGroup);
      this.buildingGroups.set(bldgConfig.id, bldgGroup);

      // Collect interactive meshes for raycaster
      bldgGroup.traverse(child => {
        if (child.isMesh) {
          this.interactiveMeshes.push(child);
        }
      });
    });

    // C. Selection Highlight Box
    this.createSelectionBox();

    // D. 3D Floating Architectural Building Labels
    this.createBuildingLabels();

    // E. "You Are Here" animated beacon at main entrance gate
    this.createYouAreHereBeacon(-4, 0, 88);

    // F. Enhance texture anisotropy for sharp rendering at all zoom levels
    this.applyTextureQuality();
  }

  applyTextureQuality() {
    if (!this.renderer || !this.scene) return;
    const maxAniso = Math.min(8, this.renderer.capabilities.getMaxAnisotropy() || 1);
    const textureKeys = ['map', 'roughnessMap', 'metalnessMap', 'normalMap', 'bumpMap', 'emissiveMap'];
    this.scene.traverse(obj => {
      const mat = obj.material;
      if (!mat) return;
      const materials = Array.isArray(mat) ? mat : [mat];
      materials.forEach(m => {
        textureKeys.forEach(key => {
          const tex = m[key];
          if (tex && tex.isTexture) {
            tex.anisotropy = maxAniso;
            tex.needsUpdate = true;
          }
        });
      });
    });
  }

  createYouAreHereBeacon(x, y, z) {
    this.beaconGroup = new THREE.Group();
    this.beaconGroup.name = 'you_are_here_beacon';

    // Pulsing ground ring
    const ringGeo = new THREE.RingGeometry(1.8, 2.8, 36);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.7,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(x, 0.12, z);
    this.beaconGroup.add(ring);

    // Outer faint halo ring
    const haloGeo = new THREE.RingGeometry(3.5, 4.5, 36);
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const halo = new THREE.Mesh(haloGeo, haloMat);
    halo.rotation.x = -Math.PI / 2;
    halo.position.set(x, 0.08, z);
    this.beaconGroup.add(halo);

    // Center dot
    const dotGeo = new THREE.CylinderGeometry(0.65, 0.65, 0.12, 24);
    const dotMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 1.5,
      roughness: 0.1
    });
    const dot = new THREE.Mesh(dotGeo, dotMat);
    dot.position.set(x, 0.1, z);
    this.beaconGroup.add(dot);

    // Vertical beam line
    const beamPoints = [
      new THREE.Vector3(x, 0.2, z),
      new THREE.Vector3(x, 10, z)
    ];
    const beamGeo = new THREE.BufferGeometry().setFromPoints(beamPoints);
    const beamMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.35
    });
    const beam = new THREE.Line(beamGeo, beamMat);
    this.beaconGroup.add(beam);

    // "YOU ARE HERE" label sprite
    const labelCanvas = document.createElement('canvas');
    labelCanvas.width = 320;
    labelCanvas.height = 80;
    const lctx = labelCanvas.getContext('2d');

    // Pill background
    lctx.beginPath();
    lctx.roundRect(4, 4, 312, 72, 16);
    lctx.fillStyle = 'rgba(14, 165, 233, 0.90)';
    lctx.fill();

    lctx.fillStyle = '#ffffff';
    lctx.font = 'bold 26px Outfit, Inter, sans-serif';
    lctx.textAlign = 'center';
    lctx.textBaseline = 'middle';
    lctx.fillText('📍 YOU ARE HERE', 160, 36);

    const labelTex = new THREE.CanvasTexture(labelCanvas);
    labelTex.minFilter = THREE.LinearFilter;
    const labelSprite = new THREE.Sprite(new THREE.SpriteMaterial({
      map: labelTex,
      transparent: true,
      depthTest: true
    }));
    labelSprite.scale.set(12, 3, 1);
    labelSprite.position.set(x, 12, z);
    this.beaconGroup.add(labelSprite);

    // Store references for animation
    this._beaconRing  = ring;
    this._beaconHalo  = halo;
    this._beaconLabel = labelSprite;
    this._beaconDot   = dot;

    this.scene.add(this.beaconGroup);
  }

  createBuildingLabels() {
    this.labelsGroup = new THREE.Group();
    this.labelsGroup.name = 'building_labels_group';

    BUILDINGS_3D.forEach(bldg => {
      // Skip perimeter roads
      if (bldg.id === 'polytechnic_road' || bldg.id === 'snehatthi_marg') return;

      const labelText = bldg.shortName || bldg.name;
      const sprite = this.createLabelSprite(labelText, bldg.accentColor || 0x10b981);
      const elevation = Math.max(10, bldg.height + 6.5);
      sprite.position.set(bldg.position.x, elevation, bldg.position.z);
      sprite.userData.buildingId = bldg.id;
      this.labelsGroup.add(sprite);

      // Interactive so clicking label sprite selects the building
      this.interactiveMeshes.push(sprite);

      // Thin anchor pin line connecting label to roof
      const pinPoints = [
        new THREE.Vector3(bldg.position.x, bldg.height + 1.2, bldg.position.z),
        new THREE.Vector3(bldg.position.x, elevation - 1.0, bldg.position.z)
      ];
      const pinGeo = new THREE.BufferGeometry().setFromPoints(pinPoints);
      const pinMat = new THREE.LineBasicMaterial({
        color: 0x94a3b8,
        transparent: true,
        opacity: 0.55
      });
      const pinLine = new THREE.Line(pinGeo, pinMat);
      this.labelsGroup.add(pinLine);
    });

    this.scene.add(this.labelsGroup);
  }

  createLabelSprite(text, accentColorHex = 0x10b981) {
    const canvas = document.createElement('canvas');
    canvas.width = 384;
    canvas.height = 96;
    const ctx = canvas.getContext('2d');

    const r = 24;
    const w = canvas.width - 8;
    const h = canvas.height - 8;
    const x = 4;
    const y = 4;

    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();

    ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
    ctx.fill();

    const hexStr = '#' + accentColorHex.toString(16).padStart(6, '0');
    ctx.lineWidth = 5;
    ctx.strokeStyle = hexStr;
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 36px Outfit, Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, canvas.width / 2, canvas.height / 2);

    const texture = new THREE.CanvasTexture(canvas);
    texture.minFilter = THREE.LinearFilter;
    const mat = new THREE.SpriteMaterial({
      map: texture,
      depthTest: true,
      transparent: true
    });
    const sprite = new THREE.Sprite(mat);
    sprite.scale.set(10.5, 2.6, 1);
    return sprite;
  }

  toggleLabels(visible) {
    if (visible !== undefined) {
      this.labelsVisible = visible;
    } else {
      this.labelsVisible = !this.labelsVisible;
    }
    if (this.labelsGroup) {
      this.labelsGroup.visible = this.labelsVisible;
    }
    return this.labelsVisible;
  }

  createSelectionBox() {
    // Subtle ground-level selection ring around the building footprint (never covers walls/roof with lines)
    const ringGeo = new THREE.RingGeometry(0.52, 0.58, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x0284c7,
      transparent: true,
      opacity: 0.65,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    this.selectionHighlight = new THREE.Mesh(ringGeo, ringMat);
    this.selectionHighlight.rotation.x = -Math.PI / 2;
    this.selectionHighlight.visible = false;
    this.scene.add(this.selectionHighlight);
  }

  initEvents() {
    // Shared resize handler (supports window resize, orientation changes, and mobile address bar)
    const handleResize = () => {
      const w = this.container.clientWidth || window.innerWidth;
      const h = this.container.clientHeight || window.innerHeight;
      if (w <= 0 || h <= 0) return;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
      if (this.cameraController && this.cameraController.updateResponsiveLimits) {
        this.cameraController.updateResponsiveLimits();
      }
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', () => {
      setTimeout(handleResize, 120);
      setTimeout(handleResize, 350);
    });
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(handleResize);
      ro.observe(this.container);
    }

    // Handle WebGL context loss/restore gracefully on mobile GPUs
    this.renderer.domElement.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
    });

    // Pointer tracking to distinguish deliberate taps/clicks from orbit/pinch gestures
    const activePointers = new Set();
    let pointerDownPos = { x: 0, y: 0 };
    let pointerDownTime = 0;
    let isPointerDragging = false;
    let wasMultiTouch = false;

    this.renderer.domElement.addEventListener('pointerdown', (e) => {
      activePointers.add(e.pointerId);
      if (activePointers.size > 1) {
        // Multi-touch gesture (pinch/pan) — suppress tap-to-select
        wasMultiTouch = true;
        isPointerDragging = true;
        return;
      }
      pointerDownPos = { x: e.clientX, y: e.clientY };
      pointerDownTime = performance.now();
      isPointerDragging = false;
      wasMultiTouch = false;
    });

    // Pointer move for hover raycasting (mouse only to avoid stuck tooltips & perf hit on touch)
    this.renderer.domElement.addEventListener('pointermove', (e) => {
      if (activePointers.size > 1) {
        wasMultiTouch = true;
        isPointerDragging = true;
        return;
      }
      const slop = e.pointerType === 'touch' ? 10 : 6;
      const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (dist > slop) {
        isPointerDragging = true;
      }

      if (e.pointerType !== 'mouse') return;

      const rect = this.renderer.domElement.getBoundingClientRect();
      this.mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      this.checkHover();
    });

    this.renderer.domElement.addEventListener('pointercancel', (e) => {
      activePointers.delete(e.pointerId);
      if (activePointers.size === 0) {
        wasMultiTouch = false;
        isPointerDragging = false;
      }
    });

    // Pointer up for reliable building selection and smooth click/tap-to-zoom
    let lastSelectTime = 0;
    this.renderer.domElement.addEventListener('pointerup', (e) => {
      activePointers.delete(e.pointerId);

      // Suppress selection during or immediately after multi-touch pinch/pan
      if (wasMultiTouch || activePointers.size > 0) {
        if (activePointers.size === 0) wasMultiTouch = false;
        return;
      }

      // Ensure click/tap was on the canvas itself, not bubbled from any UI element
      if (e.target !== this.renderer.domElement) return;

      const slop = e.pointerType === 'touch' ? 12 : 6;
      const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      const elapsed = performance.now() - pointerDownTime;

      // Ignore camera drag (orbit/pan) operations or prolonged presses
      if (isPointerDragging || dist > slop || elapsed > 500) {
        return;
      }

      // Debounce rapid double-clicks / synthetic duplicate events
      const now = performance.now();
      if (now - lastSelectTime < 220) return;
      lastSelectTime = now;

      const rect = this.renderer.domElement.getBoundingClientRect();
      this.mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      this.raycaster.setFromCamera(this.mouse, this.camera);
      const intersects = this.raycaster.intersectObjects(this.interactiveMeshes, false);

      if (intersects.length > 0) {
        const hit = intersects[0];
        const bldgId = hit.object.userData.buildingId;
        if (bldgId) {
          // If this building is already selected and transitioning, ignore redundant click
          if (this.selectedBuildingId === bldgId && this.cameraController.isTransitioning) {
            return;
          }
          // Deliberate click/tap on building: smoothly zoom camera and open inspector
          this.selectBuilding(bldgId, true);
        }
      } else {
        // Clicking empty ground: MUST NOT trigger camera zoom
        // If a building was selected, clear highlight and close inspector panel
        if (this.selectedBuildingId) {
          this.clearSelection();
          if (this.callbacks.onBuildingDeselect) {
            this.callbacks.onBuildingDeselect();
          }
        }
      }
    });

    // Prevent default click and double click from triggering unwanted actions
    this.renderer.domElement.addEventListener('click', (e) => {
      e.preventDefault();
    });
    this.renderer.domElement.addEventListener('dblclick', (e) => {
      e.preventDefault();
      e.stopPropagation();
    });
  }

  checkHover() {
    this.raycaster.setFromCamera(this.mouse, this.camera);
    const intersects = this.raycaster.intersectObjects(this.interactiveMeshes, false);

    let newHoverId = null;
    if (intersects.length > 0) {
      newHoverId = intersects[0].object.userData.buildingId || null;
    }

    if (newHoverId !== this.hoveredBuildingId) {
      this.hoveredBuildingId = newHoverId;
      this.renderer.domElement.style.cursor = this.hoveredBuildingId ? 'pointer' : 'default';

      if (this.callbacks.onHoverChange) {
        const bldgConfig = BUILDINGS_3D.find(b => b.id === this.hoveredBuildingId);
        this.callbacks.onHoverChange(bldgConfig);
      }
    }
  }

  selectBuilding(buildingId, focusCamera = true) {
    this.selectedBuildingId = buildingId;
    const bldgConfig = BUILDINGS_3D.find(b => b.id === buildingId);

    if (!bldgConfig) {
      this.selectionHighlight.visible = false;
      return;
    }

    // Position and scale selection bounding wireframe
    const bldgGroup = this.buildingGroups.get(buildingId);
    let center = new THREE.Vector3(bldgConfig.position.x, 0, bldgConfig.position.z);
    let size = new THREE.Vector3(
      bldgConfig.dimensions ? bldgConfig.dimensions.width : 30,
      bldgConfig.height || 14,
      bldgConfig.dimensions ? bldgConfig.dimensions.depth : 30
    );

    if (bldgGroup) {
      const box = new THREE.Box3().setFromObject(bldgGroup);
      box.getSize(size);
      box.getCenter(center);

      // Place subtle ground highlight ring around building base without covering its architecture
      this.selectionHighlight.scale.set(size.x + 2.5, size.z + 2.5, 1);
      this.selectionHighlight.position.set(center.x, 0.14, center.z);
      this.selectionHighlight.visible = true;
    }

    // Smooth camera focus with dimension-tailored zoom distance
    if (focusCamera) {
      this.cameraController.focusOnBuilding(
        center,
        { width: size.x, depth: size.z },
        size.y,
        true
      );
    }

    if (this.callbacks.onBuildingSelect) {
      this.callbacks.onBuildingSelect(bldgConfig);
    }
  }

  clearSelection() {
    this.selectedBuildingId = null;
    this.selectionHighlight.visible = false;
  }

  /**
   * Set Walking Route on 3D walkway network
   */
  displayRoute(pathNodes) {
    this.pathVisualizer.drawRoute(pathNodes);
  }

  clearRoute() {
    this.pathVisualizer.clearRoute();
    if (this.avatar) this.avatar.stop();
  }

  /**
   * Start animated walking avatar traversing the current route.
   * @param {Object} opts - { speed, followCamera }
   */
  startAvatarWalk(opts = {}) {
    if (!this.pathVisualizer.curve) return;
    if (this.avatar) {
      this.avatar.setSpeed(opts.speed || 1.0);
      this.avatar.setFollowCamera(opts.followCamera || false);
      this.avatar.startWalking(this.pathVisualizer.curve);
    }
  }

  stopAvatarWalk() {
    if (this.avatar) this.avatar.stop();
  }

  /**
   * Toggle Lighting Mode: 'day' | 'evening' (or 'sunset') | 'night'
   */
  setLightingMode(mode) {
    const normalized = mode === 'sunset' ? 'evening' : mode;
    this.currentLightingMode = normalized;

    if (normalized === 'day') {
      this.scene.background.setHex(0xdbeafe);
      this.ambientLight.color.setHex(0xffffff);
      this.ambientLight.intensity = 0.68;
      this.hemiLight.color.setHex(0xe0f2fe);
      this.hemiLight.groundColor.setHex(0x1e293b);
      this.hemiLight.intensity = 0.55;
      this.sunLight.color.setHex(0xfffbeb);
      this.sunLight.intensity = 1.4;
      this.sunLight.position.set(-110, 160, 90);
      this.renderer.toneMappingExposure = 1.1;
      if (this.selectionHighlight) this.selectionHighlight.material.color.setHex(0x0284c7);
      // Day: street lamps OFF
      this.streetPointLights.forEach(pl => { pl.visible = false; pl.intensity = 0; });
    } else if (normalized === 'evening') {
      this.scene.background.setHex(0xfdba74); // Warm golden-hour sky
      this.ambientLight.color.setHex(0xfed7aa);
      this.ambientLight.intensity = 0.62;
      this.hemiLight.color.setHex(0xfdba74);
      this.hemiLight.groundColor.setHex(0x3b2314);
      this.hemiLight.intensity = 0.5;
      this.sunLight.color.setHex(0xfb923c); // Warm golden-hour sun
      this.sunLight.intensity = 1.7;
      this.sunLight.position.set(-150, 58, 115);
      this.renderer.toneMappingExposure = 1.18;
      if (this.selectionHighlight) this.selectionHighlight.material.color.setHex(0x0ea5e9);
      // Evening: street lamps at subtle warm glow
      this.streetPointLights.forEach(pl => { pl.visible = true; pl.intensity = 0.65; pl.color.setHex(0xfde68a); });
    } else if (normalized === 'night') {
      this.scene.background.setHex(0x090d16); // Deep midnight blue
      this.ambientLight.color.setHex(0x38bdf8);
      this.ambientLight.intensity = 0.24;
      this.hemiLight.color.setHex(0x1e293b);
      this.hemiLight.groundColor.setHex(0x020617);
      this.hemiLight.intensity = 0.45;
      this.sunLight.color.setHex(0x60a5fa);
      this.sunLight.intensity = 0.42;
      this.sunLight.position.set(-110, 160, 90);
      this.renderer.toneMappingExposure = 1.4;
      if (this.selectionHighlight) this.selectionHighlight.material.color.setHex(0x38bdf8);
      // Night: street lamps ON with warm amber glow
      this.streetPointLights.forEach(pl => { pl.visible = true; pl.intensity = 1.8; pl.color.setHex(0xfef9c3); });
    }
  }

  animate() {
    requestAnimationFrame(this.animate);
    // Clamp delta so backgrounding/switching tabs on mobile doesn't cause animation spikes
    const delta = Math.min(this.clock.getDelta(), 0.1);
    const elapsed = this.clock.getElapsedTime();

    // Update camera controller & path ribbon animations
    this.cameraController.update(delta);
    this.pathVisualizer.update(delta);

    // Update walking avatar
    if (this.avatar) this.avatar.update(delta, elapsed);

    // Pulse selection box
    if (this.selectionHighlight && this.selectionHighlight.visible) {
      const pulse = 0.6 + Math.sin(elapsed * 4) * 0.25;
      this.selectionHighlight.material.opacity = pulse;
    }

    // Animate "You Are Here" beacon
    if (this._beaconRing) {
      // Inner ring pulses opacity
      const pulse = 0.4 + Math.abs(Math.sin(elapsed * 2.2)) * 0.45;
      this._beaconRing.material.opacity = pulse;
      // Outer halo expands and fades
      const haloPulse = 0.08 + Math.abs(Math.sin(elapsed * 2.2 - 0.4)) * 0.18;
      this._beaconHalo.material.opacity = haloPulse;
      // Slowly rotate rings for a radar sweep effect
      this._beaconRing.rotation.z = elapsed * 0.8;
      this._beaconHalo.rotation.z = -elapsed * 0.5;
    }

    this.renderer.render(this.scene, this.camera);

    // Post-render hook (minimap, etc.)
    if (this.onAfterRender) this.onAfterRender();
  }
}
