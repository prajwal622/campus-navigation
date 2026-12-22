/**
 * SGBIT 3D Campus Data & Spatial Layout
 * Calibrated to the PRIMARY REFERENCE Campus Map (October 2026).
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
    width: 320, // East-West extent
    depth: 260, // North-South extent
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
  // 1. Chemistry Lab - Directly north of Academic Block
  {
    id: 'chemistry_lab',
    name: 'Chemistry Lab',
    shortName: 'Chemistry Lab',
    category: 'labs',
    description: 'Dedicated chemistry and chemical sciences laboratory facility positioned directly north of the Academic Block. Features specialized laboratory window bands, roof ventilation cowls, service entrance portico, and advanced chemistry workbenches.',
    floors: 2,
    height: 10,
    position: { x: -112, y: 0, z: -50 },
    rotationY: 0,
    dimensions: { width: 34, depth: 22 },
    accentColor: 0x06b6d4,
    wingConfig: 'chemistry_lab_block',
    roofType: 'terracotta_monitor',
    rooms: ['General Chemistry Lab', 'Organic Chemistry Bay', 'Analytical Instrumentation Room', 'Chemical Prep & Store', 'Faculty Lab Office'],
    nodeId: 'NODE_CHEM_ENTRY'
  },

  // 2. Guest House - Northwest Sector, West of C.S. Building
  {
    id: 'guest_house',
    name: 'Guest House',
    shortName: 'Guest House',
    category: 'hostel',
    description: '4-storey hospitality residence positioned in the northwest sector, west of C.S. Building. Features VIP executive suites, guest accommodation rooms, floor balconies with railings, and covered entrance portico.',
    floors: 4,
    height: 14,
    position: { x: -72, y: 0, z: -36 },
    rotationY: 0,
    dimensions: { width: 24, depth: 20 },
    accentColor: 0xa855f7,
    wingConfig: 'guest_house_block',
    roofType: 'terracotta_hipped',
    rooms: ['VIP Executive Suite 1', 'VIP Executive Suite 2', 'Guest Rooms 101-308', 'Board Dining Room', 'Reception Foyer'],
    nodeId: 'NODE_GUEST_ENTRY'
  },

  // 3. C.S. Building - North of Central Ground
  {
    id: 'cs_building',
    name: 'C.S. Building',
    shortName: 'C.S. Building',
    category: 'academic',
    description: '4-storey computing education complex housing Computer Science & Engineering, AI & Machine Learning, and Information Science departments with open horizontal access balcony corridors, departmental signage boards, and coding laboratories.',
    floors: 4,
    height: 16.5,
    position: { x: -24, y: 0, z: -44 },
    rotationY: 0,
    dimensions: { width: 54, depth: 18 },
    accentColor: 0x3b82f6,
    wingConfig: 'cs_tiered_block',
    roofType: 'flat_terrace',
    rooms: ['CSE Dept Office', 'Advanced AI & ML Lab', 'Cloud Computing Lab', 'Software Development Studio', 'Smart Lecture Hall 201', 'Civil Engineering Dept'],
    nodeId: 'NODE_CS_ENTRY'
  },

  // 6. R. N. Shetty Block - Beside C.S. Building
  {
    id: 'rm_shetty_block',
    name: 'R. N. Shetty Block',
    shortName: 'R. N. Shetty Block',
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
    rooms: ['Lecture Theatres 301-306', 'Faculty Chambers', 'Tutorial Rooms', 'Department Library'],
    nodeId: 'NODE_RMSHETTY_ENTRY'
  },

  // 7. Girls Hostel - Expansive U-shaped Quadrangle on North Boundary
  {
    id: 'girls_hostel',
    name: 'Girls Hostel',
    shortName: 'Girls Hostel',
    category: 'hostel',
    description: 'Expansive 3-storey U-shaped residential quadrangle with terracotta roofs, enclosing an internal landscaped garden courtyard. Features secure student dormitories, study lounges, and mess facilities.',
    floors: 3,
    height: 13.5,
    position: { x: -20, y: 0, z: -94 },
    rotationY: 0,
    dimensions: { width: 98, depth: 40 },
    accentColor: 0xec4899,
    wingConfig: 'girls_hostel_quad',
    roofType: 'terracotta_pitched',
    rooms: ['Resident Rooms 101-340', 'Hostel Mess & Dining Hall', 'Chief Warden Chamber', 'Study & Recreation Lounge', 'Interior Courtyard Garden'],
    nodeId: 'NODE_HOSTEL_ENTRY'
  },

  // 8. Academic Block - West Side Boundary, Below Chemistry Lab
  {
    id: 'academic_block',
    name: 'Academic Block',
    shortName: 'Academic Block',
    category: 'academic',
    description: 'Major 4-storey engineering education complex on the western edge of campus, featuring terracotta roofs, lecture theatres, tutorial rooms, drawing halls, and major engineering department offices.',
    floors: 4,
    height: 16.5,
    position: { x: -112, y: 0, z: -12 },
    rotationY: 0,
    dimensions: { width: 38, depth: 38 },
    accentColor: 0x059669,
    wingConfig: 'academic_hipped',
    roofType: 'terracotta_hipped',
    rooms: ['Civil Engineering Dept', 'Mechanical Dept', 'Electronics & Comm (ECE)', 'Lecture Theatres 101-108', 'Engineering Drawing Hall'],
    nodeId: 'NODE_ACADEMIC_ENTRY'
  },

  // 9. Library - Lower-left portion, below Academic Block, above Seminar Hall
  {
    id: 'library',
    name: 'Library',
    shortName: 'Library',
    category: 'academic',
    description: 'Magnificent 3-storey campus library situated on the western avenue between Academic Block and Seminar Hall. Features expansive reading hall fenestration, digital knowledge repositories, reference collections, and study lounges.',
    floors: 3,
    height: 14.5,
    position: { x: -112, y: 0, z: 32 },
    rotationY: 0,
    dimensions: { width: 38, depth: 32 },
    accentColor: 0x2563eb,
    wingConfig: 'library_block',
    roofType: 'terracotta_hipped',
    rooms: ['Main Reading Hall', 'Digital E-Library & Journal Access', 'Reference Book Stack', 'Periodicals & Circulation Desk', 'Quiet Study Rooms'],
    nodeId: 'NODE_LIBRARY_ENTRY'
  },

  // 10. Seminar Hall - Bottom-left corner area
  {
    id: 'seminar_hall',
    name: 'Seminar Hall',
    shortName: 'Seminar Hall',
    category: 'academic',
    description: '2-storey presentation and seminar hall situated in the bottom-left corner of the campus near the left and bottom campus boundaries. Features acoustic hall, audio-visual podium, conference stage, and delegate seating.',
    floors: 2,
    height: 9.5,
    position: { x: -112, y: 0, z: 70 },
    rotationY: 0,
    dimensions: { width: 28, depth: 22 },
    accentColor: 0xd97706,
    wingConfig: 'seminar_auditorium',
    roofType: 'terracotta_hipped',
    rooms: ['Main Seminar Hall (300 Seats)', 'Stage & Audio-Visual Podium', 'Green Rooms', 'VIP Reception Foyer'],
    nodeId: 'NODE_SEMINAR_ENTRY'
  },

  // 11. Auditorium - Left-middle portion, below Academic Block area, left of Canteen
  {
    id: 'auditorium',
    name: 'Auditorium',
    shortName: 'Auditorium',
    category: 'academic',
    description: 'Smaller campus auditorium located in the left-middle sector below the Guest House and beside the Canteen. Features an elegant columned entrance portico, tiered indoor seating, and cultural performance stage.',
    floors: 2,
    height: 10,
    position: { x: -70, y: 0, z: 0 },
    rotationY: 0,
    dimensions: { width: 22, depth: 22 },
    accentColor: 0xe11d48,
    wingConfig: 'auditorium_hall',
    roofType: 'terracotta_hipped',
    rooms: ['Auditorium Hall (400 Seats)', 'Proscenium Stage', 'Audio/Visual Control Booth', 'Speaker Dressing Rooms'],
    nodeId: 'NODE_AUDITORIUM_ENTRY'
  },

  // 12. Canteen - Beside the smaller Auditorium, close to central ground
  {
    id: 'canteen',
    name: 'Canteen',
    shortName: 'Canteen',
    category: 'dining',
    description: 'Campus cafeteria complex beside the Auditorium overlooking the central ground. Features a warm terracotta-roofed dining hall, food preparation station, and outdoor garden patio with shaded cafe tables.',
    floors: 2,
    height: 8.5,
    position: { x: -50, y: 0, z: 0 },
    rotationY: 0,
    dimensions: { width: 14, depth: 16 },
    accentColor: 0xf59e0b,
    wingConfig: 'canteen_complex',
    roofType: 'canteen_split',
    rooms: ['Student Dining Area', 'Faculty Dining Lounge', 'Food Prep & Servery Counter', 'Outdoor Shaded Cafe Patio'],
    nodeId: 'NODE_CANTEEN_ENTRY'
  },

  // 13. Temple 1 (Lord Shiva Mandir) - Lower-left area of central ground, side by side with Temple 2
  {
    id: 'campus_temple_west',
    name: 'Temple 1',
    shortName: 'Temple 1',
    category: 'spiritual',
    description: 'Traditional sacred stone temple shrine (Lord Shiva Mandir) situated side-by-side with Temple 2 in the lower-left area of the central sports ground. Features carved stone plinth, pillared mandapa, stepped shikhara, and golden kalasha pinnacle.',
    floors: 1,
    height: 8.5,
    position: { x: -64, y: 0, z: 32 },
    rotationY: 0,
    dimensions: { width: 10, depth: 10 },
    accentColor: 0xeab308,
    wingConfig: 'temple_shikhara',
    roofType: 'temple_tower',
    rooms: ['Sanctum Sanctorum (Garbhagriha)', 'Pillared Mandapa', 'Pradakshina Path', 'Landscaped Floral Garden'],
    nodeId: 'NODE_TEMPLE_1'
  },

  // 14. Temple 2 (Lord Ganesha Mandir) - Side by side with Temple 1
  {
    id: 'campus_temple_east',
    name: 'Temple 2',
    shortName: 'Temple 2',
    category: 'spiritual',
    description: 'Adjacent traditional sacred stone temple shrine (Lord Ganesha Mandir) situated side-by-side with Temple 1, featuring matching stone plinth, ornate columns, stepped shikhara, and golden kalasha pinnacle.',
    floors: 1,
    height: 8.5,
    position: { x: -48, y: 0, z: 32 },
    rotationY: 0,
    dimensions: { width: 10, depth: 10 },
    accentColor: 0xf59e0b,
    wingConfig: 'temple_shikhara',
    roofType: 'temple_tower',
    rooms: ['Sanctum Sanctorum (Garbhagriha)', 'Pillared Mandapa', 'Pradakshina Path', 'Landscaped Floral Garden'],
    nodeId: 'NODE_TEMPLE_2'
  },

  // 15. Administrative Block - Lower-central-left portion of campus
  {
    id: 'admin_block',
    name: 'Administrative Block',
    shortName: 'Administrative Block',
    category: 'admin',
    description: 'Central administrative headquarters in neoclassical white palace architecture. Features a grand central white dome, twin royal-blue wing domes, grand front entrance staircase, classical colonnades, and administrative chambers.',
    floors: 2,
    height: 13,
    position: { x: -64, y: 0, z: 68 },
    rotationY: 0,
    dimensions: { width: 44, depth: 24 },
    accentColor: 0x8b5cf6,
    wingConfig: 'office_admin_block',
    roofType: 'classical_domed',
    rooms: ['Principal Chamber & Secretariat', 'Registrar & Admissions Cell', 'Accounts & Finance Division', 'Executive Boardroom', 'Central Administration Desk'],
    nodeId: 'NODE_ADMIN_ENTRY'
  },

  // 16. Pavilion - Below central ground along its lower edge
  {
    id: 'pavilion',
    name: 'Pavilion',
    shortName: 'Pavilion',
    category: 'sports',
    description: 'Covered sports grandstand and pavilion positioned along the southern edge of the central sports ground. Features tiered spectator seating, physical education directorate, and columned shaded canopy overlooking the athletic arena.',
    floors: 2,
    height: 8.5,
    position: { x: -4, y: 0, z: 40 },
    rotationY: Math.PI, // Facing north towards the ground
    dimensions: { width: 38, depth: 14 },
    accentColor: 0x10b981,
    wingConfig: 'sports_pavilion_stand',
    roofType: 'red_canopy',
    rooms: ['Grandstand Spectator Seating', 'Physical Education Office', 'Sports Equipment Store', 'Team Briefing Area'],
    nodeId: 'NODE_PAVILION_ENTRY'
  },

  // 17. Parking - Lower-central section, south of Pavilion, inside main gate
  {
    id: 'parking',
    name: 'Parking',
    shortName: 'Parking',
    category: 'gate',
    description: 'Central vehicular parking plaza located directly inside the SGBIT main entrance gate. Features marked four-wheeler and two-wheeler parking bays, clean asphalt surface, and direct access to campus pathways.',
    floors: 1,
    height: 6.5,
    position: { x: -4, y: 0, z: 70 },
    rotationY: 0,
    dimensions: { width: 56, depth: 26 },
    accentColor: 0x4f46e5,
    wingConfig: 'main_entrance_plaza',
    roofType: 'gate_structure',
    rooms: ['SGBIT Main Gate & Security Post', 'Four-Wheeler Parking Bays', 'Two-Wheeler Covered Shed'],
    nodeId: 'NODE_GATE_MAIN'
  },

  // 18. PUC Building - Lower-right portion of campus
  {
    id: 'puc_building',
    name: 'PUC Building',
    shortName: 'PUC Building',
    category: 'labs',
    description: '3-storey Pre-University College academic and laboratory block in the lower-right sector of campus. Houses science lecture halls, physics, chemistry, and biology laboratories, and commerce classrooms.',
    floors: 3,
    height: 13.5,
    position: { x: 54, y: 0, z: 68 },
    rotationY: 0,
    dimensions: { width: 44, depth: 22 },
    accentColor: 0x06b6d4,
    wingConfig: 'puc_stepped_block',
    roofType: 'terracotta_stepped',
    rooms: ['PUC Physics Laboratory', 'PUC Chemistry Laboratory', 'PUC Biology Laboratory', 'Commerce Classrooms 1-4', 'PUC Staff Common Room'],
    nodeId: 'NODE_PUC_ENTRY'
  },

  // 19. R. N. Shetty Auditorium - Expansive East Quadrangle
  {
    id: 'rn_shetty_auditorium',
    name: 'R. N. Shetty Auditorium',
    shortName: 'R. N. Shetty Auditorium',
    category: 'academic',
    description: 'Monumental 3-storey rectangular quadrangle complex along the eastern campus perimeter. Features terracotta hipped roofs enclosing an expansive landscaped courtyard with mature trees and covered connecting verandas.',
    floors: 3,
    height: 14,
    position: { x: 74, y: 0, z: 5 },
    rotationY: 0,
    dimensions: { width: 42, depth: 80 },
    accentColor: 0x2563eb,
    wingConfig: 'polytechnic_quadrangle',
    roofType: 'terracotta_pitched',
    rooms: ['Grand Auditorium Hall', 'Polytechnic Administrative Chambers', 'Engineering Workshops', 'Central Quadrangle Garden'],
    nodeId: 'NODE_RNSHETTY_ENTRY'
  },

  // 20. Central Sports Ground - Heart of the Campus
  {
    id: 'central_ground',
    name: 'Ground',
    shortName: 'Ground',
    category: 'sports',
    description: 'Spacious central open athletic arena with manicured turf, boundary running track, central cricket pitch with wickets, and football field markings.',
    floors: 1,
    height: 1.5,
    position: { x: 0, y: 0, z: 5 },
    rotationY: 0,
    dimensions: { width: 76, depth: 52 },
    accentColor: 0x22c55e,
    wingConfig: 'open_athletic_ground',
    roofType: 'none',
    rooms: ['Cricket Pitch & Crease', 'Football Arena', 'Running Track Perimeter'],
    nodeId: 'NODE_GROUND_SOUTH'
  }
];

/**
 * 3D Walkway Network Nodes
 * Follows actual roads, paved campus paths, and pedestrian corridors shown on the UPDATED map.
 * Strictly collision-free with 100% all-pairs connectivity between all 20 buildings.
 */
export const WALKWAY_NODES_3D = [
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
  { id: 'NODE_RMSHETTY_ENTRY', x: 27, y: 0, z: -26, label: 'R. N. Shetty Block Entrance' },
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
  { id: 'NODE_RNSHETTY_SOUTH', x: 74, y: 0, z: 48, label: 'R. N. Shetty Auditorium South Wing' }
];

export const WALKWAY_EDGES_3D = [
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
