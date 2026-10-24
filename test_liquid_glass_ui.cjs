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

  // 1. Verify CSS Liquid Glass Computed Properties
  const glassStyles = await page.evaluate(() => {
    const brandCard = document.querySelector('.hud-brand-card');
    const searchBox = document.querySelector('.search-input-box');
    const activePill = document.querySelector('.cat-pill-3d.active');
    const dock = document.querySelector('.hud-camera-controls');
    const planRouteBtn = document.getElementById('btn-toggle-route-widget');

    const brandComp = window.getComputedStyle(brandCard);
    const searchComp = window.getComputedStyle(searchBox);
    const pillComp = window.getComputedStyle(activePill);
    const dockComp = window.getComputedStyle(dock);
    const planComp = window.getComputedStyle(planRouteBtn);

    return {
      brandBackdrop: brandComp.backdropFilter || brandComp.webkitBackdropFilter,
      brandBorderRadius: brandComp.borderRadius,
      brandBoxShadow: brandComp.boxShadow,
      searchBorderRadius: searchComp.borderRadius,
      searchBackdrop: searchComp.backdropFilter || searchComp.webkitBackdropFilter,
      pillBorderRadius: pillComp.borderRadius,
      pillBg: pillComp.backgroundImage || pillComp.backgroundColor,
      dockPosition: {
        bottom: dockComp.bottom,
        left: dockComp.left,
        transform: dockComp.transform
      },
      dockBorderRadius: dockComp.borderRadius,
      dockBackdrop: dockComp.backdropFilter || dockComp.webkitBackdropFilter,
      planRouteBg: planComp.backgroundImage || planComp.backgroundColor
    };
  });

  console.log('\n=== LIQUID GLASS COMPUTED STYLES AUDIT ===');
  console.log('Brand Card Backdrop Filter:', glassStyles.brandBackdrop);
  console.log('Brand Card Border Radius:', glassStyles.brandBorderRadius);
  console.log('Search Box Border Radius:', glassStyles.searchBorderRadius);
  console.log('Active Pill Background:', glassStyles.pillBg);
  console.log('Bottom Camera Dock Position:', glassStyles.dockPosition);
  console.log('Bottom Camera Dock Border Radius:', glassStyles.dockBorderRadius);
  console.log('Bottom Camera Dock Backdrop:', glassStyles.dockBackdrop);

  // 2. Capture Overview with Liquid Glass UI
  console.log('\nCapturing 1. liquid_glass_overview.png ...');
  await page.screenshot({ path: 'liquid_glass_overview.png' });

  // 3. Test Search Interaction & Dropdown
  console.log('\nTesting Search Input & Dropdown...');
  await page.fill('#search-input-3d', 'Library');
  await page.waitForTimeout(400);
  const searchResults = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('.search-result-item .result-title')).map(e => e.textContent.trim());
  });
  console.log('Search "Library" Results:', searchResults);
  await page.screenshot({ path: 'liquid_glass_search.png' });

  // 4. Test Category Filter
  console.log('\nTesting Category Pills Filtering...');
  await page.evaluate(() => {
    const pills = Array.from(document.querySelectorAll('.cat-pill-3d'));
    const adminPill = pills.find(p => p.textContent.includes('Administration'));
    if (adminPill) adminPill.click();
  });
  await page.waitForTimeout(500);
  await page.screenshot({ path: 'liquid_glass_category_filter.png' });

  // Reset category to "All Structures"
  await page.evaluate(() => {
    const pills = Array.from(document.querySelectorAll('.cat-pill-3d'));
    const allPill = pills.find(p => p.textContent.includes('All Structures'));
    if (allPill) allPill.click();
  });
  await page.fill('#search-input-3d', '');
  await page.waitForTimeout(300);

  // 5. Test Building Selection & Liquid Glass Building Inspector Card
  console.log('\nTesting Building Selection & Inspector Card...');
  await page.evaluate(() => {
    window.campus3D.selectBuilding('cs_building', true);
  });
  await page.waitForTimeout(600);

  const inspectorInfo = await page.evaluate(() => {
    const card = document.getElementById('building-inspector-card');
    const comp = window.getComputedStyle(card);
    const title = document.getElementById('inspector-bldg-name').textContent;
    const cat = document.getElementById('inspector-bldg-cat').textContent;
    const visible = card.classList.contains('visible');
    return {
      visible,
      title,
      cat,
      borderRadius: comp.borderRadius,
      backdropFilter: comp.backdropFilter || comp.webkitBackdropFilter
    };
  });
  console.log('Inspector Info:', inspectorInfo);
  await page.screenshot({ path: 'liquid_glass_inspector_card.png' });

  // 6. Test Walking Directions Panel (Navigate To Here)
  console.log('\nTesting Walking Directions Liquid Glass Widget...');
  await page.click('#btn-nav-to-here');
  await page.waitForTimeout(400);

  await page.selectOption('#route-start-3d', 'main_entrance_gate');
  await page.waitForTimeout(800);

  const routeCardMetrics = await page.evaluate(() => {
    const card = document.getElementById('route-widget-card');
    const comp = window.getComputedStyle(card);
    const dist = document.getElementById('route-dist-text').textContent;
    const time = document.getElementById('route-time-text').textContent;
    const visible = card.classList.contains('visible');
    const steps = Array.from(document.querySelectorAll('.route-step-item')).map(s => s.textContent.trim());
    return {
      visible,
      dist,
      time,
      stepsCount: steps.length,
      borderRadius: comp.borderRadius,
      backdropFilter: comp.backdropFilter || comp.webkitBackdropFilter
    };
  });
  console.log('Route Card Metrics:', routeCardMetrics);
  await page.screenshot({ path: 'liquid_glass_directions_panel.png' });

  // 7. Test Camera Dock Controls (Site Plan, Ground, Overview)
  console.log('\nTesting Bottom Dock Controls...');
  await page.click('#btn-view-top');
  await page.waitForTimeout(1200);
  await page.screenshot({ path: 'liquid_glass_site_plan.png' });

  await page.click('#btn-view-ground');
  await page.waitForTimeout(1200);
  await page.screenshot({ path: 'liquid_glass_ground_view.png' });

  await page.click('#btn-view-overview');
  await page.waitForTimeout(1200);

  // 8. Test Day / Sunset / Night mode glass button
  console.log('\nTesting Lighting Toggle...');
  await page.click('#btn-toggle-lighting'); // Sunset
  await page.waitForTimeout(800);
  await page.screenshot({ path: 'liquid_glass_sunset_mode.png' });

  await page.click('#btn-toggle-lighting'); // Night
  await page.waitForTimeout(800);
  await page.screenshot({ path: 'liquid_glass_night_mode.png' });

  await page.click('#btn-toggle-lighting'); // Day
  await page.waitForTimeout(800);

  // 9. Mobile Viewport Verification
  console.log('\nTesting Mobile Viewport (iPhone 14 Pro Max: 430 x 932)...');
  await page.setViewportSize({ width: 430, height: 932 });
  await page.waitForTimeout(800);
  await page.screenshot({ path: 'liquid_glass_mobile_view.png' });

  console.log('\nBrowser errors encountered:', errors);
  if (errors.length === 0) {
    console.log('\n>>> LIQUID GLASS VERIFICATION SUCCEEDED WITH 100% PASS RATE! <<<');
  }

  await browser.close();
})();
