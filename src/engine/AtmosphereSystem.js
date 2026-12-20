import * as THREE from 'three';

/**
 * Custom Procedural GLSL Sky & Volumetric FBM Cloud Dome (GTA V / VI inspired!).
 * Eliminates ugly cardboard sprite clouds — renders crisp Rayleigh-Mie sky gradient,
 * glowing solar disk, and drifting layered cumulus/cirrus clouds with sunlit golden edges!
 */
const SkyDomeShader = {
  uniforms: {
    uTime: { value: 0 },
    uSunDir: { value: new THREE.Vector3(-0.7, 0.2, -0.68).normalize() },
    uZenithColor: { value: new THREE.Color(0x1f4f8a) },
    uHorizonColor: { value: new THREE.Color(0xf2a77d) },
    uGroundColor: { value: new THREE.Color(0x3a424e) },
    uSunColor: { value: new THREE.Color(0xffe1a8) },
    uCloudColor: { value: new THREE.Color(0xfff1e0) },
    uCloudShadow: { value: new THREE.Color(0x6b728e) },
    uCloudCover: { value: 0.46 },
    uStarOpacity: { value: 0.0 },
  },
  vertexShader: /* glsl */ `
    varying vec3 vWorldDir;
    void main() {
      vec4 wp = modelMatrix * vec4(position, 1.0);
      vWorldDir = normalize(wp.xyz);
      gl_Position = projectionMatrix * viewMatrix * wp;
    }
  `,
  fragmentShader: /* glsl */ `
    uniform float uTime;
    uniform vec3 uSunDir;
    uniform vec3 uZenithColor;
    uniform vec3 uHorizonColor;
    uniform vec3 uGroundColor;
    uniform vec3 uSunColor;
    uniform vec3 uCloudColor;
    uniform vec3 uCloudShadow;
    uniform float uCloudCover;
    uniform float uStarOpacity;
    varying vec3 vWorldDir;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      float a = hash(i);
      float b = hash(i + vec2(1.0, 0.0));
      float c = hash(i + vec2(0.0, 1.0));
      float d = hash(i + vec2(1.0, 1.0));
      return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
    }

    float fbm(vec2 p) {
      float v = 0.0;
      float amp = 0.5;
      mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
      for (int i = 0; i < 5; i++) {
        v += amp * noise(p);
        p = rot * p * 2.02;
        amp *= 0.5;
      }
      return v;
    }

    void main() {
      vec3 dir = normalize(vWorldDir);
      vec3 sunD = normalize(uSunDir);
      float h = dir.y;

      // Sky gradient (smooth realistic Rayleigh horizon -> zenith)
      float skyMix = pow(max(h, 0.0), 0.52);
      vec3 col = mix(uHorizonColor, uZenithColor, skyMix);
      if (h < 0.0) {
        col = mix(uHorizonColor * 0.72, uGroundColor, smoothstep(0.0, -0.25, h));
      }

      // Atmospheric Mie solar scatter & crisp sun disk
      float sunDot = max(dot(dir, sunD), 0.0);
      col += uSunColor * pow(sunDot, 10.0) * 0.34;
      col += uSunColor * pow(sunDot, 90.0) * 0.75;
      float sunDisk = smoothstep(0.9991, 0.9996, sunDot);
      col += vec3(3.2, 2.7, 2.0) * sunDisk;

      // Subtle night stars above clouds
      if (uStarOpacity > 0.01 && h > 0.05) {
        vec2 starUv = dir.xz / (h + 0.35) * 180.0;
        float s = hash(floor(starUv));
        float spark = smoothstep(0.9955, 0.9998, s);
        col += vec3(0.85, 0.92, 1.0) * spark * uStarOpacity * smoothstep(0.05, 0.35, h);
      }

      // Layered procedural volumetric FBM clouds projected onto sky dome
      if (h > 0.025) {
        vec2 uv = dir.xz / (h + 0.19) * 1.45;
        vec2 drift = vec2(uTime * 0.012, uTime * 0.005);
        float c1 = fbm(uv + drift);
        float c2 = fbm(uv * 2.1 - drift * 1.4 + c1 * 0.55);
        float density = smoothstep(1.0 - uCloudCover - 0.14, 1.0 - uCloudCover + 0.24, c1 * 0.75 + c2 * 0.32);

        // Directional self-shadowing toward sun for sculpted golden cumulus clouds!
        float litSample = fbm(uv + drift + sunD.xz * 0.09);
        float lightAmt = clamp((c1 - litSample) * 2.8 + 0.58 + pow(sunDot, 4.0) * 0.38, 0.0, 1.0);
        vec3 cloudCol = mix(uCloudShadow, uCloudColor, lightAmt);
        cloudCol += uSunColor * pow(sunDot, 8.0) * (1.0 - density * 0.45) * 0.45;

        // Soft fade into horizon aerial haze
        float fade = smoothstep(0.025, 0.18, h);
        col = mix(col, cloudCol, density * fade * 0.88);
      }

      gl_FragColor = vec4(col, 1.0);
    }
  `,
};

export const TIME_PRESETS = {
  golden: {
    id: 'golden',
    label: 'Zlatá hodina',
    sub: 'Praha Sunset',
    clock: '18:55',
    elevation: 11.5,
    azimuth: 242,
    zenith: 0x204b82,
    horizon: 0xec9e6d,
    sunColor: 0xffd29d,
    sunIntensity: 3.1,
    hemiSky: 0x8fb8e6,
    hemiGround: 0x3f3c32,
    hemiIntensity: 0.92,
    fogColor: 0xcfa58e,
    fogDensity: 0.00095,
    cloudColor: 0xffe8cc,
    cloudShadow: 0x5c6882,
    cloudCover: 0.48,
    exposure: 1.04,
    bloomStrength: 0.20,
    nightFactor: 0.42,
    starOpacity: 0.0,
    waterDeep: 0x10283c,
    waterShallow: 0x2b5e76,
    waterSunColor: 0xffcc88,
  },
  day: {
    id: 'day',
    label: 'Letní den',
    sub: 'Praha Clear',
    clock: '13:30',
    elevation: 44.0,
    azimuth: 175,
    zenith: 0x2060b0,
    horizon: 0xb6d6ed,
    sunColor: 0xfff6e3,
    sunIntensity: 3.3,
    hemiSky: 0x9cd0ff,
    hemiGround: 0x454e3c,
    hemiIntensity: 0.95,
    fogColor: 0xbad5e8,
    fogDensity: 0.00068,
    cloudColor: 0xffffff,
    cloudShadow: 0x89a0b8,
    cloudCover: 0.42,
    exposure: 1.0,
    bloomStrength: 0.14,
    nightFactor: 0.0,
    starOpacity: 0.0,
    waterDeep: 0x0e3954,
    waterShallow: 0x25748e,
    waterSunColor: 0xfff4d4,
  },
  night: {
    id: 'night',
    label: 'Noční Praha',
    sub: 'Midnight',
    clock: '23:18',
    elevation: 18.0,
    azimuth: 215,
    zenith: 0x060b18,
    horizon: 0x1a2844,
    sunColor: 0x90b4e8,
    sunIntensity: 0.82,
    hemiSky: 0x263c68,
    hemiGround: 0x10131a,
    hemiIntensity: 0.68,
    fogColor: 0x121928,
    fogDensity: 0.00145,
    cloudColor: 0x2e4160,
    cloudShadow: 0x0b101c,
    cloudCover: 0.36,
    exposure: 1.08,
    bloomStrength: 0.36,
    nightFactor: 1.0,
    starOpacity: 0.9,
    waterDeep: 0x060f1c,
    waterShallow: 0x142a44,
    waterSunColor: 0x7cb0f0,
  },
  dawn: {
    id: 'dawn',
    label: 'Ranní mlha',
    sub: 'Soutok Dawn',
    clock: '06:25',
    elevation: 8.0,
    azimuth: 84,
    zenith: 0x3b6399,
    horizon: 0xe6b8aa,
    sunColor: 0xffd1ad,
    sunIntensity: 2.6,
    hemiSky: 0xa4bce0,
    hemiGround: 0x3a3b38,
    hemiIntensity: 0.88,
    fogColor: 0xcab5b2,
    fogDensity: 0.00135,
    cloudColor: 0xffe4d8,
    cloudShadow: 0x6a7690,
    cloudCover: 0.5,
    exposure: 1.02,
    bloomStrength: 0.18,
    nightFactor: 0.25,
    starOpacity: 0.05,
    waterDeep: 0x162d3d,
    waterShallow: 0x3e697a,
    waterSunColor: 0xffcaa0,
  },
};

export class AtmosphereSystem {
  constructor(engine) {
    this.engine = engine;
    this.scene = engine.scene;
    this.currentPresetId = 'golden';
    this.weather = 'clear';
    this.nightFactor = 0.42;
    this.sunDir = new THREE.Vector3(-0.7, 0.2, -0.68).normalize();

    this.streetLights = [];
    this.streetGlowMeshes = [];
    this.waterMaterials = [];
    this.buildingMaterials = [];
    this.roadMaterials = [];

    this._lightningTimer = 10 + Math.random() * 12;
    this._lightningFlash = 0;

    // Volumetric FBM Cloud Sky Dome (replaces ugly flat billboard sprites!)
    const skyGeo = new THREE.SphereGeometry(2000, 48, 32);
    this.skyMat = new THREE.ShaderMaterial({
      uniforms: THREE.UniformsUtils.clone(SkyDomeShader.uniforms),
      vertexShader: SkyDomeShader.vertexShader,
      fragmentShader: SkyDomeShader.fragmentShader,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
    });
    this.sky = new THREE.Mesh(skyGeo, this.skyMat);
    this.scene.add(this.sky);

    // Crisp sunlight with tight shadow frustum
    this.sunLight = new THREE.DirectionalLight(0xffd29d, 3.1);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(2048, 2048);
    this.sunLight.shadow.camera.near = 10;
    this.sunLight.shadow.camera.far = 520;
    const d = 148;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.0004;
    this.sunLight.shadow.normalBias = 0.04;
    this.scene.add(this.sunLight);
    this.scene.add(this.sunLight.target);

    // Realistic blue-sky / warm-earth GI fill
    this.hemiLight = new THREE.HemisphereLight(0x8fb8e6, 0x3f3c32, 0.92);
    this.scene.add(this.hemiLight);

    // Subtle cool sky bounce rim light for crisp 3D depth separation
    this.rimLight = new THREE.DirectionalLight(0x84b5e6, 0.42);
    this.rimLight.position.set(140, 75, 160);
    this.scene.add(this.rimLight);

    this.scene.fog = new THREE.FogExp2(0xcfa58e, 0.00095);

    this._createRain();
    this._createBirds();

    this.applyPreset('golden', true);
  }

  _createRain() {
    this._rainCount = 950;
    const positions = new Float32Array(this._rainCount * 6);
    this._rainDrops = [];
    for (let i = 0; i < this._rainCount; i++) {
      this._rainDrops.push({
        x: (Math.random() - 0.5) * 90,
        y: Math.random() * 44,
        z: (Math.random() - 0.5) * 90,
        spd: 34 + Math.random() * 14,
        len: 1.5 + Math.random() * 1.1,
      });
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.rainMat = new THREE.LineBasicMaterial({
      color: 0xc2d8ee,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
    });
    this.rainLines = new THREE.LineSegments(geo, this.rainMat);
    this.rainLines.visible = false;
    this.rainLines.frustumCulled = false;
    this.scene.add(this.rainLines);
  }

  _createBirds() {
    this.birds = [];
    const birdMat = new THREE.MeshBasicMaterial({ color: 0x1e222b, side: THREE.DoubleSide });
    const wingGeo = new THREE.BufferGeometry();
    wingGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(new Float32Array([0, 0, 0.25, 0.85, 0.14, -0.2, 0, 0, -0.32]), 3)
    );
    for (let i = 0; i < 10; i++) {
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
        cx: 90 + (i % 3) * 28 - 28,
        cz: -30 + Math.floor(i / 3) * 40 - 40,
        radius: 26 + Math.random() * 24,
        y: 36 + Math.random() * 20,
        ang: (i / 10) * Math.PI * 2,
        spd: 0.2 + Math.random() * 0.12,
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
      mat.emissiveIntensity = this.nightFactor * 0.95;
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
      m.roughness = isRain ? 0.26 : 0.82;
      m.metalness = isRain ? 0.36 : 0.06;
      m.envMapIntensity = isRain ? 1.55 : 0.72;
    }
  }

  applyPreset(id, skipEnvRefresh = false) {
    const p = TIME_PRESETS[id] || TIME_PRESETS.golden;
    this.currentPresetId = p.id;
    const isRain = this.weather === 'rain';
    this.nightFactor = isRain ? Math.min(1, p.nightFactor + 0.25) : p.nightFactor;

    const phi = THREE.MathUtils.degToRad(90 - p.elevation);
    const theta = THREE.MathUtils.degToRad(p.azimuth);
    this.sunDir.setFromSphericalCoords(1, phi, theta).normalize();

    const u = this.skyMat.uniforms;
    u.uSunDir.value.copy(this.sunDir);
    u.uZenithColor.value.setHex(isRain && p.id !== 'night' ? 0x3b4d63 : p.zenith);
    u.uHorizonColor.value.setHex(isRain && p.id !== 'night' ? 0x6f7e8e : p.horizon);
    u.uSunColor.value.setHex(p.sunColor);
    u.uCloudColor.value.setHex(isRain ? 0x667486 : p.cloudColor);
    u.uCloudShadow.value.setHex(isRain ? 0x2f3a48 : p.cloudShadow);
    u.uCloudCover.value = isRain ? 0.78 : p.cloudCover;
    u.uStarOpacity.value = isRain ? 0 : p.starOpacity;

    const lightDir = this.sunDir.clone();
    if (lightDir.y < 0.16) {
      lightDir.y = 0.28;
      lightDir.normalize();
    }
    this._lightOffset = lightDir.multiplyScalar(220);

    this.sunLight.color.setHex(p.sunColor);
    this.sunLight.intensity = isRain ? p.sunIntensity * 0.55 : p.sunIntensity;
    this._baseSunIntensity = this.sunLight.intensity;

    this.hemiLight.color.setHex(isRain ? 0x6f849c : p.hemiSky);
    this.hemiLight.groundColor.setHex(p.hemiGround);
    this.hemiLight.intensity = p.hemiIntensity;

    const fogHex = isRain && p.id !== 'night' ? 0x6f7e8e : p.fogColor;
    this.scene.fog.color.setHex(fogHex);
    this.scene.fog.density = isRain ? p.fogDensity * 1.45 : p.fogDensity;

    this.engine.renderer.toneMappingExposure = p.exposure;
    if (this.engine.bloomPass) {
      this.engine.bloomPass.strength =
        this.engine.quality === 'performance' ? 0 : isRain ? p.bloomStrength + 0.08 : p.bloomStrength;
    }

    // Balanced realistic window & streetlight glow (NO radioactive overexposure!)
    for (const mat of this.buildingMaterials) {
      mat.emissiveIntensity = this.nightFactor * 0.92;
    }
    for (const m of this.streetGlowMeshes) {
      if (m.material) m.material.emissiveIntensity = 0.2 + this.nightFactor * 1.35;
    }
    for (const l of this.streetLights) {
      l.intensity = this.nightFactor * 22;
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
        mat.uniforms.uSkyHorizon.value.setHex(isRain && p.id !== 'night' ? 0x6f7e8e : p.horizon);
        mat.uniforms.uSkyZenith.value.setHex(isRain && p.id !== 'night' ? 0x3b4d63 : p.zenith);
        mat.uniforms.uSunColor.value.setHex(p.waterSunColor);
        mat.uniforms.uFogColor.value.setHex(this.scene.fog.color.getHex());
        mat.uniforms.uFogDensity.value = this.scene.fog.density;
        if (mat.uniforms.uRain) mat.uniforms.uRain.value = isRain ? 1.0 : 0.0;
      }
    }
  }

  update(dt, focusPosition) {
    this.skyMat.uniforms.uTime.value = this.engine.elapsed;

    if (focusPosition && this._lightOffset) {
      const sx = Math.round(focusPosition.x / 4) * 4;
      const sz = Math.round(focusPosition.z / 4) * 4;
      this.sunLight.target.position.set(sx, 0, sz);
      this.sunLight.position.set(
        sx + this._lightOffset.x,
        Math.max(55, this._lightOffset.y),
        sz + this._lightOffset.z
      );
      this.sunLight.target.updateMatrixWorld();

      this.sky.position.set(focusPosition.x, 0, focusPosition.z);

      if (this.weather === 'rain') {
        const attr = this.rainLines.geometry.attributes.position;
        const arr = attr.array;
        for (let i = 0; i < this._rainCount; i++) {
          const d = this._rainDrops[i];
          d.y -= d.spd * dt;
          d.x -= 4.2 * dt;
          if (d.y < -2) {
            d.y = 38 + Math.random() * 6;
            d.x = (Math.random() - 0.5) * 90;
            d.z = (Math.random() - 0.5) * 90;
          }
          const idx = i * 6;
          arr[idx] = focusPosition.x + d.x;
          arr[idx + 1] = focusPosition.y + d.y;
          arr[idx + 2] = focusPosition.z + d.z;
          arr[idx + 3] = focusPosition.x + d.x - 0.14;
          arr[idx + 4] = focusPosition.y + d.y - d.len;
          arr[idx + 5] = focusPosition.z + d.z;
        }
        attr.needsUpdate = true;

        this._lightningTimer -= dt;
        if (this._lightningTimer <= 0) {
          this._lightningFlash = 1.0;
          this._lightningTimer = 11 + Math.random() * 14;
        }
      }
    }

    if (this._lightningFlash > 0) {
      this._lightningFlash = Math.max(0, this._lightningFlash - dt * 4.5);
      this.sunLight.intensity = (this._baseSunIntensity || 2) + this._lightningFlash * 3.8;
    }

    const t = this.engine.elapsed;
    for (const b of this.birds) {
      b.ang += b.spd * dt;
      b.group.position.set(b.cx + Math.cos(b.ang) * b.radius, b.y + Math.sin(t * 0.7 + b.phase) * 2.2, b.cz + Math.sin(b.ang) * b.radius);
      b.group.rotation.y = -b.ang;
      const flap = Math.sin(t * 6.5 + b.phase) * 0.42;
      b.l.rotation.z = flap;
      b.r.rotation.z = -flap;
    }
  }
}
