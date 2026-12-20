import * as THREE from 'three';

/**
 * ParticleSystem — Lightweight pooled VFX engine for GTA-style feedback:
 *  - Drift tire smoke clouds
 *  - Blue/violet Nitrous exhaust flames
 *  - Gunshot muzzle flash sparks & impact dust
 *  - Bullet tracers (glowing luminous streaks)
 *  - Vehicle crash sparks & explosion fireballs
 */
export class ParticleSystem {
  constructor(scene) {
    this.scene = scene;
    this.particles = [];
    this.tracers = [];

    this._boxGeo = new THREE.BoxGeometry(1, 1, 1);
    this._sphereGeo = new THREE.SphereGeometry(0.5, 6, 6);
    this._matCache = new Map();
  }

  _getMat(color, additive = false) {
    const key = `${color}_${additive ? 1 : 0}`;
    if (!this._matCache.has(key)) {
      this._matCache.set(
        key,
        new THREE.MeshBasicMaterial({
          color,
          transparent: true,
          opacity: 0.9,
          blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
          depthWrite: false,
        })
      );
    }
    return this._matCache.get(key);
  }

  spawn({
    pos,
    vel,
    color = 0xffffff,
    size = 0.35,
    endSize = 1.2,
    life = 0.6,
    gravity = 0,
    additive = false,
    sphere = true,
  }) {
    if (this.particles.length > 260) {
      const oldest = this.particles.shift();
      this.scene.remove(oldest.mesh);
    }
    const mat = this._getMat(color, additive).clone();
    const mesh = new THREE.Mesh(sphere ? this._sphereGeo : this._boxGeo, mat);
    mesh.position.copy(pos);
    mesh.scale.setScalar(size);
    this.scene.add(mesh);
    this.particles.push({
      mesh,
      vel: vel.clone(),
      size,
      endSize,
      life,
      maxLife: life,
      gravity,
    });
  }

  emitDriftSmoke(pos) {
    this.spawn({
      pos: pos.clone().add(new THREE.Vector3((Math.random() - 0.5) * 0.4, 0.15, (Math.random() - 0.5) * 0.4)),
      vel: new THREE.Vector3((Math.random() - 0.5) * 1.4, 1.0 + Math.random() * 0.9, (Math.random() - 0.5) * 1.4),
      color: 0xd9dee6,
      size: 0.3,
      endSize: 1.65,
      life: 0.65,
      gravity: 0.4,
      additive: false,
    });
  }

  emitNitroFlame(pos, backwardDir) {
    const v = backwardDir.clone().multiplyScalar(8 + Math.random() * 5);
    v.x += (Math.random() - 0.5) * 1.2;
    v.y += (Math.random() - 0.5) * 0.8;
    v.z += (Math.random() - 0.5) * 1.2;
    this.spawn({
      pos,
      vel: v,
      color: Math.random() > 0.35 ? 0x35e6ff : 0xc052ff,
      size: 0.28,
      endSize: 0.04,
      life: 0.18,
      additive: true,
    });
  }

  emitSparks(pos, count = 10, color = 0xffc857) {
    for (let i = 0; i < count; i++) {
      this.spawn({
        pos: pos.clone(),
        vel: new THREE.Vector3(
          (Math.random() - 0.5) * 10,
          2 + Math.random() * 6,
          (Math.random() - 0.5) * 10
        ),
        color,
        size: 0.14,
        endSize: 0.02,
        life: 0.28 + Math.random() * 0.2,
        gravity: -16,
        additive: true,
        sphere: false,
      });
    }
  }

  emitExplosion(pos) {
    for (let i = 0; i < 24; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 2 + Math.random() * 12;
      this.spawn({
        pos: pos.clone().add(new THREE.Vector3(0, 0.5, 0)),
        vel: new THREE.Vector3(Math.cos(ang) * spd, 3 + Math.random() * 9, Math.sin(ang) * spd),
        color: i % 3 === 0 ? 0xff451a : i % 3 === 1 ? 0xffb32b : 0x303238,
        size: 0.65,
        endSize: 2.8,
        life: 0.65 + Math.random() * 0.45,
        gravity: -4,
        additive: i % 3 !== 2,
      });
    }
  }

  spawnTracer(start, end, color = 0xffe28a) {
    const geo = new THREE.BufferGeometry().setFromPoints([start, end]);
    const mat = new THREE.LineBasicMaterial({
      color,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
    });
    const line = new THREE.Line(geo, mat);
    this.scene.add(line);
    this.tracers.push({ line, life: 0.09, maxLife: 0.09 });
  }

  update(dt) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.scene.remove(p.mesh);
        p.mesh.material.dispose();
        this.particles.splice(i, 1);
        continue;
      }
      const t = 1 - p.life / p.maxLife;
      p.vel.y += p.gravity * dt;
      p.mesh.position.addScaledVector(p.vel, dt);
      p.mesh.scale.setScalar(THREE.MathUtils.lerp(p.size, p.endSize, t));
      p.mesh.material.opacity = (1 - t) * 0.85;
    }

    for (let i = this.tracers.length - 1; i >= 0; i--) {
      const tr = this.tracers[i];
      tr.life -= dt;
      if (tr.life <= 0) {
        this.scene.remove(tr.line);
        tr.line.geometry.dispose();
        tr.line.material.dispose();
        this.tracers.splice(i, 1);
      } else {
        tr.line.material.opacity = tr.life / tr.maxLife;
      }
    }
  }
}
