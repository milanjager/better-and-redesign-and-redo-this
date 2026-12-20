import * as THREE from 'three';
import {
  WORLD_BOUNDS,
  RIVERS,
  BRIDGES,
  ROADS,
  INTERSECTIONS,
  STUNT_RAMPS,
  isInWater,
} from './WorldConfig.js';
import { createWaterMaterial } from './WaterShader.js';

/**
 * SoutokWorld — Rebuilt, architecturally rich open-world Prague Confluence:
 *  - Per-face aspect-correct Czech baroque, panelák & curtain-wall glass towers
 *  - Fitted pitched gable roofs, dormers, awnings, cafés, benches & bollards
 *  - Elevated Radotín Railway Viaduct with animated Czech commuter EMU train!
 *  - 3 unique iconic bridges with ZERO underwater road clipping & solid guard-rail collision
 *  - Biotop Radotín sandy beach, lifeguard tower, diving board, loungers & reeds
 *  - Marina Soutok boardwalk, café string lights, rotating harbor beacon & cruising riverboat
 *  - Zámek Zbraslav baroque courtyard palace with twin wings, clock tower & copper cupola
 *  - Les Klapice mixed pine + broadleaf forest, quarry cliffs, campfire & hunting tower
 *  - Distant Žižkov-inspired TV tower skyline & rolling hills
 */
export class SoutokWorld {
  constructor(scene, textures, atmosphere) {
    this.scene = scene;
    this.textures = textures;
    this.atmosphere = atmosphere;

    this.colliders = []; // { minX, maxX, minZ, maxZ, minY, maxY, solidForBullets, label }
    this.waterMats = [];
    this.animatedProps = [];
    this.trees = [];

    this._buildTerrain();
    this._buildWater();
    this._buildRoadsAndBridges();
    this._buildRailwayViaduct();
    this._buildLandmarks();
    this._buildCityBlocks();
    this._buildStreetFurniture();
    this._buildForestAndFoliage();
    this._buildStreetLamps();
    this._buildStuntRamps();
    this._buildWorldPerimeter();
  }

  addCollider(x, z, w, d, h = 20, label = '', minY = -2, solidForBullets = true) {
    this.colliders.push({
      minX: x - w * 0.5,
      maxX: x + w * 0.5,
      minZ: z - d * 0.5,
      maxZ: z + d * 0.5,
      minY,
      maxY: h,
      solidForBullets,
      label,
    });
  }

  resolveCircleCollision(pos, radius) {
    let hit = false;
    let nx = 0;
    let nz = 0;
    for (let i = 0; i < this.colliders.length; i++) {
      const c = this.colliders[i];
      if (pos.y > c.maxY || pos.y + 1.5 < c.minY) continue;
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
    const lim = WORLD_BOUNDS - 8;
    if (pos.x < -lim) { pos.x = -lim; hit = true; nx = 1; }
    if (pos.x > lim) { pos.x = lim; hit = true; nx = -1; }
    if (pos.z < -lim) { pos.z = -lim; hit = true; nz = 1; }
    if (pos.z > lim) { pos.z = lim; hit = true; nz = -1; }
    return { hit, nx, nz };
  }

  /** Fast check if a point lies inside or close to any solid collider (used by Police AI whiskers) */
  isBlocked(x, z, margin = 1.8) {
    for (let i = 0; i < this.colliders.length; i++) {
      const c = this.colliders[i];
      if (c.minY > 2.5) continue;
      if (x >= c.minX - margin && x <= c.maxX + margin && z >= c.minZ - margin && z <= c.maxZ + margin) {
        return true;
      }
    }
    return false;
  }

  /** Slab-method raycast against solid world AABBs so bullets properly spark & stop on walls! */
  raycastWorld(origin, dir, maxDist) {
    let bestT = maxDist;
    let hit = false;
    for (let i = 0; i < this.colliders.length; i++) {
      const c = this.colliders[i];
      if (!c.solidForBullets) continue;
      let tmin = 0;
      let tmax = bestT;

      if (Math.abs(dir.x) < 1e-6) {
        if (origin.x < c.minX || origin.x > c.maxX) continue;
      } else {
        const inv = 1 / dir.x;
        let t1 = (c.minX - origin.x) * inv;
        let t2 = (c.maxX - origin.x) * inv;
        if (t1 > t2) [t1, t2] = [t2, t1];
        tmin = Math.max(tmin, t1);
        tmax = Math.min(tmax, t2);
        if (tmin > tmax) continue;
      }

      if (Math.abs(dir.y) < 1e-6) {
        if (origin.y < c.minY || origin.y > c.maxY) continue;
      } else {
        const inv = 1 / dir.y;
        let t1 = (c.minY - origin.y) * inv;
        let t2 = (c.maxY - origin.y) * inv;
        if (t1 > t2) [t1, t2] = [t2, t1];
        tmin = Math.max(tmin, t1);
        tmax = Math.min(tmax, t2);
        if (tmin > tmax) continue;
      }

      if (Math.abs(dir.z) < 1e-6) {
        if (origin.z < c.minZ || origin.z > c.maxZ) continue;
      } else {
        const inv = 1 / dir.z;
        let t1 = (c.minZ - origin.z) * inv;
        let t2 = (c.maxZ - origin.z) * inv;
        if (t1 > t2) [t1, t2] = [t2, t1];
        tmin = Math.max(tmin, t1);
        tmax = Math.min(tmax, t2);
        if (tmin > tmax) continue;
      }

      if (tmin > 0 && tmin < bestT) {
        bestT = tmin;
        hit = true;
      }
    }
    return { hit, t: bestT, point: hit ? origin.clone().addScaledVector(dir, bestT) : null };
  }

  _buildTerrain() {
    const size = 940;
    const segs = 148;
    const geo = new THREE.PlaneGeometry(size, size, segs, segs);
    geo.rotateX(-Math.PI / 2);

    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      let y = 0;

      const dv = Math.abs(x - 95);
      if (dv < 36) {
        const t = Math.max(0, 1 - dv / 36);
        y = Math.min(y, -3.6 * (t * t));
      }

      if (x < 100) {
        const db = Math.abs(z - 95);
        if (db < 30) {
          const t = Math.max(0, 1 - db / 30);
          y = Math.min(y, -3.3 * (t * t));
        }
      }

      const bx = (x - RIVERS.biotop.x) / (RIVERS.biotop.radiusX + 4);
      const bz = (z - RIVERS.biotop.z) / (RIVERS.biotop.radiusZ + 4);
      const bd = Math.sqrt(bx * bx + bz * bz);
      if (bd < 1.0) {
        y = Math.min(y, -2.5 * (1 - bd * bd));
      }

      if (x < -160 && z > 155 && y >= 0) {
        const dx = Math.min(1, (-160 - x) / 140);
        const dz = Math.min(1, (z - 155) / 140);
        y += Math.sin(dx * Math.PI * 0.5) * Math.sin(dz * Math.PI * 0.5) * 4.5;
      }

      pos.setY(i, y);
    }
    geo.computeVertexNormals();

    const terrain = new THREE.Mesh(geo, this.textures.createTerrainMaterial(56, 56));
    terrain.receiveShadow = true;
    this.scene.add(terrain);

    // Prague stone embankment walls (náplavka) flush with ground y=0.05 (never poking above roads!)
    const wallMat = this.textures.createConcreteMaterial(18, 1);
    const copeMat = new THREE.MeshStandardMaterial({ color: 0x9aa0a8, roughness: 0.72 });
    const makeBank = (x, z, w, d) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, 2.3, d), wallMat);
      m.position.set(x, -1.08, z);
      m.receiveShadow = true;
      this.scene.add(m);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(w + 0.35, 0.16, d + 0.35), copeMat);
      cap.position.set(x, 0.04, z);
      cap.receiveShadow = true;
      this.scene.add(cap);
    };
    makeBank(61.5, -172, 3, 476);
    makeBank(61.5, 268, 3, 290);
    makeBank(128.5, 0, 3, 840);
    makeBank(-160, 67.5, 445, 3);
    makeBank(-160, 122.5, 445, 3);

    // Urban Prague granite sidewalk paving pads (bump-mapped!)
    const addPad = (x, z, w, d) => {
      const m = new THREE.Mesh(
        new THREE.BoxGeometry(w, 0.08, d),
        this.textures.createSidewalkMaterial(Math.round(w / 10), Math.round(d / 10))
      );
      m.position.set(x, 0.04, z);
      m.receiveShadow = true;
      this.scene.add(m);
    };
    addPad(-135, -120, 365, 330);
    addPad(236, 10, 186, 565);

    // Vltava riverside cobblestone promenade strip along Marina & Zbraslav
    const promMat = this.textures.createCobbleMaterial(3, 40);
    const eastProm = new THREE.Mesh(new THREE.PlaneGeometry(14, 560), promMat);
    eastProm.rotation.x = -Math.PI / 2;
    eastProm.position.set(137, 0.09, 10);
    eastProm.receiveShadow = true;
    this.scene.add(eastProm);

    const westProm = new THREE.Mesh(new THREE.PlaneGeometry(12, 300), this.textures.createCobbleMaterial(3, 22));
    westProm.rotation.x = -Math.PI / 2;
    westProm.position.set(54, 0.09, -110);
    westProm.receiveShadow = true;
    this.scene.add(westProm);
  }

  _buildWater() {
    // Vltava flowing South->North (or North->South gently)
    const vltavaMat = createWaterMaterial({ isBiotop: false, flowDir: [0, -1] });
    this.waterMats.push(vltavaMat);
    this.atmosphere.registerWaterMaterial(vltavaMat);

    const vltavaGeo = new THREE.PlaneGeometry(74, 920, 26, 100);
    vltavaGeo.rotateX(-Math.PI / 2);
    const vltava = new THREE.Mesh(vltavaGeo, vltavaMat);
    vltava.position.set(95, RIVERS.waterY, 0);
    this.scene.add(vltava);

    // Berounka flowing West->East into the Vltava confluence
    const berounkaMat = createWaterMaterial({ isBiotop: false, flowDir: [1, 0] });
    this.waterMats.push(berounkaMat);
    this.atmosphere.registerWaterMaterial(berounkaMat);

    const berounkaGeo = new THREE.PlaneGeometry(520, 62, 64, 18);
    berounkaGeo.rotateX(-Math.PI / 2);
    const berounka = new THREE.Mesh(berounkaGeo, berounkaMat);
    berounka.position.set(-165, RIVERS.waterY + 0.015, 95);
    this.scene.add(berounka);

    // Biotop Radotín turquoise caustics lagoon
    const biotopMat = createWaterMaterial({ isBiotop: true, flowDir: [0.3, 0.2] });
    this.waterMats.push(biotopMat);
    this.atmosphere.registerWaterMaterial(biotopMat);
    const bGeo = new THREE.CircleGeometry(1, 44);
    bGeo.rotateX(-Math.PI / 2);
    const biotopMesh = new THREE.Mesh(bGeo, biotopMat);
    biotopMesh.scale.set(RIVERS.biotop.radiusX, 1, RIVERS.biotop.radiusZ);
    biotopMesh.position.set(RIVERS.biotop.x, RIVERS.waterY + 0.28, RIVERS.biotop.z);
    this.scene.add(biotopMesh);
  }

  _buildRoadsAndBridges() {
    // 1. Split road segments (ZERO underwater planes!)
    for (const r of ROADS) {
      const dx = r.x2 - r.x1;
      const dz = r.z2 - r.z1;
      const len = Math.hypot(dx, dz);
      const isHoriz = Math.abs(dx) > Math.abs(dz);
      const repY = Math.max(1, Math.round(len / 18));
      const mat = this.textures.createRoadMaterial({ laneType: r.type, repeatX: 1, repeatY: repY });
      this.atmosphere.registerRoadMaterial(mat);

      const geo = new THREE.PlaneGeometry(r.width, len);
      geo.rotateX(-Math.PI / 2);
      if (isHoriz) geo.rotateY(Math.PI / 2);

      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set((r.x1 + r.x2) * 0.5, 0.11, (r.z1 + r.z2) * 0.5);
      mesh.receiveShadow = true;
      this.scene.add(mesh);
    }

    // 2. Clean zebra-crosswalk intersection pads (slight +0.015 lift = zero Z-fighting!)
    const interMat = this.textures.createIntersectionMaterial();
    this.atmosphere.registerRoadMaterial(interMat);
    for (const inter of INTERSECTIONS) {
      const geo = new THREE.PlaneGeometry(inter.size, inter.size);
      geo.rotateX(-Math.PI / 2);
      const m = new THREE.Mesh(geo, interMat);
      m.position.set(inter.x, 0.128, inter.z);
      m.receiveShadow = true;
      this.scene.add(m);
    }

    // 3. Three iconic Prague Confluence bridges with solid guard-rail collision!
    const concreteMat = this.textures.createConcreteMaterial(6, 2);
    const steelWhiteMat = new THREE.MeshStandardMaterial({ color: 0xe6edf6, metalness: 0.62, roughness: 0.25 });
    const steelDarkMat = new THREE.MeshStandardMaterial({ color: 0x2c3645, metalness: 0.72, roughness: 0.36 });
    const warmStripMat = new THREE.MeshStandardMaterial({
      color: 0xffd08a,
      emissive: 0xff9a3c,
      emissiveIntensity: 2.0,
    });
    const cyanStripMat = new THREE.MeshStandardMaterial({
      color: 0x9ef9ff,
      emissive: 0x2ee6d6,
      emissiveIntensity: 2.0,
    });
    this.atmosphere.registerStreetLamp({ material: warmStripMat });
    this.atmosphere.registerStreetLamp({ material: cyanStripMat });

    for (const b of BRIDGES) {
      const spanLen = b.axis === 'x' ? b.xMax - b.xMin : b.zMax - b.zMin;
      const totalLen = spanLen + b.rampLen * 2;
      const segs = 40;
      const roadMat = this.textures.createRoadMaterial({
        laneType: 'double',
        repeatX: 1,
        repeatY: Math.round(totalLen / 16),
      });
      this.atmosphere.registerRoadMaterial(roadMat);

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

      // Underside box girder slab
      const slabGeo =
        b.axis === 'x'
          ? new THREE.BoxGeometry(spanLen + 4, 1.15, b.width + 2.4)
          : new THREE.BoxGeometry(b.width + 2.4, 1.15, spanLen + 4);
      const slab = new THREE.Mesh(slabGeo, concreteMat);
      slab.position.set(b.axis === 'x' ? center : b.xCenter, b.deckY - 0.52, b.axis === 'x' ? b.zCenter : center);
      slab.castShadow = true;
      slab.receiveShadow = true;
      this.scene.add(slab);

      // Side pedestrian walkways, concrete barriers, LED edge strips & SOLID guard-rail colliders!
      const stripMat = b.id === 'zbraslavsky' ? cyanStripMat : warmStripMat;
      for (const side of [-1, 1]) {
        const railX = b.axis === 'x' ? center : b.xCenter + side * (b.width * 0.5 + 0.65);
        const railZ = b.axis === 'x' ? b.zCenter + side * (b.width * 0.5 + 0.65) : center;
        const railGeo =
          b.axis === 'x' ? new THREE.BoxGeometry(spanLen + 2, 1.05, 0.7) : new THREE.BoxGeometry(0.7, 1.05, spanLen + 2);
        const rail = new THREE.Mesh(railGeo, concreteMat);
        rail.position.set(railX, b.deckY + 0.55, railZ);
        this.scene.add(rail);

        // Collision wall along the bridge span so cars can't fall off sideways!
        this.addCollider(
          railX,
          railZ,
          b.axis === 'x' ? spanLen + 14 : 1.0,
          b.axis === 'x' ? 1.0 : spanLen + 14,
          b.deckY + 2.5,
          `Zábradlí ${b.name}`,
          b.deckY - 1,
          false
        );

        const stripGeo =
          b.axis === 'x' ? new THREE.BoxGeometry(spanLen, 0.16, 0.22) : new THREE.BoxGeometry(0.22, 0.16, spanLen);
        const strip = new THREE.Mesh(stripGeo, stripMat);
        strip.position.set(railX, b.deckY + 1.12, railZ);
        this.scene.add(strip);
      }

      // River piers
      for (const frac of [-0.34, 0, 0.34]) {
        const pier = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 2.0, b.deckY + 4.2, 12), concreteMat);
        pier.position.set(
          b.axis === 'x' ? center + frac * spanLen : b.xCenter,
          (b.deckY - 4.2) * 0.5,
          b.axis === 'x' ? b.zCenter : center + frac * spanLen
        );
        pier.castShadow = true;
        this.scene.add(pier);
      }

      // Architectural identity per bridge!
      if (b.id === 'lahovicky') {
        // Grand white tied-arch bridge with vertical hanger cables
        for (const side of [-1, 1]) {
          const zOff = b.zCenter + side * (b.width * 0.54);
          const archGeo = new THREE.TorusGeometry(40, 0.72, 10, 36, Math.PI);
          const arch = new THREE.Mesh(archGeo, steelWhiteMat);
          arch.position.set(center, b.deckY + 0.1, zOff);
          arch.scale.set(1.16, 0.55, 1);
          arch.castShadow = true;
          this.scene.add(arch);

          // Vertical suspender cables
          for (let k = -7; k <= 7; k++) {
            const frac = k / 8;
            const cx = center + frac * 44;
            const archH = Math.sqrt(Math.max(0, 1 - frac * frac)) * 22;
            if (archH < 2) continue;
            const cab = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, archH, 5), steelWhiteMat);
            cab.position.set(cx, b.deckY + archH * 0.5, zOff);
            this.scene.add(cab);
          }
        }
        // Overhead tie beams connecting arches
        for (const tx of [-18, 0, 18]) {
          const beam = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.65, b.width + 1.8), steelWhiteMat);
          const bh = Math.sqrt(Math.max(0, 1 - (tx / 46) ** 2)) * 21.5;
          beam.position.set(center + tx, b.deckY + bh, b.zCenter);
          this.scene.add(beam);
        }
      } else if (b.id === 'zbraslavsky') {
        // Sleek modern twin-pylon cable-stayed bridge with fanned cables!
        for (const pxOff of [-22, 22]) {
          for (const side of [-1, 1]) {
            const pylon = new THREE.Mesh(new THREE.BoxGeometry(1.6, 22, 1.3), steelWhiteMat);
            pylon.position.set(center + pxOff, b.deckY + 10.5, b.zCenter + side * (b.width * 0.56));
            pylon.castShadow = true;
            this.scene.add(pylon);

            // Top glowing beacon cap
            const cap = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.6, 1.5), cyanStripMat);
            cap.position.set(center + pxOff, b.deckY + 21.8, b.zCenter + side * (b.width * 0.56));
            this.scene.add(cap);

            // Fanned stay cables
            for (let k = -3; k <= 3; k++) {
              if (k === 0) continue;
              const start = new THREE.Vector3(center + pxOff, b.deckY + 19.5 - Math.abs(k) * 1.4, b.zCenter + side * (b.width * 0.56));
              const end = new THREE.Vector3(center + pxOff + k * 7.5, b.deckY + 0.8, b.zCenter + side * (b.width * 0.56));
              const cLen = start.distanceTo(end);
              const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, cLen, 4), steelWhiteMat);
              cable.position.copy(start).lerp(end, 0.5);
              cable.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), end.clone().sub(start).normalize());
              this.scene.add(cable);
            }
          }
        }
      } else if (b.id === 'berounka') {
        // Classic riveted Prague dark-steel truss bridge!
        for (const side of [-1, 1]) {
          const xOff = b.xCenter + side * (b.width * 0.55);
          const topChord = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.75, spanLen), steelDarkMat);
          topChord.position.set(xOff, b.deckY + 7.2, center);
          this.scene.add(topChord);

          for (let z = b.zMin + 4; z <= b.zMax - 4; z += 10) {
            const post = new THREE.Mesh(new THREE.BoxGeometry(0.55, 7.2, 0.55), steelDarkMat);
            post.position.set(xOff, b.deckY + 3.6, z);
            this.scene.add(post);
            const diag = new THREE.Mesh(new THREE.BoxGeometry(0.32, 9.5, 0.32), steelDarkMat);
            diag.position.set(xOff, b.deckY + 3.6, z + 4.5);
            diag.rotation.x = Math.PI * 0.25 * (Math.round(z) % 20 === 0 ? 1 : -1);
            this.scene.add(diag);
          }
        }
        // Overhead truss portals
        for (let z = b.zMin + 8; z <= b.zMax - 8; z += 18) {
          const cross = new THREE.Mesh(new THREE.BoxGeometry(b.width + 1.8, 0.6, 0.6), steelDarkMat);
          cross.position.set(b.xCenter, b.deckY + 7.2, z);
          this.scene.add(cross);
        }
      }
    }
  }

  _buildRailwayViaduct() {
    // Elevated concrete railway viaduct along z=-262 with animated Czech commuter EMU train!
    const zRail = -262;
    const yDeck = 8.4;
    const concreteMat = this.textures.createConcreteMaterial(12, 1);
    const steelMat = new THREE.MeshStandardMaterial({ color: 0x384152, metalness: 0.7, roughness: 0.35 });

    const deck = new THREE.Mesh(new THREE.BoxGeometry(740, 1.3, 6.2), concreteMat);
    deck.position.set(0, yDeck - 0.65, zRail);
    deck.castShadow = true;
    deck.receiveShadow = true;
    this.scene.add(deck);

    // Parallel rails
    for (const ro of [-1.2, 1.2]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(740, 0.16, 0.2), steelMat);
      rail.position.set(0, yDeck + 0.08, zRail + ro);
      this.scene.add(rail);
    }

    // Concrete piers (skipping over roads & river cleanly)
    for (let x = -320; x <= 320; x += 48) {
      if (Math.abs(x - 95) < 34) continue;
      if (Math.abs(x + 240) < 12 || Math.abs(x + 120) < 12 || Math.abs(x - 12) < 12 || Math.abs(x - 175) < 12 || Math.abs(x - 285) < 12) continue;
      const pier = new THREE.Mesh(new THREE.BoxGeometry(2.2, yDeck, 4.6), concreteMat);
      pier.position.set(x, yDeck * 0.5 - 0.6, zRail);
      pier.castShadow = true;
      this.scene.add(pier);
      this.addCollider(x, zRail, 2.4, 4.8, yDeck, 'Pilíř viaduktu');
    }

    // Animated Czech RegioPanter / CityElefant 3-car EMU train!
    const train = new THREE.Group();
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf1f5fa, metalness: 0.35, roughness: 0.28 });
    const blueMat = new THREE.MeshStandardMaterial({ color: 0x0b58b8, metalness: 0.4, roughness: 0.3 });
    const winMat = new THREE.MeshBasicMaterial({ color: 0xffde8f });
    const headMat = new THREE.MeshBasicMaterial({ color: 0xeef8ff });
    const tailMat = new THREE.MeshBasicMaterial({ color: 0xff2b48 });

    for (let c = -1; c <= 1; c++) {
      const car = new THREE.Group();
      const body = new THREE.Mesh(new THREE.BoxGeometry(16, 3.2, 3.1), whiteMat);
      body.position.y = 2.0;
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(16.05, 0.85, 3.15), blueMat);
      stripe.position.y = 1.0;
      const roof = new THREE.Mesh(new THREE.BoxGeometry(15.6, 0.45, 2.7), steelMat);
      roof.position.y = 3.72;
      car.add(body, stripe, roof);

      // Glowing passenger windows both sides
      for (const s of [-1, 1]) {
        for (let wx = -6; wx <= 6; wx += 2.4) {
          const w = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.1), winMat);
          w.position.set(wx, 2.35, s * 1.56);
          if (s < 0) w.rotation.y = Math.PI;
          car.add(w);
        }
      }
      if (c === 1) {
        const hl = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.4, 2.2), headMat);
        hl.position.set(8.05, 1.6, 0);
        car.add(hl);
      }
      if (c === -1) {
        const tl = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.3, 2.2), tailMat);
        tl.position.set(-8.05, 1.6, 0);
        car.add(tl);
      }
      car.position.x = c * 17.2;
      train.add(car);
    }
    train.position.set(-160, yDeck, zRail);
    this.scene.add(train);

    this.animatedProps.push((t) => {
      const span = 760;
      const x = ((t * 28 + 180) % span) - span * 0.5;
      train.position.x = x;
    });
  }

  _addNeonSign(text, subtitle, x, y, z, rotY, primary = '#ff4b8b', secondary = '#2ee6d6', w = 11, h = 3.2) {
    const tex = this.textures.createNeonSignTexture(text, subtitle, primary, secondary);
    const mat = new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide });
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    sign.position.set(x, y, z);
    sign.rotation.y = rotY;
    this.scene.add(sign);
    return sign;
  }

  /** Builds a properly fitted pitched gable roof with normalized crisp UVs (zero moiré!) */
  _createGableRoof(w, d, roofH, mat) {
    const ridgeAlongX = w >= d;
    const span = ridgeAlongX ? d : w;
    const length = ridgeAlongX ? w : d;

    const shape = new THREE.Shape();
    shape.moveTo(-span * 0.54, 0);
    shape.lineTo(span * 0.54, 0);
    shape.lineTo(0, roofH);
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, { depth: length + 0.8, bevelEnabled: false });
    geo.translate(0, 0, -(length + 0.8) * 0.5);
    if (ridgeAlongX) geo.rotateY(Math.PI / 2);

    // Scale world-unit ExtrudeGeometry UVs cleanly so roof tiles look realistic!
    const uv = geo.attributes.uv;
    if (uv) {
      for (let i = 0; i < uv.count; i++) {
        uv.setXY(i, uv.getX(i) / 6.0, uv.getY(i) / 5.0);
      }
      uv.needsUpdate = true;
    }

    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  }

  _buildBuilding(x, z, w, h, d, opts = {}) {
    const style = opts.style || 'czech';
    const mats = this.textures.createBuildingMaterialSet(w, h, d, {
      style,
      baseColor: opts.baseColor || '#d8c2a6',
      accentColor: opts.accentColor || '#7d6e60',
    });
    for (const m of mats) {
      if (m.userData?.isBuildingWindowMat) this.atmosphere.registerBuildingMaterial(m);
    }

    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mats);
    mesh.position.set(x, h * 0.5, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    this.scene.add(mesh);

    if (style === 'czech' && !opts.flatRoof) {
      const roofMat = this.textures.createRoofMaterial(opts.roofColor || '#94402a');
      const roof = this._createGableRoof(w, d, opts.roofH || 3.6, roofMat);
      roof.position.set(x, h, z);
      this.scene.add(roof);

      const chimney = new THREE.Mesh(
        new THREE.BoxGeometry(1.1, 2.2, 1.1),
        new THREE.MeshStandardMaterial({ color: 0x7a3e2d, roughness: 0.9 })
      );
      chimney.position.set(x + w * 0.22, h + (opts.roofH || 3.6) * 0.65, z + d * 0.14);
      this.scene.add(chimney);
    } else {
      // Architectural parapet coping, stairwell penthouse, HVAC chillers & comms antenna (NO cartoon Tron trim!)
      const capMat = new THREE.MeshStandardMaterial({ color: 0x3b4048, roughness: 0.78, metalness: 0.18 });
      const cap = new THREE.Mesh(new THREE.BoxGeometry(w + 0.55, 0.78, d + 0.55), capMat);
      cap.position.set(x, h + 0.39, z);
      this.scene.add(cap);

      const penthouse = new THREE.Mesh(
        new THREE.BoxGeometry(Math.min(6, w * 0.32), 2.4, Math.min(5, d * 0.32)),
        this.textures.createConcreteMaterial(2, 1)
      );
      penthouse.position.set(x + w * 0.14, h + 1.6, z - d * 0.12);
      penthouse.castShadow = true;
      this.scene.add(penthouse);

      const hvac = new THREE.Mesh(new THREE.BoxGeometry(Math.min(3.6, w * 0.22), 1.25, Math.min(3.0, d * 0.22)), capMat);
      hvac.position.set(x - w * 0.2, h + 1.2, z + d * 0.18);
      this.scene.add(hvac);

      if (h >= 24) {
        const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.16, 7.5, 6), capMat);
        mast.position.set(x + w * 0.14, h + 6.4, z - d * 0.12);
        this.scene.add(mast);
      }
    }

    if (opts.awning) {
      const aw = new THREE.Mesh(
        new THREE.BoxGeometry(w * 0.62, 0.18, 1.8),
        new THREE.MeshStandardMaterial({ color: opts.awning, roughness: 0.72 })
      );
      aw.position.set(x, 3.6, z + d * 0.5 + 0.75);
      aw.rotation.x = 0.22;
      this.scene.add(aw);
    }

    this.addCollider(x, z, w, d, h + 4, opts.label || 'building');
    return mesh;
  }

  _buildLandmarks() {
    // 1. NÁDRAŽÍ PRAHA-RADOTÍN
    const plaza = new THREE.Mesh(new THREE.PlaneGeometry(54, 44), this.textures.createCobbleMaterial(10, 8));
    plaza.rotation.x = -Math.PI / 2;
    plaza.position.set(-158, 0.13, -135);
    plaza.receiveShadow = true;
    this.scene.add(plaza);

    this._buildBuilding(-176, -135, 22, 11, 36, {
      style: 'czech',
      baseColor: '#e2c9a1',
      accentColor: '#6f5f4f',
      roofColor: '#8d3b28',
      roofH: 3.9,
      label: 'Nádraží Radotín',
    });
    const canopy = new THREE.Mesh(
      new THREE.BoxGeometry(9, 0.45, 32),
      new THREE.MeshStandardMaterial({ color: 0x1a2436, metalness: 0.72, roughness: 0.25 })
    );
    canopy.position.set(-161, 5.2, -135);
    canopy.castShadow = true;
    this.scene.add(canopy);
    this._addNeonSign('NÁDRAŽÍ RADOTÍN', 'PRAHA 16 • SOUTOK HUB', -156.4, 7.2, -135, Math.PI / 2, '#2ee6d6', '#ff9e44', 13, 3.6);

    // 2. NÁMĚSTÍ OSVOBODITELŮ + Animated Multi-Tier Fountain + Café Parasols
    const sq = new THREE.Mesh(new THREE.PlaneGeometry(48, 44), this.textures.createCobbleMaterial(10, 10));
    sq.rotation.x = -Math.PI / 2;
    sq.position.set(-55, 0.14, -32);
    sq.receiveShadow = true;
    this.scene.add(sq);

    const fBase = new THREE.Mesh(new THREE.CylinderGeometry(5.2, 5.9, 1.15, 24), this.textures.createConcreteMaterial(3, 1));
    fBase.position.set(-55, 0.58, -32);
    fBase.castShadow = true;
    this.scene.add(fBase);
    this.addCollider(-55, -32, 10.4, 10.4, 3, 'Kašna');

    const fWater = new THREE.Mesh(new THREE.CylinderGeometry(4.6, 4.6, 0.3, 24), new THREE.MeshBasicMaterial({ color: 0x2ee6d6 }));
    fWater.position.set(-55, 1.08, -32);
    this.scene.add(fWater);

    const jet = new THREE.Mesh(
      new THREE.ConeGeometry(0.95, 4.6, 12),
      new THREE.MeshBasicMaterial({ color: 0xa4f8ff, transparent: true, opacity: 0.72 })
    );
    jet.position.set(-55, 3.3, -32);
    this.scene.add(jet);
    this.animatedProps.push((t) => {
      jet.scale.y = 0.88 + Math.sin(t * 5.2) * 0.16;
      jet.rotation.y = t * 1.4;
    });

    // 3. LAKOVNA RADOTÍN (Clear, unobstructed drive-in Pay'n'Spray bay!)
    const garX = -182;
    const garZ = -35;
    const garMat = new THREE.MeshStandardMaterial({ color: 0x242a38, roughness: 0.5, metalness: 0.45 });
    const gRoof = new THREE.Mesh(new THREE.BoxGeometry(17, 0.95, 18), garMat);
    gRoof.position.set(garX, 6.4, garZ);
    gRoof.castShadow = true;
    this.scene.add(gRoof);
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(1.2, 6.4, 18), garMat);
    backWall.position.set(garX - 7.9, 3.2, garZ);
    this.scene.add(backWall);
    this.addCollider(garX - 7.9, garZ, 1.6, 18, 7, 'Lakovna');
    for (const s of [-1, 1]) {
      const sideWall = new THREE.Mesh(new THREE.BoxGeometry(17, 6.4, 1.2), garMat);
      sideWall.position.set(garX, 3.2, garZ + s * 8.4);
      this.scene.add(sideWall);
      this.addCollider(garX, garZ + s * 8.4, 17, 1.6, 7, 'Lakovna');
    }
    // Glowing neon entry arch + warm light inside spray booth
    const archTrim = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.35, 17.6), new THREE.MeshBasicMaterial({ color: 0xff4b8b }));
    archTrim.position.set(garX + 8.4, 6.0, garZ);
    this.scene.add(archTrim);
    const boothLight = new THREE.PointLight(0xffb45c, 16, 20, 1.5);
    boothLight.position.set(garX, 5.2, garZ);
    this.scene.add(boothLight);
    this._addNeonSign('LAKOVNA', 'OPRAVY • LAK • SMAŽE ★', garX + 8.6, 7.8, garZ, Math.PI / 2, '#ffe4b0', '#ff9e44', 12, 3.2);
    const sprayPad = new THREE.Mesh(
      new THREE.RingGeometry(2.6, 3.5, 32),
      new THREE.MeshBasicMaterial({ color: 0xff4b8b, side: THREE.DoubleSide })
    );
    sprayPad.rotation.x = -Math.PI / 2;
    sprayPad.position.set(garX + 1.2, 0.18, garZ);
    this.scene.add(sprayPad);
    this.animatedProps.push((t) => {
      sprayPad.scale.setScalar(0.92 + Math.sin(t * 3.8) * 0.08);
    });

    // 4. ZBRANĚ U ALBERTA
    this._buildBuilding(-55, -230, 26, 9.8, 16, {
      style: 'glass',
      baseColor: '#242b3a',
      accentColor: '#161b26',
      flatRoof: true,
      neonTrim: 0xff4757,
      label: 'Zbraně u Alberta',
    });
    this._addNeonSign('ZBRANĚ U ALBERTA', 'CZ-75 • SCORPION • 12G', -55, 8.2, -221.6, 0, '#ff4757', '#ffd166', 13, 3.4);
    const shopPad = new THREE.Mesh(
      new THREE.RingGeometry(1.8, 2.5, 24),
      new THREE.MeshBasicMaterial({ color: 0xff4757, side: THREE.DoubleSide })
    );
    shopPad.rotation.x = -Math.PI / 2;
    shopPad.position.set(-55, 0.18, -215);
    this.scene.add(shopPad);

    // 5. BIOTOP RADOTÍN (Beach sand, wooden pier deck, lifeguard tower, diving board & umbrellas!)
    const sandRing = new THREE.Mesh(new THREE.CircleGeometry(1, 44), this.textures.createSandMaterial(6, 5));
    sandRing.rotation.x = -Math.PI / 2;
    sandRing.scale.set(RIVERS.biotop.radiusX + 8.5, RIVERS.biotop.radiusZ + 7.5, 1);
    sandRing.position.set(RIVERS.biotop.x, 0.05, RIVERS.biotop.z);
    sandRing.receiveShadow = true;
    this.scene.add(sandRing);

    const woodMat = this.textures.createWoodDeckMaterial(6, 2);
    const deck = new THREE.Mesh(new THREE.BoxGeometry(30, 0.44, 14), woodMat);
    deck.position.set(-55, 0.18, 179);
    deck.receiveShadow = true;
    this.scene.add(deck);
    this._addNeonSign('BIOTOP RADOTÍN', 'BEACH CLUB & LAGOON', -55, 4.5, 171.5, 0, '#2ee6d6', '#ff9e44', 11, 2.9);

    // White-red lifeguard tower
    const towerBase = new THREE.Mesh(new THREE.BoxGeometry(2.6, 3.2, 2.6), new THREE.MeshStandardMaterial({ color: 0xe9eef4 }));
    towerBase.position.set(-76, 1.8, 180);
    towerBase.castShadow = true;
    this.scene.add(towerBase);
    const towerRoof = new THREE.Mesh(new THREE.ConeGeometry(2.4, 1.4, 4), new THREE.MeshStandardMaterial({ color: 0xe84152 }));
    towerRoof.position.set(-76, 4.1, 180);
    towerRoof.rotation.y = Math.PI / 4;
    this.scene.add(towerRoof);
    this.addCollider(-76, 180, 2.8, 2.8, 5, 'Věž plavčíka');

    // Colorful beach umbrellas + loungers
    const umbColors = [0xff4b8b, 0x2ee6d6, 0xff9e44, 0x7bed9f];
    for (let i = 0; i < 6; i++) {
      const ux = -69 + i * 6.2;
      const uz = 178 + (i % 2) * 3;
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 3.1, 6), new THREE.MeshStandardMaterial({ color: 0xf1f1f1 }));
      pole.position.set(ux, 1.55, uz);
      this.scene.add(pole);
      const top = new THREE.Mesh(new THREE.ConeGeometry(2.15, 0.9, 8), new THREE.MeshStandardMaterial({ color: umbColors[i % umbColors.length], roughness: 0.6 }));
      top.position.set(ux, 3.15, uz);
      top.castShadow = true;
      this.scene.add(top);
    }

    // 6. MARINA SOUTOK (Renda's Docks, Lighthouse Beacon, Café Pavilion & Cruising Riverboat!)
    const pierMain = new THREE.Mesh(new THREE.BoxGeometry(26, 0.5, 9), woodMat);
    pierMain.position.set(134, 0.18, 60);
    pierMain.receiveShadow = true;
    this.scene.add(pierMain);
    const pierWalk = new THREE.Mesh(new THREE.BoxGeometry(6, 0.48, 38), woodMat);
    pierWalk.position.set(126, 0.15, 60);
    pierWalk.receiveShadow = true;
    this.scene.add(pierWalk);
    this._addNeonSign('MARINA SOUTOK', 'RENDŮV PŘÍSTAV • VLTAVA', 148, 5.9, 52, -Math.PI / 2, '#ff6ba3', '#2ee6d6', 11, 2.9);

    // Harbor beacon tower with rotating amber light!
    const lh = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.7, 11, 12), new THREE.MeshStandardMaterial({ color: 0xf0f4f8 }));
    lh.position.set(126, 5.5, 42);
    lh.castShadow = true;
    this.scene.add(lh);
    const lhCap = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.2, 1.8, 12), new THREE.MeshBasicMaterial({ color: 0xffb84d }));
    lhCap.position.set(126, 11.4, 42);
    this.scene.add(lhCap);
    const lhLight = new THREE.PointLight(0xffcc70, 18, 36, 1.4);
    lhLight.position.set(126, 11.4, 42);
    this.scene.add(lhLight);
    this.addCollider(126, 42, 3.2, 3.2, 12, 'Maják');

    // Moored yachts bobbing softly
    const boatColors = [0xf4f7fb, 0xff4b8b, 0x2ee6d6];
    for (let i = 0; i < 3; i++) {
      const boat = new THREE.Group();
      const hull = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.9, 7.0), new THREE.MeshStandardMaterial({ color: boatColors[i], roughness: 0.22, metalness: 0.35 }));
      const deckTop = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.22, 5.8), woodMat);
      deckTop.position.set(0, 0.5, 0);
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.9, 2.7), new THREE.MeshStandardMaterial({ color: 0x162032, roughness: 0.14, metalness: 0.8 }));
      cabin.position.set(0, 0.95, -0.5);
      boat.add(hull, deckTop, cabin);
      boat.position.set(119.5, RIVERS.waterY + 0.28, 46 + i * 14);
      this.scene.add(boat);
      const phase = i * 1.9;
      this.animatedProps.push((t) => {
        boat.position.y = RIVERS.waterY + 0.3 + Math.sin(t * 2.1 + phase) * 0.14;
        boat.rotation.z = Math.sin(t * 1.6 + phase) * 0.04;
      });
    }

    // Animated cruising Vltava sightseeing riverboat gliding N-S!
    const ferry = new THREE.Group();
    const fHull = new THREE.Mesh(new THREE.BoxGeometry(5.2, 1.4, 16), new THREE.MeshStandardMaterial({ color: 0xf4f6fb, roughness: 0.28 }));
    const fCabin = new THREE.Mesh(new THREE.BoxGeometry(4.4, 2.0, 10.5), new THREE.MeshStandardMaterial({ color: 0x1c2838, roughness: 0.2, metalness: 0.55 }));
    fCabin.position.y = 1.6;
    const fRoof = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.28, 11.2), new THREE.MeshStandardMaterial({ color: 0xffb347 }));
    fRoof.position.y = 2.72;
    const fGlow = new THREE.Mesh(new THREE.BoxGeometry(4.5, 0.65, 8.8), new THREE.MeshBasicMaterial({ color: 0xffe29c }));
    fGlow.position.y = 1.75;
    ferry.add(fHull, fCabin, fRoof, fGlow);
    ferry.position.set(82, RIVERS.waterY + 0.45, -140);
    this.scene.add(ferry);
    this.animatedProps.push((t) => {
      ferry.position.z = Math.sin(t * 0.065) * 210;
      ferry.rotation.y = Math.cos(t * 0.065) >= 0 ? 0 : Math.PI;
      ferry.position.y = RIVERS.waterY + 0.42 + Math.sin(t * 2.4) * 0.1;
    });

    // 7. ZÁMEK ZBRASLAV (Symmetrical baroque chateau + twin wings + manicured courtyard + copper dome!)
    const chateauYard = new THREE.Mesh(new THREE.PlaneGeometry(58, 36), this.textures.createCobbleMaterial(10, 6));
    chateauYard.rotation.x = -Math.PI / 2;
    chateauYard.position.set(235, 0.12, 152);
    chateauYard.receiveShadow = true;
    this.scene.add(chateauYard);

    this._buildBuilding(235, 128, 46, 13.5, 20, {
      style: 'czech',
      baseColor: '#f2dfb8',
      accentColor: '#c9a66b',
      roofColor: '#993d29',
      roofH: 4.4,
      label: 'Zámek Zbraslav',
    });
    // Twin projecting baroque wings
    for (const side of [-1, 1]) {
      this._buildBuilding(235 + side * 18, 146, 12, 10.5, 18, {
        style: 'czech',
        baseColor: '#efdbaf',
        accentColor: '#c9a66b',
        roofColor: '#993d29',
        roofH: 3.1,
        label: 'Křídlo zámku',
      });
    }
    const tower = new THREE.Mesh(
      new THREE.BoxGeometry(8.2, 26, 8.2),
      this.textures.createBuildingMaterialSet(8.2, 26, 8.2, { style: 'czech', baseColor: '#f5e4c2', accentColor: '#c9a66b' })
    );
    tower.position.set(235, 13, 128);
    tower.castShadow = true;
    this.scene.add(tower);
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(4.4, 18, 14),
      new THREE.MeshStandardMaterial({ color: 0x2c7866, metalness: 0.58, roughness: 0.28 })
    );
    dome.position.set(235, 26.8, 128);
    this.scene.add(dome);
    const spire = new THREE.Mesh(new THREE.ConeGeometry(0.45, 7, 8), new THREE.MeshStandardMaterial({ color: 0xffd166, metalness: 0.85, roughness: 0.2 }));
    spire.position.set(235, 34, 128);
    this.scene.add(spire);
    this._addNeonSign('ZBRASLAV', 'ZÁMEK & NÁMĚSTÍ', 235, 11.2, 138.6, 0, '#ffd166', '#ff6ba3', 10, 2.8);
  }

  _buildCityBlocks() {
    const czechPalette = ['#e2c6a2', '#d7a58e', '#c9d6cf', '#e4d2a8', '#d1a8b6', '#dac7b0'];
    const panelPalette = ['#b8c2cf', '#cad2c5', '#d6ccc2', '#a8b6c9', '#cfc2b8'];
    const neonColors = [0xff4b8b, 0x2ee6d6, 0xff9e44, 0xa29bfe];
    const awningColors = [0xc0392b, 0x16a085, 0x2980b9, 0xd35400];

    const blocks = [
      // Sídliště Radotín (Modernized paneláky)
      { x: -285, z: -220, w: 32, h: 28, d: 18, style: 'panel', neon: 0 },
      { x: -285, z: -135, w: 32, h: 34, d: 22, style: 'panel', neon: 1 },
      { x: -285, z: -30, w: 34, h: 26, d: 20, style: 'panel', neon: 2 },
      { x: -185, z: -224, w: 28, h: 24, d: 18, style: 'panel', neon: 3 },

      // Radotín Town Center (Lakovna approach at z=-35 kept 100% open & wide!)
      { x: -185, z: -2, w: 22, h: 12, d: 14, style: 'czech', awning: 0 },
      { x: -185, z: -108, w: 20, h: 14, d: 16, style: 'czech', awning: 1 },
      { x: -55, z: -130, w: 24, h: 15, d: 20, style: 'czech', awning: 2 },
      { x: -15, z: -130, w: 20, h: 20, d: 18, style: 'glass', neon: 1 },
      { x: -92, z: -30, w: 16, h: 13, d: 18, style: 'czech', awning: 3 },
      { x: -18, z: -30, w: 16, h: 16, d: 18, style: 'czech', awning: 0 },
      { x: -90, z: -125, w: 18, h: 14, d: 18, style: 'czech' },
      { x: -16, z: -226, w: 22, h: 18, d: 18, style: 'glass', neon: 0 },
      { x: 40, z: -135, w: 18, h: 23, d: 24, style: 'glass', neon: 2 },
      { x: 40, z: -22, w: 18, h: 15, d: 22, style: 'czech', awning: 1 },

      // Zbraslav Vice Skyline!
      { x: 225, z: -216, w: 26, h: 38, d: 22, style: 'glass', neon: 0 },
      { x: 225, z: -145, w: 28, h: 46, d: 24, style: 'glass', neon: 1 },
      { x: 225, z: -25, w: 24, h: 32, d: 22, style: 'glass', neon: 2 },
      { x: 225, z: 22, w: 22, h: 20, d: 18, style: 'czech', awning: 2 },
      { x: 225, z: 245, w: 28, h: 16, d: 20, style: 'czech' },
      { x: 325, z: -155, w: 24, h: 28, d: 24, style: 'panel', neon: 3 },
      { x: 325, z: -35, w: 24, h: 22, d: 22, style: 'czech' },
      { x: 325, z: 120, w: 24, h: 18, d: 22, style: 'czech' },
      { x: 325, z: 235, w: 26, h: 15, d: 20, style: 'czech' },
    ];

    blocks.forEach((b, i) => {
      const baseColor =
        b.style === 'glass'
          ? '#1e3248'
          : b.style === 'panel'
          ? panelPalette[i % panelPalette.length]
          : czechPalette[i % czechPalette.length];
      this._buildBuilding(b.x, b.z, b.w, b.h, b.d, {
        style: b.style,
        baseColor,
        accentColor: b.style === 'glass' ? '#121c29' : '#7b6c5e',
        flatRoof: b.style !== 'czech',
        neonTrim: b.neon !== undefined ? neonColors[b.neon] : null,
        awning: b.awning !== undefined ? awningColors[b.awning] : null,
      });
    });

    this._addNeonSign('SOUTOK VI', 'PRAHA 16 • RADOTÍN • ZBRASLAV', 210.6, 36, -145, -Math.PI / 2, '#ffe6b5', '#ff9e44', 18, 4.8);
  }

  _buildStreetFurniture() {
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x745238, roughness: 0.84 });
    const metalMat = new THREE.MeshStandardMaterial({ color: 0x242830, metalness: 0.65, roughness: 0.42 });
    const benchSpots = [
      [-66, -32, Math.PI / 2],
      [-44, -32, -Math.PI / 2],
      [-55, -43, 0],
      [-55, -21, Math.PI],
      [140, 20, -Math.PI / 2],
      [140, -10, -Math.PI / 2],
      [140, 95, -Math.PI / 2],
    ];
    for (const [x, z, rot] of benchSpots) {
      const g = new THREE.Group();
      const seat = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.14, 0.65), woodMat);
      seat.position.y = 0.5;
      const back = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.55, 0.12), woodMat);
      back.position.set(0, 0.85, -0.28);
      for (const sx of [-0.9, 0.9]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.52, 0.56), metalMat);
        leg.position.set(sx, 0.26, 0);
        g.add(leg);
      }
      g.add(seat, back);
      g.position.set(x, 0.12, z);
      g.rotation.y = rot;
      this.scene.add(g);
    }

    // Café parasols on Náměstí (classic European canvas shades)
    for (const [px, pz, col] of [[-67, -42, 0xd8c3a5], [-43, -42, 0x9c3d32], [-67, -22, 0x2d5e58]]) {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 2.8, 6), metalMat);
      p.position.set(px, 1.4, pz);
      this.scene.add(p);
      const top = new THREE.Mesh(new THREE.ConeGeometry(1.9, 0.75, 8), new THREE.MeshStandardMaterial({ color: col, roughness: 0.8 }));
      top.position.set(px, 2.85, pz);
      top.castShadow = true;
      this.scene.add(top);
    }

    // Authentic cycling Czech Traffic Signals at main intersections!
    const signalSpots = [
      [-110, -70], [-130, -90], [22, -70], [164, -70], [164, 185], [-110, 185],
    ];
    this._trafficLights = [];
    for (const [tx, tz] of signalSpots) {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 5.2, 6), metalMat);
      pole.position.set(tx, 2.6, tz);
      this.scene.add(pole);
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1.2, 0.36), metalMat);
      box.position.set(tx, 4.9, tz);
      this.scene.add(box);
      const r = new THREE.Mesh(new THREE.CircleGeometry(0.12, 8), new THREE.MeshBasicMaterial({ color: 0xff2b38 }));
      const a = new THREE.Mesh(new THREE.CircleGeometry(0.12, 8), new THREE.MeshBasicMaterial({ color: 0x2a2410 }));
      const gr = new THREE.Mesh(new THREE.CircleGeometry(0.12, 8), new THREE.MeshBasicMaterial({ color: 0x0f3020 }));
      r.position.set(tx, 5.22, tz + 0.19);
      a.position.set(tx, 4.9, tz + 0.19);
      gr.position.set(tx, 4.58, tz + 0.19);
      this.scene.add(r, a, gr);
      this._trafficLights.push({ r, a, gr });
    }
    this.animatedProps.push((t) => {
      const phase = Math.floor(t / 4) % 3;
      for (const tl of this._trafficLights) {
        tl.r.material.color.setHex(phase === 0 ? 0xff303d : 0x330c10);
        tl.a.material.color.setHex(phase === 1 ? 0xffc83b : 0x33260b);
        tl.gr.material.color.setHex(phase === 2 ? 0x2ee67a : 0x0a2e19);
      }
    });
  }

  _buildForestAndFoliage() {
    // Organic multi-sphere leafy canopies with varied natural summer/olive/sage tones!
    const trunkGeo = new THREE.CylinderGeometry(0.24, 0.38, 4.2, 7);
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x523e2e, roughness: 0.94 });
    const leafGeo = new THREE.IcosahedronGeometry(2.3, 1);
    const leafMatA = new THREE.MeshStandardMaterial({ color: 0x3f6434, roughness: 0.88 });
    const leafMatB = new THREE.MeshStandardMaterial({ color: 0x516e3a, roughness: 0.88 });
    const leafMatC = new THREE.MeshStandardMaterial({ color: 0x2f542d, roughness: 0.9 });

    const coords = [];
    for (let i = 0; i < 98; i++) {
      const tx = -332 + Math.random() * 195;
      const tz = 140 + Math.random() * 185;
      if (Math.abs(tx + 240) < 12 || Math.abs(tz - 195) < 14) continue;
      coords.push([tx, tz, 0.88 + Math.random() * 0.65, i % 3]);
    }
    for (let i = 0; i < 72; i++) {
      const side = i % 3;
      let tx, tz;
      if (side === 0) { tx = 46 + Math.random() * 7; tz = -250 + Math.random() * 290; }
      else if (side === 1) { tx = 144 + Math.random() * 14; tz = -250 + Math.random() * 520; }
      else { tx = -290 + Math.random() * 320; tz = 132 + Math.random() * 14; }
      if (isInWater(tx, tz)) continue;
      if (Math.abs(tz + 80) < 22 || Math.abs(tz - 195) < 22 || Math.abs(tx + 120) < 18) continue;
      if (Math.abs(tx - 148) < 18 && Math.abs(tz - 60) < 22) continue;
      coords.push([tx, tz, 0.78 + Math.random() * 0.45, i % 3]);
    }

    const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, coords.length);
    trunks.castShadow = true;
    const crownSets = [
      coords.filter((c) => c[3] === 0),
      coords.filter((c) => c[3] === 1),
      coords.filter((c) => c[3] === 2),
    ];
    const mats = [leafMatA, leafMatB, leafMatC];

    const dummy = new THREE.Object3D();
    const getHill = (x, z) => {
      if (x < -160 && z > 155) {
        const dx = Math.min(1, (-160 - x) / 140);
        const dz = Math.min(1, (z - 155) / 140);
        return Math.sin(dx * Math.PI * 0.5) * Math.sin(dz * Math.PI * 0.5) * 4.5;
      }
      return 0;
    };

    coords.forEach(([x, z, s], idx) => {
      const y = getHill(x, z);
      dummy.position.set(x, y + 2.1 * s, z);
      dummy.scale.setScalar(s);
      dummy.rotation.y = Math.random() * Math.PI * 2;
      dummy.updateMatrix();
      trunks.setMatrixAt(idx, dummy.matrix);
      this.trees.push({ x, z });
    });
    this.scene.add(trunks);

    // 3 overlapping organic puffs per tree = lush GTA foliage silhouette!
    crownSets.forEach((group, mIdx) => {
      if (!group.length) return;
      const mesh = new THREE.InstancedMesh(leafGeo, mats[mIdx], group.length * 3);
      mesh.castShadow = true;
      let k = 0;
      group.forEach(([x, z, s]) => {
        const y = getHill(x, z);
        const puffs = [
          [0, 5.2, 0, 1.08, 0.9, 1.08],
          [1.25, 4.4, 0.65, 0.78, 0.7, 0.78],
          [-1.15, 4.6, -0.7, 0.75, 0.68, 0.75],
        ];
        for (const [ox, oy, oz, sx, sy, sz] of puffs) {
          dummy.position.set(x + ox * s, y + oy * s, z + oz * s);
          dummy.scale.set(sx * s, sy * s, sz * s);
          dummy.rotation.set(ox * 0.5, oz * 0.8, 0.1);
          dummy.updateMatrix();
          mesh.setMatrixAt(k++, dummy.matrix);
        }
      });
      this.scene.add(mesh);
    });

    // Starý Lom quarry rocks + subtle campfire
    const rockMat = new THREE.MeshStandardMaterial({ color: 0x67645e, roughness: 0.92 });
    const rockGeo = new THREE.DodecahedronGeometry(6, 0);
    for (let i = 0; i < 12; i++) {
      const rx = -305 + (i % 4) * 26 + (i % 2) * 5;
      const rz = 268 + Math.floor(i / 4) * 20;
      const r = new THREE.Mesh(rockGeo, rockMat);
      const sc = 0.75 + (i % 3) * 0.35;
      r.scale.set(sc * 1.4, sc, sc * 1.2);
      r.position.set(rx, sc * 2.5, rz);
      r.rotation.set(i * 0.4, i * 0.9, 0.2);
      r.castShadow = true;
      this.scene.add(r);
      this.addCollider(rx, rz, sc * 10, sc * 10, 12, 'Starý Lom');
    }

    const fireX = -238;
    const fireZ = 256;
    const flame = new THREE.Mesh(new THREE.ConeGeometry(0.6, 1.3, 7), new THREE.MeshBasicMaterial({ color: 0xff8a30 }));
    flame.position.set(fireX, 2.5, fireZ);
    this.scene.add(flame);
    const fireLight = new THREE.PointLight(0xff8a30, 16, 18, 1.6);
    fireLight.position.set(fireX, 3.2, fireZ);
    this.scene.add(fireLight);
    this.animatedProps.push((t) => {
      flame.scale.set(0.9 + Math.sin(t * 14) * 0.14, 0.85 + Math.cos(t * 11) * 0.2, 0.9 + Math.sin(t * 9) * 0.12);
      fireLight.intensity = 12 + Math.sin(t * 12) * 5;
    });
  }

  _buildStreetLamps() {
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x1d2330, metalness: 0.75, roughness: 0.32 });
    const glowMat = new THREE.MeshStandardMaterial({
      color: 0xffe8c2,
      emissive: 0xffb35c,
      emissiveIntensity: 2.0,
    });
    this.atmosphere.registerStreetLamp({ material: glowMat });

    // [x, z, rotY so arm reaches cleanly OVER the road!]
    const lampSpecs = [
      // Highway z=-80 (north curb at -70 -> arm points -Z = rotY PI/2)
      [-260, -70, Math.PI / 2], [-200, -70, Math.PI / 2], [-140, -70, Math.PI / 2],
      [-80, -70, Math.PI / 2], [-20, -70, Math.PI / 2], [28, -70, Math.PI / 2],
      [158, -70, Math.PI / 2], [210, -70, Math.PI / 2], [270, -70, Math.PI / 2],
      // Radotín N-S x=-120 (east curb at -110 -> arm points -X = rotY PI)
      [-110, -230, Math.PI], [-110, -170, Math.PI], [-110, -110, Math.PI],
      [-110, -20, Math.PI], [-110, 32, Math.PI], [-110, 165, Math.PI], [-110, 240, Math.PI],
      // Zbraslav Boulevard x=175 (west curb at 164 -> arm points +X = rotY 0)
      [164, -220, 0], [164, -150, 0], [164, -10, 0], [164, 50, 0], [164, 120, 0], [164, 240, 0],
      // Náměstí Osvoboditelů
      [-72, -48, 0], [-38, -48, Math.PI], [-72, -16, 0], [-38, -16, Math.PI],
    ];

    const poleGeo = new THREE.CylinderGeometry(0.11, 0.17, 7.6, 6);
    const armGeo = new THREE.BoxGeometry(1.5, 0.22, 0.34);
    const bulbGeo = new THREE.BoxGeometry(1.0, 0.14, 0.28);

    lampSpecs.forEach(([x, z, rotY], idx) => {
      const g = new THREE.Group();
      const pole = new THREE.Mesh(poleGeo, poleMat);
      pole.position.y = 3.8;
      const arm = new THREE.Mesh(armGeo, poleMat);
      arm.position.set(0.65, 7.55, 0);
      const bulb = new THREE.Mesh(bulbGeo, glowMat);
      bulb.position.set(0.85, 7.4, 0);
      g.add(pole, arm, bulb);
      g.position.set(x, 0, z);
      g.rotation.y = rotY;
      this.scene.add(g);

      // Calibrated physical r170 point lights on hero intersections (balanced warm pools!)
      if (idx % 3 === 0) {
        const pl = new THREE.PointLight(0xffb86c, 22, 32, 1.6);
        pl.position.set(x, 7.1, z);
        this.scene.add(pl);
        this.atmosphere.registerStreetLamp(null, pl);
      }
    });
  }

  _buildStuntRamps() {
    const rampMat = new THREE.MeshStandardMaterial({ color: 0x242b38, roughness: 0.56, metalness: 0.42 });
    const edgeMat = new THREE.MeshBasicMaterial({ color: 0x2ee6d6 });
    const chevronMat = new THREE.MeshBasicMaterial({ color: 0xff9e44 });

    for (const r of STUNT_RAMPS) {
      const group = new THREE.Group();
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

      const slopeLen = Math.hypot(r.length, r.height);
      const slopeAng = Math.atan2(r.height, r.length);
      for (const s of [-1, 1]) {
        const strip = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, slopeLen), edgeMat);
        strip.position.set(s * (r.width * 0.48), r.height * 0.5 + 0.14, 0);
        strip.rotation.x = -slopeAng;
        group.add(strip);
      }
      // Illuminated top launch lip stripe!
      const lip = new THREE.Mesh(new THREE.BoxGeometry(r.width * 0.9, 0.16, 0.5), chevronMat);
      lip.position.set(0, r.height + 0.08, r.length * 0.48);
      group.add(lip);

      group.position.set(r.x, 0, r.z);
      group.rotation.y = r.rotY;
      this.scene.add(group);
    }
  }

  _buildWorldPerimeter() {
    // Distant Prague hills ring
    const hillMat = new THREE.MeshStandardMaterial({ color: 0x24312d, roughness: 0.96 });
    for (let i = 0; i < 28; i++) {
      const ang = (i / 28) * Math.PI * 2;
      const dist = 540 + (i % 3) * 65;
      const h = 44 + (i % 5) * 24;
      const w = 135 + (i % 4) * 35;
      const m = new THREE.Mesh(new THREE.ConeGeometry(w, h, 8), hillMat);
      m.position.set(Math.cos(ang) * dist, h * 0.34 - 6, Math.sin(ang) * dist);
      this.scene.add(m);
    }

    // Iconic Prague skyline silhouette landmark: Žižkov-inspired TV Tower on the NE horizon!
    const tv = new THREE.Group();
    const steelMat = new THREE.MeshStandardMaterial({ color: 0xd9e2ec, roughness: 0.4, metalness: 0.5 });
    for (const [ox, oz] of [[0, 0], [-4, 3], [4, 3]]) {
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.8, 128, 8), steelMat);
      shaft.position.set(ox, 64, oz);
      tv.add(shaft);
    }
    for (const py of [58, 84, 108]) {
      const pod = new THREE.Mesh(new THREE.BoxGeometry(16, 5.2, 10), steelMat);
      pod.position.set(0, py, 1);
      tv.add(pod);
    }
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(1.6, 8, 8), new THREE.MeshBasicMaterial({ color: 0xff2b48 }));
    beacon.position.set(0, 142, 0);
    tv.add(beacon);
    const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.7, 26, 6), steelMat);
    ant.position.set(0, 130, 0);
    tv.add(ant);
    tv.position.set(345, 0, -455);
    this.scene.add(tv);
    this.animatedProps.push((t) => {
      beacon.visible = Math.sin(t * 3.2) > -0.2;
    });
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
