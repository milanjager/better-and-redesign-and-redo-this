import * as THREE from 'three';
import { LANDMARKS, HIDDEN_PACKAGES, getSurfaceHeight } from '../world/WorldConfig.js';

/**
 * Mission Catalog — Signature SOUTOK VI Prague Confluence Missions!
 */
export const MISSIONS = [
  {
    id: 'zasilka',
    title: 'Zásilka pro Rendu',
    giver: 'Renda (Marina Soutok)',
    reward: 5000,
    icon: '📦',
    desc: 'Vyzvedni zakopaný balík ve Starém lomu v Klapicích, setřes Policii ČR a doruč ho Rendovi do Mariny Soutok.',
  },
  {
    id: 'race',
    title: 'Soutok Midnight Run',
    giver: 'Radotín Street Club',
    reward: 4500,
    icon: '🏁',
    desc: 'Pouliční závod na 8 neonových checkpointů přes Lahovický a Zbraslavský most pod 95 sekund!',
  },
  {
    id: 'taxi',
    title: 'Noční taxík Radotín',
    giver: 'Dispečink Praha 16',
    reward: 3200,
    icon: '🚕',
    desc: 'Odvez 3 zákazníky napříč Radotínem, Biotopem a Zbraslaví dřív, než vyprší čas.',
  },
  {
    id: 'boars',
    title: 'Divočáci u Biotopu',
    giver: 'Správa Biotopu Radotín',
    reward: 3600,
    icon: '🐗',
    desc: 'Zlikviduj 4 agresivní divoká prasata, která vtrhla k Biotopu Radotín! Použij CZ-75 nebo Scorpion EVO.',
  },
];

const RACE_CHECKPOINTS = [
  { x: -120, z: -80 },
  { x: 20, z: -80 },
  { x: 175, z: -80 },
  { x: 175, z: 60 },
  { x: 175, z: 195 },
  { x: 25, z: 195 },
  { x: -120, z: 195 },
  { x: -120, z: -135 },
];

const TAXI_STOPS = [
  { name: 'Náměstí Osvoboditelů', x: -55, z: -60 },
  { name: 'Marina Soutok', x: 158, z: 60 },
  { name: 'Biotop Radotín', x: -55, z: 185 },
  { name: 'Zámek Zbraslav', x: 210, z: 185 },
  { name: 'Nádraží Praha-Radotín', x: -135, z: -135 },
  { name: 'Sídliště Radotín', x: -240, z: -135 },
];

/**
 * MissionSystem — Manages active story/side missions, glowing 3D beacons & race rings,
 * 10 collectible Hidden Packages, Lakovna (Pay'n'Spray), and Zbraně u Alberta shop triggers.
 */
export class MissionSystem {
  constructor(scene, player, vehicleSystem, weaponSystem, aiSystem, audio, callbacks) {
    this.scene = scene;
    this.player = player;
    this.vehicleSystem = vehicleSystem;
    this.weaponSystem = weaponSystem;
    this.aiSystem = aiSystem;
    this.audio = audio;
    this.cb = callbacks || {};

    this.activeMission = null; // { id, stage, timer, targetPos, objectiveText, extra }
    this.completedIds = new Set();
    this.foundPackages = new Set();
    this.customWaypoint = null;

    this._lakovnaCooldown = 0;
    this._shopCooldown = 0;

    this._createTargetBeacon();
    this._createHiddenPackages();

    // Listen to boar kills for the Biotop Boar mission
    this.aiSystem.onBoarKilled = (boar) => {
      if (this.activeMission && this.activeMission.id === 'boars' && boar.isMissionBoar) {
        this.activeMission.killed++;
        if (this.activeMission.killed >= this.activeMission.total) {
          this._completeMission();
        } else {
          this.activeMission.objectiveText = `Zneškodni divočáky u Biotopu (${this.activeMission.killed}/${this.activeMission.total})`;
          this.cb.toast?.(`🐗 Divočák zneškodněn! (${this.activeMission.killed}/${this.activeMission.total})`);
        }
      } else {
        this.player.cash += 250;
        this.audio.playCashChime();
        this.cb.toast?.('🐗 Lov divočáka: +250 Kč');
      }
    };
  }

  _createTargetBeacon() {
    this.beacon = new THREE.Group();
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(2.6, 3.6, 32),
      new THREE.MeshBasicMaterial({ color: 0xffd166, side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.25;

    const pillar = new THREE.Mesh(
      new THREE.CylinderGeometry(1.5, 2.8, 70, 20, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0xffd166,
        transparent: true,
        opacity: 0.2,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    pillar.position.y = 35;

    this.beaconRing = ring;
    this.beaconPillar = pillar;
    this.beacon.add(ring, pillar);
    this.beacon.visible = false;
    this.scene.add(this.beacon);
  }

  _createHiddenPackages() {
    this.packageMeshes = [];
    const geo = new THREE.OctahedronGeometry(0.75, 0);
    const mat = new THREE.MeshStandardMaterial({
      color: 0x35e6ff,
      emissive: 0x35e6ff,
      emissiveIntensity: 1.8,
      metalness: 0.5,
      roughness: 0.2,
    });
    for (const pkg of HIDDEN_PACKAGES) {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(pkg.x, Math.max(0, getSurfaceHeight(pkg.x, pkg.z)) + 1.1, pkg.z);
      this.scene.add(m);
      this.packageMeshes.push({ pkg, mesh: m });
    }
  }

  setWaypoint(x, z, label = 'GPS Cíl') {
    this.customWaypoint = { x, z, label };
    if (!this.activeMission) {
      this._showBeacon(x, z, 0x35e6ff);
    }
    this.cb.toast?.(`📍 GPS nastaveno: ${label}`);
  }

  getActiveGPS() {
    if (this.activeMission && this.activeMission.targetPos) {
      return { ...this.activeMission.targetPos, color: this.activeMission.color || '#ffd166' };
    }
    if (this.customWaypoint) {
      return { x: this.customWaypoint.x, z: this.customWaypoint.z, color: '#35e6ff' };
    }
    return null;
  }

  startMission(id) {
    const def = MISSIONS.find((m) => m.id === id);
    if (!def) return;
    this.audio.playUIClick();

    if (id === 'zasilka') {
      const pickup = { x: -245, z: 268 };
      this.activeMission = {
        id,
        def,
        stage: 0,
        timer: 140,
        targetPos: pickup,
        color: '#ffae42',
        objectiveText: 'Vyzvedni zakopanou zásilku ve Starém lomu (Les Klapice)',
      };
      this._showBeacon(pickup.x, pickup.z, 0xffae42);
      this.cb.toast?.('📦 SMS od Rendy: „Balík je ve Starém lomu. Neotvírej ho a bacha na poldy!“');
    } else if (id === 'race') {
      if (!this.player.vehicle) {
        // Spawn a fresh Vltava GT right next to player if on foot!
        const p = this.player.position;
        const car = this.vehicleSystem.spawnVehicle('vltava_gt', p.x + 3.5, p.z, 0, { color: 0xff2e88 });
        this.player.enterVehicle(car);
      }
      this.activeMission = {
        id,
        def,
        stage: 0,
        timer: 95,
        targetPos: RACE_CHECKPOINTS[0],
        color: '#ff4fd8',
        objectiveText: `Checkpoint 1 / ${RACE_CHECKPOINTS.length} — Soutok Midnight Run`,
      };
      this._showBeacon(RACE_CHECKPOINTS[0].x, RACE_CHECKPOINTS[0].z, 0xff4fd8);
      this.cb.toast?.('🏁 SOUTOK MIDNIGHT RUN START! Proleť všemi checkpointy!');
    } else if (id === 'taxi') {
      const first = TAXI_STOPS[0];
      this.activeMission = {
        id,
        def,
        stage: 0, // 0, 1, 2 fares
        hasPassenger: false,
        timer: 55,
        targetPos: first,
        color: '#facc15',
        objectiveText: `Vyzvedni zákazníka: ${first.name} (1/3)`,
      };
      this._showBeacon(first.x, first.z, 0xfacc15);
      this.cb.toast?.('🚕 Taxi směna zahájena! Dojeď pro zákazníka.');
    } else if (id === 'boars') {
      // Spawn 4 aggressive mission boars right near Biotop Radotín!
      const coords = [
        [-75, 192],
        [-35, 190],
        [-62, 232],
        [-38, 226],
      ];
      for (const [bx, bz] of coords) {
        const boar = this.aiSystem.spawnBoar(bx, bz, false, true);
        boar.isMissionBoar = true;
      }
      this.activeMission = {
        id,
        def,
        killed: 0,
        total: coords.length,
        timer: 120,
        targetPos: { x: -55, z: 205 },
        color: '#6ee05a',
        objectiveText: `Zneškodni divočáky u Biotopu (0/${coords.length})`,
      };
      this._showBeacon(-55, 205, 0x6ee05a);
      this.cb.toast?.('🐗 POPLACH: Divočáci u Biotopu Radotín! Vyčisti oblast!');
    }
  }

  cancelMission(reason = 'Mise zrušena') {
    if (!this.activeMission) return;
    this.activeMission = null;
    this.beacon.visible = false;
    this.cb.toast?.(`✖ ${reason}`);
  }

  _showBeacon(x, z, hexColor) {
    const y = Math.max(0, getSurfaceHeight(x, z));
    this.beacon.position.set(x, y, z);
    this.beaconRing.material.color.setHex(hexColor);
    this.beaconPillar.material.color.setHex(hexColor);
    this.beacon.visible = true;
  }

  _completeMission() {
    const m = this.activeMission;
    if (!m) return;
    this.player.cash += m.def.reward;
    this.completedIds.add(m.id);
    this.activeMission = null;
    this.beacon.visible = false;
    this.audio.playMissionPassed();
    this.cb.onMissionPassed?.(m.def.title, m.def.reward);
  }

  handleStuntJump(distance, airTime) {
    const bonus = Math.min(2500, Math.round(distance * 35));
    this.player.cash += bonus;
    this.audio.playCashChime();
    this.cb.toast?.(`🚀 STUNT SKOK! ${distance} m (${airTime.toFixed(1)}s) • +${bonus.toLocaleString('cs-CZ')} Kč`);
  }

  buyWeaponShopItem(itemId) {
    if (itemId === 'armor') {
      if (this.player.cash < 800) return this.cb.toast?.('Nedostatek peněz (800 Kč)');
      this.player.cash -= 800;
      this.player.armor = 100;
      this.player.hp = 100;
      this.audio.playCashChime();
      this.cb.toast?.('🛡 Neprůstřelná vesta + lékárnička doplněny!');
      return;
    }
    if (itemId === 'ammo') {
      if (this.player.cash < 500) return this.cb.toast?.('Nedostatek peněz (500 Kč)');
      this.player.cash -= 500;
      this.weaponSystem.refillAllAmmo();
      this.audio.playCashChime();
      this.cb.toast?.('🔫 Munice všech zbraní doplněna!');
      return;
    }
    const w = this.weaponSystem.arsenal.find((x) => x.id === itemId);
    if (!w) return;
    if (w.unlocked) {
      this.weaponSystem.refillAllAmmo();
      this.cb.toast?.(`🔫 ${w.name} již vlastníš — munice doplněna.`);
      return;
    }
    if (this.player.cash < w.price) return this.cb.toast?.(`Nedostatek peněz (${w.price} Kč)`);
    this.player.cash -= w.price;
    this.weaponSystem.unlockAndRefill(itemId);
    this.weaponSystem.select(this.weaponSystem.arsenal.indexOf(w));
    this.audio.playCashChime();
    this.cb.toast?.(`🔥 Zakoupeno: ${w.name}!`);
  }

  update(dt, elapsed) {
    const pPos = this.player.position;
    this._lakovnaCooldown = Math.max(0, this._lakovnaCooldown - dt);
    this._shopCooldown = Math.max(0, this._shopCooldown - dt);

    // Animate beacon ring
    if (this.beacon.visible) {
      this.beaconRing.scale.setScalar(0.92 + Math.sin(elapsed * 4.5) * 0.1);
    }

    // 1. Check Hidden Packages
    for (const item of this.packageMeshes) {
      if (this.foundPackages.has(item.pkg.id)) {
        item.mesh.visible = false;
        continue;
      }
      item.mesh.rotation.y = elapsed * 2.2;
      item.mesh.position.y = Math.max(0, getSurfaceHeight(item.pkg.x, item.pkg.z)) + 1.15 + Math.sin(elapsed * 3) * 0.25;
      if (pPos.distanceTo(item.mesh.position) < 3.4) {
        this.foundPackages.add(item.pkg.id);
        item.mesh.visible = false;
        this.player.cash += 1000;
        this.audio.playCashChime();
        this.cb.toast?.(
          `💎 Skrytý balíček ${this.foundPackages.size}/${HIDDEN_PACKAGES.length}! (${item.pkg.hint}) +1 000 Kč`
        );
      }
    }

    // 2. Check Lakovna (Pay'n'Spray Garage) trigger!
    const lakovna = LANDMARKS.find((l) => l.isPayNSpray);
    if (lakovna && this.player.vehicle && this._lakovnaCooldown <= 0) {
      const dist = Math.hypot(pPos.x - lakovna.x, pPos.z - lakovna.z);
      if (dist < 6.8) {
        this._lakovnaCooldown = 6;
        const cost = 400;
        if (this.player.cash >= cost || this.aiSystem.wantedLevel > 0) {
          this.player.cash = Math.max(0, this.player.cash - cost);
          this.vehicleSystem.resprayVehicle(this.player.vehicle);
          this.aiSystem.clearWanted();
          this.audio.playCashChime();
          this.cb.toast?.('🎨 LAKOVNA: Nový lak, auto opraveno & hledanost ★ smazána!');
        }
      }
    }

    // 3. Check Zbraně u Alberta proximity trigger
    const shop = LANDMARKS.find((l) => l.isWeaponShop);
    if (shop && !this.player.vehicle && this._shopCooldown <= 0) {
      const dist = Math.hypot(pPos.x - shop.x, pPos.z - shop.z);
      if (dist < 4.5) {
        this._shopCooldown = 8;
        this.cb.onOpenWeaponShop?.();
      }
    }

    // 4. Clear custom waypoint on arrival
    if (this.customWaypoint && !this.activeMission) {
      if (Math.hypot(pPos.x - this.customWaypoint.x, pPos.z - this.customWaypoint.z) < 8) {
        this.cb.toast?.(`📍 Dosažen cíl: ${this.customWaypoint.label}`);
        this.customWaypoint = null;
        this.beacon.visible = false;
      }
    }

    // 5. Step Active Mission
    const m = this.activeMission;
    if (!m) return;

    if (m.timer !== undefined) {
      m.timer -= dt;
      if (m.timer <= 0) {
        this.cancelMission('Čas vypršel! Mise nesplněna.');
        return;
      }
    }

    const dTarget = Math.hypot(pPos.x - m.targetPos.x, pPos.z - m.targetPos.z);

    if (m.id === 'zasilka') {
      if (m.stage === 0 && dTarget < 7.5) {
        m.stage = 1;
        const marina = { x: 150, z: 60 };
        m.targetPos = marina;
        m.objectiveText = 'Doruč zásilku Rendovi do Mariny Soutok (bacha na Policii ČR!)';
        this._showBeacon(marina.x, marina.z, 0xff4fd8);
        this.aiSystem.addWanted(2, 'Policie zachytila signál zásilky!');
        this.audio.playCashChime();
        this.cb.toast?.('🚨 Balík naložen! Policie ČR jde po tobě — val do Mariny Soutok!');
      } else if (m.stage === 1 && dTarget < 8.5) {
        this.aiSystem.clearWanted();
        this._completeMission();
      }
    } else if (m.id === 'race') {
      if (dTarget < 11) {
        this.audio.playCashChime();
        m.stage++;
        if (m.stage >= RACE_CHECKPOINTS.length) {
          this._completeMission();
        } else {
          m.targetPos = RACE_CHECKPOINTS[m.stage];
          m.objectiveText = `Checkpoint ${m.stage + 1} / ${RACE_CHECKPOINTS.length} — Soutok Midnight Run`;
          this._showBeacon(m.targetPos.x, m.targetPos.z, 0xff4fd8);
        }
      }
    } else if (m.id === 'taxi') {
      if (dTarget < 9 && this.player.vehicle) {
        this.audio.playCashChime();
        if (!m.hasPassenger) {
          m.hasPassenger = true;
          const dest = TAXI_STOPS[(m.stage * 2 + 1) % TAXI_STOPS.length];
          m.targetPos = dest;
          m.timer = 55;
          m.objectiveText = `Odvez zákazníka: ${dest.name} (${m.stage + 1}/3)`;
          this._showBeacon(dest.x, dest.z, 0x35e6ff);
          this.cb.toast?.(`🚕 Zákazník nastoupil! Cíl: ${dest.name}`);
        } else {
          m.hasPassenger = false;
          m.stage++;
          this.player.cash += 750;
          if (m.stage >= 3) {
            this._completeMission();
          } else {
            const nextPick = TAXI_STOPS[(m.stage * 2) % TAXI_STOPS.length];
            m.targetPos = nextPick;
            m.timer = 55;
            m.objectiveText = `Vyzvedni zákazníka: ${nextPick.name} (${m.stage + 1}/3)`;
            this._showBeacon(nextPick.x, nextPick.z, 0xfacc15);
            this.cb.toast?.(`💵 Jízdné +750 Kč! Další zákazník: ${nextPick.name}`);
          }
        }
      }
    }
  }
}
