import * as THREE from 'three';

/**
 * ParticleSystem — Leak-Free Pooled VFX Engine:
 * Drift smoke, Nitro flames, Muzzle sparks, Luminous tracers, Explosions,
 * Boat water wakes, Engine damage smoke, Brass shell casings & Asphalt Skid Marks!
 */
export class ParticleSystem {
  constructor(scene) {
    this.scene = scene;
    this.particles = [];
    this.tracers = [];
    this.skids = [];

    this._boxGeo = new THREE.BoxGeometry(1, 1, 1);
    this._sphereGeo = new THREE.SphereGeometry(0.5, 6, 6);
    this._skidGeo = new THREE.PlaneGeometry(0.32, 1.0);
    this._skidGeo.rotateX(-Math.PI / 2);
    this._skidMat = new THREE.MeshBasicMaterial({
      color: 0x0b0c10,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
    });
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
    opacity = 0.86,
  }) {
    if (this.particles.length >= 280) {
      const oldest = this.particles.shift();
      this.scene.remove(oldest.mesh);
      oldest.mesh.material.dispose();
    }
    const mat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
      depthWrite: false,
    });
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
      baseOpacity: opacity,
    });
  }

  addSkidMark(pos, yaw, length = 1.2) {
    if (this.skids.length > 160) {
      const old = this.skids.shift();
      this.scene.remove(old);
    }
    const m = new THREE.Mesh(this._skidGeo, this._skidMat);
    m.position.set(pos.x, pos.y + 0.145, pos.z);
    m.rotation.y = yaw;
    m.scale.set(1, 1, length);
    this.scene.add(m);
    this.skids.push(m);
  }

  emitDriftSmoke(pos) {
    this.spawn({
      pos: pos.clone().add(new THREE.Vector3((Math.random() - 0.5) * 0.4, 0.18, (Math.random() - 0.5) * 0.4)),
      vel: new THREE.Vector3((Math.random() - 0.5) * 1.6, 1.1 + Math.random() * 0.9, (Math.random() - 0.5) * 1.6),
      color: 0xe3e8f0,
      size: 0.34,
      endSize: 1.85,
      life: 0.72,
      gravity: 0.45,
      opacity: 0.58,
    });
  }

  emitEngineSmoke(pos, onFire = false) {
    this.spawn({
      pos: pos.clone().add(new THREE.Vector3((Math.random() - 0.5) * 0.45, 0, (Math.random() - 0.5) * 0.45)),
      vel: new THREE.Vector3((Math.random() - 0.5) * 0.8, 2.2 + Math.random() * 1.4, (Math.random() - 0.5) * 0.8),
      color: onFire ? (Math.random() > 0.4 ? 0xff6b22 : 0xffcf40) : 0x454a54,
      size: onFire ? 0.32 : 0.4,
      endSize: onFire ? 0.95 : 1.7,
      life: onFire ? 0.35 : 0.9,
      gravity: 0.8,
      additive: onFire,
      opacity: onFire ? 0.92 : 0.55,
    });
  }

  emitWake(pos, backwardDir) {
    this.spawn({
      pos: pos.clone().add(new THREE.Vector3((Math.random() - 0.5) * 1.4, 0.12, (Math.random() - 0.5) * 1.4)),
      vel: backwardDir.clone().multiplyScalar(2.4 + Math.random() * 2.2).add(new THREE.Vector3(0, 0.65, 0)),
      color: 0xdff6ff,
      size: 0.55,
      endSize: 2.35,
      life: 0.75,
      gravity: -0.6,
      opacity: 0.62,
    });
  }

  emitNitroFlame(pos, backwardDir) {
    const v = backwardDir.clone().multiplyScalar(9 + Math.random() * 6);
    v.x += (Math.random() - 0.5) * 1.2;
    v.y += (Math.random() - 0.5) * 0.8;
    v.z += (Math.random() - 0.5) * 1.2;
    this.spawn({
      pos,
      vel: v,
      color: Math.random() > 0.35 ? 0x2ee6ff : 0xff4b8b,
      size: 0.3,
      endSize: 0.04,
      life: 0.18,
      additive: true,
    });
  }

  emitShell(pos, rightDir) {
    this.spawn({
      pos: pos.clone(),
      vel: rightDir.clone().multiplyScalar(2.5 + Math.random() * 1.5).add(new THREE.Vector3(0, 3.2, 0)),
      color: 0xffd166,
      size: 0.07,
      endSize: 0.07,
      life: 0.45,
      gravity: -16,
      sphere: false,
      opacity: 0.95,
    });
  }

  emitSparks(pos, count = 10, color = 0xffc857) {
    for (let i = 0; i < count; i++) {
      this.spawn({
        pos: pos.clone(),
        vel: new THREE.Vector3(
          (Math.random() - 0.5) * 11,
          2.2 + Math.random() * 6.5,
          (Math.random() - 0.5) * 11
        ),
        color,
        size: 0.13,
        endSize: 0.02,
        life: 0.25 + Math.random() * 0.22,
        gravity: -17,
        additive: true,
        sphere: false,
      });
    }
  }

  emitExplosion(pos) {
    for (let i = 0; i < 28; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 2.5 + Math.random() * 13;
      const kind = i % 3;
      this.spawn({
        pos: pos.clone().add(new THREE.Vector3(0, 0.55, 0)),
        vel: new THREE.Vector3(Math.cos(ang) * spd, 3.5 + Math.random() * 9.5, Math.sin(ang) * spd),
        color: kind === 0 ? 0xff451a : kind === 1 ? 0xffbe33 : 0x26282e,
        size: kind === 2 ? 0.85 : 0.65,
        endSize: kind === 2 ? 3.4 : 2.6,
        life: 0.65 + Math.random() * 0.55,
        gravity: kind === 2 ? 1.5 : -5,
        additive: kind !== 2,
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
    this.tracers.push({ line, life: 0.085, maxLife: 0.085 });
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
      p.mesh.material.opacity = (1 - t) * p.baseOpacity;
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
