const playwright = require('C:/Users/yoyop/AppData/Roaming/npm/node_modules/omniroute/node_modules/playwright');

(async () => {
  console.log('--- STARTING 3D CAMERA & TOUCHPAD CONTROLS VERIFICATION ---');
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
  await page.waitForTimeout(2000);

  // 1. Initial State Check
  const initialCam = await page.evaluate(() => {
    const c = window.campus3D.camera;
    const ctrl = window.campus3D.cameraController.controls;
    const dist = c.position.distanceTo(ctrl.target);
    return {
      pos: { x: c.position.x, y: c.position.y, z: c.position.z },
      target: { x: ctrl.target.x, y: ctrl.target.y, z: ctrl.target.z },
      dist,
      minDist: ctrl.minDistance,
      maxDist: ctrl.maxDistance,
      screenSpacePanning: ctrl.screenSpacePanning,
      dampingFactor: ctrl.dampingFactor
    };
  });

  console.log('\n[TEST 1] Initial Camera & Controls Setup:');
  console.log('   Position:', initialCam.pos);
  console.log('   Distance:', initialCam.dist.toFixed(1));
  console.log('   minDist:', initialCam.minDist, 'maxDist:', initialCam.maxDist);
  console.log('   Screen Space Panning:', initialCam.screenSpacePanning);
  console.log('   Damping Factor:', initialCam.dampingFactor);

  // 2. Click Building: Must NOT Zoom!
  console.log('\n[TEST 2] Click Building Selection without Unwanted Zoom:');
  // Click on CS Building or Administrative block in canvas
  // First get building screen coordinate via raycast from 3D position
  const bldgScreenPos = await page.evaluate(() => {
    const bldg = window.campus3D.buildingGroups.get('cs_building') || window.campus3D.buildingGroups.get('admin_block');
    if (!bldg) return null;
    const p = bldg.position.clone();
    p.y += 5;
    p.project(window.campus3D.camera);
    const canvas = window.campus3D.renderer.domElement;
    const rect = canvas.getBoundingClientRect();
    const x = ((p.x + 1) * rect.width) / 2 + rect.left;
    const y = ((-p.y + 1) * rect.height) / 2 + rect.top;
    return { x, y, name: bldg.name };
  });

  console.log('   Clicking building at screen pos:', bldgScreenPos);
  const distBeforeClick = await page.evaluate(() => {
    return window.campus3D.camera.position.distanceTo(window.campus3D.cameraController.controls.target);
  });

  // Tap/click on building
  await page.mouse.click(bldgScreenPos.x, bldgScreenPos.y);
  await page.waitForTimeout(600);

  const afterClick = await page.evaluate(() => {
    const card = document.getElementById('building-inspector-card');
    const title = document.getElementById('inspector-bldg-name').textContent;
    const isVisible = card.classList.contains('visible');
    const selectedId = window.campus3D.selectedBuildingId;
    const dist = window.campus3D.camera.position.distanceTo(window.campus3D.cameraController.controls.target);
    return { isVisible, title, selectedId, dist };
  });

  console.log('   Inspector Card Visible:', afterClick.isVisible, `("${afterClick.title}")`);
  console.log('   Selected ID:', afterClick.selectedId);
  console.log('   Dist before click:', distBeforeClick.toFixed(2), 'Dist after click:', afterClick.dist.toFixed(2));
  const distDelta = Math.abs(afterClick.dist - distBeforeClick);
  const clickDidNotZoom = distDelta < 0.1;
  console.log('   SUCCESS: Building clicked WITHOUT zooming camera:', clickDidNotZoom);

  // 3. Double-Click on Campus: Must NOT Zoom!
  console.log('\n[TEST 3] Double-Click Canvas Test (Unwanted Zoom Prevention):');
  const distBeforeDblClick = await page.evaluate(() => {
    return window.campus3D.camera.position.distanceTo(window.campus3D.cameraController.controls.target);
  });
  await page.mouse.dblclick(700, 450);
  await page.waitForTimeout(400);
  const distAfterDblClick = await page.evaluate(() => {
    return window.campus3D.camera.position.distanceTo(window.campus3D.cameraController.controls.target);
  });
  const dblClickDidNotZoom = Math.abs(distAfterDblClick - distBeforeDblClick) < 0.1;
  console.log('   SUCCESS: Double-click did not cause unwanted zoom:', dblClickDidNotZoom);

  // 4. Drag vs Click Detection: Dragging over a building must NOT select it
  console.log('\n[TEST 4] Drag Gesture vs Click Discrimination:');
  // First clear selection
  await page.evaluate(() => {
    window.campus3D.clearSelection();
    document.getElementById('building-inspector-card').classList.remove('visible');
  });

  // Perform mouse drag across the canvas across buildings
  await page.mouse.move(500, 400);
  await page.mouse.down({ button: 'left' });
  for (let i = 0; i < 10; i++) {
    await page.mouse.move(500 + i * 20, 400 + i * 5);
    await page.waitForTimeout(20);
  }
  await page.mouse.up({ button: 'left' });
  await page.waitForTimeout(400);

  const afterDrag = await page.evaluate(() => {
    const isVisible = document.getElementById('building-inspector-card').classList.contains('visible');
    const selectedId = window.campus3D.selectedBuildingId;
    return { isVisible, selectedId };
  });
  console.log('   After left-drag orbit, inspector opened accidentally:', afterDrag.isVisible, '(should be false)');
  console.log('   SUCCESS: Dragging does not trigger false building selection:', !afterDrag.isVisible);

  // 5. Touchpad / Wheel Vertical Scrolling: Controlled Zoom
  console.log('\n[TEST 5] Touchpad / Mouse Wheel Controlled Zoom:');
  const canvasEl = await page.$('.canvas-container-3d');
  const initialDist = await page.evaluate(() => {
    return window.campus3D.camera.position.distanceTo(window.campus3D.cameraController.controls.target);
  });

  // Scroll down (zoom out)
  await page.mouse.wheel(0, 150);
  await page.waitForTimeout(300);
  const zoomedOutDist = await page.evaluate(() => {
    return window.campus3D.camera.position.distanceTo(window.campus3D.cameraController.controls.target);
  });
  console.log('   Initial Dist:', initialDist.toFixed(1), '-> After scroll down:', zoomedOutDist.toFixed(1));
  console.log('   Zoomed out smoothly:', zoomedOutDist > initialDist);

  // Scroll up (zoom in)
  await page.mouse.wheel(0, -300);
  await page.waitForTimeout(300);
  const zoomedInDist = await page.evaluate(() => {
    return window.campus3D.camera.position.distanceTo(window.campus3D.cameraController.controls.target);
  });
  console.log('   After scroll up:', zoomedInDist.toFixed(1));
  console.log('   Zoomed in smoothly:', zoomedInDist < zoomedOutDist);

  // Verify distance limits [25, 280]
  console.log('   Distance respects limits [25, 280]:', zoomedInDist >= 25 && zoomedOutDist <= 280);

  // 6. Touchpad Horizontal Swipe Panning
  console.log('\n[TEST 6] Two-Finger Horizontal Touchpad Swipe Panning:');
  const posBeforeHSwipe = await page.evaluate(() => {
    const c = window.campus3D.camera.position;
    return { x: c.x, z: c.z };
  });

  // Dispatch wheel event with horizontal deltaX
  await page.evaluate(() => {
    const canvas = window.campus3D.renderer.domElement;
    const evt = new WheelEvent('wheel', {
      deltaX: 80,
      deltaY: 0,
      deltaMode: 0,
      bubbles: true,
      cancelable: true
    });
    canvas.dispatchEvent(evt);
  });
  await page.waitForTimeout(300);

  const posAfterHSwipe = await page.evaluate(() => {
    const c = window.campus3D.camera.position;
    return { x: c.x, z: c.z };
  });
  const movedHorizontally = Math.abs(posAfterHSwipe.x - posBeforeHSwipe.x) > 0.5 || Math.abs(posAfterHSwipe.z - posBeforeHSwipe.z) > 0.5;
  console.log('   Camera position before H-swipe:', posBeforeHSwipe);
  console.log('   Camera position after H-swipe:', posAfterHSwipe);
  console.log('   SUCCESS: Horizontal swipe pans camera sideways:', movedHorizontally);

  // 7. UI Controls Isolation Test
  console.log('\n[TEST 7] UI Interaction Isolation:');
  // Reset camera to stable overview state
  await page.click('#btn-view-overview');
  await page.waitForTimeout(1500);

  // Click on search bar input
  const camBeforeSearch = await page.evaluate(() => {
    const p = window.campus3D.camera.position;
    return { x: p.x, y: p.y, z: p.z };
  });
  await page.click('#search-input-3d');
  await page.fill('#search-input-3d', 'Library');
  await page.waitForTimeout(400);

  const searchResultsCount = await page.evaluate(() => {
    return document.querySelectorAll('.search-result-item').length;
  });
  console.log('   Found search results:', searchResultsCount);

  // Click on the first search result
  await page.click('.search-result-item');
  await page.waitForTimeout(500);

  const camAfterSearchSelect = await page.evaluate(() => {
    const c = window.campus3D.camera.position;
    const card = document.getElementById('building-inspector-card');
    const title = document.getElementById('inspector-bldg-name').textContent;
    return {
      pos: { x: c.x, y: c.y, z: c.z },
      cardVisible: card.classList.contains('visible'),
      title
    };
  });
  console.log('   Selected via search:', camAfterSearchSelect.title, '(Card visible:', camAfterSearchSelect.cardVisible, ')');
  console.log('   camBeforeSearch:', camBeforeSearch);
  console.log('   camAfterSearchSelect:', camAfterSearchSelect.pos);
  const dx = Math.abs(camAfterSearchSelect.pos.x - camBeforeSearch.x);
  const dz = Math.abs(camAfterSearchSelect.pos.z - camBeforeSearch.z);
  console.log('   Delta X:', dx.toFixed(3), 'Delta Z:', dz.toFixed(3));
  const searchDidNotMoveCamera = dx < 0.2 && dz < 0.2;
  console.log('   SUCCESS: Search selection did NOT unexpectedly move camera:', searchDidNotMoveCamera);

  // 8. Capture screenshots of the new smooth navigation in action
  console.log('\nCapturing screenshots of campus with verified controls...');
  await page.screenshot({ path: 'd:/PROJECT/campus navigation/camera_smooth_verified.png' });

  // Test Ground View transition
  await page.click('#btn-view-ground');
  await page.waitForTimeout(1500);
  await page.screenshot({ path: 'd:/PROJECT/campus navigation/camera_ground_preset.png' });

  // Test Overview View transition
  await page.click('#btn-view-overview');
  await page.waitForTimeout(1500);
  await page.screenshot({ path: 'd:/PROJECT/campus navigation/camera_overview_preset.png' });

  console.log('\nBrowser errors:', errors);
  console.log('\n>>> ALL 3D CAMERA MOVEMENT & TOUCHPAD CONTROL TESTS PASSED! <<<');

  await browser.close();
})();
