import * as THREE from 'three';

/**
 * WaterShader — Custom GLSL Animated Fresnel & Sun-Glitter Water Material
 * for the Vltava & Berounka river confluence and Biotop Radotín lagoon.
 */
export function createWaterMaterial({ isBiotop = false } = {}) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uSunDir: { value: new THREE.Vector3(-0.6, 0.25, -0.75).normalize() },
      uDeepColor: { value: new THREE.Color(isBiotop ? 0x0c5e6e : 0x162238) },
      uShallowColor: { value: new THREE.Color(isBiotop ? 0x26d4be : 0x385978) },
      uSunColor: { value: new THREE.Color(0xffa65c) },
      uFogColor: { value: new THREE.Color(0xd97478) },
      uFogDensity: { value: 0.00145 },
      uIsBiotop: { value: isBiotop ? 1.0 : 0.0 },
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      varying vec3 vWorldPos;
      varying vec2 vUv;

      void main() {
        vUv = uv;
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        float w1 = sin(worldPos.x * 0.14 + uTime * 1.45) * 0.09;
        float w2 = cos(worldPos.z * 0.18 - uTime * 1.2) * 0.08;
        worldPos.y += w1 + w2;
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

      varying vec3 vWorldPos;
      varying vec2 vUv;

      void main() {
        // Animated multi-layered river ripples
        vec2 p = vWorldPos.xz;
        float n1 = sin(p.x * 0.35 + uTime * 1.7 + sin(p.y * 0.22)) * 0.5;
        float n2 = cos(p.y * 0.42 - uTime * 1.4 + cos(p.x * 0.19)) * 0.5;
        float n3 = sin((p.x + p.y) * 0.72 + uTime * 2.5) * 0.25;

        vec3 normal = normalize(vec3((n1 + n3) * 0.14, 1.0, (n2 - n3) * 0.14));
        vec3 viewDir = normalize(cameraPosition - vWorldPos);

        // Fresnel sky/horizon reflection
        float fresnel = pow(1.0 - max(dot(viewDir, normal), 0.0), 3.4);
        fresnel = clamp(fresnel * 0.92 + 0.08, 0.0, 1.0);

        vec3 baseCol = mix(uDeepColor, uShallowColor, fresnel * 0.75 + 0.15);
        if (uIsBiotop > 0.5) {
          baseCol = mix(vec3(0.06, 0.44, 0.52), vec3(0.18, 0.88, 0.78), fresnel * 0.65 + 0.28);
        }

        // Specular sun path sparkle (iconic GTA VI golden-hour water!)
        vec3 halfVec = normalize(normalize(uSunDir) + viewDir);
        float spec = pow(max(dot(normal, halfVec), 0.0), 110.0);
        float broadSpec = pow(max(dot(normal, halfVec), 0.0), 18.0) * 0.24;

        // Subtle shoreline/ripple foam highlights
        float foam = smoothstep(0.68, 0.95, abs(n1 * n2) + abs(n3));
        vec3 col = baseCol + uSunColor * (spec * 1.65 + broadSpec) + vec3(0.75, 0.88, 0.95) * foam * 0.08;

        // Exponential distance fog matching Three.js FogExp2
        float dist = length(cameraPosition - vWorldPos);
        float fogFactor = 1.0 - exp(-pow(dist * uFogDensity, 2.0));
        col = mix(col, uFogColor, clamp(fogFactor, 0.0, 1.0));

        gl_FragColor = vec4(col, 0.94);
      }
    `,
    transparent: true,
  });
}
