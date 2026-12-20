import * as THREE from 'three';
import { Sky } from 'three/examples/jsm/objects/Sky.js';

/**
 * AtmosphereSystem — Physically Based Sky, Weather (Clear / Prague Neon Rain),
 * Calibrated r170 Street/Window Illumination, Volumetric Horizon Clouds,
 * Golden-Hour Dust Motes & Soaring Vltava Birds.
 */
export const TIME_PRESETS = {
  golden: {
    id: 'golden',
    label: 'Zlatá hodina',
    sub: 'Vice Sunset',
    clock: '19:42',
    elevation: 6.2,
    azimuth: 238,
    turbidity: 8.2,
    rayleigh: 3.2,
    mieCoefficient: 0.0085,
    mieDirectionalG: 0.87,
    sunColor: 0xff9452,
    sunIntensity: 3.5,
    hemiSky: 0xff8ea8,
    hemiGround: 0x262038,
    hemiIntensity: 1.05,
    fogColor: 0xd97d76,
    fogDensity: 0.00135,
    exposure: 1.06,
    bloomStrength: 0.50,
    nightFactor: 0.72,
    waterDeep: 0x16253c,
    waterShallow: 0x3b6682,
    waterSunColor: 0xffaa5e,
  },
  night: {
    id: 'night',
    label: 'Neonová noc',
    sub: 'Praha Midnight',
    clock: '23:18',
    elevation: -4.5,
    azimuth: 210,
    turbidity: 2.2,
    rayleigh: 0.45,
    mieCoefficient: 0.003,
    mieDirectionalG: 0.76,
    sunColor: 0x86adff,
    sunIntensity: 1.15,
    hemiSky: 0x2c4276,
    hemiGround: 0x0e101c,
    hemiIntensity: 0.88,
    fogColor: 0x10162b,
    fogDensity: 0.00185,
    exposure: 1.14,
    bloomStrength: 0.82,
    nightFactor: 1.0,
    waterDeep: 0x081122,
    waterShallow: 0x172d4c,
    waterSunColor: 0x7cb8ff,
  },
  day: {
    id: 'day',
    label: 'Letní poledne',
    sub: 'Praha Noon',
    clock: '13:30',
    elevation: 46.0,
    azimuth: 172,
    turbidity: 2.8,
    rayleigh: 1.45,
    mieCoefficient: 0.0038,
    mieDirectionalG: 0.8,
    sunColor: 0xfff3d8,
    sunIntensity: 3.1,
    hemiSky: 0x90ccff,
    hemiGround: 0x3c4a35,
    hemiIntensity: 1.12,
    fogColor: 0xaad0ea,
    fogDensity: 0.0008,
    exposure: 0.96,
    bloomStrength: 0.24,
    nightFactor: 0.06,
    waterDeep: 0x124468,
    waterShallow: 0x2c8ca8,
    waterSunColor: 0xfff6dc,
  },
  dawn: {
    id: 'dawn',
    label: 'Ranní mlha',
    sub: 'Soutok Dawn',
    clock: '06:15',
    elevation: 4.8,
    azimuth: 78,
    turbidity: 9.2,
    rayleigh: 2.7,
    mieCoefficient: 0.011,
    mieDirectionalG: 0.88,
    sunColor: 0xffb68a,
    sunIntensity: 2.45,
    hemiSky: 0x9db8e4,
    hemiGround: 0x2d2f3c,
    hemiIntensity: 0.98,
    fogColor: 0xc8a4ac,
    fogDensity: 0.00205,
    exposure: 1.02,
    bloomStrength: 0.44,
    nightFactor: 0.40,
    waterDeep: 0x192e42,
    waterShallow: 0x456e80,
    waterSunColor: 0xffc899,
  },
};

export class AtmosphereSystem {
  constructor(engine) {
    this.engine = engine;
    this.scene = engine.scene;
    this.currentPresetId = 'golden';
    this.weather = 'clear'; // 'clear' | 'rain'
    this.nightFactor = 0.72;
    this.sunDir = new THREE.Vector3(0, 0.2, -1).normalize();

    this.streetLights = [];
    this.streetGlowMeshes = [];
    this.waterMaterials = [];
    this.buildingMaterials = [];
    this.roadMaterials = [];

    this._lightningTimer = 7 + Math.random() * 10;
    this._lightningFlash = 0;

    // Physical Sky Dome
    this.sky = new Sky();
    this.sky.scale.setScalar(4500);
    this.scene.add(this.sky);

    // Primary Sun / Moon directional light with sharp shadows
    this.sunLight = new THREE.DirectionalLight(0xff9452, 3.5);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(2048, 2048);
    this.sunLight.shadow.camera.near = 10;
    this.sunLight.shadow.camera.far = 520;
    const d = 155;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.00045;
    this.sunLight.shadow.normalBias = 0.045;
    this.scene.add(this.sunLight);
    this.scene.add(this.sunLight.target);

    // Atmospheric bounce light
    this.hemiLight = new THREE.HemisphereLight(0xff8ea8, 0x262038, 1.05);
    this.scene.add(this.hemiLight);

    // Opposite-horizon rim light for sculptural silhouettes on cars & buildings
    this.rimLight = new THREE.DirectionalLight(0x4fd2ff, 0.62);
    this.rimLight.position.set(140, 65, 160);
    this.scene.add(this.rimLight);

    this.scene.fog = new THREE.FogExp2(0xd97d76, 0.00135);

    this._createStars();
    this._createClouds();
    this._createRain();
    this._createAmbientMotes();
    this._createBirds();

    this.applyPreset('golden', true);
  }

  _createStars() {
    const count = 1100;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(0.14 + Math.random() * 0.86);
      const r = 1480;
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.cos(phi);
      pos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.starMat = new THREE.PointsMaterial({
      color: 0xe3eeff,
      size: 3.6,
      transparent: true,
      opacity: 0.25,
      fog: false,
      depthWrite: false,
    });
    this.stars = new THREE.Points(geo, this.starMat);
    this.scene.add(this.stars);
  }

  _createClouds() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 192;
    const ctx = c.getContext('2d');
    const blobs = [
      [256, 118, 92], [176, 124, 68], [336, 124, 72],
      [112, 134, 48], [404, 134, 48], [218, 84, 58],
      [294, 88, 56], [256, 70, 50],
    ];
    for (const [bx, by, br] of blobs) {
      const g = ctx.createRadialGradient(bx, by, 6, bx, by, br);
      g.addColorStop(0, 'rgba(255,255,255,0.52)');
      g.addColorStop(0.55, 'rgba(255,232,226,0.24)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(bx, by, br, 0, Math.PI * 2);
      ctx.fill();
    }
    const tex = new THREE.CanvasTexture(c);
    this.cloudMat = new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      opacity: 0.56,
      depthWrite: false,
      fog: false,
      side: THREE.DoubleSide,
      color: 0xffc4b5,
    });

    this.cloudGroup = new THREE.Group();
    const geo = new THREE.PlaneGeometry(240, 96);
    for (let i = 0; i < 28; i++) {
      const m = new THREE.Mesh(geo, this.cloudMat);
      const ang = (i / 28) * Math.PI * 2 + (Math.random() - 0.5) * 0.22;
      const dist = 420 + Math.random() * 520;
      m.position.set(Math.cos(ang) * dist, 135 + Math.random() * 90, Math.sin(ang) * dist);
      m.lookAt(0, m.position.y * 0.85, 0);
      m.scale.set(0.9 + Math.random() * 1.15, 0.75 + Math.random() * 0.65, 1);
      this.cloudGroup.add(m);
    }
    this.scene.add(this.cloudGroup);
  }

  _createRain() {
    // 1100 angled rain streaks moving in a box around the player camera
    this._rainCount = 1100;
    const positions = new Float32Array(this._rainCount * 6);
    this._rainDrops = [];
    for (let i = 0; i < this._rainCount; i++) {
      this._rainDrops.push({
        x: (Math.random() - 0.5) * 90,
        y: Math.random() * 44,
        z: (Math.random() - 0.5) * 90,
        spd: 34 + Math.random() * 14,
        len: 1.4 + Math.random() * 1.2,
      });
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.rainMat = new THREE.LineBasicMaterial({
      color: 0xaad4ff,
      transparent: true,
      opacity: 0.36,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.rainLines = new THREE.LineSegments(geo, this.rainMat);
    this.rainLines.visible = false;
    this.rainLines.frustumCulled = false;
    this.scene.add(this.rainLines);
  }

  _createAmbientMotes() {
    // Soft floating golden-hour pollen / night dust particles near the ground
    const count = 160;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 70;
      pos[i * 3 + 1] = 0.8 + Math.random() * 9;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 70;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.moteMat = new THREE.PointsMaterial({
      color: 0xffe2a8,
      size: 0.24,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.motes = new THREE.Points(geo, this.moteMat);
    this.scene.add(this.motes);
  }

  _createBirds() {
    // Graceful circling flock soaring high over the Vltava confluence
    this.birds = [];
    const birdMat = new THREE.MeshBasicMaterial({ color: 0x1b1e28, side: THREE.DoubleSide });
    const wingGeo = new THREE.BufferGeometry();
    wingGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(new Float32Array([0, 0, 0.25, 0.9, 0.15, -0.2, 0, 0, -0.35]), 3)
    );
    for (let i = 0; i < 12; i++) {
      const bird = new THREE.Group();
      const l = new THREE.Mesh(wingGeo, birdMat);
      const r = new THREE.Mesh(wingGeo, birdMat);
      r.scale.x = -1;
      bird.add(l, r);
      this.scene.add(bird);
      this.birds.push({
        group: bird,
        l,
        r,
        cx: 75 + (i % 3) * 35 - 35,
        cz: -10 + Math.floor(i / 3) * 45 - 50,
        radius: 26 + Math.random() * 28,
        y: 34 + Math.random() * 22,
        ang: (i / 12) * Math.PI * 2,
        spd: 0.22 + Math.random() * 0.14,
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  registerWaterMaterial(mat) {
    this.waterMaterials.push(mat);
    this._syncWater(TIME_PRESETS[this.currentPresetId]);
  }

  registerBuildingMaterial(mat) {
    if (mat && !this.buildingMaterials.includes(mat)) {
      this.buildingMaterials.push(mat);
      mat.emissiveIntensity = 0.08 + this.nightFactor * 1.18;
    }
  }

  registerRoadMaterial(mat) {
    if (mat && !this.roadMaterials.includes(mat)) {
      this.roadMaterials.push(mat);
      this._syncRoadWetness();
    }
  }

  registerStreetLamp(glowMesh, pointLight = null) {
    if (glowMesh) this.streetGlowMeshes.push(glowMesh);
    if (pointLight) this.streetLights.push(pointLight);
  }

  cyclePreset() {
    const keys = Object.keys(TIME_PRESETS);
    const idx = (keys.indexOf(this.currentPresetId) + 1) % keys.length;
    this.applyPreset(keys[idx]);
    return TIME_PRESETS[keys[idx]];
  }

  toggleWeather() {
    this.setWeather(this.weather === 'clear' ? 'rain' : 'clear');
    return this.weather;
  }

  setWeather(mode) {
    this.weather = mode === 'rain' ? 'rain' : 'clear';
    const isRain = this.weather === 'rain';
    this.rainLines.visible = isRain;
    this.engine.setRainTint(isRain ? 1.0 : 0.0);
    this.applyPreset(this.currentPresetId, true);
    this._syncRoadWetness();
  }

  _syncRoadWetness() {
    const isRain = this.weather === 'rain';
    for (const m of this.roadMaterials) {
      m.roughness = isRain ? 0.24 : 0.68;
      m.metalness = isRain ? 0.42 : 0.14;
      m.envMapIntensity = isRain ? 1.6 : 0.9;
    }
  }

  applyPreset(id, skipEnvRefresh = false) {
    const p = TIME_PRESETS[id] || TIME_PRESETS.golden;
    this.currentPresetId = p.id;
    const isRain = this.weather === 'rain';
    this.nightFactor = isRain ? Math.min(1, p.nightFactor + 0.22) : p.nightFactor;

    const uniforms = this.sky.material.uniforms;
    uniforms['turbidity'].value = isRain ? p.turbidity + 4 : p.turbidity;
    uniforms['rayleigh'].value = isRain ? p.rayleigh * 0.65 : p.rayleigh;
    uniforms['mieCoefficient'].value = p.mieCoefficient;
    uniforms['mieDirectionalG'].value = p.mieDirectionalG;

    const phi = THREE.MathUtils.degToRad(90 - Math.max(p.elevation, -10));
    const theta = THREE.MathUtils.degToRad(p.azimuth);
    this.sunDir.setFromSphericalCoords(1, phi, theta).normalize();
    uniforms['sunPosition'].value.copy(this.sunDir);

    const lightDir = this.sunDir.clone();
    if (p.elevation < 2) {
      lightDir.set(-0.45, 0.72, -0.52).normalize();
    }
    this._lightOffset = lightDir.multiplyScalar(220);

    this.sunLight.color.setHex(p.sunColor);
    this.sunLight.intensity = isRain ? p.sunIntensity * 0.65 : p.sunIntensity;
    this._baseSunIntensity = this.sunLight.intensity;

    this.hemiLight.color.setHex(isRain ? 0x5c7296 : p.hemiSky);
    this.hemiLight.groundColor.setHex(p.hemiGround);
    this.hemiLight.intensity = p.hemiIntensity;

    const fogHex = isRain && p.id === 'day' ? 0x627386 : p.fogColor;
    this.scene.fog.color.setHex(fogHex);
    this.scene.fog.density = isRain ? p.fogDensity * 1.42 : p.fogDensity;

    this.engine.renderer.toneMappingExposure = p.exposure;
    if (this.engine.bloomPass) {
      this.engine.bloomPass.strength =
        this.engine.quality === 'performance' ? 0 : isRain ? Math.min(0.95, p.bloomStrength + 0.16) : p.bloomStrength;
    }

    // Stars & clouds tint
    this.starMat.opacity = isRain ? 0 : p.id === 'night' ? 0.92 : p.id === 'golden' ? 0.25 : p.id === 'dawn' ? 0.18 : 0.0;
    this.cloudMat.color.setHex(
      isRain ? 0x3b485e : p.id === 'golden' ? 0xffb7a6 : p.id === 'night' ? 0x1e2c52 : p.id === 'dawn' ? 0xffd0c0 : 0xffffff
    );
    this.cloudMat.opacity = isRain ? 0.78 : p.id === 'night' ? 0.26 : 0.54;

    // Motes color & visibility
    this.moteMat.opacity = isRain ? 0 : p.id === 'golden' ? 0.6 : p.id === 'night' ? 0.45 : 0.25;
    this.moteMat.color.setHex(p.id === 'night' ? 0x6de8ff : 0xffe4aa);

    // Building windows, street glow meshes & calibrated r170 street PointLights!
    for (const mat of this.buildingMaterials) {
      mat.emissiveIntensity = 0.06 + this.nightFactor * 1.25;
    }
    for (const m of this.streetGlowMeshes) {
      if (m.material) m.material.emissiveIntensity = 0.25 + this.nightFactor * 2.6;
    }
    for (const l of this.streetLights) {
      // Three.js r170 physical decay requires higher candela/intensity for crisp night street pools!
      l.intensity = this.nightFactor * 88;
    }

    this._syncWater(p);
    this._syncRoadWetness();

    if (!skipEnvRefresh) {
      this.engine.refreshEnvironmentFromSky(this.sky);
    }
  }

  _syncWater(p) {
    const isRain = this.weather === 'rain';
    for (const mat of this.waterMaterials) {
      if (mat.uniforms) {
        mat.uniforms.uSunDir.value.copy(this.sunDir);
        mat.uniforms.uDeepColor.value.setHex(p.waterDeep);
        mat.uniforms.uShallowColor.value.setHex(p.waterShallow);
        mat.uniforms.uSunColor.value.setHex(p.waterSunColor);
        mat.uniforms.uFogColor.value.setHex(this.scene.fog.color.getHex());
        mat.uniforms.uFogDensity.value = this.scene.fog.density;
        if (mat.uniforms.uRain) mat.uniforms.uRain.value = isRain ? 1.0 : 0.0;
      }
    }
  }

  update(dt, focusPosition) {
    if (focusPosition && this._lightOffset) {
      const sx = Math.round(focusPosition.x / 4) * 4;
      const sz = Math.round(focusPosition.z / 4) * 4;
      this.sunLight.target.position.set(sx, 0, sz);
      this.sunLight.position.set(
        sx + this._lightOffset.x,
        Math.max(48, this._lightOffset.y),
        sz + this._lightOffset.z
      );
      this.sunLight.target.updateMatrixWorld();

      // Anchor floating dust motes around camera focus
      this.motes.position.set(Math.round(focusPosition.x / 20) * 20, 0, Math.round(focusPosition.z / 20) * 20);
      this.motes.rotation.y += dt * 0.04;

      // Update angled falling rain box around camera focus
      if (this.weather === 'rain') {
        const attr = this.rainLines.geometry.attributes.position;
        const arr = attr.array;
        const fx = focusPosition.x;
        const fy = focusPosition.y;
        const fz = focusPosition.z;
        for (let i = 0; i < this._rainCount; i++) {
          const d = this._rainDrops[i];
          d.y -= d.spd * dt;
          d.x -= 4.5 * dt;
          if (d.y < -2) {
            d.y = 38 + Math.random() * 6;
            d.x = (Math.random() - 0.5) * 90;
            d.z = (Math.random() - 0.5) * 90;
          }
          const idx = i * 6;
          arr[idx] = fx + d.x;
          arr[idx + 1] = fy + d.y;
          arr[idx + 2] = fz + d.z;
          arr[idx + 3] = fx + d.x - 0.16;
          arr[idx + 4] = fy + d.y - d.len;
          arr[idx + 5] = fz + d.z;
        }
        attr.needsUpdate = true;

        // Occasional distant Prague storm lightning pulse
        this._lightningTimer -= dt;
        if (this._lightningTimer <= 0) {
          this._lightningFlash = 1.0;
          this._lightningTimer = 9 + Math.random() * 14;
        }
      }
    }

    if (this._lightningFlash > 0) {
      this._lightningFlash = Math.max(0, this._lightningFlash - dt * 4.5);
      this.sunLight.intensity = (this._baseSunIntensity || 2) + this._lightningFlash * 5.2;
    }

    if (this.cloudGroup) {
      this.cloudGroup.rotation.y += dt * 0.0035;
    }

    // Animate soaring bird flock above Vltava
    const t = this.engine.elapsed;
    for (const b of this.birds) {
      b.ang += b.spd * dt;
      const nx = b.cx + Math.cos(b.ang) * b.radius;
      const nz = b.cz + Math.sin(b.ang) * b.radius;
      const ny = b.y + Math.sin(t * 0.7 + b.phase) * 2.5;
      b.group.position.set(nx, ny, nz);
      b.group.rotation.y = -b.ang;
      const flap = Math.sin(t * 6.5 + b.phase) * 0.45;
      b.l.rotation.z = flap;
      b.r.rotation.z = -flap;
    }
  }
}
