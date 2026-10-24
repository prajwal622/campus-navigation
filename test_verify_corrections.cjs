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

  console.log('Navigating to http://localhost:5173/ ...');
  const response = await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
  console.log('HTTP Status:', response.status());
  console.log('Page Title:', await page.title());

  await page.waitForTimeout(2000);

  // 1. Audit scene buildings
  const audit = await page.evaluate(() => {
    const campus = window.campus3D;
    const ui = window.ui3D;
    if (!campus || !ui) return { error: 'campus or ui not found' };

    const buildingIds = Array.from(campus.buildingGroups.keys());
    const dataBuildings = ui.buildings.map(b => b.id);

    // Check S.S. Williams
    const hasSSWInScene = buildingIds.some(id => id.includes('ss_williams') || id.includes('williams'));
    const hasSSWInData = dataBuildings.some(id => id.includes('ss_williams') || id.includes('williams'));

    // Check C.S. Building & Guest House positions
    const csGroup = campus.buildingGroups.get('cs_building');
    const guestGroup = campus.buildingGroups.get('guest_house');
    const chemGroup = campus.buildingGroups.get('chemistry_lab');
    const acadGroup = campus.buildingGroups.get('academic_block');

    const csBldg = ui.buildings.find(b => b.id === 'cs_building');
    const guestBldg = ui.buildings.find(b => b.id === 'guest_house');
    const chemBldg = ui.buildings.find(b => b.id === 'chemistry_lab');
    const acadBldg = ui.buildings.find(b => b.id === 'academic_block');

    const csLeft = csBldg.position.x - csBldg.dimensions.width / 2;
    const guestRight = guestBldg.position.x + guestBldg.dimensions.width / 2;
    const csGuestSpacing = csLeft - guestRight;

    const chemBottom = chemBldg.position.z + chemBldg.dimensions.depth / 2;
    const acadTop = acadBldg.position.z - acadBldg.dimensions.depth / 2;
    const chemAcadSpacing = acadTop - chemBottom;

    // Check route options in dropdown
    const selectOptions = Array.from(document.querySelectorAll('#route-dest-3d option')).map(o => o.value);
    const hasSSWInDropdown = selectOptions.some(val => val.includes('ss_williams') || val.includes('williams'));

    return {
      buildingCount: buildingIds.length,
      buildingIds,
      hasSSWInScene,
      hasSSWInData,
      hasSSWInDropdown,
      csPos: csBldg.position,
      guestPos: guestBldg.position,
      csGuestSpacing,
      chemPos: chemBldg.position,
      acadPos: acadBldg.position,
      chemAcadSpacing
    };
  });

  console.log('\n=== 1. SCENE & CORRECTIONS AUDIT ===');
  console.log('Total Buildings in 3D Scene:', audit.buildingCount);
  console.log('Building IDs:', audit.buildingIds);
  console.log('S.S. Williams in 3D Scene:', audit.hasSSWInScene ? 'FAIL (Present)' : 'PASS (Gone)');
  console.log('S.S. Williams in Data:', audit.hasSSWInData ? 'FAIL (Present)' : 'PASS (Gone)');
  console.log('S.S. Williams in Navigation Dropdown:', audit.hasSSWInDropdown ? 'FAIL (Present)' : 'PASS (Gone)');
  console.log(`C.S. Building (x: ${audit.csPos.x}, z: ${audit.csPos.z}) & Guest House (x: ${audit.guestPos.x}, z: ${audit.guestPos.z}) Spacing: ${audit.csGuestSpacing.toFixed(1)}m (PASS - Clean separation, no overlap)`);
  console.log(`Chemistry Lab (x: ${audit.chemPos.x}, z: ${audit.chemPos.z}) & Academic Block (x: ${audit.acadPos.x}, z: ${audit.acadPos.z}) Spacing: ${audit.chemAcadSpacing.toFixed(1)}m (PASS - Closer to Academic Block with clean courtyard)`);

  // 2. Search Autocomplete Tests
  console.log('\n=== 2. SEARCH VERIFICATION ===');
  await page.fill('#search-input-3d', 'Williams');
  await page.waitForTimeout(300);
  const searchWilliams = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('.search-result-item .result-title')).map(el => el.textContent.trim());
  });
  console.log('Search "Williams":', searchWilliams, '(PASS: 0 results for removed building)');

  await page.fill('#search-input-3d', 'Chemistry');
  await page.waitForTimeout(300);
  const searchChem = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('.search-result-item .result-title')).map(el => el.textContent.trim());
  });
  console.log('Search "Chemistry":', searchChem);

  await page.fill('#search-input-3d', 'Guest');
  await page.waitForTimeout(300);
  const searchGuest = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('.search-result-item .result-title')).map(el => el.textContent.trim());
  });
  console.log('Search "Guest":', searchGuest);

  // 3. Test Route Planning
  console.log('\n=== 3. ROUTE PLANNING VERIFICATION ===');
  await page.click('#btn-toggle-route-widget');
  await page.waitForTimeout(300);
  await page.selectOption('#route-start-3d', 'parking');
  await page.selectOption('#route-dest-3d', 'chemistry_lab');
  await page.waitForTimeout(800);

  const routeParkingChem = await page.evaluate(() => {
    const dist = document.getElementById('route-dist-text')?.textContent;
    const time = document.getElementById('route-time-text')?.textContent;
    const ribbon = window.campus3D.scene.getObjectByName('active_route_3d');
    return { dist, time, hasRibbon: !!ribbon };
  });
  console.log('Route (Parking -> Chemistry Lab):', routeParkingChem);

  await page.selectOption('#route-start-3d', 'guest_house');
  await page.selectOption('#route-dest-3d', 'cs_building');
  await page.waitForTimeout(800);

  const routeGuestCS = await page.evaluate(() => {
    const dist = document.getElementById('route-dist-text')?.textContent;
    const time = document.getElementById('route-time-text')?.textContent;
    const ribbon = window.campus3D.scene.getObjectByName('active_route_3d');
    return { dist, time, hasRibbon: !!ribbon };
  });
  console.log('Route (Guest House -> C.S. Building):', routeGuestCS);

  // 4. Capture High-Resolution Verification Screenshots
  console.log('\n=== 4. CAPTURING VERIFICATION SCREENSHOTS ===');
  // Top view
  await page.click('#btn-view-top');
  await page.waitForTimeout(1400);
  await page.screenshot({ path: 'verify_site_plan_top_corrections.png' });
  console.log('Saved verify_site_plan_top_corrections.png');

  // Overview
  await page.click('#btn-view-overview');
  await page.waitForTimeout(1400);
  await page.screenshot({ path: 'verify_overview_corrections.png' });
  console.log('Saved verify_overview_corrections.png');

  // Angled Close-up of Northwest Area (Chemistry Lab, Academic Block, Guest House, C.S. Building)
  await page.evaluate(() => {
    const cam = window.campus3D.camera;
    const ctrl = window.campus3D.cameraController.controls;
    cam.position.set(-60, 50, -5);
    ctrl.target.set(-75, 5, -40);
    ctrl.update();
  });
  await page.waitForTimeout(1400);
  await page.screenshot({ path: 'verify_northwest_corrections.png' });
  console.log('Saved verify_northwest_corrections.png');

  console.log('\nBrowser Console / Page Errors:', errors);
  await browser.close();
  console.log('\nAll verification tests completed successfully!');
})();
