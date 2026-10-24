const playwright = require('C:/Users/yoyop/AppData/Roaming/npm/node_modules/omniroute/node_modules/playwright');

(async () => {
  const browser = await playwright.chromium.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: true,
    args: ['--use-gl=angle', '--use-angle=swiftshader']
  });

  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();

  console.log('Navigating to http://127.0.0.1:5173/ ...');
  await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);

  // Capture close up of parking area from 4 different angles
  const angles = [
    { name: 'parking_south_elevated', pos: [-4, 30, 115], target: [-4, 0, 72] },
    { name: 'parking_southwest', pos: [-35, 25, 105], target: [-4, 0, 72] },
    { name: 'parking_southeast', pos: [25, 25, 105], target: [-4, 0, 72] },
    { name: 'parking_ground_level', pos: [-4, 4, 100], target: [-4, 2, 60] }
  ];

  for (const a of angles) {
    await page.evaluate((cfg) => {
      const cam = window.campus3D.camera;
      const ctrl = window.campus3D.cameraController.controls;
      cam.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
      ctrl.target.set(cfg.target[0], cfg.target[1], cfg.target[2]);
      ctrl.update();
    }, a);
    await page.waitForTimeout(600);
    await page.screenshot({ path: `${a.name}.png` });
    console.log(`Saved ${a.name}.png`);
  }

  // Also inspect what objects are in the scene around parking
  const parkingAudit = await page.evaluate(() => {
    const mainGate = window.campus3D.buildingGroups.get('main_entrance_gate');
    const env = window.campus3D.scene.getObjectByName('campus_environment');

    const bayLinesInfo = [];
    if (mainGate) {
      mainGate.traverse(c => {
        if (c.isMesh && c.geometry && c.geometry.type === 'BoxGeometry') {
          const p = c.geometry.parameters;
          if (p.width < 1.0 && p.depth >= 4.0) {
            bayLinesInfo.push({
              pos: { x: c.position.x, y: c.position.y, z: c.position.z },
              dim: { w: p.width, h: p.height, d: p.depth },
              mat: c.material.type,
              polygonOffset: c.material.polygonOffset,
              polygonOffsetFactor: c.material.polygonOffsetFactor
            });
          }
        }
      });
    }

    // Check walkways near z = 72
    const walkwaysNearParking = [];
    if (env) {
      env.traverse(c => {
        if (c.isMesh && (c.geometry.type === 'BoxGeometry' || c.geometry.type === 'CylinderGeometry')) {
          if (c.position.z >= 55 && c.position.z <= 90 && Math.abs(c.position.x) <= 35) {
            walkwaysNearParking.push({
              type: c.geometry.type,
              pos: { x: c.position.x, y: c.position.y, z: c.position.z },
              rotY: c.rotation.y,
              params: c.geometry.parameters
            });
          }
        }
      });
    }

    return { bayLinesInfo, walkwaysNearParking };
  });

  console.log('Bay Lines Count:', parkingAudit.bayLinesInfo.length);
  console.log('Bay Lines Sample:', parkingAudit.bayLinesInfo.slice(0, 3));
  console.log('Walkways Near Parking Count:', parkingAudit.walkwaysNearParking.length);
  console.log('Walkways Near Parking Details:', JSON.stringify(parkingAudit.walkwaysNearParking, null, 2));

  await browser.close();
})();
