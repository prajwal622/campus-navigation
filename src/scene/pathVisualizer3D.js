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
   * Build a CurvePath that follows straight walkway centerlines exactly and
   * uses tight corner fillets (<= 1.15m) that stay strictly inside walkway junctions.
   */
  _buildAlignedCurve(points) {
    const curvePath = new THREE.CurvePath();
    if (points.length < 2) return curvePath;

    let prevEnd = points[0].clone();

    for (let i = 1; i < points.length - 1; i++) {
      const a = points[i - 1];
      const b = points[i];
      const c = points[i + 1];

      const vIn = new THREE.Vector3().subVectors(b, a);
      const vOut = new THREE.Vector3().subVectors(c, b);
      const lenIn = vIn.length();
      const lenOut = vOut.length();
      if (lenIn < 0.01 || lenOut < 0.01) continue;

      const dirIn = vIn.clone().divideScalar(lenIn);
      const dirOut = vOut.clone().divideScalar(lenOut);
      const dot = dirIn.dot(dirOut);

      // Straight continuation: keep exact segment without corner fillet
      if (dot > 0.995) {
        if (prevEnd.distanceTo(b) > 0.01) {
          curvePath.add(new THREE.LineCurve3(prevEnd, b.clone()));
          prevEnd = b.clone();
        }
        continue;
      }

      // Tight fillet inside the 3.2m-wide walkway junction
      const fillet = Math.min(1.15, lenIn * 0.3, lenOut * 0.3);
      const bIn = b.clone().addScaledVector(dirIn, -fillet);
      const bOut = b.clone().addScaledVector(dirOut, fillet);

      if (prevEnd.distanceTo(bIn) > 0.01) {
        curvePath.add(new THREE.LineCurve3(prevEnd, bIn));
      }
      curvePath.add(new THREE.QuadraticBezierCurve3(bIn, b.clone(), bOut));
      prevEnd = bOut;
    }

    const last = points[points.length - 1];
    if (prevEnd.distanceTo(last) > 0.01) {
      curvePath.add(new THREE.LineCurve3(prevEnd, last.clone()));
    }

    return curvePath;
  }

  /**
   * Build a flat, ground-hugging 3D ribbon mesh (top + side bevels) centered
   * directly on top of the y=0.10 walkway surface with zero z-fighting.
   */
  _buildRibbonGeometry(pts, halfWidth = 0.52, bottomY = 0.118, topY = 0.185) {
    const positions = [];
    const indices = [];

    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      const pPrev = pts[Math.max(0, i - 1)];
      const pNext = pts[Math.min(pts.length - 1, i + 1)];

      let tx = pNext.x - pPrev.x;
      let tz = pNext.z - pPrev.z;
      const tLen = Math.hypot(tx, tz) || 1;
      tx /= tLen;
      tz /= tLen;

      // Perpendicular right vector in XZ plane
      const rx = -tz;
      const rz = tx;

      const lx = p.x - rx * halfWidth;
      const lz = p.z - rz * halfWidth;
      const rgtX = p.x + rx * halfWidth;
      const rgtZ = p.z + rz * halfWidth;

      // 4 vertices per cross-section: [0: left-bottom, 1: left-top, 2: right-top, 3: right-bottom]
      positions.push(
        lx, bottomY, lz,
        lx, topY, lz,
        rgtX, topY, rgtZ,
        rgtX, bottomY, rgtZ
      );

      if (i > 0) {
        const prev = (i - 1) * 4;
        const curr = i * 4;
        // Top face (+Y normal)
        indices.push(prev + 1, curr + 2, curr + 1, prev + 1, prev + 2, curr + 2);
        // Left wall
        indices.push(prev + 0, curr + 1, curr + 0, prev + 0, prev + 1, curr + 1);
        // Right wall
        indices.push(prev + 2, curr + 3, curr + 2, prev + 2, prev + 3, curr + 3);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }

  /**
   * Render a crisp, ground-hugging 3D navigation path aligned to campus walkways
   */
  drawRoute(pathNodes) {
    this.clearRoute();

    if (!pathNodes || pathNodes.length < 2) return;

    // Ground-level centerline points along the walkway network (walkway top surface = 0.10m)
    const points = pathNodes.map(node => new THREE.Vector3(node.x, 0.15, node.z));

    // Exact centerline CurvePath with tight junction fillets
    this.curve = this._buildAlignedCurve(points);
    const totalLen = Math.max(1, this.curve.getLength());
    const sampleCount = Math.max(80, Math.ceil(totalLen * 2.5));
    const sampledPts = this.curve.getSpacedPoints(sampleCount);

    // Thin Crisp White Outer Border (#FFFFFF) for high contrast in Day, Evening & Night modes
    const borderGeo = this._buildRibbonGeometry(sampledPts, 1.40, 0.115, 0.16);
    const borderMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xffffff,
      emissiveIntensity: 0.25,
      roughness: 0.5,
      side: THREE.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1
    });
    const borderMesh = new THREE.Mesh(borderGeo, borderMat);
    this.routeGroup.add(borderMesh);

    // Bold, Wide, Solid Royal Blue (#2563EB) Ground-Level Navigation Strip (2.5m wide on 3.2m walkway)
    const ribbonGeo = this._buildRibbonGeometry(sampledPts, 1.25, 0.13, 0.24);
    const ribbonMat = new THREE.MeshStandardMaterial({
      color: 0x2563eb,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.35,
      roughness: 0.38,
      metalness: 0.08,
      side: THREE.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2
    });

    const routeMesh = new THREE.Mesh(ribbonGeo, ribbonMat);
    this.routeGroup.add(routeMesh);

    // Start (green) & Destination (red) ground pads
    [
      { pt: points[0], color: 0x059669 },
      { pt: points[points.length - 1], color: 0xdc2626 }
    ].forEach(({ pt, color }) => {
      const padGeo = new THREE.CylinderGeometry(1.35, 1.35, 0.12, 24);
      const padMat = new THREE.MeshStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: 0.35,
        roughness: 0.35
      });
      const pad = new THREE.Mesh(padGeo, padMat);
      pad.position.set(pt.x, 0.19, pt.z);
      this.routeGroup.add(pad);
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
    const pulseGeo = new THREE.SphereGeometry(0.38, 14, 14);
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
