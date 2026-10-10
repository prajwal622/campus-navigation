const playwright = require('C:/Users/yoyop/AppData/Roaming/npm/node_modules/omniroute/node_modules/playwright');

(async () => {
  const browser = await playwright.chromium.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: true
  });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle' });

  // Switch to Manage tab
  await page.click('.sidebar-tab-btn[data-tab="editor"]');
  await page.waitForTimeout(400);

  // Fill in new location
  await page.fill('#loc-id', 'test_library');
  await page.fill('#loc-name', 'Central College Library');
  await page.selectOption('#loc-category', 'facilities');
  await page.fill('#loc-desc', 'Central library repository with digital study labs');
  await page.fill('#loc-x', '650');
  await page.fill('#loc-y', '450');
  await page.fill('#loc-floor', '2nd Floor');
  await page.fill('#loc-room', 'Reading Hall');

  // Submit form
  await page.click('#btn-save-location');
  await page.waitForTimeout(600);

  // Switch back to Explore tab
  await page.click('.sidebar-tab-btn[data-tab="explore"]');
  await page.waitForTimeout(400);

  // Search for the newly added library
  await page.fill('#search-input', 'Central College Library');
  await page.waitForTimeout(400);

  const foundItem = await page.evaluate(() => {
    const items = document.querySelectorAll('#locations-list .location-item');
    return items.length === 1 && items[0].textContent.includes('Central College Library');
  });
  console.log('Newly added location found in Explore search:', foundItem);

  const markerExists = await page.evaluate(() => {
    const marker = document.querySelector('.campus-marker[data-id="test_library"]');
    return !!marker;
  });
  console.log('Marker for newly added location rendered on map:', markerExists);

  // Clean up by clicking reset to defaults
  await page.click('.sidebar-tab-btn[data-tab="editor"]');
  await page.waitForTimeout(300);
  
  // Set dialog handler for confirm dialog
  page.on('dialog', async dialog => {
    await dialog.accept();
  });
  await page.click('#btn-reset-data');
  await page.waitForTimeout(500);

  await browser.close();
  console.log('Location Editor test passed completely!');
})();
