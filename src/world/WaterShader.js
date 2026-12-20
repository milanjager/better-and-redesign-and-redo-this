import * as THREE from 'three';

/**
 * WaterShader — Custom GLSL River Confluence & Lagoon Shader.
 * Features directional river current flow, multi-octave ripples, Biotop turquoise caustics,
 * shoreline foam accents, rain splash rings, Fresnel sky gradient & sun-path sparkle trail.
 */
export function createWaterMaterial({ isBiotop = false, flowDir = [0, 1] } = {}) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uSunDir: { value: new THREE.Vector3(-0.6, 0.25, -0.75).normalize() },
      uDeepColor: { value: new THREE.Color(isBiotop ? 0x0b5868 : 0x16253c) },
      uShallowColor: { value: new THREE.Color(isBiotop ? 0x24decb : 0x3b6682) },
      uSunColor: { value: new THREE.Color(0xffaa5e) },
      uFogColor: { value: new THREE.Color(0xd97d76) },
      uFogDensity: { value: 0.00135 },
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
        float drift = uTime * 1.15;
        vec2 fp = worldPos.xz - uFlowDir * drift;
        float amp = mix(0.11, 0.055, uIsBiotop);
        float w1 = sin(fp.x * 0.16 + uTime * 1.5) * amp;
        float w2 = cos(fp.y * 0.20 - uTime * 1.25) * amp * 0.85;
        float w3 = sin((fp.x + fp.y) * 0.34 + uTime * 2.1) * amp * 0.35;
        worldPos.y += w1 + w2 + w3;
        vWorldPos = worldPos.xyz;
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uDeepColor;
      uniform vec3 uShallowColor;
      uniform vec3 uSunColor;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      uniform float uIsBiotop;
      uniform vec2 uFlowDir;
      uniform float uRain;

      varying vec3 vWorldPos;
      varying vec2 vUv;

      float wave(vec2 p, float t) {
        return sin(p.x * 0.36 + t * 1.7 + sin(p.y * 0.23 - t * 0.8)) * 0.5
             + cos(p.y * 0.44 - t * 1.4 + cos(p.x * 0.21 + t * 0.7)) * 0.5;
      }

      void main() {
        vec2 p = vWorldPos.xz - uFlowDir * uTime * 1.85;
        vec2 p2 = vWorldPos.xz * 1.65 - uFlowDir * uTime * 1.2;

        float n1 = wave(p, uTime);
        float n2 = wave(p2, uTime * 1.4);
        float n3 = sin((p.x - p.y) * 0.78 + uTime * 2.7) * 0.28;

        // Rain concentric micro-ripples across surface
        float rainRing = 0.0;
        if (uRain > 0.05) {
          vec2 cell = floor(vWorldPos.xz * 0.75);
          vec2 f = fract(vWorldPos.xz * 0.75) - 0.5;
          float seed = fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
          float phase = fract(uTime * 1.6 + seed);
          float d = length(f);
          rainRing = smoothstep(0.06, 0.0, abs(d - phase * 0.48)) * (1.0 - phase) * uRain;
        }

        vec3 normal = normalize(vec3((n1 + n2 * 0.45 + n3) * 0.14 + rainRing * 0.25, 1.0, (n2 - n3 * 0.9) * 0.14));
        vec3 viewDir = normalize(cameraPosition - vWorldPos);

        // Fresnel sky-to-depth gradient
        float fresnel = pow(1.0 - max(dot(viewDir, normal), 0.0), 3.6);
        fresnel = clamp(fresnel * 0.92 + 0.06, 0.0, 1.0);

        vec3 baseCol = mix(uDeepColor, uShallowColor, fresnel * 0.8 + 0.14);

        // Biotop Radotín crystal-clear turquoise caustics
        if (uIsBiotop > 0.5) {
          float caustic = pow(max(0.0, sin(p.x * 0.95 + n1) * cos(p.y * 0.95 + n2)), 3.0);
          float rim = smoothstep(0.32, 0.5, length(vUv - 0.5));
          baseCol = mix(vec3(0.05, 0.46, 0.56), vec3(0.20, 0.92, 0.82), fresnel * 0.55 + rim * 0.35);
          baseCol += vec3(0.35, 1.0, 0.92) * caustic * 0.26;
        }

        // Subtle sky-mirror warm glow opposite sun
        vec3 reflDir = reflect(-viewDir, normal);
        float skyGlow = pow(max(0.0, reflDir.y), 0.8);
        baseCol = mix(baseCol, uFogColor * 0.88, fresnel * skyGlow * 0.34);

        // Iconic golden-hour sun specular sparkle trail
        vec3 halfVec = normalize(normalize(uSunDir) + viewDir);
        float spec = pow(max(dot(normal, halfVec), 0.0), 140.0);
        float broadSpec = pow(max(dot(normal, halfVec), 0.0), 20.0) * 0.25;

        // Animated crest foam & rain sparkle
        float foam = smoothstep(0.72, 1.05, abs(n1 * n2) + abs(n3) * 0.7);
        vec3 col = baseCol
                 + uSunColor * (spec * 1.9 + broadSpec)
                 + vec3(0.78, 0.92, 0.98) * (foam * 0.09 + rainRing * 0.32);

        // Match Three.js FogExp2 exactly
        float dist = length(cameraPosition - vWorldPos);
        float fogFactor = 1.0 - exp(-pow(dist * uFogDensity, 2.0));
        col = mix(col, uFogColor, clamp(fogFactor, 0.0, 1.0));

        gl_FragColor = vec4(col, isAlpha(uIsBiotop));
      }

      float isAlpha(float bio) {
        return mix(0.95, 0.88, bio);
      }
    `,
    transparent: true,
  });
}
