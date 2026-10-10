/**
 * SGBIT 3D Campus Data & Spatial Layout
 * Accurately calibrated to the UPDATED College Campus Map (October 2026).
 *
 * Coordinate System:
 * - Units: Meters (1 unit = 1 meter)
 * - Origin (0, 0, 0): Center of campus, within the central sports ground
 * - X: West (-) to East (+)
 * - Z: North (-) to South (+)
 * - Y: Height above ground (vertical)
 */

export const CAMPUS_3D_CONFIG = {
  bounds: {
    width: 290, // East-West extent
    depth: 250, // North-South extent
  },
  scaleFactorMeters: 1.0,
  walkingSpeedMps: 1.35 // 1.35 m/s (~81 m/min standard walking pace)
};

export const CATEGORIES_3D = [
  { id: 'all', name: 'All Structures', icon: 'map-pin' },
  { id: 'academic', name: 'Academic Blocks', icon: 'graduation-cap' },
  { id: 'admin', name: 'Administration', icon: 'building' },
  { id: 'labs', name: 'Laboratories & STEAM', icon: 'flask' },
  { id: 'hostel', name: 'Hostels & Residences', icon: 'home' },
  { id: 'sports', name: 'Sports & Grounds', icon: 'flag' },
  { id: 'dining', name: 'Canteen & Food', icon: 'coffee' },
  { id: 'spiritual', name: 'Temple & Sacred', icon: 'sun' },
  { id: 'gate', name: 'Entrance & Parking', icon: 'compass' }
];

export const BUILDINGS_3D = [
  // 1. CS Building (Computer Science Department) - North of Ground
  {
    id: 'cs_building',
    name: 'CS Building (Computer Science Dept)',
    shortName: 'CS Building',
    category: 'academic',
    description: '4-storey modern computing block housing CSE, AI/ML, and Civil Engineering departments with open horizontal access balcony corridors, departmental signage boards, right-wing window arrays with sunshade chajjas, rooftop elevator penthouse tower, and front parking barrier.',
    floors: 4,
    height: 16.5,
    position: { x: -28, y: 0, z: -44 },
    rotationY: 0,
    dimensions: { width: 58, depth: 18 },
    accentColor: 0x3b82f6,
    wingConfig: 'cs_tiered_block',
    roofType: 'flat_terrace',
    rooms: ['CSE Dept Office', 'Advanced AI & ML Lab', 'Cloud Computing Lab', 'Software Development Studio', 'Smart Lecture Hall 201', 'Civil Engineering Dept'],
    nodeId: 'NODE_CS_ENTRY'
  },

  // 2. Girls Hostel - Expansive U-shaped Quadrangle on North Boundary
  {
    id: 'girls_hostel',
    name: 'Girls Hostel & Siddarameshwara Residence',
    shortName: 'Girls Hostel',
    category: 'hostel',
    description: 'Expansive 3-storey U-shaped residential quadrangle with terracotta roofs, enclosing an internal landscaped garden courtyard. Features secure student dormitories, study lounges, and mess facilities.',
    floors: 3,
    height: 13.5,
    position: { x: -22, y: 0, z: -90 },
    rotationY: 0,
    dimensions: { width: 98, depth: 42 },
    accentColor: 0xec4899,
    wingConfig: 'girls_hostel_quad',
    roofType: 'terracotta_pitched',
    rooms: ['Resident Rooms 101-340', 'Hostel Mess & Dining Hall', 'Chief Warden Chamber', 'Study & Recreation Lounge', 'Interior Courtyard Garden'],
    nodeId: 'NODE_HOSTEL_ENTRY'
  },

  // 3. Side Residence - Northwest Residential Block
  {
    id: 'side_residence',
    name: 'Side Residence (Faculty & Staff Quarters)',
    shortName: 'Side Residence',
    category: 'hostel',
    description: '2-storey residential building located in the northwest campus grove, featuring terracotta hipped roofs and private faculty suites.',
    floors: 2,
    height: 9.5,
    position: { x: -94, y: 0, z: -68 },
    rotationY: 0,
    dimensions: { width: 34, depth: 22 },
    accentColor: 0x8b5cf6,
    wingConfig: 'residential_block',
    roofType: 'terracotta_hipped',
    rooms: ['Faculty Residence Suites 1-8', 'Guest House Rooms', 'Staff Common Room'],
    nodeId: 'NODE_SIDE_RESIDENCE'
  },

  // 4. Main Academic Block - West Side
  {
    id: 'academic_block',
    name: 'Main Academic Block',
    shortName: 'Academic Block',
    category: 'academic',
    description: '4-storey engineering education complex with terracotta roofs, lecture theatres, tutorial rooms, drawing halls, and major engineering department offices.',
    floors: 4,
    height: 17,
    position: { x: -96, y: 0, z: -10 },
    rotationY: 0,
    dimensions: { width: 40, depth: 42 },
    accentColor: 0x059669,
    wingConfig: 'academic_hipped',
    roofType: 'terracotta_hipped',
    rooms: ['Civil Engineering Dept', 'Mechanical Dept', 'Electronics & Comm (ECE)', 'Central Library & Reading Hall', 'Lecture Theatres 101-108'],
    nodeId: 'NODE_ACADEMIC_ENTRY'
  },

  // 5. Seminar Hall - Attached South of Academic Block
  {
    id: 'seminar_hall',
    name: 'Central Seminar Hall & Auditorium',
    shortName: 'Seminar Hall',
    category: 'academic',
    description: 'State-of-the-art campus auditorium directly connected to the Academic Block, featuring an imposing columned portico, tiered acoustic seating, and stage for symposiums and conferences.',
    floors: 2,
    height: 11.5,
    position: { x: -96, y: 0, z: 28 },
    rotationY: 0,
    dimensions: { width: 38, depth: 30 },
    accentColor: 0xd97706,
    wingConfig: 'seminar_auditorium',
    roofType: 'terracotta_hipped',
    rooms: ['Main Auditorium (500 Seats)', 'Stage & Green Rooms', 'Audio/Visual Control Desk', 'VIP Reception Lounge'],
    nodeId: 'NODE_SEMINAR_ENTRY'
  },

  // 6. Campus Canteen - East of Academic Block / Seminar Hall
  {
    id: 'canteen',
    name: 'Campus Canteen & Dining Pavilion',
    shortName: 'Canteen',
    category: 'dining',
    description: 'Campus cafeteria complex featuring a warm terracotta-roofed dining hall, northern service kitchen annex, and outdoor garden patio with shaded cafe tables.',
    floors: 2,
    height: 8.5,
    position: { x: -56, y: 0, z: 10 },
    rotationY: 0,
    dimensions: { width: 24, depth: 22 },
    accentColor: 0xf59e0b,
    wingConfig: 'canteen_complex',
    roofType: 'canteen_split',
    rooms: ['Student Dining Hall', 'Faculty Dining Lounge', 'Kitchen & Food Prep Station', 'Outdoor Shaded Cafe Patio'],
    nodeId: 'NODE_CANTEEN_ENTRY'
  },

  // 7. Campus Mandir / Temple - South of Canteen
  {
    id: 'campus_temple',
    name: 'Campus Mandir & Temple Shrine',
    shortName: 'Temple',
    category: 'spiritual',
    description: 'Sacred college temple shrine with tiered traditional stone plinth, ornate pillared mandapa, stepped terracotta-and-gold shikhara tower, and auspicious golden kalasha pinnacle. Encircled by a paved pradakshina walkway.',
    floors: 1,
    height: 9,
    position: { x: -56, y: 0, z: 34 },
    rotationY: 0,
    dimensions: { width: 16, depth: 16 },
    accentColor: 0xeab308,
    wingConfig: 'temple_shikhara',
    roofType: 'temple_tower',
    rooms: ['Sanctum Sanctorum (Garbhagriha)', 'Pillared Mandapa', 'Pradakshina Path', 'Meditation Garden'],
    nodeId: 'NODE_TEMPLE_ENTRY'
  },

  // 8. Office (Administrative Building) - South-West facing N. Shetty Polytechnic Road
  {
    id: 'admin_office',
    name: 'Balekundri Administrative Office',
    shortName: 'Office',
    category: 'admin',
    description: 'Balekundri Administrative Headquarters recreated with Indo-Saracenic neoclassical white architecture, grand central flight of entrance stairs, prominent central white dome, twin royal-blue wing domes, projecting front porticos with mini white domes, and landscaped front garden.',
    floors: 2,
    height: 12.5,
    position: { x: -66, y: 0, z: 70 },
    rotationY: 0,
    dimensions: { width: 44, depth: 24 },
    accentColor: 0x8b5cf6,
    wingConfig: 'office_admin_block',
    roofType: 'classical_domed',
    rooms: ['Principal Chamber', 'Registrar & Admissions Cell', 'Accounts & Finance Division', 'Academic Council Board Room', 'Executive Conference Hall'],
    nodeId: 'NODE_OFFICE_ENTRY'
  },

  // 9. Small SW Pavilion / Facility
  {
    id: 'sw_facility',
    name: 'Southwest Campus Pavilion',
    shortName: 'SW Pavilion',
    category: 'admin',
    description: 'Compact facility pavilion and utility hub in the southwest garden quadrant with walkway approach.',
    floors: 1,
    height: 5.5,
    position: { x: -96, y: 0, z: 72 },
    rotationY: 0,
    dimensions: { width: 20, depth: 16 },
    accentColor: 0x64748b,
    wingConfig: 'pavilion_simple',
    roofType: 'white_parapet',
    rooms: ['Facility Management', 'Campus Maintenance Office', 'Gardener Store'],
    nodeId: 'NODE_SW_PAVILION'
  },

  // 10. Parking and Entrance - South Center on N. Shetty Polytechnic Road
  {
    id: 'main_entrance_gate',
    name: 'Main Campus Gate & Parking Plaza',
    shortName: 'Parking & Entrance',
    category: 'gate',
    description: 'Grand south gateway into SGBIT campus from N. Shetty Polytechnic Road. Features monumental brick gate pillars, wrought iron gates, security checkpoint, and an expansive paved vehicular parking plaza.',
    floors: 1,
    height: 6.5,
    position: { x: -4, y: 0, z: 72 },
    rotationY: 0,
    dimensions: { width: 56, depth: 28 },
    accentColor: 0x4f46e5,
    wingConfig: 'main_entrance_plaza',
    roofType: 'gate_structure',
    rooms: ['Security Guard Post & Barrier', 'Visitor Sign-in Desk', 'Four-Wheeler Parking Bays', 'Two-Wheeler Covered Shed'],
    nodeId: 'NODE_GATE_MAIN'
  },

  // 11. Pavellian (Sports Pavilion) - North of Parking, facing the Ground
  {
    id: 'sports_pavilion',
    name: 'Sports Pavilion & Grandstand',
    shortName: 'Pavellian',
    category: 'sports',
    description: 'Tiered covered spectator stadium grandstand with red roof canopy, physical education office, and athlete facilities overlooking the central sports ground.',
    floors: 2,
    height: 8.5,
    position: { x: -4, y: 0, z: 42 },
    rotationY: Math.PI, // Exactly 180 degrees rotation around vertical Y-axis
    dimensions: { width: 38, depth: 14 },
    accentColor: 0x10b981,
    wingConfig: 'sports_pavilion_stand',
    roofType: 'red_canopy',
    rooms: ['Grandstand Spectator Seating', 'Physical Education Director Office', 'Sports Equipment Store', 'Locker & Kit Changing Rooms'],
    nodeId: 'NODE_PAVILION_ENTRY'
  },

  // 12. Central Sports Ground - Heart of the Campus
  {
    id: 'central_ground',
    name: 'Central Campus Sports Ground',
    shortName: 'Ground',
    category: 'sports',
    description: 'Spacious central open athletic arena with manicured turf, curved perimeter, cricket pitch, football goalposts, and corner floodlight masts.',
    floors: 1,
    height: 1.5,
    position: { x: 0, y: 0, z: 5 },
    rotationY: 0,
    dimensions: { width: 88, depth: 68 },
    accentColor: 0x22c55e,
    wingConfig: 'open_athletic_ground',
    roofType: 'none',
    rooms: ['Cricket Pitch & Crease', 'Football Arena', '400m Perimeter Running Track', 'Athletic Event Area'],
    nodeId: 'NODE_GROUND_SOUTH'
  },

  // 13. Steamh Building - East of Parking and Entrance
  {
    id: 'steamh_building',
    name: 'Steamh Research & Laboratories Building',
    shortName: 'Steamh Building',
    category: 'labs',
    description: 'Stepped 3-storey interdisciplinary laboratory complex featuring Science, Technology, Engineering, Arts, Mathematics & Humanities research bays with red roofs and modern research facilities.',
    floors: 3,
    height: 13.5,
    position: { x: 50, y: 0, z: 66 },
    rotationY: 0,
    dimensions: { width: 44, depth: 22 },
    accentColor: 0x06b6d4,
    wingConfig: 'steamh_stepped_block',
    roofType: 'terracotta_stepped',
    rooms: ['Robotics & Automation Lab', 'IoT & Embedded Systems Wing', 'Physics & Advanced Materials Lab', 'Engineering Chemistry Lab', 'Innovation Hub'],
    nodeId: 'NODE_STEAMH_ENTRY'
  },

  // 14. RN Shetty Polytechnic - East side, Angled along Snehatthi Marg
  {
    id: 'rn_shetty_polytechnic',
    name: 'R. N. Shetty Polytechnic Campus Wing',
    shortName: 'RN Shetty Polytechnic',
    category: 'academic',
    description: 'Magnificent 3-storey angled rectangular quadrangle complex oriented along Snehatthi Marg. Features two elongated parallel wings with terracotta roofs, enclosing an expansive landscaped courtyard with mature trees and covered connecting verandas.',
    floors: 3,
    height: 14,
    position: { x: 74, y: 0, z: 8 },
    rotationY: -0.56, // ~ -32 degrees matching Snehatthi Marg alignment
    dimensions: { width: 42, depth: 88 },
    accentColor: 0x2563eb,
    wingConfig: 'polytechnic_quadrangle',
    roofType: 'terracotta_pitched',
    rooms: ['Polytechnic Principal Chamber', 'Mechanical Machine Workshops', 'Electrical & Electronics Labs', 'Automobile Engineering Bay', 'Central Courtyard Quadrangle'],
    nodeId: 'NODE_RNSHETTY_ENTRY'
  },

  // 15. Northeast Complex - North of RN Shetty Polytechnic along Snehatthi Marg
  {
    id: 'northeast_poly_block',
    name: 'Polytechnic North Workshop & Labs Complex',
    shortName: 'North Workshop Complex',
    category: 'labs',
    description: 'Stepped educational workshop and research block located northeast of the campus ground along Snehatthi Marg, featuring terracotta roofs and an interior courtyard.',
    floors: 2,
    height: 10.5,
    position: { x: 44, y: 0, z: -64 },
    rotationY: -0.56,
    dimensions: { width: 36, depth: 32 },
    accentColor: 0x0284c7,
    wingConfig: 'northeast_stepped_block',
    roofType: 'terracotta_pitched',
    rooms: ['Heavy Machinery Workshop', 'Welding & Foundry Bay', 'Material Testing Facility', 'Technical Drawing Hall'],
    nodeId: 'NODE_NE_COMPLEX'
  },

  // 16. Bogale - Southeast Corner Building
  {
    id: 'bogale_building',
    name: 'Bogale Campus Annex',
    shortName: 'Bogale',
    category: 'admin',
    description: 'Corner architectural structure situated at the southeastern junction of N. Shetty Polytechnic Road and Snehatthi Marg.',
    floors: 2,
    height: 7.5,
    position: { x: 92, y: 0, z: 54 },
    rotationY: -0.56,
    dimensions: { width: 22, depth: 16 },
    accentColor: 0x64748b,
    wingConfig: 'bogale_block',
    roofType: 'terracotta_hipped',
    rooms: ['Campus Annex Office', 'Student Welfare Center', 'Security East Gate Post'],
    nodeId: 'NODE_BOGALE_ENTRY'
  },

  // 17. N. Shetty Polytechnic Road - South Thoroughfare
  {
    id: 'polytechnic_road',
    name: 'N. Shetty Polytechnic Road (South Entrance Road)',
    shortName: 'N. Shetty Poly Road',
    category: 'gate',
    description: 'Primary public highway running along the southern boundary of the SGBIT campus, providing the main vehicular access and gate entry.',
    floors: 1,
    height: 2,
    position: { x: 0, y: 0, z: 92 },
    rotationY: 0,
    dimensions: { width: 260, depth: 14 },
    accentColor: 0x334155,
    wingConfig: 'road_south',
    roofType: 'none',
    rooms: ['Main South Roadway', 'Pedestrian Sidewalk', 'Campus Entry Archway'],
    nodeId: 'NODE_ROAD_SOUTH_MID'
  },

  // 18. Snehatthi Marg - Northeast / East Perimeter Avenue
  {
    id: 'snehatthi_marg',
    name: 'Snehatthi Marg (East Campus Avenue)',
    shortName: 'Snehatthi Marg',
    category: 'gate',
    description: 'Prominent avenue bounding the eastern boundary of the SGBIT campus, running diagonally from northeast to southeast.',
    floors: 1,
    height: 2,
    position: { x: 104, y: 0, z: -18 },
    rotationY: -0.56,
    dimensions: { width: 14, depth: 190 },
    accentColor: 0x334155,
    wingConfig: 'road_east',
    roofType: 'none',
    rooms: ['Snehatthi Marg Thoroughfare', 'Perimeter Boundary Fence', 'East Pedestrian Footpath'],
    nodeId: 'NODE_SNEHATTHI_MID'
  }
];

/**
 * 3D Walkway Network Nodes
 * Follows actual roads, paved campus paths, and pedestrian corridors shown on the UPDATED map.
 * All paths strictly follow walkable roads and pavers—no paths cross buildings or the turf.
 */
export const WALKWAY_NODES_3D = [
  // --- South Main Road & Entrance Zone ---
  { id: 'NODE_ROAD_SOUTH_W', x: -70, y: 0, z: 92, label: 'N. Shetty Poly Road (West)' },
  { id: 'NODE_ROAD_SOUTH_MID', x: -4, y: 0, z: 92, label: 'Main Gate Approach (South Road)' },
  { id: 'NODE_ROAD_SOUTH_E', x: 70, y: 0, z: 92, label: 'N. Shetty Poly Road (East)' },
  { id: 'NODE_GATE_MAIN', x: -4, y: 0, z: 86, label: 'Main Entrance Gate' },
  { id: 'NODE_PARKING_PLAZA', x: -4, y: 0, z: 72, label: 'Parking Plaza Forecourt' },
  { id: 'NODE_SOUTH_PROMENADE', x: -4, y: 0, z: 56, label: 'Central Promenade South' },

  // --- Pavilion & Sports Ground Perimeter Ring ---
  { id: 'NODE_PAVILION_ENTRY', x: -4, y: 0, z: 50, label: 'Pavellian (Sports Pavilion Entrance)' },
  { id: 'NODE_GROUND_SOUTH', x: 0, y: 0, z: 34, label: 'Ground South Walkway' },
  { id: 'NODE_GROUND_SW', x: -42, y: 0, z: 34, label: 'Ground SW Corner Walkway' },
  { id: 'NODE_GROUND_WEST', x: -42, y: 0, z: 4, label: 'Ground West Walkway' },
  { id: 'NODE_GROUND_NW', x: -42, y: 0, z: -28, label: 'Ground NW Corner Walkway' },
  { id: 'NODE_GROUND_NORTH', x: 0, y: 0, z: -28, label: 'Ground North Walkway' },
  { id: 'NODE_GROUND_NE', x: 42, y: 0, z: -28, label: 'Ground NE Corner Walkway' },
  { id: 'NODE_GROUND_EAST', x: 42, y: 0, z: 4, label: 'Ground East Walkway' },
  { id: 'NODE_GROUND_SE', x: 42, y: 0, z: 34, label: 'Ground SE Corner Walkway' },

  // --- West & Southwest Sector (Office, SW Pavilion, Temple, Seminar, Academic, Canteen) ---
  { id: 'NODE_OFFICE_ENTRY', x: -66, y: 0, z: 84, label: 'Administrative Office Grand Stairs' },
  { id: 'NODE_OFFICE_NORTH', x: -66, y: 0, z: 56, label: 'Administrative Office North Path' },
  { id: 'NODE_SW_PAVILION', x: -96, y: 0, z: 62, label: 'Southwest Pavilion' },
  { id: 'NODE_WEST_LOWER_PATH', x: -46, y: 0, z: 56, label: 'West Garden Promenade' },
  { id: 'NODE_TEMPLE_ENTRY', x: -56, y: 0, z: 44, label: 'Campus Mandir (Temple)' },
  { id: 'NODE_SEMINAR_ENTRY', x: -76, y: 0, z: 28, label: 'Seminar Hall Entrance' },
  { id: 'NODE_CANTEEN_ENTRY', x: -56, y: 0, z: 18, label: 'Canteen Patio & Dining' },
  { id: 'NODE_ACADEMIC_ENTRY', x: -76, y: 0, z: -10, label: 'Academic Block Main Foyer' },
  { id: 'NODE_WEST_NORTH_PATH', x: -56, y: 0, z: -28, label: 'West-North Crosswalk' },

  // --- Northwest Sector (Side Residence) ---
  { id: 'NODE_SIDE_RESIDENCE', x: -84, y: 0, z: -56, label: 'Side Residence Entrance' },
  { id: 'NODE_NW_AVENUE', x: -66, y: 0, z: -56, label: 'Northwest Tree Avenue' },

  // --- North Sector (CS Building & Girls Hostel) ---
  { id: 'NODE_CS_ENTRY', x: -28, y: 0, z: -32, label: 'CS Building Main Entrance' },
  { id: 'NODE_CS_EAST_WING', x: 6, y: 0, z: -32, label: 'CS Building East Portico' },
  { id: 'NODE_HOSTEL_APPROACH', x: 6, y: 0, z: -68, label: 'Hostel Approach Walkway' },
  { id: 'NODE_HOSTEL_ENTRY', x: -22, y: 0, z: -74, label: 'Girls Hostel Courtyard Gate' },
  { id: 'NODE_HOSTEL_COURTYARD', x: -22, y: 0, z: -94, label: 'Girls Hostel Inner Lawn' },

  // --- East & Southeast Sector (Steamh, Polytechnic, Bogale, Snehatthi Marg) ---
  { id: 'NODE_STEAMH_ENTRY', x: 36, y: 0, z: 66, label: 'Steamh Building Foyer' },
  { id: 'NODE_STEAMH_EAST', x: 64, y: 0, z: 66, label: 'Steamh East Walkway' },
  { id: 'NODE_BOGALE_ENTRY', x: 84, y: 0, z: 54, label: 'Bogale Building' },
  { id: 'NODE_RNSHETTY_SOUTH', x: 68, y: 0, z: 38, label: 'RN Shetty South Entrance' },
  { id: 'NODE_RNSHETTY_ENTRY', x: 56, y: 0, z: 8, label: 'RN Shetty Polytechnic Plaza' },
  { id: 'NODE_RNSHETTY_COURTYARD', x: 74, y: 0, z: 8, label: 'Polytechnic Inner Courtyard' },
  { id: 'NODE_RNSHETTY_NORTH', x: 54, y: 0, z: -20, label: 'RN Shetty North Gate' },
  { id: 'NODE_NE_COMPLEX', x: 34, y: 0, z: -52, label: 'North Workshop Complex' },
  { id: 'NODE_SNEHATTHI_NORTH', x: 62, y: 0, z: -86, label: 'Snehatthi Marg (North Gate)' },
  { id: 'NODE_SNEHATTHI_MID', x: 92, y: 0, z: -8, label: 'Snehatthi Marg (Mid Avenue)' },
  { id: 'NODE_SNEHATTHI_SOUTH', x: 104, y: 0, z: 58, label: 'Snehatthi Marg / Poly Road Jct' }
];

export const WALKWAY_EDGES_3D = [
  // 1. South Road & Main Gate Access
  { from: 'NODE_ROAD_SOUTH_W', to: 'NODE_ROAD_SOUTH_MID' },
  { from: 'NODE_ROAD_SOUTH_MID', to: 'NODE_ROAD_SOUTH_E' },
  { from: 'NODE_ROAD_SOUTH_E', to: 'NODE_SNEHATTHI_SOUTH' },
  { from: 'NODE_ROAD_SOUTH_MID', to: 'NODE_GATE_MAIN' },
  { from: 'NODE_GATE_MAIN', to: 'NODE_PARKING_PLAZA' },
  { from: 'NODE_PARKING_PLAZA', to: 'NODE_SOUTH_PROMENADE' },

  // 2. Promenade branches to Pavellian, Office, and Steamh
  { from: 'NODE_SOUTH_PROMENADE', to: 'NODE_PAVILION_ENTRY' },
  { from: 'NODE_SOUTH_PROMENADE', to: 'NODE_WEST_LOWER_PATH' },
  { from: 'NODE_SOUTH_PROMENADE', to: 'NODE_STEAMH_ENTRY' },

  // 3. West / Southwest loop (Office, SW Pavilion, Temple, Seminar, Academic, Canteen)
  { from: 'NODE_PARKING_PLAZA', to: 'NODE_OFFICE_ENTRY' },
  { from: 'NODE_ROAD_SOUTH_W', to: 'NODE_OFFICE_ENTRY' },
  { from: 'NODE_OFFICE_ENTRY', to: 'NODE_OFFICE_NORTH' },
  { from: 'NODE_OFFICE_NORTH', to: 'NODE_SW_PAVILION' },
  { from: 'NODE_WEST_LOWER_PATH', to: 'NODE_OFFICE_NORTH' },
  { from: 'NODE_WEST_LOWER_PATH', to: 'NODE_TEMPLE_ENTRY' },
  { from: 'NODE_WEST_LOWER_PATH', to: 'NODE_GROUND_SW' },
  { from: 'NODE_TEMPLE_ENTRY', to: 'NODE_SEMINAR_ENTRY' },
  { from: 'NODE_TEMPLE_ENTRY', to: 'NODE_CANTEEN_ENTRY' },
  { from: 'NODE_SEMINAR_ENTRY', to: 'NODE_ACADEMIC_ENTRY' },
  { from: 'NODE_CANTEEN_ENTRY', to: 'NODE_ACADEMIC_ENTRY' },
  { from: 'NODE_ACADEMIC_ENTRY', to: 'NODE_WEST_NORTH_PATH' },
  { from: 'NODE_CANTEEN_ENTRY', to: 'NODE_WEST_NORTH_PATH' },
  { from: 'NODE_WEST_NORTH_PATH', to: 'NODE_GROUND_NW' },

  // 4. Ground Perimeter Walking Ring (Clean boundary loop enclosing sports arena)
  { from: 'NODE_GROUND_SW', to: 'NODE_GROUND_SOUTH' },
  { from: 'NODE_GROUND_SOUTH', to: 'NODE_GROUND_SE' },
  { from: 'NODE_GROUND_SE', to: 'NODE_GROUND_EAST' },
  { from: 'NODE_GROUND_EAST', to: 'NODE_GROUND_NE' },
  { from: 'NODE_GROUND_NE', to: 'NODE_GROUND_NORTH' },
  { from: 'NODE_GROUND_NORTH', to: 'NODE_GROUND_NW' },
  { from: 'NODE_GROUND_NW', to: 'NODE_GROUND_WEST' },
  { from: 'NODE_GROUND_WEST', to: 'NODE_GROUND_SW' },

  // Ground perimeter cross-links to surrounding building entrances
  { from: 'NODE_GROUND_SE', to: 'NODE_STEAMH_ENTRY' },
  { from: 'NODE_GROUND_EAST', to: 'NODE_RNSHETTY_ENTRY' },
  { from: 'NODE_GROUND_WEST', to: 'NODE_CANTEEN_ENTRY' },
  { from: 'NODE_GROUND_NORTH', to: 'NODE_CS_ENTRY' },
  { from: 'NODE_GROUND_NW', to: 'NODE_CS_ENTRY' },
  { from: 'NODE_GROUND_NORTH', to: 'NODE_CS_EAST_WING' },
  { from: 'NODE_GROUND_NE', to: 'NODE_CS_EAST_WING' },

  // 5. Northwest Avenue (Side Residence)
  { from: 'NODE_WEST_NORTH_PATH', to: 'NODE_NW_AVENUE' },
  { from: 'NODE_NW_AVENUE', to: 'NODE_SIDE_RESIDENCE' },
  { from: 'NODE_NW_AVENUE', to: 'NODE_HOSTEL_ENTRY' },

  // 6. CS Building to Girls Hostel
  { from: 'NODE_CS_EAST_WING', to: 'NODE_HOSTEL_APPROACH' },
  { from: 'NODE_HOSTEL_APPROACH', to: 'NODE_HOSTEL_ENTRY' },
  { from: 'NODE_HOSTEL_ENTRY', to: 'NODE_HOSTEL_COURTYARD' },

  // 7. East / Polytechnic Sector
  { from: 'NODE_STEAMH_ENTRY', to: 'NODE_STEAMH_EAST' },
  { from: 'NODE_STEAMH_EAST', to: 'NODE_BOGALE_ENTRY' },
  { from: 'NODE_STEAMH_EAST', to: 'NODE_RNSHETTY_SOUTH' },
  { from: 'NODE_BOGALE_ENTRY', to: 'NODE_SNEHATTHI_SOUTH' },
  { from: 'NODE_RNSHETTY_SOUTH', to: 'NODE_RNSHETTY_ENTRY' },
  { from: 'NODE_RNSHETTY_ENTRY', to: 'NODE_RNSHETTY_COURTYARD' },
  { from: 'NODE_RNSHETTY_ENTRY', to: 'NODE_RNSHETTY_NORTH' },
  { from: 'NODE_RNSHETTY_COURTYARD', to: 'NODE_RNSHETTY_NORTH' },
  { from: 'NODE_RNSHETTY_NORTH', to: 'NODE_NE_COMPLEX' },
  { from: 'NODE_NE_COMPLEX', to: 'NODE_SNEHATTHI_NORTH' },
  { from: 'NODE_CS_EAST_WING', to: 'NODE_NE_COMPLEX' },

  // 8. Snehatthi Marg Thoroughfare
  { from: 'NODE_SNEHATTHI_NORTH', to: 'NODE_SNEHATTHI_MID' },
  { from: 'NODE_SNEHATTHI_MID', to: 'NODE_SNEHATTHI_SOUTH' },
  { from: 'NODE_RNSHETTY_COURTYARD', to: 'NODE_SNEHATTHI_MID' }
];
