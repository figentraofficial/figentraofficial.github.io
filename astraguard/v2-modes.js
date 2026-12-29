/* ==========================================================================
   VARNOVYA: ASTRAGUARD v3 — PRO, VIRAL, LOCATION & HATKE MODES MANAGER
   Manual 15-World Selector + Endless Auto-Switch Toggle, Ghost/Relay/Troll,
   Daily Track, 5s Rewind, Speedrun Splits, 9:16 Reel Recorder & Mic Control
   ========================================================================== */

(function (global) {
  'use strict';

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

  class AstraV2Manager {
    constructor() {
      this.mode = 'standard'; // standard | daily | ghost | relay | troll
      this.rng = Math.random;
      this.dailyDate = todayKey();

      // v3 Location Selection & Endless Auto-Switch
      this.selectedWorldIndex = Number(localStorage.getItem('astra_v3_world_idx') || 0);
      const savedAuto = localStorage.getItem('astra_v3_auto_switch');
      this.autoSwitchWorlds = savedAuto === null ? true : savedAuto === '1';

      // Viral link payloads
      this.incomingGhost = null;
      this.incomingRelay = null;
      this.incomingTroll = null;

      // Recordings
      this.ghostRecording = [];
      this.lastGhostSampleDist = 0;

      // 5s Time-Rewind buffer
      this.rewindBuffer = [];
      this.maxRewindFrames = 150;
      this.rewindsLeft = 1;

      // Speedrun splits
      this.bestSplits = this._loadJSON('astra_v3_splits', {});
      this.runStartTime = 0;

      // Permadeath Scars
      this.permadeathEnabled = localStorage.getItem('astra_v3_permadeath') === '1';
      this.scars = this._loadJSON('astra_v3_scars', []);

      // Midnight & Battery
      this.midnightManual = localStorage.getItem('astra_v3_midnight') === '1';
      this.batteryLow = false;
      this.batteryDemo = false;

      // 9:16 Auto-Reel Recorder
      this.mediaRecorder = null;
      this.recordedChunks = [];
      this.isRecording = false;

      // Mic Shout-to-Jump
      this.micActive = false;
      this.micStream = null;
      this.micAnalyser = null;
      this.micData = null;
      this.lastMicTrigger = 0;

      this._parseUrlChallenges();
      this._initBatteryMonitor();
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

    /* ---------------- LOCATION SELECTION & AUTO-SWITCH ---------------- */
    setSelectedWorldIndex(idx) {
      const safe = ((Number(idx) || 0) % 15 + 15) % 15;
      this.selectedWorldIndex = safe;
      localStorage.setItem('astra_v3_world_idx', String(safe));
      return safe;
    }

    toggleAutoSwitchWorlds() {
      this.autoSwitchWorlds = !this.autoSwitchWorlds;
      localStorage.setItem('astra_v3_auto_switch', this.autoSwitchWorlds ? '1' : '0');
      return this.autoSwitchWorlds;
    }

    /* ---------------- URL VIRAL CHALLENGES ---------------- */
    _parseUrlChallenges() {
      try {
        const params = new URLSearchParams(global.location.search);
        if (params.get('ghost')) {
          const g = safeB64Decode(params.get('ghost'));
          if (g && Array.isArray(g.p)) {
            this.incomingGhost = g;
            this.mode = 'ghost';
          }
        } else if (params.get('relay')) {
          const r = safeB64Decode(params.get('relay'));
          if (r && typeof r.d === 'number') {
            this.incomingRelay = r;
            this.mode = 'relay';
          }
        } else if (params.get('troll')) {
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
        return '👻 GHOST RACE! Beat ' + (this.incomingGhost.d || 0) + 'm shadow!';
      }
      if (this.incomingRelay) {
        return '🏃 RELAY BATON! Continue from ' + (this.incomingRelay.d || 0) + 'm!';
      }
      if (this.incomingTroll) {
        return '😈 TROLL TRACK ACTIVE! High-Speed Chaos!';
      }
      return '';
    }

    startRun(requestedMode) {
      this.mode = requestedMode || this.mode || 'standard';
      this.runStartTime = performance.now();
      this.rewindBuffer = [];
      this.rewindsLeft = 1;
      this.ghostRecording = [];
      this.lastGhostSampleDist = 0;

      if (this.mode === 'daily') {
        this.rng = createRng(hashString('ASTRA_DAILY_' + this.dailyDate));
      } else if (this.mode === 'troll' && this.incomingTroll) {
        this.rng = createRng(hashString('ASTRA_TROLL_' + this.incomingTroll.seed));
      } else {
        this.rng = Math.random;
      }

      if (this.mode === 'relay' && this.incomingRelay) {
        return {
          startDistance: this.incomingRelay.d || 0,
          startScore: this.incomingRelay.s || 0,
          startWorldIndex: this.incomingRelay.w || this.selectedWorldIndex,
          hazardBoost: 1.0
        };
      }

      return {
        startDistance: 0,
        startScore: 0,
        startWorldIndex: this.mode === 'daily' ? 0 : this.selectedWorldIndex,
        hazardBoost: this.mode === 'troll' ? 1.32 : 1.0
      };
    }

    nextRandom() {
      return this.rng();
    }

    /* ---------------- 5-SECOND REWIND ---------------- */
    pushRewindFrame(snap) {
      this.rewindBuffer.push(snap);
      if (this.rewindBuffer.length > this.maxRewindFrames) {
        this.rewindBuffer.shift();
      }
    }

    canRewind() {
      return this.rewindsLeft > 0 && this.rewindBuffer.length > 20;
    }

    consumeRewindSnapshot() {
      if (!this.canRewind()) return null;
      this.rewindsLeft -= 1;
      const snap = this.rewindBuffer[0];
      this.rewindBuffer = [];
      return snap;
    }

    /* ---------------- GHOST RECORDING & PLAYBACK ---------------- */
    recordGhostPoint(distance, lane, y) {
      if (distance - this.lastGhostSampleDist < 15) return;
      this.lastGhostSampleDist = distance;
      if (this.ghostRecording.length < 180) {
        this.ghostRecording.push([Math.round(distance), lane, Math.round(y * 10) / 10]);
      }
    }

    getGhostPoseAt(distance) {
      if (!this.incomingGhost || !this.incomingGhost.p || !this.incomingGhost.p.length) return null;
      const pts = this.incomingGhost.p;
      let best = pts[0];
      for (let i = 0; i < pts.length; i++) {
        if (pts[i][0] <= distance) best = pts[i];
        else break;
      }
      if (distance > (this.incomingGhost.d || 0) + 18) return null;
      return { lane: best[1], y: best[2] || 0 };
    }

    /* ---------------- SPEEDRUN SPLITS ---------------- */
    recordWorldSplit(worldId) {
      const elapsedSec = Math.round(((performance.now() - this.runStartTime) / 1000) * 10) / 10;
      const prev = this.bestSplits[worldId];
      let deltaText = elapsedSec + 's';
      if (typeof prev === 'number') {
        const diff = Math.round((elapsedSec - prev) * 10) / 10;
        deltaText = (diff <= 0 ? '⚡ ' + diff : '+' + diff) + 's';
        if (elapsedSec < prev) {
          this.bestSplits[worldId] = elapsedSec;
          this._saveJSON('astra_v3_splits', this.bestSplits);
        }
      } else {
        this.bestSplits[worldId] = elapsedSec;
        this._saveJSON('astra_v3_splits', this.bestSplits);
      }
      return { elapsedSec, deltaText };
    }

    /* ---------------- PERMADEATH SCARS ---------------- */
    togglePermadeath() {
      this.permadeathEnabled = !this.permadeathEnabled;
      localStorage.setItem('astra_v3_permadeath', this.permadeathEnabled ? '1' : '0');
      return this.permadeathEnabled;
    }

    recordScar(worldId, distance, lane) {
      if (!this.permadeathEnabled) return;
      this.scars.push({ w: worldId, d: Math.round(distance), l: lane });
      if (this.scars.length > 24) this.scars.shift();
      this._saveJSON('astra_v3_scars', this.scars);
    }

    getScarsForWorld(worldId) {
      if (!this.permadeathEnabled) return [];
      return this.scars.filter((s) => s.w === worldId);
    }

    /* ---------------- MIDNIGHT & BATTERY RED-ALERT ---------------- */
    isMidnightActive() {
      const hr = new Date().getHours();
      return this.midnightManual || hr >= 22 || hr < 5;
    }

    toggleMidnight() {
      this.midnightManual = !this.midnightManual;
      localStorage.setItem('astra_v3_midnight', this.midnightManual ? '1' : '0');
      return this.isMidnightActive();
    }

    _initBatteryMonitor() {
      if (!navigator.getBattery) return;
      navigator.getBattery().then((bat) => {
        const update = () => { this.batteryLow = bat.level <= 0.15 && !bat.charging; };
        update();
        bat.addEventListener('levelchange', update);
        bat.addEventListener('chargingchange', update);
      }).catch(() => {});
    }

    isBatteryAlertActive() {
      return this.batteryLow || this.batteryDemo;
    }

    toggleBatteryDemo() {
      this.batteryDemo = !this.batteryDemo;
      return this.batteryDemo;
    }

    getScoreMultiplier() {
      let m = 1;
      if (this.isMidnightActive()) m *= 1.5;
      if (this.isBatteryAlertActive()) m *= 2.0;
      return m;
    }

    /* ---------------- VIRAL LINK BUILDERS ---------------- */
    _baseUrl() {
      return global.location.origin + global.location.pathname;
    }

    buildGhostShareLink(heroId, distance) {
      const payload = safeB64Encode({ h: heroId, d: Math.round(distance), p: this.ghostRecording.slice(0, 75) });
      return this._baseUrl() + '?ghost=' + encodeURIComponent(payload);
    }

    buildRelayShareLink(heroId, distance, score, worldsCleared) {
      const payload = safeB64Encode({ h: heroId, d: Math.round(distance), s: Math.round(score), w: worldsCleared });
      return this._baseUrl() + '?relay=' + encodeURIComponent(payload);
    }

    buildTrollShareLink() {
      const seed = Math.random().toString(36).slice(2, 8);
      const payload = safeB64Encode({ seed });
      return this._baseUrl() + '?troll=' + encodeURIComponent(payload);
    }

    buildDailyEmojiScorecard(heroName, score, distance, worldsCleared, bossHits) {
      const blocks = '🟨'.repeat(Math.min(10, Math.max(1, worldsCleared + 1))) + '⬛'.repeat(Math.max(0, 9 - worldsCleared));
      return [
        '⚔️ VARNOVYA: ASTRAGUARD v3 (' + this.dailyDate + ')',
        '🦸 Hero: ' + heroName,
        '🏆 Score: ' + score + ' | 🏃 ' + distance + 'm',
        '🌍 Worlds: ' + worldsCleared + ' | 👹 MWOSA Hits: ' + bossHits,
        blocks,
        this._baseUrl()
      ].join('\n');
    }

    async copyOrShare(title, text, url) {
      const fullText = url ? text + '\n' + url : text;
      if (navigator.share) {
        try {
          await navigator.share({ title, text, url: url || undefined });
          return { ok: true, method: 'share' };
        } catch (e) {}
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
          await navigator.clipboard.writeText(fullText);
          return { ok: true, method: 'clipboard' };
        } catch (e) {}
      }
      return { ok: false, text: fullText };
    }

    /* ---------------- 9:16 AUTO-REEL RECORDER ---------------- */
    startReelRecording(canvasEl) {
      if (!canvasEl || !canvasEl.captureStream || !global.MediaRecorder) {
        return { ok: false, reason: 'Is browser mein Reel Recording supported nahi hai' };
      }
      try {
        const stream = canvasEl.captureStream(30);
        const mime = MediaRecorder.isTypeSupported('video/webm;codecs=vp9') ? 'video/webm;codecs=vp9' : 'video/webm';
        this.recordedChunks = [];
        this.mediaRecorder = new MediaRecorder(stream, { mimeType: mime });
        this.mediaRecorder.ondataavailable = (e) => {
          if (e.data && e.data.size > 0) this.recordedChunks.push(e.data);
        };
        this.mediaRecorder.start(250);
        this.isRecording = true;
        return { ok: true };
      } catch (e) {
        return { ok: false, reason: 'Recording start nahi ho saki' };
      }
    }

    stopReelRecording() {
      return new Promise((resolve) => {
        if (!this.mediaRecorder || !this.isRecording) {
          resolve({ ok: false });
          return;
        }
        this.isRecording = false;
        this.mediaRecorder.onstop = () => {
          const blob = new Blob(this.recordedChunks, { type: 'video/webm' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = 'astraguard-reel-' + Date.now() + '.webm';
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(() => URL.revokeObjectURL(url), 4000);
          resolve({ ok: true });
        };
        this.mediaRecorder.stop();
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
        return { active: false, reason: 'Mic control is browser par available nahi hai' };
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
        return { active: false, reason: 'Mic permission deny ho gayi' };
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
