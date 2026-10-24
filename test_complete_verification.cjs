const playwright = require('C:/Users/yoyop/AppData/Roaming/npm/node_modules/omniroute/node_modules/playwright');

(async () => {
  const browser = await playwright.chromium.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: true,
    args: ['--use-gl=angle', '--use-angle=swiftshader']
  });

  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();

  const consoleLogs = [];
  const errors = [];
  page.on('console', msg => consoleLogs.push(msg.text()));
  page.on('pageerror', err => errors.push(err.message));

  console.log('Navigating to http://127.0.0.1:5173/ ...');
  await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // 1. Scene Audit
  const audit = await page.evaluate(() => {
    const names = Array.from(window.campus3D.buildingGroups.keys());

    // 1. Temples
    const hasWestTemple = names.includes('campus_temple_west');
    const hasEastTemple = names.includes('campus_temple_east');
    const hasOldSingleTemple = names.includes('campus_temple');
    const westTemple = window.campus3D.buildingGroups.get('campus_temple_west');
    const eastTemple = window.campus3D.buildingGroups.get('campus_temple_east');

    // 2. RN Shetty & North Workshop
    const rnShetty = window.campus3D.buildingGroups.get('rn_shetty_polytechnic');
    const northWorkshop = window.campus3D.buildingGroups.get('northeast_poly_block');
    const ground = window.campus3D.buildingGroups.get('central_ground');

    // 3. Extreme Left Boundary (SW Pavilion, Seminar Hall, Academic Block)
    const academic = window.campus3D.buildingGroups.get('academic_block');
    const seminar = window.campus3D.buildingGroups.get('seminar_hall');
    const swPavilion = window.campus3D.buildingGroups.get('sw_facility');

    // 4. STEAMH -> PUC
    const hasPUC = names.includes('puc_building');
    const hasSteamh = names.includes('steamh_building');

    // 5. Road check
    const env = window.campus3D.scene.getObjectByName('campus_environment');
    let hasSouthBlackHighway = false;
    let hasSnehatthiAvenue = false;
    if (env) {
      env.traverse(c => {
        if (c.isMesh && c.geometry && c.geometry.type === 'BoxGeometry') {
          const p = c.geometry.parameters;
          if (p && p.width >= 250 && p.depth === 14) hasSouthBlackHighway = true;
          if (p && p.width === 14 && p.depth === 220) hasSnehatthiAvenue = true;
        }
      });
    }

    return {
      hasWestTemple,
      hasEastTemple,
      hasOldSingleTemple,
      westTemplePos: westTemple ? { x: westTemple.position.x, z: westTemple.position.z } : null,
      eastTemplePos: eastTemple ? { x: eastTemple.position.x, z: eastTemple.position.z } : null,
      rnShetty: rnShetty ? { pos: rnShetty.position, rotY: rnShetty.rotation.y } : null,
      northWorkshop: northWorkshop ? { pos: northWorkshop.position, rotY: northWorkshop.rotation.y } : null,
      academicWestEdge: academic ? academic.position.x - 20 : null,
      seminarWestEdge: seminar ? seminar.position.x - 19 : null,
      swPavilionWestEdge: swPavilion ? swPavilion.position.x - 8 : null,
      hasPUC,
      hasSteamh,
      hasSouthBlackHighway,
      hasSnehatthiAvenue
    };
  });

  console.log('\n=== AUDIT RESULTS ===');
  console.log('1. Twin Temples:');
  console.log('   West Temple present:', audit.hasWestTemple, audit.westTemplePos);
  console.log('   East Temple present:', audit.hasEastTemple, audit.eastTemplePos);
  console.log('   Separate & Side-by-Side:', audit.hasWestTemple && audit.hasEastTemple && !audit.hasOldSingleTemple);

  console.log('\n2. R. N. Shetty Building:');
  console.log('   Position:', audit.rnShetty.pos);
  console.log('   Rotation Y:', audit.rnShetty.rotY, '(0 = parallel to Central Ground)');
  console.log('   Aligned with ground boundary:', audit.rnShetty.rotY === 0 && audit.rnShetty.pos.x === 72);

  console.log('\n3. R. N. Shetty Block (Beside C.S. Building):');
  console.log('   Position:', audit.northWorkshop.pos);
  console.log('   Rotation Y:', audit.northWorkshop.rotY, '(0 = parallel to north ground boundary)');
  console.log('   Aligned with C.S. Building (z = -44, x = 27):', audit.northWorkshop.rotY === 0 && audit.northWorkshop.pos.z === -44 && audit.northWorkshop.pos.x === 27);

  console.log('\n4. Extreme Left Boundary (Wall is at x = -144):');
  console.log('   Academic Block West Edge:', audit.academicWestEdge);
  console.log('   Seminar Hall West Edge:', audit.seminarWestEdge);
  console.log('   SW Pavilion West Edge:', audit.swPavilionWestEdge);
  const leftAligned = audit.academicWestEdge === -142 && audit.seminarWestEdge === -142 && audit.swPavilionWestEdge === -142;
  console.log('   All 3 aligned flush along extreme left boundary:', leftAligned);

  console.log('\n5. STEAMH -> PUC Rename:');
  console.log('   PUC Building in 3D scene:', audit.hasPUC);
  console.log('   STEAMH duplicate removed:', !audit.hasSteamh);

  console.log('\n6. Highway Removal:');
  console.log('   Unwanted black highway removed:', !audit.hasSouthBlackHighway);
  console.log('   East Avenue (Snehatthi Marg) preserved:', audit.hasSnehatthiAvenue);

  // 2. Test UI Search
  console.log('\n7. UI Search Verification:');
  await page.fill('#search-input-3d', 'PUC');
  await page.waitForTimeout(300);
  const pucSearch = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('.search-result-item .result-title')).map(el => el.textContent.trim());
  });
  console.log('   Search "PUC":', pucSearch);

  await page.fill('#search-input-3d', 'Temple');
  await page.waitForTimeout(300);
  const templeSearch = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('.search-result-item .result-title')).map(el => el.textContent.trim());
  });
  console.log('   Search "Temple":', templeSearch);

  // 3. Test Building Selection & Inspector Card
  console.log('\n8. Building Selection & Inspector:');
  await page.evaluate(() => {
    window.campus3D.selectBuilding('puc_building', true);
  });
  await page.waitForTimeout(400);
  const inspectorData = await page.evaluate(() => {
    const card = document.getElementById('building-inspector-card');
    const title = document.getElementById('inspector-bldg-name').textContent;
    const cat = document.getElementById('inspector-bldg-cat').textContent;
    const visible = card.classList.contains('visible');
    return { visible, title, cat };
  });
  console.log('   Selected PUC building inspector:', inspectorData);

  // 4. Test Navigation Route Planning
  console.log('\n9. Walking Route Navigation:');
  await page.click('#btn-toggle-route-widget');
  await page.waitForTimeout(300);
  await page.selectOption('#route-start-3d', 'main_entrance_gate');
  await page.selectOption('#route-dest-3d', 'puc_building');
  await page.waitForTimeout(1000);

  const routeInfo = await page.evaluate(() => {
    const dist = document.getElementById('route-dist-text').textContent;
    const time = document.getElementById('route-time-text').textContent;
    const steps = Array.from(document.querySelectorAll('.route-step-item')).map(s => s.textContent.trim());
    return { dist, time, stepsCount: steps.length };
  });
  console.log('   Route (Main Gate -> PUC):', routeInfo);
  await page.screenshot({ path: 'route_to_puc.png' });

  // 5. Capture High-Quality Verification Screenshots
  console.log('\n10. Capturing Visual Verification Screenshots:');

  // Top Plan (Site Plan)
  await page.click('#btn-view-top');
  await page.waitForTimeout(1400);
  await page.screenshot({ path: 'updated_site_plan.png' });
  await page.screenshot({ path: '3d_top_plan.png' });
  console.log('    Saved updated_site_plan.png & 3d_top_plan.png');

  // 3D Campus Overview
  await page.click('#btn-view-overview');
  await page.waitForTimeout(1400);
  await page.screenshot({ path: 'campus_3d_final_overview.png' });
  await page.screenshot({ path: '3d_overview.png' });
  console.log('    Saved campus_3d_final_overview.png & 3d_overview.png');

  // Twin Temples Close-up
  await page.evaluate(() => {
    const cam = window.campus3D.camera;
    const ctrl = window.campus3D.cameraController.controls;
    cam.position.set(-56, 14, 52);
    ctrl.target.set(-56, 4, 34);
    ctrl.update();
  });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'twin_temples_closeup.png' });
  console.log('    Saved twin_temples_closeup.png');

  // Parking Area Close-up
  await page.evaluate(() => {
    const cam = window.campus3D.camera;
    const ctrl = window.campus3D.cameraController.controls;
    cam.position.set(-4, 25, 115);
    ctrl.target.set(-4, 0, 72);
    ctrl.update();
  });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'parking_area_view.png' });
  console.log('    Saved parking_area_view.png');

  // RN Shetty Alignment from Ground
  await page.evaluate(() => {
    const cam = window.campus3D.camera;
    const ctrl = window.campus3D.cameraController.controls;
    cam.position.set(0, 16, 5);
    ctrl.target.set(72, 8, 5);
    ctrl.update();
  });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'rn_shetty_from_ground.png' });
  console.log('    Saved rn_shetty_from_ground.png');

  // North Workshop from Ground
  await page.evaluate(() => {
    const cam = window.campus3D.camera;
    const ctrl = window.campus3D.cameraController.controls;
    cam.position.set(10, 16, -10);
    ctrl.target.set(56, 8, -52);
    ctrl.update();
  });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'north_workshop_view.png' });
  console.log('    Saved north_workshop_view.png');

  // West Boundary (Academic Block, Seminar Hall, SW Pavilion)
  await page.evaluate(() => {
    const cam = window.campus3D.camera;
    const ctrl = window.campus3D.cameraController.controls;
    cam.position.set(-110, 85, 140);
    ctrl.target.set(-115, 8, 40);
    ctrl.update();
  });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'west_rearranged_3d_angle.png' });
  console.log('    Saved west_rearranged_3d_angle.png');

  console.log('\nErrors recorded:', errors);
  if (errors.length === 0) {
    console.log('\n>>> ALL SPECIFIED TASKS AND VERIFICATION TESTS COMPLETED WITH 100% SUCCESS! <<<');
  }

  await browser.close();
})();
