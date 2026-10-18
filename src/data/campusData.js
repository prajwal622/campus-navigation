/**
 * Initial Campus Data for SGBIT (SG Balekundri Institute of Technology)
 * Dimensions based on satellite map: 1280 x 860 pixels.
 * Calibration: approx 0.38 meters per pixel (~38m per 100px).
 */

export const MAP_DIMENSIONS = {
  width: 1280,
  height: 860,
  metersPerPixel: 0.38, // 1 pixel = 0.38 meters based on calibrated Google Maps scale
  walkingSpeedMps: 1.35 // 1.35 meters/second walking speed
};

export const CATEGORIES = [
  { id: 'all', name: 'All Locations', icon: 'map-pin' },
  { id: 'departments', name: 'Departments', icon: 'graduation-cap' },
  { id: 'administrative', name: 'Administrative Office', icon: 'building' },
  { id: 'laboratories', name: 'Laboratories', icon: 'flask' },
  { id: 'hostels', name: 'Hostels', icon: 'home' },
  { id: 'facilities', name: 'Facilities & Grounds', icon: 'flag' },
  { id: 'dining', name: 'Canteen & Food', icon: 'coffee' },
  { id: 'parking', name: 'Entrance & Parking', icon: 'compass' },
  { id: 'auditorium', name: 'Auditorium & Halls', icon: 'users' },
  { id: 'other', name: 'Other', icon: 'info' }
];

export const INITIAL_LOCATIONS = [
  {
    id: 'parking_entrance',
    name: 'Main Campus Entrance & Parking',
    category: 'parking',
    description: 'Primary vehicular gate and student/visitor parking zone on the south side of campus.',
    coordinates: { x: 580, y: 770 },
    floor: 'Ground Level',
    roomNumber: 'Main Gate',
    nodeId: 'N_PARKING'
  },
  {
    id: 'admin_office',
    name: 'Balekundri Administrative Office',
    category: 'administrative',
    description: 'Central administrative offices, Principal chamber, Admissions, and Student Affairs division.',
    coordinates: { x: 320, y: 730 },
    floor: 'Ground & 1st Floor',
    roomNumber: 'Admin Block',
    nodeId: 'N_OFFICE'
  },
  {
    id: 'canteen',
    name: 'Campus Canteen',
    category: 'dining',
    description: 'Cafeteria serving refreshments, breakfast, lunch, and hot snacks throughout the day.',
    coordinates: { x: 310, y: 600 },
    floor: 'Ground Floor',
    roomNumber: 'Food Court',
    nodeId: 'N_CANTEEN'
  },
  {
    id: 'seminar_hall',
    name: 'Central Seminar Hall',
    category: 'auditorium',
    description: 'Air-conditioned seminar and presentation hall for college seminars, guest lectures, and cultural events.',
    coordinates: { x: 140, y: 640 },
    floor: 'Ground Floor',
    roomNumber: 'Seminar Hall 1',
    nodeId: 'N_SEMINAR'
  },
  {
    id: 'academic_block',
    name: 'Main Academic Block',
    category: 'departments',
    description: 'Multi-level engineering teaching block with lecture theatres and faculty rooms.',
    coordinates: { x: 140, y: 500 },
    floor: 'Floors 1-3',
    roomNumber: 'Academic Wings A-D',
    nodeId: 'N_ACADEMIC'
  },
  {
    id: 'cs_building',
    name: 'CS Building (Computer Science Department)',
    category: 'departments',
    description: 'Department of Computer Science & Engineering, software laboratories, and HOD office.',
    coordinates: { x: 440, y: 360 },
    floor: 'Floors G-2',
    roomNumber: 'CS Block',
    nodeId: 'N_CS'
  },
  {
    id: 'girls_hostel',
    name: 'Girls Hostel & Siddarameshwara Residence',
    category: 'hostels',
    description: 'Safe on-campus residential hostel with student rooms, study hall, and mess facilities.',
    coordinates: { x: 380, y: 160 },
    floor: 'Residential Wing',
    roomNumber: 'Hostel Complex',
    nodeId: 'N_HOSTEL'
  },
  {
    id: 'pavilion',
    name: 'Sports Pavilion',
    category: 'facilities',
    description: 'Shaded sports pavilion and grandstand seating facing the open athletic ground.',
    coordinates: { x: 530, y: 680 },
    floor: 'Ground Level',
    roomNumber: 'Pavilion Stand',
    nodeId: 'N_PAVILION'
  },
  {
    id: 'central_ground',
    name: 'Central Sports Ground',
    category: 'facilities',
    description: 'Spacious central open field for athletic events, cricket, football, and campus gatherings.',
    coordinates: { x: 580, y: 530 },
    floor: 'Open Field',
    roomNumber: 'Central Ground',
    nodeId: 'N_GROUND_CENTER'
  },
  {
    id: 'puc_building',
    name: 'PUC Building (Pre-University College)',
    category: 'departments',
    description: 'Pre-University College campus block housing Science and Commerce lecture rooms and modern laboratories.',
    coordinates: { x: 770, y: 730 },
    floor: 'Floors 1 & 2',
    roomNumber: 'PUC Labs & Classrooms',
    nodeId: 'N_PUC'
  },
  {
    id: 'campus_temple_west',
    name: 'Campus Mandir (West Shrine - Lord Shiva Mandir)',
    category: 'other',
    description: 'Traditional sacred stone temple shrine positioned west side-by-side.',
    coordinates: { x: 260, y: 640 },
    floor: 'Ground Level',
    roomNumber: 'West Temple',
    nodeId: 'N_TEMPLE_WEST'
  },
  {
    id: 'campus_temple_east',
    name: 'Campus Mandir (East Shrine - Lord Ganesha Mandir)',
    category: 'other',
    description: 'Traditional sacred stone temple shrine positioned east side-by-side.',
    coordinates: { x: 300, y: 640 },
    floor: 'Ground Level',
    roomNumber: 'East Temple',
    nodeId: 'N_TEMPLE_EAST'
  },
  {
    id: 'rn_shetty_polytechnic',
    name: 'R. N. Shetty Polytechnic',
    category: 'departments',
    description: 'R. N. Shetty Polytechnic college wing with workshops, classrooms, and labs along the eastern boundary.',
    coordinates: { x: 950, y: 530 },
    floor: 'Ground & Upper Floors',
    roomNumber: 'RN Shetty Block',
    nodeId: 'N_RNSHETTY'
  },
  {
    id: 'shakthi_marg',
    name: 'Shakthi Marg Approach Road',
    category: 'other',
    description: 'External thoroughfare running alongside the southeastern perimeter of the campus.',
    coordinates: { x: 990, y: 180 },
    floor: 'External Road',
    roomNumber: 'Public Road',
    nodeId: 'N_SHAKTHI_ROAD'
  }
];

export const INITIAL_NODES = [
  { id: 'N_ENTRANCE', x: 580, y: 820, label: 'Main Entrance Gate' },
  { id: 'N_PARKING', x: 580, y: 770, label: 'Parking Area' },
  { id: 'N_CROSS_SOUTH', x: 550, y: 730, label: 'South Promenade' },
  { id: 'N_PAVILION', x: 530, y: 680, label: 'Sports Pavilion' },
  { id: 'N_OFFICE', x: 320, y: 730, label: 'Administrative Office' },
  { id: 'N_CANTEEN_JCT', x: 340, y: 660, label: 'Canteen Junction' },
  { id: 'N_CANTEEN', x: 310, y: 600, label: 'Canteen' },
  { id: 'N_SEMINAR', x: 140, y: 640, label: 'Seminar Hall' },
  { id: 'N_ACADEMIC_PATH', x: 200, y: 550, label: 'Academic Walkway' },
  { id: 'N_ACADEMIC', x: 140, y: 500, label: 'Main Academic Block' },
  { id: 'N_GROUND_SW', x: 420, y: 660, label: 'Ground SW Corner' },
  { id: 'N_GROUND_WEST', x: 410, y: 530, label: 'West Pathway' },
  { id: 'N_CS_SOUTH', x: 430, y: 420, label: 'CS South Plaza' },
  { id: 'N_CS', x: 440, y: 360, label: 'CS Department' },
  { id: 'N_CS_NORTH', x: 430, y: 300, label: 'North Walkway' },
  { id: 'N_HOSTEL_PATH', x: 410, y: 220, label: 'Hostel Walkway' },
  { id: 'N_HOSTEL', x: 380, y: 160, label: 'Girls Hostel' },
  { id: 'N_TEMPLE_WEST', x: 260, y: 640, label: 'Campus Mandir (West Shrine)' },
  { id: 'N_TEMPLE_EAST', x: 300, y: 640, label: 'Campus Mandir (East Shrine)' },
  { id: 'N_PUC_JCT', x: 670, y: 730, label: 'PUC Junction' },
  { id: 'N_PUC', x: 770, y: 730, label: 'PUC Building' },
  { id: 'N_RNSHETTY_SOUTH', x: 840, y: 710, label: 'Polytechnic South Gate' },
  { id: 'N_RNSHETTY_PATH', x: 880, y: 600, label: 'Polytechnic Corridor' },
  { id: 'N_RNSHETTY', x: 950, y: 530, label: 'RN Shetty Polytechnic' },
  { id: 'N_GROUND_SE', x: 690, y: 680, label: 'Ground SE Corner' },
  { id: 'N_GROUND_EAST', x: 720, y: 530, label: 'East Pathway' },
  { id: 'N_GROUND_NE', x: 690, y: 420, label: 'Ground NE Corner' },
  { id: 'N_GROUND_CENTER', x: 580, y: 530, label: 'Central Ground' },
  { id: 'N_SHAKTHI_ROAD', x: 990, y: 180, label: 'Shakthi Marg Entry' }
];

export const INITIAL_EDGES = [
  { from: 'N_ENTRANCE', to: 'N_PARKING' },
  { from: 'N_PARKING', to: 'N_CROSS_SOUTH' },
  { from: 'N_CROSS_SOUTH', to: 'N_PAVILION' },
  { from: 'N_CROSS_SOUTH', to: 'N_PUC_JCT' },
  { from: 'N_CROSS_SOUTH', to: 'N_GROUND_SW' },
  { from: 'N_GROUND_SW', to: 'N_OFFICE' },
  { from: 'N_GROUND_SW', to: 'N_CANTEEN_JCT' },
  { from: 'N_CANTEEN_JCT', to: 'N_CANTEEN' },
  { from: 'N_CANTEEN_JCT', to: 'N_TEMPLE_WEST' },
  { from: 'N_CANTEEN_JCT', to: 'N_TEMPLE_EAST' },
  { from: 'N_TEMPLE_WEST', to: 'N_SEMINAR' },
  { from: 'N_CANTEEN_JCT', to: 'N_SEMINAR' },
  { from: 'N_CANTEEN_JCT', to: 'N_ACADEMIC_PATH' },
  { from: 'N_ACADEMIC_PATH', to: 'N_ACADEMIC' },
  { from: 'N_GROUND_SW', to: 'N_GROUND_WEST' },
  { from: 'N_GROUND_WEST', to: 'N_CS_SOUTH' },
  { from: 'N_PAVILION', to: 'N_GROUND_CENTER' },
  { from: 'N_GROUND_CENTER', to: 'N_GROUND_WEST' },
  { from: 'N_GROUND_CENTER', to: 'N_GROUND_EAST' },
  { from: 'N_GROUND_CENTER', to: 'N_CS_SOUTH' },
  { from: 'N_CS_SOUTH', to: 'N_CS' },
  { from: 'N_CS', to: 'N_CS_NORTH' },
  { from: 'N_CS_NORTH', to: 'N_HOSTEL_PATH' },
  { from: 'N_HOSTEL_PATH', to: 'N_HOSTEL' },
  { from: 'N_PUC_JCT', to: 'N_PUC' },
  { from: 'N_PUC_JCT', to: 'N_GROUND_SE' },
  { from: 'N_PUC_JCT', to: 'N_RNSHETTY_SOUTH' },
  { from: 'N_RNSHETTY_SOUTH', to: 'N_RNSHETTY_PATH' },
  { from: 'N_RNSHETTY_PATH', to: 'N_RNSHETTY' },
  { from: 'N_GROUND_SE', to: 'N_GROUND_EAST' },
  { from: 'N_GROUND_EAST', to: 'N_GROUND_NE' },
  { from: 'N_GROUND_NE', to: 'N_CS_SOUTH' },
  { from: 'N_RNSHETTY', to: 'N_SHAKTHI_ROAD' }
];
