window.CHAKRA = window.CHAKRA || {};

(function (C) {
  'use strict';

  const AudioEngine = {
    ctx: null,
    masterGain: null,
    droneOsc: null,
    droneGain: null,
    enabled: true,
    heartbeatTimer: 0,
    sirenTimer: 0,

    init() {
      this.enabled = C.Storage.data.sound !== false;
      const unlock = () => {
        if (!this.ctx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return;
          this.ctx = new AC();
          this.masterGain = this.ctx.createGain();
          this.masterGain.gain.value = this.enabled ? 0.65 : 0;
          this.masterGain.connect(this.ctx.destination);
          this.startDrone();
        }
        if (this.ctx && this.ctx.state === 'suspended') {
          this.ctx.resume().catch(() => {});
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
        this.masterGain.gain.setTargetAtTime(this.enabled ? 0.65 : 0, this.ctx.currentTime, 0.05);
      }
    },

    startDrone() {
      if (!this.ctx || this.droneOsc) return;
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.value = 46;
      filter.type = 'lowpass';
      filter.frequency.value = 120;
      gain.gain.value = 0.05;
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      osc.start();
      this.droneOsc = osc;
      this.droneGain = gain;
    },

    connectSpatial(node, panVal) {
      if (!this.ctx) return;
      if (typeof this.ctx.createStereoPanner === 'function') {
        const panner = this.ctx.createStereoPanner();
        panner.pan.value = Math.max(-1, Math.min(1, panVal || 0));
        node.connect(panner);
        panner.connect(this.masterGain);
      } else {
        node.connect(this.masterGain);
      }
    },

    tone(freq, dur, type, vol, endFreq, pan) {
      if (!this.ctx || !this.enabled) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, now);
      if (endFreq) osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + dur);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(vol || 0.18, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc.connect(gain);
      this.connectSpatial(gain, pan || 0);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    },

    noiseBurst(dur, vol, filterFreq, pan) {
      if (!this.ctx || !this.enabled) return;
      const now = this.ctx.currentTime;
      const len = Math.max(1, Math.floor(this.ctx.sampleRate * dur));
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = filterFreq || 420;
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(vol || 0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      src.connect(filter);
      filter.connect(gain);
      this.connectSpatial(gain, pan || 0);
      src.start(now);
    },

    footstep(sprint) {
      this.noiseBurst(0.06, sprint ? 0.16 : 0.09, sprint ? 320 : 240, (Math.random() - 0.5) * 0.2);
    },

    spatialStalkerStep(pan, proximity) {
      if (proximity <= 0.05) return;
      const v = Math.min(0.42, proximity * 0.36);
      this.tone(85, 0.14, 'triangle', v, 42, pan);
      this.noiseBurst(0.08, v * 0.65, 190, pan);
    },

    heartbeat(intensity) {
      const vol = 0.12 + intensity * 0.28;
      this.tone(68, 0.13, 'sine', vol, 36, 0);
      setTimeout(() => this.tone(58, 0.16, 'sine', vol * 0.8, 30, 0), 165);
    },

    relic() {
      this.tone(523, 0.14, 'triangle', 0.22, 784, 0);
      setTimeout(() => this.tone(784, 0.24, 'sine', 0.24, 1046, 0), 90);
    },

    gateOpen() {
      [330, 440, 554, 659].forEach((f, i) => {
        setTimeout(() => this.tone(f, 0.32, 'triangle', 0.22, f * 1.05, 0), i * 85);
      });
    },

    wallShift() {
      this.tone(92, 0.65, 'sawtooth', 0.22, 34, 0);
      this.noiseBurst(0.55, 0.22, 160, 0);
    },

    pulse() {
      this.tone(920, 0.45, 'sine', 0.22, 240, 0);
    },

    power() {
      this.tone(220, 0.35, 'sawtooth', 0.26, 660, 0);
      this.noiseBurst(0.25, 0.2, 500, 0);
    },

    damage() {
      this.tone(150, 0.28, 'sawtooth', 0.34, 48, 0);
      this.noiseBurst(0.22, 0.3, 300, 0);
    },

    statueScare() {
      this.tone(760, 0.18, 'square', 0.2, 210, 0);
    },

    mercChime() {
      [440, 554, 659, 880].forEach((f, i) => {
        setTimeout(() => this.tone(f, 0.35, 'sine', 0.2, f * 1.02, 0), i * 95);
      });
    },

    sirenBlip() {
      this.tone(620, 0.34, 'sawtooth', 0.16, 420, 0);
    },

    uiClick() {
      this.tone(520, 0.05, 'triangle', 0.1, 680, 0);
    },

    update(dt, panicLevel, heistActive) {
      if (!this.ctx || !this.enabled) return;

      // Tension drone modulation
      if (this.droneGain) {
        const target = 0.035 + panicLevel * 0.085;
        this.droneGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.15);
      }

      // Proximity Heartbeat
      if (panicLevel > 0.22) {
        this.heartbeatTimer -= dt;
        if (this.heartbeatTimer <= 0) {
          this.heartbeat(panicLevel);
          this.heartbeatTimer = Math.max(0.38, 1.25 - panicLevel * 0.85);
        }
      }

      // Reverse Heist Alarm Siren
      if (heistActive) {
        this.sirenTimer -= dt;
        if (this.sirenTimer <= 0) {
          this.sirenBlip();
          this.sirenTimer = 1.4;
        }
      }
    }
  };

  C.Audio = AudioEngine;
})(window.CHAKRA);
