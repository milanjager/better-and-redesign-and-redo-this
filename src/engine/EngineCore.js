import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

/**
 * Custom GTA VI / Unreal Post-Process Shader:
 * Subtle cinematic vignette, micro-chromatic aberration during high-speed / nitro / hits,
 * and warm highlight / cool shadow split-toning.
 */
const CinematicPostShader = {
  uniforms: {
    tDiffuse: { value: null },
    uVignette: { value: 0.34 },
    uChromatic: { value: 0.0008 },
    uDamageFlash: { value: 0.0 },
    uDesaturate: { value: 0.0 },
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
    varying vec2 vUv;

    void main() {
      vec2 centered = vUv - 0.5;
      float dist = length(centered);
      vec2 offset = centered * dist * uChromatic * 14.0;

      float r = texture2D(tDiffuse, vUv + offset).r;
      float g = texture2D(tDiffuse, vUv).g;
      float b = texture2D(tDiffuse, vUv - offset).b;
      vec3 col = vec3(r, g, b);

      // Subtle cinematic split-tone (warm mids/highlights, cool deep shadows)
      float luma = dot(col, vec3(0.299, 0.587, 0.114));
      col = mix(col, vec3(luma), uDesaturate);
      col += vec3(0.015, 0.004, -0.012) * smoothstep(0.45, 1.0, luma);
      col += vec3(-0.008, 0.002, 0.018) * (1.0 - smoothstep(0.0, 0.4, luma));

      // Vignette
      float vig = smoothstep(0.95, 0.25, dist * (1.0 + uVignette));
      col *= mix(1.0 - uVignette, 1.0, vig);

      // Red damage edge pulse
      if (uDamageFlash > 0.01) {
        float edge = smoothstep(0.22, 0.72, dist);
        col = mix(col, vec3(0.85, 0.06, 0.1), edge * uDamageFlash * 0.75);
      }

      gl_FragColor = vec4(col, 1.0);
    }
  `,
};

/**
 * EngineCore — Unreal-Engine-inspired WebGL2 PBR Pipeline.
 * Handles ACES Filmic Tone Mapping, PMREM Sky IBL Reflections, UnrealBloomPass,
 * Cinematic Post-Processing, Quality Tiers (Ultra / High / Performance),
 * Time Dilation (bullet-time for Weapon Wheel), and Camera Shake.
 */
export class EngineCore {
  constructor(canvas) {
    this.canvas = canvas;
    this.isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || window.innerWidth < 820;
    this.quality = this.isMobile ? 'high' : 'ultra';

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.25, 2200);

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: !this.isMobile,
      powerPreference: 'high-performance',
      stencil: false,
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.isMobile ? 1.5 : 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // PMREM generator for physically-based sky reflections on cars, windows & wet asphalt!
    this.pmrem = new THREE.PMREMGenerator(this.renderer);
    this.pmrem.compileEquirectangularShader();
    this._envRT = null;

    // Post-processing composer (Render -> UnrealBloom -> CinematicPost -> Output)
    this.composer = new EffectComposer(this.renderer);
    this.renderPass = new RenderPass(this.scene, this.camera);
    this.composer.addPass(this.renderPass);

    this.bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      0.58, // strength
      0.42, // radius
      0.78  // threshold — lets headlights, neon signs, sirens, sun glint glow cleanly!
    );
    this.composer.addPass(this.bloomPass);

    this.postPass = new ShaderPass(CinematicPostShader);
    this.composer.addPass(this.postPass);

    this.outputPass = new OutputPass();
    this.composer.addPass(this.outputPass);

    // Simulation state
    this.timeScale = 1.0;
    this.targetTimeScale = 1.0;
    this.elapsed = 0;
    this.fps = 60;
    this._fpsAccum = 0;
    this._fpsFrames = 0;
    this._shake = 0;
    this._damageFlash = 0;
    this._nitroChroma = 0;
    this._useComposer = true;

    this.applyQuality(this.quality);

    window.addEventListener('resize', () => this.onResize());
  }

  refreshEnvironmentFromSky(skyMesh) {
    try {
      const envScene = new THREE.Scene();
      const skyClone = skyMesh.clone();
      skyClone.material = skyMesh.material.clone();
      // Copy uniform values for reflections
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
      // Safe fallback if PMREM unavailable on very old GPU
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
    this.timeScale += (this.targetTimeScale - this.timeScale) * Math.min(1, realDt * 12);
    this._shake = Math.max(0, this._shake - realDt * 2.8);
    this._damageFlash = Math.max(0, this._damageFlash - realDt * 1.9);

    this.postPass.uniforms.uDamageFlash.value = this._damageFlash;
    this.postPass.uniforms.uChromatic.value = 0.0006 + this._nitroChroma * 0.0024 + this._shake * 0.0018;

    this._fpsAccum += realDt;
    this._fpsFrames++;
    if (this._fpsAccum >= 0.5) {
      this.fps = Math.round(this._fpsFrames / this._fpsAccum);
      this._fpsAccum = 0;
      this._fpsFrames = 0;
    }
  }

  applyCameraShake() {
    if (this._shake > 0.005) {
      const s = this._shake * 0.22;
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
