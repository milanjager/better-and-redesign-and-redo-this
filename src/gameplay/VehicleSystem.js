import * as THREE from 'three';
import { getSurfaceHeight, isInWater, RIVERS } from '../world/WorldConfig.js';

/**
 * Vehicle Archetypes — Sculpted AAA PBR clearcoat vehicles for SOUTOK VI.
 */
export const VEHICLE_TYPES = {
  vltava_gt: {
    id: 'vltava_gt',
    name: 'Vltava GT',
    category: 'Supercar',
    color: 0xff2e88,
    maxSpeed: 64, // ~230 km/h
    accel: 34,
    brake: 42,
    turnRate: 2.35,
    grip: 7.5,
    driftGrip: 2.1,
    length: 4.5,
    width: 2.05,
    height: 1.18,
    cabinOffset: -0.15,
    spoiler: true,
  },
  rado_rs: {
    id: 'rado_rs',
    name: 'Rado RS Sportback',
    category: 'Czech Sport',
    color: 0x00d4aa,
    maxSpeed: 54, // ~195 km/h
    accel: 28,
    brake: 38,
    turnRate: 2.45,
    grip: 8.2,
    driftGrip: 2.5,
    length: 4.6,
    width: 1.92,
    height: 1.38,
    cabinOffset: 0.05,
    spoiler: false,
  },
  zbraslav_v8: {
    id: 'zbraslav_v8',
    name: 'Zbraslav V8 Drift',
    category: 'Muscle Coupe',
    color: 0xff8c2b,
    maxSpeed: 58, // ~210 km/h
    accel: 32,
    brake: 36,
    turnRate: 2.5,
    grip: 6.4,
    driftGrip: 1.75,
    length: 4.7,
    width: 2.02,
    height: 1.32,
    cabinOffset: -0.22,
    spoiler: true,
  },
  klapice_4x4: {
    id: 'klapice_4x4',
    name: 'Klapice 4x4',
    category: 'Off-Road SUV',
    color: 0x456990,
    maxSpeed: 46, // ~165 km/h
    accel: 24,
    brake: 34,
    turnRate: 2.15,
    grip: 8.6,
    driftGrip: 3.1,
    length: 4.8,
    width: 2.1,
    height: 1.78,
    cabinOffset: 0.15,
    spoiler: false,
    suv: true,
  },
  policie: {
    id: 'policie',
    name: 'Policie ČR Interceptor',
    category: 'Emergency',
    color: 0xdbe2ea,
    maxSpeed: 59,
    accel: 32,
    brake: 42,
    turnRate: 2.55,
    grip: 8.8,
    driftGrip: 2.6,
    length: 4.65,
    width: 1.96,
    height: 1.42,
    cabinOffset: 0.05,
    police: true,
  },
};

export const RESPRAY_COLORS = [0xff2e88, 0x00d4aa, 0x35e6ff, 0xff8c2b, 0x9b5cff, 0xf7d046, 0xe8ecf2, 0xe63946];

/**
 * VehicleSystem — Manages all player-drivable, parked, ambient, and police vehicles.
 */
export class VehicleSystem {
  constructor(scene, world, particles, audio) {
    this.scene = scene;
    this.world = world;
    this.particles = particles;
    this.audio = audio;
    this.vehicles = [];

    this._wheelGeo = new THREE.CylinderGeometry(0.38, 0.38, 0.28, 14);
    this._wheelGeo.rotateZ(Math.PI / 2);
    this._tireMat = new THREE.MeshStandardMaterial({ color: 0x181a20, roughness: 0.85 });
    this._rimMat = new THREE.MeshStandardMaterial({ color: 0xd0d8e4, metalness: 0.9, roughness: 0.18 });
    this._glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x101926,
      roughness: 0.08,
      metalness: 0.15,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.88,
    });

    this._spawnInitialParkedFleet();
  }

  _spawnInitialParkedFleet() {
    // Hero cars parked right around Nádraží Radotín, Náměstí, Biotop, Marina & Zbraslav!
    this.spawnVehicle('vltava_gt', -132, -135, Math.PI * 0.5, { color: 0xff2e88, isHero: true });
    this.spawnVehicle('rado_rs', -132, -148, Math.PI * 0.5, { color: 0x00d4aa, isHero: true });
    this.spawnVehicle('zbraslav_v8', -68, -48, 0, { color: 0xff8c2b });
    this.spawnVehicle('klapice_4x4', -105, 182, Math.PI * 0.25, { color: 0x3a7ca5 });
    this.spawnVehicle('vltava_gt', 162, 72, Math.PI, { color: 0x35e6ff });
    this.spawnVehicle('rado_rs', 210, 178, -Math.PI * 0.5, { color: 0x9b5cff });
    this.spawnVehicle('policie', -40, -90, Math.PI * 0.5, { isParkedPolice: true });
  }

  spawnVehicle(typeId, x, z, rotY = 0, opts = {}) {
    const spec = VEHICLE_TYPES[typeId] || VEHICLE_TYPES.rado_rs;
    const color = opts.color ?? spec.color;

    const root = new THREE.Group();
    const chassis = new THREE.Group();
    root.add(chassis);

    const bodyMat = new THREE.MeshPhysicalMaterial({
      color,
      metalness: spec.police ? 0.55 : 0.72,
      roughness: 0.22,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    });

    // Lower sculpted body
    const lowerH = spec.suv ? 0.85 : 0.62;
    const lower = new THREE.Mesh(new THREE.BoxGeometry(spec.width, lowerH, spec.length), bodyMat);
    lower.position.y = 0.44 + lowerH * 0.5;
    lower.castShadow = true;
    lower.receiveShadow = true;
    chassis.add(lower);

    // Front sloped hood & grille accent
    const grille = new THREE.Mesh(
      new THREE.BoxGeometry(spec.width * 0.76, 0.24, 0.14),
      new THREE.MeshStandardMaterial({ color: 0x14171f, metalness: 0.6, roughness: 0.4 })
    );
    grille.position.set(0, 0.66, spec.length * 0.5 + 0.02);
    chassis.add(grille);

    // Cabin / greenhouse
    const cabW = spec.width * 0.84;
    const cabH = spec.height - lowerH + 0.12;
    const cabL = spec.suv ? spec.length * 0.62 : spec.length * 0.48;
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(cabW, cabH, cabL), this._glassMat);
    cabin.position.set(0, 0.44 + lowerH + cabH * 0.45, spec.cabinOffset);
    cabin.castShadow = true;
    chassis.add(cabin);

    // Roof cap painted in body color
    const roofCap = new THREE.Mesh(new THREE.BoxGeometry(cabW * 0.94, 0.12, cabL * 0.88), bodyMat);
    roofCap.position.set(0, 0.44 + lowerH + cabH * 0.92, spec.cabinOffset);
    chassis.add(roofCap);

    // Sport rear wing spoiler for GT & V8
    if (spec.spoiler) {
      const wing = new THREE.Mesh(
        new THREE.BoxGeometry(spec.width * 0.92, 0.08, 0.34),
        new THREE.MeshStandardMaterial({ color: 0x161922, metalness: 0.7, roughness: 0.25 })
      );
      wing.position.set(0, 0.44 + lowerH + 0.28, -spec.length * 0.44);
      chassis.add(wing);
    }

    // Policie ČR iconic blue/yellow Czech livery & flashing rooftop LED lightbar!
    let sirenRed = null;
    let sirenBlue = null;
    let sirenLight = null;
    if (spec.police) {
      const stripeBlue = new THREE.Mesh(
        new THREE.BoxGeometry(spec.width + 0.04, 0.22, spec.length * 0.86),
        new THREE.MeshStandardMaterial({ color: 0x0b4fc4, roughness: 0.35 })
      );
      stripeBlue.position.set(0, 0.74, 0);
      chassis.add(stripeBlue);

      const stripeYellow = new THREE.Mesh(
        new THREE.BoxGeometry(spec.width + 0.05, 0.09, spec.length * 0.88),
        new THREE.MeshBasicMaterial({ color: 0xffe600 })
      );
      stripeYellow.position.set(0, 0.58, 0);
      chassis.add(stripeYellow);

      const barBase = new THREE.Mesh(
        new THREE.BoxGeometry(1.15, 0.12, 0.32),
        new THREE.MeshStandardMaterial({ color: 0x1a1d24 })
      );
      barBase.position.set(0, 0.44 + lowerH + cabH + 0.04, spec.cabinOffset + 0.1);
      chassis.add(barBase);

      sirenBlue = new THREE.Mesh(
        new THREE.BoxGeometry(0.5, 0.16, 0.28),
        new THREE.MeshBasicMaterial({ color: 0x2490ff })
      );
      sirenBlue.position.set(-0.3, 0.44 + lowerH + cabH + 0.14, spec.cabinOffset + 0.1);
      chassis.add(sirenBlue);

      sirenRed = new THREE.Mesh(
        new THREE.BoxGeometry(0.5, 0.16, 0.28),
        new THREE.MeshBasicMaterial({ color: 0xff2244 })
      );
      sirenRed.position.set(0.3, 0.44 + lowerH + cabH + 0.14, spec.cabinOffset + 0.1);
      chassis.add(sirenRed);

      sirenLight = new THREE.PointLight(0x2490ff, 0, 26, 1.8);
      sirenLight.position.set(0, 2.3, 0);
      chassis.add(sirenLight);
    }

    // Glowing LED Headlights & Taillights (triggers UnrealBloomPass!)
    const headMat = new THREE.MeshBasicMaterial({ color: 0xf4fbff });
    const tailMat = new THREE.MeshBasicMaterial({ color: 0xff2233 });
    for (const side of [-1, 1]) {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.16, 0.1), headMat);
      hl.position.set(side * (spec.width * 0.34), 0.78, spec.length * 0.5 + 0.01);
      chassis.add(hl);
    }
    // Full-width cyber taillight bar on supercar or dual lamps on others
    const tl = new THREE.Mesh(new THREE.BoxGeometry(spec.width * 0.84, 0.14, 0.1), tailMat);
    tl.position.set(0, 0.82, -spec.length * 0.5 - 0.01);
    chassis.add(tl);

    // Real SpotLight headlight beam (enabled only for player's active car to keep 60 FPS!)
    const headBeam = new THREE.SpotLight(0xfff4e0, 0, 68, Math.PI * 0.28, 0.55, 1.4);
    headBeam.position.set(0, 1.0, spec.length * 0.48);
    const beamTarget = new THREE.Object3D();
    beamTarget.position.set(0, -1.2, spec.length * 0.5 + 24);
    chassis.add(headBeam, beamTarget);
    headBeam.target = beamTarget;

    // 4 Articulated Wheels (front pair steer!)
    const wheels = [];
    const wx = spec.width * 0.5;
    const wz = spec.length * 0.33;
    const wheelPositions = [
      [-wx, 0.38, wz, true],
      [wx, 0.38, wz, true],
      [-wx, 0.38, -wz, false],
      [wx, 0.38, -wz, false],
    ];
    for (const [px, py, pz, isFront] of wheelPositions) {
      const pivot = new THREE.Group();
      pivot.position.set(px, py, pz);
      const tire = new THREE.Mesh(this._wheelGeo, this._tireMat);
      const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.3, 8), this._rimMat);
      rim.rotation.z = Math.PI / 2;
      tire.add(rim);
      pivot.add(tire);
      root.add(pivot);
      wheels.push({ pivot, mesh: tire, isFront });
    }

    const sy = getSurfaceHeight(x, z);
    root.position.set(x, Math.max(0, sy), z);
    root.rotation.y = rotY;
    this.scene.add(root);

    const veh = {
      id: `veh_${Math.random().toString(36).slice(2, 8)}`,
      typeId: spec.id,
      spec,
      root,
      chassis,
      bodyMat,
      tailMat,
      headBeam,
      sirenRed,
      sirenBlue,
      sirenLight,
      wheels,
      vel: new THREE.Vector3(),
      speed: 0,
      steer: 0,
      vy: 0,
      grounded: true,
      airTime: 0,
      airStartPos: new THREE.Vector3(),
      nitro: 100,
      usingNitro: false,
      drifting: false,
      hp: 100,
      sirenOn: !!opts.sirenOn,
      isTraffic: !!opts.isTraffic,
      isPoliceAI: !!opts.isPoliceAI,
      driver: null, // 'player' | 'traffic' | 'police' | null
      trafficIdx: opts.trafficIdx || 0,
    };
    this.vehicles.push(veh);
    return veh;
  }

  removeVehicle(veh) {
    this.scene.remove(veh.root);
    const i = this.vehicles.indexOf(veh);
    if (i >= 0) this.vehicles.splice(i, 1);
  }

  findNearestVehicle(pos, maxDist = 5.5) {
    let best = null;
    let bestD = maxDist;
    for (const v of this.vehicles) {
      const d = v.root.position.distanceTo(pos);
      if (d < bestD) {
        bestD = d;
        best = v;
      }
    }
    return best;
  }

  resprayVehicle(veh) {
    const nextColor = RESPRAY_COLORS[Math.floor(Math.random() * RESPRAY_COLORS.length)];
    veh.bodyMat.color.setHex(nextColor);
    veh.hp = 100;
    veh.nitro = 100;
    this.particles.emitSparks(veh.root.position.clone().add(new THREE.Vector3(0, 1.2, 0)), 18, 0x35e6ff);
  }

  /** Step player-controlled vehicle physics */
  updatePlayerVehicle(veh, dt, input, atmosphereNightFactor, onStuntLand) {
    const spec = veh.spec;
    const forward = new THREE.Vector3(Math.sin(veh.root.rotation.y), 0, Math.cos(veh.root.rotation.y));
    const right = new THREE.Vector3(Math.cos(veh.root.rotation.y), 0, -Math.sin(veh.root.rotation.y));

    const fwdSpeed = veh.vel.dot(forward);
    const latSpeed = veh.vel.dot(right);

    const throttle = (input.forward ? 1 : 0) - (input.backward ? 1 : 0);
    const steerInput = (input.left ? 1 : 0) - (input.right ? 1 : 0);
    const handbrake = !!input.handbrake;
    const wantsNitro = !!input.nitro && throttle > 0 && veh.nitro > 4;

    veh.usingNitro = wantsNitro;
    if (wantsNitro) {
      veh.nitro = Math.max(0, veh.nitro - dt * 28);
    } else {
      veh.nitro = Math.min(100, veh.nitro + dt * 9.5);
    }

    // Acceleration / Braking
    const maxSpd = spec.maxSpeed * (wantsNitro ? 1.32 : 1.0);
    if (veh.grounded) {
      if (throttle > 0) {
        const accelForce = spec.accel * (wantsNitro ? 1.75 : 1.0) * (1 - Math.max(0, fwdSpeed / maxSpd) * 0.72);
        veh.vel.addScaledVector(forward, accelForce * dt);
      } else if (throttle < 0) {
        if (fwdSpeed > 2) {
          veh.vel.addScaledVector(forward, -spec.brake * dt);
        } else {
          veh.vel.addScaledVector(forward, -spec.accel * 0.55 * dt);
          if (veh.vel.dot(forward) < -18) veh.vel.addScaledVector(forward, (-18 - veh.vel.dot(forward)));
        }
      } else {
        // Rolling drag
        veh.vel.multiplyScalar(Math.max(0, 1 - dt * 0.95));
      }

      // Smooth steering scaled by velocity
      const targetSteer = steerInput * 0.52;
      veh.steer += (targetSteer - veh.steer) * Math.min(1, dt * 11);
      const speedFactor = Math.min(1, Math.abs(fwdSpeed) / 7.5);
      const dirSign = fwdSpeed >= -0.5 ? 1 : -1;
      const driftBoost = handbrake ? 1.32 : 1.0;
      veh.root.rotation.y += steerInput * spec.turnRate * driftBoost * speedFactor * dirSign * dt;

      // Lateral tire friction (low when handbrake drifting -> buttery GTA drifts!)
      const grip = handbrake ? spec.driftGrip : spec.grip;
      const newLat = latSpeed * Math.max(0, 1 - grip * dt);
      const newFwd = veh.vel.dot(forward) * (handbrake ? Math.max(0, 1 - dt * 1.1) : 1);
      veh.vel.copy(forward).multiplyScalar(newFwd).addScaledVector(right, newLat);

      veh.drifting = (handbrake && Math.abs(fwdSpeed) > 8) || Math.abs(latSpeed) > 6.5;
    }

    // Move XZ
    veh.root.position.x += veh.vel.x * dt;
    veh.root.position.z += veh.vel.z * dt;

    // Building & perimeter collisions
    const col = this.world.resolveCircleCollision(veh.root.position, spec.width * 0.62);
    if (col.hit) {
      const impact = Math.abs(veh.vel.x * col.nx + veh.vel.z * col.nz);
      if (impact > 7) {
        this.audio.playCrash(Math.min(1, impact / 28));
        this.particles.emitSparks(veh.root.position.clone().add(new THREE.Vector3(0, 0.8, 0)), 10);
        veh.hp = Math.max(10, veh.hp - impact * 0.45);
      }
      // Slide along wall
      const dot = veh.vel.x * col.nx + veh.vel.z * col.nz;
      if (dot < 0) {
        veh.vel.x -= col.nx * dot * 1.35;
        veh.vel.z -= col.nz * dot * 1.35;
        veh.vel.multiplyScalar(0.76);
      }
    }

    // Vertical physics + bridges + stunt ramps + airtime!
    const groundY = getSurfaceHeight(veh.root.position.x, veh.root.position.z);
    const wasGrounded = veh.grounded;

    // If driving off a ramp lip at high speed, launch upward!
    const prevY = veh.root.position.y;
    if (veh.grounded && groundY < prevY - 0.55 && Math.abs(fwdSpeed) > 16) {
      veh.grounded = false;
      veh.vy = Math.min(13.5, Math.abs(fwdSpeed) * 0.24);
      veh.airTime = 0;
      veh.airStartPos.copy(veh.root.position);
    }

    if (!veh.grounded) {
      veh.vy -= 26 * dt;
      veh.root.position.y += veh.vy * dt;
      veh.airTime += dt;
      if (veh.root.position.y <= groundY) {
        veh.root.position.y = groundY;
        veh.grounded = true;
        veh.vy = 0;
        if (veh.airTime > 0.72 && onStuntLand) {
          const dist = Math.round(veh.root.position.distanceTo(veh.airStartPos));
          if (dist >= 16) onStuntLand(dist, veh.airTime);
        }
        veh.airTime = 0;
      }
    } else {
      // Smoothly follow bridge ramps & terrain
      if (groundY > veh.root.position.y + 0.05) {
        veh.root.position.y = Math.min(groundY, veh.root.position.y + 16 * dt);
      } else {
        veh.root.position.y += (groundY - veh.root.position.y) * Math.min(1, dt * 18);
      }
      // Check sudden drop off ramp edge
      if (wasGrounded && prevY - groundY > 1.2 && Math.abs(fwdSpeed) > 12) {
        veh.grounded = false;
        veh.vy = Math.min(11, Math.abs(fwdSpeed) * 0.22);
        veh.airTime = 0;
        veh.airStartPos.copy(veh.root.position);
      }
    }

    // Safe water recovery if plunged into Vltava/Berounka!
    if (isInWater(veh.root.position.x, veh.root.position.z) && veh.root.position.y <= RIVERS.waterY + 0.35) {
      this.particles.emitSparks(veh.root.position.clone(), 12, 0x62e8ff);
      veh.vel.multiplyScalar(0.2);
      // Push gently toward nearest dry riverbank
      if (veh.root.position.x > 60 && veh.root.position.x < 130) {
        veh.root.position.x = veh.root.position.x < 95 ? 54 : 138;
      } else {
        veh.root.position.z = veh.root.position.z < 95 ? 60 : 132;
      }
      veh.root.position.y = 0.5;
    }

    veh.speed = veh.vel.length();

    // Dynamic chassis suspension pitch & roll (feels SO good!)
    const targetRoll = THREE.MathUtils.clamp(-steerInput * (fwdSpeed / 40) * 0.09, -0.1, 0.1);
    const targetPitch = THREE.MathUtils.clamp(
      (throttle > 0 ? -0.04 : throttle < 0 && fwdSpeed > 3 ? 0.06 : 0) + (wantsNitro ? -0.035 : 0),
      -0.09,
      0.08
    );
    veh.chassis.rotation.z += (targetRoll - veh.chassis.rotation.z) * Math.min(1, dt * 9);
    veh.chassis.rotation.x += (targetPitch - veh.chassis.rotation.x) * Math.min(1, dt * 9);

    // Headlight beam & brake lights
    veh.headBeam.intensity = atmosphereNightFactor > 0.3 ? 28 + atmosphereNightFactor * 36 : 4;
    veh.tailMat.color.setHex(throttle < 0 || handbrake ? 0xff4455 : 0xaa1122);

    // Drift tire smoke & Nitrous exhaust flames!
    if (veh.drifting && veh.grounded && Math.random() < 0.65) {
      const rearPos = veh.root.position.clone().addScaledVector(forward, -spec.length * 0.42);
      this.particles.emitDriftSmoke(rearPos.clone().addScaledVector(right, spec.width * 0.4));
      this.particles.emitDriftSmoke(rearPos.clone().addScaledVector(right, -spec.width * 0.4));
    }
    if (wantsNitro) {
      const exh = veh.root.position
        .clone()
        .addScaledVector(forward, -spec.length * 0.52)
        .add(new THREE.Vector3(0, 0.42, 0));
      this.particles.emitNitroFlame(exh, forward.clone().negate());
    }

    // Horn
    if (input.hornJustPressed) {
      this.audio.playHorn();
      if (veh.spec.police) veh.sirenOn = !veh.sirenOn;
    }

    this._animateWheels(veh, fwdSpeed, dt);
  }

  _animateWheels(veh, fwdSpeed, dt) {
    for (const w of veh.wheels) {
      w.mesh.rotation.x += (fwdSpeed / 0.38) * dt;
      if (w.isFront) w.pivot.rotation.y = veh.steer;
    }
  }

  /** Animate all vehicles' sirens & wheel sync + vehicle-to-vehicle soft bumping */
  updateAll(dt, elapsed, playerVehicle) {
    // Police siren flasher
    const flash = Math.floor(elapsed * 9) % 2 === 0;
    for (const v of this.vehicles) {
      if (v !== playerVehicle) {
        v.headBeam.intensity = 0; // Keep spotlight budget dedicated to player car!
      }
      if (v.spec.police) {
        if (v.sirenOn) {
          v.sirenBlue.material.color.setHex(flash ? 0x2ca0ff : 0x061b33);
          v.sirenRed.material.color.setHex(flash ? 0x330610 : 0xff2244);
          v.sirenLight.color.setHex(flash ? 0x2ca0ff : 0xff2244);
          v.sirenLight.intensity = 22;
        } else {
          v.sirenBlue.material.color.setHex(0x114488);
          v.sirenRed.material.color.setHex(0x771122);
          v.sirenLight.intensity = 0;
        }
      }
    }

    // Soft vehicle-to-vehicle bump physics for player vehicle
    if (playerVehicle) {
      const pPos = playerVehicle.root.position;
      for (const other of this.vehicles) {
        if (other === playerVehicle) continue;
        const dx = pPos.x - other.root.position.x;
        const dz = pPos.z - other.root.position.z;
        const dSq = dx * dx + dz * dz;
        const minD = 3.1;
        if (dSq < minD * minD && dSq > 0.001) {
          const d = Math.sqrt(dSq);
          const nx = dx / d;
          const nz = dz / d;
          const push = (minD - d) * 0.55;
          pPos.x += nx * push;
          pPos.z += nz * push;
          other.root.position.x -= nx * push;
          other.root.position.z -= nz * push;
          if (playerVehicle.speed > 10) {
            this.audio.playCrash(Math.min(1, playerVehicle.speed / 35));
            this.particles.emitSparks(pPos.clone().add(new THREE.Vector3(-nx, 0.9, -nz)), 8);
            playerVehicle.vel.multiplyScalar(0.84);
          }
        }
      }
    }
  }
}
