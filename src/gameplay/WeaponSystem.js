import * as THREE from 'three';

/**
 * Weapon Definitions — Authentic Czech Arsenal for SOUTOK VI!
 */
export const WEAPONS = [
  {
    id: 'fists',
    name: 'Pěsti',
    short: 'MELEE',
    icon: '✊',
    damage: 25,
    fireRate: 0.42,
    range: 3.4,
    magSize: 0,
    reserve: 0,
    spread: 0,
    pellets: 1,
    auto: false,
    price: 0,
    unlocked: true,
    lengthScale: 0,
  },
  {
    id: 'cz75',
    name: 'CZ-75 Compact',
    short: '9MM',
    icon: '🔫',
    damage: 34,
    fireRate: 0.24,
    range: 75,
    magSize: 15,
    reserve: 90,
    spread: 0.018,
    pellets: 1,
    auto: false,
    price: 0,
    unlocked: true,
    lengthScale: 0.9,
  },
  {
    id: 'smg',
    name: 'Scorpion EVO 3',
    short: 'SMG',
    icon: '💥',
    damage: 22,
    fireRate: 0.09,
    range: 85,
    magSize: 30,
    reserve: 150,
    spread: 0.036,
    pellets: 1,
    auto: true,
    price: 1800,
    unlocked: true, // Available immediately with starter mag so player feels AAA combat right away!
    lengthScale: 1.35,
  },
  {
    id: 'shotgun',
    name: 'Tactical 12G',
    short: '12G',
    icon: '🔥',
    damage: 19,
    fireRate: 0.72,
    range: 42,
    magSize: 8,
    reserve: 32,
    spread: 0.085,
    pellets: 6,
    auto: false,
    price: 2500,
    unlocked: false,
    lengthScale: 1.65,
  },
];

export class WeaponSystem {
  constructor(scene, camera, player, particles, audio, engine) {
    this.scene = scene;
    this.camera = camera;
    this.player = player;
    this.particles = particles;
    this.audio = audio;
    this.engine = engine;

    // Deep clone weapon runtime state
    this.arsenal = WEAPONS.map((w) => ({
      ...w,
      mag: w.magSize,
      reserveAmmo: w.reserve,
    }));
    this.currentIndex = 1; // Start equipped with CZ-75 Compact!
    this.cooldown = 0;
    this.reloading = 0;
    this.hitmarkerTimer = 0;

    // Brief intense muzzle flash light
    this.muzzleLight = new THREE.PointLight(0xffb84d, 0, 14, 2);
    this.scene.add(this.muzzleLight);
    this._muzzleTimer = 0;

    this._syncModel();
  }

  get current() {
    return this.arsenal[this.currentIndex];
  }

  select(index) {
    if (index < 0 || index >= this.arsenal.length) return;
    if (!this.arsenal[index].unlocked) return;
    this.currentIndex = index;
    this.reloading = 0;
    this._syncModel();
    this.audio.playUIClick();
  }

  unlockAndRefill(weaponId) {
    const w = this.arsenal.find((x) => x.id === weaponId);
    if (!w) return false;
    w.unlocked = true;
    w.mag = w.magSize;
    w.reserveAmmo = Math.max(w.reserveAmmo, w.reserve);
    return true;
  }

  refillAllAmmo() {
    for (const w of this.arsenal) {
      if (w.unlocked && w.magSize > 0) {
        w.mag = w.magSize;
        w.reserveAmmo = Math.max(w.reserveAmmo, w.reserve);
      }
    }
  }

  _syncModel() {
    const w = this.current;
    this.player.setWeaponVisible(w.id !== 'fists', w.lengthScale || 1);
  }

  startReload() {
    const w = this.current;
    if (this.reloading > 0 || w.magSize === 0 || w.mag >= w.magSize || w.reserveAmmo <= 0) return;
    this.reloading = 1.15;
    this.audio.playUIClick();
  }

  update(dt, input, aiSystem, onCrime) {
    this.cooldown = Math.max(0, this.cooldown - dt);
    this.hitmarkerTimer = Math.max(0, this.hitmarkerTimer - dt);

    if (this._muzzleTimer > 0) {
      this._muzzleTimer -= dt;
      if (this._muzzleTimer <= 0) this.muzzleLight.intensity = 0;
    }

    if (this.reloading > 0) {
      this.reloading -= dt;
      if (this.reloading <= 0) {
        const w = this.current;
        const needed = w.magSize - w.mag;
        const take = Math.min(needed, w.reserveAmmo);
        w.mag += take;
        w.reserveAmmo -= take;
      }
      return;
    }

    if (input.reloadJustPressed) {
      this.startReload();
    }

    // Cannot shoot while driving or dead/busted
    if (this.player.vehicle || this.player.dead || this.player.busted || this.player.switching) return;

    const w = this.current;
    const wantsFire = w.auto ? input.fire : input.fireJustPressed;
    if (!wantsFire || this.cooldown > 0) return;

    if (w.magSize > 0 && w.mag <= 0) {
      this.startReload();
      return;
    }

    this._fireWeapon(w, aiSystem, onCrime);
  }

  _fireWeapon(w, aiSystem, onCrime) {
    this.cooldown = w.fireRate;
    if (w.magSize > 0) {
      w.mag--;
      if (w.mag === 0 && w.reserveAmmo > 0) this.startReload();
    }

    // Face character toward camera aim forward
    const aimDir = new THREE.Vector3();
    this.camera.getWorldDirection(aimDir);
    this.player.activeChar.yaw = Math.atan2(aimDir.x, aimDir.z);

    const origin = this.camera.position.clone().addScaledVector(aimDir, 1.5);
    const muzzlePos = this.player.getMuzzleWorldPos();

    if (w.id === 'fists') {
      this.audio.playUIClick();
      this.player.activeChar.rightArm.rotation.x = -1.9;
      const hit = aiSystem.applyMeleeHit(this.player.position, aimDir, w.range, w.damage);
      if (hit) this.hitmarkerTimer = 0.2;
      return;
    }

    // Firearm VFX & SFX
    this.audio.playGunshot(w.id);
    this.engine.addShake(w.id === 'shotgun' ? 0.55 : w.id === 'smg' ? 0.14 : 0.24);
    this.muzzleLight.position.copy(muzzlePos);
    this.muzzleLight.intensity = 24;
    this._muzzleTimer = 0.055;
    this.particles.emitSparks(muzzlePos, w.id === 'shotgun' ? 10 : 4, 0xffd166);

    let anyHit = false;
    for (let p = 0; p < w.pellets; p++) {
      const dir = aimDir.clone();
      const sp = this.player.aiming ? w.spread * 0.45 : w.spread;
      dir.x += (Math.random() - 0.5) * sp;
      dir.y += (Math.random() - 0.5) * sp;
      dir.z += (Math.random() - 0.5) * sp;
      dir.normalize();

      const res = aiSystem.raycastShot(origin, dir, w.range, w.damage);
      const endPt = res.hitPoint || origin.clone().addScaledVector(dir, w.range);
      this.particles.spawnTracer(muzzlePos, endPt, w.id === 'shotgun' ? 0xff9f43 : 0xffe896);
      if (res.hit) {
        anyHit = true;
        this.particles.emitSparks(endPt, 6, res.hitEntity ? 0xff4d6d : 0xffd166);
      }
    }

    if (anyHit) this.hitmarkerTimer = 0.22;

    // Scare nearby pedestrians & trigger urban gunfire wanted chance
    aiSystem.scarePedestriansNear(this.player.position, 42);
    if (onCrime) onCrime('gunfire', this.player.position);
  }
}
