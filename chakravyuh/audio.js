window.CHAKRA = window.CHAKRA || {};

(function (C) {
  'use strict';

  const AudioEngine = {
    ctx: null,
    masterGain: null,
    enabled: true,
    customAudio: null,
    customUrl: null,
    customName: '',

    init() {
      this.enabled = C.Storage.data.sound !== false;
      const unlock = () => {
        if (!this.ctx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return;
          this.ctx = new AC();
          this.masterGain = this.ctx.createGain();
          this.masterGain.gain.value = this.enabled ? 0.68 : 0;
          this.masterGain.connect(this.ctx.destination);
        }
        if (this.ctx && this.ctx.state === 'suspended') {
          this.ctx.resume().catch(() => {});
        }
        if (this.customAudio && this.enabled && this.customAudio.paused) {
          this.customAudio.play().catch(() => {});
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
        this.masterGain.gain.setTargetAtTime(this.enabled ? 0.68 : 0, this.ctx.currentTime, 0.05);
      }
      if (this.customAudio) {
        this.customAudio.muted = !this.enabled;
        if (this.enabled) this.customAudio.play().catch(() => {});
        else this.customAudio.pause();
      }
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
        this.customAudio.volume = 0.55;
        this.customAudio.muted = !this.enabled;
        if (this.enabled) {
          this.customAudio.play().catch(() => {});
        }
        return this.customName;
      } catch (e) {
        return false;
      }
    },

    /* ==================== CORE SYNTH HELPERS ==================== */
    tone(freq, dur, type, vol, endFreq) {
      if (!this.ctx || !this.enabled) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, now);
      if (endFreq) osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + dur);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(vol || 0.2, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    },

    noise(dur, vol, filterFreq) {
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
      gain.connect(this.masterGain);
      src.start(now);
    },

    /* ==================== COMBAT & WORLD SFX ==================== */
    meleeSwing(weaponId) {
      if (weaponId === 'mace') {
        this.tone(160, 0.2, 'sawtooth', 0.28, 52);
        this.noise(0.16, 0.22, 220);
      } else if (weaponId === 'trident') {
        this.tone(540, 0.16, 'triangle', 0.22, 180);
        this.noise(0.12, 0.18, 920);
      } else if (weaponId === 'sword') {
        this.tone(680, 0.11, 'sine', 0.2, 240);
        this.noise(0.1, 0.18, 1200);
      } else {
        this.tone(240, 0.16, 'sawtooth', 0.24, 90);
        this.noise(0.14, 0.2, 480);
      }
    },

    gunShot(multi) {
      this.tone(multi > 1 ? 760 : 620, 0.09, 'sawtooth', 0.18, 130);
      this.noise(0.06, 0.14, 1400);
    },

    robotLaser() {
      this.tone(980, 0.11, 'triangle', 0.14, 320);
    },

    bombThrow() {
      this.tone(360, 0.16, 'sine', 0.16, 180);
    },

    bombExplode() {
      this.tone(110, 0.52, 'sawtooth', 0.42, 28);
      this.noise(0.48, 0.42, 160);
    },

    enemyHit(crit) {
      this.tone(crit ? 420 : 280, 0.08, 'square', crit ? 0.22 : 0.14, 120);
    },

    enemyDeath() {
      this.tone(260, 0.22, 'sawtooth', 0.22, 55);
      this.noise(0.18, 0.18, 340);
    },

    lootPickup() {
      this.tone(540, 0.12, 'triangle', 0.2, 840);
      setTimeout(() => this.tone(840, 0.2, 'sine', 0.22, 1180), 70);
    },

    bossRoar() {
      this.tone(135, 0.7, 'sawtooth', 0.36, 42);
      this.noise(0.55, 0.28, 190);
    },

    furyActivate() {
      [261, 330, 392, 523, 659].forEach((f, i) => {
        setTimeout(() => this.tone(f, 0.25, 'sawtooth', 0.18, f * 1.15), i * 55);
      });
    },

    rideToggle(on) {
      this.tone(on ? 140 : 280, 0.24, 'sawtooth', 0.22, on ? 420 : 110);
    },

    radarPulse() {
      this.tone(920, 0.42, 'sine', 0.2, 260);
    },

    power() {
      this.tone(220, 0.32, 'sawtooth', 0.25, 660);
      this.noise(0.22, 0.2, 520);
    },

    damage() {
      this.tone(140, 0.24, 'sawtooth', 0.32, 46);
      this.noise(0.18, 0.26, 260);
    },

    mercChime() {
      [440, 554, 659, 880].forEach((f, i) => {
        setTimeout(() => this.tone(f, 0.34, 'sine', 0.2, f * 1.04), i * 85);
      });
    },

    uiClick() {
      this.tone(520, 0.05, 'triangle', 0.1, 680);
    }
  };

  C.Audio = AudioEngine;
})(window.CHAKRA);
