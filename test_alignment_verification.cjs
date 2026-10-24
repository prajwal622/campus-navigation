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

  // 1. Verify 3D Scene Objects & Coordinates
  const sceneAudit = await page.evaluate(() => {
    const rnShetty = window.campus3D.buildingGroups.get('rn_shetty_polytechnic');
    const northWorkshop = window.campus3D.buildingGroups.get('northeast_poly_block');
    const ground = window.campus3D.buildingGroups.get('central_ground');
    const gate = window.campus3D.buildingGroups.get('main_entrance_gate');

    // Check environment objects
    const env = window.campus3D.scene.getObjectByName('campus_environment');
    let hasSouthRoad = false;
    let hasSnehatthiRoad = false;
    let hasSouthRoadSign = false;

    if (env) {
      env.traverse(child => {
        if (child.isMesh && child.geometry && child.geometry.type === 'BoxGeometry') {
          const params = child.geometry.parameters;
          // South road was 280 x 0.08 x 14
          if (params && params.width >= 250 && params.depth === 14) {
            hasSouthRoad = true;
          }
          if (params && params.width === 14 && params.depth === 220) {
            hasSnehatthiRoad = true;
          }
        }
      });
    }

    // Check building registered names
    const registeredIds = Array.from(window.campus3D.buildingGroups.keys());
    const hasHighwayBuilding = registeredIds.includes('polytechnic_road');

    return {
      rnShetty: rnShetty ? {
        pos: { x: rnShetty.position.x, y: rnShetty.position.y, z: rnShetty.position.z },
        rotY: rnShetty.rotation.y
      } : null,
      northWorkshop: northWorkshop ? {
        pos: { x: northWorkshop.position.x, y: northWorkshop.position.y, z: northWorkshop.position.z },
        rotY: northWorkshop.rotation.y
      } : null,
      ground: ground ? {
        pos: { x: ground.position.x, y: ground.position.y, z: ground.position.z }
      } : null,
      hasSouthRoad,
      hasSnehatthiRoad,
      hasHighwayBuilding
    };
  });

  console.log('\n--- 3D Scene Inspection Results ---');
  console.log('RN Shetty Info:', sceneAudit.rnShetty);
  console.log('North Workshop Info:', sceneAudit.northWorkshop);
  console.log('Central Ground Info:', sceneAudit.ground);
  console.log('Main Black Highway removed from 3D scene:', !sceneAudit.hasSouthRoad);
  console.log('Highway polytechnic_road removed from buildings list:', !sceneAudit.hasHighwayBuilding);
  console.log('Snehatthi Marg avenue preserved:', sceneAudit.hasSnehatthiRoad);

  // Assertions for RN Shetty
  const rnShettyWestEdge = sceneAudit.rnShetty.pos.x - 20; // width 40 / 2
  const rnShettyEastEdge = sceneAudit.rnShetty.pos.x + 20;
  console.log(`\nRN Shetty Longest Side (depth=80) Rotation Y: ${sceneAudit.rnShetty.rotY} (should be 0)`);
  console.log(`RN Shetty West Edge: ${rnShettyWestEdge} (Central Ground track is at x = 50)`);
  console.log(`RN Shetty East Edge: ${rnShettyEastEdge} (Must be inside campus layout <= 140)`);
  const rnShettyAligned = sceneAudit.rnShetty.rotY === 0 && rnShettyWestEdge >= 50 && rnShettyWestEdge <= 55 && rnShettyEastEdge <= 100;
  console.log('RN Shetty successfully aligned with ground boundary and inside campus:', rnShettyAligned);

  // Assertions for North Workshop
  console.log(`\nNorth Workshop Longest Side (width=44) Rotation Y: ${sceneAudit.northWorkshop.rotY} (should be 0)`);
  console.log(`North Workshop Position: (${sceneAudit.northWorkshop.pos.x}, ${sceneAudit.northWorkshop.pos.z})`);
  const northWorkshopAligned = sceneAudit.northWorkshop.rotY === 0 && sceneAudit.northWorkshop.pos.z <= -45;
  console.log('North Workshop successfully aligned in northeast quadrant facing grounds:', northWorkshopAligned);

  // 2. Capture Top-down Site Plan View
  console.log('\n1. Capturing Updated Site Plan (Top-Down View)...');
  await page.click('#btn-view-top');
  await page.waitForTimeout(1400);
  await page.screenshot({ path: 'updated_site_plan.png' });
  await page.screenshot({ path: '3d_top_plan.png' });
  console.log('Saved updated_site_plan.png & 3d_top_plan.png');

  // 3. Capture 3D Overview Angle
  console.log('\n2. Capturing 3D Overview View...');
  await page.click('#btn-view-overview');
  await page.waitForTimeout(1400);
  await page.screenshot({ path: 'campus_3d_final_overview.png' });
  await page.screenshot({ path: '3d_overview.png' });
  console.log('Saved campus_3d_final_overview.png & 3d_overview.png');

  // 4. Capture RN Shetty alignment from Central Ground
  console.log('\n3. Capturing Close-up from Central Ground looking East at RN Shetty...');
  await page.evaluate(() => {
    const cam = window.campus3D.camera;
    const ctrl = window.campus3D.cameraController.controls;
    cam.position.set(0, 16, 5);  // Center of Ground
    ctrl.target.set(72, 8, 5);   // Center of RN Shetty west facade
    ctrl.update();
  });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'rn_shetty_from_ground.png' });
  console.log('Saved rn_shetty_from_ground.png');

  // 5. Capture North Workshop alignment from Central Ground
  console.log('\n4. Capturing Close-up from Central Ground looking Northeast at North Workshop...');
  await page.evaluate(() => {
    const cam = window.campus3D.camera;
    const ctrl = window.campus3D.cameraController.controls;
    cam.position.set(10, 16, -10);  // Northeast area of Ground
    ctrl.target.set(56, 8, -52);    // Center of North Workshop
    ctrl.update();
  });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'north_workshop_view.png' });
  console.log('Saved north_workshop_view.png');

  // 6. Capture South Entrance without Black Highway
  console.log('\n5. Capturing South Entrance & Parking Plaza (showing removed black highway)...');
  await page.evaluate(() => {
    const cam = window.campus3D.camera;
    const ctrl = window.campus3D.cameraController.controls;
    cam.position.set(-4, 25, 115); // Elevated south view looking towards main gate & parking
    ctrl.target.set(-4, 4, 70);
    ctrl.update();
  });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'parking_area_view.png' });
  console.log('Saved parking_area_view.png');

  // 7. Verify Navigation to RN Shetty & North Workshop
  console.log('\n6. Testing Route Navigation from Main Gate to RN Shetty...');
  await page.click('#btn-toggle-route-widget');
  await page.waitForTimeout(400);
  await page.selectOption('#route-start-3d', 'main_entrance_gate');
  await page.selectOption('#route-dest-3d', 'rn_shetty_polytechnic');
  await page.waitForTimeout(1000);

  const rnShettyRoute = await page.evaluate(() => {
    const dist = document.getElementById('route-dist-text').textContent;
    const time = document.getElementById('route-time-text').textContent;
    const steps = Array.from(document.querySelectorAll('.route-step-item')).map(s => s.textContent.trim());
    return { dist, time, stepsCount: steps.length, steps };
  });
  console.log('Route to RN Shetty:', rnShettyRoute);
  await page.screenshot({ path: '3d_walking_route.png' });
  console.log('Saved 3d_walking_route.png');

  console.log('\n7. Testing Route Navigation from Main Gate to North Workshop...');
  await page.selectOption('#route-dest-3d', 'northeast_poly_block');
  await page.waitForTimeout(1000);

  const northWorkshopRoute = await page.evaluate(() => {
    const dist = document.getElementById('route-dist-text').textContent;
    const time = document.getElementById('route-time-text').textContent;
    const steps = Array.from(document.querySelectorAll('.route-step-item')).map(s => s.textContent.trim());
    return { dist, time, stepsCount: steps.length };
  });
  console.log('Route to North Workshop:', northWorkshopRoute);

  console.log('\nConsole Errors encountered:', errors);
  if (errors.length === 0 && rnShettyAligned && northWorkshopAligned && !sceneAudit.hasSouthRoad) {
    console.log('>>> ALL VERIFICATION CHECKS PASSED WITH 100% SUCCESS! <<<');
  }

  await browser.close();
})();
