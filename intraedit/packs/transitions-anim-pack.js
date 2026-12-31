/* IntraEdit Pack 4 — packs/transitions-anim-pack.js
 * CapCut-Style Transitions & Clip/Layer Animations Studio
 * 1. 90+ Pro Cut Transitions (6 Categories × 15: Basic/Mix, Camera/Pull, Glitch/MG, Light/Burn, Slide/Wipe, Spin/3D)
 *    - Duration Slider (0.2s–2.0s), 1-Tap Apply to All Cuts, Live Preview Cut, Search, Favorites (♥) & Recents (🕒)
 * 2. 225+ Clip & Layer Animations (3 Tabs × 75: In 75+, Out 75+, Combo 75+)
 *    - Works on Main Clips, Overlays (PIP), Stickers & Text Layers
 *    - Independent In Speed, Out Speed, Combo Speed, 1-Tap Apply to All Clips, Live Preview, Search, Favorites & Recents
 */
(() => {
  'use strict';
  const IE = window.IE;
  const HUB = window.IE_HUB;
  if (!IE || !HUB) return;

  /* ==================== 1. STYLES ==================== */
  const css = document.createElement('style');
  css.textContent = `
    .ta-grid-wrap { position:relative; max-height:165px; overflow-y:auto; padding-right:2px; }
    .ta-grid-4 { display:grid; grid-template-columns:repeat(4,1fr); gap:6px; }
    .ta-card { position:relative; background:#1B2436; border:1px solid #2D3B52; border-radius:9px; padding:6px 4px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:3px; cursor:pointer; min-height:58px; overflow:hidden; text-align:center; color:#F8FAFC; }
    .ta-card.active { border-color:#38BDF8; background:#172C42; color:#BAE6FD; }
    .ta-ic { width:100%; height:26px; border-radius:6px; display:grid; place-items:center; font-size:13px; font-weight:900; }
    .ta-nm { font-size:9px; color:#CBD5E1; font-weight:700; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:100%; }
    .ta-card.active .ta-nm { color:#7DD3FC; }
    .ta-tabs { display:flex; gap:5px; margin-bottom:6px; }
    .ta-tab { flex:1; height:30px; border-radius:8px; border:1px solid #28344A; background:#1B2436; color:#94A3B8; font-size:11.5px; font-weight:800; cursor:pointer; }
    .ta-tab.active { background:#3B82F6; border-color:#3B82F6; color:#FFF; }
  `;
  document.head.appendChild(css);

  /* ==================== 2. 90 PRO CUT TRANSITIONS (6 CATEGORIES × 15) ==================== */
  const TR_CATS = [
    { id: 'basic', label: 'Basic/Mix (15)' },
    { id: 'camera', label: 'Camera/Pull (15)' },
    { id: 'glitch', label: 'Glitch/MG (15)' },
    { id: 'light', label: 'Light/Burn (15)' },
    { id: 'wipe', label: 'Slide/Wipe (15)' },
    { id: 'spin3d', label: 'Spin/3D (15)' }
  ];

  const TRANSITIONS_DB = {
    basic: [
      { id:'tr_mix', name:'Mix Dissolve', base:'fade', mode:'fade', color:'#FFFFFF', ic:'◐' },
      { id:'tr_black', name:'Black Fade', base:'black_flash', mode:'flash', color:'#000000', ic:'■' },
      { id:'tr_white', name:'White Flash', base:'white_flash', mode:'flash', color:'#FFFFFF', ic:'□' },
      { id:'tr_blur_mix', name:'Blur Dissolve', base:'blur_cut', mode:'blur', color:'#38BDF8', ic:'💧' },
      { id:'tr_cross_zm', name:'Cross Zoom', base:'zoom_in', mode:'zoom_blur', color:'#60A5FA', ic:'⊕' },
      { id:'tr_gold_dip', name:'Dip to Gold', base:'white_flash', mode:'flash', color:'#FACC15', ic:'✦' },
      { id:'tr_red_dip', name:'Dip to Red', base:'black_flash', mode:'flash', color:'#DC2626', ic:'♦' },
      { id:'tr_matte', name:'Matte Wash', base:'fade', mode:'flash', color:'#CBD5E1', ic:'▭' },
      { id:'tr_smooth', name:'Smooth Cross', base:'fade', mode:'fade', color:'#94A3B8', ic:'≈' },
      { id:'tr_cinema', name:'Cinema Fade', base:'black_flash', mode:'cinema_bars', color:'#000000', ic:'🎬' },
      { id:'tr_quick_fl', name:'Quick Flash', base:'white_flash', mode:'flash_fast', color:'#FFFFFF', ic:'⚡' },
      { id:'tr_soft_gl', name:'Soft Glow', base:'fade', mode:'glow', color:'#FEF08A', ic:'☀' },
      { id:'tr_exp_fl', name:'Exposure Pop', base:'white_flash', mode:'exposure', color:'#FFFBEB', ic:'✺' },
      { id:'tr_ghost', name:'Ghost Fade', base:'blur_cut', mode:'blur', color:'#A855F7', ic:'👻' },
      { id:'tr_dark_ir', name:'Dark Iris', base:'circle', mode:'iris', color:'#0F172A', ic:'◉' }
    ],
    camera: [
      { id:'tr_pull_in', name:'Pull In', base:'zoom_in', mode:'pull_in', color:'#38BDF8', ic:'🔍' },
      { id:'tr_pull_out', name:'Pull Out', base:'zoom_out', mode:'pull_out', color:'#38BDF8', ic:'🔎' },
      { id:'tr_whip_l', name:'Whip Left', base:'slide_left', mode:'whip_l', color:'#F97316', ic:'⇠' },
      { id:'tr_whip_r', name:'Whip Right', base:'slide_right', mode:'whip_r', color:'#F97316', ic:'⇢' },
      { id:'tr_whip_u', name:'Whip Up', base:'slide_up', mode:'whip_u', color:'#F97316', ic:'⇡' },
      { id:'tr_whip_d', name:'Whip Down', base:'slide_down', mode:'whip_d', color:'#F97316', ic:'⇣' },
      { id:'tr_cam_shk', name:'Shake Cut', base:'glitch_cut', mode:'shake', color:'#EF4444', ic:'📳' },
      { id:'tr_crash_z', name:'Crash Zoom', base:'zoom_in', mode:'crash_zoom', color:'#EF4444', ic:'💥' },
      { id:'tr_jump_c', name:'Jump Snap', base:'zoom_in', mode:'snap', color:'#22C55E', ic:'⤴' },
      { id:'tr_lens_p', name:'Lens Blur', base:'blur_cut', mode:'zoom_blur', color:'#60A5FA', ic:'📷' },
      { id:'tr_tele', name:'Telephoto', base:'zoom_out', mode:'pull_out', color:'#14B8A6', ic:'◎' },
      { id:'tr_elas_z', name:'Elastic Zoom', base:'zoom_in', mode:'elastic_zm', color:'#A855F7', ic:'⤢' },
      { id:'tr_ramp_p', name:'Speed Pull', base:'zoom_in', mode:'pull_in', color:'#FACC15', ic:'⏩' },
      { id:'tr_dolly', name:'Dolly Back', base:'zoom_out', mode:'pull_out', color:'#3B82F6', ic:'🎥' },
      { id:'tr_punch', name:'Punch Zoom', base:'zoom_in', mode:'crash_zoom', color:'#F43F5E', ic:'👊' }
    ],
    glitch: [
      { id:'tr_rgb_gl', name:'RGB Glitch', base:'glitch_cut', mode:'rgb_glitch', color:'#06B6D4', ic:'⚡' },
      { id:'tr_cyber_s', name:'Cyber Slice', base:'glitch_cut', mode:'slice', color:'#EC4899', ic:'▤' },
      { id:'tr_sig_dr', name:'Signal Drop', base:'black_flash', mode:'static', color:'#94A3B8', ic:'📶' },
      { id:'tr_stat_b', name:'Static Burst', base:'glitch_cut', mode:'static', color:'#E2E8F0', ic:'▓' },
      { id:'tr_mosh', name:'Data Mosh', base:'glitch_cut', mode:'rgb_glitch', color:'#EF4444', ic:'▦' },
      { id:'tr_neon_f', name:'Neon Flash', base:'white_flash', mode:'flash', color:'#22D3EE', ic:'✦' },
      { id:'tr_vhs_tr', name:'VHS Tear', base:'glitch_cut', mode:'slice', color:'#F43F5E', ic:'📼' },
      { id:'tr_chroma', name:'RGB Split', base:'glitch_cut', mode:'rgb_glitch', color:'#A855F7', ic:'◈' },
      { id:'tr_scan_w', name:'Scan Wipe', base:'wipe_left', mode:'scan_wipe', color:'#22D3EE', ic:'≡' },
      { id:'tr_pix_p', name:'Pixel Pop', base:'zoom_in', mode:'static', color:'#4ADE80', ic:'⊞' },
      { id:'tr_flick', name:'Flicker Cut', base:'black_flash', mode:'flicker', color:'#FACC15', ic:'⚡' },
      { id:'tr_err_f', name:'Error Red', base:'glitch_cut', mode:'flash', color:'#DC2626', ic:'⚠' },
      { id:'tr_gl_sh', name:'Glitch Shake', base:'glitch_cut', mode:'shake', color:'#06B6D4', ic:'≋' },
      { id:'tr_matrix', name:'Matrix Cut', base:'wipe_left', mode:'flash', color:'#22C55E', ic:'⌘' },
      { id:'tr_laser', name:'Laser Slice', base:'split_open', mode:'laser', color:'#F43F5E', ic:'━' }
    ],
    light: [
      { id:'tr_burn_w', name:'Film Burn', base:'white_flash', mode:'burn', color:'#F97316', ic:'🔥' },
      { id:'tr_flare', name:'Lens Flare', base:'white_flash', mode:'flare', color:'#FEF08A', ic:'☀' },
      { id:'tr_prism', name:'Prism Light', base:'fade', mode:'prism', color:'#EC4899', ic:'🌈' },
      { id:'tr_g_fl', name:'Gold Flash', base:'white_flash', mode:'flash', color:'#FACC15', ic:'✨' },
      { id:'tr_sun_b', name:'Sunset Burn', base:'fade', mode:'burn', color:'#FB7185', ic:'🌅' },
      { id:'tr_cy_fl', name:'Cyan Flash', base:'white_flash', mode:'flash', color:'#22D3EE', ic:'💠' },
      { id:'tr_r_leak', name:'Red Leak', base:'fade', mode:'burn', color:'#EF4444', ic:'🔴' },
      { id:'tr_p_glow', name:'Purple Glow', base:'fade', mode:'glow', color:'#A855F7', ic:'🟣' },
      { id:'tr_strobe', name:'Strobe Cut', base:'white_flash', mode:'flicker', color:'#FFFFFF', ic:'⚡' },
      { id:'tr_warm_g', name:'Warm Glow', base:'fade', mode:'glow', color:'#FDBA74', ic:'🕯' },
      { id:'tr_solar', name:'Solar Flare', base:'white_flash', mode:'flare', color:'#F59E0B', ic:'🔆' },
      { id:'tr_bokeh', name:'Bokeh Fade', base:'blur_cut', mode:'flare', color:'#38BDF8', ic:'🫧' },
      { id:'tr_fire_w', name:'Fire Wipe', base:'wipe_left', mode:'burn', color:'#EA580C', ic:'🔥' },
      { id:'tr_n_beam', name:'Neon Beam', base:'split_open', mode:'laser', color:'#22D3EE', ic:'═' },
      { id:'tr_soft_w', name:'Light Wash', base:'white_flash', mode:'exposure', color:'#FFFFFF', ic:'☁' }
    ],
    wipe: [
      { id:'tr_push_l', name:'Push Left', base:'slide_left', mode:'slide_l', color:'#3B82F6', ic:'⬅' },
      { id:'tr_push_r', name:'Push Right', base:'slide_right', mode:'slide_r', color:'#3B82F6', ic:'➡' },
      { id:'tr_push_u', name:'Push Up', base:'slide_up', mode:'slide_u', color:'#3B82F6', ic:'⬆' },
      { id:'tr_push_d', name:'Push Down', base:'slide_down', mode:'slide_d', color:'#3B82F6', ic:'⬇' },
      { id:'tr_curt_h', name:'Curtain H', base:'split_open', mode:'split_h', color:'#14B8A6', ic:'⬌' },
      { id:'tr_curt_v', name:'Curtain V', base:'split_open', mode:'split_v', color:'#14B8A6', ic:'↕' },
      { id:'tr_diag', name:'Diagonal', base:'wipe_left', mode:'diag_wipe', color:'#F97316', ic:'◩' },
      { id:'tr_diam', name:'Diamond', base:'circle', mode:'diamond', color:'#A855F7', ic:'◆' },
      { id:'tr_iris', name:'Circle Iris', base:'circle', mode:'iris', color:'#38BDF8', ic:'●' },
      { id:'tr_star', name:'Star Open', base:'circle', mode:'star', color:'#FACC15', ic:'★' },
      { id:'tr_heart', name:'Heart Open', base:'circle', mode:'heart', color:'#EC4899', ic:'♥' },
      { id:'tr_blinds', name:'Blinds Wipe', base:'wipe_right', mode:'scan_wipe', color:'#60A5FA', ic:'▥' },
      { id:'tr_box', name:'Box Reveal', base:'zoom_in', mode:'box_open', color:'#22C55E', ic:'▣' },
      { id:'tr_barn', name:'Barn Door', base:'split_open', mode:'split_h', color:'#F59E0B', ic:'🚪' },
      { id:'tr_d_sl', name:'Diag Slide', base:'slide_left', mode:'diag_slide', color:'#EC4899', ic:'↗' }
    ],
    spin3d: [
      { id:'tr_sp_cw', name:'Spin CW', base:'spin', mode:'spin_cw', color:'#A855F7', ic:'↻' },
      { id:'tr_sp_ccw', name:'Spin CCW', base:'spin', mode:'spin_ccw', color:'#A855F7', ic:'↺' },
      { id:'tr_torn', name:'Tornado 360', base:'spin', mode:'spin_360', color:'#38BDF8', ic:'🌀' },
      { id:'tr_fl_h', name:'3D Flip H', base:'fade', mode:'flip_h', color:'#F97316', ic:'⇄' },
      { id:'tr_fl_v', name:'3D Flip V', base:'fade', mode:'flip_v', color:'#F97316', ic:'⇅' },
      { id:'tr_sk_l', name:'Skew Whip L', base:'slide_left', mode:'skew_l', color:'#EC4899', ic:'▱' },
      { id:'tr_sk_r', name:'Skew Whip R', base:'slide_right', mode:'skew_r', color:'#EC4899', ic:'▰' },
      { id:'tr_pend', name:'Pendulum', base:'spin', mode:'pendulum', color:'#FACC15', ic:'⌖' },
      { id:'tr_vort', name:'Vortex Zoom', base:'spin', mode:'vortex', color:'#22D3EE', ic:'◎' },
      { id:'tr_roll', name:'Barrel Roll', base:'spin', mode:'spin_360', color:'#EF4444', ic:'⟳' },
      { id:'tr_tilt', name:'Tilt Drop', base:'slide_down', mode:'tilt_drop', color:'#22C55E', ic:'⤓' },
      { id:'tr_rub', name:'Rubber Twist', base:'spin', mode:'elastic_spin', color:'#F43F5E', ic:'➰' },
      { id:'tr_swirl', name:'Swirl Zoom', base:'zoom_in', mode:'vortex', color:'#8B5CF6', ic:'✦' },
      { id:'tr_orig', name:'Card Flip', base:'fade', mode:'flip_h', color:'#14B8A6', ic:'🃏' },
      { id:'tr_el_sp', name:'Elastic Spin', base:'spin', mode:'elastic_spin', color:'#F59E0B', ic:'💫' }
    ]
  };
  const ALL_TRANSITIONS = Object.values(TRANSITIONS_DB).flat();

  /* ==================== 3. 225+ CLIP & LAYER ANIMATIONS (IN 75, OUT 75, COMBO 75) ==================== */
  function buildLayerAnimsDB() {
    const mods = [
      ['Fast', 1.45], ['Smooth', 0.85], ['Pro', 1.0], ['Elastic', 1.2], ['Cinema', 0.65]
    ];
    const mk = (tab, seeds) => {
      const out = [];
      let n = 1;
      seeds.forEach(([key, nm, nativeBase, ic]) => {
        mods.forEach(([ml, mult], mi) => {
          out.push({
            id: `an_${tab}_${n++}`, tab, key, nativeBase, ic, mult,
            name: mi === 2 ? nm : `${nm} ${ml}`
          });
        });
      });
      return out; // 15 × 5 = 75 per tab × 3 = 225!
    };
    return {
      in: mk('in', [
        ['fade_in','Fade In','fade_in','◐'], ['zoom_in','Zoom In','zoom_in','🔍'], ['zoom_out_in','Zoom Out','zoom_out','🔎'],
        ['pop_in','Pop In','pop_in','💥'], ['drop_in','Drop In','drop_in','⬇'], ['rise_up','Slide Up','slide_up','⬆'],
        ['slide_l','Slide Left','slide_left','⬅'], ['slide_r','Slide Right','slide_right','➡'], ['spin_in','Spin In','spin_in','↻'],
        ['flip_x','3D Flip H','flip_x','⇄'], ['flip_y','3D Flip V','flip_y','⇅'], ['shake_in','Shake In','shake','📳'],
        ['glitch_in','Glitch In','glitch_shake','⚡'], ['swing_in','Swing In','pendulum','⌖'], ['blur_in','Blur Focus','fade_in','💧']
      ]),
      out: mk('out', [
        ['fade_out','Fade Out','fade_in','◑'], ['shrink_out','Shrink Out','zoom_out','⊟'], ['zoom_out','Hyperzoom','zoom_in','⤢'],
        ['drop_out','Drop Out','slide_down','⤓'], ['slide_ol','Slide Out L','slide_left','⇠'], ['slide_or','Slide Out R','slide_right','⇢'],
        ['slide_ou','Slide Out U','slide_up','⇡'], ['slide_od','Slide Out D','slide_down','⇣'], ['spin_out','Spin Out','spin_in','↺'],
        ['flip_ox','Flip Out H','flip_x','⇄'], ['flip_oy','Flip Out V','flip_y','⇅'], ['blur_out','Blur Out','fade_in','💧'],
        ['glitch_out','Glitch Out','glitch_shake','⚡'], ['twist_out','Twist Out','wiggle','🌀'], ['flash_out','Flash Out','fade_in','✨']
      ]),
      combo: mk('combo', [
        ['pend1','Pendulum 1','pendulum','⌖'], ['pend2','Pendulum 2','pendulum','⇄'], ['zoom_spin','Zoom & Spin','spin_in','🌀'],
        ['bounce_b','Bounce Beat','bounce','🏀'], ['dist_l','Distort Left','slide_left','▱'], ['dist_r','Distort Right','slide_right','▰'],
        ['ken_b','Ken Burns','ken_burns','🎥'], ['wobble','Wobble Wave','wiggle','〰'], ['pulse_b','Pulse Beat','pulse','💓'],
        ['rock_h','Rock Horiz','float','↔'], ['rock_v','Rock Vert','float','↕'], ['tilt_sway','3D Tilt Sway','pendulum','📐'],
        ['elastic_pb','Elastic Pop','pop_in','⚡'], ['glitch_b','Glitch Beat','glitch_shake','📺'], ['float_c','Cinema Float','float','☁']
      ])
    };
  }
  const ANIMS_DB = buildLayerAnimsDB();

  /* ==================== 4. LIVE STAGE RENDERING FOR PRO TRANSITIONS & IN/OUT/COMBO ANIMATIONS ==================== */
  function evalProLayerAnim(pa, lt, dur) {
    if (!pa) return null;
    let tx = 0, ty = 0, sc = 1, rot = 0, skX = 0, op = 1, blurPx = 0, active = false;

    // 1. IN
    if (pa.inKey && pa.inKey !== 'none') {
      const sp = Math.max(0.25, (pa.inSpeed || 1) * (pa.inMult || 1));
      const aDur = Math.min(dur * 0.45, 0.7 / sp);
      if (lt < aDur) {
        active = true;
        const p = Math.min(1, Math.max(0, lt / Math.max(0.04, aDur)));
        const k = pa.inKey;
        if (k === 'blur_in') { op *= p; blurPx += (1 - p) * 14; sc *= 1.08 - p * 0.08; }
        else if (k === 'swing_in') { rot += Math.sin((1 - p) * Math.PI * 1.5) * 18 * (1 - p); op *= Math.min(1, p * 2); }
        else if (k === 'glitch_in') { tx += Math.sin(lt * 80) * 16 * (1 - p); skX += Math.cos(lt * 65) * 8 * (1 - p); op *= Math.min(1, p * 1.8); }
        else if (k === 'shake_in') { tx += Math.sin(lt * 50) * 10 * (1 - p); ty += Math.cos(lt * 45) * 8 * (1 - p); }
      }
    }

    // 2. OUT
    if (pa.outKey && pa.outKey !== 'none') {
      const sp = Math.max(0.25, (pa.outSpeed || 1) * (pa.outMult || 1));
      const aDur = Math.min(dur * 0.45, 0.75 / sp);
      const rem = Math.max(0, dur - lt);
      if (rem < aDur) {
        active = true;
        const p = Math.min(1, Math.max(0, rem / Math.max(0.04, aDur))); // 1 -> 0
        const inv = 1 - p;
        const k = pa.outKey;
        if (k === 'fade_out') op *= p;
        else if (k === 'shrink_out') { sc *= Math.max(0.05, p); op *= p; }
        else if (k === 'zoom_out') { sc *= 1 + inv * 0.9; op *= p; }
        else if (k === 'drop_out' || k === 'slide_od') { ty += inv * 130; op *= p; }
        else if (k === 'slide_ol') { tx -= inv * 140; op *= p; }
        else if (k === 'slide_or') { tx += inv * 140; op *= p; }
        else if (k === 'slide_ou') { ty -= inv * 130; op *= p; }
        else if (k === 'spin_out') { rot += inv * 320; sc *= Math.max(0.1, p); op *= p; }
        else if (k === 'flip_ox') { sc *= Math.max(0.05, p); skX += inv * 25; op *= p; }
        else if (k === 'flip_oy') { ty += inv * 40; sc *= Math.max(0.1, p); op *= p; }
        else if (k === 'blur_out') { blurPx += inv * 16; op *= p; }
        else if (k === 'glitch_out') { tx += Math.sin(rem * 85) * 18; skX += Math.cos(rem * 70) * 10; op *= p; }
        else if (k === 'twist_out') { rot -= inv * 95; skX += inv * 22; op *= p; }
        else if (k === 'flash_out') { op *= p; blurPx += inv * 6; }
      }
    }

    // 3. COMBO
    if (pa.comboKey && pa.comboKey !== 'none') {
      active = true;
      const sp = Math.max(0.25, (pa.comboSpeed || 1) * (pa.comboMult || 1));
      const t = lt * sp;
      const fp = Math.min(1, Math.max(0, lt / Math.max(0.1, dur)));
      const k = pa.comboKey;
      if (k === 'pend1') { rot += Math.sin(t * 3.8) * 9; sc *= 1.08; }
      else if (k === 'pend2') { rot += Math.cos(t * 5.2) * 12; tx += Math.sin(t * 2.6) * 14; sc *= 1.1; }
      else if (k === 'zoom_spin') { sc *= 1 + Math.sin(fp * Math.PI) * 0.22; rot += Math.sin(fp * Math.PI * 2) * 14; }
      else if (k === 'bounce_b') { ty -= Math.abs(Math.sin(t * 5.5)) * 18; sc *= 1 + Math.abs(Math.sin(t * 5.5)) * 0.05; }
      else if (k === 'dist_l') { skX -= Math.sin(fp * Math.PI) * 12; tx -= Math.sin(fp * Math.PI) * 16; }
      else if (k === 'dist_r') { skX += Math.sin(fp * Math.PI) * 12; tx += Math.sin(fp * Math.PI) * 16; }
      else if (k === 'ken_b') { sc *= 1.04 + fp * 0.14; tx += (fp - 0.5) * 28; }
      else if (k === 'wobble') { rot += Math.sin(t * 8) * 5; skX += Math.cos(t * 6) * 5; }
      else if (k === 'pulse_b') { sc *= 1 + Math.sin(t * 7) * 0.07; }
      else if (k === 'rock_h') { tx += Math.sin(t * 4.5) * 18; }
      else if (k === 'rock_v') { ty += Math.sin(t * 4.5) * 14; }
      else if (k === 'tilt_sway') { rot += Math.sin(t * 3) * 6; skX += Math.sin(t * 3) * 6; sc *= 1.06; }
      else if (k === 'elastic_pb') { sc *= 1 + Math.abs(Math.sin(t * 4.5)) * 0.1; }
      else if (k === 'glitch_b') { if (Math.sin(t * 16) > 0.72) { tx += 10; skX += 8; } }
      else if (k === 'float_c') { ty += Math.sin(t * 2.8) * 10; tx += Math.cos(t * 2.1) * 7; }
    }

    return active ? { tx, ty, sc, rot, skX, op: Math.max(0, Math.min(1, op)), blurPx } : null;
  }

  // Wrap syncMonitor for Enhanced Pro Transitions + In/Out/Combo Animations!
  const _prevSync = IE.getSyncMonitor();
  IE.setSyncMonitor(function (forceSeek = false) {
    _prevSync(forceSeek);
    const st = IE.state;
    const ms = document.getElementById('mediaStage');
    const fxC = document.getElementById('overlayFxCanvas');
    const sched = IE.getClipSchedule();
    const act = sched.find(e => st.currentTime >= e.start && st.currentTime < e.end) || sched[sched.length - 1];

    if (act && ms) {
      const clip = act.clip;
      const lt = Math.max(0, st.currentTime - act.start);

      // A. Enhanced Pro Transition Visuals (when playhead is inside transition duration)
      if (act.index > 0 && clip.proTransition && clip.transition !== 'none' && lt < (clip.transitionDur || 0.6)) {
        const pt = clip.proTransition;
        const p = Math.min(1, Math.max(0, lt / Math.max(0.05, clip.transitionDur || 0.6)));
        const inv = 1 - p;
        const m = pt.mode;
        if (m === 'whip_l' || m === 'whip_r' || m === 'whip_u' || m === 'whip_d') {
          ms.style.filter = (ms.style.filter && ms.style.filter !== 'none' ? ms.style.filter + ' ' : '') + `blur(${(inv * 12).toFixed(1)}px)`;
        } else if (m === 'zoom_blur' || m === 'pull_in' || m === 'crash_zoom') {
          ms.style.filter = (ms.style.filter && ms.style.filter !== 'none' ? ms.style.filter + ' ' : '') + `blur(${(inv * 9).toFixed(1)}px)`;
          ms.style.transform += ` scale(${(1 + inv * (m === 'crash_zoom' ? 0.55 : 0.25)).toFixed(3)})`;
        } else if (m === 'flip_h') {
          ms.style.transform += ` scaleX(${Math.max(0.05, Math.abs(Math.cos(inv * Math.PI * 0.5))).toFixed(3)})`;
        } else if (m === 'flip_v') {
          ms.style.transform += ` scaleY(${Math.max(0.05, Math.abs(Math.cos(inv * Math.PI * 0.5))).toFixed(3)})`;
        } else if (m === 'skew_l' || m === 'skew_r') {
          ms.style.transform += ` skewX(${((m === 'skew_l' ? -1 : 1) * inv * 28).toFixed(1)}deg)`;
        } else if (m === 'spin_ccw') {
          ms.style.transform += ` rotate(${(-inv * 360).toFixed(1)}deg)`;
        } else if (m === 'spin_360' || m === 'vortex') {
          ms.style.transform += ` rotate(${(inv * 180).toFixed(1)}deg)`;
        } else if (m === 'diamond') {
          const r = Math.round(p * 100);
          ms.style.clipPath = `polygon(50% ${50 - r}%, ${50 + r}% 50%, 50% ${50 + r}%, ${50 - r}% 50%)`;
        } else if (m === 'split_v') {
          const g = Math.round(inv * 50);
          ms.style.clipPath = `inset(0 ${g}% 0 ${g}%)`;
        } else if (m === 'diag_wipe') {
          const d = Math.round(p * 200);
          ms.style.clipPath = `polygon(0 0, ${d}% 0, 0 ${d}%)`;
        } else if (m === 'box_open') {
          const g = Math.round(inv * 50);
          ms.style.clipPath = `inset(${g}% ${g}% ${g}% ${g}%)`;
        }

        // Canvas FX overlays for Light Burn, Flare, Prism, RGB Glitch, Laser & Colored Flashes
        if (fxC) {
          const g = fxC.getContext('2d'), W = fxC.width, H = fxC.height;
          g.save();
          if (m === 'flash' || m === 'flash_fast' || m === 'glow' || m === 'exposure') {
            g.globalAlpha = m === 'flash_fast' ? Math.max(0, 1 - p * 2.2) : inv * 0.85;
            g.fillStyle = pt.color || '#FFFFFF';
            g.fillRect(0, 0, W, H);
          } else if (m === 'burn' || m === 'flare') {
            const rg = g.createRadialGradient(W * p, H * 0.5, 4, W * p, H * 0.5, Math.max(W, H) * 0.72);
            rg.addColorStop(0, pt.color || '#F97316');
            rg.addColorStop(0.55, 'rgba(250,204,21,0.45)');
            rg.addColorStop(1, 'rgba(0,0,0,0)');
            g.globalAlpha = inv * 0.95; g.fillStyle = rg; g.fillRect(0, 0, W, H);
          } else if (m === 'prism') {
            const lg = g.createLinearGradient(0, 0, W, H);
            lg.addColorStop(0, '#EC4899'); lg.addColorStop(0.5, '#38BDF8'); lg.addColorStop(1, '#FACC15');
            g.globalAlpha = inv * 0.65; g.fillStyle = lg; g.fillRect(0, 0, W, H);
          } else if (m === 'rgb_glitch' || m === 'slice' || m === 'static') {
            for (let i = 0; i < 8; i++) {
              const y = ((i * 53 + p * 300) % H);
              g.fillStyle = i % 2 ? 'rgba(6,182,212,0.55)' : 'rgba(239,68,68,0.55)';
              g.fillRect(0, y, W, 6 + (i % 4) * 5);
            }
          } else if (m === 'laser') {
            g.strokeStyle = pt.color || '#22D3EE'; g.shadowColor = g.strokeStyle; g.shadowBlur = 18;
            g.lineWidth = Math.max(4, inv * 18);
            g.beginPath(); g.moveTo(0, H * p); g.lineTo(W, H * p); g.stroke();
          } else if (m === 'flicker') {
            if (Math.floor(p * 12) % 2 === 0) { g.fillStyle = pt.color || '#FFF'; g.globalAlpha = 0.72 * inv; g.fillRect(0, 0, W, H); }
          }
          g.restore();
        }
      }

      // B. Enhanced Clip In / Out / Combo Animations
      if (clip.proAnim) {
        const res = evalProLayerAnim(clip.proAnim, lt, act.dur);
        if (res) {
          ms.style.transform += ` translate(${res.tx.toFixed(1)}px,${res.ty.toFixed(1)}px) rotate(${res.rot.toFixed(1)}deg) skewX(${res.skX.toFixed(1)}deg) scale(${res.sc.toFixed(3)})`;
          ms.style.opacity = String(Number(ms.style.opacity || 1) * res.op);
          if (res.blurPx > 0.2) ms.style.filter = (ms.style.filter && ms.style.filter !== 'none' ? ms.style.filter + ' ' : '') + `blur(${res.blurPx.toFixed(1)}px)`;
        }
      }
    }

    // C. Enhanced Sticker & Text Out/Combo Animations on DOM
    const dom = document.getElementById('overlayLayerDom');
    if (dom) {
      const vOv = st.overlays.filter(o => st.currentTime >= o.start && st.currentTime <= o.start + o.duration).length;
      const vSt = st.stickers.filter(s => st.currentTime >= s.start && st.currentTime <= s.start + s.duration);
      const vTx = st.texts.filter(t => st.currentTime >= t.start && st.currentTime <= t.start + t.duration);
      const kids = Array.from(dom.children);
      vSt.forEach((s, i) => {
        if (!s.proAnim) return;
        const div = kids[vOv + i]; if (!div) return;
        const res = evalProLayerAnim(s.proAnim, st.currentTime - s.start, s.duration);
        if (res) {
          div.style.transform += ` translate(${res.tx.toFixed(1)}px,${res.ty.toFixed(1)}px) rotate(${res.rot.toFixed(1)}deg) skewX(${res.skX.toFixed(1)}deg) scale(${res.sc.toFixed(3)})`;
          div.style.opacity = String(Number(div.style.opacity || 1) * res.op);
        }
      });
      vTx.forEach((tx, i) => {
        if (!tx.proAnim) return;
        const div = kids[vOv + vSt.length + i]; if (!div) return;
        const res = evalProLayerAnim(tx.proAnim, st.currentTime - tx.start, tx.duration);
        if (res) {
          div.style.transform += ` translate(${res.tx.toFixed(1)}px,${res.ty.toFixed(1)}px) rotate(${res.rot.toFixed(1)}deg) skewX(${res.skX.toFixed(1)}deg) scale(${res.sc.toFixed(3)})`;
          div.style.opacity = String(Number(div.style.opacity || 1) * res.op);
        }
      });
    }
  });

  /* ==================== 5. 90+ PRO TRANSITIONS UI ==================== */
  let trCat = 'basic', animTab = 'in';

  function renderTransitionStudio(tray, head, bindDone) {
    const st = IE.state;
    const c = (st.selected?.track === 'clip' ? IE.getSelectedItem() : null) || st.clips[1] || st.clips[0] || null;
    if (!c) { IE.showToast('Add 2+ clips or split a clip for Transitions'); IE.closeToolTray(); return true; }
    let q = '', mode = 'all';

    tray.innerHTML = head('🔀 90+ Pro Cut Transitions (CapCut Style)') +
      HUB.searchBarHtml('Search 90+ transitions (Whip, Burn, Glitch, Spin, Zoom, Iris)...', 'trSr') +
      `<div class="sub-tabs" id="trCats">${TR_CATS.map(ct => `<button class="sub-tab ${trCat === ct.id ? 'active' : ''}" data-tc="${ct.id}">${ct.label}</button>`).join('')}</div>
       <div class="row" style="margin-bottom:6px;">
         <button class="btn sm" id="trNone">🚫 None</button>
         <div style="flex:1;"><div class="slider-head"><span>Duration</span><span id="trDV">${(c.transitionDur || 0.6).toFixed(1)}s</span></div><input type="range" id="trDSl" min="0.2" max="2.0" step="0.1" value="${c.transitionDur || 0.6}" /></div>
         <button class="btn sm teal" id="trAllBtn">All Cuts</button>
       </div>
       <div class="ta-grid-wrap"><div class="ta-grid-4" id="trGrid"></div></div>`;

    const drawGrid = () => {
      let list = q ? ALL_TRANSITIONS : (TRANSITIONS_DB[trCat] || []);
      if (mode === 'fav') list = ALL_TRANSITIONS.filter(x => HUB.isFav('ie_tr', x.id));
      else if (mode === 'rec') list = HUB.getRecents('ie_tr').map(id => ALL_TRANSITIONS.find(x => x.id === id)).filter(Boolean);
      else if (q) list = list.filter(x => x.name.toLowerCase().includes(q));
      const curId = c.proTransition?.id || '';
      const g = document.getElementById('trGrid');
      g.innerHTML = list.map(t => {
        const isF = HUB.isFav('ie_tr', t.id);
        return `<div class="ta-card ${curId === t.id ? 'active' : ''}" data-tid="${t.id}">
          <button class="ie-fav-btn ${isF ? 'on' : ''}" data-tf="${t.id}">♥</button>
          <div class="ta-ic" style="background:linear-gradient(135deg,#0F172A,${t.color});color:#FFF;">${t.ic}</div>
          <span class="ta-nm">${t.name}</span>
        </div>`;
      }).join('') || '<div style="grid-column:1/-1;font-size:11px;color:#94A3B8;padding:10px;text-align:center;">No transitions found.</div>';

      g.querySelectorAll('[data-tf]').forEach(b => b.onclick = e => { e.stopPropagation(); HUB.toggleFav('ie_tr', b.dataset.tf); drawGrid(); });
      g.querySelectorAll('[data-tid]').forEach(card => card.onclick = () => {
        const t = ALL_TRANSITIONS.find(x => x.id === card.dataset.tid); if (!t) return;
        c.transition = t.base;
        c.proTransition = { id: t.id, name: t.name, base: t.base, mode: t.mode, color: t.color };
        HUB.pushRecent('ie_tr', t.id);
        IE.pushUndo(); IE.renderTimeline();
        // Jump right into cut so creator sees immediate live preview!
        const entry = IE.getClipSchedule().find(e => e.clip.id === c.id);
        if (entry && entry.index > 0) {
          st.currentTime = entry.start + Math.min(0.18, (c.transitionDur || 0.6) * 0.32);
        }
        IE.syncMonitor(true);
        drawGrid();
        IE.showToast('Transition: ' + t.name);
      });
    };

    document.getElementById('trNone').onclick = () => { c.transition = 'none'; c.proTransition = null; IE.pushUndo(); IE.renderTimeline(); IE.syncMonitor(false); drawGrid(); };
    document.getElementById('trDSl').oninput = e => { c.transitionDur = Number(e.target.value); document.getElementById('trDV').textContent = c.transitionDur.toFixed(1) + 's'; IE.syncMonitor(false); };
    document.getElementById('trAllBtn').onclick = () => {
      st.clips.forEach((cl, idx) => {
        if (idx === 0) return;
        cl.transition = c.transition;
        cl.transitionDur = c.transitionDur || 0.6;
        cl.proTransition = c.proTransition ? { ...c.proTransition } : null;
      });
      IE.pushUndo(); IE.renderTimeline(); IE.syncMonitor(false);
      IE.showToast('Transition applied to all cuts!');
    };
    tray.querySelectorAll('#trCats .sub-tab').forEach(b => b.onclick = () => { trCat = b.dataset.tc; mode = 'all'; tray.querySelectorAll('#trCats .sub-tab').forEach(x => x.classList.toggle('active', x === b)); drawGrid(); });
    document.getElementById('trSrIn').oninput = e => { q = e.target.value.trim().toLowerCase(); mode = 'all'; drawGrid(); };
    document.getElementById('trSrClr').onclick = () => { document.getElementById('trSrIn').value = ''; q = ''; drawGrid(); };
    document.getElementById('trSrFavBtn').onclick = () => { mode = mode === 'fav' ? 'all' : 'fav'; drawGrid(); };
    document.getElementById('trSrRecBtn').onclick = () => { mode = mode === 'rec' ? 'all' : 'rec'; drawGrid(); };

    drawGrid(); bindDone();
    return true;
  }

  /* ==================== 6. 225+ CLIP & LAYER ANIMATIONS UI (IN 75 / OUT 75 / COMBO 75) ==================== */
  function renderAnimStudio(tray, head, bindDone) {
    const it = IE.getSelectedItem() || IE.ensureEditableVisual();
    if (!it || IE.state.selected?.track === 'audio') { IE.showToast('Select a Clip, Overlay, Sticker or Text'); IE.closeToolTray(); return true; }
    if (!it.proAnim) it.proAnim = { inId: null, inKey: 'none', inMult: 1, inSpeed: 1, outId: null, outKey: 'none', outMult: 1, outSpeed: 1, comboId: null, comboKey: 'none', comboMult: 1, comboSpeed: 1 };
    const pa = it.proAnim;
    let q = '', mode = 'all', limit = 24;

    const getSpeedKey = () => animTab === 'in' ? 'inSpeed' : animTab === 'out' ? 'outSpeed' : 'comboSpeed';
    const getCurId = () => animTab === 'in' ? pa.inId : animTab === 'out' ? pa.outId : pa.comboId;

    tray.innerHTML = head('⚡ 225+ Clip & Layer Animations (In / Out / Combo)') +
      HUB.searchBarHtml('Search 225+ animations (Zoom, Pop, Spin, Pendulum, Glitch)...', 'anSr') +
      `<div class="ta-tabs" id="anTabs">
        <button class="ta-tab ${animTab === 'in' ? 'active' : ''}" data-at="in">In (75)</button>
        <button class="ta-tab ${animTab === 'out' ? 'active' : ''}" data-at="out">Out (75)</button>
        <button class="ta-tab ${animTab === 'combo' ? 'active' : ''}" data-at="combo">Combo (75)</button>
      </div>
      <div class="row" style="margin-bottom:6px;">
        <button class="btn sm" id="anNone">🚫 Off</button>
        <div style="flex:1;"><div class="slider-head"><span id="anSpLb">Speed</span><span id="anSpV">${(pa[getSpeedKey()] || 1).toFixed(1)}x</span></div><input type="range" id="anSpSl" min="0.3" max="3.0" step="0.1" value="${pa[getSpeedKey()] || 1}" /></div>
        <button class="btn sm teal" id="anAllBtn">All Clips</button>
      </div>
      <div class="ta-grid-wrap" style="max-height:145px;"><div class="ta-grid-4" id="anGrid"></div><div style="text-align:center;margin-top:6px;"><button class="btn sm" id="anMore" style="display:none;">Load More ↓</button></div></div>`;

    const drawGrid = () => {
      const sk = getSpeedKey();
      document.getElementById('anSpSl').value = pa[sk] || 1;
      document.getElementById('anSpV').textContent = (pa[sk] || 1).toFixed(1) + 'x';
      document.getElementById('anSpLb').textContent = animTab.toUpperCase() + ' Speed';

      const allFlat = [...ANIMS_DB.in, ...ANIMS_DB.out, ...ANIMS_DB.combo];
      let list = q ? allFlat : (ANIMS_DB[animTab] || []);
      if (mode === 'fav') list = allFlat.filter(x => HUB.isFav('ie_an', x.id));
      else if (mode === 'rec') list = HUB.getRecents('ie_an').map(id => allFlat.find(x => x.id === id)).filter(Boolean);
      else if (q) list = list.filter(x => x.name.toLowerCase().includes(q));
      const sl = list.slice(0, limit);
      const curId = getCurId();
      const g = document.getElementById('anGrid');
      g.innerHTML = sl.map(a => {
        const isF = HUB.isFav('ie_an', a.id);
        return `<div class="ta-card ${curId === a.id ? 'active' : ''}" data-aid="${a.id}">
          <button class="ie-fav-btn ${isF ? 'on' : ''}" data-af="${a.id}">♥</button>
          <div class="ta-ic" style="background:#0F172A;border:1px solid #334155;color:#5EEAD4;">${a.ic}</div>
          <span class="ta-nm">${a.name}</span>
        </div>`;
      }).join('') || '<div style="grid-column:1/-1;font-size:11px;color:#94A3B8;padding:10px;text-align:center;">No animations found.</div>';

      const mb = document.getElementById('anMore');
      mb.style.display = list.length > limit ? 'inline-flex' : 'none';
      mb.onclick = () => { limit += 24; drawGrid(); };

      g.querySelectorAll('[data-af]').forEach(b => b.onclick = e => { e.stopPropagation(); HUB.toggleFav('ie_an', b.dataset.af); drawGrid(); });
      g.querySelectorAll('[data-aid]').forEach(card => card.onclick = () => {
        const a = sl.find(x => x.id === card.dataset.aid); if (!a) return;
        if (a.tab === 'in') {
          pa.inId = a.id; pa.inKey = a.key; pa.inMult = a.mult;
          it.animation = a.nativeBase; it.animSpeed = Number((pa.inSpeed * a.mult).toFixed(2));
        } else if (a.tab === 'out') {
          pa.outId = a.id; pa.outKey = a.key; pa.outMult = a.mult;
        } else {
          pa.comboId = a.id; pa.comboKey = a.key; pa.comboMult = a.mult;
          it.animation = a.nativeBase; it.animSpeed = Number((pa.comboSpeed * a.mult).toFixed(2));
        }
        HUB.pushRecent('ie_an', a.id);
        IE.pushUndo(); IE.syncMonitor(false); drawGrid();
        IE.showToast(`${a.tab.toUpperCase()}: ${a.name}`);
      });
    };

    document.getElementById('anNone').onclick = () => {
      if (animTab === 'in') { pa.inId = null; pa.inKey = 'none'; it.animation = 'none'; }
      else if (animTab === 'out') { pa.outId = null; pa.outKey = 'none'; }
      else { pa.comboId = null; pa.comboKey = 'none'; it.animation = 'none'; }
      IE.pushUndo(); IE.syncMonitor(false); drawGrid();
    };
    document.getElementById('anSpSl').oninput = e => {
      const v = Number(e.target.value), sk = getSpeedKey();
      pa[sk] = v; it.animSpeed = v;
      document.getElementById('anSpV').textContent = v.toFixed(1) + 'x';
      IE.syncMonitor(false);
    };
    document.getElementById('anAllBtn').onclick = () => {
      IE.state.clips.forEach(cl => {
        cl.animation = it.animation; cl.animSpeed = it.animSpeed || 1;
        cl.proAnim = JSON.parse(JSON.stringify(pa));
      });
      IE.pushUndo(); IE.syncMonitor(false); IE.showToast('Animation applied to all clips!');
    };
    tray.querySelectorAll('#anTabs .ta-tab').forEach(b => b.onclick = () => { animTab = b.dataset.at; mode = 'all'; limit = 24; tray.querySelectorAll('#anTabs .ta-tab').forEach(x => x.classList.toggle('active', x === b)); drawGrid(); });
    document.getElementById('anSrIn').oninput = e => { q = e.target.value.trim().toLowerCase(); mode = 'all'; limit = 24; drawGrid(); };
    document.getElementById('anSrClr').onclick = () => { document.getElementById('anSrIn').value = ''; q = ''; drawGrid(); };
    document.getElementById('anSrFavBtn').onclick = () => { mode = mode === 'fav' ? 'all' : 'fav'; drawGrid(); };
    document.getElementById('anSrRecBtn').onclick = () => { mode = mode === 'rec' ? 'all' : 'rec'; drawGrid(); };

    drawGrid(); bindDone();
    return true;
  }

  /* ==================== 7. REGISTER PACK ==================== */
  HUB.registerPack('transitions-anim-pack', {
    TRANSITIONS_DB, ANIMS_DB,
    renderTool(toolId, tray, head, bindDone) {
      if (toolId === 'transition') return renderTransitionStudio(tray, head, bindDone);
      if (toolId === 'animate') return renderAnimStudio(tray, head, bindDone);
      return false;
    }
  });
})();
