/**
 * AudioEngine — Procedural Web Audio API Sound & GTA Car Radio Engine.
 * Synthesizes dynamic engine RPM/gears/turbo, tire drift screech, Czech Police two-tone sirens,
 * CZ-75/Scorpion/Shotgun gunfire, footsteps, UI chimes, and 4 live procedural radio stations.
 */
export const RADIO_STATIONS = [
  { id: 'off', name: 'Rádio vypnuto', freq: '—', genre: 'Ticho', color: '#8892a8' },
  { id: 'synth', name: 'Soutok Vice FM', freq: '91.6', genre: 'Outrun Synthwave', color: '#ff4fd8' },
  { id: 'phonk', name: 'Praha Bass', freq: '98.4', genre: 'Drift Phonk', color: '#35e6ff' },
  { id: 'chill', name: 'Vltava Sunset', freq: '104.2', genre: 'Lo-Fi Chill', color: '#ffae42' },
  { id: 'police', name: 'Policie Scanner', freq: '158.0', genre: 'Dispatch Live', color: '#4d88ff' },
];

export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.muted = false;
    this.initialized = false;

    // Continuous nodes
    this.engineOsc1 = null;
    this.engineOsc2 = null;
    this.engineGain = null;
    this.screechGain = null;
    this.sirenOsc = null;
    this.sirenGain = null;

    // Radio state
    this.stationIndex = 1; // Default to Soutok Vice FM when in car
    this.radioPlaying = false;
    this.radioGain = null;
    this._radioStep = 0;
    this._radioTimer = 0;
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
    this.master.gain.value = 0.55;
    this.master.connect(this.ctx.destination);

    // Noise buffer for gunshots, drift screech, hi-hats
    const sr = this.ctx.sampleRate;
    this.noiseBuf = this.ctx.createBuffer(1, sr * 2, sr);
    const data = this.noiseBuf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;

    // Continuous Engine Synth (dual detuned saw + triangle through lowpass)
    this.engineGain = this.ctx.createGain();
    this.engineGain.gain.value = 0.0;
    this.engineFilter = this.ctx.createBiquadFilter();
    this.engineFilter.type = 'lowpass';
    this.engineFilter.frequency.value = 340;
    this.engineOsc1 = this.ctx.createOscillator();
    this.engineOsc1.type = 'sawtooth';
    this.engineOsc1.frequency.value = 55;
    this.engineOsc2 = this.ctx.createOscillator();
    this.engineOsc2.type = 'triangle';
    this.engineOsc2.frequency.value = 110;
    this.engineOsc1.connect(this.engineFilter);
    this.engineOsc2.connect(this.engineFilter);
    this.engineFilter.connect(this.engineGain);
    this.engineGain.connect(this.master);
    this.engineOsc1.start();
    this.engineOsc2.start();

    // Tire Drift Screech loop
    this.screechSrc = this.ctx.createBufferSource();
    this.screechSrc.buffer = this.noiseBuf;
    this.screechSrc.loop = true;
    this.screechFilter = this.ctx.createBiquadFilter();
    this.screechFilter.type = 'bandpass';
    this.screechFilter.frequency.value = 1450;
    this.screechFilter.Q.value = 9;
    this.screechGain = this.ctx.createGain();
    this.screechGain.gain.value = 0;
    this.screechSrc.connect(this.screechFilter);
    this.screechFilter.connect(this.screechGain);
    this.screechGain.connect(this.master);
    this.screechSrc.start();

    // Czech Police Two-Tone Siren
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
    this.radioGain.gain.value = 0.24;
    this.radioGain.connect(this.master);

    this.initialized = true;
  }

  setMuted(m) {
    this.muted = m;
    if (this.master) this.master.gain.value = m ? 0 : 0.55;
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

  updateContinuous(dt, { inVehicle, speedKmh, rpm01, drifting, nitro, policeProximity01 }) {
    if (!this.initialized || this.muted) return;
    const now = this.ctx.currentTime;

    // Engine sound
    if (inVehicle) {
      const baseHz = 46 + rpm01 * 115 + (nitro ? 34 : 0);
      this.engineOsc1.frequency.setTargetAtTime(baseHz, now, 0.05);
      this.engineOsc2.frequency.setTargetAtTime(baseHz * 2.01, now, 0.05);
      this.engineFilter.frequency.setTargetAtTime(240 + rpm01 * 900 + (nitro ? 800 : 0), now, 0.06);
      this.engineGain.gain.setTargetAtTime(0.08 + rpm01 * 0.1 + (nitro ? 0.05 : 0), now, 0.08);
    } else {
      this.engineGain.gain.setTargetAtTime(0, now, 0.12);
    }

    // Tire screech
    const screechAmt = inVehicle && drifting && speedKmh > 25 ? Math.min(0.14, (speedKmh / 140) * 0.14) : 0;
    this.screechGain.gain.setTargetAtTime(screechAmt, now, 0.06);

    // Police two-tone European hi-lo siren (660 Hz / 880 Hz alternating)
    if (policeProximity01 > 0.02) {
      const tone = Math.floor(now * 2.4) % 2 === 0 ? 660 : 880;
      this.sirenOsc.frequency.setTargetAtTime(tone, now, 0.02);
      this.sirenGain.gain.setTargetAtTime(policeProximity01 * 0.11, now, 0.1);
    } else {
      this.sirenGain.gain.setTargetAtTime(0, now, 0.15);
    }

    // Car radio procedural sequencer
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

  _triggerRadioStep(stationId, step) {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;

    if (stationId === 'synth') {
      // Vice City Outrun Arpeggio + Punchy 80s Kick
      const bassNotes = [55, 55, 65.41, 65.41, 73.42, 73.42, 61.74, 65.41];
      const arp = [220, 261.63, 329.63, 440, 392, 329.63, 261.63, 293.66];
      const freq = bassNotes[Math.floor(step / 4) % bassNotes.length];
      this._note(freq, 'sawtooth', 0.14, 0.18, 420);
      this._note(arp[step % arp.length], 'triangle', 0.09, 0.12, 1800);
      if (step % 4 === 0) this._kick(0.24);
      if (step % 4 === 2) this._hat(0.05);
    } else if (stationId === 'phonk') {
      // Drift Phonk Cowbell + 808 Sub
      const cowbell = [587.3, 0, 587.3, 698.5, 587.3, 0, 523.3, 440];
      const cb = cowbell[step % cowbell.length];
      if (cb > 0) this._note(cb, 'square', 0.07, 0.09, 1400);
      if (step % 4 === 0 || step % 8 === 6) this._kick(0.32);
      if (step % 2 === 1) this._hat(0.06);
    } else if (stationId === 'chill') {
      // Vltava Sunset Lo-Fi Rhodes chords
      const chords = [
        [261.6, 329.6, 392.0, 493.9],
        [220.0, 261.6, 329.6, 392.0],
        [174.6, 220.0, 261.6, 329.6],
        [196.0, 246.9, 293.7, 392.0],
      ];
      if (step % 4 === 0) {
        const ch = chords[Math.floor(step / 4) % chords.length];
        for (const f of ch) this._note(f, 'sine', 0.06, 0.9, 1200);
      }
      if (step % 4 === 0) this._kick(0.14);
      if (step % 4 === 2) this._hat(0.03);
    } else if (stationId === 'police') {
      // Dispatch radio static chirp
      if (step % 3 === 0) {
        this._note(1240, 'sine', 0.05, 0.08, 2200);
        setTimeout(() => this._note(980, 'sine', 0.04, 0.08, 2200), 90);
      }
    }
    void now;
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
    osc.frequency.setValueAtTime(130, now);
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
    filt.frequency.value = weaponId === 'shotgun' ? 950 : weaponId === 'smg' ? 1900 : 1400;

    const g = this.ctx.createGain();
    const dur = weaponId === 'shotgun' ? 0.34 : weaponId === 'smg' ? 0.12 : 0.19;
    g.gain.setValueAtTime(weaponId === 'shotgun' ? 0.65 : 0.42, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);

    src.connect(filt);
    filt.connect(g);
    g.connect(this.master);
    src.start(now);
    src.stop(now + dur + 0.02);

    // Punchy low transient
    const osc = this.ctx.createOscillator();
    const og = this.ctx.createGain();
    osc.frequency.setValueAtTime(weaponId === 'shotgun' ? 120 : 180, now);
    osc.frequency.exponentialRampToValueAtTime(36, now + 0.09);
    og.gain.setValueAtTime(0.42, now);
    og.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    osc.connect(og);
    og.connect(this.master);
    osc.start(now);
    osc.stop(now + 0.11);
  }

  playCrash(intensity = 0.7) {
    if (!this.initialized || this.muted) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const filt = this.ctx.createBiquadFilter();
    filt.type = 'lowpass';
    filt.frequency.value = 520;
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
    for (const f of [380, 480]) {
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = 'sawtooth';
      o.frequency.value = f;
      g.gain.setValueAtTime(0.11, now);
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
    g.gain.setValueAtTime(0.12, now);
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
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
        o.connect(g);
        g.connect(this.master);
        o.start(now);
        o.stop(now + 0.52);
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
        g.gain.setValueAtTime(0.14, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        o.connect(g);
        g.connect(this.master);
        o.start(now);
        o.stop(now + 0.24);
      }, i * 75);
    });
  }
}
