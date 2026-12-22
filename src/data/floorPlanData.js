/**
 * SGBIT Floor Plan Data
 * Each building has floor-by-floor room layouts.
 * Each room is described by { id, label, x, y, w, h, color, icon? }
 * Coordinate system: top-left origin, units are arbitrary plan units (scaled to SVG viewport).
 * The SVG viewport is 600×440 (landscape). Rooms are rectangles.
 * color: CSS fill for the room (semi-transparent).
 */

// ─── Shared colour palette ────────────────────────────────────────────────────
const C = {
  lecture:   'rgba(56,189,248,0.18)',   // cyan  – lecture halls / classrooms
  lab:       'rgba(16,185,129,0.18)',   // green – laboratories
  office:    'rgba(245,158,11,0.18)',   // amber – offices / admin rooms
  common:    'rgba(148,163,184,0.14)',  // slate – corridors, toilets, stairs
  special:   'rgba(167,139,250,0.18)', // violet – special / unique spaces
  store:     'rgba(100,116,139,0.13)', // gray  – stores / utility
  dining:    'rgba(251,146,60,0.18)',  // orange – dining / canteen spaces
  sport:     'rgba(52,211,153,0.18)',  // teal  – sports / courts
  sacred:    'rgba(251,191,36,0.20)',  // gold  – sacred / chapel rooms
  entrance:  'rgba(14,165,233,0.13)', // blue  – lobby / foyer / entrance
  dorm:      'rgba(244,114,182,0.16)',// pink  – dormitory rooms
};

// Helper – builds a simple staircase / toilet block rectangle
const bloc = (id, label, x, y, w, h, col = C.common) => ({ id, label, x, y, w: w, h: h, color: col });

// ─── BUILDING FLOOR PLANS ────────────────────────────────────────────────────
export const FLOOR_PLANS = {

  // ============================================================
  // 1. CS BUILDING  (4 floors)
  // ============================================================
  cs_building: {
    name: 'C.S. Building',
    floors: [
      {
        level: 0, label: 'Ground Floor',
        rooms: [
          { id: 'cs-g1', label: 'Main Lobby & Reception', x: 20, y: 160, w: 90, h: 120, color: C.entrance },
          { id: 'cs-g2', label: 'Dept. Admin Office', x: 120, y: 160, w: 80, h: 60, color: C.office },
          { id: 'cs-g3', label: 'Smart Lecture Hall 101', x: 210, y: 100, w: 120, h: 90, color: C.lecture },
          { id: 'cs-g4', label: 'Smart Lecture Hall 102', x: 210, y: 200, w: 120, h: 90, color: C.lecture },
          { id: 'cs-g5', label: 'Server Room', x: 120, y: 230, w: 80, h: 50, color: C.special },
          { id: 'cs-g6', label: 'Hardware Lab', x: 340, y: 100, w: 120, h: 90, color: C.lab },
          { id: 'cs-g7', label: 'Networking Lab', x: 340, y: 200, w: 120, h: 90, color: C.lab },
          { id: 'cs-g8', label: 'Staircase A', x: 470, y: 130, w: 40, h: 50, color: C.common },
          { id: 'cs-g9', label: 'Toilets', x: 470, y: 190, w: 40, h: 50, color: C.common },
          { id: 'cs-g10', label: 'Corridor', x: 110, y: 290, w: 400, h: 30, color: C.common },
          { id: 'cs-g11', label: 'Civil Eng. Dept. Office', x: 20, y: 290, w: 80, h: 80, color: C.office },
          { id: 'cs-g12', label: 'Store Room', x: 470, y: 290, w: 40, h: 70, color: C.store },
        ]
      },
      {
        level: 1, label: '1st Floor',
        rooms: [
          { id: 'cs-1-1', label: 'AI & Machine Learning Lab', x: 20, y: 100, w: 150, h: 100, color: C.lab },
          { id: 'cs-1-2', label: 'Cloud Computing Lab', x: 20, y: 210, w: 150, h: 100, color: C.lab },
          { id: 'cs-1-3', label: 'Lecture Hall 201', x: 180, y: 100, w: 130, h: 90, color: C.lecture },
          { id: 'cs-1-4', label: 'Lecture Hall 202', x: 180, y: 200, w: 130, h: 90, color: C.lecture },
          { id: 'cs-1-5', label: 'Faculty Cabins (CSE)', x: 320, y: 100, w: 100, h: 190, color: C.office },
          { id: 'cs-1-6', label: 'Research Room', x: 430, y: 100, w: 80, h: 90, color: C.special },
          { id: 'cs-1-7', label: 'Toilets / Corridor', x: 430, y: 200, w: 80, h: 90, color: C.common },
          { id: 'cs-1-8', label: 'Open Balcony Corridor', x: 20, y: 315, w: 490, h: 30, color: C.common },
        ]
      },
      {
        level: 2, label: '2nd Floor',
        rooms: [
          { id: 'cs-2-1', label: 'Software Dev. Studio', x: 20, y: 100, w: 170, h: 110, color: C.lab },
          { id: 'cs-2-2', label: 'Data Science Lab', x: 200, y: 100, w: 130, h: 110, color: C.lab },
          { id: 'cs-2-3', label: 'Lecture Hall 301', x: 340, y: 100, w: 120, h: 110, color: C.lecture },
          { id: 'cs-2-4', label: 'Tutorial Room 1', x: 20, y: 220, w: 100, h: 80, color: C.lecture },
          { id: 'cs-2-5', label: 'Tutorial Room 2', x: 130, y: 220, w: 100, h: 80, color: C.lecture },
          { id: 'cs-2-6', label: 'IS Dept. Office', x: 240, y: 220, w: 100, h: 80, color: C.office },
          { id: 'cs-2-7', label: 'Staircase & Lift', x: 350, y: 220, w: 60, h: 80, color: C.common },
          { id: 'cs-2-8', label: 'Open Terrace / Balcony', x: 420, y: 220, w: 90, h: 80, color: C.special },
          { id: 'cs-2-9', label: 'Corridor', x: 20, y: 310, w: 490, h: 28, color: C.common },
        ]
      },
      {
        level: 3, label: '3rd Floor',
        rooms: [
          { id: 'cs-3-1', label: 'HOD Chamber (CSE)', x: 20, y: 100, w: 100, h: 80, color: C.office },
          { id: 'cs-3-2', label: 'HOD Chamber (IS)', x: 130, y: 100, w: 100, h: 80, color: C.office },
          { id: 'cs-3-3', label: 'IoT & Robotics Lab', x: 240, y: 100, w: 150, h: 80, color: C.lab },
          { id: 'cs-3-4', label: 'Cyber Security Lab', x: 400, y: 100, w: 110, h: 80, color: C.lab },
          { id: 'cs-3-5', label: 'Research Conference Hall', x: 20, y: 190, w: 200, h: 100, color: C.special },
          { id: 'cs-3-6', label: 'Drawing Room / CADD Lab', x: 230, y: 190, w: 170, h: 100, color: C.lab },
          { id: 'cs-3-7', label: 'Roof-Top Terrace Access', x: 410, y: 190, w: 100, h: 100, color: C.common },
          { id: 'cs-3-8', label: 'Corridor', x: 20, y: 298, w: 490, h: 28, color: C.common },
        ]
      }
    ]
  },

  // ============================================================
  // 2. ACADEMIC BLOCK  (4 floors)
  // ============================================================
  academic_block: {
    name: 'Academic Block',
    floors: [
      {
        level: 0, label: 'Ground Floor',
        rooms: [
          { id: 'ab-g1', label: 'Main Foyer & Notice Boards', x: 30, y: 150, w: 120, h: 120, color: C.entrance },
          { id: 'ab-g2', label: 'Civil Eng. Dept. Office', x: 160, y: 150, w: 130, h: 55, color: C.office },
          { id: 'ab-g3', label: 'Lecture Theatre 101', x: 160, y: 215, w: 130, h: 55, color: C.lecture },
          { id: 'ab-g4', label: 'Lecture Theatre 102', x: 300, y: 150, w: 130, h: 55, color: C.lecture },
          { id: 'ab-g5', label: 'Lecture Theatre 103', x: 300, y: 215, w: 130, h: 55, color: C.lecture },
          { id: 'ab-g6', label: 'Engineering Drawing Hall A', x: 160, y: 280, w: 270, h: 80, color: C.lab },
          { id: 'ab-g7', label: 'Staircase / Lift', x: 440, y: 150, w: 60, h: 80, color: C.common },
          { id: 'ab-g8', label: 'Toilets', x: 440, y: 240, w: 60, h: 50, color: C.common },
          { id: 'ab-g9', label: 'Mechanical Dept. Office', x: 30, y: 280, w: 120, h: 80, color: C.office },
          { id: 'ab-g10', label: 'Corridor', x: 150, y: 370, w: 360, h: 25, color: C.common },
        ]
      },
      {
        level: 1, label: '1st Floor',
        rooms: [
          { id: 'ab-1-1', label: 'Mechanical Workshop Annexe', x: 30, y: 120, w: 130, h: 110, color: C.lab },
          { id: 'ab-1-2', label: 'ECE Dept. Office', x: 170, y: 120, w: 120, h: 55, color: C.office },
          { id: 'ab-1-3', label: 'Lecture Theatre 201', x: 170, y: 185, w: 120, h: 55, color: C.lecture },
          { id: 'ab-1-4', label: 'Lecture Theatre 202', x: 300, y: 120, w: 110, h: 55, color: C.lecture },
          { id: 'ab-1-5', label: 'Lecture Theatre 203', x: 300, y: 185, w: 110, h: 55, color: C.lecture },
          { id: 'ab-1-6', label: 'Engineering Drawing Hall B', x: 170, y: 250, w: 240, h: 80, color: C.lab },
          { id: 'ab-1-7', label: 'Faculty Staff Room', x: 420, y: 120, w: 80, h: 80, color: C.office },
          { id: 'ab-1-8', label: 'Staircase / Toilets', x: 420, y: 210, w: 80, h: 60, color: C.common },
          { id: 'ab-1-9', label: 'Civil HOD Room', x: 30, y: 240, w: 130, h: 80, color: C.office },
        ]
      },
      {
        level: 2, label: '2nd Floor',
        rooms: [
          { id: 'ab-2-1', label: 'Tutorial Room T201', x: 30, y: 120, w: 100, h: 80, color: C.lecture },
          { id: 'ab-2-2', label: 'Tutorial Room T202', x: 140, y: 120, w: 100, h: 80, color: C.lecture },
          { id: 'ab-2-3', label: 'Lecture Hall 301', x: 250, y: 120, w: 130, h: 80, color: C.lecture },
          { id: 'ab-2-4', label: 'Lecture Hall 302', x: 390, y: 120, w: 110, h: 80, color: C.lecture },
          { id: 'ab-2-5', label: 'CADD & Survey Lab', x: 30, y: 210, w: 210, h: 100, color: C.lab },
          { id: 'ab-2-6', label: 'Research Corner', x: 250, y: 210, w: 130, h: 100, color: C.special },
          { id: 'ab-2-7', label: 'Staircase / Corridor', x: 390, y: 210, w: 110, h: 100, color: C.common },
        ]
      },
      {
        level: 3, label: '3rd Floor (Terrace)',
        rooms: [
          { id: 'ab-3-1', label: 'Lecture Hall 401', x: 30, y: 130, w: 150, h: 100, color: C.lecture },
          { id: 'ab-3-2', label: 'Lecture Hall 402', x: 190, y: 130, w: 150, h: 100, color: C.lecture },
          { id: 'ab-3-3', label: 'HOD Civil Chamber', x: 350, y: 130, w: 100, h: 50, color: C.office },
          { id: 'ab-3-4', label: 'HOD Mech. Chamber', x: 350, y: 190, w: 100, h: 50, color: C.office },
          { id: 'ab-3-5', label: 'Open Terrace (West)', x: 30, y: 240, w: 210, h: 90, color: C.common },
          { id: 'ab-3-6', label: 'Staff Reading Room', x: 250, y: 240, w: 100, h: 90, color: C.special },
          { id: 'ab-3-7', label: 'Staircase & Lift Core', x: 460, y: 130, w: 40, h: 200, color: C.common },
        ]
      }
    ]
  },

  // ============================================================
  // 3. LIBRARY  (3 floors)
  // ============================================================
  library: {
    name: 'Library',
    floors: [
      {
        level: 0, label: 'Ground Floor',
        rooms: [
          { id: 'lib-g1', label: 'Entrance Lobby & Bag Counter', x: 30, y: 170, w: 120, h: 90, color: C.entrance },
          { id: 'lib-g2', label: 'Circulation & Issue Desk', x: 160, y: 170, w: 160, h: 60, color: C.office },
          { id: 'lib-g3', label: 'Main Reading Hall (350 seats)', x: 160, y: 240, w: 350, h: 140, color: C.lecture },
          { id: 'lib-g4', label: 'Reference Book Stacks', x: 30, y: 270, w: 120, h: 110, color: C.store },
          { id: 'lib-g5', label: 'Periodicals & Journals', x: 330, y: 170, w: 180, h: 60, color: C.special },
          { id: 'lib-g6', label: 'Librarian Room', x: 30, y: 170, w: 100, h: 90, color: C.office },
          { id: 'lib-g7', label: 'Toilets / Staircase', x: 520, y: 170, w: 60, h: 210, color: C.common },
        ]
      },
      {
        level: 1, label: '1st Floor',
        rooms: [
          { id: 'lib-1-1', label: 'Digital E-Library Lab', x: 30, y: 140, w: 200, h: 120, color: C.lab },
          { id: 'lib-1-2', label: 'Internet Browsing Zone', x: 240, y: 140, w: 180, h: 120, color: C.lab },
          { id: 'lib-1-3', label: 'Quiet Study Rooms (6 nos)', x: 30, y: 270, w: 240, h: 100, color: C.lecture },
          { id: 'lib-1-4', label: 'Group Study Lounge', x: 280, y: 270, w: 140, h: 100, color: C.special },
          { id: 'lib-1-5', label: 'Staircase / Lift', x: 430, y: 140, w: 80, h: 120, color: C.common },
          { id: 'lib-1-6', label: 'Corridor', x: 420, y: 270, w: 90, h: 100, color: C.common },
        ]
      },
      {
        level: 2, label: '2nd Floor',
        rooms: [
          { id: 'lib-2-1', label: 'Thesis & Project Archive', x: 30, y: 140, w: 180, h: 120, color: C.store },
          { id: 'lib-2-2', label: 'Research Reading Area', x: 220, y: 140, w: 200, h: 120, color: C.lecture },
          { id: 'lib-2-3', label: 'Open Terrace Lounge', x: 30, y: 270, w: 390, h: 90, color: C.common },
          { id: 'lib-2-4', label: 'Staircase', x: 430, y: 140, w: 80, h: 220, color: C.common },
        ]
      }
    ]
  },

  // ============================================================
  // 4. GIRLS HOSTEL  (3 floors)
  // ============================================================
  girls_hostel: {
    name: 'Girls Hostel',
    floors: [
      {
        level: 0, label: 'Ground Floor',
        rooms: [
          { id: 'gh-g1', label: 'Main Entry Gate & Security', x: 220, y: 20, w: 80, h: 40, color: C.entrance },
          { id: 'gh-g2', label: 'Warden Room & Office', x: 30, y: 70, w: 100, h: 80, color: C.office },
          { id: 'gh-g3', label: 'Reception & Visitor Lounge', x: 140, y: 70, w: 160, h: 80, color: C.entrance },
          { id: 'gh-g4', label: 'Mess Kitchen', x: 310, y: 70, w: 100, h: 80, color: C.dining },
          { id: 'gh-g5', label: 'Dining Hall', x: 420, y: 70, w: 130, h: 80, color: C.dining },
          { id: 'gh-g6', label: 'Dorm Rooms G101–G120 (Left Wing)', x: 30, y: 160, w: 100, h: 180, color: C.dorm },
          { id: 'gh-g7', label: 'Courtyard Garden', x: 140, y: 160, w: 270, h: 180, color: C.sport },
          { id: 'gh-g8', label: 'Dorm Rooms G121–G140 (Right Wing)', x: 420, y: 160, w: 130, h: 180, color: C.dorm },
          { id: 'gh-g9', label: 'Common Toilets & Bathrooms', x: 30, y: 350, w: 150, h: 60, color: C.common },
          { id: 'gh-g10', label: 'Laundry & Utility', x: 190, y: 350, w: 150, h: 60, color: C.store },
          { id: 'gh-g11', label: 'Recreation Room', x: 350, y: 350, w: 200, h: 60, color: C.special },
        ]
      },
      {
        level: 1, label: '1st Floor',
        rooms: [
          { id: 'gh-1-1', label: 'Study & Reading Room', x: 30, y: 80, w: 200, h: 100, color: C.lecture },
          { id: 'gh-1-2', label: 'TV & Recreation Lounge', x: 240, y: 80, w: 160, h: 100, color: C.special },
          { id: 'gh-1-3', label: 'Dorm Rooms 101–130 (Left Wing)', x: 30, y: 190, w: 110, h: 180, color: C.dorm },
          { id: 'gh-1-4', label: 'Open Corridor (Internal)', x: 150, y: 190, w: 250, h: 180, color: C.common },
          { id: 'gh-1-5', label: 'Dorm Rooms 131–160 (Right Wing)', x: 410, y: 190, w: 130, h: 180, color: C.dorm },
          { id: 'gh-1-6', label: 'Staircase A (Left)', x: 30, y: 380, w: 60, h: 50, color: C.common },
          { id: 'gh-1-7', label: 'Staircase B (Right)', x: 460, y: 380, w: 80, h: 50, color: C.common },
          { id: 'gh-1-8', label: 'Toilets / Bathrooms (1F)', x: 100, y: 380, w: 250, h: 50, color: C.common },
        ]
      },
      {
        level: 2, label: '2nd Floor',
        rooms: [
          { id: 'gh-2-1', label: 'Dorm Rooms 201–240', x: 30, y: 100, w: 110, h: 200, color: C.dorm },
          { id: 'gh-2-2', label: 'Dorm Rooms 241–280', x: 410, y: 100, w: 130, h: 200, color: C.dorm },
          { id: 'gh-2-3', label: 'Open Terrace Balcony', x: 150, y: 100, w: 250, h: 200, color: C.common },
          { id: 'gh-2-4', label: 'Senior Warden Cabin', x: 30, y: 310, w: 100, h: 80, color: C.office },
          { id: 'gh-2-5', label: 'Common Prayer & Meditation Room', x: 140, y: 310, w: 180, h: 80, color: C.sacred },
          { id: 'gh-2-6', label: 'Toilets (2F)', x: 330, y: 310, w: 210, h: 80, color: C.common },
        ]
      }
    ]
  },

  // ============================================================
  // 5. ADMINISTRATIVE BLOCK  (2 floors)
  // ============================================================
  admin_block: {
    name: 'Administrative Block',
    floors: [
      {
        level: 0, label: 'Ground Floor',
        rooms: [
          { id: 'adm-g1', label: 'Grand Entrance Portico', x: 220, y: 20, w: 120, h: 50, color: C.entrance },
          { id: 'adm-g2', label: 'Reception & Waiting Area', x: 150, y: 80, w: 260, h: 80, color: C.entrance },
          { id: 'adm-g3', label: "Principal's Chamber", x: 30, y: 80, w: 110, h: 80, color: C.office },
          { id: 'adm-g4', label: "Vice-Principal's Office", x: 420, y: 80, w: 110, h: 80, color: C.office },
          { id: 'adm-g5', label: 'Registrar & Admissions Cell', x: 30, y: 170, w: 140, h: 90, color: C.office },
          { id: 'adm-g6', label: 'Accounts & Finance', x: 180, y: 170, w: 110, h: 90, color: C.office },
          { id: 'adm-g7', label: 'Examination Cell', x: 300, y: 170, w: 110, h: 90, color: C.office },
          { id: 'adm-g8', label: 'Alumni & PR Office', x: 420, y: 170, w: 110, h: 90, color: C.office },
          { id: 'adm-g9', label: 'Central Admin Hall', x: 30, y: 270, w: 500, h: 80, color: C.lecture },
          { id: 'adm-g10', label: 'Staircase A (Left Dome)', x: 30, y: 360, w: 70, h: 60, color: C.common },
          { id: 'adm-g11', label: 'Staircase B (Right Dome)', x: 460, y: 360, w: 70, h: 60, color: C.common },
          { id: 'adm-g12', label: 'Toilets', x: 210, y: 360, w: 140, h: 60, color: C.common },
        ]
      },
      {
        level: 1, label: '1st Floor',
        rooms: [
          { id: 'adm-1-1', label: 'Executive Board Room', x: 60, y: 80, w: 200, h: 120, color: C.special },
          { id: 'adm-1-2', label: 'Management Office (Trust)', x: 270, y: 80, w: 200, h: 120, color: C.office },
          { id: 'adm-1-3', label: 'Left Dome Gallery (Viewing)', x: 30, y: 210, w: 100, h: 100, color: C.special },
          { id: 'adm-1-4', label: 'Open Corridor & Balcony', x: 140, y: 210, w: 250, h: 100, color: C.common },
          { id: 'adm-1-5', label: 'Right Dome Gallery (Viewing)', x: 400, y: 210, w: 100, h: 100, color: C.special },
          { id: 'adm-1-6', label: 'VIP Lounge & Ante Room', x: 30, y: 320, w: 200, h: 70, color: C.special },
          { id: 'adm-1-7', label: 'Records Archive Room', x: 240, y: 320, w: 160, h: 70, color: C.store },
          { id: 'adm-1-8', label: 'Staircase / Lift', x: 410, y: 320, w: 120, h: 70, color: C.common },
        ]
      }
    ]
  },

  // ============================================================
  // 6. R. N. SHETTY BLOCK  (3 floors)
  // ============================================================
  rm_shetty_block: {
    name: 'R. N. Shetty Block',
    floors: [
      {
        level: 0, label: 'Ground Floor',
        rooms: [
          { id: 'rms-g1', label: 'Ground Floor Foyer', x: 30, y: 160, w: 80, h: 100, color: C.entrance },
          { id: 'rms-g2', label: 'Lecture Theatre 101', x: 120, y: 140, w: 140, h: 80, color: C.lecture },
          { id: 'rms-g3', label: 'Lecture Theatre 102', x: 270, y: 140, w: 140, h: 80, color: C.lecture },
          { id: 'rms-g4', label: 'Lecture Theatre 103', x: 120, y: 230, w: 140, h: 80, color: C.lecture },
          { id: 'rms-g5', label: 'Department Library', x: 270, y: 230, w: 140, h: 80, color: C.store },
          { id: 'rms-g6', label: 'Staircase / Toilets', x: 420, y: 140, w: 80, h: 170, color: C.common },
          { id: 'rms-g7', label: 'Corridor', x: 30, y: 322, w: 470, h: 26, color: C.common },
        ]
      },
      {
        level: 1, label: '1st Floor',
        rooms: [
          { id: 'rms-1-1', label: 'Lecture Theatre 201', x: 30, y: 130, w: 160, h: 100, color: C.lecture },
          { id: 'rms-1-2', label: 'Lecture Theatre 202', x: 200, y: 130, w: 160, h: 100, color: C.lecture },
          { id: 'rms-1-3', label: 'Faculty Cabins', x: 370, y: 130, w: 130, h: 100, color: C.office },
          { id: 'rms-1-4', label: 'Tutorial Room', x: 30, y: 240, w: 160, h: 80, color: C.lecture },
          { id: 'rms-1-5', label: 'Staff Common Room', x: 200, y: 240, w: 160, h: 80, color: C.office },
          { id: 'rms-1-6', label: 'Staircase / Toilets', x: 370, y: 240, w: 130, h: 80, color: C.common },
          { id: 'rms-1-7', label: 'Balcony Corridor', x: 30, y: 328, w: 470, h: 26, color: C.common },
        ]
      },
      {
        level: 2, label: '2nd Floor',
        rooms: [
          { id: 'rms-2-1', label: 'Lecture Hall 301', x: 30, y: 130, w: 180, h: 110, color: C.lecture },
          { id: 'rms-2-2', label: 'Lecture Hall 302', x: 220, y: 130, w: 180, h: 110, color: C.lecture },
          { id: 'rms-2-3', label: 'HOD Chamber', x: 30, y: 250, w: 120, h: 90, color: C.office },
          { id: 'rms-2-4', label: 'Seminar Mini Hall', x: 160, y: 250, w: 150, h: 90, color: C.special },
          { id: 'rms-2-5', label: 'Open Terrace', x: 320, y: 250, w: 180, h: 90, color: C.common },
          { id: 'rms-2-6', label: 'Staircase / Lift', x: 410, y: 130, w: 90, h: 110, color: C.common },
        ]
      }
    ]
  },

  // ============================================================
  // 7. CHEMISTRY LAB  (2 floors)
  // ============================================================
  chemistry_lab: {
    name: 'Chemistry Lab',
    floors: [
      {
        level: 0, label: 'Ground Floor',
        rooms: [
          { id: 'cl-g1', label: 'Lab Entry & Safety Station', x: 30, y: 170, w: 100, h: 100, color: C.entrance },
          { id: 'cl-g2', label: 'General Chemistry Lab', x: 140, y: 130, w: 200, h: 140, color: C.lab },
          { id: 'cl-g3', label: 'Chemical Prep & Store', x: 350, y: 130, w: 100, h: 140, color: C.store },
          { id: 'cl-g4', label: 'Staff Office', x: 30, y: 280, w: 100, h: 80, color: C.office },
          { id: 'cl-g5', label: 'Instrument Room', x: 140, y: 280, w: 150, h: 80, color: C.special },
          { id: 'cl-g6', label: 'Waste Treatment Bay', x: 300, y: 280, w: 150, h: 80, color: C.store },
          { id: 'cl-g7', label: 'Corridor / Toilets', x: 460, y: 130, w: 70, h: 230, color: C.common },
        ]
      },
      {
        level: 1, label: '1st Floor',
        rooms: [
          { id: 'cl-1-1', label: 'Organic Chemistry Lab', x: 30, y: 140, w: 200, h: 130, color: C.lab },
          { id: 'cl-1-2', label: 'Analytical Instrumentation Room', x: 240, y: 140, w: 200, h: 130, color: C.lab },
          { id: 'cl-1-3', label: 'Faculty Lab Office', x: 30, y: 280, w: 150, h: 90, color: C.office },
          { id: 'cl-1-4', label: 'Chemical Library / Books', x: 190, y: 280, w: 150, h: 90, color: C.store },
          { id: 'cl-1-5', label: 'Staircase / Corridor', x: 350, y: 280, w: 90, h: 90, color: C.common },
          { id: 'cl-1-6', label: 'Roof Vent & Monitor Access', x: 450, y: 140, w: 80, h: 230, color: C.store },
        ]
      }
    ]
  },

  // ============================================================
  // 8. GUEST HOUSE  (4 floors)
  // ============================================================
  guest_house: {
    name: 'Guest House',
    floors: [
      {
        level: 0, label: 'Ground Floor',
        rooms: [
          { id: 'gsh-g1', label: 'Entrance Portico & Lobby', x: 180, y: 30, w: 140, h: 60, color: C.entrance },
          { id: 'gsh-g2', label: 'Reception Desk', x: 100, y: 100, w: 140, h: 80, color: C.office },
          { id: 'gsh-g3', label: 'Board Dining Room', x: 250, y: 100, w: 200, h: 80, color: C.dining },
          { id: 'gsh-g4', label: 'Kitchen & Pantry', x: 30, y: 100, w: 60, h: 80, color: C.dining },
          { id: 'gsh-g5', label: 'Conference Lounge', x: 30, y: 190, w: 250, h: 100, color: C.special },
          { id: 'gsh-g6', label: 'Service Entrance', x: 290, y: 190, w: 160, h: 100, color: C.store },
          { id: 'gsh-g7', label: 'Toilets / Staircase', x: 460, y: 100, w: 70, h: 190, color: C.common },
        ]
      },
      {
        level: 1, label: '1st Floor',
        rooms: [
          { id: 'gsh-1-1', label: 'Guest Rooms 101–105', x: 30, y: 100, w: 200, h: 100, color: C.dorm },
          { id: 'gsh-1-2', label: 'Guest Rooms 106–110', x: 240, y: 100, w: 200, h: 100, color: C.dorm },
          { id: 'gsh-1-3', label: 'Floor Balcony (East)', x: 30, y: 210, w: 200, h: 50, color: C.common },
          { id: 'gsh-1-4', label: 'Floor Balcony (West)', x: 240, y: 210, w: 200, h: 50, color: C.common },
          { id: 'gsh-1-5', label: 'Corridor & Staircase', x: 450, y: 100, w: 80, h: 160, color: C.common },
          { id: 'gsh-1-6', label: 'Shared Lounge', x: 30, y: 270, w: 410, h: 80, color: C.special },
        ]
      },
      {
        level: 2, label: '2nd Floor',
        rooms: [
          { id: 'gsh-2-1', label: 'VIP Executive Suite 1', x: 30, y: 100, w: 200, h: 130, color: C.special },
          { id: 'gsh-2-2', label: 'VIP Executive Suite 2', x: 240, y: 100, w: 200, h: 130, color: C.special },
          { id: 'gsh-2-3', label: 'Guest Rooms 201–204', x: 30, y: 240, w: 200, h: 110, color: C.dorm },
          { id: 'gsh-2-4', label: 'Guest Rooms 205–208', x: 240, y: 240, w: 200, h: 110, color: C.dorm },
          { id: 'gsh-2-5', label: 'Corridor & Staircase', x: 450, y: 100, w: 80, h: 250, color: C.common },
        ]
      },
      {
        level: 3, label: '3rd Floor (Top)',
        rooms: [
          { id: 'gsh-3-1', label: 'Guest Rooms 301–308', x: 30, y: 100, w: 390, h: 130, color: C.dorm },
          { id: 'gsh-3-2', label: 'Terrace & Viewing Area', x: 30, y: 240, w: 390, h: 110, color: C.common },
          { id: 'gsh-3-3', label: 'Staircase / Utility', x: 430, y: 100, w: 100, h: 250, color: C.common },
        ]
      }
    ]
  },

  // ============================================================
  // 9. AUDITORIUM  (2 floors)
  // ============================================================
  auditorium: {
    name: 'Auditorium',
    floors: [
      {
        level: 0, label: 'Ground Floor',
        rooms: [
          { id: 'aud-g1', label: 'Entrance Portico (Columned)', x: 200, y: 20, w: 100, h: 50, color: C.entrance },
          { id: 'aud-g2', label: 'Foyer & Ticket Counter', x: 100, y: 80, w: 300, h: 70, color: C.entrance },
          { id: 'aud-g3', label: 'Auditorium Hall (400 seats)', x: 30, y: 160, w: 440, h: 200, color: C.lecture },
          { id: 'aud-g4', label: 'Stage & Proscenium', x: 30, y: 260, w: 440, h: 100, color: C.special },
          { id: 'aud-g5', label: 'Green Room (Left)', x: 30, y: 160, w: 60, h: 90, color: C.office },
          { id: 'aud-g6', label: 'Green Room (Right)', x: 410, y: 160, w: 60, h: 90, color: C.office },
          { id: 'aud-g7', label: 'Toilets & Staircase', x: 30, y: 370, w: 440, h: 50, color: C.common },
        ]
      },
      {
        level: 1, label: '1st Floor (Gallery)',
        rooms: [
          { id: 'aud-1-1', label: 'Upper Gallery Seating', x: 30, y: 100, w: 440, h: 180, color: C.lecture },
          { id: 'aud-1-2', label: 'A/V Control Booth', x: 200, y: 290, w: 100, h: 80, color: C.special },
          { id: 'aud-1-3', label: 'Projection Room', x: 310, y: 290, w: 160, h: 80, color: C.special },
          { id: 'aud-1-4', label: 'Exit Corridor (Upper)', x: 30, y: 290, w: 160, h: 80, color: C.common },
        ]
      }
    ]
  },

  // ============================================================
  // 10. CANTEEN  (2 floors)
  // ============================================================
  canteen: {
    name: 'Canteen',
    floors: [
      {
        level: 0, label: 'Ground Floor',
        rooms: [
          { id: 'can-g1', label: 'Student Dining Area', x: 30, y: 80, w: 260, h: 200, color: C.dining },
          { id: 'can-g2', label: 'Servery & Food Counter', x: 30, y: 290, w: 260, h: 80, color: C.dining },
          { id: 'can-g3', label: 'Kitchen & Prep Area', x: 300, y: 80, w: 160, h: 200, color: C.kitchen },
          { id: 'can-g4', label: 'Cold Storage / Pantry', x: 300, y: 290, w: 160, h: 80, color: C.store },
          { id: 'can-g5', label: 'Outdoor Shaded Patio', x: 470, y: 80, w: 90, h: 290, color: C.sport },
        ]
      },
      {
        level: 1, label: '1st Floor',
        rooms: [
          { id: 'can-1-1', label: 'Faculty Dining Lounge', x: 30, y: 80, w: 250, h: 200, color: C.dining },
          { id: 'can-1-2', label: 'Catering Manager Office', x: 290, y: 80, w: 170, h: 100, color: C.office },
          { id: 'can-1-3', label: 'Store & Supply Room', x: 290, y: 190, w: 170, h: 90, color: C.store },
          { id: 'can-1-4', label: 'Terrace Seating', x: 30, y: 290, w: 430, h: 80, color: C.sport },
          { id: 'can-1-5', label: 'Staircase / Toilets', x: 470, y: 80, w: 80, h: 200, color: C.common },
        ]
      }
    ]
  },

  // ============================================================
  // 11. SEMINAR HALL  (2 floors)
  // ============================================================
  seminar_hall: {
    name: 'Seminar Hall',
    floors: [
      {
        level: 0, label: 'Ground Floor',
        rooms: [
          { id: 'sem-g1', label: 'Entrance & VIP Foyer', x: 180, y: 30, w: 140, h: 60, color: C.entrance },
          { id: 'sem-g2', label: 'Main Seminar Hall (300 seats)', x: 30, y: 100, w: 440, h: 230, color: C.lecture },
          { id: 'sem-g3', label: 'Stage & Podium', x: 30, y: 280, w: 440, h: 50, color: C.special },
          { id: 'sem-g4', label: 'Green Room (Left)', x: 30, y: 100, w: 60, h: 80, color: C.office },
          { id: 'sem-g5', label: 'Green Room (Right)', x: 410, y: 100, w: 60, h: 80, color: C.office },
          { id: 'sem-g6', label: 'Toilets & Fire Exit', x: 30, y: 338, w: 440, h: 50, color: C.common },
        ]
      },
      {
        level: 1, label: '1st Floor',
        rooms: [
          { id: 'sem-1-1', label: 'Upper Balcony Seating', x: 30, y: 80, w: 440, h: 200, color: C.lecture },
          { id: 'sem-1-2', label: 'Sound & Lighting Booth', x: 160, y: 290, w: 180, h: 80, color: C.special },
          { id: 'sem-1-3', label: 'Staircase & Exit Landings', x: 30, y: 290, w: 120, h: 80, color: C.common },
          { id: 'sem-1-4', label: 'Archive Room', x: 350, y: 290, w: 120, h: 80, color: C.store },
        ]
      }
    ]
  },

  // ============================================================
  // 12. PUC BUILDING  (3 floors)
  // ============================================================
  puc_building: {
    name: 'PUC Building',
    floors: [
      {
        level: 0, label: 'Ground Floor',
        rooms: [
          { id: 'puc-g1', label: 'Main Entrance Lobby', x: 30, y: 170, w: 100, h: 100, color: C.entrance },
          { id: 'puc-g2', label: 'PUC Physics Laboratory', x: 140, y: 120, w: 200, h: 120, color: C.lab },
          { id: 'puc-g3', label: 'PUC Staff Office', x: 350, y: 120, w: 140, h: 120, color: C.office },
          { id: 'puc-g4', label: 'PUC Chemistry Lab', x: 140, y: 250, w: 200, h: 110, color: C.lab },
          { id: 'puc-g5', label: 'Store & Prep Room', x: 350, y: 250, w: 140, h: 110, color: C.store },
          { id: 'puc-g6', label: 'Toilets / Staircase', x: 500, y: 120, w: 70, h: 240, color: C.common },
          { id: 'puc-g7', label: 'Corridor', x: 30, y: 370, w: 540, h: 28, color: C.common },
        ]
      },
      {
        level: 1, label: '1st Floor',
        rooms: [
          { id: 'puc-1-1', label: 'PUC Biology Lab', x: 30, y: 110, w: 200, h: 130, color: C.lab },
          { id: 'puc-1-2', label: 'Commerce Classroom 1', x: 240, y: 110, w: 130, h: 130, color: C.lecture },
          { id: 'puc-1-3', label: 'Commerce Classroom 2', x: 380, y: 110, w: 130, h: 130, color: C.lecture },
          { id: 'puc-1-4', label: 'Science Classroom 1', x: 30, y: 250, w: 200, h: 110, color: C.lecture },
          { id: 'puc-1-5', label: 'PUC HOD Office', x: 240, y: 250, w: 130, h: 110, color: C.office },
          { id: 'puc-1-6', label: 'Staircase / Toilets', x: 380, y: 250, w: 130, h: 110, color: C.common },
          { id: 'puc-1-7', label: 'Corridor', x: 30, y: 368, w: 480, h: 28, color: C.common },
        ]
      },
      {
        level: 2, label: '2nd Floor',
        rooms: [
          { id: 'puc-2-1', label: 'Science Classroom 2', x: 30, y: 110, w: 200, h: 130, color: C.lecture },
          { id: 'puc-2-2', label: 'Science Classroom 3', x: 240, y: 110, w: 160, h: 130, color: C.lecture },
          { id: 'puc-2-3', label: 'Staff Common Room', x: 30, y: 250, w: 200, h: 110, color: C.office },
          { id: 'puc-2-4', label: 'Mini Library / Reading Nook', x: 240, y: 250, w: 160, h: 110, color: C.store },
          { id: 'puc-2-5', label: 'Open Terrace & Balcony', x: 410, y: 110, w: 100, h: 250, color: C.common },
          { id: 'puc-2-6', label: 'Staircase / Lift', x: 400, y: 110, w: 70, h: 130, color: C.common },
        ]
      }
    ]
  },

  // ============================================================
  // 13. R. N. SHETTY AUDITORIUM  (3 floors)
  // ============================================================
  rn_shetty_auditorium: {
    name: 'R. N. Shetty Auditorium',
    floors: [
      {
        level: 0, label: 'Ground Floor',
        rooms: [
          { id: 'rns-g1', label: 'Grand Entrance Lobby', x: 220, y: 20, w: 120, h: 60, color: C.entrance },
          { id: 'rns-g2', label: 'Central Quadrangle Garden', x: 110, y: 90, w: 340, h: 200, color: C.sport },
          { id: 'rns-g3', label: 'Workshop Wing (North)', x: 30, y: 90, w: 70, h: 200, color: C.lab },
          { id: 'rns-g4', label: 'Workshop Wing (South)', x: 460, y: 90, w: 70, h: 200, color: C.lab },
          { id: 'rns-g5', label: 'Admin Chambers (East)', x: 110, y: 300, w: 340, h: 80, color: C.office },
          { id: 'rns-g6', label: 'Grand Auditorium Hall Entry', x: 30, y: 300, w: 70, h: 80, color: C.special },
          { id: 'rns-g7', label: 'Corridors & Toilets', x: 460, y: 300, w: 70, h: 80, color: C.common },
          { id: 'rns-g8', label: 'Staircase (NW)', x: 30, y: 300, w: 60, h: 80, color: C.common },
        ]
      },
      {
        level: 1, label: '1st Floor',
        rooms: [
          { id: 'rns-1-1', label: 'Grand Auditorium Hall (Main)', x: 30, y: 80, w: 500, h: 230, color: C.lecture },
          { id: 'rns-1-2', label: 'Stage & Backstage', x: 30, y: 260, w: 500, h: 70, color: C.special },
          { id: 'rns-1-3', label: 'A/V & Projection Booth', x: 200, y: 338, w: 160, h: 50, color: C.special },
          { id: 'rns-1-4', label: 'Staircase (L)', x: 30, y: 338, w: 160, h: 50, color: C.common },
          { id: 'rns-1-5', label: 'Exit / Staircase (R)', x: 370, y: 338, w: 160, h: 50, color: C.common },
        ]
      },
      {
        level: 2, label: '2nd Floor',
        rooms: [
          { id: 'rns-2-1', label: 'Upper Balcony Gallery', x: 30, y: 80, w: 500, h: 190, color: C.lecture },
          { id: 'rns-2-2', label: 'Polytechnic Office Suite', x: 30, y: 280, w: 250, h: 100, color: C.office },
          { id: 'rns-2-3', label: 'Principal Room & Conference', x: 290, y: 280, w: 240, h: 100, color: C.special },
          { id: 'rns-2-4', label: 'Staircase / Corridor', x: 30, y: 390, w: 500, h: 30, color: C.common },
        ]
      }
    ]
  },

  // ============================================================
  // 14. PAVILION  (2 floors)
  // ============================================================
  pavilion: {
    name: 'Pavilion',
    floors: [
      {
        level: 0, label: 'Ground Level',
        rooms: [
          { id: 'pav-g1', label: 'Grandstand Spectator Seating', x: 30, y: 80, w: 480, h: 200, color: C.sport },
          { id: 'pav-g2', label: 'Physical Education Office', x: 30, y: 290, w: 160, h: 100, color: C.office },
          { id: 'pav-g3', label: 'Sports Equipment Store', x: 200, y: 290, w: 160, h: 100, color: C.store },
          { id: 'pav-g4', label: 'Team Briefing Area', x: 370, y: 290, w: 140, h: 100, color: C.special },
          { id: 'pav-g5', label: 'Toilets & Changing Rooms', x: 30, y: 398, w: 480, h: 50, color: C.common },
        ]
      },
      {
        level: 1, label: 'Upper Level (Roof Canopy)',
        rooms: [
          { id: 'pav-1-1', label: 'Upper Gallery Seating', x: 30, y: 80, w: 480, h: 210, color: C.sport },
          { id: 'pav-1-2', label: 'Press / Commentary Box', x: 200, y: 296, w: 160, h: 70, color: C.special },
          { id: 'pav-1-3', label: 'Red Canopy Structure', x: 30, y: 296, w: 160, h: 70, color: C.entrance },
          { id: 'pav-1-4', label: 'Staircase / Utilities', x: 370, y: 296, w: 140, h: 70, color: C.common },
        ]
      }
    ]
  },

  // ============================================================
  // 15. CENTRAL GROUND  (1 floor — open plan)
  // ============================================================
  central_ground: {
    name: 'Ground',
    floors: [
      {
        level: 0, label: 'Open Athletic Arena',
        rooms: [
          { id: 'grnd-1', label: 'Cricket Pitch & Crease', x: 200, y: 160, w: 160, h: 80, color: 'rgba(251,191,36,0.22)' },
          { id: 'grnd-2', label: 'Boundary Perimeter Running Track', x: 30, y: 60, w: 500, h: 340, color: 'rgba(239,68,68,0.12)' },
          { id: 'grnd-3', label: 'Football Arena (Inner Field)', x: 80, y: 100, w: 400, h: 250, color: 'rgba(34,197,94,0.18)' },
          { id: 'grnd-4', label: 'High-Jump & Long-Jump Zone (NE)', x: 460, y: 60, w: 70, h: 60, color: 'rgba(168,85,247,0.18)' },
          { id: 'grnd-5', label: 'Coaching Area (SW Corner)', x: 30, y: 360, w: 120, h: 40, color: 'rgba(245,158,11,0.18)' },
        ]
      }
    ]
  },

  // ============================================================
  // 16. PARKING  (1 floor)
  // ============================================================
  parking: {
    name: 'Parking',
    floors: [
      {
        level: 0, label: 'Parking Plaza',
        rooms: [
          { id: 'park-1', label: 'Main Gate & Security Post', x: 220, y: 20, w: 120, h: 50, color: C.entrance },
          { id: 'park-2', label: '4-Wheeler Bays (Row A)', x: 30, y: 90, w: 250, h: 90, color: 'rgba(100,116,139,0.18)' },
          { id: 'park-3', label: '4-Wheeler Bays (Row B)', x: 300, y: 90, w: 250, h: 90, color: 'rgba(100,116,139,0.18)' },
          { id: 'park-4', label: '2-Wheeler Covered Shed', x: 30, y: 200, w: 500, h: 100, color: 'rgba(148,163,184,0.16)' },
          { id: 'park-5', label: 'Emergency Vehicle Bay', x: 30, y: 320, w: 200, h: 70, color: 'rgba(239,68,68,0.18)' },
          { id: 'park-6', label: 'Visitor Parking Zone', x: 240, y: 320, w: 310, h: 70, color: 'rgba(14,165,233,0.14)' },
        ]
      }
    ]
  },

  // ============================================================
  // 17. TEMPLES (single floor each)
  // ============================================================
  campus_temple_west: {
    name: 'Temple 1 (Lord Shiva)',
    floors: [
      {
        level: 0, label: 'Sacred Precinct',
        rooms: [
          { id: 'shiva-1', label: 'Sanctum Sanctorum (Garbhagriha)', x: 170, y: 150, w: 160, h: 130, color: C.sacred },
          { id: 'shiva-2', label: 'Pillared Mandapa', x: 100, y: 290, w: 300, h: 80, color: C.sacred },
          { id: 'shiva-3', label: 'Pradakshina Path (Circumambulation)', x: 60, y: 80, w: 440, h: 300, color: 'rgba(251,191,36,0.10)' },
          { id: 'shiva-4', label: 'Entrance Gopura', x: 190, y: 30, w: 120, h: 50, color: C.entrance },
          { id: 'shiva-5', label: 'Nandi Idol Platform', x: 230, y: 380, w: 60, h: 40, color: C.sacred },
        ]
      }
    ]
  },

  campus_temple_east: {
    name: 'Temple 2 (Lord Ganesha)',
    floors: [
      {
        level: 0, label: 'Sacred Precinct',
        rooms: [
          { id: 'gane-1', label: 'Sanctum Sanctorum (Garbhagriha)', x: 170, y: 150, w: 160, h: 130, color: C.sacred },
          { id: 'gane-2', label: 'Pillared Mandapa', x: 100, y: 290, w: 300, h: 80, color: C.sacred },
          { id: 'gane-3', label: 'Pradakshina Path (Circumambulation)', x: 60, y: 80, w: 440, h: 300, color: 'rgba(251,191,36,0.10)' },
          { id: 'gane-4', label: 'Entrance Gopura', x: 190, y: 30, w: 120, h: 50, color: C.entrance },
          { id: 'gane-5', label: 'Deepastambha (Lamp Pillar)', x: 240, y: 378, w: 40, h: 42, color: C.sacred },
        ]
      }
    ]
  },
};

// Legend for room categories
export const FLOOR_PLAN_LEGEND = [
  { color: C.lecture,  label: 'Lecture Hall / Classroom' },
  { color: C.lab,      label: 'Laboratory' },
  { color: C.office,   label: 'Office / Administrative' },
  { color: C.special,  label: 'Special / Conference' },
  { color: C.dining,   label: 'Dining / Canteen' },
  { color: C.dorm,     label: 'Dormitory / Hostel Room' },
  { color: C.sport,    label: 'Sports / Open Area' },
  { color: C.sacred,   label: 'Sacred / Temple Space' },
  { color: C.store,    label: 'Storage / Utility' },
  { color: C.common,   label: 'Corridor / Staircase / Toilets' },
  { color: C.entrance, label: 'Entrance / Lobby / Foyer' },
];
