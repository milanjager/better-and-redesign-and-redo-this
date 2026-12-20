import * as THREE from 'three';
import { TRAFFIC_LOOP, getSurfaceHeight, isInWater } from '../world/WorldConfig.js';

/**
 * AISystem — Brings SOUTOK VI to life:
 *  - Ambient Traffic Cars navigating the Prague Confluence & bridges
 *  - Walking & reacting Pedestrians around Radotín, Náměstí & Zbraslav
 *  - Signature Radotín Wild Boars (Divoká prasata & striped piglets!) in Klapice & Biotop
 *  - Dynamic 1–5 Star Policie ČR Wanted & Interceptor Pursuit System
 */
export class AISystem {
  constructor(scene, world, vehicleSystem, particles, audio) {
    this.scene = scene;
    this.world = world;
    this.vehicleSystem = vehicleSystem;
    this.particles = particles;
    this.audio = audio;

    this.pedestrians = [];
    this.boars = [];
    this.policeCars = [];
    this.trafficCars = [];

    // GTA Wanted State
    this.wantedLevel = 0; // 0..5
    this.wantedCooldown = 0; // Seconds until stars clear if out of sight
    this.arrestProgress = 0; // 0..100% when stopped next to cops
    this.policeProximity01 = 0;
    this._policeSpawnTimer = 0;

    this._spawnAmbientTraffic();
    this._spawnPedestrians();
    this._spawnWildBoars();
  }

  _spawnAmbientTraffic() {
    const types = ['rado_rs', 'zbraslav_v8', 'klapice_4x4', 'vltava_gt'];
    const colors = [0x38bdf8, 0xf43f5e, 0xfacc15, 0x34d399, 0xa855f7, 0xe2e8f0, 0xfb923c];
    for (let i = 0; i < TRAFFIC_LOOP.length; i++) {
      const wp = TRAFFIC_LOOP[i];
      const next = TRAFFIC_LOOP[(i + 1) % TRAFFIC_LOOP.length];
      const rot = Math.atan2(next.x - wp.x, next.z - wp.z);
      const veh = this.vehicleSystem.spawnVehicle(types[i % types.length], wp.x, wp.z, rot, {
        color: colors[i % colors.length],
        isTraffic: true,
        trafficIdx: (i + 1) % TRAFFIC_LOOP.length,
      });
      veh.driver = 'traffic';
      this.trafficCars.push(veh);
    }
  }

  _spawnPedestrians() {
    const spots = [
      [-145, -125], [-135, -145], [-60, -38], [-48, -26], [-70, -25],
      [-55, -195], [-155, -45], [-55, 174], [-42, 178], [154, 58],
      [165, 70], [225, 160], [240, 175], [185, -50], [185, 25], [-105, -60],
    ];
    const coatColors = [0x3b82f6, 0xec4899, 0x10b981, 0xf59e0b, 0x8b5cf6, 0xe11d48, 0x64748b];
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xe6bc9c, roughness: 0.7 });
    const pantsMat = new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.8 });

    spots.forEach(([x, z], idx) => {
      const g = new THREE.Group();
      const coat = new THREE.Mesh(
        new THREE.BoxGeometry(0.46, 0.62, 0.26),
        new THREE.MeshStandardMaterial({ color: coatColors[idx % coatColors.length], roughness: 0.65 })
      );
      coat.position.y = 1.1;
      coat.castShadow = true;
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.3, 0.28), skinMat);
      head.position.y = 1.62;
      const legs = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.76, 0.22), pantsMat);
      legs.position.y = 0.4;
      g.add(coat, head, legs);

      g.position.set(x, Math.max(0, getSurfaceHeight(x, z)), z);
      this.scene.add(g);

      this.pedestrians.push({
        group: g,
        homeX: x,
        homeZ: z,
        dir: Math.random() * Math.PI * 2,
        changeTimer: 2 + Math.random() * 4,
        panicTimer: 0,
        hp: 45,
        alive: true,
      });
    });
  }

  /** Signature SOUTOK Wild Boars (Divoká prasata & striped piglets!) */
  _spawnWildBoars() {
    const boarSpots = [
      [-195, 220, false], [-225, 240, false], [-205, 255, true],
      [-165, 205, false], [-85, 225, false], [-78, 228, true],
      [-245, 265, false], [-185, 275, false], [-30, 232, false],
    ];
    for (const [x, z, isPiglet] of boarSpots) {
      this.spawnBoar(x, z, isPiglet);
    }
  }

  spawnBoar(x, z, isPiglet = false, aggressive = false) {
    const g = new THREE.Group();
    const scale = isPiglet ? 0.56 : 1.05;
    const furColor = isPiglet ? 0x7c5838 : 0x3b2c23;
    const furMat = new THREE.MeshStandardMaterial({ color: furColor, roughness: 0.9 });

    const body = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.62, 1.35), furMat);
    body.position.y = 0.52;
    body.castShadow = true;
    const snout = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.36, 0.44),
      new THREE.MeshStandardMaterial({ color: 0x4a342a, roughness: 0.85 })
    );
    snout.position.set(0, 0.48, 0.8);
    g.add(body, snout);

    // White tusks on adult boars!
    if (!isPiglet) {
      const tuskMat = new THREE.MeshStandardMaterial({ color: 0xf5f1e6 });
      for (const s of [-1, 1]) {
        const tusk = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.24, 5), tuskMat);
        tusk.position.set(s * 0.18, 0.44, 0.96);
        tusk.rotation.x = 0.6;
        g.add(tusk);
      }
    }

    // 4 sturdy legs
    for (const lx of [-0.24, 0.24]) {
      for (const lz of [-0.42, 0.42]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.36, 0.14), furMat);
        leg.position.set(lx, 0.18, lz);
        g.add(leg);
      }
    }

    g.scale.setScalar(scale);
    g.position.set(x, Math.max(0, getSurfaceHeight(x, z)), z);
    this.scene.add(g);

    const boar = {
      id: `boar_${Math.random().toString(36).slice(2, 7)}`,
      group: g,
      isPiglet,
      aggressive,
      hp: isPiglet ? 35 : 80,
      alive: true,
      dir: Math.random() * Math.PI * 2,
      timer: 1 + Math.random() * 3,
      attackCd: 0,
      isMissionBoar: false,
    };
    this.boars.push(boar);
    return boar;
  }

  addWanted(stars, reason = '') {
    const prev = this.wantedLevel;
    this.wantedLevel = Math.min(5, Math.max(this.wantedLevel, stars));
    this.wantedCooldown = 20 + this.wantedLevel * 4;
    if (this.wantedLevel > prev && this.onWantedChanged) {
      this.onWantedChanged(this.wantedLevel, reason);
    }
  }

  clearWanted() {
    this.wantedLevel = 0;
    this.wantedCooldown = 0;
    this.arrestProgress = 0;
    for (const p of this.policeCars) {
      p.sirenOn = false;
      p.isPoliceAI = false;
      this.vehicleSystem.removeVehicle(p);
    }
    this.policeCars = [];
  }

  scarePedestriansNear(pos, radius) {
    for (const ped of this.pedestrians) {
      if (!ped.alive) continue;
      if (ped.group.position.distanceTo(pos) < radius) {
        ped.panicTimer = 8;
        ped.dir = Math.atan2(ped.group.position.x - pos.x, ped.group.position.z - pos.z);
      }
    }
  }

  applyMeleeHit(origin, dir, range, damage) {
    let hitAny = false;
    for (const b of this.boars) {
      if (!b.alive) continue;
      const to = b.group.position.clone().sub(origin);
      if (to.length() <= range && to.normalize().dot(dir) > 0.35) {
        this._damageBoar(b, damage);
        hitAny = true;
      }
    }
    return hitAny;
  }

  raycastShot(origin, dir, range, damage) {
    let closestT = range;
    let hitEntity = null;
    let hitType = null;

    // Test against Wild Boars
    for (const b of this.boars) {
      if (!b.alive) continue;
      const center = b.group.position.clone().add(new THREE.Vector3(0, 0.55, 0));
      const t = this._raySphere(origin, dir, center, 1.15);
      if (t !== null && t < closestT) {
        closestT = t;
        hitEntity = b;
        hitType = 'boar';
      }
    }

    // Test against Vehicles (including Police Interceptors!)
    for (const v of this.vehicleSystem.vehicles) {
      const center = v.root.position.clone().add(new THREE.Vector3(0, 1.0, 0));
      const t = this._raySphere(origin, dir, center, 2.2);
      if (t !== null && t < closestT) {
        closestT = t;
        hitEntity = v;
        hitType = 'vehicle';
      }
    }

    if (hitEntity) {
      const hitPoint = origin.clone().addScaledVector(dir, closestT);
      if (hitType === 'boar') {
        this._damageBoar(hitEntity, damage);
      } else if (hitType === 'vehicle') {
        hitEntity.hp -= damage * 0.65;
        if (hitEntity.spec.police) this.addWanted(Math.max(2, this.wantedLevel + 1), 'Útok na Policii ČR!');
        if (hitEntity.hp <= 0) {
          this.particles.emitExplosion(hitEntity.root.position);
          this.audio.playCrash(1.0);
          if (hitEntity.isPoliceAI) {
            const idx = this.policeCars.indexOf(hitEntity);
            if (idx >= 0) this.policeCars.splice(idx, 1);
          }
          this.vehicleSystem.removeVehicle(hitEntity);
        }
      }
      return { hit: true, hitEntity: true, hitPoint };
    }

    // Ground plane intersection
    if (dir.y < -0.02) {
      const t = -origin.y / dir.y;
      if (t > 0 && t < range) {
        return { hit: true, hitEntity: false, hitPoint: origin.clone().addScaledVector(dir, t) };
      }
    }
    return { hit: false, hitEntity: false, hitPoint: null };
  }

  _damageBoar(boar, dmg) {
    boar.hp -= dmg;
    boar.aggressive = true;
    this.particles.emitSparks(boar.group.position.clone().add(new THREE.Vector3(0, 0.5, 0)), 8, 0xff4d6d);
    if (boar.hp <= 0) {
      boar.alive = false;
      this.scene.remove(boar.group);
      if (this.onBoarKilled) this.onBoarKilled(boar);
    }
  }

  _raySphere(origin, dir, center, radius) {
    const oc = origin.clone().sub(center);
    const b = oc.dot(dir);
    const c = oc.dot(oc) - radius * radius;
    const disc = b * b - c;
    if (disc < 0) return null;
    const t = -b - Math.sqrt(disc);
    return t > 0 ? t : null;
  }

  update(dt, player) {
    const pPos = player.position;

    // 1. Update Ambient Traffic Cars along Soutok loop
    for (const v of this.trafficCars) {
      if (v.driver !== 'traffic') continue;
      const wp = TRAFFIC_LOOP[v.trafficIdx];
      const dx = wp.x - v.root.position.x;
      const dz = wp.z - v.root.position.z;
      const dist = Math.hypot(dx, dz);
      if (dist < 10) {
        v.trafficIdx = (v.trafficIdx + 1) % TRAFFIC_LOOP.length;
      }

      // Slow down if player is right in front
      const distToPlayer = v.root.position.distanceTo(pPos);
      const targetSpd = distToPlayer < 12 ? 0 : 14.5;
      v.speed += (targetSpd - v.speed) * Math.min(1, dt * 4);

      const desiredYaw = Math.atan2(dx, dz);
      let diff = desiredYaw - v.root.rotation.y;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      v.root.rotation.y += diff * Math.min(1, dt * 4.5);

      v.root.position.x += Math.sin(v.root.rotation.y) * v.speed * dt;
      v.root.position.z += Math.cos(v.root.rotation.y) * v.speed * dt;
      v.root.position.y = Math.max(0, getSurfaceHeight(v.root.position.x, v.root.position.z));
      for (const w of v.wheels) w.mesh.rotation.x += (v.speed / 0.38) * dt;
    }

    // 2. Update Pedestrians
    for (const ped of this.pedestrians) {
      if (!ped.alive) continue;
      ped.changeTimer -= dt;
      if (ped.panicTimer > 0) ped.panicTimer -= dt;

      if (ped.changeTimer <= 0 && ped.panicTimer <= 0) {
        ped.changeTimer = 2.5 + Math.random() * 4;
        // Gently bias back toward home area
        const toHomeX = ped.homeX - ped.group.position.x;
        const toHomeZ = ped.homeZ - ped.group.position.z;
        if (Math.hypot(toHomeX, toHomeZ) > 28) {
          ped.dir = Math.atan2(toHomeX, toHomeZ);
        } else {
          ped.dir += (Math.random() - 0.5) * 1.8;
        }
      }

      const spd = ped.panicTimer > 0 ? 7.2 : 1.85;
      const nx = ped.group.position.x + Math.sin(ped.dir) * spd * dt;
      const nz = ped.group.position.z + Math.cos(ped.dir) * spd * dt;
      if (!isInWater(nx, nz)) {
        ped.group.position.x = nx;
        ped.group.position.z = nz;
        this.world.resolveCircleCollision(ped.group.position, 0.5);
        ped.group.position.y = Math.max(0, getSurfaceHeight(ped.group.position.x, ped.group.position.z));
      } else {
        ped.dir += Math.PI;
      }
      ped.group.rotation.y = ped.dir;
    }

    // 3. Update Wild Boars (Divoká prasata!)
    for (const b of this.boars) {
      if (!b.alive) continue;
      b.attackCd = Math.max(0, b.attackCd - dt);
      const dist = b.group.position.distanceTo(pPos);

      // Adult boars charge if aggressive OR if player walks very close on foot!
      if (!b.isPiglet && (b.aggressive || (!player.vehicle && dist < 11))) {
        const dx = pPos.x - b.group.position.x;
        const dz = pPos.z - b.group.position.z;
        b.dir = Math.atan2(dx, dz);
        const chargeSpd = 8.4;
        const nx = b.group.position.x + Math.sin(b.dir) * chargeSpd * dt;
        const nz = b.group.position.z + Math.cos(b.dir) * chargeSpd * dt;
        if (!isInWater(nx, nz)) {
          b.group.position.x = nx;
          b.group.position.z = nz;
          this.world.resolveCircleCollision(b.group.position, 0.7);
          b.group.position.y = Math.max(0, getSurfaceHeight(b.group.position.x, b.group.position.z));
        }
        // Ram damage if player is on foot!
        if (!player.vehicle && dist < 1.9 && b.attackCd <= 0) {
          player.damage(14);
          b.attackCd = 1.25;
        }
        // Player can run over aggressive boars with a car!
        if (player.vehicle && player.vehicle.speed > 12 && dist < 2.6) {
          this._damageBoar(b, 100);
        }
      } else {
        b.timer -= dt;
        if (b.timer <= 0) {
          b.timer = 2 + Math.random() * 3.5;
          b.dir += (Math.random() - 0.5) * 2.2;
        }
        const nx = b.group.position.x + Math.sin(b.dir) * 2.1 * dt;
        const nz = b.group.position.z + Math.cos(b.dir) * 2.1 * dt;
        if (!isInWater(nx, nz)) {
          b.group.position.x = nx;
          b.group.position.z = nz;
          this.world.resolveCircleCollision(b.group.position, 0.65);
          b.group.position.y = Math.max(0, getSurfaceHeight(b.group.position.x, b.group.position.z));
        } else {
          b.dir += Math.PI;
        }
      }
      b.group.rotation.y = b.dir;
    }

    // 4. Policie ČR Wanted & Pursuit System!
    this._updatePolice(dt, player);
  }

  _updatePolice(dt, player) {
    const pPos = player.position;
    let closestCop = 999;

    if (this.wantedLevel > 0 && !player.dead && !player.busted) {
      const targetCops = Math.min(4, this.wantedLevel);
      this._policeSpawnTimer -= dt;
      if (this.policeCars.length < targetCops && this._policeSpawnTimer <= 0) {
        this._spawnPoliceInterceptorNear(pPos);
        this._policeSpawnTimer = 5.5;
      }

      let anySeesPlayer = false;
      for (const cop of this.policeCars) {
        if (cop.driver === 'player') continue;
        cop.sirenOn = true;
        const dx = pPos.x - cop.root.position.x;
        const dz = pPos.z - cop.root.position.z;
        const dist = Math.hypot(dx, dz);
        if (dist < closestCop) closestCop = dist;
        if (dist < 72) anySeesPlayer = true;

        // Steer & pursue aggressively
        const desiredYaw = Math.atan2(dx, dz);
        let diff = desiredYaw - cop.root.rotation.y;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        cop.root.rotation.y += diff * Math.min(1, dt * 4.2);

        const maxPursuit = 24 + this.wantedLevel * 4.5;
        const targetSpd = dist < 7.5 ? 6 : maxPursuit;
        cop.speed += (targetSpd - cop.speed) * Math.min(1, dt * 3.5);

        const nx = cop.root.position.x + Math.sin(cop.root.rotation.y) * cop.speed * dt;
        const nz = cop.root.position.z + Math.cos(cop.root.rotation.y) * cop.speed * dt;
        if (!isInWater(nx, nz)) {
          cop.root.position.x = nx;
          cop.root.position.z = nz;
          this.world.resolveCircleCollision(cop.root.position, 1.45);
          cop.root.position.y = Math.max(0, getSurfaceHeight(cop.root.position.x, cop.root.position.z));
        } else {
          // Gently divert toward bridge
          cop.root.rotation.y += 1.4 * dt;
        }
        for (const w of cop.wheels) w.mesh.rotation.x += (cop.speed / 0.38) * dt;
      }

      // Evade timer when out of police line-of-sight!
      if (anySeesPlayer) {
        this.wantedCooldown = Math.max(this.wantedCooldown, 14);
      } else {
        this.wantedCooldown -= dt;
        if (this.wantedCooldown <= 0) {
          this.clearWanted();
          if (this.onWantedEvaded) this.onWantedEvaded();
        }
      }

      // GTA Arrest mechanic if player is stopped/slow right next to police!
      const playerSpeed = player.vehicle ? player.vehicle.speed : 0;
      if (closestCop < 9.5 && playerSpeed < 4.5) {
        this.arrestProgress = Math.min(100, this.arrestProgress + dt * 36);
        if (this.arrestProgress >= 100) {
          player.busted = true;
          this.arrestProgress = 0;
          if (this.onBusted) this.onBusted();
        }
      } else {
        this.arrestProgress = Math.max(0, this.arrestProgress - dt * 28);
      }
    } else {
      this.arrestProgress = 0;
    }

    this.policeProximity01 =
      this.wantedLevel > 0 && closestCop < 95 ? Math.max(0, 1 - closestCop / 95) : 0;
  }

  _spawnPoliceInterceptorNear(pPos) {
    for (let attempt = 0; attempt < 12; attempt++) {
      const ang = Math.random() * Math.PI * 2;
      const dist = 62 + Math.random() * 30;
      const sx = THREE.MathUtils.clamp(pPos.x + Math.cos(ang) * dist, -310, 310);
      const sz = THREE.MathUtils.clamp(pPos.z + Math.sin(ang) * dist, -310, 310);
      if (!isInWater(sx, sz)) {
        const rot = Math.atan2(pPos.x - sx, pPos.z - sz);
        const cop = this.vehicleSystem.spawnVehicle('policie', sx, sz, rot, {
          sirenOn: true,
          isPoliceAI: true,
        });
        cop.driver = 'police';
        this.policeCars.push(cop);
        return;
      }
    }
  }
}
