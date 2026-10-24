const { BUILDINGS_3D } = require('./src/data/campus3DData.js');

const WALKWAY_NODES_PROPOSED = [
  // --- SGBIT Main Entrance Gate (z = 88) ---
  { id: 'NODE_GATE_MAIN', x: -4, y: 0, z: 88, label: 'SGBIT Main Entrance Gate' },

  // --- Central Parking Axis (Single Straight North-South Driveway at x = -4) ---
  { id: 'NODE_PARKING_PLAZA', x: -4, y: 0, z: 70, label: 'Parking Plaza Forecourt' },
  { id: 'NODE_PAVILION_ENTRY', x: -4, y: 0, z: 52, label: 'Sports Pavilion South Forecourt' },

  // --- South Cross Promenade (Single Straight East-West Axis at z = 52) ---
  { id: 'NODE_ADMIN_WEST', x: -90, y: 0, z: 52, label: 'Administrative Block West Walk' },
  { id: 'NODE_ADMIN_ENTRY', x: -64, y: 0, z: 52, label: 'Administrative Block Grand Portal' },
  { id: 'NODE_TEMPLE_SOUTH_APPROACH', x: -56, y: 0, z: 52, label: 'Temple Avenue Junction' },
  { id: 'NODE_PAVILION_WEST', x: -26, y: 0, z: 52, label: 'Pavilion Southwest Bypass' },
  { id: 'NODE_PAVILION_EAST', x: 22, y: 0, z: 52, label: 'Pavilion Southeast Bypass' },
  { id: 'NODE_PUC_ENTRY', x: 54, y: 0, z: 52, label: 'PUC Building Main Entrance' },
  { id: 'NODE_PUC_EAST', x: 80, y: 0, z: 52, label: 'PUC East Courtyard' },

  // --- Enclosed Temple Compound (Dedicated Sacred Precinct) ---
  { id: 'NODE_TEMPLE_GATE', x: -56, y: 0, z: 44, label: 'Temple Compound Entrance Gate' },
  { id: 'NODE_TEMPLE_COURT', x: -56, y: 0, z: 40, label: 'Temple Sacred Forecourt' },
  { id: 'NODE_TEMPLE_1', x: -64, y: 0, z: 40, label: 'Temple 1 (Lord Shiva)' },
  { id: 'NODE_TEMPLE_2', x: -48, y: 0, z: 40, label: 'Temple 2 (Lord Ganesha)' },

  // --- Grand Perimeter Promenade (Clean Rectangle Encompassing Central Sports Ground) ---
  // South edge: z = 30
  { id: 'NODE_PROM_SW', x: -38, y: 0, z: 30, label: 'Grand Promenade Southwest Corner' },
  { id: 'NODE_GROUND_SOUTH', x: 0, y: 0, z: 30, label: 'South Promenade (Pavilion Front)' },
  { id: 'NODE_PROM_SE', x: 46, y: 0, z: 30, label: 'Grand Promenade Southeast Corner' },
  { id: 'NODE_PAVILION_BYPASS_W', x: -26, y: 0, z: 30, label: 'Pavilion North-West Junction' },
  { id: 'NODE_PAVILION_BYPASS_E', x: 22, y: 0, z: 30, label: 'Pavilion North-East Junction' },

  // East edge: x = 46
  { id: 'NODE_RNSHETTY_ENTRY', x: 46, y: 0, z: 5, label: 'R. N. Shetty Auditorium West Plaza' },
  { id: 'NODE_PROM_NE', x: 46, y: 0, z: -26, label: 'Grand Promenade Northeast Corner' },

  // North edge: z = -26
  { id: 'NODE_GROUND_NORTH', x: 0, y: 0, z: -26, label: 'North Promenade Center' },
  { id: 'NODE_CORRIDOR_SOUTH', x: 4, y: 0, z: -26, label: 'North Breezeway South' },
  { id: 'NODE_RMSHETTY_ENTRY', x: 27, y: 0, z: -26, label: 'R.M. Shetty Block Entrance' },
  { id: 'NODE_CS_ENTRY', x: -24, y: 0, z: -26, label: 'C.S. Building Main Entrance' },
  { id: 'NODE_PROM_NW', x: -38, y: 0, z: -26, label: 'Grand Promenade Northwest Corner' },

  // West edge: x = -38
  { id: 'NODE_GROUND_WEST_N', x: -38, y: 0, z: -20, label: 'West Promenade North Crossing' },
  { id: 'NODE_GROUND_WEST_MID', x: -38, y: 0, z: 14, label: 'West Promenade Central Crossing' },

  // --- North Residential Sector (Girls Hostel Breezeway at x = 4) ---
  { id: 'NODE_CORRIDOR_NORTH', x: 4, y: 0, z: -68, label: 'North Breezeway North' },
  { id: 'NODE_HOSTEL_ENTRY', x: -20, y: 0, z: -68, label: 'Girls Hostel Main Gateway' },

  // --- Northwest Sector (Chemistry Lab & Guest House) ---
  { id: 'NODE_NW_AVENUE_N', x: -90, y: 0, z: -76, label: 'Northwest Garden Promenade' },
  { id: 'NODE_CHEM_ENTRY', x: -90, y: 0, z: -50, label: 'Chemistry Lab Main Entrance' },
  { id: 'NODE_NW_JUNCTION', x: -90, y: 0, z: -20, label: 'Northwest Academic Junction' },
  { id: 'NODE_GUEST_ENTRY', x: -72, y: 0, z: -20, label: 'Guest House Entrance Portico' },

  // --- West Boulevard (Single Straight North-South Axis at x = -90) ---
  { id: 'NODE_ACADEMIC_ENTRY', x: -90, y: 0, z: -12, label: 'Academic Block Main Foyer' },
  { id: 'NODE_WEST_MID', x: -90, y: 0, z: 14, label: 'West Boulevard Dining Cross' },
  { id: 'NODE_LIBRARY_ENTRY', x: -90, y: 0, z: 32, label: 'Library Main Entrance' },
  { id: 'NODE_SEMINAR_ENTRY', x: -90, y: 0, z: 70, label: 'Seminar Hall Entrance' },

  // --- Central-West Dining Corridor (Straight East-West Axis at z = 14) ---
  { id: 'NODE_AUDITORIUM_ENTRY', x: -70, y: 0, z: 14, label: 'Auditorium Portico' },
  { id: 'NODE_CANTEEN_ENTRY', x: -50, y: 0, z: 14, label: 'Canteen Dining Terrace' },

  // --- East Sector (R. N. Shetty Auditorium & South Wing) ---
  { id: 'NODE_RNSHETTY_ENTRY', x: 46, y: 0, z: 5, label: 'R. N. Shetty Auditorium West Plaza' },
  { id: 'NODE_RNSHETTY_SOUTH', x: 74, y: 0, z: 48, label: 'R. N. Shetty Auditorium South Wing' }
];

const WALKWAY_EDGES_PROPOSED = [
  // 1. Central Parking & Entrance Axis (x = -4)
  { from: 'NODE_GATE_MAIN', to: 'NODE_PARKING_PLAZA' },
  { from: 'NODE_PARKING_PLAZA', to: 'NODE_PAVILION_ENTRY' },

  // 2. South Cross Promenade (Straight line at z = 52)
  { from: 'NODE_ADMIN_WEST', to: 'NODE_ADMIN_ENTRY' },
  { from: 'NODE_ADMIN_ENTRY', to: 'NODE_TEMPLE_SOUTH_APPROACH' },
  { from: 'NODE_TEMPLE_SOUTH_APPROACH', to: 'NODE_PAVILION_WEST' },
  { from: 'NODE_PAVILION_WEST', to: 'NODE_PAVILION_ENTRY' },
  { from: 'NODE_PAVILION_ENTRY', to: 'NODE_PAVILION_EAST' },
  { from: 'NODE_PAVILION_EAST', to: 'NODE_PUC_ENTRY' },
  { from: 'NODE_PUC_ENTRY', to: 'NODE_PUC_EAST' },

  // 3. Pavilion North-South Bypass Corridors
  { from: 'NODE_PAVILION_WEST', to: 'NODE_PAVILION_BYPASS_W' },
  { from: 'NODE_PAVILION_EAST', to: 'NODE_PAVILION_BYPASS_E' },

  // 4. Dedicated Temple Compound Axis
  { from: 'NODE_TEMPLE_SOUTH_APPROACH', to: 'NODE_TEMPLE_GATE' },
  { from: 'NODE_TEMPLE_GATE', to: 'NODE_TEMPLE_COURT' },
  { from: 'NODE_TEMPLE_COURT', to: 'NODE_TEMPLE_1' },
  { from: 'NODE_TEMPLE_COURT', to: 'NODE_TEMPLE_2' },

  // 5. Grand Perimeter Promenade Loop (Rectangle encircling Central Ground)
  // South edge: z = 30
  { from: 'NODE_PROM_SW', to: 'NODE_PAVILION_BYPASS_W' },
  { from: 'NODE_PAVILION_BYPASS_W', to: 'NODE_GROUND_SOUTH' },
  { from: 'NODE_GROUND_SOUTH', to: 'NODE_PAVILION_BYPASS_E' },
  { from: 'NODE_PAVILION_BYPASS_E', to: 'NODE_PROM_SE' },
  // East edge: x = 46
  { from: 'NODE_PROM_SE', to: 'NODE_RNSHETTY_ENTRY' },
  { from: 'NODE_RNSHETTY_ENTRY', to: 'NODE_PROM_NE' },
  // North edge: z = -26
  { from: 'NODE_PROM_NE', to: 'NODE_RMSHETTY_ENTRY' },
  { from: 'NODE_RMSHETTY_ENTRY', to: 'NODE_CORRIDOR_SOUTH' },
  { from: 'NODE_CORRIDOR_SOUTH', to: 'NODE_GROUND_NORTH' },
  { from: 'NODE_GROUND_NORTH', to: 'NODE_CS_ENTRY' },
  { from: 'NODE_CS_ENTRY', to: 'NODE_PROM_NW' },
  // West edge: x = -38
  { from: 'NODE_PROM_NW', to: 'NODE_GROUND_WEST_N' },
  { from: 'NODE_GROUND_WEST_N', to: 'NODE_GROUND_WEST_MID' },
  { from: 'NODE_GROUND_WEST_MID', to: 'NODE_PROM_SW' },

  // 6. North Breezeway to Girls Hostel (x = 4)
  { from: 'NODE_CORRIDOR_SOUTH', to: 'NODE_CORRIDOR_NORTH' },
  { from: 'NODE_CORRIDOR_NORTH', to: 'NODE_HOSTEL_ENTRY' },

  // 7. Northwest Academic Corridor (Straight east-west at z = -20)
  { from: 'NODE_NW_JUNCTION', to: 'NODE_GUEST_ENTRY' },
  { from: 'NODE_GUEST_ENTRY', to: 'NODE_GROUND_WEST_N' },

  // 8. West Academic Boulevard (Straight north-south at x = -90)
  { from: 'NODE_NW_AVENUE_N', to: 'NODE_CHEM_ENTRY' },
  { from: 'NODE_CHEM_ENTRY', to: 'NODE_NW_JUNCTION' },
  { from: 'NODE_NW_JUNCTION', to: 'NODE_ACADEMIC_ENTRY' },
  { from: 'NODE_ACADEMIC_ENTRY', to: 'NODE_WEST_MID' },
  { from: 'NODE_WEST_MID', to: 'NODE_LIBRARY_ENTRY' },
  { from: 'NODE_LIBRARY_ENTRY', to: 'NODE_ADMIN_WEST' },
  { from: 'NODE_ADMIN_WEST', to: 'NODE_SEMINAR_ENTRY' },

  // 9. Central-West Dining Corridor (Straight east-west at z = 14)
  { from: 'NODE_WEST_MID', to: 'NODE_AUDITORIUM_ENTRY' },
  { from: 'NODE_AUDITORIUM_ENTRY', to: 'NODE_CANTEEN_ENTRY' },
  { from: 'NODE_CANTEEN_ENTRY', to: 'NODE_GROUND_WEST_MID' },

  // 10. East Sector Connections (PUC & R. N. Shetty Auditorium)
  { from: 'NODE_PUC_ENTRY', to: 'NODE_PROM_SE' },
  { from: 'NODE_PUC_EAST', to: 'NODE_RNSHETTY_SOUTH' }
];

console.log(`Checking ${BUILDINGS_3D.length} buildings, ${WALKWAY_NODES_PROPOSED.length} nodes, ${WALKWAY_EDGES_PROPOSED.length} edges.`);

// Collision test
const nodeMap = new Map();
WALKWAY_NODES_PROPOSED.forEach(n => nodeMap.set(n.id, n));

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
WALKWAY_EDGES_PROPOSED.forEach(edge => {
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

// Connectivity test
const adj = new Map();
WALKWAY_NODES_PROPOSED.forEach(n => adj.set(n.id, []));
WALKWAY_EDGES_PROPOSED.forEach(e => {
  const u = nodeMap.get(e.from);
  const v = nodeMap.get(e.to);
  const dist = Math.hypot(v.x - u.x, v.z - u.z);
  adj.get(e.from).push({ to: e.to, dist });
  adj.get(e.to).push({ to: e.from, dist });
});

function dijkstra(startId, destId) {
  const dists = new Map();
  const prev = new Map();
  WALKWAY_NODES_PROPOSED.forEach(n => dists.set(n.id, Infinity));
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
