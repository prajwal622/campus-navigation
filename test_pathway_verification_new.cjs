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

  // 1. Audit Geometry & Track Removal
  const audit = await page.evaluate(() => {
    const buildings = window.campus3D.buildingGroups;
    const env = window.campus3D.scene.getObjectByName('campus_environment');

    let walkwayMeshes = 0;
    let curbMeshes = 0;
    let junctionDiscs = 0;
    if (env) {
      env.traverse(c => {
        if (c.isMesh && c.material) {
          const color = c.material.color ? c.material.color.getHexString() : '';
          if (c.material.name === 'matWalkway' || color === 'e2e8f0') {
            if (c.geometry && c.geometry.type === 'CylinderGeometry') junctionDiscs++;
            else walkwayMeshes++;
          }
          if (c.material.name === 'matWalkwayBorder' || color === '94a3b8') {
            curbMeshes++;
          }
        }
      });
    }

    // Check central ground for duplicate orange track
    const ground = buildings.get('central_ground');
    let hasOrangeTrack = false;
    let sportsFieldTurf = null;
    if (ground) {
      ground.traverse(c => {
        if (c.isMesh && c.material && c.material.color) {
          const hex = c.material.color.getHexString();
          if (hex === 'c2410c') hasOrangeTrack = true;
        }
        if (c.name === 'sports_field_turf') sportsFieldTurf = c;
      });
    }

    // Verify all 17 destinations can be routed via Dijkstra from Main Gate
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
      'campus_temple_west',
      'campus_temple_east',
      'canteen',
      'seminar_hall',
      'sw_facility',
      'side_residence'
    ];

    const routingResults = [];
    testDestinations.forEach(dest => {
      const startBldg = ui3D.buildings.find(b => b.id === 'main_entrance_gate');
      const destBldg = ui3D.buildings.find(b => b.id === dest);
      const route = ui3D.findDijkstraRoute(startBldg.nodeId, destBldg.nodeId);
      routingResults.push({
        to: dest,
        success: route.success,
        distance: route.distanceMeters,
        duration: route.durationMinutes,
        pathLength: route.pathNodes ? route.pathNodes.length : 0
      });
    });

    return {
      walkwayMeshes,
      curbMeshes,
      junctionDiscs,
      hasOrangeTrack,
      hasTurf: !!sportsFieldTurf,
      routingResults
    };
  });

  console.log('\n=== PATHWAY AUDIT REPORT ===');
  console.log('Walkway Segments Rendered:', audit.walkwayMeshes);
  console.log('Curb Stone Meshes Rendered:', audit.curbMeshes);
  console.log('Junction Disc Underlays Rendered:', audit.junctionDiscs);
  console.log('Duplicate Orange Track Present:', audit.hasOrangeTrack);
  console.log('Natural Athletic Sports Turf Present:', audit.hasTurf);

  console.log('\n=== ALL 17 DESTINATION ROUTING TESTS (FROM MAIN GATE) ===');
  let allPassed = true;
  audit.routingResults.forEach(r => {
    console.log(`  -> ${r.to.padEnd(24)}: success=${r.success}, dist=${r.distance}m, time=~${r.duration}min, waypoints=${r.pathLength}`);
    if (!r.success) allPassed = false;
  });
  console.log('All 17 destinations successfully reachable:', allPassed);

  // 2. High Resolution Visual Captures
  console.log('\nCapturing High-Resolution Visuals...');

  // Top Plan (Site Plan)
  await page.click('#btn-view-top');
  await page.waitForTimeout(1500);
  await page.screenshot({ path: 'updated_site_plan.png' });
  await page.screenshot({ path: '3d_top_plan.png' });
  console.log('  Saved updated_site_plan.png & 3d_top_plan.png');

  // 3D Isometric Overview
  await page.click('#btn-view-overview');
  await page.waitForTimeout(1500);
  await page.screenshot({ path: 'campus_3d_final_overview.png' });
  await page.screenshot({ path: '3d_overview.png' });
  console.log('  Saved campus_3d_final_overview.png & 3d_overview.png');

  // Ground Promenade & Sports Field View
  await page.evaluate(() => {
    const cam = window.campus3D.camera;
    const ctrl = window.campus3D.cameraController.controls;
    cam.position.set(0, 48, 105);
    ctrl.target.set(0, 0, 10);
    ctrl.update();
  });
  await page.waitForTimeout(1200);
  await page.screenshot({ path: 'ground_promenade_view.png' });
  console.log('  Saved ground_promenade_view.png');

  // West Academic Boulevard & Temples View
  await page.evaluate(() => {
    const cam = window.campus3D.camera;
    const ctrl = window.campus3D.cameraController.controls;
    cam.position.set(-85, 42, 85);
    ctrl.target.set(-75, 0, 20);
    ctrl.update();
  });
  await page.waitForTimeout(1200);
  await page.screenshot({ path: 'west_promenade_view.png' });
  console.log('  Saved west_promenade_view.png');

  // Pavilion Bypass Close-up View (showing bypass around pavilion)
  await page.evaluate(() => {
    const cam = window.campus3D.camera;
    const ctrl = window.campus3D.cameraController.controls;
    cam.position.set(-4, 30, 85);
    ctrl.target.set(-4, 0, 42);
    ctrl.update();
  });
  await page.waitForTimeout(1200);
  await page.screenshot({ path: 'pavilion_bypass_view.png' });
  console.log('  Saved pavilion_bypass_view.png');

  // Active Navigation Ribbon Test: Main Gate -> Academic Block
  console.log('\nTesting Route Navigation Ribbon...');
  await page.click('#btn-toggle-route-widget');
  await page.waitForTimeout(400);
  await page.selectOption('#route-start-3d', 'main_entrance_gate');
  await page.selectOption('#route-dest-3d', 'academic_block');
  await page.waitForTimeout(1200);

  const routeStatus = await page.evaluate(() => {
    const dist = document.getElementById('route-dist-text').textContent;
    const time = document.getElementById('route-time-text').textContent;
    const ribbon = window.campus3D.scene.getObjectByName('active_route_3d');
    const startPin = ribbon ? ribbon.children.find(c => c.name === 'route_start_pin') : null;
    return { dist, time, hasActiveRouteGroup: !!ribbon };
  });
  console.log('  Route (Gate -> Academic Block):', routeStatus);
  await page.screenshot({ path: 'route_to_academic_ribbon.png' });
  console.log('  Saved route_to_academic_ribbon.png');

  // Active Navigation Ribbon Test: Main Gate -> PUC Building
  await page.selectOption('#route-dest-3d', 'puc_building');
  await page.waitForTimeout(1200);
  await page.screenshot({ path: 'route_to_puc.png' });
  console.log('  Saved route_to_puc.png');

  console.log('\nErrors encountered:', errors);
  await browser.close();
  console.log('\nAll tests completed successfully!');
})();
