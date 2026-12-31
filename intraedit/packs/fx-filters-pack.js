/* IntraEdit Pack 3 — packs/fx-filters-pack.js
 * Complete Pro Filters, Video FX, Body FX, Quality/Adjust & Face Retouch/Makeup/Lenses/Lip-Sync Studio
 * 1. Filters (7 Categories × 75 = 525+ Pro Filters — natively registered into IE.FILTERS for Live + Export)
 * 2. Video FX (9 Categories × 75 = 675+ Video FX — Intensity, Speed, Color Tint, Live + Export)
 * 3. Body FX (8 Categories × 75 = 600+ Body & Action FX — Aura, Lightning, Fire, Cyber, Laser Eyes, Wings, Energy, Ghost + Pin to Timeline)
 * 4. Adjust, Quality & Retouch Studio (Auto Enhance/Color/Adjust, HD Quality, Stabilize, Denoise, Color Match, 14 Manual Sliders,
 *    Face Retouch & Auto-Makeup, 24+ Rare Eye Lenses & Talking Lip-Sync Mouth Overlays)
 */
(() => {
  'use strict';
  const IE = window.IE;
  const HUB = window.IE_HUB;
  if (!IE || !HUB) return;

  /* ==================== 1. STYLES ==================== */
  const css = document.createElement('style');
  css.textContent = `
    .fxp-grid-wrap { position:relative; max-height:175px; overflow-y:auto; padding-right:2px; }
    .fxp-grid-4 { display:grid; grid-template-columns:repeat(4,1fr); gap:6px; }
    .fxp-grid-3 { display:grid; grid-template-columns:repeat(3,1fr); gap:6px; }
    .fxp-card { position:relative; background:#1B2436; border:1px solid #2D3B52; border-radius:9px; padding:6px 4px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:4px; cursor:pointer; min-height:62px; overflow:hidden; text-align:center; color:#F8FAFC; }
    .fxp-card.active { border-color:#EF4444; background:#2D1B22; color:#FCA5A5; }
    .fxp-prev { width:100%; height:30px; border-radius:6px; background:linear-gradient(135deg,#F97316,#3B82F6,#10B981); display:grid; place-items:center; font-size:14px; font-weight:900; }
    .fxp-nm { font-size:9px; color:#CBD5E1; font-weight:700; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:100%; }
    .fxp-card.active .fxp-nm { color:#FCA5A5; }
    .fxp-tabs { display:flex; gap:4px; overflow-x:auto; scrollbar-width:none; margin-bottom:7px; padding-bottom:2px; }
    .fxp-tabs::-webkit-scrollbar { display:none; }
    .fxp-tab { height:30px; padding:0 10px; border-radius:8px; border:1px solid #28344A; background:#1B2436; color:#94A3B8; font-size:11px; font-weight:800; cursor:pointer; white-space:nowrap; flex-shrink:0; }
    .fxp-tab.active { background:#EF4444; border-color:#EF4444; color:#FFF; }
  `;
  document.head.appendChild(css);

  /* ==================== 2. 525+ PRO FILTERS (7 CATEGORIES × 75) ==================== */
  const FILTER_CATS = [
    { id: 'cinematic', label: 'Cinematic (75)' },
    { id: 'horror', label: 'Horror/Night (75)' },
    { id: 'retro200', label: '200-Yr Film/CCD (75)' },
    { id: 'glow', label: 'Glow/Natural (75)' },
    { id: 'landscape', label: 'Landscape (75)' },
    { id: 'mono', label: 'Mono/Noir (75)' },
    { id: 'hd', label: 'HD/Vivid/Pop (75)' }
  ];

  function buildFiltersDB() {
    const out = {};
    const specs = {
      cinematic: {
        names: ['Teal Blockbuster','Bollywood Gold','IMAX Drama','Dune Warm','Matrix Tint','Blade 2049','Anamorphic','Studio Cinema','Hollywood','Mumbai Rain','Royal Epic','Thriller Cold','Sunset Film','Action Grit','Indie Movie'],
        base: [
          [100,120,130,-8,6], [104,116,135,-12,18], [94,132,92,-4,10], [102,118,125,-10,28], [96,125,112,48,8],
          [98,126,138,-14,22], [100,115,110,-6,12], [106,112,114,0,6], [96,128,122,-5,14], [92,122,88,-16,5],
          [104,118,128,-8,20], [90,134,82,-22,4], [105,114,148,-14,18], [94,138,78,-4,8], [102,106,96,4,15]
        ]
      },
      horror: {
        names: ['Haunted Mist','Blood Moon','Midnight Fear','Crypt Cold','Ghost Pale','Shadow Creep','Cursed Tape','Dark Ritual','Zombie Green','Abyss Black','Eerie Blue','Vampire Noir','Foggy Night','Demon Glow','Silent Hill'],
        base: [
          [78,136,55,-18,10], [74,145,115,-28,22], [72,138,70,-24,5], [76,142,48,-30,8], [86,128,38,-12,12],
          [68,150,62,-10,6], [82,132,68,8,28], [70,148,95,-20,15], [80,135,88,65,12], [62,158,42,0,5],
          [75,134,82,-35,4], [70,152,30,-15,10], [84,112,48,-18,16], [76,146,132,-25,18], [82,124,40,12,24]
        ]
      },
      retro200: {
        names: ['1826 Daguerre','1890 Sepia','1920 Silent','1950 Kodachrome','1970 Super8','1985 VHS Tape','1990 Kodak Gold','1998 Fuji CCD','2002 Digicam','Old Parchment','Antique Brass','Faded Polaroid','Rusty Archive','Lomo Classic','Warm Memory'],
        base: [
          [94,116,18,0,82], [96,112,35,-4,74], [92,128,12,0,65], [102,118,124,-6,38], [98,110,115,-8,46],
          [100,114,122,-10,28], [104,115,132,-6,26], [102,112,138,6,18], [106,108,118,-4,14], [104,96,64,-4,58],
          [95,122,72,-8,62], [108,92,88,2,32], [92,118,54,-10,70], [98,132,134,8,22], [105,102,108,-6,34]
        ]
      },
      glow: {
        names: ['Soft Skin','Angel Glow','Peach Cream','Morning Dew','Rose Soft','Pastel Dream','Warm Honey','Silk Portrait','Studio Soft','Cotton Candy','Bride Radiance','Golden Skin','Pearl Light','Fresh Clean','Airy Bright'],
        base: [
          [108,96,110,-2,8], [112,92,108,0,10], [108,98,118,-6,14], [107,102,112,-4,4], [106,98,122,-10,12],
          [112,90,116,6,8], [106,104,124,-8,18], [105,106,108,-2,6], [108,108,112,0,4], [110,94,126,12,6],
          [108,104,120,-6,14], [107,106,128,-8,16], [114,96,98,-2,5], [106,108,114,2,0], [113,94,104,0,6]
        ]
      },
      landscape: {
        names: ['Himalaya Crisp','Emerald Valley','Desert Sun','Ocean Deep','Alpine Blue','Tropical Lush','Sunset Coast','Autumn Woods','Golden Fields','Monsoon Green','Canyon Red','Arctic Ice','Island Breeze','Forest Mist','Skyline Clear'],
        base: [
          [104,122,126,-6,4], [100,116,136,14,6], [106,118,132,-10,24], [98,120,134,-18,2], [102,118,122,-14,0],
          [102,116,148,10,8], [104,118,146,-14,18], [100,116,138,-12,26], [106,112,136,-8,20], [96,118,132,16,8],
          [102,124,140,-16,22], [106,112,94,-20,0], [105,110,130,-8,6], [96,114,112,12,10], [104,120,122,-4,2]
        ]
      },
      mono: {
        names: ['Pure Noir','Leica B&W','Silver Halide','Newspaper Ink','Soft Charcoal','High Contrast','Matte Mono','Street Grit','Classic 1940','Film B&W','Shadow Mono','Bright Sketch','Deep Ink','Editorial B&W','Vintage Gray'],
        base: [
          [92,150,0,0,0], [98,134,0,0,0], [102,126,8,0,6], [104,142,0,0,12], [96,112,0,0,4],
          [94,162,0,0,0], [108,88,0,0,6], [90,148,10,0,4], [96,124,0,0,22], [100,120,0,0,10],
          [84,144,0,0,0], [112,130,0,0,0], [86,156,0,0,0], [102,128,0,0,2], [100,106,6,0,18]
        ]
      },
      hd: {
        names: ['4K Ultra Crisp','HDR Punch','YouTube Pop','Gaming Vivid','Neon Cyber','Anime Bright','Product Sharp','Food Tasty','Reel Clarity','Crystal Clear','Color Boost','Vibrant Pro','Rich Contrast','Ultra Sharp','Hyper Vivid'],
        base: [
          [104,126,122,0,0], [102,136,142,-2,4], [105,124,148,-4,4], [100,132,165,6,0], [98,134,170,22,0],
          [108,118,158,4,4], [106,122,124,0,2], [105,118,152,-8,10], [104,122,134,-2,2], [106,128,118,-4,0],
          [102,116,162,0,0], [104,120,154,-4,4], [98,140,132,0,2], [103,134,126,0,0], [102,128,180,4,0]
        ]
      }
    };

    const tiers = [
      ['I', 0.72], ['II', 0.88], ['Pro', 1.0], ['Max', 1.18], ['Deep', 1.32]
    ];

    Object.entries(specs).forEach(([catId, cfg]) => {
      const list = [];
      let n = 1;
      cfg.names.forEach((nm, i) => {
        const [b0, c0, s0, h0, sp0] = cfg.base[i];
        tiers.forEach(([tLbl, mult], ti) => {
          const id = `flt_${catId}_${n++}`;
          const b = Math.max(40, Math.min(165, Math.round(100 + (b0 - 100) * mult)));
          const c = Math.max(60, Math.min(195, Math.round(100 + (c0 - 100) * mult)));
          const s = catId === 'mono' ? Math.round(s0 * (ti === 0 ? 0 : 1)) : Math.max(0, Math.min(220, Math.round(100 + (s0 - 100) * mult)));
          const h = Math.round(h0 * mult);
          const sp = Math.max(0, Math.min(100, Math.round(sp0 * mult)));
          const parts = [];
          if (catId === 'mono' && s === 0) parts.push('grayscale(100%)');
          if (b !== 100) parts.push(`brightness(${b}%)`);
          if (c !== 100) parts.push(`contrast(${c}%)`);
          if (catId !== 'mono' || s > 0) { if (s !== 100) parts.push(`saturate(${s}%)`); }
          if (sp > 0) parts.push(`sepia(${sp}%)`);
          if (h !== 0) parts.push(`hue-rotate(${h}deg)`);
          const cssStr = parts.length ? parts.join(' ') : 'none';
          const obj = { id, cat: catId, name: ti === 2 ? nm : `${nm} ${tLbl}`, css: cssStr };
          list.push(obj);
          // Register directly into core IE.FILTERS so live preview AND 30-min video export apply it automatically!
          if (!IE.FILTERS.some(x => x.id === id)) IE.FILTERS.push({ id, name: obj.name, css: cssStr });
        });
      });
      out[catId] = list; // 15 × 5 = 75 per category × 7 = 525 filters!
    });
    return out;
  }
  const FILTERS_DB = buildFiltersDB();

  /* ==================== 3. 675+ VIDEO FX (9 CATEGORIES × 75) ==================== */
  const VFX_CATS = [
    { id: 'glitch', label: 'Glitch/RGB (75)' },
    { id: 'shake', label: 'Shake/Beat (75)' },
    { id: 'retro', label: 'VHS/200-Yr Film (75)' },
    { id: 'light', label: 'Light/Leaks (75)' },
    { id: 'weather', label: 'Weather/Nature (75)' },
    { id: 'party', label: 'Party/Sparkle (75)' },
    { id: 'cinema', label: 'Cinema/Split (75)' },
    { id: 'blur', label: 'Blur/Dream (75)' },
    { id: 'scifi', label: 'Sci-Fi/Night (75)' }
  ];

  function buildVideoFxDB() {
    const out = {};
    const defs = {
      glitch: [
        ['RGB Glitch','glitch','#06B6D4'],['Cyber Tear','rgb_split','#EC4899'],['Data Mosh','glitch','#EF4444'],
        ['Chroma Drift','chroma_drift','#A855F7'],['Signal Cut','glitch','#22D3EE'],['VHS Glitch','vhs','#F43F5E'],
        ['Static Snow','scanlines','#38BDF8'],['Neon Split','rgb_split','#FACC15'],['Pixel Crash','glitch','#22C55E'],
        ['CRT Scan','scanlines','#94A3B8'],['Electro Zap','strobe','#22D3EE'],['Pulse Glitch','zoom_pulse','#EC4899'],
        ['Horror Glitch','glitch','#DC2626'],['Laser Split','rgb_split','#3B82F6'],['Retro Noise','film_grain','#E2E8F0']
      ],
      shake: [
        ['Cam Shake','cam_shake','#FACC15'],['Heavy Beat','heavy_shake','#EF4444'],['Bass Bounce','zoom_pulse','#F97316'],
        ['Earthquake','heavy_shake','#DC2626'],['Handheld Vlog','cam_shake','#38BDF8'],['Action Hit','heavy_shake','#F43F5E'],
        ['Club Pulse','zoom_pulse','#A855F7'],['Punch Impact','heavy_shake','#F59E0B'],['Rhythm Zoom','zoom_pulse','#22C55E'],
        ['Slight Shake','cam_shake','#94A3B8'],['Flash Shake','flash','#FFFFFF'],['Strobe Hit','strobe','#EF4444'],
        ['Speed Rush','speed_lines','#38BDF8'],['Hyper Shake','heavy_shake','#EC4899'],['Drift Cam','cam_shake','#14B8A6']
      ],
      retro: [
        ['1826 Film Dust','old_proj','#D97706'],['1920 Projector','old_proj','#78350F'],['1970 Super 8','film_grain','#B45309'],
        ['1985 VHS Play','vhs','#38BDF8'],['1990 Camcorder','rec_cam','#EF4444'],['CRT Monitor','scanlines','#22D3EE'],
        ['Antique Sepia','old_proj','#92400E'],['Heavy Grain','film_grain','#64748B'],['Warm Tape','warm_leak','#F97316'],
        ['Faded Cinema','vignette','#451A03'],['Comic Dots','halftone','#FACC15'],['Retro Vignette','vignette','#1E293B'],
        ['Vintage Flicker','strobe','#D97706'],['Old Reel','old_proj','#A16207'],['Archive Burn','warm_leak','#DC2626']
      ],
      light: [
        ['Warm Leak','warm_leak','#F97316'],['Prism Rainbow','rainbow_leak','#EC4899'],['Golden Flare','warm_leak','#FACC15'],
        ['Sun Halo','dream_glow','#FEF08A'],['White Flash','flash','#FFFFFF'],['Sunset Beam','warm_leak','#FB7185'],
        ['Cyan Rim','rainbow_leak','#22D3EE'],['Purple Haze','dream_glow','#A855F7'],['Rose Glow','dream_glow','#F472B6'],
        ['Neon Border','neon_frame','#38BDF8'],['Disco Flash','flash','#FACC15'],['Soft Mist','dream_glow','#E2E8F0'],
        ['Amber Leak','warm_leak','#D97706'],['Blue Ray','rainbow_leak','#3B82F6'],['Studio Glow','dream_glow','#FFFFFF']
      ],
      weather: [
        ['Heavy Rain','rain','#38BDF8'],['Soft Drizzle','rain','#BAE6FD'],['Snowfall','snow','#FFFFFF'],
        ['Blizzard','snow','#E0F2FE'],['Storm Flash','flash','#93C5FD'],['Monsoon Mood','rain','#0284C7'],
        ['Winter Frost','snow','#7DD3FC'],['Golden Dust','sparkles','#FACC15'],['Autumn Glow','warm_leak','#EA580C'],
        ['Foggy Mist','dream_glow','#CBD5E1'],['Night Rain','rain','#1E3A8A'],['Starry Sky','sparkles','#FEF08A'],
        ['Spring Bokeh','bokeh','#4ADE80'],['Cloud Haze','focus_blur','#94A3B8'],['Thunder Pulse','strobe','#60A5FA']
      ],
      party: [
        ['Gold Sparkles','sparkles','#FACC15'],['Club Bokeh','bokeh','#EC4899'],['Love Hearts','hearts','#F43F5E'],
        ['Neon Party','neon_frame','#A855F7'],['Rave Strobe','strobe','#22D3EE'],['Disco Prism','rainbow_leak','#F472B6'],
        ['Festival Glow','sparkles','#F97316'],['Wedding Glitter','sparkles','#FEF08A'],['Heart Bokeh','bokeh','#FB7185'],
        ['Beat Flash','flash','#FFFFFF'],['Party Pulse','zoom_pulse','#EC4899'],['Color Cycle','chroma_drift','#22D3EE'],
        ['DJ Border','neon_frame','#FACC15'],['Star Shine','sparkles','#38BDF8'],['Celebration','bokeh','#22C55E']
      ],
      cinema: [
        ['Cinema 21:9','cinema_bars','#000000'],['Mirror Left/R','mirror_h','#38BDF8'],['Mirror Top/B','mirror_v','#A855F7'],
        ['2-Screen Split','dual_split','#F97316'],['4-Screen Quad','quad_split','#22C55E'],['Dark Vignette','vignette','#000000'],
        ['Anime Speed','speed_lines','#FFFFFF'],['REC Camera','rec_cam','#EF4444'],['Comic Halftone','halftone','#FACC15'],
        ['Noir Bars','cinema_bars','#1E293B'],['Action Focus','focus_blur','#0F172A'],['Film Frame','old_proj','#D97706'],
        ['Wide Drama','cinema_bars','#450A0A'],['Twin Cam','dual_split','#EC4899'],['Multi Cam','quad_split','#3B82F6']
      ],
      blur: [
        ['Focus Blur','focus_blur','#0F172A'],['Dreamy Glow','dream_glow','#FFFFFF'],['Soft Halo','focus_blur','#FDE68A'],
        ['Bokeh Blur','bokeh','#38BDF8'],['Portrait Vignette','vignette','#1E293B'],['Romantic Mist','dream_glow','#FBCFE8'],
        ['Warm Haze','warm_leak','#FDBA74'],['Motion Speed','speed_lines','#E2E8F0'],['Pulse Focus','zoom_pulse','#A855F7'],
        ['Vintage Soft','film_grain','#D6B88D'],['Glow Rim','dream_glow','#67E8F9'],['Cine Depth','focus_blur','#020617'],
        ['Pastel Fog','dream_glow','#E9D5FF'],['Dark Edges','vignette','#09090B'],['Prism Soft','rainbow_leak','#F472B6']
      ],
      scifi: [
        ['Night Vision','night_vis','#22C55E'],['Thermal Heat','thermal','#EF4444'],['Cyber Drift','chroma_drift','#22D3EE'],
        ['Neon Grid','neon_frame','#06B6D4'],['Holo Scan','scanlines','#38BDF8'],['Alien Glow','night_vis','#4ADE80'],
        ['Heat Map','thermal','#F97316'],['Matrix Rain','rain','#22C55E'],['Cyber Glitch','glitch','#A855F7'],
        ['HUD REC','rec_cam','#22D3EE'],['Laser Frame','neon_frame','#EF4444'],['Warp Speed','speed_lines','#38BDF8'],
        ['Plasma Pulse','zoom_pulse','#EC4899'],['RGB Cyber','rgb_split','#06B6D4'],['Reactor Flash','strobe','#FACC15']
      ]
    };

    const mods = [
      ['Light', 65, 80, 0], ['Standard', 100, 100, 8], ['Pro', 125, 115, 14], ['Turbo', 145, 165, 18], ['Ultra', 170, 130, 24]
    ];

    Object.entries(defs).forEach(([catId, seeds]) => {
      const list = [];
      let n = 1;
      seeds.forEach(([nm, baseFx, col]) => {
        mods.forEach(([ml, inten, spd, tintStr], mi) => {
          list.push({
            id: `vfx_${catId}_${n++}`, cat: catId,
            name: mi === 1 ? nm : `${nm} ${ml}`,
            baseFx, color: col, intensity: inten, speed: spd, tintStrength: tintStr
          });
        });
      });
      out[catId] = list; // 15 × 5 = 75 per category × 9 = 675 Video FX!
    });
    return out;
  }
  const VFX_DB = buildVideoFxDB();

  /* ==================== 4. 600+ BODY FX (8 CATEGORIES × 75) ==================== */
  const BFX_CATS = [
    { id: 'aura', label: 'Neon Aura (75)' },
    { id: 'lightning', label: 'Lightning (75)' },
    { id: 'fire', label: 'Fire & Flame (75)' },
    { id: 'cyber', label: 'Cyber/Clone (75)' },
    { id: 'eyes', label: 'Laser Eyes (75)' },
    { id: 'wings', label: 'Wings & Halo (75)' },
    { id: 'energy', label: 'Power-Up (75)' },
    { id: 'ghost', label: 'Ghost/Glitch (75)' }
  ];

  function buildBodyFxDB() {
    const out = {};
    const pal = [
      ['Cyan','#22D3EE'], ['Red','#EF4444'], ['Gold','#FACC15'], ['Purple','#A855F7'], ['Green','#4ADE80'],
      ['Pink','#EC4899'], ['Blue','#3B82F6'], ['Orange','#F97316'], ['White','#FFFFFF'], ['Crimson','#E11D48'],
      ['Emerald','#10B981'], ['Violet','#8B5CF6'], ['Ice','#BAE6FD'], ['Flame','#F59E0B'], ['Neon','#06B6D4']
    ];
    const styles = {
      aura:      [['Full Ring','ring'],['Double Aura','double_ring'],['Pulse Glow','pulse_ring'],['Outline Aura','oval_aura'],['Star Aura','star_aura']],
      lightning: [['Bolt Strike','bolts'],['Arc Ring','arc_bolts'],['Storm Charge','storm_bolts'],['Zigzag Sparks','bolts'],['Static Shield','arc_bolts']],
      fire:      [['Flame Ring','fire_ring'],['Rising Fire','fire_rise'],['Inferno Aura','fire_ring'],['Ember Sparks','embers'],['Phoenix Flame','fire_rise']],
      cyber:     [['HUD Target','hud_scan'],['Scanner Line','scan_beam'],['Matrix Rings','double_ring'],['Data Frame','hud_scan'],['Holo Grid','scan_beam']],
      eyes:      [['Laser Beam','laser_eyes'],['Glowing Dots','glow_eyes'],['Demon Eyes','laser_eyes'],['Crown Glow','crown_glow'],['Head Halo','head_halo']],
      wings:     [['Angel Wings','angel_wings'],['Demon Wings','demon_wings'],['Cyber Wings','angel_wings'],['Golden Halo','head_halo'],['Feather Glow','angel_wings']],
      energy:    [['Super Saiyan','power_up'],['Shockwave','shockwave'],['Chakra Orb','double_ring'],['Ki Burst','power_up'],['Force Field','shockwave']],
      ghost:     [['Ghost Ring','ghost_wave'],['RGB Trail','rgb_body'],['Shadow Mist','ghost_wave'],['Glitch Outline','rgb_body'],['Soul Echo','shockwave']]
    };
    Object.entries(styles).forEach(([catId, stList]) => {
      const list = [];
      let n = 1;
      stList.forEach(([sn, kind]) => {
        pal.forEach(([cn, col]) => {
          list.push({
            id: `bfx_${catId}_${n++}`, cat: catId,
            name: `${cn} ${sn}`, kind, color: col
          });
        });
      });
      out[catId] = list; // 5 × 15 = 75 per category × 8 = 600 Body FX!
    });
    return out;
  }
  const BFX_DB = buildBodyFxDB();

  /* ==================== 5. BODY FX LIVE CANVAS RENDERER & TIMELINE PIN GENERATOR ==================== */
  function drawBodyFxGraphic(g, W, H, cfg, t) {
    if (!cfg || !cfg.kind || cfg.kind === 'none') return;
    const cx = ((cfg.x ?? 50) / 100) * W;
    const cy = ((cfg.y ?? 50) / 100) * H;
    const sc = (cfg.scale ?? 100) / 100;
    const inten = (cfg.intensity ?? 100) / 100;
    const spd = (cfg.speed ?? 100) / 100;
    const col = cfg.color || '#22D3EE';
    const R = Math.min(W, H) * 0.28 * sc;
    const tt = t * spd;

    g.save();
    g.translate(cx, cy);
    g.shadowColor = col;
    g.shadowBlur = Math.round(18 * inten);
    g.strokeStyle = col;
    g.fillStyle = col;

    const k = cfg.kind;
    if (k === 'ring' || k === 'double_ring' || k === 'pulse_ring' || k === 'oval_aura') {
      const pulse = 1 + Math.sin(tt * 6) * 0.06 * inten;
      g.lineWidth = Math.max(3, 5 * inten);
      g.beginPath();
      if (k === 'oval_aura') g.ellipse(0, 0, R * 0.72 * pulse, R * 1.25 * pulse, 0, 0, Math.PI * 2);
      else g.arc(0, 0, R * pulse, 0, Math.PI * 2);
      g.stroke();
      if (k === 'double_ring') {
        g.globalAlpha = 0.65; g.lineWidth = 3;
        g.setLineDash([14, 10]); g.rotate(tt * 1.6);
        g.beginPath(); g.arc(0, 0, R * 1.18, 0, Math.PI * 2); g.stroke();
      }
    } else if (k === 'star_aura') {
      g.rotate(tt * 0.9); g.lineWidth = 4;
      g.beginPath();
      for (let i = 0; i < 16; i++) {
        const rr = i % 2 === 0 ? R * 1.22 : R * 0.72;
        const a = (i / 16) * Math.PI * 2;
        i === 0 ? g.moveTo(Math.cos(a) * rr, Math.sin(a) * rr) : g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
      }
      g.closePath(); g.stroke();
    } else if (k === 'bolts' || k === 'arc_bolts' || k === 'storm_bolts') {
      const cnt = k === 'storm_bolts' ? 10 : 6;
      g.lineWidth = Math.max(2.5, 3.5 * inten);
      for (let b = 0; b < cnt; b++) {
        const ang = (b / cnt) * Math.PI * 2 + Math.floor(tt * 10) * 0.4;
        g.beginPath();
        let px = Math.cos(ang) * R * 0.35, py = Math.sin(ang) * R * 0.35;
        g.moveTo(px, py);
        for (let s = 1; s <= 4; s++) {
          const jitter = Math.sin(tt * 35 + b * 7 + s * 13) * (R * 0.16);
          const rr = R * (0.35 + s * 0.24);
          px = Math.cos(ang) * rr - Math.sin(ang) * jitter;
          py = Math.sin(ang) * rr + Math.cos(ang) * jitter;
          g.lineTo(px, py);
        }
        g.stroke();
      }
    } else if (k === 'fire_ring' || k === 'fire_rise' || k === 'embers') {
      const cnt = k === 'embers' ? 22 : 14;
      for (let i = 0; i < cnt; i++) {
        const ang = (i / cnt) * Math.PI * 2 + tt * 0.7;
        const lift = ((tt * 90 + i * 29) % 100) / 100;
        const x = k === 'fire_rise' ? (Math.sin(i * 4.1) * R * 0.9) : Math.cos(ang) * R;
        const y = k === 'fire_rise' ? (R * 0.9 - lift * R * 2.1) : (Math.sin(ang) * R - lift * R * 0.35);
        g.globalAlpha = Math.max(0.15, (1 - lift) * 0.9);
        g.beginPath();
        g.arc(x, y, (k === 'embers' ? 4 : 11) * (1 - lift * 0.6) * inten, 0, Math.PI * 2);
        g.fill();
      }
    } else if (k === 'hud_scan' || k === 'scan_beam') {
      g.lineWidth = 3;
      if (k === 'hud_scan') {
        const sz = R * 1.1;
        g.strokeRect(-sz, -sz, sz * 2, sz * 2);
        g.beginPath(); g.arc(0, 0, R * 0.65, tt * 2, tt * 2 + Math.PI * 1.3); g.stroke();
      }
      const sy = Math.sin(tt * 3) * R;
      g.fillStyle = col; g.globalAlpha = 0.65;
      g.fillRect(-R * 1.25, sy - 3, R * 2.5, 6);
    } else if (k === 'laser_eyes' || k === 'glow_eyes') {
      const gap = R * 0.36;
      [-gap, gap].forEach(ex => {
        g.beginPath(); g.arc(ex, 0, 9 * inten, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(ex, 0, 4 * inten, 0, Math.PI * 2); g.fill();
        g.fillStyle = col;
        if (k === 'laser_eyes') {
          g.lineWidth = Math.max(3, 5 * inten);
          g.beginPath(); g.moveTo(ex, 0); g.lineTo(ex + (ex < 0 ? -R * 1.9 : R * 1.9), Math.sin(tt * 15) * 14); g.stroke();
        }
      });
    } else if (k === 'head_halo' || k === 'crown_glow') {
      g.lineWidth = Math.max(4, 6 * inten);
      if (k === 'head_halo') {
        g.beginPath(); g.ellipse(0, -R * 0.75 + Math.sin(tt * 4) * 6, R * 0.68, R * 0.18, 0, 0, Math.PI * 2); g.stroke();
      } else {
        const cw = R * 0.65, ch = R * 0.42;
        g.beginPath();
        g.moveTo(-cw, 0); g.lineTo(-cw * 0.8, -ch); g.lineTo(-cw * 0.3, -ch * 0.35);
        g.lineTo(0, -ch * 1.2); g.lineTo(cw * 0.3, -ch * 0.35); g.lineTo(cw * 0.8, -ch); g.lineTo(cw, 0); g.closePath();
        g.stroke();
      }
    } else if (k === 'angel_wings' || k === 'demon_wings') {
      const flap = Math.sin(tt * 5) * 0.12;
      [-1, 1].forEach(dir => {
        g.save();
        g.scale(dir, 1);
        g.rotate(flap);
        g.lineWidth = 4; g.globalAlpha = 0.85;
        g.beginPath();
        if (k === 'angel_wings') {
          g.moveTo(R * 0.25, 0);
          g.bezierCurveTo(R * 0.8, -R * 1.0, R * 1.75, -R * 0.85, R * 1.85, -R * 0.15);
          g.bezierCurveTo(R * 1.4, R * 0.25, R * 0.9, R * 0.55, R * 0.25, R * 0.2);
        } else {
          g.moveTo(R * 0.25, 0); g.lineTo(R * 1.1, -R * 0.95); g.lineTo(R * 1.85, -R * 0.25);
          g.lineTo(R * 1.3, R * 0.15); g.lineTo(R * 1.55, R * 0.55); g.lineTo(R * 0.7, R * 0.3); g.lineTo(R * 0.25, R * 0.22);
        }
        g.closePath(); g.stroke();
        g.globalAlpha = 0.25; g.fill();
        g.restore();
      });
    } else if (k === 'power_up' || k === 'shockwave' || k === 'ghost_wave' || k === 'rgb_body') {
      const wave = (tt * 1.2) % 1;
      g.lineWidth = Math.max(3, (1 - wave) * 10 * inten);
      g.globalAlpha = Math.max(0.1, 1 - wave);
      g.beginPath(); g.arc(0, 0, R * (0.35 + wave * 1.35), 0, Math.PI * 2); g.stroke();
      if (k === 'power_up') {
        g.globalAlpha = 0.75; g.lineWidth = 3;
        for (let i = 0; i < 12; i++) {
          const x = Math.sin(i * 7.3) * R * 0.95;
          const y0 = R - (((tt * 160 + i * 37) % 180) / 180) * R * 2.2;
          g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y0 - 26); g.stroke();
        }
      } else if (k === 'rgb_body') {
        g.globalAlpha = 0.7; g.lineWidth = 4;
        g.strokeStyle = '#06B6D4'; g.beginPath(); g.ellipse(-10, 0, R * 0.7, R * 1.1, 0, 0, Math.PI * 2); g.stroke();
        g.strokeStyle = '#EF4444'; g.beginPath(); g.ellipse(10, 0, R * 0.7, R * 1.1, 0, 0, Math.PI * 2); g.stroke();
      }
    }
    g.restore();
  }

  // Hook syncMonitor so active Clip's Body FX renders smoothly in real time on #overlayFxCanvas!
  const _prevSync = IE.getSyncMonitor();
  IE.setSyncMonitor(function (forceSeek = false) {
    _prevSync(forceSeek);
    const fxC = document.getElementById('overlayFxCanvas');
    if (!fxC) return;
    const sched = IE.getClipSchedule();
    const act = sched.find(e => IE.state.currentTime >= e.start && IE.state.currentTime < e.end) || sched[sched.length - 1];
    if (act?.clip?.bodyFx && act.clip.bodyFx.kind && act.clip.bodyFx.kind !== 'none') {
      drawBodyFxGraphic(fxC.getContext('2d'), fxC.width, fxC.height, act.clip.bodyFx, IE.state.currentTime);
    }
  });

  function pinBodyFxToTimeline(cfg, name) {
    const c = document.createElement('canvas');
    c.width = 420; c.height = 420;
    const g = c.getContext('2d');
    drawBodyFxGraphic(g, 420, 420, { ...cfg, x: 50, y: 50, scale: 115 }, 0.35);
    const url = c.toDataURL('image/png');
    const stItem = {
      id: IE.uid('S'), src: url, name: '⚡ ' + (name || 'Body FX'),
      start: IE.state.currentTime, duration: 4,
      x: cfg.x ?? 50, y: cfg.y ?? 50, size: Math.round(52 * ((cfg.scale ?? 100) / 100)),
      aspect: 1, opacity: 1, rotation: 0, animation: 'pulse', animSpeed: Math.max(0.5, (cfg.speed ?? 100) / 100), keyframes: []
    };
    IE.state.stickers.push(stItem);
    IE.selectItem('sticker', stItem.id);
    IE.pushUndo(); IE.renderTimeline(); IE.syncMonitor(false);
    IE.showToast('Body FX pinned to timeline (Exports 100% in Video)!');
  }

  /* ==================== 6. 24+ RARE EYE LENSES + 12 LIP-SYNC TALKING MOUTHS ==================== */
  const svgWrap = (vb, b) => 'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vb}">${b}</svg>`);

  const RARE_LENSES = [
    ['Ocean Blue','#38BDF8','#0369A1','ring'], ['Emerald Green','#4ADE80','#15803D','ring'],
    ['Crimson Red','#EF4444','#7F1D1D','star'], ['Golden Amber','#FACC15','#B45309','ring'],
    ['Galaxy Violet','#C084FC','#581C87','star'], ['Ice White','#F8FAFC','#64748B','ring'],
    ['Neon Cyan','#22D3EE','#0E7490','target'], ['Demon Target','#DC2626','#450A0A','target'],
    ['Cat Eye Gold','#F59E0B','#78350F','cat'], ['Cat Eye Green','#22C55E','#14532D','cat'],
    ['Cat Eye Cyan','#06B6D4','#083344','cat'], ['Cat Eye Red','#EF4444','#7F1D1D','cat'],
    ['Rose Pink','#F472B6','#9D174D','ring'], ['Dual Blue-Gold','#38BDF8','#FACC15','star'],
    ['Dual Red-Violet','#EF4444','#9333EA','target'], ['Flame Orange','#F97316','#9A3412','star'],
    ['Silver Chrome','#E2E8F0','#334155','target'], ['Midnight Indigo','#6366F1','#1E1B4B','ring'],
    ['Toxic Lime','#84CC16','#365314','cat'], ['Magenta Glow','#E879F9','#701A75','star'],
    ['Diamond Ice','#BAE6FD','#0284C7','star'], ['Solar Eclipse','#FACC15','#09090B','target'],
    ['Abyss Purple','#A855F7','#09090B','target'], ['Royal Sapphire','#2563EB','#1E3A8A','ring']
  ].map(([name, c1, c2, style], i) => {
    let iris = `<circle cx="60" cy="60" r="16" fill="#020617"/>`;
    if (style === 'cat') iris = `<ellipse cx="60" cy="60" rx="7" ry="26" fill="#020617"/>`;
    else if (style === 'target') iris = `<circle cx="60" cy="60" r="34" fill="none" stroke="#020617" stroke-width="3"/><circle cx="60" cy="60" r="22" fill="none" stroke="#020617" stroke-width="3"/><circle cx="60" cy="60" r="11" fill="#020617"/>`;
    else if (style === 'star') iris = `<polygon points="60,26 68,50 94,60 68,70 60,94 52,70 26,60 52,50" fill="#020617"/>`;
    const body = `<defs><radialGradient id="il_${i}"><stop offset="0%" stop-color="${c1}"/><stop offset="70%" stop-color="${c2}"/><stop offset="100%" stop-color="#020617"/></radialGradient></defs><circle cx="60" cy="60" r="52" fill="url(#il_${i})" stroke="#0F172A" stroke-width="5"/>${iris}<circle cx="44" cy="42" r="9" fill="#FFF" opacity="0.85"/><circle cx="76" cy="74" r="4" fill="#FFF" opacity="0.6"/>`;
    return { name, src: svgWrap('120 120', body) };
  });

  const LIPSYNC_MOUTHS = [
    ['Cartoon Talk Open', svgWrap('160 100', '<path d="M18 32 Q80 18 142 32 Q138 88 80 88 Q22 88 18 32 Z" fill="#7F1D1D" stroke="#0F172A" stroke-width="6"/><path d="M32 34 L128 34 L122 48 L38 48 Z" fill="#FFFFFF"/><ellipse cx="80" cy="76" rx="34" ry="12" fill="#F43F5E"/>')],
    ['Red Lips Talk', svgWrap('160 100', '<path d="M14 50 Q48 16 80 34 Q112 16 146 50 Q112 88 80 82 Q48 88 14 50 Z" fill="#DC2626" stroke="#7F1D1D" stroke-width="4"/><ellipse cx="80" cy="52" rx="44" ry="14" fill="#450A0A"/><rect x="44" y="40" width="72" height="10" rx="4" fill="#FFFFFF"/>')],
    ['Pink Gloss Lips', svgWrap('160 100', '<path d="M16 50 Q50 18 80 36 Q110 18 144 50 Q110 86 80 80 Q50 86 16 50 Z" fill="#EC4899" stroke="#831843" stroke-width="4"/><ellipse cx="80" cy="52" rx="38" ry="12" fill="#500724"/><rect x="48" y="42" width="64" height="8" rx="4" fill="#FFFFFF"/>')],
    ['Anime Speak', svgWrap('160 100', '<path d="M30 34 Q80 26 130 34 Q124 82 80 82 Q36 82 30 34 Z" fill="#991B1B" stroke="#0F172A" stroke-width="5"/><rect x="42" y="34" width="76" height="11" rx="3" fill="#FFF"/><ellipse cx="80" cy="70" rx="28" ry="10" fill="#FB7185"/>')],
    ['Smile Grin Talk', svgWrap('160 100', '<path d="M16 30 Q80 96 144 30 Z" fill="#FFFFFF" stroke="#0F172A" stroke-width="6"/><line x1="28" y1="50" x2="132" y2="50" stroke="#CBD5E1" stroke-width="3"/>')],
    ['Beard & Talk', svgWrap('160 110', '<path d="M22 24 Q80 4 138 24 Q134 94 80 102 Q26 94 22 24 Z" fill="#18181B"/><ellipse cx="80" cy="52" rx="34" ry="16" fill="#7F1D1D" stroke="#0F172A" stroke-width="4"/><rect x="52" y="40" width="56" height="9" rx="3" fill="#FFF"/>')],
    ['Robot LED Voice', svgWrap('160 90', '<rect x="10" y="14" width="140" height="62" rx="14" fill="#0F172A" stroke="#22D3EE" stroke-width="5"/><g fill="#22D3EE"><rect x="24" y="34" width="12" height="22" rx="4"/><rect x="44" y="24" width="12" height="42" rx="4"/><rect x="64" y="18" width="12" height="54" rx="4"/><rect x="84" y="24" width="12" height="42" rx="4"/><rect x="104" y="30" width="12" height="30" rx="4"/><rect x="124" y="36" width="12" height="18" rx="4"/></g>')],
    ['Neon Equalizer', svgWrap('160 90', '<rect x="10" y="14" width="140" height="62" rx="31" fill="#1E1B4B" stroke="#F472B6" stroke-width="5"/><g fill="#FACC15"><rect x="28" y="36" width="10" height="18" rx="5"/><rect x="46" y="24" width="10" height="42" rx="5"/><rect x="64" y="20" width="10" height="50" rx="5"/><rect x="82" y="26" width="10" height="38" rx="5"/><rect x="100" y="22" width="10" height="46" rx="5"/><rect x="118" y="34" width="10" height="22" rx="5"/></g>')],
    ['Surprised O', svgWrap('120 120', '<ellipse cx="60" cy="60" rx="32" ry="40" fill="#7F1D1D" stroke="#0F172A" stroke-width="7"/><ellipse cx="60" cy="82" rx="18" ry="11" fill="#F43F5E"/>')],
    ['Angry Shout', svgWrap('160 100', '<path d="M20 76 Q80 18 140 76 Q80 90 20 76 Z" fill="#7F1D1D" stroke="#0F172A" stroke-width="6"/><path d="M36 62 L124 62" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round"/>')],
    ['Meme Funny Lips', svgWrap('160 100', '<ellipse cx="80" cy="50" rx="64" ry="34" fill="#F43F5E" stroke="#881337" stroke-width="5"/><ellipse cx="80" cy="50" rx="46" ry="14" fill="#450A0A"/><rect x="40" y="38" width="80" height="11" rx="4" fill="#FFF"/>')],
    ['Moustache Talk', svgWrap('160 110', '<path d="M80 34 Q54 14 20 34 Q36 52 68 42 Q80 38 92 42 Q124 52 140 34 Q106 14 80 34 Z" fill="#18181B"/><ellipse cx="80" cy="68" rx="34" ry="18" fill="#7F1D1D" stroke="#0F172A" stroke-width="5"/><rect x="52" y="54" width="56" height="9" rx="3" fill="#FFF"/>')]
  ];

  /* ==================== 7. TOOL RENDERERS (FILTER / FX / BODY FX / ADJUST & RETOUCH) ==================== */
  let fltCat = 'cinematic', vfxCat = 'glitch', bfxCat = 'aura', adjTab = 'auto';

  function renderFilterStudio(tray, head, bindDone) {
    const c = IE.ensureEditableVisual(); if (!c) { IE.closeToolTray(); return true; }
    let q = '', mode = 'all', limit = 24;
    const draw = () => {
      tray.innerHTML = head('🎞️ 525+ Pro Filters (7 Categories × 75)') +
        HUB.searchBarHtml('Search 525+ filters (Cinema, Horror, 200-Yr, Glow, Noir, HD)...', 'flSr') +
        `<div class="sub-tabs" id="flCats">${FILTER_CATS.map(ct => `<button class="sub-tab ${fltCat === ct.id ? 'active' : ''}" data-fc="${ct.id}">${ct.label}</button>`).join('')}</div>
         <div class="row" style="margin-bottom:6px;">
           <button class="btn sm" id="flNone">🚫 Normal</button>
           <button class="btn sm teal full" id="flApplyAll">Apply to All Clips</button>
         </div>
         <div class="fxp-grid-wrap"><div class="fxp-grid-4" id="flGrid"></div><div style="text-align:center;margin-top:6px;"><button class="btn sm" id="flMore" style="display:none;">Load More ↓</button></div></div>`;
      const renderList = () => {
        let list = q ? Object.values(FILTERS_DB).flat() : (FILTERS_DB[fltCat] || []);
        if (mode === 'fav') list = Object.values(FILTERS_DB).flat().filter(x => HUB.isFav('ie_flt', x.id));
        else if (mode === 'rec') list = HUB.getRecents('ie_flt').map(id => Object.values(FILTERS_DB).flat().find(x => x.id === id)).filter(Boolean);
        else if (q) list = list.filter(x => x.name.toLowerCase().includes(q));
        const sl = list.slice(0, limit);
        const g = document.getElementById('flGrid');
        g.innerHTML = sl.map(f => {
          const isF = HUB.isFav('ie_flt', f.id);
          return `<div class="fxp-card ${c.filter === f.id ? 'active' : ''}" data-fid="${f.id}">
            <button class="ie-fav-btn ${isF ? 'on' : ''}" data-ff="${f.id}">♥</button>
            <div class="fxp-prev" style="filter:${f.css};"></div>
            <span class="fxp-nm">${f.name}</span>
          </div>`;
        }).join('') || '<div style="grid-column:1/-1;font-size:11px;color:#94A3B8;padding:10px;text-align:center;">No filters found.</div>';
        const mb = document.getElementById('flMore');
        mb.style.display = list.length > limit ? 'inline-flex' : 'none';
        mb.onclick = () => { limit += 24; renderList(); };
        g.querySelectorAll('[data-ff]').forEach(b => b.onclick = e => { e.stopPropagation(); HUB.toggleFav('ie_flt', b.dataset.ff); renderList(); });
        g.querySelectorAll('[data-fid]').forEach(card => card.onclick = () => {
          c.filter = card.dataset.fid;
          HUB.pushRecent('ie_flt', c.filter);
          IE.pushUndo(); IE.syncMonitor(false); renderList();
        });
      };
      document.getElementById('flNone').onclick = () => { c.filter = 'none'; IE.pushUndo(); IE.syncMonitor(false); renderList(); };
      document.getElementById('flApplyAll').onclick = () => { IE.state.clips.forEach(cl => cl.filter = c.filter); IE.pushUndo(); IE.syncMonitor(false); IE.showToast('Filter applied to all clips!'); };
      tray.querySelectorAll('#flCats .sub-tab').forEach(b => b.onclick = () => { fltCat = b.dataset.fc; mode = 'all'; limit = 24; tray.querySelectorAll('#flCats .sub-tab').forEach(x => x.classList.toggle('active', x === b)); renderList(); });
      document.getElementById('flSrIn').oninput = e => { q = e.target.value.trim().toLowerCase(); mode = 'all'; limit = 24; renderList(); };
      document.getElementById('flSrClr').onclick = () => { document.getElementById('flSrIn').value = ''; q = ''; renderList(); };
      document.getElementById('flSrFavBtn').onclick = () => { mode = mode === 'fav' ? 'all' : 'fav'; renderList(); };
      document.getElementById('flSrRecBtn').onclick = () => { mode = mode === 'rec' ? 'all' : 'rec'; renderList(); };
      renderList(); bindDone();
    };
    draw();
    return true;
  }

  function renderVideoFxStudio(tray, head, bindDone) {
    const c = IE.ensureEditableVisual(); if (!c) { IE.closeToolTray(); return true; }
    let q = '', mode = 'all', limit = 24;
    tray.innerHTML = head('✨ 675+ Video FX (9 Categories × 75)') +
      HUB.searchBarHtml('Search 675+ Video FX (Glitch, Shake, VHS, Rain, Sparkle, Night)...', 'vxSr') +
      `<div class="sub-tabs" id="vxCats">${VFX_CATS.map(ct => `<button class="sub-tab ${vfxCat === ct.id ? 'active' : ''}" data-vc="${ct.id}">${ct.label}</button>`).join('')}</div>
       <div class="row" style="margin-bottom:6px;">
         <button class="btn sm" id="vxNone">🚫 None</button>
         <div style="flex:1;"><div class="slider-head"><span>Intensity</span><span id="vxIV">${c.fxIntensity ?? 100}%</span></div><input type="range" id="vxISl" min="15" max="180" value="${c.fxIntensity ?? 100}" /></div>
         <div style="flex:1;"><div class="slider-head"><span>Speed</span><span id="vxSV">${c.fxSpeed ?? 100}%</span></div><input type="range" id="vxSSl" min="25" max="250" value="${c.fxSpeed ?? 100}" /></div>
       </div>
       <div class="fxp-grid-wrap"><div class="fxp-grid-4" id="vxGrid"></div><div style="text-align:center;margin-top:6px;"><button class="btn sm" id="vxMore" style="display:none;">Load More ↓</button></div></div>`;

    const renderList = () => {
      let list = q ? Object.values(VFX_DB).flat() : (VFX_DB[vfxCat] || []);
      if (mode === 'fav') list = Object.values(VFX_DB).flat().filter(x => HUB.isFav('ie_vfx', x.id));
      else if (mode === 'rec') list = HUB.getRecents('ie_vfx').map(id => Object.values(VFX_DB).flat().find(x => x.id === id)).filter(Boolean);
      else if (q) list = list.filter(x => x.name.toLowerCase().includes(q));
      const sl = list.slice(0, limit);
      const g = document.getElementById('vxGrid');
      g.innerHTML = sl.map(f => {
        const isF = HUB.isFav('ie_vfx', f.id);
        return `<div class="fxp-card ${c.fxPresetId === f.id ? 'active' : ''}" data-vid="${f.id}">
          <button class="ie-fav-btn ${isF ? 'on' : ''}" data-vf="${f.id}">♥</button>
          <div class="fxp-prev" style="background:linear-gradient(135deg,#0F172A,${f.color});">✨</div>
          <span class="fxp-nm">${f.name}</span>
        </div>`;
      }).join('') || '<div style="grid-column:1/-1;font-size:11px;color:#94A3B8;padding:10px;text-align:center;">No FX found.</div>';
      const mb = document.getElementById('vxMore');
      mb.style.display = list.length > limit ? 'inline-flex' : 'none';
      mb.onclick = () => { limit += 24; renderList(); };
      g.querySelectorAll('[data-vf]').forEach(b => b.onclick = e => { e.stopPropagation(); HUB.toggleFav('ie_vfx', b.dataset.vf); renderList(); });
      g.querySelectorAll('[data-vid]').forEach(card => card.onclick = () => {
        const item = sl.find(x => x.id === card.dataset.vid); if (!item) return;
        c.fx = item.baseFx; c.fxPresetId = item.id;
        c.fxIntensity = item.intensity; c.fxSpeed = item.speed;
        if (item.tintStrength > 0) { c.adjust.tintColor = item.color; c.adjust.tintStrength = item.tintStrength; }
        document.getElementById('vxISl').value = c.fxIntensity; document.getElementById('vxIV').textContent = c.fxIntensity + '%';
        document.getElementById('vxSSl').value = c.fxSpeed; document.getElementById('vxSV').textContent = c.fxSpeed + '%';
        HUB.pushRecent('ie_vfx', item.id);
        IE.pushUndo(); IE.syncMonitor(false); renderList();
      });
    };
    document.getElementById('vxNone').onclick = () => { c.fx = 'none'; c.fxPresetId = null; c.adjust.tintStrength = 0; IE.pushUndo(); IE.syncMonitor(false); renderList(); };
    document.getElementById('vxISl').oninput = e => { c.fxIntensity = Number(e.target.value); document.getElementById('vxIV').textContent = c.fxIntensity + '%'; IE.syncMonitor(false); };
    document.getElementById('vxSSl').oninput = e => { c.fxSpeed = Number(e.target.value); document.getElementById('vxSV').textContent = c.fxSpeed + '%'; IE.syncMonitor(false); };
    tray.querySelectorAll('#vxCats .sub-tab').forEach(b => b.onclick = () => { vfxCat = b.dataset.vc; mode = 'all'; limit = 24; tray.querySelectorAll('#vxCats .sub-tab').forEach(x => x.classList.toggle('active', x === b)); renderList(); });
    document.getElementById('vxSrIn').oninput = e => { q = e.target.value.trim().toLowerCase(); mode = 'all'; limit = 24; renderList(); };
    document.getElementById('vxSrClr').onclick = () => { document.getElementById('vxSrIn').value = ''; q = ''; renderList(); };
    document.getElementById('vxSrFavBtn').onclick = () => { mode = mode === 'fav' ? 'all' : 'fav'; renderList(); };
    document.getElementById('vxSrRecBtn').onclick = () => { mode = mode === 'rec' ? 'all' : 'rec'; renderList(); };
    renderList(); bindDone();
    return true;
  }

  function renderBodyFxStudio(tray, head, bindDone) {
    const c = IE.ensureEditableVisual(); if (!c) { IE.closeToolTray(); return true; }
    if (!c.bodyFx) c.bodyFx = { id: null, kind: 'none', color: '#22D3EE', intensity: 100, speed: 100, scale: 100, x: 50, y: 50, name: '' };
    const bf = c.bodyFx;
    let q = '', mode = 'all', limit = 24;

    tray.innerHTML = head('⚡ 600+ Body FX (Aura, Lightning, Fire, Wings, Eyes)') +
      HUB.searchBarHtml('Search 600+ Body FX (Aura, Lightning, Fire, Wings, Laser, Clone)...', 'bxSr') +
      `<div class="sub-tabs" id="bxCats">${BFX_CATS.map(ct => `<button class="sub-tab ${bfxCat === ct.id ? 'active' : ''}" data-bc="${ct.id}">${ct.label}</button>`).join('')}</div>
       <div class="row" style="margin-bottom:6px;">
         <button class="btn sm" id="bxOff">🚫 Off</button>
         <input type="color" id="bxCol" value="${bf.color || '#22D3EE'}" style="width:32px;height:28px;border:none;background:none;" />
         <div style="flex:1;"><div class="slider-head"><span>Size</span><span id="bxScV">${bf.scale}%</span></div><input type="range" id="bxScSl" min="40" max="200" value="${bf.scale}" /></div>
         <div style="flex:1;"><div class="slider-head"><span>Pos Y</span><span id="bxYV">${bf.y}%</span></div><input type="range" id="bxYSl" min="15" max="85" value="${bf.y}" /></div>
         <button class="btn sm teal" id="bxPinBtn" title="Pin as animated layer for Video Export">📌 Pin</button>
       </div>
       <div class="fxp-grid-wrap" style="max-height:150px;"><div class="fxp-grid-4" id="bxGrid"></div><div style="text-align:center;margin-top:6px;"><button class="btn sm" id="bxMore" style="display:none;">Load More ↓</button></div></div>`;

    const renderList = () => {
      let list = q ? Object.values(BFX_DB).flat() : (BFX_DB[bfxCat] || []);
      if (mode === 'fav') list = Object.values(BFX_DB).flat().filter(x => HUB.isFav('ie_bfx', x.id));
      else if (mode === 'rec') list = HUB.getRecents('ie_bfx').map(id => Object.values(BFX_DB).flat().find(x => x.id === id)).filter(Boolean);
      else if (q) list = list.filter(x => x.name.toLowerCase().includes(q));
      const sl = list.slice(0, limit);
      const g = document.getElementById('bxGrid');
      g.innerHTML = sl.map(f => {
        const isF = HUB.isFav('ie_bfx', f.id);
        return `<div class="fxp-card ${bf.id === f.id ? 'active' : ''}" data-bid="${f.id}">
          <button class="ie-fav-btn ${isF ? 'on' : ''}" data-bf="${f.id}">♥</button>
          <div class="fxp-prev" style="background:#0B0F19;border:1.5px solid ${f.color};box-shadow:inset 0 0 12px ${f.color};color:${f.color};">⚡</div>
          <span class="fxp-nm">${f.name}</span>
        </div>`;
      }).join('') || '<div style="grid-column:1/-1;font-size:11px;color:#94A3B8;padding:10px;text-align:center;">No Body FX found.</div>';
      const mb = document.getElementById('bxMore');
      mb.style.display = list.length > limit ? 'inline-flex' : 'none';
      mb.onclick = () => { limit += 24; renderList(); };
      g.querySelectorAll('[data-bf]').forEach(b => b.onclick = e => { e.stopPropagation(); HUB.toggleFav('ie_bfx', b.dataset.bf); renderList(); });
      g.querySelectorAll('[data-bid]').forEach(card => card.onclick = () => {
        const item = sl.find(x => x.id === card.dataset.bid); if (!item) return;
        bf.id = item.id; bf.kind = item.kind; bf.color = item.color; bf.name = item.name;
        document.getElementById('bxCol').value = bf.color;
        HUB.pushRecent('ie_bfx', item.id);
        IE.pushUndo(); IE.syncMonitor(false); renderList();
      });
    };

    document.getElementById('bxOff').onclick = () => { bf.id = null; bf.kind = 'none'; IE.pushUndo(); IE.syncMonitor(false); renderList(); };
    document.getElementById('bxCol').oninput = e => { bf.color = e.target.value; IE.syncMonitor(false); };
    document.getElementById('bxScSl').oninput = e => { bf.scale = Number(e.target.value); document.getElementById('bxScV').textContent = bf.scale + '%'; IE.syncMonitor(false); };
    document.getElementById('bxYSl').oninput = e => { bf.y = Number(e.target.value); document.getElementById('bxYV').textContent = bf.y + '%'; IE.syncMonitor(false); };
    document.getElementById('bxPinBtn').onclick = () => { if (!bf.kind || bf.kind === 'none') { IE.showToast('Pick a Body FX first'); return; } pinBodyFxToTimeline(bf, bf.name); };
    tray.querySelectorAll('#bxCats .sub-tab').forEach(b => b.onclick = () => { bfxCat = b.dataset.bc; mode = 'all'; limit = 24; tray.querySelectorAll('#bxCats .sub-tab').forEach(x => x.classList.toggle('active', x === b)); renderList(); });
    document.getElementById('bxSrIn').oninput = e => { q = e.target.value.trim().toLowerCase(); mode = 'all'; limit = 24; renderList(); };
    document.getElementById('bxSrClr').onclick = () => { document.getElementById('bxSrIn').value = ''; q = ''; renderList(); };
    document.getElementById('bxSrFavBtn').onclick = () => { mode = mode === 'fav' ? 'all' : 'fav'; renderList(); };
    document.getElementById('bxSrRecBtn').onclick = () => { mode = mode === 'rec' ? 'all' : 'rec'; renderList(); };
    renderList(); bindDone();
    return true;
  }

  function renderAdjustRetouchStudio(tray, head, bindDone) {
    const c = IE.ensureEditableVisual(); if (!c) { IE.closeToolTray(); return true; }
    const ad = c.adjust;

    const draw = () => {
      tray.innerHTML = head('🎛️ Quality, Color Grade, Retouch, Lenses & Lip-Sync') + `
        <div class="fxp-tabs" id="adTabs">
          <button class="fxp-tab ${adjTab === 'auto' ? 'active' : ''}" data-at="auto">✨ Auto/Quality</button>
          <button class="fxp-tab ${adjTab === 'manual' ? 'active' : ''}" data-at="manual">🎛️ Manual Grade</button>
          <button class="fxp-tab ${adjTab === 'retouch' ? 'active' : ''}" data-at="retouch">💄 Face Retouch</button>
          <button class="fxp-tab ${adjTab === 'lenses' ? 'active' : ''}" data-at="lenses">👁️ Lenses &amp; Lip-Sync</button>
        </div>
        <div id="adBody"></div>
      `;
      tray.querySelectorAll('#adTabs .fxp-tab').forEach(b => b.onclick = () => { adjTab = b.dataset.at; draw(); });
      const body = document.getElementById('adBody');

      if (adjTab === 'auto') {
        const colorMatches = [
          ['Bollywood Warm', { brightness: 6, contrast: 14, saturation: 18, warmth: 16, tintColor: '#F59E0B', tintStrength: 10 }],
          ['Teal Cinema', { brightness: -2, contrast: 20, saturation: 24, warmth: -12, tintColor: '#06B6D4', tintStrength: 12 }],
          ['Moody Dark', { brightness: -12, contrast: 28, saturation: -14, vignette: 35, tintColor: '#0F172A', tintStrength: 14 }],
          ['Sunny Vlog', { brightness: 10, contrast: 10, saturation: 20, warmth: 12, tintColor: '#FEF08A', tintStrength: 8 }],
          ['Studio Clean', { brightness: 6, contrast: 12, saturation: 10, sharpen: 35, tintStrength: 0 }],
          ['Night Neon', { brightness: -6, contrast: 26, saturation: 36, hue: 8, tintColor: '#9333EA', tintStrength: 14 }],
          ['Golden Hour', { brightness: 8, contrast: 12, saturation: 28, warmth: 24, tintColor: '#F97316', tintStrength: 12 }],
          ['Vintage Docu', { brightness: 2, contrast: 16, saturation: -24, fade: 22, warmth: 14, tintStrength: 0 }]
        ];
        body.innerHTML = `
          <div class="scroll-row" style="margin-bottom:7px;">
            ${[['none','Manual'],['enhance','✨ Auto Enhance'],['colour','🌈 Auto Color'],['adjust','⚖️ Auto Adjust']].map(([k, l]) => `<button class="btn sm ${ad.auto === k ? 'active' : ''}" data-am="${k}">${l}</button>`).join('')}
          </div>
          <div class="row" style="margin-bottom:7px;">
            <button class="btn sm teal full" id="qHdBtn">💎 1-Tap HD Quality</button>
            <button class="btn sm blue full" id="qStabBtn">🎥 Stabilize (${(c.zoom || 1) >= 1.1 ? 'ON' : 'OFF'})</button>
            <button class="btn sm full" id="qDenoiseBtn">🧼 Denoise</button>
            <button class="btn sm" id="qResetBtn">↺ Reset</button>
          </div>
          <div style="font-size:10.5px;color:#94A3B8;font-weight:700;margin-bottom:5px;">🎨 1-Tap Color Match Presets</div>
          <div class="scroll-row" style="margin-bottom:6px;">
            ${colorMatches.map(([nm], i) => `<button class="btn sm" data-cm="${i}">${nm}</button>`).join('')}
          </div>
          <button class="btn sm full" id="qApplyAll">Apply Grade to All Clips</button>
        `;
        body.querySelectorAll('[data-am]').forEach(b => b.onclick = () => { ad.auto = b.dataset.am; IE.pushUndo(); IE.syncMonitor(false); draw(); });
        document.getElementById('qHdBtn').onclick = () => { ad.sharpen = 55; ad.contrast = Math.max(ad.contrast || 0, 18); ad.saturation = Math.max(ad.saturation || 0, 14); ad.brightness = 4; IE.pushUndo(); IE.syncMonitor(false); IE.showToast('HD Crisp Quality applied!'); };
        document.getElementById('qStabBtn').onclick = () => { c.zoom = (c.zoom || 1) >= 1.1 ? 1.0 : 1.12; IE.pushUndo(); IE.syncMonitor(false); draw(); IE.showToast(c.zoom > 1 ? 'Stabilize Smooth Crop (1.12x) ON' : 'Stabilize OFF'); };
        document.getElementById('qDenoiseBtn').onclick = () => { ad.blur = ad.blur > 0 ? 0 : 4; ad.contrast = Math.max(ad.contrast || 0, 8); IE.pushUndo(); IE.syncMonitor(false); IE.showToast(ad.blur > 0 ? 'Soft Denoise ON' : 'Denoise OFF'); };
        document.getElementById('qResetBtn').onclick = () => { Object.assign(c.adjust, { auto: 'none', brightness: 0, contrast: 0, saturation: 0, exposure: 0, highlights: 0, shadows: 0, sharpen: 0, vignette: 0, fade: 0, warmth: 0, hue: 0, blur: 0, tintStrength: 0 }); IE.pushUndo(); IE.syncMonitor(false); draw(); IE.showToast('Adjust reset'); };
        body.querySelectorAll('[data-cm]').forEach(b => b.onclick = () => {
          Object.assign(ad, colorMatches[Number(b.dataset.cm)][1]);
          IE.pushUndo(); IE.syncMonitor(false); IE.showToast('Color Match: ' + colorMatches[Number(b.dataset.cm)][0]);
        });
        document.getElementById('qApplyAll').onclick = () => { IE.state.clips.forEach(cl => cl.adjust = JSON.parse(JSON.stringify(ad))); IE.pushUndo(); IE.syncMonitor(false); IE.showToast('Color grade applied to all clips!'); };
      }

      else if (adjTab === 'manual') {
        const sls = [
          ['brightness','Brightness',-60,60], ['contrast','Contrast',-60,80], ['saturation','Saturation',-100,100],
          ['exposure','Exposure',-60,60], ['highlights','Highlights',-60,60], ['shadows','Shadows',-60,60],
          ['sharpen','HD Sharpen',0,100], ['vignette','Vignette',0,100], ['fade','Matte Fade',0,100],
          ['warmth','Warmth',-60,60], ['hue','Hue Shift',-180,180], ['blur','Soft Blur',0,60], ['tintStrength','Grade Tint',0,65]
        ];
        body.innerHTML = `<div style="max-height:170px;overflow-y:auto;padding-right:3px;">
          ${sls.map(([k, lb, mn, mx]) => `<div class="slider-row"><div class="slider-head"><span>${lb}</span><span id="av_${k}">${ad[k] || 0}</span></div><input type="range" data-ak="${k}" min="${mn}" max="${mx}" value="${ad[k] || 0}" /></div>`).join('')}
          <div class="row" style="margin-bottom:0;"><span style="font-size:11px;color:#94A3B8;">Tint:</span><input type="color" id="adTC" value="${ad.tintColor || '#F97316'}" style="width:32px;height:28px;border:none;background:none;" /><div class="swatch-grid">${['#F97316','#06B6D4','#3B82F6','#A855F7','#EC4899','#FACC15'].map(col => `<button class="swatch" style="background:${col}" data-tc="${col}"></button>`).join('')}</div></div>
        </div>`;
        body.querySelectorAll('[data-ak]').forEach(sl => sl.oninput = () => { ad[sl.dataset.ak] = Number(sl.value); document.getElementById('av_' + sl.dataset.ak).textContent = sl.value; IE.syncMonitor(false); });
        document.getElementById('adTC').oninput = e => { ad.tintColor = e.target.value; if (!ad.tintStrength) ad.tintStrength = 18; IE.syncMonitor(false); };
        body.querySelectorAll('[data-tc]').forEach(s => s.onclick = () => { ad.tintColor = s.dataset.tc; if (!ad.tintStrength) ad.tintStrength = 18; IE.syncMonitor(false); });
      }

      else if (adjTab === 'retouch') {
        if (!c._rt) c._rt = { smooth: 0, tone: 0, glow: 0, blush: 0, clarity: 0 };
        const rt = c._rt;
        const applyRt = () => {
          ad.blur = Math.round(rt.smooth * 0.14);
          ad.brightness = Math.round(rt.tone * 0.4 + rt.glow * 0.15);
          ad.saturation = Math.round(rt.blush * 0.35);
          ad.sharpen = Math.round(rt.clarity * 0.7);
          if (rt.blush > 15) { ad.tintColor = '#FB7185'; ad.tintStrength = Math.round(rt.blush * 0.14); }
          else if (rt.glow > 15) { ad.tintColor = '#FFE4D6'; ad.tintStrength = Math.round(rt.glow * 0.16); }
          else ad.tintStrength = 0;
          IE.syncMonitor(false);
        };
        body.innerHTML = `
          <div class="row">
            <button class="btn sm primary full" id="rtAuto">✨ 1-Tap Auto-Makeup</button>
            <button class="btn sm" id="rtClr">↺ Reset</button>
          </div>
          ${[['smooth','Skin Smooth',0,100],['tone','Skin Brighten / Tone',-30,60],['glow','Beauty Glow',0,100],['blush','Blush & Lip Color',0,100],['clarity','Hair & Eye Clarity',0,100]].map(([k, lb, mn, mx]) => `
            <div class="slider-row"><div class="slider-head"><span>${lb}</span><span id="rtV_${k}">${rt[k]}</span></div><input type="range" data-rtk="${k}" min="${mn}" max="${mx}" value="${rt[k]}" /></div>
          `).join('')}
        `;
        body.querySelectorAll('[data-rtk]').forEach(sl => sl.oninput = () => { rt[sl.dataset.rtk] = Number(sl.value); document.getElementById('rtV_' + sl.dataset.rtk).textContent = sl.value; applyRt(); });
        document.getElementById('rtAuto').onclick = () => { Object.assign(rt, { smooth: 35, tone: 16, glow: 34, blush: 28, clarity: 38 }); applyRt(); IE.pushUndo(); draw(); IE.showToast('Auto-Makeup applied!'); };
        document.getElementById('rtClr').onclick = () => { Object.assign(rt, { smooth: 0, tone: 0, glow: 0, blush: 0, clarity: 0 }); applyRt(); IE.pushUndo(); draw(); };
      }

      else {
        body.innerHTML = `
          <div style="font-size:10.5px;color:#5EEAD4;font-weight:800;margin-bottom:5px;">👁️ 24+ Rare Eye Lenses (Tap to add — Drag &amp; Pinch onto eyes!)</div>
          <div class="scroll-row" style="margin-bottom:8px;">
            ${RARE_LENSES.map((l, i) => `<button class="fxp-card" style="min-width:62px;" data-ln="${i}"><img src="${l.src}" style="width:32px;height:32px;" /><span class="fxp-nm">${l.name}</span></button>`).join('')}
          </div>
          <div style="font-size:10.5px;color:#FACC15;font-weight:800;margin-bottom:5px;">👄 Lip-Sync Animated Mouths (Syncs with Voiceover / Audio!)</div>
          <div class="scroll-row" style="margin-bottom:0;">
            ${LIPSYNC_MOUTHS.map(([nm, src], i) => `<button class="fxp-card" style="min-width:74px;" data-lp="${i}"><img src="${src}" style="width:44px;height:28px;object-fit:contain;" /><span class="fxp-nm">${nm}</span></button>`).join('')}
          </div>
        `;
        body.querySelectorAll('[data-ln]').forEach(b => b.onclick = () => {
          const l = RARE_LENSES[Number(b.dataset.ln)];
          const item = { id: IE.uid('S'), src: l.src, name: '👁 ' + l.name, start: IE.state.currentTime, duration: 5, x: 50, y: 40, size: 12, aspect: 1, opacity: 0.92, rotation: 0, animation: 'none', animSpeed: 1, keyframes: [] };
          IE.state.stickers.push(item); IE.selectItem('sticker', item.id); IE.pushUndo(); IE.renderTimeline(); IE.syncMonitor(false);
          IE.showToast(l.name + ' added — pinch & keyframe on eye!');
        });
        body.querySelectorAll('[data-lp]').forEach(b => b.onclick = () => {
          const [nm, src] = LIPSYNC_MOUTHS[Number(b.dataset.lp)];
          const item = { id: IE.uid('S'), src, name: '👄 ' + nm, start: IE.state.currentTime, duration: 5, x: 50, y: 58, size: 22, aspect: 1.5, opacity: 1, rotation: 0, animation: 'pulse', animSpeed: 2.2, keyframes: [] };
          IE.state.stickers.push(item); IE.selectItem('sticker', item.id); IE.pushUndo(); IE.renderTimeline(); IE.syncMonitor(false);
          IE.showToast('Lip-Sync Mouth added! Adjust Speed in Animate to match voice');
        });
      }
      bindDone();
    };
    draw();
    return true;
  }

  /* ==================== 8. REGISTER PACK ==================== */
  HUB.registerPack('fx-filters-pack', {
    FILTERS_DB, VFX_DB, BFX_DB, RARE_LENSES, LIPSYNC_MOUTHS,
    renderTool(toolId, tray, head, bindDone) {
      if (toolId === 'filter') return renderFilterStudio(tray, head, bindDone);
      if (toolId === 'fx') return renderVideoFxStudio(tray, head, bindDone);
      if (toolId === 'body_fx') return renderBodyFxStudio(tray, head, bindDone);
      if (toolId === 'adjust') return renderAdjustRetouchStudio(tray, head, bindDone);
      return false;
    }
  });
})();
