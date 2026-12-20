import * as THREE from 'three';
import { getSurfaceHeight, isInWater, isNavigableRiver, RIVERS } from '../world/WorldConfig.js';

/**
 * Vehicle Archetypes — Sculpted ExtrudeGeometry Clearcoat Vehicles + Drivable Speedboat!
 */
export const VEHICLE_TYPES = {
  vltava_gt: {
    id: 'vltava_gt',
    name: 'Vltava GT',
    category: 'Hypercar',
    color: 0xff2e7a,
    underglow: 0x2ee6d6,
    maxSpeed: 68, // ~245 km/h
    accel: 36,
    brake: 45,
    turnRate: 2.45,
    grip: 7.8,
    driftGrip: 2.0,
    length: 4.65,
    width: 2.1,
    height: 1.15,
    spoiler: true,
    profile: 'super',
  },
  rado_rs: {
    id: 'rado_rs',
    name: 'Rado RS Sportback',
    category: 'Czech Sport',
    color: 0x00d1b2,
    underglow: null,
    maxSpeed: 56, // ~202 km/h
    accel: 29,
    brake: 40,
    turnRate: 2.5,
    grip: 8.4,
    driftGrip: 2.4,
    length: 4.6,
    width: 1.94,
    height: 1.38,
    spoiler: false,
    profile: 'sedan',
  },
  zbraslav_v8: {
    id: 'zbraslav_v8',
    name: 'Zbraslav V8 Drift',
    category: 'Muscle Coupe',
    color: 0xff8c2b,
    underglow: 0xff9e44,
    maxSpeed: 61, // ~220 km/h
    accel: 33,
    brake: 38,
    turnRate: 2.58,
    grip: 6.1,
    driftGrip: 1.65,
    length: 4.75,
    width: 2.05,
    height: 1.32,
    spoiler: true,
    profile: 'muscle',
  },
  radotin_110r: {
    id: 'radotin_110r',
    name: 'Radotín 110R',
    category: 'Retro Klasik',
    color: 0xf4c430,
    underglow: null,
    maxSpeed: 52, // ~187 km/h
    accel: 26,
    brake: 36,
    turnRate: 2.65,
    grip: 7.1,
    driftGrip: 1.9,
    length: 4.25,
    width: 1.82,
    height: 1.32,
    spoiler: true,
    profile: 'coupe',
  },
  klapice_4x4: {
    id: 'klapice_4x4',
    name: 'Klapice 4x4',
    category: 'Off-Road SUV',
    color: 0x3b6990,
    underglow: null,
    maxSpeed: 48, // ~173 km/h
    accel: 25,
    brake: 35,
    turnRate: 2.2,
    grip: 8.8,
    driftGrip: 3.0,
    length: 4.85,
    width: 2.12,
    height: 1.78,
    spoiler: false,
    suv: true,
    profile: 'suv',
  },
  policie: {
    id: 'policie',
    name: 'Policie ČR Interceptor',
    category: 'Zásahové',
    color: 0xe3e8f0,
    underglow: null,
    maxSpeed: 62, // ~223 km/h
    accel: 34,
    brake: 44,
    turnRate: 2.6,
    grip: 9.0,
    driftGrip: 2.5,
    length: 4.68,
    width: 1.98,
    height: 1.42,
    police: true,
    profile: 'sedan',
  },
  vltava_arrow: {
    id: 'vltava_arrow',
    name: 'Vltava Arrow Člun',
    category: 'Speedboat',
    color: 0xf4f8fc,
    underglow: 0x2ee6d6,
    maxSpeed: 38, // ~137 km/h on river!
    accel: 20,
    brake: 18,
    turnRate: 1.85,
    grip: 2.6,
    driftGrip: 1.6,
    length: 6.4,
    width: 2.45,
    height: 1.35,
    isBoat: true,
    profile: 'boat',
  },
};

export const RESPRAY_COLORS = [0xff2e7a, 0x00d1b2, 0x2ee6d6, 0xff8c2b, 0xa29bfe, 0xf4c430, 0xf0f4f8, 0xe84152];

function createProfileShape(kind, length) {
  const half = length * 0.5;
  const s = new THREE.Shape();
  if (kind === 'super') {
    s.moveTo(-half, 0.32);
    s.lineTo(-half + 0.08, 0.92);
    s.lineTo(-half + 0.95, 1.02);
    s.lineTo(-0.75, 1.24);
    s.lineTo(0.45, 1.22);
    s.lineTo(1.25, 0.88);
    s.lineTo(half - 0.12, 0.72);
    s.lineTo(half, 0.36);
    s.closePath();
  } else if (kind === 'muscle') {
    s.moveTo(-half, 0.34);
    s.lineTo(-half + 0.05, 0.96);
    s.lineTo(-1.15, 1.06);
    s.lineTo(-0.65, 1.38);
    s.lineTo(0.55, 1.38);
    s.lineTo(1.25, 0.98);
    s.lineTo(half - 0.06, 0.88);
    s.lineTo(half, 0.38);
    s.closePath();
  } else if (kind === 'suv') {
    s.moveTo(-half, 0.42);
    s.lineTo(-half + 0.05, 1.18);
    s.lineTo(-half + 0.28, 1.78);
    s.lineTo(0.95, 1.78);
    s.lineTo(1.42, 1.18);
    s.lineTo(half - 0.06, 1.08);
    s.lineTo(half, 0.46);
    s.closePath();
  } else if (kind === 'coupe') {
    s.moveTo(-half, 0.34);
    s.lineTo(-half + 0.1, 0.86);
    s.lineTo(-1.1, 0.96);
    s.lineTo(-0.48, 1.32);
    s.lineTo(0.5, 1.32);
    s.lineTo(1.12, 0.92);
    s.lineTo(half - 0.1, 0.76);
    s.lineTo(half, 0.34);
    s.closePath();
  } else {
    // Modern Czech sportback sedan
    s.moveTo(-half, 0.34);
    s.lineTo(-half + 0.08, 0.95);
    s.lineTo(-1.25, 1.02);
    s.lineTo(-0.72, 1.44);
    s.lineTo(0.65, 1.44);
    s.lineTo(1.28, 0.98);
    s.lineTo(half - 0.08, 0.84);
    s.lineTo(half, 0.36);
    s.closePath();
  }
  return s;
}

export class VehicleSystem {
  constructor(scene, world, particles, audio, textures) {
    this.scene = scene;
    this.world = world;
    this.particles = particles;
    this.audio = audio;
    this.textures = textures;
    this.vehicles = [];

    this._wheelGeo = new THREE.CylinderGeometry(0.38, 0.38, 0.3, 18);
    this._wheelGeo.rotateZ(Math.PI / 2);
    this._tireMat = new THREE.MeshStandardMaterial({ color: 0x15171d, roughness: 0.84 });
    this._rimMat = new THREE.MeshStandardMaterial({ color: 0xd9e1ec, metalness: 0.92, roughness: 0.16 });
    this._trimMat = new THREE.MeshStandardMaterial({ color: 0x141821, metalness: 0.55, roughness: 0.38 });
    this._glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x0e1826,
      roughness: 0.06,
      metalness: 0.25,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.86,
    });
    this._beamGeo = new THREE.ConeGeometry(2.6, 12, 12, 1, true);
    this._beamGeo.rotateX(Math.PI / 2);
    this._beamMat = new THREE.MeshBasicMaterial({
      color: 0xfff0cc,
      transparent: true,
      opacity: 0.085,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    this._shadowMat = textures ? textures.createShadowBlobMaterial(0.46) : null;

    // Live drift combo state
    this.driftScore = 0;
    this.driftTimer = 0;
    this.onDriftBanked = null;

    this._spawnInitialParkedFleet();
  }

  _spawnInitialParkedFleet() {
    this.spawnVehicle('vltava_gt', -132, -135, Math.PI * 0.5, { color: 0xff2e7a, isHero: true });
    this.spawnVehicle('rado_rs', -132, -148, Math.PI * 0.5, { color: 0x00d1b2, isHero: true });
    this.spawnVehicle('radotin_110r', -46, -54, -Math.PI * 0.5, { color: 0xf4c430 });
    this.spawnVehicle('zbraslav_v8', -68, -50, 0, { color: 0xff8c2b });
    this.spawnVehicle('klapice_4x4', -105, 182, Math.PI * 0.25, { color: 0x3b6990 });
    this.spawnVehicle('vltava_gt', 162, 74, Math.PI, { color: 0x2ee6d6 });
    this.spawnVehicle('rado_rs', 210, 178, -Math.PI * 0.5, { color: 0xa29bfe });
    this.spawnVehicle('policie', -40, -90, Math.PI * 0.5, { isParkedPolice: true });
    // Moored drivable speedboat right at Marina Soutok!
    this.spawnVehicle('vltava_arrow', 112, 60, Math.PI, { color: 0xf4f8fc });
  }

  _makePlateTexture(text = '1AB 4206') {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 32;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#f4f6f9';
    ctx.fillRect(0, 0, 128, 32);
    ctx.fillStyle = '#1246a6';
    ctx.fillRect(0, 0, 18, 32);
    ctx.fillStyle = '#111';
    ctx.font = 'bold 18px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 72, 17);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }

  _buildBoatMesh(spec, bodyMat, root, chassis) {
    const hull = new THREE.Mesh(
      new THREE.BoxGeometry(spec.width * 0.92, 0.9, spec.length * 0.78),
      bodyMat
    );
    hull.position.set(0, 0.2, -0.35);
    hull.castShadow = true;
    chassis.add(hull);

    // Tapered bow prow pointing +Z
    const bow = new THREE.Mesh(new THREE.ConeGeometry(spec.width * 0.58, 2.5, 4), bodyMat);
    bow.rotation.x = Math.PI / 2;
    bow.rotation.z = Math.PI / 4;
    bow.scale.set(1.0, 1.0, 0.52);
    bow.position.set(0, 0.22, spec.length * 0.36);
    chassis.add(bow);

    // Vice teal stripe + teak deck
    const stripe = new THREE.Mesh(
      new THREE.BoxGeometry(spec.width * 0.96, 0.22, spec.length * 0.75),
      new THREE.MeshStandardMaterial({ color: 0xff4b8b, roughness: 0.25 })
    );
    stripe.position.set(0, 0.32, -0.3);
    chassis.add(stripe);

    const teak = new THREE.Mesh(
      new THREE.BoxGeometry(spec.width * 0.74, 0.14, spec.length * 0.62),
      new THREE.MeshStandardMaterial({ color: 0x8b5d38, roughness: 0.75 })
    );
    teak.position.set(0, 0.68, -0.2);
    chassis.add(teak);

    // Wrap-around sport windshield
    const screen = new THREE.Mesh(new THREE.BoxGeometry(spec.width * 0.72, 0.55, 1.35), this._glassMat);
    screen.position.set(0, 0.96, 0.45);
    screen.rotation.x = -0.32;
    chassis.add(screen);

    // Outboard motor + nav lights
    const motor = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.95, 0.75), this._trimMat);
    motor.position.set(0, 0.4, -spec.length * 0.48);
    chassis.add(motor);

    const navPort = new THREE.Mesh(new THREE.SphereGeometry(0.09, 6, 6), new THREE.MeshBasicMaterial({ color: 0xff2b48 }));
    navPort.position.set(-spec.width * 0.45, 0.72, 1.2);
    const navStar = new THREE.Mesh(new THREE.SphereGeometry(0.09, 6, 6), new THREE.MeshBasicMaterial({ color: 0x22ee77 }));
    navStar.position.set(spec.width * 0.45, 0.72, 1.2);
    chassis.add(navPort, navStar);
    void root;
  }

  spawnVehicle(typeId, x, z, rotY = 0, opts = {}) {
    const spec = VEHICLE_TYPES[typeId] || VEHICLE_TYPES.rado_rs;
    const color = opts.color ?? spec.color;

    const root = new THREE.Group();
    const chassis = new THREE.Group();
    root.add(chassis);

    const bodyMat = new THREE.MeshPhysicalMaterial({
      color,
      metalness: spec.police || spec.isBoat ? 0.38 : 0.74,
      roughness: spec.isBoat ? 0.16 : 0.2,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
    });

    const tailMat = new THREE.MeshBasicMaterial({ color: 0xff2233 });
    let sirenRed = null;
    let sirenBlue = null;
    let sirenLight = null;
    let beamCone = null;
    const wheels = [];

    if (spec.isBoat) {
      this._buildBoatMesh(spec, bodyMat, root, chassis);
    } else {
      // Sculpted ExtrudeGeometry aerodynamic car body (aligned along +Z!)
      const shape = createProfileShape(spec.profile || 'sedan', spec.length);
      const extrudeGeo = new THREE.ExtrudeGeometry(shape, {
        depth: spec.width - 0.24,
        bevelEnabled: true,
        bevelThickness: 0.12,
        bevelSize: 0.09,
        bevelSegments: 2,
      });
      extrudeGeo.translate(0, 0, -(spec.width - 0.24) * 0.5);
      extrudeGeo.rotateY(-Math.PI / 2); // Maps shape +X -> world +Z!
      const body = new THREE.Mesh(extrudeGeo, bodyMat);
      body.castShadow = true;
      body.receiveShadow = true;
      chassis.add(body);

      // Sleek wrap-around dark glass greenhouse band
      const cabLen = spec.suv ? spec.length * 0.58 : spec.profile === 'super' ? spec.length * 0.44 : spec.length * 0.48;
      const cabH = spec.suv ? 0.5 : 0.36;
      const cabY = spec.suv ? 1.44 : spec.profile === 'super' ? 1.0 : 1.18;
      const cabZ = spec.profile === 'super' ? 0.08 : -0.05;
      const glass = new THREE.Mesh(new THREE.BoxGeometry(spec.width * 0.88, cabH, cabLen), this._glassMat);
      glass.position.set(0, cabY, cabZ);
      chassis.add(glass);

      // Side mirrors
      for (const s of [-1, 1]) {
        const mir = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.12, 0.18), bodyMat);
        mir.position.set(s * (spec.width * 0.54), cabY - 0.16, cabLen * 0.36);
        chassis.add(mir);
      }

      // Front splitter & grille + twin exhaust pipes
      const splitter = new THREE.Mesh(new THREE.BoxGeometry(spec.width * 0.9, 0.1, 0.26), this._trimMat);
      splitter.position.set(0, 0.36, spec.length * 0.5 + 0.02);
      const grille = new THREE.Mesh(new THREE.BoxGeometry(spec.width * 0.64, 0.22, 0.12), this._trimMat);
      grille.position.set(0, 0.56, spec.length * 0.5 + 0.04);
      chassis.add(splitter, grille);

      const exGeo = new THREE.CylinderGeometry(0.065, 0.065, 0.24, 8);
      exGeo.rotateX(Math.PI / 2);
      for (const s of [-0.45, 0.45]) {
        const ex = new THREE.Mesh(exGeo, this._rimMat);
        ex.position.set(s, 0.36, -spec.length * 0.5 - 0.06);
        chassis.add(ex);
      }

      // Rear license plate (Czech style!)
      const plate = new THREE.Mesh(
        new THREE.PlaneGeometry(0.56, 0.15),
        new THREE.MeshBasicMaterial({ map: this._makePlateTexture(spec.police ? 'POLICIE' : '1AB 4206') })
      );
      plate.position.set(0, 0.54, -spec.length * 0.5 - 0.09);
      plate.rotation.y = Math.PI;
      chassis.add(plate);

      // Sport rear wing spoiler
      if (spec.spoiler) {
        const wingY = spec.profile === 'super' ? 1.12 : 1.18;
        const wing = new THREE.Mesh(new THREE.BoxGeometry(spec.width * 0.94, 0.07, 0.34), this._trimMat);
        wing.position.set(0, wingY, -spec.length * 0.44);
        chassis.add(wing);
        for (const s of [-0.62, 0.62]) {
          const strut = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.28, 0.18), this._trimMat);
          strut.position.set(s, wingY - 0.15, -spec.length * 0.44);
          chassis.add(strut);
        }
      }

      // Optional subtle Vice neon underglow bar!
      if (spec.underglow) {
        const ug = new THREE.Mesh(
          new THREE.PlaneGeometry(spec.width * 0.85, spec.length * 0.72),
          new THREE.MeshBasicMaterial({
            color: spec.underglow,
            transparent: true,
            opacity: 0.42,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            side: THREE.DoubleSide,
          })
        );
        ug.rotation.x = -Math.PI / 2;
        ug.position.y = 0.08;
        root.add(ug);
      }

      // Policie ČR iconic blue/yellow Czech livery + flashing LED rooftop bar!
      if (spec.police) {
        const stripeBlue = new THREE.Mesh(
          new THREE.BoxGeometry(spec.width + 0.05, 0.22, spec.length * 0.88),
          new THREE.MeshStandardMaterial({ color: 0x0b4fc4, roughness: 0.32 })
        );
        stripeBlue.position.set(0, 0.74, 0);
        const stripeYellow = new THREE.Mesh(
          new THREE.BoxGeometry(spec.width + 0.06, 0.09, spec.length * 0.89),
          new THREE.MeshBasicMaterial({ color: 0xffe600 })
        );
        stripeYellow.position.set(0, 0.57, 0);
        chassis.add(stripeBlue, stripeYellow);

        const barY = 1.54;
        const barBase = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.12, 0.34), this._trimMat);
        barBase.position.set(0, barY, 0.05);
        sirenBlue = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.17, 0.3), new THREE.MeshBasicMaterial({ color: 0x2490ff }));
        sirenBlue.position.set(-0.3, barY + 0.11, 0.05);
        sirenRed = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.17, 0.3), new THREE.MeshBasicMaterial({ color: 0xff2244 }));
        sirenRed.position.set(0.3, barY + 0.11, 0.05);
        sirenLight = new THREE.PointLight(0x2490ff, 0, 34, 1.6);
        sirenLight.position.set(0, 2.5, 0);
        chassis.add(barBase, sirenBlue, sirenRed, sirenLight);
      }

      // LED DRL Headlights & Full-width Cyberpunk Taillight Bar
      const headMat = new THREE.MeshBasicMaterial({ color: 0xf6fcff });
      for (const side of [-1, 1]) {
        const hl = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.14, 0.12), headMat);
        hl.position.set(side * (spec.width * 0.34), 0.72, spec.length * 0.5 + 0.03);
        chassis.add(hl);
      }
      const tl = new THREE.Mesh(new THREE.BoxGeometry(spec.width * 0.86, 0.12, 0.12), tailMat);
      tl.position.set(0, 0.76, -spec.length * 0.5 - 0.03);
      chassis.add(tl);

      // Volumetric soft headlight cone (visible at dusk/night for player vehicle)
      beamCone = new THREE.Mesh(this._beamGeo, this._beamMat);
      beamCone.position.set(0, 0.58, spec.length * 0.5 + 6.0);
      beamCone.visible = false;
      chassis.add(beamCone);

      // 4 Articulated Wheels with alloy rims
      const wx = spec.width * 0.49;
      const wz = spec.length * 0.32;
      for (const [px, py, pz, isFront] of [
        [-wx, 0.38, wz, true],
        [wx, 0.38, wz, true],
        [-wx, 0.38, -wz, false],
        [wx, 0.38, -wz, false],
      ]) {
        const pivot = new THREE.Group();
        pivot.position.set(px, py, pz);
        const tire = new THREE.Mesh(this._wheelGeo, this._tireMat);
        const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.32, 10), this._rimMat);
        rim.rotation.z = Math.PI / 2;
        tire.add(rim);
        pivot.add(tire);
        root.add(pivot);
        wheels.push({ pivot, mesh: tire, isFront });
      }

      // Soft contact blob shadow so cars stay grounded even in FAST mode!
      if (this._shadowMat) {
        const sh = new THREE.Mesh(new THREE.PlaneGeometry(spec.width * 1.28, spec.length * 1.18), this._shadowMat);
        sh.rotation.x = -Math.PI / 2;
        sh.position.y = 0.04;
        root.add(sh);
      }
    }

    // Calibrated physical r170 SpotLight headlight beam for player vehicle
    const headBeam = new THREE.SpotLight(0xfff1d6, 0, 74, Math.PI * 0.28, 0.55, 1.35);
    headBeam.position.set(0, 0.95, spec.length * 0.48);
    const beamTarget = new THREE.Object3D();
    beamTarget.position.set(0, -1.2, spec.length * 0.5 + 26);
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
      beamCone,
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
    this.particles.emitSparks(veh.root.position.clone().add(new THREE.Vector3(0, 1.2, 0)), 22, 0x2ee6d6);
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

    // Special Boat water-channel physics!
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
      veh.headBeam.intensity = atmosphereNightFactor > 0.3 ? 110 : 0;
      if (input.hornJustPressed) this.audio.playHorn();
      return;
    }

    // Land Vehicle Movement & Collision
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

    // Vertical physics + bridges + stunt ramps + airtime bonuses!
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
      if (groundY > veh.root.position.y + 0.05) {
        veh.root.position.y = Math.min(groundY, veh.root.position.y + 18 * dt);
      } else {
        veh.root.position.y += (groundY - veh.root.position.y) * Math.min(1, dt * 18);
      }
      if (wasGrounded && prevY - groundY > 1.1 && Math.abs(fwdSpeed) > 12) {
        veh.grounded = false;
        veh.vy = Math.min(12, Math.abs(fwdSpeed) * 0.23);
        veh.airTime = 0;
        veh.airStartPos.copy(veh.root.position);
      }
    }

    // Safe river recovery if a car somehow lands in water
    if (isInWater(veh.root.position.x, veh.root.position.z) && veh.root.position.y <= RIVERS.waterY + 0.35) {
      this.particles.emitSparks(veh.root.position.clone(), 12, 0x2ee6d6);
      veh.vel.multiplyScalar(0.2);
      if (veh.root.position.x > 60 && veh.root.position.x < 130) {
        veh.root.position.x = veh.root.position.x < 95 ? 54 : 138;
      } else {
        veh.root.position.z = veh.root.position.z < 95 ? 60 : 132;
      }
      veh.root.position.y = 0.5;
    }

    veh.speed = veh.vel.length();

    // Live Drift Score Combo System!
    if (veh.drifting && veh.grounded && veh.speed > 10) {
      this.driftScore += Math.round(veh.speed * dt * 14);
      this.driftTimer = 1.6;
    } else if (this.driftTimer > 0) {
      this.driftTimer -= dt;
      if (this.driftTimer <= 0 && this.driftScore >= 200) {
        const cash = Math.min(2000, Math.round(this.driftScore * 0.4));
        this.onDriftBanked?.(this.driftScore, cash);
        this.driftScore = 0;
      } else if (this.driftTimer <= 0) {
        this.driftScore = 0;
      }
    }

    // Dynamic chassis pitch & roll
    const targetRoll = THREE.MathUtils.clamp(-steerInput * (fwdSpeed / 38) * 0.095, -0.1, 0.1);
    const targetPitch = THREE.MathUtils.clamp(
      (throttle > 0 ? -0.045 : throttle < 0 && fwdSpeed > 3 ? 0.065 : 0) + (wantsNitro ? -0.04 : 0),
      -0.09,
      0.08
    );
    veh.chassis.rotation.z += (targetRoll - veh.chassis.rotation.z) * Math.min(1, dt * 9);
    veh.chassis.rotation.x += (targetPitch - veh.chassis.rotation.x) * Math.min(1, dt * 9);

    // Calibrated r170 Headlight beam + soft volumetric cone + brake lights
    const lightsOn = atmosphereNightFactor > 0.25;
    veh.headBeam.intensity = lightsOn ? 110 + atmosphereNightFactor * 140 : 0;
    if (veh.beamCone) veh.beamCone.visible = lightsOn;
    veh.tailMat.color.setHex(throttle < 0 || handbrake ? 0xff4c5e : 0xaa1122);

    // Drift tire smoke & persistent black asphalt skid marks!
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

    // Nitro exhaust flames
    if (wantsNitro) {
      const exh = veh.root.position
        .clone()
        .addScaledVector(forward, -spec.length * 0.54)
        .add(new THREE.Vector3(0, 0.42, 0));
      this.particles.emitNitroFlame(exh, forward.clone().negate());
    }

    // Engine damage smoke / flames when HP drops low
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
      w.mesh.rotation.x += (fwdSpeed / 0.38) * dt;
      if (w.isFront) w.pivot.rotation.y = veh.steer;
    }
  }

  updateAll(dt, elapsed, playerVehicle) {
    const flash = Math.floor(elapsed * 9) % 2 === 0;
    for (const v of this.vehicles) {
      if (v !== playerVehicle) {
        v.headBeam.intensity = 0;
        if (v.beamCone) v.beamCone.visible = false;
      }
      if (v.spec.police) {
        if (v.sirenOn) {
          v.sirenBlue.material.color.setHex(flash ? 0x2ca0ff : 0x061b33);
          v.sirenRed.material.color.setHex(flash ? 0x330610 : 0xff2244);
          v.sirenLight.color.setHex(flash ? 0x2ca0ff : 0xff2244);
          v.sirenLight.intensity = 95;
        } else {
          v.sirenBlue.material.color.setHex(0x114488);
          v.sirenRed.material.color.setHex(0x771122);
          v.sirenLight.intensity = 0;
        }
      }
      // Subtle bob for moored idle boats
      if (v.spec.isBoat && v !== playerVehicle) {
        v.root.position.y = RIVERS.waterY + 0.25 + Math.sin(elapsed * 2.2 + v.root.position.z) * 0.12;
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
