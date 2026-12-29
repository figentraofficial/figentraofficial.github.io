/* ==========================================================================
   VARNOVYA: ASTRAGUARD v3 — PROCEDURAL PRO AUDIO & MP3 BEAT-SYNC ENGINE
   Hero Signature Attack SFX (Crow Screech, Shield Blast, Laser, Smash),
   Trishul Thunder, Sona Chimes, Dynamic World BGM & Custom MP3 Analyser
   ========================================================================== */

(function (global) {
  'use strict';

  class AstraSoundEngine {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.muted = localStorage.getItem('astra_v3_muted') === '1';

      // Procedural BGM
      this.bgmTimer = null;
      this.bgmStep = 0;
      this.currentTheme = 'village';

      // Custom MP3 Beat-Sync
      this.mp3Audio = null;
      this.mp3Source = null;
      this.analyser = null;
      this.freqData = null;
      this.mp3Loaded = false;
      this.mp3Name = '';
    }

    init() {
      if (!this.ctx) {
        const AudioCtx = global.AudioContext || global.webkitAudioContext;
        if (!AudioCtx) return;
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = this.muted ? 0 : 0.72;
        this.masterGain.connect(this.ctx.destination);
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
    }

    toggleMute() {
      this.muted = !this.muted;
      localStorage.setItem('astra_v3_muted', this.muted ? '1' : '0');
      if (this.masterGain && this.ctx) {
        this.masterGain.gain.setTargetAtTime(this.muted ? 0 : 0.72, this.ctx.currentTime, 0.02);
      }
      if (this.mp3Audio) this.mp3Audio.muted = this.muted;
      return this.muted;
    }

    _tone(freq, dur, type, vol, freqEnd) {
      if (this.muted) return;
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type || 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      if (freqEnd) osc.frequency.exponentialRampToValueAtTime(Math.max(25, freqEnd), now + dur);

      gain.gain.setValueAtTime(vol || 0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    }

    _noise(dur, vol, highpass) {
      if (this.muted) return;
      this.init();
      if (!this.ctx) return;
      const bufferSize = Math.floor(this.ctx.sampleRate * dur);
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;

      const src = this.ctx.createBufferSource();
      src.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = highpass ? 'highpass' : 'lowpass';
      filter.frequency.value = highpass || 900;

      const gain = this.ctx.createGain();
      const now = this.ctx.currentTime;
      gain.gain.setValueAtTime(vol || 0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      src.start(now);
    }

    /* ---------------- MOVEMENT & PICKUP SFX ---------------- */
    playSwipe() { this._tone(320, 0.08, 'sine', 0.14, 580); }
    playJump() { this._tone(230, 0.18, 'triangle', 0.22, 660); }
    playSlide() { this._noise(0.18, 0.16, 450); this._tone(180, 0.16, 'sine', 0.12, 85); }

    playCoin(combo) {
      const pitch = 780 + Math.min(20, combo || 0) * 32;
      this._tone(pitch, 0.09, 'sine', 0.16, pitch * 1.28);
    }

    playGoldBar() {
      this._tone(880, 0.12, 'triangle', 0.22, 1320);
      setTimeout(() => this._tone(1320, 0.16, 'sine', 0.2, 1760), 65);
    }

    playPickup(type) {
      if (type === 'trishul') {
        this.playTrishul();
        return;
      }
      this._tone(520, 0.14, 'triangle', 0.22, 1040);
      setTimeout(() => this._tone(780, 0.18, 'sine', 0.22, 1560), 90);
    }

    playTrishul() {
      this._noise(0.32, 0.28, 1200);
      this._tone(140, 0.35, 'sawtooth', 0.26, 55);
      setTimeout(() => this._tone(960, 0.25, 'triangle', 0.22, 1440), 70);
    }

    /* ---------------- HERO SIGNATURE REAL POWER SFX ---------------- */
    playHeroAttack(powerType) {
      if (powerType === 'sonic_screech') {
        // Crow Man: Kaan-Faad Ultrasonic Crow Screech!
        this._tone(1650, 0.14, 'sawtooth', 0.26, 980);
        setTimeout(() => this._tone(1980, 0.22, 'sawtooth', 0.28, 620), 70);
        setTimeout(() => this._tone(1420, 0.18, 'square', 0.18, 420), 150);
        this._noise(0.24, 0.2, 1800);
      } else if (powerType === 'shield_throw') {
        // Commander Veer: Metallic golden shield ring
        this._tone(720, 0.16, 'triangle', 0.24, 1280);
        this._tone(1140, 0.22, 'sine', 0.16, 860);
      } else if (powerType === 'ground_smash') {
        // Raktkaal: Deep seismic slam
        this._tone(130, 0.32, 'sawtooth', 0.32, 36);
        this._noise(0.28, 0.26, 0);
      } else if (powerType === 'feather_storm') {
        // Garud Man: High wind blade swoosh
        this._noise(0.22, 0.22, 1500);
        this._tone(880, 0.18, 'triangle', 0.2, 380);
      } else if (powerType === 'plasma_slash') {
        // Blue Shadow: Electric dagger zap
        this._tone(1200, 0.12, 'sawtooth', 0.22, 340);
        setTimeout(() => this._tone(1500, 0.12, 'sawtooth', 0.2, 420), 60);
      } else if (powerType === 'shell_spin') {
        // Turtle Man: Heavy rotating shell whoosh
        this._tone(210, 0.24, 'square', 0.22, 480);
        this._noise(0.2, 0.18, 300);
      } else if (powerType === 'quantum_laser') {
        // Chinta Man: Rapid quantum laser bursts
        this._tone(1480, 0.09, 'sawtooth', 0.2, 420);
        setTimeout(() => this._tone(1620, 0.09, 'sawtooth', 0.2, 460), 75);
      } else {
        // Fly Girl: Prism sonic wing pulse
        this._tone(680, 0.2, 'sine', 0.22, 1380);
        this._tone(1020, 0.22, 'triangle', 0.14, 1720);
      }
    }

    playPower() { this.playHeroAttack('shield_throw'); }

    playSmash() {
      this._noise(0.22, 0.28, 0);
      this._tone(160, 0.2, 'square', 0.22, 48);
    }

    playCloseCall() {
      this._tone(540, 0.15, 'sine', 0.2, 1180);
    }

    playPortal() {
      this._tone(280, 0.35, 'sine', 0.22, 920);
      setTimeout(() => this._tone(420, 0.35, 'triangle', 0.2, 1280), 100);
    }

    playTelegraph() {
      this._tone(660, 0.1, 'square', 0.16, 880);
    }

    playVillainAttack() {
      this._tone(260, 0.2, 'sawtooth', 0.18, 95);
    }

    playBossEntrance() {
      this._tone(95, 0.65, 'sawtooth', 0.3, 42);
      setTimeout(() => this._noise(0.4, 0.24, 0), 120);
    }

    playBossHit() {
      this._tone(420, 0.22, 'sawtooth', 0.26, 120);
      this._noise(0.18, 0.22, 600);
    }

    playRewind() {
      this._tone(220, 0.35, 'sine', 0.22, 1120);
    }

    playGameOver() {
      this._tone(320, 0.24, 'sawtooth', 0.24, 140);
      setTimeout(() => this._tone(160, 0.42, 'sawtooth', 0.24, 60), 180);
    }

    /* ---------------- DYNAMIC WORLD BGM ---------------- */
    setWorldTheme(theme) {
      this.currentTheme = theme || 'village';
    }

    startBgm(theme) {
      this.setWorldTheme(theme);
      this.init();
      if (this.mp3Loaded && this.mp3Audio) {
        this.mp3Audio.play().catch(() => {});
        return;
      }
      this.stopBgm();
      const scales = {
        village: [220, 247, 293, 330, 392, 440],
        city: [196, 233, 261, 293, 349, 392],
        stoneage: [146, 174, 196, 220, 261, 293],
        cyber: [130, 155, 174, 196, 233, 261],
        space: [164, 196, 246, 293, 329, 392],
        haunted: [146, 155, 196, 220, 233, 293]
      };
      this.bgmTimer = setInterval(() => {
        if (this.muted || !this.ctx || this.mp3Loaded) return;
        const notes = scales[this.currentTheme] || scales.city;
        const n = notes[this.bgmStep % notes.length];
        if (this.bgmStep % 2 === 0) this._tone(n * 0.5, 0.14, 'triangle', 0.08, n * 0.48);
        if (this.bgmStep % 4 === 0) this._tone(n * 1.5, 0.1, 'sine', 0.05, n * 1.52);
        this.bgmStep += 1;
      }, 210);
    }

    stopBgm() {
      if (this.bgmTimer) {
        clearInterval(this.bgmTimer);
        this.bgmTimer = null;
      }
      if (this.mp3Audio) {
        this.mp3Audio.pause();
      }
    }

    /* ---------------- CUSTOM MP3 BEAT-SYNC ---------------- */
    loadCustomMP3(file) {
      return new Promise((resolve, reject) => {
        try {
          this.init();
          const url = URL.createObjectURL(file);
          if (this.mp3Audio) {
            this.mp3Audio.pause();
          }
          const audio = new Audio(url);
          audio.loop = true;
          audio.crossOrigin = 'anonymous';
          audio.muted = this.muted;

          const src = this.ctx.createMediaElementSource(audio);
          const analyser = this.ctx.createAnalyser();
          analyser.fftSize = 128;
          src.connect(analyser);
          analyser.connect(this.masterGain);

          this.mp3Audio = audio;
          this.mp3Source = src;
          this.analyser = analyser;
          this.freqData = new Uint8Array(analyser.frequencyBinCount);
          this.mp3Loaded = true;
          this.mp3Name = file.name.replace(/\.[^.]+$/, '').slice(0, 14);
          this.stopBgm();
          resolve({ name: this.mp3Name });
        } catch (err) {
          reject(err);
        }
      });
    }

    getBeatData() {
      if (!this.mp3Loaded || !this.analyser || !this.freqData) {
        return { active: false, bass: 0, energy: 0, isBeat: false };
      }
      this.analyser.getByteFrequencyData(this.freqData);
      let bassSum = 0;
      for (let i = 0; i < 6; i++) bassSum += this.freqData[i];
      const bass = bassSum / (6 * 255);
      return {
        active: true,
        bass,
        energy: bass,
        isBeat: bass > 0.62
      };
    }
  }

  global.AstraSound = new AstraSoundEngine();
})(window);
