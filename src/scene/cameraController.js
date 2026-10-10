import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export class CameraController {
  constructor(camera, domElement) {
    this.camera = camera;
    this.domElement = domElement;

    this.controls = new OrbitControls(this.camera, this.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.06;
    this.controls.screenSpacePanning = false;

    // Architectural viewing limits
    this.controls.minDistance = 12;
    this.controls.maxDistance = 320;
    this.controls.maxPolarAngle = Math.PI / 2 - 0.05; // Do not go below ground
    this.controls.minPolarAngle = 0.1;

    // Animation transition state
    this.isTransitioning = false;
    this.targetPos = new THREE.Vector3();
    this.targetLookAt = new THREE.Vector3();
    this.transitionDuration = 1.2;
    this.transitionTime = 0;
    this.startPos = new THREE.Vector3();
    this.startLookAt = new THREE.Vector3();

    // Default Overview Camera Setup
    this.setOverviewView(false);
  }

  setOverviewView(animate = true) {
    this.camera.up.set(0, 1, 0);
    const pos = new THREE.Vector3(-6, 115, 155);
    const target = new THREE.Vector3(-4, 0, -5);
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
    const pos = new THREE.Vector3(-4, 235, 0);
    const target = new THREE.Vector3(-4, 0, 0);
    this.transitionTo(pos, target, animate ? 1.0 : 0);
  }

  focusOnBuilding(position, height = 15, animate = true) {
    this.camera.up.set(0, 1, 0);
    const offsetDistance = Math.max(28, height * 2.2);
    const pos = new THREE.Vector3(
      position.x + offsetDistance * 0.7,
      position.y + height * 0.9 + 14,
      position.z + offsetDistance * 0.7
    );
    const target = new THREE.Vector3(position.x, position.y + height * 0.4, position.z);
    this.transitionTo(pos, target, animate ? 1.1 : 0);
  }

  transitionTo(pos, lookAt, duration = 1.0) {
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

  update(delta) {
    if (this.isTransitioning) {
      this.transitionTime += delta;
      const progress = Math.min(1.0, this.transitionTime / this.transitionDuration);
      
      // Smooth cubic ease out
      const t = 1 - Math.pow(1 - progress, 3);

      this.camera.position.lerpVectors(this.startPos, this.targetPos, t);
      this.controls.target.lerpVectors(this.startLookAt, this.targetLookAt, t);

      if (progress >= 1.0) {
        this.isTransitioning = false;
      }
    }

    this.controls.update();
  }

  reset() {
    this.setOverviewView(true);
  }
}
