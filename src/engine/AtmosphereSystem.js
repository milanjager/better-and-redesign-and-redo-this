import * as THREE from 'three';
import { Sky } from 'three/examples/jsm/objects/Sky.js';

/**
 * AtmosphereSystem — Unreal Engine SkyAtmosphere-inspired Lighting & Time-of-Day Engine.
 * Supports 4 cinematic moods:
 *  - 'golden'   : GTA VI Vice Golden Hour (coral-magenta-amber sunset, warm reflections, glowing neon)
 *  - 'night'    : Neon Prague Midnight (deep indigo sky, crisp moonlight, max bloom neon & headlights)
 *  - 'day'      : Crisp Prague Summer Day (bright azure sky, high contrast shadows)
 *  - 'dawn'     : River Confluence Dawn (soft rose mist over Vltava & Berounka)
 */
export const TIME_PRESETS = {
  golden: {
    id: 'golden',
    label: 'Vice Golden Hour',
    clock: '19:42',
    elevation: 6.5,
    azimuth: 235,
    turbidity: 8.5,
    rayleigh: 3.1,
    mieCoefficient: 0.008,
    mieDirectionalG: 0.86,
    sunColor: 0xff8f52,
    sunIntensity: 3.4,
    hemiSky: 0xff89b5,
    hemiGround: 0x26203a,
    hemiIntensity: 1.05,
    fogColor: 0xd97478,
    fogDensity: 0.00145,
    exposure: 1.08,
    bloomStrength: 0.58,
    nightFactor: 0.72,
    waterDeep: 0x162238,
    waterShallow: 0x385978,
    waterSunColor: 0xffa65c,
  },
  night: {
    id: 'night',
    label: 'Neon Midnight',
    clock: '23:18',
    elevation: -4.0,
    azimuth: 210,
    turbidity: 2.0,
    rayleigh: 0.45,
    mieCoefficient: 0.003,
    mieDirectionalG: 0.75,
    sunColor: 0x7ba4ff,
    sunIntensity: 0.9,
    hemiSky: 0x243462,
    hemiGround: 0x0b0c18,
    hemiIntensity: 0.75,
    fogColor: 0x0e1326,
    fogDensity: 0.0021,
    exposure: 1.12,
    bloomStrength: 0.92,
    nightFactor: 1.0,
    waterDeep: 0x081020,
    waterShallow: 0x152845,
    waterSunColor: 0x78b2ff,
  },
  day: {
    id: 'day',
    label: 'Praha Noon',
    clock: '13:30',
    elevation: 48.0,
    azimuth: 175,
    turbidity: 3.2,
    rayleigh: 1.5,
    mieCoefficient: 0.004,
    mieDirectionalG: 0.8,
    sunColor: 0xfff4dd,
    sunIntensity: 3.1,
    hemiSky: 0x8cc9ff,
    hemiGround: 0x3b4834,
    hemiIntensity: 1.1,
    fogColor: 0xa9cde6,
    fogDensity: 0.00085,
    exposure: 0.98,
    bloomStrength: 0.28,
    nightFactor: 0.08,
    waterDeep: 0x134263,
    waterShallow: 0x2c839e,
    waterSunColor: 0xfff5db,
  },
  dawn: {
    id: 'dawn',
    label: 'Confluence Mist',
    clock: '06:15',
    elevation: 4.5,
    azimuth: 78,
    turbidity: 9.0,
    rayleigh: 2.6,
    mieCoefficient: 0.011,
    mieDirectionalG: 0.88,
    sunColor: 0xffb38a,
    sunIntensity: 2.3,
    hemiSky: 0x99b3df,
    hemiGround: 0x2e2f3d,
    hemiIntensity: 0.95,
    fogColor: 0xc29fa8,
    fogDensity: 0.0023,
    exposure: 1.02,
    bloomStrength: 0.48,
    nightFactor: 0.42,
    waterDeep: 0x1a2d40,
    waterShallow: 0x456b7d,
    waterSunColor: 0xffc699,
  },
};

export class AtmosphereSystem {
  constructor(engine) {
    this.engine = engine;
    this.scene = engine.scene;
    this.currentPresetId = 'golden';
    this.nightFactor = 0.72;
    this.sunDir = new THREE.Vector3(0, 0.2, -1).normalize();
    this.streetLights = [];
    this.streetGlowMeshes = [];
    this.waterMaterials = [];
    this.buildingMaterials = [];

    // Physically based Sky dome
    this.sky = new Sky();
    this.sky.scale.setScalar(4500);
    this.scene.add(this.sky);

    // Primary Sun / Moon directional light with crisp shadows
    this.sunLight = new THREE.DirectionalLight(0xff8f52, 3.4);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(2048, 2048);
    this.sunLight.shadow.camera.near = 10;
    this.sunLight.shadow.camera.far = 480;
    const d = 140;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.0005;
    this.sunLight.shadow.normalBias = 0.04;
    this.scene.add(this.sunLight);
    this.scene.add(this.sunLight.target);

    // Hemisphere atmospheric bounce light (Lumen-style sky/ground GI approximation)
    this.hemiLight = new THREE.HemisphereLight(0xff89b5, 0x26203a, 1.05);
    this.scene.add(this.hemiLight);

    // Subtle Vice rim fill light from opposite horizon
    this.rimLight = new THREE.DirectionalLight(0x4bc6ff, 0.55);
    this.rimLight.position.set(120, 60, 140);
    this.scene.add(this.rimLight);

    // Exponential atmospheric depth fog
    this.scene.fog = new THREE.FogExp2(0xd97478, 0.00145);

    // Night starfield
    this._createStars();
    // Stylized volumetric cloud layer
    this._createClouds();

    this.applyPreset('golden', true);
  }

  _createStars() {
    const count = 900;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(0.15 + Math.random() * 0.85);
      const r = 1400;
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.cos(phi);
      pos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.starMat = new THREE.PointsMaterial({
      color: 0xdbe8ff,
      size: 3.4,
      transparent: true,
      opacity: 0.35,
      fog: false,
      depthWrite: false,
    });
    this.stars = new THREE.Points(geo, this.starMat);
    this.scene.add(this.stars);
  }

  _createClouds() {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 128;
    const ctx = c.getContext('2d');
    const blobs = [
      [128, 72, 62],
      [82, 76, 46],
      [174, 76, 48],
      [108, 52, 42],
      [152, 54, 44],
    ];
    for (const [bx, by, br] of blobs) {
      const g = ctx.createRadialGradient(bx, by, 4, bx, by, br);
      g.addColorStop(0, 'rgba(255,255,255,0.52)');
      g.addColorStop(0.6, 'rgba(255,235,230,0.22)');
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
      opacity: 0.55,
      depthWrite: false,
      fog: false,
      side: THREE.DoubleSide,
      color: 0xffc6b8,
    });

    this.cloudGroup = new THREE.Group();
    const geo = new THREE.PlaneGeometry(180, 90);
    for (let i = 0; i < 24; i++) {
      const m = new THREE.Mesh(geo, this.cloudMat);
      const ang = (i / 24) * Math.PI * 2 + Math.random() * 0.25;
      const dist = 360 + Math.random() * 480;
      m.position.set(Math.cos(ang) * dist, 150 + Math.random() * 75, Math.sin(ang) * dist);
      m.lookAt(0, m.position.y, 0);
      m.scale.setScalar(0.8 + Math.random() * 1.1);
      this.cloudGroup.add(m);
    }
    this.scene.add(this.cloudGroup);
  }

  registerWaterMaterial(mat) {
    this.waterMaterials.push(mat);
    this._syncWater(TIME_PRESETS[this.currentPresetId]);
  }

  registerBuildingMaterial(mat) {
    if (!this.buildingMaterials.includes(mat)) {
      this.buildingMaterials.push(mat);
      mat.emissiveIntensity = 0.1 + this.nightFactor * 1.15;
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

  applyPreset(id, skipEnvRefresh = false) {
    const p = TIME_PRESETS[id] || TIME_PRESETS.golden;
    this.currentPresetId = p.id;
    this.nightFactor = p.nightFactor;

    // Configure physical Sky shader
    const uniforms = this.sky.material.uniforms;
    uniforms['turbidity'].value = p.turbidity;
    uniforms['rayleigh'].value = p.rayleigh;
    uniforms['mieCoefficient'].value = p.mieCoefficient;
    uniforms['mieDirectionalG'].value = p.mieDirectionalG;

    const phi = THREE.MathUtils.degToRad(90 - Math.max(p.elevation, -10));
    const theta = THREE.MathUtils.degToRad(p.azimuth);
    this.sunDir.setFromSphericalCoords(1, phi, theta).normalize();
    uniforms['sunPosition'].value.copy(this.sunDir);

    // Direction of primary light (if night, place moon high enough to cast crisp moonlight shadows)
    const lightDir = this.sunDir.clone();
    if (p.elevation < 2) {
      lightDir.set(-0.45, 0.72, -0.52).normalize();
    }
    this._lightOffset = lightDir.multiplyScalar(210);

    this.sunLight.color.setHex(p.sunColor);
    this.sunLight.intensity = p.sunIntensity;
    this.hemiLight.color.setHex(p.hemiSky);
    this.hemiLight.groundColor.setHex(p.hemiGround);
    this.hemiLight.intensity = p.hemiIntensity;

    this.scene.fog.color.setHex(p.fogColor);
    this.scene.fog.density = p.fogDensity;

    this.engine.renderer.toneMappingExposure = p.exposure;
    if (this.engine.bloomPass) {
      this.engine.bloomPass.strength = this.engine.quality === 'performance' ? 0 : p.bloomStrength;
    }

    // Stars & clouds tint
    this.starMat.opacity = p.id === 'night' ? 0.92 : p.id === 'golden' ? 0.25 : p.id === 'dawn' ? 0.2 : 0.0;
    this.cloudMat.color.setHex(
      p.id === 'golden' ? 0xffb3a2 : p.id === 'night' ? 0x1e2c52 : p.id === 'dawn' ? 0xffd0c0 : 0xffffff
    );
    this.cloudMat.opacity = p.id === 'night' ? 0.24 : 0.56;

    // Modulate building windows & street lamps
    for (const mat of this.buildingMaterials) {
      mat.emissiveIntensity = 0.05 + this.nightFactor * 1.25;
    }
    for (const m of this.streetGlowMeshes) {
      if (m.material) m.material.emissiveIntensity = 0.2 + this.nightFactor * 2.4;
    }
    for (const l of this.streetLights) {
      l.intensity = this.nightFactor * 18;
    }

    this._syncWater(p);

    if (!skipEnvRefresh) {
      this.engine.refreshEnvironmentFromSky(this.sky);
    }
  }

  _syncWater(p) {
    for (const mat of this.waterMaterials) {
      if (mat.uniforms) {
        mat.uniforms.uSunDir.value.copy(this.sunDir);
        mat.uniforms.uDeepColor.value.setHex(p.waterDeep);
        mat.uniforms.uShallowColor.value.setHex(p.waterShallow);
        mat.uniforms.uSunColor.value.setHex(p.waterSunColor);
        mat.uniforms.uFogColor.value.setHex(p.fogColor);
        mat.uniforms.uFogDensity.value = p.fogDensity;
      }
    }
  }

  /** Follow player smoothly with shadow frustum so shadows stay ultra-sharp anywhere in Soutok! */
  update(dt, focusPosition) {
    if (focusPosition && this._lightOffset) {
      // Snap shadow target to 4m grid to eliminate shadow shimmering
      const sx = Math.round(focusPosition.x / 4) * 4;
      const sz = Math.round(focusPosition.z / 4) * 4;
      this.sunLight.target.position.set(sx, 0, sz);
      this.sunLight.position.set(
        sx + this._lightOffset.x,
        Math.max(45, this._lightOffset.y),
        sz + this._lightOffset.z
      );
      this.sunLight.target.updateMatrixWorld();
    }
    if (this.cloudGroup) {
      this.cloudGroup.rotation.y += dt * 0.004;
    }
  }
}
