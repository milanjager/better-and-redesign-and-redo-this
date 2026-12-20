import * as THREE from 'three';

/**
 * TextureForge — Photorealistic PBR Material Factory with paired Albedo, Bump & Roughness Maps!
 * Real GTA material response: matte weathered plaster & stone next to sharp reflective glass,
 * deep-aggregate asphalt with micro-bump, realistic olive/emerald meadow grass, dark-grout
 * Prague cobblestone, and authentic warm interior night illumination (zero cartoon neon pink!).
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

  /** Realistic deep-slate Czech asphalt with paired bump + roughness maps */
  createRoadMaterial({ laneType = 'double', repeatX = 1, repeatY = 1 } = {}) {
    const key = `road3_${laneType}_${repeatX}_${repeatY}`;
    if (this.cache.has(key)) return this.cache.get(key);

    const [c, ctx] = this._makeCanvas(512, 512);
    const [bc, bctx] = this._makeCanvas(512, 512);
    const [rc, rctx] = this._makeCanvas(512, 512);

    ctx.fillStyle = '#2c2f36';
    ctx.fillRect(0, 0, 512, 512);
    bctx.fillStyle = '#808080';
    bctx.fillRect(0, 0, 512, 512);
    rctx.fillStyle = '#d4d4d4';
    rctx.fillRect(0, 0, 512, 512);

    // Fine stone aggregate + bump relief
    for (let i = 0; i < 24000; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      const v = 30 + Math.floor(Math.random() * 34);
      ctx.fillStyle = `rgb(${v},${v + 1},${v + 3})`;
      ctx.fillRect(x, y, 2, 2);
      const bv = 90 + Math.floor(Math.random() * 76);
      bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
      bctx.fillRect(x, y, 2, 2);
    }

    // Subtle dark rubberized tire tracks (slightly glossier roughness!)
    for (const [x1, x2] of [[88, 200], [312, 424]]) {
      const grad = ctx.createLinearGradient(x1, 0, x2, 0);
      grad.addColorStop(0, 'rgba(0,0,0,0)');
      grad.addColorStop(0.5, 'rgba(18,20,24,0.34)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(x1, 0, x2 - x1, 512);

      const rgrad = rctx.createLinearGradient(x1, 0, x2, 0);
      rgrad.addColorStop(0, 'rgba(170,170,170,0)');
      rgrad.addColorStop(0.5, 'rgba(110,110,110,0.65)');
      rgrad.addColorStop(1, 'rgba(170,170,170,0)');
      rctx.fillStyle = rgrad;
      rctx.fillRect(x1, 0, x2 - x1, 512);
    }

    // Subtle tar-sealed cracks
    ctx.strokeStyle = 'rgba(16,17,20,0.48)';
    ctx.lineWidth = 1.6;
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      let cx = 60 + Math.random() * 392;
      let cy = Math.random() * 512;
      ctx.moveTo(cx, cy);
      for (let s = 0; s < 5; s++) {
        cx += (Math.random() - 0.5) * 38;
        cy += Math.random() * 50;
        ctx.lineTo(cx, cy);
      }
      ctx.stroke();
    }

    // Concrete curb gutters
    ctx.fillStyle = '#52565e';
    ctx.fillRect(0, 0, 16, 512);
    ctx.fillRect(496, 0, 16, 512);

    // Outer white lane edges (slightly weathered)
    ctx.fillStyle = 'rgba(232, 232, 228, 0.86)';
    ctx.fillRect(28, 0, 9, 512);
    ctx.fillRect(475, 0, 9, 512);

    if (laneType === 'double') {
      ctx.fillStyle = 'rgba(232, 192, 92, 0.9)';
      ctx.fillRect(247, 0, 6, 512);
      ctx.fillRect(259, 0, 6, 512);
    } else if (laneType === 'dashed') {
      ctx.fillStyle = 'rgba(232, 234, 236, 0.88)';
      for (let y = 16; y < 512; y += 96) {
        ctx.fillRect(251, y, 10, 52);
      }
    }

    const mat = new THREE.MeshStandardMaterial({
      map: this._toTex(c, repeatX, repeatY, true),
      bumpMap: this._toTex(bc, repeatX, repeatY, false),
      bumpScale: 0.04,
      roughnessMap: this._toTex(rc, repeatX, repeatY, false),
      roughness: 0.82,
      metalness: 0.06,
    });
    this.cache.set(key, mat);
    return mat;
  }

  /** Asphalt intersection pad with authentic European zebra crosswalks */
  createIntersectionMaterial() {
    const key = 'intersection_pad3';
    if (this.cache.has(key)) return this.cache.get(key);
    const [c, ctx] = this._makeCanvas(512, 512);
    ctx.fillStyle = '#2d3038';
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 14000; i++) {
      const v = 30 + Math.floor(Math.random() * 32);
      ctx.fillStyle = `rgb(${v},${v + 1},${v + 3})`;
      ctx.fillRect(Math.random() * 512, Math.random() * 512, 2, 2);
    }
    ctx.fillStyle = 'rgba(234, 234, 230, 0.84)';
    for (let i = 54; i < 458; i += 44) {
      ctx.fillRect(i, 16, 22, 54);
      ctx.fillRect(i, 442, 22, 54);
      ctx.fillRect(16, i, 54, 22);
      ctx.fillRect(442, i, 54, 22);
    }
    const mat = new THREE.MeshStandardMaterial({
      map: this._toTex(c, 1, 1, true),
      roughness: 0.82,
      metalness: 0.06,
    });
    this.cache.set(key, mat);
    return mat;
  }

  /** Prague granite sidewalk paving slabs with crisp bump seams */
  createSidewalkMaterial(repeatX = 18, repeatY = 18) {
    const key = `sidewalk_${repeatX}_${repeatY}`;
    if (this.cache.has(key)) return this.cache.get(key);
    const [c, ctx] = this._makeCanvas(256, 256);
    const [bc, bctx] = this._makeCanvas(256, 256);
    ctx.fillStyle = '#737470';
    ctx.fillRect(0, 0, 256, 256);
    bctx.fillStyle = '#b0b0b0';
    bctx.fillRect(0, 0, 256, 256);

    const step = 64;
    for (let y = 0; y < 256; y += step) {
      for (let x = 0; x < 256; x += step) {
        const s = 122 + Math.floor(Math.random() * 24);
        ctx.fillStyle = `rgb(${s + 4},${s + 2},${s - 2})`;
        ctx.fillRect(x + 2, y + 2, step - 4, step - 4);
        bctx.fillStyle = '#404040';
        bctx.fillRect(x, y, step, 2);
        bctx.fillRect(x, y, 2, step);
      }
    }
    for (let i = 0; i < 3500; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.06)';
      ctx.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
    }
    const mat = new THREE.MeshStandardMaterial({
      map: this._toTex(c, repeatX, repeatY, true),
      bumpMap: this._toTex(bc, repeatX, repeatY, false),
      bumpScale: 0.05,
      roughness: 0.88,
      metalness: 0.04,
    });
    this.cache.set(key, mat);
    return mat;
  }

  /** Authentic Prague granite cobblestone square with bump depth */
  createCobbleMaterial(repeatX = 8, repeatY = 8) {
    const key = `cobble3_${repeatX}_${repeatY}`;
    if (this.cache.has(key)) return this.cache.get(key);
    const [c, ctx] = this._makeCanvas(256, 256);
    const [bc, bctx] = this._makeCanvas(256, 256);
    ctx.fillStyle = '#3b3835';
    ctx.fillRect(0, 0, 256, 256);
    bctx.fillStyle = '#202020';
    bctx.fillRect(0, 0, 256, 256);

    const rows = 16;
    const cols = 12;
    const rh = 256 / rows;
    const cw = 256 / cols;
    for (let r = 0; r < rows; r++) {
      const offset = (r % 2) * (cw * 0.5);
      for (let col = -1; col <= cols; col++) {
        const shade = 92 + Math.floor(Math.random() * 44);
        const warm = Math.floor(Math.random() * 14);
        ctx.fillStyle = `rgb(${shade + warm},${shade + Math.floor(warm * 0.65)},${shade - 2})`;
        ctx.fillRect(col * cw + offset + 1.5, r * rh + 1.5, cw - 3, rh - 3);
        const bv = 175 + Math.floor(Math.random() * 60);
        bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
        bctx.fillRect(col * cw + offset + 1.5, r * rh + 1.5, cw - 3, rh - 3);
      }
    }
    const mat = new THREE.MeshStandardMaterial({
      map: this._toTex(c, repeatX, repeatY, true),
      bumpMap: this._toTex(bc, repeatX, repeatY, false),
      bumpScale: 0.08,
      roughness: 0.78,
      metalness: 0.05,
    });
    this.cache.set(key, mat);
    return mat;
  }

  /** Sunlit natural Czech grass/meadow with dappled olive/emerald variation & bump */
  createTerrainMaterial(repeatX = 56, repeatY = 56) {
    const key = `terrain3_${repeatX}_${repeatY}`;
    if (this.cache.has(key)) return this.cache.get(key);
    const [c, ctx] = this._makeCanvas(512, 512);
    const [bc, bctx] = this._makeCanvas(512, 512);

    ctx.fillStyle = '#475c34';
    ctx.fillRect(0, 0, 512, 512);
    bctx.fillStyle = '#808080';
    bctx.fillRect(0, 0, 512, 512);

    for (let i = 0; i < 700; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      const r = 10 + Math.random() * 38;
      const g = ctx.createRadialGradient(x, y, 2, x, y, r);
      const tone =
        i % 3 === 0 ? 'rgba(104,122,58,0.22)' : i % 3 === 1 ? 'rgba(52,72,38,0.24)' : 'rgba(84,98,52,0.2)';
      g.addColorStop(0, tone);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    for (let i = 0; i < 14000; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      ctx.fillStyle = Math.random() > 0.48 ? 'rgba(116,138,66,0.34)' : 'rgba(42,58,28,0.34)';
      ctx.fillRect(x, y, 2, 4);
      const bv = 90 + Math.floor(Math.random() * 80);
      bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
      bctx.fillRect(x, y, 2, 3);
    }

    const mat = new THREE.MeshStandardMaterial({
      map: this._toTex(c, repeatX, repeatY, true),
      bumpMap: this._toTex(bc, repeatX, repeatY, false),
      bumpScale: 0.08,
      roughness: 0.94,
      metalness: 0.0,
    });
    this.cache.set(key, mat);
    return mat;
  }

  createSandMaterial(repeatX = 4, repeatY = 4) {
    const key = `sand3_${repeatX}_${repeatY}`;
    if (this.cache.has(key)) return this.cache.get(key);
    const [c, ctx] = this._makeCanvas(256, 256);
    ctx.fillStyle = '#c4ae86';
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 6500; i++) {
      const v = 165 + Math.floor(Math.random() * 52);
      ctx.fillStyle = `rgb(${v},${v - 18},${v - 50})`;
      ctx.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
    }
    const mat = new THREE.MeshStandardMaterial({
      map: this._toTex(c, repeatX, repeatY, true),
      roughness: 0.92,
      metalness: 0.0,
    });
    this.cache.set(key, mat);
    return mat;
  }

  createWoodDeckMaterial(repeatX = 4, repeatY = 2) {
    const key = `wood3_${repeatX}_${repeatY}`;
    if (this.cache.has(key)) return this.cache.get(key);
    const [c, ctx] = this._makeCanvas(256, 256);
    const [bc, bctx] = this._makeCanvas(256, 256);
    ctx.fillStyle = '#6f4f36';
    ctx.fillRect(0, 0, 256, 256);
    bctx.fillStyle = '#b0b0b0';
    bctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 32) {
      const tint = (y / 32) % 2 === 0 ? 12 : -10;
      ctx.fillStyle = `rgb(${120 + tint},${88 + tint},${60 + tint})`;
      ctx.fillRect(0, y + 2, 256, 28);
      ctx.fillStyle = 'rgba(28,18,10,0.48)';
      ctx.fillRect(0, y, 256, 2);
      bctx.fillStyle = '#262626';
      bctx.fillRect(0, y, 256, 2);
    }
    const mat = new THREE.MeshStandardMaterial({
      map: this._toTex(c, repeatX, repeatY, true),
      bumpMap: this._toTex(bc, repeatX, repeatY, false),
      bumpScale: 0.06,
      roughness: 0.82,
      metalness: 0.02,
    });
    this.cache.set(key, mat);
    return mat;
  }

  /**
   * High-Resolution Architectural Facade with paired ALBEDO + ROUGHNESS + BUMP + EMISSIVE!
   * Plaster/concrete stays matte & textured while recessed windows reflect the sky sharply!
   */
  createBuildingMaterial({ style = 'czech', baseColor = '#d8c2a6', accentColor = '#7d6e60', floors = 4, cols = 5 } = {}) {
    const key = `bldg3_${style}_${baseColor}_${floors}_${cols}`;
    if (this.cache.has(key)) return this.cache.get(key);

    const W = 512;
    const H = 512;
    const [c, ctx] = this._makeCanvas(W, H);
    const [rc, rctx] = this._makeCanvas(W, H);
    const [bc, bctx] = this._makeCanvas(W, H);
    const [ec, ectx] = this._makeCanvas(W, H);

    ctx.fillStyle = baseColor;
    ctx.fillRect(0, 0, W, H);
    // Matte walls (high roughness), glossy glass windows (low roughness)!
    rctx.fillStyle = style === 'glass' ? '#909090' : '#dadada';
    rctx.fillRect(0, 0, W, H);
    bctx.fillStyle = '#d0d0d0';
    bctx.fillRect(0, 0, W, H);
    ectx.fillStyle = '#000000';
    ectx.fillRect(0, 0, W, H);

    // Realistic weathering ambient occlusion
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, 'rgba(0,0,0,0.08)');
    grad.addColorStop(0.15, 'rgba(255,255,255,0.06)');
    grad.addColorStop(0.84, 'rgba(0,0,0,0.05)');
    grad.addColorStop(1, 'rgba(0,0,0,0.34)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    for (let i = 0; i < 6000; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.05)';
      ctx.fillRect(Math.random() * W, Math.random() * H, 2, 2);
      const bv = 180 + Math.floor(Math.random() * 42);
      bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
      bctx.fillRect(Math.random() * W, Math.random() * H, 2, 2);
    }

    // Ground stone plinth
    const groundTop = style === 'panel' ? 446 : 416;
    ctx.fillStyle = accentColor;
    ctx.fillRect(0, groundTop, W, H - groundTop);
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.fillRect(0, groundTop - 4, W, 6);

    // Crisp cornice belt at top
    ctx.fillStyle = style === 'glass' ? '#16202c' : '#e8e2d8';
    ctx.fillRect(0, 0, W, 12);
    ctx.fillStyle = 'rgba(0,0,0,0.26)';
    ctx.fillRect(0, 12, W, 5);

    const floorH = (groundTop - 18) / floors;
    const colW = W / cols;

    for (let f = 0; f < floors; f++) {
      const fy = 18 + f * floorH;
      ctx.fillStyle = style === 'glass' ? 'rgba(12,18,26,0.75)' : 'rgba(255,255,255,0.18)';
      ctx.fillRect(0, fy, W, style === 'glass' ? 6 : 3);
      ctx.fillStyle = 'rgba(0,0,0,0.18)';
      ctx.fillRect(0, fy + 3, W, 2);

      for (let col = 0; col < cols; col++) {
        if (style === 'panel' && col > 0) {
          ctx.fillStyle = 'rgba(0,0,0,0.15)';
          ctx.fillRect(col * colW - 1, fy, 2, floorH);
          bctx.fillStyle = '#505050';
          bctx.fillRect(col * colW - 1, fy, 2, floorH);
        }

        const padX = style === 'glass' ? 0.08 : 0.2;
        const padY = style === 'glass' ? 0.12 : 0.2;
        const wx = col * colW + colW * padX;
        const wy = fy + floorH * padY;
        const ww = colW * (1 - padX * 2);
        const wh = floorH * (1 - padY * 1.75);

        // Recessed window reveal shadow + bump indentation!
        bctx.fillStyle = '#303030';
        bctx.fillRect(wx, wy, ww, wh);
        // Glossy glass roughness = near mirror!
        rctx.fillStyle = '#181818';
        rctx.fillRect(wx, wy, ww, wh);

        if (style !== 'glass') {
          ctx.fillStyle = 'rgba(0,0,0,0.34)';
          ctx.fillRect(wx - 3, wy - 3, ww + 6, wh + 6);
          ctx.fillStyle = '#ece6dc';
          ctx.fillRect(wx - 5, wy + wh + 1, ww + 10, 6);
        }

        // Subtle interior ceiling/floor parallax hint inside glass
        const lit = Math.random() < (style === 'glass' ? 0.48 : 0.34);
        const wg = ctx.createLinearGradient(wx, wy, wx, wy + wh);
        if (style === 'glass') {
          wg.addColorStop(0, '#506f8c');
          wg.addColorStop(0.5, '#2b435c');
          wg.addColorStop(1, '#152333');
        } else {
          wg.addColorStop(0, lit ? '#594e3f' : '#2a3748');
          wg.addColorStop(0.6, lit ? '#3a3228' : '#182230');
          wg.addColorStop(1, '#0e141c');
        }
        ctx.fillStyle = wg;
        ctx.fillRect(wx, wy, ww, wh);

        // Natural subtle warm interior blinds/lamps (NO cartoon pink neon windows!)
        if (lit) {
          const warmTone = Math.random() > 0.2 ? '#ffcf8f' : '#cfe5f5';
          const blindY = Math.random() < 0.45 ? wh * 0.36 : 0;
          ectx.fillStyle = warmTone;
          ectx.fillRect(wx + 2, wy + 2 + blindY, ww - 4, wh - 4 - blindY);
        }

        // Crisp architectural window mullions
        ctx.fillStyle = style === 'glass' ? '#141b26' : '#dbd5cb';
        ctx.fillRect(wx + ww * 0.5 - 1.5, wy, 3, wh);
        ctx.fillRect(wx, wy + wh * 0.45, ww, 2.5);

        // Panelák concrete balcony railing strips
        if (style === 'panel' && col % 2 === 0 && f > 0 && f < floors - 1) {
          ctx.fillStyle = '#c4cbd4';
          ctx.fillRect(wx - 4, wy + wh - 11, ww + 8, 12);
          ctx.fillStyle = 'rgba(0,0,0,0.28)';
          ctx.fillRect(wx - 4, wy + wh - 11, ww + 8, 2);
          bctx.fillStyle = '#ffffff';
          bctx.fillRect(wx - 4, wy + wh - 11, ww + 8, 12);
        }
      }
    }

    // Ground floor retail shopfronts
    const shops = Math.max(2, Math.floor(cols * 0.7));
    const sw = W / shops;
    for (let s = 0; s < shops; s++) {
      const sx = s * sw + 16;
      const sy = groundTop + 14;
      const sh = H - groundTop - 22;
      ctx.fillStyle = '#18202a';
      ctx.fillRect(sx, sy, sw - 32, sh);
      rctx.fillStyle = '#161616';
      rctx.fillRect(sx, sy, sw - 32, sh);
      bctx.fillStyle = '#383838';
      bctx.fillRect(sx, sy, sw - 32, sh);
      if (Math.random() < 0.65) {
        ectx.fillStyle = '#ffd59a';
        ectx.fillRect(sx + 4, sy + 4, sw - 40, sh - 8);
      }
    }

    const mat = new THREE.MeshStandardMaterial({
      map: this._toTex(c, 1, 1, true),
      roughnessMap: this._toTex(rc, 1, 1, false),
      bumpMap: this._toTex(bc, 1, 1, false),
      bumpScale: 0.14,
      emissiveMap: this._toTex(ec, 1, 1, true),
      emissive: new THREE.Color('#fff2dc'),
      emissiveIntensity: 0.4,
      roughness: style === 'glass' ? 0.35 : 0.88,
      metalness: style === 'glass' ? 0.65 : 0.05,
      envMapIntensity: style === 'glass' ? 1.55 : 0.75,
    });
    mat.userData.isBuildingWindowMat = true;
    this.cache.set(key, mat);
    return mat;
  }

  createBuildingMaterialSet(w, h, d, opts = {}) {
    const style = opts.style || 'czech';
    const baseColor = opts.baseColor || '#d8c2a6';
    const accentColor = opts.accentColor || '#7d6e60';
    const floors = Math.max(2, Math.min(12, Math.round(h / 3.8)));
    const colsX = Math.max(2, Math.min(10, Math.round(w / 4.4)));
    const colsZ = Math.max(2, Math.min(10, Math.round(d / 4.4)));

    const matX = this.createBuildingMaterial({ style, baseColor, accentColor, floors, cols: colsZ });
    const matZ = this.createBuildingMaterial({ style, baseColor, accentColor, floors, cols: colsX });
    const roofTop = this.createConcreteMaterial(Math.max(1, Math.round(w / 10)), Math.max(1, Math.round(d / 10)));
    return [matX, matX, roofTop, roofTop, matZ, matZ];
  }

  /** Rich scalloped Czech terracotta roof tile material with bump map */
  createRoofMaterial(color = '#94402a') {
    const key = `roof3_${color}`;
    if (this.cache.has(key)) return this.cache.get(key);
    const [c, ctx] = this._makeCanvas(256, 256);
    const [bc, bctx] = this._makeCanvas(256, 256);
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, 256, 256);
    bctx.fillStyle = '#909090';
    bctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 24) {
      ctx.fillStyle = 'rgba(0,0,0,0.28)';
      ctx.fillRect(0, y, 256, 4);
      bctx.fillStyle = '#303030';
      bctx.fillRect(0, y, 256, 4);
      for (let x = 0; x < 256; x += 28) {
        const shift = ((y / 24) % 2) * 14;
        ctx.fillStyle = Math.random() > 0.45 ? 'rgba(255,215,180,0.08)' : 'rgba(0,0,0,0.1)';
        ctx.fillRect(x + shift, y + 4, 24, 18);
        bctx.fillStyle = '#dadada';
        bctx.fillRect(x + shift + 2, y + 4, 20, 18);
      }
    }
    // Note: ExtrudeGeometry uses world-unit UVs, so keep repeat low (~0.18) or normalize UVs on mesh!
    const mat = new THREE.MeshStandardMaterial({
      map: this._toTex(c, 1, 1, true),
      bumpMap: this._toTex(bc, 1, 1, false),
      bumpScale: 0.08,
      roughness: 0.86,
      metalness: 0.03,
    });
    this.cache.set(key, mat);
    return mat;
  }

  /** Tasteful Czech architectural signage (crisp illuminated sign, not gaudy rainbow box!) */
  createNeonSignTexture(title, subtitle = '', primaryColor = '#ffe4a8', secondaryColor = '#ff9e44') {
    const [c, ctx] = this._makeCanvas(640, 180);
    ctx.fillStyle = '#14171d';
    ctx.fillRect(0, 0, 640, 180);
    ctx.strokeStyle = secondaryColor;
    ctx.lineWidth = 4;
    ctx.strokeRect(10, 10, 620, 160);

    ctx.font = '900 54px "Barlow Condensed", "Inter", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = primaryColor;
    ctx.fillText(title, 320, subtitle ? 72 : 94);

    if (subtitle) {
      ctx.font = '700 22px "Space Grotesk", "Inter", system-ui, sans-serif';
      ctx.fillStyle = secondaryColor;
      ctx.fillText(subtitle, 320, 130);
    }

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }

  createConcreteMaterial(repeatX = 4, repeatY = 2) {
    const key = `concrete3_${repeatX}_${repeatY}`;
    if (this.cache.has(key)) return this.cache.get(key);
    const [c, ctx] = this._makeCanvas(256, 256);
    const [bc, bctx] = this._makeCanvas(256, 256);
    ctx.fillStyle = '#808285';
    ctx.fillRect(0, 0, 256, 256);
    bctx.fillStyle = '#909090';
    bctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 4800; i++) {
      const v = 104 + Math.floor(Math.random() * 44);
      ctx.fillStyle = `rgb(${v},${v + 1},${v + 2})`;
      ctx.fillRect(Math.random() * 256, Math.random() * 256, 3, 2);
      const bv = 90 + Math.floor(Math.random() * 80);
      bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
      bctx.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
    }
    ctx.fillStyle = 'rgba(0,0,0,0.16)';
    ctx.fillRect(0, 126, 256, 3);
    ctx.fillRect(126, 0, 3, 256);
    const mat = new THREE.MeshStandardMaterial({
      map: this._toTex(c, repeatX, repeatY, true),
      bumpMap: this._toTex(bc, repeatX, repeatY, false),
      bumpScale: 0.05,
      roughness: 0.88,
      metalness: 0.04,
    });
    this.cache.set(key, mat);
    return mat;
  }

  createShadowBlobMaterial(opacity = 0.45) {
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
