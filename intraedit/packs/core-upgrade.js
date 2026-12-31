/* IntraEdit Pack 1 — packs/core-upgrade.js
 * Modular Pack Hub (window.IE_HUB) + Lazy Pack Loader (Zero Lag)
 * Upgraded Smooth-Touch UI (Larger, Elevated Buttons & Toolbar)
 * Dual Export Studio: Video (720p / 1080p @ 30 / 60 FPS, Max 10 Min) + HD Static Image (PNG/JPG) + 1-Tap Instant Thumbnail
 * PixelLab-style Green Save Confirmation Popup + English About App & User Guide + Figentra Materials Hub + Brand Kit
 * Universal Search, Favorites (❤️), Recents (🕒) Engine for all Packs
 */
(() => {
  'use strict';
  const IE = window.IE;
  if (!IE) return;

  /* ==================== 1. ELEVATED SMOOTH-TOUCH UI STYLES ==================== */
  const uiCss = document.createElement('style');
  uiCss.textContent = `
    /* Bigger, slightly elevated toolbar & buttons for smooth finger movement */
    .topbar { height:50px !important; padding:0 6px !important; }
    .icon-btn { width:34px !important; height:34px !important; font-size:15px !important; border-radius:9px !important; }
    .pill-btn { height:34px !important; padding:0 10px !important; font-size:11.5px !important; border-radius:9px !important; }
    .playback-bar { height:44px !important; padding:0 6px !important; }
    .play-btn { width:38px !important; height:34px !important; font-size:15px !important; border-radius:9px !important; }
    .mini-sq { min-width:30px !important; height:30px !important; font-size:12px !important; border-radius:8px !important; }
    .bottom-dock { padding-bottom:env(safe-area-inset-bottom, 6px); }
    .vn-toolbar { gap:6px !important; padding:7px 7px 11px !important; }
    .vn-btn { min-width:66px !important; height:54px !important; padding:5px 7px !important; border-radius:12px !important; background:#161F30 !important; border:1px solid #26334A !important; }
    .vn-btn .ic { font-size:20px !important; }
    .vn-btn .lb { font-size:10.5px !important; font-weight:800 !important; }
    .vn-btn.active { background:#2D1B22 !important; border-color:#EF4444 !important; color:#FCA5A5 !important; }
    .btn { height:36px !important; font-size:12px !important; border-radius:9px !important; }
    .sub-tab { height:32px !important; padding:0 12px !important; font-size:11.5px !important; border-radius:9px !important; }
    .tray-done { height:30px !important; padding:0 13px !important; font-size:12px !important; border-radius:8px !important; }

    /* Universal Search Bar, Favs & Hub Banner */
    .ie-srch-bar { display:flex; align-items:center; gap:5px; margin-bottom:7px; }
    .ie-srch-wrap { flex:1; position:relative; display:flex; align-items:center; }
    .ie-srch-in { width:100%; height:34px; border-radius:9px; border:1px solid #334155; background:#0B0F19; color:#F8FAFC; font-size:12px; padding:0 28px 0 10px; }
    .ie-srch-clr { position:absolute; right:6px; background:none; border:none; color:#94A3B8; font-size:14px; cursor:pointer; padding:2px 4px; }
    .ie-mini-pill { height:34px; padding:0 9px; border-radius:9px; border:1px solid #334155; background:#1B2436; color:#E2E8F0; font-size:12px; font-weight:800; cursor:pointer; white-space:nowrap; }
    .ie-mini-pill.active { background:#EF4444; border-color:#EF4444; color:#FFF; }
    .ie-fav-btn { position:absolute; top:3px; right:3px; width:20px; height:20px; border-radius:50%; border:none; background:rgba(15,23,42,0.78); color:#94A3B8; font-size:11px; display:grid; place-items:center; cursor:pointer; z-index:4; }
    .ie-fav-btn.on { color:#F43F5E; }
    .ie-hub-banner { display:flex; align-items:center; justify-content:space-between; gap:8px; padding:8px 11px; border-radius:11px; margin-bottom:7px; border:1px solid #0D9488; background:linear-gradient(135deg,#042F2E,#0F172A); text-decoration:none; color:#F8FAFC; }
    .ie-hub-pill { background:#14B8A6; color:#042F2E; font-size:10.5px; font-weight:900; padding:5px 10px; border-radius:999px; white-space:nowrap; }
    .ie-go-top { position:sticky; bottom:6px; left:50%; transform:translateX(-50%); margin:6px auto 0; display:none; align-items:center; gap:4px; background:#F8FAFC; color:#0F172A; border:none; border-radius:999px; padding:5px 12px; font-size:10.5px; font-weight:800; box-shadow:0 4px 16px rgba(0,0,0,0.55); cursor:pointer; z-index:6; }
    .ie-go-top.show { display:inline-flex; }

    /* PixelLab-style Green Save Confirmation Toast */
    .ie-save-ok { position:fixed; top:56px; left:50%; transform:translateX(-50%); z-index:150; background:linear-gradient(135deg,#15803D,#16A34A); color:#FFF; border:2px solid #86EFAC; padding:10px 16px; border-radius:14px; font-size:12.5px; font-weight:800; display:none; align-items:center; gap:8px; box-shadow:0 10px 30px rgba(0,0,0,0.65); max-width:92vw; }
    .ie-save-ok.show { display:flex; }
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
        s.onerror = () => resolve(false);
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
    filter: 'fx-filters-pack',
    fx: 'fx-filters-pack',
    body_fx: 'fx-filters-pack',
    adjust: 'fx-filters-pack',
    transition: 'transitions-anim-pack',
    animate: 'transitions-anim-pack',
    music: 'audio-sfx-pack',
    security_blur: 'security-tech-pack',
    mobile_frames: 'security-tech-pack',
    bg: 'backgrounds-pack',
    sticker: 'elements-pack-1',
    maps: 'maps-pack'
  };

  const _origOpenToolTray = IE.getOpenToolTray();
  IE.setOpenToolTray(async function (id) {
    const packName = TOOL_PACK_MAP[id];
    if (packName) {
      if (!HUB.packs[packName]) {
        await HUB.loadPack(packName);
      }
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

  /* ==================== 5. DUAL FORMAT EXPORT: VIDEO (720p/1080p @ 30/60 FPS) + STATIC IMAGE + THUMBNAIL ==================== */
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
      g.drawImage(mainSrc, -dw / 2, -dh / 2, dw, dh);
      g.restore();
    }
    // Draw Overlays + Privacy Blur + FX
    const ovC = document.createElement('canvas'); ovC.width = targetW; ovC.height = targetH;
    IE.renderOverlaysCanvas(st.currentTime, ovC.getContext('2d'), targetW, targetH, true, c);
    g.drawImage(ovC, 0, 0);
    if (act) {
      const fxC = document.createElement('canvas'); fxC.width = targetW; fxC.height = targetH;
      IE.drawFxOverlay(fxC.getContext('2d'), targetW, targetH, act.clip.fx, st.currentTime, act.clip, null);
      g.drawImage(fxC, 0, 0);
    }
    // Draw Texts
    st.texts.forEach(tx => {
      if (tx.hidden || st.currentTime < tx.start || st.currentTime > tx.start + tx.duration) return;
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
    let selRes = ram >= 6 ? 1080 : 720;
    let selFps = 30;
    let exMode = 'video'; // video | image

    IE.openModal(`
      <div class="drawer-head" style="margin-bottom:8px;">
        <strong>🎬 Dual Export (Video + Image)</strong>
        <button class="icon-btn" id="mClose_exp2">✕</button>
      </div>
      <div class="sub-tabs" id="exModeTabs">
        <button class="sub-tab active" data-exm="video">🎬 Video (MP4/WebM)</button>
        <button class="sub-tab" data-exm="image">🖼️ Static Image / Thumbnail</button>
      </div>
      <div id="exModeVideo">
        <div style="font-size:11px;color:#5EEAD4;background:rgba(20,184,166,.12);padding:7px 9px;border-radius:8px;margin-bottom:9px;">
          20-Min Timeline • Max 10-Min Export • Zero Watermark<br/>
          Recommended: <strong>${ram >= 6 ? '1080p @ 30/60 FPS' : '720p @ 30 FPS (Smooth on your phone)'}</strong>
        </div>
        <div class="row">
          <div style="flex:1;"><div style="font-size:10.5px;color:var(--sub);margin-bottom:3px;">Start (sec)</div><input type="number" id="ex2Start" class="input" value="0" min="0" max="${Math.max(0, total - 0.5).toFixed(1)}" step="0.5" /></div>
          <div style="flex:1;"><div style="font-size:10.5px;color:var(--sub);margin-bottom:3px;">End (sec • Max 600s)</div><input type="number" id="ex2End" class="input" value="${defEnd.toFixed(1)}" min="0.5" max="${Math.max(0.5, total).toFixed(1)}" step="0.5" /></div>
        </div>
        <div style="font-size:11px;color:var(--sub);margin-bottom:4px;">Resolution (Locked Stable Presets)</div>
        <div class="row">
          <button class="btn full ${selRes === 720 ? 'active' : ''}" data-er2="720">720p HD (Fast / Low-RAM)</button>
          <button class="btn full ${selRes === 1080 ? 'active' : ''}" data-er2="1080">1080p Full HD</button>
        </div>
        <div style="font-size:11px;color:var(--sub);margin-bottom:4px;">Frame Rate</div>
        <div class="row">
          <button class="btn full active" data-ef2="30">30 FPS (Standard)</button>
          <button class="btn full" data-ef2="60">60 FPS (Ultra Smooth)</button>
        </div>
        <div id="ex2ProgWrap" style="display:none;">
          <div style="font-size:11.5px;font-weight:700;" id="ex2ProgTxt">Rendering 0%...</div>
          <div class="progress-track"><div class="progress-fill" id="ex2ProgFill"></div></div>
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

    document.getElementById('ex2StartBtn').onclick = async () => {
      if (total <= 0) { IE.showToast('Add media before exporting'); return; }
      const sT = Math.max(0, Number(document.getElementById('ex2Start').value) || 0);
      let eT = Math.min(total, Number(document.getElementById('ex2End').value) || total);
      if (eT <= sT + 0.2) { IE.showToast('End time must be greater than Start'); return; }
      if (eT - sT > IE.MAX_EXPORT_SEC) { eT = sT + IE.MAX_EXPORT_SEC; IE.showToast('Capped at 10-minute (600s) export limit'); }
      const btn = document.getElementById('ex2StartBtn');
      btn.disabled = true; btn.textContent = 'Exporting... Keep screen open';
      document.getElementById('ex2ProgWrap').style.display = 'block';
      try {
        const bitrate = selRes === 1080 ? (selFps === 60 ? 12000000 : 8000000) : (selFps === 60 ? 7000000 : 5000000);
        const { blob, ext, mime } = await IE.runSmoothExport(sT, eT, selRes, selFps, bitrate, pct => {
          document.getElementById('ex2ProgTxt').textContent = `Rendering ${selRes}p @ ${selFps}fps: ${pct}%`;
          document.getElementById('ex2ProgFill').style.width = pct + '%';
        });
        const fname = `IntraEdit_${selRes}p_${selFps}fps_${Date.now()}.${ext}`;
        btn.style.display = 'none';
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
      } catch (_) {
        btn.disabled = false; btn.textContent = 'Retry Export';
        IE.showToast('Export interrupted — try 720p @ 30 FPS');
      }
    };
  }

  /* ==================== 6. 100% ENGLISH "ABOUT APP & USER GUIDE" MODAL ==================== */
  function openAboutGuideModal() {
    IE.openModal(`
      <div class="drawer-head" style="margin-bottom:10px;">
        <strong>ℹ️ IntraEdit — About App &amp; User Guide</strong>
        <button class="icon-btn" id="mClose_guide">✕</button>
      </div>
      <div style="font-size:12px;color:#E2E8F0;line-height:1.55;">
        <p style="margin-bottom:8px;"><strong>IntraEdit</strong> by Figentra is a fast, watermark-free mobile video &amp; graphic editor supporting both <strong>Animated Video</strong> and <strong>HD Static Image</strong> creation.</p>
        <div style="background:#1B2436;border:1px solid #334155;border-radius:10px;padding:9px 11px;margin-bottom:8px;">
          <strong style="color:#FACC15;">1. Timeline &amp; Cuts (Up to 20 Min Edit / 10 Min Export)</strong>
          <ul style="margin:4px 0 0 16px;font-size:11.5px;color:#CBD5E1;">
            <li>Tap <strong>+ Add Media</strong> to add videos or photos.</li>
            <li>Use 2 fingers on the timeline to zoom in/out smoothly.</li>
            <li>Tap <strong>✂️ Split</strong> to cut clips, then tap the white <strong>+</strong> icon between cuts to add <strong>75+ Transitions</strong>.</li>
          </ul>
        </div>
        <div style="background:#1B2436;border:1px solid #334155;border-radius:10px;padding:9px 11px;margin-bottom:8px;">
          <strong style="color:#5EEAD4;">2. Animations, Effects, Filters &amp; Quality</strong>
          <ul style="margin:4px 0 0 16px;font-size:11.5px;color:#CBD5E1;">
            <li>Apply <strong>In / Out / Combo Animations</strong> to clips, text, and stickers.</li>
            <li>Explore <strong>Video Effects, Body Effects, Pro Filters</strong> (Cinematic, Horror, Retro, Natural) and <strong>Auto Adjust / HD Quality</strong>.</li>
          </ul>
        </div>
        <div style="background:#1B2436;border:1px solid #334155;border-radius:10px;padding:9px 11px;margin-bottom:8px;">
          <strong style="color:#FCA5A5;">3. Tech Creator Security Blur &amp; Mobile Frames</strong>
          <ul style="margin:4px 0 0 16px;font-size:11.5px;color:#CBD5E1;">
            <li>Use <strong>🛡️ Security Blur</strong> to hide OTPs, numbers, or faces with Start–End timing and keyframe movement.</li>
            <li>Wrap screen recordings inside <strong>20+ Animated Mobile Frames</strong>.</li>
          </ul>
        </div>
        <div style="background:#1B2436;border:1px solid #334155;border-radius:10px;padding:9px 11px;margin-bottom:10px;">
          <strong style="color:#93C5FD;">4. Export Quality (720p &amp; 1080p • 30 / 60 FPS)</strong>
          <ul style="margin:4px 0 0 16px;font-size:11.5px;color:#CBD5E1;">
            <li>Tap <strong>Export ↗</strong> to save Video (720p/1080p at 30 or 60 FPS) or switch to <strong>Static Image / 1-Tap Thumbnail</strong>.</li>
            <li>All projects auto-save locally in <strong>💾 Drafts</strong> — 100% private on your device.</li>
          </ul>
        </div>
        ${HUB.hubBannerHtml('Need More Free Materials?', 'Visit Figentra Official Hub')}
      </div>
    `);
  }

  /* ==================== 7. HOOK TOPBAR, TOOLBAR & DRAWER ==================== */
  // Replace Export button handler with Dual Export modal
  const expBtn = document.getElementById('exportBtn');
  if (expBtn) expBtn.onclick = openUpgradedExportModal;

  // Add "ℹ️" Guide button to Topbar right
  const tbRight = document.querySelector('.tb-right');
  if (tbRight && !document.getElementById('aboutGuideBtn')) {
    const gBtn = document.createElement('button');
    gBtn.className = 'icon-btn';
    gBtn.id = 'aboutGuideBtn';
    gBtn.title = 'About App & Guide';
    gBtn.textContent = 'ℹ️';
    gBtn.onclick = openAboutGuideModal;
    tbRight.insertBefore(gBtn, expBtn || null);
  }

  // Add new Pro Tools directly into VN Toolbar (keeping ALL existing tools 100% intact!)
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
    // Append new high-value tools cleanly
    tb.appendChild(mkBtn('body_fx', '⚡', 'Body FX'));
    tb.appendChild(mkBtn('security_blur', '🛡️', 'OTP Blur'));
    tb.appendChild(mkBtn('mobile_frames', '📱', 'Frames'));
    tb.appendChild(mkBtn('maps', '🗺️', 'Maps'));
    tb.appendChild(mkBtn('save_img', '🖼️', 'Save Img', () => openUpgradedExportModal()));
  });

  // Update Templates modal button in drawer to remove "Sheet" text
  const dTpl = document.getElementById('drawerTplBtn');
  if (dTpl) dTpl.textContent = '✨ Animated Templates';

  // Refresh toolbar immediately
  IE.renderToolbar();
})();
