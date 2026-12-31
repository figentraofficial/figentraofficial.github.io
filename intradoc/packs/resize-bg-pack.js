/* IntraDoc Pack 1 — packs/resize-bg-pack.js
 * 1. Manual Image Resize & Format Studio (pro_resize) — Exact W×H + Aspect Lock, Percent/Pixels/cm/Inches, DPI, JPG/PNG/WEBP/GIF, Quality %, BG Fill
 * 2. Pro BG Remove & Change Studio (pro_bg_studio) — Auto/Manual Color Remove, Edge Smooth, Touch-Up Brush, Passport Solid Colors, Custom Picker & 8 Unique Studio BGs
 */
(() => {
  'use strict';
  const IDOC = window.IDOC;
  const HUB = window.IDOC_HUB;
  if (!IDOC || !HUB) return;

  const packCss = document.createElement('style');
  packCss.textContent = `
    .rz-grid-wh { display:grid; grid-template-columns:1fr auto 1fr; gap:8px; align-items:center; margin-bottom:10px; }
    .rz-lock-btn { width:40px; height:40px; border-radius:50%; border:2px solid #3B82F6; background:#1E3A8A; color:#FFF; font-size:16px; display:grid; place-items:center; cursor:pointer; }
    .rz-lock-btn.unlocked { border-color:#475569; background:#1E293B; color:#94A3B8; }
    .rz-bg-dots { display:flex; align-items:center; gap:10px; justify-content:center; margin:6px 0 12px; }
    .rz-dot { width:34px; height:34px; border-radius:50%; border:2.5px solid #475569; cursor:pointer; position:relative; }
    .rz-dot.active { border-color:#3B82F6; box-shadow:0 0 0 3px rgba(59,130,246,0.35); transform:scale(1.08); }
    .bg-swatch-row { display:flex; gap:7px; overflow-x:auto; padding:4px 2px 6px; scrollbar-width:none; }
    .bg-swatch-row::-webkit-scrollbar { display:none; }
    .bg-chip { min-width:54px; height:44px; border-radius:10px; border:2px solid #334155; cursor:pointer; flex-shrink:0; display:flex; align-items:flex-end; justify-content:center; padding-bottom:3px; font-size:9px; font-weight:800; color:#FFF; text-shadow:0 1px 3px rgba(0,0,0,0.85); overflow:hidden; }
    .bg-chip.active { border-color:#38BDF8; box-shadow:0 0 0 2px rgba(56,189,248,0.4); }
  `;
  document.head.appendChild(packCss);

  /* ==================== HELPER: MINIMAL GIF ENCODER (256-COLOR PALETTE, 100% OFFLINE) ==================== */
  function canvasToGifBlob(canvas) {
    // Fast 6x6x6 web-safe palette (216 colors) GIF89a encoder so GIF format truly outputs valid .gif offline
    const W = canvas.width, H = canvas.height;
    const d = canvas.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, W, H).data;
    const out = [];
    const pushStr = s => { for (let i = 0; i < s.length; i++) out.push(s.charCodeAt(i)); };
    const push16 = v => { out.push(v & 255, (v >> 8) & 255); };

    pushStr('GIF89a');
    push16(W); push16(H);
    out.push(0xF7, 0, 0); // Global Color Table Flag (256 colors)
    for (let r = 0; r < 6; r++) for (let g = 0; g < 6; g++) for (let b = 0; b < 6; b++) {
      out.push(r * 51, g * 51, b * 51);
    }
    for (let i = 216; i < 256; i++) out.push(0, 0, 0);

    out.push(0x2C); push16(0); push16(0); push16(W); push16(H); out.push(0);
    const minCodeSize = 8;
    out.push(minCodeSize);

    // Uncompressed-style LZW stream (clear code every 120 pixels keeps encoder tiny & fast)
    const clearCode = 256, eoiCode = 257;
    let bitBuf = 0, bitCnt = 0;
    const block = [];
    const flushBlock = () => {
      if (!block.length) return;
      out.push(block.length);
      for (let i = 0; i < block.length; i++) out.push(block[i]);
      block.length = 0;
    };
    const writeCode = (code, size) => {
      bitBuf |= (code << bitCnt);
      bitCnt += size;
      while (bitCnt >= 8) {
        block.push(bitBuf & 255);
        bitBuf >>= 8;
        bitCnt -= 8;
        if (block.length === 255) flushBlock();
      }
    };

    writeCode(clearCode, 9);
    let sinceClear = 0;
    for (let p = 0; p < W * H; p++) {
      const i = p * 4;
      const r = Math.round(d[i] / 51), g = Math.round(d[i + 1] / 51), b = Math.round(d[i + 2] / 51);
      writeCode(r * 36 + g * 6 + b, 9);
      if (++sinceClear >= 200) { writeCode(clearCode, 9); sinceClear = 0; }
    }
    writeCode(eoiCode, 9);
    if (bitCnt > 0) block.push(bitBuf & 255);
    flushBlock();
    out.push(0, 0x3B);
    return new Blob([new Uint8Array(out)], { type: 'image/gif' });
  }

  /* ==================== 1. MANUAL IMAGE RESIZE & FORMAT STUDIO ==================== */
  let rzBuilt = false;
  function buildProResize() {
    const body = HUB.ensureToolView(
      'pro_resize',
      'Manual Image Resize Studio',
      'W×H + Lock, Percent/Pixels/cm/Inches, DPI, JPG/PNG/WEBP/GIF & Quality %',
      'मैनुअल इमेज रीसाइज और फॉर्मेट स्टूडियो',
      'W×H + लॉक, Percent/Pixels/cm/Inches, DPI, JPG/PNG/WEBP/GIF और Quality %'
    );
    if (rzBuilt) return;
    rzBuilt = true;

    body.innerHTML = `
      <div class="card-box" style="text-align:center;">
        <div id="przOrigKb" style="font-size:12px;font-weight:800;color:#5EEAD4;margin-bottom:8px;">No image selected</div>
        <label class="dropzone" for="przInput">
          <span class="dz-ic">📏</span>
          <span class="dz-main" id="przLbl">Select Image</span>
          <span class="dz-sub">JPG, PNG, WEBP, GIF • 100% Offline</span>
        </label>
        <input type="file" id="przInput" class="hidden-input" accept="image/*" />
      </div>

      <div id="przWork" style="display:none;">
        <div class="card-box">
          <div class="preview-box checkerboard" style="max-height:220px;"><img id="przPrev" alt="Preview" /></div>

          <div class="field">
            <div class="label"><span>Unit</span><span id="przOutPxHint" style="color:#38BDF8;">0 × 0 px</span></div>
            <select id="przUnit" class="select">
              <option value="percent">Percent (%)</option>
              <option value="pixels" selected>Pixels (px)</option>
              <option value="cm">Centimeters (cm)</option>
              <option value="inches">Inches (in)</option>
            </select>
          </div>

          <div class="rz-grid-wh">
            <div>
              <div class="label"><span>W (Width)</span></div>
              <input type="number" id="przW" class="input" step="any" min="1" value="70" />
            </div>
            <button type="button" class="rz-lock-btn" id="przLock" title="Lock Aspect Ratio">🔒</button>
            <div>
              <div class="label"><span>H (Height)</span></div>
              <input type="number" id="przH" class="input" step="any" min="1" value="70" />
            </div>
          </div>

          <div class="row" style="margin-bottom:10px;">
            <div>
              <div class="label"><span>Res (DPI)</span></div>
              <input type="number" id="przDpi" class="input" value="72" min="36" max="1200" />
            </div>
            <div>
              <div class="label"><span>Format</span></div>
              <select id="przFmt" class="select">
                <option value="image/jpeg">JPG</option>
                <option value="image/png">PNG</option>
                <option value="image/webp">WEBP</option>
                <option value="image/gif">GIF</option>
              </select>
            </div>
            <div>
              <div class="label"><span>Quality (%)</span></div>
              <input type="number" id="przQual" class="input" value="90" min="10" max="100" />
            </div>
          </div>

          <div class="field" style="text-align:center;">
            <div class="label" style="justify-content:center;"><span>Background Fill (for Transparent PNG → JPG)</span></div>
            <div class="rz-bg-dots" id="przBgDots">
              <button type="button" class="rz-dot active" data-bg="#FFFFFF" style="background:#FFFFFF;" title="White"></button>
              <button type="button" class="rz-dot" data-bg="#000000" style="background:#000000;" title="Black"></button>
              <button type="button" class="rz-dot checkerboard" data-bg="transparent" title="Transparent (PNG/WEBP)"></button>
              <input type="color" id="przBgCustom" value="#3B82F6" style="width:34px;height:34px;border-radius:50%;border:2px solid #475569;background:none;cursor:pointer;" title="Custom Color" />
            </div>
          </div>

          <div class="field">
            <div class="label"><span>Output File Name</span></div>
            <input type="text" id="przName" class="input" value="resized_image" />
          </div>

          <button type="button" class="btn primary full" id="przRunBtn" style="height:42px;font-size:13.5px;">⚡ Resize Image</button>
        </div>

        <div class="card-box" id="przOutBox" style="display:none;">
          <div class="stat-banner"><span id="przOutStat">Ready!</span></div>
          <div class="row">
            <button type="button" class="btn primary" id="przDlBtn">⬇️ Download</button>
            <button type="button" class="btn teal" id="przShareBtn">📤 Share</button>
          </div>
        </div>
      </div>
    `;

    let img = null, origBytes = 0, locked = true, bgFill = '#FFFFFF', outBlob = null, outFname = 'resized.jpg', outMime = 'image/jpeg';

    const el = id => document.getElementById(id);
    const getDpi = () => Math.max(36, Math.min(1200, Number(el('przDpi').value) || 72));

    function unitToPx(val, origPx, unit) {
      const n = Number(val) || 1;
      const dpi = getDpi();
      if (unit === 'percent') return Math.max(8, Math.round(origPx * (n / 100)));
      if (unit === 'cm') return Math.max(8, Math.round((n / 2.54) * dpi));
      if (unit === 'inches') return Math.max(8, Math.round(n * dpi));
      return Math.max(8, Math.round(n));
    }

    function pxToUnit(px, origPx, unit) {
      const dpi = getDpi();
      if (unit === 'percent') return Number(((px / Math.max(1, origPx)) * 100).toFixed(1));
      if (unit === 'cm') return Number(((px / dpi) * 2.54).toFixed(2));
      if (unit === 'inches') return Number((px / dpi).toFixed(2));
      return Math.round(px);
    }

    function updateHint() {
      if (!img) return;
      const u = el('przUnit').value;
      const pw = Math.min(4096, unitToPx(el('przW').value, img.width, u));
      const ph = Math.min(4096, unitToPx(el('przH').value, img.height, u));
      el('przOutPxHint').textContent = `${pw} × ${ph} px • ${getDpi()} DPI`;
    }

    el('przInput').onchange = async e => {
      const f = e.target.files?.[0];
      if (!f) return;
      origBytes = f.size;
      img = await IDOC.loadFileAsImage(f);
      el('przOrigKb').textContent = `${IDOC.fmtBytes(f.size)}  •  ${img.width} × ${img.height} px`;
      el('przLbl').textContent = f.name;
      el('przName').value = IDOC.baseNameNoExt(f.name) + '_resized';
      el('przPrev').src = URL.createObjectURL(f);
      el('przUnit').value = 'pixels';
      el('przW').value = img.width;
      el('przH').value = img.height;
      el('przWork').style.display = 'block';
      el('przOutBox').style.display = 'none';
      updateHint();
      e.target.value = '';
    };

    let prevUnit = 'pixels';
    el('przUnit').onchange = () => {
      if (!img) return;
      const pw = unitToPx(el('przW').value, img.width, prevUnit);
      const ph = unitToPx(el('przH').value, img.height, prevUnit);
      const nextU = el('przUnit').value;
      el('przW').value = pxToUnit(pw, img.width, nextU);
      el('przH').value = pxToUnit(ph, img.height, nextU);
      prevUnit = nextU;
      updateHint();
    };

    el('przLock').onclick = () => {
      locked = !locked;
      el('przLock').classList.toggle('unlocked', !locked);
      el('przLock').textContent = locked ? '🔒' : '🔓';
    };

    el('przW').oninput = () => {
      if (locked && img) {
        const u = el('przUnit').value;
        if (u === 'percent') el('przH').value = el('przW').value;
        else {
          const pw = unitToPx(el('przW').value, img.width, u);
          const ph = Math.max(1, Math.round(pw * (img.height / img.width)));
          el('przH').value = pxToUnit(ph, img.height, u);
        }
      }
      updateHint();
    };
    el('przH').oninput = () => {
      if (locked && img) {
        const u = el('przUnit').value;
        if (u === 'percent') el('przW').value = el('przH').value;
        else {
          const ph = unitToPx(el('przH').value, img.height, u);
          const pw = Math.max(1, Math.round(ph * (img.width / img.height)));
          el('przW').value = pxToUnit(pw, img.width, u);
        }
      }
      updateHint();
    };
    el('przDpi').oninput = updateHint;

    el('przBgDots').querySelectorAll('.rz-dot').forEach(dot => {
      dot.onclick = () => {
        bgFill = dot.dataset.bg;
        el('przBgDots').querySelectorAll('.rz-dot').forEach(d => d.classList.toggle('active', d === dot));
      };
    });
    el('przBgCustom').oninput = e => {
      bgFill = e.target.value;
      el('przBgDots').querySelectorAll('.rz-dot').forEach(d => d.classList.remove('active'));
    };

    el('przRunBtn').onclick = async () => {
      if (!img) { IDOC.showToast('Select an image first'); return; }
      const u = el('przUnit').value;
      const W = Math.max(8, Math.min(4096, unitToPx(el('przW').value, img.width, u)));
      const H = Math.max(8, Math.min(4096, unitToPx(el('przH').value, img.height, u)));
      const dpi = getDpi();
      const fmt = el('przFmt').value;
      const qual = Math.max(0.1, Math.min(1, (Number(el('przQual').value) || 90) / 100));

      const c = document.createElement('canvas');
      c.width = W; c.height = H;
      const g = c.getContext('2d');
      if (fmt === 'image/jpeg' || fmt === 'image/gif' || bgFill !== 'transparent') {
        g.fillStyle = bgFill === 'transparent' ? '#FFFFFF' : bgFill;
        g.fillRect(0, 0, W, H);
      }
      g.drawImage(img, 0, 0, W, H);

      let blob;
      if (fmt === 'image/gif') {
        blob = canvasToGifBlob(c);
      } else {
        blob = await new Promise(res => c.toBlob(res, fmt, qual));
        if (fmt === 'image/jpeg' || fmt === 'image/png') blob = await IDOC.setImageDpi(blob, dpi);
      }
      const ext = fmt === 'image/png' ? 'png' : fmt === 'image/webp' ? 'webp' : fmt === 'image/gif' ? 'gif' : 'jpg';
      outBlob = blob; outMime = fmt;
      outFname = IDOC.cleanName(el('przName').value, 'resized') + '.' + ext;
      el('przPrev').src = URL.createObjectURL(blob);
      el('przOutStat').textContent = `${IDOC.fmtBytes(origBytes)} → ${IDOC.fmtBytes(blob.size)}  •  ${W}×${H}px (${ext.toUpperCase()}, ${dpi} DPI)`;
      el('przOutBox').style.display = 'block';
      IDOC.showToast('Image Resized: ' + IDOC.fmtBytes(blob.size));
    };

    el('przDlBtn').onclick = () => outBlob && IDOC.downloadBlob(outBlob, outFname);
    el('przShareBtn').onclick = () => outBlob && IDOC.shareOrDownload(outBlob, outFname, outMime);
  }

  /* ==================== 2. PRO BG REMOVE & CHANGE STUDIO ==================== */
  const STUDIO_BGS = [
    { id: 'trans', name: 'Transparent', css: 'repeating-conic-gradient(#CBD5E1 0% 25%,#FFF 0% 50%) 50%/12px 12px', draw: null },
    { id: 'white', name: 'White', css: '#FFFFFF', draw: (g, w, h) => { g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); } },
    { id: 'sky', name: 'Sky Blue', css: '#38BDF8', draw: (g, w, h) => { g.fillStyle = '#38BDF8'; g.fillRect(0, 0, w, h); } },
    { id: 'navy', name: 'Passport Blue', css: '#1D4ED8', draw: (g, w, h) => { g.fillStyle = '#1D4ED8'; g.fillRect(0, 0, w, h); } },
    { id: 'red', name: 'Red', css: '#DC2626', draw: (g, w, h) => { g.fillStyle = '#DC2626'; g.fillRect(0, 0, w, h); } },
    { id: 'grey', name: 'Studio Grey', css: '#CBD5E1', draw: (g, w, h) => { g.fillStyle = '#CBD5E1'; g.fillRect(0, 0, w, h); } },
    { id: 'dark', name: 'Dark', css: '#0F172A', draw: (g, w, h) => { g.fillStyle = '#0F172A'; g.fillRect(0, 0, w, h); } },
    {
      id: 'st_blue', name: 'Studio Glow', css: 'radial-gradient(circle,#38BDF8,#1E3A8A)',
      draw: (g, w, h) => {
        const gr = g.createRadialGradient(w * 0.5, h * 0.4, w * 0.08, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
        gr.addColorStop(0, '#60A5FA'); gr.addColorStop(0.55, '#1D4ED8'); gr.addColorStop(1, '#0F172A');
        g.fillStyle = gr; g.fillRect(0, 0, w, h);
      }
    },
    {
      id: 'st_bokeh', name: 'Soft Bokeh', css: 'linear-gradient(135deg,#0F172A,#334155)',
      draw: (g, w, h) => {
        const gr = g.createLinearGradient(0, 0, w, h);
        gr.addColorStop(0, '#0F172A'); gr.addColorStop(1, '#1E293B');
        g.fillStyle = gr; g.fillRect(0, 0, w, h);
        const pts = [[0.15,0.2,0.14,'rgba(56,189,248,0.22)'],[0.82,0.25,0.18,'rgba(250,204,21,0.18)'],[0.22,0.78,0.16,'rgba(20,184,166,0.2)'],[0.78,0.74,0.2,'rgba(168,85,247,0.2)'],[0.5,0.18,0.11,'rgba(255,255,255,0.14)']];
        pts.forEach(([x, y, r, col]) => { g.fillStyle = col; g.beginPath(); g.arc(w * x, h * y, Math.min(w, h) * r, 0, Math.PI * 2); g.fill(); });
      }
    },
    {
      id: 'st_office', name: 'Office Wall', css: 'linear-gradient(180deg,#E2E8F0,#94A3B8)',
      draw: (g, w, h) => {
        const gr = g.createLinearGradient(0, 0, 0, h);
        gr.addColorStop(0, '#F1F5F9'); gr.addColorStop(0.7, '#CBD5E1'); gr.addColorStop(1, '#94A3B8');
        g.fillStyle = gr; g.fillRect(0, 0, w, h);
        const spot = g.createRadialGradient(w * 0.5, h * 0.35, 10, w * 0.5, h * 0.35, w * 0.65);
        spot.addColorStop(0, 'rgba(255,255,255,0.65)'); spot.addColorStop(1, 'rgba(255,255,255,0)');
        g.fillStyle = spot; g.fillRect(0, 0, w, h);
      }
    },
    {
      id: 'st_royal', name: 'Royal Gold', css: 'linear-gradient(135deg,#7C2D12,#F59E0B)',
      draw: (g, w, h) => {
        const gr = g.createLinearGradient(0, 0, w, h);
        gr.addColorStop(0, '#450A0A'); gr.addColorStop(0.55, '#9A3412'); gr.addColorStop(1, '#D97706');
        g.fillStyle = gr; g.fillRect(0, 0, w, h);
      }
    },
    {
      id: 'st_pastel', name: 'Pastel Mint', css: 'linear-gradient(135deg,#CCFBF1,#E0E7FF)',
      draw: (g, w, h) => {
        const gr = g.createLinearGradient(0, 0, w, h);
        gr.addColorStop(0, '#CCFBF1'); gr.addColorStop(0.5, '#E0F2FE'); gr.addColorStop(1, '#EDE9FE');
        g.fillStyle = gr; g.fillRect(0, 0, w, h);
      }
    },
    {
      id: 'st_sunset', name: 'Warm Sunset', css: 'linear-gradient(135deg,#F97316,#EC4899)',
      draw: (g, w, h) => {
        const gr = g.createLinearGradient(0, 0, w, h);
        gr.addColorStop(0, '#FB923C'); gr.addColorStop(0.55, '#F43F5E'); gr.addColorStop(1, '#4C1D95');
        g.fillStyle = gr; g.fillRect(0, 0, w, h);
      }
    }
  ];

  let bgBuilt = false;
  function buildProBgStudio() {
    const body = HUB.ensureToolView(
      'pro_bg_studio',
      'BG Remove & Change Studio',
      'Remove BG + Passport Solid Colors, Custom Picker & Built-in Studio Backgrounds',
      'BG रिमूव और चेंज स्टूडियो',
      'बैकग्राउंड हटाएं + पासपोर्ट कलर, कस्टम कलर और यूनिक स्टूडियो बैकग्राउंड'
    );
    if (bgBuilt) return;
    bgBuilt = true;

    body.innerHTML = `
      <div class="card-box">
        <label class="dropzone" for="pbgInput">
          <span class="dz-ic">🎨</span>
          <span class="dz-main" id="pbgLbl">Tap to Choose Photo</span>
          <span class="dz-sub">Best for passport photos, products, logos &amp; clean backgrounds</span>
        </label>
        <input type="file" id="pbgInput" class="hidden-input" accept="image/*" />
      </div>

      <div id="pbgWork" style="display:none;">
        <div class="card-box">
          <div class="preview-box checkerboard" style="touch-action:none;">
            <canvas id="pbgCanvas"></canvas>
          </div>
          <div class="row" style="margin-bottom:8px;">
            <button type="button" class="btn sm active" id="pbgModeOuter">Outer BG</button>
            <button type="button" class="btn sm" id="pbgModeAll">All Match</button>
            <button type="button" class="btn sm" id="pbgBrushErase">🧽 Erase</button>
            <button type="button" class="btn sm" id="pbgBrushRest">🖌️ Restore</button>
          </div>
          <div class="row" style="margin-bottom:8px;">
            <div style="flex:1;">
              <div class="label"><span>Tolerance</span><span id="pbgTolV">42</span></div>
              <input type="range" id="pbgTol" min="5" max="125" value="42" />
            </div>
            <div style="flex:1;">
              <div class="label"><span>Edge Smooth</span><span id="pbgFthV">18</span></div>
              <input type="range" id="pbgFth" min="0" max="60" value="18" />
            </div>
          </div>
          <div class="row" style="margin-bottom:8px;">
            <button type="button" class="btn sm active" id="pbgAutoCol">Auto Detect BG</button>
            <span style="font-size:11px;color:#94A3B8;text-align:right;flex:0.6;">Remove Color:</span>
            <input type="color" id="pbgRemCol" value="#FFFFFF" style="max-width:44px;height:30px;border:1px solid #334155;border-radius:7px;background:none;" />
          </div>

          <div class="label"><span>Change Background (Solid / Unique Studio BGs)</span></div>
          <div class="bg-swatch-row" id="pbgSwatches"></div>

          <div class="row" style="margin:6px 0 10px;">
            <span style="font-size:11.5px;font-weight:700;color:#CBD5E1;">Custom BG Color:</span>
            <input type="color" id="pbgCustomBg" value="#2563EB" style="max-width:52px;height:32px;border:1px solid #334155;border-radius:8px;background:none;" />
            <button type="button" class="btn sm" id="pbgResetBrush">↺ Reset Brush</button>
          </div>

          <div class="field">
            <input type="text" id="pbgName" class="input" value="intradoc_bg_studio" />
          </div>
          <div class="row">
            <button type="button" class="btn primary" id="pbgDlPng">⬇️ Save PNG</button>
            <button type="button" class="btn orange" id="pbgDlJpg">📷 Save JPG</button>
            <button type="button" class="btn teal" id="pbgShare">📤 Share</button>
          </div>
        </div>
      </div>
    `;

    const el = id => document.getElementById(id);
    let srcImg = null, fgCanvas = null, origScaled = null;
    let remMode = 'outer', autoCol = true, brushMode = 'none', selectedBg = 'white', customBgHex = '#2563EB';
    let painting = false;

    const swWrap = el('pbgSwatches');
    swWrap.innerHTML = STUDIO_BGS.map(b =>
      `<button type="button" class="bg-chip ${b.id === selectedBg ? 'active' : ''}" data-bgid="${b.id}" style="background:${b.css};">${b.name}</button>`
    ).join('');
    swWrap.querySelectorAll('[data-bgid]').forEach(b => b.onclick = () => {
      selectedBg = b.dataset.bgid;
      swWrap.querySelectorAll('[data-bgid]').forEach(x => x.classList.toggle('active', x === b));
      compositeBgPreview();
    });

    function rebuildCutout() {
      if (!srcImg) return;
      const { canvas: cutC } = IDOC.removeSolidBgOnCanvas(
        srcImg, 900, remMode, autoCol, el('pbgRemCol').value,
        Number(el('pbgTol').value), Number(el('pbgFth').value)
      );
      fgCanvas = cutC;
      origScaled = document.createElement('canvas');
      origScaled.width = cutC.width; origScaled.height = cutC.height;
      origScaled.getContext('2d').drawImage(srcImg, 0, 0, cutC.width, cutC.height);
      compositeBgPreview();
    }

    function compositeBgPreview(targetC = el('pbgCanvas')) {
      if (!fgCanvas) return;
      targetC.width = fgCanvas.width; targetC.height = fgCanvas.height;
      const g = targetC.getContext('2d');
      g.clearRect(0, 0, targetC.width, targetC.height);
      if (selectedBg === 'custom') {
        g.fillStyle = customBgHex;
        g.fillRect(0, 0, targetC.width, targetC.height);
      } else {
        const bgObj = STUDIO_BGS.find(x => x.id === selectedBg);
        if (bgObj && bgObj.draw) bgObj.draw(g, targetC.width, targetC.height);
      }
      g.drawImage(fgCanvas, 0, 0);
    }

    el('pbgInput').onchange = async e => {
      const f = e.target.files?.[0];
      if (!f) return;
      srcImg = await IDOC.loadFileAsImage(f);
      el('pbgLbl').textContent = `${f.name} (${srcImg.width}×${srcImg.height})`;
      el('pbgName').value = IDOC.baseNameNoExt(f.name) + '_bg';
      el('pbgWork').style.display = 'block';
      rebuildCutout();
      e.target.value = '';
    };

    const setBrush = m => {
      brushMode = brushMode === m ? 'none' : m;
      el('pbgBrushErase').classList.toggle('active', brushMode === 'erase');
      el('pbgBrushRest').classList.toggle('active', brushMode === 'restore');
      if (brushMode !== 'none') IDOC.showToast(brushMode === 'erase' ? 'Touch photo to erase extra BG' : 'Touch photo to restore subject');
    };
    el('pbgModeOuter').onclick = () => { remMode = 'outer'; el('pbgModeOuter').classList.add('active'); el('pbgModeAll').classList.remove('active'); rebuildCutout(); };
    el('pbgModeAll').onclick = () => { remMode = 'all'; el('pbgModeAll').classList.add('active'); el('pbgModeOuter').classList.remove('active'); rebuildCutout(); };
    el('pbgBrushErase').onclick = () => setBrush('erase');
    el('pbgBrushRest').onclick = () => setBrush('restore');
    el('pbgTol').oninput = e => { el('pbgTolV').textContent = e.target.value; rebuildCutout(); };
    el('pbgFth').oninput = e => { el('pbgFthV').textContent = e.target.value; rebuildCutout(); };
    el('pbgAutoCol').onclick = () => { autoCol = true; el('pbgAutoCol').classList.add('active'); rebuildCutout(); };
    el('pbgRemCol').oninput = () => { autoCol = false; el('pbgAutoCol').classList.remove('active'); rebuildCutout(); };
    el('pbgCustomBg').oninput = e => {
      customBgHex = e.target.value;
      selectedBg = 'custom';
      swWrap.querySelectorAll('[data-bgid]').forEach(x => x.classList.remove('active'));
      compositeBgPreview();
    };
    el('pbgResetBrush').onclick = () => rebuildCutout();

    // Direct touch-up brush on preview canvas
    const pvCanvas = el('pbgCanvas');
    const dabAt = e => {
      if (!fgCanvas || brushMode === 'none') return;
      const r = pvCanvas.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * fgCanvas.width;
      const y = ((e.clientY - r.top) / r.height) * fgCanvas.height;
      const rad = Math.max(12, Math.round(fgCanvas.width * 0.032));
      const g = fgCanvas.getContext('2d');
      g.save();
      if (brushMode === 'erase') {
        g.globalCompositeOperation = 'destination-out';
        g.fillStyle = '#000';
        g.beginPath(); g.arc(x, y, rad, 0, Math.PI * 2); g.fill();
      } else if (origScaled) {
        g.beginPath(); g.arc(x, y, rad, 0, Math.PI * 2); g.clip();
        g.drawImage(origScaled, 0, 0);
      }
      g.restore();
      compositeBgPreview();
    };
    pvCanvas.addEventListener('pointerdown', e => { if (brushMode === 'none') return; pvCanvas.setPointerCapture(e.pointerId); painting = true; dabAt(e); });
    pvCanvas.addEventListener('pointermove', e => { if (painting) dabAt(e); });
    pvCanvas.addEventListener('pointerup', () => { painting = false; });

    async function exportBg(fmt) {
      if (!fgCanvas) return null;
      const c = document.createElement('canvas');
      compositeBgPreview(c);
      if (fmt === 'image/jpeg' && selectedBg === 'trans') {
        const j = document.createElement('canvas'); j.width = c.width; j.height = c.height;
        const jg = j.getContext('2d'); jg.fillStyle = '#FFFFFF'; jg.fillRect(0, 0, j.width, j.height); jg.drawImage(c, 0, 0);
        return await new Promise(res => j.toBlob(res, 'image/jpeg', 0.94));
      }
      return await new Promise(res => c.toBlob(res, fmt, 0.94));
    }

    el('pbgDlPng').onclick = async () => { const b = await exportBg('image/png'); if (b) IDOC.downloadBlob(b, IDOC.cleanName(el('pbgName').value, 'bg_photo') + '.png'); };
    el('pbgDlJpg').onclick = async () => { const b = await exportBg('image/jpeg'); if (b) IDOC.downloadBlob(b, IDOC.cleanName(el('pbgName').value, 'bg_photo') + '.jpg'); };
    el('pbgShare').onclick = async () => {
      const fmt = selectedBg === 'trans' ? 'image/png' : 'image/jpeg';
      const ext = fmt === 'image/png' ? 'png' : 'jpg';
      const b = await exportBg(fmt);
      if (b) IDOC.shareOrDownload(b, IDOC.cleanName(el('pbgName').value, 'bg_photo') + '.' + ext, fmt);
    };
  }

  HUB.registerPack('resize-bg-pack', {
    open(toolId) {
      if (toolId === 'pro_resize') {
        buildProResize();
        document.getElementById('view_pro_resize')?.classList.add('active');
      } else if (toolId === 'pro_bg_studio') {
        buildProBgStudio();
        document.getElementById('view_pro_bg_studio')?.classList.add('active');
      }
    }
  });
})();
