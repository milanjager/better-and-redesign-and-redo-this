import * as THREE from 'three';

/**
 * TextureForge — High-Resolution Procedural PBR Material Library.
 * Produces aspect-ratio-correct multi-face building facades, wet asphalt with cracks & puddles,
 * intersection pads, zebra crosswalks, cobblestone squares, sand, planks, quarry stone,
 * terracotta roofs, and glowing Vice-Prague neon signs — zero external asset risk!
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

  /** Wet-sheen Czech urban asphalt with aggregate grain, tire tracks, cracks & specular puddles */
  createRoadMaterial({ laneType = 'double', repeatX = 1, repeatY = 1 } = {}) {
    const key = `road_${laneType}_${repeatX}_${repeatY}`;
    if (this.cache.has(key)) return this.cache.get(key);

    const [c, ctx] = this._makeCanvas(512, 512);
    const [rc, rctx] = this._makeCanvas(512, 512);

    ctx.fillStyle = '#1e2128';
    ctx.fillRect(0, 0, 512, 512);

    rctx.fillStyle = '#8b8b8b';
    rctx.fillRect(0, 0, 512, 512);

    // Asphalt mineral aggregate
    for (let i = 0; i < 18000; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      const v = 22 + Math.floor(Math.random() * 26);
      ctx.fillStyle = `rgb(${v},${v + 2},${v + 5})`;
      ctx.fillRect(x, y, 2, 2);
    }

    // Subtle dark tarmac patches & hairline cracks
    ctx.strokeStyle = 'rgba(10, 11, 14, 0.55)';
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      let cx = 60 + Math.random() * 392;
      let cy = Math.random() * 512;
      ctx.moveTo(cx, cy);
      for (let s = 0; s < 5; s++) {
        cx += (Math.random() - 0.5) * 44;
        cy += Math.random() * 52;
        ctx.lineTo(cx, cy);
      }
      ctx.stroke();
    }

    // Damp tire-polished wheel tracks
    for (const [x1, x2] of [[86, 204], [308, 426]]) {
      const grad = rctx.createLinearGradient(x1, 0, x2, 0);
      grad.addColorStop(0, 'rgba(140,140,140,0)');
      grad.addColorStop(0.5, 'rgba(38,38,38,0.82)');
      grad.addColorStop(1, 'rgba(140,140,140,0)');
      rctx.fillStyle = grad;
      rctx.fillRect(x1, 0, x2 - x1, 512);
    }

    // Specular rainwater puddle sheen
    for (let i = 0; i < 10; i++) {
      const px = 56 + Math.random() * 400;
      const py = Math.random() * 512;
      const pr = 18 + Math.random() * 52;
      const g = rctx.createRadialGradient(px, py, 2, px, py, pr);
      g.addColorStop(0, 'rgba(14,14,14,0.9)');
      g.addColorStop(1, 'rgba(14,14,14,0)');
      rctx.fillStyle = g;
      rctx.beginPath();
      rctx.arc(px, py, pr, 0, Math.PI * 2);
      rctx.fill();
    }

    // Side concrete curb edge band
    ctx.fillStyle = '#3c4049';
    ctx.fillRect(0, 0, 14, 512);
    ctx.fillRect(498, 0, 14, 512);

    // Crisp outer lane edge white lines
    ctx.fillStyle = 'rgba(240, 242, 248, 0.86)';
    ctx.fillRect(26, 0, 9, 512);
    ctx.fillRect(477, 0, 9, 512);

    if (laneType === 'double') {
      ctx.fillStyle = 'rgba(250, 198, 76, 0.92)';
      ctx.fillRect(246, 0, 7, 512);
      ctx.fillRect(259, 0, 7, 512);
    } else if (laneType === 'dashed') {
      ctx.fillStyle = 'rgba(240, 242, 248, 0.9)';
      for (let y = 16; y < 512; y += 96) {
        ctx.fillRect(251, y, 10, 52);
      }
    }

    const mat = new THREE.MeshStandardMaterial({
      map: this._toTex(c, repeatX, repeatY, true),
      roughnessMap: this._toTex(rc, repeatX, repeatY, false),
      roughness: 0.68,
      metalness: 0.14,
    });
    this.cache.set(key, mat);
    return mat;
  }

  /** Clean intersection asphalt pad with zebra crosswalk stripes on all 4 edges! */
  createIntersectionMaterial() {
    const key = 'intersection_pad';
    if (this.cache.has(key)) return this.cache.get(key);
    const [c, ctx] = this._makeCanvas(512, 512);
    ctx.fillStyle = '#1f222a';
    ctx.fillRect(0, 0, 512, 512);

    for (let i = 0; i < 10000; i++) {
      const v = 23 + Math.floor(Math.random() * 24);
      ctx.fillStyle = `rgb(${v},${v + 2},${v + 5})`;
      ctx.fillRect(Math.random() * 512, Math.random() * 512, 2, 2);
    }

    // Zebra crosswalks near edges
    ctx.fillStyle = 'rgba(238, 240, 245, 0.85)';
    for (let i = 54; i < 458; i += 44) {
      ctx.fillRect(i, 16, 22, 54);
      ctx.fillRect(i, 442, 22, 54);
      ctx.fillRect(16, i, 54, 22);
      ctx.fillRect(442, i, 54, 22);
    }

    const mat = new THREE.MeshStandardMaterial({
      map: this._toTex(c, 1, 1, true),
      roughness: 0.65,
      metalness: 0.14,
    });
    this.cache.set(key, mat);
    return mat;
  }

  /** Prague historic cobblestone square */
  createCobbleMaterial(repeatX = 8, repeatY = 8) {
    const key = `cobble_${repeatX}_${repeatY}`;
    if (this.cache.has(key)) return this.cache.get(key);
    const [c, ctx] = this._makeCanvas(256, 256);
    ctx.fillStyle = '#3b3733';
    ctx.fillRect(0, 0, 256, 256);

    const rows = 16;
    const cols = 12;
    const rh = 256 / rows;
    const cw = 256 / cols;
    for (let r = 0; r < rows; r++) {
      const offset = (r % 2) * (cw * 0.5);
      for (let col = -1; col <= cols; col++) {
        const shade = 86 + Math.floor(Math.random() * 44);
        const warm = Math.floor(Math.random() * 18);
        ctx.fillStyle = `rgb(${shade + warm},${shade + Math.floor(warm * 0.65)},${shade - 5})`;
        ctx.fillRect(col * cw + offset + 1.5, r * rh + 1.5, cw - 3, rh - 3);
      }
    }

    const mat = new THREE.MeshStandardMaterial({
      map: this._toTex(c, repeatX, repeatY, true),
      roughness: 0.76,
      metalness: 0.08,
    });
    this.cache.set(key, mat);
    return mat;
  }

  /** Lush Czech meadow / riverside terrain texture */
  createTerrainMaterial(repeatX = 56, repeatY = 56) {
    const key = `terrain_${repeatX}_${repeatY}`;
    if (this.cache.has(key)) return this.cache.get(key);

    const [c, ctx] = this._makeCanvas(512, 512);
    ctx.fillStyle = '#2d4627';
    ctx.fillRect(0, 0, 512, 512);

    for (let i = 0; i < 650; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      const r = 10 + Math.random() * 38;
      const g = ctx.createRadialGradient(x, y, 1, x, y, r);
      const tone =
        i % 4 === 0
          ? 'rgba(84,114,48,0.22)'
          : i % 4 === 1
          ? 'rgba(34,54,28,0.25)'
          : 'rgba(64,90,42,0.20)';
      g.addColorStop(0, tone);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    for (let i = 0; i < 11000; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      ctx.fillStyle = Math.random() > 0.45 ? 'rgba(92,130,54,0.34)' : 'rgba(26,42,20,0.38)';
      ctx.fillRect(x, y, 2, 4);
    }

    const mat = new THREE.MeshStandardMaterial({
      map: this._toTex(c, repeatX, repeatY, true),
      roughness: 0.94,
      metalness: 0.02,
    });
    this.cache.set(key, mat);
    return mat;
  }

  /** Warm sandy/pebble beach strip for Biotop Radotín */
  createSandMaterial(repeatX = 4, repeatY = 4) {
    const key = `sand_${repeatX}_${repeatY}`;
    if (this.cache.has(key)) return this.cache.get(key);
    const [c, ctx] = this._makeCanvas(256, 256);
    ctx.fillStyle = '#c8b087';
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 6000; i++) {
      const v = 165 + Math.floor(Math.random() * 55);
      ctx.fillStyle = `rgb(${v},${v - 20},${v - 54})`;
      ctx.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
    }
    const mat = new THREE.MeshStandardMaterial({
      map: this._toTex(c, repeatX, repeatY, true),
      roughness: 0.92,
      metalness: 0.02,
    });
    this.cache.set(key, mat);
    return mat;
  }

  /** Wooden pier / boardwalk planks */
  createWoodDeckMaterial(repeatX = 4, repeatY = 2) {
    const key = `wood_${repeatX}_${repeatY}`;
    if (this.cache.has(key)) return this.cache.get(key);
    const [c, ctx] = this._makeCanvas(256, 256);
    ctx.fillStyle = '#6f4c30';
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 32) {
      const tint = (y / 32) % 2 === 0 ? 14 : -10;
      ctx.fillStyle = `rgb(${124 + tint},${88 + tint},${58 + tint})`;
      ctx.fillRect(0, y + 2, 256, 28);
      ctx.fillStyle = 'rgba(28,16,8,0.45)';
      ctx.fillRect(0, y, 256, 2);
      for (let g = 0; g < 18; g++) {
        ctx.fillStyle = 'rgba(40,24,12,0.16)';
        ctx.fillRect(Math.random() * 256, y + 3 + Math.random() * 26, 26 + Math.random() * 44, 1);
      }
    }
    const mat = new THREE.MeshStandardMaterial({
      map: this._toTex(c, repeatX, repeatY, true),
      roughness: 0.82,
      metalness: 0.04,
    });
    this.cache.set(key, mat);
    return mat;
  }

  /** Single architectural facade face with crisp window mullions, sills, balconies & glowing interiors */
  createBuildingMaterial({
    style = 'czech',
    baseColor = '#d9bfa3',
    accentColor = '#8d7b6b',
    floors = 4,
    cols = 5,
  } = {}) {
    const key = `bldg2_${style}_${baseColor}_${floors}_${cols}`;
    if (this.cache.has(key)) return this.cache.get(key);

    const [c, ctx] = this._makeCanvas(512, 512);
    const [ec, ectx] = this._makeCanvas(512, 512);

    ctx.fillStyle = baseColor;
    ctx.fillRect(0, 0, 512, 512);
    ectx.fillStyle = '#000000';
    ectx.fillRect(0, 0, 512, 512);

    // Subtle architectural ambient occlusion gradient
    const grad = ctx.createLinearGradient(0, 0, 0, 512);
    grad.addColorStop(0, 'rgba(255,255,255,0.10)');
    grad.addColorStop(0.75, 'rgba(0,0,0,0.04)');
    grad.addColorStop(1, 'rgba(0,0,0,0.34)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);

    // Surface plaster / concrete micro grain
    for (let i = 0; i < 4000; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.05)';
      ctx.fillRect(Math.random() * 512, Math.random() * 512, 3, 3);
    }

    // Ground floor plinth / retail arcade
    const groundTop = style === 'panel' ? 446 : 418;
    ctx.fillStyle = accentColor;
    ctx.fillRect(0, groundTop, 512, 512 - groundTop);

    // Decorative roof cornice band
    ctx.fillStyle = style === 'glass' ? '#0f1622' : 'rgba(248,242,232,0.45)';
    ctx.fillRect(0, 0, 512, 12);
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.fillRect(0, 12, 512, 5);

    const floorH = (groundTop - 16) / floors;
    const colW = 512 / cols;

    for (let f = 0; f < floors; f++) {
      const fy = 16 + f * floorH;
      // Floor slab line / panel seam
      ctx.fillStyle = style === 'glass' ? 'rgba(10,16,24,0.65)' : 'rgba(255,255,255,0.20)';
      ctx.fillRect(0, fy, 512, style === 'glass' ? 5 : 3);
      ctx.fillStyle = 'rgba(0,0,0,0.16)';
      ctx.fillRect(0, fy + 3, 512, 2);

      for (let col = 0; col < cols; col++) {
        // Panelák seam
        if (style === 'panel' && col > 0) {
          ctx.fillStyle = 'rgba(0,0,0,0.12)';
          ctx.fillRect(col * colW - 1, fy, 2, floorH);
        }

        const padX = style === 'glass' ? 0.08 : 0.19;
        const padY = style === 'glass' ? 0.12 : 0.20;
        const wx = col * colW + colW * padX;
        const wy = fy + floorH * padY;
        const ww = colW * (1 - padX * 2);
        const wh = floorH * (1 - padY * 1.75);

        // Window reveal & sill
        if (style !== 'glass') {
          ctx.fillStyle = 'rgba(0,0,0,0.28)';
          ctx.fillRect(wx - 3, wy - 3, ww + 6, wh + 6);
          ctx.fillStyle = '#ece6dc';
          ctx.fillRect(wx - 5, wy + wh + 1, ww + 10, 6);
        }

        // Glass interior & sky reflection gradient
        const lit = Math.random() < (style === 'glass' ? 0.58 : 0.42);
        const wg = ctx.createLinearGradient(wx, wy, wx, wy + wh);
        if (style === 'glass') {
          wg.addColorStop(0, lit ? '#54738e' : '#355678');
          wg.addColorStop(0.55, lit ? '#2d455e' : '#1b3148');
          wg.addColorStop(1, '#111d2c');
        } else {
          wg.addColorStop(0, lit ? '#514438' : '#253242');
          wg.addColorStop(1, lit ? '#2e2721' : '#121922');
        }
        ctx.fillStyle = wg;
        ctx.fillRect(wx, wy, ww, wh);

        // Subtle warm blinds or interior bar silhouettes
        if (lit) {
          const roll = Math.random();
          let glow = '#ffbd70';
          if (roll > 0.84) glow = '#68ebff';
          else if (roll > 0.66) glow = '#ffe8b0';
          else if (roll < 0.09) glow = '#ff72b8';

          // Curtain partial shading for realistic apartment look!
          const shadeH = Math.random() < 0.45 ? wh * 0.42 : 0;
          ectx.fillStyle = glow;
          ectx.fillRect(wx + 2, wy + 2 + shadeH, ww - 4, wh - 4 - shadeH);
          if (shadeH > 0) {
            ectx.fillStyle = 'rgba(255,210,150,0.28)';
            ectx.fillRect(wx + 2, wy + 2, ww - 4, shadeH);
          }
        }

        // Crisp mullions
        ctx.fillStyle = style === 'glass' ? '#121924' : '#ded8ce';
        ctx.fillRect(wx + ww * 0.5 - 1.5, wy, 3, wh);
        ctx.fillRect(wx, wy + wh * 0.44, ww, 2.5);

        // Occasional panelák balcony railing accent
        if (style === 'panel' && col % 2 === 0 && f < floors - 1 && f > 0) {
          ctx.fillStyle = 'rgba(225,232,240,0.42)';
          ctx.fillRect(wx - 4, wy + wh - 10, ww + 8, 12);
          ctx.fillStyle = 'rgba(40,50,62,0.5)';
          ctx.fillRect(wx - 4, wy + wh - 10, ww + 8, 2.5);
        }
      }
    }

    // Ground-floor storefronts with glowing shop windows
    const shops = Math.max(2, Math.floor(cols * 0.72));
    const sw = 512 / shops;
    for (let s = 0; s < shops; s++) {
      const sx = s * sw + 16;
      const sy = groundTop + 14;
      const sh = 512 - groundTop - 22;
      ctx.fillStyle = '#151c26';
      ctx.fillRect(sx, sy, sw - 32, sh);
      if (Math.random() < 0.72) {
        ectx.fillStyle = Math.random() > 0.35 ? '#ffd28a' : '#5af2ff';
        ectx.fillRect(sx + 4, sy + 4, sw - 40, sh - 8);
      }
    }

    const mat = new THREE.MeshStandardMaterial({
      map: this._toTex(c, 1, 1, true),
      emissiveMap: this._toTex(ec, 1, 1, true),
      emissive: new THREE.Color('#ffffff'),
      emissiveIntensity: 0.75,
      roughness: style === 'glass' ? 0.18 : 0.76,
      metalness: style === 'glass' ? 0.72 : 0.08,
    });
    mat.userData.isBuildingWindowMat = true;
    this.cache.set(key, mat);
    return mat;
  }

  /**
   * Returns a 6-material array for BoxGeometry(w, h, d) so front/back & left/right
   * walls always have properly proportioned square windows without distortion!
   */
  createBuildingMaterialSet(w, h, d, opts = {}) {
    const style = opts.style || 'czech';
    const baseColor = opts.baseColor || '#d9bfa3';
    const accentColor = opts.accentColor || '#8d7b6b';
    const floors = Math.max(2, Math.min(12, Math.round(h / 3.8)));
    const colsX = Math.max(2, Math.min(10, Math.round(w / 4.4)));
    const colsZ = Math.max(2, Math.min(10, Math.round(d / 4.4)));

    const matX = this.createBuildingMaterial({ style, baseColor, accentColor, floors, cols: colsZ });
    const matZ = this.createBuildingMaterial({ style, baseColor, accentColor, floors, cols: colsX });
    const roofTop = this.createConcreteMaterial(Math.max(1, Math.round(w / 10)), Math.max(1, Math.round(d / 10)));
    return [matX, matX, roofTop, roofTop, matZ, matZ];
  }

  /** Rich Czech terracotta roof tile material */
  createRoofMaterial(color = '#9b422b') {
    const key = `roof_${color}`;
    if (this.cache.has(key)) return this.cache.get(key);

    const [c, ctx] = this._makeCanvas(256, 256);
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 16) {
      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      ctx.fillRect(0, y, 256, 3);
      for (let x = 0; x < 256; x += 24) {
        const shift = ((y / 16) % 2) * 12;
        ctx.fillStyle = Math.random() > 0.48 ? 'rgba(255,215,190,0.08)' : 'rgba(0,0,0,0.10)';
        ctx.fillRect(x + shift, y + 3, 22, 12);
      }
    }

    const mat = new THREE.MeshStandardMaterial({
      map: this._toTex(c, 3, 2, true),
      roughness: 0.84,
      metalness: 0.05,
    });
    this.cache.set(key, mat);
    return mat;
  }

  /** Crisp Neon Billboard / Landmark Sign texture */
  createNeonSignTexture(title, subtitle = '', primaryColor = '#ff4fd8', secondaryColor = '#38f6ff') {
    const [c, ctx] = this._makeCanvas(640, 192);
    ctx.fillStyle = '#090b12';
    ctx.fillRect(0, 0, 640, 192);

    // Subtle diagonal carbon sheen
    const bg = ctx.createLinearGradient(0, 0, 640, 192);
    bg.addColorStop(0, 'rgba(255,255,255,0.05)');
    bg.addColorStop(1, 'rgba(0,0,0,0.2)');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 640, 192);

    ctx.strokeStyle = secondaryColor;
    ctx.lineWidth = 5;
    ctx.shadowColor = secondaryColor;
    ctx.shadowBlur = 18;
    ctx.strokeRect(12, 12, 616, 168);

    ctx.font = '900 58px "Barlow Condensed", "Inter", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = primaryColor;
    ctx.shadowColor = primaryColor;
    ctx.shadowBlur = 22;
    ctx.fillText(title, 320, subtitle ? 76 : 98);

    if (subtitle) {
      ctx.font = '700 24px "Space Grotesk", "Inter", system-ui, sans-serif';
      ctx.fillStyle = secondaryColor;
      ctx.shadowColor = secondaryColor;
      ctx.shadowBlur = 12;
      ctx.fillText(subtitle, 320, 138);
    }

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }

  /** Concrete / Stone embankment material */
  createConcreteMaterial(repeatX = 4, repeatY = 2) {
    const key = `concrete_${repeatX}_${repeatY}`;
    if (this.cache.has(key)) return this.cache.get(key);
    const [c, ctx] = this._makeCanvas(256, 256);
    ctx.fillStyle = '#757a82';
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 4200; i++) {
      const v = 98 + Math.floor(Math.random() * 44);
      ctx.fillStyle = `rgb(${v},${v + 2},${v + 4})`;
      ctx.fillRect(Math.random() * 256, Math.random() * 256, 3, 2);
    }
    ctx.fillStyle = 'rgba(0,0,0,0.16)';
    ctx.fillRect(0, 124, 256, 4);
    ctx.fillRect(126, 0, 3, 256);
    const mat = new THREE.MeshStandardMaterial({
      map: this._toTex(c, repeatX, repeatY, true),
      roughness: 0.86,
      metalness: 0.08,
    });
    this.cache.set(key, mat);
    return mat;
  }

  /** Soft radial blob contact shadow texture for grounded characters, vehicles & boars */
  createShadowBlobMaterial(opacity = 0.42) {
    const key = `blob_${opacity}`;
    if (this.cache.has(key)) return this.cache.get(key);
    const [c, ctx] = this._makeCanvas(128, 128);
    const g = ctx.createRadialGradient(64, 64, 8, 64, 64, 62);
    g.addColorStop(0, `rgba(0,0,0,${opacity})`);
    g.addColorStop(0.55, `rgba(0,0,0,${opacity * 0.48})`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(c);
    const mat = new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    });
    this.cache.set(key, mat);
    return mat;
  }
}
