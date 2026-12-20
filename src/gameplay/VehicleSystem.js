import * as THREE from 'three';
import { getSurfaceHeight, isInWater, isNavigableRiver, RIVERS } from '../world/WorldConfig.js';

/**
 * Vehicle Archetypes — Authentic GTA-proportioned multi-part sculpted cars & speedboat.
 * Realistic metallic clearcoat paint palette (zero toy neon blocks!).
 */
export const VEHICLE_TYPES = {
  vltava_gt: {
    id: 'vltava_gt',
    name: 'Vltava GT',
    category: 'Supercar',
    color: 0xb81d2b, // Rosso Corsa Metallic
    maxSpeed: 68,
    accel: 36,
    brake: 45,
    turnRate: 2.45,
    grip: 7.8,
    driftGrip: 2.0,
    length: 4.6,
    width: 2.06,
    lowerH: 0.56,
    cabinH: 0.44,
    cabinLen: 2.1,
    cabinZ: -0.1,
    hoodSlope: 0.55,
    rearSlope: 0.72,
    spoiler: true,
    caliper: 0xffd166,
  },
  rado_rs: {
    id: 'rado_rs',
    name: 'Rado RS Sportback',
    category: 'Czech Sport',
    color: 0x1b6ca8, // Race Blue Metallic
    maxSpeed: 56,
    accel: 29,
    brake: 40,
    turnRate: 2.5,
    grip: 8.4,
    driftGrip: 2.4,
    length: 4.55,
    width: 1.94,
    lowerH: 0.64,
    cabinH: 0.52,
    cabinLen: 2.45,
    cabinZ: -0.08,
    hoodSlope: 0.46,
    rearSlope: 0.55,
    spoiler: false,
    caliper: 0xd92b3a,
  },
  zbraslav_v8: {
    id: 'zbraslav_v8',
    name: 'Zbraslav V8 Drift',
    category: 'Muscle Coupe',
    color: 0xd95f1e, // Sunset Copper Orange
    maxSpeed: 61,
    accel: 33,
    brake: 38,
    turnRate: 2.58,
    grip: 6.1,
    driftGrip: 1.65,
    length: 4.72,
    width: 2.02,
    lowerH: 0.62,
    cabinH: 0.48,
    cabinLen: 2.15,
    cabinZ: -0.22,
    hoodSlope: 0.4,
    rearSlope: 0.65,
    spoiler: true,
    caliper: 0x22262e,
  },
  radotin_110r: {
    id: 'radotin_110r',
    name: 'Radotín 110R',
    category: 'Retro Klasik',
    color: 0xd99b26, // Historic Rally Ochre
    maxSpeed: 52,
    accel: 26,
    brake: 36,
    turnRate: 2.65,
    grip: 7.1,
    driftGrip: 1.9,
    length: 4.2,
    width: 1.82,
    lowerH: 0.58,
    cabinH: 0.48,
    cabinLen: 2.0,
    cabinZ: -0.05,
    hoodSlope: 0.42,
    rearSlope: 0.62,
    spoiler: true,
    caliper: 0x333842,
  },
  klapice_4x4: {
    id: 'klapice_4x4',
    name: 'Klapice 4x4',
    category: 'Off-Road SUV',
    color: 0x2e4a3d, // British Forest Metallic
    maxSpeed: 48,
    accel: 25,
    brake: 35,
    turnRate: 2.2,
    grip: 8.8,
    driftGrip: 3.0,
    length: 4.8,
    width: 2.1,
    lowerH: 0.84,
    cabinH: 0.64,
    cabinLen: 2.95,
    cabinZ: -0.28,
    hoodSlope: 0.25,
    rearSlope: 0.16,
    suv: true,
    caliper: 0x444954,
  },
  policie: {
    id: 'policie',
    name: 'Policie ČR Interceptor',
    category: 'Zásahové',
    color: 0xcfd6de, // Czech Silver Metallic
    maxSpeed: 62,
    accel: 34,
    brake: 44,
    turnRate: 2.6,
    grip: 9.0,
    driftGrip: 2.5,
    length: 4.64,
    width: 1.96,
    lowerH: 0.66,
    cabinH: 0.54,
    cabinLen: 2.5,
    cabinZ: -0.08,
    hoodSlope: 0.44,
    rearSlope: 0.5,
    police: true,
    caliper: 0x0b4fc4,
  },
  vltava_arrow: {
    id: 'vltava_arrow',
    name: 'Vltava Arrow Člun',
    category: 'Speedboat',
    color: 0xf2f4f7,
    maxSpeed: 38,
    accel: 20,
    brake: 18,
    turnRate: 1.85,
    grip: 2.6,
    driftGrip: 1.6,
    length: 6.4,
    width: 2.45,
    isBoat: true,
  },
};

export const RESPRAY_COLORS = [0xb81d2b, 0x1b6ca8, 0xd95f1e, 0x2e4a3d, 0x262b33, 0xe8edf2, 0xd99b26, 0x5c6670];

/** Builds a clean convex trapezoidal greenhouse cabin (guaranteed visible glass from every angle!) */
function createCabinGeometry(wBot, wTop, h, lenBot, lenTopFront, lenTopBack) {
  const geo = new THREE.BoxGeometry(1, 1, 1, 1, 1, 1);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const isTop = y > 0;
    const isFront = z > 0;
    pos.setX(i, x * (isTop ? wTop : wBot));
    pos.setY(i, (y + 0.5) * h);
    if (isTop) {
      pos.setZ(i, isFront ? lenTopFront : -lenTopBack);
    } else {
      pos.setZ(i, z * lenBot);
    }
  }
  geo.computeVertexNormals();
  return geo;
}

export class VehicleSystem {
  constructor(scene, world, particles, audio, textures) {
    this.scene = scene;
    this.world = world;
    this.particles = particles;
    this.audio = audio;
    this.textures = textures;
    this.vehicles = [];

    this._wheelGeo = new THREE.CylinderGeometry(0.37, 0.37, 0.28, 20);
    this._wheelGeo.rotateZ(Math.PI / 2);
    this._tireMat = new THREE.MeshStandardMaterial({ color: 0x181a1f, roughness: 0.88, metalness: 0.05 });
    this._rimMat = new THREE.MeshStandardMaterial({ color: 0xcbd3dc, metalness: 0.9, roughness: 0.22 });
    this._discMat = new THREE.MeshStandardMaterial({ color: 0x555a62, metalness: 0.82, roughness: 0.35 });
    this._trimMat = new THREE.MeshStandardMaterial({ color: 0x1a1e24, metalness: 0.45, roughness: 0.52 });
    this._glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x0d1520,
      roughness: 0.05,
      metalness: 0.3,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      envMapIntensity: 2.2,
    });
    this._shadowMat = textures ? textures.createShadowBlobMaterial(0.52) : null;

    this.driftScore = 0;
    this.driftTimer = 0;
    this.onDriftBanked = null;

    this._spawnInitialParkedFleet();
  }

  _spawnInitialParkedFleet() {
    this.spawnVehicle('vltava_gt', -132, -135, Math.PI * 0.5, { color: 0xb81d2b });
    this.spawnVehicle('rado_rs', -132, -148, Math.PI * 0.5, { color: 0x1b6ca8 });
    this.spawnVehicle('radotin_110r', -46, -54, -Math.PI * 0.5, { color: 0xd99b26 });
    this.spawnVehicle('zbraslav_v8', -68, -50, 0, { color: 0xd95f1e });
    this.spawnVehicle('klapice_4x4', -105, 182, Math.PI * 0.25, { color: 0x2e4a3d });
    this.spawnVehicle('vltava_gt', 162, 74, Math.PI, { color: 0x262b33 });
    this.spawnVehicle('rado_rs', 210, 178, -Math.PI * 0.5, { color: 0xe8edf2 });
    this.spawnVehicle('policie', -40, -90, Math.PI * 0.5, { isParkedPolice: true });
    this.spawnVehicle('vltava_arrow', 112, 60, Math.PI, { color: 0xf2f4f7 });
  }

  _makePlateTexture(text = '1AB 4206') {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 32;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#f2f4f7';
    ctx.fillRect(0, 0, 128, 32);
    ctx.fillStyle = '#1246a6';
    ctx.fillRect(0, 0, 18, 32);
    ctx.fillStyle = '#15181e';
    ctx.font = 'bold 18px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 72, 17);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }

  _buildBoatMesh(spec, bodyMat, chassis) {
    const hull = new THREE.Mesh(new THREE.BoxGeometry(spec.width * 0.92, 0.85, spec.length * 0.78), bodyMat);
    hull.position.set(0, 0.22, -0.35);
    hull.castShadow = true;
    chassis.add(hull);

    const bow = new THREE.Mesh(new THREE.ConeGeometry(spec.width * 0.58, 2.5, 4), bodyMat);
    bow.rotation.x = Math.PI / 2;
    bow.rotation.z = Math.PI / 4;
    bow.scale.set(1.0, 1.0, 0.5);
    bow.position.set(0, 0.24, spec.length * 0.36);
    chassis.add(bow);

    const stripe = new THREE.Mesh(
      new THREE.BoxGeometry(spec.width * 0.95, 0.16, spec.length * 0.74),
      new THREE.MeshStandardMaterial({ color: 0x16385c, roughness: 0.28 })
    );
    stripe.position.set(0, 0.34, -0.3);
    chassis.add(stripe);

    const teak = new THREE.Mesh(
      new THREE.BoxGeometry(spec.width * 0.74, 0.14, spec.length * 0.62),
      new THREE.MeshStandardMaterial({ color: 0x7c5334, roughness: 0.78 })
    );
    teak.position.set(0, 0.66, -0.2);
    chassis.add(teak);

    const screenGeo = createCabinGeometry(spec.width * 0.72, spec.width * 0.62, 0.44, 1.45, 0.18, 0.75);
    const screen = new THREE.Mesh(screenGeo, this._glassMat);
    screen.position.set(0, 0.72, 0.55);
    chassis.add(screen);

    const motor = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.92, 0.72), this._trimMat);
    motor.position.set(0, 0.4, -spec.length * 0.48);
    chassis.add(motor);
  }

  spawnVehicle(typeId, x, z, rotY = 0, opts = {}) {
    const spec = VEHICLE_TYPES[typeId] || VEHICLE_TYPES.rado_rs;
    const color = opts.color ?? spec.color;

    const root = new THREE.Group();
    const chassis = new THREE.Group();
    root.add(chassis);

    const bodyMat = new THREE.MeshPhysicalMaterial({
      color,
      metalness: spec.isBoat ? 0.2 : spec.police ? 0.45 : 0.68,
      roughness: spec.isBoat ? 0.2 : 0.22,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      envMapIntensity: 1.85,
    });

    const tailMat = new THREE.MeshBasicMaterial({ color: 0xcc1824 });
    let sirenRed = null;
    let sirenBlue = null;
    let sirenLight = null;
    const wheels = [];

    if (spec.isBoat) {
      this._buildBoatMesh(spec, bodyMat, chassis);
    } else {
      const baseBottom = 0.36;
      const lowerTop = baseBottom + spec.lowerH;

      // 1. Main lower body belt (matte side skirt below)
      const skirt = new THREE.Mesh(new THREE.BoxGeometry(spec.width * 0.98, 0.14, spec.length * 0.96), this._trimMat);
      skirt.position.y = baseBottom + 0.04;
      chassis.add(skirt);

      const lowerBody = new THREE.Mesh(new THREE.BoxGeometry(spec.width, spec.lowerH, spec.length), bodyMat);
      lowerBody.position.y = baseBottom + spec.lowerH * 0.5;
      lowerBody.castShadow = true;
      lowerBody.receiveShadow = true;
      chassis.add(lowerBody);

      // Gently sloped hood bevel (sculpts nose profile cleanly!)
      const hoodGeo = createCabinGeometry(spec.width * 0.96, spec.width * 0.9, 0.11, spec.length * 0.34, spec.length * 0.15, spec.length * 0.17);
      const hood = new THREE.Mesh(hoodGeo, bodyMat);
      hood.position.set(0, lowerTop - 0.01, spec.length * 0.28);
      chassis.add(hood);

      // 2. Sculpted trapezoidal GLASS GREENHOUSE (100% visible windshields & side windows!)
      const halfCab = spec.cabinLen * 0.5;
      const cabGeo = createCabinGeometry(
        spec.width * 0.87,
        spec.width * 0.72,
        spec.cabinH,
        spec.cabinLen,
        halfCab - spec.hoodSlope,
        halfCab - spec.rearSlope
      );
      const cabinGlass = new THREE.Mesh(cabGeo, this._glassMat);
      cabinGlass.position.set(0, lowerTop, spec.cabinZ);
      cabinGlass.castShadow = true;
      chassis.add(cabinGlass);

      // 3. Body-colored roof panel cap sitting flush atop the glass greenhouse!
      const roofLen = (halfCab - spec.hoodSlope) + (halfCab - spec.rearSlope) + 0.08;
      const roofCenterZ = spec.cabinZ + ((halfCab - spec.hoodSlope) - (halfCab - spec.rearSlope)) * 0.5;
      const roofCap = new THREE.Mesh(new THREE.BoxGeometry(spec.width * 0.74, 0.09, roofLen), bodyMat);
      roofCap.position.set(0, lowerTop + spec.cabinH + 0.01, roofCenterZ);
      roofCap.castShadow = true;
      chassis.add(roofCap);

      // 4. Side mirrors
      for (const s of [-1, 1]) {
        const mir = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.12, 0.17), bodyMat);
        mir.position.set(s * (spec.width * 0.52), lowerTop + 0.08, spec.cabinZ + halfCab - 0.35);
        chassis.add(mir);
      }

      // 5. Recessed front bumper cooling intake, grille, rear diffuser & twin chrome exhausts
      const grille = new THREE.Mesh(new THREE.BoxGeometry(spec.width * 0.58, 0.22, 0.1), this._trimMat);
      grille.position.set(0, baseBottom + 0.22, spec.length * 0.5 + 0.01);
      const splitter = new THREE.Mesh(new THREE.BoxGeometry(spec.width * 0.94, 0.08, 0.18), this._trimMat);
      splitter.position.set(0, baseBottom + 0.04, spec.length * 0.5 + 0.02);
      const diffuser = new THREE.Mesh(new THREE.BoxGeometry(spec.width * 0.88, 0.16, 0.14), this._trimMat);
      diffuser.position.set(0, baseBottom + 0.08, -spec.length * 0.5 - 0.01);
      chassis.add(grille, splitter, diffuser);

      const exGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.22, 10);
      exGeo.rotateX(Math.PI / 2);
      for (const s of [-0.46, 0.46]) {
        const ex = new THREE.Mesh(exGeo, this._rimMat);
        ex.position.set(s, baseBottom + 0.09, -spec.length * 0.5 - 0.06);
        chassis.add(ex);
      }

      // Czech rear license plate
      const plate = new THREE.Mesh(
        new THREE.PlaneGeometry(0.54, 0.14),
        new THREE.MeshBasicMaterial({ map: this._makePlateTexture(spec.police ? 'POLICIE' : '1AB 4206') })
      );
      plate.position.set(0, baseBottom + 0.28, -spec.length * 0.5 - 0.02);
      plate.rotation.y = Math.PI;
      chassis.add(plate);

      // Sport rear wing spoiler
      if (spec.spoiler) {
        const wingY = lowerTop + 0.28;
        const wing = new THREE.Mesh(new THREE.BoxGeometry(spec.width * 0.92, 0.06, 0.3), this._trimMat);
        wing.position.set(0, wingY, -spec.length * 0.44);
        chassis.add(wing);
        for (const s of [-0.58, 0.58]) {
          const strut = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.26, 0.16), this._trimMat);
          strut.position.set(s, wingY - 0.14, -spec.length * 0.44);
          chassis.add(strut);
        }
      }

      // Authentic Policie ČR silver/blue/yellow livery & compact roof LED bar!
      if (spec.police) {
        const stripeBlue = new THREE.Mesh(
          new THREE.BoxGeometry(spec.width + 0.03, 0.22, spec.length * 0.88),
          new THREE.MeshStandardMaterial({ color: 0x0b48ad, roughness: 0.36 })
        );
        stripeBlue.position.set(0, baseBottom + 0.36, 0);
        const stripeYellow = new THREE.Mesh(
          new THREE.BoxGeometry(spec.width + 0.04, 0.07, spec.length * 0.89),
          new THREE.MeshStandardMaterial({ color: 0xe8c920, roughness: 0.4 })
        );
        stripeYellow.position.set(0, baseBottom + 0.2, 0);
        chassis.add(stripeBlue, stripeYellow);

        const barY = lowerTop + spec.cabinH + 0.09;
        const barBase = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.08, 0.3), this._trimMat);
        barBase.position.set(0, barY, roofCenterZ);
        sirenBlue = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.12, 0.26), new THREE.MeshBasicMaterial({ color: 0x2490ff }));
        sirenBlue.position.set(-0.28, barY + 0.08, roofCenterZ);
        sirenRed = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.12, 0.26), new THREE.MeshBasicMaterial({ color: 0xff2244 }));
        sirenRed.position.set(0.28, barY + 0.08, roofCenterZ);
        sirenLight = new THREE.PointLight(0x2490ff, 0, 26, 1.5);
        sirenLight.position.set(0, barY + 0.7, roofCenterZ);
        chassis.add(barBase, sirenBlue, sirenRed, sirenLight);
      }

      // Sculpted LED Headlights & Taillights
      const headMat = new THREE.MeshBasicMaterial({ color: 0xfff8ea });
      for (const s of [-1, 1]) {
        const hl = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.11, 0.08), headMat);
        hl.position.set(s * (spec.width * 0.34), lowerTop - 0.15, spec.length * 0.5 + 0.01);
        chassis.add(hl);
      }
      const tl = new THREE.Mesh(new THREE.BoxGeometry(spec.width * 0.84, 0.1, 0.08), tailMat);
      tl.position.set(0, lowerTop - 0.14, -spec.length * 0.5 - 0.01);
      chassis.add(tl);

      // Detailed Alloy Wheels with dark brake rotor & painted caliper!
      const wx = spec.width * 0.49;
      const wz = spec.length * 0.32;
      const calMat = new THREE.MeshStandardMaterial({ color: spec.caliper || 0xd92b3a, roughness: 0.35 });
      for (const [px, py, pz, isFront] of [
        [-wx, 0.37, wz, true],
        [wx, 0.37, wz, true],
        [-wx, 0.37, -wz, false],
        [wx, 0.37, -wz, false],
      ]) {
        // Dark wheel-well backing arch inside chassis
        const well = new THREE.Mesh(new THREE.CylinderGeometry(0.43, 0.43, 0.22, 16), this._trimMat);
        well.rotation.z = Math.PI / 2;
        well.position.set(px * 0.86, py + 0.03, pz);
        chassis.add(well);

        const pivot = new THREE.Group();
        pivot.position.set(px, py, pz);
        const tire = new THREE.Mesh(this._wheelGeo, this._tireMat);
        const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.3, 14), this._discMat);
        disc.rotation.z = Math.PI / 2;
        const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.32, 6), this._rimMat);
        rim.rotation.z = Math.PI / 2;
        const cal = new THREE.Mesh(new THREE.BoxGeometry(0.31, 0.12, 0.1), calMat);
        cal.position.set(0, 0.08, 0.14);
        tire.add(disc, rim);
        pivot.add(tire, cal);
        root.add(pivot);
        wheels.push({ pivot, mesh: tire, isFront });
      }

      if (this._shadowMat) {
        const sh = new THREE.Mesh(new THREE.PlaneGeometry(spec.width * 1.28, spec.length * 1.2), this._shadowMat);
        sh.rotation.x = -Math.PI / 2;
        sh.position.y = 0.035;
        root.add(sh);
      }
    }

    // Calibrated crisp SpotLight headlight beam (NO cartoonish bumper cone!)
    const headBeam = new THREE.SpotLight(0xfff1d6, 0, 56, Math.PI * 0.26, 0.55, 1.5);
    headBeam.position.set(0, 0.88, spec.length * 0.48);
    const beamTarget = new THREE.Object3D();
    beamTarget.position.set(0, -1.2, spec.length * 0.5 + 24);
    chassis.add(headBeam, beamTarget);
    headBeam.target = beamTarget;

    const sy = spec.isBoat ? RIVERS.waterY + 0.16 : Math.max(0, getSurfaceHeight(x, z));
    root.position.set(x, sy, z);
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
      driver: null,
      trafficIdx: opts.trafficIdx || 0,
      _skidTimer: 0,
    };
    this.vehicles.push(veh);
    return veh;
  }

  removeVehicle(veh) {
    this.scene.remove(veh.root);
    const i = this.vehicles.indexOf(veh);
    if (i >= 0) this.vehicles.splice(i, 1);
  }

  findNearestVehicle(pos, maxDist = 6.5) {
    let best = null;
    let bestD = maxDist;
    for (const v of this.vehicles) {
      const d = v.root.position.distanceTo(pos);
      const limit = v.spec.isBoat ? Math.max(maxDist, 10.5) : maxDist;
      if (d < limit && d < bestD + (v.spec.isBoat ? 4 : 0)) {
        bestD = d;
        best = v;
      }
    }
    return best;
  }

  resprayVehicle(veh, colorHex = null) {
    const nextColor = colorHex ?? RESPRAY_COLORS[Math.floor(Math.random() * RESPRAY_COLORS.length)];
    veh.bodyMat.color.setHex(nextColor);
    veh.hp = 100;
    veh.nitro = 100;
    this.particles.emitSparks(veh.root.position.clone().add(new THREE.Vector3(0, 1.2, 0)), 18, 0xffd166);
  }

  updatePlayerVehicle(veh, dt, input, atmosphereNightFactor, onStuntLand) {
    const spec = veh.spec;
    const forward = new THREE.Vector3(Math.sin(veh.root.rotation.y), 0, Math.cos(veh.root.rotation.y));
    const right = new THREE.Vector3(Math.cos(veh.root.rotation.y), 0, -Math.sin(veh.root.rotation.y));

    const fwdSpeed = veh.vel.dot(forward);
    const latSpeed = veh.vel.dot(right);
    const throttle = (input.forward ? 1 : 0) - (input.backward ? 1 : 0);
    const steerInput = (input.left ? 1 : 0) - (input.right ? 1 : 0);
    const handbrake = !spec.isBoat && !!input.handbrake;
    const wantsNitro = !!input.nitro && throttle > 0 && veh.nitro > 4;

    veh.usingNitro = wantsNitro;
    veh.nitro = wantsNitro ? Math.max(0, veh.nitro - dt * 26) : Math.min(100, veh.nitro + dt * 10);

    const maxSpd = spec.maxSpeed * (wantsNitro ? 1.32 : 1.0);
    if (veh.grounded) {
      if (throttle > 0) {
        const accelForce = spec.accel * (wantsNitro ? 1.75 : 1.0) * (1 - Math.max(0, fwdSpeed / maxSpd) * 0.72);
        veh.vel.addScaledVector(forward, accelForce * dt);
      } else if (throttle < 0) {
        if (fwdSpeed > 2) veh.vel.addScaledVector(forward, -spec.brake * dt);
        else {
          veh.vel.addScaledVector(forward, -spec.accel * 0.55 * dt);
          if (veh.vel.dot(forward) < -18) veh.vel.addScaledVector(forward, -18 - veh.vel.dot(forward));
        }
      } else {
        veh.vel.multiplyScalar(Math.max(0, 1 - dt * (spec.isBoat ? 1.4 : 0.92)));
      }

      const targetSteer = steerInput * 0.52;
      veh.steer += (targetSteer - veh.steer) * Math.min(1, dt * 12);
      const speedFactor = spec.isBoat ? Math.min(1, Math.abs(fwdSpeed) / 4.5 + 0.25) : Math.min(1, Math.abs(fwdSpeed) / 7.5);
      const dirSign = fwdSpeed >= -0.5 ? 1 : -1;
      const driftBoost = handbrake ? 1.36 : 1.0;
      veh.root.rotation.y += steerInput * spec.turnRate * driftBoost * speedFactor * dirSign * dt;

      const grip = handbrake ? spec.driftGrip : spec.grip;
      const newLat = latSpeed * Math.max(0, 1 - grip * dt);
      const newFwd = veh.vel.dot(forward) * (handbrake ? Math.max(0, 1 - dt * 1.05) : 1);
      veh.vel.copy(forward).multiplyScalar(newFwd).addScaledVector(right, newLat);
      veh.drifting = !spec.isBoat && ((handbrake && Math.abs(fwdSpeed) > 8) || Math.abs(latSpeed) > 6.0);
    }

    if (spec.isBoat) {
      const nextX = veh.root.position.x + veh.vel.x * dt;
      const nextZ = veh.root.position.z + veh.vel.z * dt;
      if (isNavigableRiver(nextX, nextZ, 2.8)) {
        veh.root.position.x = nextX;
        veh.root.position.z = nextZ;
      } else {
        veh.vel.multiplyScalar(-0.25);
        this.audio.playCrash(0.25);
      }
      veh.speed = veh.vel.length();
      const t = performance.now() * 0.0028;
      veh.root.position.y = RIVERS.waterY + 0.22 + Math.sin(t * 1.4) * 0.14;
      veh.chassis.rotation.x = THREE.MathUtils.clamp(-throttle * 0.08 - (veh.speed / spec.maxSpeed) * 0.07, -0.15, 0.08);
      veh.chassis.rotation.z = THREE.MathUtils.clamp(-steerInput * 0.12 * (veh.speed / 24), -0.16, 0.16);
      if (veh.speed > 4 && Math.random() < 0.72) {
        this.particles.emitWake(
          veh.root.position.clone().addScaledVector(forward, -spec.length * 0.48),
          forward.clone().negate()
        );
      }
      veh.headBeam.intensity = atmosphereNightFactor > 0.35 ? 38 : 0;
      if (input.hornJustPressed) this.audio.playHorn();
      return;
    }

    veh.root.position.x += veh.vel.x * dt;
    veh.root.position.z += veh.vel.z * dt;

    const col = this.world.resolveCircleCollision(veh.root.position, spec.width * 0.62);
    if (col.hit) {
      const impact = Math.abs(veh.vel.x * col.nx + veh.vel.z * col.nz);
      if (impact > 6.5) {
        this.audio.playCrash(Math.min(1, impact / 26));
        this.particles.emitSparks(veh.root.position.clone().add(new THREE.Vector3(0, 0.8, 0)), 10);
        veh.hp = Math.max(8, veh.hp - impact * 0.42);
      }
      const dot = veh.vel.x * col.nx + veh.vel.z * col.nz;
      if (dot < 0) {
        veh.vel.x -= col.nx * dot * 1.35;
        veh.vel.z -= col.nz * dot * 1.35;
        veh.vel.multiplyScalar(0.76);
      }
    }

    const groundY = getSurfaceHeight(veh.root.position.x, veh.root.position.z);
    const wasGrounded = veh.grounded;
    const prevY = veh.root.position.y;

    if (veh.grounded && groundY < prevY - 0.5 && Math.abs(fwdSpeed) > 15) {
      veh.grounded = false;
      veh.vy = Math.min(14.5, Math.abs(fwdSpeed) * 0.25);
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
        if (veh.airTime > 0.68 && onStuntLand) {
          const dist = Math.round(veh.root.position.distanceTo(veh.airStartPos));
          if (dist >= 15) onStuntLand(dist, veh.airTime);
        }
        veh.airTime = 0;
      }
    } else {
      if (groundY > veh.root.position.y + 0.05) veh.root.position.y = Math.min(groundY, veh.root.position.y + 18 * dt);
      else veh.root.position.y += (groundY - veh.root.position.y) * Math.min(1, dt * 18);
      if (wasGrounded && prevY - groundY > 1.1 && Math.abs(fwdSpeed) > 12) {
        veh.grounded = false;
        veh.vy = Math.min(12, Math.abs(fwdSpeed) * 0.23);
        veh.airTime = 0;
        veh.airStartPos.copy(veh.root.position);
      }
    }

    if (isInWater(veh.root.position.x, veh.root.position.z) && veh.root.position.y <= RIVERS.waterY + 0.35) {
      this.particles.emitSparks(veh.root.position.clone(), 10, 0x8be4ff);
      veh.vel.multiplyScalar(0.2);
      if (veh.root.position.x > 60 && veh.root.position.x < 130) veh.root.position.x = veh.root.position.x < 95 ? 54 : 138;
      else veh.root.position.z = veh.root.position.z < 95 ? 60 : 132;
      veh.root.position.y = 0.5;
    }

    veh.speed = veh.vel.length();

    if (veh.drifting && veh.grounded && veh.speed > 10) {
      this.driftScore += Math.round(veh.speed * dt * 14);
      this.driftTimer = 1.6;
    } else if (this.driftTimer > 0) {
      this.driftTimer -= dt;
      if (this.driftTimer <= 0 && this.driftScore >= 200) {
        this.onDriftBanked?.(this.driftScore, Math.min(2000, Math.round(this.driftScore * 0.4)));
        this.driftScore = 0;
      } else if (this.driftTimer <= 0) this.driftScore = 0;
    }

    const targetRoll = THREE.MathUtils.clamp(-steerInput * (fwdSpeed / 38) * 0.085, -0.09, 0.09);
    const targetPitch = THREE.MathUtils.clamp(
      (throttle > 0 ? -0.04 : throttle < 0 && fwdSpeed > 3 ? 0.06 : 0) + (wantsNitro ? -0.035 : 0),
      -0.08,
      0.075
    );
    veh.chassis.rotation.z += (targetRoll - veh.chassis.rotation.z) * Math.min(1, dt * 9);
    veh.chassis.rotation.x += (targetPitch - veh.chassis.rotation.x) * Math.min(1, dt * 9);

    // Balanced realistic headlights (never blows out the asphalt!)
    veh.headBeam.intensity = atmosphereNightFactor > 0.3 ? 32 + atmosphereNightFactor * 36 : 0;
    veh.tailMat.color.setHex(throttle < 0 || handbrake ? 0xff2b38 : 0x8f1018);

    if (veh.drifting && veh.grounded) {
      const rearPos = veh.root.position.clone().addScaledVector(forward, -spec.length * 0.36);
      const wl = rearPos.clone().addScaledVector(right, spec.width * 0.44);
      const wr = rearPos.clone().addScaledVector(right, -spec.width * 0.44);
      if (Math.random() < 0.72) {
        this.particles.emitDriftSmoke(wl);
        this.particles.emitDriftSmoke(wr);
      }
      veh._skidTimer -= dt;
      if (veh._skidTimer <= 0) {
        veh._skidTimer = 0.045;
        this.particles.addSkidMark(wl, veh.root.rotation.y, 1.35);
        this.particles.addSkidMark(wr, veh.root.rotation.y, 1.35);
      }
    }

    if (wantsNitro) {
      const exh = veh.root.position
        .clone()
        .addScaledVector(forward, -spec.length * 0.54)
        .add(new THREE.Vector3(0, 0.42, 0));
      this.particles.emitNitroFlame(exh, forward.clone().negate());
    }

    if (veh.hp < 40 && Math.random() < 0.32) {
      const hood = veh.root.position.clone().addScaledVector(forward, spec.length * 0.34).add(new THREE.Vector3(0, 0.9, 0));
      this.particles.emitEngineSmoke(hood, veh.hp < 22);
    }

    if (input.hornJustPressed) {
      this.audio.playHorn();
      if (veh.spec.police) veh.sirenOn = !veh.sirenOn;
    }

    this._animateWheels(veh, fwdSpeed, dt);
  }

  _animateWheels(veh, fwdSpeed, dt) {
    for (const w of veh.wheels) {
      w.mesh.rotation.x += (fwdSpeed / 0.37) * dt;
      if (w.isFront) w.pivot.rotation.y = veh.steer;
    }
  }

  updateAll(dt, elapsed, playerVehicle) {
    const flash = Math.floor(elapsed * 9) % 2 === 0;
    for (const v of this.vehicles) {
      if (v !== playerVehicle) v.headBeam.intensity = 0;
      if (v.spec.police) {
        if (v.sirenOn) {
          v.sirenBlue.material.color.setHex(flash ? 0x2c9eff : 0x061b33);
          v.sirenRed.material.color.setHex(flash ? 0x330610 : 0xff2244);
          v.sirenLight.color.setHex(flash ? 0x2c9eff : 0xff2244);
          v.sirenLight.intensity = 28;
        } else {
          v.sirenBlue.material.color.setHex(0x114488);
          v.sirenRed.material.color.setHex(0x771122);
          v.sirenLight.intensity = 0;
        }
      }
      if (v.spec.isBoat && v !== playerVehicle) {
        v.root.position.y = RIVERS.waterY + 0.25 + Math.sin(elapsed * 2.2 + v.root.position.z) * 0.1;
      }
    }

    if (playerVehicle && !playerVehicle.spec.isBoat) {
      const pPos = playerVehicle.root.position;
      for (const other of this.vehicles) {
        if (other === playerVehicle || other.spec.isBoat) continue;
        const dx = pPos.x - other.root.position.x;
        const dz = pPos.z - other.root.position.z;
        const dSq = dx * dx + dz * dz;
        const minD = 3.2;
        if (dSq < minD * minD && dSq > 0.001) {
          const d = Math.sqrt(dSq);
          const nx = dx / d;
          const nz = dz / d;
          const push = (minD - d) * 0.55;
          pPos.x += nx * push;
          pPos.z += nz * push;
          other.root.position.x -= nx * push;
          other.root.position.z -= nz * push;
          if (playerVehicle.speed > 9) {
            this.audio.playCrash(Math.min(1, playerVehicle.speed / 34));
            this.particles.emitSparks(pPos.clone().add(new THREE.Vector3(-nx, 0.9, -nz)), 8);
            playerVehicle.vel.multiplyScalar(0.84);
          }
        }
      }
    }
  }
}
