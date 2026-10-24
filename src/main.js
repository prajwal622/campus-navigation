import * as THREE from 'three';
import { Campus3D } from './scene/campus3D.js';
import { UI3DController } from './ui/ui3DController.js';
import { MinimapController } from './ui/MinimapController.js';
import { MobileDrawerController } from './ui/mobileDrawerController.js';
import { FloorPlanViewer } from './ui/FloorPlanViewer.js';

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('canvas-container-3d');
  if (!container) {
    console.error('Missing #canvas-container-3d element');
    return;
  }

  // 1. Initialize High-Performance 3D Campus World
  const campus3D = new Campus3D(container);

  // 2. Initialize Minimal Architectural HUD & Router
  const ui3D = new UI3DController(campus3D);

  // 3. Initialize 2D Minimap (live overhead campus map with camera indicator)
  const minimap = new MinimapController(campus3D);

  // 4. Hook minimap into the render loop via a post-render tick
  campus3D.onAfterRender = () => minimap.tick();

  // 5. Initialize Mobile Drawer (bottom sheet for phones / tablets)
  const mobileDrawer = new MobileDrawerController(campus3D, ui3D);

  // 6. Initialize Floor Plan Viewer
  const floorPlanViewer = new FloorPlanViewer();
  ui3D.setFloorPlanViewer(floorPlanViewer);

  window.THREE = THREE;
  window.campus3D = campus3D;
  window.ui3D = ui3D;
  window.minimap = minimap;
  window.mobileDrawer = mobileDrawer;
  window.floorPlanViewer = floorPlanViewer;

  console.log('SGBIT 3D Interactive Campus initialized successfully!');
});
