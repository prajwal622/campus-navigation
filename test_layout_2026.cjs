const BUILDINGS_TEST = [
  {
    id: 'chemistry_lab',
    name: 'Chemistry Lab',
    shortName: 'Chemistry Lab',
    category: 'labs',
    position: { x: -112, y: 0, z: -66 },
    dimensions: { width: 34, depth: 22 },
    nodeId: 'NODE_CHEM_ENTRY'
  },
  {
    id: 'ss_williams_1',
    name: 'S.S. Williams — Building 1',
    shortName: 'S.S. Williams',
    category: 'hostel',
    position: { x: -70, y: 0, z: -88 },
    dimensions: { width: 32, depth: 20 },
    nodeId: 'NODE_SSW1_ENTRY'
  },
  {
    id: 'ss_williams_2',
    name: 'S.S. Williams — Building 2',
    shortName: 'S.S. Williams',
    category: 'hostel',
    position: { x: -70, y: 0, z: -64 },
    dimensions: { width: 28, depth: 18 },
    nodeId: 'NODE_SSW2_ENTRY'
  },
  {
    id: 'guest_house',
    name: 'Guest House',
    shortName: 'Guest House',
    category: 'hostel',
    position: { x: -68, y: 0, z: -36 },
    dimensions: { width: 26, depth: 20 },
    nodeId: 'NODE_GUEST_ENTRY'
  },
  {
    id: 'cs_building',
    name: 'CS Building (Computer Science Dept)',
    shortName: 'C.S. Building',
    category: 'academic',
    position: { x: -28, y: 0, z: -44 },
    dimensions: { width: 56, depth: 18 },
    nodeId: 'NODE_CS_ENTRY'
  },
  {
    id: 'rm_shetty_block',
    name: 'R.M. Shetty Block',
    shortName: 'R.M. Shetty Block',
    category: 'academic',
    position: { x: 27, y: 0, z: -44 },
    dimensions: { width: 38, depth: 18 },
    nodeId: 'NODE_RMSHETTY_ENTRY'
  },
  {
    id: 'girls_hostel',
    name: 'Girls Hostel & Siddarameshwara Residence',
    shortName: 'Girls Hostel',
    category: 'hostel',
    position: { x: -20, y: 0, z: -94 },
    dimensions: { width: 98, depth: 40 },
    nodeId: 'NODE_HOSTEL_ENTRY'
  },
  {
    id: 'academic_block',
    name: 'Main Academic Block',
    shortName: 'Academic Block',
    category: 'academic',
    position: { x: -112, y: 0, z: -12 },
    dimensions: { width: 38, depth: 38 },
    nodeId: 'NODE_ACADEMIC_ENTRY'
  },
  {
    id: 'library',
    name: 'Central Library',
    shortName: 'Library',
    category: 'academic',
    position: { x: -112, y: 0, z: 32 },
    dimensions: { width: 38, depth: 32 },
    nodeId: 'NODE_LIBRARY_ENTRY'
  },
  {
    id: 'seminar_hall',
    name: 'Seminar Hall',
    shortName: 'Seminar Hall',
    category: 'academic',
    position: { x: -112, y: 0, z: 70 },
    dimensions: { width: 28, depth: 22 },
    nodeId: 'NODE_SEMINAR_ENTRY'
  },
  {
    id: 'auditorium',
    name: 'Auditorium',
    shortName: 'Auditorium',
    category: 'academic',
    position: { x: -70, y: 0, z: 0 },
    dimensions: { width: 22, depth: 22 },
    nodeId: 'NODE_AUDITORIUM_ENTRY'
  },
  {
    id: 'canteen',
    name: 'Campus Canteen',
    shortName: 'Canteen',
    category: 'dining',
    position: { x: -50, y: 0, z: 0 },
    dimensions: { width: 14, depth: 16 },
    nodeId: 'NODE_CANTEEN_ENTRY'
  },
  {
    id: 'campus_temple_west',
    name: 'Campus Mandir (Temple 1)',
    shortName: 'Temple 1',
    category: 'spiritual',
    position: { x: -64, y: 0, z: 32 },
    dimensions: { width: 10, depth: 10 },
    nodeId: 'NODE_TEMPLE_1'
  },
  {
    id: 'campus_temple_east',
    name: 'Campus Mandir (Temple 2)',
    shortName: 'Temple 2',
    category: 'spiritual',
    position: { x: -48, y: 0, z: 32 },
    dimensions: { width: 10, depth: 10 },
    nodeId: 'NODE_TEMPLE_2'
  },
  {
    id: 'admin_block',
    name: 'Administrative Block',
    shortName: 'Administrative Block',
    category: 'admin',
    position: { x: -64, y: 0, z: 68 },
    dimensions: { width: 44, depth: 24 },
    nodeId: 'NODE_ADMIN_ENTRY'
  },
  {
    id: 'pavilion',
    name: 'Sports Pavilion',
    shortName: 'Pavilion',
    category: 'sports',
    position: { x: -4, y: 0, z: 40 },
    dimensions: { width: 38, depth: 14 },
    nodeId: 'NODE_PAVILION_ENTRY'
  },
  {
    id: 'parking',
    name: 'Main Entrance & Parking Plaza',
    shortName: 'Parking',
    category: 'gate',
    position: { x: -4, y: 0, z: 70 },
    dimensions: { width: 56, depth: 26 },
    nodeId: 'NODE_GATE_MAIN'
  },
  {
    id: 'puc_building',
    name: 'PUC Building',
    shortName: 'PUC Building',
    category: 'labs',
    position: { x: 54, y: 0, z: 68 },
    dimensions: { width: 44, depth: 22 },
    nodeId: 'NODE_PUC_ENTRY'
  },
  {
    id: 'rn_shetty_auditorium',
    name: 'R. N. Shetty Auditorium',
    shortName: 'R. N. Shetty Auditorium',
    category: 'academic',
    position: { x: 74, y: 0, z: 5 },
    dimensions: { width: 42, depth: 80 },
    nodeId: 'NODE_RNSHETTY_ENTRY'
  },
  {
    id: 'central_ground',
    name: 'Central Sports Ground',
    shortName: 'Ground',
    category: 'sports',
    position: { x: 0, y: 0, z: 5 },
    dimensions: { width: 76, depth: 52 },
    nodeId: 'NODE_GROUND_SOUTH'
  }
];

const NODES_TEST = [
  // --- External South Highway & Sidewalk (z = 104) ---
  { id: 'NODE_HIGHWAY_WEST', x: -112, y: 0, z: 104, label: 'Main Highway (West Sector)' },
  { id: 'NODE_HIGHWAY_GATE', x: -4, y: 0, z: 104, label: 'Main Highway (SGBIT Crosswalk)' },
  { id: 'NODE_HIGHWAY_EAST', x: 74, y: 0, z: 104, label: 'Main Highway (East Sector)' },

  // --- SGBIT Main Entrance Gate (z = 88) ---
  { id: 'NODE_GATE_MAIN', x: -4, y: 0, z: 88, label: 'SGBIT Main Entrance Gate' },

  // --- Parking Area & Internal South Plaza (z = 70 to 86) ---
  { id: 'NODE_PARKING_PLAZA', x: -4, y: 0, z: 70, label: 'Parking Plaza Forecourt' },
  { id: 'NODE_PARKING_WEST', x: -36, y: 0, z: 52, label: 'Parking West Access' },
  { id: 'NODE_PARKING_EAST', x: 22, y: 0, z: 52, label: 'Parking East Access' },

  // --- South Cross Promenade (z = 52) connecting Admin, Parking, PUC ---
  { id: 'NODE_ADMIN_WEST', x: -90, y: 0, z: 52, label: 'Administrative Block West Walk' },
  { id: 'NODE_ADMIN_ENTRY', x: -64, y: 0, z: 52, label: 'Administrative Block Grand Portal' },
  { id: 'NODE_PAVILION_WEST', x: -26, y: 0, z: 52, label: 'Pavilion Southwest Bypass' },
  { id: 'NODE_PAVILION_ENTRY', x: -4, y: 0, z: 52, label: 'Pavilion South Portico' },
  { id: 'NODE_PAVILION_EAST', x: 22, y: 0, z: 52, label: 'Pavilion Southeast Bypass' },
  { id: 'NODE_PUC_ENTRY', x: 54, y: 0, z: 52, label: 'PUC Building Main Entrance' },
  { id: 'NODE_PUC_EAST', x: 80, y: 0, z: 52, label: 'PUC East Courtyard' },

  // --- Grand Perimeter Promenade (encircling Central Sports Ground) ---
  // South edge: z = 30
  { id: 'NODE_PROM_SW', x: -38, y: 0, z: 30, label: 'Grand Promenade Southwest Corner' },
  { id: 'NODE_GROUND_SOUTH', x: 0, y: 0, z: 30, label: 'South Promenade (Pavilion Front)' },
  { id: 'NODE_PROM_SE', x: 46, y: 0, z: 30, label: 'Grand Promenade Southeast Corner' },

  // West edge: x = -38
  { id: 'NODE_GROUND_WEST', x: -38, y: 0, z: 5, label: 'West Promenade (Garden Walk)' },
  { id: 'NODE_PROM_NW', x: -38, y: 0, z: -26, label: 'Grand Promenade Northwest Corner' },

  // North edge: z = -26
  { id: 'NODE_GROUND_NORTH', x: 0, y: 0, z: -26, label: 'North Promenade Center' },
  { id: 'NODE_CORRIDOR_SOUTH', x: 4, y: 0, z: -26, label: 'North Breezeway South' },
  { id: 'NODE_CORRIDOR_NORTH', x: 4, y: 0, z: -68, label: 'North Breezeway North' },
  { id: 'NODE_PROM_NE', x: 46, y: 0, z: -26, label: 'Grand Promenade Northeast Corner' },

  // East edge: x = 46
  { id: 'NODE_GROUND_EAST', x: 46, y: 0, z: 5, label: 'East Promenade (Auditorium Plaza)' },

  // --- North Academic & Residential Sector ---
  { id: 'NODE_CS_ENTRY', x: -28, y: 0, z: -26, label: 'C.S. Building Main Entrance' },
  { id: 'NODE_RMSHETTY_ENTRY', x: 27, y: 0, z: -26, label: 'R.M. Shetty Block Entrance' },
  { id: 'NODE_HOSTEL_ENTRY', x: -20, y: 0, z: -68, label: 'Girls Hostel Main Gateway' },

  // --- Northwest Sector (Chemistry Lab, S.S. Williams 1 & 2, Guest House) ---
  { id: 'NODE_NW_AVENUE_N', x: -90, y: 0, z: -88, label: 'Northwest Avenue North' },
  { id: 'NODE_SSW1_CROSS', x: -90, y: 0, z: -74, label: 'S.S. Williams 1 Junction' },
  { id: 'NODE_SSW1_ENTRY', x: -70, y: 0, z: -74, label: 'S.S. Williams Building 1 Entrance' },
  { id: 'NODE_CHEM_ENTRY', x: -90, y: 0, z: -66, label: 'Chemistry Lab Main Entrance' },
  { id: 'NODE_SSW2_CROSS', x: -90, y: 0, z: -52, label: 'S.S. Williams 2 Junction' },
  { id: 'NODE_SSW2_ENTRY', x: -70, y: 0, z: -52, label: 'S.S. Williams Building 2 Entrance' },
  { id: 'NODE_NW_JUNCTION', x: -90, y: 0, z: -22, label: 'Northwest Academic Junction' },
  { id: 'NODE_GUEST_ENTRY', x: -68, y: 0, z: -22, label: 'Guest House Entrance Portico' },

  // --- West Boulevard (x = -90: North-South artery connecting West Buildings) ---
  { id: 'NODE_ACADEMIC_ENTRY', x: -90, y: 0, z: -12, label: 'Academic Block Main Foyer' },
  { id: 'NODE_WEST_MID', x: -90, y: 0, z: 16, label: 'West Boulevard Central Cross' },
  { id: 'NODE_LIBRARY_ENTRY', x: -90, y: 0, z: 32, label: 'Library Main Entrance' },
  { id: 'NODE_SEMINAR_ENTRY', x: -90, y: 0, z: 70, label: 'Seminar Hall Entrance' },

  // --- Central-West Sector (Auditorium, Canteen, Temples) ---
  { id: 'NODE_AUDITORIUM_ENTRY', x: -70, y: 0, z: 16, label: 'Auditorium Portico' },
  { id: 'NODE_CANTEEN_ENTRY', x: -50, y: 0, z: 16, label: 'Canteen Dining Terrace' },
  { id: 'NODE_TEMPLE_PLAZA', x: -56, y: 0, z: 42, label: 'Twin Temples Forecourt' },
  { id: 'NODE_TEMPLE_1', x: -64, y: 0, z: 42, label: 'Temple 1 (Lord Shiva)' },
  { id: 'NODE_TEMPLE_2', x: -48, y: 0, z: 42, label: 'Temple 2 (Lord Ganesha)' },
  { id: 'NODE_TEMPLE_EAST_WALK', x: -38, y: 0, z: 42, label: 'Temple Promenade Link' },

  // --- East Sector (R. N. Shetty Auditorium & Courtyard) ---
  { id: 'NODE_RNSHETTY_ENTRY', x: 46, y: 0, z: 5, label: 'R. N. Shetty Auditorium West Plaza' },
  { id: 'NODE_RNSHETTY_SOUTH', x: 74, y: 0, z: 48, label: 'R. N. Shetty Auditorium South Wing' }
];

const EDGES_TEST = [
  // 1. Highway connections & Main Gate
  { from: 'NODE_HIGHWAY_WEST', to: 'NODE_HIGHWAY_GATE' },
  { from: 'NODE_HIGHWAY_GATE', to: 'NODE_HIGHWAY_EAST' },
  { from: 'NODE_HIGHWAY_GATE', to: 'NODE_GATE_MAIN' },

  // 2. Main Gate to Parking & South Walkways
  { from: 'NODE_GATE_MAIN', to: 'NODE_PARKING_PLAZA' },
  { from: 'NODE_PARKING_PLAZA', to: 'NODE_PAVILION_ENTRY' },

  // 3. South Cross Promenade (z = 52)
  { from: 'NODE_ADMIN_WEST', to: 'NODE_ADMIN_ENTRY' },
  { from: 'NODE_ADMIN_ENTRY', to: 'NODE_PAVILION_WEST' },
  { from: 'NODE_PAVILION_WEST', to: 'NODE_PAVILION_ENTRY' },
  { from: 'NODE_PAVILION_ENTRY', to: 'NODE_PAVILION_EAST' },
  { from: 'NODE_PAVILION_EAST', to: 'NODE_PUC_ENTRY' },
  { from: 'NODE_PUC_ENTRY', to: 'NODE_PUC_EAST' },

  // 4. Pavilion bypass & Ground connection
  { from: 'NODE_PAVILION_WEST', to: 'NODE_PROM_SW' },
  { from: 'NODE_PAVILION_EAST', to: 'NODE_PROM_SE' },

  // 5. Grand Perimeter Promenade Loop (encircling Central Sports Ground)
  { from: 'NODE_PROM_SW', to: 'NODE_GROUND_SOUTH' },
  { from: 'NODE_GROUND_SOUTH', to: 'NODE_PROM_SE' },
  { from: 'NODE_PROM_SE', to: 'NODE_GROUND_EAST' },
  { from: 'NODE_GROUND_EAST', to: 'NODE_PROM_NE' },
  { from: 'NODE_PROM_NE', to: 'NODE_RMSHETTY_ENTRY' },
  { from: 'NODE_RMSHETTY_ENTRY', to: 'NODE_CORRIDOR_SOUTH' },
  { from: 'NODE_CORRIDOR_SOUTH', to: 'NODE_GROUND_NORTH' },
  { from: 'NODE_GROUND_NORTH', to: 'NODE_CS_ENTRY' },
  { from: 'NODE_CS_ENTRY', to: 'NODE_PROM_NW' },
  { from: 'NODE_PROM_NW', to: 'NODE_GROUND_WEST' },
  { from: 'NODE_GROUND_WEST', to: 'NODE_PROM_SW' },

  // 6. North Sector (Girls Hostel via North Breezeway)
  { from: 'NODE_CORRIDOR_SOUTH', to: 'NODE_CORRIDOR_NORTH' },
  { from: 'NODE_CORRIDOR_NORTH', to: 'NODE_HOSTEL_ENTRY' },

  // 7. Northwest Sector (West Boulevard at x = -90)
  { from: 'NODE_NW_AVENUE_N', to: 'NODE_SSW1_CROSS' },
  { from: 'NODE_SSW1_CROSS', to: 'NODE_SSW1_ENTRY' },
  { from: 'NODE_SSW1_CROSS', to: 'NODE_CHEM_ENTRY' },
  { from: 'NODE_CHEM_ENTRY', to: 'NODE_SSW2_CROSS' },
  { from: 'NODE_SSW2_CROSS', to: 'NODE_SSW2_ENTRY' },
  { from: 'NODE_SSW2_CROSS', to: 'NODE_NW_JUNCTION' },
  { from: 'NODE_NW_JUNCTION', to: 'NODE_GUEST_ENTRY' },
  { from: 'NODE_GUEST_ENTRY', to: 'NODE_PROM_NW' },

  // 8. West Boulevard (x = -90: Academic Block, Library, Seminar Hall)
  { from: 'NODE_NW_JUNCTION', to: 'NODE_ACADEMIC_ENTRY' },
  { from: 'NODE_ACADEMIC_ENTRY', to: 'NODE_WEST_MID' },
  { from: 'NODE_WEST_MID', to: 'NODE_LIBRARY_ENTRY' },
  { from: 'NODE_LIBRARY_ENTRY', to: 'NODE_ADMIN_WEST' },
  { from: 'NODE_ADMIN_WEST', to: 'NODE_SEMINAR_ENTRY' },

  // 9. Central-West Links (Auditorium, Canteen, Temples)
  { from: 'NODE_WEST_MID', to: 'NODE_AUDITORIUM_ENTRY' },
  { from: 'NODE_AUDITORIUM_ENTRY', to: 'NODE_CANTEEN_ENTRY' },
  { from: 'NODE_CANTEEN_ENTRY', to: 'NODE_GROUND_WEST' },
  { from: 'NODE_ADMIN_ENTRY', to: 'NODE_TEMPLE_PLAZA' },
  { from: 'NODE_TEMPLE_PLAZA', to: 'NODE_TEMPLE_1' },
  { from: 'NODE_TEMPLE_PLAZA', to: 'NODE_TEMPLE_2' },
  { from: 'NODE_TEMPLE_2', to: 'NODE_TEMPLE_EAST_WALK' },
  { from: 'NODE_TEMPLE_EAST_WALK', to: 'NODE_PROM_SW' },

  // 10. East Sector (R. N. Shetty Auditorium & PUC)
  { from: 'NODE_GROUND_EAST', to: 'NODE_RNSHETTY_ENTRY' },
  { from: 'NODE_PUC_EAST', to: 'NODE_RNSHETTY_SOUTH' },
  { from: 'NODE_PUC_ENTRY', to: 'NODE_PROM_SE' }
];

// Run Collision & Route Tests
const nodeMap = new Map();
NODES_TEST.forEach(n => nodeMap.set(n.id, n));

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

const bldgBoxes = BUILDINGS_TEST.filter(b => b.id !== 'central_ground' && b.id !== 'parking').map(b => {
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
EDGES_TEST.forEach(edge => {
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

console.log('=== TEST 1: BUILDING COLLISIONS ===');
if (collisions.length === 0) {
  console.log('PASS: 0 building collisions detected!');
} else {
  console.error('FAIL: Collisions:', JSON.stringify(collisions, null, 2));
}

// Connectivity test
const adj = new Map();
NODES_TEST.forEach(n => adj.set(n.id, []));
EDGES_TEST.forEach(e => {
  const u = nodeMap.get(e.from);
  const v = nodeMap.get(e.to);
  const dist = Math.hypot(v.x - u.x, v.z - u.z);
  adj.get(e.from).push({ to: e.to, dist });
  adj.get(e.to).push({ to: e.from, dist });
});

function dijkstra(startId, destId) {
  const dists = new Map();
  NODES_TEST.forEach(n => dists.set(n.id, Infinity));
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
        pq.push({ id: neighbor.to, d: alt });
      }
    }
  }
  return dists.get(destId) !== Infinity;
}

console.log('\n=== TEST 2: ALL-PAIRS CONNECTIVITY ===');
let failCount = 0;
const destinations = BUILDINGS_TEST.map(b => ({ id: b.id, name: b.name, nodeId: b.nodeId }));

for (let i = 0; i < destinations.length; i++) {
  for (let j = 0; j < destinations.length; j++) {
    if (i === j) continue;
    const fromBldg = destinations[i];
    const toBldg = destinations[j];
    const ok = dijkstra(fromBldg.nodeId, toBldg.nodeId);
    if (!ok) {
      console.error(`FAIL: No path from ${fromBldg.name} (${fromBldg.nodeId}) to ${toBldg.name} (${toBldg.nodeId})`);
      failCount++;
    }
  }
}

if (failCount === 0) {
  console.log(`PASS: All ${destinations.length} buildings are 100% interconnected!`);
} else {
  console.error(`FAIL: ${failCount} routes failed.`);
}
