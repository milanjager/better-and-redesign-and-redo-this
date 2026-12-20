import * as THREE from 'three';

/**
 * WaterShader — Photorealistic Fresnel Sky-Reflecting River & Biotop Lagoon Shader.
 * Reflects the true horizon/zenith sky gradient with multi-octave capillary ripples,
 * realistic emerald-navy Vltava depth, sparkling golden sunlight path & rain rings.
 */
export function createWaterMaterial({ isBiotop = false, flowDir = [0, 1] } = {}) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uSunDir: { value: new THREE.Vector3(-0.7, 0.2, -0.68).normalize() },
      uDeepColor: { value: new THREE.Color(isBiotop ? 0x0b5260 : 0x10283c) },
      uShallowColor: { value: new THREE.Color(isBiotop ? 0x20bfb2 : 0x2b5e76) },
      uSkyHorizon: { value: new THREE.Color(0xec9e6d) },
      uSkyZenith: { value: new THREE.Color(0x204b82) },
      uSunColor: { value: new THREE.Color(0xffcc88) },
      uFogColor: { value: new THREE.Color(0xcfa58e) },
      uFogDensity: { value: 0.00095 },
      uIsBiotop: { value: isBiotop ? 1.0 : 0.0 },
      uFlowDir: { value: new THREE.Vector2(flowDir[0], flowDir[1]) },
      uRain: { value: 0.0 },
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      uniform float uIsBiotop;
      uniform vec2 uFlowDir;
      varying vec3 vWorldPos;
      varying vec2 vUv;

      void main() {
        vUv = uv;
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vec2 fp = worldPos.xz - uFlowDir * (uTime * 0.9);
        float amp = mix(0.08, 0.035, uIsBiotop);
        worldPos.y += sin(fp.x * 0.18 + uTime * 1.4) * amp
                    + cos(fp.y * 0.22 - uTime * 1.15) * amp * 0.8;
        vWorldPos = worldPos.xyz;
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uDeepColor;
      uniform vec3 uShallowColor;
      uniform vec3 uSkyHorizon;
      uniform vec3 uSkyZenith;
      uniform vec3 uSunColor;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      uniform float uIsBiotop;
      uniform vec2 uFlowDir;
      uniform float uRain;

      varying vec3 vWorldPos;
      varying vec2 vUv;

      float wave(vec2 p, float t) {
        return sin(p.x * 0.42 + t * 1.6 + sin(p.y * 0.31 - t * 0.7)) * 0.5
             + cos(p.y * 0.51 - t * 1.3 + cos(p.x * 0.28 + t * 0.8)) * 0.5;
      }

      void main() {
        vec2 p = vWorldPos.xz - uFlowDir * uTime * 1.45;
        vec2 p2 = vWorldPos.xz * 2.15 - uFlowDir * uTime * 0.95;
        vec2 p3 = vWorldPos.xz * 4.4 + uTime * 0.6;

        float n1 = wave(p, uTime);
        float n2 = wave(p2, uTime * 1.35);
        float n3 = sin(p3.x * 0.7 + p3.y * 0.6 - uTime * 2.8) * 0.3;

        float rainRing = 0.0;
        if (uRain > 0.05) {
          vec2 cell = floor(vWorldPos.xz * 0.8);
          vec2 f = fract(vWorldPos.xz * 0.8) - 0.5;
          float seed = fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
          float phase = fract(uTime * 1.65 + seed);
          rainRing = smoothstep(0.055, 0.0, abs(length(f) - phase * 0.46)) * (1.0 - phase) * uRain;
        }

        vec3 normal = normalize(vec3(
          (n1 * 0.65 + n2 * 0.4 + n3 * 0.22) * 0.16 + rainRing * 0.22,
          1.0,
          (n2 * 0.65 - n1 * 0.35 + n3 * 0.2) * 0.16
        ));
        vec3 viewDir = normalize(cameraPosition - vWorldPos);

        // True Schlick Fresnel reflection of sky dome gradient!
        float cosTheta = max(dot(viewDir, normal), 0.0);
        float fresnel = 0.03 + 0.97 * pow(1.0 - cosTheta, 4.2);

        vec3 reflDir = reflect(-viewDir, normal);
        vec3 skyRefl = mix(uSkyHorizon, uSkyZenith, pow(max(reflDir.y, 0.0), 0.65));

        vec3 waterBody = mix(uDeepColor, uShallowColor, 0.28 + 0.25 * n1);
        if (uIsBiotop > 0.5) {
          float caustic = pow(max(0.0, sin(p.x * 1.1 + n1) * cos(p.y * 1.1 + n2)), 3.0);
          float rim = smoothstep(0.32, 0.5, length(vUv - 0.5));
          waterBody = mix(vec3(0.04, 0.38, 0.46), vec3(0.16, 0.72, 0.66), 0.4 + rim * 0.45);
          waterBody += vec3(0.28, 0.85, 0.8) * caustic * 0.18;
        }

        vec3 col = mix(waterBody, skyRefl * 0.95, clamp(fresnel * 0.86, 0.05, 0.86));

        // Crisp sparkling sun glint trail across wavelets
        vec3 sunD = normalize(uSunDir);
        vec3 halfVec = normalize(sunD + viewDir);
        float specSharp = pow(max(dot(normal, halfVec), 0.0), 260.0);
        float specSoft = pow(max(dot(normal, halfVec), 0.0), 32.0) * 0.22;
        col += uSunColor * (specSharp * 2.2 + specSoft);
        col += vec3(0.85, 0.92, 0.98) * rainRing * 0.22;

        // Exponential distance fog matching Three.js FogExp2
        float dist = length(cameraPosition - vWorldPos);
        float fogFactor = 1.0 - exp(-pow(dist * uFogDensity, 2.0));
        col = mix(col, uFogColor, clamp(fogFactor, 0.0, 1.0));

        gl_FragColor = vec4(col, mix(0.96, 0.88, uIsBiotop));
      }
    `,
    transparent: true,
  });
}
