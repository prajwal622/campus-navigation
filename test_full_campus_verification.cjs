const playwright = require('C:/Users/yoyop/AppData/Roaming/npm/node_modules/omniroute/node_modules/playwright');

(async () => {
  console.log('Launching Chromium with Playwright...');
  const browser = await playwright.chromium.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: true,
    args: ['--use-gl=angle', '--use-angle=swiftshader']
  });

  const context = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
  const page = await context.newPage();

  const consoleLogs = [];
  const pageErrors = [];
  page.on('console', msg => consoleLogs.push(`[${msg.type()}] ${msg.text()}`));
  page.on('pageerror', err => pageErrors.push(err.message));

  console.log('Navigating to http://localhost:5173/ ...');
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2500);

  // 1. Audit 3D Scene Components
  const audit = await page.evaluate(() => {
    const c3D = window.campus3D;
    const ui = window.ui3D;
    if (!c3D) return { error: 'window.campus3D not found' };

    const bldgNames = Array.from(c3D.buildingGroups.keys());

    // Check specific buildings
    const hasChemLab = bldgNames.includes('chemistry_lab');
    const hasGuestHouse = bldgNames.includes('guest_house');
    const hasLibrary = bldgNames.includes('library');
    const hasAuditorium = bldgNames.includes('auditorium');
    const hasCanteen = bldgNames.includes('canteen');
    const hasSeminar = bldgNames.includes('seminar_hall');
    const hasAdmin = bldgNames.includes('admin_block');
    const hasPavilion = bldgNames.includes('pavilion');
    const hasPUC = bldgNames.includes('puc_building');
    const hasSSW1 = bldgNames.includes('ss_williams_1');
    const hasSSW2 = bldgNames.includes('ss_williams_2');
    const hasTemple1 = bldgNames.includes('campus_temple_west');
    const hasTemple2 = bldgNames.includes('campus_temple_east');
    const hasCS = bldgNames.includes('cs_building');
    const hasRMShetty = bldgNames.includes('rm_shetty_block');
    const hasRNShettyAud = bldgNames.includes('rn_shetty_auditorium');
    const hasHostel = bldgNames.includes('girls_hostel');
    const hasGround = bldgNames.includes('central_ground');
    const hasParking = bldgNames.includes('parking');

    // Check Environment objects
    const env = c3D.scene.getObjectByName('campus_environment');
    let hasHighway = false;
    let hasGate = false;
    if (env) {
      env.traverse(c => {
        if (c.name === 'external_highway_group') hasHighway = true;
      });
    }

    // Check labels
    const labelsCount = c3D.labelsGroup ? c3D.labelsGroup.children.length : 0;

    return {
      totalBuildings: bldgNames.length,
      bldgNames,
      hasChemLab,
      hasGuestHouse,
      hasLibrary,
      hasAuditorium,
      hasCanteen,
      hasSeminar,
      hasAdmin,
      hasPavilion,
      hasPUC,
      hasSSW1,
      hasSSW2,
      hasTemple1,
      hasTemple2,
      hasCS,
      hasRMShetty,
      hasRNShettyAud,
      hasHostel,
      hasGround,
      hasParking,
      hasHighway,
      labelsCount
    };
  });

  console.log('\n=== SCENE AUDIT ===');
  console.log('Total Buildings:', audit.totalBuildings);
  console.log('All 20 Buildings Present:', 
    audit.hasChemLab && audit.hasGuestHouse && audit.hasLibrary && audit.hasAuditorium &&
    audit.hasCanteen && audit.hasSeminar && audit.hasAdmin && audit.hasPavilion &&
    audit.hasPUC && audit.hasSSW1 && audit.hasSSW2 && audit.hasTemple1 && audit.hasTemple2 &&
    audit.hasCS && audit.hasRMShetty && audit.hasRNShettyAud && audit.hasHostel &&
    audit.hasGround && audit.hasParking
  );
  console.log('External Highway Group Present:', audit.hasHighway);
  console.log('Labels Count:', audit.labelsCount);

  // 2. Capture Overview Screenshot
  await page.screenshot({ path: 'verify_overview_latest.png' });
  console.log('Saved verify_overview_latest.png');

  // 3. Test Camera Presets: Site Plan (Top View)
  console.log('\nTesting Site Plan / Top View...');
  await page.click('#btn-view-top');
  await page.waitForTimeout(1800);
  await page.screenshot({ path: 'verify_site_plan_top.png' });
  console.log('Saved verify_site_plan_top.png');

  // 4. Test Camera Presets: Ground View (Looking towards SGBIT Main Gate & Pavilion)
  console.log('\nTesting Ground View...');
  await page.click('#btn-view-ground');
  await page.waitForTimeout(1800);
  await page.screenshot({ path: 'verify_ground_view.png' });
  console.log('Saved verify_ground_view.png');

  // 5. Test Building Search: "Chemistry Lab"
  console.log('\nTesting Search: "Chemistry Lab"...');
  await page.fill('#search-input-3d', 'Chemistry');
  await page.waitForTimeout(800);
  const searchResults = await page.$$eval('#search-results-dropdown .search-result-item-3d', items => 
    items.map(el => el.querySelector('.item-title')?.textContent?.trim())
  );
  console.log('Search Results for "Chemistry":', searchResults);
  await page.screenshot({ path: 'verify_search_chemistry.png' });

  // Click the search result item to inspect Chemistry Lab
  if (searchResults.length > 0) {
    await page.click('#search-results-dropdown .search-result-item-3d:first-child');
    await page.waitForTimeout(1200);
    const inspectorVisible = await page.$eval('#building-inspector-card', el => el.classList.contains('visible'));
    const inspectorTitle = await page.$eval('#inspector-bldg-name', el => el.textContent?.trim());
    console.log('Inspector Card Visible:', inspectorVisible, 'Title:', inspectorTitle);
    await page.screenshot({ path: 'verify_inspector_chemistry.png' });
    await page.click('#btn-close-inspector');
    await page.waitForTimeout(500);
  }

  // 6. Test Category Filter: "Temple & Sacred"
  console.log('\nTesting Category Pill: "Temple & Sacred"...');
  const catPills = await page.$$('.cat-pill-3d');
  for (let pill of catPills) {
    const text = await pill.textContent();
    if (text.includes('Temple')) {
      await pill.click();
      await page.waitForTimeout(800);
      break;
    }
  }
  const templeResults = await page.$$eval('#search-results-dropdown .search-result-item-3d', items => 
    items.map(el => el.querySelector('.item-title')?.textContent?.trim())
  );
  console.log('Category filter "Temple & Sacred" Results:', templeResults);
  await page.screenshot({ path: 'verify_temple_category.png' });

  // 7. Test Route Navigation between newly added buildings:
  // e.g., Start: Chemistry Lab, Destination: PUC Building
  console.log('\nTesting Navigation Route: Chemistry Lab -> PUC Building...');
  await page.click('#btn-view-overview');
  await page.waitForTimeout(1200);
  await page.click('#btn-toggle-route-widget');
  await page.waitForTimeout(800);

  await page.selectOption('#route-start-3d', 'chemistry_lab');
  await page.selectOption('#route-dest-3d', 'puc_building');
  await page.waitForTimeout(1200);

  const routeMetrics = await page.evaluate(() => {
    const dist = document.getElementById('route-dist-text')?.textContent?.trim();
    const time = document.getElementById('route-time-text')?.textContent?.trim();
    const steps = Array.from(document.querySelectorAll('#route-steps-3d-list li')).map(li => li.textContent?.trim());
    return { dist, time, stepsCount: steps.length, steps: steps.slice(0, 5) };
  });

  console.log('Calculated Route Metrics:', routeMetrics);
  await page.screenshot({ path: 'verify_navigation_route.png' });

  // 8. Test Labels Toggle
  console.log('\nTesting Labels Toggle...');
  await page.click('#btn-toggle-labels');
  await page.waitForTimeout(500);
  const labelsHidden = await page.evaluate(() => !window.campus3D.labelsGroup.visible);
  console.log('Labels Hidden:', labelsHidden);
  await page.click('#btn-toggle-labels');
  await page.waitForTimeout(500);

  // 9. Check for any Page Errors
  console.log('\nPage Errors:', pageErrors);
  console.log('Verification Finished!');

  await browser.close();
})();
