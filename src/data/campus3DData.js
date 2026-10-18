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
  { id: 'labs', name: 'Laboratories & PUC', icon: 'flask' },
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
    shortName: 'C.S. Building',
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

  // 3. S.S. Williams - Northwest Residential Block
  {
    id: 'side_residence',
    name: 'S.S. Williams (Faculty & Staff Quarters)',
    shortName: 'S.S. Williams',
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

  // 4. Main Academic Block - Extreme West Side Boundary
  {
    id: 'academic_block',
    name: 'Main Academic Block',
    shortName: 'Academic Block',
    category: 'academic',
    description: '4-storey engineering education complex with terracotta roofs, lecture theatres, tutorial rooms, drawing halls, and major engineering department offices.',
    floors: 4,
    height: 17,
    position: { x: -122, y: 0, z: 8 },
    rotationY: 0,
    dimensions: { width: 40, depth: 42 },
    accentColor: 0x059669,
    wingConfig: 'academic_hipped',
    roofType: 'terracotta_hipped',
    rooms: ['Civil Engineering Dept', 'Mechanical Dept', 'Electronics & Comm (ECE)', 'Central Library & Reading Hall', 'Lecture Theatres 101-108'],
    nodeId: 'NODE_ACADEMIC_ENTRY'
  },

  // 5. Annex Hall - Attached South of Academic Block on Extreme West Side
  {
    id: 'seminar_hall',
    name: 'Annex Hall (Seminar Hall & Auditorium)',
    shortName: 'Annex Hall',
    category: 'academic',
    description: 'State-of-the-art campus auditorium directly connected to the Academic Block, featuring an imposing columned portico, tiered acoustic seating, and stage for symposiums and conferences.',
    floors: 2,
    height: 11.5,
    position: { x: -123, y: 0, z: 44 },
    rotationY: 0,
    dimensions: { width: 38, depth: 30 },
    accentColor: 0xd97706,
    wingConfig: 'seminar_auditorium',
    roofType: 'terracotta_hipped',
    rooms: ['Main Auditorium (500 Seats)', 'Stage & Green Rooms', 'Audio/Visual Control Desk', 'VIP Reception Lounge'],
    nodeId: 'NODE_SEMINAR_ENTRY'
  },

  // 6. Gymkhana - East of Academic Block / Annex Hall
  {
    id: 'canteen',
    name: 'Gymkhana & Campus Canteen',
    shortName: 'Gymkhana',
    category: 'dining',
    description: 'Campus gymkhana and cafeteria complex featuring a warm terracotta-roofed dining hall, northern service kitchen annex, and outdoor garden patio with shaded cafe tables.',
    floors: 2,
    height: 8.5,
    position: { x: -56, y: 0, z: 10 },
    rotationY: 0,
    dimensions: { width: 24, depth: 22 },
    accentColor: 0xf59e0b,
    wingConfig: 'canteen_complex',
    roofType: 'canteen_split',
    rooms: ['Student Dining Hall', 'Gymkhana Facilities', 'Kitchen & Food Prep Station', 'Outdoor Shaded Cafe Patio'],
    nodeId: 'NODE_CANTEEN_ENTRY'
  },

  // 7. Temple 1 (West Shrine) - South of Gymkhana
  {
    id: 'campus_temple_west',
    name: 'Campus Mandir (Temple 1 - Lord Shiva Mandir)',
    shortName: 'Temple 1',
    category: 'spiritual',
    description: 'Traditional sacred temple shrine (West Shrine) with tiered stone plinth, ornate pillared mandapa, stepped terracotta-and-gold shikhara tower, and auspicious golden kalasha pinnacle. Encircled by a paved pradakshina walkway.',
    floors: 1,
    height: 8.5,
    position: { x: -63, y: 0, z: 34 },
    rotationY: 0,
    dimensions: { width: 11, depth: 11 },
    accentColor: 0xeab308,
    wingConfig: 'temple_shikhara',
    roofType: 'temple_tower',
    rooms: ['Sanctum Sanctorum (Garbhagriha)', 'Pillared Mandapa', 'Pradakshina Path', 'Meditation Lawn'],
    nodeId: 'NODE_TEMPLE_WEST'
  },

  // 8. Temple 2 (East Shrine) - Positioned Side-by-Side
  {
    id: 'campus_temple_east',
    name: 'Campus Mandir (Temple 2 - Lord Ganesha Mandir)',
    shortName: 'Temple 2',
    category: 'spiritual',
    description: 'Adjacent traditional sacred temple shrine (East Shrine) positioned side-by-side with the west shrine, featuring traditional stone plinth, pillared mandapa, stepped shikhara, and golden kalasha pinnacle.',
    floors: 1,
    height: 8.5,
    position: { x: -49, y: 0, z: 34 },
    rotationY: 0,
    dimensions: { width: 11, depth: 11 },
    accentColor: 0xf59e0b,
    wingConfig: 'temple_shikhara',
    roofType: 'temple_tower',
    rooms: ['Sanctum Sanctorum (Garbhagriha)', 'Pillared Mandapa', 'Pradakshina Path', 'Meditation Lawn'],
    nodeId: 'NODE_TEMPLE_EAST'
  },

  // 9. Library (Administrative Building) - South-West
  {
    id: 'admin_office',
    name: 'Central Library & Administrative Headquarters',
    shortName: 'Library',
    category: 'admin',
    description: 'Central Library and administrative headquarters recreated with Indo-Saracenic neoclassical white architecture, grand central flight of entrance stairs, prominent central white dome, twin royal-blue wing domes, projecting front porticos with mini white domes, and landscaped front garden.',
    floors: 2,
    height: 12.5,
    position: { x: -66, y: 0, z: 70 },
    rotationY: 0,
    dimensions: { width: 44, depth: 24 },
    accentColor: 0x8b5cf6,
    wingConfig: 'office_admin_block',
    roofType: 'classical_domed',
    rooms: ['Central Library & Digital Repository', 'Principal Chamber', 'Registrar & Admissions Cell', 'Accounts & Finance Division', 'Executive Conference Hall'],
    nodeId: 'NODE_OFFICE_ENTRY'
  },

  // 10. STY Workshop - Extreme Southwest Boundary
  {
    id: 'sw_facility',
    name: 'STY Workshop (Southwest Facility)',
    shortName: 'STY Workshop',
    category: 'admin',
    description: 'Compact technical workshop and campus utility hub in the extreme southwest corner along the left boundary wall.',
    floors: 1,
    height: 5.5,
    position: { x: -134, y: 0, z: 74 },
    rotationY: 0,
    dimensions: { width: 16, depth: 16 },
    accentColor: 0x64748b,
    wingConfig: 'pavilion_simple',
    roofType: 'white_parapet',
    rooms: ['STY Workshop Bay', 'Campus Maintenance Office', 'Technical Store'],
    nodeId: 'NODE_SW_PAVILION'
  },

  // 11. Parking Plaza & Entrance - South Center
  {
    id: 'main_entrance_gate',
    name: 'Main Campus Gate & Parking Plaza',
    shortName: 'Parking',
    category: 'gate',
    description: 'Paved vehicular parking plaza and grand south gateway from N. Shetty Polytechnic Road, featuring security post and four-wheeler/two-wheeler bays.',
    floors: 1,
    height: 6.5,
    position: { x: -4, y: 0, z: 72 },
    rotationY: 0,
    dimensions: { width: 56, depth: 28 },
    accentColor: 0x4f46e5,
    wingConfig: 'main_entrance_plaza',
    roofType: 'gate_structure',
    rooms: ['Security Guard Post', 'Four-Wheeler Parking Bays', 'Two-Wheeler Covered Shed'],
    nodeId: 'NODE_GATE_MAIN'
  },

  // 12. Pooja Katta (Sports Pavilion) - North of Parking, facing the Ground
  {
    id: 'sports_pavilion',
    name: 'Pooja Katta (Sports Pavilion & Grandstand)',
    shortName: 'Pooja Katta',
    category: 'sports',
    description: 'Covered stadium grandstand with red roof canopy, physical education office, and spectator seating overlooking the central sports ground.',
    floors: 2,
    height: 8.5,
    position: { x: -4, y: 0, z: 42 },
    rotationY: Math.PI, // Exactly 180 degrees rotation around vertical Y-axis
    dimensions: { width: 38, depth: 14 },
    accentColor: 0x10b981,
    wingConfig: 'sports_pavilion_stand',
    roofType: 'red_canopy',
    rooms: ['Grandstand Spectator Seating', 'Physical Education Office', 'Sports Equipment Store'],
    nodeId: 'NODE_PAVILION_ENTRY'
  },

  // 13. Central Sports Ground - Heart of the Campus
  {
    id: 'central_ground',
    name: 'Central Campus Sports Ground',
    shortName: 'Ground',
    category: 'sports',
    description: 'Spacious central open athletic arena with manicured turf, boundary marking line, cricket pitch, football goalposts, and corner floodlight masts.',
    floors: 1,
    height: 1.5,
    position: { x: 0, y: 0, z: 5 },
    rotationY: 0,
    dimensions: { width: 76, depth: 54 },
    accentColor: 0x22c55e,
    wingConfig: 'open_athletic_ground',
    roofType: 'none',
    rooms: ['Cricket Pitch & Crease', 'Football Arena', 'Athletic Event Turf'],
    nodeId: 'NODE_GROUND_SOUTH'
  },

  // 14. PUC Building (Pre-University College) - East of Parking
  {
    id: 'puc_building',
    name: 'PUC Composite Building (Pre-University College)',
    shortName: 'P.U.C Building',
    category: 'labs',
    description: '3-storey Pre-University College (PUC) academic and laboratory block housing Science and Commerce lecture halls, physics, chemistry, and biology laboratories, and staff rooms.',
    floors: 3,
    height: 13.5,
    position: { x: 50, y: 0, z: 66 },
    rotationY: 0,
    dimensions: { width: 44, depth: 22 },
    accentColor: 0x06b6d4,
    wingConfig: 'puc_stepped_block',
    roofType: 'terracotta_stepped',
    rooms: ['PUC Physics Laboratory', 'PUC Chemistry Laboratory', 'PUC Biology Laboratory', 'Commerce Classrooms 1-4', 'PUC Staff Common Room'],
    nodeId: 'NODE_PUC_ENTRY'
  },

  // 15. R. N. Shetty Auditorium (Large East Quadrangle)
  {
    id: 'rn_shetty_polytechnic',
    name: 'R. N. Shetty Auditorium & Polytechnic Quadrangle',
    shortName: 'R.N. Shetty Auditorium',
    category: 'academic',
    description: 'Magnificent 3-storey rectangular quadrangle complex. Features two elongated parallel wings with terracotta roofs, enclosing an expansive landscaped courtyard with mature trees and covered connecting verandas.',
    floors: 3,
    height: 14,
    position: { x: 72, y: 0, z: 5 },
    rotationY: 0,
    dimensions: { width: 40, depth: 80 },
    accentColor: 0x2563eb,
    wingConfig: 'polytechnic_quadrangle',
    roofType: 'terracotta_pitched',
    rooms: ['Main Auditorium Hall', 'Polytechnic Principal Chamber', 'Workshops', 'Central Courtyard Quadrangle'],
    nodeId: 'NODE_RNSHETTY_ENTRY'
  },

  // 16. R. N. Shetty Block - Positioned directly beside C.S. Building
  {
    id: 'northeast_poly_block',
    name: 'R. N. Shetty Block',
    shortName: 'R.N. Shetty Block',
    category: 'academic',
    description: '3-storey modern academic block situated directly beside the C.S. Building with terracotta hipped roof, lecture halls, and faculty rooms, aligned horizontally with C.S. Building.',
    floors: 3,
    height: 14,
    position: { x: 27, y: 0, z: -44 },
    rotationY: 0,
    dimensions: { width: 38, depth: 18 },
    accentColor: 0x0284c7,
    wingConfig: 'rn_shetty_block',
    roofType: 'terracotta_pitched',
    rooms: ['Lecture Theatres 301-306', 'Faculty Rooms', 'Tutorial Rooms', 'Department Library'],
    nodeId: 'NODE_RNSHETTY_BLOCK'
  },

  // 17. Temple Annex - Southeast Corner Building
  {
    id: 'bogale_building',
    name: 'Temple Annex (Southeast Campus)',
    shortName: 'Temple',
    category: 'spiritual',
    description: 'Corner architectural structure situated at the southeastern corner of R.N. Shetty Auditorium.',
    floors: 2,
    height: 7.5,
    position: { x: 88, y: 0, z: 52 },
    rotationY: 0,
    dimensions: { width: 22, depth: 16 },
    accentColor: 0x64748b,
    wingConfig: 'bogale_block',
    roofType: 'terracotta_hipped',
    rooms: ['Temple Annex Chamber', 'Student Welfare Center'],
    nodeId: 'NODE_BOGALE_ENTRY'
  }
];

/**
 * 3D Walkway Network Nodes
 * Follows actual roads, paved campus paths, and pedestrian corridors shown on the UPDATED map.
 * All paths strictly follow walkable roads and pavers—no paths cross buildings or the turf.
 */
export const WALKWAY_NODES_3D = [
  // --- South Bottom Road & Sidewalk ---
  { id: 'NODE_ROAD_SW', x: -96, y: 0, z: 90, label: 'Southwest Road Sidewalk' },
  { id: 'NODE_GATE_MAIN', x: -4, y: 0, z: 90, label: 'Main Entrance Gate' },
  { id: 'NODE_PUC_SOUTH', x: 22, y: 0, z: 90, label: 'PUC Southwest Sidewalk' },
  { id: 'NODE_ROAD_EAST', x: 75, y: 0, z: 90, label: 'Southeast Road Sidewalk' },

  // --- Central Parking Axis (Single Straight Axis, No V-Shapes!) ---
  { id: 'NODE_PARKING_PLAZA', x: -4, y: 0, z: 72, label: 'Parking Plaza Forecourt' },
  { id: 'NODE_PAVILION_ENTRY', x: -4, y: 0, z: 52, label: 'Pooja Katta / Parking North Promenade' },

  // --- South Horizontal Promenade (z = 52) connecting Library, Parking, PUC, and East ---
  { id: 'NODE_OFFICE_WEST', x: -96, y: 0, z: 52, label: 'Library West Walk' },
  { id: 'NODE_OFFICE_ENTRY', x: -66, y: 0, z: 52, label: 'Library Grand Entrance' },
  { id: 'NODE_PAVILION_WEST', x: -28, y: 0, z: 52, label: 'Pooja Katta West Bypass' },
  { id: 'NODE_PAVILION_EAST', x: 22, y: 0, z: 52, label: 'Pooja Katta East Bypass' },
  { id: 'NODE_PUC_ENTRY', x: 48, y: 0, z: 52, label: 'PUC Building North Portico' },
  { id: 'NODE_PUC_EAST', x: 75, y: 0, z: 52, label: 'PUC East Courtyard' },

  // --- Grand Promenade Perimeter Loop (encircling Central Sports Ground) ---
  // South Promenade: z = 34
  { id: 'NODE_PROM_SW', x: -42, y: 0, z: 34, label: 'Grand Promenade Southwest Corner' },
  { id: 'NODE_GROUND_SOUTH', x: 0, y: 0, z: 34, label: 'South Promenade (Pooja Katta Front)' },
  { id: 'NODE_PROM_SE', x: 48, y: 0, z: 34, label: 'Grand Promenade Southeast Corner' },

  // West Promenade: x = -42
  { id: 'NODE_PROM_SW_APPROACH', x: -42, y: 0, z: 44, label: 'Southwest Temple Approach' },
  { id: 'NODE_CANTEEN_EAST', x: -42, y: 0, z: 24, label: 'Gymkhana East Promenade Link' },
  { id: 'NODE_GROUND_WEST', x: -42, y: 0, z: 5, label: 'West Promenade (Garden Walk)' },
  { id: 'NODE_PROM_NW', x: -42, y: 0, z: -28, label: 'Grand Promenade Northwest Corner' },

  // North Promenade: z = -28
  { id: 'NODE_CS_ENTRY', x: -28, y: 0, z: -28, label: 'C.S. Building Main Entrance' },
  { id: 'NODE_GROUND_NORTH', x: 0, y: 0, z: -28, label: 'North Promenade Center' },
  { id: 'NODE_CORRIDOR_NORTH', x: 4.5, y: 0, z: -28, label: 'North Residential Corridor' },
  { id: 'NODE_RNSHETTY_BLOCK', x: 27, y: 0, z: -28, label: 'R. N. Shetty Block Entrance' },
  { id: 'NODE_PROM_NE', x: 48, y: 0, z: -28, label: 'Grand Promenade Northeast Corner' },

  // East Promenade: x = 48
  { id: 'NODE_RNSHETTY_ENTRY', x: 48, y: 0, z: 5, label: 'R. N. Shetty Auditorium West Plaza' },

  // --- North Residential Sector (Girls Hostel & S.S. Williams) ---
  { id: 'NODE_HOSTEL_APPROACH', x: 4.5, y: 0, z: -68, label: 'Girls Hostel South Approach' },
  { id: 'NODE_HOSTEL_ENTRY', x: -22, y: 0, z: -68, label: 'Girls Hostel Main Gate' },
  { id: 'NODE_SIDE_RESIDENCE', x: -74, y: 0, z: -68, label: 'S.S. Williams Entrance' },
  { id: 'NODE_NW_AVENUE', x: -74, y: 0, z: -28, label: 'Northwest Tree Avenue' },

  // --- West Sector (Academic Block, Annex Hall, STY Workshop) ---
  { id: 'NODE_WEST_NORTH_PATH', x: -96, y: 0, z: -28, label: 'Academic Boulevard North Junction' },
  { id: 'NODE_ACADEMIC_ENTRY', x: -96, y: 0, z: 8, label: 'Academic Block Main Foyer' },
  { id: 'NODE_ACADEMIC_CROSS', x: -96, y: 0, z: 24, label: 'Academic & Dining Junction' },
  { id: 'NODE_SEMINAR_ENTRY', x: -96, y: 0, z: 44, label: 'Annex Hall Main Entrance' },
  { id: 'NODE_SW_CORNER', x: -96, y: 0, z: 74, label: 'Southwest Academic Corner' },
  { id: 'NODE_SW_PAVILION', x: -122, y: 0, z: 74, label: 'STY Workshop Entrance' },

  // --- West Central Core (Gymkhana & Temples) ---
  { id: 'NODE_CANTEEN_ENTRY', x: -56, y: 0, z: 24, label: 'Gymkhana Dining Terrace' },
  { id: 'NODE_TEMPLE_ENTRY', x: -56, y: 0, z: 44, label: 'Twin Temples Forecourt Plaza' },
  { id: 'NODE_TEMPLE_WEST', x: -63, y: 0, z: 44, label: 'Temple 1 (Lord Shiva)' },
  { id: 'NODE_TEMPLE_EAST', x: -49, y: 0, z: 44, label: 'Temple 2 (Lord Ganesha)' },

  // --- East Sector (R. N. Shetty Auditorium & Southeast Temple) ---
  { id: 'NODE_RNSHETTY_SOUTH', x: 72, y: 0, z: 48, label: 'R. N. Shetty Auditorium South Entrance' },
  { id: 'NODE_BOGALE_ENTRY', x: 75, y: 0, z: 52, label: 'Temple Annex' }
];

export const WALKWAY_EDGES_3D = [
  // 1. South Bottom Road & Main Entrance Axis
  { from: 'NODE_ROAD_SW', to: 'NODE_GATE_MAIN' },
  { from: 'NODE_GATE_MAIN', to: 'NODE_PUC_SOUTH' },
  { from: 'NODE_PUC_SOUTH', to: 'NODE_ROAD_EAST' },
  { from: 'NODE_GATE_MAIN', to: 'NODE_PARKING_PLAZA' },
  { from: 'NODE_PARKING_PLAZA', to: 'NODE_PAVILION_ENTRY' },

  // 2. South Horizontal Promenade (z = 52)
  { from: 'NODE_OFFICE_WEST', to: 'NODE_OFFICE_ENTRY' },
  { from: 'NODE_OFFICE_ENTRY', to: 'NODE_PAVILION_WEST' },
  { from: 'NODE_PAVILION_WEST', to: 'NODE_PAVILION_ENTRY' },
  { from: 'NODE_PAVILION_ENTRY', to: 'NODE_PAVILION_EAST' },
  { from: 'NODE_PAVILION_EAST', to: 'NODE_PUC_ENTRY' },
  { from: 'NODE_PUC_ENTRY', to: 'NODE_PUC_EAST' },
  { from: 'NODE_PAVILION_EAST', to: 'NODE_PUC_SOUTH' },

  // 3. Pavilion Bypass Links
  { from: 'NODE_PAVILION_WEST', to: 'NODE_PROM_SW_APPROACH' },
  { from: 'NODE_PROM_SW_APPROACH', to: 'NODE_PROM_SW' },
  { from: 'NODE_PAVILION_EAST', to: 'NODE_PROM_SE' },
  { from: 'NODE_PROM_SE', to: 'NODE_PUC_ENTRY' },

  // 4. Grand Promenade Perimeter Loop (encircling Central Sports Ground)
  // South Promenade: z = 34
  { from: 'NODE_PROM_SW', to: 'NODE_GROUND_SOUTH' },
  { from: 'NODE_GROUND_SOUTH', to: 'NODE_PROM_SE' },
  // East Promenade: x = 48
  { from: 'NODE_PROM_SE', to: 'NODE_RNSHETTY_ENTRY' },
  { from: 'NODE_RNSHETTY_ENTRY', to: 'NODE_PROM_NE' },
  // North Promenade: z = -28
  { from: 'NODE_PROM_NE', to: 'NODE_RNSHETTY_BLOCK' },
  { from: 'NODE_RNSHETTY_BLOCK', to: 'NODE_CORRIDOR_NORTH' },
  { from: 'NODE_CORRIDOR_NORTH', to: 'NODE_GROUND_NORTH' },
  { from: 'NODE_GROUND_NORTH', to: 'NODE_CS_ENTRY' },
  { from: 'NODE_CS_ENTRY', to: 'NODE_PROM_NW' },
  // West Promenade: x = -42
  { from: 'NODE_PROM_NW', to: 'NODE_GROUND_WEST' },
  { from: 'NODE_GROUND_WEST', to: 'NODE_CANTEEN_EAST' },
  { from: 'NODE_CANTEEN_EAST', to: 'NODE_PROM_SW' },

  // 5. West Academic Boulevard (x = -96)
  { from: 'NODE_ROAD_SW', to: 'NODE_SW_CORNER' },
  { from: 'NODE_SW_CORNER', to: 'NODE_SW_PAVILION' },
  { from: 'NODE_SW_CORNER', to: 'NODE_OFFICE_WEST' },
  { from: 'NODE_OFFICE_WEST', to: 'NODE_SEMINAR_ENTRY' },
  { from: 'NODE_SEMINAR_ENTRY', to: 'NODE_ACADEMIC_CROSS' },
  { from: 'NODE_ACADEMIC_CROSS', to: 'NODE_ACADEMIC_ENTRY' },
  { from: 'NODE_ACADEMIC_ENTRY', to: 'NODE_WEST_NORTH_PATH' },

  // 6. Northwest & Residential Sector
  { from: 'NODE_WEST_NORTH_PATH', to: 'NODE_NW_AVENUE' },
  { from: 'NODE_NW_AVENUE', to: 'NODE_PROM_NW' },
  { from: 'NODE_NW_AVENUE', to: 'NODE_SIDE_RESIDENCE' },
  { from: 'NODE_SIDE_RESIDENCE', to: 'NODE_HOSTEL_ENTRY' },
  { from: 'NODE_HOSTEL_ENTRY', to: 'NODE_HOSTEL_APPROACH' },
  { from: 'NODE_HOSTEL_APPROACH', to: 'NODE_CORRIDOR_NORTH' },

  // 7. Central West Spiritual & Dining Core
  { from: 'NODE_ACADEMIC_CROSS', to: 'NODE_CANTEEN_ENTRY' },
  { from: 'NODE_CANTEEN_ENTRY', to: 'NODE_CANTEEN_EAST' },
  { from: 'NODE_SEMINAR_ENTRY', to: 'NODE_TEMPLE_ENTRY' },
  { from: 'NODE_TEMPLE_ENTRY', to: 'NODE_TEMPLE_WEST' },
  { from: 'NODE_TEMPLE_ENTRY', to: 'NODE_TEMPLE_EAST' },
  { from: 'NODE_TEMPLE_EAST', to: 'NODE_PROM_SW_APPROACH' },

  // 8. East Sector (R. N. Shetty Auditorium & Temple)
  { from: 'NODE_PUC_EAST', to: 'NODE_RNSHETTY_SOUTH' },
  { from: 'NODE_PUC_EAST', to: 'NODE_BOGALE_ENTRY' },
  { from: 'NODE_PUC_EAST', to: 'NODE_ROAD_EAST' }
];

