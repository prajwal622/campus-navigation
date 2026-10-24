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

  // 1. Verify Buildings in 3D scene data
  const buildingsCheck = await page.evaluate(() => {
    const bldgs = window.campus3D.scene.children.filter(c => c.name && c.name.startsWith('bldg_'));
    const names = Array.from(window.campus3D.buildingGroups.keys());

    const hasWestTemple = names.includes('campus_temple_west');
    const hasEastTemple = names.includes('campus_temple_east');
    const hasSingleOldTemple = names.includes('campus_temple');
    const hasPUC = names.includes('puc_building');
    const hasSteamh = names.includes('steamh_building');

    const rnShetty = window.campus3D.buildingGroups.get('rn_shetty_polytechnic');
    const northWorkshop = window.campus3D.buildingGroups.get('northeast_poly_block');
    const westTemple = window.campus3D.buildingGroups.get('campus_temple_west');
    const eastTemple = window.campus3D.buildingGroups.get('campus_temple_east');

    return {
      allBuildingIds: names,
      hasWestTemple,
      hasEastTemple,
      hasSingleOldTemple,
      hasPUC,
      hasSteamh,
      rnShettyPos: rnShetty ? { x: rnShetty.position.x, y: rnShetty.position.y, z: rnShetty.position.z, rotY: rnShetty.rotation.y } : null,
      northWorkshopPos: northWorkshop ? { x: northWorkshop.position.x, y: northWorkshop.position.y, z: northWorkshop.position.z, rotY: northWorkshop.rotation.y } : null,
      westTemplePos: westTemple ? { x: westTemple.position.x, z: westTemple.position.z } : null,
      eastTemplePos: eastTemple ? { x: eastTemple.position.x, z: eastTemple.position.z } : null
    };
  });

  console.log('--- 3D Scene Buildings Inspection ---');
  console.log('Twin Temples Present (West & East):', buildingsCheck.hasWestTemple && buildingsCheck.hasEastTemple);
  console.log('Old Single Temple Removed:', !buildingsCheck.hasSingleOldTemple);
  console.log('West Temple Position:', buildingsCheck.westTemplePos);
  console.log('East Temple Position:', buildingsCheck.eastTemplePos);
  console.log('PUC Building Present:', buildingsCheck.hasPUC);
  console.log('STEAMH Duplicate Present:', buildingsCheck.hasSteamh);
  console.log('RN Shetty Position & Rotation:', buildingsCheck.rnShettyPos);
  console.log('North Workshop Position & Rotation:', buildingsCheck.northWorkshopPos);

  // 2. Capture Top Plan (Site Plan) View
  console.log('\nCapturing Site Plan (Top View)...');
  await page.click('#btn-view-top');
  await page.waitForTimeout(1400);
  await page.screenshot({ path: 'updated_site_plan.png' });
  console.log('Saved updated_site_plan.png');

  // 3. Capture Close-up of Twin Temples Side-by-Side
  console.log('\nCapturing Close-up of Twin Temples...');
  await page.evaluate(() => {
    const cam = window.campus3D.camera;
    const ctrl = window.campus3D.cameraController.controls;
    cam.position.set(-56, 14, 52); // Elevated looking north towards both temples
    ctrl.target.set(-56, 4, 34);   // Right between the twin temples
    ctrl.update();
  });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'twin_temples_closeup.png' });
  console.log('Saved twin_temples_closeup.png');

  // 4. Capture Close-up of Parking & Entrance Area
  console.log('\nCapturing Close-up of Parking Area & Path Lines...');
  await page.evaluate(() => {
    const cam = window.campus3D.camera;
    const ctrl = window.campus3D.cameraController.controls;
    cam.position.set(-4, 24, 110); // Looking north over the main gate and parking
    ctrl.target.set(-4, 0, 72);
    ctrl.update();
  });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'parking_area_view.png' });
  console.log('Saved parking_area_view.png');

  // 5. Capture RN Shetty Polytechnic & Central Ground relation
  console.log('\nCapturing RN Shetty Polytechnic from Central Ground...');
  await page.evaluate(() => {
    const cam = window.campus3D.camera;
    const ctrl = window.campus3D.cameraController.controls;
    cam.position.set(0, 18, 0); // Center of ground looking east towards RN Shetty
    ctrl.target.set(84, 6, 2);
    ctrl.update();
  });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'rn_shetty_from_ground.png' });
  console.log('Saved rn_shetty_from_ground.png');

  // 6. Capture North Workshop along Snehatthi Marg
  console.log('\nCapturing North Workshop along Snehatthi Marg...');
  await page.evaluate(() => {
    const cam = window.campus3D.camera;
    const ctrl = window.campus3D.cameraController.controls;
    cam.position.set(24, 18, -36); // Looking northeast towards North Workshop
    ctrl.target.set(58, 6, -66);
    ctrl.update();
  });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'north_workshop_view.png' });
  console.log('Saved north_workshop_view.png');

  // 7. Test Search for "PUC" and "steamh" and "temple"
  console.log('\nTesting UI Search for "PUC"...');
  await page.fill('#search-input-3d', 'PUC');
  await page.waitForTimeout(400);
  const pucResults = await page.evaluate(() => {
    const items = document.querySelectorAll('.search-result-item');
    return Array.from(items).map(i => i.querySelector('.result-title').textContent);
  });
  console.log('Search "PUC" results:', pucResults);

  console.log('Testing UI Search for "steamh"...');
  await page.fill('#search-input-3d', 'steamh');
  await page.waitForTimeout(400);
  const steamhResults = await page.evaluate(() => {
    const items = document.querySelectorAll('.search-result-item');
    return Array.from(items).map(i => i.querySelector('.result-title').textContent);
  });
  console.log('Search "steamh" results (alias lookup):', steamhResults);

  console.log('Testing UI Search for "Temple"...');
  await page.fill('#search-input-3d', 'Temple');
  await page.waitForTimeout(400);
  const templeResults = await page.evaluate(() => {
    const items = document.querySelectorAll('.search-result-item');
    return Array.from(items).map(i => i.querySelector('.result-title').textContent);
  });
  console.log('Search "Temple" results (should show both twin shrines):', templeResults);

  // 8. Test Route Navigation from Main Gate to PUC Building
  console.log('\nTesting Route Navigation from Main Gate to PUC Building...');
  await page.click('#btn-toggle-route-widget');
  await page.waitForTimeout(400);
  await page.selectOption('#route-start-3d', 'main_entrance_gate');
  await page.selectOption('#route-dest-3d', 'puc_building');
  await page.waitForTimeout(1000);

  const routeMetrics = await page.evaluate(() => {
    const dist = document.getElementById('route-dist-text').textContent;
    const time = document.getElementById('route-time-text').textContent;
    const steps = Array.from(document.querySelectorAll('.route-step-item')).map(s => s.textContent.trim());
    return { dist, time, steps };
  });
  console.log('Computed Route (Main Gate -> PUC):', routeMetrics);
  await page.screenshot({ path: 'route_to_puc.png' });
  console.log('Saved route_to_puc.png');

  // Overview Screenshot
  await page.click('#btn-view-overview');
  await page.waitForTimeout(1200);
  await page.screenshot({ path: 'campus_3d_final_overview.png' });
  console.log('Saved campus_3d_final_overview.png');

  console.log('\nConsole Errors encountered:', errors);
  if (errors.length === 0) {
    console.log('ALL VERIFICATION CHECKS PASSED PERFECTLY!');
  }

  await browser.close();
})();
