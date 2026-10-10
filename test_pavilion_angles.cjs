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
  await page.waitForTimeout(2000);

  // 1. Pavilion Front (looking South from Ground into the spectator bleachers)
  console.log('1. Capturing Pavilion Front from Sports Ground...');
  await page.evaluate(() => {
    const cam = window.campus3D.camera;
    const ctrl = window.campus3D.cameraController.controls;
    cam.position.set(-4, 6, 12); // On the field looking south
    ctrl.target.set(-4, 5, 42);   // Towards pavilion center
    ctrl.update();
  });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'pavilion_front_from_ground.png' });
  console.log('Saved pavilion_front_from_ground.png');

  // 2. Pavilion Rear (looking North from Parking Plaza at rear entrance)
  console.log('2. Capturing Pavilion Rear from Parking Plaza...');
  await page.evaluate(() => {
    const cam = window.campus3D.camera;
    const ctrl = window.campus3D.cameraController.controls;
    cam.position.set(-4, 5, 68); // In parking plaza looking north
    ctrl.target.set(-4, 4, 42);  // Towards pavilion rear
    ctrl.update();
  });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'pavilion_rear_from_parking.png' });
  console.log('Saved pavilion_rear_from_parking.png');

  // 3. CS Building Front Facade (looking North from Ground)
  console.log('3. Capturing CS Building Front Facade from Ground...');
  await page.evaluate(() => {
    const cam = window.campus3D.camera;
    const ctrl = window.campus3D.cameraController.controls;
    cam.position.set(-28, 8, -8);  // On ground looking north
    ctrl.target.set(-28, 8, -44);  // At CS building center
    ctrl.update();
  });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'cs_building_front.png' });
  console.log('Saved cs_building_front.png');

  // 4. Office Building Front Facade (looking North from South Road/Driveway)
  console.log('4. Capturing Office Building Front Facade from South...');
  await page.evaluate(() => {
    const cam = window.campus3D.camera;
    const ctrl = window.campus3D.cameraController.controls;
    cam.position.set(-66, 8, 108); // On south driveway looking north
    ctrl.target.set(-66, 6, 70);   // At Office building center
    ctrl.update();
  });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'office_building_front.png' });
  console.log('Saved office_building_front.png');

  // 5. High Angle 3D Isometric View
  console.log('5. Capturing High Angle 3D Overview...');
  await page.evaluate(() => {
    window.campus3D.cameraController.setOverviewView(false);
  });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'campus_3d_final_overview.png' });
  console.log('Saved campus_3d_final_overview.png');

  await browser.close();
  console.log('All camera angles verified and saved successfully!');
})();
