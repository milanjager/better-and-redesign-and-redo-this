import * as THREE from 'three';
import { TRAFFIC_LOOP, getSurfaceHeight, isInWater } from '../world/WorldConfig.js';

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

    this.wantedLevel = 0;
    this.wantedCooldown = 0;
    this.arrestProgress = 0;
    this.policeProximity01 = 0;
    this._policeSpawnTimer = 0;
    this._elapsed = 0;

    this._spawnAmbientTraffic();
    this._spawnPedestrians();
    this._spawnWildBoars();
  }

  _spawnAmbientTraffic() {
    const types = ['rado_rs', 'zbraslav_v8', 'radotin_110r', 'klapice_4x4', 'vltava_gt'];
    const colors = [0x38bdf8, 0xf43f5e, 0xf4c430, 0x34d399, 0xa29bfe, 0xe8edf4, 0xfb923c];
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
      [-55, -195], [-155, -48], [-55, 174], [-42, 178], [154, 58],
      [165, 70], [225, 160], [240, 175], [185, -50], [185, 25], [-105, -60],
      [-65, 178], [140, 12], [140, -18], [-200, -125],
    ];
    const coatColors = [0x3b82f6, 0xec4899, 0x10b981, 0xf59e0b, 0x8b5cf6, 0xe11d48, 0x64748b, 0x14b8a6];
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xe6bc9c, roughness: 0.7 });
    const pantsMat = new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.8 });
    const hairMat = new THREE.MeshStandardMaterial({ color: 0x3a261a, roughness: 0.75 });

    spots.forEach(([x, z], idx) => {
      const g = new THREE.Group();
      const coat = new THREE.Mesh(
        new THREE.BoxGeometry(0.45, 0.62, 0.25),
        new THREE.MeshStandardMaterial({ color: coatColors[idx % coatColors.length], roughness: 0.65 })
      );
      coat.position.y = 1.1;
      coat.castShadow = true;
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.29, 0.28), skinMat);
      head.position.y = 1.62;
      const hair = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.12, 0.3), hairMat);
      hair.position.y = 1.78;

      const makeLimb = (w, h, d, mat, xOff, yPivot, yOff) => {
        const p = new THREE.Group();
        p.position.set(xOff, yPivot, 0);
        const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
        m.position.y = yOff;
        p.add(m);
        return p;
      };
      const leftLeg = makeLimb(0.16, 0.74, 0.18, pantsMat, -0.11, 0.78, -0.37);
      const rightLeg = makeLimb(0.16, 0.74, 0.18, pantsMat, 0.11, 0.78, -0.37);
      const leftArm = makeLimb(0.13, 0.52, 0.15, coat.material, -0.3, 1.38, -0.25);
      const rightArm = makeLimb(0.13, 0.52, 0.15, coat.material, 0.3, 1.38, -0.25);

      g.add(coat, head, hair, leftLeg, rightLeg, leftArm, rightArm);
      g.position.set(x, Math.max(0, getSurfaceHeight(x, z)), z);
      this.scene.add(g);

      this.pedestrians.push({
        group: g,
        leftLeg,
        rightLeg,
        leftArm,
        rightArm,
        homeX: x,
        homeZ: z,
        dir: Math.random() * Math.PI * 2,
        phase: Math.random() * Math.PI * 2,
        changeTimer: 2 + Math.random() * 4,
        panicTimer: 0,
        hp: 40,
        alive: true,
        respawnTimer: 0,
      });
    });
  }

  _spawnWildBoars() {
    const boarSpots = [
      [-195, 220, false], [-225, 240, false], [-205, 255, true],
      [-165, 205, false], [-85, 225, false], [-78, 228, true],
      [-245, 265, false], [-185, 275, false], [-30, 232, false],
    ];
    for (const [x, z, isPiglet] of boarSpots) this.spawnBoar(x, z, isPiglet);
  }

  spawnBoar(x, z, isPiglet = false, aggressive = false) {
    const g = new THREE.Group();
    const scale = isPiglet ? 0.56 : 1.08;
    const furMat = new THREE.MeshStandardMaterial({ color: isPiglet ? 0x805a3a : 0x3b2b22, roughness: 0.9 });

    const body = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.62, 1.36), furMat);
    body.position.y = 0.54;
    body.castShadow = true;
    // Hairy ridge crest
    const crest = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.16, 1.0), new THREE.MeshStandardMaterial({ color: 0x261a14 }));
    crest.position.set(0, 0.88, 0.1);
    const snout = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.36, 0.48), new THREE.MeshStandardMaterial({ color: 0x4d3428, roughness: 0.85 }));
    snout.position.set(0, 0.5, 0.82);
    const nose = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.2, 0.1), new THREE.MeshStandardMaterial({ color: 0xb07c6b }));
    nose.position.set(0, 0.48, 1.08);
    g.add(body, crest, snout, nose);

    // Ears
    for (const s of [-1, 1]) {
      const ear = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.18, 0.12), furMat);
      ear.position.set(s * 0.28, 0.88, 0.54);
      g.add(ear);
    }

    if (!isPiglet) {
      const tuskMat = new THREE.MeshStandardMaterial({ color: 0xf6f0e2 });
      for (const s of [-1, 1]) {
        const tusk = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.26, 5), tuskMat);
        tusk.position.set(s * 0.18, 0.46, 0.99);
        tusk.rotation.x = 0.65;
        g.add(tusk);
      }
    }

    const legs = [];
    for (const lx of [-0.24, 0.24]) {
      for (const lz of [-0.42, 0.42]) {
        const p = new THREE.Group();
        p.position.set(lx, 0.36, lz);
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.36, 0.14), furMat);
        leg.position.y = -0.18;
        p.add(leg);
        g.add(p);
        legs.push(p);
      }
    }

    g.scale.setScalar(scale);
    g.position.set(x, Math.max(0, getSurfaceHeight(x, z)), z);
    this.scene.add(g);

    const boar = {
      id: `boar_${Math.random().toString(36).slice(2, 7)}`,
      group: g,
      legs,
      isPiglet,
      aggressive,
      hp: isPiglet ? 35 : 80,
      alive: true,
      dir: Math.random() * Math.PI * 2,
      timer: 1 + Math.random() * 3,
      phase: Math.random() * Math.PI * 2,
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
    if (this.wantedLevel > prev && this.onWantedChanged) this.onWantedChanged(this.wantedLevel, reason);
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
    // 1. Check solid world buildings FIRST so bullets never penetrate walls!
    const wallHit = this.world.raycastWorld(origin, dir, range);
    let closestT = wallHit.hit ? wallHit.t : range;
    let hitEntity = null;
    let hitType = null;

    // 2. Wild Boars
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

    // 3. Pedestrians
    for (const ped of this.pedestrians) {
      if (!ped.alive) continue;
      const center = ped.group.position.clone().add(new THREE.Vector3(0, 1.0, 0));
      const t = this._raySphere(origin, dir, center, 0.72);
      if (t !== null && t < closestT) {
        closestT = t;
        hitEntity = ped;
        hitType = 'ped';
      }
    }

    // 4. Vehicles
    for (const v of this.vehicleSystem.vehicles) {
      if (v.driver === 'player') continue;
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
      let killed = false;
      if (hitType === 'boar') {
        killed = this._damageBoar(hitEntity, damage);
      } else if (hitType === 'ped') {
        hitEntity.hp -= damage;
        hitEntity.panicTimer = 10;
        this.particles.emitSparks(hitPoint, 6, 0xff4757);
        if (hitEntity.hp <= 0) {
          hitEntity.alive = false;
          hitEntity.respawnTimer = 18;
          hitEntity.group.visible = false;
          this.addWanted(Math.max(1, this.wantedLevel), 'Incident v ulicích!');
          killed = true;
        }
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
          killed = true;
        }
      }
      return { hit: true, hitEntity: true, killed, hitPoint };
    }

    if (wallHit.hit) {
      return { hit: true, hitEntity: false, killed: false, hitPoint: wallHit.point };
    }

    if (dir.y < -0.02) {
      const t = -origin.y / dir.y;
      if (t > 0 && t < range) {
        return { hit: true, hitEntity: false, killed: false, hitPoint: origin.clone().addScaledVector(dir, t) };
      }
    }
    return { hit: false, hitEntity: false, killed: false, hitPoint: null };
  }

  _damageBoar(boar, dmg) {
    boar.hp -= dmg;
    boar.aggressive = true;
    this.particles.emitSparks(boar.group.position.clone().add(new THREE.Vector3(0, 0.5, 0)), 8, 0xff4d6d);
    if (boar.hp <= 0) {
      boar.alive = false;
      this.scene.remove(boar.group);
      if (this.onBoarKilled) this.onBoarKilled(boar);
      return true;
    }
    return false;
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
    this._elapsed += dt;
    const pPos = player.position;

    // 1. Ambient Traffic Cars (Czech right-hand lane offset + collision guard)
    for (const v of this.trafficCars) {
      if (v.driver !== 'traffic') continue;
      const wp = TRAFFIC_LOOP[v.trafficIdx];
      const dx = wp.x - v.root.position.x;
      const dz = wp.z - v.root.position.z;
      const dist = Math.hypot(dx, dz);
      if (dist < 10) v.trafficIdx = (v.trafficIdx + 1) % TRAFFIC_LOOP.length;

      const distToPlayer = v.root.position.distanceTo(pPos);
      const targetSpd = distToPlayer < 13 ? 0 : 15.0;
      v.speed += (targetSpd - v.speed) * Math.min(1, dt * 4);

      const desiredYaw = Math.atan2(dx, dz);
      let diff = desiredYaw - v.root.rotation.y;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      v.root.rotation.y += diff * Math.min(1, dt * 4.5);

      v.root.position.x += Math.sin(v.root.rotation.y) * v.speed * dt;
      v.root.position.z += Math.cos(v.root.rotation.y) * v.speed * dt;
      this.world.resolveCircleCollision(v.root.position, 1.3);
      v.root.position.y = Math.max(0, getSurfaceHeight(v.root.position.x, v.root.position.z));
      for (const w of v.wheels) w.mesh.rotation.x += (v.speed / 0.38) * dt;
    }

    // 2. Animated Pedestrians
    for (const ped of this.pedestrians) {
      if (!ped.alive) {
        ped.respawnTimer -= dt;
        if (ped.respawnTimer <= 0) {
          ped.alive = true;
          ped.hp = 40;
          ped.group.position.set(ped.homeX, Math.max(0, getSurfaceHeight(ped.homeX, ped.homeZ)), ped.homeZ);
          ped.group.visible = true;
        }
        continue;
      }
      ped.changeTimer -= dt;
      if (ped.panicTimer > 0) ped.panicTimer -= dt;

      if (ped.changeTimer <= 0 && ped.panicTimer <= 0) {
        ped.changeTimer = 2.5 + Math.random() * 4;
        const toHomeX = ped.homeX - ped.group.position.x;
        const toHomeZ = ped.homeZ - ped.group.position.z;
        if (Math.hypot(toHomeX, toHomeZ) > 28) ped.dir = Math.atan2(toHomeX, toHomeZ);
        else ped.dir += (Math.random() - 0.5) * 1.8;
      }

      const spd = ped.panicTimer > 0 ? 7.4 : 1.95;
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

      // Animated limbs!
      ped.phase += dt * (ped.panicTimer > 0 ? 12 : 5.2);
      const amp = ped.panicTimer > 0 ? 0.72 : 0.36;
      ped.leftLeg.rotation.x = Math.sin(ped.phase) * amp;
      ped.rightLeg.rotation.x = -Math.sin(ped.phase) * amp;
      ped.leftArm.rotation.x = -Math.sin(ped.phase) * amp;
      ped.rightArm.rotation.x = ped.panicTimer > 0 ? -2.2 : Math.sin(ped.phase) * amp;
    }

    // 3. Sculpted Wild Boars with galloping legs!
    for (const b of this.boars) {
      if (!b.alive) continue;
      b.attackCd = Math.max(0, b.attackCd - dt);
      const dist = b.group.position.distanceTo(pPos);
      let charging = false;

      if (!b.isPiglet && (b.aggressive || (!player.vehicle && dist < 11))) {
        charging = true;
        const dx = pPos.x - b.group.position.x;
        const dz = pPos.z - b.group.position.z;
        b.dir = Math.atan2(dx, dz);
        const chargeSpd = 8.6;
        const nx = b.group.position.x + Math.sin(b.dir) * chargeSpd * dt;
        const nz = b.group.position.z + Math.cos(b.dir) * chargeSpd * dt;
        if (!isInWater(nx, nz)) {
          b.group.position.x = nx;
          b.group.position.z = nz;
          this.world.resolveCircleCollision(b.group.position, 0.7);
          b.group.position.y = Math.max(0, getSurfaceHeight(b.group.position.x, b.group.position.z));
        }
        if (!player.vehicle && dist < 1.9 && b.attackCd <= 0) {
          player.damage(14);
          b.attackCd = 1.25;
        }
        if (player.vehicle && !player.vehicle.spec.isBoat && player.vehicle.speed > 11 && dist < 2.6) {
          this._damageBoar(b, 100);
        }
      } else {
        b.timer -= dt;
        if (b.timer <= 0) {
          b.timer = 2 + Math.random() * 3.5;
          b.dir += (Math.random() - 0.5) * 2.2;
        }
        const nx = b.group.position.x + Math.sin(b.dir) * 2.2 * dt;
        const nz = b.group.position.z + Math.cos(b.dir) * 2.2 * dt;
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
      b.phase += dt * (charging ? 15 : 5);
      b.legs.forEach((leg, i) => {
        leg.rotation.x = Math.sin(b.phase + (i % 2 === 0 ? 0 : Math.PI)) * (charging ? 0.6 : 0.25);
      });
    }

    // 4. Policie ČR Interceptor AI with whisker obstacle avoidance!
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
        if (dist < 76) anySeesPlayer = true;

        let desiredYaw = Math.atan2(dx, dz);

        // Whisker obstacle & riverbank avoidance!
        const feelDist = 8.5;
        const fx = cop.root.position.x + Math.sin(cop.root.rotation.y) * feelDist;
        const fz = cop.root.position.z + Math.cos(cop.root.rotation.y) * feelDist;
        if (this.world.isBlocked(fx, fz, 2.2) || isInWater(fx, fz)) {
          const leftYaw = cop.root.rotation.y + 0.85;
          const rightYaw = cop.root.rotation.y - 0.85;
          const lx = cop.root.position.x + Math.sin(leftYaw) * feelDist;
          const lz = cop.root.position.z + Math.cos(leftYaw) * feelDist;
          const rx = cop.root.position.x + Math.sin(rightYaw) * feelDist;
          const rz = cop.root.position.z + Math.cos(rightYaw) * feelDist;
          const lFree = !this.world.isBlocked(lx, lz, 2.0) && !isInWater(lx, lz);
          const rFree = !this.world.isBlocked(rx, rz, 2.0) && !isInWater(rx, rz);
          desiredYaw = lFree ? leftYaw : rFree ? rightYaw : cop.root.rotation.y + 1.8;
        }

        let diff = desiredYaw - cop.root.rotation.y;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        cop.root.rotation.y += diff * Math.min(1, dt * 4.8);

        const maxPursuit = 24 + this.wantedLevel * 4.8;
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
          cop.root.rotation.y += 1.5 * dt;
        }
        for (const w of cop.wheels) w.mesh.rotation.x += (cop.speed / 0.38) * dt;
      }

      if (anySeesPlayer) {
        this.wantedCooldown = Math.max(this.wantedCooldown, 14);
      } else {
        this.wantedCooldown -= dt;
        if (this.wantedCooldown <= 0) {
          this.clearWanted();
          if (this.onWantedEvaded) this.onWantedEvaded();
        }
      }

      const playerSpeed = player.vehicle ? player.vehicle.speed : 0;
      if (closestCop < 9.5 && playerSpeed < 4.5 && !player.vehicle?.spec.isBoat) {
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
      this.wantedLevel > 0 && closestCop < 98 ? Math.max(0, 1 - closestCop / 98) : 0;
  }

  _spawnPoliceInterceptorNear(pPos) {
    for (let attempt = 0; attempt < 14; attempt++) {
      const ang = Math.random() * Math.PI * 2;
      const dist = 60 + Math.random() * 32;
      const sx = THREE.MathUtils.clamp(pPos.x + Math.cos(ang) * dist, -310, 310);
      const sz = THREE.MathUtils.clamp(pPos.z + Math.sin(ang) * dist, -310, 310);
      if (!isInWater(sx, sz) && !this.world.isBlocked(sx, sz, 2.5)) {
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
