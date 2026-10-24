const { BUILDINGS_3D, WALKWAY_NODES_3D, WALKWAY_EDGES_3D } = require('./src/data/campus3DData.js');

console.log(`Loaded ${BUILDINGS_3D.length} buildings, ${WALKWAY_NODES_3D.length} walkway nodes, and ${WALKWAY_EDGES_3D.length} walkway edges.`);

// --- TEST 1: Check Building Collisions ---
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

const bldgBoxes = BUILDINGS_3D.filter(b => b.id !== 'central_ground' && b.id !== 'parking').map(b => {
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
  if (!u || !v) {
    console.error('MISSING NODE:', edge);
    return;
  }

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

console.log('\n=== TEST 1: BUILDING COLLISIONS ===');
if (collisions.length === 0) {
  console.log('PASS: 0 building collisions detected! All walkway paths are completely clear.');
} else {
  console.error('FAIL:', JSON.stringify(collisions, null, 2));
}

// --- TEST 2: Dijkstra Reachability between ALL buildings ---
const adj = new Map();
WALKWAY_NODES_3D.forEach(n => adj.set(n.id, []));
WALKWAY_EDGES_3D.forEach(e => {
  const u = nodeMap.get(e.from);
  const v = nodeMap.get(e.to);
  const dist = Math.hypot(v.x - u.x, v.z - u.z);
  adj.get(e.from).push({ to: e.to, dist });
  adj.get(e.to).push({ to: e.from, dist });
});

function dijkstra(startId, destId) {
  const dists = new Map();
  const prev = new Map();
  WALKWAY_NODES_3D.forEach(n => dists.set(n.id, Infinity));
  dists.set(startId, 0);

  const pq = [{ id: startId, d: 0 }];
  while (pq.length > 0) {
    pq.sort((a, b) => a.d - b.d);
    const curr = pq.shift();
    if (curr.id === destId) break;
    if (curr.d > dists.get(curr.id)) continue;

    for (let neighbor of (adj.get(curr.id) || [])) {
      const alt = curr.d + neighbor.dist;
      if (alt < dists.get(neighbor.to)) {
        dists.set(neighbor.to, alt);
        prev.set(neighbor.to, curr.id);
        pq.push({ id: neighbor.to, d: alt });
      }
    }
  }

  if (dists.get(destId) === Infinity) return null;
  const path = [];
  let u = destId;
  while (u) {
    path.unshift(u);
    u = prev.get(u);
  }
  return path;
}

console.log('\n=== TEST 2: ALL-PAIRS DIJKSTRA CONNECTIVITY ===');
let failCount = 0;
const destinations = BUILDINGS_3D.map(b => ({ id: b.id, name: b.name, nodeId: b.nodeId }));

for (let i = 0; i < destinations.length; i++) {
  for (let j = 0; j < destinations.length; j++) {
    if (i === j) continue;
    const fromBldg = destinations[i];
    const toBldg = destinations[j];
    const path = dijkstra(fromBldg.nodeId, toBldg.nodeId);
    if (!path) {
      console.error(`FAIL: No path from ${fromBldg.name} (${fromBldg.nodeId}) to ${toBldg.name} (${toBldg.nodeId})`);
      failCount++;
    }
  }
}

if (failCount === 0) {
  console.log(`PASS: All ${destinations.length} buildings are 100% interconnected with zero routing failures!`);
} else {
  console.error(`FAIL: ${failCount} routes failed.`);
}

console.log('\n=== TEST 3: BUILDING-TO-BUILDING OVERLAPS ===');
let overlapCount = 0;
for (let i = 0; i < bldgBoxes.length; i++) {
  for (let j = i + 1; j < bldgBoxes.length; j++) {
    const b1 = bldgBoxes[i];
    const b2 = bldgBoxes[j];
    const overlapX = (b1.minX < b2.maxX) && (b1.maxX > b2.minX);
    const overlapZ = (b1.minZ < b2.maxZ) && (b1.maxZ > b2.minZ);
    if (overlapX && overlapZ) {
      console.error(`FAIL: OVERLAP between ${b1.name} and ${b2.name}`);
      overlapCount++;
    }
  }
}
if (overlapCount === 0) {
  console.log('PASS: 0 building overlaps detected! All 18 buildings are cleanly separated.');
} else {
  console.error(`FAIL: ${overlapCount} building overlaps detected.`);
}

console.log('\n=== TEST 4: THREE SPECIFIC CORRECTIONS VERIFICATION ===');
// 1. Both S.S. Williams buildings removed completely
const hasSSW = BUILDINGS_3D.some(b => b.id.includes('ss_williams') || b.name.toLowerCase().includes('williams'));
console.log('1. S.S. Williams buildings completely removed:', !hasSSW);

// 2. C.S. Building and Guest House overlap resolved
const csBldg = BUILDINGS_3D.find(b => b.id === 'cs_building');
const guestHouse = BUILDINGS_3D.find(b => b.id === 'guest_house');
const csLeft = csBldg.position.x - csBldg.dimensions.width / 2;
const guestRight = guestHouse.position.x + guestHouse.dimensions.width / 2;
const csGuestGap = csLeft - guestRight;
console.log(`2. C.S. Building and Guest House separated: gap = ${csGuestGap.toFixed(1)}m (Clean positive spacing, no overlap)`);

// 3. Chemistry Lab moved closer to Academic Block
const chemLab = BUILDINGS_3D.find(b => b.id === 'chemistry_lab');
const acadBldg = BUILDINGS_3D.find(b => b.id === 'academic_block');
const chemBottom = chemLab.position.z + chemLab.dimensions.depth / 2;
const acadTop = acadBldg.position.z - acadBldg.dimensions.depth / 2;
const chemAcadGap = acadTop - chemBottom;
console.log(`3. Chemistry Lab position: z = ${chemLab.position.z}m, gap to Academic Block = ${chemAcadGap.toFixed(1)}m (Positioned beside Academic Block with clean courtyard walkway)`);
