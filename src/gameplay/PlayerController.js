import * as THREE from 'three';
import { getSurfaceHeight, isInWater, RIVERS } from '../world/WorldConfig.js';

/**
 * Dual Protagonists — GTA VI Jason & Lucia inspired Prague duo: Marek & Klára!
 */
export const PROTAGONISTS = {
  marek: {
    id: 'marek',
    name: 'Marek',
    role: 'Radotín Street Driver',
    spawn: { x: -142, z: -135 },
    jacketColor: 0x1b2434,
    shirtColor: 0x26e3ff,
    pantsColor: 0x262c38,
    skinColor: 0xe8be9e,
    hairColor: 0x2b1e16,
  },
  klara: {
    id: 'klara',
    name: 'Klára',
    role: 'Zbraslav Sharpshooter',
    spawn: { x: 162, z: 62 },
    jacketColor: 0xd9327a,
    shirtColor: 0x151822,
    pantsColor: 0x1e222e,
    skinColor: 0xf0c9ab,
    hairColor: 0x5c341f,
  },
};

/**
 * PlayerController — Handles dual articulated protagonists, on-foot locomotion,
 * Unreal SpringArm third-person & ADS aiming camera, vehicle boarding/exiting,
 * and GTA V/VI cinematic aerial character switching!
 */
export class PlayerController {
  constructor(scene, camera, world, vehicleSystem, engine) {
    this.scene = scene;
    this.camera = camera;
    this.world = world;
    this.vehicleSystem = vehicleSystem;
    this.engine = engine;

    this.activeId = 'marek';
    this.characters = {};
    for (const key of Object.keys(PROTAGONISTS)) {
      this.characters[key] = this._createCharacter(PROTAGONISTS[key]);
    }

    this.hp = 100;
    this.armor = 50;
    this.cash = 2500; // Starting CZK!
    this.vehicle = null;
    this.aiming = false;
    this.dead = false;
    this.busted = false;

    // Camera orbit angles (Unreal SpringArm state)
    this.camYaw = Math.PI * 0.5;
    this.camPitch = 0.24;
    this.camCurrentPos = new THREE.Vector3(-152, 5, -135);
    this.camLookAt = new THREE.Vector3(-142, 1.5, -135);

    // GTA-style Aerial Character Switch animation state
    this.switching = null;

    this.vy = 0;
    this.grounded = true;
    this.walkPhase = 0;
  }

  _createCharacter(spec) {
    const group = new THREE.Group();

    const skinMat = new THREE.MeshStandardMaterial({ color: spec.skinColor, roughness: 0.65 });
    const jacketMat = new THREE.MeshStandardMaterial({ color: spec.jacketColor, roughness: 0.52, metalness: 0.15 });
    const shirtMat = new THREE.MeshStandardMaterial({ color: spec.shirtColor, roughness: 0.5 });
    const pantsMat = new THREE.MeshStandardMaterial({ color: spec.pantsColor, roughness: 0.78 });
    const hairMat = new THREE.MeshStandardMaterial({ color: spec.hairColor, roughness: 0.7 });
    const shoeMat = new THREE.MeshStandardMaterial({ color: 0xf0f2f5, roughness: 0.5 });

    // Torso (jacket + inner shirt stripe)
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.66, 0.3), jacketMat);
    torso.position.y = 1.15;
    torso.castShadow = true;
    group.add(torso);

    const shirt = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.56, 0.32), shirtMat);
    shirt.position.y = 1.14;
    group.add(shirt);

    // Head + Hair + Sunglasses
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.34, 0.32), skinMat);
    head.position.y = 1.68;
    head.castShadow = true;
    group.add(head);

    const hair = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.16, 0.36), hairMat);
    hair.position.set(0, 1.84, -0.02);
    group.add(hair);

    const shades = new THREE.Mesh(
      new THREE.BoxGeometry(0.3, 0.08, 0.08),
      new THREE.MeshStandardMaterial({ color: 0x0a0d14, metalness: 0.9, roughness: 0.1 })
    );
    shades.position.set(0, 1.71, 0.15);
    group.add(shades);

    // Articulated limbs
    const makeLimb = (w, h, d, mat, yPivot, yOffset) => {
      const p = new THREE.Group();
      p.position.y = yPivot;
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.position.y = yOffset;
      m.castShadow = true;
      p.add(m);
      return p;
    };

    const leftArm = makeLimb(0.16, 0.6, 0.18, jacketMat, 1.42, -0.28);
    leftArm.position.x = -0.36;
    const rightArm = makeLimb(0.16, 0.6, 0.18, jacketMat, 1.42, -0.28);
    rightArm.position.x = 0.36;

    // Weapon prop mounted on right hand
    const gunProp = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.12, 0.44),
      new THREE.MeshStandardMaterial({ color: 0x1e222b, metalness: 0.85, roughness: 0.25 })
    );
    gunProp.position.set(0, -0.52, 0.22);
    gunProp.visible = false;
    rightArm.add(gunProp);

    const leftLeg = makeLimb(0.2, 0.78, 0.22, pantsMat, 0.82, -0.39);
    leftLeg.position.x = -0.14;
    const rightLeg = makeLimb(0.2, 0.78, 0.22, pantsMat, 0.82, -0.39);
    rightLeg.position.x = 0.14;

    const lShoe = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.12, 0.3), shoeMat);
    lShoe.position.set(0, -0.76, 0.04);
    leftLeg.add(lShoe);
    const rShoe = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.12, 0.3), shoeMat);
    rShoe.position.set(0, -0.76, 0.04);
    rightLeg.add(rShoe);

    group.add(leftArm, rightArm, leftLeg, rightLeg);

    const y = getSurfaceHeight(spec.spawn.x, spec.spawn.z);
    group.position.set(spec.spawn.x, Math.max(0, y), spec.spawn.z);
    this.scene.add(group);

    return {
      spec,
      group,
      leftArm,
      rightArm,
      leftLeg,
      rightLeg,
      gunProp,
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

  setWeaponVisible(visible, lengthScale = 1) {
    this.activeChar.gunProp.visible = visible;
    this.activeChar.gunProp.scale.z = lengthScale;
  }

  /** Seamless GTA V/VI Aerial Switch between Marek & Klára */
  switchProtagonist() {
    if (this.switching || this.dead || this.busted) return null;
    if (this.vehicle) this.exitVehicle();
    const nextId = this.activeId === 'marek' ? 'klara' : 'marek';
    const fromPos = this.activeChar.position.clone();
    const toPos = this.characters[nextId].position.clone();

    this.switching = {
      nextId,
      t: 0,
      duration: 1.55,
      fromPos,
      toPos,
    };
    return PROTAGONISTS[nextId];
  }

  tryToggleVehicle() {
    if (this.dead || this.busted || this.switching) return false;
    if (this.vehicle) {
      this.exitVehicle();
      return true;
    }
    const near = this.vehicleSystem.findNearestVehicle(this.activeChar.position, 5.5);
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
    const side = new THREE.Vector3(Math.cos(veh.root.rotation.y), 0, -Math.sin(veh.root.rotation.y));
    const exitPos = veh.root.position.clone().addScaledVector(side, -2.3);
    exitPos.y = Math.max(0, getSurfaceHeight(exitPos.x, exitPos.z));
    this.activeChar.position.copy(exitPos);
    this.activeChar.group.visible = true;
    veh.driver = null;
    veh.vel.multiplyScalar(0.35);
    veh.headBeam.intensity = 0;
    this.vehicle = null;
  }

  teleportTo(x, z) {
    if (this.vehicle) {
      this.vehicle.root.position.set(x, Math.max(0, getSurfaceHeight(x, z)) + 0.3, z);
      this.vehicle.vel.set(0, 0, 0);
    } else {
      this.activeChar.position.set(x, Math.max(0, getSurfaceHeight(x, z)), z);
    }
  }

  damage(amount) {
    if (this.dead || this.busted) return;
    this.engine.triggerDamageFlash(0.85);
    this.engine.addShake(0.45);
    if (this.armor > 0) {
      const absorbed = Math.min(this.armor, amount * 0.7);
      this.armor -= absorbed;
      amount -= absorbed;
    }
    this.hp = Math.max(0, this.hp - amount);
    if (this.hp <= 0) {
      this.dead = true;
      this.engine.setDesaturate(0.85);
    }
  }

  respawn(hospitalFee = 500) {
    this.dead = false;
    this.busted = false;
    this.hp = 100;
    this.armor = 50;
    this.cash = Math.max(0, this.cash - hospitalFee);
    this.engine.setDesaturate(0);
    if (this.vehicle) this.exitVehicle();
    const sp = this.activeChar.spec.spawn;
    this.activeChar.position.set(sp.x, Math.max(0, getSurfaceHeight(sp.x, sp.z)), sp.z);
  }

  getMuzzleWorldPos() {
    const ch = this.activeChar;
    const pos = new THREE.Vector3(0, -0.5, 0.45);
    ch.rightArm.localToWorld(pos);
    return pos;
  }

  update(dt, realDt, input, atmosphereNightFactor, onStuntLand) {
    // Handle GTA aerial character switch animation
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

    // Look orbit input (mouse / touch drag)
    this.camYaw -= input.lookDeltaX * 0.0032;
    this.camPitch = THREE.MathUtils.clamp(this.camPitch + input.lookDeltaY * 0.0026, -0.18, 0.95);
    input.lookDeltaX = 0;
    input.lookDeltaY = 0;

    if (this.dead || this.busted) {
      // Dramatic slow orbiting WASTED / BUSTED camera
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

    const moveZ = (input.forward ? 1 : 0) - (input.backward ? 1 : 0);
    const moveX = (input.right ? 1 : 0) - (input.left ? 1 : 0);

    // Camera-relative forward & right vectors in XZ
    const camFwd = new THREE.Vector3(-Math.sin(this.camYaw), 0, -Math.cos(this.camYaw)).normalize();
    const camRight = new THREE.Vector3(Math.cos(this.camYaw), 0, -Math.sin(this.camYaw)).normalize();

    const moveDir = new THREE.Vector3();
    moveDir.addScaledVector(camFwd, moveZ);
    moveDir.addScaledVector(camRight, moveX);
    const moving = moveDir.lengthSq() > 0.01;
    if (moving) moveDir.normalize();

    const speed = this.aiming ? 4.4 : input.sprint ? 11.2 : 6.4;
    if (moving) {
      ch.position.addScaledVector(moveDir, speed * dt);
      if (!this.aiming) {
        const targetYaw = Math.atan2(moveDir.x, moveDir.z);
        let diff = targetYaw - ch.yaw;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        ch.yaw += diff * Math.min(1, dt * 12);
      }
    }

    if (this.aiming) {
      // Face camera aim direction
      ch.yaw = Math.atan2(camFwd.x, camFwd.z);
    }
    ch.group.rotation.y = ch.yaw;

    // Collisions
    this.world.resolveCircleCollision(ch.position, 0.55);

    // Jump & gravity
    const groundY = getSurfaceHeight(ch.position.x, ch.position.z);
    if (input.jump && this.grounded) {
      this.vy = 8.4;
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

    // Swim / shallow water clamp so player never falls through riverbed
    if (isInWater(ch.position.x, ch.position.z) && ch.position.y < RIVERS.waterY + 0.1) {
      ch.position.y = RIVERS.waterY + 0.1;
    }

    // Procedural walk/sprint/aim limb animation
    if (moving && this.grounded) {
      this.walkPhase += dt * (input.sprint ? 14 : 9.5);
      const amp = input.sprint ? 0.72 : 0.48;
      ch.leftLeg.rotation.x = Math.sin(this.walkPhase) * amp;
      ch.rightLeg.rotation.x = -Math.sin(this.walkPhase) * amp;
      ch.leftArm.rotation.x = -Math.sin(this.walkPhase) * amp * 0.7;
      ch.rightArm.rotation.x = this.aiming ? -Math.PI * 0.48 : Math.sin(this.walkPhase) * amp * 0.7;
    } else {
      ch.leftLeg.rotation.x *= Math.max(0, 1 - dt * 10);
      ch.rightLeg.rotation.x *= Math.max(0, 1 - dt * 10);
      ch.leftArm.rotation.x *= Math.max(0, 1 - dt * 10);
      ch.rightArm.rotation.x = THREE.MathUtils.lerp(
        ch.rightArm.rotation.x,
        this.aiming || ch.gunProp.visible ? -Math.PI * 0.45 : 0,
        Math.min(1, dt * 12)
      );
    }
  }

  _updateFootCamera(dt) {
    const ch = this.activeChar;
    const dist = this.aiming ? 2.85 : 5.6;
    const shoulderOffset = this.aiming ? 0.85 : 0.45;
    const height = this.aiming ? 1.72 : 2.35;

    const camRight = new THREE.Vector3(Math.cos(this.camYaw), 0, -Math.sin(this.camYaw));
    const desiredPos = new THREE.Vector3(
      ch.position.x + Math.sin(this.camYaw) * dist * Math.cos(this.camPitch),
      ch.position.y + height + Math.sin(this.camPitch) * dist,
      ch.position.z + Math.cos(this.camYaw) * dist * Math.cos(this.camPitch)
    ).addScaledVector(camRight, shoulderOffset);

    desiredPos.y = Math.max(getSurfaceHeight(desiredPos.x, desiredPos.z) + 0.6, desiredPos.y);
    this.camCurrentPos.lerp(desiredPos, Math.min(1, dt * 14));
    this.camera.position.copy(this.camCurrentPos);

    const lookTarget = ch.position
      .clone()
      .add(new THREE.Vector3(0, this.aiming ? 1.55 : 1.45, 0))
      .addScaledVector(camRight, this.aiming ? 0.6 : 0.25);
    this.camLookAt.lerp(lookTarget, Math.min(1, dt * 18));
    this.camera.lookAt(this.camLookAt);

    // Smooth FOV zoom on ADS
    const targetFov = this.aiming ? 46 : 62;
    this.camera.fov += (targetFov - this.camera.fov) * Math.min(1, dt * 11);
    this.camera.updateProjectionMatrix();
    this.engine.setNitroEffect(0);
  }

  _updateVehicleCamera(dt, input) {
    const veh = this.vehicle;
    // Gently auto-align camera behind moving car when user isn't dragging mouse
    if (veh.speed > 3 && !input.mouseLooking) {
      const targetYaw = veh.root.rotation.y + Math.PI;
      let diff = targetYaw - this.camYaw;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      this.camYaw += diff * Math.min(1, dt * 2.8);
    }

    const speedRatio = Math.min(1, veh.speed / 55);
    const dist = 8.4 + speedRatio * 1.9;
    const pitch = THREE.MathUtils.clamp(this.camPitch, 0.14, 0.65);

    const desiredPos = new THREE.Vector3(
      veh.root.position.x + Math.sin(this.camYaw) * dist * Math.cos(pitch),
      veh.root.position.y + 2.55 + Math.sin(pitch) * dist,
      veh.root.position.z + Math.cos(this.camYaw) * dist * Math.cos(pitch)
    );
    desiredPos.y = Math.max(getSurfaceHeight(desiredPos.x, desiredPos.z) + 1.1, desiredPos.y);

    this.camCurrentPos.lerp(desiredPos, Math.min(1, dt * 10));
    this.camera.position.copy(this.camCurrentPos);

    const lookTarget = veh.root.position.clone().add(new THREE.Vector3(0, 1.35, 0));
    this.camLookAt.lerp(lookTarget, Math.min(1, dt * 14));
    this.camera.lookAt(this.camLookAt);

    // Dynamic speed & Nitrous FOV warp!
    const targetFov = 62 + speedRatio * 12 + (veh.usingNitro ? 10 : 0);
    this.camera.fov += (targetFov - this.camera.fov) * Math.min(1, dt * 8);
    this.camera.updateProjectionMatrix();
    this.engine.setNitroEffect(veh.usingNitro ? 1.0 : speedRatio * 0.25);
  }
}
