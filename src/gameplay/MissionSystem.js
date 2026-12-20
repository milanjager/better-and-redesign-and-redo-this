import * as THREE from 'three';
import { LANDMARKS, HIDDEN_PACKAGES, getSurfaceHeight, RIVERS } from '../world/WorldConfig.js';

export const MISSIONS = [
  {
    id: 'zasilka',
    title: 'Zásilka pro Rendu',
    giver: 'Renda (Marina Soutok)',
    reward: 5000,
    icon: '📦',
    desc: 'Vyzvedni zakopaný balík ve Starém lomu v Klapicích, setřes Policii ČR a doruč ho Rendovi do Mariny.',
  },
  {
    id: 'race',
    title: 'Soutok Midnight Run',
    giver: 'Radotín Street Club',
    reward: 4500,
    icon: '🏁',
    desc: 'Noční street závod na 8 neonových bran přes Lahovický a Zbraslavský most pod 95 sekund!',
  },
  {
    id: 'boat_run',
    title: 'Vltavská pašeračka',
    giver: 'Přístavní dispečink',
    reward: 5500,
    icon: '🚤',
    desc: 'Nasedni do rychlého člunu Vltava Arrow u Mariny a proletí 6 vodních bójí po Vltavě a Berounce!',
  },
  {
    id: 'taxi',
    title: 'Noční taxík Radotín',
    giver: 'Dispečink Praha 16',
    reward: 3200,
    icon: '🚕',
    desc: 'Odvez 3 zákazníky napříč Radotínem, Biotopem a Zbraslaví než vyprší čas.',
  },
  {
    id: 'boars',
    title: 'Divočáci u Biotopu',
    giver: 'Správa Biotopu',
    reward: 3600,
    icon: '🐗',
    desc: 'Zneškodni 4 agresivní divoká prasata, která vtrhla k Biotopu Radotín!',
  },
  {
    id: 'escape',
    title: 'Únik ze Zbraslavi',
    giver: 'Neznámý kontakt',
    reward: 6500,
    icon: '🚨',
    desc: 'Máš 3 hvězdy Policie ČR v zádech! Proklouzni z nádvoří Zámku Zbraslav až do Lakovny v Radotíně.',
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

const BOAT_CHECKPOINTS = [
  { x: 96, z: 10 },
  { x: 96, z: -60 },
  { x: 96, z: -165 },
  { x: 96, z: -20 },
  { x: 92, z: 95 },
  { x: -15, z: 95 },
];

const TAXI_STOPS = [
  { name: 'Náměstí Osvoboditelů', x: -55, z: -60 },
  { name: 'Marina Soutok', x: 158, z: 60 },
  { name: 'Biotop Radotín', x: -55, z: 185 },
  { name: 'Zámek Zbraslav', x: 210, z: 185 },
  { name: 'Nádraží Praha-Radotín', x: -135, z: -135 },
  { name: 'Sídliště Radotín', x: -240, z: -135 },
];

export class MissionSystem {
  constructor(scene, player, vehicleSystem, weaponSystem, aiSystem, audio, callbacks) {
    this.scene = scene;
    this.player = player;
    this.vehicleSystem = vehicleSystem;
    this.weaponSystem = weaponSystem;
    this.aiSystem = aiSystem;
    this.audio = audio;
    this.cb = callbacks || {};

    this.activeMission = null;
    this.completedIds = new Set();
    this.foundPackages = new Set();
    this.customWaypoint = null;
    this.stuntCount = 0;

    this._lakovnaCooldown = 0;
    this._shopCooldown = 0;

    this._createTargetBeacon();
    this._createGPSArrow();
    this._createHiddenPackages();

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
      new THREE.RingGeometry(2.8, 4.0, 36),
      new THREE.MeshBasicMaterial({ color: 0xffd166, side: THREE.DoubleSide, transparent: true, opacity: 0.92 })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.28;

    const torus = new THREE.Mesh(
      new THREE.TorusGeometry(4.2, 0.24, 8, 36),
      new THREE.MeshBasicMaterial({ color: 0xffd166, transparent: true, opacity: 0.85 })
    );
    torus.position.y = 3.8;

    const pillar = new THREE.Mesh(
      new THREE.CylinderGeometry(1.4, 3.0, 74, 20, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0xffd166,
        transparent: true,
        opacity: 0.18,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    pillar.position.y = 37;

    this.beaconRing = ring;
    this.beaconTorus = torus;
    this.beaconPillar = pillar;
    this.beacon.add(ring, torus, pillar);
    this.beacon.visible = false;
    this.scene.add(this.beacon);
  }

  /** Sleek floating 3D arrow above player/car pointing directly toward active GPS target! */
  _createGPSArrow() {
    this.gpsArrow = new THREE.Group();
    const cone = new THREE.Mesh(
      new THREE.ConeGeometry(0.42, 1.15, 6),
      new THREE.MeshBasicMaterial({ color: 0xffd166, transparent: true, opacity: 0.92 })
    );
    cone.rotation.x = Math.PI / 2;
    this.gpsArrow.add(cone);
    this.gpsArrow.visible = false;
    this.scene.add(this.gpsArrow);
  }

  _createHiddenPackages() {
    this.packageMeshes = [];
    const geo = new THREE.OctahedronGeometry(0.75, 0);
    const mat = new THREE.MeshStandardMaterial({
      color: 0x2ee6d6,
      emissive: 0x2ee6d6,
      emissiveIntensity: 2.0,
      metalness: 0.5,
      roughness: 0.18,
    });
    for (const pkg of HIDDEN_PACKAGES) {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(pkg.x, Math.max(0, getSurfaceHeight(pkg.x, pkg.z)) + 1.15, pkg.z);
      this.scene.add(m);
      this.packageMeshes.push({ pkg, mesh: m });
    }
  }

  setWaypoint(x, z, label = 'GPS Cíl') {
    this.customWaypoint = { x, z, label };
    if (!this.activeMission) this._showBeacon(x, z, 0x2ee6d6, false);
    this.cb.toast?.(`📍 GPS nastaveno: ${label}`);
  }

  getActiveGPS() {
    if (this.activeMission && this.activeMission.targetPos) {
      return { ...this.activeMission.targetPos, color: this.activeMission.color || '#ffd166' };
    }
    if (this.customWaypoint) {
      return { x: this.customWaypoint.x, z: this.customWaypoint.z, color: '#2ee6d6' };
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
        timer: 145,
        targetPos: pickup,
        color: '#ff9e44',
        objectiveText: 'Vyzvedni zásilku ve Starém lomu (Les Klapice)',
      };
      this._showBeacon(pickup.x, pickup.z, 0xff9e44, false);
      this.cb.toast?.('📦 Renda: „Balík je ve Starém lomu. Bacha na poldy!“');
    } else if (id === 'race') {
      if (!this.player.vehicle || this.player.vehicle.spec.isBoat) {
        const p = this.player.position;
        if (this.player.vehicle) this.player.exitVehicle();
        const car = this.vehicleSystem.spawnVehicle('vltava_gt', p.x + 3.5, p.z, 0, { color: 0xff2e7a });
        this.player.enterVehicle(car);
      }
      this.activeMission = {
        id,
        def,
        stage: 0,
        timer: 95,
        targetPos: RACE_CHECKPOINTS[0],
        color: '#ff4b8b',
        objectiveText: `Brána 1 / ${RACE_CHECKPOINTS.length} • Soutok Midnight Run`,
      };
      this._showBeacon(RACE_CHECKPOINTS[0].x, RACE_CHECKPOINTS[0].z, 0xff4b8b, true);
      this.cb.toast?.('🏁 SOUTOK MIDNIGHT RUN START!');
    } else if (id === 'boat_run') {
      let boat = this.vehicleSystem.vehicles.find((v) => v.spec.isBoat);
      if (!boat) {
        boat = this.vehicleSystem.spawnVehicle('vltava_arrow', 104, 60, Math.PI);
      } else {
        boat.root.position.set(104, RIVERS.waterY + 0.25, 60);
        boat.root.rotation.y = Math.PI;
        boat.vel.set(0, 0, 0);
      }
      if (this.player.vehicle) this.player.exitVehicle();
      this.player.enterVehicle(boat);
      this.activeMission = {
        id,
        def,
        stage: 0,
        timer: 85,
        targetPos: BOAT_CHECKPOINTS[0],
        color: '#2ee6d6',
        isWaterMission: true,
        objectiveText: `Bóje 1 / ${BOAT_CHECKPOINTS.length} • Vltavská pašeračka`,
      };
      this._showBeacon(BOAT_CHECKPOINTS[0].x, BOAT_CHECKPOINTS[0].z, 0x2ee6d6, true, true);
      this.cb.toast?.('🚤 Plný plyn po Vltavě! Proleť všemi bójemi!');
    } else if (id === 'taxi') {
      const first = TAXI_STOPS[0];
      this.activeMission = {
        id,
        def,
        stage: 0,
        hasPassenger: false,
        timer: 55,
        targetPos: first,
        color: '#f4c430',
        objectiveText: `Vyzvedni zákazníka: ${first.name} (1/3)`,
      };
      this._showBeacon(first.x, first.z, 0xf4c430, false);
      this.cb.toast?.('🚕 Taxi směna zahájena! Dojeď pro zákazníka.');
    } else if (id === 'boars') {
      const coords = [[-75, 192], [-35, 190], [-62, 232], [-38, 226]];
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
        color: '#7bed9f',
        objectiveText: `Zneškodni divočáky u Biotopu (0/${coords.length})`,
      };
      this._showBeacon(-55, 205, 0x7bed9f, false);
      this.cb.toast?.('🐗 POPLACH: Divočáci u Biotopu Radotín!');
    } else if (id === 'escape') {
      if (this.player.vehicle) this.player.exitVehicle();
      const car = this.vehicleSystem.spawnVehicle('zbraslav_v8', 218, 174, -Math.PI * 0.5, { color: 0xff8c2b });
      this.player.enterVehicle(car);
      this.aiSystem.addWanted(3, 'Zátah u Zámku Zbraslav!');
      const lakovna = { x: -182, z: -35 };
      this.activeMission = {
        id,
        def,
        timer: 110,
        targetPos: lakovna,
        color: '#ff4757',
        objectiveText: 'Prolom zátah & dojeď do Lakovny v Radotíně!',
      };
      this._showBeacon(lakovna.x, lakovna.z, 0xff4757, false);
      this.cb.toast?.('🚨 3★ Policie ČR! Val do Lakovny v Radotíně!');
    }
  }

  cancelMission(reason = 'Mise zrušena') {
    if (!this.activeMission) return;
    this.activeMission = null;
    this.beacon.visible = false;
    this.gpsArrow.visible = false;
    this.cb.toast?.(`✖ ${reason}`);
  }

  _showBeacon(x, z, hexColor, showTorus = false, onWater = false) {
    const y = onWater ? RIVERS.waterY + 0.15 : Math.max(0, getSurfaceHeight(x, z));
    this.beacon.position.set(x, y, z);
    this.beaconRing.material.color.setHex(hexColor);
    this.beaconTorus.material.color.setHex(hexColor);
    this.beaconTorus.visible = showTorus;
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
    this.gpsArrow.visible = false;
    this.audio.playMissionPassed();
    this.cb.onMissionPassed?.(m.def.title, m.def.reward);
  }

  handleStuntJump(distance, airTime) {
    this.stuntCount++;
    const bonus = Math.min(2500, Math.round(distance * 38));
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
      this.cb.toast?.('🛡 Vesta + HP doplněny na 100%!');
      return;
    }
    if (itemId === 'ammo') {
      if (this.player.cash < 500) return this.cb.toast?.('Nedostatek peněz (500 Kč)');
      this.player.cash -= 500;
      this.weaponSystem.refillAllAmmo();
      this.audio.playCashChime();
      this.cb.toast?.('🔫 Veškerá munice doplněna!');
      return;
    }
    const w = this.weaponSystem.arsenal.find((x) => x.id === itemId);
    if (!w) return;
    if (w.unlocked) {
      this.weaponSystem.refillAllAmmo();
      this.audio.playCashChime();
      this.cb.toast?.(`🔫 ${w.name}: munice doplněna.`);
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

    if (this.beacon.visible) {
      this.beaconRing.scale.setScalar(0.92 + Math.sin(elapsed * 4.5) * 0.1);
      if (this.beaconTorus.visible) {
        this.beaconTorus.rotation.y = elapsed * 1.4;
        this.beaconTorus.position.y = 3.8 + Math.sin(elapsed * 2.8) * 0.35;
      }
    }

    // Update floating 3D GPS arrow above player / car!
    const gps = this.getActiveGPS();
    if (gps && !this.player.dead && !this.player.busted) {
      this.gpsArrow.visible = true;
      this.gpsArrow.position.set(pPos.x, pPos.y + (this.player.vehicle ? 3.25 : 2.95) + Math.sin(elapsed * 4) * 0.12, pPos.z);
      const ang = Math.atan2(gps.x - pPos.x, gps.z - pPos.z);
      this.gpsArrow.rotation.y = ang;
      this.gpsArrow.children[0].material.color.set(gps.color || '#ffd166');
    } else {
      this.gpsArrow.visible = false;
    }

    // Hidden Packages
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
        this.cb.toast?.(`💎 Balíček ${this.foundPackages.size}/${HIDDEN_PACKAGES.length}! (${item.pkg.hint}) +1 000 Kč`);
      }
    }

    // Lakovna Pay'n'Spray trigger
    const lakovna = LANDMARKS.find((l) => l.isPayNSpray);
    if (lakovna && this.player.vehicle && !this.player.vehicle.spec.isBoat && this._lakovnaCooldown <= 0) {
      const dist = Math.hypot(pPos.x - lakovna.x, pPos.z - lakovna.z);
      if (dist < 7.2) {
        this._lakovnaCooldown = 5.5;
        const cost = 400;
        if (this.player.cash >= cost || this.aiSystem.wantedLevel > 0 || this.activeMission?.id === 'escape') {
          this.player.cash = Math.max(0, this.player.cash - cost);
          this.vehicleSystem.resprayVehicle(this.player.vehicle);
          this.aiSystem.clearWanted();
          this.audio.playCashChime();
          this.cb.toast?.('🎨 LAKOVNA: Nový lak, oprava & hledanost ★ smazána!');
          if (this.activeMission?.id === 'escape') {
            this._completeMission();
            return;
          }
        }
      }
    }

    // Zbraně u Alberta proximity trigger
    const shop = LANDMARKS.find((l) => l.isWeaponShop);
    if (shop && !this.player.vehicle && this._shopCooldown <= 0) {
      if (Math.hypot(pPos.x - shop.x, pPos.z - shop.z) < 4.5) {
        this._shopCooldown = 8;
        this.cb.onOpenWeaponShop?.();
      }
    }

    // Custom waypoint arrival
    if (this.customWaypoint && !this.activeMission) {
      if (Math.hypot(pPos.x - this.customWaypoint.x, pPos.z - this.customWaypoint.z) < 8) {
        this.cb.toast?.(`📍 Dosažen cíl: ${this.customWaypoint.label}`);
        this.customWaypoint = null;
        this.beacon.visible = false;
      }
    }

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
      if (m.stage === 0 && dTarget < 7.8) {
        m.stage = 1;
        const marina = { x: 150, z: 60 };
        m.targetPos = marina;
        m.objectiveText = 'Doruč zásilku Rendovi do Mariny Soutok!';
        this._showBeacon(marina.x, marina.z, 0xff4b8b, false);
        this.aiSystem.addWanted(2, 'Policie zachytila signál zásilky!');
        this.audio.playCashChime();
        this.cb.toast?.('🚨 Balík naložen! Val do Mariny Soutok!');
      } else if (m.stage === 1 && dTarget < 9.0) {
        this.aiSystem.clearWanted();
        this._completeMission();
      }
    } else if (m.id === 'race') {
      if (dTarget < 11.5) {
        this.audio.playCashChime();
        m.stage++;
        if (m.stage >= RACE_CHECKPOINTS.length) this._completeMission();
        else {
          m.targetPos = RACE_CHECKPOINTS[m.stage];
          m.objectiveText = `Brána ${m.stage + 1} / ${RACE_CHECKPOINTS.length} • Soutok Midnight Run`;
          this._showBeacon(m.targetPos.x, m.targetPos.z, 0xff4b8b, true);
        }
      }
    } else if (m.id === 'boat_run') {
      if (dTarget < 13.5) {
        this.audio.playCashChime();
        m.stage++;
        if (m.stage >= BOAT_CHECKPOINTS.length) this._completeMission();
        else {
          m.targetPos = BOAT_CHECKPOINTS[m.stage];
          m.objectiveText = `Bóje ${m.stage + 1} / ${BOAT_CHECKPOINTS.length} • Vltavská pašeračka`;
          this._showBeacon(m.targetPos.x, m.targetPos.z, 0x2ee6d6, true, true);
        }
      }
    } else if (m.id === 'taxi') {
      if (dTarget < 9.5 && this.player.vehicle && !this.player.vehicle.spec.isBoat) {
        this.audio.playCashChime();
        if (!m.hasPassenger) {
          m.hasPassenger = true;
          const dest = TAXI_STOPS[(m.stage * 2 + 1) % TAXI_STOPS.length];
          m.targetPos = dest;
          m.timer = 55;
          m.objectiveText = `Odvez zákazníka: ${dest.name} (${m.stage + 1}/3)`;
          this._showBeacon(dest.x, dest.z, 0x2ee6d6, false);
          this.cb.toast?.(`🚕 Cíl: ${dest.name}`);
        } else {
          m.hasPassenger = false;
          m.stage++;
          this.player.cash += 750;
          if (m.stage >= 3) this._completeMission();
          else {
            const nextPick = TAXI_STOPS[(m.stage * 2) % TAXI_STOPS.length];
            m.targetPos = nextPick;
            m.timer = 55;
            m.objectiveText = `Vyzvedni zákazníka: ${nextPick.name} (${m.stage + 1}/3)`;
            this._showBeacon(nextPick.x, nextPick.z, 0xf4c430, false);
            this.cb.toast?.(`💵 Jízdné +750 Kč! Další: ${nextPick.name}`);
          }
        }
      }
    } else if (m.id === 'escape') {
      if (dTarget < 8.5) {
        this.aiSystem.clearWanted();
        this._completeMission();
      }
    }
  }
}
