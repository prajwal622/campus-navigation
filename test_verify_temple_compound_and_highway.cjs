const playwright = require('C:/Users/yoyop/AppData/Roaming/npm/node_modules/omniroute/node_modules/playwright');

(async () => {
  console.log('Launching browser to verify Temple Compound, Highway, and Navigation...');
  const browser = await playwright.chromium.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: true,
    args: ['--use-gl=angle', '--use-angle=swiftshader']
  });

  const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } });
  const consoleLogs = [];
  const pageErrors = [];
  page.on('console', msg => consoleLogs.push(`[${msg.type()}] ${msg.text()}`));
  page.on('pageerror', err => pageErrors.push(err.message));

  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2500);

  // 1. Audit Scene Components
  const audit = await page.evaluate(() => {
    const c3D = window.campus3D;
    if (!c3D) return { error: 'window.campus3D not found' };

    const env = c3D.scene.getObjectByName('campus_environment');
    let hasTempleCompound = false;
    let hasHighway = false;

    if (env) {
      env.traverse(c => {
        if (c.name === 'temple_compound_precinct') hasTempleCompound = true;
        if (c.name === 'external_highway_group') hasHighway = true;
      });
    }

    const bldgKeys = Array.from(c3D.buildingGroups.keys());

    return {
      hasTempleCompound,
      hasHighway,
      totalBuildings: bldgKeys.length,
      bldgKeys
    };
  });

  console.log('Scene Audit:', JSON.stringify(audit, null, 2));

  // 2. Capture South Highway & Gate View
  await page.evaluate(() => {
    const c3D = window.campus3D;
    const ctrl = c3D.cameraController.controls;
    c3D.camera.position.set(-4, 22, 150);
    ctrl.target.set(-4, 6, 85);
    ctrl.update();
  });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'verify_south_highway_fixed.png' });
  console.log('Saved verify_south_highway_fixed.png');

  // 3. Capture Dedicated Temple Compound Closeup from South Gate Entrance
  await page.evaluate(() => {
    const c3D = window.campus3D;
    const ctrl = c3D.cameraController.controls;
    c3D.camera.position.set(-56, 16, 68);
    ctrl.target.set(-56, 4, 33);
    ctrl.update();
  });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'verify_temple_compound_entrance.png' });
  console.log('Saved verify_temple_compound_entrance.png');

  // 4. Capture Angled 3D Aerial View of Temple Compound
  await page.evaluate(() => {
    const c3D = window.campus3D;
    const ctrl = c3D.cameraController.controls;
    c3D.camera.position.set(-80, 28, 55);
    ctrl.target.set(-56, 4, 33);
    ctrl.update();
  });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'verify_temple_compound_aerial.png' });
  console.log('Saved verify_temple_compound_aerial.png');

  // 5. Test Route Planning to Temple 1
  console.log('Testing Route Planning from Main Gate to Temple 1...');
  await page.evaluate(() => {
    const ui = window.ui3D;
    const c3D = window.campus3D;
    // Trigger route from Main Gate / Parking to Temple 1
    if (ui && ui.planRoute) {
      ui.planRoute('parking', 'campus_temple_west');
    }
  });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: 'verify_route_to_temple1.png' });
  console.log('Saved verify_route_to_temple1.png');

  // 6. Capture Top-down Site Plan
  await page.evaluate(() => {
    const c3D = window.campus3D;
    const ctrl = c3D.cameraController.controls;
    c3D.camera.position.set(-10, 230, 10);
    ctrl.target.set(-10, 0, 10);
    ctrl.update();
  });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'verify_campus_site_plan_final.png' });
  console.log('Saved verify_campus_site_plan_final.png');

  // 7. Capture Overview 3D view
  await page.evaluate(() => {
    const c3D = window.campus3D;
    const ctrl = c3D.cameraController.controls;
    c3D.camera.position.set(-85, 95, 145);
    ctrl.target.set(0, 0, 0);
    ctrl.update();
  });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'verify_campus_overview_final.png' });
  console.log('Saved verify_campus_overview_final.png');

  console.log('\nPage Errors:', pageErrors.length === 0 ? 'None (0 errors)' : pageErrors);
  await browser.close();
  console.log('Verification Complete!');
})();
