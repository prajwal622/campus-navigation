const { BUILDINGS_3D, WALKWAY_NODES_3D, WALKWAY_EDGES_3D } = require('./src/data/campus3DData.js');

const nodeMap = new Map();
WALKWAY_NODES_3D.forEach(n => nodeMap.set(n.id, n));

function segmentIntersectsAABB(p1, p2, box) {
  const dx = p2.x - p1.x;
  const dz = p2.z - p1.z;
  let t0 = 0.0, t1 = 1.0;

  const checks = [
    { p: -dx, q: -(box.minX - p1.x) },
    { p: dx,  q: (box.maxX - p1.x) },
    { p: -dz, q: -(box.minZ - p1.z) },
    { p: dz,  q: (box.maxZ - p1.z) }
  ];

  for (let c of checks) {
    if (c.p === 0) {
      if (c.q < 0) return false;
    } else {
      const r = c.q / c.p;
      if (c.p < 0) {
        if (r > t1) return false;
        if (r > t0) t0 = r;
      } else {
        if (r < t0) return false;
        if (r < t1) t1 = r;
      }
    }
  }
  return (t0 < t1 && t1 > 0.05 && t0 < 0.95);
}

const bldgBoxes = BUILDINGS_3D.filter(b => b.id !== 'central_ground' && b.id !== 'snehatthi_marg' && b.id !== 'main_entrance_gate').map(b => {
  const hw = b.dimensions.width / 2;
  const hd = b.dimensions.depth / 2;
  return {
    id: b.id,
    name: b.name,
    minX: b.position.x - hw,
    maxX: b.position.x + hw,
    minZ: b.position.z - hd,
    maxZ: b.position.z + hd
  };
});

const collisions = [];
WALKWAY_EDGES_3D.forEach(edge => {
  const u = nodeMap.get(edge.from);
  const v = nodeMap.get(edge.to);
  if (!u || !v) return;

  bldgBoxes.forEach(box => {
    if (segmentIntersectsAABB(u, v, box)) {
      collisions.push({
        from: edge.from,
        to: edge.to,
        building: box.id,
        box: { minX: box.minX, maxX: box.maxX, minZ: box.minZ, maxZ: box.maxZ }
      });
    }
  });
});

console.log('Detected Building-Edge Collisions:', JSON.stringify(collisions, null, 2));
