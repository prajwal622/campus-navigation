import * as THREE from 'three';

export class BuildingBuilder {
  constructor() {
    this.initMaterials();
  }

  initMaterials() {
    // Clean Architectural Materials & Finishes
    this.matWall = new THREE.MeshStandardMaterial({
      color: 0xf8fafc, // Bright clean architectural off-white
      roughness: 0.65,
      metalness: 0.05
    });

    this.matWallWarm = new THREE.MeshStandardMaterial({
      color: 0xf1f5f9, // Subtle warm grey concrete
      roughness: 0.7,
      metalness: 0.05
    });

    this.matWallBeige = new THREE.MeshStandardMaterial({
      color: 0xfef3c7, // Warm sandstone cream for traditional/hostel accents
      roughness: 0.75,
      metalness: 0.05
    });

    this.matPlinth = new THREE.MeshStandardMaterial({
      color: 0x334155, // Dark granite / slate foundation plinth
      roughness: 0.85,
      metalness: 0.15
    });

    // Custom Rooftop Materials (#F53636 across all campus building rooftops)
    this.matRoofTerracotta = new THREE.MeshStandardMaterial({
      color: 0xf53636,
      emissive: 0x450a0a,
      emissiveIntensity: 0.18,
      roughness: 0.55,
      metalness: 0.05
    });

    this.matRoofTerracottaDark = new THREE.MeshStandardMaterial({
      color: 0xf53636,
      emissive: 0x3b0707,
      emissiveIntensity: 0.15,
      roughness: 0.68,
      metalness: 0.05
    });

    this.matRoofWhite = new THREE.MeshStandardMaterial({
      color: 0xf53636,
      emissive: 0x450a0a,
      emissiveIntensity: 0.18,
      roughness: 0.55,
      metalness: 0.05
    });

    this.matRoofSlate = new THREE.MeshStandardMaterial({
      color: 0x475569, // Slate roof membrane
      roughness: 0.9,
      metalness: 0.1
    });

    // Glass & Mullions
    this.matGlass = new THREE.MeshStandardMaterial({
      color: 0x0f172a, // Deep architectural tint
      roughness: 0.15,
      metalness: 0.85,
      transparent: true,
      opacity: 0.88
    });

    this.matGlassBlue = new THREE.MeshStandardMaterial({
      color: 0x0284c7, // Modern cyan/blue tinted glass
      roughness: 0.2,
      metalness: 0.8,
      transparent: true,
      opacity: 0.84
    });

    this.matFrame = new THREE.MeshStandardMaterial({
      color: 0x334155, // Charcoal window mullions
      roughness: 0.5,
      metalness: 0.6
    });

    this.matMetal = new THREE.MeshStandardMaterial({
      color: 0x94a3b8, // Stainless steel / aluminium
      roughness: 0.35,
      metalness: 0.85
    });

    this.matConcrete = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      roughness: 0.85,
      metalness: 0.1
    });

    this.matAsphalt = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.9,
      metalness: 0.1
    });

    // Temple Sacred Materials
    this.matTempleStone = new THREE.MeshStandardMaterial({
      color: 0xd9a16c, // Soft warm sandstone / ochre
      roughness: 0.72,
      metalness: 0.06
    });

    this.matTempleGold = new THREE.MeshStandardMaterial({
      color: 0xf59e0b, // Gleaming golden brass Kalasha spire
      roughness: 0.25,
      metalness: 0.85
    });

    // Realistic Materials from Reference Photos
    this.matOfficeWhite = new THREE.MeshStandardMaterial({
      color: 0xffffff, // Brilliant white palace finish
      roughness: 0.45,
      metalness: 0.05
    });

    this.matOfficeBlueDome = new THREE.MeshStandardMaterial({
      color: 0x1d4ed8, // Vibrant royal blue dome matching photo
      roughness: 0.25,
      metalness: 0.4
    });

    this.matOfficeGold = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      roughness: 0.2,
      metalness: 0.85
    });

    this.matCSTexture = new THREE.MeshStandardMaterial({
      color: 0xf1f5f9, // Light architectural concrete
      roughness: 0.7,
      metalness: 0.05
    });

    this.matCSRailing = new THREE.MeshStandardMaterial({
      color: 0xffffff, // Crisp white horizontal safety balcony railing
      roughness: 0.35,
      metalness: 0.6
    });

    this.matCSSignboard = new THREE.MeshStandardMaterial({
      color: 0x1e3a8a, // Navy department signboard plaque
      roughness: 0.3,
      metalness: 0.3
    });

    this.matCSRedRailing = new THREE.MeshStandardMaterial({
      color: 0xef4444, // Red parking barrier railing
      roughness: 0.5
    });

    this.matCurbBlack = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.8
    });

    this.matCurbWhite = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.8
    });

    this.matDoorWood = new THREE.MeshStandardMaterial({
      color: 0x78350f, // Warm varnished wood
      roughness: 0.55,
      metalness: 0.1
    });

    // Running Track & Physical Scale Model Finishes
    this.matTrackClay = new THREE.MeshStandardMaterial({
      color: 0xcf8e5d, // Soft muted earthy athletic clay running track
      roughness: 0.88,
      metalness: 0.04
    });

    this.matTrackLine = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.9,
      polygonOffset: true,
      polygonOffsetFactor: -1.0,
      polygonOffsetUnits: -1.0
    });

    this.matFoliageFlowerRed = new THREE.MeshStandardMaterial({
      color: 0xef4444,
      roughness: 0.6
    });

    this.matFoliageFlowerYellow = new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      roughness: 0.6
    });

    this.matOrangeRoof = new THREE.MeshStandardMaterial({
      color: 0xf53636,
      emissive: 0x450a0a,
      emissiveIntensity: 0.18,
      roughness: 0.55
    });

    this.matBenchWood = new THREE.MeshStandardMaterial({
      color: 0x92400e, // Warm varnished teak bench wood
      roughness: 0.7,
      metalness: 0.05
    });
  }

  /**
   * Generates institutional crisp signboard texture for building porticos
   */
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
    ctx.fillStyle = '#b91c1c'; // Crimson institutional text matching physical scale model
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
   * Builds a complete architectural 3D building group
   */
  buildBuilding(bldgConfig) {
    const group = new THREE.Group();
    group.name = `bldg_${bldgConfig.id}`;
    group.userData = {
      isBuilding: true,
      id: bldgConfig.id,
      name: bldgConfig.name,
      shortName: bldgConfig.shortName || bldgConfig.name,
      category: bldgConfig.category,
      description: bldgConfig.description,
      floors: bldgConfig.floors,
      rooms: bldgConfig.rooms,
      nodeId: bldgConfig.nodeId,
      position: bldgConfig.position,
      height: bldgConfig.height
    };

    const { width, depth } = bldgConfig.dimensions;
    const height = bldgConfig.height;
    const floors = bldgConfig.floors;

    // Dispatch specialized architectural blueprints matching the updated map
    switch (bldgConfig.wingConfig) {
      case 'girls_hostel_quad':
        this.buildGirlsHostelQuad(group, width, depth, height, floors, bldgConfig);
        break;

      case 'polytechnic_quadrangle':
        this.buildPolytechnicQuadrangle(group, width, depth, height, floors, bldgConfig);
        break;

      case 'cs_tiered_block':
        this.buildCSBuilding(group, width, depth, height, floors, bldgConfig);
        break;

      case 'academic_hipped':
        this.buildAcademicBlock(group, width, depth, height, floors, bldgConfig);
        break;

      case 'seminar_auditorium':
        this.buildSeminarHall(group, width, depth, height, floors, bldgConfig);
        break;

      case 'temple_shikhara':
        this.buildCampusTemple(group, width, depth, height, bldgConfig);
        break;

      case 'canteen_complex':
        this.buildCanteenComplex(group, width, depth, height, floors, bldgConfig);
        break;

      case 'office_admin_block':
        this.buildOfficeBlock(group, width, depth, height, floors, bldgConfig);
        break;

      case 'residential_block':
        this.buildResidentialBlock(group, width, depth, height, floors, bldgConfig);
        break;

      case 'puc_stepped_block':
      case 'steamh_stepped_block':
        this.buildPUCBlock(group, width, depth, height, floors, bldgConfig);
        break;

      case 'sports_pavilion_stand':
        this.buildSportsPavilion(group, width, depth, height, bldgConfig);
        break;

      case 'open_athletic_ground':
        this.buildSportsField(group, width, depth, bldgConfig);
        break;

      case 'main_entrance_plaza':
        this.buildMainEntrancePlaza(group, width, depth, height, bldgConfig);
        break;

      case 'rn_shetty_block':
        this.buildRMShettyBlock(group, width, depth, height, floors, bldgConfig);
        break;

      case 'chemistry_lab_block':
        this.buildChemistryLab(group, width, depth, height, floors, bldgConfig);
        break;

      case 'guest_house_block':
        this.buildGuestHouse(group, width, depth, height, floors, bldgConfig);
        break;

      case 'library_block':
        this.buildLibrary(group, width, depth, height, floors, bldgConfig);
        break;

      case 'auditorium_hall':
        this.buildAuditorium(group, width, depth, height, floors, bldgConfig);
        break;

      case 'northeast_stepped_block':
        this.buildNortheastComplex(group, width, depth, height, floors, bldgConfig);
        break;

      case 'bogale_block':
        this.buildBogaleBlock(group, width, depth, height, floors, bldgConfig);
        break;

      case 'pavilion_simple':
        this.buildSimplePavilion(group, width, depth, height, bldgConfig);
        break;

      case 'road_south':
      case 'road_east':
        // Roads handled in environment
        break;

      default:
        this.buildStandardWing(group, width, depth, height, floors, bldgConfig);
        break;
    }

    // Position and orientation
    group.position.set(bldgConfig.position.x, bldgConfig.position.y, bldgConfig.position.z);
    if (bldgConfig.rotationY) {
      group.rotation.y = bldgConfig.rotationY;
    }

    // Enable shadows for all meshes
    group.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        child.userData.buildingId = bldgConfig.id;
      }
    });

    return group;
  }

  // =========================================================================
  // ARCHITECTURAL HELPERS
  // =========================================================================

  createPlinth(w, d, h = 0.5) {
    const geo = new THREE.BoxGeometry(w + 1.2, h, d + 1.2);
    const mesh = new THREE.Mesh(geo, this.matPlinth);
    mesh.position.y = h / 2;
    return mesh;
  }

  /**
   * Helper: Realistic Sloping Terracotta Hipped / Pitched Roof
   * Uses exact custom BufferGeometry with eaves and ridge capping.
   */
  createTerracottaHippedRoof(w, d, roofHeight = 2.4, overhang = 0.6) {
    const roofGroup = new THREE.Group();
    const rw = w + overhang * 2;
    const rd = d + overhang * 2;

    const positions = [];
    const indices = [];

    if (rw >= rd) {
      const inset = Math.min(rd * 0.45, rw * 0.25);
      positions.push(
        -rw / 2, 0, -rd / 2,
        rw / 2, 0, -rd / 2,
        rw / 2, 0, rd / 2,
        -rw / 2, 0, rd / 2,
        -rw / 2 + inset, roofHeight, 0,
        rw / 2 - inset, roofHeight, 0
      );
      indices.push(
        0, 3, 4, // left hip
        1, 5, 2, // right hip
        3, 2, 5,  3, 5, 4, // front slope
        1, 0, 4,  1, 4, 5  // back slope
      );
    } else {
      const inset = Math.min(rw * 0.45, rd * 0.25);
      positions.push(
        -rw / 2, 0, -rd / 2,
        rw / 2, 0, -rd / 2,
        rw / 2, 0, rd / 2,
        -rw / 2, 0, rd / 2,
        0, roofHeight, -rd / 2 + inset,
        0, roofHeight, rd / 2 - inset
      );
      indices.push(
        0, 4, 1, // back hip
        3, 2, 5, // front hip
        0, 3, 5,  0, 5, 4, // left slope
        1, 4, 5,  1, 5, 2  // right slope
      );
    }

    const roofGeo = new THREE.BufferGeometry();
    roofGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    roofGeo.setIndex(indices);
    roofGeo.computeVertexNormals();

    const roofMesh = new THREE.Mesh(roofGeo, this.matRoofTerracotta);
    roofGroup.add(roofMesh);

    // Overhanging Eaves Base Slab
    const eaveGeo = new THREE.BoxGeometry(rw + 0.2, 0.2, rd + 0.2);
    const eaveMesh = new THREE.Mesh(eaveGeo, this.matRoofTerracottaDark);
    eaveMesh.position.y = 0.1;
    roofGroup.add(eaveMesh);

    // Ridge Capping along top ridge
    if (rw >= rd) {
      const ridgeLen = Math.max(0.5, rw - Math.min(rd * 0.45, rw * 0.25) * 2);
      const ridgeGeo = new THREE.BoxGeometry(ridgeLen + 0.3, 0.22, 0.35);
      const ridgeMesh = new THREE.Mesh(ridgeGeo, this.matRoofTerracottaDark);
      ridgeMesh.position.set(0, roofHeight + 0.11, 0);
      roofGroup.add(ridgeMesh);
    } else {
      const ridgeLen = Math.max(0.5, rd - Math.min(rw * 0.45, rd * 0.25) * 2);
      const ridgeGeo = new THREE.BoxGeometry(0.35, 0.22, ridgeLen + 0.3);
      const ridgeMesh = new THREE.Mesh(ridgeGeo, this.matRoofTerracottaDark);
      ridgeMesh.position.set(0, roofHeight + 0.11, 0);
      roofGroup.add(ridgeMesh);
    }

    return roofGroup;
  }

  /**
   * Helper: Longitudinal Pitched Roof (Gabled)
   */
  createGabledRoof(w, d, roofHeight = 2.2, overhang = 0.6) {
    const roofGroup = new THREE.Group();
    const rw = w + overhang * 2;
    const rd = d + overhang * 2;

    const shape = new THREE.Shape();
    shape.moveTo(-rd / 2, 0);
    shape.lineTo(0, roofHeight);
    shape.lineTo(rd / 2, 0);
    shape.closePath();

    const extrudeGeo = new THREE.ExtrudeGeometry(shape, {
      depth: rw,
      bevelEnabled: false
    });
    const roofMesh = new THREE.Mesh(extrudeGeo, this.matRoofTerracotta);
    roofMesh.rotation.y = Math.PI / 2;
    roofMesh.position.set(-rw / 2, 0, 0);
    roofGroup.add(roofMesh);

    // Ridge cap
    const ridgeGeo = new THREE.BoxGeometry(rw + 0.2, 0.2, 0.4);
    const ridge = new THREE.Mesh(ridgeGeo, this.matRoofTerracottaDark);
    ridge.position.set(0, roofHeight + 0.1, 0);
    roofGroup.add(ridge);

    return roofGroup;
  }

  addFloorDivisions(parent, w, d, height, floors) {
    const floorH = height / floors;
    const yOffset = parent.isMesh ? -height / 2 : 0;
    for (let f = 1; f < floors; f++) {
      // Projecting cornice band (shadow-casting)
      const corniceGeo = new THREE.BoxGeometry(w + 0.7, 0.28, d + 0.7);
      const cornice = new THREE.Mesh(corniceGeo, this.matFrame);
      cornice.position.y = yOffset + f * floorH;
      parent.add(cornice);

      // Thin highlight strip below cornice
      const stripGeo = new THREE.BoxGeometry(w + 0.5, 0.09, d + 0.5);
      const strip = new THREE.Mesh(stripGeo, this.matCSRailing);
      strip.position.y = yOffset + f * floorH - 0.16;
      parent.add(strip);
    }
  }

  addWindowArrays(parent, w, d, height, floors, glassMat = this.matGlass) {
    const floorH = height / floors;
    const windowH = floorH * 0.46;
    const windowW = 1.8;
    const windowGap = 3.2;
    const yOffset = parent.isMesh ? -height / 2 : 0;
    const sillDepth = 0.22; // projecting window sill depth
    const sillH = 0.12;

    // Front & Back Facades
    const countX = Math.max(2, Math.floor(w / windowGap) - 1);
    const startX = -((countX - 1) * windowGap) / 2;

    for (let f = 0; f < floors; f++) {
      const yPos = yOffset + f * floorH + floorH * 0.56;

      for (let i = 0; i < countX; i++) {
        const xPos = startX + i * windowGap;
        const frontZ = d / 2;

        // Frame border (recessed surround)
        const frameFrontGeo = new THREE.BoxGeometry(windowW + 0.28, windowH + 0.28, 0.08);
        const frameFront = new THREE.Mesh(frameFrontGeo, this.matFrame);
        frameFront.position.set(xPos, yPos, frontZ + 0.015);
        parent.add(frameFront);

        // Front window glass
        const winFrontGeo = new THREE.BoxGeometry(windowW, windowH, 0.1);
        const winFront = new THREE.Mesh(winFrontGeo, glassMat);
        winFront.position.set(xPos, yPos, frontZ + 0.06);
        parent.add(winFront);

        // Horizontal mullion bar (cross)
        const mullH = new THREE.Mesh(new THREE.BoxGeometry(windowW + 0.05, 0.07, 0.08), this.matFrame);
        mullH.position.set(xPos, yPos, frontZ + 0.07);
        parent.add(mullH);

        // Vertical mullion bar
        const mullV = new THREE.Mesh(new THREE.BoxGeometry(0.07, windowH + 0.05, 0.08), this.matFrame);
        mullV.position.set(xPos, yPos, frontZ + 0.07);
        parent.add(mullV);

        // Projecting window sill ledge (shadow-casting)
        const sillGeo = new THREE.BoxGeometry(windowW + 0.45, sillH, sillDepth);
        const sill = new THREE.Mesh(sillGeo, this.matCSTexture);
        sill.position.set(xPos, yPos - windowH / 2 - sillH / 2, frontZ + sillDepth / 2);
        parent.add(sill);

        // Window lintel / eyebrow hood
        const lintelGeo = new THREE.BoxGeometry(windowW + 0.5, 0.1, 0.28);
        const lintel = new THREE.Mesh(lintelGeo, this.matCSTexture);
        lintel.position.set(xPos, yPos + windowH / 2 + 0.12, frontZ + 0.14);
        parent.add(lintel);

        // Back window (simplified — no sill on rear)
        const winBack = new THREE.Mesh(winFrontGeo, glassMat);
        winBack.position.set(xPos, yPos, -frontZ - 0.06);
        parent.add(winBack);
        const frameBack = new THREE.Mesh(frameFrontGeo, this.matFrame);
        frameBack.position.set(xPos, yPos, -frontZ - 0.015);
        parent.add(frameBack);
      }
    }

    // Side Facades
    const countZ = Math.max(1, Math.floor(d / windowGap) - 1);
    const startZ = -((countZ - 1) * windowGap) / 2;

    for (let f = 0; f < floors; f++) {
      const yPos = yOffset + f * floorH + floorH * 0.56;

      for (let j = 0; j < countZ; j++) {
        const zPos = startZ + j * windowGap;
        const sideX = w / 2;

        // Right window
        const winRightGeo = new THREE.BoxGeometry(0.1, windowH, windowW);
        const winRight = new THREE.Mesh(winRightGeo, glassMat);
        winRight.position.set(sideX + 0.06, yPos, zPos);
        parent.add(winRight);

        // Right frame
        const frameRGeo = new THREE.BoxGeometry(0.08, windowH + 0.28, windowW + 0.28);
        const frameR = new THREE.Mesh(frameRGeo, this.matFrame);
        frameR.position.set(sideX + 0.015, yPos, zPos);
        parent.add(frameR);

        // Right sill
        const sillR = new THREE.Mesh(new THREE.BoxGeometry(sillDepth, sillH, windowW + 0.45), this.matCSTexture);
        sillR.position.set(sideX + sillDepth / 2, yPos - windowH / 2 - sillH / 2, zPos);
        parent.add(sillR);

        // Left window
        const winLeft = new THREE.Mesh(winRightGeo, glassMat);
        winLeft.position.set(-sideX - 0.06, yPos, zPos);
        parent.add(winLeft);
        const frameL = new THREE.Mesh(frameRGeo, this.matFrame);
        frameL.position.set(-sideX - 0.015, yPos, zPos);
        parent.add(frameL);
        const sillL = new THREE.Mesh(new THREE.BoxGeometry(sillDepth, sillH, windowW + 0.45), this.matCSTexture);
        sillL.position.set(-sideX - sillDepth / 2, yPos - windowH / 2 - sillH / 2, zPos);
        parent.add(sillL);
      }
    }
  }

  addEntrancePortico(parent, w, d, height) {
    const porticoW = Math.min(10, w * 0.4);
    const porticoD = 3.8;
    const porticoH = 4.0;

    // Terracotta canopy roof with slight forward slope
    const canopyGeo = new THREE.BoxGeometry(porticoW + 0.3, 0.38, porticoD);
    const canopy = new THREE.Mesh(canopyGeo, this.matRoofTerracotta);
    canopy.rotation.x = 0.04;
    canopy.position.set(0, porticoH, d / 2 + porticoD / 2);
    parent.add(canopy);

    // Canopy parapet trim
    const trimGeo = new THREE.BoxGeometry(porticoW + 0.5, 0.55, 0.22);
    const trim = new THREE.Mesh(trimGeo, this.matWallWarm);
    trim.position.set(0, porticoH + 0.38, d / 2 + porticoD + 0.11);
    parent.add(trim);

    // Round classical pillars with base and capital
    for (let side of [-1, 1]) {
      const pillarGeo = new THREE.CylinderGeometry(0.24, 0.28, porticoH, 14);
      const pillar = new THREE.Mesh(pillarGeo, this.matWallWarm);
      pillar.position.set(side * (porticoW / 2 - 0.55), porticoH / 2, d / 2 + porticoD - 0.5);
      parent.add(pillar);

      // Column capital
      const capGeo = new THREE.BoxGeometry(0.7, 0.22, 0.7);
      const cap = new THREE.Mesh(capGeo, this.matWall);
      cap.position.set(side * (porticoW / 2 - 0.55), porticoH - 0.11, d / 2 + porticoD - 0.5);
      parent.add(cap);

      // Column base
      const baseGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.22, 14);
      const base = new THREE.Mesh(baseGeo, this.matWall);
      base.position.set(side * (porticoW / 2 - 0.55), 0.11, d / 2 + porticoD - 0.5);
      parent.add(base);
    }

    // Split glass double-doors (two panels)
    for (let side of [-1, 1]) {
      const doorGeo = new THREE.BoxGeometry(porticoW * 0.28, 2.8, 0.14);
      const door = new THREE.Mesh(doorGeo, this.matGlassBlue);
      door.position.set(side * porticoW * 0.155, 1.55, d / 2 + 0.07);
      parent.add(door);
      // Door frame
      const dfGeo = new THREE.BoxGeometry(porticoW * 0.29 + 0.12, 2.92, 0.1);
      const df = new THREE.Mesh(dfGeo, this.matFrame);
      df.position.set(side * porticoW * 0.155, 1.55, d / 2 + 0.03);
      parent.add(df);
    }

    // Stepped entrance landing (3 steps)
    const stepW = porticoW + 1.8;
    for (let s = 0; s < 3; s++) {
      const stepH = 0.22 * (3 - s);
      const stepGeo = new THREE.BoxGeometry(stepW - s * 0.5, stepH, 0.42);
      const step = new THREE.Mesh(stepGeo, this.matPlinth);
      step.position.set(0, stepH / 2, d / 2 + s * 0.45 + 0.22);
      parent.add(step);
    }

    // Paved landing platform
    const landingGeo = new THREE.BoxGeometry(stepW, 0.08, 1.8);
    const landing = new THREE.Mesh(landingGeo, this.matConcrete);
    landing.position.set(0, 0.04, d / 2 + 0.9);
    parent.add(landing);
  }

  // =========================================================================
  // 1. GIRLS HOSTEL (True U-Shaped Courtyard Complex with Terracotta Roofs)
  // =========================================================================
  buildGirlsHostelQuad(group, w, d, height, floors, config) {
    const wingThick = 14;
    const northWingW = w;
    const sideWingD = d - wingThick;

    group.add(this.createPlinth(w, d));

    // North Main Spine Wing
    const nWingGeo = new THREE.BoxGeometry(northWingW, height, wingThick);
    const nWing = new THREE.Mesh(nWingGeo, this.matWall);
    nWing.position.set(0, height / 2, -d / 2 + wingThick / 2);
    group.add(nWing);

    // Sloped Terracotta Roof on North Wing
    const nRoof = this.createTerracottaHippedRoof(northWingW, wingThick, 2.6);
    nRoof.position.set(0, height, -d / 2 + wingThick / 2);
    group.add(nRoof);

    // West Wing Extending South
    const wWingGeo = new THREE.BoxGeometry(wingThick, height, sideWingD);
    const wWing = new THREE.Mesh(wWingGeo, this.matWall);
    wWing.position.set(-w / 2 + wingThick / 2, height / 2, wingThick / 2);
    group.add(wWing);

    const wRoof = this.createTerracottaHippedRoof(wingThick, sideWingD, 2.4);
    wRoof.position.set(-w / 2 + wingThick / 2, height, wingThick / 2);
    group.add(wRoof);

    // East Wing Extending South
    const eWingGeo = new THREE.BoxGeometry(wingThick, height, sideWingD);
    const eWing = new THREE.Mesh(eWingGeo, this.matWall);
    eWing.position.set(w / 2 - wingThick / 2, height / 2, wingThick / 2);
    group.add(eWing);

    const eRoof = this.createTerracottaHippedRoof(wingThick, sideWingD, 2.4);
    eRoof.position.set(w / 2 - wingThick / 2, height, wingThick / 2);
    group.add(eRoof);

    // Courtyard Inner Landscaped Lawn & Garden Path
    const courtW = w - wingThick * 2 - 1;
    const courtD = sideWingD - 1;
    const lawnGeo = new THREE.BoxGeometry(courtW, 0.15, courtD);
    const lawn = new THREE.Mesh(lawnGeo, new THREE.MeshStandardMaterial({
      color: 0x388e3c,
      roughness: 0.9
    }));
    lawn.position.set(0, 0.08, wingThick / 2);
    group.add(lawn);

    // Courtyard Central Paved Walkway
    const pathGeo = new THREE.BoxGeometry(4.5, 0.18, courtD);
    const path = new THREE.Mesh(pathGeo, this.matConcrete);
    path.position.set(0, 0.09, wingThick / 2);
    group.add(path);

    // Windows on all wings
    this.addFloorDivisions(nWing, northWingW, wingThick, height, floors);
    this.addWindowArrays(nWing, northWingW, wingThick, height, floors);
    this.addWindowArrays(wWing, wingThick, sideWingD, height, floors);
    this.addWindowArrays(eWing, wingThick, sideWingD, height, floors);

    // Entrance Gate Portico on East Wing
    const gateW = 8;
    const gateGeo = new THREE.BoxGeometry(gateW, 3.8, 3.2);
    const gate = new THREE.Mesh(gateGeo, this.matWallWarm);
    gate.position.set(0, 1.9, d / 2 - 2);
    group.add(gate);
  }

  // =========================================================================
  // 2. RN SHETTY POLYTECHNIC (Elongated Angled Courtyard Quadrangle)
  // =========================================================================
  buildPolytechnicQuadrangle(group, w, d, height, floors, config) {
    const wingThick = 13;
    const longWingLen = d;
    const courtW = w - wingThick * 2;
    const courtD = d - wingThick * 2;

    group.add(this.createPlinth(w, d));

    // West Long Wing
    const westWingGeo = new THREE.BoxGeometry(wingThick, height, longWingLen);
    const westWing = new THREE.Mesh(westWingGeo, this.matWall);
    westWing.position.set(-w / 2 + wingThick / 2, height / 2, 0);
    group.add(westWing);

    const westRoof = this.createTerracottaHippedRoof(wingThick, longWingLen, 2.6);
    westRoof.position.set(-w / 2 + wingThick / 2, height, 0);
    group.add(westRoof);

    // East Long Wing
    const eastWingGeo = new THREE.BoxGeometry(wingThick, height, longWingLen);
    const eastWing = new THREE.Mesh(eastWingGeo, this.matWall);
    eastWing.position.set(w / 2 - wingThick / 2, height / 2, 0);
    group.add(eastWing);

    const eastRoof = this.createTerracottaHippedRoof(wingThick, longWingLen, 2.6);
    eastRoof.position.set(w / 2 - wingThick / 2, height, 0);
    group.add(eastRoof);

    // North End Connecting Wing
    const northEndGeo = new THREE.BoxGeometry(courtW, height, wingThick);
    const northEnd = new THREE.Mesh(northEndGeo, this.matWall);
    northEnd.position.set(0, height / 2, -d / 2 + wingThick / 2);
    group.add(northEnd);

    const northRoof = this.createTerracottaHippedRoof(courtW, wingThick, 2.4);
    northRoof.position.set(0, height, -d / 2 + wingThick / 2);
    group.add(northRoof);

    // South End Connecting Wing with Archway
    const southEndGeo = new THREE.BoxGeometry(courtW, height, wingThick);
    const southEnd = new THREE.Mesh(southEndGeo, this.matWall);
    southEnd.position.set(0, height / 2, d / 2 - wingThick / 2);
    group.add(southEnd);

    const southRoof = this.createTerracottaHippedRoof(courtW, wingThick, 2.4);
    southRoof.position.set(0, height, d / 2 - wingThick / 2);
    group.add(southRoof);

    // Inner Landscaped Courtyard
    const courtLawn = new THREE.Mesh(new THREE.BoxGeometry(courtW, 0.15, courtD), new THREE.MeshStandardMaterial({
      color: 0x2e7d32,
      roughness: 0.9
    }));
    courtLawn.position.set(0, 0.08, 0);
    group.add(courtLawn);

    // Inner Walkway
    const innerPath = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.18, courtD), this.matConcrete);
    innerPath.position.set(0, 0.09, 0);
    group.add(innerPath);

    // Repetitive Classroom Window Arrays
    this.addWindowArrays(westWing, wingThick, longWingLen, height, floors);
    this.addWindowArrays(eastWing, wingThick, longWingLen, height, floors);
    this.addFloorDivisions(westWing, wingThick, longWingLen, height, floors);
    this.addFloorDivisions(eastWing, wingThick, longWingLen, height, floors);

    // Entrance Portico into Courtyard on West Face
    this.addEntrancePortico(westWing, wingThick, longWingLen * 0.3, height);
  }

  // =========================================================================
  // 3. CS BUILDING (Recreated from Reference Photo 4: 4-Storey Balcony Arcade & Penthouse)
  // =========================================================================
  buildCSBuilding(group, w, d, height, floors, config) {
    const totalW = w || 64;
    const totalD = d || 18;
    const totalH = 15.5; // 4 storeys (ground + 3 floors)
    const floorH = totalH / 4; // ~3.88m per floor

    // Foundation Granite Plinth
    group.add(this.createPlinth(totalW, totalD, 0.6));

    // A. Main Building Solid Shell & Roof
    const mainBodyGeo = new THREE.BoxGeometry(totalW, totalH, totalD);
    const mainBody = new THREE.Mesh(mainBodyGeo, this.matCSTexture);
    mainBody.position.set(0, totalH / 2, 0);
    group.add(mainBody);

    // Flat Terrace Roof Parapet
    const parapetH = 1.1;
    const parapetGeo = new THREE.BoxGeometry(totalW + 0.4, parapetH, totalD + 0.4);
    const parapet = new THREE.Mesh(parapetGeo, this.matCSTexture);
    parapet.position.set(0, totalH + parapetH / 2, 0);
    group.add(parapet);

    // Parapet Rooftop Slab (#F53636)
    const copingGeo = new THREE.BoxGeometry(totalW + 0.6, 0.25, totalD + 0.6);
    const coping = new THREE.Mesh(copingGeo, this.matRoofTerracotta);
    coping.position.set(0, totalH + parapetH + 0.12, 0);
    group.add(coping);

    // B. LEFT & CENTER SECTION: Open Access Balconies & Exposed Column Arcade
    // Spans from x = -totalW/2 (-32) to x = +7 (width 39m)
    const arcadeW = 39;
    const arcadeStartX = -totalW / 2 + arcadeW / 2; // -12.5
    const balconyDepth = 2.4;
    const frontZ = totalD / 2;

    // Recessed Classroom Wall behind Balconies
    const recessGeo = new THREE.BoxGeometry(arcadeW, totalH, balconyDepth + 0.2);
    const recess = new THREE.Mesh(recessGeo, this.matWallWarm);
    recess.position.set(arcadeStartX, totalH / 2, frontZ - balconyDepth / 2);
    group.add(recess);

    // Continuous Horizontal Balcony Cantilever Slabs on Floors 1, 2, 3 and Roof
    for (let f = 1; f <= 4; f++) {
      const slabY = f * floorH;
      const slabGeo = new THREE.BoxGeometry(arcadeW + 0.2, 0.35, balconyDepth + 0.6);
      const slab = new THREE.Mesh(slabGeo, this.matCSTexture);
      slab.position.set(arcadeStartX, slabY, frontZ + 0.1);
      group.add(slab);
    }

    // Continuous Crisp White Horizontal Balcony Safety Railings on Floors 1, 2, 3
    for (let f = 1; f <= 3; f++) {
      const railBaseY = f * floorH + 0.35;
      const railH = 1.05;

      // Top handrail bar
      const topRailGeo = new THREE.BoxGeometry(arcadeW, 0.08, 0.08);
      const topRail = new THREE.Mesh(topRailGeo, this.matCSRailing);
      topRail.position.set(arcadeStartX, railBaseY + railH, frontZ + balconyDepth / 2 + 0.25);
      group.add(topRail);

      // Mid horizontal bar
      const midRail = topRail.clone();
      midRail.position.y = railBaseY + railH * 0.5;
      group.add(midRail);

      // Bottom kickplate / curb
      const kickGeo = new THREE.BoxGeometry(arcadeW, 0.2, 0.1);
      const kick = new THREE.Mesh(kickGeo, this.matCSTexture);
      kick.position.set(arcadeStartX, railBaseY + 0.1, frontZ + balconyDepth / 2 + 0.25);
      group.add(kick);
    }

    // Grid of Exposed Vertical Concrete Columns (7 Column Bays)
    const colCount = 8;
    const colSpacing = arcadeW / (colCount - 1);
    const colGeo = new THREE.BoxGeometry(0.55, totalH, 0.55);
    for (let c = 0; c < colCount; c++) {
      const colX = -totalW / 2 + c * colSpacing;
      const col = new THREE.Mesh(colGeo, this.matCSTexture);
      col.position.set(colX, totalH / 2, frontZ + balconyDepth / 2 + 0.2);
      group.add(col);
    }

    // Classroom Doors and Windows on Recessed Walls behind Balconies
    for (let f = 0; f < 4; f++) {
      const yPos = f * floorH + floorH * 0.5;
      for (let c = 0; c < colCount - 1; c++) {
        const bayMidX = -totalW / 2 + (c + 0.5) * colSpacing;
        // Window
        const winGeo = new THREE.BoxGeometry(2.4, 1.6, 0.1);
        const win = new THREE.Mesh(winGeo, this.matGlassBlue);
        win.position.set(bayMidX, yPos, frontZ - balconyDepth + 0.1);
        group.add(win);
      }
    }

    // C. CENTRAL CIRCULATION SPINE (Elevator & Stair Shaft with Department Signboards)
    // Spans from x = +7 to x = +15 (width 8m)
    const spineW = 8;
    const spineX = 11;
    const spineFrontZ = frontZ + 0.4;

    const spineGeo = new THREE.BoxGeometry(spineW, totalH + 0.6, totalD + 0.8);
    const spine = new THREE.Mesh(spineGeo, this.matCSTexture);
    spine.position.set(spineX, (totalH + 0.6) / 2, 0.2);
    group.add(spine);

    // Departmental Blue Signboard Plaques on each floor (Matching Photo 4)
    const deptTitles = [
      'COMPUTER SCIENCE & BUSINESS SYSTEMS',
      'COMPUTER SCIENCE & ENGINEERING',
      'ARTIFICIAL INTELLIGENCE & MACHINE LEARNING',
      'DEPARTMENT OF CIVIL ENGINEERING'
    ];

    deptTitles.forEach((title, idx) => {
      const boardFloor = 3 - idx; // Top to bottom
      const boardY = boardFloor * floorH + floorH * 0.5;

      const boardGeo = new THREE.BoxGeometry(spineW - 0.8, 1.1, 0.2);
      const board = new THREE.Mesh(boardGeo, this.matCSSignboard);
      board.position.set(spineX, boardY, spineFrontZ + 0.3);
      group.add(board);

      // Gold / white border frame around signboard
      const frameGeo = new THREE.BoxGeometry(spineW - 0.6, 1.25, 0.1);
      const frame = new THREE.Mesh(frameGeo, this.matCSRailing);
      frame.position.set(spineX, boardY, spineFrontZ + 0.22);
      group.add(frame);
    });

    // Main Department Entrance Canopy on Ground Floor
    const canopyW = spineW + 2;
    const canopyD = 4.2;
    const canopyGeo = new THREE.BoxGeometry(canopyW, 0.35, canopyD);
    const canopy = new THREE.Mesh(canopyGeo, this.matCSTexture);
    canopy.position.set(spineX, 3.8, spineFrontZ + canopyD / 2);
    group.add(canopy);

    // Canopy Supporting Pillars
    for (let px of [-canopyW / 2 + 0.5, canopyW / 2 - 0.5]) {
      const pillarGeo = new THREE.CylinderGeometry(0.25, 0.25, 3.8, 12);
      const pillar = new THREE.Mesh(pillarGeo, this.matCSTexture);
      pillar.position.set(spineX + px, 1.9, spineFrontZ + canopyD - 0.5);
      group.add(pillar);
    }

    // Glass Double Doors at entrance
    const doorGeo = new THREE.BoxGeometry(canopyW * 0.65, 2.8, 0.15);
    const door = new THREE.Mesh(doorGeo, this.matGlassBlue);
    door.position.set(spineX, 1.4, spineFrontZ + 0.1);
    group.add(door);

    // D. RIGHT SECTION: Enclosed Classrooms with Projecting Sunshade Chajjas & Penthouse
    // Spans from x = +15 to x = +totalW/2 (+32) (width 17m)
    const rightW = 17;
    const rightStartX = totalW / 2 - rightW / 2; // 23.5

    // Windows with Projecting Concrete Sunshade Hoods (Chajjas) across 4 floors
    for (let f = 0; f < 4; f++) {
      const yPos = f * floorH + floorH * 0.55;

      for (let wIdx = 0; wIdx < 3; wIdx++) {
        const winX = rightStartX - 5.2 + wIdx * 5.2;

        // Window Glass Pair
        const winGeo = new THREE.BoxGeometry(3.2, 1.7, 0.15);
        const win = new THREE.Mesh(winGeo, this.matGlassBlue);
        win.position.set(winX, yPos, frontZ + 0.08);
        group.add(win);

        // Window Frame
        const winFrameGeo = new THREE.BoxGeometry(3.4, 1.9, 0.08);
        const winFrame = new THREE.Mesh(winFrameGeo, this.matFrame);
        winFrame.position.set(winX, yPos, frontZ + 0.04);
        group.add(winFrame);

        // Projecting Concrete Sunshade Chajja (Hood) above window
        const chajjaGeo = new THREE.BoxGeometry(3.6, 0.18, 1.1);
        const chajja = new THREE.Mesh(chajjaGeo, this.matCSTexture);
        chajja.position.set(winX, yPos + 0.95, frontZ + 0.55);
        chajja.rotation.x = 0.08; // Slight forward slope for rain runoff
        group.add(chajja);
      }
    }

    // E. 5th-LEVEL PENTHOUSE TOWER (Elevator Machine Room on Right Roof)
    const pentW = 11;
    const pentD = 10;
    const pentH = 4.2;
    const pentX = 23;
    const pentGeo = new THREE.BoxGeometry(pentW, pentH, pentD);
    const pent = new THREE.Mesh(pentGeo, this.matCSTexture);
    pent.position.set(pentX, totalH + pentH / 2, 0);
    group.add(pent);

    // Penthouse Ventilation Louvers
    const louverGeo = new THREE.BoxGeometry(pentW - 2, 1.6, 0.2);
    const louver = new THREE.Mesh(louverGeo, this.matFrame);
    louver.position.set(pentX, totalH + pentH * 0.6, pentD / 2 + 0.1);
    group.add(louver);

    // F. FRONT RED-AND-WHITE PARKING BARRIER RAILING (Matching Photo 4)
    const barrierW = totalW + 6;
    const barrierZ = frontZ + 5.5;
    const barrierH = 0.95;

    // Horizontal top rail
    const bRailGeo = new THREE.CylinderGeometry(0.05, 0.05, barrierW, 8);
    const bRail = new THREE.Mesh(bRailGeo, this.matCSRedRailing);
    bRail.rotation.z = Math.PI / 2;
    bRail.position.set(0, barrierH, barrierZ);
    group.add(bRail);

    // Vertical barrier posts with alternating red and white
    const postCount = 14;
    const postGap = barrierW / (postCount - 1);
    for (let p = 0; p < postCount; p++) {
      const pX = -barrierW / 2 + p * postGap;
      const pGeo = new THREE.CylinderGeometry(0.06, 0.06, barrierH, 8);
      const pMat = p % 2 === 0 ? this.matCSRedRailing : this.matCSRailing;
      const post = new THREE.Mesh(pGeo, pMat);
      post.position.set(pX, barrierH / 2, barrierZ);
      group.add(post);
    }

    // Foundation Low Shrub Hedge along building base
    const hedgeGeo = new THREE.BoxGeometry(totalW, 0.8, 0.9);
    const hedge = new THREE.Mesh(hedgeGeo, new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.9 }));
    hedge.position.set(0, 0.4, frontZ + 1.2);
    group.add(hedge);
  }

  // =========================================================================
  // 4. MAIN ACADEMIC BLOCK (West Side Complex)
  // =========================================================================
  buildAcademicBlock(group, w, d, height, floors, config) {
    group.add(this.createPlinth(w, d));

    const bodyGeo = new THREE.BoxGeometry(w, height, d);
    const body = new THREE.Mesh(bodyGeo, this.matWall);
    body.position.y = height / 2;
    group.add(body);

    const roof = this.createTerracottaHippedRoof(w, d, 2.8);
    roof.position.y = height;
    group.add(roof);

    // Accent Ribbon
    const ribbonGeo = new THREE.BoxGeometry(w + 0.3, 0.6, d + 0.3);
    const ribbon = new THREE.Mesh(ribbonGeo, new THREE.MeshStandardMaterial({
      color: 0x059669,
      roughness: 0.4
    }));
    ribbon.position.y = height - 0.4;
    group.add(ribbon);

    this.addFloorDivisions(group, w, d, height, floors);
    this.addWindowArrays(group, w, d, height, floors);
    this.addEntrancePortico(group, w, d, height);

    // Modernist Vertical Architectural Fins (Brise-Soleil from Physical Model vframe_90.jpg)
    // Runs vertically along the East-facing facade facing the central promenade
    const eastX = w / 2 + 0.22;
    const finSpacing = 3.2;
    const finCount = Math.floor(d / finSpacing);
    const finH = height * 0.82;
    const finGeo = new THREE.BoxGeometry(0.55, finH, 0.16);
    for (let i = 1; i < finCount; i++) {
      const finZ = -d / 2 + i * finSpacing;
      const finMesh = new THREE.Mesh(finGeo, this.matOfficeWhite);
      finMesh.position.set(eastX, finH / 2 + 1.2, finZ);
      group.add(finMesh);
    }

    // Rooftop Stepped Penthouse Structure (from Physical Model vframe_90.jpg / vframe_95.jpg)
    const phW = w * 0.55;
    const phD = d * 0.55;
    const phH = 3.2;
    const penthouse = new THREE.Mesh(new THREE.BoxGeometry(phW, phH, phD), this.matWallWarm);
    penthouse.position.set(0, height + phH / 2, 0);
    group.add(penthouse);

    // Penthouse Rooftop Glass Pyramid Atrium Skylight (Signature Lantern)
    const pyrRadius = Math.min(phW, phD) * 0.32;
    const pyrH = 2.4;
    const pyrGeo = new THREE.ConeGeometry(pyrRadius, pyrH, 4);
    const pyrMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      roughness: 0.15,
      metalness: 0.85,
      transparent: true,
      opacity: 0.85
    });
    const pyramidAtrium = new THREE.Mesh(pyrGeo, pyrMat);
    pyramidAtrium.rotation.y = Math.PI / 4;
    pyramidAtrium.position.set(0, height + phH + pyrH / 2, 0);
    group.add(pyramidAtrium);

    // White Pyramid Structural Mullions Framework
    const pyrFrame = new THREE.LineSegments(
      new THREE.EdgesGeometry(pyrGeo),
      new THREE.LineBasicMaterial({ color: 0xffffff, linewidth: 2 })
    );
    pyrFrame.rotation.y = Math.PI / 4;
    pyrFrame.position.set(0, height + phH + pyrH / 2, 0);
    group.add(pyrFrame);
  }

  // =========================================================================
  // 5. SEMINAR HALL & AUDITORIUM (Connected South of Academic Block)
  // =========================================================================
  buildSeminarHall(group, w, d, height, floors, config) {
    group.add(this.createPlinth(w, d));

    const bodyGeo = new THREE.BoxGeometry(w, height, d);
    const body = new THREE.Mesh(bodyGeo, this.matWallWarm);
    body.position.y = height / 2;
    group.add(body);

    // Terracotta Hipped Roof
    const roof = this.createTerracottaHippedRoof(w, d, 2.6);
    roof.position.y = height;
    group.add(roof);

    // Grand Columned Entrance Portico Facing East
    const porticoW = 14;
    const porticoD = 4.5;
    const porticoH = height * 0.75;

    // 4 Columns
    for (let c = -1.5; c <= 1.5; c += 1) {
      const colGeo = new THREE.CylinderGeometry(0.35, 0.35, porticoH, 12);
      const col = new THREE.Mesh(colGeo, this.matWall);
      col.position.set(w / 2 + porticoD - 0.5, porticoH / 2, c * 3.8);
      group.add(col);
    }

    // Portico Roof
    const pRoofGeo = new THREE.BoxGeometry(porticoD, 0.4, porticoW);
    const pRoof = new THREE.Mesh(pRoofGeo, this.matRoofTerracotta);
    pRoof.position.set(w / 2 + porticoD / 2, porticoH, 0);
    group.add(pRoof);

    // Glass Entry Doors on East Facade
    const glassDoors = new THREE.Mesh(new THREE.BoxGeometry(0.2, 3.2, 8), this.matGlassBlue);
    glassDoors.position.set(w / 2 + 0.1, 1.6, 0);
    group.add(glassDoors);
  }

  // =========================================================================
  // 6. CAMPUS MANDIR / TEMPLE (Sacred Shrine South of Canteen)
  // =========================================================================
  buildCampusTemple(group, w, d, height, config) {
    // 1. Raised Stone Chabutara (Plinth with Steps)
    const plinthW = w;
    const plinthH = 1.2;
    const plinthGeo = new THREE.BoxGeometry(plinthW, plinthH, plinthW);
    const plinth = new THREE.Mesh(plinthGeo, this.matPlinth);
    plinth.position.y = plinthH / 2;
    group.add(plinth);

    // Steps on 4 cardinal directions
    for (let r = 0; r < 4; r++) {
      const stepGeo = new THREE.BoxGeometry(4.5, plinthH, 1.8);
      const step = new THREE.Mesh(stepGeo, this.matPlinth);
      step.rotation.y = (r * Math.PI) / 2;
      step.position.set(0, plinthH / 2, plinthW / 2 + 0.9);
      step.position.applyAxisAngle(new THREE.Vector3(0, 1, 0), (r * Math.PI) / 2);
      group.add(step);
    }

    // 2. Open Pillared Mandapa
    const mandapaW = plinthW * 0.75;
    const pillarH = 3.6;
    const colRadius = 0.22;

    // Corner and side pillars
    for (let x of [-mandapaW / 2 + 0.5, 0, mandapaW / 2 - 0.5]) {
      for (let z of [-mandapaW / 2 + 0.5, 0, mandapaW / 2 - 0.5]) {
        if (x === 0 && z === 0) continue; // Keep center open
        const colGeo = new THREE.CylinderGeometry(colRadius * 0.85, colRadius, pillarH, 12);
        const col = new THREE.Mesh(colGeo, this.matTempleStone);
        col.position.set(x, plinthH + pillarH / 2, z);
        group.add(col);
      }
    }

    // Mandapa Ceiling Beam / Entablature
    const beamGeo = new THREE.BoxGeometry(mandapaW + 0.4, 0.4, mandapaW + 0.4);
    const beam = new THREE.Mesh(beamGeo, this.matTempleStone);
    beam.position.y = plinthH + pillarH + 0.2;
    group.add(beam);

    // 3. Central Sanctum (Garbhagriha) Wall Structure
    const sanctumW = mandapaW * 0.55;
    const sanctumH = 3.8;
    const sanctumGeo = new THREE.BoxGeometry(sanctumW, sanctumH, sanctumW);
    const sanctum = new THREE.Mesh(sanctumGeo, this.matWallWarm);
    sanctum.position.set(0, plinthH + sanctumH / 2, 0);
    group.add(sanctum);

    // 4. Stepped Pyramidal Shikhara Tower (Traditional South Indian Vimana)
    const tiers = 5;
    const startY = plinthH + pillarH + 0.4;
    for (let t = 0; t < tiers; t++) {
      const tierW = (mandapaW * 0.75) * (1 - t * 0.16);
      const tierH = 0.65;
      const tierGeo = new THREE.BoxGeometry(tierW, tierH, tierW);
      const tierMesh = new THREE.Mesh(tierGeo, t % 2 === 0 ? this.matRoofTerracotta : this.matTempleStone);
      tierMesh.position.y = startY + t * tierH + tierH / 2;
      group.add(tierMesh);
    }

    // 5. Crown: Amalaka Disc & Golden Kalasha Pinnacle
    const topY = startY + tiers * 0.65;
    
    // Amalaka (Ribbed cushion stone)
    const amalakaGeo = new THREE.CylinderGeometry(1.0, 1.2, 0.45, 16);
    const amalaka = new THREE.Mesh(amalakaGeo, this.matTempleStone);
    amalaka.position.y = topY + 0.225;
    group.add(amalaka);

    // Kalasha (Sacred Golden Spire)
    const kalashaGeo = new THREE.ConeGeometry(0.4, 1.4, 16);
    const kalasha = new THREE.Mesh(kalashaGeo, this.matTempleGold);
    kalasha.position.y = topY + 0.45 + 0.7;
    group.add(kalasha);

    const kalashaBall = new THREE.Mesh(new THREE.SphereGeometry(0.35, 12, 12), this.matTempleGold);
    kalashaBall.position.y = topY + 0.65;
    group.add(kalashaBall);

    // 6. Pradakshina Stone Pavers Ring around the Temple (with polygon offset)
    const paveRingGeo = new THREE.RingGeometry(plinthW / 2 + 0.8, plinthW / 2 + 2.4, 32);
    const paveRingMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      roughness: 0.85,
      metalness: 0.1,
      polygonOffset: true,
      polygonOffsetFactor: -1.0,
      polygonOffsetUnits: -1.0
    });
    const paveRing = new THREE.Mesh(paveRingGeo, paveRingMat);
    paveRing.rotation.x = -Math.PI / 2;
    paveRing.position.y = 0.055;
    group.add(paveRing);
  }

  // =========================================================================
  // 7. CANTEEN COMPLEX (Dining Pavilion with Northern Kitchen Annex)
  // =========================================================================
  buildCanteenComplex(group, w, d, height, floors, config) {
    group.add(this.createPlinth(w, d));

    // South Main Dining Hall (Terracotta Roof)
    const diningD = d * 0.58;
    const diningGeo = new THREE.BoxGeometry(w, height, diningD);
    const dining = new THREE.Mesh(diningGeo, this.matWall);
    dining.position.set(0, height / 2, diningD / 2);
    group.add(dining);

    const diningRoof = this.createTerracottaHippedRoof(w, diningD, 2.2);
    diningRoof.position.set(0, height, diningD / 2);
    group.add(diningRoof);

    // North Kitchen & Storage Annex (White Flat Roof with Exhaust Vents)
    const kitchenD = d * 0.42;
    const kitchenH = height * 0.8;
    const kitchenGeo = new THREE.BoxGeometry(w * 0.9, kitchenH, kitchenD);
    const kitchen = new THREE.Mesh(kitchenGeo, this.matWallWarm);
    kitchen.position.set(0, kitchenH / 2, -kitchenD / 2);
    group.add(kitchen);

    // Kitchen White Parapet Roof
    const kRoofGeo = new THREE.BoxGeometry(w * 0.9 + 0.2, 0.3, kitchenD + 0.2);
    const kRoof = new THREE.Mesh(kRoofGeo, this.matRoofWhite);
    kRoof.position.set(0, kitchenH + 0.15, -kitchenD / 2);
    group.add(kRoof);

    // Glass French Doors & Windows
    const glassGeo = new THREE.BoxGeometry(w * 0.75, height * 0.65, 0.15);
    const glass = new THREE.Mesh(glassGeo, this.matGlassBlue);
    glass.position.set(0, height * 0.4, diningD + 0.05);
    group.add(glass);

    // Shaded Outdoor Cafe Patio with 3 Umbrellas
    const patioD = 5.5;
    const patio = new THREE.Mesh(new THREE.BoxGeometry(w + 2, 0.18, patioD), this.matConcrete);
    patio.position.set(0, 0.09, diningD + patioD / 2);
    group.add(patio);

    for (let u = -1; u <= 1; u++) {
      const poleGeo = new THREE.CylinderGeometry(0.06, 0.06, 2.4, 8);
      const pole = new THREE.Mesh(poleGeo, this.matMetal);
      pole.position.set(u * (w / 3.2), 1.2, diningD + patioD / 2);
      group.add(pole);

      const umbrellaGeo = new THREE.ConeGeometry(1.6, 0.8, 8);
      const umbrella = new THREE.Mesh(umbrellaGeo, new THREE.MeshStandardMaterial({
        color: u === 0 ? 0xf59e0b : 0x10b981,
        roughness: 0.6
      }));
      umbrella.position.set(u * (w / 3.2), 2.3, diningD + patioD / 2);
      group.add(umbrella);

      const tableGeo = new THREE.CylinderGeometry(0.65, 0.65, 0.7, 12);
      const table = new THREE.Mesh(tableGeo, this.matWallWarm);
      table.position.set(u * (w / 3.2), 0.35, diningD + patioD / 2);
      group.add(table);
    }
  }

  // =========================================================================
  // 8. ADMINISTRATIVE OFFICE BLOCK (Recreated from Reference Photos 2 & 3)
  // =========================================================================
  buildOfficeBlock(group, w, d, height, floors, config) {
    const totalW = w || 44;
    const totalD = d || 24;
    const baseH = height || 10.5;

    // 1. Foundation Granite Plinth
    group.add(this.createPlinth(totalW, totalD, 0.6));

    // 2. Central Classical Entrance Pavilion
    const centerW = 16;
    const centerD = 18;
    const centerH = baseH;

    const centerBodyGeo = new THREE.BoxGeometry(centerW, centerH, centerD);
    const centerBody = new THREE.Mesh(centerBodyGeo, this.matOfficeWhite);
    centerBody.position.set(0, centerH / 2 + 0.6, 0);
    group.add(centerBody);

    // Central Parapet Balustrade
    const cParapetGeo = new THREE.BoxGeometry(centerW + 0.6, 1.2, centerD + 0.6);
    const cParapet = new THREE.Mesh(cParapetGeo, this.matOfficeWhite);
    cParapet.position.set(0, centerH + 1.2, 0);
    group.add(cParapet);

    // Central Rooftop Slab (#F53636)
    const cRoofCap = new THREE.Mesh(
      new THREE.BoxGeometry(centerW + 0.7, 0.22, centerD + 0.7),
      this.matRoofTerracotta
    );
    cRoofCap.position.set(0, centerH + 1.9, 0);
    group.add(cRoofCap);

    // Raised Square Drum atop Central Roof
    const drumW = 9;
    const drumD = 9;
    const drumH = 2.4;
    const drumGeo = new THREE.BoxGeometry(drumW, drumH, drumD);
    const drum = new THREE.Mesh(drumGeo, this.matOfficeWhite);
    drum.position.set(0, centerH + 1.2 + drumH / 2, 0);
    group.add(drum);

    // Front Screen Parapet with College Crest & Lettering (Facing South +Z)
    const screenGeo = new THREE.BoxGeometry(drumW + 1.2, 1.4, 0.3);
    const screen = new THREE.Mesh(screenGeo, this.matOfficeWhite);
    screen.position.set(0, centerH + 1.2 + drumH + 0.7, drumD / 2);
    group.add(screen);

    // Signboard plaque on screen
    const crestPlaqueGeo = new THREE.BoxGeometry(drumW, 0.9, 0.1);
    const crestPlaque = new THREE.Mesh(crestPlaqueGeo, this.matOfficeBlueDome);
    crestPlaque.position.set(0, centerH + 1.2 + drumH + 0.7, drumD / 2 + 0.2);
    group.add(crestPlaque);

    // Large Central White Dome
    const domeRadius = 3.8;
    const domeGeo = new THREE.SphereGeometry(domeRadius, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.52);
    const dome = new THREE.Mesh(domeGeo, this.matOfficeWhite);
    dome.position.set(0, centerH + 1.2 + drumH, 0);
    group.add(dome);

    // Golden Finial / Kalasha Spire on Central Dome
    const spireGeo = new THREE.CylinderGeometry(0.08, 0.25, 2.4, 12);
    const spire = new THREE.Mesh(spireGeo, this.matOfficeGold);
    spire.position.set(0, centerH + 1.2 + drumH + domeRadius + 1.2, 0);
    group.add(spire);

    const spireBall = new THREE.Mesh(new THREE.SphereGeometry(0.35, 16, 16), this.matOfficeGold);
    spireBall.position.set(0, centerH + 1.2 + drumH + domeRadius + 2.4, 0);
    group.add(spireBall);

    // 3. Grand Flight of Entrance Stairs (Descending South towards +Z)
    const stairSteps = 10;
    const stairTopZ = centerD / 2; // +9
    const stairTopY = 3.2; // landing height
    const stairW = 10.5;

    for (let st = 0; st < stairSteps; st++) {
      const frac = st / stairSteps;
      const stepY = stairTopY * (1 - frac);
      const stepZ = stairTopZ + frac * 8.5;
      const stepW = stairW + frac * 2.2; // slight flare towards base
      const stepGeo = new THREE.BoxGeometry(stepW, 0.32, 1.0);
      const step = new THREE.Mesh(stepGeo, this.matConcrete);
      step.position.set(0, stepY + 0.6, stepZ);
      group.add(step);
    }

    // Stepped Side Balustrades along Grand Stairs
    for (let side of [-1, 1]) {
      const railStartX = side * (stairW / 2 + 0.3);
      const railShape = new THREE.Shape();
      railShape.moveTo(0, 0);
      railShape.lineTo(0, stairTopY + 1.0);
      railShape.lineTo(8.5, 1.0);
      railShape.lineTo(8.5, 0);
      railShape.closePath();

      const railExtrude = new THREE.ExtrudeGeometry(railShape, { depth: 0.45, bevelEnabled: false });
      const railMesh = new THREE.Mesh(railExtrude, this.matOfficeWhite);
      railMesh.rotation.y = -Math.PI / 2;
      railMesh.position.set(side > 0 ? railStartX : railStartX - 0.45, 0.6, stairTopZ);
      group.add(railMesh);
    }

    // Grand Entrance Archway Portal on First Floor Landing
    const portalW = 5.2;
    const portalH = 4.4;
    const portalZ = stairTopZ + 0.05;

    // Recessed Entryway Shadow Box
    const entryNiche = new THREE.Mesh(new THREE.BoxGeometry(portalW, portalH, 1.8), this.matAsphalt);
    entryNiche.position.set(0, stairTopY + portalH / 2 + 0.6, portalZ - 0.9);
    group.add(entryNiche);

    // Decorative Molded Arch Surround
    const archBorder = new THREE.Mesh(new THREE.BoxGeometry(portalW + 0.8, portalH + 0.8, 0.25), this.matOfficeWhite);
    archBorder.position.set(0, stairTopY + portalH / 2 + 0.6, portalZ);
    group.add(archBorder);

    // Double Doors inside Portal
    const entryDoors = new THREE.Mesh(new THREE.BoxGeometry(portalW * 0.7, portalH * 0.8, 0.1), this.matDoorWood);
    entryDoors.position.set(0, stairTopY + portalH * 0.4 + 0.6, portalZ - 0.8);
    group.add(entryDoors);

    // Golden Crest above portal
    const crestMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.1, 16), this.matOfficeGold);
    crestMesh.rotation.x = Math.PI / 2;
    crestMesh.position.set(0, stairTopY + portalH + 0.2, portalZ + 0.15);
    group.add(crestMesh);

    // Official SGBIT Institutional Signboard on Portico Entablature
    const signTexture = this.createSignboardTexture('S.G. BALEKUNDRI INSTITUTE OF TECHNOLOGY', 'CENTRAL ADMINISTRATION & LIBRARY');
    if (signTexture) {
      const signMat = new THREE.MeshStandardMaterial({
        map: signTexture,
        roughness: 0.35,
        metalness: 0.1
      });
      const signMesh = new THREE.Mesh(new THREE.BoxGeometry(9.6, 1.45, 0.18), signMat);
      signMesh.position.set(0, stairTopY + portalH + 1.2, portalZ + 0.22);
      group.add(signMesh);

      // Gold Framing Border
      const frameBorder = new THREE.Mesh(
        new THREE.BoxGeometry(9.8, 1.65, 0.1),
        this.matOfficeGold
      );
      frameBorder.position.set(0, stairTopY + portalH + 1.2, portalZ + 0.14);
      group.add(frameBorder);
    }

    // Landscaped Flower Parterre Gardens flanking Grand Stairs base
    const parterreW = 6.8;
    const parterreD = 5.2;
    const parterreH = 0.45;
    const parterreZ = stairTopZ + 7.5;
    for (let side of [-1, 1]) {
      const parterreX = side * (stairW / 2 + parterreW / 2 + 1.2);

      // White Concrete Curb Enclosure
      const curbGeo = new THREE.BoxGeometry(parterreW, parterreH, parterreD);
      const curb = new THREE.Mesh(curbGeo, this.matOfficeWhite);
      curb.position.set(parterreX, parterreH / 2 + 0.05, parterreZ);
      group.add(curb);

      // Rich Soil / Lawn Inset
      const lawnGeo = new THREE.BoxGeometry(parterreW - 0.6, 0.15, parterreD - 0.6);
      const lawn = new THREE.Mesh(lawnGeo, new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.9 }));
      lawn.position.set(parterreX, parterreH + 0.08, parterreZ);
      group.add(lawn);

      // Trimmed Boxwood Border Hedges
      for (let bx of [-parterreW / 2 + 0.5, parterreW / 2 - 0.5]) {
        const hLine = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.35, parterreD - 0.8), new THREE.MeshStandardMaterial({ color: 0x166534, roughness: 0.8 }));
        hLine.position.set(parterreX + bx, parterreH + 0.28, parterreZ);
        group.add(hLine);
      }

      // Colorful Blossom Flower Clusters (Red & Yellow)
      for (let fi = -2; fi <= 2; fi++) {
        for (let fj = -1; fj <= 1; fj++) {
          const flowerMat = (fi + fj) % 2 === 0 ? this.matFoliageFlowerRed : this.matFoliageFlowerYellow;
          const flower = new THREE.Mesh(new THREE.SphereGeometry(0.22, 7, 7), flowerMat);
          flower.position.set(parterreX + fi * 0.95, parterreH + 0.25, parterreZ + fj * 0.95);
          group.add(flower);
        }
      }

      // Miniature Evergreen Topiary Globe
      const topiaryGeo = new THREE.DodecahedronGeometry(0.65, 1);
      const topiaryMat = new THREE.MeshStandardMaterial({ color: 0x14532d, roughness: 0.7, flatShading: true });
      const topiary = new THREE.Mesh(topiaryGeo, topiaryMat);
      topiary.position.set(parterreX, parterreH + 0.75, parterreZ);
      group.add(topiary);
    }

    // 4. Symmetrical Left & Right Wings
    const wingW = 14;
    const wingD = 16;
    const wingH = baseH * 0.88; // ~9.2m

    for (let side of [-1, 1]) {
      const wingX = side * (centerW / 2 + wingW / 2); // +/- 15m

      // Wing Body
      const wingBodyGeo = new THREE.BoxGeometry(wingW, wingH, wingD);
      const wingBody = new THREE.Mesh(wingBodyGeo, this.matOfficeWhite);
      wingBody.position.set(wingX, wingH / 2 + 0.6, 0);
      group.add(wingBody);

      // Wing Roof Parapet Balustrade
      const wParapetGeo = new THREE.BoxGeometry(wingW + 0.4, 1.0, wingD + 0.4);
      const wParapet = new THREE.Mesh(wParapetGeo, this.matOfficeWhite);
      wParapet.position.set(wingX, wingH + 1.1, 0);
      group.add(wParapet);

      // Wing Rooftop Slab (#F53636)
      const wRoofCap = new THREE.Mesh(
        new THREE.BoxGeometry(wingW + 0.5, 0.22, wingD + 0.5),
        this.matRoofTerracotta
      );
      wRoofCap.position.set(wingX, wingH + 1.7, 0);
      group.add(wRoofCap);

      // Cornice band between floors
      const corniceGeo = new THREE.BoxGeometry(wingW + 0.6, 0.35, wingD + 0.6);
      const cornice = new THREE.Mesh(corniceGeo, this.matOfficeWhite);
      cornice.position.set(wingX, wingH * 0.52 + 0.6, 0);
      group.add(cornice);

      // --- Prominent Royal/Sky-Blue Dome on Wing Roof ---
      const bDomeRadius = 2.6;
      const bDrumGeo = new THREE.CylinderGeometry(bDomeRadius + 0.4, bDomeRadius + 0.4, 0.9, 24);
      const bDrum = new THREE.Mesh(bDrumGeo, this.matOfficeWhite);
      bDrum.position.set(wingX, wingH + 1.05, 0);
      group.add(bDrum);

      const bDomeGeo = new THREE.SphereGeometry(bDomeRadius, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.52);
      const bDome = new THREE.Mesh(bDomeGeo, this.matRoofTerracotta);
      bDome.position.set(wingX, wingH + 1.5, 0);
      group.add(bDome);

      // Golden Spire on Blue Dome
      const bSpire = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.18, 1.8, 10), this.matOfficeGold);
      bSpire.position.set(wingX, wingH + 1.5 + bDomeRadius + 0.9, 0);
      group.add(bSpire);

      // --- Symmetrical Window Bays on Wing Front Facade ---
      const bayCount = 3;
      const baySpacing = wingW / (bayCount + 1);
      for (let f = 0; f < 2; f++) {
        const winY = f * 4.0 + 2.6 + 0.6;
        for (let b = 1; b <= bayCount; b++) {
          const winX = wingX - wingW / 2 + b * baySpacing;

          // Arched Window Frame
          const wfGeo = new THREE.BoxGeometry(1.8, 2.4, 0.15);
          const wf = new THREE.Mesh(wfGeo, this.matFrame);
          wf.position.set(winX, winY, wingD / 2 + 0.08);
          group.add(wf);

          // Glass Pane
          const wgGeo = new THREE.BoxGeometry(1.5, 2.1, 0.1);
          const wg = new THREE.Mesh(wgGeo, this.matGlassBlue);
          wg.position.set(winX, winY, wingD / 2 + 0.12);
          group.add(wg);

          // Arched Window Hood / Lintel
          const hoodGeo = new THREE.BoxGeometry(2.1, 0.25, 0.4);
          const hood = new THREE.Mesh(hoodGeo, this.matOfficeWhite);
          hood.position.set(winX, winY + 1.3, wingD / 2 + 0.2);
          group.add(hood);
        }
      }

      // --- Projecting Front Portico (Porte-Cochère with Mini White Dome) ---
      const porticoW = 7.6;
      const porticoD = 5.4;
      const porticoH = 4.4;
      const porticoZ = wingD / 2 + porticoD / 2;

      // Portico Flat Roof Slab & Parapet
      const pRoofGeo = new THREE.BoxGeometry(porticoW, 0.45, porticoD);
      const pRoof = new THREE.Mesh(pRoofGeo, this.matOfficeWhite);
      pRoof.position.set(wingX, porticoH + 0.6, porticoZ);
      group.add(pRoof);

      const pParapetGeo = new THREE.BoxGeometry(porticoW + 0.2, 0.7, porticoD + 0.2);
      const pParapet = new THREE.Mesh(pParapetGeo, this.matOfficeWhite);
      pParapet.position.set(wingX, porticoH + 0.6 + 0.45, porticoZ);
      group.add(pParapet);

      // Mini White Dome on Portico Roof
      const miniDomeRadius = 1.35;
      const miniDomeGeo = new THREE.SphereGeometry(miniDomeRadius, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.52);
      const miniDome = new THREE.Mesh(miniDomeGeo, this.matOfficeWhite);
      miniDome.position.set(wingX, porticoH + 1.35, porticoZ);
      group.add(miniDome);

      const miniSpire = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.12, 1.2, 8), this.matOfficeGold);
      miniSpire.position.set(wingX, porticoH + 1.35 + miniDomeRadius + 0.6, porticoZ);
      group.add(miniSpire);

      // Classical Support Columns (4 columns per portico)
      for (let cx of [-porticoW / 2 + 0.6, porticoW / 2 - 0.6]) {
        for (let cz of [porticoZ - porticoD / 2 + 0.6, porticoZ + porticoD / 2 - 0.6]) {
          const colGeo = new THREE.CylinderGeometry(0.28, 0.32, porticoH, 12);
          const col = new THREE.Mesh(colGeo, this.matOfficeWhite);
          col.position.set(wingX + cx, porticoH / 2 + 0.6, cz);
          group.add(col);

          // Column capital & base
          const capGeo = new THREE.BoxGeometry(0.8, 0.25, 0.8);
          const cap = new THREE.Mesh(capGeo, this.matOfficeWhite);
          cap.position.set(wingX + cx, porticoH + 0.45, cz);
          group.add(cap);

          const baseGeo = new THREE.BoxGeometry(0.8, 0.25, 0.8);
          const base = new THREE.Mesh(baseGeo, this.matOfficeWhite);
          base.position.set(wingX + cx, 0.75, cz);
          group.add(base);
        }
      }

      // Institutional Blue Signboard above Portico on Wing Facade
      const signGeo = new THREE.BoxGeometry(porticoW * 0.85, 1.15, 0.15);
      const sign = new THREE.Mesh(signGeo, this.matOfficeBlueDome);
      sign.position.set(wingX, porticoH + 2.2, wingD / 2 + 0.15);
      group.add(sign);

      const signFrameGeo = new THREE.BoxGeometry(porticoW * 0.88, 1.3, 0.08);
      const signFrame = new THREE.Mesh(signFrameGeo, this.matOfficeWhite);
      signFrame.position.set(wingX, porticoH + 2.2, wingD / 2 + 0.09);
      group.add(signFrame);

      // --- Front Landscaped Lawn Quadrant with Black-and-White Curbs ---
      const lawnW = wingW - 1.0;
      const lawnD = 6.0;
      const lawnZ = wingD / 2 + porticoD + lawnD / 2 + 0.5;

      const lawnGeo = new THREE.BoxGeometry(lawnW, 0.2, lawnD);
      const lawnMat = new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.85 });
      const lawn = new THREE.Mesh(lawnGeo, lawnMat);
      lawn.position.set(wingX, 0.1, lawnZ);
      group.add(lawn);

      // Black-and-White Striped Curb Border around Lawn
      const curbThick = 0.35;
      const curbH = 0.32;
      const curbSegments = 8;
      const segLen = (lawnW + curbThick * 2) / curbSegments;

      for (let s = 0; s < curbSegments; s++) {
        const segGeo = new THREE.BoxGeometry(segLen, curbH, curbThick);
        const segMat = s % 2 === 0 ? this.matCurbWhite : this.matCurbBlack;
        const curbSeg = new THREE.Mesh(segGeo, segMat);
        curbSeg.position.set(wingX - lawnW / 2 + (s + 0.5) * segLen, curbH / 2, lawnZ + lawnD / 2 + curbThick / 2);
        group.add(curbSeg);
      }
    }
  }

  // =========================================================================
  // 9. RESIDENTIAL BLOCK (Side Residence)
  // =========================================================================
  buildResidentialBlock(group, w, d, height, floors, config) {
    group.add(this.createPlinth(w, d));

    const bodyGeo = new THREE.BoxGeometry(w, height, d);
    const body = new THREE.Mesh(bodyGeo, this.matWallBeige);
    body.position.y = height / 2;
    group.add(body);

    // Soft warm terracotta accent band at mid-height
    const bandGeo = new THREE.BoxGeometry(w + 0.3, 0.55, d + 0.3);
    const band = new THREE.Mesh(bandGeo, new THREE.MeshStandardMaterial({
      color: 0xd99a68, roughness: 0.7, metalness: 0.04
    }));
    band.position.y = height * 0.5;
    group.add(band);

    const roof = this.createTerracottaHippedRoof(w, d, 2.6);
    roof.position.y = height;
    group.add(roof);

    this.addFloorDivisions(group, w, d, height, floors);
    this.addWindowArrays(group, w, d, height, floors);

    // Front balcony railings per floor
    const floorH = height / floors;
    for (let f = 1; f < floors; f++) {
      const railY = f * floorH;
      // Balcony slab
      const slabGeo = new THREE.BoxGeometry(w * 0.75, 0.22, 1.6);
      const slab = new THREE.Mesh(slabGeo, this.matCSTexture);
      slab.position.set(0, railY, d / 2 + 0.8);
      group.add(slab);
      // Railing top bar
      const railGeo = new THREE.BoxGeometry(w * 0.75, 0.08, 0.07);
      const rail = new THREE.Mesh(railGeo, this.matCSRailing);
      rail.position.set(0, railY + 1.0, d / 2 + 1.55);
      group.add(rail);
      // Railing kick plate
      const kickGeo = new THREE.BoxGeometry(w * 0.75, 0.2, 0.08);
      const kick = new THREE.Mesh(kickGeo, this.matCSTexture);
      kick.position.set(0, railY + 0.12, d / 2 + 1.55);
      group.add(kick);
    }

    this.addEntrancePortico(group, w, d, height);

    // Rooftop water tank
    const tankGeo = new THREE.CylinderGeometry(0.8, 0.9, 1.4, 14);
    const tank = new THREE.Mesh(tankGeo, this.matMetal);
    tank.position.set(w * 0.25, height + 0.7, 0);
    group.add(tank);
    const tankCap = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.12, 14), this.matFrame);
    tankCap.position.set(w * 0.25, height + 1.46, 0);
    group.add(tankCap);
  }

  // =========================================================================
  // 10. PUC BUILDING (Pre-University College Stepped Laboratories Block)
  // =========================================================================
  buildPUCBlock(group, w, d, height, floors, config) {
    group.add(this.createPlinth(w, d));

    // Central Main Block
    const centerW = w * 0.55;
    const centerBodyGeo = new THREE.BoxGeometry(centerW, height, d);
    const centerBody = new THREE.Mesh(centerBodyGeo, this.matWall);
    centerBody.position.set(0, height / 2, 0);
    group.add(centerBody);

    const centerRoof = this.createTerracottaHippedRoof(centerW, d, 2.4);
    centerRoof.position.set(0, height, 0);
    group.add(centerRoof);

    // West Annex (Science Labs)
    const annexW = (w - centerW) / 2;
    const annexH = height * 0.75;
    const westAnnexGeo = new THREE.BoxGeometry(annexW, annexH, d * 0.85);
    const westAnnex = new THREE.Mesh(westAnnexGeo, this.matWallWarm);
    westAnnex.position.set(-centerW / 2 - annexW / 2, annexH / 2, 0);
    group.add(westAnnex);

    const westAnnexRoof = this.createTerracottaHippedRoof(annexW, d * 0.85, 2.0);
    westAnnexRoof.position.set(-centerW / 2 - annexW / 2, annexH, 0);
    group.add(westAnnexRoof);

    // East Annex (Commerce Wing & Labs)
    const eastAnnex = westAnnex.clone();
    eastAnnex.position.x = centerW / 2 + annexW / 2;
    group.add(eastAnnex);

    const eastAnnexRoof = westAnnexRoof.clone();
    eastAnnexRoof.position.x = centerW / 2 + annexW / 2;
    group.add(eastAnnexRoof);

    this.addFloorDivisions(centerBody, centerW, d, height, floors);
    this.addWindowArrays(centerBody, centerW, d, height, floors);
    this.addEntrancePortico(group, centerW, d, height);
  }

  buildSteamhBlock(group, w, d, height, floors, config) {
    this.buildPUCBlock(group, w, d, height, floors, config);
  }

  // =========================================================================
  // 11. SPORTS PAVILION (Pavellian facing Ground)
  // Perfectly centered around (0, 0, 0) so rotationY = Math.PI has zero pivot displacement
  // =========================================================================
  buildSportsPavilion(group, w, d, height, config) {
    const totalW = w || 38;
    const totalD = d || 14;
    const totalH = height || 8.5;

    // Plinth centered at (0, 0.2, 0)
    group.add(this.createPlinth(totalW, totalD, 0.4));

    // Rear Administration & Facilities Block (South when rotated by 180 degrees)
    // Local Z spans from -totalD/2 (-7) to -totalD/2 + 3.8 (-3.2)
    const rearD = 3.8;
    const rearH = totalH * 0.72; // ~6.1m
    const rearZ = -totalD / 2 + rearD / 2; // -5.1

    const rearBody = new THREE.Mesh(new THREE.BoxGeometry(totalW, rearH, rearD), this.matWallWarm);
    rearBody.position.set(0, rearH / 2 + 0.4, rearZ);
    group.add(rearBody);

    // Rear Entrance Doors (Facing Parking / South when rotated)
    for (let dx of [-totalW / 4, totalW / 4]) {
      const door = new THREE.Mesh(new THREE.BoxGeometry(2.4, 3.2, 0.15), this.matFrame);
      door.position.set(dx, 1.6 + 0.4, -totalD / 2 - 0.08);
      group.add(door);
    }

    // PE Department Signboard on Rear Facade
    const signGeo = new THREE.BoxGeometry(16, 1.1, 0.15);
    const sign = new THREE.Mesh(signGeo, this.matCSSignboard);
    sign.position.set(0, rearH - 0.8, -totalD / 2 - 0.1);
    group.add(sign);

    // Spectator Grandstand Stepped Bleachers (Facing Ground / North when rotated)
    // Local Z spans from -totalD/2 + rearD (-3.2) to +totalD/2 (+7.0), depth = 10.2m
    const bleacherD = totalD - rearD; // 10.2m
    const stepsCount = 7;
    const stepDepth = bleacherD / stepsCount; // ~1.45m
    const stepRise = (rearH * 0.75) / stepsCount; // ~0.65m per step

    for (let s = 0; s < stepsCount; s++) {
      const stepH = (s + 1) * stepRise;
      const stepZ = totalD / 2 - s * stepDepth - stepDepth / 2;
      const stepMesh = new THREE.Mesh(new THREE.BoxGeometry(totalW - 0.4, stepH, stepDepth), this.matConcrete);
      stepMesh.position.set(0, stepH / 2 + 0.4, stepZ);
      group.add(stepMesh);

      // Stadium Seating Bench Surfaces (Tartan Red / Green)
      const benchMat = s % 2 === 0 ? this.matRoofTerracotta : this.matCSRedRailing;
      const bench = new THREE.Mesh(new THREE.BoxGeometry(totalW - 2.0, 0.08, stepDepth * 0.65), benchMat);
      bench.position.set(0, stepH + 0.44, stepZ);
      group.add(bench);
    }

    // Cantilevered Red Terracotta Canopy Roof Over Grandstand
    const canopyW = totalW + 2.4;
    const canopyD = totalD + 1.2;
    const canopyGeo = new THREE.BoxGeometry(canopyW, 0.35, canopyD);
    const canopy = new THREE.Mesh(canopyGeo, this.matRoofTerracotta);
    canopy.position.set(0, totalH + 0.8, 0);
    canopy.rotation.x = 0.05; // Sloped gently towards the field
    group.add(canopy);

    // Canopy Structural Trusses & Support Columns
    for (let px of [-totalW / 2 + 1.2, -totalW / 6, totalW / 6, totalW / 2 - 1.2]) {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, totalH + 0.6, 12), this.matMetal);
      col.position.set(px, (totalH + 0.6) / 2 + 0.4, rearZ);
      group.add(col);
    }

    // Side Safety Railings along Grandstand Edges
    for (let side of [-1, 1]) {
      const railX = side * (totalW / 2 - 0.3);
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.1, bleacherD), this.matCSRailing);
      rail.position.set(railX, rearH * 0.45 + 0.4, totalD / 2 - bleacherD / 2);
      group.add(rail);
    }

    // Elevated Commentary & VIP Box in Upper Center
    const boothW = 7.0;
    const boothD = 3.2;
    const boothH = 2.6;
    const boothZ = rearZ + rearD / 2 + boothD / 2;
    const booth = new THREE.Mesh(new THREE.BoxGeometry(boothW, boothH, boothD), this.matOfficeWhite);
    booth.position.set(0, rearH * 0.75 + boothH / 2 + 0.4, boothZ);
    group.add(booth);

    // Commentary Glass Windows Facing the Field
    const boothGlass = new THREE.Mesh(new THREE.BoxGeometry(boothW - 0.6, boothH * 0.6, 0.1), this.matGlassBlue);
    boothGlass.position.set(0, rearH * 0.75 + boothH * 0.6 + 0.4, boothZ + boothD / 2 + 0.06);
    group.add(boothGlass);
  }

  // =========================================================================
  // 12. CENTRAL SPORTS GROUND
  // =========================================================================
  buildSportsField(group, w, d, config) {
    // 1. Foundation Base Slab
    const baseGeo = new THREE.BoxGeometry(w + 1.2, 0.04, d + 1.2);
    const base = new THREE.Mesh(baseGeo, this.matConcrete);
    base.position.y = 0.02;
    group.add(base);

    // 2. Terracotta Athletic Running Track (Signature 400m Olympic-Style Running Track from Physical Model)
    // Runs around the entire outer perimeter of the sports ground
    const trackWidth = 6.2; // Width of running track on all sides
    const trackH = 0.05;
    const trackGeo = new THREE.BoxGeometry(w, trackH, d);
    const trackMesh = new THREE.Mesh(trackGeo, this.matTrackClay);
    trackMesh.position.y = trackH / 2 + 0.01;
    trackMesh.name = 'sports_field_track';
    group.add(trackMesh);

    // 3. Inner Natural Sports Ground Green Turf (Enclosed by running track)
    const pitchW = w - trackWidth * 2; // ~63.6m
    const pitchD = d - trackWidth * 2; // ~41.6m
    const turfGeo = new THREE.BoxGeometry(pitchW, 0.065, pitchD);
    const turfMat = new THREE.MeshStandardMaterial({
      color: 0x16a34a, // Lush manicured athletic turf
      roughness: 0.88,
      metalness: 0.05
    });
    const turf = new THREE.Mesh(turfGeo, turfMat);
    turf.position.y = 0.0325 + 0.01;
    turf.name = 'sports_field_turf';
    group.add(turf);

    // Inner Green Pitch Shaded Playing Arena
    const innerW = pitchW - 4.0;
    const innerD = pitchD - 4.0;
    const innerGeo = new THREE.BoxGeometry(innerW, 0.07, innerD);
    const innerPitch = new THREE.Mesh(innerGeo, new THREE.MeshStandardMaterial({
      color: 0x22c55e,
      roughness: 0.84,
      metalness: 0.05
    }));
    innerPitch.position.y = 0.035 + 0.01;
    group.add(innerPitch);

    // 4. Concentric White Lane Markings on Running Track (4 lanes spaced 1.35m apart)
    for (let lane = 0; lane < 4; lane++) {
      const laneInset = lane * 1.35 + 0.5;
      const lw = w - laneInset * 2;
      const ld = d - laneInset * 2;
      const lineShape = new THREE.Shape();
      lineShape.moveTo(-lw / 2, -ld / 2);
      lineShape.lineTo(lw / 2, -ld / 2);
      lineShape.lineTo(lw / 2, ld / 2);
      lineShape.lineTo(-lw / 2, ld / 2);
      lineShape.closePath();

      const linePoints = lineShape.getPoints();
      const lineGeo = new THREE.BufferGeometry().setFromPoints(linePoints);
      const line = new THREE.Line(lineGeo, this.matTrackLine);
      line.rotation.x = Math.PI / 2;
      line.position.y = trackH + 0.012;
      group.add(line);
    }

    // White Track Starting & Sprint Marks (Near South Grandstand)
    for (let s = -3; s <= 3; s++) {
      const mark = new THREE.Mesh(new THREE.BoxGeometry(trackWidth, 0.01, 0.15), this.matTrackLine);
      mark.position.set(0, trackH + 0.015, d / 2 - trackWidth / 2 + s * 0.4);
      group.add(mark);
    }

    // 5. White Athletic Field Boundary Lines
    const fieldLineGeo = new THREE.PlaneGeometry(innerW - 1.0, innerD - 1.0);
    const fieldLine = new THREE.LineSegments(
      new THREE.EdgesGeometry(fieldLineGeo),
      new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9 })
    );
    fieldLine.rotation.x = -Math.PI / 2;
    fieldLine.position.y = 0.075;
    group.add(fieldLine);

    // Center Circle (Radius 6.5m)
    const centerCircleGeo = new THREE.RingGeometry(6.4, 6.55, 32);
    const centerCircle = new THREE.Mesh(centerCircleGeo, new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide }));
    centerCircle.rotation.x = -Math.PI / 2;
    centerCircle.position.y = 0.075;
    group.add(centerCircle);

    // Center Spot
    const centerSpot = new THREE.Mesh(new THREE.CircleGeometry(0.35, 16), new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide }));
    centerSpot.rotation.x = -Math.PI / 2;
    centerSpot.position.y = 0.075;
    group.add(centerSpot);

    // 6. Cricket Pitch in Center
    const pitchGeo = new THREE.BoxGeometry(3.8, 0.08, 20.12); // Standard 22 yards scale
    const pitchMat = new THREE.MeshStandardMaterial({
      color: 0xd6c29b,
      roughness: 0.95
    });
    const pitch = new THREE.Mesh(pitchGeo, pitchMat);
    pitch.position.y = 0.075;
    group.add(pitch);

    // Bowling & Popping Crease Lines & Wooden Wickets at both ends
    for (let end of [-1, 1]) {
      const creaseLine = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.01, 0.12), new THREE.MeshBasicMaterial({ color: 0xffffff }));
      creaseLine.position.set(0, 0.082, end * 8.8);
      group.add(creaseLine);

      // 3 Wooden Wicket Stumps
      for (let st of [-0.22, 0, 0.22]) {
        const stump = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.72, 8), this.matDoorWood);
        stump.position.set(st, 0.08 + 0.36, end * 9.2);
        group.add(stump);
      }
      // Bail
      const bail = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.02, 0.02), this.matDoorWood);
      bail.position.set(0, 0.08 + 0.73, end * 9.2);
      group.add(bail);
    }

    // 7. Soccer Goalposts on North and South ends
    for (let side of [-1, 1]) {
      const goalPostH = 3.2;
      const goalPostW = 7.32;
      const postMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3 });

      const crossbar = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, goalPostW, 8), postMat);
      crossbar.rotation.z = Math.PI / 2;
      crossbar.position.set(0, goalPostH, side * (innerD / 2 - 1.5));
      group.add(crossbar);

      const postL = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, goalPostH, 8), postMat);
      postL.position.set(-goalPostW / 2, goalPostH / 2, side * (innerD / 2 - 1.5));
      group.add(postL);

      const postR = postL.clone();
      postR.position.x = goalPostW / 2;
      group.add(postR);
    }

    // 8. Low White Spectator Perimeter Railing & Benches along the track
    for (let side of [-1, 1]) {
      // East & West side spectator benches facing the track
      for (let bz of [-14, 0, 14]) {
        const benchX = side * (w / 2 - 0.9);
        const benchMesh = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.45, 2.8), this.matBenchWood);
        benchMesh.position.set(benchX, 0.28, bz);
        group.add(benchMesh);
      }
    }

    // 9. 4 Tall Corner Stadium Floodlight Masts
    for (let cx of [-w / 2 - 3, w / 2 + 3]) {
      for (let cz of [-d / 2 - 3, d / 2 + 3]) {
        const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.45, 18, 8), this.matMetal);
        mast.position.set(cx, 9, cz);
        group.add(mast);

        const bankGeo = new THREE.BoxGeometry(3.2, 1.4, 0.4);
        const bank = new THREE.Mesh(bankGeo, this.matFrame);
        bank.position.set(cx, 18, cz);
        bank.lookAt(0, 5, 0);
        group.add(bank);

        // Floodlight Glowing Emissive Faces
        const glowFace = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 1.1), new THREE.MeshStandardMaterial({
          color: 0xffffff,
          emissive: 0xffffff,
          emissiveIntensity: 0.8
        }));
        glowFace.position.set(0, 0, 0.21);
        bank.add(glowFace);
      }
    }
  }

  // =========================================================================
  // 13. MAIN ENTRANCE GATE & PARKING PLAZA (N. Shetty Polytechnic Road)
  // =========================================================================
  buildMainEntrancePlaza(group, w, d, height, config) {
    // Paved Parking Plaza Forecourt (calibrated to 0.05m height, top surface at y = 0.050m)
    const parkingGeo = new THREE.BoxGeometry(w, 0.05, d);
    const parking = new THREE.Mesh(parkingGeo, this.matAsphalt);
    parking.position.set(0, 0.025, 0);
    group.add(parking);

    // Highly stable architectural marking materials (PBR standard, physically raised above asphalt)
    const whiteMarkingMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.5,
      metalness: 0.05
    });
    const yellowMarkingMat = new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      roughness: 0.5,
      metalness: 0.05
    });

    const markH = 0.015;
    const markY = 0.05 + markH / 2; // y = 0.0575, top at 0.065m (clean 15mm clearance above asphalt)

    // 1. Yellow Driveway Perimeter Lines flanking the central entrance corridor
    for (let side of [-2.9, 2.9]) {
      const driveLine = new THREE.Mesh(new THREE.BoxGeometry(0.18, markH, d - 4), yellowMarkingMat);
      driveLine.position.set(side, markY, 0);
      group.add(driveLine);
    }

    // 2. East Parking Bays (Four-Wheeler / Faculty & Visitor Car Slots)
    const eastSlots = [4.5, 9.0, 13.5, 18.0, 22.5];
    eastSlots.forEach(p => {
      // White divider stripe
      const bayLine = new THREE.Mesh(new THREE.BoxGeometry(0.20, markH, 5.5), whiteMarkingMat);
      bayLine.position.set(p, markY, 0);
      group.add(bayLine);
    });
    // East rear stop line
    const eastStopLine = new THREE.Mesh(new THREE.BoxGeometry(20, markH, 0.20), whiteMarkingMat);
    eastStopLine.position.set(13.5, markY, -2.75);
    group.add(eastStopLine);

    // Concrete wheel-stop blocks for each bay
    for (let p = 4.5; p <= 18.0; p += 4.5) {
      const stopBlock = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.08, 0.22), this.matConcrete);
      stopBlock.position.set(p + 2.25, 0.05 + 0.04, -2.6);
      group.add(stopBlock);
    }

    // 3. West Parking Area: Covered Two-Wheeler / Bike Shed & Car Bays (as seen in Miniature Model)
    const westSlots = [-22.5, -18.0, -13.5, -9.0, -4.5];
    westSlots.forEach(p => {
      const bayLine = new THREE.Mesh(new THREE.BoxGeometry(0.20, markH, 5.5), whiteMarkingMat);
      bayLine.position.set(p, markY, 0);
      group.add(bayLine);
    });
    const westStopLine = new THREE.Mesh(new THREE.BoxGeometry(20, markH, 0.20), whiteMarkingMat);
    westStopLine.position.set(-13.5, markY, -2.75);
    group.add(westStopLine);

    for (let p = -22.5; p <= -9.0; p += 4.5) {
      const stopBlock = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.08, 0.22), this.matConcrete);
      stopBlock.position.set(p + 2.25, 0.05 + 0.04, -2.6);
      group.add(stopBlock);
    }

    // Two-Wheeler Covered Parking Shed (Silver arched roof on steel posts, west side of parking)
    const shedW = 14;
    const shedD = 5.2;
    const shedH = 3.2;
    const shedX = -15.5;
    const shedZ = 7.0; // Near front boundary on west

    // Steel support posts
    const postMat = this.matFrame;
    for (let px of [-shedW / 2 + 0.5, 0, shedW / 2 - 0.5]) {
      for (let pz of [-shedD / 2 + 0.4, shedD / 2 - 0.4]) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, shedH, 8), postMat);
        post.position.set(shedX + px, 0.05 + shedH / 2, shedZ + pz);
        group.add(post);
      }
    }

    // Arched Canopy Roof (#F53636)
    const roofCurveGeo = new THREE.CylinderGeometry(shedD / 2 + 0.2, shedD / 2 + 0.2, shedW + 0.6, 16, 1, false, 0, Math.PI);
    const roofMat = new THREE.MeshStandardMaterial({
      color: 0xf53636,
      emissive: 0x450a0a,
      emissiveIntensity: 0.18,
      metalness: 0.1,
      roughness: 0.55,
      side: THREE.DoubleSide
    });
    const canopy = new THREE.Mesh(roofCurveGeo, roofMat);
    canopy.rotation.z = Math.PI / 2;
    canopy.position.set(shedX, 0.05 + shedH, shedZ);
    group.add(canopy);

    // Bike parking demarcations under shed
    for (let bx = -shedW / 2 + 1.2; bx <= shedW / 2 - 1.2; bx += 1.4) {
      const bikeLine = new THREE.Mesh(new THREE.BoxGeometry(0.10, markH, 2.4), whiteMarkingMat);
      bikeLine.position.set(shedX + bx, markY, shedZ);
      group.add(bikeLine);
    }
  }

  // =========================================================================
  // 14. NORTHEAST COMPLEX (Polytechnic North Workshop & Labs Complex)
  // Stepped L-shaped multi-wing workshop with high machine bays and courtyard
  // =========================================================================
  buildNortheastComplex(group, w, d, height, floors, config) {
    const northWingW = w;
    const northWingD = d * 0.45;
    const eastWingW = w * 0.38;
    const eastWingD = d - northWingD;

    group.add(this.createPlinth(w, d));

    // North Main Workshop Wing (running along northeast campus perimeter)
    const nBodyGeo = new THREE.BoxGeometry(northWingW, height, northWingD);
    const nBody = new THREE.Mesh(nBodyGeo, this.matWall);
    nBody.position.set(0, height / 2, -d / 2 + northWingD / 2);
    group.add(nBody);

    const nRoof = this.createTerracottaHippedRoof(northWingW, northWingD, 2.4);
    nRoof.position.set(0, height, -d / 2 + northWingD / 2);
    group.add(nRoof);

    // East Wing along Snehatthi Marg (Foundry & Heavy Machinery Bay)
    const eBodyGeo = new THREE.BoxGeometry(eastWingW, height * 0.9, eastWingD);
    const eBody = new THREE.Mesh(eBodyGeo, this.matWallWarm);
    eBody.position.set(w / 2 - eastWingW / 2, (height * 0.9) / 2, northWingD / 2);
    group.add(eBody);

    const eRoof = this.createTerracottaHippedRoof(eastWingW, eastWingD, 2.2);
    eRoof.position.set(w / 2 - eastWingW / 2, height * 0.9, northWingD / 2);
    group.add(eRoof);

    // Interior Landscaped Workshop Courtyard Lawn
    const courtW = w - eastWingW - 1;
    const courtD = eastWingD - 1;
    const courtLawn = new THREE.Mesh(new THREE.BoxGeometry(courtW, 0.12, courtD), new THREE.MeshStandardMaterial({
      color: 0x388e3c,
      roughness: 0.9
    }));
    courtLawn.position.set(-eastWingW / 2, 0.06, northWingD / 2);
    group.add(courtLawn);

    // Workshop Bay Industrial Rolling Shutter Doors
    for (let dx of [-w / 4, 0]) {
      const bayDoor = new THREE.Mesh(new THREE.BoxGeometry(4.2, 4.0, 0.15), this.matMetal);
      bayDoor.position.set(dx, 2.0, -d / 2 + northWingD / 2 + northWingD / 2 + 0.08);
      group.add(bayDoor);
    }

    this.addFloorDivisions(nBody, northWingW, northWingD, height, floors);
    this.addWindowArrays(nBody, northWingW, northWingD, height, floors);
    this.addWindowArrays(eBody, eastWingW, eastWingD, height * 0.9, floors);
    this.addEntrancePortico(group, northWingW * 0.5, northWingD, height);
  }

  // =========================================================================
  // 15. BOGALE (Southeast Corner Building)
  // =========================================================================
  buildBogaleBlock(group, w, d, height, floors, config) {
    group.add(this.createPlinth(w, d));

    const bodyGeo = new THREE.BoxGeometry(w, height, d);
    const body = new THREE.Mesh(bodyGeo, this.matWall);
    body.position.y = height / 2;
    group.add(body);

    // Contrasting warm lower band (first ~25% of height)
    const lowerBandGeo = new THREE.BoxGeometry(w + 0.2, height * 0.26, d + 0.2);
    const lowerBand = new THREE.Mesh(lowerBandGeo, this.matWallWarm);
    lowerBand.position.y = height * 0.13;
    group.add(lowerBand);

    // Horizontal facade accent stripe between lower and upper zone
    const accentGeo = new THREE.BoxGeometry(w + 0.45, 0.35, d + 0.45);
    const accent = new THREE.Mesh(accentGeo, this.matFrame);
    accent.position.y = height * 0.26 + 0.18;
    group.add(accent);

    const roof = this.createTerracottaHippedRoof(w, d, 2.2);
    roof.position.y = height;
    group.add(roof);

    this.addFloorDivisions(group, w, d, height, floors);
    this.addWindowArrays(group, w, d, height, floors);
    this.addEntrancePortico(group, w, d, height);

    // Rooftop solar panel array (visible from overview)
    const panelW = w * 0.35;
    const panelD = d * 0.3;
    const panelGeo = new THREE.BoxGeometry(panelW, 0.08, panelD);
    const panelMat = new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.3, metalness: 0.6 });
    const panel = new THREE.Mesh(panelGeo, panelMat);
    panel.rotation.x = -0.25; // Tilted toward south sun
    panel.position.set(-w * 0.15, height + 0.35, 0);
    group.add(panel);
    // Panel grid lines
    const pGridGeo = new THREE.EdgesGeometry(panelGeo);
    const pGrid = new THREE.LineSegments(pGridGeo, new THREE.LineBasicMaterial({ color: 0x60a5fa }));
    pGrid.rotation.x = -0.25;
    pGrid.position.set(-w * 0.15, height + 0.36, 0);
    group.add(pGrid);
  }

  // =========================================================================
  // 16. SIMPLE PAVILION (Southwest Pavilion)
  // =========================================================================
  buildSimplePavilion(group, w, d, height, config) {
    group.add(this.createPlinth(w, d));

    const bodyGeo = new THREE.BoxGeometry(w, height, d);
    const body = new THREE.Mesh(bodyGeo, this.matWallWarm);
    body.position.y = height / 2;
    group.add(body);

    const roofGeo = new THREE.BoxGeometry(w + 0.6, 0.4, d + 0.6);
    const roof = new THREE.Mesh(roofGeo, this.matRoofWhite);
    roof.position.y = height + 0.2;
    group.add(roof);
  }

  // =========================================================================
  // 17. CHEMISTRY LAB (Dedicated Science & Research Laboratories)
  // =========================================================================
  buildChemistryLab(group, w, d, height, floors, config) {
    group.add(this.createPlinth(w, d, 0.6));

    const bodyGeo = new THREE.BoxGeometry(w, height, d);
    const body = new THREE.Mesh(bodyGeo, this.matWall);
    body.position.y = height / 2;
    group.add(body);

    const roof = this.createTerracottaHippedRoof(w, d, 2.4);
    roof.position.y = height;
    group.add(roof);

    // Raised Central Roof Ventilation Monitor / Skylight Lantern
    const monitorW = w * 0.45;
    const monitorD = d * 0.35;
    const monitorH = 1.4;
    const monitorGeo = new THREE.BoxGeometry(monitorW, monitorH, monitorD);
    const monitor = new THREE.Mesh(monitorGeo, this.matWallWarm);
    monitor.position.set(0, height + 1.8, 0);
    group.add(monitor);

    const monitorRoof = this.createTerracottaHippedRoof(monitorW, monitorD, 1.0, 0.3);
    monitorRoof.position.set(0, height + 1.8 + monitorH / 2, 0);
    group.add(monitorRoof);

    // 4 Stainless Steel Fume Exhaust Stacks on Roof
    for (let ex of [-monitorW / 2 + 1.2, monitorW / 2 - 1.2]) {
      for (let ez of [-monitorD / 2 + 1.0, monitorD / 2 - 1.0]) {
        const stackGeo = new THREE.CylinderGeometry(0.2, 0.25, 2.2, 10);
        const stack = new THREE.Mesh(stackGeo, this.matMetal);
        stack.position.set(ex, height + 2.2, ez);
        group.add(stack);
      }
    }

    this.addFloorDivisions(group, w, d, height, floors);

    // Horizontal Laboratory Ribbon Windows
    const floorH = height / floors;
    for (let f = 0; f < floors; f++) {
      const yPos = f * floorH + floorH * 0.55;
      for (let zSide of [d / 2 + 0.08, -d / 2 - 0.08]) {
        const ribbonGeo = new THREE.BoxGeometry(w * 0.88, 1.5, 0.12);
        const ribbon = new THREE.Mesh(ribbonGeo, this.matGlassBlue);
        ribbon.position.set(0, yPos, zSide);
        group.add(ribbon);

        const frameGeo = new THREE.BoxGeometry(w * 0.9, 1.7, 0.08);
        const frame = new THREE.Mesh(frameGeo, this.matFrame);
        frame.position.set(0, yPos, zSide * 0.98);
        group.add(frame);
      }
    }

    // Front Entrance Portico with Signboard
    const porticoW = 9.0;
    const porticoD = 3.6;
    const porticoH = 3.6;
    const porticoZ = d / 2 + porticoD / 2;

    const pRoof = new THREE.Mesh(new THREE.BoxGeometry(porticoW, 0.35, porticoD), this.matRoofTerracotta);
    pRoof.position.set(0, porticoH, porticoZ);
    group.add(pRoof);

    for (let px of [-porticoW / 2 + 0.6, porticoW / 2 - 0.6]) {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, porticoH, 12), this.matWallWarm);
      col.position.set(px, porticoH / 2, porticoZ + porticoD / 2 - 0.5);
      group.add(col);
    }

    const signTexture = this.createSignboardTexture('CHEMISTRY LAB', 'DEPARTMENT OF CHEMICAL SCIENCES');
    if (signTexture) {
      const signMat = new THREE.MeshStandardMaterial({ map: signTexture, roughness: 0.35 });
      const sign = new THREE.Mesh(new THREE.BoxGeometry(porticoW * 0.85, 1.2, 0.15), signMat);
      sign.position.set(0, porticoH + 0.8, d / 2 + 0.15);
      group.add(sign);
    }
  }

  // =========================================================================
  // 18. GUEST HOUSE (4-Storey Faculty & VIP Hospitality Residence)
  // =========================================================================
  buildGuestHouse(group, w, d, height, floors, config) {
    group.add(this.createPlinth(w, d, 0.6));

    const bodyGeo = new THREE.BoxGeometry(w, height, d);
    const body = new THREE.Mesh(bodyGeo, this.matWallBeige);
    body.position.y = height / 2;
    group.add(body);

    const roof = this.createTerracottaHippedRoof(w, d, 2.6);
    roof.position.y = height;
    group.add(roof);

    const floorH = height / floors;
    for (let f = 0; f < floors; f++) {
      const yPos = f * floorH + 0.15;

      const slabGeo = new THREE.BoxGeometry(w * 0.85, 0.25, 1.6);
      const slab = new THREE.Mesh(slabGeo, this.matWall);
      slab.position.set(0, yPos, d / 2 + 0.8);
      group.add(slab);

      const railGeo = new THREE.BoxGeometry(w * 0.85, 0.95, 0.08);
      const rail = new THREE.Mesh(railGeo, this.matFrame);
      rail.position.set(0, yPos + 0.55, d / 2 + 1.55);
      group.add(rail);

      const doorCount = 4;
      const doorSpacing = (w * 0.75) / doorCount;
      for (let i = 0; i < doorCount; i++) {
        const dx = -((doorCount - 1) * doorSpacing) / 2 + i * doorSpacing;
        const winGeo = new THREE.BoxGeometry(1.8, 2.2, 0.1);
        const win = new THREE.Mesh(winGeo, this.matGlassBlue);
        win.position.set(dx, yPos + 1.2, d / 2 + 0.06);
        group.add(win);
      }
    }

    this.addWindowArrays(group, w, d, height, floors);

    const porticoW = 7.5;
    const porticoD = 3.6;
    const porticoH = 3.8;
    const pRoof = new THREE.Mesh(new THREE.BoxGeometry(porticoW, 0.35, porticoD), this.matRoofTerracotta);
    pRoof.position.set(0, porticoH, d / 2 + 1.6 + porticoD / 2);
    group.add(pRoof);

    for (let px of [-porticoW / 2 + 0.5, porticoW / 2 - 0.5]) {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, porticoH, 12), this.matWallWarm);
      col.position.set(px, porticoH / 2, d / 2 + 1.6 + porticoD - 0.5);
      group.add(col);
    }

    const signTexture = this.createSignboardTexture('SGBIT GUEST HOUSE', 'FACULTY & VIP EXECUTIVE SUITES');
    if (signTexture) {
      const signMat = new THREE.MeshStandardMaterial({ map: signTexture, roughness: 0.35 });
      const sign = new THREE.Mesh(new THREE.BoxGeometry(porticoW * 0.85, 1.2, 0.15), signMat);
      sign.position.set(0, porticoH + 0.8, d / 2 + 1.6 + 0.1);
      group.add(sign);
    }
  }

  // =========================================================================
  // 19. LIBRARY (3-Storey Central Knowledge & Digital Repository)
  // =========================================================================
  buildLibrary(group, w, d, height, floors, config) {
    group.add(this.createPlinth(w, d, 0.6));

    const bodyGeo = new THREE.BoxGeometry(w, height, d);
    const body = new THREE.Mesh(bodyGeo, this.matWall);
    body.position.y = height / 2;
    group.add(body);

    const roof = this.createTerracottaHippedRoof(w, d, 2.6);
    roof.position.y = height;
    group.add(roof);

    const cupolaW = w * 0.3;
    const cupolaD = d * 0.3;
    const cupolaH = 1.6;
    const cupola = new THREE.Mesh(new THREE.BoxGeometry(cupolaW, cupolaH, cupolaD), this.matGlassBlue);
    cupola.position.set(0, height + 2.0, 0);
    group.add(cupola);

    const cupolaRoof = this.createTerracottaHippedRoof(cupolaW, cupolaD, 1.2, 0.3);
    cupolaRoof.position.set(0, height + 2.0 + cupolaH / 2, 0);
    group.add(cupolaRoof);

    this.addFloorDivisions(group, w, d, height, floors);
    this.addWindowArrays(group, w, d, height, floors);

    // Grand Entrance Portico facing East (towards central promenade)
    const porticoW = 12.0;
    const porticoD = 4.2;
    const porticoH = 4.8;
    const porticoX = w / 2 + porticoD / 2;

    const pRoof = new THREE.Mesh(new THREE.BoxGeometry(porticoD, 0.4, porticoW), this.matRoofTerracotta);
    pRoof.position.set(porticoX, porticoH, 0);
    group.add(pRoof);

    for (let pz of [-porticoW / 2 + 1.0, -porticoW / 6, porticoW / 6, porticoW / 2 - 1.0]) {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, porticoH, 16), this.matWallWarm);
      col.position.set(porticoX + porticoD / 2 - 0.6, porticoH / 2, pz);
      group.add(col);
    }

    const stepsCount = 5;
    for (let s = 0; s < stepsCount; s++) {
      const stepW = porticoW + (stepsCount - s) * 0.4;
      const stepGeo = new THREE.BoxGeometry(0.5, 0.18, stepW);
      const step = new THREE.Mesh(stepGeo, this.matConcrete);
      step.position.set(porticoX + porticoD / 2 + s * 0.4, (stepsCount - s) * 0.12, 0);
      group.add(step);
    }

    const signTexture = this.createSignboardTexture('CENTRAL LIBRARY', 'DIGITAL KNOWLEDGE & RESEARCH REPOSITORY');
    if (signTexture) {
      const signMat = new THREE.MeshStandardMaterial({ map: signTexture, roughness: 0.35 });
      const sign = new THREE.Mesh(new THREE.BoxGeometry(0.15, 1.3, porticoW * 0.8), signMat);
      sign.rotation.y = -Math.PI / 2;
      sign.position.set(w / 2 + 0.15, porticoH + 1.2, 0);
      group.add(sign);
    }
  }

  // =========================================================================
  // 20. AUDITORIUM (Campus Conference & Cultural Hall)
  // =========================================================================
  buildAuditorium(group, w, d, height, floors, config) {
    group.add(this.createPlinth(w, d, 0.6));

    const bodyGeo = new THREE.BoxGeometry(w, height, d);
    const body = new THREE.Mesh(bodyGeo, this.matWallWarm);
    body.position.y = height / 2;
    group.add(body);

    const roof = this.createTerracottaHippedRoof(w, d, 2.4);
    roof.position.y = height;
    group.add(roof);

    const porticoW = 9.0;
    const porticoD = 3.6;
    const porticoH = 4.0;
    const porticoZ = d / 2 + porticoD / 2;

    const pRoof = new THREE.Mesh(new THREE.BoxGeometry(porticoW, 0.35, porticoD), this.matRoofTerracotta);
    pRoof.position.set(0, porticoH, porticoZ);
    group.add(pRoof);

    for (let px of [-porticoW / 2 + 0.6, porticoW / 2 - 0.6]) {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.3, porticoH, 12), this.matWall);
      col.position.set(px, porticoH / 2, porticoZ + porticoD / 2 - 0.5);
      group.add(col);
    }

    const door = new THREE.Mesh(new THREE.BoxGeometry(3.6, 2.8, 0.15), this.matDoorWood || this.matFrame);
    door.position.set(0, 1.4, d / 2 + 0.08);
    group.add(door);

    const signTexture = this.createSignboardTexture('CAMPUS AUDITORIUM', 'CONVOCATION & CULTURAL ARENA');
    if (signTexture) {
      const signMat = new THREE.MeshStandardMaterial({ map: signTexture, roughness: 0.35 });
      const sign = new THREE.Mesh(new THREE.BoxGeometry(porticoW * 0.85, 1.2, 0.15), signMat);
      sign.position.set(0, porticoH + 0.9, d / 2 + 0.15);
      group.add(sign);
    }

    this.addWindowArrays(group, w, d, height, floors);
  }

  // =========================================================================
  // 21. R. N. SHETTY BLOCK (3-Storey Polytechnic & Academic Wing)
  // =========================================================================
  buildRMShettyBlock(group, w, d, height, floors, config) {
    group.add(this.createPlinth(w, d, 0.6));

    const bodyGeo = new THREE.BoxGeometry(w, height, d);
    const body = new THREE.Mesh(bodyGeo, this.matWall);
    body.position.y = height / 2;
    group.add(body);

    const roof = this.createTerracottaHippedRoof(w, d, 2.4);
    roof.position.y = height;
    group.add(roof);

    this.addFloorDivisions(group, w, d, height, floors);
    this.addWindowArrays(group, w, d, height, floors);

    const porticoW = 10.0;
    const porticoD = 3.6;
    const porticoH = 3.8;
    const porticoZ = d / 2 + porticoD / 2;

    const pRoof = new THREE.Mesh(new THREE.BoxGeometry(porticoW, 0.35, porticoD), this.matRoofTerracotta);
    pRoof.position.set(0, porticoH, porticoZ);
    group.add(pRoof);

    for (let px of [-porticoW / 2 + 0.6, porticoW / 2 - 0.6]) {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.28, porticoH, 12), this.matWallWarm);
      col.position.set(px, porticoH / 2, porticoZ + porticoD / 2 - 0.5);
      group.add(col);
    }

    const signTexture = this.createSignboardTexture('R. N. SHETTY BLOCK', 'POLYTECHNIC & VOCATIONAL SCIENCES');
    if (signTexture) {
      const signMat = new THREE.MeshStandardMaterial({ map: signTexture, roughness: 0.35 });
      const sign = new THREE.Mesh(new THREE.BoxGeometry(porticoW * 0.85, 1.2, 0.15), signMat);
      sign.position.set(0, porticoH + 0.8, d / 2 + 0.15);
      group.add(sign);
    }
  }

  buildStandardWing(group, w, d, height, floors, config) {
    group.add(this.createPlinth(w, d));

    const bodyGeo = new THREE.BoxGeometry(w, height, d);
    const body = new THREE.Mesh(bodyGeo, this.matWall);
    body.position.y = height / 2;
    group.add(body);

    // Horizontal facade banding — darker lower section
    const lBandGeo = new THREE.BoxGeometry(w + 0.2, height * 0.28, d + 0.2);
    const lBand = new THREE.Mesh(lBandGeo, this.matWallWarm);
    lBand.position.y = height * 0.14;
    group.add(lBand);

    // Horizontal accent stripe
    const accentGeo = new THREE.BoxGeometry(w + 0.55, 0.38, d + 0.55);
    const accent = new THREE.Mesh(accentGeo, new THREE.MeshStandardMaterial({
      color: 0x059669, roughness: 0.45, metalness: 0.1
    }));
    accent.position.y = height * 0.28 + 0.19;
    group.add(accent);

    const roof = this.createTerracottaHippedRoof(w, d, 2.4);
    roof.position.y = height;
    group.add(roof);

    this.addFloorDivisions(group, w, d, height, floors);
    this.addWindowArrays(group, w, d, height, floors);
    this.addEntrancePortico(group, w, d, height);

    // Rooftop HVAC unit
    const acUnitGeo = new THREE.BoxGeometry(1.8, 0.8, 0.9);
    const acUnit = new THREE.Mesh(acUnitGeo, this.matMetal);
    acUnit.position.set(w * 0.3, height + 0.4, 0);
    group.add(acUnit);
    // Grille face
    const acGrille = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.55, 0.1), this.matFrame);
    acGrille.position.set(w * 0.3, height + 0.44, 0.46);
    group.add(acGrille);
  }
}
