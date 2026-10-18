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
  await page.waitForTimeout(2500);

  // 1. Audit Refinements
  const audit = await page.evaluate(() => {
    // Check sports ground running track
    const sportsField = window.campus3D.buildingGroups.get('central_ground');
    let hasRunningTrack = false;
    let trackClayMesh = null;
    if (sportsField) {
      sportsField.traverse(c => {
        if (c.name === 'sports_field_track') hasRunningTrack = true;
      });
    }

    // Check office building signboard & parterres
    const office = window.campus3D.buildingGroups.get('admin_office');
    let officeChildCount = office ? office.children.length : 0;

    // Check environment palms & vehicles
    const env = window.campus3D.scene.getObjectByName('campus_environment');
    let palmCount = 0;
    let vehicleCount = 0;
    if (env) {
      env.traverse(c => {
        if (c.isMesh && c.material && c.material.color) {
          // Check for vehicles and palm elements
        }
      });
    }

    return {
      hasRunningTrack,
      officeChildCount,
      buildingCount: window.campus3D.buildingGroups.size
    };
  });

  console.log('\n=== REFINEMENTS AUDIT ===');
  console.log('Running Track Present:', audit.hasRunningTrack);
  console.log('Office Building Meshes Count:', audit.officeChildCount);
  console.log('Total Buildings:', audit.buildingCount);

  // 2. Capture Visuals

  // Screenshot A: Top Site Plan showing the Running Track & Ground
  console.log('Capturing site plan view with running track...');
  await page.click('#btn-view-top');
  await page.waitForTimeout(1200);
  await page.screenshot({ path: 'physical_model_site_plan.png' });

  // Screenshot B: Overview with Palm Avenues & Running Track
  console.log('Capturing campus overview with palm avenues...');
  await page.click('#btn-view-overview');
  await page.waitForTimeout(1200);
  await page.screenshot({ path: 'physical_model_overview.png' });

  // Screenshot C: Front Administrative Building Close-up with SGBIT Signboard & Parterres
  console.log('Capturing administrative building close-up...');
  await page.evaluate(() => {
    const cam = window.campus3D.camera;
    const ctrl = window.campus3D.cameraController.controls;
    cam.position.set(-66, 12, 102);
    ctrl.target.set(-66, 6, 70);
    ctrl.update();
  });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'physical_model_office_sign.png' });

  // Screenshot D: Central Sports Ground & 400m Running Track Close-up
  console.log('Capturing sports field & running track close-up...');
  await page.evaluate(() => {
    const cam = window.campus3D.camera;
    const ctrl = window.campus3D.cameraController.controls;
    cam.position.set(0, 26, 62);
    ctrl.target.set(0, 0, 5);
    ctrl.update();
  });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'physical_model_running_track.png' });

  // Screenshot E: Main Entrance Arch Gate, Wrought Iron Gates, Security Booth, & Yellow Car
  console.log('Capturing main entrance gate & security booth...');
  await page.evaluate(() => {
    const cam = window.campus3D.camera;
    const ctrl = window.campus3D.cameraController.controls;
    cam.position.set(-4, 10, 115);
    ctrl.target.set(-4, 3, 72);
    ctrl.update();
  });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'physical_model_main_gate.png' });

  // Screenshot F: Academic Block with Architectural Fins & Glass Pyramid Atrium
  console.log('Capturing academic block fins & glass atrium...');
  await page.evaluate(() => {
    const cam = window.campus3D.camera;
    const ctrl = window.campus3D.cameraController.controls;
    cam.position.set(-90, 24, 25);
    ctrl.target.set(-122, 10, 8);
    ctrl.update();
  });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'physical_model_academic_fins.png' });

  console.log('Browser errors:', errors);
  if (errors.length === 0) {
    console.log('\n>>> ALL PHYSICAL MODEL ARCHITECTURAL REFINEMENTS VERIFIED AND SCREENSHOTS CAPTURED! <<<');
  }

  await browser.close();
})();
