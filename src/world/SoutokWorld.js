import * as THREE from 'three';
import {
  WORLD_BOUNDS,
  RIVERS,
  BRIDGES,
  ROADS,
  LANDMARKS,
  STUNT_RAMPS,
  isInWater,
} from './WorldConfig.js';
import { createWaterMaterial } from './WaterShader.js';

/**
 * SoutokWorld — Builds the complete, dense 3D open world of Prague Confluence:
 * Radotín, Nádraží, Náměstí Osvoboditelů, Lakovna, Zbraně u Alberta, Sídliště,
 * Biotop Radotín, Les Klapice & Starý Lom, Marina Soutok, Zbraslav Castle & Boulevard,
 * Vltava & Berounka animated shader rivers, 3 bridges with smooth ramps, streetlamps,
 * glowing neon signs, trees/foliage, stunt ramps, and fast AABB collision registry.
 */
export class SoutokWorld {
  constructor(scene, textures, atmosphere) {
    this.scene = scene;
    this.textures = textures;
    this.atmosphere = atmosphere;

    this.colliders = []; // { minX, maxX, minZ, maxZ, maxY, label }
    this.waterMats = [];
    this.animatedProps = []; // fountain jets, spinning neon holo icons, moored boats
    this.trees = [];

    this._buildTerrain();
    this._buildWater();
    this._buildRoadsAndBridges();
    this._buildLandmarks();
    this._buildCityBlocks();
    this._buildForestAndFoliage();
    this._buildStreetLamps();
    this._buildStuntRamps();
    this._buildWorldPerimeter();
  }

  addCollider(x, z, w, d, h = 20, label = '') {
    this.colliders.push({
      minX: x - w * 0.5,
      maxX: x + w * 0.5,
      minZ: z - d * 0.5,
      maxZ: z + d * 0.5,
      maxY: h,
      label,
    });
  }

  /** Fast circle vs AABB collision resolution in XZ plane */
  resolveCircleCollision(pos, radius) {
    let hit = false;
    let nx = 0;
    let nz = 0;
    for (let i = 0; i < this.colliders.length; i++) {
      const c = this.colliders[i];
      if (pos.y > c.maxY) continue;
      const closestX = Math.max(c.minX, Math.min(pos.x, c.maxX));
      const closestZ = Math.max(c.minZ, Math.min(pos.z, c.maxZ));
      const dx = pos.x - closestX;
      const dz = pos.z - closestZ;
      const distSq = dx * dx + dz * dz;
      if (distSq < radius * radius) {
        const dist = Math.sqrt(distSq) || 0.0001;
        const push = radius - dist;
        const px = dx / dist;
        const pz = dz / dist;
        pos.x += px * push;
        pos.z += pz * push;
        nx += px;
        nz += pz;
        hit = true;
      }
    }
    // World bounds clamp
    const lim = WORLD_BOUNDS - 8;
    if (pos.x < -lim) { pos.x = -lim; hit = true; nx = 1; }
    if (pos.x > lim) { pos.x = lim; hit = true; nx = -1; }
    if (pos.z < -lim) { pos.z = -lim; hit = true; nz = 1; }
    if (pos.z > lim) { pos.z = lim; hit = true; nz = -1; }
    return { hit, nx, nz };
  }

  _buildTerrain() {
    // Subdivided ground plane carved cleanly along Vltava & Berounka riverbanks + Klapice hill
    const size = 900;
    const segs = 140;
    const geo = new THREE.PlaneGeometry(size, size, segs, segs);
    geo.rotateX(-Math.PI / 2);

    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      let y = 0;

      // Carve Vltava river channel
      const dv = Math.abs(x - 95);
      if (dv < 36) {
        const t = Math.max(0, 1 - dv / 36);
        y = Math.min(y, -3.4 * (t * t));
      }

      // Carve Berounka river channel (west of Vltava)
      if (x < 100) {
        const db = Math.abs(z - 95);
        if (db < 30) {
          const t = Math.max(0, 1 - db / 30);
          y = Math.min(y, -3.2 * (t * t));
        }
      }

      // Carve Biotop Radotín basin
      const bx = (x - RIVERS.biotop.x) / (RIVERS.biotop.radiusX + 4);
      const bz = (z - RIVERS.biotop.z) / (RIVERS.biotop.radiusZ + 4);
      const bd = Math.sqrt(bx * bx + bz * bz);
      if (bd < 1.0) {
        y = Math.min(y, -2.5 * (1 - bd * bd));
      }

      // Gentle Klapice forested hill in far SW
      if (x < -160 && z > 155 && y >= 0) {
        const dx = Math.min(1, (-160 - x) / 140);
        const dz = Math.min(1, (z - 155) / 140);
        y += Math.sin(dx * Math.PI * 0.5) * Math.sin(dz * Math.PI * 0.5) * 4.5;
      }

      pos.setY(i, y);
    }
    geo.computeVertexNormals();

    const terrainMat = this.textures.createTerrainMaterial(54, 54);
    const terrain = new THREE.Mesh(geo, terrainMat);
    terrain.receiveShadow = true;
    this.scene.add(terrain);

    // Concrete stone river embankment walls along Vltava & Berounka (iconic Prague nábřeží!)
    const wallMat = this.textures.createConcreteMaterial(16, 1);
    const makeBank = (x, z, w, d) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, 2.2, d), wallMat);
      m.position.set(x, -0.85, z);
      m.receiveShadow = true;
      this.scene.add(m);
    };
    makeBank(61.5, -165, 3, 460); // West Vltava north of Berounka
    makeBank(61.5, 265, 3, 285);  // West Vltava south of Berounka
    makeBank(128.5, 0, 3, 820);   // East Vltava (Zbraslav embankment)
    makeBank(-160, 67.5, 445, 3); // North Berounka bank
    makeBank(-160, 122.5, 445, 3);// South Berounka bank

    // Urban concrete district pads (Radotín & Zbraslav sidewalks)
    const sidewalkMat = new THREE.MeshStandardMaterial({ color: 0x5c606b, roughness: 0.88, metalness: 0.04 });
    const addPad = (x, z, w, d, y = 0.04) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.08, d), sidewalkMat);
      m.position.set(x, y, z);
      m.receiveShadow = true;
      this.scene.add(m);
    };
    addPad(-135, -110, 355, 315); // Radotín urban pad
    addPad(235, 10, 185, 560);    // Zbraslav urban pad
  }

  _buildWater() {
    // Main Vltava + Berounka unified river water plane
    const riverMat = createWaterMaterial({ isBiotop: false });
    this.waterMats.push(riverMat);
    this.atmosphere.registerWaterMaterial(riverMat);

    const vltavaGeo = new THREE.PlaneGeometry(76, 900, 24, 96);
    vltavaGeo.rotateX(-Math.PI / 2);
    const vltava = new THREE.Mesh(vltavaGeo, riverMat);
    vltava.position.set(95, RIVERS.waterY, 0);
    this.scene.add(vltava);

    const berounkaGeo = new THREE.PlaneGeometry(520, 64, 64, 18);
    berounkaGeo.rotateX(-Math.PI / 2);
    const berounka = new THREE.Mesh(berounkaGeo, riverMat);
    berounka.position.set(-165, RIVERS.waterY + 0.02, 95);
    this.scene.add(berounka);

    // Turquoise Biotop Radotín Lagoon!
    const biotopMat = createWaterMaterial({ isBiotop: true });
    this.waterMats.push(biotopMat);
    this.atmosphere.registerWaterMaterial(biotopMat);
    const bGeo = new THREE.CircleGeometry(1, 40);
    bGeo.rotateX(-Math.PI / 2);
    const biotopMesh = new THREE.Mesh(bGeo, biotopMat);
    biotopMesh.scale.set(RIVERS.biotop.radiusX, 1, RIVERS.biotop.radiusZ);
    biotopMesh.position.set(RIVERS.biotop.x, RIVERS.waterY + 0.25, RIVERS.biotop.z);
    this.scene.add(biotopMesh);
  }

  _buildRoadsAndBridges() {
    for (const r of ROADS) {
      const dx = r.x2 - r.x1;
      const dz = r.z2 - r.z1;
      const len = Math.hypot(dx, dz);
      const isHoriz = Math.abs(dx) > Math.abs(dz);
      const repY = Math.max(1, Math.round(len / 18));
      const mat = this.textures.createRoadMaterial({
        laneType: r.type,
        repeatX: 1,
        repeatY: repY,
      });
      const geo = new THREE.PlaneGeometry(r.width, len);
      geo.rotateX(-Math.PI / 2);
      if (isHoriz) geo.rotateY(Math.PI / 2);

      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set((r.x1 + r.x2) * 0.5, 0.11, (r.z1 + r.z2) * 0.5);
      mesh.receiveShadow = true;
      this.scene.add(mesh);
    }

    // Build 3 dramatic bridges with smooth curved approach ramps, concrete piers, and glowing rails!
    const concreteMat = this.textures.createConcreteMaterial(6, 2);
    const railNeonMat = new THREE.MeshStandardMaterial({
      color: 0xffb347,
      emissive: 0xff8c2b,
      emissiveIntensity: 1.8,
      roughness: 0.3,
    });
    const archMat = new THREE.MeshStandardMaterial({
      color: 0xdce4f0,
      metalness: 0.65,
      roughness: 0.28,
    });

    for (const b of BRIDGES) {
      const spanLen = b.axis === 'x' ? b.xMax - b.xMin : b.zMax - b.zMin;
      const totalLen = spanLen + b.rampLen * 2;
      const segs = 36;
      const roadMat = this.textures.createRoadMaterial({
        laneType: 'double',
        repeatX: 1,
        repeatY: Math.round(totalLen / 16),
      });

      // Smooth elevated bridge deck ribbon matching getSurfaceHeight()
      const deckGeo = new THREE.PlaneGeometry(b.width, totalLen, 2, segs);
      deckGeo.rotateX(-Math.PI / 2);
      if (b.axis === 'x') deckGeo.rotateY(Math.PI / 2);
      const pAttr = deckGeo.attributes.position;
      const center = b.axis === 'x' ? (b.xMin + b.xMax) * 0.5 : (b.zMin + b.zMax) * 0.5;
      const minV = b.axis === 'x' ? b.xMin : b.zMin;
      const maxV = b.axis === 'x' ? b.xMax : b.zMax;

      for (let i = 0; i < pAttr.count; i++) {
        const coord = (b.axis === 'x' ? pAttr.getX(i) : pAttr.getZ(i)) + center;
        let y = b.deckY;
        if (coord < minV) {
          const t = Math.max(0, (coord - (minV - b.rampLen)) / b.rampLen);
          y = b.deckY * (t * t * (3 - 2 * t));
        } else if (coord > maxV) {
          const t = Math.max(0, (maxV + b.rampLen - coord) / b.rampLen);
          y = b.deckY * (t * t * (3 - 2 * t));
        }
        pAttr.setY(i, y + 0.13);
      }
      deckGeo.computeVertexNormals();
      const deckMesh = new THREE.Mesh(deckGeo, roadMat);
      deckMesh.position.set(b.axis === 'x' ? center : b.xCenter, 0, b.axis === 'x' ? b.zCenter : center);
      deckMesh.receiveShadow = true;
      this.scene.add(deckMesh);

      // Underside concrete slab + support piers in water
      const slabGeo =
        b.axis === 'x'
          ? new THREE.BoxGeometry(spanLen, 1.1, b.width + 1.4)
          : new THREE.BoxGeometry(b.width + 1.4, 1.1, spanLen);
      const slab = new THREE.Mesh(slabGeo, concreteMat);
      slab.position.set(
        b.axis === 'x' ? center : b.xCenter,
        b.deckY - 0.5,
        b.axis === 'x' ? b.zCenter : center
      );
      slab.castShadow = true;
      slab.receiveShadow = true;
      this.scene.add(slab);

      // Guard rails + glowing LED edge strip
      for (const side of [-1, 1]) {
        const railGeo =
          b.axis === 'x'
            ? new THREE.BoxGeometry(spanLen, 1.0, 0.45)
            : new THREE.BoxGeometry(0.45, 1.0, spanLen);
        const rail = new THREE.Mesh(railGeo, concreteMat);
        rail.position.set(
          b.axis === 'x' ? center : b.xCenter + side * (b.width * 0.5 + 0.3),
          b.deckY + 0.5,
          b.axis === 'x' ? b.zCenter + side * (b.width * 0.5 + 0.3) : center
        );
        this.scene.add(rail);

        const stripGeo =
          b.axis === 'x'
            ? new THREE.BoxGeometry(spanLen, 0.14, 0.18)
            : new THREE.BoxGeometry(0.18, 0.14, spanLen);
        const strip = new THREE.Mesh(stripGeo, railNeonMat);
        strip.position.copy(rail.position);
        strip.position.y += 0.52;
        this.scene.add(strip);
      }

      // Bridge concrete piers going down into riverbed
      for (const frac of [-0.32, 0, 0.32]) {
        const pier = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.8, b.deckY + 4, 10), concreteMat);
        pier.position.set(
          b.axis === 'x' ? center + frac * spanLen : b.xCenter,
          (b.deckY - 4) * 0.5,
          b.axis === 'x' ? b.zCenter : center + frac * spanLen
        );
        pier.castShadow = true;
        this.scene.add(pier);
      }

      // Signature glowing suspension arch on Lahovický most!
      if (b.id === 'lahovicky') {
        for (const side of [-1, 1]) {
          const archGeo = new THREE.TorusGeometry(36, 0.65, 8, 28, Math.PI);
          const arch = new THREE.Mesh(archGeo, archMat);
          arch.position.set(center, b.deckY + 0.2, b.zCenter + side * (b.width * 0.52));
          arch.scale.set(1.25, 0.52, 1);
          arch.castShadow = true;
          this.scene.add(arch);
        }
      }
    }
  }

  _addNeonSign(text, subtitle, x, y, z, rotY, primary = '#ff4fd8', secondary = '#38f6ff', w = 10, h = 3.1) {
    const tex = this.textures.createNeonSignTexture(text, subtitle, primary, secondary);
    const mat = new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide });
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    sign.position.set(x, y, z);
    sign.rotation.y = rotY;
    this.scene.add(sign);
    return sign;
  }

  _buildBuilding(x, z, w, h, d, opts = {}) {
    const style = opts.style || 'czech';
    const mat = this.textures.createBuildingMaterial({
      style,
      baseColor: opts.baseColor || '#d9bfa3',
      accentColor: opts.accentColor || '#8d7b6b',
      floors: Math.max(2, Math.round(h / 3.8)),
      cols: Math.max(2, Math.round(Math.max(w, d) / 4.2)),
    });
    this.atmosphere.registerBuildingMaterial(mat);

    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, h * 0.5, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    this.scene.add(mesh);

    // Roof (terracotta pitched roof for Czech historic buildings, parapet + AC units for modern/panelák)
    if (style === 'czech' && !opts.flatRoof) {
      const roofMat = this.textures.createRoofMaterial(opts.roofColor || '#9e452e');
      const roof = new THREE.Mesh(new THREE.ConeGeometry(Math.hypot(w, d) * 0.52, 3.8, 4), roofMat);
      roof.position.set(x, h + 1.9, z);
      roof.rotation.y = Math.PI / 4;
      roof.castShadow = true;
      this.scene.add(roof);
    } else {
      const cap = new THREE.Mesh(
        new THREE.BoxGeometry(w + 0.5, 0.7, d + 0.5),
        new THREE.MeshStandardMaterial({ color: 0x2c303a, roughness: 0.7, metalness: 0.25 })
      );
      cap.position.set(x, h + 0.35, z);
      this.scene.add(cap);

      // Subtle glowing rooftop neon edge trim on tall modern buildings
      if (h >= 18 && opts.neonTrim) {
        const trim = new THREE.Mesh(
          new THREE.BoxGeometry(w + 0.7, 0.24, d + 0.7),
          new THREE.MeshBasicMaterial({ color: opts.neonTrim })
        );
        trim.position.set(x, h + 0.72, z);
        this.scene.add(trim);
      }
    }

    this.addCollider(x, z, w, d, h + 4, opts.label || 'building');
    return mesh;
  }

  _buildLandmarks() {
    // 1. NÁDRAŽÍ PRAHA-RADOTÍN (Central Station Hub)
    const cobble = this.textures.createCobbleMaterial(10, 10);
    const stationPlaza = new THREE.Mesh(new THREE.PlaneGeometry(54, 44), cobble);
    stationPlaza.rotation.x = -Math.PI / 2;
    stationPlaza.position.set(-158, 0.13, -135);
    stationPlaza.receiveShadow = true;
    this.scene.add(stationPlaza);

    this._buildBuilding(-176, -135, 22, 11, 36, {
      style: 'czech',
      baseColor: '#e0c69d',
      accentColor: '#7a6957',
      roofColor: '#8d3b28',
      label: 'Nádraží Radotín',
    });
    // Glowing station canopy & neon sign
    const canopy = new THREE.Mesh(
      new THREE.BoxGeometry(8, 0.45, 28),
      new THREE.MeshStandardMaterial({ color: 0x1c2536, metalness: 0.7, roughness: 0.25 })
    );
    canopy.position.set(-161, 5.2, -135);
    this.scene.add(canopy);
    this._addNeonSign('NÁDRAŽÍ RADOTÍN', 'PRAHA 16 • SOUTOK HUB', -156.9, 6.9, -135, Math.PI / 2, '#38f6ff', '#ff4fd8', 13, 3.6);

    // 2. NÁMĚSTÍ OSVOBODITELŮ (Historic Cobblestone Square + Animated Glowing Fountain)
    const sq = new THREE.Mesh(new THREE.PlaneGeometry(46, 42), this.textures.createCobbleMaterial(10, 10));
    sq.rotation.x = -Math.PI / 2;
    sq.position.set(-55, 0.14, -32);
    sq.receiveShadow = true;
    this.scene.add(sq);

    const fountainBase = new THREE.Mesh(
      new THREE.CylinderGeometry(5.2, 5.8, 1.1, 20),
      this.textures.createConcreteMaterial(3, 1)
    );
    fountainBase.position.set(-55, 0.55, -32);
    this.scene.add(fountainBase);
    this.addCollider(-55, -32, 10, 10, 3, 'Kašna');

    const fountainWater = new THREE.Mesh(
      new THREE.CylinderGeometry(4.6, 4.6, 0.3, 20),
      new THREE.MeshBasicMaterial({ color: 0x35e6ff })
    );
    fountainWater.position.set(-55, 1.05, -32);
    this.scene.add(fountainWater);

    const jet = new THREE.Mesh(
      new THREE.ConeGeometry(0.9, 4.2, 10),
      new THREE.MeshBasicMaterial({ color: 0x9ef6ff, transparent: true, opacity: 0.72 })
    );
    jet.position.set(-55, 3.1, -32);
    this.scene.add(jet);
    this.animatedProps.push((t) => {
      jet.scale.y = 0.88 + Math.sin(t * 5.2) * 0.16;
      jet.rotation.y = t * 1.4;
    });

    // 3. LAKOVNA RADOTÍN (Drive-in Pay'n'Spray Garage — Clears Wanted Stars!)
    const garX = -182;
    const garZ = -35;
    const garMat = new THREE.MeshStandardMaterial({ color: 0x2a2f3d, roughness: 0.55, metalness: 0.4 });
    // Left, right, back walls & roof so player can drive right inside!
    const roof = new THREE.Mesh(new THREE.BoxGeometry(16, 0.9, 18), garMat);
    roof.position.set(garX, 6.2, garZ);
    this.scene.add(roof);
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(1.2, 6.2, 18), garMat);
    backWall.position.set(garX - 7.5, 3.1, garZ);
    this.scene.add(backWall);
    this.addCollider(garX - 7.5, garZ, 1.6, 18, 7, 'Lakovna');
    for (const s of [-1, 1]) {
      const sideWall = new THREE.Mesh(new THREE.BoxGeometry(16, 6.2, 1.2), garMat);
      sideWall.position.set(garX, 3.1, garZ + s * 8.5);
      this.scene.add(sideWall);
      this.addCollider(garX, garZ + s * 8.5, 16, 1.6, 7, 'Lakovna');
    }
    this._addNeonSign('LAKOVNA', 'PAY & SPRAY • SMAŽE ★', garX + 8.1, 7.6, garZ, Math.PI / 2, '#ff4fd8', '#38f6ff', 12, 3.3);
    // Glowing floor pad inside garage
    const sprayPad = new THREE.Mesh(
      new THREE.RingGeometry(2.6, 3.4, 28),
      new THREE.MeshBasicMaterial({ color: 0xff4fd8, side: THREE.DoubleSide })
    );
    sprayPad.rotation.x = -Math.PI / 2;
    sprayPad.position.set(garX + 1.5, 0.18, garZ);
    this.scene.add(sprayPad);
    this.animatedProps.push((t) => {
      sprayPad.scale.setScalar(0.92 + Math.sin(t * 3.5) * 0.08);
    });

    // 4. ZBRANĚ U ALBERTA (Ammu-Nation Weapon Shop)
    this._buildBuilding(-55, -230, 24, 9.5, 16, {
      style: 'glass',
      baseColor: '#262d3c',
      accentColor: '#1b1f29',
      flatRoof: true,
      neonTrim: 0xff4d6d,
      label: 'Zbraně u Alberta',
    });
    this._addNeonSign('ZBRANĚ U ALBERTA', 'CZ-75 • SCORPION EVO • BROKOVNICE', -55, 8.2, -221.7, 0, '#ff4d6d', '#ffe066', 13, 3.4);
    const shopPad = new THREE.Mesh(
      new THREE.RingGeometry(1.8, 2.5, 24),
      new THREE.MeshBasicMaterial({ color: 0xff4d6d, side: THREE.DoubleSide })
    );
    shopPad.rotation.x = -Math.PI / 2;
    shopPad.position.set(-55, 0.18, -215);
    this.scene.add(shopPad);

    // 5. BIOTOP RADOTÍN (Turquoise Swimming Lagoon + Wooden Deck + Beach Parasols)
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x8d6241, roughness: 0.8 });
    const deck = new THREE.Mesh(new THREE.BoxGeometry(28, 0.4, 9), woodMat);
    deck.position.set(-55, 0.16, 174);
    deck.receiveShadow = true;
    this.scene.add(deck);
    this._addNeonSign('BIOTOP RADOTÍN', 'BEACH CLUB & LAGOON', -55, 4.4, 169.5, 0, '#2bf0d0', '#ffae42', 10, 2.8);

    // Colorful beach umbrellas
    const umbColors = [0xff4fd8, 0x35e6ff, 0xffb347, 0x62f58d];
    for (let i = 0; i < 6; i++) {
      const ux = -72 + i * 7;
      const uz = 175 + (i % 2) * 2;
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 3, 6), new THREE.MeshStandardMaterial({ color: 0xe6e6e6 }));
      pole.position.set(ux, 1.5, uz);
      this.scene.add(pole);
      const top = new THREE.Mesh(
        new THREE.ConeGeometry(2.1, 0.9, 8),
        new THREE.MeshStandardMaterial({ color: umbColors[i % umbColors.length], roughness: 0.6 })
      );
      top.position.set(ux, 3.1, uz);
      top.castShadow = true;
      this.scene.add(top);
    }

    // 6. MARINA SOUTOK (Renda's Waterfront Piers & Moored Boats on Vltava!)
    const pierMain = new THREE.Mesh(new THREE.BoxGeometry(22, 0.5, 7), woodMat);
    pierMain.position.set(136, 0.2, 60);
    this.scene.add(pierMain);
    this._addNeonSign('MARINA SOUTOK', 'RENDŮV PŘÍSTAV • VLTAVA', 148, 5.8, 53, -Math.PI / 2, '#ff70c8', '#38f6ff', 10, 2.8);

    // Stylish moored speedboats bobbing gently on Vltava!
    const boatColors = [0xf4f7fb, 0xff3b6b, 0x26c6da];
    for (let i = 0; i < 3; i++) {
      const boat = new THREE.Group();
      const hull = new THREE.Mesh(
        new THREE.BoxGeometry(2.6, 0.9, 6.8),
        new THREE.MeshStandardMaterial({ color: boatColors[i], roughness: 0.25, metalness: 0.35 })
      );
      const cabin = new THREE.Mesh(
        new THREE.BoxGeometry(2.0, 0.85, 2.6),
        new THREE.MeshStandardMaterial({ color: 0x172030, roughness: 0.15, metalness: 0.8 })
      );
      cabin.position.set(0, 0.75, -0.4);
      boat.add(hull, cabin);
      boat.position.set(121, RIVERS.waterY + 0.25, 48 + i * 14);
      this.scene.add(boat);
      const phase = i * 1.9;
      this.animatedProps.push((t) => {
        boat.position.y = RIVERS.waterY + 0.28 + Math.sin(t * 2.1 + phase) * 0.14;
        boat.rotation.z = Math.sin(t * 1.6 + phase) * 0.045;
      });
    }

    // 7. ZÁMEK ZBRASLAV (Historic Baroque Chateau Complex)
    this._buildBuilding(235, 132, 42, 14, 24, {
      style: 'czech',
      baseColor: '#f2dfb8',
      accentColor: '#c9a66b',
      roofColor: '#993d29',
      label: 'Zámek Zbraslav',
    });
    // Baroque clock tower + golden spire
    const tower = new THREE.Mesh(
      new THREE.BoxGeometry(8, 26, 8),
      this.textures.createBuildingMaterial({ style: 'czech', baseColor: '#f5e4c2', accentColor: '#c9a66b', floors: 6, cols: 2 })
    );
    tower.position.set(235, 13, 132);
    tower.castShadow = true;
    this.scene.add(tower);
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(4.2, 16, 12),
      new THREE.MeshStandardMaterial({ color: 0x2d6e5e, metalness: 0.55, roughness: 0.32 })
    );
    dome.position.set(235, 26.5, 132);
    this.scene.add(dome);
    this._addNeonSign('ZBRASLAV', 'ZÁMEK & NÁMĚSTÍ', 235, 11, 144.4, 0, '#ffd166', '#ff6ec7', 10, 2.8);
  }

  _buildCityBlocks() {
    // Curated architectural blocks positioned cleanly away from roads, rivers & landmarks
    const czechPalette = ['#e0c4a0', '#d6a48e', '#c9d6d0', '#e3d0a8', '#cfa8b8', '#d9c6b0'];
    const panelPalette = ['#b8c0cc', '#cad2c5', '#d6ccc2', '#a8b5c8', '#cfc2b8'];
    const neonColors = [0xff4fd8, 0x35e6ff, 0xffae42, 0x9b5cff];

    const blocks = [
      // Sídliště Radotín (High-rise modernized Czech paneláky!)
      { x: -285, z: -225, w: 32, h: 28, d: 18, style: 'panel', neon: 0 },
      { x: -285, z: -135, w: 32, h: 32, d: 22, style: 'panel', neon: 1 },
      { x: -285, z: -30, w: 34, h: 26, d: 20, style: 'panel', neon: 2 },
      { x: -185, z: -235, w: 28, h: 24, d: 18, style: 'panel', neon: 3 },

      // Radotín Town Center (Czech colorful townhouses & modern offices)
      { x: -185, z: -18, w: 22, h: 12, d: 16, style: 'czech' },
      { x: -185, z: -110, w: 20, h: 14, d: 16, style: 'czech' },
      { x: -55, z: -130, w: 26, h: 15, d: 20, style: 'czech' },
      { x: -15, z: -130, w: 22, h: 19, d: 18, style: 'glass', neon: 1 },
      { x: -90, z: -30, w: 18, h: 13, d: 18, style: 'czech' },
      { x: -18, z: -30, w: 18, h: 16, d: 18, style: 'czech' },
      { x: -88, z: -125, w: 18, h: 14, d: 18, style: 'czech' },
      { x: -16, z: -230, w: 22, h: 18, d: 20, style: 'glass', neon: 0 },
      { x: 40, z: -135, w: 18, h: 22, d: 24, style: 'glass', neon: 2 },
      { x: 40, z: -20, w: 18, h: 15, d: 22, style: 'czech' },

      // Zbraslav Riverside Vice Towers & Modern Glass Skyline!
      { x: 225, z: -220, w: 26, h: 36, d: 22, style: 'glass', neon: 0 },
      { x: 225, z: -145, w: 28, h: 42, d: 24, style: 'glass', neon: 1 },
      { x: 225, z: -25, w: 24, h: 30, d: 22, style: 'glass', neon: 2 },
      { x: 225, z: 22, w: 22, h: 20, d: 18, style: 'czech' },
      { x: 225, z: 245, w: 28, h: 16, d: 20, style: 'czech' },
      { x: 325, z: -155, w: 24, h: 26, d: 24, style: 'panel', neon: 3 },
      { x: 325, z: -35, w: 24, h: 22, d: 22, style: 'czech' },
      { x: 325, z: 120, w: 24, h: 18, d: 22, style: 'czech' },
      { x: 325, z: 235, w: 26, h: 15, d: 20, style: 'czech' },
    ];

    blocks.forEach((b, i) => {
      const baseColor =
        b.style === 'glass'
          ? '#203247'
          : b.style === 'panel'
          ? panelPalette[i % panelPalette.length]
          : czechPalette[i % czechPalette.length];
      this._buildBuilding(b.x, b.z, b.w, b.h, b.d, {
        style: b.style,
        baseColor,
        accentColor: b.style === 'glass' ? '#141e2b' : '#7b6c5e',
        flatRoof: b.style !== 'czech',
        neonTrim: b.neon !== undefined ? neonColors[b.neon] : null,
      });
    });

    // Iconic Vice-Prague Rooftop Billboard on Zbraslav Tower
    this._addNeonSign('SOUTOK VI', 'PRAHA • RADOTÍN • ZBRASLAV', 210.8, 34, -145, -Math.PI / 2, '#ff4fd8', '#38f6ff', 18, 5.2);
  }

  _buildForestAndFoliage() {
    // Instanced trees for awesome FPS + dense lush Prague/Leonida atmosphere!
    const trunkGeo = new THREE.CylinderGeometry(0.28, 0.42, 3.8, 6);
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x563f2c, roughness: 0.9 });
    const crownGeo = new THREE.ConeGeometry(2.6, 6.2, 7);
    const crownMat = new THREE.MeshStandardMaterial({ color: 0x2a5730, roughness: 0.85 });

    const treeCoords = [];
    // Dense Les Klapice forest in SW!
    for (let i = 0; i < 85; i++) {
      const tx = -330 + Math.random() * 195;
      const tz = 140 + Math.random() * 185;
      // Keep clear of main Klapice roads
      if (Math.abs(tx + 240) < 12 || Math.abs(tz - 195) < 14) continue;
      treeCoords.push([tx, tz, 0.85 + Math.random() * 0.65]);
    }
    // Riverside trees along Vltava & Berounka promenades & Zbraslav park
    for (let i = 0; i < 55; i++) {
      const side = i % 3;
      let tx, tz;
      if (side === 0) {
        tx = 48 + Math.random() * 8;
        tz = -280 + Math.random() * 320;
      } else if (side === 1) {
        tx = 138 + Math.random() * 18;
        tz = -270 + Math.random() * 540;
      } else {
        tx = -290 + Math.random() * 320;
        tz = 132 + Math.random() * 14;
      }
      if (isInWater(tx, tz)) continue;
      if (Math.abs(tz + 80) < 22 || Math.abs(tz - 195) < 22 || Math.abs(tx + 120) < 18) continue;
      if (Math.abs(tx - 148) < 18 && Math.abs(tz - 60) < 20) continue;
      treeCoords.push([tx, tz, 0.75 + Math.random() * 0.45]);
    }

    const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, treeCoords.length);
    const crowns = new THREE.InstancedMesh(crownGeo, crownMat, treeCoords.length);
    trunks.castShadow = true;
    crowns.castShadow = true;
    const dummy = new THREE.Object3D();

    treeCoords.forEach(([x, z, s], idx) => {
      let y = 0;
      if (x < -160 && z > 155) {
        const dx = Math.min(1, (-160 - x) / 140);
        const dz = Math.min(1, (z - 155) / 140);
        y = Math.sin(dx * Math.PI * 0.5) * Math.sin(dz * Math.PI * 0.5) * 4.5;
      }
      dummy.position.set(x, y + 1.9 * s, z);
      dummy.scale.set(s, s, s);
      dummy.rotation.y = Math.random() * Math.PI * 2;
      dummy.updateMatrix();
      trunks.setMatrixAt(idx, dummy.matrix);

      dummy.position.set(x, y + 5.6 * s, z);
      dummy.updateMatrix();
      crowns.setMatrixAt(idx, dummy.matrix);

      this.trees.push({ x, z });
    });
    this.scene.add(trunks, crowns);

    // Starý Lom (Quarry rock formations in far SW!)
    const rockMat = new THREE.MeshStandardMaterial({ color: 0x6b6862, roughness: 0.92 });
    const rockGeo = new THREE.DodecahedronGeometry(6, 0);
    for (let i = 0; i < 12; i++) {
      const rx = -305 + (i % 4) * 26 + Math.random() * 10;
      const rz = 268 + Math.floor(i / 4) * 20;
      const r = new THREE.Mesh(rockGeo, rockMat);
      const sc = 0.7 + Math.random() * 1.2;
      r.scale.set(sc * 1.4, sc, sc * 1.2);
      r.position.set(rx, sc * 2.5, rz);
      r.rotation.set(Math.random(), Math.random(), Math.random());
      r.castShadow = true;
      this.scene.add(r);
      this.addCollider(rx, rz, sc * 10, sc * 10, 12, 'Starý Lom');
    }
  }

  _buildStreetLamps() {
    // Sleek glowing streetlamps lining main boulevards & plazas (glow dramatically at Golden Hour & Midnight!)
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x202632, metalness: 0.75, roughness: 0.35 });
    const glowMat = new THREE.MeshStandardMaterial({
      color: 0xffe4b8,
      emissive: 0xffb156,
      emissiveIntensity: 1.8,
    });
    this.atmosphere.registerStreetLamp({ material: glowMat });

    const lampCoords = [
      // Main highway (-80)
      [-260, -70], [-200, -70], [-140, -70], [-80, -70], [-20, -70], [28, -70],
      [158, -70], [210, -70], [270, -70],
      // Radotín North-South (-120)
      [-110, -240], [-110, -180], [-110, -120], [-110, -20], [-110, 35], [-110, 160], [-110, 240],
      // Zbraslav Boulevard (175)
      [164, -220], [164, -150], [164, -10], [164, 50], [164, 120], [164, 240],
      // Náměstí Osvoboditelů
      [-72, -48], [-38, -48], [-72, -16], [-38, -16],
    ];

    const poleGeo = new THREE.CylinderGeometry(0.12, 0.18, 7.2, 6);
    const headGeo = new THREE.BoxGeometry(1.1, 0.24, 0.45);
    const bulbGeo = new THREE.BoxGeometry(0.95, 0.14, 0.36);

    lampCoords.forEach(([x, z], idx) => {
      const g = new THREE.Group();
      const pole = new THREE.Mesh(poleGeo, poleMat);
      pole.position.y = 3.6;
      const head = new THREE.Mesh(headGeo, poleMat);
      head.position.set(0.45, 7.2, 0);
      const bulb = new THREE.Mesh(bulbGeo, glowMat);
      bulb.position.set(0.45, 7.05, 0);
      g.add(pole, head, bulb);
      g.position.set(x, 0, z);
      this.scene.add(g);

      // Select key hero intersections get real warm PointLights for reflections!
      if (idx % 4 === 0) {
        const pl = new THREE.PointLight(0xffb45c, 12, 34, 1.8);
        pl.position.set(x, 6.8, z);
        this.scene.add(pl);
        this.atmosphere.registerStreetLamp(null, pl);
      }
    });
  }

  _buildStuntRamps() {
    const rampMat = new THREE.MeshStandardMaterial({ color: 0x262c38, roughness: 0.6, metalness: 0.35 });
    const edgeMat = new THREE.MeshBasicMaterial({ color: 0x35e6ff });

    for (const r of STUNT_RAMPS) {
      const group = new THREE.Group();
      // Wedge shape built via ExtrudeGeometry
      const shape = new THREE.Shape();
      shape.moveTo(-r.length * 0.5, 0);
      shape.lineTo(r.length * 0.5, 0);
      shape.lineTo(r.length * 0.5, r.height);
      shape.closePath();

      const extrude = new THREE.ExtrudeGeometry(shape, { depth: r.width, bevelEnabled: false });
      extrude.translate(0, 0, -r.width * 0.5);
      extrude.rotateY(-Math.PI / 2);

      const mesh = new THREE.Mesh(extrude, rampMat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      group.add(mesh);

      // Neon launch chevrons on both sides
      for (const s of [-1, 1]) {
        const strip = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, Math.hypot(r.length, r.height)), edgeMat);
        strip.position.set(s * (r.width * 0.48), r.height * 0.5 + 0.15, 0);
        strip.rotation.x = -Math.atan2(r.height, r.length);
        group.add(strip);
      }

      group.position.set(r.x, 0, r.z);
      group.rotation.y = r.rotY;
      this.scene.add(group);
    }
  }

  _buildWorldPerimeter() {
    // Distant Prague hills silhouette ring outside playable boundary for AAA horizon depth!
    const hillMat = new THREE.MeshStandardMaterial({ color: 0x25332d, roughness: 0.96 });
    for (let i = 0; i < 24; i++) {
      const ang = (i / 24) * Math.PI * 2;
      const dist = 540 + (i % 3) * 60;
      const h = 42 + (i % 5) * 22;
      const w = 130 + (i % 4) * 35;
      const m = new THREE.Mesh(new THREE.ConeGeometry(w, h, 7), hillMat);
      m.position.set(Math.cos(ang) * dist, h * 0.35 - 6, Math.sin(ang) * dist);
      this.scene.add(m);
    }
  }

  update(dt, elapsed) {
    for (const mat of this.waterMats) {
      mat.uniforms.uTime.value = elapsed;
    }
    for (const fn of this.animatedProps) {
      fn(elapsed, dt);
    }
  }
}
