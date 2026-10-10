import { Campus3D } from './scene/campus3D.js';
import { UI3DController } from './ui/ui3DController.js';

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

  window.campus3D = campus3D;
  window.ui3D = ui3D;

  console.log('SGBIT 3D Interactive Campus initialized successfully!');
});
