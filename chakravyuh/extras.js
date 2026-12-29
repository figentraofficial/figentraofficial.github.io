window.CHAKRA = window.CHAKRA || {};

(function (C) {
  'use strict';

  const $ = (id) => document.getElementById(id);

  // UTF-8 safe Base64 helpers (Hindi + English names dono bina error ke encode/decode honge)
  function toBase64(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = '';
    bytes.forEach((b) => { bin += String.fromCharCode(b); });
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function fromBase64(b64) {
    const pad = b64.replace(/-/g, '+').replace(/_/g, '/');
    const bin = atob(pad);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }

  const Extras = {
    panicStream: null,
    panicActive: false,

    // Video Recorder State
    recording: false,
    mediaRecorder: null,
    recChunks: [],
    recCanvas: null,
    recCtx: null,
    recRatio: C.Storage.data.recRatio || '16:9',
    pendingTrapSeed: null,
    lastGeneratedSeed: null,

    init() {
      this.bindViralEvents();
      this.updateRecRatioUI();
      this.hookWorldRenderForRecording();
      this.checkIncomingTrapLink();
    },

    /* ==================== 1. INCOMING WHATSAPP BASE64 TRAP LINK ==================== */
    checkIncomingTrapLink() {
      const params = new URLSearchParams(window.location.search);
      const trapRaw = params.get('trap');
      if (!trapRaw) return;

      try {
        const payload = JSON.parse(fromBase64(trapRaw));
        if (payload && payload.seed) {
          this.pendingTrapSeed = String(payload.seed);
          if (payload.s && C.SEASONS.some((x) => x.id === payload.s)) {
            C.Game.selectedSeasonId = payload.s;
          }
          if (payload.l && C.LOCATIONS.some((x) => x.id === payload.l)) {
            C.Game.selectedLocId = payload.l;
          }
          C.Game.renderLobby();
          if ($('qrSeedInput')) $('qrSeedInput').value = this.pendingTrapSeed;

          const fromTxt = payload.by ? ` from ${payload.by}` : '';
          C.Game.showAlert(`🔗 Trap Chakravyuh${fromTxt} Ready! Tap ENTER to Survive!`);

          // Override Endless button once so tapping Play enters the exact Trap Maze
          const playBtn = $('btnPlayEndless');
          if (playBtn) {
            playBtn.textContent = '🔥 ACCEPT TRAP CHAKRAVYUH';
            playBtn.onclick = () => {
              C.Audio.uiClick();
              const seedToRun = this.pendingTrapSeed;
              this.pendingTrapSeed = null;
              playBtn.textContent = C.Game.t('playBtn');
              playBtn.onclick = () => {
                C.Audio.uiClick();
                C.Game.startNewRun({ seed: 'ENDLESS-' + Date.now(), mode: 'endless' });
              };
              C.Game.startNewRun({ seed: seedToRun, mode: 'trap' });
            };
          }
        }
      } catch (e) {
        // Ignore malformed trap param
      }
    },

    /* ==================== 2. NAME-TO-QR MAZE & WHATSAPP TRAP LINK ==================== */
    bindViralEvents() {
      const btnGen = $('btnGenQrMaze');
      const btnShare = $('btnShareTrap');
      const btn916 = $('btnRecFormat916');
      const btn169 = $('btnRecFormat169');

      if (btnGen) {
        btnGen.onclick = () => {
          C.Audio.uiClick();
          const rawName = ($('qrSeedInput').value || '').trim() || 'VARNOVYA';
          const seed = 'QR-' + rawName.toUpperCase().slice(0, 20);

          // First click draws the unique Maze-QR glyph; second click launches that exact 3D maze
          if (this.lastGeneratedSeed === seed && $('qrCanvas').style.display === 'block') {
            window.closeAllModals();
            C.Game.startNewRun({ seed, mode: 'qr' });
            return;
          }

          this.lastGeneratedSeed = seed;
          this.drawSeedQrCanvas(seed, rawName);
          btnGen.textContent = '▶ Enter This QR Maze';
          C.Game.showAlert('QR Maze Ready! Tap again to Enter 3D World');
        };
      }

      if ($('qrSeedInput')) {
        $('qrSeedInput').addEventListener('input', () => {
          this.lastGeneratedSeed = null;
          if (btnGen) btnGen.textContent = 'Generate QR & Play';
        });
      }

      if (btnShare) {
        btnShare.onclick = async () => {
          C.Audio.uiClick();
          const rawName = ($('qrSeedInput').value || '').trim() || 'Shadow';
          const seed = 'TRAP-' + rawName.toUpperCase().slice(0, 16) + '-' + (Date.now() % 1000);
          this.drawSeedQrCanvas(seed, rawName);

          const payload = {
            seed,
            s: C.Game.selectedSeasonId,
            l: C.Game.selectedLocId,
            by: rawName.slice(0, 18)
          };
          const baseUrl = window.location.origin + window.location.pathname;
          const trapUrl = `${baseUrl}?trap=${toBase64(JSON.stringify(payload))}`;
          const msg = `🌀 I locked you inside my 3D *Varnovya: Chakravyuh* Trap (${rawName})! Can you escape White Jinn Merc?\n${trapUrl}`;

          if (navigator.share) {
            try {
              await navigator.share({ title: 'Varnovya: Chakravyuh Trap', text: msg, url: trapUrl });
              return;
            } catch (e) {}
          }

          try {
            await navigator.clipboard.writeText(msg);
            C.Game.showAlert('📲 WhatsApp Trap Link Copied! Paste in WhatsApp!');
          } catch (e) {
            window.open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank');
          }
        };
      }

      if (btn916) {
        btn916.onclick = () => {
          C.Audio.uiClick();
          this.recRatio = '9:16';
          C.Storage.data.recRatio = '9:16';
          C.Storage.save();
          this.updateRecRatioUI();
        };
      }

      if (btn169) {
        btn169.onclick = () => {
          C.Audio.uiClick();
          this.recRatio = '16:9';
          C.Storage.data.recRatio = '16:9';
          C.Storage.save();
          this.updateRecRatioUI();
        };
      }
    },

    updateRecRatioUI() {
      const b916 = $('btnRecFormat916');
      const b169 = $('btnRecFormat169');
      if (!b916 || !b169) return;
      b916.className = 'btn ' + (this.recRatio === '9:16' ? 'btn-cyan' : 'btn-ghost');
      b169.className = 'btn ' + (this.recRatio === '16:9' ? 'btn-cyan' : 'btn-ghost');
    },

    drawSeedQrCanvas(seed, label) {
      const canvas = $('qrCanvas');
      if (!canvas) return;
      canvas.style.display = 'block';
      const ctx = canvas.getContext('2d');
      const w = canvas.width;
      const h = canvas.height;
      const cells = 21;
      const pad = 12;
      const cellPx = (w - pad * 2) / cells;
      const rng = C.createRNG(seed);

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, w, h);

      // Draw 3 standard finder patterns
      const drawFinder = (gx, gy) => {
        ctx.fillStyle = '#080c18';
        ctx.fillRect(pad + gx * cellPx, pad + gy * cellPx, cellPx * 7, cellPx * 7);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(pad + (gx + 1) * cellPx, pad + (gy + 1) * cellPx, cellPx * 5, cellPx * 5);
        ctx.fillStyle = '#080c18';
        ctx.fillRect(pad + (gx + 2) * cellPx, pad + (gy + 2) * cellPx, cellPx * 3, cellPx * 3);
      };
      drawFinder(0, 0);
      drawFinder(cells - 7, 0);
      drawFinder(0, cells - 7);

      // Deterministic Maze-QR data modules derived from Name Seed
      ctx.fillStyle = '#080c18';
      for (let y = 0; y < cells; y++) {
        for (let x = 0; x < cells; x++) {
          const inTL = x < 8 && y < 8;
          const inTR = x >= cells - 8 && y < 8;
          const inBL = x < 8 && y >= cells - 8;
          if (inTL || inTR || inBL) continue;
          if (rng() > 0.48) {
            ctx.fillRect(pad + x * cellPx, pad + y * cellPx, cellPx + 0.3, cellPx + 0.3);
          }
        }
      }

      // Gold center emblem
      ctx.fillStyle = '#f5c451';
      ctx.fillRect(w / 2 - 14, h / 2 - 14, 28, 28);
      ctx.fillStyle = '#080c18';
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('VC', w / 2, h / 2 + 4);

      // Seed caption strip
      ctx.fillStyle = '#080c18';
      ctx.font = 'bold 9px monospace';
      ctx.fillText(String(label || seed).slice(0, 22).toUpperCase(), w / 2, h - 2);
    },

    /* ==================== 3. PANIC REACTION CAM (FRONT CAMERA PiP) ==================== */
    async togglePanicCam() {
      const box = $('panicCamBox');
      const vid = $('panicCamVideo');
      const btn = $('btnPanicCam');
      if (!box || !vid) return;

      if (this.panicActive) {
        if (this.panicStream) {
          this.panicStream.getTracks().forEach((t) => t.stop());
          this.panicStream = null;
        }
        vid.srcObject = null;
        box.style.display = 'none';
        this.panicActive = false;
        if (btn) btn.classList.remove('btn-danger');
        C.Game.showAlert('📷 Panic Cam OFF');
        return;
      }

      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        C.Game.showAlert('Camera not supported on this browser.');
        return;
      }

      try {
        this.panicStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user', width: { ideal: 320 }, height: { ideal: 320 } },
          audio: false
        });
        vid.srcObject = this.panicStream;
        box.style.display = 'block';
        this.panicActive = true;
        if (btn) btn.classList.add('btn-danger');
        C.Game.showAlert('📷 Panic Reaction Cam ON');
      } catch (e) {
        C.Game.showAlert('Camera permission denied.');
      }
    },

    /* ==================== 4. 9:16 & 16:9 GAMEPLAY VIDEO RECORDER ==================== */
    hookWorldRenderForRecording() {
      if (!C.World3D || typeof C.World3D.update !== 'function') return;
      const origUpdate = C.World3D.update.bind(C.World3D);
      C.World3D.update = (...args) => {
        origUpdate(...args);
        if (this.recording) this.compositeRecordingFrame();
      };
    },

    toggleRecorder() {
      if (this.recording) {
        this.stopRecorder();
      } else {
        this.startRecorder();
      }
    },

    startRecorder() {
      if (typeof MediaRecorder === 'undefined') {
        C.Game.showAlert('Video recording is not supported in this browser.');
        return;
      }

      const isVert = this.recRatio === '9:16';
      this.recCanvas = document.createElement('canvas');
      this.recCanvas.width = isVert ? 720 : 1280;
      this.recCanvas.height = isVert ? 1280 : 720;
      this.recCtx = this.recCanvas.getContext('2d');

      if (!this.recCanvas.captureStream) {
        C.Game.showAlert('Canvas captureStream unsupported.');
        return;
      }

      const stream = this.recCanvas.captureStream(30);
      const mimeTypes = [
        'video/webm;codecs=vp9',
        'video/webm;codecs=vp8',
        'video/webm',
        'video/mp4'
      ];
      let chosenMime = '';
      for (const m of mimeTypes) {
        if (MediaRecorder.isTypeSupported(m)) { chosenMime = m; break; }
      }

      try {
        this.recChunks = [];
        this.mediaRecorder = new MediaRecorder(stream, chosenMime ? { mimeType: chosenMime } : undefined);
        this.mediaRecorder.ondataavailable = (e) => {
          if (e.data && e.data.size > 0) this.recChunks.push(e.data);
        };
        this.mediaRecorder.onstop = () => this.saveRecordedClip(chosenMime);
        this.mediaRecorder.start(250);
        this.recording = true;

        const btn = $('btnRec');
        if (btn) {
          btn.textContent = '⏹ STOP';
          btn.classList.add('btn-danger');
        }
        C.Game.showAlert(`⏺ Recording Started (${this.recRatio})`);
      } catch (e) {
        C.Game.showAlert('Could not start recorder on this device.');
      }
    },

    compositeRecordingFrame() {
      const src = $('gameCanvas');
      const dst = this.recCanvas;
      const ctx = this.recCtx;
      if (!src || !dst || !ctx) return;

      const sw = src.width || window.innerWidth;
      const sh = src.height || window.innerHeight;
      const dw = dst.width;
      const dh = dst.height;

      // Center-crop / cover fit 3D WebGL frame cleanly into 9:16 or 16:9
      const scale = Math.max(dw / sw, dh / sh);
      const drawW = sw * scale;
      const drawH = sh * scale;
      const dx = (dw - drawW) / 2;
      const dy = (dh - drawH) / 2;

      ctx.fillStyle = '#05070e';
      ctx.fillRect(0, 0, dw, dh);
      ctx.drawImage(src, dx, dy, drawW, drawH);

      // Composite Panic Reaction Cam PiP if enabled
      const vid = $('panicCamVideo');
      if (this.panicActive && vid && vid.readyState >= 2) {
        const pipSize = Math.round(dw * 0.22);
        const px = dw - pipSize - 24;
        const py = 24;
        ctx.save();
        ctx.strokeStyle = '#ff3b5c';
        ctx.lineWidth = 4;
        ctx.strokeRect(px, py, pipSize, pipSize);
        ctx.translate(px + pipSize, py);
        ctx.scale(-1, 1);
        ctx.drawImage(vid, 0, 0, pipSize, pipSize);
        ctx.restore();
      }

      // Clean Brand & Gate Watermark Bar
      const st = C.Game.state;
      ctx.fillStyle = 'rgba(5, 8, 18, 0.68)';
      ctx.fillRect(18, dh - 56, 360, 38);
      ctx.fillStyle = '#f5c451';
      ctx.font = 'bold 18px sans-serif';
      const gTxt = st ? `GATE #${st.gate} • HP ${Math.round(st.hp)}` : 'CHAKRAVYUH';
      ctx.fillText(`VARNOVYA: CHAKRAVYUH • ${gTxt}`, 30, dh - 31);
    },

    stopRecorder() {
      if (!this.recording) return;
      this.recording = false;
      try {
        if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
          this.mediaRecorder.stop();
        }
      } catch (e) {}

      const btn = $('btnRec');
      if (btn) {
        btn.textContent = '⏺ REC';
        btn.classList.remove('btn-danger');
      }
    },

    saveRecordedClip(mime) {
      if (!this.recChunks.length) return;
      const ext = (mime && mime.includes('mp4')) ? 'mp4' : 'webm';
      const blob = new Blob(this.recChunks, { type: mime || 'video/webm' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `varnovya-chakravyuh-${this.recRatio.replace(':', 'x')}-${Date.now()}.${ext}`;
      document.body.appendChild(a);
      a.click();
      setTimeout(() => {
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      }, 1500);
      C.Game.showAlert('🎬 Gameplay Clip Saved!');
    },

    onGameOver() {
      if (this.recording) {
        setTimeout(() => this.stopRecorder(), 700);
      }
    },

    /* ==================== 5. SHAREABLE NAVIGATOR DNA CARD ==================== */
    async shareDna() {
      const s = C.Game.state;
      if (!s) return;
      const hero = C.CHARACTERS[s.heroId] || C.CHARACTERS.acp;
      const rank = $('dnaRank') ? $('dnaRank').textContent : 'Shadow Runner';
      const secs = Math.max(1, Math.round((performance.now() - s.startTime) / 1000));
      const gameUrl = window.location.origin + window.location.pathname;
      const text = `🌀 VARNOVYA: CHAKRAVYUH — Navigator DNA\n🏅 Rank: ${rank}\n🦸 Hero: ${hero.name}\n🚪 Gate Reached: #${s.gate}\n⏱ Survived: ${secs}s | 💎 Shards: +${s.runShards}\nPlay Free: ${gameUrl}`;

      if (navigator.share) {
        try {
          await navigator.share({ title: 'Varnovya: Chakravyuh DNA Card', text, url: gameUrl });
          return;
        } catch (e) {}
      }

      try {
        await navigator.clipboard.writeText(text);
        C.Game.showAlert('📤 Navigator DNA Copied! Share Anywhere!');
      } catch (e) {
        window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank');
      }
    }
  };

  C.Extras = Extras;
})(window.CHAKRA);
