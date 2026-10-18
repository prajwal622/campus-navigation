import * as THREE from 'three';
import { BUILDINGS_3D, WALKWAY_NODES_3D, WALKWAY_EDGES_3D } from '../data/campus3DData.js';
import { BuildingBuilder } from './buildingBuilder.js';
import { EnvironmentBuilder } from './environmentBuilder.js';
import { PathVisualizer3D } from './pathVisualizer3D.js';
import { CameraController } from './cameraController.js';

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

    this.init();
  }

  init() {
    // 1. Scene
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0xdbeafe); // Soft sky blue
    this.scene.fog = new THREE.FogExp2(0xdbeafe, 0.0022);

    // 2. Camera
    const aspect = this.container.clientWidth / this.container.clientHeight;
    this.camera = new THREE.PerspectiveCamera(45, aspect, 0.5, 800);
    this.camera.position.set(-85, 95, 145);

    // 3. WebGL Renderer
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      logarithmicDepthBuffer: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.1;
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

    // 8. Event Listeners
    this.initEvents();

    // 9. Start Render Loop
    this.animate = this.animate.bind(this);
    requestAnimationFrame(this.animate);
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

    // Shadow Frustum Setup
    this.sunLight.shadow.mapSize.width = 2048;
    this.sunLight.shadow.mapSize.height = 2048;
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
    const boxGeo = new THREE.BoxGeometry(1, 1, 1);
    const boxMat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      wireframe: true,
      transparent: true,
      opacity: 0.8
    });
    this.selectionHighlight = new THREE.Mesh(boxGeo, boxMat);
    this.selectionHighlight.visible = false;
    this.scene.add(this.selectionHighlight);
  }

  initEvents() {
    // Window resize
    window.addEventListener('resize', () => {
      const w = this.container.clientWidth;
      const h = this.container.clientHeight;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
    });

    // Pointer tracking to distinguish deliberate clicks from drag gestures
    let pointerDownPos = { x: 0, y: 0 };
    let pointerDownTime = 0;
    let isPointerDragging = false;

    this.renderer.domElement.addEventListener('pointerdown', (e) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
      pointerDownTime = performance.now();
      isPointerDragging = false;
    });

    // Pointer move for hover raycasting
    this.renderer.domElement.addEventListener('pointermove', (e) => {
      const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (dist > 6) {
        isPointerDragging = true;
      }

      const rect = this.renderer.domElement.getBoundingClientRect();
      this.mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      this.checkHover();
    });

    // Pointer up for reliable building selection without accidental zoom on drag
    this.renderer.domElement.addEventListener('pointerup', (e) => {
      const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      const elapsed = performance.now() - pointerDownTime;

      // Ignore camera drag (orbit/pan) operations
      if (isPointerDragging || dist > 6 || elapsed > 450) {
        return;
      }

      const rect = this.renderer.domElement.getBoundingClientRect();
      this.mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      this.raycaster.setFromCamera(this.mouse, this.camera);
      const intersects = this.raycaster.intersectObjects(this.interactiveMeshes, false);

      if (intersects.length > 0) {
        const hit = intersects[0];
        const bldgId = hit.object.userData.buildingId;
        if (bldgId) {
          // Select building WITHOUT camera zoom
          this.selectBuilding(bldgId, false);
        }
      }
    });

    // Prevent default click from triggering unwanted actions
    this.renderer.domElement.addEventListener('click', (e) => {
      e.preventDefault();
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

  selectBuilding(buildingId, focusCamera = false) {
    this.selectedBuildingId = buildingId;
    const bldgConfig = BUILDINGS_3D.find(b => b.id === buildingId);

    if (!bldgConfig) {
      this.selectionHighlight.visible = false;
      return;
    }

    // Position and scale selection bounding wireframe
    const bldgGroup = this.buildingGroups.get(buildingId);
    if (bldgGroup) {
      const box = new THREE.Box3().setFromObject(bldgGroup);
      const size = new THREE.Vector3();
      const center = new THREE.Vector3();
      box.getSize(size);
      box.getCenter(center);

      this.selectionHighlight.scale.set(size.x + 1.2, size.y + 1.0, size.z + 1.2);
      this.selectionHighlight.position.copy(center);
      this.selectionHighlight.visible = true;
    }

    // Camera Focus ONLY if explicitly requested (never automatic on click)
    if (focusCamera) {
      this.cameraController.focusOnBuilding(bldgConfig.position, bldgConfig.height);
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
  }

  /**
   * Toggle Lighting Mode: 'day' | 'sunset' | 'night'
   */
  setLightingMode(mode) {
    this.currentLightingMode = mode;

    if (mode === 'day') {
      this.scene.background.setHex(0xdbeafe);
      this.scene.fog.color.setHex(0xdbeafe);
      this.ambientLight.color.setHex(0xffffff);
      this.ambientLight.intensity = 0.65;
      this.hemiLight.color.setHex(0xe0f2fe);
      this.hemiLight.groundColor.setHex(0x1e293b);
      this.sunLight.color.setHex(0xfffbeb);
      this.sunLight.intensity = 1.4;
      this.renderer.toneMappingExposure = 1.1;
    } else if (mode === 'sunset') {
      this.scene.background.setHex(0xfdba74); // Warm sunset orange
      this.scene.fog.color.setHex(0xfdba74);
      this.ambientLight.color.setHex(0xfed7aa);
      this.ambientLight.intensity = 0.55;
      this.sunLight.color.setHex(0xf97316); // Amber sun
      this.sunLight.intensity = 1.8;
      this.sunLight.position.set(-160, 45, 120);
      this.renderer.toneMappingExposure = 1.2;
    } else if (mode === 'night') {
      this.scene.background.setHex(0x090d16); // Deep midnight blue
      this.scene.fog.color.setHex(0x090d16);
      this.ambientLight.color.setHex(0x38bdf8);
      this.ambientLight.intensity = 0.18;
      this.hemiLight.color.setHex(0x1e293b);
      this.hemiLight.groundColor.setHex(0x020617);
      this.sunLight.color.setHex(0x60a5fa);
      this.sunLight.intensity = 0.35;
      this.renderer.toneMappingExposure = 1.4;
    }
  }

  animate() {
    requestAnimationFrame(this.animate);
    const delta = this.clock.getDelta();

    // Update camera controller & path ribbon animations
    this.cameraController.update(delta);
    this.pathVisualizer.update(delta);

    // Pulse selection box
    if (this.selectionHighlight && this.selectionHighlight.visible) {
      const pulse = 0.6 + Math.sin(this.clock.getElapsedTime() * 4) * 0.25;
      this.selectionHighlight.material.opacity = pulse;
    }

    this.renderer.render(this.scene, this.camera);
  }
}
