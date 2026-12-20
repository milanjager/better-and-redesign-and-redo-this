/**
 * WorldConfig — Canonical coordinate definitions for SOUTOK VI: Praha Confluence.
 * Everything (3D world builder, road traffic graph, GPS radar, district banners, missions, bridges,
 * water height, stunt jumps, and hidden packages) shares this single source of truth.
 */

export const WORLD_BOUNDS = 360; // Playable map half-extent (-360..+360)

// Rivers: Vltava runs N-S around x=95 (width 64), Berounka runs W-E around z=95 for x<=95 (width 52)
export const RIVERS = {
  vltava: { xMin: 63, xMax: 127, zMin: -420, zMax: 420 },
  berounka: { xMin: -420, xMax: 95, zMin: 69, zMax: 121 },
  biotop: { x: -55, z: 205, radiusX: 34, radiusZ: 22 },
  waterY: -1.15,
};

// Bridges that span rivers safely with smooth approach ramps
export const BRIDGES = [
  {
    id: 'lahovicky',
    name: 'Lahovický most',
    axis: 'x', // spans along X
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
    axis: 'z', // spans along Z
    zMin: 50,
    zMax: 140,
    xCenter: -120,
    width: 16,
    deckY: 2.8,
    rampLen: 22,
  },
];

// Major arterial roads (width 15m)
export const ROADS = [
  // Radotín West-East boulevards
  { x1: -320, z1: -180, x2: 44, z2: -180, width: 14, type: 'dashed' },
  { x1: -320, z1: -80, x2: 320, z2: -80, width: 16, type: 'double' }, // Main highway across Lahovický most!
  { x1: -320, z1: 20, x2: 44, z2: 20, width: 14, type: 'dashed' },
  // Radotín North-South streets
  { x1: -240, z1: -280, x2: -240, z2: 44, width: 14, type: 'dashed' },
  { x1: -120, z1: -280, x2: -120, z2: 310, width: 16, type: 'double' }, // Main Radotín-Klapice axis across Berounka!
  { x1: 12, z1: -280, x2: 12, z2: 44, width: 14, type: 'dashed' },
  // South-West (Biotop & Klapice)
  { x1: -280, z1: 195, x2: 320, z2: 195, width: 15, type: 'double' }, // Connects Klapice -> Biotop -> Zbraslavský most -> Zbraslav!
  { x1: -240, z1: 145, x2: -240, z2: 310, width: 12, type: 'dashed' },
  // East Bank (Zbraslav & Marina Boulevard)
  { x1: 175, z1: -280, x2: 175, z2: 310, width: 16, type: 'double' }, // Zbraslav Riverside Boulevard
  { x1: 285, z1: -240, x2: 285, z2: 280, width: 14, type: 'dashed' },
  { x1: 146, z1: 60, x2: 310, z2: 60, width: 14, type: 'dashed' }, // Marina connector
];

// Iconic SOUTOK Landmarks & Interactive Points of Interest
export const LANDMARKS = [
  { id: 'nadrazi', name: 'Nádraží Praha-Radotín', district: 'RADOTÍN — NÁDRAŽÍ', x: -145, z: -135, icon: '🚉', color: '#38f6ff' },
  { id: 'namesti', name: 'Náměstí Osvoboditelů', district: 'RADOTÍN — CENTRUM', x: -55, z: -32, icon: '⛲', color: '#ffae42' },
  { id: 'lakovna', name: 'Lakovna & Auto-Dílna', district: 'RADOTÍN — LAKOVNA', x: -182, z: -35, icon: '🎨', color: '#ff4fd8', isPayNSpray: true },
  { id: 'zbrane', name: 'Zbraně u Alberta', district: 'RADOTÍN — OBCHOD', x: -55, z: -215, icon: '🔫', color: '#ff4d6d', isWeaponShop: true },
  { id: 'sidliste', name: 'Sídliště Radotín', district: 'RADOTÍN — SÍDLIŠTĚ', x: -280, z: -135, icon: '🏢', color: '#8f7aff' },
  { id: 'biotop', name: 'Biotop Radotín', district: 'BIOTOP RADOTÍN', x: -55, z: 205, icon: '🏊', color: '#2bf0d0' },
  { id: 'klapice', name: 'Les Klapice & Starý Lom', district: 'LES KLAPICE', x: -215, z: 255, icon: '🐗', color: '#6ee05a' },
  { id: 'marina', name: 'Marina Soutok (Renda)', district: 'SOUTOK — MARINA', x: 150, z: 60, icon: '⚓', color: '#ff70c8' },
  { id: 'zamek', name: 'Zámek Zbraslav', district: 'ZBRASLAV — ZÁMEK', x: 235, z: 140, icon: '🏰', color: '#ffd166' },
  { id: 'lahovice', name: 'Lahovický most', district: 'SOUTOK — LAHOVICKÝ MOST', x: 95, z: -80, icon: '🌉', color: '#ffa94d' },
];

// Stunt Ramps for GTA-style airtime bonuses!
export const STUNT_RAMPS = [
  { id: 'stunt1', name: 'Skok přes Lahovice', x: 32, z: -56, rotY: Math.PI / 2, length: 14, width: 7, height: 3.4 },
  { id: 'stunt2', name: 'Berounka Air', x: -84, z: 54, rotY: 0, length: 13, width: 7, height: 3.3 },
  { id: 'stunt3', name: 'Marina Boost', x: 158, z: -20, rotY: Math.PI, length: 14, width: 7, height: 3.2 },
  { id: 'stunt4', name: 'Klapice Quarry Launch', x: -165, z: 230, rotY: -Math.PI / 4, length: 13, width: 7, height: 3.6 },
];

// 10 Hidden Packages scattered across iconic Soutok spots
export const HIDDEN_PACKAGES = [
  { id: 'pkg1', x: -145, z: -158, hint: 'Za nádražím Radotín' },
  { id: 'pkg2', x: -55, z: -32, hint: 'U kašny na Náměstí Osvoboditelů' },
  { id: 'pkg3', x: -295, z: -135, hint: 'Mezi paneláky Sídliště Radotín' },
  { id: 'pkg4', x: -18, z: 45, hint: 'Na břehu Soutoku (Radotín)' },
  { id: 'pkg5', x: -55, z: 242, hint: 'U mola Biotopu Radotín' },
  { id: 'pkg6', x: -268, z: 278, hint: 'V lomu Lesa Klapice' },
  { id: 'pkg7', x: 142, z: 60, hint: 'Na dřevěném molu Mariny Soutok' },
  { id: 'pkg8', x: 235, z: 105, hint: 'Zámecký park Zbraslav' },
  { id: 'pkg9', x: 255, z: -160, hint: 'Severní bulvár Zbraslav' },
  { id: 'pkg10', x: 95, z: -80, hint: 'Střed Lahovického mostu' },
];

// Ambient Traffic Loop Waypoints (closed rectangular circuit across BOTH bridges & districts!)
export const TRAFFIC_LOOP = [
  { x: -120, z: -180 },
  { x: 12, z: -180 },
  { x: 12, z: -80 },
  { x: 175, z: -80 },
  { x: 175, z: 195 },
  { x: -120, z: 195 },
  { x: -120, z: -80 },
];

/** Compute ground/bridge surface elevation at world (x, z) */
export function getSurfaceHeight(x, z) {
  // Check bridges first (bridges override river depth!)
  for (const b of BRIDGES) {
    if (b.axis === 'x') {
      if (Math.abs(z - b.zCenter) <= b.width * 0.52 && x >= b.xMin - b.rampLen && x <= b.xMax + b.rampLen) {
        if (x >= b.xMin && x <= b.xMax) return b.deckY;
        if (x < b.xMin) {
          const t = Math.max(0, (x - (b.xMin - b.rampLen)) / b.rampLen);
          return b.deckY * (t * t * (3 - 2 * t));
        } else {
          const t = Math.max(0, (b.xMax + b.rampLen - x) / b.rampLen);
          return b.deckY * (t * t * (3 - 2 * t));
        }
      }
    } else {
      if (Math.abs(x - b.xCenter) <= b.width * 0.52 && z >= b.zMin - b.rampLen && z <= b.zMax + b.rampLen) {
        if (z >= b.zMin && z <= b.zMax) return b.deckY;
        if (z < b.zMin) {
          const t = Math.max(0, (z - (b.zMin - b.rampLen)) / b.rampLen);
          return b.deckY * (t * t * (3 - 2 * t));
        } else {
          const t = Math.max(0, (b.zMax + b.rampLen - z) / b.rampLen);
          return b.deckY * (t * t * (3 - 2 * t));
        }
      }
    }
  }

  // Check stunt ramps!
  for (const r of STUNT_RAMPS) {
    const dx = x - r.x;
    const dz = z - r.z;
    const c = Math.cos(-r.rotY);
    const s = Math.sin(-r.rotY);
    const lx = dx * c - dz * s;
    const lz = dx * s + dz * c;
    if (Math.abs(lx) <= r.width * 0.5 && Math.abs(lz) <= r.length * 0.5) {
      const t = (lz + r.length * 0.5) / r.length; // 0 at ramp start, 1 at high lip
      return t * r.height;
    }
  }

  // Rivers & Biotop water depth
  if (isInWater(x, z)) {
    return RIVERS.waterY;
  }

  // Gentle Klapice hill elevation in far SW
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
      if (Math.abs(z - b.zCenter) <= b.width * 0.54 && x >= b.xMin - b.rampLen && x <= b.xMax + b.rampLen) return true;
    } else {
      if (Math.abs(x - b.xCenter) <= b.width * 0.54 && z >= b.zMin - b.rampLen && z <= b.zMax + b.rampLen) return true;
    }
  }
  return false;
}

export function isInWater(x, z) {
  if (isOnBridge(x, z)) return false;
  // Vltava channel
  if (x > RIVERS.vltava.xMin && x < RIVERS.vltava.xMax) return true;
  // Berounka channel
  if (x <= RIVERS.vltava.xMin + 8 && z > RIVERS.berounka.zMin && z < RIVERS.berounka.zMax) return true;
  // Biotop swimming lagoon
  const bx = (x - RIVERS.biotop.x) / RIVERS.biotop.radiusX;
  const bz = (z - RIVERS.biotop.z) / RIVERS.biotop.radiusZ;
  if (bx * bx + bz * bz < 0.85) return true;
  return false;
}

export function getDistrictName(x, z) {
  if (isOnBridge(x, z)) {
    if (Math.abs(z + 80) < 25) return 'SOUTOK — LAHOVICKÝ MOST';
    if (Math.abs(z - 195) < 25) return 'SOUTOK — ZBRASLAVSKÝ MOST';
    return 'RADOTÍN — MOST PŘES BEROUNKU';
  }
  if (x > 125) {
    if (z > 90) return 'ZBRASLAV — ZÁMEK & NÁMĚSTÍ';
    if (z > 15) return 'SOUTOK — MARINA PŘÍSTAV';
    return 'ZBRASLAV — RIVERSIDE BULVÁR';
  }
  if (z > 120) {
    if (x > -120) return 'BIOTOP RADOTÍN';
    return 'LES KLAPICE & STARÝ LOM';
  }
  if (x < -215) return 'SÍDLIŠTĚ RADOTÍN';
  if (z < -105 && x < -100) return 'NÁDRAŽÍ PRAHA-RADOTÍN';
  if (x > -100 && z > -75) return 'NÁMĚSTÍ OSVOBODITELŮ';
  return 'RADOTÍN — CENTRUM';
}
