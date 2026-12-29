/* ==========================================================================
   VARNOVYA: ASTRAGUARD v2 — PRO, VIRAL & HATKE MODES MANAGER
   Zero-Server Links (Ghost/Relay/Troll), Daily Track, 5s Rewind,
   Speedrun Splits, 9:16 Auto-Reel Recorder, Midnight, Battery & Scars
   ========================================================================== */

(function (global) {
  'use strict';

  /* -------------------- SEEDED PRNG (DAILY GLOBAL TRACK) -------------------- */
  function hashString(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function createRng(seedNum) {
    let a = seedNum >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function todayKey() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function safeB64Encode(obj) {
    try {
      return btoa(unescape(encodeURIComponent(JSON.stringify(obj))));
    } catch (e) {
      return '';
    }
  }

  function safeB64Decode(str) {
    try {
      return JSON.parse(decodeURIComponent(escape(atob(str))));
    } catch (e) {
      return null;
    }
  }

  /* -------------------- MAIN V2 MODES CLASS -------------------- */
  class AstraV2Manager {
    constructor() {
      this.mode = 'standard'; // standard | daily | ghost | relay | troll | split2p
      this.rng = Math.random;
      this.dailyDate = todayKey();

      // URL payload states
      this.incomingGhost = null;
      this.incomingRelay = null;
      this.incomingTroll = null;

      // Active run recordings
      this.ghostRecording = [];
      this.lastGhostSampleDist = 0;

      // 5-Second Time-Rewind Circular Buffer
      this.rewindBuffer = [];
      this.maxRewindFrames = 150;
      this.rewindsLeft = 1;
      this.isRewinding = false;

      // Live Speedrun Split Timer
      this.bestSplits = this._loadJSON('astra_v2_splits', {});
      this.runStartTime = 0;

      // Permadeath Scarred Map
      this.permadeathEnabled = localStorage.getItem('astra_v2_permadeath') === '1';
      this.scars = this._loadJSON('astra_v2_scars', []);

      // Midnight & Battery Red-Alert
      this.midnightManual = localStorage.getItem('astra_v2_midnight') === '1';
      this.batteryRedAlert = false;
      this.batteryManual = false;
      this.batteryLevel = 1.0;

      // Optional 9:16 Auto-Reel Recorder
      this.mediaRecorder = null;
      this.recordedChunks = [];
      this.isRecording = false;
      this.lastReelUrl = null;

      // Optional Mic Voice Control
      this.micActive = false;
      this.micStream = null;
      this.micAnalyser = null;
      this.micData = null;
      this.lastMicTrigger = 0;

      this._parseIncomingUrl();
      this._initBatteryWatcher();
    }

    _loadJSON(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (e) {
        return fallback;
      }
    }

    _saveJSON(key, val) {
      try {
        localStorage.setItem(key, JSON.stringify(val));
      } catch (e) {}
    }

    /* ---------------- INCOMING VIRAL URL PARSER ---------------- */
    _parseIncomingUrl() {
      try {
        const params = new URLSearchParams(global.location.search);
        if (params.get('mode') === 'daily') {
          this.mode = 'daily';
        }
        if (params.get('ghost')) {
          const g = safeB64Decode(params.get('ghost'));
          if (g && Array.isArray(g.p)) {
            this.incomingGhost = g;
            this.mode = 'ghost';
          }
        }
        if (params.get('relay')) {
          const r = safeB64Decode(params.get('relay'));
          if (r && typeof r.d === 'number') {
            this.incomingRelay = r;
            this.mode = 'relay';
          }
        }
        if (params.get('troll')) {
          const t = safeB64Decode(params.get('troll'));
          if (t && t.seed) {
            this.incomingTroll = t;
            this.mode = 'troll';
          }
        }
      } catch (e) {}
    }

    getIncomingChallengeBanner() {
      if (this.incomingGhost) {
        return 'GHOST CHALLENGE: ' + (this.incomingGhost.n || 'Friend') + ' (' + Math.floor(this.incomingGhost.d || 0) + 'm) ko harao!';
      }
      if (this.incomingRelay) {
        return 'RELAY BATON: ' + Math.floor(this.incomingRelay.d) + 'm se daud aage badhao!';
      }
      if (this.incomingTroll) {
        return 'TROLL GAUNTLET: ' + (this.incomingTroll.n || 'Friend') + ' ka prank trap track!';
      }
      if (this.mode === 'daily') {
        return 'DAILY GLOBAL TRACK (' + this.dailyDate + ')';
      }
      return '';
    }

    /* ---------------- START RUN INITIALIZER ---------------- */
    startRun(selectedMode) {
      if (selectedMode) this.mode = selectedMode;
      this.rewindBuffer = [];
      this.rewindsLeft = this.permadeathEnabled ? 0 : 1;
      this.isRewinding = false;
      this.ghostRecording = [];
      this.lastGhostSampleDist = 0;
      this.runStartTime = performance.now();

      if (this.mode === 'daily') {
        this.rng = createRng(hashString('ASTRA_DAILY_' + this.dailyDate));
      } else if (this.mode === 'troll' && this.incomingTroll) {
        this.rng = createRng(hashString('ASTRA_TROLL_' + this.incomingTroll.seed));
      } else if (this.mode === 'ghost' && this.incomingGhost && this.incomingGhost.s) {
        this.rng = createRng(this.incomingGhost.s);
      } else {
        this.rng = Math.random;
      }

      return {
        startDistance: this.mode === 'relay' && this.incomingRelay ? (this.incomingRelay.d || 0) : 0,
        startScore: this.mode === 'relay' && this.incomingRelay ? (this.incomingRelay.sc || 0) : 0,
        startWorldIndex: this.mode === 'relay' && this.incomingRelay ? (this.incomingRelay.w || 0) : 0,
        hazardBoost: this.mode === 'troll' ? 1.35 : 1.0
      };
    }

    nextRandom() {
      return this.rng();
    }

    /* ---------------- 5-SECOND TIME-REWIND BUFFER ---------------- */
    pushRewindFrame(snapshot) {
      if (this.isRewinding) return;
      this.rewindBuffer.push(snapshot);
      if (this.rewindBuffer.length > this.maxRewindFrames) {
        this.rewindBuffer.shift();
      }
    }

    canRewind() {
      return !this.permadeathEnabled && this.rewindsLeft > 0 && this.rewindBuffer.length > 25;
    }

    consumeRewindSnapshot() {
      if (!this.canRewind()) return null;
      this.rewindsLeft -= 1;
      // Step back ~2.8 seconds (roughly 80 frames or earliest safe frame)
      const targetIdx = Math.max(0, this.rewindBuffer.length - 82);
      const snap = this.rewindBuffer[targetIdx];
      this.rewindBuffer = this.rewindBuffer.slice(0, targetIdx);
      return snap;
    }

    /* ---------------- LIVE SPEEDRUN SPLIT TIMER ---------------- */
    recordWorldSplit(worldId) {
      const elapsedSec = (performance.now() - this.runStartTime) / 1000;
      const prevBest = this.bestSplits[worldId];
      let deltaText = 'FIRST';
      let isAhead = true;

      if (typeof prevBest === 'number') {
        const diff = elapsedSec - prevBest;
        isAhead = diff <= 0;
        deltaText = (diff <= 0 ? '' : '+') + diff.toFixed(2) + 's';
        if (elapsedSec < prevBest) {
          this.bestSplits[worldId] = elapsedSec;
          this._saveJSON('astra_v2_splits', this.bestSplits);
        }
      } else {
        this.bestSplits[worldId] = elapsedSec;
        this._saveJSON('astra_v2_splits', this.bestSplits);
      }
      return { elapsedSec, deltaText, isAhead };
    }

    /* ---------------- GHOST SHADOW SAMPLE & PLAYBACK ---------------- */
    recordGhostPoint(distance, lane, y) {
      if (distance - this.lastGhostSampleDist < 12) return;
      if (this.ghostRecording.length >= 65) return; // keep URL compact
      this.lastGhostSampleDist = distance;
      this.ghostRecording.push([Math.round(distance), lane, Math.round(y * 10)]);
    }

    getGhostPoseAt(distance) {
      if (this.mode !== 'ghost' || !this.incomingGhost || !this.incomingGhost.p.length) return null;
      const pts = this.incomingGhost.p;
      if (distance > (this.incomingGhost.d || 99999)) return null;
      let prev = pts[0];
      let next = pts[pts.length - 1];
      for (let i = 0; i < pts.length - 1; i++) {
        if (distance >= pts[i][0] && distance <= pts[i + 1][0]) {
          prev = pts[i];
          next = pts[i + 1];
          break;
        }
      }
      const span = Math.max(1, next[0] - prev[0]);
      const t = Math.max(0, Math.min(1, (distance - prev[0]) / span));
      return {
        lane: prev[1] + (next[1] - prev[1]) * t,
        y: (prev[2] + (next[2] - prev[2]) * t) / 10
      };
    }

    /* ---------------- SHAREABLE VIRAL URL GENERATORS ---------------- */
    _baseUrl() {
      return global.location.origin + global.location.pathname;
    }

    buildGhostShareLink(heroId, distance) {
      const payload = {
        h: heroId,
        d: Math.round(distance),
        n: 'AstraPlayer',
        s: hashString('G_' + Math.round(distance)),
        p: this.ghostRecording.slice(0, 60)
      };
      return this._baseUrl() + '?ghost=' + encodeURIComponent(safeB64Encode(payload));
    }

    buildRelayShareLink(heroId, distance, score, worldIdx) {
      const payload = {
        h: heroId,
        d: Math.round(distance),
        sc: Math.round(score),
        w: worldIdx || 0
      };
      return this._baseUrl() + '?relay=' + encodeURIComponent(safeB64Encode(payload));
    }

    buildTrollShareLink() {
      const payload = {
        n: 'Dost',
        seed: Date.now().toString(36).slice(-5)
      };
      return this._baseUrl() + '?troll=' + encodeURIComponent(safeB64Encode(payload));
    }

    buildDailyEmojiScorecard(heroName, score, distance, worldsCleared, bossHits) {
      const blocks = [];
      for (let i = 0; i < 6; i++) {
        if (i < worldsCleared) blocks.push('🟩');
        else if (i === worldsCleared) blocks.push('🟨');
        else blocks.push('⬛');
      }
      return [
        '🛡️ Varnovya: AstraGuard — Daily ' + this.dailyDate,
        '⚡ Hero: ' + heroName + ' | 🏆 ' + Math.round(score),
        '📏 ' + Math.round(distance) + 'm | ⚔️ Boss Hits: ' + bossHits,
        blocks.join(''),
        this._baseUrl() + '?mode=daily'
      ].join('\n');
    }

    async copyOrShare(title, text, url) {
      try {
        if (navigator.share) {
          await navigator.share({ title, text, url });
          return { ok: true, method: 'share' };
        }
      } catch (e) {}

      try {
        const finalStr = url ? (text ? text + '\n' + url : url) : text;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(finalStr);
          return { ok: true, method: 'clipboard' };
        }
      } catch (e) {}

      return { ok: false, fallbackText: url || text };
    }

    /* ---------------- MIDNIGHT, BATTERY & PERMADEATH SCARS ---------------- */
    isMidnightActive() {
      if (this.midnightManual) return true;
      const h = new Date().getHours();
      return h >= 0 && h < 4;
    }

    toggleMidnight() {
      this.midnightManual = !this.midnightManual;
      localStorage.setItem('astra_v2_midnight', this.midnightManual ? '1' : '0');
      return this.isMidnightActive();
    }

    togglePermadeath() {
      this.permadeathEnabled = !this.permadeathEnabled;
      localStorage.setItem('astra_v2_permadeath', this.permadeathEnabled ? '1' : '0');
      return this.permadeathEnabled;
    }

    recordScar(worldId, distance, lane) {
      if (!this.permadeathEnabled) return;
      this.scars.push({ w: worldId, d: Math.round(distance), l: lane, t: Date.now() });
      if (this.scars.length > 20) this.scars.shift();
      this._saveJSON('astra_v2_scars', this.scars);
    }

    getScarsForWorld(worldId) {
      return this.scars.filter((s) => s.w === worldId);
    }

    _initBatteryWatcher() {
      try {
        if (navigator.getBattery) {
          navigator.getBattery().then((bat) => {
            const update = () => {
              this.batteryLevel = bat.level;
              this.batteryRedAlert = !bat.charging && bat.level <= 0.20;
            };
            update();
            bat.addEventListener('levelchange', update);
            bat.addEventListener('chargingchange', update);
          }).catch(() => {});
        }
      } catch (e) {}
    }

    isBatteryAlertActive() {
      return this.batteryRedAlert || this.batteryManual;
    }

    toggleBatteryDemo() {
      this.batteryManual = !this.batteryManual;
      return this.isBatteryAlertActive();
    }

    getScoreMultiplier() {
      let mult = 1;
      if (this.isMidnightActive()) mult *= 1.5;
      if (this.isBatteryAlertActive()) mult *= 1.5;
      if (this.permadeathEnabled) mult *= 1.25;
      return mult;
    }

    /* ---------------- 1-TAP 9:16 AUTO-REEL RECORDER ---------------- */
    startReelRecording(canvasEl) {
      if (this.isRecording) return { ok: true, already: true };
      if (!canvasEl || typeof canvasEl.captureStream !== 'function' || typeof global.MediaRecorder === 'undefined') {
        return { ok: false, reason: 'Is browser mein direct video recorder supported nahi hai — phone ka built-in Screen Recorder use karein.' };
      }

      try {
        const videoStream = canvasEl.captureStream(30);
        const tracks = [...videoStream.getVideoTracks()];

        if (global.AstraSound) {
          const audioDest = global.AstraSound.getMediaStreamDestination();
          if (audioDest && audioDest.stream) {
            tracks.push(...audioDest.stream.getAudioTracks());
          }
        }

        const combined = new MediaStream(tracks);
        const mimeCandidates = ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8', 'video/webm', 'video/mp4'];
        let chosenMime = '';
        for (let i = 0; i < mimeCandidates.length; i++) {
          if (MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(mimeCandidates[i])) {
            chosenMime = mimeCandidates[i];
            break;
          }
        }

        this.recordedChunks = [];
        this.mediaRecorder = chosenMime ? new MediaRecorder(combined, { mimeType: chosenMime }) : new MediaRecorder(combined);
        this.mediaRecorder.ondataavailable = (e) => {
          if (e.data && e.data.size > 0) this.recordedChunks.push(e.data);
        };
        this.mediaRecorder.start(400);
        this.isRecording = true;
        return { ok: true };
      } catch (err) {
        return { ok: false, reason: 'Reel recording start nahi ho saki (' + err.message + ').' };
      }
    }

    stopReelRecording() {
      return new Promise((resolve) => {
        if (!this.isRecording || !this.mediaRecorder) {
          return resolve({ ok: false });
        }
        this.isRecording = false;
        this.mediaRecorder.onstop = () => {
          try {
            const blob = new Blob(this.recordedChunks, { type: this.mediaRecorder.mimeType || 'video/webm' });
            if (this.lastReelUrl) URL.revokeObjectURL(this.lastReelUrl);
            this.lastReelUrl = URL.createObjectURL(blob);

            const a = document.createElement('a');
            a.href = this.lastReelUrl;
            a.download = 'AstraGuard-Reel-' + Date.now() + '.webm';
            document.body.appendChild(a);
            a.click();
            a.remove();
            resolve({ ok: true, url: this.lastReelUrl });
          } catch (e) {
            resolve({ ok: false });
          }
        };
        try {
          this.mediaRecorder.stop();
        } catch (e) {
          resolve({ ok: false });
        }
      });
    }

    /* ---------------- OPTIONAL MIC SHOUT-TO-JUMP ---------------- */
    async toggleMicControl() {
      if (this.micActive) {
        this.micActive = false;
        if (this.micStream) {
          this.micStream.getTracks().forEach((t) => t.stop());
          this.micStream = null;
        }
        return { active: false };
      }

      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        return { active: false, reason: 'Mic control is browser par available nahi hai.' };
      }
      try {
        this.micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const AudioCtx = global.AudioContext || global.webkitAudioContext;
        const ctx = new AudioCtx();
        const src = ctx.createMediaStreamSource(this.micStream);
        this.micAnalyser = ctx.createAnalyser();
        this.micAnalyser.fftSize = 128;
        this.micData = new Uint8Array(this.micAnalyser.frequencyBinCount);
        src.connect(this.micAnalyser);
        this.micActive = true;
        return { active: true };
      } catch (e) {
        return { active: false, reason: 'Mic permission deny ho gayi — normal touch controls active hain.' };
      }
    }

    checkMicJumpTrigger() {
      if (!this.micActive || !this.micAnalyser || !this.micData) return false;
      this.micAnalyser.getByteTimeDomainData(this.micData);
      let peak = 0;
      for (let i = 0; i < this.micData.length; i++) {
        const v = Math.abs(this.micData[i] - 128) / 128;
        if (v > peak) peak = v;
      }
      const now = performance.now();
      if (peak > 0.38 && now - this.lastMicTrigger > 650) {
        this.lastMicTrigger = now;
        return true;
      }
      return false;
    }
  }

  global.AstraV2 = new AstraV2Manager();
})(window);
