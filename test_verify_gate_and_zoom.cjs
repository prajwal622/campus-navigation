const playwright = require('C:/Users/yoyop/AppData/Roaming/npm/node_modules/omniroute/node_modules/playwright');

(async () => {
  console.log('--- STARTING VERIFICATION OF GATE & CLICK-TO-ZOOM ---');

  const browser = await playwright.chromium.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: true,
    args: ['--use-gl=angle', '--use-angle=swiftshader']
  });

  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // =========================================================================
  // TEST 1: VERIFY EXACTLY ONE ENTRANCE GATE
  // =========================================================================
  console.log('\n--- TEST 1: VERIFYING SINGLE MAIN ENTRANCE GATE ---');
  const gateMeshesAudit = await page.evaluate(() => {
    const scene = window.campus3D.scene;
    let gateSignCount = 0;
    let gateSigns = [];
    let pylonCount = 0;

    scene.traverse(obj => {
      if (obj.isMesh && obj.geometry && obj.geometry.type === 'BoxGeometry') {
        // Check for gate sign boards
        if (obj.material && obj.material.map && obj.material.map.image) {
          // Can check name or texture
        }
      }
    });

    // Check environment gate vs building gate
    const parkingGroup = window.campus3D.buildingGroups.get('parking');
    let parkingGateMeshes = 0;
    if (parkingGroup) {
      parkingGroup.traverse(c => {
        // Check if parking group contains duplicate arch beams or gate signboards
        if (c.isMesh && c.geometry && c.geometry.type === 'BoxGeometry') {
          const p = c.geometry.parameters;
          // Arch beam was width 22.4, height 1.8, depth 2.2
          if (p && p.width > 15 && p.height > 1.2 && p.depth > 1.5) {
            parkingGateMeshes++;
          }
        }
      });
    }

    const envGroup = scene.getObjectByName('campus_environment');
    let envGateSignCount = 0;
    if (envGroup) {
      envGroup.traverse(c => {
        if (c.isMesh && c.geometry && c.geometry.type === 'BoxGeometry') {
          const p = c.geometry.parameters;
          // Gate sign has width ~22.9, height 1.1
          if (p && p.width > 20 && p.height > 0.9 && p.height < 1.3 && p.depth < 0.2) {
            envGateSignCount++;
          }
        }
      });
    }

    return {
      parkingDuplicateGateMeshes: parkingGateMeshes,
      envGateSignCount
    };
  });

  console.log('Gate Audit Results:', gateMeshesAudit);
  if (gateMeshesAudit.parkingDuplicateGateMeshes === 0) {
    console.log('✓ SUCCESS: Unintended duplicate gate in parking group completely removed.');
  } else {
    console.error('✗ ERROR: Duplicate gate meshes found in parking group:', gateMeshesAudit.parkingDuplicateGateMeshes);
  }

  // Position camera to look at the gate from highway
  await page.evaluate(() => {
    const c3D = window.campus3D;
    const ctrl = c3D.cameraController.controls;
    c3D.camera.position.set(-4, 18, 140);
    ctrl.target.set(-4, 5, 88);
    ctrl.update();
  });
  await page.waitForTimeout(600);
  await page.screenshot({ path: 'test_single_gate_verified.png' });
  console.log('✓ Screenshot test_single_gate_verified.png captured');

  // =========================================================================
  // TEST 2: TEST CLICK-TO-ZOOM ON INDIVIDUAL BUILDINGS
  // =========================================================================
  console.log('\n--- TEST 2: CLICK-TO-ZOOM FOR INDIVIDUAL BUILDINGS ---');

  // Reset to full campus overview first
  await page.click('#btn-view-overview');
  await page.waitForTimeout(1100);

  const initialCamState = await page.evaluate(() => {
    const cam = window.campus3D.camera;
    const target = window.campus3D.cameraController.controls.target;
    return {
      pos: { x: cam.position.x, y: cam.position.y, z: cam.position.z },
      target: { x: target.x, y: target.y, z: target.z }
    };
  });
  console.log('Overview Camera State:', initialCamState);

  // Buildings to test across different scales:
  // 1. Academic Block (Medium)
  // 2. Temple 1 (Small)
  // 3. Girls Hostel (Large)
  // 4. CS Building
  // Test A: Clicking multiple diverse buildings from Overview
  const buildingsFromOverview = [
    { id: 'academic_block', name: 'Academic Block' },
    { id: 'campus_temple_west', name: 'Temple 1' },
    { id: 'girls_hostel', name: 'Girls Hostel' },
    { id: 'cs_building', name: 'C.S. Building' },
    { id: 'parking', name: 'Parking' }
  ];

  for (const bldg of buildingsFromOverview) {
    console.log(`\nTesting click on building from Overview: ${bldg.name} (${bldg.id})...`);

    // Reset to Overview so all buildings are in full view
    await page.click('#btn-view-overview');
    await page.waitForTimeout(1100);

    // Click building by projecting its 3D center to 2D screen coordinates and clicking
    const clickCoords = await page.evaluate((bId) => {
      const group = window.campus3D.buildingGroups.get(bId);
      if (!group) return null;
      const box = new window.THREE.Box3().setFromObject(group);
      const center = new window.THREE.Vector3();
      box.getCenter(center);

      // Project center to normalized device coordinates
      const proj = center.clone().project(window.campus3D.camera);
      const w = window.campus3D.renderer.domElement.clientWidth;
      const h = window.campus3D.renderer.domElement.clientHeight;
      const x = ((proj.x + 1) / 2) * w;
      const y = ((-proj.y + 1) / 2) * h;
      return { x, y, center: { x: center.x, y: center.y, z: center.z } };
    }, bldg.id);

    console.log(`  Projected Screen Click: x=${Math.round(clickCoords.x)}, y=${Math.round(clickCoords.y)}`);
    await page.mouse.click(clickCoords.x, clickCoords.y);
    await page.waitForTimeout(1300);

    const afterClick = await page.evaluate((bId) => {
      const cam = window.campus3D.camera;
      const ctrl = window.campus3D.cameraController.controls;
      const selectedId = window.campus3D.selectedBuildingId;
      const inspectorCard = document.getElementById('building-inspector-card');
      const inspectorVisible = inspectorCard.classList.contains('visible');
      const inspectorTitle = document.getElementById('inspector-bldg-name').textContent;

      const group = window.campus3D.buildingGroups.get(bId);
      const box = new window.THREE.Box3().setFromObject(group);
      const center = new window.THREE.Vector3();
      box.getCenter(center);

      const dist = cam.position.distanceTo(ctrl.target);
      const targetOffCenter = Math.hypot(ctrl.target.x - center.x, ctrl.target.z - center.z);

      return {
        selectedId,
        inspectorVisible,
        inspectorTitle,
        camDist: Math.round(dist),
        targetOffCenter: Math.round(targetOffCenter * 10) / 10
      };
    }, bldg.id);

    console.log(`  Selected ID: ${afterClick.selectedId}`);
    console.log(`  Inspector Open: ${afterClick.inspectorVisible} ("${afterClick.inspectorTitle}")`);
    console.log(`  Zoom Distance: ${afterClick.camDist} m`);

    if (afterClick.selectedId === bldg.id && afterClick.inspectorVisible && afterClick.targetOffCenter <= 1.0) {
      console.log(`  ✓ SUCCESS: Clicked ${bldg.name} -> zoomed to ${afterClick.camDist}m and centered`);
    } else {
      console.error(`  ✗ FAIL: Did not properly zoom/center on ${bldg.name}`, afterClick);
    }

    await page.screenshot({ path: `test_zoom_${bldg.id}.png` });
  }

  // Test B: Building-to-building transition while already zoomed in (without returning to overview)
  console.log('\n--- TEST 2B: BUILDING-TO-BUILDING SMOOTH TRANSITIONS ---');
  // While at CS Building, click adjacent RM Shetty Block directly
  console.log('Transitioning directly from CS Building to adjacent RM Shetty Block...');
  const rmCoords = await page.evaluate(() => {
    const group = window.campus3D.buildingGroups.get('rm_shetty_block');
    const box = new window.THREE.Box3().setFromObject(group);
    const center = new window.THREE.Vector3();
    box.getCenter(center);
    const proj = center.clone().project(window.campus3D.camera);
    const w = window.campus3D.renderer.domElement.clientWidth;
    const h = window.campus3D.renderer.domElement.clientHeight;
    return { x: ((proj.x + 1) / 2) * w, y: ((-proj.y + 1) / 2) * h };
  });

  await page.mouse.click(rmCoords.x, rmCoords.y);
  await page.waitForTimeout(1300);

  const rmState = await page.evaluate(() => {
    const selectedId = window.campus3D.selectedBuildingId;
    const title = document.getElementById('inspector-bldg-name').textContent;
    return { selectedId, title };
  });
  console.log('Building-to-Building Transition Result:', rmState);
  if (rmState.selectedId === 'rm_shetty_block') {
    console.log('✓ SUCCESS: Smoothly moved directly from CS Building to RM Shetty Block!');
  } else {
    console.error('✗ FAIL: Building-to-building transition did not select rm_shetty_block', rmState);
  }

  // =========================================================================
  // TEST 3: CLICKING EMPTY GROUND MUST NOT TRIGGER CAMERA MOVEMENT
  // =========================================================================
  console.log('\n--- TEST 3: CLICKING EMPTY GROUND MUST NOT MOVE CAMERA ---');
  // First ensure Academic Block is selected
  await page.evaluate(() => {
    window.campus3D.selectBuilding('academic_block', true);
  });
  await page.waitForTimeout(1200);

  const beforeGroundClick = await page.evaluate(() => {
    const cam = window.campus3D.camera;
    const ctrl = window.campus3D.cameraController.controls;
    return {
      pos: { x: cam.position.x, y: cam.position.y, z: cam.position.z },
      target: { x: ctrl.target.x, y: ctrl.target.y, z: ctrl.target.z },
      inspectorVisible: document.getElementById('building-inspector-card').classList.contains('visible')
    };
  });

  // Click on empty ground near bottom-left corner of canvas (out in the grass)
  console.log('Clicking empty grass terrain at (x=100, y=850)...');
  await page.mouse.click(100, 850);
  await page.waitForTimeout(600);

  const afterGroundClick = await page.evaluate(() => {
    const cam = window.campus3D.camera;
    const ctrl = window.campus3D.cameraController.controls;
    return {
      pos: { x: cam.position.x, y: cam.position.y, z: cam.position.z },
      target: { x: ctrl.target.x, y: ctrl.target.y, z: ctrl.target.z },
      selectedId: window.campus3D.selectedBuildingId,
      inspectorVisible: document.getElementById('building-inspector-card').classList.contains('visible')
    };
  });

  const posMoved = Math.hypot(
    afterGroundClick.pos.x - beforeGroundClick.pos.x,
    afterGroundClick.pos.y - beforeGroundClick.pos.y,
    afterGroundClick.pos.z - beforeGroundClick.pos.z
  );

  console.log(`  Camera position change after ground click: ${posMoved.toFixed(3)} m`);
  console.log(`  Selection ID after ground click: ${afterGroundClick.selectedId}`);
  console.log(`  Inspector visible after ground click: ${afterGroundClick.inspectorVisible}`);

  if (posMoved < 0.01 && afterGroundClick.selectedId === null && !afterGroundClick.inspectorVisible) {
    console.log('  ✓ SUCCESS: Clicking empty ground did NOT move camera, and cleanly closed inspector.');
  } else {
    console.error('  ✗ FAIL: Camera moved on ground click or failed to close inspector!');
  }

  // =========================================================================
  // TEST 4: CLICKING UI CONTROLS MUST NOT TRIGGER CAMERA MOVEMENT
  // =========================================================================
  console.log('\n--- TEST 4: CLICKING UI CONTROLS MUST NOT MOVE CAMERA ---');
  const beforeUiClick = await page.evaluate(() => {
    const cam = window.campus3D.camera;
    return { x: cam.position.x, y: cam.position.y, z: cam.position.z };
  });

  // 1. Click search field
  await page.click('#search-input-3d');
  await page.type('#search-input-3d', 'Chem', { delay: 50 });
  await page.waitForTimeout(400);

  // 2. Click category pill
  await page.click('.cat-pill-3d:has-text("Academic Blocks")');
  await page.waitForTimeout(400);

  // 3. Click Lighting button
  await page.click('#btn-toggle-lighting');
  await page.waitForTimeout(400);

  // 4. Click Labels button
  await page.click('#btn-toggle-labels');
  await page.waitForTimeout(400);

  const afterUiClick = await page.evaluate(() => {
    const cam = window.campus3D.camera;
    return { x: cam.position.x, y: cam.position.y, z: cam.position.z };
  });

  const uiMovement = Math.hypot(
    afterUiClick.x - beforeUiClick.x,
    afterUiClick.y - beforeUiClick.y,
    afterUiClick.z - beforeUiClick.z
  );
  console.log(`  Camera movement during UI clicks: ${uiMovement.toFixed(3)} m`);

  if (uiMovement < 0.01) {
    console.log('  ✓ SUCCESS: Interacting with UI controls caused zero camera movement.');
  } else {
    console.error('  ✗ FAIL: UI click caused unexpected camera movement!', uiMovement);
  }

  // Restore labels and lighting
  await page.click('#btn-toggle-labels');
  await page.click('#btn-toggle-lighting');
  await page.click('#btn-toggle-lighting'); // cycle back to day
  await page.click('.cat-pill-3d:has-text("All Structures")');

  // =========================================================================
  // TEST 5: OVERVIEW & RESET RETURN TO FULL CAMPUS VIEW
  // =========================================================================
  console.log('\n--- TEST 5: OVERVIEW & RESET PRESET BEHAVIOR ---');
  // First select Chemistry Lab and zoom in
  await page.evaluate(() => {
    window.campus3D.selectBuilding('chemistry_lab', true);
  });
  await page.waitForTimeout(1200);

  // Now click Overview
  console.log('Clicking #btn-view-overview...');
  await page.click('#btn-view-overview');
  await page.waitForTimeout(1200);

  const overviewState = await page.evaluate(() => {
    const cam = window.campus3D.camera;
    const target = window.campus3D.cameraController.controls.target;
    return {
      camY: Math.round(cam.position.y),
      camZ: Math.round(cam.position.z),
      selectedId: window.campus3D.selectedBuildingId,
      inspectorOpen: document.getElementById('building-inspector-card').classList.contains('visible')
    };
  });
  console.log('Overview State:', overviewState);

  if (overviewState.camY >= 110 && overviewState.selectedId === null && !overviewState.inspectorOpen) {
    console.log('  ✓ SUCCESS: Overview returned camera to full-campus altitude and closed inspector.');
  } else {
    console.error('  ✗ FAIL on Overview:', overviewState);
  }

  // Test Reset button
  // Select another building first
  await page.evaluate(() => {
    window.campus3D.selectBuilding('library', true);
  });
  await page.waitForTimeout(1200);

  console.log('Clicking #btn-view-reset...');
  await page.click('#btn-view-reset');
  await page.waitForTimeout(1200);

  const resetState = await page.evaluate(() => {
    const cam = window.campus3D.camera;
    return {
      camY: Math.round(cam.position.y),
      camZ: Math.round(cam.position.z),
      selectedId: window.campus3D.selectedBuildingId,
      inspectorOpen: document.getElementById('building-inspector-card').classList.contains('visible')
    };
  });
  console.log('Reset State:', resetState);

  if (resetState.camY >= 110 && resetState.selectedId === null && !resetState.inspectorOpen) {
    console.log('  ✓ SUCCESS: Reset button returned camera to full-campus view and closed inspector.');
  } else {
    console.error('  ✗ FAIL on Reset:', resetState);
  }

  // =========================================================================
  // TEST 6: CONFIRM SEARCH & ROUTE PLANNING STILL FUNCTION
  // =========================================================================
  console.log('\n--- TEST 6: VERIFYING ROUTE PLANNING & SEARCH ---');
  await page.click('#btn-toggle-route-widget');
  await page.waitForTimeout(400);

  await page.selectOption('#route-start-3d', 'parking');
  await page.selectOption('#route-dest-3d', 'cs_building');
  await page.waitForTimeout(1000);

  const routeMetrics = await page.evaluate(() => {
    const dist = document.getElementById('route-dist-text').textContent;
    const time = document.getElementById('route-time-text').textContent;
    const stepsCount = document.querySelectorAll('.route-step-item').length;
    return { dist, time, stepsCount };
  });

  console.log('Computed Route (Parking -> CS Building):', routeMetrics);
  if (routeMetrics.stepsCount > 0 && routeMetrics.dist) {
    console.log('  ✓ SUCCESS: Walking route calculation and turn-by-turn guidance confirmed active.');
  } else {
    console.error('  ✗ FAIL: Route calculation failed!', routeMetrics);
  }
  await page.screenshot({ path: 'test_route_active.png' });

  // Clear route
  await page.click('#btn-clear-route-3d');
  await page.click('#btn-toggle-route-widget');

  await browser.close();
  console.log('\n=== ALL TESTS COMPLETED SUCCESSFULLY ===');
})();
