import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

/**
 * Custom GTA VI / Leonida-Prague Cinematic Post-Process Shader:
 * - Split-tone filmic color grade (warm golden highlights, rich teal-indigo shadows)
 * - Radial micro-chromatic aberration on high-speed / nitro / impact shake
 * - Subtle edge speed-lines when boosting / above ~170 km/h
 * - Film grain texture + soft vignette + damage pulse + rain cool mood tint
 * - Desaturate & contrast shift for WASTED / BUSTED / Bullet-Time Weapon Wheel
 */
const CinematicPostShader = {
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uVignette: { value: 0.30 },
    uChromatic: { value: 0.0005 },
    uDamageFlash: { value: 0.0 },
    uDesaturate: { value: 0.0 },
    uSpeedLines: { value: 0.0 },
    uRainTint: { value: 0.0 },
    uBulletTime: { value: 0.0 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uVignette;
    uniform float uChromatic;
    uniform float uDamageFlash;
    uniform float uDesaturate;
    uniform float uSpeedLines;
    uniform float uRainTint;
    uniform float uBulletTime;
    varying vec2 vUv;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
    }

    void main() {
      vec2 centered = vUv - 0.5;
      float dist = length(centered);
      vec2 offset = centered * dist * uChromatic * 14.0;

      float r = texture2D(tDiffuse, vUv + offset).r;
      float g = texture2D(tDiffuse, vUv).g;
      float b = texture2D(tDiffuse, vUv - offset).b;
      vec3 col = vec3(r, g, b);

      // Filmic split-tone (warm sunset highlights, cool cinema shadows)
      float luma = dot(col, vec3(0.299, 0.587, 0.114));
      vec3 warm = vec3(0.024, 0.008, -0.016) * smoothstep(0.42, 1.0, luma);
      vec3 cool = vec3(-0.012, 0.003, 0.022) * (1.0 - smoothstep(0.0, 0.42, luma));
      col += warm + cool;

      // Subtle rain atmospheric cyan-slate grade
      if (uRainTint > 0.01) {
        col = mix(col, col * vec3(0.86, 0.94, 1.06), uRainTint * 0.45);
      }

      // Subtle bullet-time amber-blue contrast tint (Weapon Wheel)
      if (uBulletTime > 0.01) {
        col = mix(col, vec3(luma) * vec3(0.88, 0.96, 1.12), uBulletTime * 0.42);
      }

      // Desaturation (Wasted / Busted)
      col = mix(col, vec3(luma), uDesaturate);

      // High-speed / Nitro radial streaks along outer viewport ring
      if (uSpeedLines > 0.02) {
        float ang = atan(centered.y, centered.x);
        float streak = sin(ang * 42.0 + floor(uTime * 28.0) * 1.7);
        streak = smoothstep(0.76, 1.0, streak);
        float edgeMask = smoothstep(0.32, 0.72, dist);
        col += vec3(0.72, 0.94, 1.0) * streak * edgeMask * uSpeedLines * 0.22;
      }

      // Soft optical vignette
      float vig = smoothstep(1.0, 0.24, dist * (1.0 + uVignette));
      col *= mix(1.0 - uVignette, 1.0, vig);

      // Subtle organic 35mm film grain
      float grain = (hash(vUv * 820.0 + fract(uTime) * 113.0) - 0.5) * 0.018;
      col += grain;

      // Red edge damage vignette
      if (uDamageFlash > 0.01) {
        float edge = smoothstep(0.20, 0.70, dist);
        col = mix(col, vec3(0.92, 0.07, 0.14), edge * uDamageFlash * 0.78);
      }

      gl_FragColor = vec4(max(col, 0.0), 1.0);
    }
  `,
};

/**
 * EngineCore — Upgraded WebGL2 PBR Rendering Pipeline.
 * ACES Filmic Tone Mapping, PMREM Sky IBL, UnrealBloomPass, Cinematic Post-Process,
 * Camera Banking/Roll, Bullet-Time Time Dilation, Damage Flash & Quality Tiers.
 */
export class EngineCore {
  constructor(canvas) {
    this.canvas = canvas;
    this.isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || window.innerWidth < 820;
    this.quality = this.isMobile ? 'high' : 'ultra';

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.25, 2400);

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: !this.isMobile,
      powerPreference: 'high-performance',
      stencil: false,
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.isMobile ? 1.5 : 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.06;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // PMREM Sky Environment IBL for crisp reflections on cars, glass & wet asphalt
    this.pmrem = new THREE.PMREMGenerator(this.renderer);
    this.pmrem.compileEquirectangularShader();
    this._envRT = null;

    // Post-processing composer
    this.composer = new EffectComposer(this.renderer);
    this.renderPass = new RenderPass(this.scene, this.camera);
    this.composer.addPass(this.renderPass);

    this.bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      0.52,
      0.45,
      0.82
    );
    this.composer.addPass(this.bloomPass);

    this.postPass = new ShaderPass(CinematicPostShader);
    this.composer.addPass(this.postPass);

    this.outputPass = new OutputPass();
    this.composer.addPass(this.outputPass);

    // Simulation & effect state
    this.timeScale = 1.0;
    this.targetTimeScale = 1.0;
    this.elapsed = 0;
    this.fps = 60;
    this._fpsAccum = 0;
    this._fpsFrames = 0;
    this._shake = 0;
    this._damageFlash = 0;
    this._nitroChroma = 0;
    this._speedLines = 0;
    this._camRoll = 0;
    this._targetCamRoll = 0;
    this._rainTint = 0;
    this._bulletTime = 0;
    this._useComposer = true;

    this.applyQuality(this.quality);
    window.addEventListener('resize', () => this.onResize());
  }

  refreshEnvironmentFromSky(skyMesh) {
    try {
      const envScene = new THREE.Scene();
      const skyClone = skyMesh.clone();
      skyClone.material = skyMesh.material.clone();
      for (const k of Object.keys(skyMesh.material.uniforms)) {
        const src = skyMesh.material.uniforms[k].value;
        skyClone.material.uniforms[k].value = src && src.clone ? src.clone() : src;
      }
      envScene.add(skyClone);
      if (this._envRT) this._envRT.dispose();
      this._envRT = this.pmrem.fromScene(envScene, 0.04);
      this.scene.environment = this._envRT.texture;
      skyClone.material.dispose();
    } catch (e) {
      console.warn('PMREM fallback:', e);
    }
  }

  applyQuality(level) {
    this.quality = level;
    if (level === 'ultra') {
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      this.renderer.shadowMap.enabled = true;
      this._useComposer = true;
      this.bloomPass.enabled = true;
    } else if (level === 'high') {
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      this.renderer.shadowMap.enabled = true;
      this._useComposer = true;
      this.bloomPass.enabled = true;
    } else {
      this.renderer.setPixelRatio(1);
      this.renderer.shadowMap.enabled = false;
      this._useComposer = false;
      this.bloomPass.enabled = false;
    }
    this.onResize();
  }

  addShake(amount) {
    this._shake = Math.min(1.5, this._shake + amount);
  }

  triggerDamageFlash(amount = 0.85) {
    this._damageFlash = Math.min(1.0, Math.max(this._damageFlash, amount));
  }

  setNitroEffect(level) {
    this._nitroChroma = level;
    this._speedLines = THREE.MathUtils.clamp((level - 0.12) * 1.15, 0, 1);
  }

  setCameraRoll(angleRad) {
    this._targetCamRoll = THREE.MathUtils.clamp(angleRad, -0.075, 0.075);
  }

  setRainTint(val) {
    this._rainTint = val;
  }

  setDesaturate(amount) {
    this.postPass.uniforms.uDesaturate.value = amount;
  }

  onResize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
    this.composer.setSize(w, h);
    this.bloomPass.resolution.set(w, h);
  }

  stepEffects(realDt) {
    this.elapsed += realDt;
    this.timeScale += (this.targetTimeScale - this.timeScale) * Math.min(1, realDt * 12);
    this._shake = Math.max(0, this._shake - realDt * 2.8);
    this._damageFlash = Math.max(0, this._damageFlash - realDt * 1.9);
    this._bulletTime += ((this.targetTimeScale < 0.8 ? 1 : 0) - this._bulletTime) * Math.min(1, realDt * 10);
    this._camRoll += (this._targetCamRoll - this._camRoll) * Math.min(1, realDt * 7);

    const u = this.postPass.uniforms;
    u.uTime.value = this.elapsed;
    u.uDamageFlash.value = this._damageFlash;
    u.uChromatic.value = 0.00045 + this._nitroChroma * 0.0022 + this._shake * 0.0018;
    u.uSpeedLines.value += (this._speedLines - u.uSpeedLines.value) * Math.min(1, realDt * 8);
    u.uRainTint.value += (this._rainTint - u.uRainTint.value) * Math.min(1, realDt * 4);
    u.uBulletTime.value = this._bulletTime;

    this._fpsAccum += realDt;
    this._fpsFrames++;
    if (this._fpsAccum >= 0.5) {
      this.fps = Math.round(this._fpsFrames / this._fpsAccum);
      this._fpsAccum = 0;
      this._fpsFrames = 0;
    }
  }

  applyCameraShake() {
    if (Math.abs(this._camRoll) > 0.0005) {
      this.camera.rotateZ(this._camRoll);
    }
    if (this._shake > 0.005) {
      const s = this._shake * 0.2;
      this.camera.position.x += (Math.random() - 0.5) * s;
      this.camera.position.y += (Math.random() - 0.5) * s;
      this.camera.position.z += (Math.random() - 0.5) * s;
    }
  }

  render() {
    if (this._useComposer) {
      this.composer.render();
    } else {
      this.renderer.render(this.scene, this.camera);
    }
  }
}
