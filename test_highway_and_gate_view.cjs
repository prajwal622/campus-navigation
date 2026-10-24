const playwright = require('C:/Users/yoyop/AppData/Roaming/npm/node_modules/omniroute/node_modules/playwright');

(async () => {
  const browser = await playwright.chromium.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: true,
    args: ['--use-gl=angle', '--use-angle=swiftshader']
  });

  const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } });
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // Position camera to look directly at the South Highway and SGBIT Entrance Gate
  await page.evaluate(() => {
    const c3D = window.campus3D;
    const ctrl = c3D.cameraController.controls;
    c3D.camera.position.set(-4, 24, 155);
    ctrl.target.set(-4, 6, 85);
    ctrl.update();
  });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'verify_south_highway_and_gate.png' });
  console.log('Saved verify_south_highway_and_gate.png');

  // Position camera from an elevated angled view of the South entrance and highway
  await page.evaluate(() => {
    const c3D = window.campus3D;
    const ctrl = c3D.cameraController.controls;
    c3D.camera.position.set(-85, 45, 145);
    ctrl.target.set(-4, 4, 80);
    ctrl.update();
  });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'verify_south_highway_elevated.png' });
  console.log('Saved verify_south_highway_elevated.png');

  await browser.close();
})();
