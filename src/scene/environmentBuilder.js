import * as THREE from 'three';
import { WALKWAY_NODES_3D, WALKWAY_EDGES_3D } from '../data/campus3DData.js';

export class EnvironmentBuilder {
  constructor() {
    this.initMaterials();
    /** Public array of { x, z } world positions for every lamp post */
    this.streetlightPositions = [];
  }

  initMaterials() {
    // Campus Lawn Grass (#66845B Natural Olive Green)
    this.matGrass = new THREE.MeshStandardMaterial({
      color: 0x66845b,
      roughness: 0.9,
      metalness: 0.04
    });

    this.matGrassLight = new THREE.MeshStandardMaterial({
      color: 0x66845b,
      roughness: 0.9,
      metalness: 0.04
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
    this.matRoadLineWhite = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.5,
      metalness: 0.05
    });
    this.matRoadLineYellow = new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      roughness: 0.5,
      metalness: 0.05
    });

    // Dedicated Sacred Temple Compound Materials
    this.matTemplePaving = new THREE.MeshStandardMaterial({
      color: 0xf5f0e6, // Warm Dholpur sandstone courtyard slab
      roughness: 0.65,
      metalness: 0.05
    });
    this.matTempleParapet = new THREE.MeshStandardMaterial({
      color: 0xebe3d5, // Carved warm temple stone wall
      roughness: 0.65,
      metalness: 0.08
    });
    this.matTempleCoping = new THREE.MeshStandardMaterial({
      color: 0xc48656, // Soft muted warm terracotta coping stone
      roughness: 0.65,
      metalness: 0.08
    });
    this.matTempleBrass = new THREE.MeshStandardMaterial({
      color: 0xf59e0b, // Ceremonial sacred brass
      roughness: 0.3,
      metalness: 0.8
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

  createSignboardTexture(text, subtext = '') {
    if (typeof document === 'undefined') return null;
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 140;
    const ctx = canvas.getContext('2d');

    // Clean white plate
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Deep royal blue & gold borders
    ctx.strokeStyle = '#1e3a8a';
    ctx.lineWidth = 6;
    ctx.strokeRect(4, 4, canvas.width - 8, canvas.height - 8);

    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(12, 12, canvas.width - 24, canvas.height - 24);

    // SGBIT Crest Medallions left & right
    for (let cx of [65, canvas.width - 65]) {
      ctx.beginPath();
      ctx.arc(cx, canvas.height / 2, 34, 0, Math.PI * 2);
      ctx.fillStyle = '#1e3a8a';
      ctx.fill();
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 3.5;
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 16px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('SGBIT', cx, canvas.height / 2);
    }

    // Official Title
    ctx.fillStyle = '#b91c1c';
    ctx.font = 'bold 36px "Plus Jakarta Sans", Outfit, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const textY = subtext ? canvas.height / 2 - 14 : canvas.height / 2;
    ctx.fillText(text, canvas.width / 2, textY);

    if (subtext) {
      ctx.fillStyle = '#1e3a8a';
      ctx.font = '600 20px "Plus Jakarta Sans", Outfit, Arial, sans-serif';
      ctx.fillText(subtext, canvas.width / 2, canvas.height / 2 + 26);
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.minFilter = THREE.LinearFilter;
    return texture;
  }

  /**
   * Builds the entire landscape: ground, roads, walkways, trees, lighting, and props
   */
  buildEnvironment(scene) {
    const envGroup = new THREE.Group();
    envGroup.name = 'campus_environment';

    // 1. Terrain Base & Perimeter Walls
    this.buildTerrain(envGroup);

    // 2. Asphalt External Highway (South side outside campus boundary)
    this.buildRoads(envGroup);

    // 3. Paved Walkway Network
    this.buildWalkwayNetwork(envGroup);

    // 4. Dedicated Enclosed Temple Compound (Temple 1 & Temple 2 Sacred Precinct)
    this.buildTempleCompound(envGroup);

    // 5. Landscaping & Trees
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
   * 1. Ground Terrain Base, Boundary Walls & SGBIT Grand Entrance Gate
   */
  buildTerrain(group) {
    // Seamless horizon-extending outer grass terrain (eliminates visible square cutout when zoomed out)
    const outerPlaneGeo = new THREE.CircleGeometry(2400, 64);
    const outerPlane = new THREE.Mesh(outerPlaneGeo, this.matGrass);
    outerPlane.rotation.x = -Math.PI / 2;
    outerPlane.position.y = -0.02;
    outerPlane.name = 'ground_plane';
    group.add(outerPlane);

    // Campus Main Baseboard Platform
    const campusBaseGeo = new THREE.BoxGeometry(290, 0.3, 250);
    const campusBase = new THREE.Mesh(campusBaseGeo, this.matGrassLight);
    campusBase.position.y = -0.15;
    group.add(campusBase);

    // Perimeter Security Boundary Wall
    const wallH = 1.8;
    const wallThick = 0.45;
    const wallMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.7 });
    const pillarMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.65 });
    const capMat = new THREE.MeshStandardMaterial({ color: 0xd99a68, roughness: 0.7 });

    // West Wall (from z = -124 to z = 88, length = 212)
    const wallW = new THREE.Mesh(new THREE.BoxGeometry(wallThick, wallH, 212), wallMat);
    wallW.position.set(-144, wallH / 2, -18);
    group.add(wallW);

    // North Wall (from x = -144 to x = 118, length = 262)
    const wallN = new THREE.Mesh(new THREE.BoxGeometry(262, wallH, wallThick), wallMat);
    wallN.position.set(-13, wallH / 2, -124);
    group.add(wallN);

    // East Wall (from z = -124 to z = 88, length = 212)
    const wallE = new THREE.Mesh(new THREE.BoxGeometry(wallThick, wallH, 212), wallMat);
    wallE.position.set(118, wallH / 2, -18);
    group.add(wallE);

    // South Wall (West of Main Gate: x = -144 to x = -18, length = 126, center at x = -81, z = 88)
    const wallSW = new THREE.Mesh(new THREE.BoxGeometry(126, wallH, wallThick), wallMat);
    wallSW.position.set(-81, wallH / 2, 88);
    group.add(wallSW);

    // South Wall (East of Main Gate: x = 10 to x = 118, length = 108, center at x = 64, z = 88)
    const wallSE = new THREE.Mesh(new THREE.BoxGeometry(108, wallH, wallThick), wallMat);
    wallSE.position.set(64, wallH / 2, 88);
    group.add(wallSE);

    // Ornamental Stone Pillars spaced along the South Wall with Terracotta Caps
    for (let px = -144; px <= -18; px += 14) {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.7, wallH + 0.3, 0.7), pillarMat);
      pillar.position.set(px, (wallH + 0.3) / 2, 88);
      group.add(pillar);

      const cap = new THREE.Mesh(new THREE.ConeGeometry(0.55, 0.35, 4), capMat);
      cap.rotation.y = Math.PI / 4;
      cap.position.set(px, wallH + 0.45, 88);
      group.add(cap);
    }
    for (let px = 10; px <= 118; px += 13.5) {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.7, wallH + 0.3, 0.7), pillarMat);
      pillar.position.set(px, (wallH + 0.3) / 2, 88);
      group.add(pillar);

      const cap = new THREE.Mesh(new THREE.ConeGeometry(0.55, 0.35, 4), capMat);
      cap.rotation.y = Math.PI / 4;
      cap.position.set(px, wallH + 0.45, 88);
      group.add(cap);
    }

    // SGBIT Grand Entrance Gate Portal (Spanning x = -18 to x = 10 at z = 88, width = 28m)
    for (let gx of [-18, 10]) {
      const pylon = new THREE.Mesh(new THREE.BoxGeometry(2.4, 5.8, 2.4), pillarMat);
      pylon.position.set(gx, 2.9, 88);
      group.add(pylon);

      const pylonCap = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.5, 2.8), capMat);
      pylonCap.position.set(gx, 6.05, 88);
      group.add(pylonCap);

      const pylonSphere = new THREE.Mesh(new THREE.SphereGeometry(0.5, 16, 16), this.matTempleBrass);
      pylonSphere.position.set(gx, 6.7, 88);
      group.add(pylonSphere);
    }

    // Overhead Arch Lintel spanning across the entrance
    const lintelW = 28;
    const lintelGeo = new THREE.BoxGeometry(lintelW, 1.4, 1.8);
    const lintel = new THREE.Mesh(lintelGeo, wallMat);
    lintel.position.set(-4, 5.2, 88);
    group.add(lintel);

    const lintelRoof = new THREE.Mesh(new THREE.BoxGeometry(lintelW + 0.6, 0.4, 2.2), capMat);
    lintelRoof.position.set(-4, 6.1, 88);
    group.add(lintelRoof);

    // Institutional Signboard on the Overhead Lintel: "SGBIT" and Full College Name
    const gateSignTex = this.createSignboardTexture('S.G. BALEKUNDRI INSTITUTE OF TECHNOLOGY', 'SGBIT - MAIN ENTRANCE GATE');
    if (gateSignTex) {
      const gateSignMat = new THREE.MeshStandardMaterial({ map: gateSignTex, roughness: 0.35 });
      
      // South-facing sign (Highway / External view)
      const gateSignSouth = new THREE.Mesh(new THREE.BoxGeometry(lintelW * 0.82, 1.1, 0.12), gateSignMat);
      gateSignSouth.position.set(-4, 5.2, 88.96);
      group.add(gateSignSouth);

      // North-facing sign (Inside campus view)
      const gateSignNorth = new THREE.Mesh(new THREE.BoxGeometry(lintelW * 0.82, 1.1, 0.12), gateSignMat);
      gateSignNorth.position.set(-4, 5.2, 87.04);
      gateSignNorth.rotation.y = Math.PI;
      group.add(gateSignNorth);
    }

    // Security Guard Post / Cabin at Gate (at x = -14, z = 84, west of main entrance corridor)
    const cabinW = 3.8;
    const cabinD = 3.2;
    const cabinH = 3.0;
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(cabinW, cabinH, cabinD), wallMat);
    cabin.position.set(-14, cabinH / 2, 84);
    group.add(cabin);

    // Rooftop for Security Cabin (#A95725)
    const cabinRoofMat = new THREE.MeshStandardMaterial({
      color: 0xa95725,
      emissive: 0x2b1507,
      emissiveIntensity: 0.14,
      roughness: 0.58
    });
    const cabinRoof = new THREE.Mesh(new THREE.ConeGeometry(3.0, 1.2, 4), cabinRoofMat);
    cabinRoof.rotation.y = Math.PI / 4;
    cabinRoof.position.set(-14, cabinH + 0.6, 84);
    group.add(cabinRoof);

    // Security Inspection Desk Windows (Driveway view & South entrance view)
    const cWinEast = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.2, 1.6), this.matGlassBlue);
    cWinEast.position.set(-14 + cabinW / 2 + 0.05, 1.7, 84);
    group.add(cWinEast);

    const cWinSouth = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.2, 0.1), this.matGlassBlue);
    cWinSouth.position.set(-14, 1.7, 84 + cabinD / 2 + 0.05);
    group.add(cWinSouth);

    // Security Boom Barrier Arm on Yellow Pedestal
    const barrierBase = new THREE.Mesh(new THREE.BoxGeometry(0.48, 1.05, 0.48), this.matRoadLineYellow);
    barrierBase.position.set(-11.2, 0.52, 85.5);
    group.add(barrierBase);

    const matBarrierRed = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.35 });
    const boomArm = new THREE.Mesh(new THREE.BoxGeometry(5.4, 0.10, 0.06), matBarrierRed);
    boomArm.position.set(-8.5, 0.95, 85.5);
    group.add(boomArm);

    // Double Wrought-Iron Open Entrance Gate Portals with Golden Spearhead Finials
    const leafW = 5.2;
    const leafH = 3.4;
    for (let gSide of [-1, 1]) {
      const gX = -4 + gSide * 8.2;
      const gZ = 88.0;

      // Gate Frame
      const gFrame = new THREE.Mesh(new THREE.BoxGeometry(leafW, leafH, 0.12), this.matStreetlightPole);
      gFrame.position.set(gX, leafH / 2, gZ);
      group.add(gFrame);

      // Vertical Wrought Iron Pickets with Golden Spear Finials
      for (let p = -leafW / 2 + 0.4; p <= leafW / 2 - 0.4; p += 0.55) {
        const picket = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, leafH + 0.3, 6), this.matStreetlightPole);
        picket.position.set(gX + p, (leafH + 0.3) / 2, gZ);
        group.add(picket);

        const spear = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.22, 6), this.matTempleBrass);
        spear.position.set(gX + p, leafH + 0.26, gZ);
        group.add(spear);
      }
    }
  }

  /**
   * 2. Campus Roads & External Public Highway (Matching Updated Campus Reference)
   */
  buildRoads(group) {
    const roadGroup = new THREE.Group();
    roadGroup.name = 'external_highway_group';

    // South External Public Highway (Aligned strictly to campus boundary: x = -144 to x = +118)
    // Front boundary wall is at z = 88.
    // Pedestrian sidewalk outside campus: z = 89 to z = 96.
    // Highway spans z = 97 to z = 117 (depth 20m, center at z = 107).
    const roadMinX = -144;
    const roadMaxX = 118;
    const roadW = roadMaxX - roadMinX; // 262m
    const roadCenterX = (roadMinX + roadMaxX) / 2; // -13
    const roadD = 20;
    const roadZ = 107;
    const roadY = 0.05;

    // Asphalt Highway Surface (calibrated box at y = 0.05, top surface at y = 0.100m)
    const roadGeo = new THREE.BoxGeometry(roadW, 0.1, roadD);
    const roadMesh = new THREE.Mesh(roadGeo, this.matRoad);
    roadMesh.position.set(roadCenterX, roadY, roadZ);
    roadMesh.receiveShadow = true;
    roadGroup.add(roadMesh);

    // Concrete Curbs along Highway Outer Edges
    for (let side of [-1, 1]) {
      const curbGeo = new THREE.BoxGeometry(roadW, 0.25, 0.4);
      const curb = new THREE.Mesh(curbGeo, this.matConcrete);
      curb.position.set(roadCenterX, roadY + 0.12, roadZ + side * (roadD / 2 - 0.2));
      roadGroup.add(curb);
    }

    // Paved Entrance Apron connecting SGBIT Main Gate (z = 88) to Highway (z = 97)
    // Spans x = -16 to x = +8 (width = 24m) matching the main driveway
    const apronW = 24;
    const apronD = 9.0;
    const apronZ = 92.5;
    const apronGeo = new THREE.BoxGeometry(apronW, 0.10, apronD);
    const apronMesh = new THREE.Mesh(apronGeo, this.matRoad);
    apronMesh.position.set(-4, roadY, apronZ);
    apronMesh.receiveShadow = true;
    roadGroup.add(apronMesh);

    // Concrete Curbs flanking the Entrance Apron
    for (let curbX of [-16 - 0.2, 8 + 0.2]) {
      const aCurb = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.22, apronD), this.matConcrete);
      aCurb.position.set(curbX, roadY + 0.10, apronZ);
      roadGroup.add(aCurb);
    }

    // Paved Sidewalk flanking Entrance (trimmed to x = -144 and x = +118)
    // West Sidewalk: x = -144 to x = -16 (width = 128m, center = -80)
    const walkWestGeo = new THREE.BoxGeometry(128, 0.12, 7.0);
    const walkWest = new THREE.Mesh(walkWestGeo, this.matWalkway);
    walkWest.position.set(-80, roadY + 0.04, 92.5);
    walkWest.receiveShadow = true;
    roadGroup.add(walkWest);

    // East Sidewalk: x = +8 to x = +118 (width = 110m, center = 63)
    const walkEastGeo = new THREE.BoxGeometry(110, 0.12, 7.0);
    const walkEast = new THREE.Mesh(walkEastGeo, this.matWalkway);
    walkEast.position.set(63, roadY + 0.04, 92.5);
    walkEast.receiveShadow = true;
    roadGroup.add(walkEast);

    // Stable 3D Architectural Highway Markings (Physical boxes with 12mm thickness, zero z-fighting)
    const markH = 0.012;
    const markY = roadY + 0.05 + markH / 2; // y = 0.106m (solid physical elevation above asphalt)

    // Yellow Center Median Double Line (Dividing Eastbound & Westbound traffic)
    // Split cleanly around the pedestrian zebra crosswalk (skipping x = -9 to x = +1)
    for (let offset of [-0.35, 0.35]) {
      // West median line (x = -144 to -9, width = 135m, center = -76.5)
      const yLineWest = new THREE.Mesh(new THREE.BoxGeometry(135, markH, 0.20), this.matRoadLineYellow);
      yLineWest.position.set(-76.5, markY, roadZ + offset);
      roadGroup.add(yLineWest);

      // East median line (x = +1 to +118, width = 117m, center = 59.5)
      const yLineEast = new THREE.Mesh(new THREE.BoxGeometry(117, markH, 0.20), this.matRoadLineYellow);
      yLineEast.position.set(59.5, markY, roadZ + offset);
      roadGroup.add(yLineEast);
    }

    // White Solid Outer Shoulder Lines (Full trimmed road length)
    for (let side of [-1, 1]) {
      const whiteEdge = new THREE.Mesh(new THREE.BoxGeometry(roadW, markH, 0.22), this.matRoadLineWhite);
      whiteEdge.position.set(roadCenterX, markY, roadZ + side * (roadD / 2 - 1.2));
      roadGroup.add(whiteEdge);
    }

    // White Dashed Lane Dividers (4 Lanes total: 2 Eastbound, 2 Westbound)
    const dashLen = 4.0;
    const dashGap = 4.0;
    const totalDashes = Math.floor(roadW / (dashLen + dashGap));
    const startX = roadCenterX - ((totalDashes - 1) * (dashLen + dashGap)) / 2;

    for (let laneOffset of [-5.0, 5.0]) {
      for (let i = 0; i < totalDashes; i++) {
        const x = startX + i * (dashLen + dashGap);
        // Keep dashes strictly inside road bounds and skip zebra crossing zone
        if (x - dashLen / 2 < roadMinX + 1.5 || x + dashLen / 2 > roadMaxX - 1.5) continue;
        if (Math.abs(x - (-4)) < 6.0) continue;

        const dash = new THREE.Mesh(new THREE.BoxGeometry(dashLen, markH, 0.18), this.matRoadLineWhite);
        dash.position.set(x, markY, roadZ + laneOffset);
        roadGroup.add(dash);
      }
    }

    // Pedestrian Zebra Crosswalk directly in front of SGBIT Main Gate (at x = -4, spanning roadD)
    // Physically raised 15mm with clean non-overlapping bars
    const crosswalkW = 9.0;
    const barCount = 14;
    const barSpacing = (roadD - 2.4) / barCount;
    const barH = 0.015;
    const barY = roadY + 0.05 + barH / 2; // y = 0.1075m

    for (let b = 0; b < barCount; b++) {
      const barZ = (roadZ - roadD / 2 + 1.2) + b * barSpacing + barSpacing / 2;
      const bar = new THREE.Mesh(new THREE.BoxGeometry(crosswalkW, barH, 0.70), this.matRoadLineWhite);
      bar.position.set(-4, barY, barZ);
      roadGroup.add(bar);
    }

    group.add(roadGroup);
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
   * 4. Dedicated Enclosed Sacred Compound for Temple 1 & Temple 2
   */
  buildTempleCompound(group) {
    const compoundGroup = new THREE.Group();
    compoundGroup.name = 'temple_compound_precinct';

    // Compound Geometrical Boundaries
    // Center: x = -56.0, z = 32.5
    // Width: 32.0m (from x = -72.0 to x = -40.0)
    // Depth: 22.5m (from z = 21.25 to z = 43.75)
    const minX = -72.0;
    const maxX = -40.0;
    const minZ = 21.25;
    const maxZ = 43.75;
    const cWidth = maxX - minX; // 32.0m
    const cDepth = maxZ - minZ; // 22.5m
    const midX = (minX + maxX) / 2; // -56.0m
    const midZ = (minZ + maxZ) / 2; // 32.5m

    // 1. Raised Sacred Sandstone Courtyard Base (Elevated 60mm above lawn)
    const baseH = 0.06;
    const baseGeo = new THREE.BoxGeometry(cWidth, baseH, cDepth);
    const baseMesh = new THREE.Mesh(baseGeo, this.matTemplePaving);
    baseMesh.position.set(midX, baseH / 2 + 0.01, midZ);
    baseMesh.receiveShadow = true;
    compoundGroup.add(baseMesh);

    // Decorative Sandstone Plinth Rim / Kerb
    const kerbGeo = new THREE.BoxGeometry(cWidth + 0.5, 0.12, cDepth + 0.5);
    const kerbMesh = new THREE.Mesh(kerbGeo, this.matTempleCoping);
    kerbMesh.position.set(midX, 0.05, midZ);
    kerbMesh.receiveShadow = true;
    compoundGroup.add(kerbMesh);

    // 2. Neat Low Compound Parapet Wall (Height = 1.15m, thickness = 0.35m)
    const wallH = 1.15;
    const wallThick = 0.35;
    const capH = 0.12;
    const capOverhang = 0.45;

    const createWallSegment = (w, d, px, pz) => {
      const wGeo = new THREE.BoxGeometry(w, wallH, d);
      const wMesh = new THREE.Mesh(wGeo, this.matTempleParapet);
      wMesh.position.set(px, wallH / 2 + 0.06, pz);
      wMesh.castShadow = true;
      wMesh.receiveShadow = true;
      compoundGroup.add(wMesh);

      // Coping Cap with moulded overhang
      const cGeo = new THREE.BoxGeometry(w > d ? w + 0.2 : capOverhang, capH, d > w ? d + 0.2 : capOverhang);
      const cMesh = new THREE.Mesh(cGeo, this.matTempleCoping);
      cMesh.position.set(px, wallH + 0.06 + capH / 2, pz);
      cMesh.castShadow = true;
      compoundGroup.add(cMesh);
    };

    // North Wall (Z = minZ = 21.25)
    createWallSegment(cWidth, wallThick, midX, minZ);

    // West Wall (X = minX = -72.0)
    createWallSegment(wallThick, cDepth, minX, midZ);

    // East Wall (X = maxX = -40.0)
    createWallSegment(wallThick, cDepth, maxX, midZ);

    // South Wall with Grand Torana Entrance Opening
    // Opening is centered at x = -56.0, width = 6.4m (from -59.2 to -52.8)
    const gateW = 6.4;
    const halfGate = gateW / 2;
    const sLeftW = (midX - halfGate) - minX; // (-59.2) - (-72) = 12.8m
    const sRightW = maxX - (midX + halfGate); // (-40) - (-52.8) = 12.8m
    const sLeftX = minX + sLeftW / 2; // -65.6m
    const sRightX = maxX - sRightW / 2; // -46.4m

    createWallSegment(sLeftW, wallThick, sLeftX, maxZ);
    createWallSegment(sRightW, wallThick, sRightX, maxZ);

    // 3. Ornate Carved Corner & Wall Intermediate Pillars
    const pillarH = 1.45;
    const pillarW = 0.55;
    const pillarCoords = [
      { x: minX, z: minZ },
      { x: maxX, z: minZ },
      { x: minX, z: maxZ },
      { x: maxX, z: maxZ },
      { x: minX, z: midZ },
      { x: maxX, z: midZ },
      { x: midX - halfGate, z: maxZ },
      { x: midX + halfGate, z: maxZ }
    ];

    pillarCoords.forEach(pos => {
      const pGeo = new THREE.BoxGeometry(pillarW, pillarH, pillarW);
      const pMesh = new THREE.Mesh(pGeo, this.matTempleParapet);
      pMesh.position.set(pos.x, pillarH / 2 + 0.06, pos.z);
      pMesh.castShadow = true;
      compoundGroup.add(pMesh);

      // Pyramidal Stone Cap
      const capGeo = new THREE.ConeGeometry(pillarW * 0.72, 0.35, 4);
      const cap = new THREE.Mesh(capGeo, this.matTempleCoping);
      cap.rotation.y = Math.PI / 4;
      cap.position.set(pos.x, pillarH + 0.06 + 0.175, pos.z);
      compoundGroup.add(cap);

      // Golden Brass Kalasha Finial Orb
      const orb = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 12), this.matTempleBrass);
      orb.position.set(pos.x, pillarH + 0.06 + 0.40, pos.z);
      compoundGroup.add(orb);
    });

    // 4. Temple Compound Entrance Gate (Mahadwara / Torana Arch Portal)
    const portalPillarH = 3.2;
    const portalPillarW = 0.75;
    const gateLeftX = midX - halfGate; // -59.2
    const gateRightX = midX + halfGate; // -52.8

    for (let gx of [gateLeftX, gateRightX]) {
      const gp = new THREE.Mesh(new THREE.BoxGeometry(portalPillarW, portalPillarH, portalPillarW), this.matTempleParapet);
      gp.position.set(gx, portalPillarH / 2 + 0.06, maxZ);
      gp.castShadow = true;
      compoundGroup.add(gp);

      const gpCap = new THREE.Mesh(new THREE.BoxGeometry(portalPillarW + 0.25, 0.3, portalPillarW + 0.25), this.matTempleCoping);
      gpCap.position.set(gx, portalPillarH + 0.06 + 0.15, maxZ);
      compoundGroup.add(gpCap);
    }

    // Overhead Torana Architrave / Lintel Beam
    const lintelSpan = gateW + portalPillarW;
    const lintelH = 0.55;
    const lintelD = 0.65;
    const lintelMesh = new THREE.Mesh(new THREE.BoxGeometry(lintelSpan, lintelH, lintelD), this.matTempleParapet);
    lintelMesh.position.set(midX, portalPillarH + 0.06 + lintelH / 2, maxZ);
    lintelMesh.castShadow = true;
    compoundGroup.add(lintelMesh);

    // Torana Cornice Roof
    const roofCornice = new THREE.Mesh(new THREE.BoxGeometry(lintelSpan + 0.5, 0.25, lintelD + 0.4), this.matTempleCoping);
    roofCornice.position.set(midX, portalPillarH + 0.06 + lintelH + 0.125, maxZ);
    compoundGroup.add(roofCornice);

    // Stepped Miniature Vimana Crest with Central Golden Kalasha on the Gate
    const vimanaW = 3.6;
    for (let tier = 0; tier < 3; tier++) {
      const tw = vimanaW * (1 - tier * 0.25);
      const th = 0.25;
      const tMesh = new THREE.Mesh(new THREE.BoxGeometry(tw, th, lintelD * 0.9), tier % 2 === 0 ? this.matTempleCoping : this.matTempleParapet);
      tMesh.position.set(midX, portalPillarH + 0.06 + lintelH + 0.25 + tier * th + th / 2, maxZ);
      compoundGroup.add(tMesh);
    }

    const gateKalasha = new THREE.Mesh(new THREE.ConeGeometry(0.25, 0.75, 12), this.matTempleBrass);
    gateKalasha.position.set(midX, portalPillarH + 0.06 + lintelH + 0.25 + 0.75 + 0.375, maxZ);
    compoundGroup.add(gateKalasha);

    // Signboard Inscription: "SHREE TEMPLE PRECINCT"
    const signTex = this.createSignboardTexture('SHREE TEMPLE PRECINCT', 'SACRED SHRINES');
    if (signTex) {
      const signMat = new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.35 });
      const signMesh = new THREE.Mesh(new THREE.BoxGeometry(lintelSpan * 0.75, lintelH * 0.8, 0.08), signMat);
      signMesh.position.set(midX, portalPillarH + 0.06 + lintelH / 2, maxZ + lintelD / 2 + 0.04);
      compoundGroup.add(signMesh);
    }

    // Traditional Open Wrought-Iron / Brass Gate Wickets
    for (let side of [-1, 1]) {
      const gateWicket = new THREE.Mesh(new THREE.BoxGeometry(2.4, 2.2, 0.08), this.matStreetlightPole);
      gateWicket.position.set(midX + side * 1.8, 1.1 + 0.06, maxZ);
      compoundGroup.add(gateWicket);
    }

    // 5. Clean Internal Walkways Connecting Entrance to Both Temples
    // Central Court Way: from Gate (Z = 43.75) to Forecourt Plaza (Z = 39.0)
    const courtWayW = 4.0;
    const courtWayGeo = new THREE.BoxGeometry(courtWayW, 0.02, 4.75);
    const courtWayMat = new THREE.MeshStandardMaterial({ color: 0xede4d4, roughness: 0.55 });
    const courtWay = new THREE.Mesh(courtWayGeo, courtWayMat);
    courtWay.position.set(midX, 0.06 + 0.01, 41.375);
    compoundGroup.add(courtWay);

    // East-West Connecting Promenade linking Entrance to Temple 1 and Temple 2
    // Connecting x = -64 (Temple 1) across midX (-56) to x = -48 (Temple 2) at Z = 39.0
    const connWayGeo = new THREE.BoxGeometry(20.0, 0.02, 3.2);
    const connWay = new THREE.Mesh(connWayGeo, courtWayMat);
    connWay.position.set(midX, 0.06 + 0.01, 39.0);
    compoundGroup.add(connWay);

    // Approach paths to temple stairs
    for (let tx of [-64, -48]) {
      const stairWayGeo = new THREE.BoxGeometry(4.0, 0.02, 2.0);
      const stairWay = new THREE.Mesh(stairWayGeo, courtWayMat);
      stairWay.position.set(tx, 0.06 + 0.01, 37.0);
      compoundGroup.add(stairWay);
    }

    // 6. Sacred Tulsi Vrindavan (Planter Pedestal between Temple 1 and Temple 2 at x = -56, z = 32)
    const vrindavanGroup = new THREE.Group();
    const vBase = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.4, 1.6), this.matTempleParapet);
    vBase.position.y = 0.2;
    vrindavanGroup.add(vBase);

    const vShaft = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.8, 1.1), this.matTempleParapet);
    vShaft.position.y = 0.4 + 0.4;
    vrindavanGroup.add(vShaft);

    const vCap = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.25, 1.4), this.matTempleCoping);
    vCap.position.y = 1.2 + 0.125;
    vrindavanGroup.add(vCap);

    // Holy Tulsi Bush
    const tulsiFoliage = new THREE.Mesh(new THREE.DodecahedronGeometry(0.55, 1), new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.8 }));
    tulsiFoliage.position.y = 1.45 + 0.45;
    vrindavanGroup.add(tulsiFoliage);

    // Ceremonial Brass Diya on Tulsi Vrindavan
    const diya = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.08, 0.15, 12), this.matTempleBrass);
    diya.position.set(0, 1.45, 0.6);
    vrindavanGroup.add(diya);

    vrindavanGroup.position.set(midX, 0.06, 32.0);
    compoundGroup.add(vrindavanGroup);

    // 7. Ceremonial Deepasthambha (Tall Traditional Brass Lamp Pillars)
    for (let tx of [-64, -48]) {
      const pillarGroup = new THREE.Group();
      // Stepped stone base
      const dBase = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.65, 0.35, 12), this.matTempleParapet);
      dBase.position.y = 0.175;
      pillarGroup.add(dBase);

      // Brass shaft with lamp discs
      const dShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.12, 2.4, 12), this.matTempleBrass);
      dShaft.position.y = 0.35 + 1.2;
      pillarGroup.add(dShaft);

      for (let level of [1.0, 1.6, 2.2]) {
        const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.12, 0.10, 12), this.matTempleBrass);
        disc.position.y = 0.35 + level;
        pillarGroup.add(disc);
      }

      // Top Flame / Pinnacle
      const flame = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.35, 12), new THREE.MeshStandardMaterial({
        color: 0xf59e0b,
        emissive: 0xf59e0b,
        emissiveIntensity: 0.8
      }));
      flame.position.y = 0.35 + 2.55;
      pillarGroup.add(flame);

      pillarGroup.position.set(tx, 0.06, 40.2);
      compoundGroup.add(pillarGroup);
    }

    // 8. Subtle Landscaping (Flowerbeds along perimeter walls)
    const flowerColors = [0xf59e0b, 0xf97316, 0xffffff, 0xfacc15];
    for (let fx = minX + 2.5; fx <= maxX - 2.5; fx += 2.2) {
      if (Math.abs(fx - midX) < 1.0) continue;
      const flowerBed = new THREE.Mesh(
        new THREE.SphereGeometry(0.45, 8, 8),
        new THREE.MeshStandardMaterial({ color: flowerColors[Math.abs(Math.round(fx)) % flowerColors.length], roughness: 0.85 })
      );
      flowerBed.scale.set(1.4, 0.7, 1.0);
      flowerBed.position.set(fx, 0.06 + 0.25, minZ + 1.2);
      compoundGroup.add(flowerBed);
    }

    // Corner garden planters (NW, NE, SW, SE)
    const cornerPlanters = [
      { x: minX + 2.5, z: minZ + 2.5 },
      { x: maxX - 2.5, z: minZ + 2.5 },
      { x: minX + 2.5, z: maxZ - 2.5 },
      { x: maxX - 2.5, z: maxZ - 2.5 }
    ];

    cornerPlanters.forEach(cp => {
      const pBox = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.45, 2.4), this.matTempleParapet);
      pBox.position.set(cp.x, 0.06 + 0.225, cp.z);
      compoundGroup.add(pBox);

      const pBush = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.85, 1),
        new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.8 })
      );
      pBush.position.set(cp.x, 0.06 + 0.45 + 0.6, cp.z);
      compoundGroup.add(pBush);
    });

    group.add(compoundGroup);
  }

  /**
   * 5. Procedural 3D Trees & Vegetation Matching the Updated Map
   */
  buildVegetation(group) {
    // Tree coordinates strictly positioned in garden lawns flanking walkways (zero collisions with buildings or pathways)
    const treeCoords = [
      // North Boundary Grove (Behind Girls Hostel)
      { x: -130, z: -116 }, { x: -110, z: -116 }, { x: -90, z: -116 }, { x: -70, z: -116 },
      { x: -50, z: -116 }, { x: -20, z: -116 }, { x: 10, z: -116 }, { x: 40, z: -116 },
      { x: 70, z: -116 }, { x: 95, z: -116 },

      // Northwest Campus Garden (West Wall and North Grove)
      { x: -136, z: -95 }, { x: -136, z: -80 }, { x: -136, z: -65 },
      { x: -70, z: -85 }, { x: -70, z: -65 },

      // West Flank (West of Academic, Library, Seminar along boundary)
      { x: -136, z: -30 }, { x: -136, z: -12 }, { x: -136, z: 10 },
      { x: -136, z: 32 }, { x: -136, z: 54 }, { x: -136, z: 72 },

      // Courtyards between West Academic Buildings
      { x: -112, z: 10 }, { x: -74, z: 16 }, { x: -112, z: 51 },

      // Girls Hostel Inner Courtyard Garden (Safe within quadrangle courtyard)
      { x: -28, z: -88 }, { x: -12, z: -88 },

      // RN Shetty Quadrangle Inner Courtyard Garden (Safe within quadrangle courtyard)
      { x: 74, z: -10 }, { x: 74, z: 5 }, { x: 74, z: 20 },

      // Northeast Workshop / Lawn Corner
      { x: 50, z: -55 }, { x: 70, z: -55 }, { x: 90, z: -55 },

      // Sacred Grove Buffer (North of Temple Compound Wall)
      { x: -64, z: 18 }, { x: -48, z: 18 },
      { x: -76, z: 32 }, { x: -37, z: 18 },

      // South Avenue Trees (Flanking approach from South Cross Promenade)
      { x: -64, z: 48 }, { x: -48, z: 48 },

      // South Front Gardens (Admin, Seminar, PUC)
      { x: -130, z: 84 }, { x: -88, z: 84 }, { x: -78, z: 84 }, { x: -50, z: 84 },
      { x: 42, z: 84 }, { x: 66, z: 84 }, { x: 88, z: 84 },

      // East Boundary Garden (East of RN Shetty Auditorium)
      { x: 106, z: -30 }, { x: 106, z: -10 }, { x: 106, z: 10 }, { x: 106, z: 30 }
    ];

    treeCoords.forEach((coord, i) => {
      const type = i % 3 === 0 ? 'conifer' : i % 3 === 1 ? 'deciduous' : 'bushy';
      const scale = 0.85 + (i % 5) * 0.1;
      const tree = this.createTree(type, scale);
      tree.position.set(coord.x, 0, coord.z);
      group.add(tree);
    });

    // Royal Palm Tree Avenues (Signature SGBIT feature from updated reference image)
    const palmCoords = [
      // Flanking SGBIT Main Gate & South Parking Plaza
      { x: -34, z: 62 }, { x: -34, z: 72 }, { x: -34, z: 82 },
      { x: 26, z: 62 }, { x: 26, z: 72 }, { x: 26, z: 82 },
      { x: -20, z: 86 }, { x: 12, z: 86 },

      // Flanking Sports Pavilion Approach & Grand Promenade Corners
      { x: -26, z: 38 }, { x: 18, z: 38 },
      { x: -38, z: 38 }, { x: 48, z: 34 }, { x: -42, z: -24 }, { x: 48, z: -24 },

      // Sacred Temple Palms Framing Outside Compound Corners
      { x: -75, z: 24 }, { x: -37, z: 24 }
    ];

    palmCoords.forEach((coord, i) => {
      const palm = this.createPalmTree(0.95 + (i % 3) * 0.08);
      palm.position.set(coord.x, 0, coord.z);
      group.add(palm);
    });

    // Formal Hedges around Buildings (Keeping temple compound entrance clear)
    this.createHedgeRow(group, -70, -42, 17, 0); // North of temple compound
    this.createHedgeRow(group, -26, -18, 38, 0); // Flanking pavilion west wall
    this.createHedgeRow(group, 10, 18, 38, 0);   // Flanking pavilion east wall
    this.createHedgeRow(group, -84, -44, 82, 0); // Flanking office front lawn
    this.createHedgeRow(group, 36, 72, 82, 0);   // Flanking PUC front lawn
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
      // Campus entrance
      { x: -28, z: 89 }, { x: 22, z: 89 }
    ];

    // Store positions for night-mode PointLight placement by campus3D.js
    this.streetlightPositions = lightCoords.map(c => ({ x: c.x + 0.7, y: 6.35, z: c.z }));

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
      // SGBIT Parking Plaza Bays (Neat dual rows flanking central driveway matching reference photo)
      // West Bay Row 1 (z = 66)
      { x: -22, z: 66, rot: 0, color: 0xef4444 }, // Red Sedan
      { x: -17, z: 66, rot: 0, color: 0xffffff }, // White Sedan
      { x: -12, z: 66, rot: 0, color: 0x1e293b }, // Slate Grey SUV
      // West Bay Row 2 (z = 74)
      { x: -22, z: 74, rot: 0, color: 0x2563eb }, // Royal Blue Sedan
      { x: -17, z: 74, rot: 0, color: 0x64748b }, // Silver Compact
      { x: -12, z: 74, rot: 0, color: 0x059669 }, // Emerald Hatchback
      // East Bay Row 1 (z = 66)
      { x: 6, z: 66, rot: 0, color: 0xffffff },  // White Car
      { x: 11, z: 66, rot: 0, color: 0xd97706 },  // Bronze SUV
      { x: 16, z: 66, rot: 0, color: 0x1e293b },  // Black Car
      // East Bay Row 2 (z = 74)
      { x: 6, z: 74, rot: 0, color: 0xef4444 },  // Red Hatchback
      { x: 11, z: 74, rot: 0, color: 0x3b82f6 },  // Sky Blue Compact
      { x: 16, z: 74, rot: 0, color: 0xffffff },  // White Sedan

      // External South Highway Traffic (Driving along public highway outside campus)
      // Eastbound Lane (z = 102)
      { x: -70, z: 102, rot: Math.PI / 2, color: 0xffffff },  // White Sedan driving East
      { x: 45, z: 102, rot: Math.PI / 2, color: 0x1e293b },   // Black SUV driving East
      // Westbound Lane (z = 112)
      { x: -20, z: 112, rot: -Math.PI / 2, color: 0xef4444 }, // Red Car driving West
      { x: 80, z: 112, rot: -Math.PI / 2, color: 0xffffff },  // White Sedan driving West
      { x: -110, z: 112, rot: -Math.PI / 2, color: 0x1e3a8a } // Navy Blue Car driving West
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
    // Road signboards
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
