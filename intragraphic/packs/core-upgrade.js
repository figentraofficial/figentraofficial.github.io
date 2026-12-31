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
})();
