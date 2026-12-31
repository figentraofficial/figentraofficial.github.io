/* IntraEdit Core Upgrade v1.5 — packs/core-upgrade.js
 * - Clean Topbar with ⋮ Three-Dot Menu: Export ↗ stays 100% visible on every mobile screen!
 * - 50-Min Timeline & Strict 30-Min (1800s) Export Engine (IndexedDB Disk-Streaming + Screen Wake Lock + Cancel Export)
 * - Dual Export Studio: Video (720p / 1080p @ 30 / 60 FPS) + HD Static Image (PNG/JPG) + 1-Tap YouTube Thumbnail
 * - Elevated Finger-Friendly Bottom Dock + Modular Lazy Pack Hub (window.IE_HUB) + Universal Search/Favs/Recents/Brand Kit
 * - PixelLab-style Green Save Confirmation + 100% English About App & User Guide + Figentra Free Materials Hub
 */
(() => {
  'use strict';
  const IE = window.IE;
  if (!IE) return;

  /* ==================== 1. CLEAN MOBILE TOPBAR + ELEVATED SMOOTH-TOUCH BOTTOM UI ==================== */
  const uiCss = document.createElement('style');
  uiCss.textContent = `
    .topbar { height:48px !important; padding:0 5px !important; gap:3px !important; }
    .tb-left, .tb-right { gap:3px !important; flex-shrink:0 !important; }
    .tb-logo { width:22px !important; height:22px !important; }
    .topbar .icon-btn { width:31px !important; height:33px !important; font-size:15px !important; border-radius:9px !important; }
    .topbar .pill-btn { height:33px !important; padding:0 8px !important; font-size:11px !important; border-radius:9px !important; }
    .topbar .pill-btn.export { padding:0 11px !important; font-size:11.5px !important; font-weight:900 !important; background:#EF4444 !important; border-color:#F87171 !important; color:#FFF !important; box-shadow:0 2px 10px rgba(239,68,68,.42); }
    @media (max-width: 390px) {
      .topbar .icon-btn { width:28px !important; font-size:14px !important; }
      .topbar .pill-btn { padding:0 6px !important; font-size:10.5px !important; }
      .topbar .pill-btn.export { padding:0 9px !important; font-size:11px !important; }
    }

    .playback-bar { height:42px !important; padding:0 5px !important; overflow-x:auto; scrollbar-width:none; }
    .playback-bar::-webkit-scrollbar { display:none; }
    .play-btn { width:36px !important; height:32px !important; font-size:14px !important; border-radius:9px !important; }
    .mini-sq { min-width:28px !important; height:28px !important; font-size:11.5px !important; border-radius:8px !important; }
    .bottom-dock { padding-bottom:env(safe-area-inset-bottom, 6px); }
    .tool-tray { max-height:48dvh !important; }
    .vn-toolbar { gap:6px !important; padding:7px 7px 11px !important; }
    .vn-btn { min-width:66px !important; height:54px !important; padding:5px 7px !important; border-radius:12px !important; background:#161F30 !important; border:1px solid #26334A !important; }
    .vn-btn .ic { font-size:20px !important; }
    .vn-btn .lb { font-size:10.5px !important; font-weight:800 !important; }
    .vn-btn.active { background:#2D1B22 !important; border-color:#EF4444 !important; color:#FCA5A5 !important; }
    .btn { height:35px !important; font-size:11.5px !important; border-radius:9px !important; }
    .btn.sm { height:29px !important; padding:0 8px !important; font-size:11px !important; }
    .sub-tab { height:31px !important; padding:0 11px !important; font-size:11px !important; border-radius:9px !important; }
    .tray-done { height:30px !important; padding:0 13px !important; font-size:11.5px !important; border-radius:8px !important; }

    .ie-srch-bar { display:flex; align-items:center; gap:5px; margin-bottom:7px; }
    .ie-srch-wrap { flex:1; position:relative; display:flex; align-items:center; }
    .ie-srch-in { width:100%; height:34px; border-radius:9px; border:1px solid #334155; background:#0B0F19; color:#F8FAFC; font-size:12px; padding:0 28px 0 10px; }
    .ie-srch-clr { position:absolute; right:6px; background:none; border:none; color:#94A3B8; font-size:14px; cursor:pointer; padding:2px 4px; }
    .ie-mini-pill { height:34px; padding:0 9px; border-radius:9px; border:1px solid #334155; background:#1B2436; color:#E2E8F0; font-size:12px; font-weight:800; cursor:pointer; white-space:nowrap; }
    .ie-mini-pill.active { background:#EF4444; border-color:#EF4444; color:#FFF; }
    .ie-fav-btn { position:absolute; top:3px; right:3px; width:20px; height:20px; border-radius:50%; border:none; background:rgba(15,23,42,0.82); color:#94A3B8; font-size:11px; display:grid; place-items:center; cursor:pointer; z-index:4; }
    .ie-fav-btn.on { color:#F43F5E; }
    .ie-hub-banner { display:flex; align-items:center; justify-content:space-between; gap:8px; padding:8px 11px; border-radius:11px; margin-bottom:7px; border:1px solid #0D9488; background:linear-gradient(135deg,#042F2E,#0F172A); text-decoration:none; color:#F8FAFC; }
    .ie-hub-pill { background:#14B8A6; color:#042F2E; font-size:10.5px; font-weight:900; padding:5px 10px; border-radius:999px; white-space:nowrap; }
    .ie-go-top { position:sticky; bottom:6px; left:50%; transform:translateX(-50%); margin:6px auto 0; display:none; align-items:center; gap:4px; background:#F8FAFC; color:#0F172A; border:none; border-radius:999px; padding:5px 12px; font-size:10.5px; font-weight:800; box-shadow:0 4px 16px rgba(0,0,0,0.55); cursor:pointer; z-index:6; }
    .ie-go-top.show { display:inline-flex; }
    .ie-save-ok { position:fixed; top:56px; left:50%; transform:translateX(-50%); z-index:150; background:linear-gradient(135deg,#15803D,#16A34A); color:#FFF; border:2px solid #86EFAC; padding:10px 16px; border-radius:14px; font-size:12.5px; font-weight:800; display:none; align-items:center; gap:8px; box-shadow:0 10px 30px rgba(0,0,0,0.65); max-width:92vw; }
    .ie-save-ok.show { display:flex; }

    /* === v1.5 CapCut / InShot / VN Style Focus Mode (Big Live Preview + Raised Tools) === */
    .app.ie-tool-open .timeline-shell { display:none !important; }
    .app.ie-tool-open .monitor-area { flex:1 !important; min-height:240px !important; padding:8px !important; }
    .app.ie-tool-open .playback-bar { height:40px !important; }
    .bottom-dock { padding-bottom:max(14px, env(safe-area-inset-bottom, 14px)) !important; }
    .tool-tray { max-height:46dvh !important; padding:10px 11px 12px !important; border-radius:16px 16px 0 0; }
    .vn-toolbar { gap:6px !important; padding:7px 7px 10px !important; }
    .ie-lock-pill { position:fixed; right:10px; top:54px; z-index:45; background:rgba(15,23,42,0.9); border:1px solid #334155; color:#F8FAFC; border-radius:999px; padding:5px 10px; font-size:11px; font-weight:800; display:none; align-items:center; gap:4px; cursor:pointer; box-shadow:0 4px 12px rgba(0,0,0,0.45); }
    .ie-lock-pill.show { display:inline-flex; }
    .ie-lock-pill.locked { background:#7C2D12; border-color:#F97316; color:#FEF08A; }
  `;
  document.head.appendChild(uiCss);

  /* ==================== 2. PIXELLAB-STYLE GREEN SAVE CONFIRMATION POPUP ==================== */
  const saveOkEl = document.createElement('div');
  saveOkEl.className = 'ie-save-ok';
  saveOkEl.id = 'ieSaveOkToast';
  document.body.appendChild(saveOkEl);
  let saveOkT = null;
  function showSaveConfirmed(msg) {
    saveOkEl.innerHTML = `<span style="font-size:18px;">✅</span><span>${msg}</span>`;
    saveOkEl.classList.add('show');
    clearTimeout(saveOkT);
    saveOkT = setTimeout(() => saveOkEl.classList.remove('show'), 3600);
  }

  /* ==================== 3. MODULAR PACK HUB (LAZY LOADER + FAVS + RECENTS + BRAND KIT) ==================== */
  const STORAGE_FAV = 'intraedit_favs_v1';
  const STORAGE_REC = 'intraedit_recents_v1';
  const STORAGE_BRAND = 'intraedit_brand_v1';
  const loadJson = (k, def) => { try { return JSON.parse(localStorage.getItem(k) || 'null') || def; } catch (_) { return def; } };
  const saveJson = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {} };

  const HUB = {
    packs: {},
    loading: {},
    favs: loadJson(STORAGE_FAV, {}),
    recents: loadJson(STORAGE_REC, {}),
    brand: loadJson(STORAGE_BRAND, { name: 'My Channel', colors: ['#EF4444', '#FACC15', '#38BDF8', '#0F172A'], font: 'Montserrat' }),
    drawEnhancedText: null,
    isFav(cat, id) { return (this.favs[cat] || []).includes(id); },
    toggleFav(cat, id) {
      const arr = this.favs[cat] || [];
      const i = arr.indexOf(id);
      if (i > -1) arr.splice(i, 1); else arr.unshift(id);
      this.favs[cat] = arr.slice(0, 120);
      saveJson(STORAGE_FAV, this.favs);
    },
    getRecents(cat) { return this.recents[cat] || []; },
    pushRecent(cat, id) {
      const arr = [id, ...(this.recents[cat] || []).filter(x => x !== id)].slice(0, 40);
      this.recents[cat] = arr;
      saveJson(STORAGE_REC, this.recents);
    },
    saveBrand(b) { this.brand = { ...this.brand, ...b }; saveJson(STORAGE_BRAND, this.brand); },
    registerPack(name, api) { this.packs[name] = api; },
    loadPack(packName) {
      if (this.packs[packName]) return Promise.resolve(true);
      if (this.loading[packName]) return this.loading[packName];
      this.loading[packName] = new Promise(resolve => {
        const s = document.createElement('script');
        s.src = `./packs/${packName}.js`;
        s.onload = () => resolve(!!this.packs[packName]);
        s.onerror = () => { delete this.loading[packName]; resolve(false); };
        document.body.appendChild(s);
      });
      return this.loading[packName];
    },
    searchBarHtml(ph, prefix) {
      return `<div class="ie-srch-bar">
        <div class="ie-srch-wrap">
          <input type="text" id="${prefix}In" class="ie-srch-in" placeholder="🔍 ${ph}" />
          <button class="ie-srch-clr" id="${prefix}Clr" title="Clear">✕</button>
        </div>
        <button class="ie-mini-pill" id="${prefix}FavBtn" title="Favorites">♥</button>
        <button class="ie-mini-pill" id="${prefix}RecBtn" title="Recent">🕒</button>
      </div>`;
    },
    hubBannerHtml(title = 'Free Editing Materials Hub', sub = 'Download Real Cutouts, Music & Overlays') {
      return `<a class="ie-hub-banner" href="https://figentraofficial.github.io/" target="_blank" rel="noopener">
        <div>
          <div style="font-size:11.5px;font-weight:800;">🎁 ${title}</div>
          <div style="font-size:9.5px;color:#99F6E4;">${sub}</div>
        </div>
        <span class="ie-hub-pill">Open Hub →</span>
      </a>`;
    },
    showSaveConfirmed
  };
  window.IE_HUB = HUB;

  /* ==================== 4. TOOL-TO-PACK ROUTING (AUTO-LOADS PACKS ON DEMAND) ==================== */
  const TOOL_PACK_MAP = {
    text: 'fonts-text-pack',
    video_draw: 'fonts-text-pack',
    filter: 'fx-filters-pack',
    fx: 'fx-filters-pack',
    body_fx: 'fx-filters-pack',
    adjust: 'fx-filters-pack',
    transition: 'transitions-anim-pack',
    animate: 'transitions-anim-pack',
    music: 'audio-sfx-pack',
    security_blur: 'security-tech-pack',
    mobile_frames: 'security-tech-pack',
    shapes_arrows: 'shapes-templates-pack',
    templates_studio: 'shapes-templates-pack',
    bg: 'backgrounds-pack',
    sticker: 'elements-pack-1',
    maps: 'maps-pack'
  };

  const _origOpenToolTray = IE.getOpenToolTray();
  IE.setOpenToolTray(async function (id) {
    const packName = TOOL_PACK_MAP[id];
    if (packName) {
      if (!HUB.packs[packName]) await HUB.loadPack(packName);
      const pk = HUB.packs[packName];
      if (pk && typeof pk.renderTool === 'function') {
        IE.state.activeTool = id;
        IE.setChromaBallVisible(false);
        IE.toolTray.classList.add('open');
        IE.renderToolbar();
        const head = t => `<div class="tray-head"><span class="tray-title">${t}</span><button class="tray-done" id="trayDoneBtn">✓ Done</button></div>`;
        const bindDone = () => { const d = document.getElementById('trayDoneBtn'); if (d) d.onclick = () => IE.closeToolTray(); };
        const handled = pk.renderTool(id, IE.toolTray, head, bindDone);
        if (handled) return;
      }
    }
    return _origOpenToolTray(id);
  });

  /* ==================== 5. DUAL FORMAT EXPORT: VIDEO (50m TIMELINE / STRICT 30m MAX) + HD IMAGE + THUMBNAIL ==================== */
  function captureCurrentFrameCanvas(targetW, targetH) {
    const c = document.createElement('canvas');
    c.width = targetW; c.height = targetH;
    const g = c.getContext('2d');
    const st = IE.state;
    const sched = IE.getClipSchedule();
    const act = sched.find(e => st.currentTime >= e.start && st.currentTime < e.end) || sched[sched.length - 1] || null;
    let mainSrc = null;
    if (act) {
      const m = IE.mediaPool.get(act.clip.mediaId);
      if (m?.type === 'video' && IE.videoPlayer.readyState >= 2) mainSrc = IE.videoPlayer;
      else if (m?.imgEl) mainSrc = m.imgEl;
    }
    IE.drawBackgroundCanvas(g, targetW, targetH, mainSrc);
    if (act && mainSrc) {
      const cl = act.clip, lt = Math.max(0, st.currentTime - act.start), kf = IE.evalKeyframes(cl, lt);
      const sw = mainSrc.videoWidth || mainSrc.naturalWidth || targetW;
      const sh = mainSrc.videoHeight || mainSrc.naturalHeight || targetH;
      const sc = Math.min(targetW / sw, targetH / sh), dw = sw * sc, dh = sh * sc;
      g.save();
      g.translate((kf.x / 100) * targetW, (kf.y / 100) * targetH);
      g.rotate((kf.rotate || 0) * Math.PI / 180);
      g.scale((cl.flipX ? -1 : 1) * (kf.scale || 1), (cl.flipY ? -1 : 1) * (kf.scale || 1));
      g.globalAlpha = kf.opacity ?? 1;
      g.filter = IE.computeCssFilter(cl);
      if ((cl.chroma?.enabled || cl.chroma?.autoBg) || cl.eraserMaskImg || (cl.mask && cl.mask.type !== 'none')) {
        const pc = document.createElement('canvas');
        pc.width = Math.min(640, targetW); pc.height = Math.max(64, Math.round(pc.width * (targetH / targetW)));
        IE.drawPixelProcessed(pc.getContext('2d', { willReadFrequently: true }), pc.width, pc.height, mainSrc, cl);
        g.drawImage(pc, -targetW / 2, -targetH / 2, targetW, targetH);
      } else {
        g.drawImage(mainSrc, -dw / 2, -dh / 2, dw, dh);
      }
      g.restore();
    }
    const ovC = document.createElement('canvas'); ovC.width = targetW; ovC.height = targetH;
    IE.renderOverlaysCanvas(st.currentTime, ovC.getContext('2d'), targetW, targetH, true, c);
    g.drawImage(ovC, 0, 0);
    if (act) {
      const fxC = document.createElement('canvas'); fxC.width = targetW; fxC.height = targetH;
      IE.drawFxOverlay(fxC.getContext('2d'), targetW, targetH, act.clip.fx, st.currentTime, act.clip, null);
      g.drawImage(fxC, 0, 0);
    }
    st.stickers.forEach(s => {
      if (s.hidden || s.privacyMode || !s.src || st.currentTime < s.start || st.currentTime > s.start + s.duration) return;
      const im = new Image(); im.src = s.src;
      if (!im.complete || !im.naturalWidth) return;
      const kf = IE.evalKeyframes(s, st.currentTime - s.start);
      const sz = (s.size / 100) * Math.min(targetW, targetH);
      const aw = sz * (s.aspect || 1);
      g.save();
      g.translate((kf.x / 100) * targetW, (kf.y / 100) * targetH);
      g.rotate((kf.rotate || 0) * Math.PI / 180);
      g.globalAlpha = kf.opacity ?? 1;
      g.drawImage(im, -aw / 2, -sz / 2, aw, sz);
      g.restore();
    });
    st.texts.forEach(tx => {
      if (tx.hidden || st.currentTime < tx.start || st.currentTime > tx.start + tx.duration) return;
      if (typeof HUB.drawEnhancedText === 'function') {
        HUB.drawEnhancedText(g, tx, targetW, targetH, st.currentTime);
        return;
      }
      const kf = IE.evalKeyframes(tx, st.currentTime - tx.start);
      const fs = Math.round((tx.fontSize / 720) * targetW);
      g.save();
      g.translate((kf.x / 100) * targetW, (kf.y / 100) * targetH);
      g.rotate((kf.rotate || 0) * Math.PI / 180);
      g.globalAlpha = kf.opacity ?? 1;
      g.font = `700 ${fs}px "${tx.font}",sans-serif`;
      g.textAlign = 'center'; g.textBaseline = 'middle';
      if (tx.bgEnabled) {
        const tw = g.measureText(tx.text).width + 32;
        g.fillStyle = tx.bgColor; g.fillRect(-tw / 2, -fs * 0.72, tw, fs * 1.44);
      }
      if (tx.strokeWidth > 0) {
        g.lineWidth = Math.max(2, tx.strokeWidth * (targetW / 720));
        g.strokeStyle = tx.strokeColor; g.strokeText(tx.text, 0, 0);
      }
      g.fillStyle = tx.color; g.fillText(tx.text, 0, 0);
      g.restore();
    });
    return c;
  }

  async function exportCurrentFrameImage(format = 'png', customW = null, customH = null) {
    const r = IE.RATIOS[IE.state.ratio] || IE.RATIOS['9:16'];
    const W = customW || r.w, H = customH || r.h;
    const c = captureCurrentFrameCanvas(W, H);
    const mime = format === 'jpg' ? 'image/jpeg' : 'image/png';
    const blob = await new Promise(res => c.toBlob(res, mime, 0.95));
    const fname = `IntraEdit_${W}x${H}_${Date.now()}.${format}`;
    IE.triggerDirectSaveBar(blob, fname);
    showSaveConfirmed(`Saved Image: ${fname}`);
  }

  function openUpgradedExportModal() {
    IE.stopPlayback();
    const total = IE.getTotalDuration();
    const defEnd = Math.min(total, IE.MAX_EXPORT_SEC);
    const ram = navigator.deviceMemory || 6;
    let selRes = (ram >= 6 && defEnd <= 900) ? 1080 : 720;
    let selFps = 30;
    let exMode = 'video';

    IE.openModal(`
      <div class="drawer-head" style="margin-bottom:8px;">
        <strong>🎬 Dual Export (Video + Image)</strong>
        <button class="icon-btn" id="mClose_exp2">✕</button>
      </div>
      <div class="sub-tabs" id="exModeTabs">
        <button class="sub-tab active" data-exm="video">🎬 Video (Max 30 Min)</button>
        <button class="sub-tab" data-exm="image">🖼️ HD Image / Thumbnail</button>
      </div>
      <div id="exModeVideo">
        <div style="font-size:10.5px;color:#5EEAD4;background:rgba(20,184,166,.12);border:1px solid rgba(20,184,166,.28);padding:7px 9px;border-radius:8px;margin-bottom:9px;line-height:1.45;">
          <strong>50-Min Timeline • Strict 30-Min Export • Disk-Streaming Safe</strong><br/>
          Tip: For 15–30 min long videos, <strong>720p @ 30 FPS</strong> runs cooler &amp; saves smoothly on all phones. Keep screen open during export (Wake Lock ON).
        </div>
        <div class="row">
          <div style="flex:1;"><div style="font-size:10.5px;color:var(--sub);margin-bottom:3px;">Start (sec)</div><input type="number" id="ex2Start" class="input" value="0" min="0" max="${Math.max(0, total - 0.5).toFixed(1)}" step="0.5" /></div>
          <div style="flex:1;"><div style="font-size:10.5px;color:var(--sub);margin-bottom:3px;">End (sec • Strict Max 1800s)</div><input type="number" id="ex2End" class="input" value="${defEnd.toFixed(1)}" min="0.5" max="${Math.max(0.5, total).toFixed(1)}" step="0.5" /></div>
        </div>
        <div style="font-size:11px;color:var(--sub);margin-bottom:4px;">Resolution (720p / 1080p)</div>
        <div class="row">
          <button class="btn full ${selRes === 720 ? 'active' : ''}" data-er2="720">720p HD (Best for 15–30m)</button>
          <button class="btn full ${selRes === 1080 ? 'active' : ''}" data-er2="1080">1080p Full HD</button>
        </div>
        <div style="font-size:11px;color:var(--sub);margin-bottom:4px;">Frame Rate</div>
        <div class="row">
          <button class="btn full active" data-ef2="30">30 FPS (Stable)</button>
          <button class="btn full" data-ef2="60">60 FPS (Ultra Smooth)</button>
        </div>
        <div id="ex2ProgWrap" style="display:none;margin-bottom:7px;">
          <div style="display:flex;justify-content:space-between;font-size:11px;font-weight:700;margin-bottom:3px;">
            <span id="ex2ProgTxt">Rendering 0%...</span>
            <span id="ex2TimeTxt" style="color:#94A3B8;">00:00</span>
          </div>
          <div class="progress-track"><div class="progress-fill" id="ex2ProgFill"></div></div>
          <button class="btn sm danger full" style="margin-top:6px;" id="ex2CancelBtn">✕ Cancel Export</button>
        </div>
        <div id="ex2ReadyWrap" style="display:none;margin-top:8px;">
          <button class="btn primary full" style="height:40px;margin-bottom:6px;" id="ex2FinalDl">⬇️ Save Video to Gallery</button>
          <button class="btn teal full" style="height:40px;" id="ex2FinalShare">📤 Share Video</button>
        </div>
        <button class="btn primary full" style="height:44px;margin-top:4px;" id="ex2StartBtn">🎬 Export Video Now</button>
      </div>
      <div id="exModeImage" style="display:none;">
        <div style="font-size:11.5px;color:var(--sub);margin-bottom:10px;">Save the current frame at playhead (${IE.fmtTime(IE.state.currentTime)}) as a crisp HD image or instant YouTube thumbnail:</div>
        <div class="row"><button class="btn primary full" id="exImgPng">🖼️ Save HD PNG</button><button class="btn blue full" id="exImgJpg">📷 Save HD JPG</button></div>
        <button class="btn gold full" id="exImgThumb" style="margin-bottom:6px;">⚡ 1-Tap YouTube Thumbnail (1280×720)</button>
      </div>
    `);

    document.querySelectorAll('#exModeTabs .sub-tab').forEach(b => b.onclick = () => {
      exMode = b.dataset.exm;
      document.querySelectorAll('#exModeTabs .sub-tab').forEach(x => x.classList.toggle('active', x === b));
      document.getElementById('exModeVideo').style.display = exMode === 'video' ? 'block' : 'none';
      document.getElementById('exModeImage').style.display = exMode === 'image' ? 'block' : 'none';
    });
    document.querySelectorAll('[data-er2]').forEach(b => b.onclick = () => {
      selRes = Number(b.dataset.er2);
      document.querySelectorAll('[data-er2]').forEach(x => x.classList.toggle('active', x === b));
    });
    document.querySelectorAll('[data-ef2]').forEach(b => b.onclick = () => {
      selFps = Number(b.dataset.ef2);
      document.querySelectorAll('[data-ef2]').forEach(x => x.classList.toggle('active', x === b));
    });
    document.getElementById('exImgPng').onclick = () => exportCurrentFrameImage('png');
    document.getElementById('exImgJpg').onclick = () => exportCurrentFrameImage('jpg');
    document.getElementById('exImgThumb').onclick = () => exportCurrentFrameImage('jpg', 1280, 720);
    document.getElementById('ex2CancelBtn').onclick = () => { if (IE.cancelExport) IE.cancelExport(); };

    document.getElementById('ex2StartBtn').onclick = async () => {
      if (total <= 0) { IE.showToast('Add media before exporting'); return; }
      const sT = Math.max(0, Number(document.getElementById('ex2Start').value) || 0);
      let eT = Math.min(total, Number(document.getElementById('ex2End').value) || total);
      if (eT <= sT + 0.2) { IE.showToast('End time must be greater than Start'); return; }
      if (eT - sT > IE.MAX_EXPORT_SEC) {
        eT = sT + IE.MAX_EXPORT_SEC;
        document.getElementById('ex2End').value = eT.toFixed(1);
        IE.showToast('Strict 30-min (1800s) export limit applied');
      }
      const expDur = eT - sT;
      const btn = document.getElementById('ex2StartBtn');
      btn.disabled = true; btn.textContent = 'Exporting... Keep screen open';
      document.getElementById('ex2ProgWrap').style.display = 'block';
      try {
        // Smart adaptive bitrate so 15-30 min exports stay disk-safe & smooth
        const isLong = expDur > 600;
        const bitrate = selRes === 1080
          ? (selFps === 60 ? (isLong ? 7500000 : 11000000) : (isLong ? 5500000 : 8000000))
          : (selFps === 60 ? (isLong ? 4500000 : 6500000) : (isLong ? 3200000 : 4800000));
        const { blob, ext, mime } = await IE.runSmoothExport(sT, eT, selRes, selFps, bitrate, (pct, elap, tot) => {
          document.getElementById('ex2ProgTxt').textContent = `Rendering ${selRes}p @ ${selFps}fps: ${pct}%`;
          if (typeof elap === 'number' && typeof tot === 'number') {
            document.getElementById('ex2TimeTxt').textContent = `${IE.fmtTime(elap)} / ${IE.fmtTime(tot)}`;
          }
          document.getElementById('ex2ProgFill').style.width = pct + '%';
        });
        const fname = `IntraEdit_${selRes}p_${selFps}fps_${Date.now()}.${ext}`;
        btn.style.display = 'none';
        document.getElementById('ex2CancelBtn').style.display = 'none';
        document.getElementById('ex2ProgTxt').textContent = 'Export Complete!';
        document.getElementById('ex2ReadyWrap').style.display = 'block';
        IE.triggerDirectSaveBar(blob, fname);
        showSaveConfirmed(`Video Saved: ${selRes}p @ ${selFps}fps!`);
        document.getElementById('ex2FinalDl').onclick = () => IE.triggerDirectSaveBar(blob, fname);
        document.getElementById('ex2FinalShare').onclick = async () => {
          const file = new File([blob], fname, { type: mime });
          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            try { await navigator.share({ files: [file], title: fname }); return; } catch (_) {}
          }
          IE.triggerDirectSaveBar(blob, fname);
        };
      } catch (err) {
        btn.disabled = false; btn.textContent = '🎬 Export Video Now';
        document.getElementById('ex2ProgWrap').style.display = 'none';
        IE.showToast(err?.message === 'CANCELLED' ? 'Export cancelled' : 'Export interrupted — try 720p @ 30 FPS');
      }
    };
  }
  HUB.openUpgradedExportModal = openUpgradedExportModal;

  /* ==================== 6. 100% ENGLISH "ABOUT APP & USER GUIDE" MODAL ==================== */
  function openAboutGuideModal() {
    const m = document.getElementById('topMoreMenu');
    if (m) m.style.display = 'none';
    IE.openModal(`
      <div class="drawer-head" style="margin-bottom:10px;">
        <strong>ℹ️ IntraEdit — About App &amp; User Guide</strong>
        <button class="icon-btn" id="mClose_guide">✕</button>
      </div>
      <div style="font-size:12px;color:#E2E8F0;line-height:1.55;">
        <p style="margin-bottom:8px;"><strong>IntraEdit</strong> by Figentra is a fast, watermark-free mobile video &amp; graphic editor supporting both <strong>Animated Video</strong> and <strong>HD Static Image</strong> creation.</p>
        <div style="background:#1B2436;border:1px solid #334155;border-radius:10px;padding:9px 11px;margin-bottom:8px;">
          <strong style="color:#FACC15;">1. 50-Min Timeline &amp; Strict 30-Min Export</strong>
          <ul style="margin:4px 0 0 16px;font-size:11.5px;color:#CBD5E1;">
            <li>Add up to <strong>50 minutes</strong> of clips onto the timeline; pinch with 2 fingers to zoom smoothly.</li>
            <li>Export up to <strong>30 minutes max</strong> in <strong>720p</strong> or <strong>1080p</strong> at <strong>30 / 60 FPS</strong> with RAM-safe disk streaming and Wake Lock.</li>
          </ul>
        </div>
        <div style="background:#1B2436;border:1px solid #334155;border-radius:10px;padding:9px 11px;margin-bottom:8px;">
          <strong style="color:#5EEAD4;">2. Pro Chroma Key, Auto BG &amp; 7-Tab Text Studio</strong>
          <ul style="margin:4px 0 0 16px;font-size:11.5px;color:#CBD5E1;">
            <li>Tap <strong>Chroma</strong> for HSV color removal (Green, Blue, Black, White or any picked color), <strong>Spill Fix</strong>, <strong>Edge Choke</strong>, <strong>1-Tap Auto Remove BG</strong>, Subject Border/Shadow and Hand Eraser.</li>
            <li>Tap <strong>T Text</strong> for 600+ Templates, 480+ Hindi/English Fonts, 600+ Effects, 225+ In/Out/Loop Animations, 300+ Bubbles, Auto Captions and Neon Video Draw.</li>
          </ul>
        </div>
        <div style="background:#1B2436;border:1px solid #334155;border-radius:10px;padding:9px 11px;margin-bottom:10px;">
          <strong style="color:#93C5FD;">3. Saving Video &amp; HD Images</strong>
          <ul style="margin:4px 0 0 16px;font-size:11.5px;color:#CBD5E1;">
            <li>Tap the red <strong>Export ↗</strong> button (top-right) or <strong>💾 Save</strong> (bottom toolbar) to export Video, HD PNG/JPG, or a 1-Tap YouTube Thumbnail.</li>
            <li>Tap <strong>⋮</strong> (top-right) anytime for Safe Zones, Grid, Fullscreen, and this Guide.</li>
          </ul>
        </div>
        ${HUB.hubBannerHtml('Need More Free Materials?', 'Visit Figentra Official Hub')}
      </div>
    `);
  }

  /* ==================== 7. HOOK TOPBAR, THREE-DOT MENU & TOOLBAR ==================== */
  const expBtn = document.getElementById('exportBtn');
  if (expBtn) expBtn.onclick = openUpgradedExportModal;

  const aboutMenuBtn = document.getElementById('aboutGuideTopBtn');
  if (aboutMenuBtn) aboutMenuBtn.onclick = openAboutGuideModal;

  const draftsTop = document.getElementById('draftsTopBtn');
  if (draftsTop && window.innerWidth <= 380) draftsTop.textContent = '💾';

  const _origRenderToolbar = IE.getRenderToolbar();
  IE.setRenderToolbar(function () {
    _origRenderToolbar();
    const mkBtn = (id, ic, lb, fn) => {
      const b = document.createElement('button');
      b.className = 'vn-btn' + (IE.state.activeTool === id ? ' active' : '');
      b.innerHTML = `<span class="ic">${ic}</span><span class="lb">${lb}</span>`;
      b.onclick = fn || (() => IE.state.activeTool === id ? IE.closeToolTray() : IE.openToolTray(id));
      return b;
    };
    const tb = IE.vnToolbar;
    tb.appendChild(mkBtn('video_draw', '✏️', 'Draw'));
    tb.appendChild(mkBtn('shapes_arrows', '⬡', 'Shapes/Arr'));
    tb.appendChild(mkBtn('body_fx', '⚡', 'Body FX'));
    tb.appendChild(mkBtn('security_blur', '🛡️', 'OTP Blur'));
    tb.appendChild(mkBtn('mobile_frames', '📱', 'Frames'));
    tb.appendChild(mkBtn('maps', '🗺️', 'Maps'));
    tb.appendChild(mkBtn('save_img', '💾', 'Save/Img', () => openUpgradedExportModal()));
  });

  // Route Animated Templates (Empty CTA, Drawer & Toolbar) directly into Pro Shapes & Animated Templates Studio
  const openAnimatedTemplatesStudio = () => {
    const mb = document.getElementById('menuBackdrop');
    if (mb) mb.classList.remove('open');
    IE.openToolTray('templates_studio');
  };
  const dTpl = document.getElementById('drawerTplBtn');
  if (dTpl) { dTpl.textContent = '✨ Animated Templates'; dTpl.onclick = openAnimatedTemplatesStudio; }
  const eTpl = document.getElementById('emptyTplBtn');
  if (eTpl) eTpl.onclick = openAnimatedTemplatesStudio;

  // Upgrade Toolbar "Templates" & "Replace" buttons to use Smart Frame Replace + Animated Templates Studio
  const _v13Tb = IE.getRenderToolbar();
  IE.setRenderToolbar(function () {
    _v13Tb();
    Array.from(IE.vnToolbar.children).forEach(btn => {
      const lb = btn.querySelector('.lb')?.textContent?.trim();
      if (lb === 'Templates') btn.onclick = openAnimatedTemplatesStudio;
      else if (lb === 'Replace') {
        btn.onclick = async () => {
          if (IE.state.selected?.track === 'sticker') {
            await HUB.loadPack('shapes-templates-pack');
            if (HUB.openSmartFrameReplace) { HUB.openSmartFrameReplace(true); return; }
          }
          document.getElementById('replaceInput')?.click();
        };
      }
    });
  });


  /* ==================== 8. v1.5 FOCUS MODE (TIMELINE AUTO-HIDE ON TOOL OPEN) + PIXELLAB QUICK LOCK ==================== */
  const appEl = document.getElementById('editorApp');
  const syncFocusMode = () => {
    if (!appEl) return;
    const isOpen = IE.toolTray && IE.toolTray.classList.contains('open');
    appEl.classList.toggle('ie-tool-open', isOpen);
    setTimeout(() => {
      window.dispatchEvent(new Event('resize'));
      if (typeof IE.syncMonitor === 'function') IE.syncMonitor(false);
    }, 30);
  };

  // Observe toolTray class changes so opening/closing ANY tool automatically toggles Focus Mode
  if (IE.toolTray && typeof MutationObserver !== 'undefined') {
    const mo = new MutationObserver(() => syncFocusMode());
    mo.observe(IE.toolTray, { attributes: true, attributeFilter: ['class'] });
  }

  // PixelLab-style Floating Quick Lock Pill on Monitor (for Main Layer, Overlay, Text, Sticker)
  const lockPill = document.createElement('button');
  lockPill.className = 'ie-lock-pill';
  lockPill.id = 'ieQuickLockPill';
  lockPill.textContent = '🔓 Lock';
  document.body.appendChild(lockPill);

  const updateLockPill = () => {
    const sel = IE.getSelectedItem();
    if (!sel || IE.state.selected?.track === 'audio') {
      lockPill.classList.remove('show', 'locked');
      return;
    }
    lockPill.classList.add('show');
    lockPill.classList.toggle('locked', !!sel.locked);
    lockPill.textContent = sel.locked ? '🔒 Locked' : '🔓 Lock';
  };

  const toggleSelectedLock = () => {
    const sel = IE.getSelectedItem();
    if (!sel || IE.state.selected?.track === 'audio') {
      IE.showToast('Select a video, photo, text or sticker first');
      return;
    }
    sel.locked = !sel.locked;
    IE.pushUndo();
    IE.renderTimeline();
    IE.syncMonitor(false);
    updateLockPill();
    IE.showToast(sel.locked ? 'Layer Locked 🔒 (Safe from moving)' : 'Layer Unlocked 🔓');
  };
  lockPill.onclick = toggleSelectedLock;

  // Keep Quick Lock pill synced on clicks / monitor updates
  document.addEventListener('pointerup', () => setTimeout(updateLockPill, 60));

  // Add Quick Lock (🔒) & Fit Main (⊡) buttons to toolbar
  const _v14Tb = IE.getRenderToolbar();
  IE.setRenderToolbar(function () {
    _v14Tb();
    const sel = IE.getSelectedItem();
    const mk = (ic, lb, fn, act = false) => {
      const b = document.createElement('button');
      b.className = 'vn-btn' + (act ? ' active' : '');
      b.innerHTML = `<span class="ic">${ic}</span><span class="lb">${lb}</span>`;
      b.onclick = fn;
      return b;
    };
    if (IE.vnToolbar) {
      IE.vnToolbar.insertBefore(
        mk(sel?.locked ? '🔒' : '🔓', sel?.locked ? 'Unlock' : 'Lock', toggleSelectedLock, !!sel?.locked),
        IE.vnToolbar.children[2] || null
      );
      IE.vnToolbar.insertBefore(
        mk('⊡', 'Fit Screen', () => {
          const c = IE.ensureEditableVisual();
          if (!c) return;
          c.x = 50; c.y = 50; c.zoom = 1; c.scale = 1; c.rotate = 0;
          IE.pushUndo(); IE.syncMonitor(false);
          IE.showToast('Layer centered & fit to screen');
        }),
        IE.vnToolbar.children[3] || null
      );
    }
    updateLockPill();
  });

  IE.renderToolbar();
})();
