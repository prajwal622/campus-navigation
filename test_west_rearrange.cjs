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

  // 1. Verify building positions in 3D scene
  const positions = await page.evaluate(() => {
    const academic = window.campus3D.buildingGroups.get('academic_block');
    const seminar = window.campus3D.buildingGroups.get('seminar_hall');
    const swPavilion = window.campus3D.buildingGroups.get('sw_facility');

    return {
      academic: academic ? { x: academic.position.x, y: academic.position.y, z: academic.position.z } : null,
      seminar: seminar ? { x: seminar.position.x, y: seminar.position.y, z: seminar.position.z } : null,
      swPavilion: swPavilion ? { x: swPavilion.position.x, y: swPavilion.position.y, z: swPavilion.position.z } : null
    };
  });

  console.log('\n--- West Boundary Building Placement Inspection ---');
  console.log('Academic Block Position:', positions.academic);
  console.log('Seminar Hall Position:', positions.seminar);
  console.log('SW Pavilion Position:', positions.swPavilion);

  // Assertions:
  // West boundary wall is at x = -144 (inner face -143.8).
  // All three buildings must have their western edges close to -144 and inside it.
  const academicWestEdge = positions.academic.x - 20; // width 40 / 2
  const seminarWestEdge = positions.seminar.x - 19;   // width 38 / 2
  const swPavilionWestEdge = positions.swPavilion.x - 8; // width 16 / 2

  console.log(`Academic Block West Edge: ${academicWestEdge} (Wall is at -144)`);
  console.log(`Seminar Hall West Edge: ${seminarWestEdge} (Wall is at -144)`);
  console.log(`SW Pavilion West Edge: ${swPavilionWestEdge} (Wall is at -144)`);

  const allWithinBoundary = academicWestEdge >= -144 && seminarWestEdge >= -144 && swPavilionWestEdge >= -144;
  const allAlignedNearLeftBorder = academicWestEdge <= -140 && seminarWestEdge <= -140 && swPavilionWestEdge <= -140;

  console.log('All three buildings within campus boundary:', allWithinBoundary);
  console.log('All three buildings aligned at extreme left border (<= -140):', allAlignedNearLeftBorder);

  // 2. Capture Top View (Site Plan)
  console.log('\n1. Capturing Site Plan (Top View)...');
  await page.click('#btn-view-top');
  await page.waitForTimeout(1400);
  await page.screenshot({ path: 'west_rearranged_site_plan.png' });
  await page.screenshot({ path: 'current_site_plan.png' });
  console.log('Saved west_rearranged_site_plan.png');

  // 3. Capture Angled 3D Isometric View from South-West looking at the extreme left alignment
  console.log('\n2. Capturing 3D Angled View of Left Boundary Alignment...');
  await page.evaluate(() => {
    const cam = window.campus3D.camera;
    const ctrl = window.campus3D.cameraController.controls;
    cam.position.set(-110, 85, 140);
    ctrl.target.set(-115, 8, 40);
    ctrl.update();
  });
  await page.waitForTimeout(1200);
  await page.screenshot({ path: 'west_rearranged_3d_angle.png' });
  await page.screenshot({ path: 'current_user_angle.png' });
  console.log('Saved west_rearranged_3d_angle.png');

  // 4. Capture Ground-level View looking West at Academic Block & Seminar Hall
  console.log('\n3. Capturing Ground Perspective looking West at Academic Block & Seminar Hall...');
  await page.evaluate(() => {
    const cam = window.campus3D.camera;
    const ctrl = window.campus3D.cameraController.controls;
    cam.position.set(-45, 14, 25);
    ctrl.target.set(-120, 12, 25);
    ctrl.update();
  });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'west_facade_ground_view.png' });
  console.log('Saved west_facade_ground_view.png');

  // 5. Capture SW Pavilion Corner View
  console.log('\n4. Capturing SW Pavilion Corner View...');
  await page.evaluate(() => {
    const cam = window.campus3D.camera;
    const ctrl = window.campus3D.cameraController.controls;
    cam.position.set(-110, 18, 105);
    ctrl.target.set(-134, 4, 74);
    ctrl.update();
  });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'sw_pavilion_corner_view.png' });
  console.log('Saved sw_pavilion_corner_view.png');

  // 6. Test Walking Route from Main Gate to Academic Block
  console.log('\n5. Testing Route to Academic Block...');
  await page.click('#btn-toggle-route-widget');
  await page.waitForTimeout(400);
  await page.selectOption('#route-start-3d', 'main_entrance_gate');
  await page.selectOption('#route-dest-3d', 'academic_block');
  await page.waitForTimeout(1000);

  const routeMetrics = await page.evaluate(() => {
    const dist = document.getElementById('route-dist-text').textContent;
    const time = document.getElementById('route-time-text').textContent;
    const steps = Array.from(document.querySelectorAll('.route-step-item')).map(s => s.textContent.trim());
    return { dist, time, steps };
  });
  console.log('Route to Academic Block:', routeMetrics);

  // 7. Full 3D Campus Overview
  await page.click('#btn-view-overview');
  await page.waitForTimeout(1200);
  await page.screenshot({ path: 'campus_3d_final_overview.png' });
  console.log('Saved campus_3d_final_overview.png');

  console.log('\nConsole Errors:', errors);
  if (errors.length === 0 && allWithinBoundary && allAlignedNearLeftBorder) {
    console.log('ALL PLACEMENT AND ALIGNMENT REQUIREMENTS MET PERFECTLY!');
  }

  await browser.close();
})();
