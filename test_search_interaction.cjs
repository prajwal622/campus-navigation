const playwright = require('C:/Users/yoyop/AppData/Roaming/npm/node_modules/omniroute/node_modules/playwright');

(async () => {
  const browser = await playwright.chromium.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: true,
    args: ['--use-gl=angle', '--use-angle=swiftshader']
  });

  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // Type character by character with page.type to ensure input events fire
  console.log('Typing "Chemistry"...');
  await page.click('#search-input-3d');
  await page.type('#search-input-3d', 'Chemistry', { delay: 100 });
  await page.waitForTimeout(800);

  const results = await page.$$eval('#search-results-dropdown .search-result-item', items =>
    items.map(el => el.querySelector('.result-title')?.textContent?.trim())
  );
  console.log('Found search results:', results);

  await page.screenshot({ path: 'verify_search_typing.png' });
  console.log('Saved verify_search_typing.png');

  // Click on the first result to select Chemistry Lab
  if (results.length > 0) {
    await page.click('#search-results-dropdown .search-result-item:first-child');
    await page.waitForTimeout(1000);
    const inspectorVisible = await page.$eval('#building-inspector-card', el => el.classList.contains('visible'));
    const inspectorTitle = await page.$eval('#inspector-bldg-name', el => el.textContent?.trim());
    console.log('Inspector open:', inspectorVisible, 'Title:', inspectorTitle);
    await page.screenshot({ path: 'verify_inspector_selected.png' });
  }

  await browser.close();
})();
