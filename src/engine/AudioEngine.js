export const RADIO_STATIONS = [
  { id: 'off', name: 'Ticho', freq: '—', genre: 'Bez rádia', color: '#7a8499' },
  { id: 'synth', name: 'Soutok Vice FM', freq: '91.6', genre: 'Outrun Synthwave', color: '#ff4b8b' },
  { id: 'phonk', name: 'Praha Bass', freq: '98.4', genre: 'Drift Phonk', color: '#2ee6d6' },
  { id: 'chill', name: 'Vltava Sunset', freq: '104.2', genre: 'Lo-Fi Chill', color: '#ff9e44' },
  { id: 'police', name: 'Policie Scanner', freq: '158.0', genre: 'Dispatch Live', color: '#4d88ff' },
];

export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.muted = false;
    this.initialized = false;

    this.stationIndex = 1;
    this.radioPlaying = false;
    this._radioStep = 0;
    this._radioTimer = 0;
    this._lastGear = 1;
  }

  unlock() {
    if (this.initialized) {
      if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.52;
    this.master.connect(this.ctx.destination);

    const sr = this.ctx.sampleRate;
    this.noiseBuf = this.ctx.createBuffer(1, sr * 2, sr);
    const data = this.noiseBuf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;

    // Engine synth (saw + sub-triangle + turbo high whine)
    this.engineGain = this.ctx.createGain();
    this.engineGain.gain.value = 0;
    this.engineFilter = this.ctx.createBiquadFilter();
    this.engineFilter.type = 'lowpass';
    this.engineFilter.frequency.value = 340;
    this.engineOsc1 = this.ctx.createOscillator();
    this.engineOsc1.type = 'sawtooth';
    this.engineOsc1.frequency.value = 52;
    this.engineOsc2 = this.ctx.createOscillator();
    this.engineOsc2.type = 'triangle';
    this.engineOsc2.frequency.value = 104;
    this.turboOsc = this.ctx.createOscillator();
    this.turboOsc.type = 'sine';
    this.turboOsc.frequency.value = 800;
    this.turboGain = this.ctx.createGain();
    this.turboGain.gain.value = 0;
    this.engineOsc1.connect(this.engineFilter);
    this.engineOsc2.connect(this.engineFilter);
    this.engineFilter.connect(this.engineGain);
    this.engineGain.connect(this.master);
    this.turboOsc.connect(this.turboGain);
    this.turboGain.connect(this.master);
    this.engineOsc1.start();
    this.engineOsc2.start();
    this.turboOsc.start();

    // Tire screech loop
    this.screechSrc = this.ctx.createBufferSource();
    this.screechSrc.buffer = this.noiseBuf;
    this.screechSrc.loop = true;
    this.screechFilter = this.ctx.createBiquadFilter();
    this.screechFilter.type = 'bandpass';
    this.screechFilter.frequency.value = 1480;
    this.screechFilter.Q.value = 8.5;
    this.screechGain = this.ctx.createGain();
    this.screechGain.gain.value = 0;
    this.screechSrc.connect(this.screechFilter);
    this.screechFilter.connect(this.screechGain);
    this.screechGain.connect(this.master);
    this.screechSrc.start();

    // Ambient rain bed loop
    this.rainSrc = this.ctx.createBufferSource();
    this.rainSrc.buffer = this.noiseBuf;
    this.rainSrc.loop = true;
    this.rainFilter = this.ctx.createBiquadFilter();
    this.rainFilter.type = 'bandpass';
    this.rainFilter.frequency.value = 1200;
    this.rainFilter.Q.value = 0.65;
    this.rainGain = this.ctx.createGain();
    this.rainGain.gain.value = 0;
    this.rainSrc.connect(this.rainFilter);
    this.rainFilter.connect(this.rainGain);
    this.rainGain.connect(this.master);
    this.rainSrc.start();

    // Police two-tone European hi-lo siren
    this.sirenOsc = this.ctx.createOscillator();
    this.sirenOsc.type = 'triangle';
    this.sirenOsc.frequency.value = 660;
    this.sirenGain = this.ctx.createGain();
    this.sirenGain.gain.value = 0;
    this.sirenOsc.connect(this.sirenGain);
    this.sirenGain.connect(this.master);
    this.sirenOsc.start();

    // Radio bus
    this.radioGain = this.ctx.createGain();
    this.radioGain.gain.value = 0.22;
    this.radioGain.connect(this.master);

    this.initialized = true;
  }

  setMuted(m) {
    this.muted = m;
    if (this.master) this.master.gain.value = m ? 0 : 0.52;
  }

  getStation() {
    return RADIO_STATIONS[this.stationIndex];
  }

  nextStation(dir = 1) {
    this.stationIndex = (this.stationIndex + dir + RADIO_STATIONS.length) % RADIO_STATIONS.length;
    this.playUIClick();
    return this.getStation();
  }

  setStationById(id) {
    const idx = RADIO_STATIONS.findIndex((s) => s.id === id);
    if (idx >= 0) this.stationIndex = idx;
    return this.getStation();
  }

  updateContinuous(dt, { inVehicle, isBoat, speedKmh, rpm01, gear, drifting, nitro, policeProximity01, raining }) {
    if (!this.initialized || this.muted) return;
    const now = this.ctx.currentTime;

    // Rain ambience bed
    this.rainGain.gain.setTargetAtTime(raining ? 0.085 : 0, now, 0.35);

    if (inVehicle) {
      if (gear && gear > this._lastGear && !isBoat && speedKmh > 30) {
        this._playShiftPop();
      }
      this._lastGear = gear || 1;

      const baseHz = isBoat ? 38 + rpm01 * 64 : 44 + rpm01 * 122 + (nitro ? 36 : 0);
      this.engineOsc1.frequency.setTargetAtTime(baseHz, now, 0.045);
      this.engineOsc2.frequency.setTargetAtTime(baseHz * (isBoat ? 1.5 : 2.01), now, 0.045);
      this.engineFilter.frequency.setTargetAtTime(220 + rpm01 * 960 + (nitro ? 850 : 0), now, 0.055);
      this.engineGain.gain.setTargetAtTime(0.075 + rpm01 * 0.1 + (nitro ? 0.05 : 0), now, 0.075);

      const turboAmt = !isBoat && (nitro || rpm01 > 0.72) ? (nitro ? 0.024 : 0.008) : 0;
      this.turboOsc.frequency.setTargetAtTime(900 + rpm01 * 2100 + (nitro ? 800 : 0), now, 0.08);
      this.turboGain.gain.setTargetAtTime(turboAmt, now, 0.08);
    } else {
      this.engineGain.gain.setTargetAtTime(0, now, 0.12);
      this.turboGain.gain.setTargetAtTime(0, now, 0.1);
    }

    const screechAmt = inVehicle && !isBoat && drifting && speedKmh > 25 ? Math.min(0.13, (speedKmh / 145) * 0.13) : 0;
    this.screechGain.gain.setTargetAtTime(screechAmt, now, 0.06);

    if (policeProximity01 > 0.02) {
      const tone = Math.floor(now * 2.4) % 2 === 0 ? 660 : 880;
      this.sirenOsc.frequency.setTargetAtTime(tone, now, 0.02);
      this.sirenGain.gain.setTargetAtTime(policeProximity01 * 0.105, now, 0.1);
    } else {
      this.sirenGain.gain.setTargetAtTime(0, now, 0.15);
    }

    this.radioPlaying = inVehicle && this.getStation().id !== 'off';
    if (this.radioPlaying) {
      const station = this.getStation();
      const stepDur = station.id === 'phonk' ? 0.15 : station.id === 'synth' ? 0.18 : station.id === 'chill' ? 0.28 : 1.4;
      this._radioTimer += dt;
      if (this._radioTimer >= stepDur) {
        this._radioTimer -= stepDur;
        this._triggerRadioStep(station.id, this._radioStep++);
      }
    }
  }

  _playShiftPop() {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const filt = this.ctx.createBiquadFilter();
    filt.type = 'lowpass';
    filt.frequency.value = 340;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.12, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    src.connect(filt);
    filt.connect(g);
    g.connect(this.master);
    src.start(now);
    src.stop(now + 0.09);
  }

  _triggerRadioStep(stationId, step) {
    if (!this.ctx || this.muted) return;
    if (stationId === 'synth') {
      const bassNotes = [55, 55, 65.41, 65.41, 73.42, 73.42, 61.74, 65.41];
      const arp = [220, 261.63, 329.63, 440, 392, 329.63, 261.63, 293.66];
      const freq = bassNotes[Math.floor(step / 4) % bassNotes.length];
      this._note(freq, 'sawtooth', 0.14, 0.17, 460);
      this._note(arp[step % arp.length], 'triangle', 0.085, 0.12, 1850);
      if (step % 4 === 0) this._kick(0.24);
      if (step % 4 === 2) this._hat(0.045);
    } else if (stationId === 'phonk') {
      const cowbell = [587.3, 0, 587.3, 698.5, 587.3, 0, 523.3, 440];
      const cb = cowbell[step % cowbell.length];
      if (cb > 0) this._note(cb, 'square', 0.065, 0.09, 1450);
      if (step % 4 === 0 || step % 8 === 6) this._kick(0.32);
      if (step % 2 === 1) this._hat(0.055);
    } else if (stationId === 'chill') {
      const chords = [
        [261.6, 329.6, 392.0, 493.9],
        [220.0, 261.6, 329.6, 392.0],
        [174.6, 220.0, 261.6, 329.6],
        [196.0, 246.9, 293.7, 392.0],
      ];
      if (step % 4 === 0) {
        const ch = chords[Math.floor(step / 4) % chords.length];
        for (const f of ch) this._note(f, 'sine', 0.055, 0.92, 1200);
      }
      if (step % 4 === 0) this._kick(0.14);
      if (step % 4 === 2) this._hat(0.03);
    } else if (stationId === 'police' && step % 3 === 0) {
      this._note(1240, 'sine', 0.05, 0.08, 2200);
      setTimeout(() => this._note(980, 'sine', 0.04, 0.08, 2200), 90);
    }
  }

  _note(freq, type, vol, dur, cutoff) {
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const filt = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    filt.type = 'lowpass';
    filt.frequency.value = cutoff;
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(filt);
    filt.connect(gain);
    gain.connect(this.radioGain);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  _kick(vol) {
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.frequency.setValueAtTime(132, now);
    osc.frequency.exponentialRampToValueAtTime(38, now + 0.12);
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    osc.connect(g);
    g.connect(this.radioGain);
    osc.start(now);
    osc.stop(now + 0.17);
  }

  _hat(vol) {
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const filt = this.ctx.createBiquadFilter();
    filt.type = 'highpass';
    filt.frequency.value = 6000;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
    src.connect(filt);
    filt.connect(g);
    g.connect(this.radioGain);
    src.start(now);
    src.stop(now + 0.05);
  }

  playGunshot(weaponId) {
    if (!this.initialized || this.muted) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const filt = this.ctx.createBiquadFilter();
    filt.type = 'lowpass';
    filt.frequency.value = weaponId === 'shotgun' ? 920 : weaponId === 'smg' ? 1950 : 1450;
    const g = this.ctx.createGain();
    const dur = weaponId === 'shotgun' ? 0.36 : weaponId === 'smg' ? 0.12 : 0.19;
    g.gain.setValueAtTime(weaponId === 'shotgun' ? 0.65 : 0.42, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    src.connect(filt);
    filt.connect(g);
    g.connect(this.master);
    src.start(now);
    src.stop(now + dur + 0.02);

    const osc = this.ctx.createOscillator();
    const og = this.ctx.createGain();
    osc.frequency.setValueAtTime(weaponId === 'shotgun' ? 115 : 185, now);
    osc.frequency.exponentialRampToValueAtTime(34, now + 0.09);
    og.gain.setValueAtTime(0.42, now);
    og.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    osc.connect(og);
    og.connect(this.master);
    osc.start(now);
    osc.stop(now + 0.11);
  }

  playReload() {
    if (!this.initialized || this.muted) return;
    const now = this.ctx.currentTime;
    [420, 740].forEach((f, i) => {
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = 'square';
      o.frequency.value = f;
      g.gain.setValueAtTime(0.06, now + i * 0.18);
      g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.18 + 0.06);
      o.connect(g);
      g.connect(this.master);
      o.start(now + i * 0.18);
      o.stop(now + i * 0.18 + 0.07);
    });
  }

  playKillChime() {
    if (!this.initialized || this.muted) return;
    const now = this.ctx.currentTime;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = 'triangle';
    o.frequency.setValueAtTime(520, now);
    o.frequency.exponentialRampToValueAtTime(940, now + 0.09);
    g.gain.setValueAtTime(0.16, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    o.connect(g);
    g.connect(this.master);
    o.start(now);
    o.stop(now + 0.19);
  }

  playCrash(intensity = 0.7) {
    if (!this.initialized || this.muted) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const filt = this.ctx.createBiquadFilter();
    filt.type = 'lowpass';
    filt.frequency.value = 500;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(Math.min(0.55, intensity * 0.5), now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    src.connect(filt);
    filt.connect(g);
    g.connect(this.master);
    src.start(now);
    src.stop(now + 0.32);
  }

  playHorn() {
    if (!this.initialized || this.muted) return;
    const now = this.ctx.currentTime;
    for (const f of [392, 494]) {
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = 'sawtooth';
      o.frequency.value = f;
      g.gain.setValueAtTime(0.1, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
      o.connect(g);
      g.connect(this.master);
      o.start(now);
      o.stop(now + 0.34);
    }
  }

  playUIClick() {
    if (!this.initialized || this.muted) return;
    const now = this.ctx.currentTime;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(640, now);
    o.frequency.exponentialRampToValueAtTime(980, now + 0.05);
    g.gain.setValueAtTime(0.11, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    o.connect(g);
    g.connect(this.master);
    o.start(now);
    o.stop(now + 0.07);
  }

  playMissionPassed() {
    if (!this.initialized || this.muted) return;
    const notes = [392.0, 493.88, 587.33, 783.99];
    notes.forEach((f, idx) => {
      setTimeout(() => {
        if (!this.ctx || this.muted) return;
        const now = this.ctx.currentTime;
        const o = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        o.type = 'triangle';
        o.frequency.value = f;
        g.gain.setValueAtTime(0.18, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.52);
        o.connect(g);
        g.connect(this.master);
        o.start(now);
        o.stop(now + 0.54);
      }, idx * 115);
    });
  }

  playCashChime() {
    if (!this.initialized || this.muted) return;
    [880, 1318.5].forEach((f, i) => {
      setTimeout(() => {
        if (!this.ctx || this.muted) return;
        const now = this.ctx.currentTime;
        const o = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        o.type = 'sine';
        o.frequency.value = f;
        g.gain.setValueAtTime(0.13, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        o.connect(g);
        g.connect(this.master);
        o.start(now);
        o.stop(now + 0.24);
      }, i * 75);
    });
  }
}
