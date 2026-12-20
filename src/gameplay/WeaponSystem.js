import * as THREE from 'three';

export const WEAPONS = [
  {
    id: 'fists',
    name: 'Pěsti',
    short: 'MELEE',
    icon: '✊',
    damage: 25,
    fireRate: 0.42,
    range: 3.5,
    magSize: 0,
    reserve: 0,
    spread: 0,
    pellets: 1,
    auto: false,
    price: 0,
    unlocked: true,
    dmgStat: 35,
    rofStat: 60,
    rngStat: 12,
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
    spread: 0.017,
    pellets: 1,
    auto: false,
    price: 0,
    unlocked: true,
    dmgStat: 55,
    rofStat: 62,
    rngStat: 72,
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
    unlocked: true,
    dmgStat: 48,
    rofStat: 96,
    rngStat: 80,
  },
  {
    id: 'shotgun',
    name: 'Tactical 12G',
    short: '12G',
    icon: '🔥',
    damage: 20,
    fireRate: 0.72,
    range: 44,
    magSize: 8,
    reserve: 32,
    spread: 0.082,
    pellets: 6,
    auto: false,
    price: 2500,
    unlocked: false,
    dmgStat: 98,
    rofStat: 30,
    rngStat: 42,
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

    this.arsenal = WEAPONS.map((w) => ({
      ...w,
      mag: w.magSize,
      reserveAmmo: w.reserve,
    }));
    this.currentIndex = 1;
    this.cooldown = 0;
    this.reloading = 0;
    this.reloadDuration = 1.15;
    this.hitmarkerTimer = 0;
    this.recoilKick = 0;
    this.spreadBloom = 0;

    // Calibrated r170 intense brief muzzle flash light
    this.muzzleLight = new THREE.PointLight(0xffb84d, 0, 18, 1.8);
    this.scene.add(this.muzzleLight);
    this._muzzleTimer = 0;

    this._syncModel();
  }

  get current() {
    return this.arsenal[this.currentIndex];
  }

  get reloadProgress() {
    return this.reloading > 0 ? Math.max(0, Math.min(1, 1 - this.reloading / this.reloadDuration)) : 0;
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
    this.player.setWeaponVisual(this.current.id);
  }

  startReload() {
    const w = this.current;
    if (this.reloading > 0 || w.magSize === 0 || w.mag >= w.magSize || w.reserveAmmo <= 0) return;
    this.reloading = this.reloadDuration;
    this.audio.playReload?.();
  }

  update(dt, input, aiSystem, onCrime) {
    this.cooldown = Math.max(0, this.cooldown - dt);
    this.hitmarkerTimer = Math.max(0, this.hitmarkerTimer - dt);
    this.recoilKick = Math.max(0, this.recoilKick - dt * 5.2);
    this.spreadBloom = Math.max(0, this.spreadBloom - dt * 3.5);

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

    if (input.reloadJustPressed) this.startReload();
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

    const aimDir = new THREE.Vector3();
    this.camera.getWorldDirection(aimDir);
    this.player.activeChar.yaw = Math.atan2(aimDir.x, aimDir.z);

    const origin = this.camera.position.clone().addScaledVector(aimDir, 1.5);
    const muzzlePos = this.player.getMuzzleWorldPos();

    if (w.id === 'fists') {
      this.audio.playUIClick();
      this.player.activeChar.rightArm.rotation.x = -1.9;
      if (aiSystem.applyMeleeHit(this.player.position, aimDir, w.range, w.damage)) {
        this.hitmarkerTimer = 0.22;
      }
      return;
    }

    // Recoil kick + muzzle flash + shell casing ejection!
    this.recoilKick = w.id === 'shotgun' ? 1.0 : w.id === 'smg' ? 0.35 : 0.55;
    this.spreadBloom = Math.min(1, this.spreadBloom + (w.id === 'smg' ? 0.22 : 0.38));
    this.player.camPitch = Math.min(0.95, this.player.camPitch + (w.id === 'shotgun' ? 0.025 : 0.006));

    const rightDir = new THREE.Vector3(Math.cos(this.player.camYaw), 0, -Math.sin(this.player.camYaw));
    this.particles.emitShell(muzzlePos, rightDir);

    this.audio.playGunshot(w.id);
    this.engine.addShake(w.id === 'shotgun' ? 0.58 : w.id === 'smg' ? 0.14 : 0.24);
    this.muzzleLight.position.copy(muzzlePos);
    this.muzzleLight.intensity = 22;
    this._muzzleTimer = 0.055;
    this.particles.emitSparks(muzzlePos, w.id === 'shotgun' ? 10 : 5, 0xffd166);

    let anyHit = false;
    let anyKill = false;
    for (let p = 0; p < w.pellets; p++) {
      const dir = aimDir.clone();
      const sp = (this.player.aiming ? w.spread * 0.42 : w.spread) * (1 + this.spreadBloom * 0.5);
      dir.x += (Math.random() - 0.5) * sp;
      dir.y += (Math.random() - 0.5) * sp;
      dir.z += (Math.random() - 0.5) * sp;
      dir.normalize();

      const res = aiSystem.raycastShot(origin, dir, w.range, w.damage);
      const endPt = res.hitPoint || origin.clone().addScaledVector(dir, w.range);
      this.particles.spawnTracer(muzzlePos, endPt, w.id === 'shotgun' ? 0xff9e44 : 0xffe896);
      if (res.hit) {
        anyHit = true;
        if (res.killed) anyKill = true;
        this.particles.emitSparks(endPt, 6, res.hitEntity ? 0xff4757 : 0xffd166);
      }
    }

    if (anyHit) this.hitmarkerTimer = 0.22;
    if (anyKill) this.audio.playKillChime?.();

    aiSystem.scarePedestriansNear(this.player.position, 44);
    if (onCrime) onCrime('gunfire', this.player.position);
  }
}
