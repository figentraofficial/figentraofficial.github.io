window.CHAKRA = window.CHAKRA || {};

(function (C) {
  'use strict';

  const $ = (id) => document.getElementById(id);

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

    recording: false,
    mediaRecorder: null,
    recChunks: [],
    recCanvas: null,
    recCtx: null,
    recRatio: C.Storage.data.recRatio || '16:9',
    pendingTrapSeed: null,
    lastTrapUrl: '',
    lastQrName: '',

    init() {
      this.bindViralEvents();
      this.updateRecRatioUI();
      this.hookWorldRenderForRecording();
      this.checkIncomingTrapLink();
    },

    buildChallengeUrl(rawName) {
      const cleanName = (rawName || 'WARRIOR').trim().slice(0, 14);
      const payload = {
        n: cleanName,
        s: C.Game.selectedSeasonId,
        l: C.Game.selectedLocId
      };
      const base = window.location.origin + window.location.pathname;
      return {
        name: cleanName,
        seed: 'QR-' + cleanName.toUpperCase(),
        url: `${base}?trap=${toBase64(JSON.stringify(payload))}`
      };
    },

    /* ==================== 1. AUTO-LOAD SCANNED QR / WHATSAPP TRAP LINK ==================== */
    checkIncomingTrapLink() {
      const params = new URLSearchParams(window.location.search);
      const trapRaw = params.get('trap');
      if (!trapRaw) return;

      try {
        const p = JSON.parse(fromBase64(trapRaw));
        if (!p) return;
        const name = p.n || p.by || 'Friend';
        this.pendingTrapSeed = p.seed || ('QR-' + String(name).toUpperCase());
        if (p.s && C.SEASONS.some((x) => x.id === p.s)) C.Game.selectedSeasonId = p.s;
        if (p.l && C.LOCATIONS.some((x) => x.id === p.l)) C.Game.selectedLocId = p.l;
        C.Game.renderLobby();
        if ($('qrSeedInput')) $('qrSeedInput').value = name;

        C.Game.showAlert(`🔥 ${name}'s 3D Battle Zone Loaded! Tap ENTER!`);
        const playBtn = $('btnPlayEndless');
        if (playBtn) {
          playBtn.textContent = `🔥 ACCEPT ${String(name).toUpperCase()}'S BATTLE`;
          playBtn.onclick = () => {
            C.Audio.uiClick();
            const seed = this.pendingTrapSeed;
            this.pendingTrapSeed = null;
            playBtn.textContent = C.Game.t('playBtn');
            playBtn.onclick = () => {
              C.Audio.uiClick();
              C.Game.startNewRun({ seed: 'BATTLE-' + Date.now(), mode: 'open' });
            };
            C.Game.startNewRun({ seed, mode: 'trap' });
          };
        }
      } catch (e) {}
    },

    /* ==================== 2. PRO REAL SCANNABLE QR POSTER GENERATOR ==================== */
    bindViralEvents() {
      const btnGen = $('btnGenQrMaze');
      const btnDl = $('btnDownloadQr');
      const btnShare = $('btnShareTrap');
      const btn916 = $('btnRecFormat916');
      const btn169 = $('btnRecFormat169');

      if (btnGen) {
        btnGen.onclick = () => {
          C.Audio.uiClick();
          const raw = ($('qrSeedInput').value || '').trim() || 'VARNOVYA';
          const info = this.buildChallengeUrl(raw);

          // Second tap enters this exact challenge zone directly
          if (this.lastQrName === info.name && $('qrCanvas').style.display === 'block') {
            window.closeAllModals();
            C.Game.startNewRun({ seed: info.seed, mode: 'qr' });
            return;
          }

          this.lastQrName = info.name;
          this.lastTrapUrl = info.url;
          this.renderProScannableQrCard(info.url, info.name);
          if (btnDl) btnDl.classList.remove('hidden');
          btnGen.textContent = '▶ Enter This Zone';
          C.Game.showAlert('✅ Pro Scannable QR Ready! Scan or Save Card!');
        };
      }

      if ($('qrSeedInput')) {
        $('qrSeedInput').addEventListener('input', () => {
          this.lastQrName = '';
          if (btnGen) btnGen.textContent = '⚡ Generate Pro QR';
        });
      }

      if (btnDl) {
        btnDl.onclick = () => {
          C.Audio.uiClick();
          const canvas = $('qrCanvas');
          if (!canvas || canvas.style.display === 'none') return;
          const a = document.createElement('a');
          a.href = canvas.toDataURL('image/png');
          a.download = `varnovya-chakravyuh-qr-${(this.lastQrName || 'battle').toLowerCase()}.png`;
          document.body.appendChild(a);
          a.click();
          setTimeout(() => document.body.removeChild(a), 300);
          C.Game.showAlert('🖼 Pro QR Poster Saved to Gallery!');
        };
      }

      if (btnShare) {
        btnShare.onclick = async () => {
          C.Audio.uiClick();
          const raw = ($('qrSeedInput').value || '').trim() || 'Warrior';
          const info = this.buildChallengeUrl(raw);
          this.lastQrName = info.name;
          this.lastTrapUrl = info.url;
          this.renderProScannableQrCard(info.url, info.name);
          if (btnDl) btnDl.classList.remove('hidden');

          const msg = `⚔️ I challenged you in *Varnovya: Chakravyuh 3D* (${info.name}'s Open World)! Defeat the Mega Boss & claim White Jinn Merc's Gift:\n${info.url}`;

          if (navigator.share) {
            try {
              await navigator.share({ title: 'Varnovya: Chakravyuh 3D Challenge', text: msg, url: info.url });
              return;
            } catch (e) {}
          }
          try {
            await navigator.clipboard.writeText(msg);
            C.Game.showAlert('📲 Challenge Link Copied! Paste in WhatsApp!');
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

    renderProScannableQrCard(url, label) {
      const canvas = $('qrCanvas');
      if (!canvas) return;
      canvas.style.display = 'block';
      const ctx = canvas.getContext('2d');
      const w = canvas.width;
      const h = canvas.height;

      // 1. Luxury Dark-Gold Pro Gaming Card Background
      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, '#0a1228');
      bg.addColorStop(0.5, '#131d3d');
      bg.addColorStop(1, '#060914');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Outer Gold Border Frame
      ctx.strokeStyle = '#f5c451';
      ctx.lineWidth = 4;
      ctx.strokeRect(8, 8, w - 16, h - 16);
      ctx.strokeStyle = 'rgba(56, 232, 255, 0.45)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(14, 14, w - 28, h - 28);

      // Header Branding
      ctx.fillStyle = '#38e8ff';
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('OFFICIAL 3D BATTLE PASS • FREE WEB GAME', w / 2, 36);

      ctx.fillStyle = '#f5c451';
      ctx.font = '900 20px sans-serif';
      ctx.fillText('VARNOVYA: CHAKRAVYUH', w / 2, 62);

      // 2. Crisp White Quiet Zone Box for 100% Reliable Camera Scanning
      const qrBoxSize = 230;
      const qrX = (w - qrBoxSize) / 2;
      const qrY = 78;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.roundRect(qrX, qrY, qrBoxSize, qrBoxSize, 14);
      ctx.fill();

      // 3. Generate Real ISO Scannable QR Matrix
      if (typeof window.qrcode === 'function') {
        const qr = window.qrcode(0, 'M');
        qr.addData(url);
        qr.make();
        const count = qr.getModuleCount();
        const pad = 16;
        const cell = (qrBoxSize - pad * 2) / count;

        ctx.fillStyle = '#070b17';
        for (let r = 0; r < count; r++) {
          for (let c = 0; c < count; c++) {
            if (qr.isDark(r, c)) {
              ctx.fillRect(qrX + pad + c * cell, qrY + pad + r * cell, Math.ceil(cell), Math.ceil(cell));
            }
          }
        }
      } else {
        // Offline Fallback Pattern
        const rng = C.createRNG(url);
        const cells = 21;
        const pad = 16;
        const cell = (qrBoxSize - pad * 2) / cells;
        ctx.fillStyle = '#070b17';
        for (let r = 0; r < cells; r++) {
          for (let c = 0; c < cells; c++) {
            if (rng() > 0.48) ctx.fillRect(qrX + pad + c * cell, qrY + pad + r * cell, cell, cell);
          }
        }
      }

      // 4. Footer Challenge Info
      const loc = C.LOCATIONS.find((l) => l.id === C.Game.selectedLocId) || C.LOCATIONS[0];
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 16px sans-serif';
      ctx.fillText(`⚔ ${String(label).toUpperCase()}'S ZONE`, w / 2, 336);

      ctx.fillStyle = '#9aa7c7';
      ctx.font = 'bold 11px sans-serif';
      ctx.fillText(loc.name.toUpperCase(), w / 2, 356);

      ctx.fillStyle = '#2ee59d';
      ctx.font = 'bold 12px sans-serif';
      ctx.fillText('📱 SCAN CAMERA TO ENTER INSTANTLY', w / 2, 384);
    },

    /* ==================== 3. PANIC REACTION CAM ==================== */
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

    /* ==================== 4. 9:16 & 16:9 GAMEPLAY RECORDER ==================== */
    hookWorldRenderForRecording() {
      if (!C.World3D || typeof C.World3D.update !== 'function') return;
      const origUpdate = C.World3D.update.bind(C.World3D);
      C.World3D.update = (...args) => {
        origUpdate(...args);
        if (this.recording) this.compositeRecordingFrame();
      };
    },

    toggleRecorder() {
      if (this.recording) this.stopRecorder();
      else this.startRecorder();
    },

    startRecorder() {
      if (typeof MediaRecorder === 'undefined') {
        C.Game.showAlert('Recording not supported in this browser.');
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
      const mimes = ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm', 'video/mp4'];
      let chosen = '';
      for (const m of mimes) {
        if (MediaRecorder.isTypeSupported(m)) { chosen = m; break; }
      }

      try {
        this.recChunks = [];
        this.mediaRecorder = new MediaRecorder(stream, chosen ? { mimeType: chosen } : undefined);
        this.mediaRecorder.ondataavailable = (e) => { if (e.data && e.data.size > 0) this.recChunks.push(e.data); };
        this.mediaRecorder.onstop = () => this.saveRecordedClip(chosen);
        this.mediaRecorder.start(250);
        this.recording = true;
        const btn = $('btnRec');
        if (btn) { btn.textContent = '⏹'; btn.classList.add('btn-danger'); }
        C.Game.showAlert(`⏺ Recording Started (${this.recRatio})`);
      } catch (e) {
        C.Game.showAlert('Could not start recorder.');
      }
    },

    compositeRecordingFrame() {
      const src = $('gameCanvas');
      const dst = this.recCanvas;
      const ctx = this.recCtx;
      if (!src || !dst || !ctx) return;

      const sw = src.width || window.innerWidth;
      const sh = src.height || window.innerHeight;
      const dw = dst.width, dh = dst.height;
      const scale = Math.max(dw / sw, dh / sh);
      const drawW = sw * scale, drawH = sh * scale;

      ctx.fillStyle = '#05070e';
      ctx.fillRect(0, 0, dw, dh);
      ctx.drawImage(src, (dw - drawW) / 2, (dh - drawH) / 2, drawW, drawH);

      const vid = $('panicCamVideo');
      if (this.panicActive && vid && vid.readyState >= 2) {
        const pip = Math.round(dw * 0.22);
        const px = dw - pip - 24, py = 24;
        ctx.save();
        ctx.strokeStyle = '#ff3b5c';
        ctx.lineWidth = 4;
        ctx.strokeRect(px, py, pip, pip);
        ctx.translate(px + pip, py);
        ctx.scale(-1, 1);
        ctx.drawImage(vid, 0, 0, pip, pip);
        ctx.restore();
      }

      const st = C.Game.state;
      ctx.fillStyle = 'rgba(5, 8, 18, 0.72)';
      ctx.fillRect(18, dh - 56, 390, 38);
      ctx.fillStyle = '#f5c451';
      ctx.font = 'bold 18px sans-serif';
      const txt = st ? `ZONE #${st.zone} • KILLS ${st.runKills} • HP ${Math.round(st.hp)}` : 'CHAKRAVYUH';
      ctx.fillText(`VARNOVYA: CHAKRAVYUH • ${txt}`, 30, dh - 31);
    },

    stopRecorder() {
      if (!this.recording) return;
      this.recording = false;
      try { if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') this.mediaRecorder.stop(); } catch (e) {}
      const btn = $('btnRec');
      if (btn) { btn.textContent = '⏺'; btn.classList.remove('btn-danger'); }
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
      setTimeout(() => { document.body.removeChild(a); URL.revokeObjectURL(url); }, 1500);
      C.Game.showAlert('🎬 Gameplay Clip Saved!');
    },

    onGameOver() {
      if (this.recording) setTimeout(() => this.stopRecorder(), 600);
    },

    /* ==================== 5. SHARE WARRIOR DNA CARD ==================== */
    async shareDna() {
      const s = C.Game.state;
      if (!s) return;
      const hero = C.CHARACTERS[s.heroId] || C.CHARACTERS.acp;
      const rank = $('dnaRank') ? $('dnaRank').textContent : 'Open-World Warrior';
      const url = window.location.origin + window.location.pathname;
      const text = `⚔️ VARNOVYA: CHAKRAVYUH 3D — Warrior DNA\n🏅 Rank: ${rank}\n🦸 Hero: ${hero.name}\n🌍 Zone: #${s.zone} | ☠ Kills: ${s.runKills} | 🐢 Robot Lv ${s.robotPower}\nPlay Free: ${url}`;

      if (navigator.share) {
        try { await navigator.share({ title: 'Varnovya: Chakravyuh Warrior DNA', text, url }); return; } catch (e) {}
      }
      try {
        await navigator.clipboard.writeText(text);
        C.Game.showAlert('📤 Warrior DNA Copied!');
      } catch (e) {
        window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank');
      }
    }
  };

  C.Extras = Extras;
})(window.CHAKRA);
