import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export class CameraController {
  constructor(camera, domElement) {
    this.camera = camera;
    this.domElement = domElement;

    this.controls = new OrbitControls(this.camera, this.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.screenSpacePanning = true;

    // Architectural viewing limits
    this.controls.minDistance = 25; // Prevents entering building interiors
    this.controls.maxDistance = this._getMaxDistance(); // Allows full campus framing on portrait phones
    this.controls.maxPolarAngle = Math.PI / 2 - 0.08; // ~85 deg: prevents going beneath ground
    this.controls.minPolarAngle = 0.12; // Prevents top-down gimbal lock flip

    // Input sensitivity settings
    this.controls.rotateSpeed = 0.85; // Smooth, predictable orbit
    this.controls.panSpeed = 0.9;
    this.controls.zoomSpeed = 0.6;

    // Explicit Mouse Mappings: Left Drag = Orbit, Right Drag = Pan, Middle = Dolly
    this.controls.mouseButtons = {
      LEFT: THREE.MOUSE.ROTATE,
      MIDDLE: THREE.MOUSE.DOLLY,
      RIGHT: THREE.MOUSE.PAN
    };

    // Explicit Touch Mappings: 1-Finger Drag = Orbit, 2-Finger Pinch/Drag = Dolly & Pan
    this.controls.touches = {
      ONE: THREE.TOUCH.ROTATE,
      TWO: THREE.TOUCH.DOLLY_PAN
    };

    // Let user immediately take over when dragging or pinching during a camera animation
    this.controls.addEventListener('start', () => {
      if (this.isTransitioning) {
        this.isTransitioning = false;
      }
    });

    // Animation transition state
    this.isTransitioning = false;
    this.targetPos = new THREE.Vector3();
    this.targetLookAt = new THREE.Vector3();
    this.transitionDuration = 1.2;
    this.transitionTime = 0;
    this.startPos = new THREE.Vector3();
    this.startLookAt = new THREE.Vector3();

    // Setup high-precision touchpad, wheel, and gesture handling
    this.setupTouchpadAndWheelHandlers();

    // Default Overview Camera Setup
    this.setOverviewView(false);
  }

  /**
   * Keeps camera framing identical on desktop/landscape (scale = 1.0) while
   * pulling back smoothly on narrow portrait phones so the campus isn't cropped.
   */
  _getResponsiveScale() {
    const aspect = this.camera.aspect || 1;
    if (aspect >= 1) return 1;
    return Math.min(1.65, Math.max(1, 1 / Math.sqrt(aspect)));
  }

  _getMaxDistance() {
    return Math.round(280 * this._getResponsiveScale());
  }

  updateResponsiveLimits() {
    if (this.controls) {
      this.controls.maxDistance = this._getMaxDistance();
    }
  }

  setupTouchpadAndWheelHandlers() {
    // Intercept wheel events before OrbitControls to provide smooth touchpad zooming & horizontal panning
    const onWheel = (e) => {
      // Prevent browser page scrolling, gesture navigation, and history back/forward
      e.preventDefault();
      e.stopImmediatePropagation();

      if (this.isTransitioning) return;

      const isPinch = e.ctrlKey;
      const absX = Math.abs(e.deltaX);
      const absY = Math.abs(e.deltaY);

      // Normalize delta across input modes (pixels, lines, pages)
      let dy = e.deltaY;
      let dx = e.deltaX;
      if (e.deltaMode === 1) { // LINE mode
        dy *= 16;
        dx *= 16;
      } else if (e.deltaMode === 2) { // PAGE mode
        dy *= 100;
        dx *= 100;
      }

      // 1. Two-finger horizontal touchpad gesture: pan horizontally sideways
      if (!isPinch && absX > absY * 1.5 && absX > 3) {
        const forward = new THREE.Vector3();
        this.camera.getWorldDirection(forward);
        forward.y = 0;
        forward.normalize();

        const right = new THREE.Vector3();
        right.crossVectors(forward, this.camera.up).normalize();

        const panAmount = Math.max(-10, Math.min(10, dx * 0.08));
        this.camera.position.addScaledVector(right, panAmount);
        this.controls.target.addScaledVector(right, panAmount);
        this.clampTargetBounds();
        this.controls.update();
        return;
      }

      // 2. Vertical scroll (touchpad or mouse wheel) or pinch: controlled smooth zoom
      if (absY > 0 || isPinch) {
        // Clamp delta to prevent sudden erratic jumps from fast flicking
        const clampedY = Math.max(-40, Math.min(40, dy));
        
        // Touchpad pinch is small delta, mouse wheel is ~100
        const zoomRate = isPinch ? 0.007 : 0.0022;
        const scale = Math.exp(clampedY * zoomRate);

        const offset = new THREE.Vector3().subVectors(this.camera.position, this.controls.target);
        const currentDist = offset.length();
        const targetDist = Math.max(
          this.controls.minDistance,
          Math.min(this.controls.maxDistance, currentDist * scale)
        );

        if (Math.abs(targetDist - currentDist) > 0.001) {
          offset.setLength(targetDist);
          this.camera.position.addVectors(this.controls.target, offset);
          this.controls.update();
        }
      }
    };

    // Attach wheel with capture: true so OrbitControls' default wheel listener is bypassed
    this.domElement.addEventListener('wheel', onWheel, { capture: true, passive: false });

    // Disable double-click and double-tap zoom behavior
    const onDblClick = (e) => {
      e.preventDefault();
      e.stopPropagation();
    };
    this.domElement.addEventListener('dblclick', onDblClick, { capture: true, passive: false });
  }

  setOverviewView(animate = true) {
    this.camera.up.set(0, 1, 0);
    const scale = this._getResponsiveScale();
    const target = new THREE.Vector3(-4, 0, -5);
    const offset = new THREE.Vector3(-2, 115, 160).multiplyScalar(scale);
    const pos = target.clone().add(offset);
    this.transitionTo(pos, target, animate ? 1.0 : 0);
  }

  setGroundView(animate = true) {
    this.camera.up.set(0, 1, 0);
    const pos = new THREE.Vector3(-4, 3.8, 25);
    const target = new THREE.Vector3(-4, 6.5, -45);
    this.transitionTo(pos, target, animate ? 1.0 : 0);
  }

  setTopPlanView(animate = true) {
    this.camera.up.set(0, 0, -1);
    const scale = this._getResponsiveScale();
    const pos = new THREE.Vector3(-4, Math.min(390, 235 * scale), 0);
    const target = new THREE.Vector3(-4, 0, 0);
    this.transitionTo(pos, target, animate ? 1.0 : 0);
  }

  focusOnBuilding(center, dimensions = { width: 30, depth: 30 }, height = 15, animate = true) {
    this.camera.up.set(0, 1, 0);

    const cx = (center && center.x !== undefined) ? center.x : 0;
    const cy = (center && center.y !== undefined) ? center.y : 0;
    const cz = (center && center.z !== undefined) ? center.z : 0;

    const w = (dimensions && dimensions.width) || 30;
    const d = (dimensions && dimensions.depth) || 30;
    const h = height || 15;
    const maxHoriz = Math.max(w, d, 18);

    // Calculate suitable zoom distance based on the building's physical dimensions and height
    const scale = this._getResponsiveScale();
    const zoomDist = Math.max(36, Math.min(180, (maxHoriz * 1.15 + h * 0.7) * scale));

    // Preserve the user's current horizontal viewing azimuth
    const currentDir = new THREE.Vector3().subVectors(this.camera.position, this.controls.target);
    currentDir.y = 0;
    if (currentDir.length() > 0.1) {
      currentDir.normalize();
    } else {
      currentDir.set(0.45, 0, 0.89).normalize();
    }

    // Architectural viewing elevation angle (~33 degrees)
    const pitchAngle = 0.58;
    const horizDist = zoomDist * Math.cos(pitchAngle);
    const vertHeight = zoomDist * Math.sin(pitchAngle);

    const pos = new THREE.Vector3(
      cx + currentDir.x * horizDist,
      cy + vertHeight + h * 0.2,
      cz + currentDir.z * horizDist
    );

    const target = new THREE.Vector3(cx, cy + h * 0.35, cz);
    this.transitionTo(pos, target, animate ? 0.95 : 0);
  }

  transitionTo(pos, lookAt, duration = 1.0) {
    // Reset any residual inertia
    if (this.controls) {
      if (this.controls._sphericalDelta) this.controls._sphericalDelta.set(0, 0, 0);
      if (this.controls._panOffset) this.controls._panOffset.set(0, 0, 0);
      if (this.controls._scale !== undefined) this.controls._scale = 1;
    }

    if (duration <= 0) {
      this.camera.position.copy(pos);
      this.controls.target.copy(lookAt);
      this.controls.update();
      this.isTransitioning = false;
      return;
    }

    this.startPos.copy(this.camera.position);
    this.startLookAt.copy(this.controls.target);
    this.targetPos.copy(pos);
    this.targetLookAt.copy(lookAt);

    this.transitionDuration = duration;
    this.transitionTime = 0;
    this.isTransitioning = true;
  }

  clampTargetBounds() {
    if (this.isTransitioning) return;
    // Keep camera target within campus perimeter
    this.controls.target.x = Math.max(-145, Math.min(125, this.controls.target.x));
    this.controls.target.y = Math.max(0, Math.min(25, this.controls.target.y));
    this.controls.target.z = Math.max(-130, Math.min(100, this.controls.target.z));
  }

  update(delta) {
    if (this.isTransitioning) {
      this.transitionTime += delta;
      const progress = Math.min(1.0, this.transitionTime / this.transitionDuration);
      
      // Smooth cubic ease out
      const t = 1 - Math.pow(1 - progress, 3);

      this.camera.position.lerpVectors(this.startPos, this.targetPos, t);
      this.controls.target.lerpVectors(this.startLookAt, this.targetLookAt, t);

      // Prevent residual momentum during transition
      if (this.controls._sphericalDelta) this.controls._sphericalDelta.set(0, 0, 0);
      if (this.controls._panOffset) this.controls._panOffset.set(0, 0, 0);

      if (progress >= 1.0) {
        this.camera.position.copy(this.targetPos);
        this.controls.target.copy(this.targetLookAt);
        this.isTransitioning = false;
      }
    }

    // Keep camera centered around campus
    this.clampTargetBounds();

    this.controls.update();
  }

  reset() {
    this.setOverviewView(true);
  }
}

