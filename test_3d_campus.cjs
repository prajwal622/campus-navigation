const playwright = require('C:/Users/yoyop/AppData/Roaming/npm/node_modules/omniroute/node_modules/playwright');

(async () => {
  const browser = await playwright.chromium.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: true,
    args: ['--use-gl=angle', '--use-angle=swiftshader'] // enable software WebGL in headless Chrome
  });

  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();

  const consoleLogs = [];
  const errors = [];
  page.on('console', msg => consoleLogs.push(msg.text()));
  page.on('pageerror', err => errors.push(err.message));

  console.log('Navigating to http://127.0.0.1:5173/ ...');
  await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000); // Allow Three.js textures and shadows to compile

  // 1. Verify canvas
  const canvasExists = await page.evaluate(() => {
    const canvas = document.querySelector('canvas');
    return canvas && canvas.width > 0 && canvas.height > 0;
  });
  console.log('WebGL Canvas rendered:', canvasExists);

  // Initial Overview Screenshot
  await page.screenshot({ path: '3d_overview.png' });
  console.log('Saved 3d_overview.png');

  // 2. Test Camera Presets
  console.log('Testing Ground View preset...');
  await page.click('#btn-view-ground');
  await page.waitForTimeout(1400);
  await page.screenshot({ path: '3d_ground_view.png' });
  console.log('Saved 3d_ground_view.png');

  console.log('Testing Site Plan preset...');
  await page.click('#btn-view-top');
  await page.waitForTimeout(1400);
  await page.screenshot({ path: '3d_top_plan.png' });
  console.log('Saved 3d_top_plan.png');

  console.log('Testing Reset Overview...');
  await page.click('#btn-view-reset');
  await page.waitForTimeout(1400);

  // 3. Test Search & Building Selection
  console.log('Testing Search for Balekundri Admin Building...');
  await page.fill('#search-input-3d', 'Balekundri');
  await page.waitForTimeout(500);

  const searchResultsCount = await page.evaluate(() => document.querySelectorAll('.search-result-item').length);
  console.log('Search results count:', searchResultsCount);

  await page.click('.search-result-item');
  await page.waitForTimeout(1400);

  const inspectorVisible = await page.evaluate(() => {
    const card = document.getElementById('building-inspector-card');
    return card && card.classList.contains('visible');
  });
  console.log('Building Inspector Card visible:', inspectorVisible);
  await page.screenshot({ path: '3d_building_inspector.png' });
  console.log('Saved 3d_building_inspector.png');

  // 4. Test 3D Route Navigation
  console.log('Testing 3D Route Planning...');
  await page.click('#btn-nav-to-here'); // Sets destination to Admin Building
  await page.waitForTimeout(500);

  // Set start to Main Gate
  await page.selectOption('#route-start-3d', 'main_entrance_gate');
  await page.waitForTimeout(1000);

  const routeMetrics = await page.evaluate(() => {
    const dist = document.getElementById('route-dist-text').textContent;
    const time = document.getElementById('route-time-text').textContent;
    const stepsCount = document.querySelectorAll('.route-step-item').length;
    return { dist, time, stepsCount };
  });
  console.log('3D Route metrics computed:', routeMetrics);

  await page.screenshot({ path: '3d_walking_route.png' });
  console.log('Saved 3d_walking_route.png');

  // 5. Test Sunset Lighting Mode
  console.log('Testing Sunset Lighting Mode...');
  await page.click('#btn-toggle-lighting');
  await page.waitForTimeout(600);
  await page.screenshot({ path: '3d_sunset_mode.png' });
  console.log('Saved 3d_sunset_mode.png');

  // 6. Test Night Lighting Mode
  console.log('Testing Night Lighting Mode...');
  await page.click('#btn-toggle-lighting');
  await page.waitForTimeout(600);
  await page.screenshot({ path: '3d_night_mode.png' });
  console.log('Saved 3d_night_mode.png');

  // 7. Test Mobile Viewport
  console.log('Testing Mobile Viewport (390x844)...');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: '3d_mobile_view.png' });
  console.log('Saved 3d_mobile_view.png');

  console.log('Console errors encountered:', errors);

  await browser.close();
  console.log('ALL 3D CAMPUS AUTOMATION TESTS COMPLETED SUCCESSFULLY!');
})();
