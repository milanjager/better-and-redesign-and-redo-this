import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

/**
 * Clean GTA V / VI Filmic Color Grading Shader:
 * - Crisp deep blacks & punchy daylight contrast (NO shadow-washing noise or fog!)
 * - Tasteful subtle saturation & warm-highlight / cool-shadow balance
 * - Delicate edge chromatic aberration only on impacts/boost
 * - Clean subtle optical vignette + damage pulse + wasted desaturation
 */
const CinematicPostShader = {
  uniforms: {
    tDiffuse: { value: null },
    uVignette: { value: 0.22 },
    uChromatic: { value: 0.0 },
    uDamageFlash: { value: 0.0 },
    uDesaturate: { value: 0.0 },
    uContrast: { value: 1.07 },
    uSaturation: { value: 1.12 },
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
    uniform float uVignette;
    uniform float uChromatic;
    uniform float uDamageFlash;
    uniform float uDesaturate;
    uniform float uContrast;
    uniform float uSaturation;
    uniform float uRainTint;
    uniform float uBulletTime;
    varying vec2 vUv;

    void main() {
      vec2 centered = vUv - 0.5;
      float dist = length(centered);
      vec2 offset = centered * dist * uChromatic * 8.0;

      vec3 col;
      if (uChromatic > 0.0002) {
        col.r = texture2D(tDiffuse, vUv + offset).r;
        col.g = texture2D(tDiffuse, vUv).g;
        col.b = texture2D(tDiffuse, vUv - offset).b;
      } else {
        col = texture2D(tDiffuse, vUv).rgb;
      }

      // Subtle cinematic S-curve contrast in linear space (preserves crisp deep blacks!)
      col = max(col, vec3(0.0));
      col = pow(col, vec3(uContrast));

      // Filmic vibrance / saturation (GTA V/VI sunlit clarity)
      float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(luma), col, uSaturation);

      // Gentle rain slate grade
      if (uRainTint > 0.01) {
        col = mix(col, col * vec3(0.84, 0.93, 1.05), uRainTint * 0.42);
      }

      // Weapon wheel bullet-time focus tint
      if (uBulletTime > 0.01) {
        col = mix(col, vec3(luma) * vec3(0.85, 0.95, 1.12), uBulletTime * 0.38);
      }

      // Wasted / Busted desaturation
      col = mix(col, vec3(luma), uDesaturate);

      // Soft natural lens vignette (never crushes corners black)
      float vig = smoothstep(0.95, 0.32, dist * (1.0 + uVignette * 0.6));
      col *= mix(1.0 - uVignette, 1.0, vig);

      // Red edge damage pulse
      if (uDamageFlash > 0.01) {
        float edge = smoothstep(0.22, 0.72, dist);
        col = mix(col, vec3(0.82, 0.05, 0.08), edge * uDamageFlash * 0.72);
      }

      gl_FragColor = vec4(max(col, 0.0), 1.0);
    }
  `,
};

export class EngineCore {
  constructor(canvas) {
    this.canvas = canvas;
    this.isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || window.innerWidth < 820;
    this.quality = this.isMobile ? 'high' : 'ultra';

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.3, 2500);

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance',
      stencil: false,
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.isMobile ? 1.5 : 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.0;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // PMREM Sky Environment IBL for crisp photorealistic sky & cloud reflections on glass & cars!
    this.pmrem = new THREE.PMREMGenerator(this.renderer);
    this.pmrem.compileEquirectangularShader();
    this._envRT = null;

    // Post-processing composer (high bloom threshold keeps image razor-sharp!)
    this.composer = new EffectComposer(this.renderer);
    this.renderPass = new RenderPass(this.scene, this.camera);
    this.composer.addPass(this.renderPass);

    this.bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      0.22,
      0.34,
      0.95
    );
    this.composer.addPass(this.bloomPass);

    this.postPass = new ShaderPass(CinematicPostShader);
    this.composer.addPass(this.postPass);

    this.outputPass = new OutputPass();
    this.composer.addPass(this.outputPass);

    this.timeScale = 1.0;
    this.targetTimeScale = 1.0;
    this.elapsed = 0;
    this.fps = 60;
    this._fpsAccum = 0;
    this._fpsFrames = 0;
    this._shake = 0;
    this._damageFlash = 0;
    this._nitroChroma = 0;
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
      if (skyMesh.material.uniforms) {
        for (const k of Object.keys(skyMesh.material.uniforms)) {
          const src = skyMesh.material.uniforms[k].value;
          skyClone.material.uniforms[k].value = src && src.clone ? src.clone() : src;
        }
      }
      envScene.add(skyClone);
      if (this._envRT) this._envRT.dispose();
      this._envRT = this.pmrem.fromScene(envScene, 0.03);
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

  addShake(amount) { this._shake = Math.min(1.4, this._shake + amount); }
  triggerDamageFlash(amount = 0.8) { this._damageFlash = Math.min(1.0, Math.max(this._damageFlash, amount)); }
  setNitroEffect(level) { this._nitroChroma = level; }
  setCameraRoll(angleRad) { this._targetCamRoll = THREE.MathUtils.clamp(angleRad, -0.055, 0.055); }
  setRainTint(val) { this._rainTint = val; }
  setDesaturate(amount) { this.postPass.uniforms.uDesaturate.value = amount; }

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
    this._shake = Math.max(0, this._shake - realDt * 3.0);
    this._damageFlash = Math.max(0, this._damageFlash - realDt * 2.0);
    this._bulletTime += ((this.targetTimeScale < 0.8 ? 1 : 0) - this._bulletTime) * Math.min(1, realDt * 10);
    this._camRoll += (this._targetCamRoll - this._camRoll) * Math.min(1, realDt * 8);

    const u = this.postPass.uniforms;
    u.uDamageFlash.value = this._damageFlash;
    u.uChromatic.value = this._nitroChroma * 0.0012 + this._shake * 0.0014;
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
    if (Math.abs(this._camRoll) > 0.0004) this.camera.rotateZ(this._camRoll);
    if (this._shake > 0.005) {
      const s = this._shake * 0.16;
      this.camera.position.x += (Math.random() - 0.5) * s;
      this.camera.position.y += (Math.random() - 0.5) * s;
      this.camera.position.z += (Math.random() - 0.5) * s;
    }
  }

  render() {
    if (this._useComposer) this.composer.render();
    else this.renderer.render(this.scene, this.camera);
  }
}
