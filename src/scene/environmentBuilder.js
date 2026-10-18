import * as THREE from 'three';
import { WALKWAY_NODES_3D, WALKWAY_EDGES_3D } from '../data/campus3DData.js';

export class EnvironmentBuilder {
  constructor() {
    this.initMaterials();
  }

  initMaterials() {
    // Lush Campus Lawn Grass
    this.matGrass = new THREE.MeshStandardMaterial({
      color: 0x2e7d32, // Lush natural green lawn
      roughness: 0.9,
      metalness: 0.05
    });

    this.matGrassLight = new THREE.MeshStandardMaterial({
      color: 0x388e3c,
      roughness: 0.9,
      metalness: 0.05
    });

    // Paved Pedestrian Walkway Pavers
    this.matWalkway = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0, // Clean light stone pavers
      roughness: 0.75,
      metalness: 0.1
    });

    this.matWalkwayBorder = new THREE.MeshStandardMaterial({
      color: 0x94a3b8, // Concrete curb stone
      roughness: 0.8,
      metalness: 0.1
    });

    // Asphalt Campus Roads
    this.matRoad = new THREE.MeshStandardMaterial({
      color: 0x1e293b, // Dark fresh asphalt
      roughness: 0.88,
      metalness: 0.15
    });

    // Road Paint (with polygon offset to eliminate z-fighting with asphalt)
    this.matRoadLineWhite = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      polygonOffset: true,
      polygonOffsetFactor: -1.0,
      polygonOffsetUnits: -1.0
    });
    this.matRoadLineYellow = new THREE.MeshBasicMaterial({
      color: 0xfacc15,
      polygonOffset: true,
      polygonOffsetFactor: -1.0,
      polygonOffsetUnits: -1.0
    });

    // Tree Trunks & Foliage
    this.matTrunk = new THREE.MeshStandardMaterial({
      color: 0x5c3d2e, // Natural woody brown
      roughness: 0.9,
      metalness: 0.05
    });

    this.foliageColors = [
      0x15803d, // Forest green
      0x16a34a, // Vibrant leafy
      0x14532d, // Deep emerald
      0x4ade80  // Fresh spring green
    ];

    this.matStreetlightPole = new THREE.MeshStandardMaterial({
      color: 0x475569,
      roughness: 0.4,
      metalness: 0.8
    });

    this.matStreetlightBulb = new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: 0xfef08a,
      emissiveIntensity: 0.7,
      roughness: 0.2
    });

    this.matBenchWood = new THREE.MeshStandardMaterial({
      color: 0x854d0e,
      roughness: 0.7
    });

    this.matConcrete = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      roughness: 0.85,
      metalness: 0.1
    });

    this.matCarColors = [0xef4444, 0x3b82f6, 0xffffff, 0x1e293b, 0x64748b, 0x10b981];
  }

  /**
   * Builds the entire landscape: ground, roads, walkways, trees, lighting, and props
   */
  buildEnvironment(scene) {
    const envGroup = new THREE.Group();
    envGroup.name = 'campus_environment';

    // 1. Terrain Base
    this.buildTerrain(envGroup);

    // 2. Asphalt Perimeter Roadways (N. Shetty Poly Road & Snehatthi Marg)
    this.buildRoads(envGroup);

    // 3. Paved Walkway Network
    this.buildWalkwayNetwork(envGroup);

    // 4. Landscaping & Trees
    this.buildVegetation(envGroup);

    // 5. Street Furniture, Benches & Streetlights
    this.buildStreetFurniture(envGroup);

    // 6. Parked Vehicles in South Parking Plaza
    this.buildVehicles(envGroup);

    // 7. 3D Architectural Road Signs
    this.buildRoadSignage(envGroup);

    // Enable shadows
    envGroup.traverse((child) => {
      if (child.isMesh) {
        child.receiveShadow = true;
        if (child.geometry && child.geometry.type !== 'PlaneGeometry' && !child.name.includes('ground_plane')) {
          child.castShadow = true;
        }
      }
    });

    scene.add(envGroup);
    return envGroup;
  }

  /**
   * 1. Ground Terrain Base
   */
  buildTerrain(group) {
    // Vast outer ground plane
    const outerPlaneGeo = new THREE.PlaneGeometry(380, 340);
    const outerPlane = new THREE.Mesh(outerPlaneGeo, this.matGrass);
    outerPlane.rotation.x = -Math.PI / 2;
    outerPlane.position.y = -0.05;
    outerPlane.name = 'ground_plane';
    group.add(outerPlane);

    // Campus Main Baseboard Platform
    const campusBaseGeo = new THREE.BoxGeometry(290, 0.3, 250);
    const campusBase = new THREE.Mesh(campusBaseGeo, this.matGrassLight);
    campusBase.position.y = -0.15;
    group.add(campusBase);

    // Perimeter Security Boundary Wall
    const wallH = 1.6;
    const wallThick = 0.4;
    const wallMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.8 });

    // West Wall
    const wallW = new THREE.Mesh(new THREE.BoxGeometry(wallThick, wallH, 246), wallMat);
    wallW.position.set(-144, wallH / 2, 0);
    group.add(wallW);

    // North Wall
    const wallN = new THREE.Mesh(new THREE.BoxGeometry(286, wallH, wallThick), wallMat);
    wallN.position.set(0, wallH / 2, -124);
    group.add(wallN);
  }

  /**
   * 2. Campus Roads & Thoroughfares (Based on Updated Map)
   */
  buildRoads(group) {
    // Snehatthi Marg (East Campus Avenue along eastern perimeter)
    const eastRoadLen = 220;
    const eastRoadW = 14;
    const eastRoad = new THREE.Mesh(new THREE.BoxGeometry(eastRoadW, 0.08, eastRoadLen), this.matRoad);
    eastRoad.position.set(104, 0.04, 0);
    eastRoad.rotation.y = 0.46; // Matching campus eastern perimeter angle
    group.add(eastRoad);

    // Snehatthi Marg Yellow Center Line
    const eastYellowLine = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.1, eastRoadLen - 20), this.matRoadLineYellow);
    eastYellowLine.position.set(104, 0.05, 0);
    eastYellowLine.rotation.y = 0.46;
    group.add(eastYellowLine);

    // Snehatthi Marg Sidewalk Curbs
    const eastCurb = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.22, eastRoadLen), this.matConcrete);
    eastCurb.position.set(97, 0.11, 4);
    eastCurb.rotation.y = 0.46;
    group.add(eastCurb);
  }

  /**
   * 3. Paved Walkway Network Connecting All Buildings
   */
  buildWalkwayNetwork(group) {
    const nodeMap = new Map();
    WALKWAY_NODES_3D.forEach(n => nodeMap.set(n.id, n));

    // Calculate node degree and incident edges
    const nodeEdges = new Map();
    WALKWAY_NODES_3D.forEach(n => nodeEdges.set(n.id, []));
    WALKWAY_EDGES_3D.forEach(edge => {
      if (nodeEdges.has(edge.from)) nodeEdges.get(edge.from).push(edge);
      if (nodeEdges.has(edge.to)) nodeEdges.get(edge.to).push(edge);
    });

    const pathWidth = 3.2;
    const pathHeight = 0.08;
    const halfW = pathWidth / 2; // 1.6m

    WALKWAY_EDGES_3D.forEach(edge => {
      const u = nodeMap.get(edge.from);
      const v = nodeMap.get(edge.to);
      if (!u || !v) return;

      const dx = v.x - u.x;
      const dz = v.z - u.z;
      const length = Math.sqrt(dx * dx + dz * dz);
      if (length < 0.1) return;

      const midX = (u.x + v.x) / 2;
      const midZ = (u.z + v.z) / 2;
      const angle = Math.atan2(dx, dz);

      // Paved Segment Box (elevated at y = 0.06, top surface is at y = 0.10)
      const pathGeo = new THREE.BoxGeometry(pathWidth, pathHeight, length);
      const pathMesh = new THREE.Mesh(pathGeo, this.matWalkway);
      pathMesh.position.set(midX, pathHeight / 2 + 0.02, midZ);
      pathMesh.rotation.y = angle;
      group.add(pathMesh);

      // Truncate curbs at junctions so they never slice across intersecting walkways or fight with perpendicular curbs
      const uDegree = (nodeEdges.get(edge.from) || []).length;
      const vDegree = (nodeEdges.get(edge.to) || []).length;
      const startTrim = uDegree > 1 ? halfW : 0.0;
      const endTrim = vDegree > 1 ? halfW : 0.0;
      const curbLen = length - startTrim - endTrim;

      if (curbLen > 0.6) {
        const curbGeo = new THREE.BoxGeometry(0.22, pathHeight + 0.03, curbLen);
        const curbZ = (startTrim - endTrim) / 2;

        const curbL = new THREE.Mesh(curbGeo, this.matWalkwayBorder);
        curbL.position.set(-pathWidth / 2 - 0.11, (pathHeight + 0.03) / 2, curbZ);
        pathMesh.add(curbL);

        const curbR = new THREE.Mesh(curbGeo, this.matWalkwayBorder);
        curbR.position.set(pathWidth / 2 + 0.11, (pathHeight + 0.03) / 2, curbZ);
        pathMesh.add(curbR);
      }
    });

    // Paved Plaza Junctions (Clean underlay nodes at multi-branch crossings without circular ridges or z-fighting)
    WALKWAY_NODES_3D.forEach(node => {
      const edges = nodeEdges.get(node.id) || [];
      if (edges.length <= 1) return; // No junction needed for dead ends

      // If it is a collinear 2-way continuous straight line, skip disc to avoid circular seam
      if (edges.length === 2) {
        const e1 = edges[0];
        const e2 = edges[1];
        const other1 = nodeMap.get(e1.from === node.id ? e1.to : e1.from);
        const other2 = nodeMap.get(e2.from === node.id ? e2.to : e2.from);
        if (other1 && other2) {
          const v1x = other1.x - node.x, v1z = other1.z - node.z;
          const v2x = other2.x - node.x, v2z = other2.z - node.z;
          const len1 = Math.hypot(v1x, v1z);
          const len2 = Math.hypot(v2x, v2z);
          if (len1 > 0.1 && len2 > 0.1) {
            const dot = (v1x * v2x + v1z * v2z) / (len1 * len2);
            if (dot < -0.96) {
              return; // Continuous straight path, skip circular junction disc
            }
          }
        }
      }

      // Smooth junction underlay disc that seals angular corner voids between paths
      const plazaGeo = new THREE.CylinderGeometry(pathWidth * 0.52, pathWidth * 0.52, pathHeight, 24);
      const plaza = new THREE.Mesh(plazaGeo, this.matWalkway);
      plaza.position.set(node.x, pathHeight / 2 + 0.019, node.z);
      group.add(plaza);
    });

    // Administrative Flag Plaza in front of Balekundri Office Grand Stairs
    const adminPlazaGeo = new THREE.CylinderGeometry(8, 8, pathHeight + 0.015, 32);
    const adminPlaza = new THREE.Mesh(adminPlazaGeo, this.matWalkway);
    adminPlaza.position.set(-66, pathHeight / 2 + 0.01, 54);
    group.add(adminPlaza);

    // College Flagpole
    const poleGeo = new THREE.CylinderGeometry(0.12, 0.2, 14, 12);
    const pole = new THREE.Mesh(poleGeo, this.matStreetlightPole);
    pole.position.set(-66, 7, 54);
    group.add(pole);

    const flagGeo = new THREE.BoxGeometry(2.4, 1.4, 0.05);
    const flagMat = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.5 });
    const flag = new THREE.Mesh(flagGeo, flagMat);
    flag.position.set(-64.7, 13, 54);
    group.add(flag);
  }

  /**
   * 4. Procedural 3D Trees & Vegetation Matching the Updated Map
   */
  buildVegetation(group) {
    // Tree coordinates strictly positioned in garden lawns flanking walkways (never on paths)
    const treeCoords = [
      // Northern Boundary & Girls Hostel Courtyard
      { x: -50, z: -108 }, { x: -35, z: -108 }, { x: -20, z: -108 }, { x: -5, z: -108 }, { x: 10, z: -108 },
      { x: -22, z: -94 }, { x: -32, z: -94 }, { x: -12, z: -94 }, { x: -28, z: -84 }, { x: -16, z: -84 },
      { x: -68, z: -98 }, { x: -68, z: -82 }, { x: 26, z: -98 }, { x: 26, z: -82 },

      // Side Residence & Northwest Lawn
      { x: -94, z: -86 }, { x: -80, z: -86 }, { x: -108, z: -68 }, { x: -80, z: -68 },
      { x: -94, z: -48 }, { x: -80, z: -48 }, { x: -64, z: -62 },

      // West Academic & Seminar Garden Lawn (safely east of boulevard)
      { x: -84, z: -12 }, { x: -84, z: 12 }, { x: -84, z: 28 }, { x: -84, z: 48 },
      { x: -74, z: -24 }, { x: -74, z: -4 }, { x: -110, z: 66 }, { x: -110, z: 82 },

      // Twin Temples, Canteen & Office Garden
      { x: -74, z: 10 }, { x: -48, z: 16 }, { x: -45, z: 28 },
      { x: -74, z: 34 }, { x: -48, z: 30 }, { x: -52, z: 28 }, { x: -70, z: 49 },
      { x: -88, z: 70 }, { x: -44, z: 70 }, { x: -90, z: 86 }, { x: -42, z: 86 },

      // South Entrance & Parking Boulevard
      { x: -24, z: 76 }, { x: -24, z: 82 }, { x: 18, z: 76 }, { x: 26, z: 82 },
      { x: -14, z: 82 }, { x: 14, z: 82 },

      // Central Ground Perimeter Tree Ring (Placed safely in perimeter lawns)
      { x: -48, z: 6 }, { x: -48, z: -8 }, { x: -48, z: -20 }, { x: 18, z: -34 },
      { x: 38, z: -14 }, { x: 38, z: 24 }, { x: 24, z: 40 }, { x: -28, z: 40 },

      // PUC Building & South-East Grove
      { x: 32, z: 74 }, { x: 42, z: 80 }, { x: 58, z: 80 }, { x: 72, z: 76 },
      { x: 34, z: 56 }, { x: 68, z: 56 },

      // RN Shetty Polytechnic Inner Courtyard Garden (Positioned in quadrangle lawn beds)
      { x: 66, z: -18 }, { x: 66, z: -6 }, { x: 78, z: 6 }, { x: 78, z: 18 },

      // Northeast Workshop & Snehatthi Marg Avenue
      { x: 56, z: -72 }, { x: 74, z: -66 },
      { x: 88, z: -58 }, { x: 94, z: -38 }, { x: 98, z: -18 }, { x: 102, z: 4 }, { x: 112, z: 24 },
      { x: 102, z: 46 }, { x: 114, z: 68 }
    ];

    treeCoords.forEach((coord, i) => {
      const type = i % 3 === 0 ? 'conifer' : i % 3 === 1 ? 'deciduous' : 'bushy';
      const scale = 0.85 + (i % 5) * 0.1;
      const tree = this.createTree(type, scale);
      tree.position.set(coord.x, 0, coord.z);
      group.add(tree);
    });

    // Royal Palm Tree Avenues (Signature SGBIT feature from Physical Scale Model vframe_10.jpg, vframe_15.jpg, vframe_95.jpg)
    const palmCoords = [
      // Flanking Central Entrance Avenue
      { x: -18, z: 62 }, { x: -18, z: 52 }, { x: -18, z: 42 },
      { x: 10, z: 62 }, { x: 10, z: 52 }, { x: 10, z: 42 },
      // Surrounding Administrative Headquarters & Entrance Garden
      { x: -44, z: 64 }, { x: -44, z: 76 }, { x: -88, z: 64 }, { x: -88, z: 76 },
      // Sacred Twin Temples Forecourt Garden
      { x: -56, z: 22 }, { x: -42, z: 36 }, { x: -70, z: 36 },
      // Sports Pavilion Approach & Ground Corners
      { x: -28, z: 38 }, { x: 20, z: 38 }, { x: -44, z: -10 }, { x: 34, z: -10 }
    ];

    palmCoords.forEach((coord, i) => {
      const palm = this.createPalmTree(0.95 + (i % 3) * 0.08);
      palm.position.set(coord.x, 0, coord.z);
      group.add(palm);
    });

    // Formal Hedges flanking Pavilion & Office
    this.createHedgeRow(group, -20, -14, 50, 0); // Flanking pavilion west wall
    this.createHedgeRow(group, 12, 18, 50, 0);   // Flanking pavilion east wall
    this.createHedgeRow(group, -94, -82, 86, 0); // Flanking office west lawn
    this.createHedgeRow(group, -50, -38, 86, 0); // Flanking office east lawn
  }

  /**
   * Helper: Procedural Royal Palm Tree Generation (Areca / Roystonea Palms)
   */
  createPalmTree(scale = 1.0) {
    const palmGroup = new THREE.Group();
    const trunkH = 8.5 * scale;
    const trunkR = 0.28 * scale;

    // Segmented ringed trunk of Royal Palm with realistic node rings
    const segCount = 10;
    const segH = trunkH / segCount;
    for (let s = 0; s < segCount; s++) {
      const segTaper = 1.0 - s * 0.032;
      const segGeo = new THREE.CylinderGeometry(trunkR * segTaper * 0.94, trunkR * segTaper, segH, 10);
      const segMat = new THREE.MeshStandardMaterial({
        color: s % 2 === 0 ? 0x9ca3af : 0x6b7280, // Ringed palm bark tones
        roughness: 0.85
      });
      const segMesh = new THREE.Mesh(segGeo, segMat);
      segMesh.position.y = s * segH + segH / 2;
      palmGroup.add(segMesh);
    }

    // Smooth Green Crownshaft (Upper trunk sheath)
    const crownshaftH = 1.5 * scale;
    const crownshaftGeo = new THREE.CylinderGeometry(trunkR * 0.65, trunkR * 0.72, crownshaftH, 10);
    const crownshaftMat = new THREE.MeshStandardMaterial({
      color: 0x15803d, // Vibrant emerald green
      roughness: 0.4
    });
    const crownshaft = new THREE.Mesh(crownshaftGeo, crownshaftMat);
    crownshaft.position.y = trunkH + crownshaftH / 2;
    palmGroup.add(crownshaft);

    // Radiating Drooping Palm Fronds (12 gracefully arching fronds)
    const frondCount = 12;
    const frondMat = new THREE.MeshStandardMaterial({
      color: 0x16a34a,
      roughness: 0.6,
      side: THREE.DoubleSide
    });

    for (let f = 0; f < frondCount; f++) {
      const angle = (f / frondCount) * Math.PI * 2;
      const frondLen = 4.2 * scale;
      const droopCurve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(0, trunkH + crownshaftH, 0),
        new THREE.Vector3(Math.cos(angle) * (frondLen * 0.55), trunkH + crownshaftH + 1.2 * scale, Math.sin(angle) * (frondLen * 0.55)),
        new THREE.Vector3(Math.cos(angle) * frondLen, trunkH + crownshaftH - 0.8 * scale, Math.sin(angle) * frondLen)
      );

      const frondGeo = new THREE.TubeGeometry(droopCurve, 8, 0.09 * scale, 6, false);
      const frondMesh = new THREE.Mesh(frondGeo, frondMat);
      palmGroup.add(frondMesh);

      // Palm Leaf Rib Blade (feathery pinnate canopy)
      const bladeGeo = new THREE.PlaneGeometry(0.85 * scale, frondLen * 0.7);
      const blade = new THREE.Mesh(bladeGeo, frondMat);
      blade.position.set(Math.cos(angle) * (frondLen * 0.5), trunkH + crownshaftH + 0.4 * scale, Math.sin(angle) * (frondLen * 0.5));
      blade.lookAt(0, trunkH + crownshaftH + 2.0, 0);
      blade.rotation.z = Math.PI / 2;
      palmGroup.add(blade);
    }

    return palmGroup;
  }

  /**
   * Helper: Procedural Tree Generation
   */
  createTree(type = 'deciduous', scale = 1.0) {
    if (type === 'palm') {
      return this.createPalmTree(scale);
    }
    const treeGroup = new THREE.Group();
    const trunkH = 3.5 * scale;
    const trunkR = 0.35 * scale;

    // Wood Trunk
    const trunkGeo = new THREE.CylinderGeometry(trunkR * 0.7, trunkR, trunkH, 8);
    const trunk = new THREE.Mesh(trunkGeo, this.matTrunk);
    trunk.position.y = trunkH / 2;
    treeGroup.add(trunk);

    const color = this.foliageColors[Math.floor(Math.random() * this.foliageColors.length)];
    const foliageMat = new THREE.MeshStandardMaterial({
      color: color,
      roughness: 0.8,
      metalness: 0.05,
      flatShading: true
    });

    if (type === 'conifer') {
      // Stacked pine cones
      for (let t = 0; t < 3; t++) {
        const coneGeo = new THREE.ConeGeometry((3.2 - t * 0.7) * scale, 3.0 * scale, 7);
        const cone = new THREE.Mesh(coneGeo, foliageMat);
        cone.position.y = trunkH + t * 1.8 * scale;
        treeGroup.add(cone);
      }
    } else {
      // Deciduous multi-spherical crown
      const crownGeo1 = new THREE.DodecahedronGeometry(2.6 * scale, 1);
      const crown1 = new THREE.Mesh(crownGeo1, foliageMat);
      crown1.position.y = trunkH + 2.0 * scale;
      treeGroup.add(crown1);

      const crownGeo2 = new THREE.DodecahedronGeometry(2.0 * scale, 1);
      const crown2 = new THREE.Mesh(crownGeo2, foliageMat);
      crown2.position.set(0.6 * scale, trunkH + 3.2 * scale, 0.4 * scale);
      treeGroup.add(crown2);
    }

    return treeGroup;
  }

  createHedgeRow(group, x1, x2, z, y = 0) {
    const len = Math.abs(x2 - x1);
    const midX = (x1 + x2) / 2;
    const hedgeMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.9 });
    const hedgeGeo = new THREE.BoxGeometry(len, 1.1, 1.2);
    const hedge = new THREE.Mesh(hedgeGeo, hedgeMat);
    hedge.position.set(midX, y + 0.55, z);
    group.add(hedge);
  }

  /**
   * 5. Street Furniture: Modern Lamp Posts & Benches
   */
  buildStreetFurniture(group) {
    // Streetlights flanking walkways with proper clearances
    const lightCoords = [
      { x: -7.5, z: 86 }, { x: -7.5, z: 68 }, { x: -28, z: 62 },
      { x: -22, z: 37 }, { x: 14, z: 37 }, // Flanking ground south walkway
      { x: -45, z: 34 }, { x: -45, z: 5 }, { x: -45, z: -28 }, // West Promenade margin
      { x: 47, z: 34 }, { x: 47, z: 5 }, { x: 47, z: -28 },   // East Promenade margin
      { x: 0, z: -31 }, { x: -28, z: -31 }, { x: -22, z: -72 }, // North promenade & hostel
      { x: -66, z: 48 }, { x: -92, z: 48 }, { x: -92, z: 12 }, // Admin, seminar, academic
      { x: 20, z: 62 }, { x: 36, z: 48 }, { x: 75, z: 42 },   // East sector & PUC
      // Campus entrance & east perimeter avenue
      { x: -28, z: 89 }, { x: 22, z: 89 }, { x: 96, z: -30 }, { x: 104, z: 12 }
    ];

    lightCoords.forEach(c => {
      const poleH = 6.5;
      const poleGeo = new THREE.CylinderGeometry(0.1, 0.16, poleH, 8);
      const pole = new THREE.Mesh(poleGeo, this.matStreetlightPole);
      pole.position.set(c.x, poleH / 2, c.z);
      group.add(pole);

      // Arm & Lamp Head
      const armGeo = new THREE.BoxGeometry(0.8, 0.1, 0.1);
      const arm = new THREE.Mesh(armGeo, this.matStreetlightPole);
      arm.position.set(c.x + 0.35, poleH, c.z);
      group.add(arm);

      const bulbGeo = new THREE.SphereGeometry(0.2, 8, 8);
      const bulb = new THREE.Mesh(bulbGeo, this.matStreetlightBulb);
      bulb.position.set(c.x + 0.7, poleH - 0.15, c.z);
      group.add(bulb);
    });

    // Campus Benches in courtyards and along Ground perimeter
    const benchCoords = [
      { x: -39, z: 20, rot: Math.PI / 2 },
      { x: -39, z: -10, rot: Math.PI / 2 },
      { x: 41, z: 20, rot: -Math.PI / 2 },
      { x: 41, z: -10, rot: -Math.PI / 2 },
      { x: -16, z: 37, rot: 0 },
      { x: 8, z: 37, rot: 0 },
      { x: -52, z: 48, rot: Math.PI / 2 },
      { x: -60, z: 48, rot: -Math.PI / 2 }
    ];

    benchCoords.forEach(bc => {
      const bench = new THREE.Group();
      const seat = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.08, 0.6), this.matBenchWood);
      seat.position.y = 0.45;
      bench.add(seat);

      const back = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.5, 0.08), this.matBenchWood);
      back.position.set(0, 0.7, -0.26);
      bench.add(back);

      // Legs
      const legL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.45, 0.55), this.matStreetlightPole);
      legL.position.set(-0.9, 0.225, 0);
      bench.add(legL);

      const legR = legL.clone();
      legR.position.x = 0.9;
      bench.add(legR);

      bench.position.set(bc.x, 0, bc.z);
      bench.rotation.y = bc.rot;
      group.add(bench);
    });
  }

  /**
   * 6. Parked & Traveling Scale-Model Vehicles (Matching Physical Scale Model vframe_2.jpg & vframe_15.jpg)
   */
  buildVehicles(group) {
    const carSlots = [
      // South Parking Plaza Bays
      { x: -22, z: 72, rot: 0, color: 0xef4444 }, // Red Sedan
      { x: -17.5, z: 72, rot: 0, color: 0xffffff }, // White Sedan
      { x: -13, z: 72, rot: 0, color: 0x1e293b }, // Slate Grey SUV
      { x: 6, z: 72, rot: 0, color: 0x2563eb }, // Royal Blue Compact
      { x: 10.5, z: 72, rot: 0, color: 0x64748b }, // Silver Sedan
      { x: 15, z: 72, rot: 0, color: 0x059669 }, // Emerald Hatchback
      { x: 19.5, z: 72, rot: 0, color: 0xffffff }, // White Car
      // Signature Vehicles from Video
      { x: -38, z: 88, rot: Math.PI / 2, color: 0xeab308 }, // Yellow Sports Car driving along perimeter road (vframe_2.jpg)
      { x: -10, z: 88, rot: Math.PI / 2, color: 0xef4444 }, // Red Coupe near Main Gate (vframe_15.jpg)
      { x: -66, z: 79, rot: 0, color: 0xffffff } // White Executive VIP car at Administration stairs (vframe_10.jpg)
    ];

    carSlots.forEach(slot => {
      const carGroup = new THREE.Group();
      const carMat = new THREE.MeshStandardMaterial({
        color: slot.color,
        roughness: 0.28,
        metalness: 0.75
      });

      // Lower Aerodynamic Chassis
      const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.62, 4.3), carMat);
      chassis.position.y = 0.44;
      carGroup.add(chassis);

      // Cabin / Greenhouse
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.58, 2.3), carMat);
      cabin.position.set(0, 0.94, -0.2);
      carGroup.add(cabin);

      // Windshield & Rear Window (Glossy Dark Tint)
      const glassMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.1, metalness: 0.9 });
      const fGlass = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.48, 0.1), glassMat);
      fGlass.rotation.x = -0.35;
      fGlass.position.set(0, 0.92, 0.92);
      carGroup.add(fGlass);

      const rGlass = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.48, 0.1), glassMat);
      rGlass.rotation.x = 0.35;
      rGlass.position.set(0, 0.92, -1.32);
      carGroup.add(rGlass);

      // Dual Headlights (Gleaming Emissive)
      const lightMat = new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xfef08a, emissiveIntensity: 0.7 });
      for (let hx of [-0.68, 0.68]) {
        const hLight = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.18, 0.08), lightMat);
        hLight.position.set(hx, 0.52, 2.16);
        carGroup.add(hLight);
      }

      // Dual Taillights (Red Emissive)
      const tailMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 0.8 });
      for (let tx of [-0.68, 0.68]) {
        const tLight = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.18, 0.08), tailMat);
        tLight.position.set(tx, 0.52, -2.16);
        carGroup.add(tLight);
      }

      // 4 Wheels
      const wheelMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.9 });
      for (let wx of [-1.08, 1.08]) {
        for (let wz of [-1.3, 1.3]) {
          const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.25, 12), wheelMat);
          wheel.rotation.z = Math.PI / 2;
          wheel.position.set(wx, 0.32, wz);
          carGroup.add(wheel);
        }
      }

      carGroup.position.set(slot.x, 0.05, slot.z);
      carGroup.rotation.y = slot.rot;
      group.add(carGroup);
    });
  }

  /**
   * 7. 3D Architectural Road Name Signboards
   */
  buildRoadSignage(group) {
    // East Avenue Sign: "Snehatthi Marg"
    this.createRoadSign(group, 96, 0, 46, 0.46, 'Snehatthi Marg');
  }

  createRoadSign(group, x, y, z, rotY, text) {
    const signGroup = new THREE.Group();

    // Steel post
    const postH = 3.6;
    const postGeo = new THREE.CylinderGeometry(0.08, 0.08, postH, 8);
    const post = new THREE.Mesh(postGeo, this.matStreetlightPole);
    post.position.y = postH / 2;
    signGroup.add(post);

    // Green Highway Board
    const boardW = 9.5;
    const boardH = 1.4;
    const boardGeo = new THREE.BoxGeometry(boardW, boardH, 0.15);
    const boardMat = new THREE.MeshStandardMaterial({
      color: 0x065f46, // Highway green
      roughness: 0.4
    });
    const board = new THREE.Mesh(boardGeo, boardMat);
    board.position.y = postH + 0.4;
    signGroup.add(board);

    // Border Frame
    const borderGeo = new THREE.BoxGeometry(boardW + 0.2, boardH + 0.2, 0.08);
    const borderMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5 });
    const border = new THREE.Mesh(borderGeo, borderMat);
    border.position.y = postH + 0.4;
    signGroup.add(border);

    signGroup.position.set(x, y, z);
    signGroup.rotation.y = rotY;
    group.add(signGroup);
  }
}
