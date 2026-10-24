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
  const sceneAudit = await page.evaluate(() => {
    const campus = window.campus3D;
    const ui = window.ui3D;
    if (!campus) return { error: 'window.campus3D not found' };

    const buildingIds = Array.from(campus.buildingGroups.keys());
    const dataBuildings = ui ? ui.buildings.map(b => b.id) : [];

    // Test Dijkstra routing for sample pairs
    const testPairs = [
      ['parking', 'academic_block'],
      ['parking', 'chemistry_lab'],
      ['parking', 'puc_building'],
      ['parking', 'girls_hostel'],
      ['academic_block', 'rn_shetty_auditorium'],
      ['chemistry_lab', 'puc_building']
    ];

    const routeResults = testPairs.map(([from, to]) => {
      const bFrom = ui.buildings.find(b => b.id === from);
      const bTo = ui.buildings.find(b => b.id === to);
      if (!bFrom || !bTo) return { from, to, error: 'building not found' };
      const route = ui.findDijkstraRoute(bFrom.nodeId, bTo.nodeId);
      return {
        from: bFrom.name,
        to: bTo.name,
        success: route.success,
        distanceMeters: route.distanceMeters,
        durationMinutes: route.durationMinutes,
        nodesCount: route.pathNodes ? route.pathNodes.length : 0
      };
    });

    return {
      buildingCount: buildingIds.length,
      buildingIds,
      dataBuildingsCount: dataBuildings.length,
      routeResults
    };
  });

  console.log('\n=== SCENE AUDIT ===');
  console.log('Building Groups in 3D Scene:', sceneAudit.buildingCount);
  console.log('Building IDs:', sceneAudit.buildingIds);
  console.log('\nSample Route Planning:');
  sceneAudit.routeResults.forEach(r => {
    console.log(`  ${r.from} -> ${r.to}: success=${r.success}, dist=${r.distanceMeters}m (~${r.durationMinutes} min), waypoints=${r.nodesCount}`);
  });

  // 2. Test Search functionality
  console.log('\n=== TESTING SEARCH & AUTOCOMPLETE ===');
  await page.fill('#search-input-3d', 'Chemistry');
  await page.waitForTimeout(400);
  const searchChem = await page.evaluate(() => {
    const items = Array.from(document.querySelectorAll('.search-result-item .result-title'));
    return items.map(el => el.textContent.trim());
  });
  console.log('Search "Chemistry":', searchChem);
  await page.screenshot({ path: 'verify_search_chemistry.png' });

  // 3. Test Inspector Selection
  console.log('\n=== TESTING BUILDING INSPECTOR ===');
  await page.evaluate(() => {
    window.campus3D.selectBuilding('chemistry_lab', true);
  });
  await page.waitForTimeout(600);
  const inspector = await page.evaluate(() => {
    const card = document.getElementById('building-inspector-card');
    const name = document.getElementById('inspector-bldg-name')?.textContent;
    const cat = document.getElementById('inspector-bldg-cat')?.textContent;
    const desc = document.getElementById('inspector-bldg-desc')?.textContent;
    return {
      visible: card?.classList.contains('visible'),
      name,
      cat,
      desc
    };
  });
  console.log('Inspector data for Chemistry Lab:', inspector);
  await page.screenshot({ path: 'verify_inspector_selected.png' });

  // 4. Test Route Widget & Visual Ribbon
  console.log('\n=== TESTING ROUTE NAVIGATION WIDGET ===');
  await page.click('#btn-toggle-route-widget');
  await page.waitForTimeout(400);
  await page.selectOption('#route-start-3d', 'parking');
  await page.selectOption('#route-dest-3d', 'chemistry_lab');
  await page.waitForTimeout(1000);

  const routeCard = await page.evaluate(() => {
    const dist = document.getElementById('route-dist-text')?.textContent;
    const time = document.getElementById('route-time-text')?.textContent;
    const ribbon = window.campus3D.scene.getObjectByName('active_route_3d');
    return { dist, time, hasRibbon: !!ribbon };
  });
  console.log('Active Route UI (Parking -> Chemistry Lab):', routeCard);
  await page.screenshot({ path: 'verify_navigation_route.png' });

  // 5. Test Camera Presets
  console.log('\n=== CAPTURING CAMERA PRESET SCREENSHOTS ===');
  await page.click('#btn-view-top');
  await page.waitForTimeout(1200);
  await page.screenshot({ path: 'verify_site_plan_top.png' });
  console.log('Saved verify_site_plan_top.png');

  await page.click('#btn-view-overview');
  await page.waitForTimeout(1200);
  await page.screenshot({ path: 'verify_overview_latest.png' });
  console.log('Saved verify_overview_latest.png');

  await page.click('#btn-view-ground');
  await page.waitForTimeout(1200);
  await page.screenshot({ path: 'verify_ground_view.png' });
  console.log('Saved verify_ground_view.png');

  console.log('\nErrors encountered:', errors);
  await browser.close();
  console.log('\nApp verification finished successfully!');
})();
