/* IntraGraphic Core Upgrade v2.0 — Modular Hub, Elevated UI, Smart Auto-Resize, Comics Studio (50p PDF), Retouch & About Guide */
(() => {
  'use strict';
  const IG = window.IG;
  if (!IG) return;

  const FIGENTRA_HUB_URL = 'https://figentraofficial.github.io/';
  const MAX_COMIC_PAGES = 50;

  /* ==================== 1. ELEVATED & BIGGER ERGONOMIC UI STYLES ==================== */
  const style = document.createElement('style');
  style.textContent = `
    .topbar { height: 54px !important; padding: 0 7px !important; }
    .icon-btn { width: 37px !important; height: 37px !important; font-size: 17px !important; border-radius: 10px !important; }
    .bottom-dock { padding-bottom: max(12px, env(safe-area-inset-bottom)) !important; box-shadow: 0 -6px 24px rgba(0,0,0,0.45); }
    .action-strip { padding: 7px 8px !important; gap: 6px !important; }
    .act-btn { min-width: 62px !important; height: 54px !important; padding: 5px 6px !important; border-radius: 12px !important; }
    .act-btn .ic { font-size: 20px !important; }
    .act-btn .lb { font-size: 10.5px !important; }
    .nav-tabs { grid-template-columns: repeat(7, 1fr) !important; height: 58px !important; padding: 2px 3px 0 !important; }
    .nav-tab .ic { font-size: 19px !important; }
    .nav-tab .lb { font-size: 10px !important; font-weight: 800 !important; }
    .tool-tray { max-height: 50dvh !important; padding: 10px 11px !important; }
    .quick-pill { padding: 4px 8px !important; gap: 4px !important; }
    .qp-btn { height: 33px !important; font-size: 12px !important; padding: 0 10px !important; }
    .ig-search-wrap { display:flex; align-items:center; gap:6px; margin-bottom:8px; }
    .ig-search-box { flex:1; position:relative; }
    .ig-search-box input { width:100%; height:34px; border-radius:10px; border:1px solid #334155; background:#0B1120; color:#F8FAFC; padding:0 30px 0 32px; font-size:12.5px; }
    .ig-search-box .s-ic { position:absolute; left:10px; top:50%; transform:translateY(-50%); font-size:13px; opacity:0.7; pointer-events:none; }
    .ig-search-box .s-clr { position:absolute; right:6px; top:50%; transform:translateY(-50%); background:none; border:none; color:#94A3B8; font-size:14px; cursor:pointer; padding:4px; }
    .ig-fav-btn { position:absolute; top:3px; right:3px; width:20px; height:20px; border-radius:50%; border:none; background:rgba(15,23,42,0.82); color:#94A3B8; font-size:11px; display:grid; place-items:center; cursor:pointer; z-index:2; }
    .ig-fav-btn.on { color:#F43F5E; }
    .asset-tile { position:relative; min-height:72px !important; }
    .ig-save-popup { position:fixed; top:50%; left:50%; transform:translate(-50%,-50%) scale(0.9); background:#0F172A; border:2px solid #14B8A6; border-radius:16px; padding:18px 24px; text-align:center; z-index:150; box-shadow:0 16px 50px rgba(0,0,0,0.75); opacity:0; pointer-events:none; transition:all 0.2s ease; min-width:230px; }
    .ig-save-popup.show { opacity:1; transform:translate(-50%,-50%) scale(1); }
    .ig-hub-banner { display:flex; align-items:center; justify-content:space-between; gap:8px; background:linear-gradient(135deg,#1E293B,#0F172A); border:1px solid #F97316; border-radius:11px; padding:8px 10px; margin-bottom:8px; text-decoration:none; color:#F8FAFC; }
    .comic-reader-overlay { position:fixed; inset:0; background:#020617; z-index:140; display:none; flex-direction:column; }
    .comic-reader-overlay.open { display:flex; }
    .comic-reader-stage { flex:1; display:flex; align-items:center; justify-content:center; padding:14px; overflow:hidden; }
    .comic-reader-stage img { max-width:100%; max-height:100%; border-radius:6px; box-shadow:0 12px 40px rgba(0,0,0,0.8); }
    .about-sec { background:#1E293B; border:1px solid #2D3B52; border-radius:11px; padding:10px 11px; margin-bottom:8px; }
    .about-sec h4 { font-size:12.5px; color:#F97316; margin-bottom:4px; }
    .about-sec p, .about-sec li { font-size:11.5px; color:#CBD5E1; line-height:1.5; }
    .about-sec ul { padding-left:16px; margin-top:3px; }
  `;
  document.head.appendChild(style);

  /* ==================== 2. UNIVERSAL PACK LOADER, FAVORITES & RECENTS ==================== */
  const FAV_KEY = 'ig_favorites_v2';
  const REC_KEY = 'ig_recents_v2';
  const loadStore = (k, def) => { try { return JSON.parse(localStorage.getItem(k)) || def; } catch (_) { return def; } };
  const saveStore = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {} };

  const packPromises = {};
  const IG_HUB = {
    packs: {},
    favs: loadStore(FAV_KEY, {}),
    recents: loadStore(REC_KEY, {}),
    smartReflow: true,
    comicGuide: false,
    registerPack(name, api) {
      this.packs[name] = api;
    },
    loadPack(name) {
      if (this.packs[name]) return Promise.resolve(this.packs[name]);
      if (packPromises[name]) return packPromises[name];
      packPromises[name] = new Promise((resolve) => {
        const s = document.createElement('script');
        s.src = `./packs/${name}.js`;
        s.async = true;
        s.onload = () => resolve(this.packs[name] || null);
        s.onerror = () => { delete packPromises[name]; resolve(null); };
        document.body.appendChild(s);
      });
      return packPromises[name];
    },
    isFav(bucket, id) {
      return Array.isArray(this.favs[bucket]) && this.favs[bucket].includes(id);
    },
    toggleFav(bucket, id) {
      if (!Array.isArray(this.favs[bucket])) this.favs[bucket] = [];
      const i = this.favs[bucket].indexOf(id);
      if (i > -1) this.favs[bucket].splice(i, 1);
      else this.favs[bucket].unshift(id);
      saveStore(FAV_KEY, this.favs);
      return i === -1;
    },
    pushRecent(bucket, id) {
      if (!Array.isArray(this.recents[bucket])) this.recents[bucket] = [];
      this.recents[bucket] = [id, ...this.recents[bucket].filter(x => x !== id)].slice(0, 30);
      saveStore(REC_KEY, this.recents);
    },
    getRecents(bucket) {
      return Array.isArray(this.recents[bucket]) ? this.recents[bucket] : [];
    },
    hubBannerHtml(label = 'Get Free HD PNGs & Materials', sub = 'Opens Figentra Free Materials Hub') {
      return `<a class="ig-hub-banner" href="${FIGENTRA_HUB_URL}" target="_blank" rel="noopener">
        <div><div style="font-size:12px;font-weight:800;color:#FACC15;">🎁 ${label}</div><div style="font-size:10px;color:#94A3B8;">${sub}</div></div>
        <span style="font-size:12px;font-weight:800;background:#F97316;color:#FFF;padding:5px 9px;border-radius:8px;">Open →</span>
      </a>`;
    },
    searchBarHtml(placeholder = 'Search anything...', idPrefix = 'igSrch') {
      return `<div class="ig-search-wrap">
        <div class="ig-search-box">
          <span class="s-ic">🔍</span>
          <input type="text" id="${idPrefix}In" placeholder="${placeholder}" />
          <button class="s-clr" id="${idPrefix}Clr" title="Clear">✕</button>
        </div>
        <button class="btn sm" id="${idPrefix}FavBtn" title="Favorites">❤️</button>
        <button class="btn sm" id="${idPrefix}RecBtn" title="Recent">🕒</button>
      </div>`;
    },
    smartResizeCanvas(newW, newH, applyReflow = true) {
      const st = IG.state;
      const oldW = st.width || 1080;
      const oldH = st.height || 1080;
      newW = Math.max(200, Math.min(4096, Math.round(newW)));
      newH = Math.max(200, Math.min(4096, Math.round(newH)));
      if (applyReflow && (oldW !== newW || oldH !== newH)) {
        const rx = newW / oldW;
        const ry = newH / oldH;
        const sc = Math.min(rx, ry);
        st.layers.forEach(l => {
          l.x = Math.round((l.x || oldW / 2) * rx);
          l.y = Math.round((l.y || oldH / 2) * ry);
          if (l.type === 'text') {
            l.fontSize = Math.max(14, Math.round((l.fontSize || 48) * sc));
            if (l.strokeWidth) l.strokeWidth = Math.max(1, Math.round(l.strokeWidth * sc));
            if (l.stroke2Width) l.stroke2Width = Math.max(1, Math.round(l.stroke2Width * sc));
            if (l.stroke3Width) l.stroke3Width = Math.max(1, Math.round(l.stroke3Width * sc));
          } else if (l.type === 'draw') {
            l.scaleX = (l.scaleX || 1) * sc;
            l.scaleY = (l.scaleY || 1) * sc;
          } else {
            const fullW = (l.w || 0) >= oldW * 0.92;
            const fullH = (l.h || 0) >= oldH * 0.92;
            if (fullW && fullH) { l.w = newW; l.h = newH; }
            else if (fullW) { l.w = newW; l.h = Math.max(24, Math.round((l.h || 100) * ry)); }
            else { l.w = Math.max(24, Math.round((l.w || 180) * sc)); l.h = Math.max(24, Math.round((l.h || 180) * sc)); }
          }
        });
      }
      st.width = newW;
      st.height = newH;
      IG.fitStage();
      IG.pushHistory();
      IG.requestRender();
    }
  };
  window.IG_HUB = IG_HUB;

  /* ==================== 3. PIXELLAB-STYLE SAVE CONFIRMATION POPUP + 2ND SAVE BUTTON ==================== */
  const savePopup = document.createElement('div');
  savePopup.className = 'ig-save-popup';
  savePopup.innerHTML = `<div style="font-size:32px;margin-bottom:6px;">✅</div><div style="font-size:15px;font-weight:800;color:#5EEAD4;">Saved Successfully!</div><div id="igSavePopName" style="font-size:11.5px;color:#CBD5E1;margin-top:4px;word-break:break-all;"></div>`;
  document.body.appendChild(savePopup);
  let popTimer = null;

  const _origDownloadBlob = IG.downloadBlob;
  IG.downloadBlob = function (blob, filename) {
    _origDownloadBlob(blob, filename);
    document.getElementById('igSavePopName').textContent = filename || 'IntraGraphic_Design.png';
    savePopup.classList.add('show');
    clearTimeout(popTimer);
    popTimer = setTimeout(() => savePopup.classList.remove('show'), 2600);
  };

  /* ==================== 4. TOPBAR & SIDE MENU ENHANCEMENTS (ABOUT APP IN ENGLISH + HUB LINK) ==================== */
  const topRightGroup = document.querySelectorAll('.topbar .tb-group')[1];
  const aboutTopBtn = document.createElement('button');
  aboutTopBtn.className = 'icon-btn';
  aboutTopBtn.title = 'About App & Guide';
  aboutTopBtn.textContent = 'ℹ️';
  aboutTopBtn.onclick = openAboutAppModal;
  if (topRightGroup) topRightGroup.insertBefore(aboutTopBtn, topRightGroup.firstChild);

  const sideDrawer = document.querySelector('.side-drawer');
  if (sideDrawer) {
    const hubMatLink = document.createElement('a');
    hubMatLink.className = 'eco-link';
    hubMatLink.href = FIGENTRA_HUB_URL;
    hubMatLink.target = '_blank';
    hubMatLink.rel = 'noopener';
    hubMatLink.innerHTML = '<span>🎁 Free HD Materials &amp; Comics</span><span>→</span>';
    const aboutSideBtn = document.createElement('button');
    aboutSideBtn.className = 'btn full';
    aboutSideBtn.style.marginTop = '4px';
    aboutSideBtn.textContent = 'ℹ️ About App & User Guide (English)';
    aboutSideBtn.onclick = () => {
      document.getElementById('menuBackdrop').classList.remove('open');
      openAboutAppModal();
    };
    const footerBox = sideDrawer.lastElementChild;
    sideDrawer.insertBefore(hubMatLink, footerBox);
    sideDrawer.insertBefore(aboutSideBtn, footerBox);
  }

  function openAboutAppModal() {
    IG.openModal(`
      <div class="modal-head"><strong>ℹ️ About IntraGraphic — User Guide</strong><button class="icon-btn" id="mClose">✕</button></div>
      <div style="max-height:70dvh;overflow-y:auto;padding-right:2px;">
        <div class="about-sec">
          <h4>Welcome to IntraGraphic (by Figentra)</h4>
          <p>IntraGraphic is a 100% free, fast, on-device graphic design, photo editing, poster, card, and comic creation studio. Everything runs smoothly inside your device with full manual control—no AI limits and no watermarks.</p>
        </div>
        <div class="about-sec">
          <h4>📁 Projects &amp; Templates</h4>
          <ul>
            <li><strong>My Projects:</strong> Save your editable drafts anytime and resume right where you left off, or export/import <code>.PLP</code> backup files.</li>
            <li><strong>Templates Studio:</strong> Ready-to-edit layouts for YouTube Thumbnails (with Hindi/English safe-zone guides), Business &amp; Grocery Posters, News Desk, Wedding/Birthday/Festival Cards, Shayari Posters, ID Cards (Front &amp; Back), Book Covers, and Social Media DP/Highlights.</li>
          </ul>
        </div>
        <div class="about-sec">
          <h4>A Text &amp; Typography Studio</h4>
          <ul>
            <li><strong>120+ Free Fonts:</strong> Built-in Hindi and English fonts, topic packs, plus <strong>My Fonts</strong> to load your own <code>.TTF / .OTF</code> files from storage.</li>
            <li><strong>Pro Text Controls:</strong> Multi-color gradients, image textures, triple outlines, 3D emboss, reflection, curved/arch text, ready text styles, and an offline Unicode-to-KrutiDev converter.</li>
          </ul>
        </div>
        <div class="about-sec">
          <h4>⬡ Elements, Stickers &amp; Custom Sticker Maker</h4>
          <ul>
            <li><strong>Massive Library:</strong> Searchable stickers, emojis, social logos, graphs, arrows, avatars, fashion, food, flags, currencies, religion/festival icons, and Physical + Political Maps.</li>
            <li><strong>Make Sticker:</strong> Turn any photo into a clean sticker with white/colored outline borders and drop shadow.</li>
            <li><strong>Eraser &amp; Free Crop:</strong> Tap any photo to use Hand Eraser, Magic Tap, Chroma Key (Erase Color), Manual Free-Crop, and Shape Cutout Masks.</li>
          </ul>
        </div>
        <div class="about-sec">
          <h4>🖼️ Canvas, Backgrounds &amp; Smart Auto-Resize</h4>
          <ul>
            <li><strong>Smart Auto-Resize:</strong> Switch between 1:1, 9:16, 16:9, 4:5, YouTube Banner, Facebook Cover, A4, or custom sizes—all elements automatically reflow to fit neatly.</li>
            <li><strong>Backgrounds:</strong> Solid matte colors, multi-color linear/radial gradients, studio walls, torn paper, sunburst rays, and viral thumbnail grids.</li>
          </ul>
        </div>
        <div class="about-sec">
          <h4>✨ Adjust, Filters, Effects &amp; Face Retouch</h4>
          <ul>
            <li><strong>Filters &amp; Effects:</strong> Cinematic filters plus Blur, HDR, Sketch, Paper, Horror, and Pop Art styles, Curve Graph, and Color Grading.</li>
            <li><strong>Retouch &amp; Makeup Kit:</strong> 1-Tap Auto-Makeup and manual sliders for skin smoothing, tone, radiance, blush, and hair/eye clarity.</li>
          </ul>
        </div>
        <div class="about-sec">
          <h4>💬 Comics Studio (Up to 50 Pages + Single PDF)</h4>
          <ul>
            <li>Create multi-page comics or manhwa up to <strong>50 pages</strong> in a single project with auto-save.</li>
            <li>Use 1-click Auto-Mask Panel Grids, customizable Speech Bubbles, Speed Lines, and Hindi/English sound effects.</li>
            <li>Preview your entire comic in full-screen Reader Mode and export all pages into one print/mobile-ready PDF.</li>
          </ul>
        </div>
        <div class="about-sec">
          <h4>💾 Saving &amp; Exporting</h4>
          <p>Use the <strong>Save (💾)</strong> button in the top toolbar or bottom dock to export as High/Normal quality <strong>JPG</strong>, <strong>PNG (including Transparent PNG)</strong>, <strong>WebP</strong>, or <strong>Multi-Page PDF</strong> directly to your gallery.</p>
        </div>
      </div>
      <div class="row" style="margin-top:8px;margin-bottom:0;">
        <a class="btn primary full" href="${FIGENTRA_HUB_URL}" target="_blank" rel="noopener" style="text-decoration:none;">🏠 Visit Figentra Hub</a>
        <button class="btn full" id="aboutOkBtn">Close</button>
      </div>
    `);
    document.getElementById('mClose').onclick = IG.closeModal;
    document.getElementById('aboutOkBtn').onclick = IG.closeModal;
  }

  /* ==================== 5. UPGRADED RATIO & SMART AUTO-RESIZE MODAL ==================== */
  const PRO_CANVAS_RATIOS = [
    ['1:1 Square / DP', 1080, 1080], ['16:9 YouTube Thumb', 1280, 720],
    ['16:9 Full HD', 1920, 1080], ['9:16 Reels / Story', 1080, 1920],
    ['4:5 Insta Post', 1080, 1350], ['2:3 Manhwa Comic', 1080, 1620],
    ['YouTube Banner', 2560, 1440], ['Facebook Cover', 1640, 624],
    ['Facebook Post', 1200, 630], ['ID Card (Vertical)', 638, 1012],
    ['Book Cover', 1600, 2560], ['A4 Print 300 DPI', 2480, 3508],
    ['Wedding Card 5×7"', 1500, 2100], ['Card 6×9"', 1800, 2700],
    ['3:4 Classic', 1080, 1440], ['21:9 Cinema', 2520, 1080]
  ];

  function openSmartRatioModal() {
    IG.openModal(`
      <div class="modal-head"><strong>📐 Smart Auto-Resize &amp; Canvas Size</strong><button class="icon-btn" id="mClose">✕</button></div>
      <div class="row" style="background:#1E293B;padding:7px 9px;border-radius:10px;justify-content:space-between;">
        <div>
          <div style="font-size:12px;font-weight:800;color:#5EEAD4;">Smart Auto-Resize (Auto-Reflow)</div>
          <div style="font-size:10px;color:#94A3B8;">Keeps text, photos &amp; layout neat in new ratio</div>
        </div>
        <button class="btn sm ${IG_HUB.smartReflow ? 'teal' : ''}" id="srToggle">${IG_HUB.smartReflow ? 'ON ✓' : 'OFF'}</button>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;max-height:230px;overflow-y:auto;margin-bottom:9px;">
        ${PRO_CANVAS_RATIOS.map(([lb, w, h]) => `<button class="btn" style="height:auto;padding:7px 6px;flex-direction:column;" data-ssz="${w}x${h}"><span>${lb}</span><small style="color:var(--sub);font-size:9.5px;">${w}×${h}</small></button>`).join('')}
      </div>
      <div style="font-size:11px;font-weight:700;color:var(--sub);margin-bottom:4px;">Custom Size (Width × Height)</div>
      <div class="row">
        <input type="number" id="csW2" class="input" value="${IG.state.width}" min="200" max="4096" />
        <button class="btn sm" id="csSwap2">⇄</button>
        <input type="number" id="csH2" class="input" value="${IG.state.height}" min="200" max="4096" />
        <button class="btn primary" id="csApply2">Apply</button>
      </div>
      <div class="row" style="margin-bottom:0;">
        <button class="btn sm full" id="mImpPlp2">📥 Import .PLP</button>
        <button class="btn sm full" id="mNewCanvas2">✨ Blank</button>
        <button class="btn sm full" id="mAboutBtn2">ℹ️ Guide</button>
      </div>
    `);
    document.getElementById('mClose').onclick = IG.closeModal;
    document.getElementById('srToggle').onclick = () => { IG_HUB.smartReflow = !IG_HUB.smartReflow; openSmartRatioModal(); };
    IG.modalCard.querySelectorAll('[data-ssz]').forEach(b => b.onclick = () => {
      const [w, h] = b.dataset.ssz.split('x').map(Number);
      IG_HUB.smartResizeCanvas(w, h, IG_HUB.smartReflow);
      IG.closeModal();
      IG.showToast(`Resized: ${w}×${h}` + (IG_HUB.smartReflow ? ' (Auto-Reflow)' : ''));
    });
    document.getElementById('csSwap2').onclick = () => {
      const wEl = document.getElementById('csW2'), hEl = document.getElementById('csH2');
      const t = wEl.value; wEl.value = hEl.value; hEl.value = t;
    };
    document.getElementById('csApply2').onclick = () => {
      IG_HUB.smartResizeCanvas(Number(document.getElementById('csW2').value) || 1080, Number(document.getElementById('csH2').value) || 1080, IG_HUB.smartReflow);
      IG.closeModal();
    };
    document.getElementById('mImpPlp2').onclick = () => { IG.closeModal(); document.getElementById('importPlpInput').click(); };
    document.getElementById('mNewCanvas2').onclick = () => { IG.closeModal(); IG.resetBlankCanvas(); };
    document.getElementById('mAboutBtn2').onclick = () => { IG.closeModal(); openAboutAppModal(); };
  }
  document.getElementById('moreMenuBtn').onclick = openSmartRatioModal;
  IG_HUB.openSmartRatioModal = openSmartRatioModal;

  /* ==================== 6. ENHANCED EXPORT MODAL (NORMAL / HIGH / ULTRA + 1-TAP TRANSPARENT PNG) ==================== */
  const origExportClick = document.getElementById('exportBtn').onclick;
  function openProExportModal() {
    const st = IG.state;
    IG.openModal(`
      <div class="modal-head"><strong>💾 Save &amp; Export to Gallery</strong><button class="icon-btn" id="mClose">✕</button></div>
      <div style="font-size:11px;color:var(--sub);margin-bottom:3px;">File Name</div>
      <input type="text" id="exName2" class="input" style="margin-bottom:8px;" value="IntraGraphic_${Date.now().toString().slice(-4)}" />
      <div class="row">
        <div style="flex:1;">
          <div style="font-size:11px;color:var(--sub);margin-bottom:3px;">Format</div>
          <select id="exFmt2" class="select">
            <option value="image/png">PNG (HD / Lossless)</option>
            <option value="png_trans">Transparent PNG (No BG)</option>
            <option value="image/jpeg">JPEG (Best for Sharing)</option>
            <option value="image/webp">WebP (Light Size)</option>
            <option value="application/pdf">PDF (${st.pages.length} Page${st.pages.length > 1 ? 's' : ''})</option>
          </select>
        </div>
        <div style="flex:1;">
          <div style="font-size:11px;color:var(--sub);margin-bottom:3px;">Quality Preset</div>
          <select id="exQualPreset" class="select">
            <option value="high">High Quality (1× HD)</option>
            <option value="ultra">Ultra HD (2× Crisp)</option>
            <option value="normal">Normal (Fast &amp; Light)</option>
          </select>
        </div>
      </div>
      <div id="exPdfProgress" style="display:none;font-size:11.5px;color:#5EEAD4;font-weight:700;margin-bottom:7px;text-align:center;"></div>
      <button class="btn primary full" style="height:44px;font-size:13px;margin-bottom:7px;" id="exSaveNow2">💾 Save to Gallery</button>
      <button class="btn teal full" style="height:40px;margin-bottom:7px;" id="exShareNow2">📤 Share Image / PDF</button>
      <div class="row" style="margin-bottom:0;">
        <button class="btn full" id="exDraft2">📁 Save Draft</button>
        <button class="btn purple full" id="exPlp2">📦 Backup .PLP</button>
      </div>
    `);
    document.getElementById('mClose').onclick = IG.closeModal;
    document.getElementById('exDraft2').onclick = () => { IG.closeModal(); IG.promptSaveProject(); };
    document.getElementById('exPlp2').onclick = () => { IG.exportPlpFile(); IG.closeModal(); };

    async function buildProFile() {
      const fmtVal = document.getElementById('exFmt2').value;
      const preset = document.getElementById('exQualPreset').value;
      const sc = preset === 'ultra' ? 2 : 1;
      const qual = preset === 'normal' ? 0.78 : preset === 'ultra' ? 0.98 : 0.92;
      const base = (document.getElementById('exName2').value.trim().replace(/[<>:"/\\|?*]+/g, '_') || 'IntraGraphic');

      if (fmtVal === 'application/pdf') {
        if (typeof PDFLib === 'undefined') { IG.showToast('PDF engine loading, retry in 2s'); return null; }
        const prog = document.getElementById('exPdfProgress');
        prog.style.display = 'block';
        st.pages[st.currentPageIdx] = IG.serializePage();
        const curSnap = st.pages[st.currentPageIdx];
        const pdfDoc = await PDFLib.PDFDocument.create();
        for (let i = 0; i < st.pages.length; i++) {
          prog.textContent = `Rendering Page ${i + 1} of ${st.pages.length}...`;
          await new Promise(r => setTimeout(r, 15));
          await IG.restoreSnapshot(st.pages[i]);
          const maxDim = preset === 'normal' ? 1400 : 2200;
          const ratio = Math.min(1, maxDim / Math.max(st.width, st.height));
          const expC = document.createElement('canvas');
          expC.width = Math.round(st.width * ratio);
          expC.height = Math.round(st.height * ratio);
          const eg = expC.getContext('2d');
          eg.fillStyle = '#FFFFFF';
          eg.fillRect(0, 0, expC.width, expC.height);
          IG.renderToContext(eg, expC.width, expC.height, true);
          const jpgBytes = await new Promise(res => expC.toBlob(b => b.arrayBuffer().then(res), 'image/jpeg', qual));
          const emb = await pdfDoc.embedJpg(jpgBytes);
          const pg = pdfDoc.addPage([expC.width, expC.height]);
          pg.drawImage(emb, { x: 0, y: 0, width: expC.width, height: expC.height });
        }
        await IG.restoreSnapshot(curSnap);
        prog.textContent = 'Finalizing PDF...';
        const blob = new Blob([await pdfDoc.save()], { type: 'application/pdf' });
        return { blob, filename: base + '.pdf', mime: 'application/pdf' };
      }

      const isTransPng = fmtVal === 'png_trans';
      const mime = isTransPng ? 'image/png' : fmtVal;
      const savedBg = st.bgType;
      if (isTransPng) st.bgType = 'transparent';

      const expC = document.createElement('canvas');
      expC.width = Math.min(4096, Math.round(st.width * sc));
      expC.height = Math.min(4096, Math.round(st.height * sc));
      const eg = expC.getContext('2d');
      if (mime === 'image/jpeg' && st.bgType === 'transparent') {
        eg.fillStyle = '#FFFFFF';
        eg.fillRect(0, 0, expC.width, expC.height);
      }
      IG.renderToContext(eg, expC.width, expC.height, true);
      if (isTransPng) st.bgType = savedBg;

      const ext = mime === 'image/png' ? 'png' : mime === 'image/webp' ? 'webp' : 'jpg';
      const blob = await new Promise(res => expC.toBlob(res, mime, qual));
      return { blob, filename: `${base}.${ext}`, mime };
    }

    document.getElementById('exSaveNow2').onclick = async () => {
      try {
        const out = await buildProFile();
        if (!out) return;
        IG.downloadBlob(out.blob, out.filename);
        IG.closeModal();
      } catch (_) { IG.showToast('Save failed — check cross-origin image'); }
    };
    document.getElementById('exShareNow2').onclick = async () => {
      try {
        const out = await buildProFile();
        if (!out) return;
        const file = new File([out.blob], out.filename, { type: out.mime });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({ files: [file], title: out.filename });
          IG.closeModal(); return;
        }
        IG.downloadBlob(out.blob, out.filename);
        IG.closeModal();
      } catch (_) { IG.closeModal(); }
    };
  }
  document.getElementById('exportBtn').onclick = openProExportModal;
  IG_HUB.openProExportModal = openProExportModal;

  /* ==================== 7. COMICS STUDIO (DEDICATED 7TH BOTTOM TAB, 50 PAGES, PANELS, 75+ BUBBLES/SFX, PDF) ==================== */
  const navTabs = document.getElementById('navTabs');
  const comicTabBtn = document.createElement('button');
  comicTabBtn.className = 'nav-tab';
  comicTabBtn.dataset.tab = 'comics';
  comicTabBtn.innerHTML = '<span class="ic">💬</span><span class="lb">Comics</span>';
  navTabs.appendChild(comicTabBtn);
  comicTabBtn.addEventListener('click', () => IG.switchTab('comics', true));

  // Comic Margin / Ruler Guide overlay in renderer
  const _origRenderToContext = IG.renderToContext;
  IG.renderToContext = function (g, W, H, isExport = false) {
    _origRenderToContext(g, W, H, isExport);
    if (!isExport && !IG.state.cleanPreview && IG_HUB.comicGuide) {
      const st = IG.state;
      g.save();
      g.scale(W / st.width, H / st.height);
      const m = Math.round(Math.min(st.width, st.height) * 0.045);
      g.strokeStyle = 'rgba(20,184,166,0.85)';
      g.lineWidth = 3;
      g.setLineDash([12, 8]);
      g.strokeRect(m, m, st.width - m * 2, st.height - m * 2);
      g.setLineDash([]);
      g.fillStyle = 'rgba(15,23,42,0.82)';
      g.fillRect(m, 6, 260, 28);
      g.fillStyle = '#5EEAD4';
      g.font = '800 16px sans-serif';
      g.fillText(`COMIC GUIDE: ${st.width}×${st.height} | P${st.currentPageIdx + 1}/${st.pages.length}`, m + 8, 25);
      g.restore();
    }
  };

  // Multi-page Comic Reader Preview Overlay
  const comicReader = document.createElement('div');
  comicReader.className = 'comic-reader-overlay';
  comicReader.innerHTML = `
    <header class="topbar">
      <div class="tb-group"><button class="icon-btn" id="crClose">✕</button><strong id="crTitle" style="font-size:13.5px;">Comic Preview</strong></div>
      <div class="tb-group"><button class="btn sm" id="crPrev">◀ Prev</button><button class="btn sm primary" id="crNext">Next ▶</button></div>
    </header>
    <div class="comic-reader-stage"><img id="crImg" alt="Comic Page" /></div>
  `;
  document.body.appendChild(comicReader);
  let crIdx = 0, crSavedSnap = null;

  async function openComicReader() {
    const st = IG.state;
    st.pages[st.currentPageIdx] = IG.serializePage();
    crSavedSnap = st.pages[st.currentPageIdx];
    crIdx = st.currentPageIdx;
    comicReader.classList.add('open');
    await showComicReaderPage();
  }
  async function showComicReaderPage() {
    const st = IG.state;
    await IG.restoreSnapshot(st.pages[crIdx]);
    const c = document.createElement('canvas');
    const sc = Math.min(1, 1000 / Math.max(st.width, st.height));
    c.width = Math.round(st.width * sc);
    c.height = Math.round(st.height * sc);
    IG.renderToContext(c.getContext('2d'), c.width, c.height, true);
    document.getElementById('crImg').src = c.toDataURL('image/jpeg', 0.88);
    document.getElementById('crTitle').textContent = `Preview — Page ${crIdx + 1} / ${st.pages.length}`;
  }
  document.getElementById('crPrev').onclick = async () => { if (crIdx > 0) { crIdx--; await showComicReaderPage(); } };
  document.getElementById('crNext').onclick = async () => { if (crIdx < IG.state.pages.length - 1) { crIdx++; await showComicReaderPage(); } };
  document.getElementById('crClose').onclick = async () => {
    comicReader.classList.remove('open');
    if (crSavedSnap) await IG.restoreSnapshot(crSavedSnap);
  };

  // Hidden input for filling a comic panel slot directly with a masked photo
  const panelPhotoInput = document.createElement('input');
  panelPhotoInput.type = 'file';
  panelPhotoInput.accept = 'image/*';
  panelPhotoInput.className = 'hidden-input';
  document.body.appendChild(panelPhotoInput);
  let pendingPanelRect = null;
  panelPhotoInput.onchange = e => {
    const f = e.target.files?.[0];
    if (!f || !pendingPanelRect) return;
    const r = new FileReader();
    r.onload = async () => {
      const p = pendingPanelRect;
      const img = await IG.loadImage(r.result).catch(() => null);
      if (!img) return;
      // Cover-crop photo cleanly inside panel box
      const c = document.createElement('canvas');
      c.width = Math.round(p.w); c.height = Math.round(p.h);
      const g = c.getContext('2d');
      const sc = Math.max(c.width / img.width, c.height / img.height);
      const dw = img.width * sc, dh = img.height * sc;
      g.drawImage(img, (c.width - dw) / 2, (c.height - dh) / 2, dw, dh);
      g.strokeStyle = p.border || '#000000';
      g.lineWidth = 10;
      g.strokeRect(5, 5, c.width - 10, c.height - 10);
      await IG.addImageLayerFromSrc(c.toDataURL('image/png'), p.name, 'image', {
        x: p.x, y: p.y, w: p.w, h: p.h
      });
      pendingPanelRect = null;
    };
    r.readAsDataURL(f);
    e.target.value = '';
  };

  // 75+ Procedural Comic Speech Bubbles, Speed Lines & Hindi/English SFX
  const COMIC_PANEL_GRIDS = [
    { name: '2-Panel Stack', panels: [[0.04,0.04,0.92,0.44],[0.04,0.52,0.92,0.44]] },
    { name: '2-Panel Side', panels: [[0.04,0.04,0.44,0.92],[0.52,0.04,0.44,0.92]] },
    { name: '3-Panel Manhwa', panels: [[0.04,0.04,0.92,0.29],[0.04,0.355,0.92,0.29],[0.04,0.67,0.92,0.29]] },
    { name: '3-Panel Hero', panels: [[0.04,0.04,0.92,0.50],[0.04,0.57,0.44,0.39],[0.52,0.57,0.44,0.39]] },
    { name: '4-Panel Classic', panels: [[0.04,0.04,0.44,0.44],[0.52,0.04,0.44,0.44],[0.04,0.52,0.44,0.44],[0.52,0.52,0.44,0.44]] },
    { name: '4-Panel Action', panels: [[0.04,0.04,0.92,0.28],[0.04,0.35,0.58,0.30],[0.65,0.35,0.31,0.30],[0.04,0.68,0.92,0.28]] },
    { name: '5-Panel Manga', panels: [[0.04,0.04,0.58,0.30],[0.65,0.04,0.31,0.30],[0.04,0.37,0.92,0.25],[0.04,0.65,0.44,0.31],[0.52,0.65,0.44,0.31]] },
    { name: '6-Panel Grid', panels: [[0.04,0.04,0.44,0.29],[0.52,0.04,0.44,0.29],[0.04,0.355,0.44,0.29],[0.52,0.355,0.44,0.29],[0.04,0.67,0.44,0.29],[0.52,0.67,0.44,0.29]] }
  ];

  function buildComicAssetsList(fill = '#FFFFFF', stroke = '#000000') {
    const items = [];
    const svgWrap = (vb, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vb}">${body}</svg>`;
    // 24 Speech & Thought Bubbles
    const bubbleVariants = [
      ['Classic Oval L', `<ellipse cx="100" cy="60" rx="88" ry="48" fill="${fill}" stroke="${stroke}" stroke-width="6"/><polygon points="56,98 34,132 82,106" fill="${fill}" stroke="${stroke}" stroke-width="6"/>`],
      ['Classic Oval R', `<ellipse cx="100" cy="60" rx="88" ry="48" fill="${fill}" stroke="${stroke}" stroke-width="6"/><polygon points="144,98 166,132 118,106" fill="${fill}" stroke="${stroke}" stroke-width="6"/>`],
      ['Rounded Box L', `<rect x="12" y="12" width="176" height="90" rx="22" fill="${fill}" stroke="${stroke}" stroke-width="6"/><polygon points="48,100 30,132 76,100" fill="${fill}" stroke="${stroke}" stroke-width="6"/>`],
      ['Rounded Box R', `<rect x="12" y="12" width="176" height="90" rx="22" fill="${fill}" stroke="${stroke}" stroke-width="6"/><polygon points="152,100 170,132 124,100" fill="${fill}" stroke="${stroke}" stroke-width="6"/>`],
      ['Thought Cloud L', `<path d="M52,98 C24,98 14,76 26,58 C18,36 42,16 68,24 C84,8 122,8 138,24 C166,18 188,40 176,62 C188,82 170,102 144,98 Z" fill="${fill}" stroke="${stroke}" stroke-width="6"/><circle cx="54" cy="114" r="9" fill="${fill}" stroke="${stroke}" stroke-width="4"/><circle cx="38" cy="128" r="5" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`],
      ['Thought Cloud R', `<path d="M52,98 C24,98 14,76 26,58 C18,36 42,16 68,24 C84,8 122,8 138,24 C166,18 188,40 176,62 C188,82 170,102 144,98 Z" fill="${fill}" stroke="${stroke}" stroke-width="6"/><circle cx="146" cy="114" r="9" fill="${fill}" stroke="${stroke}" stroke-width="4"/><circle cx="162" cy="128" r="5" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`],
      ['Scream Burst', `<polygon points="100,6 118,34 156,14 148,46 190,42 166,70 194,96 154,96 164,132 124,110 100,136 78,110 38,132 48,96 8,96 36,70 10,42 54,46 44,14 82,34" fill="${fill}" stroke="${stroke}" stroke-width="6"/>`],
      ['Whisper Dashed', `<rect x="14" y="16" width="172" height="86" rx="34" fill="${fill}" stroke="${stroke}" stroke-width="5" stroke-dasharray="10,7"/><polygon points="56,102 38,130 82,102" fill="${fill}" stroke="${stroke}" stroke-width="5"/>`],
      ['Caption Box', `<rect x="10" y="18" width="180" height="88" fill="${fill}" stroke="${stroke}" stroke-width="6"/><rect x="18" y="26" width="164" height="72" fill="none" stroke="${stroke}" stroke-width="2"/>`],
      ['Angled Action', `<polygon points="20,16 192,12 178,104 8,108" fill="${fill}" stroke="${stroke}" stroke-width="6"/><polygon points="60,106 42,134 90,105" fill="${fill}" stroke="${stroke}" stroke-width="6"/>`],
      ['Double Bubble', `<ellipse cx="82" cy="48" rx="68" ry="36" fill="${fill}" stroke="${stroke}" stroke-width="5"/><ellipse cx="122" cy="92" rx="64" ry="34" fill="${fill}" stroke="${stroke}" stroke-width="5"/>`],
      ['Phone Call Zap', `<rect x="12" y="14" width="176" height="88" rx="14" fill="${fill}" stroke="${stroke}" stroke-width="6"/><polyline points="72,102 60,118 82,118 64,136" fill="none" stroke="${stroke}" stroke-width="6"/>`]
    ];
    bubbleVariants.forEach(([nm, b]) => {
      items.push({ name: nm, cat: 'bubble', svg: svgWrap('200 140', b) });
      // Colored accent variant
      items.push({ name: nm + ' (Gold)', cat: 'bubble', svg: svgWrap('200 140', b.replaceAll(fill, '#FEF08A')) });
    });

    // 16 Speed Lines & Action Effects
    const speedColors = [['Black', '#000000'], ['White', '#FFFFFF'], ['Red', '#EF4444'], ['Yellow', '#FACC15']];
    speedColors.forEach(([cn, col]) => {
      let rays = '';
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        rays += `<line x1="${100 + Math.cos(a) * 44}" y1="${100 + Math.sin(a) * 44}" x2="${100 + Math.cos(a) * 98}" y2="${100 + Math.sin(a) * 98}" stroke="${col}" stroke-width="${i % 2 ? 4 : 2}"/>`;
      }
      items.push({ name: `Focus Burst ${cn}`, cat: 'speed', svg: svgWrap('200 200', rays) });
      let hLines = '';
      for (let i = 0; i < 12; i++) hLines += `<rect x="${(i * 19) % 40}" y="${10 + i * 15}" width="${140 + (i % 3) * 20}" height="${i % 2 ? 5 : 3}" fill="${col}" opacity="0.85"/>`;
      items.push({ name: `Motion Lines ${cn}`, cat: 'speed', svg: svgWrap('200 200', hLines) });
      items.push({ name: `Impact Flash ${cn}`, cat: 'speed', svg: svgWrap('200 200', `<polygon points="100,4 114,72 192,38 134,92 196,130 124,122 146,194 98,136 50,192 74,122 4,126 68,90 12,34 86,72" fill="${col}" opacity="0.88"/>`) });
      items.push({ name: `Halftone Dots ${cn}`, cat: 'speed', svg: svgWrap('200 120', Array.from({length: 28}, (_, k) => `<circle cx="${16 + (k % 7) * 28}" cy="${16 + Math.floor(k / 7) * 28}" r="${4 + (k % 3) * 2}" fill="${col}" opacity="0.7"/>`).join('')) });
    });

    // 36 Hindi + English Comic Sound FX Stickers (Total = 24 + 16 + 36 = 76 Comic Assets!)
    const sfxWords = [
      ['धड़ाम!', '#EF4444', '#FEF08A'], ['खटाक!', '#F97316', '#FFFFFF'], ['धमाका!', '#DC2626', '#FACC15'],
      ['चटाक!', '#EC4899', '#FFFFFF'], ['ठांय!', '#B91C1C', '#FEF08A'], ['सन्नाटा...', '#334155', '#E2E8F0'],
      ['क्या?!', '#7C3AED', '#FEF08A'], ['बचाओ!', '#E11D48', '#FFFFFF'], ['रुको!', '#EA580C', '#FFFFFF'],
      ['भागो!', '#2563EB', '#FEF08A'], ['हा हा हा!', '#16A34A', '#FFFFFF'], ['अरे बाप रे!', '#D97706', '#FFFFFF'],
      ['फटाक!', '#F43F5E', '#FEF08A'], ['धप्प!', '#9333EA', '#FFFFFF'], ['चुप!', '#0F172A', '#FACC15'],
      ['शाबाश!', '#059669', '#FEF08A'], ['ख़तम!', '#991B1B', '#FFFFFF'], ['आ रहा हूँ!', '#1D4ED8', '#FEF08A'],
      ['BOOM!', '#DC2626', '#FEF08A'], ['POW!', '#FACC15', '#1E293B'], ['WHOOSH!', '#0284C7', '#FFFFFF'],
      ['CRASH!', '#EA580C', '#FEF08A'], ['SLAM!', '#7C3AED', '#FFFFFF'], ['ZAP!', '#EAB308', '#0F172A'],
      ['WHAM!', '#E11D48', '#FFFFFF'], ['OOPS!', '#EC4899', '#FFFFFF'], ['WOW!', '#10B981', '#FFFFFF'],
      ['BANG!', '#B91C1C', '#FEF08A'], ['SWISH!', '#06B6D4', '#FFFFFF'], ['SMASH!', '#16A34A', '#FEF08A'],
      ['SNAP!', '#F97316', '#FFFFFF'], ['WAIT?!', '#4F46E5', '#FEF08A'], ['SHOCK!', '#BE123C', '#FFFFFF'],
      ['RUN!', '#2563EB', '#FFFFFF'], ['VICTORY!', '#CA8A04', '#FFFFFF'], ['TO BE CONTINUED...', '#0F172A', '#FACC15']
    ];
    sfxWords.forEach(([w, bg, fg]) => {
      items.push({
        name: w,
        cat: 'sfx',
        svg: svgWrap('240 100', `<polygon points="14,18 66,8 122,16 184,6 230,24 218,52 234,84 176,92 120,84 62,94 8,78 22,48" fill="${bg}" stroke="#000000" stroke-width="5"/><text x="120" y="61" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="${w.length > 10 ? 22 : 34}" fill="${fg}" stroke="#000000" stroke-width="2" paint-order="stroke">${w}</text>`)
      });
    });
    return items;
  }

  /* ==================== 8. HOOK ACTION STRIP (ADD COMICS TAB, 2ND SAVE, RETOUCH, MAKE STICKER, BRAND KIT) ==================== */
  const _origRenderActionStrip = IG.renderActionStrip;
  IG.renderActionStrip = function () {
    const st = IG.state;
    if (st.activeTab === 'comics') {
      const btns = [
        { id: 'comics_pages', ic: '📑', lb: `Pages ${st.pages.length}/50` },
        { id: 'comics_panels', ic: '📐', lb: 'Panel Grids' },
        { id: 'comics_bubbles', ic: '💬', lb: 'Bubbles 76+' },
        { id: 'comics_templates', ic: '📖', lb: 'Templates' },
        { id: 'comics_text', ic: 'A', lb: '+ Dialogue', fn: () => { IG.addTextLayer('यहाँ डायलॉग लिखें!', { font: 'Bangers', fontSize: Math.round(st.width * 0.055), color: '#000000', strokeWidth: 0, shadowBlur: 0 }); IG.openToolTray('text_edit'); } },
        { id: 'comics_guide', ic: '📏', lb: IG_HUB.comicGuide ? 'Guide ON' : 'Size Guide', fn: () => { IG_HUB.comicGuide = !IG_HUB.comicGuide; IG.renderActionStrip(); IG.requestRender(); } },
        { id: 'comics_preview', ic: '👁️', lb: 'Read View', fn: openComicReader },
        { id: 'comics_pdf', ic: '📄', lb: '50p PDF', fn: () => { openProExportModal(); const f = document.getElementById('exFmt2'); if (f) f.value = 'application/pdf'; } },
        { id: 'comics_hub', ic: '🌐', lb: 'Figentra', fn: () => window.open(FIGENTRA_HUB_URL, '_blank') }
      ];
      IG.actionStrip.innerHTML = '';
      btns.forEach(b => {
        const el = document.createElement('button');
        el.className = 'act-btn' + (st.activeTool === b.id ? ' active' : '');
        el.innerHTML = `<span class="ic">${b.ic}</span><span class="lb">${b.lb}</span>`;
        el.onclick = () => b.fn ? b.fn() : IG.openToolTray(b.id);
        IG.actionStrip.appendChild(el);
      });
      return;
    }

    _origRenderActionStrip();

    // Add upgraded tools into existing tabs without removing anything
    const addAct = (id, ic, lb, fn, prepend = false) => {
      const el = document.createElement('button');
      el.className = 'act-btn' + (st.activeTool === id ? ' active' : '');
      el.innerHTML = `<span class="ic">${ic}</span><span class="lb">${lb}</span>`;
      el.onclick = () => fn ? fn() : IG.openToolTray(id);
      if (prepend && IG.actionStrip.firstChild) IG.actionStrip.insertBefore(el, IG.actionStrip.firstChild);
      else IG.actionStrip.appendChild(el);
    };

    if (st.activeTab === 'objects') {
      addAct('sticker_maker', '✨', 'Make Sticker');
      addAct('maps_panel', '🗺️', 'Maps');
    } else if (st.activeTab === 'adjust') {
      addAct('retouch_studio', '💄', 'Retouch', null, true);
      addAct('pro_effects_panel', '🎭', 'Effects FX');
    } else if (st.activeTab === 'india') {
      addAct('brand_kit', '🏷️', 'Brand Kit');
    }

    // 2nd Save Button easily accessible at end of every action strip!
    addAct('quick_save_dock', '💾', 'Save', openProExportModal);
  };

  /* ==================== 9. HOOK TOOL TRAY (COMICS, RETOUCH, MAKE STICKER, BRAND KIT + LAZY PACKS) ==================== */
  const _origOpenToolTray = IG.openToolTray;
  let comicBubFill = '#FFFFFF', comicBubStroke = '#000000';

  IG.openToolTray = async function (toolId) {
    const st = IG.state;
    const head = (title) => `<div class="tray-head"><span class="tray-title">${title}</span><button class="tray-done" id="trayDoneBtn">✓ Done</button></div>`;
    const bindDone = () => { const d = document.getElementById('trayDoneBtn'); if (d) d.onclick = () => { IG.pushHistory(); IG.closeToolTray(); }; };

    // Lazy-loaded external packs (Steps 2 to 6 plug straight in here!)
    const packRoutes = {
      text_font: 'fonts-pack',
      text_style: 'fonts-pack',
      fx_filters: 'filters-fx',
      pro_effects_panel: 'filters-fx',
      bg_free: 'backgrounds-pack',
      templates_panel: 'templates-pack',
      stickers_panel: 'elements-pack-1',
      maps_panel: 'maps-pack'
    };

    if (packRoutes[toolId]) {
      const packName = packRoutes[toolId];
      const pack = await IG_HUB.loadPack(packName);
      if (pack && typeof pack.renderTool === 'function') {
        if (st.activeTool === toolId) { IG.closeToolTray(); return; }
        st.activeTool = toolId;
        IG.toolTray.classList.add('open');
        IG.renderActionStrip();
        const handled = pack.renderTool(toolId, IG.toolTray, head, bindDone);
        if (handled) return;
      } else if (toolId === 'pro_effects_panel' || toolId === 'maps_panel') {
        st.activeTool = toolId;
        IG.toolTray.classList.add('open');
        IG.renderActionStrip();
        IG.toolTray.innerHTML = head(toolId === 'maps_panel' ? '🗺️ Maps Studio' : '🎭 PicsArt-Style Effects Studio') +
          `<div style="font-size:12px;color:#CBD5E1;padding:8px 2px;">Ready for <strong>packs/${packName}.js</strong> — upload the next step file and this panel will unlock automatically with 75–120+ items!</div>`;
        bindDone();
        return;
      }
    }

    // COMICS: 50-PAGE MANAGER
    if (toolId === 'comics_pages') {
      if (st.activeTool === toolId) { IG.closeToolTray(); return; }
      st.activeTool = toolId; IG.toolTray.classList.add('open'); IG.renderActionStrip();
      IG.renderPageStrip();
      IG.toolTray.innerHTML = head(`Comic Pages (${st.pages.length} / ${MAX_COMIC_PAGES})`) + `
        <div class="row">
          <button class="btn primary full" id="cpAdd" ${st.pages.length >= MAX_COMIC_PAGES ? 'disabled' : ''}>+ New Page</button>
          <button class="btn full" id="cpDup" ${st.pages.length >= MAX_COMIC_PAGES ? 'disabled' : ''}>📋 Duplicate</button>
          <button class="btn danger" id="cpDel" ${st.pages.length <= 1 ? 'disabled' : ''}>🗑️</button>
        </div>
        <div class="scroll-row" style="margin-bottom:7px;">
          <button class="btn sm" data-cpsz="1080x1620">2:3 Manhwa</button>
          <button class="btn sm" data-cpsz="1400x2000">Manga Print</button>
          <button class="btn sm" data-cpsz="2480x3508">A4 PDF</button>
          <button class="btn sm" data-cpsz="1080x1080">Square 1:1</button>
          <button class="btn sm" id="cpCustomSz">Custom Size</button>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:5px;max-height:110px;overflow-y:auto;">
          ${st.pages.map((_, idx) => `<button class="mini-pill ${idx === st.currentPageIdx ? 'active' : ''}" data-cpj="${idx}">P${idx + 1}</button>`).join('')}
        </div>
      `;
      document.getElementById('cpAdd').onclick = async () => { if (st.pages.length < MAX_COMIC_PAGES) { await IG.addNewPage(false); st.activeTool = null; IG.openToolTray('comics_pages'); } };
      document.getElementById('cpDup').onclick = async () => { if (st.pages.length < MAX_COMIC_PAGES) { await IG.addNewPage(true); st.activeTool = null; IG.openToolTray('comics_pages'); } };
      document.getElementById('cpDel').onclick = async () => {
        if (st.pages.length <= 1) return;
        st.pages.splice(st.currentPageIdx, 1);
        st.currentPageIdx = Math.max(0, st.currentPageIdx - 1);
        await IG.restoreSnapshot(st.pages[st.currentPageIdx]);
        IG.renderPageStrip(); st.activeTool = null; IG.openToolTray('comics_pages');
      };
      document.getElementById('cpCustomSz').onclick = openSmartRatioModal;
      IG.toolTray.querySelectorAll('[data-cpsz]').forEach(b => b.onclick = () => {
        const [w, h] = b.dataset.cpsz.split('x').map(Number);
        IG_HUB.smartResizeCanvas(w, h, true);
        IG.showToast(`Comic Size: ${w}×${h}`);
      });
      IG.toolTray.querySelectorAll('[data-cpj]').forEach(b => b.onclick = async () => {
        const t = Number(b.dataset.cpj);
        st.pages[st.currentPageIdx] = IG.serializePage();
        st.currentPageIdx = t;
        await IG.restoreSnapshot(st.pages[t]);
        IG.renderPageStrip(); st.activeTool = null; IG.openToolTray('comics_pages');
      });
      bindDone(); return;
    }

    // COMICS: AUTO-MASK PANEL GRIDS
    if (toolId === 'comics_panels') {
      if (st.activeTool === toolId) { IG.closeToolTray(); return; }
      st.activeTool = toolId; IG.toolTray.classList.add('open'); IG.renderActionStrip();
      let pickedGrid = COMIC_PANEL_GRIDS[2];
      const renderPanelsUI = () => {
        IG.toolTray.innerHTML = head('Auto-Mask Comic Panel Grids') + `
          <div class="scroll-row" style="margin-bottom:8px;">
            ${COMIC_PANEL_GRIDS.map((g, i) => `<button class="btn sm ${pickedGrid === g ? 'active' : ''}" data-cgr="${i}">${g.name}</button>`).join('')}
          </div>
          <div class="row">
            <button class="btn primary full" id="cpPlaceFrames">📐 Place Empty Frames</button>
          </div>
          <div style="font-size:11px;color:#94A3B8;margin-bottom:5px;">Or tap a Panel Slot to fill with auto-cropped photo:</div>
          <div class="scroll-row">
            ${pickedGrid.panels.map((_, i) => `<button class="btn sm teal" data-cpfill="${i}">📷 Fill Panel ${i + 1}</button>`).join('')}
          </div>
        `;
        IG.toolTray.querySelectorAll('[data-cgr]').forEach(b => b.onclick = () => { pickedGrid = COMIC_PANEL_GRIDS[Number(b.dataset.cgr)]; renderPanelsUI(); });
        document.getElementById('cpPlaceFrames').onclick = () => {
          pickedGrid.panels.forEach(([fx, fy, fw, fh], i) => {
            const w = Math.round(st.width * fw), h = Math.round(st.height * fh);
            st.layers.push({
              id: IG.uid(), type: 'shape', name: `Panel ${i + 1}`, shape: 'rect',
              x: Math.round(st.width * fx + w / 2), y: Math.round(st.height * fy + h / 2), w, h,
              rotation: 0, opacity: 1, skewX: 0, skewY: 0, fillMode: 'solid', useGradient: false,
              color: '#F8FAFC', color2: '#E2E8F0', color3: '', strokeWidth: 10, strokeColor: '#000000',
              shadowBlur: 0, neon: false, blend: 'source-over', locked: false, hidden: false
            });
          });
          IG.pushHistory(); IG.requestRender(); IG.showToast(`${pickedGrid.name} placed!`);
        };
        IG.toolTray.querySelectorAll('[data-cpfill]').forEach(b => b.onclick = () => {
          const i = Number(b.dataset.cpfill);
          const [fx, fy, fw, fh] = pickedGrid.panels[i];
          const w = Math.round(st.width * fw), h = Math.round(st.height * fh);
          pendingPanelRect = { x: Math.round(st.width * fx + w / 2), y: Math.round(st.height * fy + h / 2), w, h, name: `Panel ${i + 1} Photo`, border: '#000000' };
          panelPhotoInput.click();
        });
        bindDone();
      };
      renderPanelsUI(); return;
    }

    // COMICS: 76+ SPEECH BUBBLES, SPEED LINES & HINDI/ENGLISH SFX
    if (toolId === 'comics_bubbles') {
      if (st.activeTool === toolId) { IG.closeToolTray(); return; }
      st.activeTool = toolId; IG.toolTray.classList.add('open'); IG.renderActionStrip();
      let sub = 'all', q = '';
      const renderBub = () => {
        const list = buildComicAssetsList(comicBubFill, comicBubStroke).filter(it =>
          (sub === 'all' || it.cat === sub) && (!q || it.name.toLowerCase().includes(q))
        );
        const grid = document.getElementById('cbGrid');
        if (!grid) return;
        grid.innerHTML = list.map((it, i) => `
          <button class="asset-tile" data-cbi="${i}">
            <img src="data:image/svg+xml;utf8,${encodeURIComponent(it.svg)}" alt="${it.name}" />
            <span>${it.name}</span>
          </button>
        `).join('');
        grid.querySelectorAll('[data-cbi]').forEach(b => b.onclick = () => {
          const it = list[Number(b.dataset.cbi)];
          IG.addImageLayerFromSrc('data:image/svg+xml;utf8,' + encodeURIComponent(it.svg), it.name, 'sticker');
        });
      };
      IG.toolTray.innerHTML = head('76+ Comic Bubbles, Speed Lines & SFX') +
        `<div class="row">
          <input type="text" id="cbSrch" class="input" style="height:31px;" placeholder="Search bubble, BOOM, धमाका..." />
          <input type="color" id="cbFill" value="${comicBubFill}" title="Bubble Fill" style="width:32px;height:30px;border:none;background:none;" />
          <input type="color" id="cbStrk" value="${comicBubStroke}" title="Border Color" style="width:32px;height:30px;border:none;background:none;" />
        </div>
        <div class="sub-tabs" id="cbTabs">
          <button class="sub-tab active" data-cbt="all">All (76)</button>
          <button class="sub-tab" data-cbt="bubble">Bubbles (24)</button>
          <button class="sub-tab" data-cbt="speed">Speed Lines (16)</button>
          <button class="sub-tab" data-cbt="sfx">Hindi/Eng SFX (36)</button>
        </div>
        <div class="asset-grid" id="cbGrid"></div>`;
      document.getElementById('cbSrch').oninput = e => { q = e.target.value.trim().toLowerCase(); renderBub(); };
      document.getElementById('cbFill').oninput = e => { comicBubFill = e.target.value; renderBub(); };
      document.getElementById('cbStrk').oninput = e => { comicBubStroke = e.target.value; renderBub(); };
      IG.toolTray.querySelectorAll('#cbTabs .sub-tab').forEach(b => b.onclick = () => {
        sub = b.dataset.cbt;
        IG.toolTray.querySelectorAll('#cbTabs .sub-tab').forEach(x => x.classList.toggle('active', x === b));
        renderBub();
      });
      renderBub(); bindDone(); return;
    }

    // COMICS: STARTER TEMPLATES + FIGENTRA COMICS LINK
    if (toolId === 'comics_templates') {
      if (st.activeTool === toolId) { IG.closeToolTray(); return; }
      st.activeTool = toolId; IG.toolTray.classList.add('open'); IG.renderActionStrip();
      const cTpls = [
        { name: 'Manhwa Ep Cover', w: 1080, h: 1620, c1: '#0F172A', c2: '#B91C1C', title: 'EPISODE 01\nTHE AWAKENING', sub: 'ORIGINAL COMIC SERIES' },
        { name: 'Action Fight Page', w: 1080, h: 1620, c1: '#FEF08A', c2: '#F97316', title: 'धमाका!', grid: 3 },
        { name: 'Funny 4-Panel Strip', w: 1080, h: 1080, c1: '#FFFFFF', c2: '#F1F5F9', title: 'COMIC STRIP', grid: 4 },
        { name: 'Mystery Thriller', w: 1080, h: 1620, c1: '#020617', c2: '#1E293B', title: 'राज़ की रात...', grid: 2 }
      ];
      IG.toolTray.innerHTML = head('Comic Templates & Hub') +
        IG_HUB.hubBannerHtml('Read Original Comics on Figentra Hub', 'Open our comics & free editing hub') +
        `<div class="asset-grid">${cTpls.map((t, i) => `
          <button class="asset-tile" data-ctpl2="${i}">
            <div style="width:100%;height:38px;border-radius:6px;background:linear-gradient(135deg,${t.c1},${t.c2});display:grid;place-items:center;font-size:9px;font-weight:900;color:${t.c1==='#FFFFFF'?'#0F172A':'#FFF'};">${t.w}×${t.h}</div>
            <span>${t.name}</span>
          </button>
        `).join('')}</div>`;
      IG.toolTray.querySelectorAll('[data-ctpl2]').forEach(b => b.onclick = () => {
        const t = cTpls[Number(b.dataset.ctpl2)];
        st.width = t.w; st.height = t.h; st.bgType = 'gradient'; st.bgColor = t.c1; st.bgColor2 = t.c2; st.bgColor3 = ''; st.layers = [];
        IG.fitStage();
        if (t.grid !== undefined) {
          COMIC_PANEL_GRIDS[t.grid].panels.forEach(([fx, fy, fw, fh], i) => {
            const w = Math.round(st.width * fw), h = Math.round(st.height * fh);
            st.layers.push({ id: IG.uid(), type: 'shape', name: `Panel ${i + 1}`, shape: 'rect', x: Math.round(st.width * fx + w / 2), y: Math.round(st.height * fy + h / 2), w, h, rotation: 0, opacity: 1, skewX: 0, skewY: 0, fillMode: 'solid', useGradient: false, color: '#FFFFFF', strokeWidth: 10, strokeColor: '#000000', shadowBlur: 0, neon: false, blend: 'source-over', locked: false, hidden: false });
          });
        }
        IG.addTextLayer(t.title, { font: 'Bangers', fontSize: Math.round(st.width * 0.095), y: Math.round(st.height * 0.14), color: '#FACC15', strokeWidth: 8, strokeColor: '#000000' });
        if (t.sub) IG.addTextLayer(t.sub, { font: 'Montserrat', fontSize: Math.round(st.width * 0.042), y: Math.round(st.height * 0.90), bgEnabled: true, bgColor: '#DC2626' });
        IG.pushHistory(); IG.requestRender(); IG.showToast(t.name + ' loaded!');
      });
      bindDone(); return;
    }

    // FACE & BODY RETOUCH + AUTO-MAKEUP STUDIO
    if (toolId === 'retouch_studio') {
      const sel = IG.getSelected();
      if (!sel || (sel.type !== 'image' && sel.type !== 'sticker')) {
        IG.showToast('Select a Photo first for Face/Body Retouch!');
        return;
      }
      if (st.activeTool === toolId) { IG.closeToolTray(); return; }
      st.activeTool = toolId; IG.toolTray.classList.add('open'); IG.renderActionStrip();
      if (!sel._origRetouchSrc) sel._origRetouchSrc = sel.src;
      const rt = sel._retouch || { smooth: 0, glow: 0, tone: 0, blush: 0, sharp: 0 };
      sel._retouch = rt;

      async function applyRetouchNow() {
        const baseImg = await IG.loadImage(sel._origRetouchSrc).catch(() => null);
        if (!baseImg) return;
        const c = document.createElement('canvas');
        const sc = Math.min(1, 1000 / Math.max(baseImg.width, baseImg.height));
        c.width = Math.round(baseImg.width * sc);
        c.height = Math.round(baseImg.height * sc);
        const g = c.getContext('2d');
        const bri = 100 + Math.round(rt.tone * 0.25) + Math.round(rt.glow * 0.12);
        const con = 100 + Math.round(rt.sharp * 0.28) - Math.round(rt.smooth * 0.08);
        const sat = 100 + Math.round(rt.blush * 0.35);
        g.filter = `brightness(${bri}%) contrast(${con}%) saturate(${sat}%)`;
        g.drawImage(baseImg, 0, 0, c.width, c.height);
        g.filter = 'none';
        if (rt.smooth > 0) {
          g.save();
          g.globalAlpha = (rt.smooth / 100) * 0.42;
          g.filter = `blur(${(2 + rt.smooth * 0.08).toFixed(1)}px)`;
          g.drawImage(c, 0, 0);
          g.restore();
        }
        if (rt.glow > 0) {
          g.save();
          g.globalAlpha = (rt.glow / 100) * 0.25;
          g.globalCompositeOperation = 'screen';
          g.fillStyle = '#FFE4D6';
          g.fillRect(0, 0, c.width, c.height);
          g.restore();
        }
        if (rt.blush > 0) {
          g.save();
          g.globalAlpha = (rt.blush / 100) * 0.16;
          g.globalCompositeOperation = 'soft-light';
          g.fillStyle = '#FB7185';
          g.fillRect(0, 0, c.width, c.height);
          g.restore();
        }
        const url = c.toDataURL('image/png');
        sel.src = url;
        sel.imgEl = await IG.loadImage(url);
        IG.requestRender();
      }

      IG.toolTray.innerHTML = head('💄 Face & Body Retouch + Auto-Makeup') + `
        <div class="row">
          <button class="btn primary full" id="rtAutoBtn">✨ 1-Tap Auto-Makeup</button>
          <button class="btn sm" id="rtResetBtn">↺ Reset</button>
        </div>
        ${[['smooth','Skin Clean & Smooth',0,100],['tone','Skin Tone / Brighten',-40,60],['glow','Beauty Glow',0,100],['blush','Blush & Lip Vibrance',0,100],['sharp','Hair & Eye Clarity',0,100]].map(([k, lb, mn, mx]) => `
          <div class="slider-row"><div class="slider-head"><span>${lb}</span><span id="rtV_${k}">${rt[k]}</span></div>
          <input type="range" data-rtk="${k}" min="${mn}" max="${mx}" value="${rt[k]}" /></div>
        `).join('')}
      `;
      let rtDeb = null;
      IG.toolTray.querySelectorAll('[data-rtk]').forEach(sl => sl.oninput = () => {
        rt[sl.dataset.rtk] = Number(sl.value);
        document.getElementById('rtV_' + sl.dataset.rtk).textContent = sl.value;
        clearTimeout(rtDeb); rtDeb = setTimeout(applyRetouchNow, 120);
      });
      document.getElementById('rtAutoBtn').onclick = () => {
        Object.assign(rt, { smooth: 42, tone: 16, glow: 34, blush: 28, sharp: 30 });
        st.activeTool = null; IG.openToolTray('retouch_studio'); applyRetouchNow(); IG.showToast('Auto-Makeup applied!');
      };
      document.getElementById('rtResetBtn').onclick = () => {
        Object.assign(rt, { smooth: 0, tone: 0, glow: 0, blush: 0, sharp: 0 });
        st.activeTool = null; IG.openToolTray('retouch_studio'); applyRetouchNow(); IG.showToast('Retouch reset');
      };
      bindDone(); return;
    }

    // CREATE YOUR STICKER TOOL
    if (toolId === 'sticker_maker') {
      if (st.activeTool === toolId) { IG.closeToolTray(); return; }
      st.activeTool = toolId; IG.toolTray.classList.add('open'); IG.renderActionStrip();
      const sel = IG.getSelected();
      let stSrc = (sel && (sel.type === 'image' || sel.type === 'sticker')) ? sel.src : null;
      let bW = 14, bCol = '#FFFFFF', shB = 14;

      async function buildStickerCanvas() {
        if (!stSrc) return null;
        const img = await IG.loadImage(stSrc).catch(() => null);
        if (!img) return null;
        const sc = Math.min(1, 700 / Math.max(img.width, img.height));
        const iw = Math.round(img.width * sc), ih = Math.round(img.height * sc);
        const pad = bW + shB + 14;
        const c = document.createElement('canvas');
        c.width = iw + pad * 2; c.height = ih + pad * 2;
        const g = c.getContext('2d');
        if (bW > 0) {
          const sil = document.createElement('canvas');
          sil.width = iw; sil.height = ih;
          const sg = sil.getContext('2d');
          sg.drawImage(img, 0, 0, iw, ih);
          sg.globalCompositeOperation = 'source-in';
          sg.fillStyle = bCol;
          sg.fillRect(0, 0, iw, ih);
          if (shB > 0) { g.shadowColor = 'rgba(0,0,0,0.6)'; g.shadowBlur = shB; g.shadowOffsetY = 5; }
          for (let a = 0; a < 16; a++) {
            const ang = (a / 16) * Math.PI * 2;
            g.drawImage(sil, pad + Math.cos(ang) * bW, pad + Math.sin(ang) * bW);
          }
          g.shadowBlur = 0;
        }
        g.drawImage(img, pad, pad, iw, ih);
        return c;
      }

      IG.toolTray.innerHTML = head('✨ Create Your Own Sticker') + `
        <div class="row">
          <button class="btn blue full" id="smPickBtn">${stSrc ? '✓ Change Photo' : '📷 Pick Photo / Cutout'}</button>
          <input type="color" id="smCol" value="${bCol}" style="width:36px;height:32px;border:none;background:none;" />
        </div>
        <div class="row">
          <div style="flex:1;"><div class="slider-head"><span>Outline</span><span id="smBWv">${bW}px</span></div>
            <input type="range" id="smBW" min="0" max="36" value="${bW}" /></div>
          <div style="flex:1;"><div class="slider-head"><span>Shadow</span><span id="smSHv">${shB}px</span></div>
            <input type="range" id="smSH" min="0" max="32" value="${shB}" /></div>
        </div>
        <div class="row" style="margin-bottom:0;">
          <button class="btn primary full" id="smAddBtn">+ Add Sticker</button>
          <button class="btn teal full" id="smSaveBtn">⬇️ Save PNG</button>
        </div>
      `;
      const smIn = document.createElement('input'); smIn.type = 'file'; smIn.accept = 'image/*';
      smIn.onchange = e => {
        const f = e.target.files?.[0]; if (!f) return;
        const r = new FileReader(); r.onload = () => { stSrc = r.result; document.getElementById('smPickBtn').textContent = '✓ Photo Ready'; }; r.readAsDataURL(f);
      };
      document.getElementById('smPickBtn').onclick = () => smIn.click();
      document.getElementById('smCol').oninput = e => { bCol = e.target.value; };
      document.getElementById('smBW').oninput = e => { bW = Number(e.target.value); document.getElementById('smBWv').textContent = bW + 'px'; };
      document.getElementById('smSH').oninput = e => { shB = Number(e.target.value); document.getElementById('smSHv').textContent = shB + 'px'; };
      document.getElementById('smAddBtn').onclick = async () => {
        const c = await buildStickerCanvas(); if (!c) { IG.showToast('Pick a photo first!'); return; }
        await IG.addImageLayerFromSrc(c.toDataURL('image/png'), 'Custom Sticker', 'sticker');
      };
      document.getElementById('smSaveBtn').onclick = async () => {
        const c = await buildStickerCanvas(); if (!c) { IG.showToast('Pick a photo first!'); return; }
        c.toBlob(b => b && IG.downloadBlob(b, `Sticker_${Date.now()}.png`), 'image/png');
      };
      bindDone(); return;
    }

    // BRAND KIT / QUICK WATERMARK
    if (toolId === 'brand_kit') {
      if (st.activeTool === toolId) { IG.closeToolTray(); return; }
      st.activeTool = toolId; IG.toolTray.classList.add('open'); IG.renderActionStrip();
      const bk = loadStore('ig_brand_kit_v1', { name: '@MyChannel', sub: 'Subscribe & Follow', color: '#FACC15' });
      IG.toolTray.innerHTML = head('🏷️ Saved Brand Kit / 1-Tap Watermark') + `
        <div class="row">
          <input id="bkName" class="input" placeholder="Brand / Channel Name" value="${bk.name}" />
          <input type="color" id="bkCol" value="${bk.color}" style="width:36px;height:32px;border:none;background:none;" />
        </div>
        <input id="bkSub" class="input" style="margin-bottom:8px;" placeholder="Tagline / Phone / Website" value="${bk.sub}" />
        <div class="row" style="margin-bottom:0;">
          <button class="btn full" id="bkSave">💾 Save Kit</button>
          <button class="btn primary full" id="bkStamp">⚡ Stamp on Canvas</button>
        </div>
      `;
      const saveKit = () => {
        const data = { name: document.getElementById('bkName').value.trim() || '@MyBrand', sub: document.getElementById('bkSub').value.trim(), color: document.getElementById('bkCol').value };
        saveStore('ig_brand_kit_v1', data); return data;
      };
      document.getElementById('bkSave').onclick = () => { saveKit(); IG.showToast('Brand Kit saved!'); };
      document.getElementById('bkStamp').onclick = () => {
        const d = saveKit();
        IG.addTextLayer(d.sub ? `${d.name}\n${d.sub}` : d.name, {
          font: 'Montserrat', fontSize: Math.round(st.width * 0.036), color: d.color,
          bgEnabled: true, bgColor: 'rgba(15,23,42,0.85)', bgRadius: 16,
          x: Math.round(st.width * 0.78), y: Math.round(st.height * 0.91), opacity: 0.9
        });
        IG.showToast('Brand Watermark stamped!');
      };
      bindDone(); return;
    }

    // Fallback to original built-in tools
    return _origOpenToolTray(toolId);
  };

  // Refresh UI immediately
  IG.renderActionStrip();
  IG.fitStage();

  /* ==================== 10. CORE UPGRADE v2.5: 42+ PRO SHAPES, 26+ ARROWS, SHAPE/ARROW CROP, IMAGE CONVERT & CANVA-STYLE SMART FRAME REPLACE ==================== */
  (() => {
    const stCss = document.createElement('style');
    stCss.textContent = `
      .ps-grid { display:grid; grid-template-columns:repeat(5,1fr); gap:6px; max-height:148px; overflow-y:auto; padding:2px 0; margin-bottom:7px; }
      .ps-tile { background:#1E293B; border:1px solid #334155; border-radius:9px; padding:5px 3px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:3px; cursor:pointer; color:#E2E8F0; }
      .ps-tile.active { border-color:#F97316; background:#2A2233; color:#FACC15; }
      .ps-tile canvas { width:34px; height:28px; display:block; }
      .ps-tile span { font-size:8.5px; font-weight:700; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:100%; }
      .sf-modal { position:fixed; inset:0; background:#0B1120; display:none; flex-direction:column; z-index:90; }
      .sf-modal.open { display:flex; }
      .sf-stage { flex:1; position:relative; display:flex; align-items:center; justify-content:center; overflow:hidden; touch-action:none; padding:12px; }
      #sfCanvas { max-width:94vw; max-height:52dvh; border-radius:8px; touch-action:none; display:block; box-shadow:0 12px 36px rgba(0,0,0,0.7); }
      .sf-hint { position:absolute; top:8px; left:50%; transform:translateX(-50%); background:rgba(15,23,42,0.92); border:1px solid #38BDF8; color:#BAE6FD; padding:4px 11px; border-radius:999px; font-size:10.5px; font-weight:800; pointer-events:none; white-space:nowrap; }
      .sf-dock { background:#111827; border-top:1px solid #2D3B52; padding:9px 11px; max-height:42dvh; overflow-y:auto; }
    `;
    document.head.appendChild(stCss);

    const PRO_SHAPES = [
      ['rounded','Rounded'], ['rect','Square'], ['circle','Circle'], ['pill','Pill'],
      ['triangle','Triangle'], ['tri_down','Tri Down'], ['tri_right','Play Tri'], ['diamond','Diamond'],
      ['pentagon','Pentagon'], ['hexagon','Hexagon'], ['octagon','Octagon'], ['star','5-Star'],
      ['star6','6-Star'], ['star8','8-Star'], ['starburst','Offer Burst'], ['seal','Badge Seal'],
      ['heart','Heart'], ['arch','Royal Arch'], ['arch_pointed','Mughal Arch'], ['ribbon','Ribbon'],
      ['ribbon_notch','Flag Tag'], ['tag','Price Tag'], ['shield','Shield'], ['crest','Royal Crest'],
      ['bubble','Bubble L'], ['bubble_r','Bubble R'], ['cloud','Cloud'], ['wave','Wave Bot'],
      ['wave_top','Wave Top'], ['parallelogram','Slant Bar'], ['trapezoid','Trapezoid'], ['chevron_box','Chevron'],
      ['half_circle','Dome Half'], ['crescent','Crescent'], ['cross','Plus/Cross'], ['drop','Water Drop'],
      ['leaf','Leaf'], ['ticket','Ticket'], ['blob1','Blob Art 1'], ['blob2','Blob Art 2'],
      ['frame_cut','Tech Cut'], ['polaroid_card','Polaroid']
    ];

    const PRO_ARROWS = [
      ['classic','Classic'], ['bold','Bold Block'], ['thin','Thin Slim'], ['double','Double ↔'],
      ['chevron','Chevron'], ['double_chevron','Double >>'], ['triple_chevron','Triple >>>'], ['curved','Curve Up'],
      ['curved_down','Curve Down'], ['swirl_loop','Swirl Loop'], ['u_turn','U-Turn'], ['hook_left','Hook Up 90°'],
      ['hook_down','Hook Dn 90°'], ['s_curve','S-Wave'], ['zigzag','Zig-Zag'], ['growth_up','Growth Up'],
      ['split_fork','Split Fork'], ['pointer','Sharp Dart'], ['notched','Notched'], ['ribbon_arrow','3D Ribbon'],
      ['dashed_arrow','Dashed'], ['dotted_arrow','Dotted'], ['circular','Cycle Loop'], ['target_arrow','Pin Pointer'],
      ['callout_arrow','Signpost'], ['hand_sketch','Hand Sketch']
    ];

    function renderMiniPreview(canvasEl, kind, id, col = '#F8FAFC') {
      const g = canvasEl.getContext('2d');
      const W = canvasEl.width, H = canvasEl.height;
      g.clearRect(0, 0, W, H);
      g.save();
      g.translate(W / 2, H / 2);
      const pw = W * 0.78, ph = H * 0.74;
      if (kind === 'arrow' && IG.applyArrowPath) IG.applyArrowPath(g, id, pw, ph);
      else if (IG.applyShapePath) IG.applyShapePath(g, id, pw, ph, 18);
      g.fillStyle = col;
      g.fill();
      g.restore();
    }

    // Helper: Rasterize any Shape or Arrow (with color, gradient, photo fill, crop, border, shadow) into a PNG Image Layer (PixelLab Convert to Image!)
    async function convertVectorLayerToImage(l) {
      if (!l || (l.type !== 'shape' && l.type !== 'arrow') || !IG.drawShapeOrArrowLayer) return;
      const pad = Math.ceil((l.strokeWidth || 0) + (l.shadowBlur || 0) * 1.5 + 12);
      const cw = Math.max(40, Math.round(l.w + pad * 2));
      const ch = Math.max(40, Math.round(l.h + pad * 2));
      const c = document.createElement('canvas');
      c.width = cw; c.height = ch;
      const g = c.getContext('2d');
      g.translate(cw / 2, ch / 2);
      IG.drawShapeOrArrowLayer(g, l);
      const dataUrl = c.toDataURL('image/png');
      const imgEl = await IG.loadImage(dataUrl).catch(() => null);
      if (!imgEl) return;
      const idx = IG.state.layers.findIndex(x => x.id === l.id);
      const imgLayer = {
        id: IG.uid(), type: 'image', name: (l.name || 'Shape') + ' (PNG)',
        src: dataUrl, imgEl, x: l.x, y: l.y, w: cw, h: ch,
        rotation: l.rotation || 0, opacity: l.opacity ?? 1,
        skewX: l.skewX || 0, skewY: l.skewY || 0, flipX: false, flipY: false,
        mask: 'none', borderWidth: 0, borderColor: '#FFFFFF',
        featherBottom: 0, shadowBlur: 0, shadowColor: 'rgba(0,0,0,0.6)',
        blend: l.blend || 'source-over', fx: IG.defaultFx(), locked: false, hidden: false
      };
      if (idx > -1) IG.state.layers.splice(idx, 1, imgLayer);
      else IG.state.layers.push(imgLayer);
      IG.selectLayer(imgLayer.id);
      IG.pushHistory();
      IG.requestRender();
      IG.showToast('Converted to Image! Now you can Erase, Filter or Crop it');
    }

    // Hidden input for filling a photo inside a Shape/Arrow
    const shapePhotoIn = document.createElement('input');
    shapePhotoIn.type = 'file';
    shapePhotoIn.accept = 'image/*';
    shapePhotoIn.className = 'hidden-input';
    document.body.appendChild(shapePhotoIn);
    shapePhotoIn.onchange = e => {
      const f = e.target.files?.[0];
      const sel = IG.getSelected();
      if (!f || !sel || (sel.type !== 'shape' && sel.type !== 'arrow')) return;
      const r = new FileReader();
      r.onload = () => {
        sel.fillMode = 'image';
        sel.useGradient = false;
        sel.textureSrc = r.result;
        sel.innerZoom = 1; sel.innerX = 0; sel.innerY = 0; sel.innerRot = 0;
        if (IG.getCachedTexture) IG.getCachedTexture(r.result);
        IG.pushHistory();
        IG.requestRender();
        IG.state.activeTool = null;
        IG.openToolTray(sel.type === 'arrow' ? 'arrows_panel' : 'shapes_panel');
        IG.showToast('Photo filled inside ' + sel.type + '! Adjust Zoom/Move below');
      };
      r.readAsDataURL(f);
      e.target.value = '';
    };

    /* ==================== CANVA-STYLE SMART FRAME REPLACE & INSIDE-FRAME ADJUST STUDIO ==================== */
    const smartReplaceIn = document.createElement('input');
    smartReplaceIn.type = 'file';
    smartReplaceIn.accept = 'image/*';
    smartReplaceIn.className = 'hidden-input';
    document.body.appendChild(smartReplaceIn);

    smartReplaceIn.onchange = e => {
      const f = e.target.files?.[0];
      const sel = IG.getSelected();
      if (!f || !sel || (sel.type !== 'image' && sel.type !== 'sticker')) return;
      const r = new FileReader();
      r.onload = async () => {
        const dataUrl = r.result;
        const imgEl = await IG.loadImage(dataUrl).catch(() => null);
        if (!imgEl) { IG.showToast('Could not load image'); return; }
        // Keep EXACT same frame x, y, w, h, mask, rotation, borderWidth, borderColor!
        sel.src = dataUrl;
        sel.imgEl = imgEl;
        sel.frameFit = 'cover';
        sel.frameZoom = 1;
        sel.frameX = 0;
        sel.frameY = 0;
        sel.frameRot = 0;
        sel.frameFlipX = false;
        sel.frameFlipY = false;
        sel.name = f.name.replace(/\.[^.]+$/, '').slice(0, 18) || 'Photo';
        IG.pushHistory();
        IG.requestRender();
        IG.showToast('Replaced inside exact frame! Drag/Zoom to adjust');
        openSmartFrameAdjustModal(sel);
      };
      r.readAsDataURL(f);
      e.target.value = '';
    };

    // Build Interactive Canva-Style Inside-Frame Adjust Modal
    const sfModal = document.createElement('div');
    sfModal.className = 'sf-modal';
    sfModal.id = 'smartFrameModal';
    sfModal.innerHTML = `
      <header class="topbar">
        <div class="tb-group">
          <button class="icon-btn" id="sfClose">✕</button>
          <strong style="font-size:13.5px;">✂️ Adjust Photo &amp; Frame</strong>
        </div>
        <div class="tb-group">
          <button class="btn blue sm" id="sfReplBtn">🔄 Replace</button>
          <button class="btn teal sm" id="sfDone">Done ✓</button>
        </div>
      </header>
      <div class="sf-stage" id="sfStage">
        <div class="sf-hint">👆 1-Finger Drag Photo • 🤏 2-Finger Pinch Zoom</div>
        <canvas id="sfCanvas" class="checkerboard"></canvas>
      </div>
      <div class="sf-dock">
        <div class="sub-tabs" id="sfTabs">
          <button class="sub-tab active" data-sft="photo">📷 Inside Photo (Crop/Zoom)</button>
          <button class="sub-tab" data-sft="frame">⬡ Frame Size &amp; Shape</button>
        </div>
        <div id="sfPanePhoto">
          <div class="row">
            <div style="flex:1;"><div class="slider-head"><span>Photo Zoom</span><span id="sfZmV">100%</span></div>
              <input type="range" id="sfZmSl" min="60" max="400" value="100" /></div>
            <div style="flex:1;"><div class="slider-head"><span>Photo Rotate</span><span id="sfRtV">0°</span></div>
              <input type="range" id="sfRtSl" min="-180" max="180" value="0" /></div>
          </div>
          <div class="row" style="margin-bottom:0;">
            <button class="btn sm full" id="sfFlH">⇄ Flip Photo H</button>
            <button class="btn sm full" id="sfFlV">⇅ Flip Photo V</button>
            <button class="btn sm full" id="sfResetPhoto">↺ Center Fit</button>
          </div>
        </div>
        <div id="sfPaneFrame" style="display:none;">
          <div class="row">
            <div style="flex:1;"><div class="slider-head"><span>Frame Width</span><span id="sfFWV">0px</span></div>
              <input type="range" id="sfFWSl" min="80" max="1800" value="400" /></div>
            <div style="flex:1;"><div class="slider-head"><span>Frame Height</span><span id="sfFHV">0px</span></div>
              <input type="range" id="sfFHSl" min="80" max="1800" value="400" /></div>
          </div>
          <div class="row">
            <div style="flex:1;"><div class="slider-head"><span>Roundness</span><span id="sfCRV">16%</span></div>
              <input type="range" id="sfCRSl" min="0" max="50" value="16" /></div>
            <div style="flex:1;"><div class="slider-head"><span>Border</span><span id="sfBWV">0px</span></div>
              <input type="range" id="sfBWSl" min="0" max="28" value="0" /></div>
            <input type="color" id="sfBCol" value="#FFFFFF" style="width:34px;height:28px;border:none;background:none;" />
          </div>
          <div style="font-size:10.5px;color:#94A3B8;font-weight:700;margin-bottom:4px;">Change Frame Shape (42 Shapes)</div>
          <div class="ps-grid" id="sfShapeGrid" style="max-height:110px;"></div>
        </div>
      </div>
    `;
    document.body.appendChild(sfModal);

    const sfCanvas = document.getElementById('sfCanvas');
    const sfCtx = sfCanvas.getContext('2d');
    let sfLayer = null;
    let sfScale = 1, sfFrameW = 300, sfFrameH = 300;
    const sfPtrs = new Map();
    let sfDragStart = null, sfPinch = null;

    function drawSfPreview() {
      if (!sfLayer || !sfLayer.imgEl) return;
      const maxBox = 440;
      sfScale = Math.min(maxBox / Math.max(1, sfLayer.w), maxBox / Math.max(1, sfLayer.h));
      sfFrameW = Math.max(80, Math.round(sfLayer.w * sfScale));
      sfFrameH = Math.max(80, Math.round(sfLayer.h * sfScale));
      const pad = 64;
      sfCanvas.width = sfFrameW + pad * 2;
      sfCanvas.height = sfFrameH + pad * 2;
      const g = sfCtx, cx = sfCanvas.width / 2, cy = sfCanvas.height / 2;
      g.clearRect(0, 0, sfCanvas.width, sfCanvas.height);

      const img = sfLayer.imgEl;
      const iw = img.naturalWidth || img.width || sfFrameW;
      const ih = img.naturalHeight || img.height || sfFrameH;
      const baseSc = Math.max(sfFrameW / Math.max(1, iw), sfFrameH / Math.max(1, ih));
      const sc = baseSc * Math.max(0.4, sfLayer.frameZoom || 1);
      const dw = iw * sc, dh = ih * sc;
      const ox = ((sfLayer.frameX || 0) / 100) * sfFrameW;
      const oy = ((sfLayer.frameY || 0) / 100) * sfFrameH;
      const rot = ((sfLayer.frameRot || 0) * Math.PI) / 180;
      const cRad = typeof sfLayer.cornerRadius === 'number' ? sfLayer.cornerRadius : 16;
      const maskType = (sfLayer.mask && sfLayer.mask !== 'none') ? sfLayer.mask : 'rect';

      // 1. Faint full image outside the frame (Canva-style crop context)
      g.save();
      g.translate(cx + ox, cy + oy);
      g.rotate(rot);
      g.scale(sfLayer.frameFlipX ? -1 : 1, sfLayer.frameFlipY ? -1 : 1);
      g.globalAlpha = 0.28;
      g.drawImage(img, -dw / 2, -dh / 2, dw, dh);
      g.restore();

      // 2. Crisp image clipped strictly inside the exact frame shape
      g.save();
      g.translate(cx, cy);
      IG.applyShapePath(g, maskType, sfFrameW, sfFrameH, cRad);
      g.clip();
      g.translate(ox, oy);
      g.rotate(rot);
      g.scale(sfLayer.frameFlipX ? -1 : 1, sfLayer.frameFlipY ? -1 : 1);
      g.drawImage(img, -dw / 2, -dh / 2, dw, dh);
      g.restore();

      // 3. Highlight Frame Outline
      g.save();
      g.translate(cx, cy);
      IG.applyShapePath(g, maskType, sfFrameW, sfFrameH, cRad);
      g.strokeStyle = '#38BDF8';
      g.lineWidth = 3;
      g.stroke();
      g.restore();
    }

    function openSmartFrameAdjustModal(layer) {
      if (!layer || !layer.imgEl) { IG.showToast('Select an image first'); return; }
      sfLayer = layer;
      if (layer.frameFit !== 'cover') {
        layer.frameFit = 'cover';
        layer.frameZoom = layer.frameZoom || 1;
        layer.frameX = layer.frameX || 0;
        layer.frameY = layer.frameY || 0;
        layer.frameRot = layer.frameRot || 0;
      }
      if (typeof layer.cornerRadius !== 'number') layer.cornerRadius = 16;

      document.getElementById('sfZmSl').value = Math.round((layer.frameZoom || 1) * 100);
      document.getElementById('sfZmV').textContent = Math.round((layer.frameZoom || 1) * 100) + '%';
      document.getElementById('sfRtSl').value = Math.round(layer.frameRot || 0);
      document.getElementById('sfRtV').textContent = Math.round(layer.frameRot || 0) + '°';

      const maxDim = Math.max(IG.state.width, IG.state.height, layer.w, layer.h, 1200);
      document.getElementById('sfFWSl').max = maxDim;
      document.getElementById('sfFHSl').max = maxDim;
      document.getElementById('sfFWSl').value = Math.round(layer.w);
      document.getElementById('sfFWV').textContent = Math.round(layer.w) + 'px';
      document.getElementById('sfFHSl').value = Math.round(layer.h);
      document.getElementById('sfFHV').textContent = Math.round(layer.h) + 'px';
      document.getElementById('sfCRSl').value = Math.round(layer.cornerRadius);
      document.getElementById('sfCRV').textContent = Math.round(layer.cornerRadius) + '%';
      document.getElementById('sfBWSl').value = Math.round(layer.borderWidth || 0);
      document.getElementById('sfBWV').textContent = Math.round(layer.borderWidth || 0) + 'px';
      document.getElementById('sfBCol').value = layer.borderColor || '#FFFFFF';

      const grid = document.getElementById('sfShapeGrid');
      const curMask = layer.mask || 'none';
      grid.innerHTML = `<button class="ps-tile ${curMask === 'none' ? 'active' : ''}" data-sfm="none"><canvas width="44" height="34"></canvas><span>Rect</span></button>` +
        PRO_SHAPES.map(([id, lb]) => `<button class="ps-tile ${curMask === id ? 'active' : ''}" data-sfm="${id}"><canvas width="44" height="34"></canvas><span>${lb}</span></button>`).join('');
      grid.querySelectorAll('.ps-tile').forEach(tile => {
        const mid = tile.dataset.sfm;
        renderMiniPreview(tile.querySelector('canvas'), 'shape', mid === 'none' ? 'rect' : mid, mid === curMask ? '#FACC15' : '#CBD5E1');
        tile.onclick = () => {
          sfLayer.mask = mid;
          grid.querySelectorAll('.ps-tile').forEach(t => t.classList.toggle('active', t === tile));
          drawSfPreview(); IG.requestRender();
        };
      });

      sfModal.classList.add('open');
      drawSfPreview();
    }

    sfCanvas.addEventListener('pointerdown', e => {
      if (!sfLayer) return;
      sfCanvas.setPointerCapture(e.pointerId);
      sfPtrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (sfPtrs.size === 1) {
        sfDragStart = { sx: e.clientX, sy: e.clientY, ox: sfLayer.frameX || 0, oy: sfLayer.frameY || 0 };
      } else if (sfPtrs.size === 2) {
        sfDragStart = null;
        const [p1, p2] = Array.from(sfPtrs.values());
        sfPinch = { dist: Math.max(12, Math.hypot(p2.x - p1.x, p2.y - p1.y)), z0: sfLayer.frameZoom || 1 };
      }
    });
    sfCanvas.addEventListener('pointermove', e => {
      if (!sfLayer || !sfPtrs.has(e.pointerId)) return;
      sfPtrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
      const rect = sfCanvas.getBoundingClientRect();
      const dispScaleX = sfCanvas.width / Math.max(1, rect.width);
      const dispScaleY = sfCanvas.height / Math.max(1, rect.height);
      if (sfPtrs.size === 2 && sfPinch) {
        const [p1, p2] = Array.from(sfPtrs.values());
        const d = Math.hypot(p2.x - p1.x, p2.y - p1.y);
        sfLayer.frameZoom = Number(Math.max(0.6, Math.min(4, sfPinch.z0 * (d / sfPinch.dist))).toFixed(2));
        document.getElementById('sfZmSl').value = Math.round(sfLayer.frameZoom * 100);
        document.getElementById('sfZmV').textContent = Math.round(sfLayer.frameZoom * 100) + '%';
        drawSfPreview(); IG.requestRender();
      } else if (sfPtrs.size === 1 && sfDragStart) {
        const dx = (e.clientX - sfDragStart.sx) * dispScaleX;
        const dy = (e.clientY - sfDragStart.sy) * dispScaleY;
        sfLayer.frameX = Math.max(-120, Math.min(120, Math.round(sfDragStart.ox + (dx / Math.max(40, sfFrameW)) * 100)));
        sfLayer.frameY = Math.max(-120, Math.min(120, Math.round(sfDragStart.oy + (dy / Math.max(40, sfFrameH)) * 100)));
        drawSfPreview(); IG.requestRender();
      }
    });
    const endSfPtr = e => { sfPtrs.delete(e.pointerId); if (sfPtrs.size < 2) sfPinch = null; if (!sfPtrs.size) sfDragStart = null; };
    sfCanvas.addEventListener('pointerup', endSfPtr);
    sfCanvas.addEventListener('pointercancel', endSfPtr);

    document.querySelectorAll('#sfTabs .sub-tab').forEach(b => b.onclick = () => {
      document.querySelectorAll('#sfTabs .sub-tab').forEach(x => x.classList.toggle('active', x === b));
      document.getElementById('sfPanePhoto').style.display = b.dataset.sft === 'photo' ? 'block' : 'none';
      document.getElementById('sfPaneFrame').style.display = b.dataset.sft === 'frame' ? 'block' : 'none';
    });
    document.getElementById('sfZmSl').oninput = e => { if (!sfLayer) return; sfLayer.frameZoom = Number(e.target.value) / 100; document.getElementById('sfZmV').textContent = e.target.value + '%'; drawSfPreview(); IG.requestRender(); };
    document.getElementById('sfRtSl').oninput = e => { if (!sfLayer) return; sfLayer.frameRot = Number(e.target.value); document.getElementById('sfRtV').textContent = e.target.value + '°'; drawSfPreview(); IG.requestRender(); };
    document.getElementById('sfFlH').onclick = () => { if (!sfLayer) return; sfLayer.frameFlipX = !sfLayer.frameFlipX; drawSfPreview(); IG.requestRender(); };
    document.getElementById('sfFlV').onclick = () => { if (!sfLayer) return; sfLayer.frameFlipY = !sfLayer.frameFlipY; drawSfPreview(); IG.requestRender(); };
    document.getElementById('sfResetPhoto').onclick = () => {
      if (!sfLayer) return;
      sfLayer.frameZoom = 1; sfLayer.frameX = 0; sfLayer.frameY = 0; sfLayer.frameRot = 0; sfLayer.frameFlipX = false; sfLayer.frameFlipY = false;
      document.getElementById('sfZmSl').value = 100; document.getElementById('sfZmV').textContent = '100%';
      document.getElementById('sfRtSl').value = 0; document.getElementById('sfRtV').textContent = '0°';
      drawSfPreview(); IG.requestRender();
    };
    document.getElementById('sfFWSl').oninput = e => { if (!sfLayer) return; sfLayer.w = Number(e.target.value); document.getElementById('sfFWV').textContent = sfLayer.w + 'px'; drawSfPreview(); IG.requestRender(); };
    document.getElementById('sfFHSl').oninput = e => { if (!sfLayer) return; sfLayer.h = Number(e.target.value); document.getElementById('sfFHV').textContent = sfLayer.h + 'px'; drawSfPreview(); IG.requestRender(); };
    document.getElementById('sfCRSl').oninput = e => { if (!sfLayer) return; sfLayer.cornerRadius = Number(e.target.value); if (!sfLayer.mask || sfLayer.mask === 'none' || sfLayer.mask === 'rect') sfLayer.mask = 'rounded'; document.getElementById('sfCRV').textContent = sfLayer.cornerRadius + '%'; drawSfPreview(); IG.requestRender(); };
    document.getElementById('sfBWSl').oninput = e => { if (!sfLayer) return; sfLayer.borderWidth = Number(e.target.value); document.getElementById('sfBWV').textContent = sfLayer.borderWidth + 'px'; drawSfPreview(); IG.requestRender(); };
    document.getElementById('sfBCol').oninput = e => { if (!sfLayer) return; sfLayer.borderColor = e.target.value; drawSfPreview(); IG.requestRender(); };
    document.getElementById('sfReplBtn').onclick = () => { sfModal.classList.remove('open'); smartReplaceIn.click(); };
    document.getElementById('sfClose').onclick = () => { sfModal.classList.remove('open'); IG.requestRender(); };
    document.getElementById('sfDone').onclick = () => { sfModal.classList.remove('open'); IG.pushHistory(); IG.requestRender(); IG.showToast('Frame & Photo updated!'); };

    IG_HUB.replaceSelectedPhoto = () => smartReplaceIn.click();
    IG_HUB.openSmartFrameAdjustModal = openSmartFrameAdjustModal;

    // Add Always-Available "🔄 Replace" & "✂️ Frame Fit" buttons to Floating Quick Pill!
    const qpEdit = document.getElementById('qpEdit');
    let qpRep = document.getElementById('qpSmartReplace');
    if (!qpRep && qpEdit) {
      qpRep = document.createElement('button');
      qpRep.className = 'qp-btn teal';
      qpRep.id = 'qpSmartReplace';
      qpRep.textContent = '🔄 Replace';
      qpRep.style.display = 'none';
      qpRep.onclick = () => smartReplaceIn.click();
      qpEdit.insertAdjacentElement('afterend', qpRep);
    }
    let qpFit = document.getElementById('qpFrameFit');
    if (!qpFit && qpRep) {
      qpFit = document.createElement('button');
      qpFit.className = 'qp-btn';
      qpFit.id = 'qpFrameFit';
      qpFit.textContent = '✂️ Frame Fit';
      qpFit.style.display = 'none';
      qpFit.onclick = () => { const s = IG.getSelected(); if (s && (s.type === 'image' || s.type === 'sticker')) openSmartFrameAdjustModal(s); };
      qpRep.insertAdjacentElement('afterend', qpFit);
    }

    const _v20UpdateQuickPill = IG.updateQuickPill;
    IG.updateQuickPill = function () {
      _v20UpdateQuickPill();
      const sel = IG.getSelected();
      const showImgBtns = !!(sel && !IG.state.drawMode && !IG.state.cleanPreview && (sel.type === 'image' || sel.type === 'sticker'));
      if (qpRep) qpRep.style.display = showImgBtns ? 'inline-flex' : 'none';
      if (qpFit) qpFit.style.display = showImgBtns ? 'inline-flex' : 'none';
    };

    /* ==================== PRO SHAPES & PRO ARROWS UNIFIED STUDIO (COLOR, MULTI-GRAD, CROP, ADJUST, PHOTO FILL, CONVERT TO IMAGE) ==================== */
    function renderVectorStudio(kind, tray, head, bindDone, startSub = 'pick') {
      const isArrow = kind === 'arrow';
      const list = isArrow ? PRO_ARROWS : PRO_SHAPES;
      let sel = IG.getSelected();
      if (!sel || sel.type !== kind) sel = null;
      let sub = sel ? startSub : 'pick';
      if (!sel && sub !== 'pick') sub = 'pick';

      const drawStudio = () => {
        sel = IG.getSelected();
        if (!sel || sel.type !== kind) sel = null;
        if (!sel && sub !== 'pick') sub = 'pick';
        const cr = sel ? (sel.crop || (sel.crop = { top: 0, right: 0, bottom: 0, left: 0 })) : { top: 0, right: 0, bottom: 0, left: 0 };
        const mode = sel ? (sel.fillMode || (sel.useGradient ? 'gradient' : 'solid')) : 'solid';

        tray.innerHTML = head(isArrow ? `➤ Pro Arrows Studio (${PRO_ARROWS.length} Unique)` : `⬡ PixelLab Pro Shapes (${PRO_SHAPES.length} Shapes)`) + `
          <div class="sub-tabs" id="vsTabs">
            <button class="sub-tab ${sub === 'pick' ? 'active' : ''}" data-vst="pick">${isArrow ? '➤ Arrows (26)' : '⬡ Shapes (42)'}</button>
            <button class="sub-tab ${sub === 'color' ? 'active' : ''}" data-vst="color" ${sel ? '' : 'disabled'}>🎨 Color/Grad</button>
            <button class="sub-tab ${sub === 'crop' ? 'active' : ''}" data-vst="crop" ${sel ? '' : 'disabled'}>✂️ Crop/Adjust</button>
            <button class="sub-tab ${sub === 'photo' ? 'active' : ''}" data-vst="photo" ${sel ? '' : 'disabled'}>🖼️ Photo/Convert</button>
          </div>
          <div id="vsBody"></div>
        `;

        const body = document.getElementById('vsBody');
        tray.querySelectorAll('#vsTabs .sub-tab').forEach(b => b.onclick = () => {
          if (b.disabled) { IG.showToast(`Tap any ${kind} first to edit!`); return; }
          sub = b.dataset.vst; drawStudio();
        });

        if (sub === 'pick') {
          const curId = sel ? (isArrow ? sel.arrowStyle : sel.shape) : '';
          body.innerHTML = `
            <div style="font-size:10.5px;color:#94A3B8;margin-bottom:5px;">${sel ? `Tap to switch selected ${kind} style, or ` : `Tap any ${kind} to add to canvas:`}${sel ? `<button class="mini-pill" id="vsAddNewBtn" style="margin-left:4px;background:#F97316;border-color:#F97316;">+ Add New</button>` : ''}</div>
            <div class="ps-grid" id="vsGrid">
              ${list.map(([id, lb]) => `<button class="ps-tile ${curId === id ? 'active' : ''}" data-vid="${id}"><canvas width="44" height="34"></canvas><span>${lb}</span></button>`).join('')}
            </div>
            ${sel ? `<div class="row" style="margin-bottom:0;">
              <button class="btn sm primary full" id="vsGoColor">🎨 Color/Multi</button>
              <button class="btn sm teal full" id="vsGoCrop">✂️ Crop/Size</button>
              <button class="btn sm blue full" id="vsGoPhoto">🖼️ Photo Fill</button>
            </div>` : ''}
          `;
          body.querySelectorAll('.ps-tile').forEach(tile => {
            const vid = tile.dataset.vid;
            renderMiniPreview(tile.querySelector('canvas'), kind, vid, vid === curId ? '#FACC15' : '#E2E8F0');
            tile.onclick = () => {
              if (sel) {
                if (isArrow) sel.arrowStyle = vid; else sel.shape = vid;
                sel.name = (isArrow ? 'Arrow: ' : 'Shape: ') + vid.toUpperCase();
                IG.pushHistory(); IG.requestRender(); drawStudio();
              } else {
                IG.addShapeOrArrowLayer(kind, vid);
                drawStudio();
              }
            };
          });
          const addNew = document.getElementById('vsAddNewBtn');
          if (addNew) addNew.onclick = () => { IG.addShapeOrArrowLayer(kind, isArrow ? 'curved' : 'rounded'); drawStudio(); };
          if (document.getElementById('vsGoColor')) document.getElementById('vsGoColor').onclick = () => { sub = 'color'; drawStudio(); };
          if (document.getElementById('vsGoCrop')) document.getElementById('vsGoCrop').onclick = () => { sub = 'crop'; drawStudio(); };
          if (document.getElementById('vsGoPhoto')) document.getElementById('vsGoPhoto').onclick = () => { sub = 'photo'; drawStudio(); };
        }

        else if (sub === 'color' && sel) {
          body.innerHTML = `
            <div class="scroll-row" style="margin-bottom:7px;">
              <button class="btn sm ${mode === 'solid' ? 'active' : ''}" data-fm="solid">Solid</button>
              <button class="btn sm ${mode === 'gradient' ? 'active' : ''}" data-fm="gradient">Multi-Grad</button>
              <button class="btn sm ${mode === 'radial' ? 'active' : ''}" data-fm="radial">Radial</button>
              <button class="btn sm ${mode === 'none' ? 'active' : ''}" data-fm="none">Transparent</button>
              <button class="btn sm ${sel.neon ? 'active' : ''}" id="vsNeon">✨ Neon</button>
            </div>
            <div class="row">
              <span style="font-size:10.5px;color:#94A3B8;">Fill:</span>
              <input type="color" id="vsC1" value="${sel.color || '#3B82F6'}" style="width:34px;height:28px;border:none;background:none;" />
              ${(mode === 'gradient' || mode === 'radial') ? `
                <input type="color" id="vsC2" value="${sel.color2 || '#FACC15'}" style="width:34px;height:28px;border:none;background:none;" />
                <input type="color" id="vsC3" value="${sel.color3 || '#EF4444'}" style="width:34px;height:28px;border:none;background:none;" />
                <button class="btn sm" id="vsTogC3">${sel.color3 ? '2-Col' : '+ 3rd'}</button>
              ` : ''}
              <span style="font-size:10.5px;color:#94A3B8;margin-left:auto;">Border:</span>
              <input type="color" id="vsSC" value="${sel.strokeColor || '#FFFFFF'}" style="width:34px;height:28px;border:none;background:none;" />
            </div>
            ${mode === 'gradient' ? `<div class="slider-row"><div class="slider-head"><span>Gradient Angle</span><span id="vsAngV">${sel.gradAngle ?? 45}°</span></div><input type="range" id="vsAngSl" min="0" max="360" value="${sel.gradAngle ?? 45}" /></div>` : ''}
            <div class="row">
              <div style="flex:1;"><div class="slider-head"><span>Border Size</span><span id="vsSWV">${sel.strokeWidth || 0}px</span></div><input type="range" id="vsSW" min="0" max="28" value="${sel.strokeWidth || 0}" /></div>
              <div style="flex:1;"><div class="slider-head"><span>Shadow/Glow</span><span id="vsSBV">${sel.shadowBlur || 0}</span></div><input type="range" id="vsSB" min="0" max="45" value="${sel.shadowBlur || 0}" /></div>
            </div>
            <div class="swatch-grid">${IG.QUICK_COLORS.map(c => `<button class="swatch" style="background:${c}" data-vsw="${c}"></button>`).join('')}</div>
          `;
          body.querySelectorAll('[data-fm]').forEach(b => b.onclick = () => {
            const fm = b.dataset.fm;
            sel.fillMode = fm;
            sel.useGradient = fm === 'gradient';
            if (fm === 'none' && !sel.strokeWidth) sel.strokeWidth = 6;
            IG.requestRender(); drawStudio();
          });
          document.getElementById('vsNeon').onclick = () => { sel.neon = !sel.neon; if (sel.neon && !sel.shadowBlur) sel.shadowBlur = 22; IG.requestRender(); drawStudio(); };
          document.getElementById('vsC1').oninput = e => { sel.color = e.target.value; if (sel.fillMode === 'none') sel.fillMode = 'solid'; IG.requestRender(); };
          if (document.getElementById('vsC2')) document.getElementById('vsC2').oninput = e => { sel.color2 = e.target.value; IG.requestRender(); };
          if (document.getElementById('vsC3')) document.getElementById('vsC3').oninput = e => { sel.color3 = e.target.value; IG.requestRender(); };
          if (document.getElementById('vsTogC3')) document.getElementById('vsTogC3').onclick = () => { sel.color3 = sel.color3 ? '' : '#EF4444'; IG.requestRender(); drawStudio(); };
          if (document.getElementById('vsAngSl')) document.getElementById('vsAngSl').oninput = e => { sel.gradAngle = Number(e.target.value); document.getElementById('vsAngV').textContent = sel.gradAngle + '°'; IG.requestRender(); };
          document.getElementById('vsSC').oninput = e => { sel.strokeColor = e.target.value; if (!sel.strokeWidth) sel.strokeWidth = 4; IG.requestRender(); };
          document.getElementById('vsSW').oninput = e => { sel.strokeWidth = Number(e.target.value); document.getElementById('vsSWV').textContent = sel.strokeWidth + 'px'; IG.requestRender(); };
          document.getElementById('vsSB').oninput = e => { sel.shadowBlur = Number(e.target.value); document.getElementById('vsSBV').textContent = sel.shadowBlur; IG.requestRender(); };
          body.querySelectorAll('[data-vsw]').forEach(s => s.onclick = () => { sel.color = s.dataset.vsw; if (sel.fillMode === 'none') sel.fillMode = 'solid'; document.getElementById('vsC1').value = s.dataset.vsw; IG.requestRender(); });
        }

        else if (sub === 'crop' && sel) {
          const maxD = Math.max(IG.state.width, IG.state.height, sel.w, sel.h, 1200);
          body.innerHTML = `
            <div class="row">
              <div style="flex:1;"><div class="slider-head"><span>Width</span><span id="vsWV">${Math.round(sel.w)}px</span></div><input type="range" id="vsWSl" min="40" max="${maxD}" value="${Math.round(sel.w)}" /></div>
              <div style="flex:1;"><div class="slider-head"><span>Height</span><span id="vsHV">${Math.round(sel.h)}px</span></div><input type="range" id="vsHSl" min="30" max="${maxD}" value="${Math.round(sel.h)}" /></div>
            </div>
            ${!isArrow ? `<div class="slider-row"><div class="slider-head"><span>Corner Radius (Rounded)</span><span id="vsCRV">${sel.cornerRadius ?? 16}%</span></div><input type="range" id="vsCRSl" min="0" max="50" value="${sel.cornerRadius ?? 16}" /></div>` : ''}
            <div class="scroll-row" style="margin-bottom:6px;">
              <button class="btn sm" id="vsFlH">⇄ Flip H</button>
              <button class="btn sm" id="vsFlV">⇅ Flip V</button>
              <button class="btn sm" data-vcp="0,0,50,0">Half Top</button>
              <button class="btn sm" data-vcp="50,0,0,0">Half Bot</button>
              <button class="btn sm" data-vcp="0,50,0,0">Half Left</button>
              <button class="btn sm" data-vcp="0,0,0,50">Half Right</button>
              <button class="btn sm" data-vcp="0,0,0,0">↺ Reset Crop</button>
            </div>
            <div class="row">
              <div style="flex:1;"><div class="slider-head"><span>Crop Top</span><span id="vcTV">${cr.top || 0}%</span></div><input type="range" data-vck="top" min="0" max="80" value="${cr.top || 0}" /></div>
              <div style="flex:1;"><div class="slider-head"><span>Crop Bottom</span><span id="vcBV">${cr.bottom || 0}%</span></div><input type="range" data-vck="bottom" min="0" max="80" value="${cr.bottom || 0}" /></div>
            </div>
            <div class="row" style="margin-bottom:0;">
              <div style="flex:1;"><div class="slider-head"><span>Crop Left</span><span id="vcLV">${cr.left || 0}%</span></div><input type="range" data-vck="left" min="0" max="80" value="${cr.left || 0}" /></div>
              <div style="flex:1;"><div class="slider-head"><span>Crop Right</span><span id="vcRV">${cr.right || 0}%</span></div><input type="range" data-vck="right" min="0" max="80" value="${cr.right || 0}" /></div>
            </div>
          `;
          document.getElementById('vsWSl').oninput = e => { sel.w = Number(e.target.value); document.getElementById('vsWV').textContent = sel.w + 'px'; IG.requestRender(); };
          document.getElementById('vsHSl').oninput = e => { sel.h = Number(e.target.value); document.getElementById('vsHV').textContent = sel.h + 'px'; IG.requestRender(); };
          if (document.getElementById('vsCRSl')) document.getElementById('vsCRSl').oninput = e => { sel.cornerRadius = Number(e.target.value); if (sel.shape === 'rect') sel.shape = 'rounded'; document.getElementById('vsCRV').textContent = sel.cornerRadius + '%'; IG.requestRender(); };
          document.getElementById('vsFlH').onclick = () => { sel.flipX = !sel.flipX; IG.requestRender(); };
          document.getElementById('vsFlV').onclick = () => { sel.flipY = !sel.flipY; IG.requestRender(); };
          body.querySelectorAll('[data-vcp]').forEach(b => b.onclick = () => {
            const [t, r, bt, l] = b.dataset.vcp.split(',').map(Number);
            sel.crop = { top: t, right: r, bottom: bt, left: l };
            IG.requestRender(); drawStudio();
          });
          body.querySelectorAll('[data-vck]').forEach(sl => sl.oninput = () => {
            const k = sl.dataset.vck;
            const opp = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' }[k];
            const val = Math.min(85 - (sel.crop[opp] || 0), Number(sl.value));
            sel.crop[k] = val; sl.value = val;
            document.getElementById({ top: 'vcTV', bottom: 'vcBV', left: 'vcLV', right: 'vcRV' }[k]).textContent = val + '%';
            IG.requestRender();
          });
        }

        else if (sub === 'photo' && sel) {
          const hasImg = sel.fillMode === 'image' && !!sel.textureSrc;
          body.innerHTML = `
            <div class="row">
              <button class="btn blue full" id="vsFillPhotoBtn">${hasImg ? '🔄 Change Photo Inside' : '📷 Fill Photo Inside ' + (isArrow ? 'Arrow' : 'Shape')}</button>
              ${hasImg ? `<button class="btn sm danger" id="vsClearImg">✕</button>` : ''}
            </div>
            ${hasImg ? `
              <div class="row">
                <div style="flex:1;"><div class="slider-head"><span>Photo Zoom</span><span id="viZV">${Math.round((sel.innerZoom || 1) * 100)}%</span></div><input type="range" id="viZ" min="60" max="350" value="${Math.round((sel.innerZoom || 1) * 100)}" /></div>
                <div style="flex:1;"><div class="slider-head"><span>Rotate</span><span id="viRV">${sel.innerRot || 0}°</span></div><input type="range" id="viR" min="-180" max="180" value="${sel.innerRot || 0}" /></div>
              </div>
              <div class="row">
                <div style="flex:1;"><div class="slider-head"><span>Move X</span><span id="viXV">${sel.innerX || 0}%</span></div><input type="range" id="viX" min="-80" max="80" value="${sel.innerX || 0}" /></div>
                <div style="flex:1;"><div class="slider-head"><span>Move Y</span><span id="viYV">${sel.innerY || 0}%</span></div><input type="range" id="viY" min="-80" max="80" value="${sel.innerY || 0}" /></div>
              </div>
            ` : `<div style="font-size:11px;color:#94A3B8;margin-bottom:7px;">Put any gallery photo cleanly inside this ${kind} (like PixelLab Texture/Frame), or convert it into an editable PNG Image layer:</div>`}
            <button class="btn teal full" id="vsConvertImgBtn">🖼️ Convert ${isArrow ? 'Arrow' : 'Shape'} to PNG Image Layer</button>
          `;
          document.getElementById('vsFillPhotoBtn').onclick = () => shapePhotoIn.click();
          if (document.getElementById('vsClearImg')) document.getElementById('vsClearImg').onclick = () => { sel.fillMode = 'solid'; sel.textureSrc = null; IG.requestRender(); drawStudio(); };
          if (document.getElementById('viZ')) document.getElementById('viZ').oninput = e => { sel.innerZoom = Number(e.target.value) / 100; document.getElementById('viZV').textContent = e.target.value + '%'; IG.requestRender(); };
          if (document.getElementById('viR')) document.getElementById('viR').oninput = e => { sel.innerRot = Number(e.target.value); document.getElementById('viRV').textContent = e.target.value + '°'; IG.requestRender(); };
          if (document.getElementById('viX')) document.getElementById('viX').oninput = e => { sel.innerX = Number(e.target.value); document.getElementById('viXV').textContent = e.target.value + '%'; IG.requestRender(); };
          if (document.getElementById('viY')) document.getElementById('viY').oninput = e => { sel.innerY = Number(e.target.value); document.getElementById('viYV').textContent = e.target.value + '%'; IG.requestRender(); };
          document.getElementById('vsConvertImgBtn').onclick = () => convertVectorLayerToImage(sel);
        }

        bindDone();
      };
      drawStudio();
    }

    // Hook Elements Action Strip to add "🔄 Replace" & "✂️ Frame Fit" for images, and "✂️ Crop/Edit" for shapes/arrows
    const _v20Strip = IG.renderActionStrip;
    IG.renderActionStrip = function () {
      _v20Strip();
      const st = IG.state, sel = IG.getSelected();
      if (st.activeTab === 'objects') {
        IG.actionStrip.querySelectorAll('.act-btn .lb').forEach(lb => {
          if (lb.textContent === 'Shapes') lb.textContent = 'Shapes 42';
          if (lb.textContent === 'Arrows') lb.textContent = 'Arrows 26';
        });
        const mkBtn = (ic, lb, fn) => {
          const b = document.createElement('button');
          b.className = 'act-btn';
          b.innerHTML = `<span class="ic">${ic}</span><span class="lb">${lb}</span>`;
          b.onclick = fn;
          return b;
        };
        if (sel && (sel.type === 'image' || sel.type === 'sticker')) {
          const ref = IG.actionStrip.children[5] || null;
          IG.actionStrip.insertBefore(mkBtn('🔄', 'Replace', () => smartReplaceIn.click()), ref);
          IG.actionStrip.insertBefore(mkBtn('✂️', 'Frame Fit', () => openSmartFrameAdjustModal(sel)), ref);
        } else if (sel && (sel.type === 'shape' || sel.type === 'arrow')) {
          const ref = IG.actionStrip.children[5] || null;
          IG.actionStrip.insertBefore(mkBtn('✂️', 'Crop/Adj', () => {
            st.activeTool = null;
            IG.openToolTray(sel.type === 'arrow' ? 'arrows_crop' : 'shapes_crop');
          }), ref);
          IG.actionStrip.insertBefore(mkBtn('🖼️', 'Photo/PNG', () => {
            st.activeTool = null;
            IG.openToolTray(sel.type === 'arrow' ? 'arrows_photo' : 'shapes_photo');
          }), ref);
        }
      }
    };

    // Hook openToolTray to route shapes_panel, arrows_panel, shape_style + direct crop/photo shortcuts
    const _v20OpenTray = IG.openToolTray;
    IG.openToolTray = async function (toolId) {
      const st = IG.state, sel = IG.getSelected();
      const head = (title) => `<div class="tray-head"><span class="tray-title">${title}</span><button class="tray-done" id="trayDoneBtn">✓ Done</button></div>`;
      const bindDone = () => { const d = document.getElementById('trayDoneBtn'); if (d) d.onclick = () => { IG.pushHistory(); IG.closeToolTray(); }; };

      if (toolId === 'shapes_panel' || toolId === 'shapes_crop' || toolId === 'shapes_photo') {
        if (st.activeTool === toolId) { IG.closeToolTray(); return; }
        st.activeTool = toolId; IG.toolTray.classList.add('open'); IG.renderActionStrip();
        renderVectorStudio('shape', IG.toolTray, head, bindDone, toolId === 'shapes_crop' ? 'crop' : toolId === 'shapes_photo' ? 'photo' : 'pick');
        return;
      }
      if (toolId === 'arrows_panel' || toolId === 'arrows_crop' || toolId === 'arrows_photo') {
        if (st.activeTool === toolId) { IG.closeToolTray(); return; }
        st.activeTool = toolId; IG.toolTray.classList.add('open'); IG.renderActionStrip();
        renderVectorStudio('arrow', IG.toolTray, head, bindDone, toolId === 'arrows_crop' ? 'crop' : toolId === 'arrows_photo' ? 'photo' : 'pick');
        return;
      }
      if (toolId === 'shape_style' && sel && (sel.type === 'shape' || sel.type === 'arrow')) {
        if (st.activeTool === toolId) { IG.closeToolTray(); return; }
        st.activeTool = toolId; IG.toolTray.classList.add('open'); IG.renderActionStrip();
        renderVectorStudio(sel.type, IG.toolTray, head, bindDone, 'color');
        return;
      }
      return _v20OpenTray(toolId);
    };

    IG.updateQuickPill();
    IG.renderActionStrip();
  })();

})();
