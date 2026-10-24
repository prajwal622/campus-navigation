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

  // 1. Pathway Geometry & Node Audit
  const audit = await page.evaluate(() => {
    const buildings = window.campus3D.buildingGroups;
    const env = window.campus3D.scene.getObjectByName('campus_environment');

    // Walkway mesh count in environment
    let walkwayMeshes = 0;
    let curbMeshes = 0;
    if (env) {
      env.traverse(c => {
        if (c.isMesh && c.material) {
          if (c.material.name === 'matWalkway' || (c.material.color && c.material.color.getHex() === 0xf1f5f9)) {
            walkwayMeshes++;
          }
          if (c.material.name === 'matWalkwayBorder' || (c.material.color && c.material.color.getHex() === 0x94a3b8)) {
            curbMeshes++;
          }
        }
      });
    }

    // Ground & track bounds
    const ground = buildings.get('central_ground');
    let sportsFieldGroup = null;
    if (ground) {
      sportsFieldGroup = ground.children.find(c => c.name === 'sports_field_group');
    }

    // Check all building destination routing compatibility
    const ui3D = window.ui3D;
    const testDestinations = [
      'academic_block',
      'puc_building',
      'sports_pavilion',
      'central_ground',
      'admin_office',
      'cs_building',
      'girls_hostel',
      'rn_shetty_polytechnic',
      'northeast_poly_block',
      'bogale_building',
      'snehatthi_marg',
      'campus_temple_west',
      'campus_temple_east',
      'canteen',
      'seminar_hall',
      'sw_facility',
      'side_residence'
    ];

    const routingResults = [];
    testDestinations.forEach(dest => {
      const startBldg = window.ui3D.buildings.find(b => b.id === 'main_entrance_gate');
      const destBldg = window.ui3D.buildings.find(b => b.id === dest);
      const route = ui3D.findDijkstraRoute(startBldg.nodeId, destBldg.nodeId);
      routingResults.push({
        to: dest,
        success: route.success,
        distance: route.distanceMeters,
        pathLength: route.pathNodes ? route.pathNodes.length : 0
      });
    });

    return {
      walkwayMeshes,
      curbMeshes,
      routingResults
    };
  });

  console.log('\n=== PATHWAY & NAVIGATION AUDIT ===');
  console.log('Walkway Meshes Rendered:', audit.walkwayMeshes);
  console.log('Walkway Curb Meshes Rendered:', audit.curbMeshes);
  console.log('\nRoute Planning Tests (from Main Gate):');
  let allRoutesPassed = true;
  audit.routingResults.forEach(r => {
    console.log(`  -> ${r.to.padEnd(24)}: success=${r.success}, dist=${r.distance}m, nodes=${r.pathLength}`);
    if (!r.success) allRoutesPassed = false;
  });
  console.log('All 12 Destination Routes Connected & Solvable:', allRoutesPassed);

  // 2. High Resolution Top-Down Site Plan
  console.log('\nCapturing High-Resolution Visuals...');
  await page.click('#btn-view-top');
  await page.waitForTimeout(1500);
  await page.screenshot({ path: 'updated_site_plan.png' });
  await page.screenshot({ path: '3d_top_plan.png' });
  console.log('  Saved updated_site_plan.png');

  // 3. 3D Overview Angle
  await page.click('#btn-view-overview');
  await page.waitForTimeout(1500);
  await page.screenshot({ path: 'campus_3d_final_overview.png' });
  await page.screenshot({ path: '3d_overview.png' });
  console.log('  Saved campus_3d_final_overview.png');

  // 4. Ground Promenade & Sports Field Close-Up View
  await page.evaluate(() => {
    const cam = window.campus3D.camera;
    const ctrl = window.campus3D.cameraController.controls;
    cam.position.set(-4, 45, 95);
    ctrl.target.set(-4, 0, 10);
    ctrl.update();
  });
  await page.waitForTimeout(1200);
  await page.screenshot({ path: 'ground_promenade_view.png' });
  console.log('  Saved ground_promenade_view.png');

  // 5. West Promenade, Temples, Canteen and Academic boulevard view
  await page.evaluate(() => {
    const cam = window.campus3D.camera;
    const ctrl = window.campus3D.cameraController.controls;
    cam.position.set(-75, 45, 80);
    ctrl.target.set(-70, 0, 20);
    ctrl.update();
  });
  await page.waitForTimeout(1200);
  await page.screenshot({ path: 'west_promenade_view.png' });
  console.log('  Saved west_promenade_view.png');

  // 6. Test Active Navigation Visualization Ribbon
  console.log('\nTesting Route Ribbon Visualization...');
  await page.click('#btn-toggle-route-widget');
  await page.waitForTimeout(400);
  await page.selectOption('#route-start-3d', 'main_entrance_gate');
  await page.selectOption('#route-dest-3d', 'academic_block');
  await page.waitForTimeout(1200);

  const routeStatus = await page.evaluate(() => {
    const dist = document.getElementById('route-dist-text').textContent;
    const time = document.getElementById('route-time-text').textContent;
    const ribbon = window.campus3D.scene.getObjectByName('route_ribbon_mesh');
    const startPin = window.campus3D.scene.getObjectByName('route_start_pin');
    const destPin = window.campus3D.scene.getObjectByName('route_dest_pin');
    return { dist, time, hasRibbon: !!ribbon, hasStartPin: !!startPin, hasDestPin: !!destPin };
  });
  console.log('  Active Route (Gate -> Academic Block):', routeStatus);
  await page.screenshot({ path: 'route_to_academic_ribbon.png' });
  console.log('  Saved route_to_academic_ribbon.png');

  console.log('\nErrors encountered:', errors);
  await browser.close();
  console.log('\nTest completed successfully.');
})();
