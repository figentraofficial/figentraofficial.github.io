/* IntraGraphic Pack 3 — filters-fx.js
 * 135+ Pro Filters (12 Categories) + 525+ PicsArt-Style Effects (7 Categories × 75 Presets)
 * Categories: Simple, Blur, HDR, Sketch, Paper, Horror, Pop Art
 * Real-time GPU-friendly Canvas Engine, Intensity Slider, Universal Search, Favorites & Recents
 */
(() => {
  'use strict';
  const IG = window.IG;
  const HUB = window.IG_HUB;
  if (!IG || !HUB) return;

  /* ==================== 1. 135+ PRO FILTERS (EXPANDING BASE 37 TO 135+) ==================== */
  const FILTER_CATS = [
    { id: 'all', label: 'All (135+)' },
    { id: 'cinema', label: 'Cinematic' },
    { id: 'viral', label: 'Thumb Pop' },
    { id: 'hdr', label: 'HDR/Crisp' },
    { id: 'portrait', label: 'Portrait' },
    { id: 'moody', label: 'Moody/Dark' },
    { id: 'warm', label: 'Golden/Warm' },
    { id: 'cool', label: 'Cool/Arctic' },
    { id: 'vintage', label: 'Vintage/Film' },
    { id: 'bw', label: 'B&W/Noir' },
    { id: 'neon', label: 'Neon/Duo' },
    { id: 'nature', label: 'Nature/Vivid' }
  ];

  // Tag existing 37 base filters with categories
  const BASE_CAT_MAP = {
    none: 'all', teal_orange: 'cinema', moody: 'moody', warm_film: 'warm', golden: 'warm',
    hd_crisp: 'hdr', vintage90: 'vintage', kodak: 'vintage', fuji: 'nature', noir: 'bw',
    bw_soft: 'bw', matte: 'vintage', cyberpunk: 'neon', neon_night: 'neon', pastel: 'portrait',
    emerald: 'nature', autumn: 'warm', arctic: 'cool', sepia: 'vintage', sunset: 'warm',
    portrait: 'portrait', urban: 'moody', bleach: 'cinema', vhs: 'vintage', dramatic: 'hdr',
    soft_glow: 'portrait', vivid: 'nature', coffee: 'warm', desert: 'warm', midnight: 'moody',
    forest: 'nature', rose: 'portrait', c2049: 'cinema', silver: 'bw', docu: 'cinema',
    pop_art: 'viral', lomo: 'vintage'
  };

  // 100 Brand-New Curated Filters (37 base + 100 new = 137 total unique filters)
  const EXTRA_FILTERS = [
    // Cinematic (10)
    { id:'f_hollywood', cat:'cinema', name:'Hollywood', css:'contrast(124%) saturate(118%) hue-rotate(-6deg)', tint:'rgba(14,116,144,0.14)' },
    { id:'f_blockbuster', cat:'cinema', name:'Blockbuster', css:'contrast(130%) saturate(128%) brightness(97%)', tint:'rgba(234,88,12,0.12)' },
    { id:'f_anamorphic', cat:'cinema', name:'Anamorphic', css:'contrast(120%) saturate(108%) hue-rotate(6deg)', tint:'rgba(30,64,175,0.15)' },
    { id:'f_dune_gold', cat:'cinema', name:'Dune Sand', css:'sepia(36%) contrast(122%) saturate(115%) brightness(102%)', tint:'rgba(217,119,6,0.16)' },
    { id:'f_matrix_cine', cat:'cinema', name:'Green Cine', css:'contrast(126%) saturate(95%) hue-rotate(24deg)', tint:'rgba(22,163,74,0.16)' },
    { id:'f_thriller', cat:'cinema', name:'Thriller', css:'contrast(138%) saturate(70%) brightness(90%)', tint:'rgba(15,23,42,0.22)' },
    { id:'f_bollywood', cat:'cinema', name:'Desi Cinema', css:'contrast(118%) saturate(142%) brightness(105%)', tint:'rgba(245,158,11,0.10)' },
    { id:'f_imax_deep', cat:'cinema', name:'IMAX Deep', css:'contrast(134%) saturate(124%) brightness(96%)', tint:'rgba(2,132,199,0.10)' },
    { id:'f_amber_noir', cat:'cinema', name:'Amber Noir', css:'sepia(25%) contrast(136%) brightness(92%)', tint:'rgba(180,83,9,0.15)' },
    { id:'f_indie_film', cat:'cinema', name:'Indie Film', css:'contrast(104%) saturate(88%) brightness(104%) sepia(14%)', tint:'rgba(100,116,139,0.12)' },

    // Thumbnail Pop / Viral (10)
    { id:'f_yt_pop', cat:'viral', name:'YT Viral Pop', css:'contrast(128%) saturate(158%) brightness(106%)', tint:null },
    { id:'f_mr_crisp', cat:'viral', name:'Ultra Click', css:'contrast(134%) saturate(148%) brightness(108%)', tint:'rgba(250,204,21,0.06)' },
    { id:'f_gamer_rgb', cat:'viral', name:'Gamer RGB', css:'contrast(132%) saturate(175%) hue-rotate(-5deg)', tint:'rgba(124,58,237,0.12)' },
    { id:'f_vlog_bright', cat:'viral', name:'Vlog Bright', css:'brightness(112%) contrast(112%) saturate(132%)', tint:'rgba(254,240,138,0.07)' },
    { id:'f_punch_red', cat:'viral', name:'Punch Red', css:'contrast(130%) saturate(145%) hue-rotate(-10deg)', tint:'rgba(220,38,38,0.12)' },
    { id:'f_punch_green', cat:'viral', name:'Cash Green', css:'contrast(124%) saturate(152%) hue-rotate(8deg)', tint:'rgba(22,163,74,0.12)' },
    { id:'f_exposed_dark', cat:'viral', name:'Exposed Grit', css:'contrast(148%) saturate(78%) brightness(90%)', tint:'rgba(153,27,27,0.14)' },
    { id:'f_tech_clean', cat:'viral', name:'Tech Studio', css:'contrast(118%) saturate(122%) brightness(104%)', tint:'rgba(56,189,248,0.10)' },
    { id:'f_cartoon_pop', cat:'viral', name:'Hyper Color', css:'contrast(136%) saturate(195%) brightness(104%)', tint:null },
    { id:'f_shorts_glow', cat:'viral', name:'Reels Glow', css:'brightness(108%) contrast(116%) saturate(138%)', tint:'rgba(236,72,153,0.09)' },

    // HDR & Crisp (9)
    { id:'f_hdr_pro', cat:'hdr', name:'HDR Pro', css:'contrast(135%) saturate(132%) brightness(103%)', tint:null },
    { id:'f_hdr_max', cat:'hdr', name:'HDR Max', css:'contrast(152%) saturate(145%) brightness(100%)', tint:null },
    { id:'f_hdr_warm', cat:'hdr', name:'HDR Warm', css:'contrast(136%) saturate(135%) sepia(14%)', tint:'rgba(249,115,22,0.08)' },
    { id:'f_hdr_cool', cat:'hdr', name:'HDR Cool', css:'contrast(134%) saturate(120%) hue-rotate(-8deg)', tint:'rgba(14,165,233,0.10)' },
    { id:'f_hdr_dark', cat:'hdr', name:'HDR Dark', css:'contrast(150%) brightness(88%) saturate(118%)', tint:'rgba(15,23,42,0.14)' },
    { id:'f_hdr_vivid', cat:'hdr', name:'HDR Vivid', css:'contrast(140%) saturate(168%) brightness(104%)', tint:null },
    { id:'f_clarity_hd', cat:'hdr', name:'4K Clarity', css:'contrast(126%) saturate(115%) brightness(104%)', tint:null },
    { id:'f_studio_sharp', cat:'hdr', name:'Studio Crisp', css:'contrast(128%) saturate(110%) brightness(106%)', tint:null },
    { id:'f_detail_boost', cat:'hdr', name:'Detail Boost', css:'contrast(144%) saturate(108%) brightness(98%)', tint:null },

    // Portrait & Beauty (10)
    { id:'f_peach_skin', cat:'portrait', name:'Peach Glow', css:'brightness(108%) contrast(104%) saturate(116%) sepia(8%)', tint:'rgba(253,186,116,0.11)' },
    { id:'f_silk_face', cat:'portrait', name:'Silk Portrait', css:'brightness(110%) contrast(98%) saturate(108%)', tint:'rgba(255,241,242,0.12)' },
    { id:'f_korean_soft', cat:'portrait', name:'K-Soft Glow', css:'brightness(114%) contrast(92%) saturate(104%)', tint:'rgba(244,114,182,0.09)' },
    { id:'f_bridal_warm', cat:'portrait', name:'Bridal Gold', css:'brightness(106%) contrast(110%) saturate(124%) sepia(12%)', tint:'rgba(251,191,36,0.11)' },
    { id:'f_fashion_mag', cat:'portrait', name:'Fashion Mag', css:'contrast(120%) saturate(102%) brightness(105%)', tint:'rgba(226,232,240,0.08)' },
    { id:'f_cream_tone', cat:'portrait', name:'Cream Tone', css:'brightness(109%) contrast(96%) sepia(15%) saturate(105%)', tint:'rgba(254,243,199,0.12)' },
    { id:'f_honey_skin', cat:'portrait', name:'Honey Skin', css:'brightness(104%) contrast(110%) sepia(18%) saturate(126%)', tint:'rgba(245,158,11,0.10)' },
    { id:'f_rose_blush', cat:'portrait', name:'Rose Blush', css:'brightness(107%) contrast(102%) saturate(118%)', tint:'rgba(251,113,133,0.12)' },
    { id:'f_ivory_clean', cat:'portrait', name:'Ivory Clean', css:'brightness(112%) contrast(104%) saturate(92%)', tint:'rgba(248,250,252,0.10)' },
    { id:'f_sun_kissed', cat:'portrait', name:'Sun Kissed', css:'brightness(106%) contrast(112%) saturate(132%) sepia(14%)', tint:'rgba(251,146,60,0.12)' },

    // Moody & Dark (10)
    { id:'f_dark_matte', cat:'moody', name:'Dark Matte', css:'brightness(84%) contrast(114%) saturate(78%)', tint:'rgba(15,23,42,0.22)' },
    { id:'f_charcoal', cat:'moody', name:'Charcoal', css:'brightness(86%) contrast(132%) saturate(52%)', tint:'rgba(30,41,59,0.20)' },
    { id:'f_obsidian', cat:'moody', name:'Obsidian', css:'brightness(80%) contrast(145%) saturate(70%)', tint:'rgba(2,6,23,0.25)' },
    { id:'f_rainy_day', cat:'moody', name:'Rainy Mood', css:'brightness(92%) contrast(118%) saturate(72%) hue-rotate(-8deg)', tint:'rgba(51,65,85,0.20)' },
    { id:'f_dark_emerald', cat:'moody', name:'Dark Pine', css:'brightness(86%) contrast(124%) saturate(85%)', tint:'rgba(6,78,59,0.24)' },
    { id:'f_blood_moon', cat:'moody', name:'Blood Moon', css:'brightness(84%) contrast(138%) saturate(115%)', tint:'rgba(127,29,29,0.24)' },
    { id:'f_shadow_blue', cat:'moody', name:'Shadow Blue', css:'brightness(85%) contrast(128%) saturate(90%)', tint:'rgba(30,58,138,0.24)' },
    { id:'f_goth_violet', cat:'moody', name:'Dark Violet', css:'brightness(86%) contrast(130%) saturate(95%)', tint:'rgba(88,28,135,0.24)' },
    { id:'f_street_night', cat:'moody', name:'Street Night', css:'brightness(88%) contrast(140%) saturate(110%)', tint:'rgba(15,23,42,0.18)' },
    { id:'f_ash_tone', cat:'moody', name:'Ash Tone', css:'brightness(94%) contrast(118%) saturate(45%)', tint:'rgba(71,85,105,0.18)' },

    // Golden & Warm (9)
    { id:'f_sunrise', cat:'warm', name:'Sunrise', css:'brightness(108%) contrast(108%) saturate(138%) sepia(18%)', tint:'rgba(251,146,60,0.15)' },
    { id:'f_amber_glow', cat:'warm', name:'Amber Glow', css:'sepia(32%) contrast(114%) saturate(142%)', tint:'rgba(245,158,11,0.16)' },
    { id:'f_saffron', cat:'warm', name:'Saffron Joy', css:'contrast(116%) saturate(152%) sepia(16%)', tint:'rgba(234,88,12,0.15)' },
    { id:'f_summer_heat', cat:'warm', name:'Summer Heat', css:'brightness(107%) contrast(114%) saturate(146%) hue-rotate(-6deg)', tint:'rgba(250,204,21,0.12)' },
    { id:'f_honey_gold', cat:'warm', name:'Honey Gold', css:'sepia(28%) brightness(106%) contrast(112%) saturate(130%)', tint:'rgba(217,119,6,0.14)' },
    { id:'f_terracotta', cat:'warm', name:'Terracotta', css:'sepia(35%) contrast(116%) saturate(115%)', tint:'rgba(194,65,12,0.16)' },
    { id:'f_diwali_warm', cat:'warm', name:'Festive Glow', css:'brightness(106%) contrast(118%) saturate(148%) sepia(15%)', tint:'rgba(253,224,71,0.14)' },
    { id:'f_mango_pop', cat:'warm', name:'Mango Pop', css:'brightness(105%) contrast(112%) saturate(155%) hue-rotate(-10deg)', tint:'rgba(249,115,22,0.11)' },
    { id:'f_cinnamon', cat:'warm', name:'Cinnamon', css:'sepia(45%) brightness(96%) contrast(120%) saturate(108%)', tint:'rgba(146,64,14,0.16)' },

    // Cool & Arctic (9)
    { id:'f_ice_blue', cat:'cool', name:'Ice Blue', css:'brightness(108%) contrast(112%) saturate(92%) hue-rotate(-14deg)', tint:'rgba(56,189,248,0.18)' },
    { id:'f_winter_frost', cat:'cool', name:'Winter Frost', css:'brightness(112%) contrast(104%) saturate(76%)', tint:'rgba(186,230,253,0.20)' },
    { id:'f_ocean_breeze', cat:'cool', name:'Ocean Breeze', css:'contrast(112%) saturate(126%) hue-rotate(10deg)', tint:'rgba(6,182,212,0.16)' },
    { id:'f_nordic', cat:'cool', name:'Nordic Crisp', css:'brightness(104%) contrast(118%) saturate(82%)', tint:'rgba(14,116,144,0.15)' },
    { id:'f_glacier', cat:'cool', name:'Glacier', css:'brightness(106%) contrast(120%) saturate(88%) hue-rotate(-10deg)', tint:'rgba(125,211,252,0.18)' },
    { id:'f_deep_sea', cat:'cool', name:'Deep Sea', css:'brightness(92%) contrast(126%) saturate(112%)', tint:'rgba(29,78,216,0.20)' },
    { id:'f_mint_cool', cat:'cool', name:'Mint Cool', css:'brightness(106%) contrast(106%) saturate(114%) hue-rotate(16deg)', tint:'rgba(45,212,191,0.15)' },
    { id:'f_moonlight', cat:'cool', name:'Moonlight', css:'brightness(94%) contrast(122%) saturate(68%)', tint:'rgba(96,165,250,0.20)' },
    { id:'f_cobalt', cat:'cool', name:'Cobalt Steel', css:'contrast(128%) saturate(95%) hue-rotate(-16deg)', tint:'rgba(37,99,235,0.16)' },

    // Vintage & Film (9)
    { id:'f_polaroid', cat:'vintage', name:'Polaroid 80s', css:'sepia(24%) contrast(104%) brightness(106%) saturate(95%)', tint:'rgba(253,230,138,0.14)' },
    { id:'f_portra400', cat:'vintage', name:'Portra 400', css:'sepia(14%) contrast(106%) brightness(106%) saturate(112%)', tint:'rgba(254,215,170,0.10)' },
    { id:'f_agfa_retro', cat:'vintage', name:'Agfa Retro', css:'sepia(32%) contrast(114%) saturate(92%) hue-rotate(-6deg)', tint:'rgba(217,119,6,0.12)' },
    { id:'f_fade_70s', cat:'vintage', name:'70s Fade', css:'sepia(38%) contrast(88%) brightness(108%) saturate(88%)', tint:'rgba(234,179,8,0.14)' },
    { id:'f_old_album', cat:'vintage', name:'Old Album', css:'sepia(55%) contrast(94%) brightness(102%) saturate(75%)', tint:'rgba(180,83,9,0.14)' },
    { id:'f_dusty_rose', cat:'vintage', name:'Dusty Film', css:'sepia(22%) contrast(92%) brightness(105%) saturate(86%)', tint:'rgba(244,114,182,0.13)' },
    { id:'f_super8', cat:'vintage', name:'Super 8mm', css:'sepia(30%) contrast(122%) saturate(115%) hue-rotate(-8deg)', tint:'rgba(245,158,11,0.12)' },
    { id:'f_cinestill', cat:'vintage', name:'CineStill', css:'contrast(118%) saturate(122%) hue-rotate(8deg)', tint:'rgba(14,165,233,0.13)' },
    { id:'f_antique', cat:'vintage', name:'Antique Gold', css:'sepia(68%) contrast(112%) brightness(96%)', tint:'rgba(120,53,15,0.16)' },

    // B&W & Noir (8)
    { id:'f_bw_classic', cat:'bw', name:'Classic B&W', css:'grayscale(100%) contrast(120%) brightness(102%)', tint:null },
    { id:'f_bw_high', cat:'bw', name:'High Punch B&W', css:'grayscale(100%) contrast(165%) brightness(98%)', tint:null },
    { id:'f_bw_matte', cat:'bw', name:'Matte B&W', css:'grayscale(100%) contrast(92%) brightness(108%)', tint:'rgba(148,163,184,0.14)' },
    { id:'f_bw_ink', cat:'bw', name:'Ink Drama', css:'grayscale(100%) contrast(185%) brightness(90%)', tint:null },
    { id:'f_bw_warm', cat:'bw', name:'Warm Mono', css:'grayscale(100%) sepia(24%) contrast(122%)', tint:'rgba(217,119,6,0.08)' },
    { id:'f_bw_cool', cat:'bw', name:'Cool Mono', css:'grayscale(100%) contrast(126%) brightness(100%)', tint:'rgba(56,189,248,0.12)' },
    { id:'f_bw_leica', cat:'bw', name:'Street Mono', css:'grayscale(100%) contrast(142%) brightness(96%)', tint:null },
    { id:'f_bw_ghost', cat:'bw', name:'High Key B&W', css:'grayscale(100%) brightness(122%) contrast(112%)', tint:null },

    // Neon & Duotone (8)
    { id:'f_neon_pink', cat:'neon', name:'Neon Pink', css:'contrast(128%) saturate(165%) hue-rotate(-18deg)', tint:'rgba(236,72,153,0.22)' },
    { id:'f_neon_cyan', cat:'neon', name:'Neon Cyan', css:'contrast(126%) saturate(155%) hue-rotate(12deg)', tint:'rgba(6,182,212,0.22)' },
    { id:'f_vaporwave', cat:'neon', name:'Vaporwave', css:'contrast(118%) saturate(158%) hue-rotate(28deg)', tint:'rgba(168,85,247,0.22)' },
    { id:'f_synth_gold', cat:'neon', name:'Synth Gold', css:'contrast(130%) saturate(160%) hue-rotate(-20deg)', tint:'rgba(234,179,8,0.18)' },
    { id:'f_duo_redblue', cat:'neon', name:'Red & Blue', css:'contrast(136%) saturate(150%) hue-rotate(-28deg)', tint:'rgba(225,29,72,0.18)' },
    { id:'f_duo_lime', cat:'neon', name:'Acid Lime', css:'contrast(132%) saturate(175%) hue-rotate(36deg)', tint:'rgba(132,204,22,0.18)' },
    { id:'f_ultraviolet', cat:'neon', name:'Ultra Violet', css:'contrast(128%) saturate(148%) hue-rotate(48deg)', tint:'rgba(124,58,237,0.24)' },
    { id:'f_infrared', cat:'neon', name:'Infrared', css:'contrast(138%) saturate(180%) hue-rotate(140deg)', tint:'rgba(239,68,68,0.16)' },

    // Nature & Vivid (8)
    { id:'f_lush_green', cat:'nature', name:'Lush Green', css:'contrast(114%) saturate(148%) hue-rotate(8deg)', tint:'rgba(34,197,94,0.12)' },
    { id:'f_tropical', cat:'nature', name:'Tropical', css:'brightness(106%) contrast(116%) saturate(154%)', tint:'rgba(20,184,166,0.12)' },
    { id:'f_sky_boost', cat:'nature', name:'Sky Boost', css:'contrast(118%) saturate(142%) brightness(104%)', tint:'rgba(59,130,246,0.12)' },
    { id:'f_spring_bloom', cat:'nature', name:'Spring Bloom', css:'brightness(108%) contrast(108%) saturate(140%)', tint:'rgba(244,114,182,0.09)' },
    { id:'f_mountain', cat:'nature', name:'Himalaya Air', css:'brightness(104%) contrast(122%) saturate(118%)', tint:'rgba(56,189,248,0.11)' },
    { id:'f_monsoon', cat:'nature', name:'Monsoon Leaf', css:'brightness(95%) contrast(124%) saturate(130%)', tint:'rgba(21,128,61,0.16)' },
    { id:'f_meadow', cat:'nature', name:'Meadow Sun', css:'brightness(108%) contrast(110%) saturate(138%) sepia(10%)', tint:'rgba(163,230,53,0.11)' },
    { id:'f_coral_reef', cat:'nature', name:'Coral Reef', css:'contrast(118%) saturate(156%) hue-rotate(-8deg)', tint:'rgba(251,113,133,0.12)' }
  ];

  // Register all extra filters into IG.FILTERS so core renderer & export support them natively!
  IG.FILTERS.forEach(f => { if (!f.cat) f.cat = BASE_CAT_MAP[f.id] || 'cinema'; });
  const existingFilterIds = new Set(IG.FILTERS.map(f => f.id));
  EXTRA_FILTERS.forEach(f => {
    if (!existingFilterIds.has(f.id)) {
      IG.FILTERS.push(f);
      existingFilterIds.add(f.id);
    }
  });

  /* ==================== 2. 525+ PICSART-STYLE EFFECTS (7 CATEGORIES × 75 PRESETS EACH) ==================== */
  const EFFECT_CATS = [
    { id: 'simple', label: 'Simple (75)' },
    { id: 'blur', label: 'Blur (75)' },
    { id: 'hdr', label: 'HDR (75)' },
    { id: 'sketch', label: 'Sketch (75)' },
    { id: 'paper', label: 'Paper (75)' },
    { id: 'horror', label: 'Horror (75)' },
    { id: 'popart', label: 'Pop Art (75)' }
  ];

  const ALL_EFFECTS = [];

  function buildAllEffects() {
    if (ALL_EFFECTS.length) return;
    const pushFx = (cat, id, name, prevBg, cfg) => {
      ALL_EFFECTS.push({ cat, id, name, prevBg, ...cfg });
    };

    // --- 1. SIMPLE (75 Presets: Clean Pops, Matte, Pastel, Duo Tints, Studio Tones) ---
    const simpleTones = [
      ['Crisp','none','#38BDF8',0], ['Warm','sepia(18%) saturate(122%)','#F59E0B',0.12],
      ['Cool','hue-rotate(-10deg) saturate(110%)','#0EA5E9',0.14], ['Matte','contrast(88%) brightness(107%)','#94A3B8',0.14],
      ['Vivid','saturate(155%) contrast(114%)','#F97316',0.06], ['Soft','brightness(109%) contrast(94%)','#FCE7F3',0.14],
      ['Rose','saturate(122%) brightness(104%)','#FB7185',0.16], ['Mint','hue-rotate(12deg) saturate(120%)','#2DD4BF',0.15],
      ['Peach','sepia(12%) brightness(107%) saturate(118%)','#FDBA74',0.16], ['Lavender','saturate(116%) brightness(104%)','#C084FC',0.16],
      ['Gold','sepia(24%) saturate(135%) contrast(110%)','#FACC15',0.15], ['Cream','sepia(18%) brightness(109%) contrast(95%)','#FEF3C7',0.16],
      ['Amber','sepia(30%) contrast(116%) saturate(130%)','#D97706',0.15], ['Cobalt','contrast(118%) saturate(114%)','#2563EB',0.16],
      ['Emerald','contrast(114%) saturate(126%)','#10B981',0.15]
    ];
    const simpleMods = [
      ['Light', 1.06, 1.04, 0, 'overlay'],
      ['Balanced', 1.02, 1.12, 0.12, 'soft-light'],
      ['Deep', 0.94, 1.24, 0.25, 'overlay'],
      ['Fade', 1.08, 0.90, 0.15, 'screen'],
      ['Glow', 1.06, 1.10, 0.08, 'screen']
    ];
    let idx = 1;
    simpleTones.forEach(([tn, baseCss, hex, tAlpha]) => {
      simpleMods.forEach(([mn, b, c, vig, blend]) => {
        pushFx('simple', `fx_smp_${idx++}`, `${tn} ${mn}`, `linear-gradient(135deg,${hex},#1E293B)`, {
          engine: 'simple',
          css: `${baseCss === 'none' ? '' : baseCss + ' '}brightness(${Math.round(b*100)}%) contrast(${Math.round(c*100)}%)`,
          tint: hex, tintAlpha: tAlpha, blend, vignette: vig, glow: mn === 'Glow' ? 0.3 : 0
        });
      });
    });

    // --- 2. BLUR (75 Presets: Gaussian, Motion, Radial/Zoom, Focus, Tilt-Shift, Dreamy, Pixelate, Frosted) ---
    const blurModes = [
      ['Soft Blur', 'gaussian', [2, 4, 7, 11, 16, 22, 30, 38, 48], '#38BDF8'],
      ['Motion H', 'motionH', [6, 12, 18, 26, 36, 48, 62, 78, 95], '#F97316'],
      ['Motion V', 'motionV', [6, 12, 18, 26, 36, 48, 62, 78, 95], '#FB7185'],
      ['Motion Diag', 'motionD', [6, 14, 24, 36, 48, 62, 76, 90, 100], '#A855F7'],
      ['Zoom Blur', 'zoom', [4, 8, 13, 19, 26, 34, 44, 56, 70], '#FACC15'],
      ['Focus Lens', 'focus', [4, 8, 12, 16, 22, 28, 36, 46, 58], '#14B8A6'],
      ['Tilt Shift', 'tilt', [4, 8, 13, 18, 24, 32, 42, 52, 65], '#22C55E'],
      ['Dream Glow', 'dream', [4, 8, 12, 17, 23, 30], '#F472B6'],
      ['Pixel Mosaic', 'mosaic', [10, 20, 32, 45, 60, 75], '#6366F1']
    ];
    idx = 1;
    blurModes.forEach(([label, bType, levels, col]) => {
      levels.forEach((lvl, li) => {
        pushFx('blur', `fx_blr_${idx++}`, `${label} ${li + 1}`, `radial-gradient(circle,${col},#0F172A)`, {
          engine: 'blur', blurMode: bType, amount: lvl
        });
      });
    });

    // --- 3. HDR (75 Presets: Crisp, Dramatic, Portrait, Sun, Dark, Neon, Street, Vintage, Thumbnail) ---
    const hdrStyles = [
      ['Crisp HDR', '#38BDF8', 0, 1.18, null],
      ['Dramatic HDR', '#EF4444', -6, 1.32, '#0F172A'],
      ['Thumbnail HDR', '#FACC15', 6, 1.55, '#F59E0B'],
      ['Portrait HDR', '#FB7185', 4, 1.15, '#FED7AA'],
      ['Street HDR', '#94A3B8', -4, 0.85, '#1E293B'],
      ['Golden HDR', '#F59E0B', 4, 1.38, '#F97316'],
      ['Arctic HDR', '#0EA5E9', 2, 1.10, '#38BDF8'],
      ['Emerald HDR', '#10B981', 0, 1.32, '#059669'],
      ['Neon HDR', '#A855F7', 0, 1.60, '#7C3AED'],
      ['Dark Cinema HDR', '#334155', -10, 1.05, '#020617'],
      ['Vintage HDR', '#D97706', 2, 0.92, '#B45309'],
      ['B&W HDR', '#E2E8F0', 0, 0.0, null],
      ['Sunset HDR', '#F43F5E', 3, 1.45, '#E11D48'],
      ['Forest HDR', '#22C55E', -2, 1.25, '#14532D'],
      ['Royal HDR', '#EAB308', 0, 1.28, '#4C0519']
    ];
    const hdrLevels = [
      ['Soft', 0.25, 1.15, 0.08],
      ['Balanced', 0.42, 1.26, 0.14],
      ['Strong', 0.58, 1.38, 0.20],
      ['Ultra', 0.72, 1.50, 0.26],
      ['Extreme', 0.86, 1.62, 0.34]
    ];
    idx = 1;
    hdrStyles.forEach(([sn, col, briOff, sat, tint]) => {
      hdrLevels.forEach(([ln, punch, con, vig]) => {
        pushFx('hdr', `fx_hdr_${idx++}`, `${sn} ${ln}`, `linear-gradient(135deg,${col},#0F172A)`, {
          engine: 'hdr', punch, contrast: con, brightness: 100 + briOff, saturate: Math.round(sat * 100), tint, vignette: vig
        });
      });
    });

    // --- 4. SKETCH (75 Presets: Pencil, Charcoal, Ink, Chalk, Blueprint, Color Pencil, Manga, Sepia, Neon Ink) ---
    const sketchModes = [
      ['Pencil Light', 'pencil', '#E2E8F0', null, false, 0],
      ['Pencil Dark', 'charcoal', '#94A3B8', null, false, 0],
      ['Ink Outline', 'ink', '#CBD5E1', null, false, 0],
      ['Color Pencil', 'colorPencil', '#F97316', null, false, 0.48],
      ['Pastel Sketch', 'colorPencil', '#F472B6', null, false, 0.65],
      ['White Chalk', 'chalk', '#0F172A', '#FFFFFF', true, 0],
      ['Blueprint', 'tintSketch', '#1D4ED8', '#38BDF8', true, 0],
      ['Sepia Sketch', 'tintSketch', '#92400E', '#FDE68A', false, 0],
      ['Manga Ink', 'manga', '#FFFFFF', '#000000', false, 0],
      ['Comic Dots', 'halftoneSketch', '#FACC15', '#0F172A', false, 0.35],
      ['Red Ink', 'tintSketch', '#DC2626', '#FEE2E2', false, 0],
      ['Cyan Neon Line', 'neonEdge', '#06B6D4', '#22D3EE', true, 0],
      ['Pink Neon Line', 'neonEdge', '#EC4899', '#F472B6', true, 0],
      ['Gold Etching', 'neonEdge', '#F59E0B', '#FEF08A', true, 0],
      ['Graphite Art', 'graphite', '#64748B', null, false, 0.2]
    ];
    const sketchWeights = [
      ['Fine', 2, 115], ['Medium', 4, 130], ['Bold', 7, 150], ['Heavy', 10, 175], ['Artistic', 14, 195]
    ];
    idx = 1;
    sketchModes.forEach(([smName, sType, pCol, tint, inv, colorMix]) => {
      sketchWeights.forEach(([wName, blurR, con]) => {
        pushFx('sketch', `fx_skt_${idx++}`, `${smName} ${wName}`, `linear-gradient(135deg,${pCol},${inv ? '#020617' : '#334155'})`, {
          engine: 'sketch', sketchType: sType, blurR, contrast: con, tint, invert: inv, colorMix
        });
      });
    });

    // --- 5. PAPER (75 Presets: Crumpled, Parchment, Kraft, Newsprint, Watercolor, Canvas, Torn Edge, Old Book) ---
    const paperKinds = [
      ['Crumpled White', 'crumpled', '#F8FAFC', 0.35, 0],
      ['Crumpled Vintage', 'crumpled', '#FDE68A', 0.45, 28],
      ['Parchment', 'parchment', '#FEF3C7', 0.48, 38],
      ['Kraft Brown', 'kraft', '#D97706', 0.44, 34],
      ['Newsprint', 'newsprint', '#E2E8F0', 0.42, 15],
      ['Old Newspaper', 'newsprint', '#D6D3D1', 0.52, 42],
      ['Watercolor', 'watercolor', '#FFFBEB', 0.38, 8],
      ['Canvas Weave', 'canvas', '#F1F5F9', 0.40, 10],
      ['Linen Fine', 'canvas', '#E7E5E4', 0.36, 16],
      ['Torn Edge Light', 'tornEdge', '#FFFFFF', 0.85, 6],
      ['Torn Edge Dark', 'tornEdgeDark', '#0F172A', 0.88, 12],
      ['Grid Notebook', 'gridPaper', '#F8FAFC', 0.36, 0],
      ['Cardboard', 'kraft', '#B45309', 0.48, 30],
      ['Vintage Stamp', 'parchment', '#FDBA74', 0.44, 48],
      ['Charcoal Paper', 'crumpled', '#334155', 0.52, 18]
    ];
    const paperStrengths = [
      ['Subtle', 0.55, 'multiply'],
      ['Natural', 0.78, 'multiply'],
      ['Textured', 0.95, 'multiply'],
      ['Soft Overlay', 0.75, 'overlay'],
      ['Deep Aged', 1.0, 'hard-light']
    ];
    idx = 1;
    paperKinds.forEach(([pn, pType, col, baseA, sepia]) => {
      paperStrengths.forEach(([sn, mult, blend]) => {
        pushFx('paper', `fx_pap_${idx++}`, `${pn} ${sn}`, `linear-gradient(135deg,${col},#475569)`, {
          engine: 'paper', paperType: pType, tint: col, alpha: Math.min(0.95, baseA * mult), sepia, blend
        });
      });
    });

    // --- 6. HORROR (75 Presets: Haunted Fog, Blood Thriller, Demon Shadow, VHS Creep, Ghost Cyan, Cracks, Nightmare) ---
    const horrorThemes = [
      ['Haunted Fog', 'fog', '#64748B', '#020617', 50, 145],
      ['Blood Thriller', 'blood', '#DC2626', '#450A0A', 85, 155],
      ['Crimson Vignette', 'crimson', '#EF4444', '#7F1D1D', 75, 148],
      ['Ghostly Cyan', 'ghost', '#06B6D4', '#083344', 45, 142],
      ['VHS Creep', 'vhs', '#F43F5E', '#0F172A', 65, 140],
      ['Toxic Night', 'toxic', '#22C55E', '#052E16', 70, 150],
      ['Cursed Noir', 'cursed', '#94A3B8', '#000000', 10, 175],
      ['Shadow Demon', 'demon', '#991B1B', '#000000', 95, 165],
      ['Cracked Mirror', 'cracks', '#E2E8F0', '#0F172A', 35, 152],
      ['Blood Cracks', 'bloodCracks', '#DC2626', '#1C1917', 85, 158],
      ['Midnight Mist', 'fog', '#3B82F6', '#020617', 40, 138],
      ['Eerie Purple', 'ghost', '#A855F7', '#1E1B4B', 65, 146],
      ['Static Horror', 'static', '#CBD5E1', '#020617', 25, 162],
      ['Asylum Cold', 'fog', '#14B8A6', '#042F2E', 35, 150],
      ['Hellfire Dark', 'blood', '#F97316', '#431407', 110, 160]
    ];
    const horrorTiers = [
      ['Eerie', 0.45, 0.50], ['Dark', 0.65, 0.65], ['Scary', 0.80, 0.78], ['Extreme', 0.92, 0.88], ['Nightmare', 1.0, 0.95]
    ];
    idx = 1;
    horrorThemes.forEach(([hn, hType, glowCol, darkCol, sat, con]) => {
      horrorTiers.forEach(([tn, power, vig]) => {
        pushFx('horror', `fx_hor_${idx++}`, `${hn} ${tn}`, `radial-gradient(circle,${glowCol},${darkCol})`, {
          engine: 'horror', horrorType: hType, glowCol, darkCol, sat, contrast: con, power, vignette: vig
        });
      });
    });

    // --- 7. POP ART (75 Presets: Duotone, Posterize, Warhol, Comic Halftone, Thermal, Glitch RGB, Risograph) ---
    const popPalettes = [
      ['Comic Gold', ['#0F172A', '#DC2626', '#F97316', '#FEF08A']],
      ['Cyber Pop', ['#090D1F', '#7C3AED', '#EC4899', '#22D3EE']],
      ['Warhol Pink', ['#1E1B4B', '#DB2777', '#F472B6', '#FEF08A']],
      ['Retro Cyan', ['#042F2E', '#0284C7', '#38BDF8', '#FEF9C3']],
      ['Thermal Heat', ['#1E1B4B', '#9333EA', '#EF4444', '#FACC15']],
      ['Matrix Acid', ['#020617', '#15803D', '#4ADE80', '#FEF9C3']],
      ['Sunset Pop', ['#311042', '#E11D48', '#FB923C', '#FEF08A']],
      ['Red Poster', ['#0F172A', '#991B1B', '#EF4444', '#FFFFFF']],
      ['Blue Comic', ['#020617', '#1D4ED8', '#60A5FA', '#FFFFFF']],
      ['Royal Gold', ['#1C1917', '#92400E', '#F59E0B', '#FEF9C3']],
      ['Neon Mint', ['#0F172A', '#0D9488', '#2DD4BF', '#F8FAFC']],
      ['Bubblegum', ['#3B0764', '#EC4899', '#38BDF8', '#FFFFFF']],
      ['Orange Indie', ['#1E293B', '#C2410C', '#FB923C', '#FFFBEB']],
      ['Noir Red Pop', ['#000000', '#334155', '#EF4444', '#FFFFFF']],
      ['Electric Lime', ['#0F172A', '#4F46E5', '#84CC16', '#FEF08A']]
    ];
    const popStyles = [
      ['Posterize', 'posterize', false, false],
      ['Halftone', 'posterize', true, false],
      ['RGB Glitch', 'glitchPop', false, true],
      ['Duotone', 'duotone', false, false],
      ['Comic Print', 'duotone', true, false]
    ];
    idx = 1;
    popPalettes.forEach(([pn, cols]) => {
      popStyles.forEach(([sn, pMode, dots, glitch]) => {
        pushFx('popart', `fx_pop_${idx++}`, `${pn} ${sn}`, `linear-gradient(135deg,${cols[1]},${cols[2]},${cols[3]})`, {
          engine: 'popart', popMode: pMode, palette: cols, dots, glitch
        });
      });
    });
  }
  buildAllEffects();

  /* ==================== 3. CACHED PROCEDURAL TEXTURE GENERATORS (SUPER FAST ON MOBILE) ==================== */
  const texCache = new Map();
  function getProceduralTexture(key, W, H, drawFn) {
    const k = `${key}_${W}x${H}`;
    if (texCache.has(k)) return texCache.get(k);
    const c = document.createElement('canvas');
    c.width = W; c.height = H;
    drawFn(c.getContext('2d'), W, H);
    if (texCache.size > 24) texCache.clear();
    texCache.set(k, c);
    return c;
  }

  function hexToRgb(hex) {
    const h = (hex || '#FFFFFF').replace('#', '');
    return [parseInt(h.slice(0, 2), 16) || 0, parseInt(h.slice(2, 4), 16) || 0, parseInt(h.slice(4, 6), 16) || 0];
  }

  function getPaperTile(type) {
    return getProceduralTexture('paper_' + type, 256, 256, (g, w, h) => {
      g.fillStyle = '#EAE6DF';
      g.fillRect(0, 0, w, h);
      if (type === 'crumpled') {
        for (let i = 0; i < 48; i++) {
          const x1 = (i * 53) % w, y1 = (i * 97) % h;
          const x2 = x1 + ((i % 2 ? 1 : -1) * (35 + (i * 17) % 70));
          const y2 = y1 + (((i + 1) % 2 ? 1 : -1) * (35 + (i * 23) % 70));
          g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.lineTo(x1 + 30, y2 - 20); g.closePath();
          g.fillStyle = i % 2 ? 'rgba(255,255,255,0.28)' : 'rgba(15,23,42,0.16)';
          g.fill();
          g.strokeStyle = 'rgba(15,23,42,0.12)'; g.lineWidth = 1; g.stroke();
        }
      } else if (type === 'canvas') {
        g.strokeStyle = 'rgba(15,23,42,0.14)'; g.lineWidth = 1;
        for (let i = 0; i < w; i += 4) {
          g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke();
          g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke();
        }
      } else if (type === 'gridPaper') {
        g.fillStyle = '#F8FAFC'; g.fillRect(0, 0, w, h);
        g.strokeStyle = 'rgba(59,130,246,0.22)'; g.lineWidth = 1;
        for (let i = 0; i < w; i += 16) {
          g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke();
          g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke();
        }
      } else if (type === 'newsprint') {
        for (let y = 0; y < h; y += 4) {
          for (let x = 0; x < w; x += 4) {
            const v = (x * 13 + y * 29) % 100;
            g.fillStyle = v > 55 ? 'rgba(15,23,42,0.16)' : 'rgba(255,255,255,0.16)';
            g.fillRect(x, y, 2, 2);
          }
        }
      } else {
        // parchment / kraft / watercolor fibers & stains
        for (let i = 0; i < 60; i++) {
          const cx = (i * 73) % w, cy = (i * 41) % h, rad = 14 + (i * 19) % 42;
          const rg = g.createRadialGradient(cx, cy, 2, cx, cy, rad);
          rg.addColorStop(0, i % 2 ? 'rgba(120,53,15,0.12)' : 'rgba(255,255,255,0.20)');
          rg.addColorStop(1, 'rgba(0,0,0,0)');
          g.fillStyle = rg; g.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);
        }
        g.strokeStyle = 'rgba(120,53,15,0.08)';
        for (let i = 0; i < 90; i++) {
          const x = (i * 37) % w, y = (i * 61) % h;
          g.beginPath(); g.moveTo(x, y); g.lineTo(x + 12, y + ((i % 3) - 1) * 5); g.stroke();
        }
      }
    });
  }

  function getHalftoneTile(dotColor = '#000000') {
    return getProceduralTexture('ht_' + dotColor, 12, 12, (g) => {
      g.fillStyle = dotColor;
      g.globalAlpha = 0.28;
      g.beginPath(); g.arc(3, 3, 2, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(9, 9, 2, 0, Math.PI * 2); g.fill();
    });
  }

  /* ==================== 4. REAL-TIME PICSART-STYLE EFFECTS RENDER ENGINE ==================== */
  function applyProEffectToCanvas(g, W, H, fxId, intensityPct = 100, isExport = false) {
    if (!fxId || fxId === 'none' || intensityPct <= 0) return;
    const def = ALL_EFFECTS.find(e => e.id === fxId);
    if (!def) return;

    const alpha = Math.max(0, Math.min(1, intensityPct / 100));
    const srcC = document.createElement('canvas');
    srcC.width = W; srcC.height = H;
    srcC.getContext('2d').drawImage(g.canvas, 0, 0);

    const outC = document.createElement('canvas');
    outC.width = W; outC.height = H;
    const og = outC.getContext('2d');

    // A. SIMPLE ENGINE
    if (def.engine === 'simple') {
      og.filter = def.css || 'none';
      og.drawImage(srcC, 0, 0);
      og.filter = 'none';
      if (def.glow > 0) {
        og.save(); og.globalAlpha = def.glow; og.globalCompositeOperation = 'screen';
        og.filter = 'blur(8px)'; og.drawImage(srcC, 0, 0); og.restore();
      }
      if (def.tint && def.tintAlpha > 0) {
        og.save(); og.globalAlpha = def.tintAlpha; og.globalCompositeOperation = def.blend || 'overlay';
        og.fillStyle = def.tint; og.fillRect(0, 0, W, H); og.restore();
      }
      if (def.vignette > 0) drawVignette(og, W, H, def.vignette, '#000000');
    }

    // B. BLUR ENGINE
    else if (def.engine === 'blur') {
      const amt = def.amount;
      if (def.blurMode === 'gaussian') {
        og.filter = `blur(${(amt * (W / 800)).toFixed(1)}px)`;
        og.drawImage(srcC, 0, 0);
      } else if (def.blurMode === 'motionH' || def.blurMode === 'motionV' || def.blurMode === 'motionD') {
        const steps = 8;
        const dist = (amt / 100) * W * 0.06;
        og.drawImage(srcC, 0, 0);
        og.globalAlpha = 1 / steps;
        for (let i = -steps / 2; i <= steps / 2; i++) {
          const dx = def.blurMode === 'motionV' ? 0 : (i / steps) * dist;
          const dy = def.blurMode === 'motionH' ? 0 : (i / steps) * dist;
          og.drawImage(srcC, dx, dy);
        }
      } else if (def.blurMode === 'zoom') {
        const steps = 7;
        const maxScale = 1 + (amt / 100) * 0.22;
        og.drawImage(srcC, 0, 0);
        og.globalAlpha = 0.24;
        for (let i = 1; i <= steps; i++) {
          const sc = 1 + ((maxScale - 1) * i) / steps;
          const dw = W * sc, dh = H * sc;
          og.drawImage(srcC, (W - dw) / 2, (H - dh) / 2, dw, dh);
        }
      } else if (def.blurMode === 'focus') {
        og.filter = `blur(${(amt * 0.35 * (W / 800)).toFixed(1)}px)`;
        og.drawImage(srcC, 0, 0);
        og.filter = 'none';
        og.save();
        og.beginPath(); og.ellipse(W / 2, H / 2, W * 0.33, H * 0.33, 0, 0, Math.PI * 2); og.clip();
        og.drawImage(srcC, 0, 0);
        og.restore();
      } else if (def.blurMode === 'tilt') {
        og.filter = `blur(${(amt * 0.32 * (W / 800)).toFixed(1)}px)`;
        og.drawImage(srcC, 0, 0);
        og.filter = 'none';
        og.save();
        og.beginPath(); og.rect(0, H * 0.30, W, H * 0.40); og.clip();
        og.drawImage(srcC, 0, 0);
        og.restore();
      } else if (def.blurMode === 'dream') {
        og.drawImage(srcC, 0, 0);
        og.save();
        og.globalAlpha = 0.52;
        og.globalCompositeOperation = 'screen';
        og.filter = `blur(${(amt * 0.5 * (W / 800)).toFixed(1)}px) brightness(115%)`;
        og.drawImage(srcC, 0, 0);
        og.restore();
      } else if (def.blurMode === 'mosaic') {
        const f = Math.max(0.025, 1 - (amt / 100) * 0.94);
        const tw = Math.max(12, Math.round(W * f)), th = Math.max(12, Math.round(H * f));
        const tiny = document.createElement('canvas');
        tiny.width = tw; tiny.height = th;
        tiny.getContext('2d').drawImage(srcC, 0, 0, tw, th);
        og.imageSmoothingEnabled = false;
        og.drawImage(tiny, 0, 0, W, H);
        og.imageSmoothingEnabled = true;
      }
    }

    // C. HDR ENGINE
    else if (def.engine === 'hdr') {
      og.filter = `contrast(${Math.round(def.contrast * 100)}%) brightness(${def.brightness}%) saturate(${def.saturate}%)`;
      og.drawImage(srcC, 0, 0);
      og.filter = 'none';
      // Local clarity punch via soft-light/overlay self-composite
      og.save();
      og.globalAlpha = def.punch * 0.48;
      og.globalCompositeOperation = 'overlay';
      og.filter = 'contrast(145%)';
      og.drawImage(srcC, 0, 0);
      og.restore();
      if (def.tint) {
        og.save(); og.globalAlpha = 0.14; og.globalCompositeOperation = 'soft-light';
        og.fillStyle = def.tint; og.fillRect(0, 0, W, H); og.restore();
      }
      if (def.vignette > 0) drawVignette(og, W, H, def.vignette, '#000000');
    }

    // D. SKETCH ENGINE (GPU-Accelerated Color-Dodge Pencil / Ink / Chalk / Blueprint / Neon Edge)
    else if (def.engine === 'sketch') {
      const r = Math.max(1.5, def.blurR * (W / 800));
      // Step 1: Grayscale base
      og.filter = `grayscale(100%) contrast(${def.contrast}%)`;
      og.drawImage(srcC, 0, 0);
      // Step 2: Inverted blurred grayscale on top with color-dodge -> pure pencil lines!
      og.save();
      og.globalCompositeOperation = 'color-dodge';
      og.filter = `grayscale(100%) invert(100%) blur(${r.toFixed(1)}px)`;
      og.drawImage(srcC, 0, 0);
      og.restore();

      if (def.sketchType === 'charcoal' || def.sketchType === 'ink' || def.sketchType === 'manga') {
        const tmp = document.createElement('canvas'); tmp.width = W; tmp.height = H;
        const tg = tmp.getContext('2d');
        tg.filter = def.sketchType === 'manga' ? 'contrast(260%) brightness(92%)' : 'contrast(185%) brightness(94%)';
        tg.drawImage(outC, 0, 0);
        og.clearRect(0, 0, W, H); og.drawImage(tmp, 0, 0);
      }
      if (def.colorMix > 0) {
        og.save();
        og.globalAlpha = def.colorMix;
        og.globalCompositeOperation = 'multiply';
        og.filter = 'saturate(155%)';
        og.drawImage(srcC, 0, 0);
        og.restore();
      }
      if (def.sketchType === 'halftoneSketch') {
        const pat = og.createPattern(getHalftoneTile('#000000'), 'repeat');
        if (pat) { og.save(); og.globalAlpha = 0.45; og.fillStyle = pat; og.fillRect(0, 0, W, H); og.restore(); }
      }
      if (def.invert) {
        const tmp = document.createElement('canvas'); tmp.width = W; tmp.height = H;
        const tg = tmp.getContext('2d');
        tg.filter = 'invert(100%) contrast(155%)';
        tg.drawImage(outC, 0, 0);
        og.clearRect(0, 0, W, H); og.drawImage(tmp, 0, 0);
      }
      if (def.tint) {
        og.save();
        og.globalCompositeOperation = def.invert ? 'multiply' : 'color';
        og.globalAlpha = def.invert ? 0.85 : 0.65;
        og.fillStyle = def.tint; og.fillRect(0, 0, W, H);
        og.restore();
      }
    }

    // E. PAPER ENGINE
    else if (def.engine === 'paper') {
      og.filter = def.sepia > 0 ? `sepia(${def.sepia}%) contrast(106%)` : 'contrast(104%)';
      og.drawImage(srcC, 0, 0);
      og.filter = 'none';
      if (def.paperType === 'tornEdge' || def.paperType === 'tornEdgeDark') {
        const edgeCol = def.paperType === 'tornEdgeDark' ? '#0F172A' : '#F8FAFC';
        og.save();
        og.fillStyle = edgeCol;
        const m = Math.round(Math.min(W, H) * 0.055);
        // Jagged torn border on all 4 sides
        og.beginPath();
        og.moveTo(0, 0); og.lineTo(W, 0); og.lineTo(W, H); og.lineTo(0, H); og.closePath();
        og.moveTo(m, m);
        for (let x = m; x <= W - m; x += 22) og.lineTo(x, m + ((x * 7) % 14) - 7);
        for (let y = m; y <= H - m; y += 22) og.lineTo(W - m + ((y * 11) % 14) - 7, y);
        for (let x = W - m; x >= m; x -= 22) og.lineTo(x, H - m + ((x * 13) % 14) - 7);
        for (let y = H - m; y >= m; y -= 22) og.lineTo(m + ((y * 5) % 14) - 7, y);
        og.closePath();
        og.fill('evenodd');
        og.restore();
      } else {
        const pat = og.createPattern(getPaperTile(def.paperType), 'repeat');
        if (pat) {
          og.save();
          og.globalAlpha = def.alpha;
          og.globalCompositeOperation = def.blend || 'multiply';
          og.fillStyle = pat;
          og.fillRect(0, 0, W, H);
          og.restore();
        }
      }
    }

    // F. HORROR ENGINE
    else if (def.engine === 'horror') {
      og.filter = `contrast(${def.contrast}%) saturate(${def.sat}%) brightness(${Math.round(92 - def.power * 16)}%)`;
      og.drawImage(srcC, 0, 0);
      og.filter = 'none';
      if (def.horrorType === 'vhs' || def.horrorType === 'static') {
        // RGB Glitch shift + scanlines
        og.save();
        og.globalAlpha = 0.28 * def.power;
        og.globalCompositeOperation = 'screen';
        og.drawImage(srcC, Math.round(W * 0.012), 0);
        og.restore();
        og.save();
        og.fillStyle = `rgba(0,0,0,${0.32 * def.power})`;
        for (let y = 0; y < H; y += 8) og.fillRect(0, y, W, 3);
        og.restore();
      }
      if (def.horrorType === 'fog' || def.horrorType === 'ghost') {
        og.save();
        const fg = og.createLinearGradient(0, H * 0.45, 0, H);
        fg.addColorStop(0, 'rgba(0,0,0,0)');
        fg.addColorStop(1, def.glowCol);
        og.globalAlpha = 0.34 * def.power;
        og.globalCompositeOperation = 'screen';
        og.fillStyle = fg; og.fillRect(0, H * 0.45, W, H * 0.55);
        og.restore();
      }
      if (def.horrorType === 'cracks' || def.horrorType === 'bloodCracks') {
        og.save();
        og.strokeStyle = def.horrorType === 'bloodCracks' ? '#EF4444' : 'rgba(255,255,255,0.65)';
        og.lineWidth = Math.max(1.5, W * 0.0025);
        og.globalAlpha = 0.65 * def.power;
        const cx = W * 0.52, cy = H * 0.44;
        for (let i = 0; i < 11; i++) {
          const ang = (i / 11) * Math.PI * 2 + 0.2;
          og.beginPath(); og.moveTo(cx, cy);
          let px = cx, py = cy;
          for (let s = 1; s <= 5; s++) {
            px += Math.cos(ang + ((s % 2 ? 1 : -1) * 0.24)) * (W * 0.11);
            py += Math.sin(ang + ((s % 2 ? 1 : -1) * 0.24)) * (H * 0.11);
            og.lineTo(px, py);
          }
          og.stroke();
        }
        og.restore();
      }
      // Atmospheric dark tint + heavy horror vignette
      og.save();
      og.globalAlpha = 0.26 * def.power;
      og.globalCompositeOperation = 'multiply';
      og.fillStyle = def.glowCol; og.fillRect(0, 0, W, H);
      og.restore();
      drawVignette(og, W, H, def.vignette, def.darkCol);
    }

    // G. POP ART ENGINE (Fast Palette Posterize / Duotone / Halftone / RGB Glitch)
    else if (def.engine === 'popart') {
      const maxWork = isExport ? Math.min(1200, Math.max(W, H)) : Math.min(440, Math.max(W, H));
      const sc = Math.min(1, maxWork / Math.max(W, H));
      const pw = Math.max(40, Math.round(W * sc)), ph = Math.max(40, Math.round(H * sc));
      const wc = document.createElement('canvas'); wc.width = pw; wc.height = ph;
      const wg = wc.getContext('2d', { willReadFrequently: true });
      wg.drawImage(srcC, 0, 0, pw, ph);
      const idata = wg.getImageData(0, 0, pw, ph);
      const d = idata.data;
      const pal = def.palette.map(hexToRgb);

      for (let i = 0; i < d.length; i += 4) {
        const lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
        if (def.popMode === 'duotone') {
          const t = lum / 255;
          const a = pal[0], b = pal[2];
          d[i] = a[0] + (b[0] - a[0]) * t;
          d[i + 1] = a[1] + (b[1] - a[1]) * t;
          d[i + 2] = a[2] + (b[2] - a[2]) * t;
        } else {
          // 4-stop Pop Art Posterize
          const bucket = lum < 64 ? 0 : lum < 128 ? 1 : lum < 192 ? 2 : 3;
          d[i] = pal[bucket][0];
          d[i + 1] = pal[bucket][1];
          d[i + 2] = pal[bucket][2];
        }
      }
      wg.putImageData(idata, 0, 0);
      og.drawImage(wc, 0, 0, W, H);

      if (def.glitch) {
        og.save();
        og.globalAlpha = 0.35;
        og.globalCompositeOperation = 'screen';
        og.drawImage(wc, Math.round(W * 0.018), 0, W, H);
        og.drawImage(wc, -Math.round(W * 0.018), 0, W, H);
        og.restore();
      }
      if (def.dots) {
        const pat = og.createPattern(getHalftoneTile(def.palette[0]), 'repeat');
        if (pat) { og.save(); og.globalAlpha = 0.5; og.fillStyle = pat; og.fillRect(0, 0, W, H); og.restore(); }
      }
    }

    // Blend final effect over live canvas according to Intensity slider
    g.save();
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.globalAlpha = alpha;
    g.drawImage(outC, 0, 0, W, H);
    g.restore();
  }

  function drawVignette(g, W, H, strength, color) {
    const rad = Math.max(W, H) * 0.72;
    const vg = g.createRadialGradient(W / 2, H / 2, rad * 0.25, W / 2, H / 2, rad);
    vg.addColorStop(0, 'rgba(0,0,0,0)');
    vg.addColorStop(1, color);
    g.save();
    g.globalAlpha = Math.min(0.95, strength);
    g.fillStyle = vg;
    g.fillRect(0, 0, W, H);
    g.restore();
  }

  /* ==================== 5. WRAP RENDERER SO PRO EFFECTS APPLY CLEANLY BELOW UI HANDLES ==================== */
  const _prevRenderToContext = IG.renderToContext;
  IG.renderToContext = function (g, W, H, isExport = false) {
    const st = IG.state;
    const proFxId = st.globalFx && st.globalFx.proFx;
    const proInt = st.globalFx && st.globalFx.proFxIntensity !== undefined ? st.globalFx.proFxIntensity : 100;
    const activePro = proFxId && proFxId !== 'none' && (!st.beforeAfter || isExport);

    if (!activePro) {
      _prevRenderToContext(g, W, H, isExport);
      return;
    }

    // Suppress editor chrome while rendering base + Pro FX, then draw crisp selection box on top
    const prevClean = st.cleanPreview;
    if (!isExport) st.cleanPreview = true;
    _prevRenderToContext(g, W, H, isExport);
    applyProEffectToCanvas(g, W, H, proFxId, proInt, isExport);
    st.cleanPreview = prevClean;

    if (!isExport && !st.cleanPreview) {
      const sx = W / st.width, sy = H / st.height;
      const pScale = sx;
      g.save();
      g.scale(sx, sy);
      if (st.showGrid) {
        g.strokeStyle = 'rgba(255,255,255,0.28)'; g.lineWidth = 2;
        for (let i = 1; i <= 2; i++) {
          g.beginPath();
          g.moveTo((st.width / 3) * i, 0); g.lineTo((st.width / 3) * i, st.height);
          g.moveTo(0, (st.height / 3) * i); g.lineTo(st.width, (st.height / 3) * i);
          g.stroke();
        }
      }
      const sel = IG.getSelected();
      if (sel && !sel.hidden && !st.drawMode) {
        const b = IG.getLayerBounds(sel);
        g.save();
        g.translate(sel.x, sel.y);
        g.rotate(((sel.rotation || 0) * Math.PI) / 180);
        g.strokeStyle = '#38BDF8'; g.lineWidth = 3 / pScale;
        g.setLineDash([10 / pScale, 6 / pScale]);
        g.strokeRect(-b.w / 2, -b.h / 2, b.w, b.h);
        g.setLineDash([]);
        const r = 13 / pScale;
        g.fillStyle = '#3B82F6'; g.strokeStyle = '#FFFFFF'; g.lineWidth = 3 / pScale;
        g.beginPath(); g.arc(b.w / 2, b.h / 2, r, 0, Math.PI * 2); g.fill(); g.stroke();
        g.fillStyle = '#14B8A6';
        g.beginPath(); g.arc(0, -b.h / 2 - 26 / pScale, r * 0.9, 0, Math.PI * 2); g.fill(); g.stroke();
        g.restore();
      }
      g.restore();
    }
  };

  /* ==================== 6. UI RENDERER: 135+ FILTERS STUDIO ==================== */
  function renderFiltersStudio(tray, head, bindDone) {
    const tgt = IG.getTargetFxObj();
    let cat = 'all', query = '', mode = 'all';

    tray.innerHTML = head(`🎞️ 135+ Pro Filters (${tgt.label})`) +
      HUB.searchBarHtml('Search 135+ filters (HDR, Moody, Golden, B&W, Viral)...', 'fxFlt') +
      `<div class="sub-tabs" id="fxFltCats">
        ${FILTER_CATS.map(c => `<button class="sub-tab ${c.id === cat ? 'active' : ''}" data-flc="${c.id}">${c.label}</button>`).join('')}
      </div>
      <div class="scroll-row" id="fxFltRow" style="padding-bottom:6px;"></div>`;

    const row = document.getElementById('fxFltRow');
    const srchIn = document.getElementById('fxFltIn');
    const favBtn = document.getElementById('fxFltFavBtn');
    const recBtn = document.getElementById('fxFltRecBtn');

    function drawFilters() {
      favBtn.classList.toggle('active', mode === 'fav');
      recBtn.classList.toggle('active', mode === 'rec');
      let list = IG.FILTERS;
      if (mode === 'fav') {
        const ids = HUB.favs.filters || [];
        list = list.filter(f => ids.includes(f.id));
      } else if (mode === 'rec') {
        const ids = HUB.getRecents('filters');
        list = ids.map(id => IG.FILTERS.find(f => f.id === id)).filter(Boolean);
      } else if (query) {
        const q = query.toLowerCase();
        list = list.filter(f => f.name.toLowerCase().includes(q) || (f.cat || '').includes(q));
      } else if (cat !== 'all') {
        list = [IG.FILTERS[0]].concat(list.filter(f => f.cat === cat));
      }

      if (!list.length) {
        row.innerHTML = `<div style="font-size:12px;color:#94A3B8;padding:10px;">No filters found.</div>`;
        return;
      }

      row.innerHTML = list.map(f => {
        const isF = HUB.isFav('filters', f.id);
        return `<div class="filter-chip ${tgt.fx.filter === f.id ? 'active' : ''}" data-fid2="${f.id}" style="position:relative;min-width:78px;">
          ${f.id !== 'none' ? `<button class="ig-fav-btn ${isF ? 'on' : ''}" data-ffav2="${f.id}" style="width:17px;height:17px;font-size:10px;">♥</button>` : ''}
          <div class="filter-preview" style="filter:${f.css};${f.tint ? `box-shadow:inset 0 0 0 40px ${f.tint};` : ''}"></div>
          <div class="filter-lbl">${f.name}</div>
        </div>`;
      }).join('');

      row.querySelectorAll('[data-ffav2]').forEach(btn => btn.onclick = e => {
        e.stopPropagation();
        HUB.toggleFav('filters', btn.dataset.ffav2);
        drawFilters();
      });
      row.querySelectorAll('[data-fid2]').forEach(card => card.onclick = () => {
        tgt.fx.filter = card.dataset.fid2;
        if (card.dataset.fid2 !== 'none') HUB.pushRecent('filters', card.dataset.fid2);
        drawFilters();
        IG.requestRender();
        IG.pushHistory();
      });
    }

    srchIn.oninput = e => { query = e.target.value.trim(); mode = 'all'; drawFilters(); };
    document.getElementById('fxFltClr').onclick = () => { srchIn.value = ''; query = ''; drawFilters(); };
    favBtn.onclick = () => { mode = mode === 'fav' ? 'all' : 'fav'; drawFilters(); };
    recBtn.onclick = () => { mode = mode === 'rec' ? 'all' : 'rec'; drawFilters(); };
    tray.querySelectorAll('#fxFltCats .sub-tab').forEach(b => b.onclick = () => {
      cat = b.dataset.flc; mode = 'all';
      tray.querySelectorAll('#fxFltCats .sub-tab').forEach(x => x.classList.toggle('active', x === b));
      drawFilters();
    });

    drawFilters();
    bindDone();
    return true;
  }

  /* ==================== 7. UI RENDERER: 525+ PICSART-STYLE EFFECTS STUDIO ==================== */
  function renderEffectsStudio(tray, head, bindDone) {
    const gfx = IG.state.globalFx;
    if (gfx.proFxIntensity === undefined) gfx.proFxIntensity = 100;
    let cat = 'simple', query = '', mode = 'all';

    tray.innerHTML = head('🎭 525+ PicsArt-Style Effects (75 per Category)') +
      HUB.searchBarHtml('Search 525+ effects (Pencil, HDR, Horror, Crumpled, Zoom)...', 'fxPro') +
      `<div class="sub-tabs" id="fxProCats">
        ${EFFECT_CATS.map(c => `<button class="sub-tab ${c.id === cat ? 'active' : ''}" data-epc="${c.id}">${c.label}</button>`).join('')}
      </div>
      <div class="row" style="margin-bottom:6px;">
        <button class="btn sm ${!gfx.proFx || gfx.proFx === 'none' ? 'active' : ''}" id="fxProNone">✕ None</button>
        <div style="flex:1;">
          <div class="slider-head"><span>Effect Strength / Fade</span><span id="fxProIntV">${gfx.proFxIntensity}%</span></div>
          <input type="range" id="fxProIntSl" min="10" max="100" value="${gfx.proFxIntensity}" />
        </div>
      </div>
      <div class="asset-grid" id="fxProGrid" style="max-height:175px;"></div>`;

    const grid = document.getElementById('fxProGrid');
    const srchIn = document.getElementById('fxProIn');
    const favBtn = document.getElementById('fxProFavBtn');
    const recBtn = document.getElementById('fxProRecBtn');

    function drawEffects() {
      favBtn.classList.toggle('active', mode === 'fav');
      recBtn.classList.toggle('active', mode === 'rec');
      document.getElementById('fxProNone').classList.toggle('active', !gfx.proFx || gfx.proFx === 'none');

      let list = ALL_EFFECTS;
      if (mode === 'fav') {
        const ids = HUB.favs.pro_fx || [];
        list = list.filter(e => ids.includes(e.id));
      } else if (mode === 'rec') {
        const ids = HUB.getRecents('pro_fx');
        list = ids.map(id => ALL_EFFECTS.find(e => e.id === id)).filter(Boolean);
      } else if (query) {
        const q = query.toLowerCase();
        list = list.filter(e => e.name.toLowerCase().includes(q) || e.cat.includes(q));
      } else {
        list = list.filter(e => e.cat === cat);
      }

      if (!list.length) {
        grid.innerHTML = `<div style="grid-column:1/-1;font-size:12px;color:#94A3B8;padding:10px;text-align:center;">No effects found.</div>`;
        return;
      }

      grid.innerHTML = list.map(e => {
        const isF = HUB.isFav('pro_fx', e.id);
        const active = gfx.proFx === e.id;
        return `<div class="asset-tile" data-fxid="${e.id}" style="${active ? 'border-color:#F97316;background:#2A3852;' : ''}">
          <button class="ig-fav-btn ${isF ? 'on' : ''}" data-fxfav="${e.id}">♥</button>
          <div style="width:100%;height:38px;border-radius:7px;background:${e.prevBg};border:1px solid rgba(255,255,255,0.12);"></div>
          <span>${e.name}</span>
        </div>`;
      }).join('');

      grid.querySelectorAll('[data-fxfav]').forEach(btn => btn.onclick = ev => {
        ev.stopPropagation();
        HUB.toggleFav('pro_fx', btn.dataset.fxfav);
        drawEffects();
      });
      grid.querySelectorAll('[data-fxid]').forEach(card => card.onclick = () => {
        gfx.proFx = card.dataset.fxid;
        HUB.pushRecent('pro_fx', card.dataset.fxid);
        drawEffects();
        IG.requestRender();
        IG.pushHistory();
      });
    }

    document.getElementById('fxProNone').onclick = () => {
      gfx.proFx = 'none';
      drawEffects(); IG.requestRender(); IG.pushHistory();
    };
    document.getElementById('fxProIntSl').oninput = e => {
      gfx.proFxIntensity = Number(e.target.value);
      document.getElementById('fxProIntV').textContent = gfx.proFxIntensity + '%';
      IG.requestRender();
    };
    srchIn.oninput = e => { query = e.target.value.trim(); mode = 'all'; drawEffects(); };
    document.getElementById('fxProClr').onclick = () => { srchIn.value = ''; query = ''; drawEffects(); };
    favBtn.onclick = () => { mode = mode === 'fav' ? 'all' : 'fav'; drawEffects(); };
    recBtn.onclick = () => { mode = mode === 'rec' ? 'all' : 'rec'; drawEffects(); };
    tray.querySelectorAll('#fxProCats .sub-tab').forEach(b => b.onclick = () => {
      cat = b.dataset.epc; mode = 'all';
      tray.querySelectorAll('#fxProCats .sub-tab').forEach(x => x.classList.toggle('active', x === b));
      drawEffects();
    });

    drawEffects();
    bindDone();
    return true;
  }

  /* ==================== 8. UPDATE ADJUST/FX TAB LABELS & REGISTER PACK ==================== */
  const _prevStrip = IG.renderActionStrip;
  IG.renderActionStrip = function () {
    _prevStrip();
    if (IG.state.activeTab === 'adjust') {
      IG.actionStrip.querySelectorAll('.act-btn .lb').forEach(lb => {
        if (lb.textContent.trim().startsWith('Filters')) lb.textContent = 'Filters 135+';
        if (lb.textContent.trim() === 'Effects FX') lb.textContent = 'Effects 525+';
      });
    }
  };

  HUB.registerPack('filters-fx', {
    FILTER_CATS,
    EFFECT_CATS,
    ALL_EFFECTS,
    renderTool(toolId, tray, head, bindDone) {
      if (toolId === 'fx_filters') return renderFiltersStudio(tray, head, bindDone);
      if (toolId === 'pro_effects_panel') return renderEffectsStudio(tray, head, bindDone);
      return false;
    }
  });

  IG.renderActionStrip();
})();
