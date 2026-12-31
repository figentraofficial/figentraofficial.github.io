/* IntraEdit Pack 5A — packs/security-tech-pack.js
 * Security, Privacy & Tech Creator Studio
 * 1. 36+ OTP / Privacy Blur & Censor Shapes (Start–End Timing, Blur/Mosaic/Frost/Solid/Glitch/Lock, Keyframe Tracking)
 * 2. 2x / 3x Zoom Magnifier Spotlight (Live Zoom Lens + Draggable/Keyframeable + Bake for Export)
 * 3. 24+ Animated Mobile & Device Frames (iPhone Pro, Android, Gaming RGB, Laptop, Tablet, Browser, Reels, YT, CRT)
 *    - Transparent screen cutout + Color/Glow Customizer + 1-Tap Auto-Fit Video Inside Frame + Animations
 */
(() => {
  'use strict';
  const IE = window.IE;
  const HUB = window.IE_HUB;
  if (!IE || !HUB) return;

  /* ==================== 1. STYLES ==================== */
  const css = document.createElement('style');
  css.textContent = `
    .stx-tabs { display:flex; gap:5px; margin-bottom:7px; overflow-x:auto; scrollbar-width:none; }
    .stx-tabs::-webkit-scrollbar { display:none; }
    .stx-tab { height:30px; padding:0 10px; border-radius:8px; border:1px solid #28344A; background:#1B2436; color:#94A3B8; font-size:11px; font-weight:800; cursor:pointer; white-space:nowrap; flex-shrink:0; }
    .stx-tab.active { background:#14B8A6; border-color:#14B8A6; color:#042F2E; }
    .stx-grid-wrap { position:relative; max-height:165px; overflow-y:auto; padding-right:2px; }
    .stx-grid-4 { display:grid; grid-template-columns:repeat(4,1fr); gap:6px; }
    .stx-grid-3 { display:grid; grid-template-columns:repeat(3,1fr); gap:6px; }
    .stx-card { position:relative; background:#1B2436; border:1px solid #2D3B52; border-radius:9px; padding:6px 4px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:3px; cursor:pointer; min-height:60px; overflow:hidden; text-align:center; color:#F8FAFC; }
    .stx-card.active { border-color:#14B8A6; background:#16313A; }
    .stx-card img { max-width:92%; max-height:36px; object-fit:contain; }
    .stx-nm { font-size:9px; color:#CBD5E1; font-weight:700; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:100%; }
  `;
  document.head.appendChild(css);

  const svgUrl = (vb, body) => 'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vb}">${body}</svg>`);

  /* ==================== 2. 36+ OTP & PRIVACY BLUR / CENSOR PRESETS ==================== */
  const OTP_BLURS = [
    // Core Native Blur (Exports 100% Real Blur in Video!)
    { id:'ob_1', cat:'blur', name:'OTP Strip Blur', mode:'blur', shape:'rect', strength:18, aspect:3.2, size:14 },
    { id:'ob_2', cat:'blur', name:'Phone No. Blur', mode:'blur', shape:'pill', strength:18, aspect:3.4, size:13 },
    { id:'ob_3', cat:'blur', name:'Face Circle Blur', mode:'blur', shape:'circle', strength:16, aspect:1.0, size:26 },
    { id:'ob_4', cat:'blur', name:'Card Box Blur', mode:'blur', shape:'rounded', strength:18, aspect:1.6, size:28 },
    { id:'ob_5', cat:'blur', name:'Soft Mist Blur', mode:'blur', shape:'pill', strength:11, aspect:2.2, size:18 },
    { id:'ob_6', cat:'blur', name:'Heavy Ultra Blur', mode:'blur', shape:'rounded', strength:28, aspect:2.0, size:22 },
    { id:'ob_7', cat:'blur', name:'Address Block', mode:'blur', shape:'rect', strength:20, aspect:2.4, size:24 },
    { id:'ob_8', cat:'blur', name:'Chat Line Blur', mode:'blur', shape:'pill', strength:16, aspect:4.0, size:11 },
    { id:'ob_9', cat:'blur', name:'Password Bar', mode:'blur', shape:'rect', strength:22, aspect:3.6, size:12 },
    { id:'ob_10', cat:'blur', name:'UPI ID Blur', mode:'blur', shape:'pill', strength:20, aspect:3.0, size:13 },
    // Mosaic / Pixelate
    { id:'ob_11', cat:'mosaic', name:'Face Mosaic', mode:'mosaic', shape:'circle', strength:14, aspect:1.0, size:26 },
    { id:'ob_12', cat:'mosaic', name:'OTP Pixel Bar', mode:'mosaic', shape:'rect', strength:12, aspect:3.2, size:14 },
    { id:'ob_13', cat:'mosaic', name:'Fine Pixel Box', mode:'mosaic', shape:'rounded', strength:8, aspect:1.8, size:24 },
    { id:'ob_14', cat:'mosaic', name:'Chunky Mosaic', mode:'mosaic', shape:'rect', strength:20, aspect:2.2, size:24 },
    { id:'ob_15', cat:'mosaic', name:'ID Strip Pixel', mode:'mosaic', shape:'pill', strength:11, aspect:3.5, size:12 },
    { id:'ob_16', cat:'mosaic', name:'License Plate', mode:'mosaic', shape:'rect', strength:10, aspect:3.8, size:13 },
    { id:'ob_17', cat:'mosaic', name:'Eyes Pixel Bar', mode:'mosaic', shape:'rect', strength:10, aspect:3.4, size:11 },
    { id:'ob_18', cat:'mosaic', name:'Full Doc Mosaic', mode:'mosaic', shape:'rounded', strength:16, aspect:1.4, size:38 },
    // Frosted Glass & Redact Bars
    { id:'ob_19', cat:'frost', name:'Frost Glass Pill', mode:'frost', shape:'pill', strength:18, aspect:2.6, size:16 },
    { id:'ob_20', cat:'frost', name:'Frost Card Box', mode:'frost', shape:'rounded', strength:20, aspect:1.7, size:26 },
    { id:'ob_21', cat:'frost', name:'Frost Circle', mode:'frost', shape:'circle', strength:16, aspect:1.0, size:24 },
    { id:'ob_22', cat:'frost', name:'Black Redact', mode:'solid', shape:'rect', strength:20, aspect:3.0, size:14 },
    { id:'ob_23', cat:'frost', name:'Eyes Censor Bar', mode:'solid', shape:'rect', strength:20, aspect:3.8, size:10 },
    { id:'ob_24', cat:'frost', name:'Dark Pill Cover', mode:'solid', shape:'pill', strength:20, aspect:2.8, size:14 },
    { id:'ob_25', cat:'frost', name:'Dark Circle Mask', mode:'solid', shape:'circle', strength:20, aspect:1.0, size:24 },
    { id:'ob_26', cat:'frost', name:'Rounded Redact', mode:'solid', shape:'rounded', strength:20, aspect:2.0, size:22 },
    // Styled Privacy Badges, Glitch & Lock Covers (SVG Stickers — 100% Export Safe)
    { id:'ob_27', cat:'cover', name:'HIDDEN Lock Bar', aspect:2.8, size:18, src:svgUrl('220 76', '<rect x="4" y="6" width="212" height="64" rx="14" fill="#0F172A" stroke="#38BDF8" stroke-width="4"/><text x="110" y="47" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="24" fill="#38BDF8">🔒 HIDDEN</text>') },
    { id:'ob_28', cat:'cover', name:'PRIVATE Red Tag', aspect:2.8, size:18, src:svgUrl('220 76', '<rect x="4" y="6" width="212" height="64" rx="12" fill="#7F1D1D" stroke="#FCA5A5" stroke-width="4"/><text x="110" y="47" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="24" fill="#FFFFFF">PRIVATE</text>') },
    { id:'ob_29', cat:'cover', name:'OTP **** Cover', aspect:3.0, size:16, src:svgUrl('220 70', '<rect x="4" y="6" width="212" height="58" rx="29" fill="#1E293B" stroke="#FACC15" stroke-width="4"/><text x="110" y="46" text-anchor="middle" font-family="monospace" font-weight="900" font-size="28" fill="#FACC15">● ● ● ● ● ●</text>') },
    { id:'ob_30', cat:'cover', name:'CENSORED Tape', aspect:3.0, size:16, src:svgUrl('220 70', '<rect x="4" y="8" width="212" height="54" fill="#FACC15" stroke="#000" stroke-width="5"/><text x="110" y="44" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="24" fill="#000000">CENSORED</text>') },
    { id:'ob_31', cat:'cover', name:'RGB Glitch Hide', aspect:3.0, size:16, src:svgUrl('220 66', '<rect x="4" y="10" width="206" height="44" rx="6" fill="#06B6D4"/><rect x="10" y="14" width="206" height="44" rx="6" fill="#EF4444"/><rect x="7" y="12" width="206" height="44" rx="6" fill="#0F172A"/>') },
    { id:'ob_32', cat:'cover', name:'Cyber Scan Hide', aspect:2.8, size:17, src:svgUrl('220 72', '<rect x="4" y="6" width="212" height="60" rx="8" fill="#0B1120" stroke="#22D3EE" stroke-width="3"/><g fill="#22D3EE" opacity="0.65"><rect x="16" y="18" width="188" height="6"/><rect x="16" y="32" width="150" height="6"/><rect x="16" y="46" width="172" height="6"/></g>') },
    { id:'ob_33', cat:'cover', name:'Emoji Face Hide', aspect:1.0, size:26, src:svgUrl('120 120', '<circle cx="60" cy="60" r="54" fill="#FACC15" stroke="#78350F" stroke-width="5"/><rect x="20" y="42" width="34" height="22" rx="6" fill="#0F172A"/><rect x="66" y="42" width="34" height="22" rx="6" fill="#0F172A"/><line x1="54" y1="50" x2="66" y2="50" stroke="#0F172A" stroke-width="5"/><path d="M40 82 Q60 96 80 82" stroke="#0F172A" stroke-width="6" fill="none" stroke-linecap="round"/>') },
    { id:'ob_34', cat:'cover', name:'Shield Blur Badge', aspect:1.0, size:24, src:svgUrl('120 130', '<path d="M60 8 L108 26 L100 84 Q80 114 60 122 Q40 114 20 84 L12 26 Z" fill="#0F172A" stroke="#14B8A6" stroke-width="6"/><text x="60" y="76" text-anchor="middle" font-size="38">🛡️</text>') },
    { id:'ob_35', cat:'cover', name:'No-Leak Tape', aspect:3.0, size:16, src:svgUrl('220 70', '<rect x="4" y="8" width="212" height="54" rx="10" fill="#18181B" stroke="#EF4444" stroke-width="4" stroke-dasharray="10,6"/><text x="110" y="43" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="21" fill="#FCA5A5">CONFIDENTIAL</text>') },
    { id:'ob_36', cat:'cover', name:'Soft Smoke Oval', aspect:2.0, size:24, src:svgUrl('200 100', '<defs><radialGradient id="smk"><stop offset="0%" stop-color="#0B0F19" stop-opacity="0.98"/><stop offset="68%" stop-color="#1E293B" stop-opacity="0.88"/><stop offset="100%" stop-color="#0B0F19" stop-opacity="0"/></radialGradient></defs><ellipse cx="100" cy="50" rx="96" ry="46" fill="url(#smk)"/>') }
  ];

  /* ==================== 3. 2x / 3x ZOOM MAGNIFIER SPOTLIGHT ENGINE ==================== */
  const MAG_PRESETS = [
    { id:'mag_c2', name:'Circle 2x', shape:'circle', zoom:2.0, border:'#38BDF8', aspect:1.0, size:34 },
    { id:'mag_c3', name:'Circle 3x', shape:'circle', zoom:3.0, border:'#FACC15', aspect:1.0, size:36 },
    { id:'mag_r2', name:'Rounded 2x', shape:'rounded', zoom:2.0, border:'#FFFFFF', aspect:1.5, size:32 },
    { id:'mag_r3', name:'Rounded 3x', shape:'rounded', zoom:3.0, border:'#EF4444', aspect:1.5, size:34 },
    { id:'mag_p2', name:'Pill Zoom 2x', shape:'pill', zoom:2.2, border:'#14B8A6', aspect:2.2, size:26 },
    { id:'mag_s2', name:'Square 2.5x', shape:'rect', zoom:2.5, border:'#A855F7', aspect:1.0, size:34 }
  ];

  function drawMagnifierLens(g, W, H, magItem, t, srcEl) {
    if (!magItem || !srcEl || !(srcEl.videoWidth || srcEl.naturalWidth)) return;
    const kf = IE.evalKeyframes(magItem, Math.max(0, t - magItem.start));
    const cx = (kf.x / 100) * W, cy = (kf.y / 100) * H;
    const baseSz = (magItem.size / 100) * Math.min(W, H);
    const bw = baseSz * (magItem.aspect || 1), bh = baseSz;
    const zm = Math.max(1.2, Math.min(4.0, magItem.magZoom || 2.0));
    const sw = srcEl.videoWidth || srcEl.naturalWidth, sh = srcEl.videoHeight || srcEl.naturalHeight;
    const sc = Math.min(W / sw, H / sh), dw = sw * sc, dh = sh * sc;
    const imgX = (W - dw) / 2, imgY = (H - dh) / 2;
    const relX = (cx - imgX) / Math.max(1, dw), relY = (cy - imgY) / Math.max(1, dh);
    const srcW = (bw / (dw * zm)) * sw, srcH = (bh / (dh * zm)) * sh;
    const sx = Math.max(0, Math.min(sw - srcW, relX * sw - srcW / 2));
    const sy = Math.max(0, Math.min(sh - srcH, relY * sh - srcH / 2));

    const trace = () => {
      g.beginPath();
      if (magItem.magShape === 'circle') g.ellipse(0, 0, bw / 2, bh / 2, 0, 0, Math.PI * 2);
      else if (magItem.magShape === 'pill') { if (g.roundRect) g.roundRect(-bw / 2, -bh / 2, bw, bh, bh / 2); else g.rect(-bw / 2, -bh / 2, bw, bh); }
      else if (magItem.magShape === 'rounded') { if (g.roundRect) g.roundRect(-bw / 2, -bh / 2, bw, bh, 18); else g.rect(-bw / 2, -bh / 2, bw, bh); }
      else g.rect(-bw / 2, -bh / 2, bw, bh);
    };

    g.save();
    g.translate(cx, cy);
    g.rotate((kf.rotate || 0) * Math.PI / 180);
    g.save();
    g.shadowColor = 'rgba(0,0,0,0.75)'; g.shadowBlur = 18; g.shadowOffsetY = 6;
    trace(); g.fillStyle = '#000'; g.fill();
    g.restore();

    g.save();
    trace(); g.clip();
    g.drawImage(srcEl, sx, sy, Math.max(4, srcW), Math.max(4, srcH), -bw / 2, -bh / 2, bw, bh);
    g.restore();

    trace();
    g.strokeStyle = magItem.magBorder || '#38BDF8';
    g.lineWidth = Math.max(3, W * 0.008);
    g.stroke();

    // Small Zoom Badge (2x / 3x)
    g.fillStyle = magItem.magBorder || '#38BDF8';
    g.beginPath();
    if (g.roundRect) g.roundRect(bw / 2 - 36, -bh / 2 - 12, 34, 18, 9); else g.rect(bw / 2 - 36, -bh / 2 - 12, 34, 18);
    g.fill();
    g.fillStyle = '#0B0F19'; g.font = '900 10px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(zm.toFixed(1).replace('.0', '') + 'x', bw / 2 - 19, -bh / 2 - 3);
    g.restore();
  }

  // Hook syncMonitor so live Magnifier Spotlight renders zoomed video/photo in real time!
  const _prevSync = IE.getSyncMonitor();
  IE.setSyncMonitor(function (forceSeek = false) {
    _prevSync(forceSeek);
    const st = IE.state;
    const mags = st.stickers.filter(s => s.isMagnifier && !s.hidden && st.currentTime >= s.start && st.currentTime <= s.start + s.duration);
    if (!mags.length) return;
    const fxC = document.getElementById('overlayFxCanvas');
    if (!fxC) return;
    const sched = IE.getClipSchedule();
    const act = sched.find(e => st.currentTime >= e.start && st.currentTime < e.end) || sched[sched.length - 1];
    let srcEl = null;
    if (act) {
      const m = IE.mediaPool.get(act.clip.mediaId);
      if (m?.type === 'video' && IE.videoPlayer.readyState >= 2) srcEl = IE.videoPlayer;
      else if (m?.imgEl) srcEl = m.imgEl;
    }
    if (!srcEl) return;
    const g = fxC.getContext('2d');
    mags.forEach(mag => drawMagnifierLens(g, fxC.width, fxC.height, mag, st.currentTime, srcEl));
  });

  function bakeMagnifierForExport(magItem) {
    const sched = IE.getClipSchedule();
    const act = sched.find(e => IE.state.currentTime >= e.start && IE.state.currentTime < e.end) || sched[sched.length - 1];
    let srcEl = null;
    if (act) {
      const m = IE.mediaPool.get(act.clip.mediaId);
      if (m?.type === 'video' && IE.videoPlayer.readyState >= 2) srcEl = IE.videoPlayer;
      else if (m?.imgEl) srcEl = m.imgEl;
    }
    if (!srcEl) { IE.showToast('Play or load a clip first'); return; }
    const r = IE.RATIOS[IE.state.ratio] || IE.RATIOS['9:16'];
    const c = document.createElement('canvas');
    const sc = Math.min(720 / r.w, 720 / r.h);
    c.width = Math.round(r.w * sc); c.height = Math.round(r.h * sc);
    const g = c.getContext('2d');
    const tmp = { ...magItem, x: 50, y: 50 };
    drawMagnifierLens(g, c.width, c.height, tmp, IE.state.currentTime, srcEl);
    // Tight crop around center lens
    const baseSz = (magItem.size / 100) * Math.min(c.width, c.height);
    const bw = Math.round(baseSz * (magItem.aspect || 1)) + 36, bh = Math.round(baseSz) + 36;
    const out = document.createElement('canvas'); out.width = bw; out.height = bh;
    out.getContext('2d').drawImage(c, (c.width - bw) / 2, (c.height - bh) / 2, bw, bh, 0, 0, bw, bh);
    magItem.src = out.toDataURL('image/png');
    IE.pushUndo(); IE.syncMonitor(false);
    IE.showToast('Magnifier snapshot baked for Video Export!');
  }

  /* ==================== 4. 24 ANIMATED MOBILE & DEVICE FRAMES (TRANSPARENT CUTOUTS) ==================== */
  function makePhoneFrameSvg(bezelCol, accentCol, style) {
    // Uses evenodd path so the inner screen is 100% transparent!
    const inner = 'M28,26 h244 a24,24 0 0 1 24,24 v496 a24,24 0 0 1 -24,24 h-244 a24,24 0 0 1 -24,-24 v-496 a24,24 0 0 1 24,-24 z';
    const outer = 'M36,6 h228 a34,34 0 0 1 34,34 v516 a34,34 0 0 1 -34,34 h-228 a34,34 0 0 1 -34,-34 v-516 a34,34 0 0 1 34,-34 z';
    let extra = '';
    if (style === 'island') extra = `<rect x="112" y="34" width="76" height="16" rx="8" fill="#090D16"/>`;
    else if (style === 'punch') extra = `<circle cx="150" cy="40" r="7" fill="#090D16" stroke="${accentCol}" stroke-width="1.5"/>`;
    else if (style === 'notch') extra = `<path d="M98,26 h104 v14 a12,12 0 0 1 -12,12 h-80 a12,12 0 0 1 -12,-12 z" fill="${bezelCol}"/>`;
    else if (style === 'gaming') extra = `<path d="M18,80 L8,110 L8,190 L18,220 M282,80 L292,110 L292,190 L282,220" stroke="${accentCol}" stroke-width="5" fill="none"/><rect x="114" y="34" width="72" height="12" rx="6" fill="${accentCol}"/>`;
    else if (style === 'reels') extra = `<rect x="112" y="34" width="76" height="14" rx="7" fill="#090D16"/><text x="258" y="420" font-size="22" fill="#FFF">❤️</text><text x="258" y="460" font-size="22" fill="#FFF">💬</text><text x="258" y="500" font-size="22" fill="#FFF">➤</text>`;
    else if (style === 'live') extra = `<rect x="34" y="38" width="58" height="22" rx="6" fill="#DC2626"/><text x="63" y="53" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="12" fill="#FFF">● LIVE</text>`;
    return svgUrl('300 596',
      `<path d="${outer} ${inner}" fill="${bezelCol}" fill-rule="evenodd" stroke="${accentCol}" stroke-width="4"/>
       <rect x="296" y="130" width="4" height="58" rx="2" fill="${accentCol}"/>
       <rect x="0" y="110" width="4" height="44" rx="2" fill="${accentCol}"/>
       <rect x="0" y="166" width="4" height="44" rx="2" fill="${accentCol}"/>
       <rect x="108" y="556" width="84" height="5" rx="2.5" fill="#FFFFFF" opacity="0.65"/>
       ${extra}`
    );
  }

  function makeWideDeviceSvg(bezelCol, accentCol, kind) {
    if (kind === 'laptop') {
      const outer = 'M36,16 h328 a16,16 0 0 1 16,16 v200 h-360 v-200 a16,16 0 0 1 16,-16 z';
      const inner = 'M50,32 h300 v182 h-300 z';
      return svgUrl('400 264', `<path d="${outer} ${inner}" fill="${bezelCol}" fill-rule="evenodd" stroke="${accentCol}" stroke-width="3"/><circle cx="200" cy="24" r="3.5" fill="${accentCol}"/><path d="M6,232 h388 l-14,22 a8,8 0 0 1 -7,4 h-346 a8,8 0 0 1 -7,-4 z" fill="${accentCol}"/><rect x="164" y="232" width="72" height="7" rx="3" fill="${bezelCol}"/>`);
    }
    if (kind === 'tablet') {
      const outer = 'M14,14 h372 a22,22 0 0 1 22,22 v218 a22,22 0 0 1 -22,22 h-372 a22,22 0 0 1 -22,-22 v-218 a22,22 0 0 1 22,-22 z';
      const inner = 'M36,30 h328 v210 h-328 z';
      return svgUrl('400 270', `<path d="M18,10 h364 a20,20 0 0 1 20,20 v210 a20,20 0 0 1 -20,20 h-364 a20,20 0 0 1 -20,-20 v-210 a20,20 0 0 1 20,-20 z ${inner}" fill="${bezelCol}" fill-rule="evenodd" stroke="${accentCol}" stroke-width="4"/><circle cx="22" cy="135" r="5" fill="${accentCol}"/>`);
    }
    if (kind === 'browser') {
      const outer = 'M8,8 h384 a12,12 0 0 1 12,12 v236 a12,12 0 0 1 -12,12 h-384 a12,12 0 0 1 -12,-12 v-236 a12,12 0 0 1 12,-12 z';
      const inner = 'M16,44 h368 v212 h-368 z';
      return svgUrl('400 270', `<path d="M12,8 h376 a12,12 0 0 1 12,12 v236 a12,12 0 0 1 -12,12 h-376 a12,12 0 0 1 -12,-12 v-236 a12,12 0 0 1 12,-12 z ${inner}" fill="${bezelCol}" fill-rule="evenodd" stroke="${accentCol}" stroke-width="3"/><circle cx="26" cy="26" r="5" fill="#EF4444"/><circle cx="44" cy="26" r="5" fill="#FACC15"/><circle cx="62" cy="26" r="5" fill="#22C55E"/><rect x="86" y="18" width="230" height="16" rx="8" fill="#0B1120"/>`);
    }
    // YouTube / CRT TV
    const inner = 'M22,22 h356 v196 h-356 z';
    return svgUrl('400 264', `<path d="M12,10 h376 a14,14 0 0 1 14,14 v222 a14,14 0 0 1 -14,14 h-376 a14,14 0 0 1 -14,-14 v-222 a14,14 0 0 1 14,-14 z ${inner}" fill="${bezelCol}" fill-rule="evenodd" stroke="${accentCol}" stroke-width="4"/><rect x="26" y="232" width="348" height="6" rx="3" fill="#334155"/><rect x="26" y="232" width="142" height="6" rx="3" fill="#EF4444"/><circle cx="168" cy="235" r="7" fill="#EF4444"/>`);
  }

  const DEVICE_FRAMES = [
    { id:'df_1', name:'Titanium Pro', anim:'float', aspect:0.503, size:82, src:makePhoneFrameSvg('#18181B','#94A3B8','island') },
    { id:'df_2', name:'Midnight Black', anim:'pop_in', aspect:0.503, size:82, src:makePhoneFrameSvg('#09090B','#334155','island') },
    { id:'df_3', name:'Gold Luxury', anim:'float', aspect:0.503, size:82, src:makePhoneFrameSvg('#451A03','#FACC15','island') },
    { id:'df_4', name:'Silver White', anim:'slide_up', aspect:0.503, size:82, src:makePhoneFrameSvg('#F8FAFC','#94A3B8','island') },
    { id:'df_5', name:'Android Punch', anim:'pop_in', aspect:0.503, size:82, src:makePhoneFrameSvg('#0F172A','#38BDF8','punch') },
    { id:'df_6', name:'Neon Cyan Phone', anim:'pulse', aspect:0.503, size:82, src:makePhoneFrameSvg('#0B1120','#22D3EE','punch') },
    { id:'df_7', name:'Gaming RGB Red', anim:'pulse', aspect:0.503, size:82, src:makePhoneFrameSvg('#18181B','#EF4444','gaming') },
    { id:'df_8', name:'Gaming Cyber', anim:'float', aspect:0.503, size:82, src:makePhoneFrameSvg('#1E1B4B','#A855F7','gaming') },
    { id:'df_9', name:'Reels UI Phone', anim:'slide_up', aspect:0.503, size:84, src:makePhoneFrameSvg('#0F172A','#EC4899','reels') },
    { id:'df_10', name:'LIVE Stream', anim:'pop_in', aspect:0.503, size:84, src:makePhoneFrameSvg('#09090B','#EF4444','live') },
    { id:'df_11', name:'Classic Notch', anim:'float', aspect:0.503, size:82, src:makePhoneFrameSvg('#1E293B','#64748B','notch') },
    { id:'df_12', name:'Emerald Phone', anim:'float', aspect:0.503, size:82, src:makePhoneFrameSvg('#064E3B','#4ADE80','punch') },
    { id:'df_13', name:'Rose Pink Phone', anim:'float', aspect:0.503, size:82, src:makePhoneFrameSvg('#500724','#F472B6','island') },
    { id:'df_14', name:'Sunset Orange', anim:'pop_in', aspect:0.503, size:82, src:makePhoneFrameSvg('#7C2D12','#F97316','island') },
    { id:'df_15', name:'Royal Blue', anim:'slide_up', aspect:0.503, size:82, src:makePhoneFrameSvg('#1E3A8A','#60A5FA','punch') },
    { id:'df_16', name:'Minimal Clean', anim:'none', aspect:0.503, size:82, src:makePhoneFrameSvg('#0F172A','#FFFFFF','none') },
    { id:'df_17', name:'Laptop Pro Dark', anim:'zoom_in', aspect:1.515, size:62, src:makeWideDeviceSvg('#18181B','#94A3B8','laptop') },
    { id:'df_18', name:'Laptop Silver', anim:'float', aspect:1.515, size:62, src:makeWideDeviceSvg('#CBD5E1','#475569','laptop') },
    { id:'df_19', name:'Laptop Neon', anim:'pulse', aspect:1.515, size:62, src:makeWideDeviceSvg('#0F172A','#22D3EE','laptop') },
    { id:'df_20', name:'Tablet Pro', anim:'float', aspect:1.48, size:64, src:makeWideDeviceSvg('#1E293B','#94A3B8','tablet') },
    { id:'df_21', name:'Browser Dark', anim:'pop_in', aspect:1.48, size:64, src:makeWideDeviceSvg('#1E293B','#38BDF8','browser') },
    { id:'df_22', name:'Browser Light', anim:'pop_in', aspect:1.48, size:64, src:makeWideDeviceSvg('#E2E8F0','#64748B','browser') },
    { id:'df_23', name:'YouTube Player', anim:'slide_up', aspect:1.515, size:64, src:makeWideDeviceSvg('#0F172A','#EF4444','yt') },
    { id:'df_24', name:'Retro Monitor', anim:'pop_in', aspect:1.515, size:64, src:makeWideDeviceSvg('#292524','#FACC15','yt') }
  ];

  /* ==================== 5. UI: SECURITY & OTP BLUR + MAGNIFIER STUDIO ==================== */
  let secTab = 'blur';

  function renderSecurityBlurStudio(tray, head, bindDone) {
    const sel = IE.state.selected?.track === 'sticker' ? IE.getSelectedItem() : null;
    const draw = () => {
      const curSel = IE.state.selected?.track === 'sticker' ? IE.getSelectedItem() : null;
      const isBlur = curSel && (curSel.privacyMode || curSel.isPrivacyCover);
      const isMag = curSel && curSel.isMagnifier;

      tray.innerHTML = head('🛡️ 36+ OTP/Privacy Blur + 2x/3x Zoom Magnifier') + `
        <div class="stx-tabs" id="secTabs">
          <button class="stx-tab ${secTab === 'blur' ? 'active' : ''}" data-st="blur">Blur (10)</button>
          <button class="stx-tab ${secTab === 'mosaic' ? 'active' : ''}" data-st="mosaic">Mosaic (8)</button>
          <button class="stx-tab ${secTab === 'frost' ? 'active' : ''}" data-st="frost">Frost/Redact (8)</button>
          <button class="stx-tab ${secTab === 'cover' ? 'active' : ''}" data-st="cover">Lock/Glitch (10)</button>
          <button class="stx-tab ${secTab === 'mag' ? 'active' : ''}" data-st="mag">🔍 2x/3x Magnifier</button>
        </div>
        ${(isBlur || isMag) ? `
          <div class="row" style="background:#0B0F19;padding:6px 8px;border-radius:9px;margin-bottom:6px;">
            <div style="flex:1;"><div class="slider-head"><span>Size</span><span id="sbSzV">${curSel.size}%</span></div><input type="range" id="sbSzSl" min="8" max="90" value="${curSel.size}" /></div>
            ${isMag ? `
              <div style="flex:1;"><div class="slider-head"><span>Zoom</span><span id="sbZmV">${(curSel.magZoom || 2).toFixed(1)}x</span></div><input type="range" id="sbZmSl" min="1.4" max="3.5" step="0.1" value="${curSel.magZoom || 2}" /></div>
              <button class="btn sm teal" id="sbBakeMag" title="Bake lens for video export">📌 Bake</button>
            ` : `
              <div style="flex:1;"><div class="slider-head"><span>Power</span><span id="sbPwV">${curSel.blurStrength || 18}</span></div><input type="range" id="sbPwSl" min="4" max="34" value="${curSel.blurStrength || 18}" /></div>
            `}
            <button class="btn sm gold" id="sbKfBtn" title="Track moving OTP/face">◆ Track</button>
          </div>
          <div class="row" style="margin-bottom:6px;">
            <div style="flex:1;"><div class="slider-head"><span>Duration (Start ${IE.fmtTime(curSel.start)})</span><span id="sbDurV">${curSel.duration.toFixed(1)}s</span></div><input type="range" id="sbDurSl" min="0.5" max="60" step="0.5" value="${Math.min(60, curSel.duration)}" /></div>
            <button class="btn sm" id="sbEndVid">Till End</button>
          </div>
        ` : ''}
        <div class="stx-grid-wrap"><div class="stx-grid-4" id="secGrid"></div></div>
      `;

      tray.querySelectorAll('#secTabs .stx-tab').forEach(b => b.onclick = () => { secTab = b.dataset.st; draw(); });

      if (isBlur || isMag) {
        document.getElementById('sbSzSl').oninput = e => { curSel.size = Number(e.target.value); document.getElementById('sbSzV').textContent = curSel.size + '%'; IE.syncMonitor(false); };
        if (document.getElementById('sbPwSl')) document.getElementById('sbPwSl').oninput = e => { curSel.blurStrength = Number(e.target.value); document.getElementById('sbPwV').textContent = curSel.blurStrength; IE.syncMonitor(false); };
        if (document.getElementById('sbZmSl')) document.getElementById('sbZmSl').oninput = e => { curSel.magZoom = Number(e.target.value); document.getElementById('sbZmV').textContent = curSel.magZoom.toFixed(1) + 'x'; IE.syncMonitor(false); };
        if (document.getElementById('sbBakeMag')) document.getElementById('sbBakeMag').onclick = () => bakeMagnifierForExport(curSel);
        document.getElementById('sbDurSl').oninput = e => { curSel.duration = Number(e.target.value); document.getElementById('sbDurV').textContent = curSel.duration.toFixed(1) + 's'; IE.renderTimeline(); IE.syncMonitor(false); };
        document.getElementById('sbEndVid').onclick = () => {
          const tot = Math.max(curSel.start + 1, IE.getTotalDuration());
          curSel.duration = Number((tot - curSel.start).toFixed(2));
          IE.pushUndo(); IE.renderTimeline(); IE.syncMonitor(false); draw();
        };
        document.getElementById('sbKfBtn').onclick = () => {
          const lt = Math.max(0, Math.min(curSel.duration, IE.state.currentTime - curSel.start));
          curSel.keyframes = curSel.keyframes || [];
          curSel.keyframes.push({ t: Number(lt.toFixed(2)), x: curSel.x, y: curSel.y, scale: 1, rotate: curSel.rotation || 0, opacity: curSel.opacity ?? 1 });
          IE.pushUndo(); IE.renderTimeline();
          IE.showToast('Keyframe added ◆ — scrub ahead & drag to track!');
        };
      }

      const g = document.getElementById('secGrid');
      if (secTab === 'mag') {
        g.innerHTML = MAG_PRESETS.map(m => `
          <div class="stx-card" data-mg="${m.id}">
            <div style="width:36px;height:28px;border:2.5px solid ${m.border};border-radius:${m.shape === 'circle' ? '50%' : m.shape === 'pill' ? '99px' : '6px'};display:grid;place-items:center;font-size:11px;font-weight:900;color:${m.border};">${m.zoom}x</div>
            <span class="stx-nm">${m.name}</span>
          </div>`).join('');
        g.querySelectorAll('[data-mg]').forEach(card => card.onclick = () => {
          const m = MAG_PRESETS.find(x => x.id === card.dataset.mg); if (!m) return;
          const emptyLens = svgUrl('120 120', `<rect x="4" y="4" width="112" height="112" rx="${m.shape === 'circle' ? 56 : 16}" fill="none" stroke="${m.border}" stroke-width="5"/>`);
          const it = {
            id: IE.uid('S'), name: '🔍 ' + m.name, src: emptyLens,
            isMagnifier: true, magShape: m.shape, magZoom: m.zoom, magBorder: m.border,
            start: IE.state.currentTime, duration: 4, x: 50, y: 50, size: m.size, aspect: m.aspect,
            opacity: 1, rotation: 0, animation: 'none', animSpeed: 1, keyframes: []
          };
          IE.state.stickers.push(it); IE.selectItem('sticker', it.id);
          IE.pushUndo(); IE.renderTimeline(); IE.syncMonitor(false); draw();
          IE.showToast(m.name + ' added — drag onto area to zoom!');
        });
      } else {
        const list = OTP_BLURS.filter(x => x.cat === secTab);
        g.innerHTML = list.map(o => {
          const vis = o.src
            ? `<img src="${o.src}" alt="${o.name}" />`
            : `<div style="width:42px;height:24px;background:${o.mode === 'solid' ? '#090D16' : o.mode === 'mosaic' ? 'repeating-conic-gradient(#475569 0% 25%,#1E293B 0% 50%) 50%/8px 8px' : o.mode === 'frost' ? 'rgba(226,232,240,0.5)' : 'rgba(148,163,184,0.45)'};border:1px solid #64748B;border-radius:${o.shape === 'circle' ? '50%' : o.shape === 'pill' ? '99px' : '5px'};"></div>`;
          return `<div class="stx-card" data-ob="${o.id}">${vis}<span class="stx-nm">${o.name}</span></div>`;
        }).join('');
        g.querySelectorAll('[data-ob]').forEach(card => card.onclick = () => {
          const o = OTP_BLURS.find(x => x.id === card.dataset.ob); if (!o) return;
          const it = {
            id: IE.uid('S'), name: o.name, src: o.src || '',
            privacyMode: o.mode || null, privacyShape: o.shape || null,
            isPrivacyCover: !!o.src, blurStrength: o.strength || 18,
            start: IE.state.currentTime, duration: 4, x: 50, y: 48,
            size: o.size || 20, aspect: o.aspect || 2.0,
            opacity: 1, rotation: 0, animation: 'none', animSpeed: 1, keyframes: []
          };
          IE.state.stickers.push(it); IE.selectItem('sticker', it.id);
          IE.pushUndo(); IE.renderTimeline(); IE.syncMonitor(false); draw();
          IE.showToast(o.name + ' added — drag over OTP/face!');
        });
      }
      bindDone();
    };
    draw();
    return true;
  }

  /* ==================== 6. UI: 24+ ANIMATED MOBILE & DEVICE FRAMES STUDIO ==================== */
  function renderMobileFramesStudio(tray, head, bindDone) {
    let frameAnim = 'float', fCat = 'all';
    const draw = () => {
      const sel = IE.state.selected?.track === 'sticker' ? IE.getSelectedItem() : null;
      const list = fCat === 'all' ? DEVICE_FRAMES : fCat === 'phone' ? DEVICE_FRAMES.filter(d => d.aspect < 1) : DEVICE_FRAMES.filter(d => d.aspect >= 1);
      tray.innerHTML = head('📱 24+ Animated Mobile & Device Frames') + `
        <div class="row" style="margin-bottom:6px;">
          <button class="btn sm ${fCat === 'all' ? 'active' : ''}" data-fc="all">All (24)</button>
          <button class="btn sm ${fCat === 'phone' ? 'active' : ''}" data-fc="phone">Phones (16)</button>
          <button class="btn sm ${fCat === 'wide' ? 'active' : ''}" data-fc="wide">Laptop/TV (8)</button>
          <button class="btn sm teal full" id="mfFitBtn" title="Shrinks video neatly inside phone frame">📐 Fit Clip Inside</button>
        </div>
        <div class="scroll-row" style="margin-bottom:6px;">
          <span style="font-size:10px;color:#94A3B8;align-self:center;font-weight:800;">ANIM:</span>
          ${[['float','Float'],['pop_in','Pop In'],['slide_up','Slide Up'],['pulse','Pulse'],['zoom_in','Zoom In'],['none','Static']].map(([id, lb]) => `<button class="btn sm ${frameAnim === id ? 'active' : ''}" data-fa="${id}">${lb}</button>`).join('')}
        </div>
        <div class="stx-grid-wrap" style="max-height:155px;">
          <div class="stx-grid-4" id="mfGrid">
            ${list.map(d => `<div class="stx-card" data-df="${d.id}"><img src="${d.src}" alt="${d.name}" /><span class="stx-nm">${d.name}</span></div>`).join('')}
          </div>
        </div>
      `;

      tray.querySelectorAll('[data-fc]').forEach(b => b.onclick = () => { fCat = b.dataset.fc; draw(); });
      tray.querySelectorAll('[data-fa]').forEach(b => b.onclick = () => {
        frameAnim = b.dataset.fa;
        if (sel && sel.isDeviceFrame) { sel.animation = frameAnim; IE.pushUndo(); IE.syncMonitor(false); }
        draw();
      });
      document.getElementById('mfFitBtn').onclick = () => {
        const c = IE.ensureEditableVisual(); if (!c) return;
        c.zoom = 0.78; c.x = 50; c.y = 50;
        if (IE.state.bg.mode === 'blur' && IE.state.bg.blurLevel === 0) IE.state.bg.blurLevel = 3;
        IE.pushUndo(); IE.syncMonitor(false);
        IE.showToast('Video scaled cleanly inside device frame!');
      };
      tray.querySelectorAll('[data-df]').forEach(card => card.onclick = () => {
        const d = DEVICE_FRAMES.find(x => x.id === card.dataset.df); if (!d) return;
        const tot = Math.max(4, IE.getTotalDuration() || 5);
        const it = {
          id: IE.uid('S'), name: '📱 ' + d.name, src: d.src, isDeviceFrame: true,
          start: IE.state.currentTime, duration: Math.min(tot, 10),
          x: 50, y: 50, size: d.size, aspect: d.aspect,
          opacity: 1, rotation: 0, animation: frameAnim, animSpeed: 0.9, keyframes: []
        };
        IE.state.stickers.push(it); IE.selectItem('sticker', it.id);
        IE.pushUndo(); IE.renderTimeline(); IE.syncMonitor(false);
        IE.showToast(d.name + ' added! Tap "Fit Clip Inside" to wrap video');
      });
      bindDone();
    };
    draw();
    return true;
  }

  HUB.registerPack('security-tech-pack', {
    OTP_BLURS, MAG_PRESETS, DEVICE_FRAMES,
    renderTool(toolId, tray, head, bindDone) {
      if (toolId === 'security_blur') return renderSecurityBlurStudio(tray, head, bindDone);
      if (toolId === 'mobile_frames') return renderMobileFramesStudio(tray, head, bindDone);
      return false;
    }
  });
})();
