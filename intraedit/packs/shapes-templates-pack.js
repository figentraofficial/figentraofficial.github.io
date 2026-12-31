/* IntraEdit Pack 6A — packs/shapes-templates-pack.js
 * 1. 42+ PixelLab-Style Pro Shapes & 26+ Unique Vector Arrows (Solid, Multi-Color Gradient, Radial, Angle,
 *    Transparent Outline, Shadow/Neon, Corner Radius, Edge Crop, Photo Fill Inside Shape w/ Zoom/Pan/Rot, Animated Insert)
 * 2. Canva-Style Smart Frame Template Replace & Inside-Frame Adjust Modal (1-Finger Drag, 2-Finger Pinch Zoom, Rotate, Flip,
 *    plus Frame Width/Height/Corner Radius/Border/42 Shape Switcher)
 * 3. 150+ Animated Video + Static Image Templates (8 Categories: Thumbnails/Reels, Global Wedding, Birthday Auto-Calendar,
 *    Business/Grocery, News Desk, ID Cards Front+Back, Festivals, Shayari) + 720+ Hindi Shayaris (6 Topics × 120)
 */
(() => {
  'use strict';
  const IE = window.IE;
  const HUB = window.IE_HUB;
  if (!IE || !HUB) return;

  /* ==================== 1. STYLES ==================== */
  const css = document.createElement('style');
  css.textContent = `
    .sa-tabs { display:flex; gap:4px; overflow-x:auto; scrollbar-width:none; margin-bottom:7px; padding-bottom:2px; }
    .sa-tabs::-webkit-scrollbar { display:none; }
    .sa-tab { height:30px; padding:0 10px; border-radius:8px; border:1px solid #28344A; background:#1B2436; color:#94A3B8; font-size:11px; font-weight:800; cursor:pointer; white-space:nowrap; flex-shrink:0; }
    .sa-tab.active { background:#F97316; border-color:#F97316; color:#FFF; }
    .sa-grid-5 { display:grid; grid-template-columns:repeat(5,1fr); gap:6px; max-height:145px; overflow-y:auto; padding:2px 0; margin-bottom:7px; }
    .sa-tile { background:#1B2436; border:1px solid #2D3B52; border-radius:9px; padding:5px 3px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:3px; cursor:pointer; color:#E2E8F0; }
    .sa-tile.active { border-color:#F97316; background:#2B1F28; color:#FACC15; }
    .sa-tile canvas { width:34px; height:26px; display:block; }
    .sa-tile span { font-size:8.5px; font-weight:700; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:100%; }
    .sa-tp-grid { display:grid; grid-template-columns:repeat(2,1fr); gap:7px; max-height:175px; overflow-y:auto; padding-right:2px; }
    .sa-tp-card { position:relative; background:#1B2436; border:1px solid #2D3B52; border-radius:10px; padding:5px; cursor:pointer; display:flex; flex-direction:column; gap:4px; }
    .sa-tp-card:active { border-color:#F97316; transform:scale(0.985); }
    .sa-tp-prev { width:100%; aspect-ratio:16/10; border-radius:7px; display:flex; flex-direction:column; align-items:center; justify-content:center; padding:6px; text-align:center; position:relative; overflow:hidden; }
    .sa-tp-badge { position:absolute; top:4px; left:4px; background:rgba(15,23,42,0.84); color:#FACC15; font-size:8.5px; font-weight:800; padding:2px 5px; border-radius:5px; }
    .sa-sh-card { background:#1B2436; border:1px solid #2D3B52; border-radius:9px; padding:7px 9px; margin-bottom:6px; }
    .sa-sf-modal { position:fixed; inset:0; background:#0B0F19; display:none; flex-direction:column; z-index:96; }
    .sa-sf-modal.open { display:flex; }
    .sa-sf-stage { flex:1; position:relative; display:flex; align-items:center; justify-content:center; overflow:hidden; touch-action:none; padding:12px; }
    #ieSfCanvas { max-width:94vw; max-height:50dvh; border-radius:8px; touch-action:none; display:block; background-image:linear-gradient(45deg,#334155 25%,transparent 25%),linear-gradient(-45deg,#334155 25%,transparent 25%),linear-gradient(45deg,transparent 75%,#334155 75%),linear-gradient(-45deg,transparent 75%,#334155 75%); background-size:16px 16px; background-position:0 0,0 8px,8px -8px,-8px 0; }
    .sa-sf-hint { position:absolute; top:8px; left:50%; transform:translateX(-50%); background:rgba(15,23,42,0.92); border:1px solid #38BDF8; color:#BAE6FD; padding:4px 11px; border-radius:999px; font-size:10.5px; font-weight:800; pointer-events:none; white-space:nowrap; }
    .sa-sf-dock { background:#121826; border-top:1px solid #28344A; padding:9px 11px; max-height:44dvh; overflow-y:auto; }
  `;
  document.head.appendChild(css);

  /* ==================== 2. 42 PRO SHAPES & 26 UNIQUE ARROWS PATH ENGINE ==================== */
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

  function traceShapePath(g, shape, w, h, cornerPct = 16) {
    const hw = w / 2, hh = h / 2;
    const crPct = Math.max(0, Math.min(50, cornerPct)) / 100;
    const poly = (sides, rot = -Math.PI / 2) => {
      for (let i = 0; i < sides; i++) {
        const a = (Math.PI * 2 / sides) * i + rot;
        i === 0 ? g.moveTo(Math.cos(a) * hw, Math.sin(a) * hh) : g.lineTo(Math.cos(a) * hw, Math.sin(a) * hh);
      }
      g.closePath();
    };
    const star = (sp, inn) => {
      for (let i = 0; i < sp * 2; i++) {
        const r = i % 2 === 0 ? 1 : inn, a = (Math.PI / sp) * i - Math.PI / 2;
        i === 0 ? g.moveTo(Math.cos(a) * hw * r, Math.sin(a) * hh * r) : g.lineTo(Math.cos(a) * hw * r, Math.sin(a) * hh * r);
      }
      g.closePath();
    };
    g.beginPath();
    if (shape === 'circle') g.ellipse(0, 0, hw, hh, 0, 0, Math.PI * 2);
    else if (shape === 'rounded') { const r = Math.min(w, h) * crPct; g.roundRect ? g.roundRect(-hw, -hh, w, h, r) : g.rect(-hw, -hh, w, h); }
    else if (shape === 'pill') { const r = Math.min(w, h) * 0.5; g.roundRect ? g.roundRect(-hw, -hh, w, h, r) : g.ellipse(0, 0, hw, hh, 0, 0, Math.PI * 2); }
    else if (shape === 'triangle') { g.moveTo(0, -hh); g.lineTo(hw, hh); g.lineTo(-hw, hh); g.closePath(); }
    else if (shape === 'tri_down') { g.moveTo(-hw, -hh); g.lineTo(hw, -hh); g.lineTo(0, hh); g.closePath(); }
    else if (shape === 'tri_right') { g.moveTo(-hw, -hh); g.lineTo(hw, 0); g.lineTo(-hw, hh); g.closePath(); }
    else if (shape === 'diamond') { g.moveTo(0, -hh); g.lineTo(hw, 0); g.lineTo(0, hh); g.lineTo(-hw, 0); g.closePath(); }
    else if (shape === 'pentagon') poly(5, -Math.PI / 2);
    else if (shape === 'hexagon') poly(6, -Math.PI / 6);
    else if (shape === 'octagon') poly(8, Math.PI / 8);
    else if (shape === 'star') star(5, 0.46);
    else if (shape === 'star6') star(6, 0.54);
    else if (shape === 'star8') star(8, 0.58);
    else if (shape === 'starburst') star(16, 0.78);
    else if (shape === 'seal') {
      for (let i = 0; i < 12; i++) {
        const a1 = (i / 12) * Math.PI * 2, am = ((i + 0.5) / 12) * Math.PI * 2, a2 = ((i + 1) / 12) * Math.PI * 2;
        if (i === 0) g.moveTo(Math.cos(a1) * hw * 0.86, Math.sin(a1) * hh * 0.86);
        g.quadraticCurveTo(Math.cos(am) * hw * 1.06, Math.sin(am) * hh * 1.06, Math.cos(a2) * hw * 0.86, Math.sin(a2) * hh * 0.86);
      }
      g.closePath();
    } else if (shape === 'heart') {
      g.moveTo(0, hh * 0.85);
      g.bezierCurveTo(-hw * 1.15, hh * 0.15, -hw * 0.95, -hh * 0.95, 0, -hh * 0.35);
      g.bezierCurveTo(hw * 0.95, -hh * 0.95, hw * 1.15, hh * 0.15, 0, hh * 0.85);
      g.closePath();
    } else if (shape === 'arch') {
      g.moveTo(-hw, hh); g.lineTo(-hw, -hh * 0.1); g.quadraticCurveTo(-hw, -hh, 0, -hh);
      g.quadraticCurveTo(hw, -hh, hw, -hh * 0.1); g.lineTo(hw, hh); g.closePath();
    } else if (shape === 'arch_pointed') {
      g.moveTo(-hw, hh); g.lineTo(-hw, -hh * 0.12); g.quadraticCurveTo(-hw * 0.92, -hh * 0.65, 0, -hh);
      g.quadraticCurveTo(hw * 0.92, -hh * 0.65, hw, -hh * 0.12); g.lineTo(hw, hh); g.closePath();
    } else if (shape === 'ribbon') {
      g.moveTo(-hw, -hh * 0.7); g.lineTo(hw, -hh * 0.7); g.lineTo(hw * 0.82, 0); g.lineTo(hw, hh * 0.7);
      g.lineTo(-hw, hh * 0.7); g.lineTo(-hw * 0.82, 0); g.closePath();
    } else if (shape === 'ribbon_notch') {
      g.moveTo(-hw, -hh * 0.72); g.lineTo(hw, -hh * 0.72); g.lineTo(hw * 0.84, 0); g.lineTo(hw, hh * 0.72); g.lineTo(-hw, hh * 0.72); g.closePath();
    } else if (shape === 'tag') {
      g.moveTo(-hw, -hh * 0.78); g.lineTo(hw * 0.55, -hh * 0.78); g.lineTo(hw, 0); g.lineTo(hw * 0.55, hh * 0.78); g.lineTo(-hw, hh * 0.78); g.closePath();
    } else if (shape === 'shield') {
      g.moveTo(0, -hh); g.lineTo(hw, -hh * 0.65); g.quadraticCurveTo(hw * 0.96, hh * 0.36, 0, hh); g.quadraticCurveTo(-hw * 0.96, hh * 0.36, -hw, -hh * 0.65); g.closePath();
    } else if (shape === 'crest') {
      g.moveTo(-hw * 0.78, -hh); g.lineTo(hw * 0.78, -hh); g.quadraticCurveTo(hw, -hh * 0.5, hw * 0.88, hh * 0.15);
      g.quadraticCurveTo(hw * 0.65, hh * 0.78, 0, hh); g.quadraticCurveTo(-hw * 0.65, hh * 0.78, -hw * 0.88, hh * 0.15);
      g.quadraticCurveTo(-hw, -hh * 0.5, -hw * 0.78, -hh); g.closePath();
    } else if (shape === 'bubble' || shape === 'bubble_r') {
      const r = Math.min(w, h) * 0.18, s = shape === 'bubble_r' ? -1 : 1;
      g.roundRect ? g.roundRect(-hw, -hh, w, h * 0.78, r) : g.rect(-hw, -hh, w, h * 0.78);
      g.moveTo(-hw * 0.28 * s, hh * 0.54); g.lineTo(-hw * 0.52 * s, hh); g.lineTo(hw * 0.06 * s, hh * 0.54); g.closePath();
    } else if (shape === 'cloud') {
      g.moveTo(-hw * 0.55, hh * 0.75); g.bezierCurveTo(-hw * 1.05, hh * 0.75, -hw * 1.08, -hh * 0.05, -hw * 0.62, -hh * 0.15);
      g.bezierCurveTo(-hw * 0.65, -hh * 0.82, -hw * 0.05, -hh * 0.98, hw * 0.12, -hh * 0.52);
      g.bezierCurveTo(hw * 0.52, -hh * 0.92, hw * 1.02, -hh * 0.42, hw * 0.78, hh * 0.04);
      g.bezierCurveTo(hw * 1.08, hh * 0.32, hw * 0.88, hh * 0.75, hw * 0.45, hh * 0.75); g.closePath();
    } else if (shape === 'wave') {
      g.moveTo(-hw, -hh * 0.2); g.bezierCurveTo(-hw * 0.35, -hh * 1.1, hw * 0.35, hh * 0.7, hw, -hh * 0.2); g.lineTo(hw, hh); g.lineTo(-hw, hh); g.closePath();
    } else if (shape === 'wave_top') {
      g.moveTo(-hw, -hh); g.lineTo(hw, -hh); g.lineTo(hw, hh * 0.25); g.bezierCurveTo(hw * 0.35, hh * 1.1, -hw * 0.35, -hh * 0.65, -hw, hh * 0.25); g.closePath();
    } else if (shape === 'parallelogram') {
      const sk = hw * 0.34; g.moveTo(-hw + sk, -hh); g.lineTo(hw, -hh); g.lineTo(hw - sk, hh); g.lineTo(-hw, hh); g.closePath();
    } else if (shape === 'trapezoid') {
      g.moveTo(-hw * 0.62, -hh); g.lineTo(hw * 0.62, -hh); g.lineTo(hw, hh); g.lineTo(-hw, hh); g.closePath();
    } else if (shape === 'chevron_box') {
      g.moveTo(-hw, -hh * 0.82); g.lineTo(hw * 0.66, -hh * 0.82); g.lineTo(hw, 0); g.lineTo(hw * 0.66, hh * 0.82); g.lineTo(-hw, hh * 0.82); g.lineTo(-hw * 0.66, 0); g.closePath();
    } else if (shape === 'half_circle') { g.ellipse(0, hh * 0.45, hw, hh * 1.35, 0, Math.PI, 0); g.closePath(); }
    else if (shape === 'crescent') {
      g.arc(0, 0, Math.min(hw, hh), Math.PI * 0.25, Math.PI * 1.75, false);
      g.quadraticCurveTo(-hw * 0.28, 0, Math.cos(Math.PI * 0.25) * Math.min(hw, hh), Math.sin(Math.PI * 0.25) * Math.min(hw, hh)); g.closePath();
    } else if (shape === 'cross') {
      const t = 0.34; g.moveTo(-hw * t, -hh); g.lineTo(hw * t, -hh); g.lineTo(hw * t, -hh * t); g.lineTo(hw, -hh * t); g.lineTo(hw, hh * t);
      g.lineTo(hw * t, hh * t); g.lineTo(hw * t, hh); g.lineTo(-hw * t, hh); g.lineTo(-hw * t, hh * t); g.lineTo(-hw, hh * t); g.lineTo(-hw, -hh * t); g.lineTo(-hw * t, -hh * t); g.closePath();
    } else if (shape === 'drop') {
      g.moveTo(0, -hh); g.bezierCurveTo(hw * 0.85, -hh * 0.05, hw * 0.95, hh * 0.92, 0, hh); g.bezierCurveTo(-hw * 0.95, hh * 0.92, -hw * 0.85, -hh * 0.05, 0, -hh); g.closePath();
    } else if (shape === 'leaf') {
      g.moveTo(-hw * 0.88, hh * 0.82); g.bezierCurveTo(-hw * 0.92, -hh * 0.45, -hw * 0.05, -hh * 0.98, hw * 0.92, -hh * 0.85); g.bezierCurveTo(hw * 0.88, hh * 0.42, hw * 0.08, hh * 0.96, -hw * 0.88, hh * 0.82); g.closePath();
    } else if (shape === 'ticket') {
      const nr = Math.min(w, h) * 0.16; g.moveTo(-hw + nr, -hh); g.lineTo(hw - nr, -hh); g.quadraticCurveTo(hw - nr, -hh + nr, hw, -hh + nr);
      g.lineTo(hw, hh - nr); g.quadraticCurveTo(hw - nr, hh - nr, hw - nr, hh); g.lineTo(-hw + nr, hh); g.quadraticCurveTo(-hw + nr, hh - nr, -hw, hh - nr);
      g.lineTo(-hw, -hh + nr); g.quadraticCurveTo(-hw + nr, -hh + nr, -hw + nr, -hh); g.closePath();
    } else if (shape === 'blob1') {
      g.moveTo(-hw * 0.72, -hh * 0.58); g.bezierCurveTo(-hw * 0.25, -hh * 1.05, hw * 0.72, -hh * 0.92, hw * 0.88, -hh * 0.25);
      g.bezierCurveTo(hw * 1.05, hh * 0.45, hw * 0.45, hh * 1.04, -hw * 0.22, hh * 0.92); g.bezierCurveTo(-hw * 0.95, hh * 0.8, -hw * 1.08, -hh * 0.12, -hw * 0.72, -hh * 0.58); g.closePath();
    } else if (shape === 'blob2') {
      g.moveTo(0, -hh * 0.94); g.bezierCurveTo(hw * 0.65, -hh * 0.95, hw * 1.06, -hh * 0.25, hw * 0.76, hh * 0.35);
      g.bezierCurveTo(hw * 0.52, hh * 0.88, -hw * 0.18, hh * 1.08, -hw * 0.72, hh * 0.68); g.bezierCurveTo(-hw * 1.08, hh * 0.32, -hw * 0.75, -hh * 0.92, 0, -hh * 0.94); g.closePath();
    } else if (shape === 'frame_cut') {
      const c = Math.min(w, h) * 0.18; g.moveTo(-hw + c, -hh); g.lineTo(hw - c, -hh); g.lineTo(hw, -hh + c); g.lineTo(hw, hh - c);
      g.lineTo(hw - c, hh); g.lineTo(-hw + c, hh); g.lineTo(-hw, hh - c); g.lineTo(-hw, -hh + c); g.closePath();
    } else if (shape === 'polaroid_card') {
      const r = Math.min(w, h) * 0.05; g.roundRect ? g.roundRect(-hw, -hh, w, h, r) : g.rect(-hw, -hh, w, h);
    } else g.rect(-hw, -hh, w, h);
  }

  function traceArrowPath(g, style, w, h) {
    const hw = w / 2, hh = h / 2;
    g.beginPath();
    if (style === 'bold') { g.moveTo(-hw, -hh * 0.44); g.lineTo(hw * 0.1, -hh * 0.44); g.lineTo(hw * 0.1, -hh); g.lineTo(hw, 0); g.lineTo(hw * 0.1, hh); g.lineTo(hw * 0.1, hh * 0.44); g.lineTo(-hw, hh * 0.44); g.closePath(); }
    else if (style === 'thin') { g.moveTo(-hw, -hh * 0.12); g.lineTo(hw * 0.56, -hh * 0.12); g.lineTo(hw * 0.36, -hh * 0.76); g.lineTo(hw * 0.54, -hh * 0.76); g.lineTo(hw, 0); g.lineTo(hw * 0.54, hh * 0.76); g.lineTo(hw * 0.36, hh * 0.76); g.lineTo(hw * 0.56, hh * 0.12); g.lineTo(-hw, hh * 0.12); g.closePath(); }
    else if (style === 'double') { g.moveTo(-hw, 0); g.lineTo(-hw * 0.35, -hh * 0.9); g.lineTo(-hw * 0.35, -hh * 0.35); g.lineTo(hw * 0.35, -hh * 0.35); g.lineTo(hw * 0.35, -hh * 0.9); g.lineTo(hw, 0); g.lineTo(hw * 0.35, hh * 0.9); g.lineTo(hw * 0.35, hh * 0.35); g.lineTo(-hw * 0.35, hh * 0.35); g.lineTo(-hw * 0.35, hh * 0.9); g.closePath(); }
    else if (style === 'chevron') { g.moveTo(-hw, -hh * 0.75); g.lineTo(hw * 0.3, -hh * 0.75); g.lineTo(hw, 0); g.lineTo(hw * 0.3, hh * 0.75); g.lineTo(-hw, hh * 0.75); g.lineTo(-hw * 0.3, 0); g.closePath(); }
    else if (style === 'double_chevron' || style === 'triple_chevron') {
      const cnt = style === 'triple_chevron' ? 3 : 2, wid = style === 'triple_chevron' ? w * 0.38 : w * 0.54, step = style === 'triple_chevron' ? w * 0.31 : w * 0.46;
      for (let i = 0; i < cnt; i++) { const ox = -hw + i * step; g.moveTo(ox, -hh * 0.8); g.lineTo(ox + wid * 0.46, -hh * 0.8); g.lineTo(ox + wid, 0); g.lineTo(ox + wid * 0.46, hh * 0.8); g.lineTo(ox, hh * 0.8); g.lineTo(ox + wid * 0.54, 0); g.closePath(); }
    } else if (style === 'curved' || style === 'curved_down') {
      const s = style === 'curved_down' ? -1 : 1;
      g.moveTo(-hw, hh * 0.72 * s); g.quadraticCurveTo(-hw * 0.12, -hh * 0.92 * s, hw * 0.46, -hh * 0.25 * s);
      g.lineTo(hw * 0.56, -hh * 0.85 * s); g.lineTo(hw, hh * 0.18 * s); g.lineTo(hw * 0.16, hh * 0.48 * s); g.lineTo(hw * 0.32, hh * 0.08 * s);
      g.quadraticCurveTo(-hw * 0.15, -hh * 0.35 * s, -hw, hh * 0.72 * s); g.closePath();
    } else if (style === 'swirl_loop') {
      g.moveTo(-hw * 0.94, hh * 0.55); g.bezierCurveTo(-hw * 0.65, -hh * 0.85, hw * 0.18, -hh * 0.85, hw * 0.06, hh * 0.22);
      g.bezierCurveTo(-hw * 0.04, hh * 0.9, -hw * 0.52, hh * 0.68, -hw * 0.36, 0); g.bezierCurveTo(-hw * 0.18, -hh * 0.58, hw * 0.35, -hh * 0.52, hw * 0.62, -hh * 0.06);
      g.lineTo(hw * 0.52, -hh * 0.58); g.lineTo(hw, hh * 0.16); g.lineTo(hw * 0.28, hh * 0.42); g.lineTo(hw * 0.48, hh * 0.12);
      g.bezierCurveTo(hw * 0.26, -hh * 0.22, -hw * 0.06, -hh * 0.24, -hw * 0.18, hh * 0.06); g.bezierCurveTo(-hw * 0.26, hh * 0.36, -hw * 0.12, hh * 0.5, -hw * 0.08, hh * 0.14);
      g.bezierCurveTo(0, -hh * 0.5, -hw * 0.52, -hh * 0.48, -hw * 0.78, hh * 0.68); g.closePath();
    } else if (style === 'u_turn') {
      g.moveTo(-hw * 0.9, hh * 0.65); g.lineTo(hw * 0.28, hh * 0.65); g.bezierCurveTo(hw * 1.02, hh * 0.65, hw * 1.02, -hh * 0.65, hw * 0.28, -hh * 0.65);
      g.lineTo(-hw * 0.28, -hh * 0.65); g.lineTo(-hw * 0.28, -hh * 0.98); g.lineTo(-hw * 0.95, -hh * 0.42); g.lineTo(-hw * 0.28, hh * 0.12);
      g.lineTo(-hw * 0.28, -hh * 0.22); g.lineTo(hw * 0.25, -hh * 0.22); g.bezierCurveTo(hw * 0.56, -hh * 0.22, hw * 0.56, hh * 0.22, hw * 0.25, hh * 0.22); g.lineTo(-hw * 0.9, hh * 0.22); g.closePath();
    } else if (style === 'hook_left' || style === 'hook_down') {
      const s = style === 'hook_down' ? -1 : 1;
      g.moveTo(-hw * 0.85, hh * 0.88 * s); g.lineTo(-hw * 0.85, -hh * 0.34 * s); g.lineTo(hw * 0.26, -hh * 0.34 * s); g.lineTo(hw * 0.26, -hh * 0.88 * s);
      g.lineTo(hw, -hh * 0.12 * s); g.lineTo(hw * 0.26, hh * 0.62 * s); g.lineTo(hw * 0.26, hh * 0.1 * s); g.lineTo(-hw * 0.44, hh * 0.1 * s); g.lineTo(-hw * 0.44, hh * 0.88 * s); g.closePath();
    } else if (style === 's_curve') {
      g.moveTo(-hw * 0.95, hh * 0.55); g.bezierCurveTo(-hw * 0.45, hh * 0.85, -hw * 0.25, -hh * 0.82, hw * 0.42, -hh * 0.26);
      g.lineTo(hw * 0.44, -hh * 0.82); g.lineTo(hw, hh * 0.02); g.lineTo(hw * 0.28, hh * 0.56); g.lineTo(hw * 0.36, hh * 0.12);
      g.bezierCurveTo(-hw * 0.16, -hh * 0.32, -hw * 0.36, hh * 1.04, -hw * 0.95, hh * 0.86); g.closePath();
    } else if (style === 'zigzag') {
      g.moveTo(-hw, hh * 0.62); g.lineTo(-hw * 0.36, -hh * 0.52); g.lineTo(hw * 0.06, hh * 0.24); g.lineTo(hw * 0.46, -hh * 0.46);
      g.lineTo(hw * 0.3, -hh * 0.86); g.lineTo(hw, -hh * 0.72); g.lineTo(hw * 0.82, 0); g.lineTo(hw * 0.64, -hh * 0.26);
      g.lineTo(hw * 0.08, hh * 0.68); g.lineTo(-hw * 0.34, -hh * 0.06); g.lineTo(-hw * 0.82, hh * 0.84); g.closePath();
    } else if (style === 'growth_up') {
      g.moveTo(-hw, hh * 0.82); g.lineTo(-hw * 0.36, hh * 0.16); g.lineTo(-hw * 0.04, hh * 0.48); g.lineTo(hw * 0.42, -hh * 0.42);
      g.lineTo(hw * 0.16, -hh * 0.66); g.lineTo(hw, -hh * 0.88); g.lineTo(hw * 0.92, -hh * 0.02); g.lineTo(hw * 0.66, -hh * 0.24);
      g.lineTo(0, hh * 0.86); g.lineTo(-hw * 0.34, hh * 0.54); g.lineTo(-hw * 0.82, hh * 0.96); g.closePath();
    } else if (style === 'split_fork') {
      g.moveTo(-hw, -hh * 0.2); g.lineTo(-hw * 0.12, -hh * 0.2); g.lineTo(hw * 0.38, -hh * 0.68); g.lineTo(hw * 0.22, -hh * 0.96);
      g.lineTo(hw, -hh * 0.88); g.lineTo(hw * 0.72, -hh * 0.18); g.lineTo(hw * 0.58, -hh * 0.44); g.lineTo(hw * 0.06, 0);
      g.lineTo(hw * 0.58, hh * 0.44); g.lineTo(hw * 0.72, hh * 0.18); g.lineTo(hw, hh * 0.88); g.lineTo(hw * 0.22, hh * 0.96);
      g.lineTo(hw * 0.38, hh * 0.68); g.lineTo(-hw * 0.12, hh * 0.2); g.lineTo(-hw, hh * 0.2); g.closePath();
    } else if (style === 'pointer') { g.moveTo(-hw, -hh * 0.18); g.lineTo(hw * 0.28, -hh * 0.18); g.lineTo(hw * 0.05, -hh * 0.85); g.lineTo(hw, 0); g.lineTo(hw * 0.05, hh * 0.85); g.lineTo(hw * 0.28, hh * 0.18); g.lineTo(-hw, hh * 0.18); g.closePath(); }
    else if (style === 'notched' || style === 'ribbon_arrow') {
      const th = style === 'ribbon_arrow' ? 0.55 : 0.36;
      g.moveTo(-hw, -hh * th); g.lineTo(hw * 0.24, -hh * th); g.lineTo(hw * 0.24, -hh * 0.9); g.lineTo(hw, 0); g.lineTo(hw * 0.24, hh * 0.9); g.lineTo(hw * 0.24, hh * th); g.lineTo(-hw, hh * th); g.lineTo(-hw * 0.7, 0); g.closePath();
    } else if (style === 'dashed_arrow') {
      g.rect(-hw, -hh * 0.22, w * 0.16, h * 0.44); g.rect(-hw + w * 0.22, -hh * 0.22, w * 0.16, h * 0.44); g.rect(-hw + w * 0.44, -hh * 0.22, w * 0.16, h * 0.44);
      g.moveTo(hw * 0.24, -hh * 0.82); g.lineTo(hw, 0); g.lineTo(hw * 0.24, hh * 0.82); g.closePath();
    } else if (style === 'dotted_arrow') {
      const dr = Math.min(w * 0.07, hh * 0.35);
      [-hw + dr * 1.2, -hw + w * 0.22, -hw + w * 0.38, -hw + w * 0.54].forEach(cx => { g.moveTo(cx + dr, 0); g.arc(cx, 0, dr, 0, Math.PI * 2); });
      g.moveTo(hw * 0.26, -hh * 0.8); g.lineTo(hw, 0); g.lineTo(hw * 0.26, hh * 0.8); g.closePath();
    } else if (style === 'circular') {
      const R = Math.min(hw, hh) * 0.92, r = R * 0.58, aEnd = Math.PI * 1.78;
      g.arc(0, 0, R, Math.PI * 0.25, aEnd, false);
      g.lineTo(Math.cos(aEnd) * (R * 1.24), Math.sin(aEnd) * (R * 1.24));
      g.lineTo(Math.cos(aEnd + 0.36) * ((R + r) * 0.52), Math.sin(aEnd + 0.36) * ((R + r) * 0.52));
      g.lineTo(Math.cos(aEnd) * (r * 0.68), Math.sin(aEnd) * (r * 0.68));
      g.arc(0, 0, r, aEnd, Math.PI * 0.25, true); g.closePath();
    } else if (style === 'target_arrow' || style === 'callout_arrow') {
      const th = style === 'callout_arrow' ? 0.72 : 0.32;
      g.moveTo(-hw, -hh * th); g.lineTo(hw * 0.4, -hh * th); g.lineTo(hw, 0); g.lineTo(hw * 0.4, hh * th); g.lineTo(-hw, hh * th); g.closePath();
    } else if (style === 'hand_sketch') {
      g.moveTo(-hw * 0.96, hh * 0.42); g.bezierCurveTo(-hw * 0.5, -hh * 0.2, hw * 0.08, hh * 0.38, hw * 0.52, -hh * 0.16);
      g.lineTo(hw * 0.22, -hh * 0.68); g.lineTo(hw, -hh * 0.34); g.lineTo(hw * 0.58, hh * 0.48); g.lineTo(hw * 0.56, hh * 0.06);
      g.bezierCurveTo(hw * 0.06, hh * 0.62, -hw * 0.48, hh * 0.12, -hw * 0.92, hh * 0.64); g.closePath();
    } else {
      g.moveTo(-hw, -hh * 0.26); g.lineTo(hw * 0.25, -hh * 0.26); g.lineTo(hw * 0.25, -hh * 0.85); g.lineTo(hw, 0); g.lineTo(hw * 0.25, hh * 0.85); g.lineTo(hw * 0.25, hh * 0.26); g.lineTo(-hw, hh * 0.26); g.closePath();
    }
  }

  function renderVectorToDataUrl(cfg, imgEl = null) {
    const isArrow = cfg.kind === 'arrow';
    const W = isArrow ? 520 : 440, H = isArrow ? 280 : 440;
    const pad = 44, pw = W - pad * 2, ph = H - pad * 2;
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d');
    const cr = cfg.crop || { top: 0, right: 0, bottom: 0, left: 0 };

    g.save();
    g.translate(W / 2, H / 2);
    if (cfg.flipX || cfg.flipY) g.scale(cfg.flipX ? -1 : 1, cfg.flipY ? -1 : 1);
    if (cr.top || cr.right || cr.bottom || cr.left) {
      const x1 = -pw / 2 + (cr.left / 100) * pw, y1 = -ph / 2 + (cr.top / 100) * ph;
      const cw = Math.max(8, pw * (1 - (cr.left + cr.right) / 100)), ch = Math.max(8, ph * (1 - (cr.top + cr.bottom) / 100));
      g.beginPath(); g.rect(x1, y1, cw, ch); g.clip();
    }
    const trace = () => isArrow ? traceArrowPath(g, cfg.id, pw, ph) : traceShapePath(g, cfg.id, pw, ph, cfg.cornerRadius ?? 16);

    if (cfg.fillMode === 'image' && imgEl) {
      g.save();
      trace(); g.clip();
      const iw = imgEl.naturalWidth || imgEl.width || pw, ih = imgEl.naturalHeight || imgEl.height || ph;
      const sc = Math.max(pw / iw, ph / ih) * Math.max(0.5, cfg.innerZoom || 1);
      g.translate(((cfg.innerX || 0) / 100) * pw, ((cfg.innerY || 0) / 100) * ph);
      if (cfg.innerRot) g.rotate((cfg.innerRot * Math.PI) / 180);
      g.drawImage(imgEl, -(iw * sc) / 2, -(ih * sc) / 2, iw * sc, ih * sc);
      g.restore();
    } else if (cfg.fillMode !== 'none') {
      g.save();
      if (cfg.shadowBlur > 0) { g.shadowColor = cfg.neon ? (cfg.color || '#22D3EE') : '#000000'; g.shadowBlur = cfg.shadowBlur; g.shadowOffsetY = cfg.neon ? 0 : 8; }
      trace();
      if (cfg.fillMode === 'gradient') {
        const ang = ((cfg.gradAngle ?? 45) * Math.PI) / 180, r = Math.hypot(pw, ph) * 0.5;
        const gr = g.createLinearGradient(-Math.cos(ang) * r, -Math.sin(ang) * r, Math.cos(ang) * r, Math.sin(ang) * r);
        gr.addColorStop(0, cfg.color || '#3B82F6');
        if (cfg.color3) { gr.addColorStop(0.5, cfg.color2 || '#FACC15'); gr.addColorStop(1, cfg.color3); }
        else gr.addColorStop(1, cfg.color2 || '#FACC15');
        g.fillStyle = gr;
      } else if (cfg.fillMode === 'radial') {
        const gr = g.createRadialGradient(0, 0, 8, 0, 0, Math.max(pw, ph) * 0.6);
        gr.addColorStop(0, cfg.color || '#3B82F6'); gr.addColorStop(1, cfg.color2 || '#FACC15');
        g.fillStyle = gr;
      } else g.fillStyle = cfg.color || '#3B82F6';
      g.fill();
      g.restore();
    }
    if (cfg.strokeWidth > 0) {
      g.save(); trace();
      g.strokeStyle = cfg.strokeColor || '#FFFFFF'; g.lineWidth = cfg.strokeWidth; g.lineJoin = 'round';
      if (cfg.neon) { g.shadowColor = cfg.strokeColor || '#22D3EE'; g.shadowBlur = 20; }
      g.stroke(); g.restore();
    }
    g.restore();
    return { url: c.toDataURL('image/png'), aspect: W / H };
  }

  /* ==================== 3. CANVA-STYLE SMART FRAME REPLACE & ADJUST MODAL ==================== */
  const loadImgLocal = src => new Promise((res, rej) => { const im = new Image(); im.crossOrigin = 'anonymous'; im.onload = () => res(im); im.onerror = rej; im.src = src; });

  const sfModal = document.createElement('div');
  sfModal.className = 'sa-sf-modal';
  sfModal.id = 'ieSmartFrameModal';
  sfModal.innerHTML = `
    <header class="topbar">
      <div class="tb-left"><button class="icon-btn" id="ieSfClose">✕</button><strong style="font-size:13px;">✂️ Smart Frame Replace &amp; Fit</strong></div>
      <div class="tb-right">
        <button class="btn blue sm" id="ieSfPickNew">🔄 Replace Photo</button>
        <button class="btn teal sm" id="ieSfApply">Apply ✓</button>
      </div>
    </header>
    <div class="sa-sf-stage">
      <div class="sa-sf-hint">👆 1-Finger Drag Photo • 🤏 2-Finger Pinch Zoom</div>
      <canvas id="ieSfCanvas"></canvas>
    </div>
    <div class="sa-sf-dock">
      <div class="sa-tabs" id="ieSfTabs">
        <button class="sa-tab active" data-sft="photo">📷 Inside Photo (Crop/Zoom)</button>
        <button class="sa-tab" data-sft="frame">⬡ Frame Shape &amp; Border (42)</button>
      </div>
      <div id="ieSfPanePhoto">
        <div class="row">
          <div style="flex:1;"><div class="slider-head"><span>Photo Zoom</span><span id="ieSfZV">100%</span></div><input type="range" id="ieSfZ" min="60" max="400" value="100" /></div>
          <div style="flex:1;"><div class="slider-head"><span>Rotate</span><span id="ieSfRV">0°</span></div><input type="range" id="ieSfR" min="-180" max="180" value="0" /></div>
        </div>
        <div class="row" style="margin-bottom:0;">
          <button class="btn sm full" id="ieSfFlH">⇄ Flip H</button>
          <button class="btn sm full" id="ieSfFlV">⇅ Flip V</button>
          <button class="btn sm full" id="ieSfReset">↺ Center Fit</button>
        </div>
      </div>
      <div id="ieSfPaneFrame" style="display:none;">
        <div class="row">
          <div style="flex:1;"><div class="slider-head"><span>Frame Size</span><span id="ieSfSzV">45%</span></div><input type="range" id="ieSfSz" min="15" max="95" value="45" /></div>
          <div style="flex:1;"><div class="slider-head"><span>Border</span><span id="ieSfBWV">6px</span></div><input type="range" id="ieSfBW" min="0" max="24" value="6" /></div>
          <input type="color" id="ieSfBC" value="#FFFFFF" style="width:34px;height:28px;border:none;background:none;" />
        </div>
        <div class="sa-grid-5" id="ieSfShapeGrid" style="max-height:105px;"></div>
      </div>
    </div>
  `;
  document.body.appendChild(sfModal);

  const sfCanvas = document.getElementById('ieSfCanvas');
  const sfCtx = sfCanvas.getContext('2d');
  const sfFileIn = document.createElement('input'); sfFileIn.type = 'file'; sfFileIn.accept = 'image/*'; sfFileIn.className = 'hidden-input'; document.body.appendChild(sfFileIn);

  let sfTarget = null, sfImgEl = null, sfState = { shape:'rounded', cornerRadius:16, borderWidth:6, borderColor:'#FFFFFF', zoom:1, ox:0, oy:0, rot:0, flX:false, flY:false, aspect:1 };
  const sfPtrs = new Map(); let sfDrag = null, sfPinch = null, sfFW = 300, sfFH = 300;

  function drawSfCanvas() {
    if (!sfImgEl) return;
    const asp = Math.max(0.4, Math.min(2.5, sfState.aspect || 1));
    sfFW = asp >= 1 ? 320 : Math.round(320 * asp);
    sfFH = asp >= 1 ? Math.round(320 / asp) : 320;
    const pad = 54;
    sfCanvas.width = sfFW + pad * 2; sfCanvas.height = sfFH + pad * 2;
    const g = sfCtx, cx = sfCanvas.width / 2, cy = sfCanvas.height / 2;
    g.clearRect(0, 0, sfCanvas.width, sfCanvas.height);

    const iw = sfImgEl.naturalWidth || sfImgEl.width || sfFW, ih = sfImgEl.naturalHeight || sfImgEl.height || sfFH;
    const sc = Math.max(sfFW / iw, sfFH / ih) * Math.max(0.5, sfState.zoom);
    const dw = iw * sc, dh = ih * sc;
    const ox = (sfState.ox / 100) * sfFW, oy = (sfState.oy / 100) * sfFH;

    // Faint context outside frame
    g.save(); g.translate(cx + ox, cy + oy); g.rotate((sfState.rot * Math.PI) / 180);
    g.scale(sfState.flX ? -1 : 1, sfState.flY ? -1 : 1); g.globalAlpha = 0.28;
    g.drawImage(sfImgEl, -dw / 2, -dh / 2, dw, dh); g.restore();

    // Clipped photo strictly inside exact frame shape
    g.save(); g.translate(cx, cy);
    traceShapePath(g, sfState.shape, sfFW, sfFH, sfState.cornerRadius); g.clip();
    g.translate(ox, oy); g.rotate((sfState.rot * Math.PI) / 180);
    g.scale(sfState.flX ? -1 : 1, sfState.flY ? -1 : 1);
    g.drawImage(sfImgEl, -dw / 2, -dh / 2, dw, dh); g.restore();

    // Border preview
    g.save(); g.translate(cx, cy);
    traceShapePath(g, sfState.shape, sfFW, sfFH, sfState.cornerRadius);
    g.strokeStyle = sfState.borderWidth > 0 ? sfState.borderColor : '#38BDF8';
    g.lineWidth = Math.max(3, sfState.borderWidth);
    g.stroke(); g.restore();
  }

  function bakeSmartFramePng() {
    const outW = Math.round(sfFW * 1.8), outH = Math.round(sfFH * 1.8), pad = 28;
    const c = document.createElement('canvas'); c.width = outW + pad * 2; c.height = outH + pad * 2;
    const g = c.getContext('2d'), cx = c.width / 2, cy = c.height / 2;
    const iw = sfImgEl.naturalWidth || sfImgEl.width || outW, ih = sfImgEl.naturalHeight || sfImgEl.height || outH;
    const sc = Math.max(outW / iw, outH / ih) * Math.max(0.5, sfState.zoom);
    const dw = iw * sc, dh = ih * sc;
    const ox = (sfState.ox / 100) * outW, oy = (sfState.oy / 100) * outH;
    g.save(); g.translate(cx, cy);
    traceShapePath(g, sfState.shape, outW, outH, sfState.cornerRadius); g.clip();
    g.translate(ox, oy); g.rotate((sfState.rot * Math.PI) / 180);
    g.scale(sfState.flX ? -1 : 1, sfState.flY ? -1 : 1);
    g.drawImage(sfImgEl, -dw / 2, -dh / 2, dw, dh); g.restore();
    if (sfState.borderWidth > 0) {
      g.save(); g.translate(cx, cy);
      traceShapePath(g, sfState.shape, outW, outH, sfState.cornerRadius);
      g.strokeStyle = sfState.borderColor; g.lineWidth = sfState.borderWidth * 1.8; g.stroke(); g.restore();
    }
    return c.toDataURL('image/png');
  }

  async function openSmartFrameModal(targetSticker, askFileFirst = false) {
    if (!targetSticker) { IE.showToast('Select a template photo slot or sticker first'); return; }
    sfTarget = targetSticker;
    sfState = {
      shape: targetSticker.smartShape || 'rounded',
      cornerRadius: targetSticker.smartCorner ?? 16,
      borderWidth: targetSticker.smartBorderW ?? 6,
      borderColor: targetSticker.smartBorderCol || '#FFFFFF',
      zoom: targetSticker.smartZoom || 1,
      ox: targetSticker.smartOx || 0,
      oy: targetSticker.smartOy || 0,
      rot: targetSticker.smartRot || 0,
      flX: !!targetSticker.smartFlX,
      flY: !!targetSticker.smartFlY,
      aspect: targetSticker.aspect || 1
    };
    if (askFileFirst) { sfFileIn.click(); return; }
    const srcToUse = targetSticker.smartOrigSrc || targetSticker.src;
    if (!srcToUse) { sfFileIn.click(); return; }
    sfImgEl = await loadImgLocal(srcToUse).catch(() => null);
    if (!sfImgEl) { sfFileIn.click(); return; }
    syncSfControls();
    sfModal.classList.add('open');
    drawSfCanvas();
  }

  function syncSfControls() {
    document.getElementById('ieSfZ').value = Math.round(sfState.zoom * 100);
    document.getElementById('ieSfZV').textContent = Math.round(sfState.zoom * 100) + '%';
    document.getElementById('ieSfR').value = Math.round(sfState.rot);
    document.getElementById('ieSfRV').textContent = Math.round(sfState.rot) + '°';
    document.getElementById('ieSfSz').value = Math.round(sfTarget?.size || 45);
    document.getElementById('ieSfSzV').textContent = Math.round(sfTarget?.size || 45) + '%';
    document.getElementById('ieSfBW').value = sfState.borderWidth;
    document.getElementById('ieSfBWV').textContent = sfState.borderWidth + 'px';
    document.getElementById('ieSfBC').value = sfState.borderColor;
    const grid = document.getElementById('ieSfShapeGrid');
    grid.innerHTML = PRO_SHAPES.map(([id, lb]) => `<button class="sa-tile ${sfState.shape === id ? 'active' : ''}" data-sfs="${id}"><canvas width="44" height="32"></canvas><span>${lb}</span></button>`).join('');
    grid.querySelectorAll('.sa-tile').forEach(t => {
      const cv = t.querySelector('canvas'), g = cv.getContext('2d');
      g.save(); g.translate(22, 16); traceShapePath(g, t.dataset.sfs, 32, 24, 18); g.fillStyle = t.dataset.sfs === sfState.shape ? '#FACC15' : '#CBD5E1'; g.fill(); g.restore();
      t.onclick = () => { sfState.shape = t.dataset.sfs; syncSfControls(); drawSfCanvas(); };
    });
  }

  sfFileIn.onchange = e => {
    const f = e.target.files?.[0]; if (!f || !sfTarget) return;
    const r = new FileReader();
    r.onload = async () => {
      sfTarget.smartOrigSrc = r.result;
      sfImgEl = await loadImgLocal(r.result).catch(() => null);
      if (!sfImgEl) return;
      sfState.zoom = 1; sfState.ox = 0; sfState.oy = 0; sfState.rot = 0;
      syncSfControls();
      sfModal.classList.add('open');
      drawSfCanvas();
    };
    r.readAsDataURL(f); e.target.value = '';
  };

  sfCanvas.addEventListener('pointerdown', e => {
    sfCanvas.setPointerCapture(e.pointerId); sfPtrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (sfPtrs.size === 1) sfDrag = { sx: e.clientX, sy: e.clientY, ox: sfState.ox, oy: sfState.oy };
    else if (sfPtrs.size === 2) { sfDrag = null; const [p1, p2] = Array.from(sfPtrs.values()); sfPinch = { d: Math.max(12, Math.hypot(p2.x - p1.x, p2.y - p1.y)), z: sfState.zoom }; }
  });
  sfCanvas.addEventListener('pointermove', e => {
    if (!sfPtrs.has(e.pointerId)) return;
    sfPtrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const rect = sfCanvas.getBoundingClientRect();
    if (sfPtrs.size === 2 && sfPinch) {
      const [p1, p2] = Array.from(sfPtrs.values()), d = Math.hypot(p2.x - p1.x, p2.y - p1.y);
      sfState.zoom = Number(Math.max(0.6, Math.min(4, sfPinch.z * (d / sfPinch.d))).toFixed(2));
      document.getElementById('ieSfZ').value = Math.round(sfState.zoom * 100); document.getElementById('ieSfZV').textContent = Math.round(sfState.zoom * 100) + '%';
      drawSfCanvas();
    } else if (sfPtrs.size === 1 && sfDrag) {
      const dx = (e.clientX - sfDrag.sx) * (sfCanvas.width / Math.max(1, rect.width));
      const dy = (e.clientY - sfDrag.sy) * (sfCanvas.height / Math.max(1, rect.height));
      sfState.ox = Math.max(-120, Math.min(120, Math.round(sfDrag.ox + (dx / Math.max(40, sfFW)) * 100)));
      sfState.oy = Math.max(-120, Math.min(120, Math.round(sfDrag.oy + (dy / Math.max(40, sfFH)) * 100)));
      drawSfCanvas();
    }
  });
  const endSf = e => { sfPtrs.delete(e.pointerId); if (sfPtrs.size < 2) sfPinch = null; if (!sfPtrs.size) sfDrag = null; };
  sfCanvas.addEventListener('pointerup', endSf); sfCanvas.addEventListener('pointercancel', endSf);

  sfModal.querySelectorAll('#ieSfTabs .sa-tab').forEach(b => b.onclick = () => {
    sfModal.querySelectorAll('#ieSfTabs .sa-tab').forEach(x => x.classList.toggle('active', x === b));
    document.getElementById('ieSfPanePhoto').style.display = b.dataset.sft === 'photo' ? 'block' : 'none';
    document.getElementById('ieSfPaneFrame').style.display = b.dataset.sft === 'frame' ? 'block' : 'none';
  });
  document.getElementById('ieSfZ').oninput = e => { sfState.zoom = Number(e.target.value) / 100; document.getElementById('ieSfZV').textContent = e.target.value + '%'; drawSfCanvas(); };
  document.getElementById('ieSfR').oninput = e => { sfState.rot = Number(e.target.value); document.getElementById('ieSfRV').textContent = e.target.value + '°'; drawSfCanvas(); };
  document.getElementById('ieSfFlH').onclick = () => { sfState.flX = !sfState.flX; drawSfCanvas(); };
  document.getElementById('ieSfFlV').onclick = () => { sfState.flY = !sfState.flY; drawSfCanvas(); };
  document.getElementById('ieSfReset').onclick = () => { sfState.zoom = 1; sfState.ox = 0; sfState.oy = 0; sfState.rot = 0; sfState.flX = false; sfState.flY = false; syncSfControls(); drawSfCanvas(); };
  document.getElementById('ieSfSz').oninput = e => { if (sfTarget) sfTarget.size = Number(e.target.value); document.getElementById('ieSfSzV').textContent = e.target.value + '%'; };
  document.getElementById('ieSfBW').oninput = e => { sfState.borderWidth = Number(e.target.value); document.getElementById('ieSfBWV').textContent = sfState.borderWidth + 'px'; drawSfCanvas(); };
  document.getElementById('ieSfBC').oninput = e => { sfState.borderColor = e.target.value; drawSfCanvas(); };
  document.getElementById('ieSfPickNew').onclick = () => sfFileIn.click();
  document.getElementById('ieSfClose').onclick = () => sfModal.classList.remove('open');
  document.getElementById('ieSfApply').onclick = () => {
    if (!sfTarget || !sfImgEl) return;
    sfTarget.src = bakeSmartFramePng();
    Object.assign(sfTarget, {
      smartShape: sfState.shape, smartCorner: sfState.cornerRadius, smartBorderW: sfState.borderWidth, smartBorderCol: sfState.borderColor,
      smartZoom: sfState.zoom, smartOx: sfState.ox, smartOy: sfState.oy, smartRot: sfState.rot, smartFlX: sfState.flX, smartFlY: sfState.flY
    });
    sfModal.classList.remove('open');
    IE.pushUndo(); IE.renderTimeline(); IE.syncMonitor(false);
    IE.showToast('Photo replaced inside exact frame!');
  };

  HUB.openSmartFrameReplace = (askFile = true) => {
    const sel = IE.state.selected?.track === 'sticker' ? IE.getSelectedItem() : null;
    if (sel && !sel.privacyMode) { openSmartFrameModal(sel, askFile); return true; }
    // Fallback to normal replace input for clips/overlays
    document.getElementById('replaceInput')?.click();
    return true;
  };

  /* ==================== 4. 720+ HINDI SHAYARIS (6 TOPICS × 120) + 150+ ANIMATED TEMPLATES ==================== */
  const SH_L1 = {
    love: ['तेरी मुस्कान से रोशन है मेरी हर सुबह,','दिल की हर धड़कन में बस तेरा नाम है,','आँखों में तेरी तस्वीर बसा कर रखा है,','जब तू सामने हो तो वक्त ठहर जाता है,','मेरी हर कहानी का सबसे हसीन पन्ना हो तुम,','तेरे साथ बिताया हर लम्हा जन्नत सा है,','चाँद भी शर्मा जाए तेरी सादगी देखकर,','हर दुआ में बस तेरी खुशी माँगी है,','तेरी एक झलक से दिल को सुकून मिलता है,','बिन बोले ही तू मेरे दिल की बात समझ लेता है,','साँसों की तरह ज़रूरी हो गए हो तुम,','तेरे प्यार ने ज़िंदगी को नया रंग दिया है,'],
    sad: ['खामोशी बहुत कुछ कह जाती है,','मुस्कुराहट के पीछे कितने दर्द छुपे हैं,','वक्त के साथ सब बदल जाते हैं,','टूटे हुए दिल की आवाज़ नहीं होती,','कुछ लोग ज़िंदगी में सबक बनकर आते हैं,','रात के सन्नाटे में तेरी यादें जाग उठीं,','जिन्हें अपना माना था वही दूर हो गए,','सपने टूटते हैं तो शोर नहीं होता,','अब किसी से कोई गिला नहीं रहा,','भीड़ में रहकर भी खुद को तन्हा पाया,'],
    attitude: ['हम अपने अंदाज़ में जीते हैं,','खामोश हूँ तो कमज़ोर मत समझना,','हमारी बराबरी करने के लिए जिगरा चाहिए,','नज़रिया बदलो जनाब, नज़ारे बदल जाएंगे,','मेहनत इतनी खामोशी से करो,','शेर कभी भीड़ के साथ नहीं चला करता,','अपनी शर्तों पर जीने का मज़ा ही अलग है,','हम किसी की नकल नहीं, खुद की मिसाल हैं,','कम बोलो और बड़ा करके दिखाओ,','हमारा नाम ही काफी है पहचान के लिए,'],
    motivation: ['सपने वो नहीं जो नींद में आते हैं,','हर बड़ी कामयाबी की शुरुआत छोटे कदम से होती है,','गिरकर उठना ही असली जीत है,','आज की मेहनत कल की पहचान बनेगी,','खुद को इतना काबिल बनाओ,','बहाने छोड़ो और काम शुरू करो,','हौसले बुलंद हों तो पत्थर भी रास्ता छोड़ देते हैं,','जितना बड़ा संघर्ष होगा, जीत उतनी शानदार होगी,','डर के आगे ही असली जीत का दरवाज़ा खुलता है,','धीमे चलो पर लगातार चलो,'],
    dosti: ['दोस्ती वो रिश्ता है जो दिल से निभाया जाता है,','सच्चा दोस्त मुसीबत में साये की तरह साथ खड़ा रहता है,','लाखों की भीड़ में बस एक सच्चा यार काफी है,','वक्त बदल जाए पर यारी पुरानी ही रहती है,','चाय की चुस्की और यारों की महफ़िल,','ख़ुशियाँ दोगुनी और ग़म आधे हो जाते हैं,','दोस्ती किताब की तरह होती है,','एक सच्चा दोस्त सौ रिश्तेदारों के बराबर होता है,','हर मोड़ पर साथ देने वाले यार,','मुस्कुराने की वजह बन जाते हैं दोस्त,'],
    festival: ['शुभ विवाह के इस पावन अवसर पर,','जन्मदिन की ढेरों हार्दिक शुभकामनाएं,','दीयों की रोशनी से जगमगाए आपका आँगन,','रंगों का यह प्यारा त्योहार,','ईद का चाँद लाए अमन और खुशियाँ,','नया साल लाए नई उम्मीदें और नए सपने,','माँ दुर्गा की कृपा सदा आप पर बनी रहे,','महादेव की असीम कृपा परिवार पर बनी रहे,','देश की आज़ादी और तिरंगे को नमन,','इस पावन पर्व पर दिल से मंगलकामनाएं,']
  };
  const SH_L2 = {
    love: ['तुम साथ हो तो हर लम्हा लगता है दुआ।','तेरे बिना ये ज़िंदगी अधूरी सी शाम है।','तुझसे जुड़कर ही मेरी हर दुआ पूरी होती है।','बस यूँ ही उम्र भर मेरा हाथ थामे रखना।','तेरी मौजूदगी से ही मेरा जहाँ मुकम्मल है।','इश्क़ का सबसे खूबसूरत नाम सिर्फ़ तुम हो।','हर जनम में बस तेरा ही साथ चाहिए।','तेरे साथ हर रास्ता सुहाना लगता है।','खुदा से माँगी हुई सबसे प्यारी नेमत हो तुम।','मेरी हर कहानी की पूरी हो गए हो तुम।'],
    sad: ['जब दिल की बात दिल में ही रह जाती है।','पर उसकी तकलीफ़ हर साँस में होती है।','कल जो अपने थे आज अजनबी बन जाते हैं।','शायद हमारी वफ़ा ही हमारी सबसे बड़ी भूल थी।','दर्द सहते-सहते हमने मुस्कुराना सीख लिया।','कुछ ज़ख्म वक्त के साथ भी नहीं भरते।','खामोश रहना ही अब सबसे बड़ा सुकून है।','जो खो गया उसे फिर पा नहीं सकते।','अधूरे वादे आज भी आँखें नम कर जाते हैं।','तन्हाई ही अब सबसे वफ़ादार साथी बन गई।','जो बदल गया उसे रोकना मुमकिन नहीं था।','अब किसी से कोई उम्मीद रखना छोड़ दिया।'],
    attitude: ['लोगों की सोच से हमारी पहचान नहीं बदलती।','तूफ़ान आने से पहले समंदर भी शांत रहता है।','कि तुम्हारी कामयाबी शोर मचा दे।','वक्त आने पर जवाब भी शाही देते हैं।','हमारा रुतबा हमारी मेहनत की कमाई है।','अकेले चलने का हौसला रखो, काफ़िला पीछे चलेगा।','जीत हमारी आदत है और मेहनत हमारी ताकत।','असली बादशाह वो है जो दिलों पर राज करे।','नाम बनाने में वक्त लगता है, पर फिर गूँजता है।','हम वो कहानी हैं जिसे लोग दोहराते हैं।','हमारी रफ़्तार देखकर ही लोग हैरान रह जाते हैं।','हम वहाँ उतरते हैं जहाँ हारना मना हो।'],
    motivation: ['सपने वो हैं जो तुम्हें सोने न दें।','बस खुद पर भरोसा कायम रखो।','कि कामयाबी खुद तुम्हारा पता पूछे।','कल कभी नहीं आता, जो करना है आज करो।','मंज़िल ज़रूर एक दिन कदम चूमेगी।','आज का पसीना कल की मुस्कुराहट बनेगा।','लगातार कोशिश ही तुम्हें सबसे आगे ले जाएगी।','असंभव कुछ नहीं, बस शुरुआत करने की देर है।','दुनिया तुम्हारी काबिलियत को एक दिन सलाम करेगी।','अपनी मेहनत से खुद की तक़दीर लिखो।','सफलता उन्हीं के कदम चूमती है जो डटे रहते हैं।','अपने लक्ष्य पर नज़र रखो और बढ़ते चलो।'],
    dosti: ['इससे बड़ी दौलत और क्या होगी।','जब सच्चे दोस्त साथ बैठ जाते हैं।','दुआ है हमारी यह दोस्ती उम्र भर सलामत रहे।','हर मुश्किल आसान लगती है जब यार साथ हों।','सच्ची यारी कभी पुरानी नहीं पड़ती।','एक कॉल पर जो दौड़ा चला आए वही असली यार है।','यारी हमारी हर दौलत से बढ़कर है।','खुश रहो यार, तुम्हारी हँसी ही हमारी ताकत है।','ज़िंदगी को जश्न बना जाते हैं दोस्त।','सच्ची दोस्ती होती है सबसे लाजवाब।','यारों की दुआएँ हर बला को टाल देती हैं।','सुकून मिलता है जब अपने पुराने दोस्त मिल जाते हैं।'],
    festival: ['जीवन भर प्रेम और समृद्धि बनी रहे।','आपका हर नया साल नई ऊँचाइयाँ लेकर आए।','सुख, शांति और समृद्धि से भरा रहे आपका जीवन।','आपके जीवन में खुशियों के हज़ारों रंग भर दे।','आपका आँगन सदा मुस्कान से महकता रहे।','सपरिवार आपको इस शुभ अवसर की ढेरों बधाई।','ईश्वर आपकी हर मनोकामना पूर्ण करे।','हर कार्य में सफलता और अपार सम्मान मिले।','प्रभु का आशीर्वाद सदा आपके परिवार पर बना रहे।','हँसी-खुशी और उमंग से भरा रहे आपका हर पल।','अपनों का साथ और बड़ों का आशीर्वाद सदा बना रहे।','यही हमारी दिल से हार्दिक शुभकामनाएं हैं।']
  };
  function getShayaris(topic) {
    const a = SH_L1[topic] || SH_L1.love, b = SH_L2[topic] || SH_L2.love, out = [];
    for (let i = 0; i < a.length; i++) for (let j = 0; j < b.length; j++) out.push(a[i] + '\n' + b[j]);
    return out; // 120 per topic × 6 = 720 unique shayaris!
  }

  function makePhotoSlotPng(label, shape, borderCol) {
    const c = document.createElement('canvas'); c.width = 420; c.height = 420;
    const g = c.getContext('2d');
    g.save(); g.translate(210, 210);
    traceShapePath(g, shape, 380, 380, 18);
    g.fillStyle = '#1E293B'; g.fill();
    g.strokeStyle = borderCol || '#FACC15'; g.lineWidth = 10; g.setLineDash([16, 12]); g.stroke();
    g.setLineDash([]);
    g.fillStyle = borderCol || '#FACC15'; g.textAlign = 'center';
    g.font = '800 58px sans-serif'; g.fillText('📷', 0, -14);
    g.font = '800 26px sans-serif'; g.fillText(label || 'ADD PHOTO', 0, 44);
    g.font = '700 18px sans-serif'; g.fillStyle = '#CBD5E1'; g.fillText('Tap 🔄 Replace', 0, 78);
    g.restore();
    return c.toDataURL('image/png');
  }

  function makeCalendarPng(accent = '#F43F5E') {
    const now = new Date(), m = now.getMonth(), y = now.getFullYear(), today = now.getDate();
    const mNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    const c = document.createElement('canvas'); c.width = 440; c.height = 360;
    const g = c.getContext('2d');
    g.fillStyle = 'rgba(15,23,42,0.82)'; g.beginPath(); g.roundRect ? g.roundRect(6, 6, 428, 348, 22) : g.rect(6, 6, 428, 348); g.fill();
    g.strokeStyle = accent; g.lineWidth = 4; g.stroke();
    g.fillStyle = accent; g.font = '800 28px sans-serif'; g.textAlign = 'center'; g.fillText(`${mNames[m]} ${y}`, 220, 46);
    g.fillStyle = '#94A3B8'; g.font = '800 18px sans-serif';
    ['S','M','T','W','T','F','S'].forEach((d, i) => g.fillText(d, 48 + i * 57, 86));
    const fd = new Date(y, m, 1).getDay(), td = new Date(y, m + 1, 0).getDate();
    let row = 0, col = fd; g.font = '700 20px sans-serif';
    for (let d = 1; d <= td; d++) {
      const cx = 48 + col * 57, cy = 128 + row * 40;
      if (d === today) { g.fillStyle = accent; g.beginPath(); g.arc(cx, cy - 6, 18, 0, Math.PI * 2); g.fill(); g.fillStyle = '#FFF'; }
      else g.fillStyle = '#F8FAFC';
      g.fillText(String(d), cx, cy);
      if (++col > 6) { col = 0; row++; }
    }
    return c.toDataURL('image/png');
  }

  const ANIM_TPL_CATS = [
    { id:'reels', label:'Reels/Thumb (20)' },
    { id:'wedding', label:'Wedding All (20)' },
    { id:'birthday', label:'Birthday/Cal (20)' },
    { id:'business', label:'Business/Shop (20)' },
    { id:'news', label:'News Desk (20)' },
    { id:'idcard', label:'ID 3D Flip (15)' },
    { id:'festival', label:'Festivals (20)' },
    { id:'shayari', label:'Shayari 720+' }
  ];

  function buildAnimatedTemplates() {
    const out = [];
    const add = (cat, id, name, ratio, c1, c2, acc, title, sub, font, slotShape = 'rounded', extra = {}) =>
      out.push({ cat, id, name, ratio, c1, c2, acc, title, sub, font, slotShape, ...extra });

    const rSeeds = [
      ['Viral Reel Hook','WATCH TILL END','PART 01 • SHOCKING','#0F172A','#DC2626','#FACC15','Anton','rounded'],
      ['Income Proof','₹50,000 / MONTH','100% REAL PROOF','#052E16','#16A34A','#4ADE80','Anton','rounded'],
      ['Mini Vlog Intro','A DAY IN MY LIFE','MINI VLOG • 2026','#1E1B4B','#7C3AED','#F472B6','Poppins','circle'],
      ['Tech Review','PRO vs FREE','WHICH ONE WINS?','#020617','#2563EB','#38BDF8','Montserrat','rounded'],
      ['Hindi Viral','बड़ा खुलासा!','अंत तक ज़रूर देखें','#450A0A','#DC2626','#FEF08A','Bakbak One','circle']
    ];
    rSeeds.forEach(([nm, t, s, c1, c2, ac, fn, sh], i) => {
      ['9:16','16:9','4:5','1:1'].forEach((rt, ri) => add('reels', `at_r_${i}_${ri}`, `${nm} (${rt})`, rt, c1, c2, ac, t, s, fn, sh));
    });

    const wSeeds = [
      ['Hindu Royal Maroon','॥ शुभ विवाह ॥','राहुल संग प्रिया • 15 Feb','#4C0519','#881337','#FDE047','Amita','arch'],
      ['Muslim Nikah Gold','NIKAH INVITATION','Aisha & Sameer • 8 PM','#022C22','#065F46','#FACC15','Great Vibes','arch_pointed'],
      ['Christian White Lace','WEDDING DAY','Daniel & Sophia • July','#1E293B','#334155','#FFFFFF','Great Vibes','circle'],
      ['Sikh Anand Karaj','ANAND KARAJ','Harpreet & Simran • 10 AM','#451A03','#92400E','#FEF08A','Cinzel','arch'],
      ['Royal Save Date','SAVE THE DATE','Together Forever ❤️','#1E1B4B','#4C1D95','#FDE047','Playfair Display','heart']
    ];
    wSeeds.forEach(([nm, t, s, c1, c2, ac, fn, sh], i) => {
      ['9:16','4:5','1:1','16:9'].forEach((rt, ri) => add('wedding', `at_w_${i}_${ri}`, `${nm} (${rt})`, rt, c1, c2, ac, t, s, fn, sh, { cal: ri === 1 }));
    });

    const bSeeds = [
      ['Birthday Calendar','HAPPY BIRTHDAY','ROHAN • SPECIAL DAY','#09090B','#27272A','#F43F5E','Dancing Script','rounded'],
      ['Kids 1st B-Day','OUR LITTLE STAR','1ST BIRTHDAY 🎉','#082F49','#0284C7','#FACC15','Poppins','circle'],
      ['Hindi Janmadin','जन्मदिन की बधाई','ईश्वर आपको दीर्घायु दे','#4C0519','#881337','#FEF08A','Rozha One','heart'],
      ['Girl Pink Floral','Happy Birthday','PRIYA • STAY BLESSED','#500724','#BE185D','#FBCFE8','Great Vibes','circle'],
      ['Neon Party Night','PARTY TIME!','CHEERS TO YOU 🎂','#090D1F','#581C87','#22D3EE','Orbitron','starburst']
    ];
    bSeeds.forEach(([nm, t, s, c1, c2, ac, fn, sh], i) => {
      ['9:16','4:5','1:1','16:9'].forEach((rt, ri) => add('birthday', `at_b_${i}_${ri}`, `${nm} (${rt})`, rt, c1, c2, ac, t, s, fn, sh, { cal: ri % 2 === 0 }));
    });

    const bzSeeds = [
      ['Grocery Mega Offer','FRESH GROCERY','FLAT 30% OFF TODAY','#052E16','#15803D','#FACC15','Anton','rounded'],
      ['Burger Delivery','CRISPY BURGER','FREE HOME DELIVERY','#0F172A','#EA580C','#FACC15','Anton','circle'],
      ['Coaching Admission','ADMISSION OPEN','NEW BATCH • FREE DEMO','#1E1B4B','#7C3AED','#FDE047','Montserrat','rounded'],
      ['Kirana Hindi','महाबचत ऑफर!','राशन पर भारी छूट','#450A0A','#DC2626','#FEF08A','Bakbak One','starburst'],
      ['Brand Agency','GROW YOUR BRAND','ADS • REELS • DESIGN','#0F172A','#2563EB','#38BDF8','Montserrat','shield']
    ];
    bzSeeds.forEach(([nm, t, s, c1, c2, ac, fn, sh], i) => {
      ['9:16','4:5','1:1','16:9'].forEach((rt, ri) => add('business', `at_bz_${i}_${ri}`, `${nm} (${rt})`, rt, c1, c2, ac, t, s, fn, sh));
    });

    const nwSeeds = [
      ['Breaking News Red','BREAKING NEWS','आज की सबसे बड़ी खबर देखें','#0F172A','#DC2626','#FEF08A','Teko','rect'],
      ['Live TV Hindi','ताज़ा समाचार ● LIVE','शहर से सीधी रिपोर्ट','#1E3A8A','#B91C1C','#FFFFFF','Bakbak One','rect'],
      ['Tech Bulletin','TECH UPDATE','NEW LAUNCH & FULL REVIEW','#090D1F','#7C3AED','#38BDF8','Montserrat','rounded'],
      ['Sports Desk','SPORTS BREAKING','INDIA WINS THRILLING MATCH!','#052E16','#16A34A','#FACC15','Anton','rounded'],
      ['City Alert','CITY ALERT','IMPORTANT NOTICE TODAY','#18181B','#DC2626','#FFFFFF','Oswald','rect']
    ];
    nwSeeds.forEach(([nm, t, s, c1, c2, ac, fn, sh], i) => {
      ['16:9','9:16','4:5','1:1'].forEach((rt, ri) => add('news', `at_nw_${i}_${ri}`, `${nm} (${rt})`, rt, c1, c2, ac, t, s, fn, sh));
    });

    const idSeeds = [
      ['Corporate ID','APEX TECH PVT LTD','RAHUL VERMA • DESIGNER','#0F172A','#16A34A','#FACC15','Montserrat','circle'],
      ['School ID Card','HIGH SEC. SCHOOL','RADHIKA • CLASS 10TH','#1E3A8A','#DC2626','#FFFFFF','Poppins','rounded'],
      ['College Pass','LIBERTY COLLEGE','AMAN KUMAR • B.A. HONS','#0F172A','#1D4ED8','#FACC15','Montserrat','circle'],
      ['Press Media ID','INDIA NEWS 24','PRESS REPORTER • VIP','#09090B','#DC2626','#FEF08A','Anton','rounded'],
      ['Creator VIP Pass','FIGENTRA STUDIO','ALL ACCESS CREATOR PASS','#1E1B4B','#7C3AED','#22D3EE','Orbitron','shield']
    ];
    idSeeds.forEach(([nm, t, s, c1, c2, ac, fn, sh], i) => {
      ['9:16','4:5','16:9'].forEach((rt, ri) => add('idcard', `at_id_${i}_${ri}`, `${nm} (${rt})`, rt, c1, c2, ac, t, s, fn, sh, { flip3d: true }));
    });

    const fSeeds = [
      ['Diwali Wishes','शुभ दीपावली 🪔','रोशनी और खुशियों का पर्व','#451A03','#B45309','#FEF08A','Rozha One','arch'],
      ['Holi Festival','होली की शुभकामनाएं','रंगों से भरा रहे जीवन','#581C87','#EC4899','#FACC15','Yatra One','circle'],
      ['Eid Mubarak','EID MUBARAK 🌙','Peace, Joy & Blessings','#022C22','#065F46','#FDE047','Cinzel','arch_pointed'],
      ['15 Aug / 26 Jan','जय हिन्द 🇮🇳','स्वतंत्रता दिवस की बधाई','#EA580C','#16A34A','#FFFFFF','Rozha One','shield'],
      ['Happy New Year','HAPPY NEW YEAR','2027 • NEW CHAPTER ✨','#09090B','#451A03','#FACC15','Cinzel','starburst']
    ];
    fSeeds.forEach(([nm, t, s, c1, c2, ac, fn, sh], i) => {
      ['9:16','4:5','1:1','16:9'].forEach((rt, ri) => add('festival', `at_f_${i}_${ri}`, `${nm} (${rt})`, rt, c1, c2, ac, t, s, fn, sh));
    });

    return out;
  }
  const ANIM_TEMPLATES = buildAnimatedTemplates();

  async function loadAnimatedTemplate(tpl, customText = null) {
    IE.stopPlayback();
    const st = IE.state;
    st.ratio = tpl.ratio || '9:16';
    st.bg.mode = 'gradient'; st.bg.color = tpl.c1; st.bg.color2 = tpl.c2; st.bg.blurLevel = 0;
    st.clips = []; st.overlays = []; st.texts = []; st.stickers = []; st.selected = null; st.currentTime = 0;
    await IE.addColorCanvasClip(tpl.c1, tpl.c2, 6, false);

    // 1. Smart Frame Photo Slot (Replaceable in exact shape/size!)
    const slotUrl = makePhotoSlotPng(tpl.flip3d ? 'ID PHOTO' : 'ADD PHOTO', tpl.slotShape || 'rounded', tpl.acc);
    const slotSticker = {
      id: IE.uid('S'), name: '📷 Photo Frame', src: slotUrl,
      isSmartFrame: true, smartShape: tpl.slotShape || 'rounded', smartBorderW: 8, smartBorderCol: tpl.acc,
      start: 0, duration: 6, x: 50, y: tpl.cal ? 34 : 48, size: tpl.cal ? 34 : 42, aspect: 1,
      opacity: 1, rotation: 0, animation: tpl.flip3d ? 'flip_x' : 'pop_in', animSpeed: 1, keyframes: []
    };
    st.stickers.push(slotSticker);

    // Optional Auto-Calendar layer
    if (tpl.cal) {
      st.stickers.push({
        id: IE.uid('S'), name: '📅 Auto Calendar', src: makeCalendarPng(tpl.acc),
        start: 0.4, duration: 5.6, x: 50, y: 79, size: 34, aspect: 1.22,
        opacity: 1, rotation: 0, animation: 'slide_up', animSpeed: 1, keyframes: []
      });
    }

    // 2. Animated Headline & Subtitle Texts
    st.texts.push({
      id: IE.uid('T'), text: customText || tpl.title, start: 0.1, duration: 5.9,
      x: 50, y: tpl.cal ? 58 : 18, fontSize: customText ? 36 : 52, font: tpl.font || 'Montserrat',
      color: tpl.acc || '#FACC15', color2: '#FFFFFF', useGradient: false,
      strokeColor: '#000000', strokeWidth: 5, shadowBlur: 10, glowColor: '',
      letterSpacing: 0, bgEnabled: false, bgColor: '#0F172A',
      animation: 'pop_in', animSpeed: 1, keyframes: []
    });
    if (tpl.sub && !customText) {
      st.texts.push({
        id: IE.uid('T'), text: tpl.sub, start: 0.5, duration: 5.5,
        x: 50, y: tpl.cal ? 92 : 82, fontSize: 34, font: 'Poppins',
        color: '#FFFFFF', color2: tpl.acc, useGradient: false,
        strokeColor: '#000000', strokeWidth: 3, shadowBlur: 8, glowColor: '',
        letterSpacing: 0, bgEnabled: true, bgColor: 'rgba(15,23,42,0.78)',
        animation: 'slide_up', animSpeed: 1, keyframes: []
      });
    }

    IE.selectItem('sticker', slotSticker.id);
    IE.pushUndo(); IE.renderTimeline(); IE.syncMonitor(true);
    IE.showToast(`Loaded: ${tpl.name} — Tap 🔄 Replace on photo frame!`);
  }

  /* ==================== 5. UNIFIED SHAPES (42) + ARROWS (26) + ANIMATED TEMPLATES (150+ & 720 SHAYARI) UI ==================== */
  let mainMode = 'shapes'; // 'shapes' | 'arrows' | 'templates'
  let vecSub = 'pick', tplCat = 'reels', shTopic = 'love';
  let vecCfg = { kind:'shape', id:'rounded', fillMode:'solid', color:'#3B82F6', color2:'#FACC15', color3:'', gradAngle:45, strokeWidth:0, strokeColor:'#FFFFFF', shadowBlur:10, neon:false, cornerRadius:16, flipX:false, flipY:false, crop:{top:0,right:0,bottom:0,left:0}, anim:'pop_in', innerZoom:1, innerX:0, innerY:0, innerRot:0 };
  let vecPhotoImg = null;

  const vecPhotoIn = document.createElement('input'); vecPhotoIn.type = 'file'; vecPhotoIn.accept = 'image/*'; vecPhotoIn.className = 'hidden-input'; document.body.appendChild(vecPhotoIn);
  vecPhotoIn.onchange = e => {
    const f = e.target.files?.[0]; if (!f) return;
    const r = new FileReader();
    r.onload = async () => {
      vecPhotoImg = await loadImgLocal(r.result).catch(() => null);
      if (!vecPhotoImg) return;
      vecCfg.fillMode = 'image'; vecCfg.innerZoom = 1; vecCfg.innerX = 0; vecCfg.innerY = 0; vecCfg.innerRot = 0;
      updateOrInsertVector(false);
      IE.showToast('Photo filled inside ' + vecCfg.kind + '!');
    };
    r.readAsDataURL(f); e.target.value = '';
  };

  function updateOrInsertVector(createNew = false) {
    const { url, aspect } = renderVectorToDataUrl(vecCfg, vecPhotoImg);
    const sel = IE.state.selected?.track === 'sticker' ? IE.getSelectedItem() : null;
    if (!createNew && sel && sel.isProVector) {
      sel.src = url; sel.aspect = aspect; sel.animation = vecCfg.anim;
      sel.name = (vecCfg.kind === 'arrow' ? '➤ ' : '⬡ ') + vecCfg.id.toUpperCase();
      sel.vecCfg = JSON.parse(JSON.stringify(vecCfg));
      IE.syncMonitor(false);
      return sel;
    }
    const it = {
      id: IE.uid('S'), name: (vecCfg.kind === 'arrow' ? '➤ ' : '⬡ ') + vecCfg.id.toUpperCase(),
      src: url, isProVector: true, vecCfg: JSON.parse(JSON.stringify(vecCfg)),
      start: IE.state.currentTime, duration: 4.5, x: 50, y: 50,
      size: vecCfg.kind === 'arrow' ? 28 : 34, aspect,
      opacity: 1, rotation: 0, animation: vecCfg.anim || 'pop_in', animSpeed: 1, keyframes: []
    };
    IE.state.stickers.push(it); IE.selectItem('sticker', it.id);
    IE.pushUndo(); IE.renderTimeline(); IE.syncMonitor(false);
    return it;
  }

  function renderShapesTemplatesStudio(toolId, tray, head, bindDone) {
    if (toolId === 'templates_studio') mainMode = 'templates';
    let q = '', shLim = 20;

    const draw = () => {
      const sel = IE.state.selected?.track === 'sticker' ? IE.getSelectedItem() : null;
      if (sel && sel.isProVector && sel.vecCfg) vecCfg = { ...vecCfg, ...sel.vecCfg };

      tray.innerHTML = head('⬡ 42 Shapes • 26 Arrows • 150+ Animated Templates') + `
        <div class="sa-tabs" id="saTopTabs">
          <button class="sa-tab ${mainMode === 'shapes' ? 'active' : ''}" data-sm="shapes">⬡ Shapes (42)</button>
          <button class="sa-tab ${mainMode === 'arrows' ? 'active' : ''}" data-sm="arrows">➤ Arrows (26)</button>
          <button class="sa-tab ${mainMode === 'templates' ? 'active' : ''}" data-sm="templates">✨ Templates + 720 Shayari</button>
          ${sel && !sel.privacyMode ? `<button class="sa-tab" id="saSmartRepBtn" style="background:#14B8A6;color:#042F2E;border-color:#14B8A6;">🔄 Replace Photo</button>` : ''}
        </div>
        <div id="saBody"></div>
      `;

      tray.querySelectorAll('#saTopTabs [data-sm]').forEach(b => b.onclick = () => {
        mainMode = b.dataset.sm;
        if (mainMode === 'shapes') vecCfg.kind = 'shape';
        if (mainMode === 'arrows') vecCfg.kind = 'arrow';
        draw();
      });
      if (document.getElementById('saSmartRepBtn')) {
        document.getElementById('saSmartRepBtn').onclick = () => openSmartFrameModal(sel, true);
      }
      const body = document.getElementById('saBody');

      if (mainMode === 'shapes' || mainMode === 'arrows') {
        const isAr = mainMode === 'arrows';
        const list = isAr ? PRO_ARROWS : PRO_SHAPES;
        vecCfg.kind = isAr ? 'arrow' : 'shape';
        body.innerHTML = `
          <div class="sub-tabs" id="saVecSubs" style="margin-bottom:6px;">
            <button class="sub-tab ${vecSub === 'pick' ? 'active' : ''}" data-vs="pick">${isAr ? '➤ Pick (26)' : '⬡ Pick (42)'}</button>
            <button class="sub-tab ${vecSub === 'color' ? 'active' : ''}" data-vs="color">🎨 Color/Grad</button>
            <button class="sub-tab ${vecSub === 'crop' ? 'active' : ''}" data-vs="crop">✂️ Crop/Anim</button>
            <button class="sub-tab ${vecSub === 'photo' ? 'active' : ''}" data-vs="photo">🖼️ Photo Fill</button>
          </div>
          <div id="saVecPane"></div>
        `;
        body.querySelectorAll('#saVecSubs .sub-tab').forEach(b => b.onclick = () => { vecSub = b.dataset.vs; draw(); });
        const pane = document.getElementById('saVecPane');

        if (vecSub === 'pick') {
          pane.innerHTML = `
            <div class="sa-grid-5" id="saVGrid">${list.map(([id, lb]) => `<button class="sa-tile ${vecCfg.id === id ? 'active' : ''}" data-vid="${id}"><canvas width="44" height="32"></canvas><span>${lb}</span></button>`).join('')}</div>
            <div class="row" style="margin-bottom:0;">
              <button class="btn sm primary full" id="saAddNew">+ Add New ${isAr ? 'Arrow' : 'Shape'}</button>
              <button class="btn sm teal full" id="saGoCol">🎨 Color/Grad</button>
              <button class="btn sm blue full" id="saGoPh">🖼️ Photo Fill</button>
            </div>`;
          pane.querySelectorAll('.sa-tile').forEach(t => {
            const cv = t.querySelector('canvas'), g = cv.getContext('2d');
            g.save(); g.translate(22, 16);
            isAr ? traceArrowPath(g, t.dataset.vid, 34, 22) : traceShapePath(g, t.dataset.vid, 32, 24, 18);
            g.fillStyle = t.dataset.vid === vecCfg.id ? '#FACC15' : '#E2E8F0'; g.fill(); g.restore();
            t.onclick = () => { vecCfg.id = t.dataset.vid; updateOrInsertVector(false); draw(); };
          });
          document.getElementById('saAddNew').onclick = () => { updateOrInsertVector(true); IE.showToast('Added new ' + vecCfg.kind); };
          document.getElementById('saGoCol').onclick = () => { vecSub = 'color'; draw(); };
          document.getElementById('saGoPh').onclick = () => { vecSub = 'photo'; draw(); };
        } else if (vecSub === 'color') {
          pane.innerHTML = `
            <div class="scroll-row" style="margin-bottom:6px;">
              ${[['solid','Solid'],['gradient','Multi-Grad'],['radial','Radial'],['none','Transparent']].map(([m, lb]) => `<button class="btn sm ${vecCfg.fillMode === m ? 'active' : ''}" data-fm="${m}">${lb}</button>`).join('')}
              <button class="btn sm ${vecCfg.neon ? 'active' : ''}" id="saNeon">✨ Neon</button>
            </div>
            <div class="row">
              <input type="color" id="saC1" value="${vecCfg.color}" style="width:32px;height:28px;border:none;background:none;" />
              ${(vecCfg.fillMode === 'gradient' || vecCfg.fillMode === 'radial') ? `<input type="color" id="saC2" value="${vecCfg.color2}" style="width:32px;height:28px;border:none;background:none;" /><input type="color" id="saC3" value="${vecCfg.color3 || '#EF4444'}" style="width:32px;height:28px;border:none;background:none;" /><button class="btn sm" id="saC3T">${vecCfg.color3 ? '2-Col' : '+ 3rd'}</button>` : ''}
              <span style="font-size:10px;color:#94A3B8;margin-left:auto;">Border:</span>
              <input type="color" id="saSC" value="${vecCfg.strokeColor}" style="width:32px;height:28px;border:none;background:none;" />
            </div>
            <div class="row" style="margin-bottom:0;">
              <div style="flex:1;"><div class="slider-head"><span>Border</span><span>${vecCfg.strokeWidth}px</span></div><input type="range" id="saSW" min="0" max="24" value="${vecCfg.strokeWidth}" /></div>
              <div style="flex:1;"><div class="slider-head"><span>Shadow/Glow</span><span>${vecCfg.shadowBlur}</span></div><input type="range" id="saSB" min="0" max="40" value="${vecCfg.shadowBlur}" /></div>
            </div>`;
          pane.querySelectorAll('[data-fm]').forEach(b => b.onclick = () => { vecCfg.fillMode = b.dataset.fm; if (vecCfg.fillMode === 'none' && !vecCfg.strokeWidth) vecCfg.strokeWidth = 8; updateOrInsertVector(false); draw(); });
          document.getElementById('saNeon').onclick = () => { vecCfg.neon = !vecCfg.neon; if (vecCfg.neon && !vecCfg.shadowBlur) vecCfg.shadowBlur = 22; updateOrInsertVector(false); draw(); };
          document.getElementById('saC1').oninput = e => { vecCfg.color = e.target.value; updateOrInsertVector(false); };
          if (document.getElementById('saC2')) document.getElementById('saC2').oninput = e => { vecCfg.color2 = e.target.value; updateOrInsertVector(false); };
          if (document.getElementById('saC3')) document.getElementById('saC3').oninput = e => { vecCfg.color3 = e.target.value; updateOrInsertVector(false); };
          if (document.getElementById('saC3T')) document.getElementById('saC3T').onclick = () => { vecCfg.color3 = vecCfg.color3 ? '' : '#EF4444'; updateOrInsertVector(false); draw(); };
          document.getElementById('saSC').oninput = e => { vecCfg.strokeColor = e.target.value; if (!vecCfg.strokeWidth) vecCfg.strokeWidth = 6; updateOrInsertVector(false); };
          document.getElementById('saSW').oninput = e => { vecCfg.strokeWidth = Number(e.target.value); updateOrInsertVector(false); };
          document.getElementById('saSB').oninput = e => { vecCfg.shadowBlur = Number(e.target.value); updateOrInsertVector(false); };
        } else if (vecSub === 'crop') {
          const cr = vecCfg.crop;
          pane.innerHTML = `
            <div class="scroll-row" style="margin-bottom:6px;">
              ${[['pop_in','Pop In'],['float','Float'],['pulse','Pulse'],['bounce','Bounce'],['slide_left','Slide L'],['spin_in','Spin'],['none','Static']].map(([a, lb]) => `<button class="btn sm ${vecCfg.anim === a ? 'active' : ''}" data-va="${a}">${lb}</button>`).join('')}
            </div>
            <div class="scroll-row" style="margin-bottom:6px;">
              <button class="btn sm" id="saFlH">⇄ Flip H</button><button class="btn sm" id="saFlV">⇅ Flip V</button>
              <button class="btn sm" data-cp="0,0,50,0">Half Top</button><button class="btn sm" data-cp="50,0,0,0">Half Bot</button>
              <button class="btn sm" data-cp="0,50,0,0">Half L</button><button class="btn sm" data-cp="0,0,0,50">Half R</button>
              <button class="btn sm" data-cp="0,0,0,0">↺ Reset</button>
            </div>
            <div class="row" style="margin-bottom:0;">
              <div style="flex:1;"><div class="slider-head"><span>Crop T/B</span><span>${cr.top}/${cr.bottom}%</span></div><input type="range" id="saCT" min="0" max="75" value="${cr.top}" /></div>
              <div style="flex:1;"><div class="slider-head"><span>Crop L/R</span><span>${cr.left}/${cr.right}%</span></div><input type="range" id="saCL" min="0" max="75" value="${cr.left}" /></div>
              ${!isAr ? `<div style="flex:1;"><div class="slider-head"><span>Round</span><span>${vecCfg.cornerRadius}%</span></div><input type="range" id="saCR" min="0" max="50" value="${vecCfg.cornerRadius}" /></div>` : ''}
            </div>`;
          pane.querySelectorAll('[data-va]').forEach(b => b.onclick = () => { vecCfg.anim = b.dataset.va; updateOrInsertVector(false); draw(); });
          document.getElementById('saFlH').onclick = () => { vecCfg.flipX = !vecCfg.flipX; updateOrInsertVector(false); };
          document.getElementById('saFlV').onclick = () => { vecCfg.flipY = !vecCfg.flipY; updateOrInsertVector(false); };
          pane.querySelectorAll('[data-cp]').forEach(b => b.onclick = () => { const [t, r, bt, l] = b.dataset.cp.split(',').map(Number); vecCfg.crop = { top: t, right: r, bottom: bt, left: l }; updateOrInsertVector(false); draw(); });
          document.getElementById('saCT').oninput = e => { vecCfg.crop.top = Number(e.target.value); updateOrInsertVector(false); };
          document.getElementById('saCL').oninput = e => { vecCfg.crop.left = Number(e.target.value); updateOrInsertVector(false); };
          if (document.getElementById('saCR')) document.getElementById('saCR').oninput = e => { vecCfg.cornerRadius = Number(e.target.value); updateOrInsertVector(false); };
        } else {
          pane.innerHTML = `
            <div class="row">
              <button class="btn blue full" id="saPickPh">📷 Fill Photo Inside ${isAr ? 'Arrow' : 'Shape'}</button>
              ${vecPhotoImg ? `<button class="btn sm danger" id="saClrPh">✕</button>` : ''}
            </div>
            ${vecPhotoImg ? `
              <div class="row" style="margin-bottom:0;">
                <div style="flex:1;"><div class="slider-head"><span>Zoom</span><span>${Math.round(vecCfg.innerZoom * 100)}%</span></div><input type="range" id="saIZ" min="60" max="320" value="${Math.round(vecCfg.innerZoom * 100)}" /></div>
                <div style="flex:1;"><div class="slider-head"><span>Move X</span><span>${vecCfg.innerX}%</span></div><input type="range" id="saIX" min="-80" max="80" value="${vecCfg.innerX}" /></div>
                <div style="flex:1;"><div class="slider-head"><span>Move Y</span><span>${vecCfg.innerY}%</span></div><input type="range" id="saIY" min="-80" max="80" value="${vecCfg.innerY}" /></div>
              </div>` : '<div style="font-size:11px;color:#94A3B8;">Pick any gallery photo to fill inside this exact shape/arrow!</div>'}
          `;
          document.getElementById('saPickPh').onclick = () => vecPhotoIn.click();
          if (document.getElementById('saClrPh')) document.getElementById('saClrPh').onclick = () => { vecPhotoImg = null; vecCfg.fillMode = 'solid'; updateOrInsertVector(false); draw(); };
          if (document.getElementById('saIZ')) document.getElementById('saIZ').oninput = e => { vecCfg.innerZoom = Number(e.target.value) / 100; updateOrInsertVector(false); };
          if (document.getElementById('saIX')) document.getElementById('saIX').oninput = e => { vecCfg.innerX = Number(e.target.value); updateOrInsertVector(false); };
          if (document.getElementById('saIY')) document.getElementById('saIY').oninput = e => { vecCfg.innerY = Number(e.target.value); updateOrInsertVector(false); };
        }
      } else {
        // ANIMATED TEMPLATES + 720 SHAYARI
        body.innerHTML = HUB.searchBarHtml('Search templates (Wedding, Birthday, News, Grocery, ID, Shayari)...', 'saTpSr') +
          `<div class="sub-tabs" id="saTpCats">${ANIM_TPL_CATS.map(c => `<button class="sub-tab ${tplCat === c.id ? 'active' : ''}" data-tc="${c.id}">${c.label}</button>`).join('')}</div>
           <div id="saTpOut"></div>`;
        const renderTp = () => {
          const out = document.getElementById('saTpOut');
          if (tplCat === 'shayari') {
            const list = getShayaris(shTopic).filter(s => !q || s.toLowerCase().includes(q));
            const sl = list.slice(0, shLim);
            out.innerHTML = `
              <div class="scroll-row" style="margin-bottom:6px;">
                ${[['love','Love (120)'],['sad','Sad (120)'],['attitude','Attitude (120)'],['motivation','Motivation (120)'],['dosti','Dosti (120)'],['festival','Festival (120)']].map(([id, lb]) => `<button class="btn sm ${shTopic === id ? 'active' : ''}" data-sht="${id}">${lb}</button>`).join('')}
              </div>
              <div style="max-height:145px;overflow-y:auto;">
                ${sl.map((txt, idx) => `<div class="sa-sh-card"><div style="font-size:11.5px;color:#F8FAFC;white-space:pre-line;margin-bottom:5px;">${txt}</div><div class="row" style="margin-bottom:0;"><button class="btn sm primary full" data-shv="${idx}">🎬 Make Reel</button><button class="btn sm teal full" data-shadd="${idx}">+ Add Text</button></div></div>`).join('')}
                ${list.length > shLim ? `<button class="btn sm full" id="saShMore">Load More Shayari ↓</button>` : ''}
              </div>`;
            out.querySelectorAll('[data-sht]').forEach(b => b.onclick = () => { shTopic = b.dataset.sht; shLim = 20; renderTp(); });
            if (document.getElementById('saShMore')) document.getElementById('saShMore').onclick = () => { shLim += 25; renderTp(); };
            out.querySelectorAll('[data-shadd]').forEach(b => b.onclick = () => {
              const txt = sl[Number(b.dataset.shadd)];
              IE.state.texts.push({ id: IE.uid('T'), text: txt, start: IE.state.currentTime, duration: 5, x: 50, y: 50, fontSize: 36, font: 'Kalam', color: '#FEF08A', color2: '#FFFFFF', useGradient: false, strokeColor: '#000', strokeWidth: 3, shadowBlur: 8, glowColor: '', letterSpacing: 0, bgEnabled: true, bgColor: 'rgba(15,23,42,0.75)', animation: 'fade_in', animSpeed: 1, keyframes: [] });
              IE.pushUndo(); IE.renderTimeline(); IE.syncMonitor(false); IE.showToast('Shayari added to timeline!');
            });
            out.querySelectorAll('[data-shv]').forEach(b => b.onclick = () => {
              const txt = sl[Number(b.dataset.shv)];
              loadAnimatedTemplate({ name:'Shayari Reel', ratio:'9:16', c1:'#0F172A', c2:'#4C0519', acc:'#FDE047', font:'Kalam', slotShape:'circle', title:'Shayari', sub:'' }, txt);
            });
            return;
          }
          let list = q ? ANIM_TEMPLATES : ANIM_TEMPLATES.filter(t => t.cat === tplCat);
          if (q) list = list.filter(t => (t.name + ' ' + t.title + ' ' + t.cat).toLowerCase().includes(q));
          out.innerHTML = `<div class="sa-tp-grid">${list.map(t => `
            <div class="sa-tp-card" data-tid="${t.id}">
              <div class="sa-tp-prev" style="background:linear-gradient(135deg,${t.c1},${t.c2});">
                <span class="sa-tp-badge">${t.ratio}</span>
                <div style="font-size:11.5px;font-weight:900;color:${t.acc};">${t.title}</div>
                <div style="font-size:8.5px;color:#E2E8F0;margin-top:2px;">${t.sub}</div>
              </div>
              <div style="font-size:10px;font-weight:700;color:#F8FAFC;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${t.name}</div>
            </div>`).join('')}</div>`;
          out.querySelectorAll('[data-tid]').forEach(c => c.onclick = () => {
            const t = ANIM_TEMPLATES.find(x => x.id === c.dataset.tid);
            if (t) loadAnimatedTemplate(t);
          });
        };
        body.querySelectorAll('#saTpCats .sub-tab').forEach(b => b.onclick = () => { tplCat = b.dataset.tc; body.querySelectorAll('#saTpCats .sub-tab').forEach(x => x.classList.toggle('active', x === b)); renderTp(); });
        document.getElementById('saTpSrIn').oninput = e => { q = e.target.value.trim().toLowerCase(); renderTp(); };
        document.getElementById('saTpSrClr').onclick = () => { document.getElementById('saTpSrIn').value = ''; q = ''; renderTp(); };
        renderTp();
      }
      bindDone();
    };
    draw();
    return true;
  }

  HUB.registerPack('shapes-templates-pack', {
    PRO_SHAPES, PRO_ARROWS, ANIM_TEMPLATES, openSmartFrameModal, loadAnimatedTemplate,
    renderTool(toolId, tray, head, bindDone) {
      if (toolId === 'shapes_arrows' || toolId === 'templates_studio') return renderShapesTemplatesStudio(toolId, tray, head, bindDone);
      return false;
    }
  });
})();
