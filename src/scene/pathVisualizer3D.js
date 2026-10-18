import * as THREE from 'three';

export class PathVisualizer3D {
  constructor(scene) {
    this.scene = scene;
    this.routeGroup = new THREE.Group();
    this.routeGroup.name = 'active_route_3d';
    this.scene.add(this.routeGroup);

    this.startPin = null;
    this.destPin = null;
    this.pulseMesh = null;
    this.curve = null;
    this.time = 0;
  }

  /**
   * Render an animated 3D glowing path ribbon hugging the walkways
   */
  drawRoute(pathNodes) {
    this.clearRoute();

    if (!pathNodes || pathNodes.length < 2) return;

    // Create 3D points elevated cleanly above walkways and ground
    const points = pathNodes.map(node => new THREE.Vector3(node.x, 0.45, node.z));

    // Smooth spline curve through waypoints
    this.curve = new THREE.CatmullRomCurve3(points, false, 'catmullrom', 0.2);

    // Glowing Tube Mesh
    const tubeGeo = new THREE.TubeGeometry(this.curve, points.length * 16, 0.38, 12, false);
    const tubeMat = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: 0x10b981,
      emissiveIntensity: 1.2,
      roughness: 0.2,
      metalness: 0.1,
      transparent: true,
      opacity: 0.95
    });

    const routeMesh = new THREE.Mesh(tubeGeo, tubeMat);
    this.routeGroup.add(routeMesh);

    // Outer Glow Shell (depthWrite: false to prevent z-fighting with ground)
    const glowGeo = new THREE.TubeGeometry(this.curve, points.length * 16, 0.65, 8, false);
    const glowMat = new THREE.MeshBasicMaterial({
      color: 0x34d399,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
      wireframe: false
    });
    const glowMesh = new THREE.Mesh(glowGeo, glowMat);
    this.routeGroup.add(glowMesh);

    // Junction Waypoint Spheres
    points.forEach((pt, i) => {
      const isStart = i === 0;
      const isDest = i === points.length - 1;
      const r = isStart || isDest ? 0.75 : 0.45;
      const dotGeo = new THREE.SphereGeometry(r, 16, 16);
      const dotMat = new THREE.MeshStandardMaterial({
        color: isStart ? 0x10b981 : isDest ? 0xef4444 : 0x06b6d4,
        emissive: isStart ? 0x10b981 : isDest ? 0xef4444 : 0x06b6d4,
        emissiveIntensity: 1.0
      });
      const dot = new THREE.Mesh(dotGeo, dotMat);
      dot.position.copy(pt);
      this.routeGroup.add(dot);
    });

    // 3D Floating "A" and "B" Marker Pins
    const startPt = points[0];
    const destPt = points[points.length - 1];

    this.startPin = this.createFloatingPin('A', 0x10b981);
    this.startPin.position.set(startPt.x, 6, startPt.z);
    this.routeGroup.add(this.startPin);

    this.destPin = this.createFloatingPin('B', 0xef4444);
    this.destPin.position.set(destPt.x, 6, destPt.z);
    this.routeGroup.add(this.destPin);

    // Animated Walking Pulse Dot travelling along the path
    const pulseGeo = new THREE.SphereGeometry(0.6, 16, 16);
    const pulseMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    this.pulseMesh = new THREE.Mesh(pulseGeo, pulseMat);
    this.routeGroup.add(this.pulseMesh);
  }

  /**
   * Helper: Create 3D Floating Location Pin with Letter
   */
  createFloatingPin(letter, colorHex) {
    const pinGroup = new THREE.Group();

    // Inverted Teardrop Cone
    const coneGeo = new THREE.ConeGeometry(1.2, 2.4, 16);
    const coneMat = new THREE.MeshStandardMaterial({
      color: colorHex,
      emissive: colorHex,
      emissiveIntensity: 0.6,
      roughness: 0.2
    });
    const cone = new THREE.Mesh(coneGeo, coneMat);
    cone.rotation.x = Math.PI; // point down
    cone.position.y = 1.2;
    pinGroup.add(cone);

    // Spherical Pin Head
    const headGeo = new THREE.SphereGeometry(1.3, 16, 16);
    const head = new THREE.Mesh(headGeo, coneMat);
    head.position.y = 2.4;
    pinGroup.add(head);

    // Glowing Pulse Ring beneath pin
    const ringGeo = new THREE.RingGeometry(0.8, 1.4, 24);
    const ringMat = new THREE.MeshBasicMaterial({
      color: colorHex,
      transparent: true,
      opacity: 0.7,
      side: THREE.DoubleSide
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = -5.8;
    pinGroup.add(ring);

    return pinGroup;
  }

  /**
   * Update animation loop for floating bobbing and travelling pulse
   */
  update(delta) {
    this.time += delta;

    // Bobbing pins
    if (this.startPin) {
      this.startPin.position.y = 6 + Math.sin(this.time * 3.5) * 0.4;
      this.startPin.rotation.y += delta * 1.2;
    }
    if (this.destPin) {
      this.destPin.position.y = 6 + Math.cos(this.time * 3.5) * 0.4;
      this.destPin.rotation.y += delta * 1.2;
    }

    // Move pulse dot along curve
    if (this.pulseMesh && this.curve) {
      const loopTime = 4.0; // 4 seconds per walk traversal
      const progress = (this.time % loopTime) / loopTime;
      const pt = this.curve.getPointAt(progress);
      this.pulseMesh.position.copy(pt);
      this.pulseMesh.position.y += 0.2;
    }
  }

  clearRoute() {
    while (this.routeGroup.children.length > 0) {
      const obj = this.routeGroup.children[0];
      if (obj.geometry) obj.geometry.dispose();
      this.routeGroup.remove(obj);
    }
    this.startPin = null;
    this.destPin = null;
    this.pulseMesh = null;
    this.curve = null;
  }
}
