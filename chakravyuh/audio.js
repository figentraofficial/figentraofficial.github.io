window.CHAKRA = window.CHAKRA || {};

(function (C) {
  'use strict';

  const AudioEngine = {
    ctx: null,
    masterGain: null,
    musicGain: null,
    sfxGain: null,
    enabled: true,
    musicVol: 0.72,
    sfxVol: 0.85,
    customAudio: null,
    customUrl: null,
    customName: '',

    // Dynamic Suspense / Horror Music Engine State
    bgmActive: false,
    bgmMood: 'urban_suspense',
    tension: 0,      // 0 (calm eerie) -> 1 (extreme danger)
    situation: 'explore', // explore | combat | boss | giant | merc
    stepIdx: 0,
    bgmTimer: null,
    hbTimer: null,
    droneOsc1: null,
    droneOsc2: null,
    droneGain: null,
    ambientNoiseSrc: null,
    ambientGain: null,

    init() {
      const d = C.Storage.data;
      this.enabled = d.sound !== false;
      this.musicVol = typeof d.musicVol === 'number' ? d.musicVol : 0.72;
      this.sfxVol = typeof d.sfxVol === 'number' ? d.sfxVol : 0.85;

      const unlock = () => {
        if (!this.ctx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return;
          this.ctx = new AC();
          this.masterGain = this.ctx.createGain();
          this.musicGain = this.ctx.createGain();
          this.sfxGain = this.ctx.createGain();

          this.masterGain.gain.value = this.enabled ? 0.82 : 0;
          this.musicGain.gain.value = this.musicVol * 0.45;
          this.sfxGain.gain.value = this.sfxVol * 0.85;

          this.musicGain.connect(this.masterGain);
          this.sfxGain.connect(this.masterGain);
          this.masterGain.connect(this.ctx.destination);
        }
        if (this.ctx && this.ctx.state === 'suspended') {
          this.ctx.resume().catch(() => {});
        }
        if (this.customAudio && this.enabled && this.customAudio.paused) {
          this.customAudio.play().catch(() => {});
        }
        if (this.bgmActive && !this.customAudio && !this.droneOsc1) {
          this._startDrone();
        }
      };
      window.addEventListener('pointerdown', unlock, { passive: true });
      window.addEventListener('keydown', unlock, { passive: true });
    },

    setEnabled(val) {
      this.enabled = !!val;
      C.Storage.data.sound = this.enabled;
      C.Storage.save();
      if (this.masterGain && this.ctx) {
        this.masterGain.gain.setTargetAtTime(this.enabled ? 0.82 : 0, this.ctx.currentTime, 0.05);
      }
      if (this.customAudio) {
        this.customAudio.muted = !this.enabled;
        if (this.enabled) this.customAudio.play().catch(() => {});
        else this.customAudio.pause();
      }
    },

    setVolumes(musicV, sfxV) {
      this.musicVol = Math.max(0, Math.min(1, musicV));
      this.sfxVol = Math.max(0, Math.min(1, sfxV));
      C.Storage.data.musicVol = this.musicVol;
      C.Storage.data.sfxVol = this.sfxVol;
      C.Storage.save();
      if (this.musicGain && this.ctx) this.musicGain.gain.setTargetAtTime(this.musicVol * 0.45, this.ctx.currentTime, 0.05);
      if (this.sfxGain && this.ctx) this.sfxGain.gain.setTargetAtTime(this.sfxVol * 0.85, this.ctx.currentTime, 0.05);
      if (this.customAudio) this.customAudio.volume = Math.min(0.85, this.musicVol);
    },

    /* ==================== CUSTOM SONG PLAYER (MP3/WAV/M4A) ==================== */
    loadCustomSong(file) {
      if (!file) return false;
      try {
        if (this.customAudio) {
          this.customAudio.pause();
          this.customAudio.src = '';
        }
        if (this.customUrl) URL.revokeObjectURL(this.customUrl);

        this.customUrl = URL.createObjectURL(file);
        this.customName = file.name.replace(/\.[^/.]+$/, '');
        this.customAudio = new Audio(this.customUrl);
        this.customAudio.loop = true;
        this.customAudio.volume = Math.min(0.85, this.musicVol);
        this.customAudio.muted = !this.enabled;
        this._stopDrone();
        if (this.enabled) this.customAudio.play().catch(() => {});
        return this.customName;
      } catch (e) {
        return false;
      }
    },

    /* ==================== DYNAMIC SUSPENSE / HORROR BGM ENGINE ==================== */
    startMusic(mood) {
      this.bgmMood = mood || 'urban_suspense';
      this.bgmActive = true;
      this.stepIdx = 0;
      if (this.customAudio) return; // Respect user's custom MP3
      this._startDrone();
      if (this.bgmTimer) clearInterval(this.bgmTimer);
      this.bgmTimer = setInterval(() => this._bgmTick(), 420);
      if (this.hbTimer) clearInterval(this.hbTimer);
      this.hbTimer = setInterval(() => this._heartbeatTick(), 650);
    },

    stopMusic() {
      this.bgmActive = false;
      if (this.bgmTimer) { clearInterval(this.bgmTimer); this.bgmTimer = null; }
      if (this.hbTimer) { clearInterval(this.hbTimer); this.hbTimer = null; }
      this._stopDrone();
    },

    setTension(level, situation) {
      this.tension = Math.max(0, Math.min(1, level || 0));
      if (situation) this.situation = situation;
      if (this.droneGain && this.ctx && !this.customAudio) {
        const base = this.situation === 'boss' ? 0.28 : (0.14 + this.tension * 0.14);
        this.droneGain.gain.setTargetAtTime(base, this.ctx.currentTime, 0.2);
      }
    },

    _startDrone() {
      if (!this.ctx || !this.enabled || this.customAudio) return;
      this._stopDrone();
      try {
        const now = this.ctx.currentTime;
        const moodBase = {
          urban_suspense: 55, noir_horror: 49, tactical_alert: 65, cyber_horror: 58,
          space_void: 44, village_eerie: 62, tribal_dread: 52, palace_haunt: 46,
          volcano_doom: 41, snow_stalker: 50
        }[this.bgmMood] || 55;

        const g = this.ctx.createGain();
        g.gain.setValueAtTime(0.001, now);
        g.gain.linearRampToValueAtTime(0.16, now + 1.2);

        const filt = this.ctx.createBiquadFilter();
        filt.type = 'lowpass';
        filt.frequency.value = 260;

        const o1 = this.ctx.createOscillator();
        const o2 = this.ctx.createOscillator();
        o1.type = 'sawtooth';
        o2.type = 'triangle';
        o1.frequency.setValueAtTime(moodBase, now);
        // Slightly detuned minor-2nd / tritone horror dissonance
        o2.frequency.setValueAtTime(moodBase * 1.0595, now);

        o1.connect(filt);
        o2.connect(filt);
        filt.connect(g);
        g.connect(this.musicGain);
        o1.start(now);
        o2.start(now);

        this.droneOsc1 = o1;
        this.droneOsc2 = o2;
        this.droneGain = g;
      } catch (e) {}
    },

    _stopDrone() {
      try { if (this.droneOsc1) this.droneOsc1.stop(); } catch (e) {}
      try { if (this.droneOsc2) this.droneOsc2.stop(); } catch (e) {}
      this.droneOsc1 = null;
      this.droneOsc2 = null;
      this.droneGain = null;
    },

    _bgmNote(freq, dur, type, vol, endFreq) {
      if (!this.ctx || !this.enabled || this.customAudio) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, now);
      if (endFreq) osc.frequency.exponentialRampToValueAtTime(Math.max(24, endFreq), now + dur);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(vol, now + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc.connect(gain);
      gain.connect(this.musicGain);
      osc.start(now);
      osc.stop(now + dur + 0.03);
    },

    _bgmTick() {
      if (!this.bgmActive || !this.ctx || !this.enabled || this.customAudio) return;
      const st = this.stepIdx++;
      const m = this.bgmMood;

      // Dark Phrygian / Horror Scales per Era
      const scales = {
        urban_suspense: [110, 116.5, 130.8, 146.8, 164.8, 174.6],
        noir_horror: [98, 103.8, 123.5, 138.6, 146.8, 164.8],
        tactical_alert: [130.8, 138.6, 155.6, 174.6, 196.0, 207.7],
        cyber_horror: [116.5, 123.5, 146.8, 155.6, 174.6, 220.0],
        space_void: [87.3, 92.5, 110.0, 123.5, 130.8, 164.8],
        village_eerie: [146.8, 155.6, 174.6, 220.0, 233.1, 293.7],
        tribal_dread: [103.8, 110.0, 130.8, 146.8, 155.6, 196.0],
        palace_haunt: [110.0, 116.5, 138.6, 146.8, 164.8, 174.6],
        volcano_doom: [82.4, 87.3, 103.8, 110.0, 123.5, 146.8],
        snow_stalker: [123.5, 130.8, 146.8, 164.8, 185.0, 246.9]
      };
      const sc = scales[m] || scales.urban_suspense;

      // 1. Deep Suspense Bass Pulse
      if (st % 4 === 0 || (this.situation === 'boss' && st % 2 === 0)) {
        const root = sc[0] * (st % 8 === 4 ? 0.94 : 1);
        this._bgmNote(root, 0.36, 'triangle', this.situation === 'boss' ? 0.34 : 0.22, root * 0.72);
      }

      // 2. Eerie Horror Melodic Motifs / Creepy Stabs
      if (st % 6 === 2) {
        const n = sc[(st * 5) % sc.length] * (m === 'space_void' || m === 'village_eerie' ? 2 : 1.5);
        this._bgmNote(n, 0.95, m === 'cyber_horror' ? 'sawtooth' : 'sine', 0.11, n * 0.985);
      }

      // 3. Location-Specific Atmospheric Cues
      if (st % 11 === 5) {
        if (m === 'village_eerie') {
          // Haunting night bird / eerie bansuri swell
          this._bgmNote(587, 0.45, 'sine', 0.08, 523);
        } else if (m === 'palace_haunt') {
          // Distant temple gong / eerie chime
          this._bgmNote(220, 1.3, 'triangle', 0.12, 214);
        } else if (m === 'tribal_dread' || m === 'volcano_doom') {
          // Tribal war drum hit
          this._bgmNote(95, 0.22, 'sine', 0.28, 38);
        } else if (m === 'urban_suspense') {
          // Distant metallic rail clank / tense tick
          this.noise(0.08, 0.07, 1600, true);
        } else if (m === 'space_void') {
          // Deep radar ping in dark space
          this._bgmNote(660, 0.7, 'sine', 0.07, 640);
        }
      }

      // 4. Boss / Combat Driving Percussion
      if (this.situation === 'boss' || this.tension > 0.55) {
        if (st % 2 === 1) {
          this.noise(0.06, 0.09 + this.tension * 0.08, 900, true);
        }
        if (this.situation === 'boss' && st % 4 === 2) {
          this._bgmNote(sc[3] * 2, 0.28, 'sawtooth', 0.12, sc[1] * 2);
        }
      }
    },

    _heartbeatTick() {
      if (!this.bgmActive || !this.ctx || !this.enabled || this.customAudio) return;
      if (this.tension < 0.32 && this.situation !== 'boss') return;
      const vol = 0.12 + this.tension * 0.26;
      // Classic scary double heartbeat: lub-dub
      this._bgmNote(68, 0.14, 'sine', vol, 34);
      setTimeout(() => {
        if (this.bgmActive) this._bgmNote(58, 0.16, 'sine', vol * 0.82, 30);
      }, 170);
    },

    /* ==================== CORE SFX SYNTH HELPERS ==================== */
    tone(freq, dur, type, vol, endFreq) {
      if (!this.ctx || !this.enabled) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, now);
      if (endFreq) osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + dur);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(vol || 0.22, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    },

    noise(dur, vol, filterFreq, toMusic) {
      if (!this.ctx || !this.enabled) return;
      const now = this.ctx.currentTime;
      const len = Math.max(1, Math.floor(this.ctx.sampleRate * dur));
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = filterFreq || 420;
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(vol || 0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(toMusic ? this.musicGain : this.sfxGain);
      src.start(now);
    },

    /* ==================== WEAPON, BOW, BOMB, COMBAT & VEHICLE SFX ==================== */
    meleeSwing(weaponId) {
      if (weaponId === 'mace' || weaponId === 'kushti_throw') {
        this.tone(150, 0.24, 'sawtooth', 0.34, 46);
        this.noise(0.18, 0.28, 220);
      } else if (weaponId === 'trident' || weaponId === 'astra') {
        this.tone(620, 0.18, 'triangle', 0.26, 190);
        this.noise(0.12, 0.2, 1050);
      } else if (weaponId === 'sword' || weaponId === 'knife') {
        this.tone(820, 0.11, 'sine', 0.22, 260);
        this.noise(0.10, 0.22, 1550);
      } else if (weaponId === 'hunter_dash') {
        this.tone(320, 0.18, 'sawtooth', 0.28, 980);
        this.noise(0.18, 0.28, 1200);
      } else if (weaponId === 'full_clear') {
        this.tone(120, 0.55, 'sawtooth', 0.42, 42);
        this.tone(880, 0.42, 'triangle', 0.28, 220);
        this.noise(0.45, 0.36, 650);
      } else {
        this.tone(260, 0.16, 'sawtooth', 0.26, 85);
        this.noise(0.14, 0.24, 520);
      }
    },

    gunShot(multi, sfxType) {
      if (sfxType === 'bow') {
        // Authentic Bow String Twang + Arrow Whoosh!
        this.tone(310, 0.14, 'triangle', 0.24, 130);
        this.noise(0.14, 0.18, 1900);
        return;
      }
      if (sfxType === 'astra') {
        this.tone(720, 0.22, 'sine', 0.24, 340);
        this.tone(1080, 0.16, 'triangle', 0.14, 480);
        return;
      }
      if (sfxType === 'sniper') {
        this.tone(240, 0.28, 'sawtooth', 0.38, 42);
        this.noise(0.24, 0.36, 980);
        return;
      }
      if (sfxType === 'shotgun') {
        this.tone(160, 0.22, 'sawtooth', 0.36, 48);
        this.noise(0.20, 0.38, 620);
        return;
      }
      if (sfxType === 'laser') {
        this.tone(1180, 0.14, 'sawtooth', 0.22, 240);
        return;
      }
      if (sfxType === 'smg' || sfxType === 'lmg') {
        this.tone(540, 0.06, 'square', 0.18, 150);
        this.noise(0.05, 0.16, 1600);
        return;
      }
      this.tone(multi > 1 ? 680 : 520, 0.10, 'sawtooth', 0.24, 110);
      this.noise(0.08, 0.20, 1350);
    },

    scopeClick(on) {
      this.tone(on ? 920 : 620, 0.05, 'triangle', 0.14, on ? 1280 : 420);
    },

    headshotPing() {
      this.tone(1320, 0.12, 'triangle', 0.30, 1760);
      setTimeout(() => this.tone(1980, 0.16, 'sine', 0.24, 2240), 55);
    },

    robotLaser() {
      this.tone(980, 0.11, 'triangle', 0.14, 320);
    },

    bombThrow() {
      this.tone(380, 0.16, 'sine', 0.18, 170);
    },

    bombExplode(fxType) {
      if (fxType === 'frost_ring') {
        this.tone(860, 0.38, 'triangle', 0.30, 220);
        this.noise(0.35, 0.32, 2400);
      } else if (fxType === 'plasma_vortex' || fxType === 'lightning_web') {
        this.tone(540, 0.48, 'sawtooth', 0.34, 65);
        this.noise(0.42, 0.35, 1100);
      } else {
        this.tone(115, 0.56, 'sawtooth', 0.46, 26);
        this.noise(0.52, 0.45, 180);
      }
    },

    enemyHit(crit) {
      this.tone(crit ? 460 : 280, 0.08, 'square', crit ? 0.24 : 0.15, 120);
    },

    enemyDeath() {
      this.tone(250, 0.22, 'sawtooth', 0.24, 52);
      this.noise(0.18, 0.20, 360);
    },

    lootPickup() {
      this.tone(540, 0.12, 'triangle', 0.22, 860);
      setTimeout(() => this.tone(880, 0.20, 'sine', 0.24, 1240), 65);
    },

    bossRoar() {
      this.tone(130, 0.78, 'sawtooth', 0.40, 38);
      this.noise(0.62, 0.34, 180);
    },

    giantRoar(form) {
      const f0 = form === 'bat' ? 740 : form === 'dino' ? 145 : 110;
      const f1 = form === 'bat' ? 240 : 34;
      this.tone(f0, 0.75, 'sawtooth', 0.42, f1);
      this.noise(0.55, 0.36, form === 'bat' ? 1800 : 210);
    },

    giantStomp() {
      this.tone(92, 0.32, 'sine', 0.42, 26);
      this.noise(0.24, 0.30, 140);
    },

    furyActivate() {
      [261, 330, 392, 523, 659].forEach((f, i) => {
        setTimeout(() => this.tone(f, 0.25, 'sawtooth', 0.20, f * 1.15), i * 50);
      });
    },

    rideToggle(on, cat) {
      if (cat === 'helicopter' || cat === 'flying_car' || cat === 'flying_bike') {
        this.tone(on ? 180 : 360, 0.36, 'sawtooth', 0.26, on ? 560 : 120);
        this.noise(0.32, 0.24, 650);
      } else if (cat === 'tank') {
        this.tone(on ? 85 : 130, 0.38, 'sawtooth', 0.34, on ? 160 : 55);
      } else {
        this.tone(on ? 140 : 280, 0.24, 'sawtooth', 0.24, on ? 420 : 110);
      }
    },

    airdropHorn() {
      this.tone(330, 0.45, 'triangle', 0.24, 440);
      setTimeout(() => this.tone(440, 0.55, 'triangle', 0.24, 554), 220);
    },

    radarPulse() {
      this.tone(920, 0.42, 'sine', 0.22, 260);
    },

    power() {
      this.tone(220, 0.34, 'sawtooth', 0.28, 680);
      this.noise(0.22, 0.22, 540);
    },

    damage() {
      this.tone(135, 0.24, 'sawtooth', 0.34, 44);
      this.noise(0.18, 0.28, 250);
    },

    mercChime() {
      [440, 554, 659, 880, 1108].forEach((f, i) => {
        setTimeout(() => this.tone(f, 0.38, 'sine', 0.22, f * 1.05), i * 80);
      });
    },

    uiClick() {
      this.tone(540, 0.05, 'triangle', 0.12, 700);
    }
  };

  C.Audio = AudioEngine;
})(window.CHAKRA);
