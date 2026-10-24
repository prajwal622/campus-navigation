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
  page.on('console', msg => consoleLogs.push(`[${msg.type()}] ${msg.text()}`));
  page.on('pageerror', err => errors.push(err.message));

  console.log('Navigating to http://localhost:5173/ ...');
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  const sceneInfo = await page.evaluate(() => {
    const bldgs = Array.from(window.campus3D.buildingGroups.keys());
    const meshes = window.campus3D.interactiveMeshes.length;
    const labels = window.campus3D.labelsGroup ? window.campus3D.labelsGroup.children.length : 0;
    
    // Check environment meshes
    const env = window.campus3D.scene.getObjectByName('campus_environment');
    const envObjects = [];
    if (env) {
      env.traverse(c => {
        if (c.name) envObjects.push(c.name);
      });
    }

    return {
      buildingCount: bldgs.length,
      buildingKeys: bldgs,
      interactiveMeshes: meshes,
      labelCount: labels,
      envObjectNames: Array.from(new Set(envObjects))
    };
  });

  console.log('Scene Info:', JSON.stringify(sceneInfo, null, 2));
  console.log('Errors:', errors);
  if (consoleLogs.length > 0) {
    console.log('Console Logs (first 10):', consoleLogs.slice(0, 10));
  }

  await page.screenshot({ path: 'current_scene_state.png' });
  console.log('Screenshot saved to current_scene_state.png');

  await browser.close();
})();
