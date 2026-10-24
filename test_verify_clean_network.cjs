const { BUILDINGS_3D } = require('./src/data/campus3DData.js');

const PROPOSED_NODES = [
  // --- South Main Entrance & Parking Axis ---
  { id: 'NODE_GATE_MAIN', x: -4, y: 0, z: 86, label: 'Main Entrance Gate' },
  { id: 'NODE_PARKING_WEST', x: -28, y: 0, z: 86, label: 'Southwest Parking Sidewalk' },
  { id: 'NODE_PARKING_EAST', x: 22, y: 0, z: 86, label: 'Southeast Parking Sidewalk' },
  { id: 'NODE_PARKING_PLAZA', x: -4, y: 0, z: 68, label: 'Parking Plaza Forecourt' },

  // --- Sports Pavilion Bypass Corridors (Clean bypass around pavilion) ---
  { id: 'NODE_PAVILION_ENTRY', x: -4, y: 0, z: 53, label: 'Pavellian (Rear Grandstand Entrance)' },
  { id: 'NODE_PAVILION_WEST', x: -28, y: 0, z: 53, label: 'West Pavilion Promenade Bypass' },
  { id: 'NODE_PAVILION_EAST', x: 20, y: 0, z: 53, label: 'East Pavilion Promenade Bypass' },

  // --- Grand Promenade Perimeter Loop (Encircling Central Sports Ground) ---
  { id: 'NODE_GROUND_SOUTH', x: 0, y: 0, z: 34, label: 'South Promenade (Pavilion Grandstand Front)' },
  { id: 'NODE_PROM_SW', x: -42, y: 0, z: 34, label: 'Grand Promenade Southwest Corner' },
  { id: 'NODE_GROUND_WEST', x: -42, y: 0, z: 5, label: 'West Promenade (Garden Walk)' },
  { id: 'NODE_PROM_NW', x: -42, y: 0, z: -28, label: 'Grand Promenade Northwest Corner' },
  { id: 'NODE_GROUND_NORTH', x: 0, y: 0, z: -28, label: 'North Promenade (CS South Walkway)' },
  { id: 'NODE_PROM_NE', x: 44, y: 0, z: -28, label: 'Grand Promenade Northeast Corner' },
  { id: 'NODE_GROUND_EAST', x: 44, y: 0, z: 5, label: 'East Promenade (RN Shetty Forecourt)' },
  { id: 'NODE_PROM_SE', x: 44, y: 0, z: 34, label: 'Grand Promenade Southeast Corner' },

  // --- South & Southwest Sector (Administrative Office & SW Facility) ---
  { id: 'NODE_OFFICE_ENTRY', x: -66, y: 0, z: 54, label: 'Administrative Office Grand Stairs' },
  { id: 'NODE_OFFICE_WEST', x: -96, y: 0, z: 54, label: 'Administrative Office West Walk' },
  { id: 'NODE_SW_CORNER', x: -96, y: 0, z: 74, label: 'Southwest Academic Corner' },
  { id: 'NODE_SW_PAVILION', x: -122, y: 0, z: 74, label: 'Southwest Campus Pavilion' },

  // --- West Academic Boulevard (x = -96: Primary North-South Artery) ---
  { id: 'NODE_SEMINAR_ENTRY', x: -96, y: 0, z: 44, label: 'Seminar Hall Main Entrance' },
  { id: 'NODE_ACADEMIC_CROSS', x: -96, y: 0, z: 24, label: 'Academic & Dining Junction' },
  { id: 'NODE_ACADEMIC_ENTRY', x: -96, y: 0, z: 8, label: 'Academic Block Main Foyer' },
  { id: 'NODE_WEST_NORTH_PATH', x: -96, y: 0, z: -28, label: 'Academic Boulevard North Junction' },

  // --- Central West Spiritual & Dining Core (Temples & Canteen) ---
  { id: 'NODE_TEMPLE_ENTRY', x: -56, y: 0, z: 46, label: 'Twin Temples Forecourt Plaza' },
  { id: 'NODE_TEMPLE_WEST', x: -63, y: 0, z: 44, label: 'Campus Mandir (West Shrine - Lord Shiva)' },
  { id: 'NODE_TEMPLE_EAST', x: -49, y: 0, z: 44, label: 'Campus Mandir (East Shrine - Lord Ganesha)' },
  { id: 'NODE_CANTEEN_ENTRY', x: -56, y: 0, z: 24, label: 'Campus Canteen Dining Terrace' },
  { id: 'NODE_CANTEEN_EAST', x: -42, y: 0, z: 24, label: 'Canteen East Promenade Link' },
  { id: 'NODE_PROM_SW_APPROACH', x: -42, y: 0, z: 46, label: 'Southwest Promenade Temple Approach' },

  // --- Northwest Sector (Side Residence & Girls Hostel Link) ---
  { id: 'NODE_SIDE_RESIDENCE', x: -74, y: 0, z: -68, label: 'Side Residence Entrance' },
  { id: 'NODE_NW_AVENUE', x: -74, y: 0, z: -28, label: 'Northwest Tree Avenue' },

  // --- North Sector (CS Building & Girls Hostel) ---
  { id: 'NODE_CS_ENTRY', x: -28, y: 0, z: -28, label: 'CS Building Main Entrance' },
  { id: 'NODE_CS_EAST_WING', x: 6, y: 0, z: -28, label: 'CS Building East Portico' },
  { id: 'NODE_HOSTEL_APPROACH', x: 6, y: 0, z: -68, label: 'Girls Hostel Approach Avenue' },
  { id: 'NODE_HOSTEL_ENTRY', x: -22, y: 0, z: -68, label: 'Girls Hostel Courtyard Gate' },
  { id: 'NODE_HOSTEL_COURTYARD', x: -22, y: 0, z: -88, label: 'Girls Hostel Inner Lawn' },

  // --- East Sector (PUC, RN Shetty Polytechnic, North Workshop, Bogale, Snehatthi Marg) ---
  { id: 'NODE_PUC_ENTRY', x: 36, y: 0, z: 52, label: 'PUC Building North Portico' },
  { id: 'NODE_PUC_EAST', x: 75, y: 0, z: 52, label: 'PUC East Courtyard' },
  { id: 'NODE_PUC_SOUTH', x: 22, y: 0, z: 72, label: 'PUC South Parking Sidewalk' },
  { id: 'NODE_BOGALE_APPROACH', x: 75, y: 0, z: 64, label: 'Bogale Courtyard Approach' },
  { id: 'NODE_BOGALE_ENTRY', x: 88, y: 0, z: 64, label: 'Bogale Building Annex' },
  { id: 'NODE_BOGALE_EAST', x: 116, y: 0, z: 64, label: 'Bogale Snehatthi Marg Link' },
  { id: 'NODE_RNSHETTY_SOUTH', x: 75, y: 0, z: 48, label: 'RN Shetty South Entrance Portal' },
  { id: 'NODE_RNSHETTY_ENTRY', x: 48, y: 0, z: 5, label: 'RN Shetty Polytechnic Plaza' },
  { id: 'NODE_RNSHETTY_COURTYARD', x: 72, y: 0, z: 5, label: 'Polytechnic Inner Quadrangle' },
  { id: 'NODE_RNSHETTY_NORTH', x: 72, y: 0, z: -38, label: 'RN Shetty North Gate Portal' },
  { id: 'NODE_NE_COMPLEX', x: 56, y: 0, z: -38, label: 'North Workshop Complex' },
  { id: 'NODE_NE_EAST', x: 86, y: 0, z: -38, label: 'North Workshop East Portico' },
  { id: 'NODE_SNEHATTHI_NORTH', x: 92, y: 0, z: -65, label: 'Snehatthi Marg (North Avenue)' },
  { id: 'NODE_SNEHATTHI_MID', x: 104, y: 0, z: 0, label: 'Snehatthi Marg (Mid Avenue)' },
  { id: 'NODE_SNEHATTHI_SOUTH', x: 116, y: 0, z: 58, label: 'Snehatthi Marg (South Avenue)' }
];

const PROPOSED_EDGES = [
  // 1. South Main Gateway & Parking Axis
  { from: 'NODE_GATE_MAIN', to: 'NODE_PARKING_PLAZA' },
  { from: 'NODE_GATE_MAIN', to: 'NODE_PARKING_WEST' },
  { from: 'NODE_GATE_MAIN', to: 'NODE_PARKING_EAST' },
  { from: 'NODE_PARKING_WEST', to: 'NODE_PAVILION_WEST' },
  { from: 'NODE_PARKING_EAST', to: 'NODE_PUC_SOUTH' },
  { from: 'NODE_PUC_SOUTH', to: 'NODE_PAVILION_EAST' },
  { from: 'NODE_PARKING_PLAZA', to: 'NODE_PAVILION_WEST' },
  { from: 'NODE_PARKING_PLAZA', to: 'NODE_PAVILION_EAST' },
  { from: 'NODE_PARKING_PLAZA', to: 'NODE_PAVILION_ENTRY' },

  // 2. Pavilion Bypass Promenades (Connecting Parking to South Promenade around Pavilion)
  { from: 'NODE_PAVILION_WEST', to: 'NODE_PROM_SW_APPROACH' },
  { from: 'NODE_PROM_SW_APPROACH', to: 'NODE_PROM_SW' },
  { from: 'NODE_PAVILION_WEST', to: 'NODE_PAVILION_ENTRY' },
  { from: 'NODE_PAVILION_EAST', to: 'NODE_PROM_SE' },
  { from: 'NODE_PAVILION_EAST', to: 'NODE_PAVILION_ENTRY' },

  // 3. Grand Promenade Perimeter Loop (Clean rectangular walkway encircling Central Sports Ground)
  // South Promenade: z = 34
  { from: 'NODE_PROM_SW', to: 'NODE_GROUND_SOUTH' },
  { from: 'NODE_GROUND_SOUTH', to: 'NODE_PROM_SE' },
  // East Promenade: x = 44
  { from: 'NODE_PROM_SE', to: 'NODE_GROUND_EAST' },
  { from: 'NODE_GROUND_EAST', to: 'NODE_PROM_NE' },
  // North Promenade: z = -28
  { from: 'NODE_PROM_NE', to: 'NODE_GROUND_NORTH' },
  { from: 'NODE_GROUND_NORTH', to: 'NODE_PROM_NW' },
  // West Promenade: x = -42
  { from: 'NODE_PROM_NW', to: 'NODE_GROUND_WEST' },
  { from: 'NODE_GROUND_WEST', to: 'NODE_CANTEEN_EAST' },
  { from: 'NODE_CANTEEN_EAST', to: 'NODE_PROM_SW' },

  // 4. Administrative Office Connectors
  { from: 'NODE_PAVILION_WEST', to: 'NODE_OFFICE_ENTRY' },
  { from: 'NODE_OFFICE_ENTRY', to: 'NODE_OFFICE_WEST' },
  { from: 'NODE_OFFICE_WEST', to: 'NODE_SEMINAR_ENTRY' },
  { from: 'NODE_OFFICE_WEST', to: 'NODE_SW_CORNER' },
  { from: 'NODE_SW_CORNER', to: 'NODE_SW_PAVILION' },

  // 5. West Academic Boulevard (x = -96: Primary North-South Artery)
  { from: 'NODE_SW_CORNER', to: 'NODE_SEMINAR_ENTRY' },
  { from: 'NODE_SEMINAR_ENTRY', to: 'NODE_ACADEMIC_CROSS' },
  { from: 'NODE_ACADEMIC_CROSS', to: 'NODE_ACADEMIC_ENTRY' },
  { from: 'NODE_ACADEMIC_ENTRY', to: 'NODE_WEST_NORTH_PATH' },

  // 6. Sacred Temples & Canteen Cross-Connectors
  { from: 'NODE_SEMINAR_ENTRY', to: 'NODE_TEMPLE_ENTRY' },
  { from: 'NODE_TEMPLE_ENTRY', to: 'NODE_TEMPLE_WEST' },
  { from: 'NODE_TEMPLE_ENTRY', to: 'NODE_TEMPLE_EAST' },
  { from: 'NODE_TEMPLE_ENTRY', to: 'NODE_OFFICE_ENTRY' },
  { from: 'NODE_TEMPLE_ENTRY', to: 'NODE_PROM_SW_APPROACH' },
  { from: 'NODE_TEMPLE_ENTRY', to: 'NODE_CANTEEN_ENTRY' },
  { from: 'NODE_ACADEMIC_CROSS', to: 'NODE_CANTEEN_ENTRY' },
  { from: 'NODE_CANTEEN_ENTRY', to: 'NODE_CANTEEN_EAST' },

  // 7. Northwest Sector (Side Residence & North Promenade Link)
  { from: 'NODE_WEST_NORTH_PATH', to: 'NODE_NW_AVENUE' },
  { from: 'NODE_NW_AVENUE', to: 'NODE_PROM_NW' },
  { from: 'NODE_NW_AVENUE', to: 'NODE_SIDE_RESIDENCE' },
  { from: 'NODE_SIDE_RESIDENCE', to: 'NODE_HOSTEL_ENTRY' },

  // 8. North CS Building & Girls Hostel Network
  { from: 'NODE_PROM_NW', to: 'NODE_CS_ENTRY' },
  { from: 'NODE_CS_ENTRY', to: 'NODE_GROUND_NORTH' },
  { from: 'NODE_GROUND_NORTH', to: 'NODE_CS_EAST_WING' },
  { from: 'NODE_CS_EAST_WING', to: 'NODE_PROM_NE' },
  { from: 'NODE_CS_EAST_WING', to: 'NODE_HOSTEL_APPROACH' },
  { from: 'NODE_HOSTEL_APPROACH', to: 'NODE_HOSTEL_ENTRY' },
  { from: 'NODE_HOSTEL_ENTRY', to: 'NODE_HOSTEL_COURTYARD' },

  // 9. East Sector (PUC, RN Shetty Polytechnic, North Workshop, Bogale)
  { from: 'NODE_PAVILION_EAST', to: 'NODE_PUC_ENTRY' },
  { from: 'NODE_PUC_ENTRY', to: 'NODE_PROM_SE' },
  { from: 'NODE_PUC_ENTRY', to: 'NODE_PUC_EAST' },
  { from: 'NODE_PUC_EAST', to: 'NODE_RNSHETTY_SOUTH' },
  { from: 'NODE_PUC_EAST', to: 'NODE_BOGALE_APPROACH' },
  { from: 'NODE_BOGALE_APPROACH', to: 'NODE_BOGALE_ENTRY' },
  { from: 'NODE_BOGALE_ENTRY', to: 'NODE_BOGALE_EAST' },
  { from: 'NODE_BOGALE_EAST', to: 'NODE_SNEHATTHI_SOUTH' },
  { from: 'NODE_BOGALE_EAST', to: 'NODE_SNEHATTHI_MID' },

  // RN Shetty Polytechnic & North Workshop
  { from: 'NODE_GROUND_EAST', to: 'NODE_RNSHETTY_ENTRY' },
  { from: 'NODE_RNSHETTY_ENTRY', to: 'NODE_RNSHETTY_COURTYARD' },
  { from: 'NODE_RNSHETTY_SOUTH', to: 'NODE_RNSHETTY_COURTYARD' },
  { from: 'NODE_RNSHETTY_COURTYARD', to: 'NODE_RNSHETTY_NORTH' },
  { from: 'NODE_RNSHETTY_NORTH', to: 'NODE_NE_COMPLEX' },

  { from: 'NODE_PROM_NE', to: 'NODE_NE_COMPLEX' },
  { from: 'NODE_CS_EAST_WING', to: 'NODE_NE_COMPLEX' },
  { from: 'NODE_NE_COMPLEX', to: 'NODE_NE_EAST' },
  { from: 'NODE_NE_EAST', to: 'NODE_SNEHATTHI_NORTH' },
  { from: 'NODE_NE_EAST', to: 'NODE_SNEHATTHI_MID' },

  // Snehatthi Marg avenue
  { from: 'NODE_SNEHATTHI_NORTH', to: 'NODE_SNEHATTHI_MID' },
  { from: 'NODE_SNEHATTHI_MID', to: 'NODE_SNEHATTHI_SOUTH' }
];

const nodeMap = new Map();
PROPOSED_NODES.forEach(n => nodeMap.set(n.id, n));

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

// Bounding boxes excluding courtyards of U-shaped and quadrangle buildings
const bldgBoxes = BUILDINGS_3D.filter(b => 
  b.id !== 'central_ground' && 
  b.id !== 'snehatthi_marg' && 
  b.id !== 'main_entrance_gate' &&
  b.id !== 'girls_hostel' && 
  b.id !== 'rn_shetty_polytechnic'
).map(b => {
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
PROPOSED_EDGES.forEach(edge => {
  const u = nodeMap.get(edge.from);
  const v = nodeMap.get(edge.to);
  if (!u || !v) {
    console.error('Missing node:', edge);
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

console.log('Total Solid Building Collisions Detected:', collisions.length);
if (collisions.length > 0) {
  console.log(JSON.stringify(collisions, null, 2));
}

// Check Dijkstra connectivity for all 17 buildings
const testDestinations = [
  'academic_block',
  'puc_building',
  'sports_pavilion',
  'central_ground',
  'admin_office',
  'cs_building',
  'girls_hostel',
  'rn_shetty_polytechnic',
  'northeast_poly_block',
  'bogale_building',
  'snehatthi_marg',
  'campus_temple_west',
  'campus_temple_east',
  'canteen',
  'seminar_hall',
  'sw_facility',
  'side_residence'
];

function dijkstra(startId, endId) {
  const dist = new Map();
  const prev = new Map();
  const unvisited = new Set();

  PROPOSED_NODES.forEach(n => {
    dist.set(n.id, Infinity);
    unvisited.add(n.id);
  });
  dist.set(startId, 0);

  const adj = new Map();
  PROPOSED_NODES.forEach(n => adj.set(n.id, []));
  PROPOSED_EDGES.forEach(e => {
    const u = nodeMap.get(e.from);
    const v = nodeMap.get(e.to);
    const d = Math.hypot(v.x - u.x, v.z - u.z);
    adj.get(e.from).push({ id: e.to, dist: d });
    adj.get(e.to).push({ id: e.from, dist: d });
  });

  while (unvisited.size > 0) {
    let curr = null;
    let minD = Infinity;
    for (let id of unvisited) {
      if (dist.get(id) < minD) {
        minD = dist.get(id);
        curr = id;
      }
    }
    if (!curr || minD === Infinity) break;
    if (curr === endId) break;
    unvisited.delete(curr);

    for (let neighbor of adj.get(curr)) {
      if (!unvisited.has(neighbor.id)) continue;
      const alt = dist.get(curr) + neighbor.dist;
      if (alt < dist.get(neighbor.id)) {
        dist.set(neighbor.id, alt);
        prev.set(neighbor.id, curr);
      }
    }
  }

  return dist.get(endId) < Infinity;
}

let allConnected = true;
testDestinations.forEach(destId => {
  const bldg = BUILDINGS_3D.find(b => b.id === destId);
  const ok = dijkstra('NODE_GATE_MAIN', bldg.nodeId);
  if (!ok) {
    console.error(`Route failed to ${destId} (${bldg.nodeId})`);
    allConnected = false;
  }
});
console.log('All 17 destinations connected and routable:', allConnected);

module.exports = { PROPOSED_NODES, PROPOSED_EDGES };
