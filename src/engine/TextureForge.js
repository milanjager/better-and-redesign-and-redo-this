import * as THREE from 'three';

/**
 * TextureForge — Procedural PBR Material & Texture Generator.
 * Synthesizes high-resolution albedo, roughness, bump, and night-emissive maps
 * on offscreen canvases so the world achieves crisp AAA surface detail with zero external asset failures.
 */
export class TextureForge {
  constructor() {
    this.cache = new Map();
  }

  _makeCanvas(w, h) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return [c, c.getContext('2d')];
  }

  _toTex(canvas, repeatX = 1, repeatY = 1, srgb = true) {
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
    tex.anisotropy = 8;
    tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    tex.needsUpdate = true;
    return tex;
  }

  /** Wet-sheen Czech urban asphalt with subtle aggregate, tire tracks, and center lane markings */
  createRoadMaterial({ laneType = 'double', repeatX = 1, repeatY = 1 } = {}) {
    const key = `road_${laneType}_${repeatX}_${repeatY}`;
    if (this.cache.has(key)) return this.cache.get(key);

    const [c, ctx] = this._makeCanvas(512, 512);
    const [rc, rctx] = this._makeCanvas(512, 512);

    // Base dark slate asphalt
    ctx.fillStyle = '#20232a';
    ctx.fillRect(0, 0, 512, 512);

    // Roughness base (0.55 grey = subtly damp urban road that catches sunset & headlights!)
    rctx.fillStyle = '#8e8e8e';
    rctx.fillRect(0, 0, 512, 512);

    // Subtle aggregate grain
    for (let i = 0; i < 16000; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      const v = 24 + Math.floor(Math.random() * 26);
      ctx.fillStyle = `rgb(${v},${v + 2},${v + 6})`;
      ctx.fillRect(x, y, 2, 2);
    }

    // Damp tire-polished wheel tracks + specular puddle patches
    const gradL = rctx.createLinearGradient(90, 0, 210, 0);
    gradL.addColorStop(0, 'rgba(140,140,140,0)');
    gradL.addColorStop(0.5, 'rgba(42,42,42,0.75)');
    gradL.addColorStop(1, 'rgba(140,140,140,0)');
    rctx.fillStyle = gradL;
    rctx.fillRect(90, 0, 120, 512);

    const gradR = rctx.createLinearGradient(300, 0, 420, 0);
    gradR.addColorStop(0, 'rgba(140,140,140,0)');
    gradR.addColorStop(0.5, 'rgba(42,42,42,0.75)');
    gradR.addColorStop(1, 'rgba(140,140,140,0)');
    rctx.fillStyle = gradR;
    rctx.fillRect(300, 0, 120, 512);

    // Glossy subtle puddles
    for (let i = 0; i < 8; i++) {
      const px = 60 + Math.random() * 392;
      const py = Math.random() * 512;
      const pr = 22 + Math.random() * 48;
      const g = rctx.createRadialGradient(px, py, 2, px, py, pr);
      g.addColorStop(0, 'rgba(18,18,18,0.85)');
      g.addColorStop(1, 'rgba(18,18,18,0)');
      rctx.fillStyle = g;
      rctx.beginPath();
      rctx.arc(px, py, pr, 0, Math.PI * 2);
      rctx.fill();
    }

    // Road edge solid white lines
    ctx.fillStyle = 'rgba(235, 236, 240, 0.85)';
    ctx.fillRect(22, 0, 10, 512);
    ctx.fillRect(480, 0, 10, 512);

    if (laneType === 'double') {
      // Highway double yellow/amber Vice-Prague center lines
      ctx.fillStyle = 'rgba(248, 196, 72, 0.9)';
      ctx.fillRect(246, 0, 7, 512);
      ctx.fillRect(259, 0, 7, 512);
    } else if (laneType === 'dashed') {
      ctx.fillStyle = 'rgba(238, 240, 244, 0.88)';
      for (let y = 16; y < 512; y += 96) {
        ctx.fillRect(251, y, 10, 54);
      }
    }

    const mat = new THREE.MeshStandardMaterial({
      map: this._toTex(c, repeatX, repeatY, true),
      roughnessMap: this._toTex(rc, repeatX, repeatY, false),
      roughness: 0.72,
      metalness: 0.12,
    });
    this.cache.set(key, mat);
    return mat;
  }

  /** Prague cobblestone / historic square pavement */
  createCobbleMaterial(repeatX = 8, repeatY = 8) {
    const key = `cobble_${repeatX}_${repeatY}`;
    if (this.cache.has(key)) return this.cache.get(key);

    const [c, ctx] = this._makeCanvas(256, 256);
    ctx.fillStyle = '#484542';
    ctx.fillRect(0, 0, 256, 256);

    const rows = 16;
    const cols = 12;
    const rh = 256 / rows;
    const cw = 256 / cols;
    for (let r = 0; r < rows; r++) {
      const offset = (r % 2) * (cw * 0.5);
      for (let col = -1; col <= cols; col++) {
        const shade = 92 + Math.floor(Math.random() * 42);
        const warm = Math.floor(Math.random() * 14);
        ctx.fillStyle = `rgb(${shade + warm},${shade + Math.floor(warm * 0.6)},${shade - 4})`;
        ctx.fillRect(col * cw + offset + 1.5, r * rh + 1.5, cw - 3, rh - 3);
      }
    }

    const mat = new THREE.MeshStandardMaterial({
      map: this._toTex(c, repeatX, repeatY, true),
      roughness: 0.78,
      metalness: 0.06,
    });
    this.cache.set(key, mat);
    return mat;
  }

  /** Lush Czech meadow / riverside grass with dappled variation */
  createTerrainMaterial(repeatX = 48, repeatY = 48) {
    const key = `terrain_${repeatX}_${repeatY}`;
    if (this.cache.has(key)) return this.cache.get(key);

    const [c, ctx] = this._makeCanvas(512, 512);
    ctx.fillStyle = '#334c2b';
    ctx.fillRect(0, 0, 512, 512);

    for (let i = 0; i < 600; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      const r = 10 + Math.random() * 34;
      const g = ctx.createRadialGradient(x, y, 1, x, y, r);
      const tone = Math.random() > 0.5 ? 'rgba(72,102,48,0.22)' : 'rgba(38,60,30,0.22)';
      g.addColorStop(0, tone);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    for (let i = 0; i < 9000; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      ctx.fillStyle = Math.random() > 0.5 ? 'rgba(92,126,58,0.35)' : 'rgba(28,44,22,0.35)';
      ctx.fillRect(x, y, 2, 4);
    }

    const mat = new THREE.MeshStandardMaterial({
      map: this._toTex(c, repeatX, repeatY, true),
      roughness: 0.92,
      metalness: 0.02,
    });
    this.cache.set(key, mat);
    return mat;
  }

  /**
   * Procedural architectural facade with baked window frames & emissive night lights!
   * Supports Czech historic pastel, modernized panelák, glass commercial, and industrial styles.
   */
  createBuildingMaterial({ style = 'czech', baseColor = '#d9bfa3', accentColor = '#b49474', floors = 4, cols = 5 } = {}) {
    const key = `bldg_${style}_${baseColor}_${floors}_${cols}`;
    if (this.cache.has(key)) return this.cache.get(key);

    const [c, ctx] = this._makeCanvas(512, 512);
    const [ec, ectx] = this._makeCanvas(512, 512);

    // Base plaster / concrete / glass
    ctx.fillStyle = baseColor;
    ctx.fillRect(0, 0, 512, 512);
    ectx.fillStyle = '#000000';
    ectx.fillRect(0, 0, 512, 512);

    // Subtle vertical weather gradients & plaster texture
    const grad = ctx.createLinearGradient(0, 0, 0, 512);
    grad.addColorStop(0, 'rgba(255,255,255,0.08)');
    grad.addColorStop(0.85, 'rgba(0,0,0,0.06)');
    grad.addColorStop(1, 'rgba(0,0,0,0.28)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);

    for (let i = 0; i < 3500; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.05)';
      ctx.fillRect(Math.random() * 512, Math.random() * 512, 3, 3);
    }

    // Ground floor plinth / storefront trim
    ctx.fillStyle = accentColor;
    ctx.fillRect(0, 424, 512, 88);

    const floorH = 420 / floors;
    const colW = 512 / cols;

    for (let f = 0; f < floors; f++) {
      // Cornice / floor band
      ctx.fillStyle = 'rgba(255,255,255,0.16)';
      ctx.fillRect(0, f * floorH, 512, 4);
      ctx.fillStyle = 'rgba(0,0,0,0.14)';
      ctx.fillRect(0, f * floorH + 4, 512, 3);

      for (let col = 0; col < cols; col++) {
        const wx = col * colW + colW * 0.18;
        const wy = f * floorH + floorH * 0.18;
        const ww = colW * 0.64;
        const wh = floorH * 0.62;

        // Window frame
        ctx.fillStyle = style === 'glass' ? '#1c2633' : '#e6e1d8';
        ctx.fillRect(wx - 4, wy - 4, ww + 8, wh + 8);

        // Window glass
        const lit = Math.random() < (style === 'glass' ? 0.62 : 0.44);
        if (style === 'glass') {
          const wg = ctx.createLinearGradient(wx, wy, wx, wy + wh);
          wg.addColorStop(0, '#2a4766');
          wg.addColorStop(1, '#122233');
          ctx.fillStyle = wg;
        } else {
          ctx.fillStyle = lit ? '#3d3932' : '#1b2430';
        }
        ctx.fillRect(wx, wy, ww, wh);

        // Mullions
        ctx.fillStyle = style === 'glass' ? '#141d26' : '#dcd6cb';
        ctx.fillRect(wx + ww * 0.5 - 1.5, wy, 3, wh);
        ctx.fillRect(wx, wy + wh * 0.42, ww, 3);

        // Warm / Vice-cyan interior glow on emissive map
        if (lit) {
          const warmRoll = Math.random();
          let glowColor = '#ffb969';
          if (warmRoll > 0.82) glowColor = '#7de8ff'; // TV / neon room
          else if (warmRoll > 0.65) glowColor = '#ffe4a8';
          else if (warmRoll < 0.12) glowColor = '#ff72b6'; // Vice accent room
          ectx.fillStyle = glowColor;
          ectx.fillRect(wx + 2, wy + 2, ww - 4, wh - 4);
        }
      }
    }

    // Ground-floor shopfront windows
    for (let col = 0; col < Math.max(2, Math.floor(cols * 0.7)); col++) {
      const sw = 512 / Math.max(2, Math.floor(cols * 0.7));
      const sx = col * sw + 18;
      ctx.fillStyle = '#18212b';
      ctx.fillRect(sx, 442, sw - 36, 58);
      if (Math.random() < 0.7) {
        ectx.fillStyle = Math.random() > 0.4 ? '#ffcf86' : '#64f4ff';
        ectx.fillRect(sx + 4, 446, sw - 44, 50);
      }
    }

    const mat = new THREE.MeshStandardMaterial({
      map: this._toTex(c, 1, 1, true),
      emissiveMap: this._toTex(ec, 1, 1, true),
      emissive: new THREE.Color('#ffffff'),
      emissiveIntensity: 0.75,
      roughness: style === 'glass' ? 0.22 : 0.76,
      metalness: style === 'glass' ? 0.65 : 0.08,
    });
    mat.userData.isBuildingWindowMat = true;
    this.cache.set(key, mat);
    return mat;
  }

  /** Terracotta Czech roof tiles */
  createRoofMaterial(color = '#9e452e') {
    const key = `roof_${color}`;
    if (this.cache.has(key)) return this.cache.get(key);

    const [c, ctx] = this._makeCanvas(256, 256);
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 16) {
      ctx.fillStyle = 'rgba(0,0,0,0.18)';
      ctx.fillRect(0, y, 256, 3);
      for (let x = 0; x < 256; x += 24) {
        ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)';
        ctx.fillRect(x + ((y / 16) % 2) * 12, y + 3, 22, 12);
      }
    }

    const mat = new THREE.MeshStandardMaterial({
      map: this._toTex(c, 3, 3, true),
      roughness: 0.84,
      metalness: 0.05,
    });
    this.cache.set(key, mat);
    return mat;
  }

  /** Glowing Neon Sign texture for Prague/Vice landmarks */
  createNeonSignTexture(title, subtitle = '', primaryColor = '#ff4fd8', secondaryColor = '#38f6ff') {
    const [c, ctx] = this._makeCanvas(512, 160);
    ctx.fillStyle = '#0c0d18';
    ctx.fillRect(0, 0, 512, 160);

    // Glowing border
    ctx.strokeStyle = secondaryColor;
    ctx.lineWidth = 6;
    ctx.shadowColor = secondaryColor;
    ctx.shadowBlur = 18;
    ctx.strokeRect(10, 10, 492, 140);

    // Main title
    ctx.font = '900 54px "Inter", "Segoe UI", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = primaryColor;
    ctx.shadowColor = primaryColor;
    ctx.shadowBlur = 24;
    ctx.fillText(title, 256, subtitle ? 64 : 82);

    if (subtitle) {
      ctx.font = '700 24px "Inter", "Segoe UI", system-ui, sans-serif';
      ctx.fillStyle = secondaryColor;
      ctx.shadowColor = secondaryColor;
      ctx.shadowBlur = 14;
      ctx.fillText(subtitle, 256, 118);
    }

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }

  /** Concrete / Bridge material */
  createConcreteMaterial(repeatX = 4, repeatY = 2) {
    const key = `concrete_${repeatX}_${repeatY}`;
    if (this.cache.has(key)) return this.cache.get(key);
    const [c, ctx] = this._makeCanvas(256, 256);
    ctx.fillStyle = '#7e8389';
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 4000; i++) {
      const v = 105 + Math.floor(Math.random() * 40);
      ctx.fillStyle = `rgb(${v},${v + 2},${v + 4})`;
      ctx.fillRect(Math.random() * 256, Math.random() * 256, 3, 2);
    }
    ctx.fillStyle = 'rgba(0,0,0,0.14)';
    ctx.fillRect(0, 126, 256, 4);
    const mat = new THREE.MeshStandardMaterial({
      map: this._toTex(c, repeatX, repeatY, true),
      roughness: 0.85,
      metalness: 0.08,
    });
    this.cache.set(key, mat);
    return mat;
  }
}
