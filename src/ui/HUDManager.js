import { RIVERS, ROADS, BRIDGES, LANDMARKS, getDistrictName } from '../world/WorldConfig.js';
import { TIME_PRESETS } from '../engine/AtmosphereSystem.js';

export class HUDManager {
  constructor() {
    this.$ = (id) => document.getElementById(id);

    this.radarCanvas = this.$('radar-canvas');
    this.radarCtx = this.radarCanvas ? this.radarCanvas.getContext('2d') : null;
    this.fullMapCanvas = this.$('full-map-canvas');
    this.fullMapCtx = this.fullMapCanvas ? this.fullMapCanvas.getContext('2d') : null;
    this.mapOpen = false;

    this._lastDistrict = '';
    this._districtTimer = 0;
    this._toastTimer = 0;
    this._bannerTimer = 0;
    this._radioTimer = 0;
    this._wheelOpen = false;
  }

  toast(msg, duration = 4.2) {
    const el = this.$('hud-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    this._toastTimer = duration;
  }

  showRadioToast(station) {
    const el = this.$('radio-toast');
    if (!el) return;
    el.innerHTML = `<span class="rt-dot" style="background:${station.color}"></span><b>${station.name}</b> <span class="rt-sub">${station.freq} • ${station.genre}</span>`;
    el.classList.add('show');
    this._radioTimer = 3.2;
  }

  showMissionPassed(title, reward) {
    const el = this.$('cinematic-banner');
    if (!el) return;
    el.className = 'cinematic-banner passed show';
    el.innerHTML = `<div class="cb-tag">MISE SPLNĚNA</div><div class="cb-title">${title}</div><div class="cb-sub">+ ${reward.toLocaleString('cs-CZ')} Kč</div>`;
    this._bannerTimer = 4.2;
  }

  showStatusScreen(type, onRespawn) {
    const el = this.$('status-screen');
    if (!el) return;
    el.className = `status-screen show ${type}`;
    el.innerHTML =
      type === 'wasted'
        ? `<div class="ss-word">ZEMŘEL JSI</div><div class="ss-sub">Nemocnice Radotín • Ošetření -500 Kč</div><button class="btn-primary" id="ss-respawn">POKRAČOVAT</button>`
        : `<div class="ss-word">ZATČEN</div><div class="ss-sub">Policie ČR Praha-západ • Kauce -600 Kč</div><button class="btn-primary" id="ss-respawn">PROPUSTIT NA KAUCI</button>`;
    const btn = document.getElementById('ss-respawn');
    if (btn) btn.onclick = () => { el.classList.remove('show'); onRespawn?.(); };
  }

  setMapOpen(val, input) {
    this.mapOpen = val;
    this.$('map-overlay')?.classList.toggle('show', val);
    input?.setUIBlocked(val);
  }

  updateWeaponWheel(open, weaponSystem) {
    const el = this.$('weapon-wheel');
    const ring = this.$('ww-ring');
    const center = this.$('ww-center');
    if (!el || !ring || !center) return;
    if (open !== this._wheelOpen) {
      this._wheelOpen = open;
      el.classList.toggle('show', open);
      if (open) {
        const positions = [
          [170, 26],  // top
          [306, 170], // right
          [170, 314], // bottom
          [34, 170],  // left
        ];
        ring.innerHTML = weaponSystem.arsenal
          .map((w, idx) => {
            const [lx, ly] = positions[idx];
            return `<button class="ww-slot ${idx === weaponSystem.currentIndex ? 'active' : ''} ${w.unlocked ? '' : 'locked'}" style="left:${lx}px;top:${ly}px" data-idx="${idx}">
              <span class="ww-ico">${w.icon}</span>
              <span class="ww-name">${w.name}</span>
              <span class="ww-ammo">${w.unlocked ? (w.magSize ? `${w.mag}/${w.reserveAmmo}` : '∞') : `${w.price} Kč`}</span>
            </button>`;
          })
          .join('');
        const cur = weaponSystem.current;
        center.innerHTML = `
          <div class="ww-c-title">${cur.name}</div>
          <div class="ww-stat">DMG <i><b style="width:${cur.dmgStat}%"></b></i></div>
          <div class="ww-stat">ROF <i><b style="width:${cur.rofStat}%"></b></i></div>
          <div class="ww-stat">DOS <i><b style="width:${cur.rngStat}%"></b></i></div>
        `;
        ring.querySelectorAll('.ww-slot').forEach((btn) => {
          btn.onclick = () => {
            weaponSystem.select(Number(btn.dataset.idx));
            this._wheelOpen = false;
            this.updateWeaponWheel(true, weaponSystem);
          };
        });
      }
    }
  }

  update(dt, { player, vehicleSystem, weaponSystem, aiSystem, missionSystem, audio, engine, atmosphere, isTouch }) {
    if (this._toastTimer > 0) {
      this._toastTimer -= dt;
      if (this._toastTimer <= 0) this.$('hud-toast')?.classList.remove('show');
    }
    if (this._bannerTimer > 0) {
      this._bannerTimer -= dt;
      if (this._bannerTimer <= 0) this.$('cinematic-banner')?.classList.remove('show');
    }
    if (this._radioTimer > 0) {
      this._radioTimer -= dt;
      if (this._radioTimer <= 0) this.$('radio-toast')?.classList.remove('show');
    }

    const cashEl = this.$('hud-cash');
    if (cashEl) cashEl.textContent = `${Math.floor(player.cash).toLocaleString('cs-CZ')} Kč`;

    const charEl = this.$('hud-char');
    if (charEl) charEl.textContent = player.activeChar.spec.name.toUpperCase();

    const envEl = this.$('hud-env');
    if (envEl) {
      const clk = TIME_PRESETS[atmosphere.currentPresetId]?.clock || '19:42';
      envEl.textContent = `${clk} • ${atmosphere.weather === 'rain' ? 'DÉŠŤ' : 'JASNO'}`;
    }

    const fpsEl = this.$('hud-fps');
    if (fpsEl) fpsEl.textContent = `${engine.fps} FPS`;

    const starsEl = this.$('hud-stars');
    if (starsEl) {
      const w = aiSystem.wantedLevel;
      starsEl.classList.toggle('chased', w > 0);
      starsEl.innerHTML = [1, 2, 3, 4, 5].map((i) => `<span class="star ${i <= w ? 'lit' : ''}">★</span>`).join('');
    }

    const w = weaponSystem.current;
    const wEl = this.$('hud-weapon');
    if (wEl) {
      wEl.innerHTML = `<span>${w.icon}</span><span>${w.name}</span><span class="w-ammo">${
        weaponSystem.reloading > 0 ? 'PŘEBÍJÍM...' : w.magSize > 0 ? `${w.mag}/${w.reserveAmmo}` : 'MELEE'
      }</span>`;
    }

    // Drift combo badge!
    const driftEl = this.$('hud-drift');
    if (driftEl) {
      const pts = vehicleSystem.driftScore;
      driftEl.classList.toggle('show', pts >= 80);
      if (pts >= 80) driftEl.textContent = `DRIFT  +${pts.toLocaleString('cs-CZ')}`;
    }

    // Vitals
    if (this.$('bar-hp')) this.$('bar-hp').style.width = `${Math.max(0, Math.min(100, player.hp))}%`;
    if (this.$('bar-armor')) this.$('bar-armor').style.width = `${Math.max(0, Math.min(100, player.armor))}%`;
    if (this.$('bar-stamina')) this.$('bar-stamina').style.width = `${Math.max(0, Math.min(100, player.stamina))}%`;

    // Arrest progress
    const arrestEl = this.$('arrest-warn');
    if (arrestEl) {
      arrestEl.classList.toggle('show', aiSystem.arrestProgress > 2);
      const fill = this.$('arrest-fill');
      if (fill) fill.style.width = `${aiSystem.arrestProgress}%`;
    }

    // Active Mission bar
    const misEl = this.$('hud-mission');
    if (misEl) {
      const m = missionSystem.activeMission;
      if (m) {
        const dist = Math.round(Math.hypot(player.position.x - m.targetPos.x, player.position.z - m.targetPos.z));
        const timeStr = m.timer !== undefined ? ` • ${Math.ceil(m.timer)}s` : '';
        misEl.innerHTML = `<span class="m-dot" style="background:${m.color}"></span><span>${m.objectiveText}</span><span class="m-meta">${dist} m${timeStr}</span>`;
        misEl.classList.add('show');
      } else misEl.classList.remove('show');
    }

    // District stamp
    const distName = getDistrictName(player.position.x, player.position.z);
    if (distName !== this._lastDistrict) {
      this._lastDistrict = distName;
      const dEl = this.$('district-banner');
      if (dEl) { dEl.textContent = distName; dEl.classList.add('show'); this._districtTimer = 3.0; }
    }
    if (this._districtTimer > 0) {
      this._districtTimer -= dt;
      if (this._districtTimer <= 0) this.$('district-banner')?.classList.remove('show');
    }

    // Dynamic crosshair + reload arc
    const cross = this.$('crosshair');
    if (cross) {
      const showCross = !player.vehicle && w.id !== 'fists' && !player.dead && !player.busted;
      cross.classList.toggle('show', showCross);
      cross.classList.toggle('aim', player.aiming);
      cross.classList.toggle('hit', weaponSystem.hitmarkerTimer > 0);
      cross.classList.toggle('reloading', weaponSystem.reloading > 0);
      const arc = this.$('ch-reload-arc');
      if (arc && weaponSystem.reloading > 0) {
        arc.style.strokeDashoffset = String(94.2 * (1 - weaponSystem.reloadProgress));
      }
    }

    // Luxury SVG Arc Speedometer
    const speedo = this.$('hud-speedo');
    if (speedo) {
      const veh = player.vehicle;
      speedo.classList.toggle('show', !!veh);
      if (veh) {
        const kmh = Math.round(veh.speed * 3.6);
        const gear = veh.spec.isBoat ? 'W' : kmh < 28 ? 1 : kmh < 62 ? 2 : kmh < 105 ? 3 : kmh < 148 ? 4 : veh.speed > 55 ? 6 : 5;
        this.$('sp-kmh').textContent = String(kmh).padStart(3, '0');
        this.$('sp-unit').textContent = veh.spec.isBoat ? 'UZLŮ / KM' : 'KM/H';
        this.$('sp-gear').textContent = veh.spec.isBoat ? 'BOAT' : `G${gear}`;
        this.$('sp-name').textContent = veh.spec.name;
        this.$('sp-nitro-fill').style.width = `${veh.nitro}%`;
        this.$('sp-radio').textContent = `📻 ${audio.getStation().name}`;

        const arcFill = this.$('sp-arc-fill');
        if (arcFill) {
          const frac = Math.min(1, kmh / (veh.spec.maxSpeed * 3.6 * 1.15));
          arcFill.style.strokeDashoffset = String(151 * (1 - frac));
          arcFill.style.stroke = veh.usingNitro ? '#2ee6d6' : kmh > 180 ? '#ff4b8b' : '#ff9e44';
        }
      }
    }

    // Contextual interaction prompt
    const promptEl = this.$('interact-prompt');
    if (promptEl) {
      if (!player.vehicle) {
        const nearCar = player.vehicleSystem.findNearestVehicle(player.position, 6.2);
        if (nearCar) {
          promptEl.textContent = `[F] Nastoupit — ${nearCar.spec.name}`;
          promptEl.classList.add('show');
        } else promptEl.classList.remove('show');
      } else promptEl.classList.remove('show');
    }

    if (isTouch) {
      this.$('touch-foot')?.classList.toggle('hidden', !!player.vehicle);
      this.$('touch-car')?.classList.toggle('hidden', !player.vehicle);
    }

    this._renderRadar(player, aiSystem, missionSystem);
    if (this.mapOpen) this._renderFullMap(player, aiSystem, missionSystem);
  }

  _drawMapGeometry(ctx, toM, scale) {
    // Rivers
    ctx.fillStyle = '#184b6e';
    const [vx1, vz1] = toM(RIVERS.vltava.xMin, RIVERS.vltava.zMin);
    ctx.fillRect(vx1, vz1, (RIVERS.vltava.xMax - RIVERS.vltava.xMin) * scale, (RIVERS.vltava.zMax - RIVERS.vltava.zMin) * scale);
    const [bx1, bz1] = toM(RIVERS.berounka.xMin, RIVERS.berounka.zMin);
    ctx.fillRect(bx1, bz1, (RIVERS.berounka.xMax - RIVERS.berounka.xMin) * scale, (RIVERS.berounka.zMax - RIVERS.berounka.zMin) * scale);

    // Biotop lagoon
    const [bioX, bioZ] = toM(RIVERS.biotop.x, RIVERS.biotop.z);
    ctx.fillStyle = '#20bfb0';
    ctx.beginPath();
    ctx.ellipse(bioX, bioZ, RIVERS.biotop.radiusX * scale, RIVERS.biotop.radiusZ * scale, 0, 0, Math.PI * 2);
    ctx.fill();

    // Split Roads
    ctx.strokeStyle = '#3b4558';
    ctx.lineCap = 'round';
    for (const r of ROADS) {
      const [x1, z1] = toM(r.x1, r.z1);
      const [x2, z2] = toM(r.x2, r.z2);
      ctx.lineWidth = Math.max(3.5, r.width * scale * 0.85);
      ctx.beginPath();
      ctx.moveTo(x1, z1);
      ctx.lineTo(x2, z2);
      ctx.stroke();
    }

    // Bridges
    ctx.strokeStyle = '#a8b4c9';
    for (const b of BRIDGES) {
      ctx.lineWidth = Math.max(5, b.width * scale * 0.9);
      ctx.beginPath();
      if (b.axis === 'x') {
        const [x1, z1] = toM(b.xMin, b.zCenter);
        const [x2, z2] = toM(b.xMax, b.zCenter);
        ctx.moveTo(x1, z1); ctx.lineTo(x2, z2);
      } else {
        const [x1, z1] = toM(b.xCenter, b.zMin);
        const [x2, z2] = toM(b.xCenter, b.zMax);
        ctx.moveTo(x1, z1); ctx.lineTo(x2, z2);
      }
      ctx.stroke();
    }
  }

  _renderRadar(player, aiSystem, missionSystem) {
    const ctx = this.radarCtx;
    if (!ctx) return;
    const W = this.radarCanvas.width;
    const H = this.radarCanvas.height;
    const cx = W * 0.5;
    const cy = H * 0.5;
    const scale = 0.45;

    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#121822';
    ctx.fillRect(0, 0, W, H);

    const px = player.position.x;
    const pz = player.position.z;
    const heading = player.camYaw;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(heading);
    const toM = (wx, wz) => [(wx - px) * scale, (wz - pz) * scale];
    this._drawMapGeometry(ctx, toM, scale);

    const gps = missionSystem.getActiveGPS();
    if (gps) {
      const [gx, gz] = toM(gps.x, gps.z);
      ctx.strokeStyle = gps.color || '#ffd166';
      ctx.lineWidth = 2.5;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(gx, gz);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = gps.color || '#ffd166';
      ctx.beginPath();
      ctx.arc(gx, gz, 5, 0, Math.PI * 2);
      ctx.fill();
    }

    for (const lm of LANDMARKS) {
      const [lx, lz] = toM(lm.x, lm.z);
      ctx.fillStyle = lm.color;
      ctx.beginPath();
      ctx.arc(lx, lz, lm.isPayNSpray || lm.isWeaponShop ? 4.2 : 2.8, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = '#c88d55';
    for (const b of aiSystem.boars) {
      if (!b.alive) continue;
      const [bx, bz] = toM(b.group.position.x, b.group.position.z);
      ctx.beginPath();
      ctx.arc(bx, bz, b.isMissionBoar ? 4 : 2.2, 0, Math.PI * 2);
      ctx.fill();
    }

    const policeRed = Math.floor(performance.now() / 160) % 2 === 0;
    for (const cop of aiSystem.policeCars) {
      const [cx2, cz2] = toM(cop.root.position.x, cop.root.position.z);
      ctx.fillStyle = policeRed ? '#ff2a55' : '#2ea0ff';
      ctx.beginPath();
      ctx.arc(cx2, cz2, 5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Player chevron
    ctx.fillStyle = '#fff';
    ctx.strokeStyle = '#070a10';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 7);
    ctx.lineTo(cx + 5.5, cy + 5.5);
    ctx.lineTo(cx, cy + 2.5);
    ctx.lineTo(cx - 5.5, cy + 5.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    this.$('radar-wrap')?.classList.toggle('wanted', aiSystem.wantedLevel > 0);
  }

  _renderFullMap(player, aiSystem, missionSystem) {
    const ctx = this.fullMapCtx;
    const canvas = this.fullMapCanvas;
    if (!ctx || !canvas) return;
    const W = canvas.width;
    const H = canvas.height;
    const scale = 0.92;
    const toM = (wx, wz) => [W * 0.5 + wx * scale, H * 0.5 + wz * scale * 0.72];

    ctx.fillStyle = '#0d131d';
    ctx.fillRect(0, 0, W, H);
    this._drawMapGeometry(ctx, toM, scale * 0.85);

    ctx.font = '700 11px "Space Grotesk", sans-serif';
    for (const lm of LANDMARKS) {
      const [lx, lz] = toM(lm.x, lm.z);
      ctx.fillStyle = lm.color;
      ctx.beginPath();
      ctx.arc(lx, lz, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#eef2fa';
      ctx.fillText(lm.name, lx + 9, lz + 4);
    }

    const gps = missionSystem.getActiveGPS();
    if (gps) {
      const [gx, gz] = toM(gps.x, gps.z);
      ctx.strokeStyle = gps.color || '#ffd166';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(gx, gz, 10, 0, Math.PI * 2);
      ctx.stroke();
    }

    const [px, pz] = toM(player.position.x, player.position.z);
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#ff4b8b';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(px, pz, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#c88d55';
    for (const b of aiSystem.boars) {
      if (!b.alive) continue;
      const [bx, bz] = toM(b.group.position.x, b.group.position.z);
      ctx.beginPath();
      ctx.arc(bx, bz, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }

    const policeRed = Math.floor(performance.now() / 160) % 2 === 0;
    for (const cop of aiSystem.policeCars) {
      const [cx2, cz2] = toM(cop.root.position.x, cop.root.position.z);
      ctx.fillStyle = policeRed ? '#ff2a55' : '#2ea0ff';
      ctx.beginPath();
      ctx.arc(cx2, cz2, 5.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  /** Converts click on full-map canvas into world (x, z) coordinates */
  mapClickToWorld(clientX, clientY) {
    const canvas = this.fullMapCanvas;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;
    const scale = 0.92;
    return {
      x: (x - canvas.width * 0.5) / scale,
      z: (y - canvas.height * 0.5) / (scale * 0.72),
    };
  }
}
