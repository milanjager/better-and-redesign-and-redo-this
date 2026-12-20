import * as THREE from 'three';
import { getSurfaceHeight, isInWater, RIVERS } from '../world/WorldConfig.js';

export const PROTAGONISTS = {
  marek: {
    id: 'marek',
    name: 'Marek',
    role: 'Radotín Street Driver',
    spawn: { x: -142, z: -135 },
    jacketColor: 0x1a2232,
    shirtColor: 0x2ee6d6,
    pantsColor: 0x242a36,
    skinColor: 0xe6bc9a,
    hairColor: 0x2b1d14,
  },
  klara: {
    id: 'klara',
    name: 'Klára',
    role: 'Zbraslav Sharpshooter',
    spawn: { x: 162, z: 62 },
    jacketColor: 0xd93275,
    shirtColor: 0x141720,
    pantsColor: 0x1d212e,
    skinColor: 0xf0c9ab,
    hairColor: 0x56311d,
    hasPonytail: true,
  },
};

export class PlayerController {
  constructor(scene, camera, world, vehicleSystem, engine, textures) {
    this.scene = scene;
    this.camera = camera;
    this.world = world;
    this.vehicleSystem = vehicleSystem;
    this.engine = engine;
    this.textures = textures;

    this.activeId = 'marek';
    this.characters = {};
    for (const key of Object.keys(PROTAGONISTS)) {
      this.characters[key] = this._createCharacter(PROTAGONISTS[key]);
    }

    this.hp = 100;
    this.armor = 50;
    this.stamina = 100;
    this.cash = 2500;
    this.vehicle = null;
    this.aiming = false;
    this.dead = false;
    this.busted = false;

    this.camYaw = Math.PI * 0.5;
    this.camPitch = 0.22;
    this.camCurrentPos = new THREE.Vector3(-152, 5, -135);
    this.camLookAt = new THREE.Vector3(-142, 1.5, -135);
    this.switching = null;

    this.vy = 0;
    this.grounded = true;
    this.walkPhase = 0;
    this.breathPhase = 0;
  }

  _createCharacter(spec) {
    const group = new THREE.Group();
    const skinMat = new THREE.MeshStandardMaterial({ color: spec.skinColor, roughness: 0.65 });
    const jacketMat = new THREE.MeshStandardMaterial({ color: spec.jacketColor, roughness: 0.56, metalness: 0.08 });
    const shirtMat = new THREE.MeshStandardMaterial({ color: spec.shirtColor, roughness: 0.58 });
    const pantsMat = new THREE.MeshStandardMaterial({ color: spec.pantsColor, roughness: 0.8 });
    const hairMat = new THREE.MeshStandardMaterial({ color: spec.hairColor, roughness: 0.72 });
    const shoeMat = new THREE.MeshStandardMaterial({ color: 0xe6e8ec, roughness: 0.52 });

    // Sculpted human torso (rounded shoulder capsule, NOT a Minecraft box!)
    const torsoGroup = new THREE.Group();
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.21, 0.34, 6, 12), jacketMat);
    torso.scale.set(1.18, 1.0, 0.74);
    torso.position.y = 1.15;
    torso.castShadow = true;
    torsoGroup.add(torso);

    const shirt = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.1, 0.44, 10), shirtMat);
    shirt.position.set(0, 1.16, 0.11);
    torsoGroup.add(shirt);

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.075, 0.12, 10), skinMat);
    neck.position.y = 1.49;
    torsoGroup.add(neck);

    // Smooth sculpted head + natural hair dome + sunglasses
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.155, 14, 12), skinMat);
    head.scale.set(0.95, 1.08, 0.96);
    head.position.y = 1.66;
    head.castShadow = true;
    torsoGroup.add(head);

    const hair = new THREE.Mesh(new THREE.SphereGeometry(0.165, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.58), hairMat);
    hair.position.set(0, 1.68, -0.02);
    torsoGroup.add(hair);

    if (spec.hasPonytail) {
      const pony = new THREE.Mesh(new THREE.CapsuleGeometry(0.05, 0.22, 4, 8), hairMat);
      pony.position.set(0, 1.56, -0.17);
      pony.rotation.x = 0.28;
      torsoGroup.add(pony);
    }

    const shades = new THREE.Mesh(
      new THREE.BoxGeometry(0.23, 0.055, 0.08),
      new THREE.MeshStandardMaterial({ color: 0x0b0e14, metalness: 0.9, roughness: 0.08 })
    );
    shades.position.set(0, 1.67, 0.125);
    torsoGroup.add(shades);

    group.add(torsoGroup);

    const makeLimb = (r, len, mat, yPivot, yOffset) => {
      const p = new THREE.Group();
      p.position.y = yPivot;
      const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, len, 5, 10), mat);
      m.position.y = yOffset;
      m.castShadow = true;
      p.add(m);
      return p;
    };

    const leftArm = makeLimb(0.068, 0.42, jacketMat, 1.38, -0.26);
    leftArm.position.x = -0.29;
    const rightArm = makeLimb(0.068, 0.42, jacketMat, 1.38, -0.26);
    rightArm.position.x = 0.29;

    // Hands
    for (const arm of [leftArm, rightArm]) {
      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.058, 8, 8), skinMat);
      hand.position.y = -0.52;
      arm.add(hand);
    }

    const gunGroup = new THREE.Group();
    gunGroup.position.set(0, -0.5, 0.22);
    const gunMat = new THREE.MeshStandardMaterial({ color: 0x1b202a, metalness: 0.85, roughness: 0.24 });
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x6e4427, roughness: 0.72 });

    const pistol = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.11, 0.32), gunMat);
    const smg = new THREE.Group();
    smg.add(new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.13, 0.5), gunMat));
    const mag = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.17, 0.075), gunMat);
    mag.position.set(0, -0.13, 0.08);
    smg.add(mag);

    const shotgun = new THREE.Group();
    shotgun.add(new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.1, 0.76), gunMat));
    const pump = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.095, 0.24), woodMat);
    pump.position.set(0, -0.04, 0.12);
    shotgun.add(pump);

    gunGroup.add(pistol, smg, shotgun);
    gunGroup.visible = false;
    rightArm.add(gunGroup);

    const leftLeg = makeLimb(0.088, 0.58, pantsMat, 0.82, -0.37);
    leftLeg.position.x = -0.12;
    const rightLeg = makeLimb(0.088, 0.58, pantsMat, 0.82, -0.37);
    rightLeg.position.x = 0.12;

    const shoeGeo = new THREE.BoxGeometry(0.14, 0.1, 0.26);
    const lShoe = new THREE.Mesh(shoeGeo, shoeMat);
    lShoe.position.set(0, -0.75, 0.05);
    leftLeg.add(lShoe);
    const rShoe = new THREE.Mesh(shoeGeo, shoeMat);
    rShoe.position.set(0, -0.75, 0.05);
    rightLeg.add(rShoe);

    group.add(leftArm, rightArm, leftLeg, rightLeg);

    // Ground contact shadow blob
    if (this.textures) {
      const sh = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 1.15), this.textures.createShadowBlobMaterial(0.4));
      sh.rotation.x = -Math.PI / 2;
      sh.position.y = 0.03;
      group.add(sh);
    }

    const y = getSurfaceHeight(spec.spawn.x, spec.spawn.z);
    group.position.set(spec.spawn.x, Math.max(0, y), spec.spawn.z);
    this.scene.add(group);

    return {
      spec,
      group,
      torsoGroup,
      leftArm,
      rightArm,
      leftLeg,
      rightLeg,
      gunGroup,
      pistol,
      smg,
      shotgun,
      position: group.position,
      yaw: 0,
    };
  }

  get activeChar() {
    return this.characters[this.activeId];
  }

  get position() {
    return this.vehicle ? this.vehicle.root.position : this.activeChar.position;
  }

  snapCameraToActive() {
    const ch = this.activeChar;
    this.camYaw = this.activeId === 'klara' ? Math.PI * 0.5 : -Math.PI * 0.5;
    this.camPitch = 0.22;
    this.camCurrentPos.set(
      ch.position.x + Math.sin(this.camYaw) * 5.8,
      ch.position.y + 3.2,
      ch.position.z + Math.cos(this.camYaw) * 5.8
    );
    this.camLookAt.copy(ch.position).add(new THREE.Vector3(0, 1.45, 0));
    this.camera.position.copy(this.camCurrentPos);
    this.camera.lookAt(this.camLookAt);
  }

  setWeaponVisual(weaponId) {
    for (const key of Object.keys(this.characters)) {
      const ch = this.characters[key];
      ch.gunGroup.visible = weaponId !== 'fists';
      ch.pistol.visible = weaponId === 'cz75';
      ch.smg.visible = weaponId === 'smg';
      ch.shotgun.visible = weaponId === 'shotgun';
    }
  }

  switchProtagonist() {
    if (this.switching || this.dead || this.busted) return null;
    if (this.vehicle) this.exitVehicle();
    const nextId = this.activeId === 'marek' ? 'klara' : 'marek';
    this.switching = {
      nextId,
      t: 0,
      duration: 1.45,
      fromPos: this.activeChar.position.clone(),
      toPos: this.characters[nextId].position.clone(),
    };
    return PROTAGONISTS[nextId];
  }

  tryToggleVehicle() {
    if (this.dead || this.busted || this.switching) return false;
    if (this.vehicle) {
      this.exitVehicle();
      return true;
    }
    const near = this.vehicleSystem.findNearestVehicle(this.activeChar.position, 6.2);
    if (near) {
      this.enterVehicle(near);
      return true;
    }
    return false;
  }

  enterVehicle(veh) {
    this.vehicle = veh;
    veh.driver = 'player';
    veh.isTraffic = false;
    veh.isPoliceAI = false;
    this.activeChar.group.visible = false;
    this.aiming = false;
    this.camYaw = veh.root.rotation.y + Math.PI;
  }

  exitVehicle() {
    if (!this.vehicle) return;
    const veh = this.vehicle;
    let exitPos;
    if (veh.spec.isBoat) {
      // Safe shore/pier disembark!
      const p = veh.root.position;
      if (p.x > 95) exitPos = new THREE.Vector3(132, 0.25, THREE.MathUtils.clamp(p.z, -240, 240));
      else if (p.x > 58) exitPos = new THREE.Vector3(54, 0.25, THREE.MathUtils.clamp(p.z, -240, 240));
      else exitPos = new THREE.Vector3(p.x, 0.25, p.z < 95 ? 62 : 128);
    } else {
      const side = new THREE.Vector3(Math.cos(veh.root.rotation.y), 0, -Math.sin(veh.root.rotation.y));
      exitPos = veh.root.position.clone().addScaledVector(side, -2.35);
      exitPos.y = Math.max(0, getSurfaceHeight(exitPos.x, exitPos.z));
    }
    this.activeChar.position.copy(exitPos);
    this.activeChar.group.visible = true;
    veh.driver = null;
    veh.vel.multiplyScalar(0.3);
    veh.headBeam.intensity = 0;
    if (veh.beamCone) veh.beamCone.visible = false;
    this.vehicle = null;
    this.engine.setCameraRoll(0);
  }

  teleportTo(x, z) {
    if (this.vehicle && !this.vehicle.spec.isBoat) {
      this.vehicle.root.position.set(x, Math.max(0, getSurfaceHeight(x, z)) + 0.3, z);
      this.vehicle.vel.set(0, 0, 0);
    } else {
      if (this.vehicle?.spec.isBoat) this.exitVehicle();
      this.activeChar.position.set(x, Math.max(0, getSurfaceHeight(x, z)), z);
    }
  }

  damage(amount) {
    if (this.dead || this.busted) return;
    this.engine.triggerDamageFlash(0.85);
    this.engine.addShake(0.42);
    if (this.armor > 0) {
      const absorbed = Math.min(this.armor, amount * 0.7);
      this.armor -= absorbed;
      amount -= absorbed;
    }
    this.hp = Math.max(0, this.hp - amount);
    if (this.hp <= 0) {
      this.dead = true;
      this.engine.setDesaturate(0.86);
    }
  }

  respawn(hospitalFee = 500) {
    this.dead = false;
    this.busted = false;
    this.hp = 100;
    this.armor = 50;
    this.stamina = 100;
    this.cash = Math.max(0, this.cash - hospitalFee);
    this.engine.setDesaturate(0);
    if (this.vehicle) this.exitVehicle();
    const sp = this.activeChar.spec.spawn;
    this.activeChar.position.set(sp.x, Math.max(0, getSurfaceHeight(sp.x, sp.z)), sp.z);
    this.snapCameraToActive();
  }

  getMuzzleWorldPos() {
    const ch = this.activeChar;
    const pos = new THREE.Vector3(0, -0.48, 0.5);
    ch.rightArm.localToWorld(pos);
    return pos;
  }

  update(dt, realDt, input, atmosphereNightFactor, onStuntLand) {
    if (this.switching) {
      this.switching.t += realDt / this.switching.duration;
      const t = Math.min(1, this.switching.t);
      const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const mid = this.switching.fromPos.clone().lerp(this.switching.toPos, ease);
      const arcH = Math.sin(t * Math.PI) * 145 + 6;
      this.camera.position.set(mid.x, arcH, mid.z + 18);
      this.camera.lookAt(mid.x, 2, mid.z);

      if (t >= 0.5 && this.activeId !== this.switching.nextId) {
        this.activeId = this.switching.nextId;
      }
      if (t >= 1) {
        this.switching = null;
        this.camCurrentPos.copy(this.camera.position);
      }
      return;
    }

    this.camYaw -= input.lookDeltaX * 0.0032;
    this.camPitch = THREE.MathUtils.clamp(this.camPitch + input.lookDeltaY * 0.0026, -0.18, 0.95);
    input.lookDeltaX = 0;
    input.lookDeltaY = 0;

    if (this.dead || this.busted) {
      this.camYaw += realDt * 0.35;
      const p = this.position;
      this.camera.position.set(p.x + Math.sin(this.camYaw) * 9, p.y + 4.5, p.z + Math.cos(this.camYaw) * 9);
      this.camera.lookAt(p.x, p.y + 1, p.z);
      return;
    }

    if (this.vehicle) {
      this.vehicleSystem.updatePlayerVehicle(this.vehicle, dt, input, atmosphereNightFactor, onStuntLand);
      this.activeChar.position.copy(this.vehicle.root.position);
      this._updateVehicleCamera(dt, input);
    } else {
      this._updateOnFoot(dt, input);
      this._updateFootCamera(dt);
    }
  }

  _updateOnFoot(dt, input) {
    const ch = this.activeChar;
    this.aiming = !!input.aim;
    this.breathPhase += dt * 2.2;
    ch.torsoGroup.position.y = Math.sin(this.breathPhase) * 0.018;

    const moveZ = (input.forward ? 1 : 0) - (input.backward ? 1 : 0);
    const moveX = (input.right ? 1 : 0) - (input.left ? 1 : 0);
    const camFwd = new THREE.Vector3(-Math.sin(this.camYaw), 0, -Math.cos(this.camYaw)).normalize();
    const camRight = new THREE.Vector3(Math.cos(this.camYaw), 0, -Math.sin(this.camYaw)).normalize();

    const moveDir = new THREE.Vector3().addScaledVector(camFwd, moveZ).addScaledVector(camRight, moveX);
    const moving = moveDir.lengthSq() > 0.01;
    if (moving) moveDir.normalize();

    const sprinting = moving && input.sprint && !this.aiming && this.stamina > 2;
    if (sprinting) this.stamina = Math.max(0, this.stamina - dt * 16);
    else this.stamina = Math.min(100, this.stamina + dt * 22);

    const speed = this.aiming ? 4.5 : sprinting ? 11.4 : 6.5;
    if (moving) {
      ch.position.addScaledVector(moveDir, speed * dt);
      if (!this.aiming) {
        const targetYaw = Math.atan2(moveDir.x, moveDir.z);
        let diff = targetYaw - ch.yaw;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        ch.yaw += diff * Math.min(1, dt * 13);
      }
    }
    if (this.aiming) ch.yaw = Math.atan2(camFwd.x, camFwd.z);
    ch.group.rotation.y = ch.yaw;

    this.world.resolveCircleCollision(ch.position, 0.55);

    const groundY = getSurfaceHeight(ch.position.x, ch.position.z);
    if (input.jump && this.grounded) {
      this.vy = 8.6;
      this.grounded = false;
    }
    if (!this.grounded) {
      this.vy -= 22 * dt;
      ch.position.y += this.vy * dt;
      if (ch.position.y <= groundY) {
        ch.position.y = groundY;
        this.vy = 0;
        this.grounded = true;
      }
    } else {
      ch.position.y += (groundY - ch.position.y) * Math.min(1, dt * 18);
    }

    if (isInWater(ch.position.x, ch.position.z) && ch.position.y < RIVERS.waterY + 0.12) {
      ch.position.y = RIVERS.waterY + 0.12;
    }

    if (moving && this.grounded) {
      this.walkPhase += dt * (sprinting ? 14 : 9.8);
      const amp = sprinting ? 0.74 : 0.48;
      ch.leftLeg.rotation.x = Math.sin(this.walkPhase) * amp;
      ch.rightLeg.rotation.x = -Math.sin(this.walkPhase) * amp;
      ch.leftArm.rotation.x = -Math.sin(this.walkPhase) * amp * 0.7;
      ch.rightArm.rotation.x = this.aiming || ch.gunGroup.visible ? -Math.PI * 0.48 : Math.sin(this.walkPhase) * amp * 0.7;
    } else {
      ch.leftLeg.rotation.x *= Math.max(0, 1 - dt * 10);
      ch.rightLeg.rotation.x *= Math.max(0, 1 - dt * 10);
      ch.leftArm.rotation.x *= Math.max(0, 1 - dt * 10);
      ch.rightArm.rotation.x = THREE.MathUtils.lerp(
        ch.rightArm.rotation.x,
        this.aiming || ch.gunGroup.visible ? -Math.PI * 0.46 : 0,
        Math.min(1, dt * 12)
      );
    }
  }

  _updateFootCamera(dt) {
    const ch = this.activeChar;
    const dist = this.aiming ? 2.75 : 5.4;
    const shoulderOffset = this.aiming ? 0.85 : 0.45;
    const height = this.aiming ? 1.72 : 2.3;

    const camRight = new THREE.Vector3(Math.cos(this.camYaw), 0, -Math.sin(this.camYaw));
    const desiredPos = new THREE.Vector3(
      ch.position.x + Math.sin(this.camYaw) * dist * Math.cos(this.camPitch),
      ch.position.y + height + Math.sin(this.camPitch) * dist,
      ch.position.z + Math.cos(this.camYaw) * dist * Math.cos(this.camPitch)
    ).addScaledVector(camRight, shoulderOffset);

    desiredPos.y = Math.max(getSurfaceHeight(desiredPos.x, desiredPos.z) + 0.65, desiredPos.y);
    this.camCurrentPos.lerp(desiredPos, Math.min(1, dt * 14));
    this.camera.position.copy(this.camCurrentPos);

    const lookTarget = ch.position
      .clone()
      .add(new THREE.Vector3(0, this.aiming ? 1.55 : 1.45, 0))
      .addScaledVector(camRight, this.aiming ? 0.58 : 0.25);
    this.camLookAt.lerp(lookTarget, Math.min(1, dt * 18));
    this.camera.lookAt(this.camLookAt);

    const targetFov = this.aiming ? 45 : 60;
    this.camera.fov += (targetFov - this.camera.fov) * Math.min(1, dt * 11);
    this.camera.updateProjectionMatrix();
    this.engine.setNitroEffect(0);
    this.engine.setCameraRoll(0);
  }

  _updateVehicleCamera(dt, input) {
    const veh = this.vehicle;
    if (veh.speed > 3 && !input.mouseLooking) {
      const targetYaw = veh.root.rotation.y + Math.PI;
      let diff = targetYaw - this.camYaw;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      this.camYaw += diff * Math.min(1, dt * 2.9);
    }

    const speedRatio = Math.min(1, veh.speed / 56);
    const dist = veh.spec.isBoat ? 11.2 : 8.5 + speedRatio * 2.0;
    const pitch = THREE.MathUtils.clamp(this.camPitch, 0.14, 0.65);

    const desiredPos = new THREE.Vector3(
      veh.root.position.x + Math.sin(this.camYaw) * dist * Math.cos(pitch),
      veh.root.position.y + (veh.spec.isBoat ? 3.2 : 2.5) + Math.sin(pitch) * dist,
      veh.root.position.z + Math.cos(this.camYaw) * dist * Math.cos(pitch)
    );
    desiredPos.y = Math.max(getSurfaceHeight(desiredPos.x, desiredPos.z) + 1.1, desiredPos.y);

    this.camCurrentPos.lerp(desiredPos, Math.min(1, dt * 10));
    this.camera.position.copy(this.camCurrentPos);

    const lookTarget = veh.root.position.clone().add(new THREE.Vector3(0, 1.35, 0));
    this.camLookAt.lerp(lookTarget, Math.min(1, dt * 14));
    this.camera.lookAt(this.camLookAt);

    // Subtle cinematic banking roll during high-speed turns & drifts!
    const steerBank = veh.steer * speedRatio * (veh.drifting ? 0.085 : 0.045);
    this.engine.setCameraRoll(steerBank);

    const targetFov = 60 + speedRatio * 14 + (veh.usingNitro ? 10 : 0);
    this.camera.fov += (targetFov - this.camera.fov) * Math.min(1, dt * 8);
    this.camera.updateProjectionMatrix();
    this.engine.setNitroEffect(veh.usingNitro ? 1.0 : speedRatio * 0.35);
  }
}
