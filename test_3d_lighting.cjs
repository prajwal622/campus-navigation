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

  // Close inspector if open
  await page.click('#btn-close-inspector').catch(() => {});
  await page.waitForTimeout(300);

  // 1. Test Sunset Lighting Mode
  console.log('Testing Sunset Lighting Mode...');
  await page.click('#btn-toggle-lighting');
  await page.waitForTimeout(600);
  await page.screenshot({ path: '3d_sunset_mode.png' });
  console.log('Saved 3d_sunset_mode.png');

  // 2. Test Night Lighting Mode
  console.log('Testing Night Lighting Mode...');
  await page.click('#btn-toggle-lighting');
  await page.waitForTimeout(600);
  await page.screenshot({ path: '3d_night_mode.png' });
  console.log('Saved 3d_night_mode.png');

  // 3. Return to Day Mode
  console.log('Returning to Day Lighting Mode...');
  await page.click('#btn-toggle-lighting');
  await page.waitForTimeout(600);

  // 4. Test Mobile Viewport
  console.log('Testing Mobile Viewport (390x844)...');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: '3d_mobile_view.png' });
  console.log('Saved 3d_mobile_view.png');

  await browser.close();
  console.log('All lighting and mobile tests completed successfully!');
})();
