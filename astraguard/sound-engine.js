/* ==========================================================================
   VARNOVYA: ASTRAGUARD v2 — PROCEDURAL SOUND ENGINE + MP3 BEAT-SYNC (FFT)
   Zero external audio files required; supports 15 world themes + custom MP3
   ========================================================================== */

(function (global) {
  'use strict';

  class AstraSoundEngine {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.bgmGain = null;
      this.sfxGain = null;
      this.mediaDest = null;

      this.muted = localStorage.getItem('astra_v2_muted') === '1';
      this.currentTheme = 'village';
      this.bgmTimer = null;
      this.step = 0;
      this.isPlayingBgm = false;

      // Custom MP3 + FFT Beat-Sync state
      this.customAudioEl = null;
      this.customSource = null;
      this.analyser = null;
      this.freqData = null;
      this.customTrackActive = false;
      this.customTrackName = '';
      this.lastBeatTime = 0;
      this.avgBass = 0.25;
      this.customObjectUrl = null;
    }

    init() {
      if (!this.ctx) {
        const AudioCtx = global.AudioContext || global.webkitAudioContext;
        if (!AudioCtx) return false;
        this.ctx = new AudioCtx();

        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = this.muted ? 0 : 0.85;
        this.masterGain.connect(this.ctx.destination);

        // Optional MediaStream destination for 9:16 Auto-Reel Recorder
        try {
          if (typeof this.ctx.createMediaStreamDestination === 'function') {
            this.mediaDest = this.ctx.createMediaStreamDestination();
            this.masterGain.connect(this.mediaDest);
          }
        } catch (e) {
          this.mediaDest = null;
        }

        this.bgmGain = this.ctx.createGain();
        this.bgmGain.gain.value = 0.28;
        this.bgmGain.connect(this.masterGain);

        this.sfxGain = this.ctx.createGain();
        this.sfxGain.gain.value = 0.72;
        this.sfxGain.connect(this.masterGain);
      }

      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return true;
    }

    getMediaStreamDestination() {
      this.init();
      return this.mediaDest;
    }

    setMuted(flag) {
      this.muted = !!flag;
      localStorage.setItem('astra_v2_muted', this.muted ? '1' : '0');
      if (this.masterGain && this.ctx) {
        this.masterGain.gain.setTargetAtTime(this.muted ? 0 : 0.85, this.ctx.currentTime, 0.03);
      }
      return this.muted;
    }

    toggleMute() {
      return this.setMuted(!this.muted);
    }

    /* ---------------- WORLD PROCEDURAL BGM ---------------- */
    getThemeSpec(theme) {
      const specs = {
        village:  { bpm: 118, scale: [220, 247, 277, 330, 370, 440], wave: 'triangle', bassWave: 'sine',     perc: 'dhol' },
        town:     { bpm: 124, scale: [233, 262, 294, 349, 392, 466], wave: 'triangle', bassWave: 'triangle', perc: 'dhol' },
        megacity: { bpm: 130, scale: [196, 233, 262, 294, 349, 392], wave: 'sawtooth', bassWave: 'sine',     perc: 'punch' },
        global:   { bpm: 128, scale: [220, 262, 294, 330, 392, 440], wave: 'triangle', bassWave: 'sine',     perc: 'punch' },
        dino:     { bpm: 112, scale: [130, 147, 165, 196, 220, 262], wave: 'sawtooth', bassWave: 'sawtooth', perc: 'tribal' },
        stone:    { bpm: 114, scale: [147, 165, 196, 220, 262, 294], wave: 'triangle', bassWave: 'sine',     perc: 'tribal' },
        king:     { bpm: 116, scale: [165, 185, 220, 247, 294, 330], wave: 'sawtooth', bassWave: 'triangle', perc: 'nagada' },
        cartoon:  { bpm: 138, scale: [262, 294, 330, 392, 440, 523], wave: 'square',   bassWave: 'triangle', perc: 'bouncy' },
        veggie:   { bpm: 132, scale: [294, 330, 370, 440, 494, 587], wave: 'sine',     bassWave: 'triangle', perc: 'bouncy' },
        horror:   { bpm: 92,  scale: [138, 147, 175, 207, 220, 262], wave: 'sine',     bassWave: 'sine',     perc: 'eerie' },
        robot:    { bpm: 126, scale: [147, 175, 196, 220, 262, 294], wave: 'square',   bassWave: 'sawtooth', perc: 'metal' },
        cyber:    { bpm: 136, scale: [196, 233, 262, 311, 349, 392], wave: 'sawtooth', bassWave: 'sawtooth', perc: 'punch' },
        ai:       { bpm: 134, scale: [220, 247, 294, 330, 392, 440], wave: 'sine',     bassWave: 'triangle', perc: 'digital' },
        alien:    { bpm: 115, scale: [175, 196, 233, 277, 311, 349], wave: 'triangle', bassWave: 'sine',     perc: 'eerie' },
        space:    { bpm: 122, scale: [165, 196, 247, 294, 330, 392], wave: 'sine',     bassWave: 'sine',     perc: 'cosmic' }
      };
      return specs[theme] || specs.village;
    }

    setWorldTheme(theme) {
      if (this.currentTheme === theme) return;
      this.currentTheme = theme || 'village';
      if (this.isPlayingBgm && !this.customTrackActive) {
        this.startBgm(this.currentTheme);
      }
    }

    startBgm(theme) {
      if (!this.init()) return;
      if (theme) this.currentTheme = theme;
      this.stopBgm();
      this.isPlayingBgm = true;

      if (this.customTrackActive && this.customAudioEl) {
        this.customAudioEl.play().catch(() => {});
        return;
      }

      const spec = this.getThemeSpec(this.currentTheme);
      const stepMs = (60 / spec.bpm / 2) * 1000;
      this.step = 0;

      this.bgmTimer = setInterval(() => {
        if (!this.ctx || this.muted || this.customTrackActive) return;
        this._playBgmStep(spec, this.step++);
      }, stepMs);
    }

    stopBgm() {
      this.isPlayingBgm = false;
      if (this.bgmTimer) {
        clearInterval(this.bgmTimer);
        this.bgmTimer = null;
      }
      if (this.customAudioEl && !this.customAudioEl.paused) {
        this.customAudioEl.pause();
      }
    }

    _playBgmStep(spec, step) {
      const t = this.ctx.currentTime;
      const beat = step % 8;

      // Kick / Drum pulse
      if (beat === 0 || beat === 4 || (spec.perc === 'nagada' && beat === 6) || (spec.perc === 'tribal' && beat === 3)) {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = spec.perc === 'metal' ? 'square' : 'sine';
        const baseFreq = spec.perc === 'tribal' || spec.perc === 'nagada' ? 105 : 135;
        osc.frequency.setValueAtTime(baseFreq, t);
        osc.frequency.exponentialRampToValueAtTime(38, t + 0.14);
        g.gain.setValueAtTime(spec.perc === 'eerie' ? 0.18 : 0.42, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
        osc.connect(g);
        g.connect(this.bgmGain);
        osc.start(t);
        osc.stop(t + 0.17);
      }

      // Snare / Metallic / Dholak accent
      if (beat === 2 || beat === 6) {
        this._playNoiseBurst(0.055, spec.perc === 'metal' ? 2400 : 1200, 0.16, this.bgmGain);
      }

      // Melody / Bassline note
      if (beat % 2 === 0 || spec.perc === 'bouncy' || spec.perc === 'digital') {
        const note = spec.scale[(step * 3 + beat) % spec.scale.length];
        const osc = this.ctx.createOscillator();
        const filter = this.ctx.createBiquadFilter();
        const g = this.ctx.createGain();

        osc.type = beat === 0 ? spec.bassWave : spec.wave;
        osc.frequency.setValueAtTime(beat === 0 ? note * 0.5 : note, t);

        filter.type = 'lowpass';
        filter.frequency.value = spec.perc === 'eerie' ? 750 : 1850;

        g.gain.setValueAtTime(0.14, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.19);

        osc.connect(filter);
        filter.connect(g);
        g.connect(this.bgmGain);
        osc.start(t);
        osc.stop(t + 0.2);
      }
    }

    /* ---------------- LOCAL MP3 + FFT BEAT-SYNC ---------------- */
    loadCustomMP3(file) {
      return new Promise((resolve, reject) => {
        if (!file) return reject(new Error('No audio file'));
        if (!this.init()) return reject(new Error('Web Audio unavailable'));

        try {
          if (this.customObjectUrl) {
            URL.revokeObjectURL(this.customObjectUrl);
          }
          this.customObjectUrl = URL.createObjectURL(file);

          if (!this.customAudioEl) {
            this.customAudioEl = new Audio();
            this.customAudioEl.crossOrigin = 'anonymous';
            this.customAudioEl.loop = true;

            this.customSource = this.ctx.createMediaElementSource(this.customAudioEl);
            this.analyser = this.ctx.createAnalyser();
            this.analyser.fftSize = 256;
            this.analyser.smoothingTimeConstant = 0.78;
            this.freqData = new Uint8Array(this.analyser.frequencyBinCount);

            this.customSource.connect(this.analyser);
            this.analyser.connect(this.masterGain);
          }

          this.customAudioEl.src = this.customObjectUrl;
          this.customTrackName = file.name.replace(/\.[^/.]+$/, '').slice(0, 28);
          this.customTrackActive = true;

          // Pause procedural timer so only user's MP3 plays
          if (this.bgmTimer) {
            clearInterval(this.bgmTimer);
            this.bgmTimer = null;
          }

          this.customAudioEl.play()
            .then(() => resolve({ name: this.customTrackName }))
            .catch(() => resolve({ name: this.customTrackName, needsTap: true }));
        } catch (err) {
          reject(err);
        }
      });
    }

    stopCustomMP3() {
      this.customTrackActive = false;
      this.customTrackName = '';
      if (this.customAudioEl) {
        this.customAudioEl.pause();
        this.customAudioEl.currentTime = 0;
      }
      if (this.isPlayingBgm) {
        this.startBgm(this.currentTheme);
      }
    }

    getBeatData() {
      // Returns normalized bass/mid/high/energy + beat trigger for visual & track sync
      if (!this.customTrackActive || !this.analyser || !this.freqData) {
        // Synthetic subtle pulse when running procedural BGM
        const phase = (performance.now() * 0.0042) % 1;
        const syntheticPulse = Math.max(0, 1 - phase * 3.5);
        return { active: false, energy: syntheticPulse * 0.35, bass: syntheticPulse * 0.4, mid: 0.2, high: 0.15, isBeat: false };
      }

      this.analyser.getByteFrequencyData(this.freqData);
      let bassSum = 0;
      let midSum = 0;
      let highSum = 0;

      for (let i = 0; i < 10; i++) bassSum += this.freqData[i];
      for (let i = 10; i < 36; i++) midSum += this.freqData[i];
      for (let i = 36; i < 80; i++) highSum += this.freqData[i];

      const bass = bassSum / (10 * 255);
      const mid = midSum / (26 * 255);
      const high = highSum / (44 * 255);
      const energy = bass * 0.55 + mid * 0.3 + high * 0.15;

      this.avgBass = this.avgBass * 0.92 + bass * 0.08;
      const now = performance.now();
      let isBeat = false;
      if (bass > Math.max(0.32, this.avgBass * 1.28) && now - this.lastBeatTime > 240) {
        isBeat = true;
        this.lastBeatTime = now;
      }

      return { active: true, energy, bass, mid, high, isBeat };
    }

    /* ---------------- CRISP GAMEPLAY & VILLAIN SFX ---------------- */
    _playTone(freqStart, freqEnd, duration, wave, volume, delay = 0) {
      if (!this.init() || this.muted) return;
      const t = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = wave || 'sine';
      osc.frequency.setValueAtTime(Math.max(20, freqStart), t);
      if (freqEnd && freqEnd !== freqStart) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), t + duration);
      }
      g.gain.setValueAtTime(volume || 0.3, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + duration);
      osc.connect(g);
      g.connect(this.sfxGain);
      osc.start(t);
      osc.stop(t + duration + 0.02);
    }

    _playNoiseBurst(duration, filterFreq, volume, targetNode) {
      if (!this.ctx || this.muted) return;
      const sampleCount = Math.floor(this.ctx.sampleRate * duration);
      const buffer = this.ctx.createBuffer(1, sampleCount, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < sampleCount; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / sampleCount);
      }
      const src = this.ctx.createBufferSource();
      src.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = filterFreq || 1200;

      const g = this.ctx.createGain();
      g.gain.value = volume || 0.25;

      src.connect(filter);
      filter.connect(g);
      g.connect(targetNode || this.sfxGain);
      src.start();
    }

    playSwipe() {
      this._playTone(290, 480, 0.08, 'triangle', 0.22);
    }

    playJump() {
      this._playTone(220, 560, 0.16, 'sine', 0.32);
    }

    playSlide() {
      if (!this.init() || this.muted) return;
      this._playTone(260, 110, 0.15, 'triangle', 0.24);
      this._playNoiseBurst(0.14, 700, 0.2);
    }

    playCoin(combo) {
      const boost = Math.min(12, combo || 0) * 35;
      this._playTone(760 + boost, 1140 + boost, 0.09, 'sine', 0.24);
    }

    playPower() {
      this._playTone(260, 880, 0.28, 'sawtooth', 0.3);
      this._playTone(520, 1040, 0.32, 'triangle', 0.24, 0.08);
    }

    playPortal() {
      this._playTone(180, 920, 0.45, 'sine', 0.34);
      this._playTone(360, 1280, 0.5, 'triangle', 0.26, 0.1);
      if (this.ctx && !this.muted) this._playNoiseBurst(0.35, 1600, 0.18);
    }

    // 1-Second Telegraph Warning Cue before ANY world villain attacks
    playTelegraph(attackType) {
      if (!this.init() || this.muted) return;
      if (attackType === 'chase_roar' || attackType === 'leap_ambush') {
        // Low dino growl warning
        this._playTone(130, 68, 0.34, 'sawtooth', 0.34);
        this._playNoiseBurst(0.26, 380, 0.24);
      } else if (attackType === 'fog_jumpscare' || attackType === 'ground_grab') {
        // Eerie ghost shimmer warning
        this._playTone(620, 410, 0.32, 'sine', 0.26);
        this._playTone(640, 395, 0.32, 'triangle', 0.18, 0.04);
      } else if (attackType === 'boxing_punch' || attackType === 'anvil_drop') {
        // Cartoon boing whistle warning
        this._playTone(340, 840, 0.22, 'square', 0.22);
      } else {
        // Crisp tactical double-beep telegraph
        this._playTone(720, 720, 0.07, 'triangle', 0.28, 0);
        this._playTone(960, 960, 0.09, 'triangle', 0.32, 0.11);
      }
    }

    // Impact / Execution SFX per world villain theme
    playVillainAttack(theme) {
      if (!this.init() || this.muted) return;
      switch (theme) {
        case 'dino':
          this._playTone(165, 52, 0.42, 'sawtooth', 0.42);
          this._playNoiseBurst(0.32, 420, 0.28);
          break;
        case 'king':
        case 'stone':
          this._playTone(420, 120, 0.2, 'triangle', 0.32);
          this._playNoiseBurst(0.18, 1500, 0.26);
          break;
        case 'cartoon':
        case 'veggie':
          this._playTone(220, 680, 0.14, 'square', 0.28);
          this._playTone(680, 240, 0.16, 'square', 0.24, 0.12);
          break;
        case 'horror':
          this._playTone(540, 190, 0.4, 'sine', 0.34);
          this._playNoiseBurst(0.3, 900, 0.22);
          break;
        case 'cyber':
        case 'ai':
          this._playTone(980, 210, 0.22, 'sawtooth', 0.32);
          break;
        case 'robot':
          this._playTone(150, 48, 0.28, 'square', 0.38);
          this._playNoiseBurst(0.22, 2200, 0.3);
          break;
        default:
          this._playTone(320, 95, 0.22, 'sawtooth', 0.32);
          this._playNoiseBurst(0.16, 1000, 0.24);
      }
    }

    playCloseCall() {
      // Micro slow-mo bass whoosh
      this._playTone(240, 75, 0.34, 'sine', 0.42);
      this._playTone(480, 190, 0.24, 'triangle', 0.18, 0.04);
    }

    playSmash() {
      if (!this.init() || this.muted) return;
      this._playTone(175, 42, 0.26, 'sawtooth', 0.44);
      this._playNoiseBurst(0.24, 950, 0.38);
    }

    playRewind() {
      // Time-rewind reverse sweep
      this._playTone(160, 720, 0.18, 'triangle', 0.32, 0);
      this._playTone(240, 980, 0.2, 'sine', 0.28, 0.14);
      this._playTone(380, 1240, 0.22, 'triangle', 0.26, 0.28);
    }

    playBossEntrance() {
      this._playTone(98, 52, 0.75, 'sawtooth', 0.46);
      this._playTone(147, 74, 0.75, 'square', 0.24, 0.05);
      if (this.ctx && !this.muted) this._playNoiseBurst(0.5, 450, 0.3);
    }

    playBossHit() {
      this._playTone(420, 120, 0.22, 'sawtooth', 0.4);
      this._playTone(840, 1260, 0.18, 'triangle', 0.3, 0.05);
    }

    playGameOver() {
      this._playTone(330, 240, 0.22, 'sawtooth', 0.32, 0);
      this._playTone(240, 165, 0.26, 'sawtooth', 0.32, 0.18);
      this._playTone(165, 85, 0.42, 'triangle', 0.36, 0.38);
    }
  }

  global.AstraSound = new AstraSoundEngine();
})(window);
