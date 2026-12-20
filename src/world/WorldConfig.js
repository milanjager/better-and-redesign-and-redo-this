/**
 * WorldConfig — Canonical coordinate map for SOUTOK VI: Praha Confluence.
 * Single source of truth for world geometry, bridges, split road segments (ZERO underwater clipping!),
 * intersection crosswalk pads, stunt ramps, landmarks, hidden packages, and traffic loop.
 */

export const WORLD_BOUNDS = 360;

export const RIVERS = {
  vltava: { xMin: 63, xMax: 127, zMin: -420, zMax: 420 },
  berounka: { xMin: -420, xMax: 95, zMin: 69, zMax: 121 },
  biotop: { x: -55, z: 205, radiusX: 34, radiusZ: 22 },
  waterY: -1.15,
};

// Bridges spanning rivers with smooth cubic approach ramps
export const BRIDGES = [
  {
    id: 'lahovicky',
    name: 'Lahovický most',
    axis: 'x',
    xMin: 44,
    xMax: 146,
    zCenter: -80,
    width: 18,
    deckY: 3.4,
    rampLen: 26,
  },
  {
    id: 'zbraslavsky',
    name: 'Zbraslavský most',
    axis: 'x',
    xMin: 44,
    xMax: 146,
    zCenter: 195,
    width: 16,
    deckY: 3.0,
    rampLen: 24,
  },
  {
    id: 'berounka',
    name: 'Most přes Berounku',
    axis: 'z',
    zMin: 50,
    zMax: 140,
    xCenter: -120,
    width: 16,
    deckY: 2.8,
    rampLen: 22,
  },
];

// Roads cleanly split at every bridge ramp boundary so NO flat road ever renders underwater!
export const ROADS = [
  // Radotín West-East boulevards
  { x1: -320, z1: -180, x2: 46, z2: -180, width: 14, type: 'dashed' },
  // Highway (-80) split cleanly around Lahovický most (x: 18..172)
  { x1: -320, z1: -80, x2: 18, z2: -80, width: 16, type: 'double' },
  { x1: 172, z1: -80, x2: 325, z2: -80, width: 16, type: 'double' },
  // Radotín southern riverside street
  { x1: -320, z1: 20, x2: 46, z2: 20, width: 14, type: 'dashed' },

  // Radotín North-South streets
  { x1: -240, z1: -290, x2: -240, z2: 46, width: 14, type: 'dashed' },
  // Main axis (-120) split cleanly around Most přes Berounku (z: 28..162)
  { x1: -120, z1: -290, x2: -120, z2: 28, width: 16, type: 'double' },
  { x1: -120, z1: 162, x2: -120, z2: 310, width: 16, type: 'double' },
  { x1: 12, z1: -290, x2: 12, z2: 46, width: 14, type: 'dashed' },

  // South-West (Klapice & Biotop) split cleanly around Zbraslavský most (x: 20..170)
  { x1: -290, z1: 195, x2: 20, z2: 195, width: 15, type: 'double' },
  { x1: 170, z1: 195, x2: 325, z2: 195, width: 15, type: 'double' },
  { x1: -240, z1: 145, x2: -240, z2: 310, width: 12, type: 'dashed' },

  // East Bank (Zbraslav Riverside Boulevard)
  { x1: 175, z1: -290, x2: 175, z2: 310, width: 16, type: 'double' },
  { x1: 285, z1: -250, x2: 285, z2: 285, width: 14, type: 'dashed' },
  { x1: 148, z1: 60, x2: 310, z2: 60, width: 14, type: 'dashed' },
];

// Clean intersection pads rendered slightly above roads to eliminate Z-fighting and add zebra crosswalks
export const INTERSECTIONS = [
  { x: -240, z: -180, size: 17 },
  { x: -120, z: -180, size: 19 },
  { x: 12, z: -180, size: 17 },
  { x: -240, z: -80, size: 19 },
  { x: -120, z: -80, size: 20 },
  { x: 12, z: -80, size: 19 },
  { x: -240, z: 20, size: 17 },
  { x: -120, z: 20, size: 19 },
  { x: 12, z: 20, size: 17 },
  { x: -240, z: 195, size: 18 },
  { x: -120, z: 195, size: 19 },
  { x: 175, z: -80, size: 20 },
  { x: 175, z: 60, size: 19 },
  { x: 175, z: 195, size: 20 },
  { x: 285, z: -80, size: 18 },
  { x: 285, z: 60, size: 17 },
  { x: 285, z: 195, size: 18 },
];

// Iconic SOUTOK Landmarks & Interactive Points
export const LANDMARKS = [
  { id: 'nadrazi', name: 'Nádraží Praha-Radotín', district: 'RADOTÍN • NÁDRAŽÍ', x: -145, z: -135, icon: '🚉', color: '#2ee6d6' },
  { id: 'namesti', name: 'Náměstí Osvoboditelů', district: 'RADOTÍN • CENTRUM', x: -55, z: -32, icon: '⛲', color: '#ffae42' },
  { id: 'lakovna', name: 'Lakovna & Auto-Dílna', district: 'RADOTÍN • LAKOVNA', x: -182, z: -35, icon: '🎨', color: '#ff4b8b', isPayNSpray: true },
  { id: 'zbrane', name: 'Zbraně u Alberta', district: 'RADOTÍN • OBCHOD', x: -55, z: -215, icon: '🔫', color: '#ff4757', isWeaponShop: true },
  { id: 'sidliste', name: 'Sídliště Radotín', district: 'RADOTÍN • SÍDLIŠTĚ', x: -280, z: -135, icon: '🏢', color: '#a29bfe' },
  { id: 'biotop', name: 'Biotop Radotín', district: 'BIOTOP RADOTÍN', x: -55, z: 205, icon: '🏊', color: '#2ee6d6' },
  { id: 'klapice', name: 'Les Klapice & Starý Lom', district: 'LES KLAPICE', x: -215, z: 255, icon: '🐗', color: '#7bed9f' },
  { id: 'marina', name: 'Marina Soutok (Renda)', district: 'SOUTOK • MARINA', x: 150, z: 60, icon: '⚓', color: '#ff6ba3' },
  { id: 'zamek', name: 'Zámek Zbraslav', district: 'ZBRASLAV • ZÁMEK', x: 235, z: 140, icon: '🏰', color: '#ffd166' },
  { id: 'lahovice', name: 'Lahovický most', district: 'SOUTOK • LAHOVICKÝ MOST', x: 95, z: -80, icon: '🌉', color: '#ffa94d' },
];

// Stunt Ramps — visual wedge & getSurfaceHeight now use exact matching inverse rotation!
export const STUNT_RAMPS = [
  { id: 'stunt1', name: 'Skok přes Lahovice', x: 30, z: -56, rotY: Math.PI / 2, length: 14, width: 7, height: 3.4 },
  { id: 'stunt2', name: 'Berounka Air', x: -84, z: 54, rotY: 0, length: 13, width: 7, height: 3.3 },
  { id: 'stunt3', name: 'Marina Boost', x: 158, z: -20, rotY: Math.PI, length: 14, width: 7, height: 3.2 },
  { id: 'stunt4', name: 'Klapice Quarry Launch', x: -165, z: 230, rotY: -Math.PI / 4, length: 13, width: 7, height: 3.6 },
];

// 10 Hidden Packages scattered across Soutok
export const HIDDEN_PACKAGES = [
  { id: 'pkg1', x: -145, z: -158, hint: 'Za nádražím Radotín' },
  { id: 'pkg2', x: -55, z: -32, hint: 'U kašny na Náměstí Osvoboditelů' },
  { id: 'pkg3', x: -295, z: -135, hint: 'Mezi paneláky Sídliště Radotín' },
  { id: 'pkg4', x: -18, z: 45, hint: 'Na břehu Soutoku (Radotín)' },
  { id: 'pkg5', x: -55, z: 242, hint: 'U mola Biotopu Radotín' },
  { id: 'pkg6', x: -268, z: 278, hint: 'V lomu Lesa Klapice' },
  { id: 'pkg7', x: 142, z: 60, hint: 'Na molu Mariny Soutok' },
  { id: 'pkg8', x: 235, z: 105, hint: 'Zámecký park Zbraslav' },
  { id: 'pkg9', x: 255, z: -160, hint: 'Severní bulvár Zbraslav' },
  { id: 'pkg10', x: 95, z: -80, hint: 'Střed Lahovického mostu' },
];

// Right-hand Czech traffic circuit across BOTH bridges & districts
export const TRAFFIC_LOOP = [
  { x: -120, z: -180 },
  { x: 12, z: -180 },
  { x: 12, z: -80 },
  { x: 175, z: -80 },
  { x: 175, z: 195 },
  { x: -120, z: 195 },
  { x: -120, z: -80 },
];

/** Exact terrain / bridge / ramp surface height at world (x, z) */
export function getSurfaceHeight(x, z) {
  for (const b of BRIDGES) {
    if (b.axis === 'x') {
      if (Math.abs(z - b.zCenter) <= b.width * 0.54 && x >= b.xMin - b.rampLen && x <= b.xMax + b.rampLen) {
        if (x >= b.xMin && x <= b.xMax) return b.deckY;
        const t =
          x < b.xMin
            ? Math.max(0, (x - (b.xMin - b.rampLen)) / b.rampLen)
            : Math.max(0, (b.xMax + b.rampLen - x) / b.rampLen);
        return b.deckY * (t * t * (3 - 2 * t));
      }
    } else {
      if (Math.abs(x - b.xCenter) <= b.width * 0.54 && z >= b.zMin - b.rampLen && z <= b.zMax + b.rampLen) {
        if (z >= b.zMin && z <= b.zMax) return b.deckY;
        const t =
          z < b.zMin
            ? Math.max(0, (z - (b.zMin - b.rampLen)) / b.rampLen)
            : Math.max(0, (b.zMax + b.rampLen - z) / b.rampLen);
        return b.deckY * (t * t * (3 - 2 * t));
      }
    }
  }

  // Exact Three.js Y-rotation inverse transform (world -> local)
  // For group.rotation.y = rotY: wx = lx*cos + lz*sin, wz = -lx*sin + lz*cos
  // Inverse: lx = dx*cos - dz*sin, lz = dx*sin + dz*cos
  for (const r of STUNT_RAMPS) {
    const dx = x - r.x;
    const dz = z - r.z;
    const c = Math.cos(r.rotY);
    const s = Math.sin(r.rotY);
    const lx = dx * c - dz * s;
    const lz = dx * s + dz * c;
    if (Math.abs(lx) <= r.width * 0.5 && Math.abs(lz) <= r.length * 0.5) {
      const t = (lz + r.length * 0.5) / r.length;
      return t * r.height;
    }
  }

  if (isInWater(x, z)) {
    return RIVERS.waterY;
  }

  if (x < -160 && z > 155) {
    const dx = Math.min(1, (-160 - x) / 140);
    const dz = Math.min(1, (z - 155) / 140);
    return Math.sin(dx * Math.PI * 0.5) * Math.sin(dz * Math.PI * 0.5) * 4.5;
  }

  return 0;
}

export function isOnBridge(x, z) {
  for (const b of BRIDGES) {
    if (b.axis === 'x') {
      if (Math.abs(z - b.zCenter) <= b.width * 0.56 && x >= b.xMin - b.rampLen && x <= b.xMax + b.rampLen) return true;
    } else {
      if (Math.abs(x - b.xCenter) <= b.width * 0.56 && z >= b.zMin - b.rampLen && z <= b.zMax + b.rampLen) return true;
    }
  }
  return false;
}

export function isInWater(x, z) {
  if (isOnBridge(x, z)) return false;
  if (x > RIVERS.vltava.xMin && x < RIVERS.vltava.xMax) return true;
  if (x <= RIVERS.vltava.xMin + 8 && z > RIVERS.berounka.zMin && z < RIVERS.berounka.zMax) return true;
  const bx = (x - RIVERS.biotop.x) / RIVERS.biotop.radiusX;
  const bz = (z - RIVERS.biotop.z) / RIVERS.biotop.radiusZ;
  if (bx * bx + bz * bz < 0.85) return true;
  return false;
}

/** True strictly inside navigable river water for speedboats (ignores bridges overhead!) */
export function isNavigableRiver(x, z, margin = 3.2) {
  const inVltava =
    x > RIVERS.vltava.xMin + margin &&
    x < RIVERS.vltava.xMax - margin &&
    z > -320 &&
    z < 320;
  const inBerounka =
    x <= RIVERS.vltava.xMin + 12 &&
    x > -320 &&
    z > RIVERS.berounka.zMin + margin &&
    z < RIVERS.berounka.zMax - margin;
  return inVltava || inBerounka;
}

export function getDistrictName(x, z) {
  if (isOnBridge(x, z)) {
    if (Math.abs(z + 80) < 26) return 'SOUTOK • LAHOVICKÝ MOST';
    if (Math.abs(z - 195) < 26) return 'SOUTOK • ZBRASLAVSKÝ MOST';
    return 'RADOTÍN • MOST PŘES BEROUNKU';
  }
  if (x > 125) {
    if (z > 90) return 'ZBRASLAV • ZÁMEK';
    if (z > 15) return 'SOUTOK • MARINA';
    return 'ZBRASLAV • BULVÁR';
  }
  if (z > 120) {
    if (x > -120) return 'BIOTOP RADOTÍN';
    return 'LES KLAPICE & LOM';
  }
  if (x < -215) return 'SÍDLIŠTĚ RADOTÍN';
  if (z < -105 && x < -100) return 'NÁDRAŽÍ RADOTÍN';
  if (x > -100 && z > -75) return 'NÁMĚSTÍ OSVOBODITELŮ';
  return 'RADOTÍN • CENTRUM';
}
