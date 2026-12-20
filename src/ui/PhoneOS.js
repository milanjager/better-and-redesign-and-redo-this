import { LANDMARKS } from '../world/WorldConfig.js';
import { MISSIONS } from '../gameplay/MissionSystem.js';
import { RADIO_STATIONS } from '../engine/AudioEngine.js';
import { TIME_PRESETS } from '../engine/AtmosphereSystem.js';
import { VEHICLE_TYPES } from '../gameplay/VehicleSystem.js';

/**
 * PhoneOS — GTA VI-inspired "iSoutok OS" Smartphone Overlay.
 * Houses Missions (Zakázky), GPS & Fast-Travel, Garage (Call Car),
 * Weapon Shop (Zbraně u Alberta), Radio Tuner, Character Switch, and Graphics/Time Settings.
 */
export class PhoneOS {
  constructor(deps) {
    this.deps = deps;
    this.open = false;
    this.activeTab = 'missions';
    this.el = document.getElementById('phone-os');
    this.bodyEl = document.getElementById('phone-body');
    this.tabsEl = document.getElementById('phone-tabs');

    this._bindTabs();
  }

  _bindTabs() {
    if (!this.tabsEl) return;
    this.tabsEl.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.onclick = () => {
        this.activeTab = btn.dataset.tab;
        this.deps.audio.playUIClick();
        this.render();
      };
    });
    const closeBtn = document.getElementById('phone-close');
    if (closeBtn) closeBtn.onclick = () => this.setOpen(false);
  }

  toggle(tab = null) {
    if (tab) this.activeTab = tab;
    this.setOpen(!this.open);
  }

  openTab(tab) {
    this.activeTab = tab;
    this.setOpen(true);
  }

  setOpen(val) {
    this.open = val;
    if (this.el) this.el.classList.toggle('show', val);
    this.deps.input.setUIBlocked(val);
    if (val) this.render();
  }

  render() {
    if (!this.bodyEl) return;
    const { player, missionSystem, weaponSystem, vehicleSystem, audio, atmosphere, engine, hud } = this.deps;

    // Highlight active tab
    this.tabsEl?.querySelectorAll('[data-tab]').forEach((b) => {
      b.classList.toggle('active', b.dataset.tab === this.activeTab);
    });

    const clockEl = document.getElementById('phone-clock');
    if (clockEl) {
      clockEl.textContent = `${TIME_PRESETS[atmosphere.currentPresetId]?.clock || '19:42'} • SOUTOK 5G`;
    }

    if (this.activeTab === 'missions') {
      const active = missionSystem.activeMission;
      this.bodyEl.innerHTML = `
        <div class="ph-sec-title">ZAKÁZKY & MISE</div>
        ${
          active
            ? `<div class="ph-card active-mis">
                <div class="ph-c-top"><b>${active.def.icon} ${active.def.title}</b><span class="ph-badge">AKTIVNÍ</span></div>
                <p>${active.objectiveText}</p>
                <button class="ph-btn danger" id="ph-cancel-mis">Zrušit misi</button>
              </div>`
            : ''
        }
        ${MISSIONS.map((m) => {
          const done = missionSystem.completedIds.has(m.id);
          return `
            <div class="ph-card">
              <div class="ph-c-top"><b>${m.icon} ${m.title}</b><span class="ph-money">${m.reward.toLocaleString('cs-CZ')} Kč</span></div>
              <div class="ph-sub">${m.giver} ${done ? '• ✓ Splněno' : ''}</div>
              <p>${m.desc}</p>
              <button class="ph-btn primary" data-start-mis="${m.id}">Přijmout zakázku</button>
            </div>`;
        }).join('')}
      `;

      const cancelBtn = document.getElementById('ph-cancel-mis');
      if (cancelBtn) {
        cancelBtn.onclick = () => {
          missionSystem.cancelMission();
          this.render();
        };
      }
      this.bodyEl.querySelectorAll('[data-start-mis]').forEach((b) => {
        b.onclick = () => {
          missionSystem.startMission(b.dataset.startMis);
          this.setOpen(false);
        };
      });
    } else if (this.activeTab === 'map') {
      this.bodyEl.innerHTML = `
        <div class="ph-sec-title">SOUTOK GPS & FAST TRAVEL</div>
        <div class="ph-sub">Skryté balíčky: ${missionSystem.foundPackages.size} / 10</div>
        ${LANDMARKS.map(
          (lm) => `
          <div class="ph-row">
            <div><b>${lm.icon} ${lm.name}</b><div class="ph-sub">${lm.district}</div></div>
            <div class="ph-row-acts">
              <button class="ph-btn mini" data-gps="${lm.id}">GPS</button>
              <button class="ph-btn mini primary" data-tp="${lm.id}">Jet</button>
            </div>
          </div>`
        ).join('')}
      `;
      this.bodyEl.querySelectorAll('[data-gps]').forEach((b) => {
        b.onclick = () => {
          const lm = LANDMARKS.find((l) => l.id === b.dataset.gps);
          if (lm) missionSystem.setWaypoint(lm.x, lm.z, lm.name);
          this.setOpen(false);
        };
      });
      this.bodyEl.querySelectorAll('[data-tp]').forEach((b) => {
        b.onclick = () => {
          const lm = LANDMARKS.find((l) => l.id === b.dataset.tp);
          if (lm) {
            player.teleportTo(lm.x, lm.z + 6);
            hud.toast(`⚡ Rychlý přesun: ${lm.name}`);
          }
          this.setOpen(false);
        };
      });
    } else if (this.activeTab === 'garage') {
      const cars = ['vltava_gt', 'rado_rs', 'zbraslav_v8', 'klapice_4x4', 'policie'];
      this.bodyEl.innerHTML = `
        <div class="ph-sec-title">GARÁŽ — PŘIVOLAT AUTO</div>
        <div class="ph-sub">Doručeno ihned k tvé poloze</div>
        ${cars
          .map((id) => {
            const c = VEHICLE_TYPES[id];
            return `
              <div class="ph-row">
                <div><b>🚗 ${c.name}</b><div class="ph-sub">${c.category} • Max ${Math.round(c.maxSpeed * 3.6)} km/h</div></div>
                <button class="ph-btn mini primary" data-spawn-car="${id}">Přivolat</button>
              </div>`;
          })
          .join('')}
        <div class="ph-sec-title" style="margin-top:14px">ZBRANĚ U ALBERTA</div>
        <div class="ph-row">
          <div><b>🔥 Tactical 12G Brokovnice</b><div class="ph-sub">2 500 Kč</div></div>
          <button class="ph-btn mini primary" data-buy="shotgun">Koupit</button>
        </div>
        <div class="ph-row">
          <div><b>🛡 Neprůstřelná vesta + HP</b><div class="ph-sub">800 Kč</div></div>
          <button class="ph-btn mini" data-buy="armor">Koupit</button>
        </div>
        <div class="ph-row">
          <div><b>🔫 Doplnit munici všech zbraní</b><div class="ph-sub">500 Kč</div></div>
          <button class="ph-btn mini" data-buy="ammo">Koupit</button>
        </div>
      `;
      this.bodyEl.querySelectorAll('[data-spawn-car]').forEach((b) => {
        b.onclick = () => {
          const p = player.position;
          const veh = vehicleSystem.spawnVehicle(b.dataset.spawnCar, p.x + 4.5, p.z + 2, player.activeChar.yaw);
          if (player.vehicle) player.exitVehicle();
          player.enterVehicle(veh);
          hud.toast(`🚗 Přistaveno: ${veh.spec.name}`);
          this.setOpen(false);
        };
      });
      this.bodyEl.querySelectorAll('[data-buy]').forEach((b) => {
        b.onclick = () => {
          missionSystem.buyWeaponShopItem(b.dataset.buy);
          this.render();
        };
      });
    } else if (this.activeTab === 'settings') {
      const curStation = audio.getStation().id;
      this.bodyEl.innerHTML = `
        <div class="ph-sec-title">DUÁLNÍ POSTAVY (GTA VI)</div>
        <div class="ph-card">
          <div class="ph-c-top"><b>Aktivní: ${player.activeChar.spec.name}</b><span class="ph-sub">${player.activeChar.spec.role}</span></div>
          <button class="ph-btn primary" id="ph-switch-char">Přepnout na ${player.activeId === 'marek' ? 'Kláru (Zbraslav)' : 'Marka (Radotín)'} [TAB]</button>
        </div>

        <div class="ph-sec-title">ATMOSFÉRA & DENNÍ DOBA</div>
        <div class="ph-grid">
          ${Object.values(TIME_PRESETS)
            .map(
              (p) =>
                `<button class="ph-btn ${atmosphere.currentPresetId === p.id ? 'primary' : ''}" data-time="${p.id}">${p.label}</button>`
            )
            .join('')}
        </div>

        <div class="ph-sec-title">AUTORÁDIO LIVE</div>
        <div class="ph-grid">
          ${RADIO_STATIONS.map(
            (st) =>
              `<button class="ph-btn ${curStation === st.id ? 'primary' : ''}" data-radio="${st.id}">${st.name}</button>`
          ).join('')}
        </div>

        <div class="ph-sec-title">GRAFIKA ENGINE (PBR + BLOOM)</div>
        <div class="ph-grid">
          <button class="ph-btn ${engine.quality === 'ultra' ? 'primary' : ''}" data-q="ultra">ULTRA</button>
          <button class="ph-btn ${engine.quality === 'high' ? 'primary' : ''}" data-q="high">HIGH</button>
          <button class="ph-btn ${engine.quality === 'performance' ? 'primary' : ''}" data-q="performance">MOBILE FAST</button>
          <button class="ph-btn" id="ph-mute">${audio.muted ? '🔇 Zvuk VYP' : '🔊 Zvuk ZAP'}</button>
        </div>
      `;

      const sw = document.getElementById('ph-switch-char');
      if (sw) {
        sw.onclick = () => {
          this.setOpen(false);
          const next = player.switchProtagonist();
          if (next) hud.toast(`⚡ Přepínám na: ${next.name} (${next.role})`);
        };
      }
      this.bodyEl.querySelectorAll('[data-time]').forEach((b) => {
        b.onclick = () => {
          atmosphere.applyPreset(b.dataset.time);
          this.render();
        };
      });
      this.bodyEl.querySelectorAll('[data-radio]').forEach((b) => {
        b.onclick = () => {
          const st = audio.setStationById(b.dataset.radio);
          hud.showRadioToast(st);
          this.render();
        };
      });
      this.bodyEl.querySelectorAll('[data-q]').forEach((b) => {
        b.onclick = () => {
          engine.applyQuality(b.dataset.q);
          this.render();
        };
      });
      const muteBtn = document.getElementById('ph-mute');
      if (muteBtn) {
        muteBtn.onclick = () => {
          audio.setMuted(!audio.muted);
          this.render();
        };
      }
    }
  }
}
