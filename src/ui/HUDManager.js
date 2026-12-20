import { RIVERS, ROADS, BRIDGES, LANDMARKS, getDistrictName } from '../world/WorldConfig.js';

/**
 * HUDManager — GTA VI-Inspired Live HUD, Rotating Canvas Radar Minimap,
 * Speedometer, Weapon Wheel, Wanted Stars, Mission Objectives, Toasts & Banners.
 */
export class HUDManager {
  constructor(callbacks = {}) {
    this.cb = callbacks;
    this.$ = (id) => document.getElementById(id);

    this.radarCanvas = this.$('radar-canvas');
    this.radarCtx = this.radarCanvas ? this.radarCanvas.getContext('2d') : null;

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
    if (btn) {
      btn.onclick = () => {
        el.classList.remove('show');
        onRespawn?.();
      };
    }
  }

  hideStatusScreen() {
    const el = this.$('status-screen');
    if (el) el.classList.remove('show');
  }

  updateWeaponWheel(open, weaponSystem) {
    const el = this.$('weapon-wheel');
    if (!el) return;
    if (open !== this._wheelOpen) {
      this._wheelOpen = open;
      el.classList.toggle('show', open);
      if (open) {
        el.innerHTML = weaponSystem.arsenal
          .map(
            (w, idx) => `
          <button class="ww-slot ${idx === weaponSystem.currentIndex ? 'active' : ''} ${w.unlocked ? '' : 'locked'}" data-idx="${idx}">
            <span class="ww-ico">${w.icon}</span>
            <span class="ww-name">${w.name}</span>
            <span class="ww-ammo">${w.unlocked ? (w.magSize ? `${w.mag}/${w.reserveAmmo}` : '∞') : `${w.price} Kč`}</span>
          </button>`
          )
          .join('');
        el.querySelectorAll('.ww-slot').forEach((btn) => {
          btn.onclick = () => {
            weaponSystem.select(Number(btn.dataset.idx));
          };
        });
      }
    }
  }

  update(dt, { player, weaponSystem, aiSystem, missionSystem, audio, engine, atmosphere, isTouch }) {
    // Timers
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

    // Top-right cash, protagonist, wanted stars, weapon & FPS
    const cashEl = this.$('hud-cash');
    if (cashEl) cashEl.textContent = `${Math.floor(player.cash).toLocaleString('cs-CZ')} Kč`;

    const charEl = this.$('hud-char');
    if (charEl) charEl.textContent = player.activeChar.spec.name.toUpperCase();

    const fpsEl = this.$('hud-fps');
    if (fpsEl) fpsEl.textContent = `${engine.fps} FPS • ${atmosphere.currentPresetId.toUpperCase()}`;

    const starsEl = this.$('hud-stars');
    if (starsEl) {
      const w = aiSystem.wantedLevel;
      starsEl.classList.toggle('chased', w > 0);
      let s = '';
      for (let i = 1; i <= 5; i++) {
        s += `<span class="star ${i <= w ? 'lit' : ''}">★</span>`;
      }
      starsEl.innerHTML = s;
    }

    // Weapon pill
    const w = weaponSystem.current;
    const wEl = this.$('hud-weapon');
    if (wEl) {
      wEl.innerHTML = `<span class="w-ico">${w.icon}</span><span class="w-name">${w.name}</span><span class="w-ammo">${
        weaponSystem.reloading > 0
          ? 'PŘEBÍJÍM...'
          : w.magSize > 0
          ? `${w.mag} / ${w.reserveAmmo}`
          : 'MELEE'
      }</span>`;
    }

    // Health & Armor bars below minimap
    const hpBar = this.$('bar-hp');
    const arBar = this.$('bar-armor');
    if (hpBar) hpBar.style.width = `${Math.max(0, Math.min(100, player.hp))}%`;
    if (arBar) arBar.style.width = `${Math.max(0, Math.min(100, player.armor))}%`;

    // Arrest progress warning
    const arrestEl = this.$('arrest-warn');
    if (arrestEl) {
      const showArrest = aiSystem.arrestProgress > 2;
      arrestEl.classList.toggle('show', showArrest);
      const fill = this.$('arrest-fill');
      if (fill) fill.style.width = `${aiSystem.arrestProgress}%`;
    }

    // Active Mission objective bar
    const misEl = this.$('hud-mission');
    if (misEl) {
      const m = missionSystem.activeMission;
      if (m) {
        const dist = Math.round(Math.hypot(player.position.x - m.targetPos.x, player.position.z - m.targetPos.z));
        const timeStr = m.timer !== undefined ? ` • ⏱ ${Math.ceil(m.timer)}s` : '';
        misEl.innerHTML = `<span class="m-dot" style="background:${m.color}"></span><span>${m.objectiveText}</span><span class="m-meta">${dist} m${timeStr}</span>`;
        misEl.classList.add('show');
      } else {
        misEl.classList.remove('show');
      }
    }

    // District Banner popup when entering a new Prague Confluence district
    const distName = getDistrictName(player.position.x, player.position.z);
    if (distName !== this._lastDistrict) {
      this._lastDistrict = distName;
      const dEl = this.$('district-banner');
      if (dEl) {
        dEl.textContent = distName;
        dEl.classList.add('show');
        this._districtTimer = 3.0;
      }
    }
    if (this._districtTimer > 0) {
      this._districtTimer -= dt;
      if (this._districtTimer <= 0) this.$('district-banner')?.classList.remove('show');
    }

    // Crosshair & Hitmarker (on foot with firearm)
    const cross = this.$('crosshair');
    if (cross) {
      const showCross = !player.vehicle && w.id !== 'fists' && !player.dead && !player.busted;
      cross.classList.toggle('show', showCross);
      cross.classList.toggle('aim', player.aiming);
      cross.classList.toggle('hit', weaponSystem.hitmarkerTimer > 0);
    }

    // Vehicle Speedometer / Nitro / Radio pill
    const speedo = this.$('hud-speedo');
    if (speedo) {
      const inCar = !!player.vehicle;
      speedo.classList.toggle('show', inCar);
      if (inCar) {
        const kmh = Math.round(player.vehicle.speed * 3.6);
        const gear = kmh < 28 ? 1 : kmh < 62 ? 2 : kmh < 105 ? 3 : kmh < 148 ? 4 : kmh < 192 ? 5 : 6;
        this.$('sp-kmh').textContent = String(kmh).padStart(3, '0');
        this.$('sp-gear').textContent = `G${gear}`;
        this.$('sp-name').textContent = player.vehicle.spec.name;
        this.$('sp-nitro-fill').style.width = `${player.vehicle.nitro}%`;
        const st = audio.getStation();
        this.$('sp-radio').textContent = `📻 ${st.name}`;
      }
    }

    // Contextual Interaction Prompt ("F — Nastoupit do Vltava GT")
    const promptEl = this.$('interact-prompt');
    if (promptEl) {
      if (!player.vehicle) {
        const nearCar = player.vehicleSystem.findNearestVehicle(player.position, 5.5);
        if (nearCar) {
          promptEl.textContent = `[F] Nastoupit — ${nearCar.spec.name}`;
          promptEl.classList.add('show');
        } else {
          promptEl.classList.remove('show');
        }
      } else {
        promptEl.classList.remove('show');
      }
    }

    // Contextual mobile touch buttons (foot vs car mode)
    if (isTouch) {
      this.$('touch-foot')?.classList.toggle('hidden', !!player.vehicle);
      this.$('touch-car')?.classList.toggle('hidden', !player.vehicle);
    }

    // Render GTA-style rotating 2D Minimap Radar!
    this._renderRadar(player, aiSystem, missionSystem);
  }

  _renderRadar(player, aiSystem, missionSystem) {
    const ctx = this.radarCtx;
    if (!ctx) return;
    const W = this.radarCanvas.width;
    const H = this.radarCanvas.height;
    const cx = W * 0.5;
    const cy = H * 0.5;
    const scale = 0.44; // pixels per meter

    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#141a24';
    ctx.fillRect(0, 0, W, H);

    const px = player.position.x;
    const pz = player.position.z;
    const heading = player.camYaw;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(heading);

    const toM = (wx, wz) => [(wx - px) * scale, (wz - pz) * scale];

    // Draw Rivers (Vltava, Berounka & Biotop)
    ctx.fillStyle = '#1d4d73';
    const [vx1, vz1] = toM(RIVERS.vltava.xMin, RIVERS.vltava.zMin);
    ctx.fillRect(vx1, vz1, (RIVERS.vltava.xMax - RIVERS.vltava.xMin) * scale, (RIVERS.vltava.zMax - RIVERS.vltava.zMin) * scale);

    const [bx1, bz1] = toM(RIVERS.berounka.xMin, RIVERS.berounka.zMin);
    ctx.fillRect(bx1, bz1, (RIVERS.berounka.xMax - RIVERS.berounka.xMin) * scale, (RIVERS.berounka.zMax - RIVERS.berounka.zMin) * scale);

    // Biotop lagoon
    const [bioX, bioZ] = toM(RIVERS.biotop.x, RIVERS.biotop.z);
    ctx.fillStyle = '#24b8a6';
    ctx.beginPath();
    ctx.ellipse(bioX, bioZ, RIVERS.biotop.radiusX * scale, RIVERS.biotop.radiusZ * scale, 0, 0, Math.PI * 2);
    ctx.fill();

    // Draw Roads
    ctx.strokeStyle = '#3f495c';
    ctx.lineCap = 'round';
    for (const r of ROADS) {
      const [x1, z1] = toM(r.x1, r.z1);
      const [x2, z2] = toM(r.x2, r.z2);
      ctx.lineWidth = Math.max(4, r.width * scale * 0.85);
      ctx.beginPath();
      ctx.moveTo(x1, z1);
      ctx.lineTo(x2, z2);
      ctx.stroke();
    }

    // Draw Bridges highlighted in warm gold-grey
    ctx.strokeStyle = '#9aa6bd';
    for (const b of BRIDGES) {
      ctx.lineWidth = Math.max(5, b.width * scale * 0.9);
      ctx.beginPath();
      if (b.axis === 'x') {
        const [x1, z1] = toM(b.xMin, b.zCenter);
        const [x2, z2] = toM(b.xMax, b.zCenter);
        ctx.moveTo(x1, z1);
        ctx.lineTo(x2, z2);
      } else {
        const [x1, z1] = toM(b.xCenter, b.zMin);
        const [x2, z2] = toM(b.xCenter, b.zMax);
        ctx.moveTo(x1, z1);
        ctx.lineTo(x2, z2);
      }
      ctx.stroke();
    }

    // GPS Route Line to active mission or custom waypoint!
    const gps = missionSystem.getActiveGPS();
    if (gps) {
      const [gx, gz] = toM(gps.x, gps.z);
      ctx.strokeStyle = gps.color || '#ffd166';
      ctx.lineWidth = 3;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(gx, gz);
      ctx.stroke();
      ctx.setLineDash([]);

      // Target pulse dot
      ctx.fillStyle = gps.color || '#ffd166';
      ctx.beginPath();
      ctx.arc(gx, gz, 5.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Key Landmark dots (Lakovna, Weapon Shop, Marina, Station)
    for (const lm of LANDMARKS) {
      const [lx, lz] = toM(lm.x, lm.z);
      ctx.fillStyle = lm.color;
      ctx.beginPath();
      ctx.arc(lx, lz, lm.isPayNSpray || lm.isWeaponShop ? 4.2 : 2.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Wild Boars (brown blips)
    ctx.fillStyle = '#c88d55';
    for (const b of aiSystem.boars) {
      if (!b.alive) continue;
      const [bx, bz] = toM(b.group.position.x, b.group.position.z);
      ctx.beginPath();
      ctx.arc(bx, bz, b.isMissionBoar ? 4.2 : 2.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Flashing Police Interceptors!
    const policeRed = Math.floor(performance.now() / 160) % 2 === 0;
    for (const cop of aiSystem.policeCars) {
      const [cx2, cz2] = toM(cop.root.position.x, cop.root.position.z);
      ctx.fillStyle = policeRed ? '#ff2a55' : '#2ea0ff';
      ctx.beginPath();
      ctx.arc(cx2, cz2, 5, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();

    // Player center directional chevron
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#090d16';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 7);
    ctx.lineTo(cx + 5.5, cy + 5.5);
    ctx.lineTo(cx, cy + 2.5);
    ctx.lineTo(cx - 5.5, cy + 5.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Police flashing border glow on minimap when wanted!
    const radarWrap = this.$('radar-wrap');
    if (radarWrap) {
      radarWrap.classList.toggle('wanted', aiSystem.wantedLevel > 0);
    }
  }
}
