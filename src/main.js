import { EngineCore } from './engine/EngineCore.js';
import { TextureForge } from './engine/TextureForge.js';
import { AtmosphereSystem } from './engine/AtmosphereSystem.js';
import { ParticleSystem } from './engine/ParticleSystem.js';
import { AudioEngine } from './engine/AudioEngine.js';
import { SoutokWorld } from './world/SoutokWorld.js';
import { VehicleSystem } from './gameplay/VehicleSystem.js';
import { PlayerController } from './gameplay/PlayerController.js';
import { WeaponSystem } from './gameplay/WeaponSystem.js';
import { AISystem } from './gameplay/AISystem.js';
import { MissionSystem, MISSIONS } from './gameplay/MissionSystem.js';
import { InputManager } from './ui/InputManager.js';
import { HUDManager } from './ui/HUDManager.js';
import { PhoneOS } from './ui/PhoneOS.js';

const SAVE_KEY = 'soutok_vi_save_v2';

class SoutokVIGame {
  constructor() {
    this.canvas = document.getElementById('game-canvas');
    this.started = false;
    this.elapsed = 0;
    this._saveTimer = 0;

    // 1. Core PBR WebGL2 Engine
    this.engine = new EngineCore(this.canvas);
    this.textures = new TextureForge();
    this.atmosphere = new AtmosphereSystem(this.engine);
    this.particles = new ParticleSystem(this.engine.scene);
    this.audio = new AudioEngine();

    // 2. Rebuilt Prague Confluence World
    this.world = new SoutokWorld(this.engine.scene, this.textures, this.atmosphere);
    this.engine.refreshEnvironmentFromSky(this.atmosphere.sky);

    // 3. Gameplay Systems
    this.vehicleSystem = new VehicleSystem(this.engine.scene, this.world, this.particles, this.audio, this.textures);
    this.player = new PlayerController(this.engine.scene, this.engine.camera, this.world, this.vehicleSystem, this.engine, this.textures);
    this.weaponSystem = new WeaponSystem(this.engine.scene, this.engine.camera, this.player, this.particles, this.audio, this.engine);
    this.aiSystem = new AISystem(this.engine.scene, this.world, this.vehicleSystem, this.particles, this.audio);

    this.hud = new HUDManager();

    // Wire drift combo cash payout!
    this.vehicleSystem.onDriftBanked = (pts, cash) => {
      this.player.cash += cash;
      this.audio.playCashChime();
      this.hud.toast(`DRIFT ${pts.toLocaleString('cs-CZ')} bodů • +${cash.toLocaleString('cs-CZ')} Kč`);
    };

    this.missionSystem = new MissionSystem(
      this.engine.scene,
      this.player,
      this.vehicleSystem,
      this.weaponSystem,
      this.aiSystem,
      this.audio,
      {
        toast: (m) => this.hud.toast(m),
        onMissionPassed: (title, reward) => {
          this.hud.showMissionPassed(title, reward);
          this._saveProgress();
        },
        onOpenWeaponShop: () => {
          this.phone.openTab('shop');
          this.hud.toast('Vítej v Zbraně u Alberta!');
        },
      }
    );

    this.aiSystem.onWantedChanged = (stars, reason) => {
      this.hud.toast(`POLICIE ČR (${'★'.repeat(stars)})${reason ? ' — ' + reason : ''}`);
    };
    this.aiSystem.onWantedEvaded = () => {
      this.hud.toast('Policie ČR tě ztratila z dohledu!');
    };
    this.aiSystem.onBusted = () => {
      this.engine.setDesaturate(0.82);
      this.hud.showStatusScreen('busted', () => {
        this.aiSystem.clearWanted();
        this.player.respawn(600);
        this.missionSystem.cancelMission('Mise přerušena zatčením.');
      });
    };

    this.input = new InputManager(this.canvas, {
      onUserInteract: () => this.audio.unlock(),
      onToggleVehicle: () => {
        const changed = this.player.tryToggleVehicle();
        if (changed) {
          this.audio.playUIClick();
          if (this.player.vehicle) {
            this.hud.showRadioToast(this.audio.getStation());
            if (this.player.vehicle.spec.police) this.aiSystem.addWanted(2, 'Krádež vozu Policie ČR!');
            if (this.player.vehicle.spec.isBoat) this.hud.toast('Pluješ po Vltavě! [F] pro výstup na břeh.');
          }
        }
      },
      onTogglePhone: () => {
        if (!this.started) return;
        this.audio.unlock();
        if (this.hud.mapOpen) this.hud.setMapOpen(false, this.input);
        this.phone.toggle();
      },
      onToggleMap: () => {
        if (!this.started) return;
        this.audio.unlock();
        if (this.phone.open) this.phone.setOpen(false);
        this.hud.setMapOpen(!this.hud.mapOpen, this.input);
      },
      onCloseOverlays: () => {
        if (this.phone.open) this.phone.setOpen(false);
        if (this.hud.mapOpen) this.hud.setMapOpen(false, this.input);
      },
      onNextRadio: () => {
        if (this.player.vehicle) this.hud.showRadioToast(this.audio.nextStation(1));
      },
      onCycleTime: () => {
        const p = this.atmosphere.cyclePreset();
        this.hud.toast(`Atmosféra: ${p.label} (${p.clock})`);
        this._saveProgress();
      },
      onToggleWeather: () => {
        const w = this.atmosphere.toggleWeather();
        this.hud.toast(w === 'rain' ? 'Neonový déšť zapnut!' : 'Počasí: Jasno');
        this._saveProgress();
      },
      onSwitchChar: () => {
        const next = this.player.switchProtagonist();
        if (next) {
          this.audio.playUIClick();
          this.hud.toast(`Přepínám na: ${next.name} (${next.role})`);
        }
      },
      onSelectWeapon: (idx) => this.weaponSystem.select(idx),
    });

    this.phone = new PhoneOS({
      player: this.player,
      missionSystem: this.missionSystem,
      weaponSystem: this.weaponSystem,
      vehicleSystem: this.vehicleSystem,
      audio: this.audio,
      atmosphere: this.atmosphere,
      engine: this.engine,
      hud: this.hud,
      input: this.input,
      onResetSave: () => {
        localStorage.removeItem(SAVE_KEY);
        localStorage.removeItem('soutok_vi_save_v1');
        this.player.cash = 2500;
        this.missionSystem.completedIds.clear();
        this.missionSystem.foundPackages.clear();
        this.missionSystem.stuntCount = 0;
        this.hud.toast('Uložená hra byla resetována.');
      },
    });

    this._loadProgress();
    this._bindDOM();
    this._lastTime = performance.now();
    requestAnimationFrame((t) => this._loop(t));
  }

  _loadProgress() {
    try {
      const raw = localStorage.getItem(SAVE_KEY) || localStorage.getItem('soutok_vi_save_v1');
      if (!raw) return;
      const data = JSON.parse(raw);
      if (typeof data.cash === 'number') this.player.cash = data.cash;
      if (Array.isArray(data.completed)) data.completed.forEach((id) => this.missionSystem.completedIds.add(id));
      if (Array.isArray(data.packages)) data.packages.forEach((id) => this.missionSystem.foundPackages.add(id));
      if (typeof data.stunts === 'number') this.missionSystem.stuntCount = data.stunts;
      if (Array.isArray(data.weapons)) data.weapons.forEach((wid) => this.weaponSystem.unlockAndRefill(wid));
      if (data.timePreset) this.atmosphere.applyPreset(data.timePreset);
      if (data.weather) this.atmosphere.setWeather(data.weather);
      if (data.quality) this.engine.applyQuality(data.quality);
      if (data.radioId) this.audio.setStationById(data.radioId);

      const badge = document.getElementById('title-save-badge');
      if (badge) {
        badge.textContent = `${Math.floor(this.player.cash).toLocaleString('cs-CZ')} Kč • MISE ${this.missionSystem.completedIds.size}/${MISSIONS.length} • ${this.missionSystem.foundPackages.size}/10`;
      }
    } catch (_) {}
  }

  _saveProgress() {
    try {
      const data = {
        cash: Math.floor(this.player.cash),
        completed: [...this.missionSystem.completedIds],
        packages: [...this.missionSystem.foundPackages],
        stunts: this.missionSystem.stuntCount,
        weapons: this.weaponSystem.arsenal.filter((w) => w.unlocked).map((w) => w.id),
        timePreset: this.atmosphere.currentPresetId,
        weather: this.atmosphere.weather,
        quality: this.engine.quality,
        radioId: this.audio.getStation().id,
      };
      localStorage.setItem(SAVE_KEY, JSON.stringify(data));
    } catch (_) {}
  }

  _bindDOM() {
    const startBtn = document.getElementById('btn-play');
    const titleEl = document.getElementById('title-screen');
    const hudEl = document.getElementById('hud-root');

    document.querySelectorAll('[data-title-q]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.titleQ === this.engine.quality);
      btn.onclick = () => {
        this.engine.applyQuality(btn.dataset.titleQ);
        document.querySelectorAll('[data-title-q]').forEach((b) =>
          b.classList.toggle('active', b.dataset.titleQ === this.engine.quality)
        );
      };
    });

    document.querySelectorAll('[data-title-char]').forEach((btn) => {
      btn.onclick = () => {
        this.player.activeId = btn.dataset.titleChar;
        document.querySelectorAll('[data-title-char]').forEach((b) =>
          b.classList.toggle('active', b.dataset.titleChar === this.player.activeId)
        );
      };
    });

    startBtn?.addEventListener('click', () => {
      this.audio.unlock();
      this.audio.playMissionPassed();
      this.started = true;
      this.player.snapCameraToActive();
      titleEl?.classList.add('hidden');
      hudEl?.classList.add('active');
      this.input.setEnabled(true);
      this.hud.toast('Vítej v SOUTOK VI! [F] Auto/Člun • [M] Mapa • [P] iSoutok • [V] Déšť', 5.5);
    });

    // Quick HUD & Map triggers
    document.getElementById('hud-btn-phone')?.addEventListener('click', () => { this.audio.unlock(); this.phone.toggle(); });
    document.getElementById('hud-btn-map')?.addEventListener('click', () => {
      this.audio.unlock();
      if (this.phone.open) this.phone.setOpen(false);
      this.hud.setMapOpen(!this.hud.mapOpen, this.input);
    });
    document.getElementById('radar-wrap')?.addEventListener('click', () => {
      if (!this.started) return;
      this.audio.unlock();
      if (this.phone.open) this.phone.setOpen(false);
      this.hud.setMapOpen(true, this.input);
    });
    document.getElementById('map-close')?.addEventListener('click', () => this.hud.setMapOpen(false, this.input));
    document.getElementById('full-map-canvas')?.addEventListener('click', (e) => {
      const worldPt = this.hud.mapClickToWorld(e.clientX, e.clientY);
      if (worldPt) {
        this.missionSystem.setWaypoint(worldPt.x, worldPt.z, 'Vlastní bod');
        this.hud.setMapOpen(false, this.input);
      }
    });
    document.getElementById('hud-btn-time')?.addEventListener('click', () => {
      this.audio.unlock();
      const p = this.atmosphere.cyclePreset();
      this.hud.toast(`Atmosféra: ${p.label} (${p.clock})`);
    });
    document.getElementById('hud-btn-weather')?.addEventListener('click', () => {
      this.audio.unlock();
      const w = this.atmosphere.toggleWeather();
      this.hud.toast(w === 'rain' ? 'Neonový déšť zapnut!' : 'Počasí: Jasno');
    });
    document.getElementById('hud-btn-switch')?.addEventListener('click', () => {
      this.audio.unlock();
      const next = this.player.switchProtagonist();
      if (next) this.hud.toast(`Přepínám na: ${next.name}`);
    });

    const touchRoot = document.getElementById('touch-controls');
    if (this.input.isTouch && touchRoot) {
      touchRoot.classList.add('enabled');
      this.input.bindTouchUI(
        document.getElementById('touch-stick'),
        document.getElementById('touch-knob'),
        {
          fire: document.getElementById('tb-fire'),
          aim: document.getElementById('tb-aim'),
          jump: document.getElementById('tb-jump'),
          sprint: document.getElementById('tb-sprint'),
          gas: document.getElementById('tb-gas'),
          brake: document.getElementById('tb-brake'),
          drift: document.getElementById('tb-drift'),
          nitro: document.getElementById('tb-nitro'),
        }
      );
      const bindTap = (id, fn) => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('touchstart', (e) => { e.preventDefault(); this.audio.unlock(); fn(); }, { passive: false });
      };
      bindTap('tb-car-enter', () => this.input.cb.onToggleVehicle());
      bindTap('tb-car-exit', () => this.input.cb.onToggleVehicle());
      bindTap('tb-radio', () => this.input.cb.onNextRadio());
      bindTap('tb-weapon', () => {
        const nextIdx = (this.weaponSystem.currentIndex + 1) % this.weaponSystem.arsenal.length;
        this.weaponSystem.select(this.weaponSystem.arsenal[nextIdx].unlocked ? nextIdx : 0);
      });
    }
  }

  _loop(now) {
    requestAnimationFrame((t) => this._loop(t));
    const realDt = Math.min(0.05, (now - this._lastTime) / 1000);
    this._lastTime = now;

    this.engine.stepEffects(realDt);
    const dt = realDt * this.engine.timeScale;
    this.elapsed += dt;

    // 1. Live sweeping cinema camera over Lahovický most, Vltava riverboat & Zbraslav skyline!
    if (!this.started) {
      const ang = this.elapsed * 0.1;
      const cx = 148 + Math.cos(ang) * 145;
      const cz = -35 + Math.sin(ang) * 145;
      this.engine.camera.position.set(cx, 44 + Math.sin(ang * 1.4) * 11, cz);
      this.engine.camera.lookAt(55, 6, -45);

      this.world.update(dt, this.elapsed);
      this.atmosphere.update(dt, this.engine.camera.position);
      this.aiSystem.update(dt, this.player);
      this.vehicleSystem.updateAll(dt, this.elapsed, null);
      this.engine.render();
      return;
    }

    const inp = this.input.sample(!!this.player.vehicle);
    const wheelOpen =
      inp.wheelHeld && !this.player.vehicle && !this.phone.open && !this.hud.mapOpen && !this.player.dead && !this.player.busted;
    this.engine.targetTimeScale = wheelOpen ? 0.22 : 1.0;
    this.hud.updateWeaponWheel(wheelOpen, this.weaponSystem);

    const wasDead = this.player.dead;
    this.player.update(dt, realDt, inp, this.atmosphere.nightFactor, (dist, airTime) => {
      this.missionSystem.handleStuntJump(dist, airTime);
    });
    if (!wasDead && this.player.dead) {
      this.hud.showStatusScreen('wasted', () => {
        this.aiSystem.clearWanted();
        this.player.respawn(500);
        this.missionSystem.cancelMission('Mise neúspěšná.');
      });
    }

    this.weaponSystem.update(dt, inp, this.aiSystem, (crimeType, pos) => {
      if (crimeType === 'gunfire' && pos.z < 145 && Math.random() < 0.28) {
        this.aiSystem.addWanted(1, 'Střelba ve městě!');
      }
    });

    this.aiSystem.update(dt, this.player);
    this.vehicleSystem.updateAll(dt, this.elapsed, this.player.vehicle);
    this.missionSystem.update(dt, this.elapsed);
    this.world.update(dt, this.elapsed);
    this.particles.update(dt);
    this.atmosphere.update(dt, this.player.position);

    const veh = this.player.vehicle;
    const speedKmh = veh ? veh.speed * 3.6 : 0;
    const gear = veh ? (speedKmh < 28 ? 1 : speedKmh < 62 ? 2 : speedKmh < 105 ? 3 : speedKmh < 148 ? 4 : speedKmh < 192 ? 5 : 6) : 1;
    const rpm01 = veh ? ((speedKmh % 48) / 48) * 0.65 + Math.min(1, speedKmh / 180) * 0.35 : 0;
    this.audio.updateContinuous(realDt, {
      inVehicle: !!veh,
      isBoat: veh ? !!veh.spec.isBoat : false,
      speedKmh,
      rpm01,
      gear,
      drifting: veh ? veh.drifting : false,
      nitro: veh ? veh.usingNitro : false,
      policeProximity01: this.aiSystem.policeProximity01,
      raining: this.atmosphere.weather === 'rain',
    });

    this.hud.update(realDt, {
      player: this.player,
      vehicleSystem: this.vehicleSystem,
      weaponSystem: this.weaponSystem,
      aiSystem: this.aiSystem,
      missionSystem: this.missionSystem,
      audio: this.audio,
      engine: this.engine,
      atmosphere: this.atmosphere,
      isTouch: this.input.isTouch,
    });

    this.input.resetTransient();
    this.engine.applyCameraShake();
    this.engine.render();

    this._saveTimer += realDt;
    if (this._saveTimer > 10) {
      this._saveTimer = 0;
      this._saveProgress();
    }
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.SOUTOK_VI = new SoutokVIGame();
});
