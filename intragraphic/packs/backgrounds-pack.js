/* IntraGraphic Pack 4 — backgrounds-pack.js
 * 800+ Procedural HD Backgrounds (10 Categories × 80 Designs each)
 * Categories: Viral/Tech Grids, Studio/Walls, Torn Paper, Sunburst/Comic, Spotlight/Smoke,
 *             Matte/Gradients, Plaid/Patterns, Glitter/Fireworks, Floral/Nature, Motion Energy
 * Features: Top Color Wheel + Transparent + Solids, Smart Auto-Ratio Reflow, Multi-Color Hue Customizer,
 *           Crop/Add-as-Layer Control, Universal Search, Favorites (❤️), Recent (🕒), GO TO TOP Button
 */
(() => {
  'use strict';
  const IG = window.IG;
  const HUB = window.IG_HUB;
  if (!IG || !HUB) return;

  /* ==================== 1. STYLES ==================== */
  const bgStyle = document.createElement('style');
  bgStyle.textContent = `
    .bg-top-colors { display:flex; align-items:center; gap:7px; overflow-x:auto; padding:2px 2px 7px; scrollbar-width:none; }
    .bg-top-colors::-webkit-scrollbar { display:none; }
    .bg-dot { width:30px; height:30px; border-radius:50%; border:2px solid #475569; cursor:pointer; flex-shrink:0; display:grid; place-items:center; position:relative; overflow:hidden; }
    .bg-dot:active { transform:scale(0.92); }
    .bg-dot.wheel { background:conic-gradient(#EF4444,#FACC15,#22C55E,#06B6D4,#3B82F6,#A855F7,#EC4899,#EF4444); border-color:#FFF; }
    .bg-dot.wheel input { opacity:0; position:absolute; inset:0; cursor:pointer; width:100%; height:100%; }
    .bg-dot.trans { background-image:linear-gradient(45deg,#CBD5E1 25%,transparent 25%),linear-gradient(-45deg,#CBD5E1 25%,transparent 25%),linear-gradient(45deg,transparent 75%,#CBD5E1 75%),linear-gradient(-45deg,transparent 75%,#CBD5E1 75%); background-size:10px 10px; background-position:0 0,0 5px,5px -5px,-5px 0; background-color:#FFF; }
    .bg-grid-wrap { position:relative; max-height:205px; overflow-y:auto; padding-right:2px; }
    .bg-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:7px; }
    .bg-card { position:relative; background:#1E293B; border:1px solid #334155; border-radius:10px; padding:4px; cursor:pointer; display:flex; flex-direction:column; gap:3px; }
    .bg-card.active { border-color:#F97316; box-shadow:0 0 0 1px #F97316; }
    .bg-thumb { width:100%; aspect-ratio:3/2; border-radius:7px; display:block; background:#0F172A; object-fit:cover; }
    .bg-nm { font-size:9.5px; color:#CBD5E1; text-align:center; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; font-weight:700; }
    .bg-go-top { position:sticky; bottom:6px; left:50%; transform:translateX(-50%); margin:6px auto 0; display:none; align-items:center; gap:4px; background:#F8FAFC; color:#0F172A; border:none; border-radius:999px; padding:5px 12px; font-size:10.5px; font-weight:800; box-shadow:0 4px 16px rgba(0,0,0,0.55); cursor:pointer; z-index:5; }
    .bg-go-top.show { display:inline-flex; }
    .bg-cust-bar { background:#0F172A; border:1px solid #2D3B52; border-radius:10px; padding:7px 8px; margin-bottom:7px; }
  `;
  document.head.appendChild(bgStyle);

  /* ==================== 2. 10 CATEGORIES × 80 UNIQUE BACKGROUNDS = 800 TOTAL ==================== */
  const BG_CATS = [
    { id: 'viral', label: 'Viral/Grid (80)' },
    { id: 'studio', label: 'Studio/Wall (80)' },
    { id: 'torn', label: 'Torn Paper (80)' },
    { id: 'sunburst', label: 'Sunburst (80)' },
    { id: 'spotlight', label: 'Spotlight (80)' },
    { id: 'matte', label: 'Matte/Grad (80)' },
    { id: 'plaid', label: 'Plaid/Pat (80)' },
    { id: 'glitter', label: 'Glitter/Fire (80)' },
    { id: 'floral', label: 'Floral/Nature (80)' },
    { id: 'motion', label: 'Motion/Energy (80)' }
  ];

  const ALL_BGS = [];
  let activeBgDef = null;
  let bgCustomize = { hue: 0, brightness: 100, flip: false };

  function buildAllBackgrounds() {
    if (ALL_BGS.length) return;
    const add = (cat, id, name, cfg) => ALL_BGS.push({ cat, id, name, ...cfg });

    // --- 1. VIRAL & TECH GRIDS (80) ---
    const viralPalettes = [
      ['Red-Green Split', '#991B1B', '#15803D', '#EF4444', '#22C55E'],
      ['Matrix Green', '#020617', '#052E16', '#22C55E', '#4ADE80'],
      ['Danger Red', '#090204', '#450A0A', '#EF4444', '#FCA5A5'],
      ['Cyber Blue', '#020617', '#0C4A6E', '#38BDF8', '#7DD3FC'],
      ['Purple Stream', '#090418', '#3B0764', '#A855F7', '#E879F9'],
      ['Gold Money', '#0C0A09', '#451A03', '#F59E0B', '#FEF08A'],
      ['Black-Yellow', '#0F172A', '#FACC15', '#FDE047', '#F97316'],
      ['Cyan-Pink VS', '#083344', '#831843', '#22D3EE', '#F472B6'],
      ['Orange-Blue VS', '#7C2D12', '#1E3A8A', '#F97316', '#38BDF8'],
      ['White Aesthetic', '#F8FAFC', '#E2E8F0', '#94A3B8', '#0F172A'],
      ['Dark Slate', '#020617', '#1E293B', '#64748B', '#CBD5E1'],
      ['Chroma Studio', '#00B140', '#009E38', '#4ADE80', '#FFFFFF'],
      ['Crimson Gold', '#1C040A', '#7F1D1D', '#FACC15', '#EF4444'],
      ['Emerald Cyan', '#022C22', '#0E7490', '#10B981', '#22D3EE'],
      ['Noir White', '#000000', '#18181B', '#E4E4E7', '#FFFFFF'],
      ['Indigo Tech', '#0B1026', '#312E81', '#6366F1', '#38BDF8']
    ];
    const viralModes = [
      ['Growth Graph', 'growthGrid'],
      ['Downfall Graph', 'downGrid'],
      ['3D Perspective', 'perspGrid'],
      ['Split Battle', 'splitJagged'],
      ['Mystery Glow', 'mysteryGrid']
    ];
    let n = 1;
    viralPalettes.forEach(([pn, c1, c2, g1, g2]) => {
      viralModes.forEach(([mn, mode]) => {
        add('viral', `bg_vir_${n++}`, `${pn} ${mn}`, { engine: 'viral', mode, c1, c2, g1, g2, seed: n });
      });
    });

    // --- 2. STUDIO, WALL & INDOOR (80) ---
    const studioColors = [
      ['Black Brick', '#111827', '#1F2937', '#FDE68A', '#D6B88D'],
      ['Deep Navy Wall', '#0B1F3A', '#1E3A5F', '#FEF08A', '#1E293B'],
      ['Warm Olive', '#4B5540', '#636D55', '#FEF3C7', '#D6C3A5'],
      ['Warm Beige', '#D8C7B4', '#EFE4D6', '#FFFBEB', '#C2A278'],
      ['Charcoal Lamp', '#18181B', '#27272A', '#FB923C', '#3F2E21'],
      ['Purple LED Room', '#2E1065', '#581C87', '#E879F9', '#4C1D95'],
      ['Teal Study', '#0F3D4C', '#164E63', '#FDE68A', '#451A03'],
      ['Royal Maroon', '#4C0519', '#881337', '#FACC15', '#3B0714'],
      ['Concrete Loft', '#334155', '#475569', '#F8FAFC', '#64748B'],
      ['Crimson Stage', '#1C040A', '#450A0A', '#FFFFFF', '#DC2626'],
      ['Emerald Salon', '#064E3B', '#065F46', '#FEF08A', '#292524'],
      ['Sandstone', '#A16207', '#CA8A04', '#FEF9C3', '#78350F'],
      ['White Studio', '#F1F5F9', '#FFFFFF', '#FEF08A', '#CBD5E1'],
      ['Espresso Wood', '#29170D', '#432818', '#FDBA74', '#1C110A'],
      ['Midnight Blue', '#0F172A', '#1E293B', '#38BDF8', '#020617'],
      ['Rose Gold Wall', '#4A1D2F', '#831843', '#FDE68A', '#3B1524']
    ];
    const studioTypes = [
      ['Brick + Floor', 'brickFloor'],
      ['Wood Slat LED', 'woodSlat'],
      ['Lamp Corner', 'tripodLamp'],
      ['Window Shadow', 'windowSun'],
      ['Stage Podium', 'stagePodium']
    ];
    n = 1;
    studioColors.forEach(([sn, w1, w2, light, floor]) => {
      studioTypes.forEach(([tn, sType]) => {
        add('studio', `bg_stu_${n++}`, `${sn} ${tn}`, { engine: 'studio', sType, w1, w2, light, floor, seed: n });
      });
    });

    // --- 3. TORN & CUT PAPER (80) ---
    const tornPairs = [
      ['Black-White', '#09090B', '#F8FAFC', '#E2E8F0'],
      ['White-Red', '#F8FAFC', '#DC2626', '#E5E7EB'],
      ['Black-Red', '#09090B', '#B91C1C', '#F8FAFC'],
      ['Cream-Brown', '#E7D5C0', '#7C5338', '#FAF3EB'],
      ['Black-Yellow', '#0F172A', '#FACC15', '#FFFFFF'],
      ['Navy-Gold', '#0F172A', '#D97706', '#FEF3C7'],
      ['White-Blue', '#F8FAFC', '#2563EB', '#E2E8F0'],
      ['Pink-White', '#EC4899', '#FFF1F2', '#FFFFFF'],
      ['Green-Dark', '#16A34A', '#052E16', '#DCFCE7'],
      ['Purple-Cream', '#6D28D9', '#FEF3C7', '#FFFFFF'],
      ['Orange-Black', '#EA580C', '#09090B', '#FED7AA'],
      ['Kraft-Ivory', '#B45309', '#FFFBEB', '#FDE68A'],
      ['Teal-White', '#0D9488', '#F8FAFC', '#CCFBF1'],
      ['Maroon-Gold', '#881337', '#FDE68A', '#FFFBEB'],
      ['Grey-Yellow', '#334155', '#EAB308', '#F1F5F9'],
      ['Cyan-Dark', '#06B6D4', '#020617', '#CFFAFE']
    ];
    const tornLayouts = [
      ['Vert Split', 'vertSplit'],
      ['Horiz Split', 'horizSplit'],
      ['Diag Rip', 'diagSplit'],
      ['Center Hole', 'centerHole'],
      ['3-Strip Rip', 'threeStrip']
    ];
    n = 1;
    tornPairs.forEach(([pn, c1, c2, edge]) => {
      tornLayouts.forEach(([ln, layout]) => {
        add('torn', `bg_trn_${n++}`, `${pn} ${ln}`, { engine: 'torn', layout, c1, c2, edge, seed: n });
      });
    });

    // --- 4. SUNBURST & COMIC RAYS (80) ---
    const rayPalettes = [
      ['Comic Yellow', '#FACC15', '#EAB308', '#FEF9C3'],
      ['Action Red', '#DC2626', '#991B1B', '#FCA5A5'],
      ['Viral Purple', '#A855F7', '#6B21A8', '#F3E8FF'],
      ['Sky Cyan', '#06B6D4', '#0284C7', '#CFFAFE'],
      ['Fire Orange', '#F97316', '#C2410C', '#FEF08A'],
      ['Emerald Pop', '#22C55E', '#15803D', '#DCFCE7'],
      ['Pink Manga', '#EC4899', '#9D174D', '#FCE7F3'],
      ['Royal Blue', '#3B82F6', '#1E3A8A', '#DBEAFE'],
      ['Gold Luxury', '#D97706', '#78350F', '#FEF08A'],
      ['Noir Mono', '#334155', '#0F172A', '#94A3B8'],
      ['Lime Punch', '#84CC16', '#3F6212', '#ECFCCB'],
      ['Crimson Dark', '#9F1239', '#4C0519', '#FDA4AF'],
      ['Teal Burst', '#14B8A6', '#115E59', '#CCFBF1'],
      ['Retro Cream', '#F59E0B', '#FEF3C7', '#FFFFFF'],
      ['Indigo Glow', '#6366F1', '#312E81', '#E0E7FF'],
      ['Peach Soft', '#FB7185', '#FDBA74', '#FFF1F2']
    ];
    const rayStyles = [
      ['Classic Rays', 16, false, false],
      ['Dense Rays', 28, false, false],
      ['Halftone Comic', 18, true, false],
      ['Cloud Burst', 20, true, true],
      ['Wide Glow', 12, false, false]
    ];
    n = 1;
    rayPalettes.forEach(([pn, c1, c2, glow]) => {
      rayStyles.forEach(([sn, count, dots, clouds]) => {
        add('sunburst', `bg_sun_${n++}`, `${pn} ${sn}`, { engine: 'sunburst', c1, c2, glow, count, dots, clouds, seed: n });
      });
    });

    // --- 5. SPOTLIGHT, SMOKE & STAGE (80) ---
    const spotPalettes = [
      ['White Beam', '#050507', '#FFFFFF', '#94A3B8'],
      ['Golden Stage', '#0C0804', '#FDE047', '#D97706'],
      ['Red Thriller', '#0D0204', '#EF4444', '#991B1B'],
      ['Cyan Cyber', '#020B12', '#22D3EE', '#0284C7'],
      ['Purple Concert', '#0B0414', '#C084FC', '#7C3AED'],
      ['Green Gaming', '#021208', '#4ADE80', '#15803D'],
      ['Blue Podcast', '#040B1C', '#60A5FA', '#1D4ED8'],
      ['Orange Fire', '#120602', '#FB923C', '#C2410C'],
      ['Pink Club', '#14030E', '#F472B6', '#BE185D'],
      ['Ice Mist', '#07131A', '#BAE6FD', '#0369A1'],
      ['Crimson Smoke', '#120206', '#FB7185', '#881337'],
      ['Amber Noir', '#0F0A04', '#FBBF24', '#78350F'],
      ['Emerald Mist', '#02140E', '#34D399', '#065F46'],
      ['Silver Frost', '#0F172A', '#E2E8F0', '#475569'],
      ['Dual Red-Blue', '#070710', '#EF4444', '#3B82F6'],
      ['Dual Gold-Cyan', '#070C10', '#FACC15', '#06B6D4']
    ];
    const spotModes = [
      ['Top Cone', 'topCone'],
      ['Dual Cross', 'dualCross'],
      ['Floor Halo', 'floorHalo'],
      ['Center Aura', 'centerAura'],
      ['Mist Horizon', 'mistHorizon']
    ];
    n = 1;
    spotPalettes.forEach(([pn, bg, beam, haze]) => {
      spotModes.forEach(([mn, mode]) => {
        add('spotlight', `bg_spt_${n++}`, `${pn} ${mn}`, { engine: 'spotlight', mode, bg, beam, haze, seed: n });
      });
    });

    // --- 6. MATTE SOLIDS & MULTI-GRADIENTS (80) ---
    const matteSolids = [
      ['Slate Blue', '#576B84'], ['Deep Plum', '#431936'], ['Forest Pine', '#243125'], ['Charcoal Matte', '#232325'],
      ['Obsidian Black', '#0F1115'], ['Warm Sand', '#D6C4B0'], ['Cream Ivory', '#FAF5EB'], ['Sage Green', '#6B8273'],
      ['Terracotta', '#A95C42'], ['Burgundy Wine', '#5B1A2A'], ['Navy Ink', '#17253B'], ['Soft Blush', '#F2D6D8'],
      ['Dusty Lavender', '#8E7FA4'], ['Mustard Gold', '#C6922E'], ['Olive Drab', '#4E583B'], ['Espresso Brown', '#3B2820'],
      ['Teal Matte', '#1E555C'], ['Warm Taupe', '#9B897B'], ['Steel Grey', '#4B5563'], ['Soft Sky', '#A7C7E7']
    ];
    n = 1;
    matteSolids.forEach(([mn, col]) => {
      add('matte', `bg_mat_${n++}`, `${mn} Matte`, { engine: 'matte', mode: 'solidGrain', c1: col, c2: col, c3: col, seed: n });
      add('matte', `bg_mat_${n++}`, `${mn} Vignette`, { engine: 'matte', mode: 'vignetteSolid', c1: col, c2: '#000000', c3: col, seed: n });
    });
    const meshGrads = [
      ['Sunset Silk', '#F97316', '#EC4899', '#7C3AED'], ['Ocean Aurora', '#0284C7', '#14B8A6', '#0F172A'],
      ['Royal Wedding', '#4C0519', '#9F1239', '#D97706'], ['Peach Dream', '#FFF1F2', '#FDBA74', '#FB7185'],
      ['Cyber Mesh', '#0F172A', '#3B82F6', '#A855F7'], ['Emerald Gold', '#022C22', '#059669', '#FACC15'],
      ['Lavender Sky', '#E0E7FF', '#C084FC', '#F472B6'], ['Dark Crimson', '#09090B', '#991B1B', '#450A0A'],
      ['Golden Hour', '#FEF08A', '#F97316', '#B91C1C'], ['Mint Pastel', '#ECFDF5', '#6EE7B7', '#38BDF8'],
      ['Midnight Indigo', '#020617', '#1E1B4B', '#4F46E5'], ['Rose Champagne', '#FFFBEB', '#FDE68A', '#FDA4AF'],
      ['Tropical Vibe', '#06B6D4', '#22C55E', '#FACC15'], ['Copper Dark', '#1C1917', '#78350F', '#D97706'],
      ['Cotton Candy', '#BAE6FD', '#FBCFE8', '#DDD6FE'], ['Neon Night', '#090D1F', '#EC4899', '#06B6D4'],
      ['Forest Mist', '#14532D', '#166534', '#0F172A'], ['Warm Mocha', '#451A03', '#92400E', '#FDE68A'],
      ['Steel Blue', '#0F172A', '#334155', '#64748B'], ['Saffron Flag', '#EA580C', '#F8FAFC', '#16A34A']
    ];
    meshGrads.forEach(([gn, c1, c2, c3]) => {
      add('matte', `bg_mat_${n++}`, `${gn} Linear`, { engine: 'matte', mode: 'linear3', c1, c2, c3, seed: n });
      add('matte', `bg_mat_${n++}`, `${gn} Aurora`, { engine: 'matte', mode: 'meshAurora', c1, c2, c3, seed: n });
    });

    // --- 7. PLAID, CHECKERED & PATTERNS (80) ---
    const patPalettes = [
      ['Autumn Brown', '#F5EFE6', '#854D27', '#C9976B'],
      ['Holiday Red', '#7F1D1D', '#14532D', '#FACC15'],
      ['Classic Gingham', '#FFFFFF', '#DC2626', '#FCA5A5'],
      ['Pastel Blue', '#F8FAFC', '#64748B', '#93C5FD'],
      ['Sage Check', '#F7FEE7', '#15803D', '#86EFAC'],
      ['Warm Mustard', '#FEF9C3', '#D97706', '#FDE047'],
      ['Pink Cute', '#FFF1F2', '#EC4899', '#FBCFE8'],
      ['Navy Tartan', '#0F172A', '#1E3A8A', '#EAB308'],
      ['Artsy Terracotta', '#FAF5F0', '#EA580C', '#FDBA74'],
      ['Cozy Sweater', '#EFF6FF', '#2563EB', '#93C5FD'],
      ['Rose Knit', '#FDF2F8', '#DB2777', '#F9A8D4'],
      ['Black-Gold Geo', '#0F172A', '#D4A84B', '#FEF08A'],
      ['Mint Dots', '#ECFEFF', '#0D9488', '#5EEAD4'],
      ['Lavender Art', '#F5F3FF', '#7C3AED', '#C4B5FD'],
      ['Retro Cream', '#FFFBEB', '#B45309', '#F59E0B'],
      ['Mono Checker', '#FFFFFF', '#18181B', '#71717A']
    ];
    const patTypes = [
      ['Plaid', 'plaid'],
      ['Gingham', 'gingham'],
      ['Stripes', 'stripes'],
      ['Knit Weave', 'knit'],
      ['Artsy Shapes', 'artsy']
    ];
    n = 1;
    patPalettes.forEach(([pn, bg, c1, c2]) => {
      patTypes.forEach(([tn, pType]) => {
        add('plaid', `bg_pat_${n++}`, `${pn} ${tn}`, { engine: 'plaid', pType, bg, c1, c2, seed: n });
      });
    });

    // --- 8. GLITTER, FIREWORKS & FESTIVE (80) ---
    const festPalettes = [
      ['Gold', '#451A03', '#FACC15', '#FEF9C3'],
      ['Silver', '#1E293B', '#CBD5E1', '#FFFFFF'],
      ['Rose Gold', '#4C0519', '#FDA4AF', '#FEF3C7'],
      ['Copper', '#431407', '#EA580C', '#FDBA74'],
      ['Ruby Red', '#450A0A', '#EF4444', '#FECACA'],
      ['Emerald', '#022C22', '#10B981', '#A7F3D0'],
      ['Royal Blue', '#0F172A', '#3B82F6', '#BAE6FD'],
      ['Amethyst', '#2E1065', '#A855F7', '#F3E8FF'],
      ['Night Multi', '#020617', '#F43F5E', '#38BDF8'],
      ['Diwali Gold', '#1C0A00', '#F97316', '#FEF08A'],
      ['Pink Sparkle', '#500724', '#EC4899', '#FCE7F3'],
      ['Pastel Sky', '#1E3A8A', '#F472B6', '#FDE047'],
      ['Champagne', '#292524', '#E7D5B4', '#FFFBEB'],
      ['Cyan Neon', '#042F2E', '#22D3EE', '#FACC15'],
      ['Christmas Red', '#7F1D1D', '#FACC15', '#FFFFFF'],
      ['Midnight Star', '#020617', '#FDE047', '#E2E8F0']
    ];
    const festTypes = [
      ['Glitter Wall', 'glitter'],
      ['Fireworks', 'fireworks'],
      ['Bokeh Lights', 'bokeh'],
      ['Starry Night', 'stars'],
      ['Festive Border', 'festiveBorder']
    ];
    n = 1;
    festPalettes.forEach(([pn, bg, c1, c2]) => {
      festTypes.forEach(([tn, fType]) => {
        add('glitter', `bg_glt_${n++}`, `${pn} ${tn}`, { engine: 'glitter', fType, bg, c1, c2, seed: n });
      });
    });

    // --- 9. FLORAL, NATURE & WINTER (80) ---
    const natPalettes = [
      ['White Palm', '#F8FAFC', '#15803D', '#86EFAC'],
      ['Cream Botanical', '#FAF6F0', '#C4A484', '#E5D3B3'],
      ['Purple Blossom', '#F3E8FF', '#7C3AED', '#C084FC'],
      ['Pink Sakura', '#FFF1F2', '#EC4899', '#FBCFE8'],
      ['Teal Flower', '#E2E8F0', '#0E7490', '#22D3EE'],
      ['Autumn Foliage', '#FEF3C7', '#EA580C', '#FACC15'],
      ['Dark Jungle', '#052E16', '#22C55E', '#166534'],
      ['Frozen Winter', '#E0F2FE', '#38BDF8', '#FFFFFF'],
      ['Snow Night', '#0F172A', '#93C5FD', '#FFFFFF'],
      ['Embossed Snow', '#F1F5F9', '#CBD5E1', '#FFFFFF'],
      ['Sunset Hills', '#4C0519', '#F97316', '#FEF08A'],
      ['Blue Sky Clouds', '#0284C7', '#7DD3FC', '#FFFFFF'],
      ['Gold Lotus', '#FFFBEB', '#D97706', '#F43F5E'],
      ['Mint Leaf', '#ECFDF5', '#059669', '#6EE7B7'],
      ['Lavender Field', '#EDE9FE', '#6D28D9', '#A78BFA'],
      ['Marigold Festive', '#FFF7ED', '#EA580C', '#FACC15']
    ];
    const natTypes = [
      ['Leaf Corners', 'leafCorners'],
      ['Grid + Leaves', 'gridLeaves'],
      ['Floral Bloom', 'floralBloom'],
      ['Winter Snow', 'winterSnow'],
      ['Scenic Hills', 'scenicHills']
    ];
    n = 1;
    natPalettes.forEach(([pn, bg, c1, c2]) => {
      natTypes.forEach(([tn, nType]) => {
        add('floral', `bg_nat_${n++}`, `${pn} ${tn}`, { engine: 'floral', nType, bg, c1, c2, seed: n });
      });
    });

    // --- 10. MOTION-BLUR & ABSTRACT ENERGY (80) ---
    const motPalettes = [
      ['Autumn Rush', '#431407', '#EA580C', '#FACC15'],
      ['Neon Cyber', '#090D1F', '#06B6D4', '#EC4899'],
      ['Fire Speed', '#1C0404', '#DC2626', '#FDE047'],
      ['Electric Blue', '#020617', '#2563EB', '#38BDF8'],
      ['Purple Warp', '#1E1B4B', '#9333EA', '#E879F9'],
      ['Emerald Flow', '#022C22', '#10B981', '#A3E635'],
      ['Golden Silk', '#1C1917', '#D97706', '#FEF08A'],
      ['Sunset Wave', '#311042', '#F43F5E', '#FB923C'],
      ['Ice Streak', '#082F49', '#38BDF8', '#E0F2FE'],
      ['Crimson Pulse', '#09090B', '#E11D48', '#FDA4AF'],
      ['Mint Breeze', '#042F2E', '#14B8A6', '#99F6E4'],
      ['Pastel Silk', '#FDF2F8', '#F472B6', '#60A5FA'],
      ['Acid Lime', '#052E16', '#84CC16', '#FDE047'],
      ['Rose Gold Flow', '#4C0519', '#FB7185', '#FDE68A'],
      ['Midnight Silver', '#020617', '#475569', '#E2E8F0'],
      ['Rainbow Prism', '#0F172A', '#F97316', '#38BDF8']
    ];
    const motTypes = [
      ['Speed Streaks', 'streaks'],
      ['Silk Waves', 'waves'],
      ['Warp Tunnel', 'tunnel'],
      ['Diag Blur', 'diagBlur'],
      ['Energy Orbs', 'orbs']
    ];
    n = 1;
    motPalettes.forEach(([pn, bg, c1, c2]) => {
      motTypes.forEach(([tn, mType]) => {
        add('motion', `bg_mot_${n++}`, `${pn} ${tn}`, { engine: 'motion', mType, bg, c1, c2, seed: n });
      });
    });
  }
  buildAllBackgrounds();

  /* ==================== 3. DETERMINISTIC FAST PRNG + PROCEDURAL RENDER ENGINE ==================== */
  function makeRng(seed) {
    let s = (seed * 9301 + 49297) % 233280;
    return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  }

  function renderBackgroundToCanvas(def, W, H, custom = { hue: 0, brightness: 100, flip: false }) {
    const c = document.createElement('canvas');
    c.width = W; c.height = H;
    const g = c.getContext('2d');
    const rand = makeRng(def.seed || 7);

    g.save();
    if (custom.flip) { g.translate(W, 0); g.scale(-1, 1); }

    // 1. VIRAL & TECH GRIDS
    if (def.engine === 'viral') {
      if (def.mode === 'splitJagged') {
        g.fillStyle = def.c1; g.fillRect(0, 0, W, H);
        g.fillStyle = def.c2;
        g.beginPath();
        g.moveTo(W * 0.5, 0);
        for (let y = 0; y <= H; y += H / 26) {
          g.lineTo(W * 0.5 + (rand() - 0.5) * W * 0.08, y);
        }
        g.lineTo(W, H); g.lineTo(W, 0); g.closePath(); g.fill();
        drawGridLines(g, W, H, 'rgba(255,255,255,0.12)', Math.max(16, Math.round(W / 18)));
      } else {
        const gr = g.createLinearGradient(0, 0, W, H);
        gr.addColorStop(0, def.c1); gr.addColorStop(1, def.c2);
        g.fillStyle = gr; g.fillRect(0, 0, W, H);

        if (def.mode === 'perspGrid') {
          g.strokeStyle = def.g1; g.globalAlpha = 0.35; g.lineWidth = Math.max(1, W * 0.002);
          for (let i = -8; i <= 8; i++) {
            g.beginPath();
            g.moveTo(W * 0.5 + i * W * 0.06, 0);
            g.quadraticCurveTo(W * 0.5 + i * W * 0.09, H * 0.5, W * 0.5 + i * W * 0.14, H);
            g.stroke();
          }
          for (let j = 1; j <= 10; j++) {
            const y = (j / 11) * H;
            g.beginPath();
            g.moveTo(0, y);
            g.quadraticCurveTo(W * 0.5, y + (j - 5.5) * H * 0.02, W, y);
            g.stroke();
          }
          g.globalAlpha = 1;
        } else {
          drawGridLines(g, W, H, def.g1 + '38', Math.max(14, Math.round(W / 16)));
        }

        if (def.mode === 'growthGrid' || def.mode === 'downGrid') {
          const isUp = def.mode === 'growthGrid';
          const pts = [];
          const steps = 8;
          for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const base = isUp ? (0.85 - t * 0.68) : (0.18 + t * 0.68);
            const jitter = (i === 0 || i === steps) ? 0 : (rand() - 0.5) * 0.16;
            pts.push([t * W, Math.max(H * 0.08, Math.min(H * 0.92, (base + jitter) * H))]);
          }
          // Glowing area under line
          const ag = g.createLinearGradient(0, 0, 0, H);
          ag.addColorStop(0, (isUp ? def.g2 : def.g1) + '66');
          ag.addColorStop(1, 'rgba(0,0,0,0)');
          g.fillStyle = ag;
          g.beginPath(); g.moveTo(pts[0][0], H);
          pts.forEach(p => g.lineTo(p[0], p[1]));
          g.lineTo(W, H); g.closePath(); g.fill();
          // Glowing line
          g.save();
          g.strokeStyle = isUp ? def.g2 : def.g1;
          g.lineWidth = Math.max(3, W * 0.008);
          g.shadowColor = isUp ? def.g2 : def.g1;
          g.shadowBlur = Math.max(10, W * 0.025);
          g.lineJoin = 'round';
          g.beginPath();
          pts.forEach((p, i) => i === 0 ? g.moveTo(p[0], p[1]) : g.lineTo(p[0], p[1]));
          g.stroke();
          g.restore();
        } else if (def.mode === 'mysteryGrid') {
          // Subtle glowing '?' marks & radial center glow
          const rg = g.createRadialGradient(W * 0.5, H * 0.5, 4, W * 0.5, H * 0.5, Math.max(W, H) * 0.6);
          rg.addColorStop(0, def.g1 + '55'); rg.addColorStop(1, 'rgba(0,0,0,0)');
          g.fillStyle = rg; g.fillRect(0, 0, W, H);
          g.fillStyle = def.g2;
          g.font = `900 ${Math.round(W * 0.06)}px sans-serif`;
          for (let i = 0; i < 18; i++) {
            g.globalAlpha = 0.08 + rand() * 0.16;
            g.save();
            g.translate(rand() * W, rand() * H);
            g.rotate((rand() - 0.5) * 0.6);
            g.fillText('?', 0, 0);
            g.restore();
          }
          g.globalAlpha = 1;
        }
      }
    }

    // 2. STUDIO, WALL & INDOOR
    else if (def.engine === 'studio') {
      const wg = g.createLinearGradient(0, 0, 0, H);
      wg.addColorStop(0, def.w1); wg.addColorStop(1, def.w2);
      g.fillStyle = wg; g.fillRect(0, 0, W, H);

      if (def.sType === 'brickFloor') {
        const wallH = H * 0.72;
        const bh = Math.max(8, Math.round(H / 22)), bw = bh * 2.2;
        g.strokeStyle = 'rgba(0,0,0,0.42)'; g.lineWidth = Math.max(1, W * 0.002);
        for (let r = 0; r * bh < wallH; r++) {
          const off = (r % 2) * (bw / 2);
          for (let x = -bw; x < W + bw; x += bw) {
            g.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.08)';
            g.fillRect(x + off, r * bh, bw, bh);
            g.strokeRect(x + off, r * bh, bw, bh);
          }
        }
        // Wooden floor
        const fg = g.createLinearGradient(0, wallH, 0, H);
        fg.addColorStop(0, '#00000088'); fg.addColorStop(0.18, def.floor); fg.addColorStop(1, def.floor);
        g.fillStyle = fg; g.fillRect(0, wallH, W, H - wallH);
        g.strokeStyle = 'rgba(0,0,0,0.22)';
        for (let i = 0; i < 12; i++) {
          g.beginPath(); g.moveTo(W * 0.5 + (i - 6) * W * 0.09, wallH); g.lineTo(W * 0.5 + (i - 6) * W * 0.16, H); g.stroke();
        }
      } else if (def.sType === 'woodSlat') {
        const slatStart = W * 0.56;
        g.fillStyle = '#1C140F'; g.fillRect(slatStart, 0, W - slatStart, H);
        const sw = Math.max(6, Math.round(W * 0.025));
        for (let x = slatStart; x < W; x += sw * 1.45) {
          const sg = g.createLinearGradient(x, 0, x + sw, 0);
          sg.addColorStop(0, '#5C3A21'); sg.addColorStop(0.5, '#8B5A2B'); sg.addColorStop(1, '#3E2716');
          g.fillStyle = sg; g.fillRect(x, 0, sw, H);
        }
        // Vertical warm LED strip glow along divider
        const lg = g.createLinearGradient(slatStart - W * 0.18, 0, slatStart + W * 0.04, 0);
        lg.addColorStop(0, 'rgba(0,0,0,0)'); lg.addColorStop(0.85, def.light + 'AA'); lg.addColorStop(1, 'rgba(0,0,0,0)');
        g.fillStyle = lg; g.fillRect(slatStart - W * 0.18, 0, W * 0.22, H);
      } else if (def.sType === 'tripodLamp') {
        const lx = W * 0.80, ly = H * 0.36;
        const glow = g.createRadialGradient(lx, ly, 4, lx, ly, Math.max(W, H) * 0.65);
        glow.addColorStop(0, def.light + 'CC'); glow.addColorStop(0.35, def.light + '33'); glow.addColorStop(1, 'rgba(0,0,0,0)');
        g.fillStyle = glow; g.fillRect(0, 0, W, H);
        // Floor + Subtle Lamp silhouette
        g.fillStyle = def.floor; g.fillRect(0, H * 0.82, W, H * 0.18);
        g.strokeStyle = 'rgba(0,0,0,0.55)'; g.lineWidth = Math.max(2, W * 0.005);
        g.beginPath(); g.moveTo(lx, ly + H * 0.05); g.lineTo(lx - W * 0.06, H * 0.88);
        g.moveTo(lx, ly + H * 0.05); g.lineTo(lx + W * 0.06, H * 0.88); g.stroke();
        g.fillStyle = def.light;
        g.beginPath(); g.moveTo(lx - W * 0.06, ly - H * 0.04); g.lineTo(lx + W * 0.06, ly - H * 0.04);
        g.lineTo(lx + W * 0.085, ly + H * 0.07); g.lineTo(lx - W * 0.085, ly + H * 0.07); g.closePath(); g.fill();
      } else if (def.sType === 'windowSun') {
        // Diagonal sunlit window bars across matte plaster wall
        g.fillStyle = def.floor; g.fillRect(0, H * 0.78, W, H * 0.22);
        g.save();
        g.globalAlpha = 0.26;
        g.fillStyle = def.light;
        for (let i = 0; i < 3; i++) {
          g.beginPath();
          const ox = W * (0.08 + i * 0.24);
          g.moveTo(ox, 0); g.lineTo(ox + W * 0.16, 0);
          g.lineTo(ox + W * 0.42, H * 0.86); g.lineTo(ox + W * 0.26, H * 0.86);
          g.closePath(); g.fill();
        }
        g.restore();
      } else {
        // Stage Podium with top spotlight
        const sg = g.createRadialGradient(W * 0.5, 0, 5, W * 0.5, H * 0.4, Math.max(W, H) * 0.75);
        sg.addColorStop(0, def.light + '88'); sg.addColorStop(1, 'rgba(0,0,0,0)');
        g.fillStyle = sg; g.fillRect(0, 0, W, H);
        // Podium cylinder
        g.fillStyle = 'rgba(0,0,0,0.45)';
        g.beginPath(); g.ellipse(W * 0.5, H * 0.85, W * 0.34, H * 0.065, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = def.floor;
        g.beginPath(); g.ellipse(W * 0.5, H * 0.80, W * 0.30, H * 0.055, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = def.light + '55';
        g.beginPath(); g.ellipse(W * 0.5, H * 0.79, W * 0.29, H * 0.048, 0, 0, Math.PI * 2); g.fill();
      }
      addSoftGrain(g, W, H, rand, 0.04);
    }

    // 3. TORN & CUT PAPER
    else if (def.engine === 'torn') {
      g.fillStyle = def.c1; g.fillRect(0, 0, W, H);
      const drawJaggedFill = (pts, fillCol, shadowOffX, shadowOffY) => {
        g.save();
        g.shadowColor = 'rgba(0,0,0,0.45)';
        g.shadowBlur = Math.max(6, W * 0.018);
        g.shadowOffsetX = shadowOffX; g.shadowOffsetY = shadowOffY;
        g.fillStyle = def.edge;
        g.beginPath(); pts.forEach((p, i) => i === 0 ? g.moveTo(p[0], p[1]) : g.lineTo(p[0], p[1])); g.closePath(); g.fill();
        g.restore();

        g.save();
        g.translate(shadowOffX * 0.7, shadowOffY * 0.7);
        g.fillStyle = fillCol;
        g.beginPath(); pts.forEach((p, i) => i === 0 ? g.moveTo(p[0], p[1]) : g.lineTo(p[0], p[1])); g.closePath(); g.fill();
        g.restore();
      };

      if (def.layout === 'vertSplit') {
        const pts = [[W, 0], [W * 0.52, 0]];
        for (let y = 0; y <= H; y += H / 36) pts.push([W * 0.50 + (rand() - 0.5) * W * 0.075, y]);
        pts.push([W, H]);
        drawJaggedFill(pts, def.c2, -Math.max(4, W * 0.008), 0);
      } else if (def.layout === 'horizSplit') {
        const pts = [[0, H], [0, H * 0.54]];
        for (let x = 0; x <= W; x += W / 36) pts.push([x, H * 0.52 + (rand() - 0.5) * H * 0.075]);
        pts.push([W, H]);
        drawJaggedFill(pts, def.c2, 0, -Math.max(4, H * 0.008));
      } else if (def.layout === 'diagSplit') {
        const pts = [[W, 0], [W, H], [0, H]];
        for (let i = 0; i <= 32; i++) {
          const t = i / 32;
          pts.push([t * W + (rand() - 0.5) * W * 0.05, (1 - t) * H + (rand() - 0.5) * H * 0.05]);
        }
        drawJaggedFill(pts, def.c2, -4, -4);
      } else if (def.layout === 'centerHole') {
        g.fillStyle = def.c2; g.fillRect(0, 0, W, H);
        const pts = [];
        for (let i = 0; i < 42; i++) {
          const a = (i / 42) * Math.PI * 2;
          const r = 0.28 + rand() * 0.13;
          pts.push([W * 0.5 + Math.cos(a) * W * r, H * 0.5 + Math.sin(a) * H * r * 1.15]);
        }
        g.save();
        g.shadowColor = 'rgba(0,0,0,0.6)'; g.shadowBlur = Math.max(8, W * 0.025);
        g.fillStyle = def.edge;
        g.beginPath(); pts.forEach((p, i) => i === 0 ? g.moveTo(p[0], p[1]) : g.lineTo(p[0], p[1])); g.closePath(); g.fill();
        g.restore();
        g.fillStyle = def.c1;
        g.beginPath();
        pts.forEach((p, i) => {
          const ix = W * 0.5 + (p[0] - W * 0.5) * 0.92;
          const iy = H * 0.5 + (p[1] - H * 0.5) * 0.92;
          i === 0 ? g.moveTo(ix, iy) : g.lineTo(ix, iy);
        });
        g.closePath(); g.fill();
      } else {
        // 3-Strip horizontal ripped bands
        const pTop = [[0, 0], [W, 0], [W, H * 0.28]];
        for (let x = W; x >= 0; x -= W / 30) pTop.push([x, H * 0.28 + (rand() - 0.5) * H * 0.055]);
        drawJaggedFill(pTop, def.c2, 0, 5);
        const pBot = [[0, H], [W, H], [W, H * 0.72]];
        for (let x = W; x >= 0; x -= W / 30) pBot.push([x, H * 0.72 + (rand() - 0.5) * H * 0.055]);
        drawJaggedFill(pBot, def.c2, 0, -5);
      }
      addSoftGrain(g, W, H, rand, 0.055);
    }

    // 4. SUNBURST & COMIC RAYS
    else if (def.engine === 'sunburst') {
      g.fillStyle = def.c2; g.fillRect(0, 0, W, H);
      const cx = W * 0.5, cy = H * 0.5, rad = Math.hypot(W, H);
      const step = (Math.PI * 2) / (def.count * 2);
      g.fillStyle = def.c1;
      for (let i = 0; i < def.count * 2; i += 2) {
        g.beginPath(); g.moveTo(cx, cy);
        g.arc(cx, cy, rad, i * step, (i + 1) * step);
        g.closePath(); g.fill();
      }
      const cg = g.createRadialGradient(cx, cy, 4, cx, cy, Math.max(W, H) * 0.55);
      cg.addColorStop(0, def.glow + 'BB'); cg.addColorStop(0.6, 'rgba(0,0,0,0)'); cg.addColorStop(1, 'rgba(0,0,0,0.28)');
      g.fillStyle = cg; g.fillRect(0, 0, W, H);

      if (def.dots) {
        g.fillStyle = 'rgba(0,0,0,0.14)';
        const sp = Math.max(8, Math.round(W / 26));
        for (let y = sp / 2; y < H; y += sp) {
          for (let x = sp / 2; x < W; x += sp) {
            const dist = Math.hypot(x - cx, y - cy) / (Math.max(W, H) * 0.65);
            if (dist > 0.35) {
              g.beginPath(); g.arc(x, y, Math.min(sp * 0.36, dist * sp * 0.28), 0, Math.PI * 2); g.fill();
            }
          }
        }
      }
      if (def.clouds) {
        g.fillStyle = '#FFFFFF'; g.strokeStyle = '#0F172A'; g.lineWidth = Math.max(2, W * 0.005);
        for (let i = 0; i < 10; i++) {
          const x = (i / 9) * W;
          g.beginPath(); g.arc(x, -H * 0.02, W * (0.09 + (i % 2) * 0.03), 0, Math.PI * 2); g.fill(); g.stroke();
          g.beginPath(); g.arc(x, H * 1.02, W * (0.09 + ((i + 1) % 2) * 0.03), 0, Math.PI * 2); g.fill(); g.stroke();
        }
      }
    }

    // 5. SPOTLIGHT, SMOKE & STAGE
    else if (def.engine === 'spotlight') {
      g.fillStyle = def.bg; g.fillRect(0, 0, W, H);
      if (def.mode === 'topCone') {
        const bg = g.createLinearGradient(W * 0.5, 0, W * 0.5, H * 0.9);
        bg.addColorStop(0, def.beam + 'E0'); bg.addColorStop(0.55, def.haze + '55'); bg.addColorStop(1, 'rgba(0,0,0,0)');
        g.fillStyle = bg;
        g.beginPath(); g.moveTo(W * 0.43, 0); g.lineTo(W * 0.57, 0); g.lineTo(W * 0.85, H * 0.90); g.lineTo(W * 0.15, H * 0.90); g.closePath(); g.fill();
        // Floor illuminated oval
        const fg = g.createRadialGradient(W * 0.5, H * 0.86, 4, W * 0.5, H * 0.86, W * 0.36);
        fg.addColorStop(0, def.beam + 'DD'); fg.addColorStop(0.65, def.haze + '55'); fg.addColorStop(1, 'rgba(0,0,0,0)');
        g.fillStyle = fg;
        g.beginPath(); g.ellipse(W * 0.5, H * 0.86, W * 0.36, H * 0.08, 0, 0, Math.PI * 2); g.fill();
      } else if (def.mode === 'dualCross') {
        [[0.15, def.beam], [0.85, def.haze]].forEach(([sx, col]) => {
          const gr = g.createLinearGradient(W * sx, 0, W * (1 - sx), H);
          gr.addColorStop(0, col + 'CC'); gr.addColorStop(1, 'rgba(0,0,0,0)');
          g.fillStyle = gr;
          g.beginPath(); g.moveTo(W * (sx - 0.06), 0); g.lineTo(W * (sx + 0.06), 0);
          g.lineTo(W * (1 - sx + 0.28), H); g.lineTo(W * (1 - sx - 0.28), H); g.closePath(); g.fill();
        });
      } else if (def.mode === 'floorHalo') {
        const rg = g.createRadialGradient(W * 0.5, H * 0.78, 8, W * 0.5, H * 0.78, Math.max(W, H) * 0.65);
        rg.addColorStop(0, def.beam + 'CC'); rg.addColorStop(0.45, def.haze + '44'); rg.addColorStop(1, 'rgba(0,0,0,0)');
        g.fillStyle = rg; g.fillRect(0, 0, W, H);
      } else if (def.mode === 'centerAura') {
        const rg = g.createRadialGradient(W * 0.5, H * 0.5, 4, W * 0.5, H * 0.5, Math.max(W, H) * 0.55);
        rg.addColorStop(0, def.beam + 'DD'); rg.addColorStop(0.4, def.haze + '55'); rg.addColorStop(1, 'rgba(0,0,0,0)');
        g.fillStyle = rg; g.fillRect(0, 0, W, H);
      } else {
        const hg = g.createLinearGradient(0, H * 0.35, 0, H);
        hg.addColorStop(0, 'rgba(0,0,0,0)'); hg.addColorStop(0.55, def.haze + '77'); hg.addColorStop(1, def.beam + 'AA');
        g.fillStyle = hg; g.fillRect(0, H * 0.35, W, H * 0.65);
      }
      // Smoke puffs
      for (let i = 0; i < 14; i++) {
        const px = W * (0.15 + rand() * 0.7), py = H * (0.2 + rand() * 0.7), pr = W * (0.12 + rand() * 0.16);
        const sm = g.createRadialGradient(px, py, 2, px, py, pr);
        sm.addColorStop(0, def.beam + '1C'); sm.addColorStop(1, 'rgba(0,0,0,0)');
        g.fillStyle = sm; g.fillRect(px - pr, py - pr, pr * 2, pr * 2);
      }
    }

    // 6. MATTE SOLIDS & MULTI-GRADIENTS
    else if (def.engine === 'matte') {
      if (def.mode === 'solidGrain') {
        g.fillStyle = def.c1; g.fillRect(0, 0, W, H);
        addSoftGrain(g, W, H, rand, 0.045);
      } else if (def.mode === 'vignetteSolid') {
        g.fillStyle = def.c1; g.fillRect(0, 0, W, H);
        const vg = g.createRadialGradient(W * 0.5, H * 0.45, Math.min(W, H) * 0.12, W * 0.5, H * 0.5, Math.max(W, H) * 0.75);
        vg.addColorStop(0, 'rgba(255,255,255,0.10)'); vg.addColorStop(1, 'rgba(0,0,0,0.52)');
        g.fillStyle = vg; g.fillRect(0, 0, W, H);
        addSoftGrain(g, W, H, rand, 0.04);
      } else if (def.mode === 'linear3') {
        const lg = g.createLinearGradient(0, 0, W, H);
        lg.addColorStop(0, def.c1); lg.addColorStop(0.5, def.c2); lg.addColorStop(1, def.c3);
        g.fillStyle = lg; g.fillRect(0, 0, W, H);
      } else {
        g.fillStyle = def.c1; g.fillRect(0, 0, W, H);
        [[0.2, 0.25, def.c2], [0.8, 0.72, def.c3], [0.75, 0.2, def.c2], [0.22, 0.8, def.c3]].forEach(([bx, by, col]) => {
          const rad = Math.max(W, H) * 0.65;
          const rg = g.createRadialGradient(W * bx, H * by, 4, W * bx, H * by, rad);
          rg.addColorStop(0, col + 'CC'); rg.addColorStop(1, 'rgba(0,0,0,0)');
          g.fillStyle = rg; g.fillRect(0, 0, W, H);
        });
      }
    }

    // 7. PLAID, CHECKERED & PATTERNS
    else if (def.engine === 'plaid') {
      g.fillStyle = def.bg; g.fillRect(0, 0, W, H);
      const u = Math.max(18, Math.round(Math.min(W, H) / 10));
      if (def.pType === 'plaid' || def.pType === 'gingham') {
        g.globalAlpha = def.pType === 'gingham' ? 0.42 : 0.55;
        g.fillStyle = def.c1;
        for (let x = 0; x < W; x += u * 2) g.fillRect(x, 0, u, H);
        for (let y = 0; y < H; y += u * 2) g.fillRect(0, y, W, u);
        if (def.pType === 'plaid') {
          g.globalAlpha = 0.75; g.fillStyle = def.c2;
          for (let x = u * 0.4; x < W; x += u * 2) g.fillRect(x, 0, Math.max(2, u * 0.14), H);
          for (let y = u * 0.4; y < H; y += u * 2) g.fillRect(0, y, W, Math.max(2, u * 0.14));
        }
        g.globalAlpha = 1;
      } else if (def.pType === 'stripes') {
        g.fillStyle = def.c1; g.globalAlpha = 0.5;
        for (let x = 0; x < W; x += u) g.fillRect(x, 0, u * 0.45, H);
        g.fillStyle = def.c2; g.globalAlpha = 0.35;
        for (let x = u * 0.55; x < W; x += u) g.fillRect(x, 0, u * 0.18, H);
        g.globalAlpha = 1;
      } else if (def.pType === 'knit') {
        g.strokeStyle = def.c1; g.lineWidth = Math.max(2, u * 0.18); g.globalAlpha = 0.55;
        for (let x = 0; x < W + u; x += u * 0.8) {
          for (let y = 0; y < H + u; y += u * 0.55) {
            g.beginPath(); g.moveTo(x - u * 0.25, y); g.lineTo(x, y + u * 0.28); g.lineTo(x + u * 0.25, y); g.stroke();
          }
        }
        g.globalAlpha = 1;
      } else {
        // Artsy Autumn / Minimalist Organic Shapes
        for (let i = 0; i < 8; i++) {
          g.fillStyle = i % 2 ? def.c1 : def.c2;
          g.globalAlpha = 0.55 + rand() * 0.3;
          const x = rand() * W, y = rand() * H, r = Math.min(W, H) * (0.14 + rand() * 0.18);
          g.beginPath();
          if (i % 3 === 0) g.arc(x, y, r, 0, Math.PI * 2);
          else if (i % 3 === 1) g.roundRect(x - r, y - r * 0.6, r * 2, r * 1.2, r * 0.6);
          else { g.arc(x, y, r, -Math.PI / 2, Math.PI / 2); g.closePath(); }
          g.fill();
        }
        g.globalAlpha = 1;
      }
    }

    // 8. GLITTER, FIREWORKS & FESTIVE
    else if (def.engine === 'glitter') {
      const bgG = g.createRadialGradient(W * 0.5, H * 0.5, 4, W * 0.5, H * 0.5, Math.max(W, H) * 0.8);
      bgG.addColorStop(0, def.bg); bgG.addColorStop(1, '#020617');
      g.fillStyle = bgG; g.fillRect(0, 0, W, H);

      if (def.fType === 'glitter') {
        const cnt = Math.min(900, Math.max(220, Math.round((W * H) / 1400)));
        for (let i = 0; i < cnt; i++) {
          const x = rand() * W, y = rand() * H, r = Math.max(1.2, (W / 240) * (0.7 + rand() * 1.6));
          g.fillStyle = i % 3 === 0 ? def.c2 : (i % 3 === 1 ? def.c1 : '#FFFFFF');
          g.globalAlpha = 0.35 + rand() * 0.65;
          g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
        }
        g.globalAlpha = 1;
      } else if (def.fType === 'fireworks') {
        for (let b = 0; b < 4; b++) {
          const bx = W * (0.18 + rand() * 0.64), by = H * (0.18 + rand() * 0.56);
          const rad = Math.min(W, H) * (0.16 + rand() * 0.14);
          const col = b % 2 ? def.c1 : def.c2;
          const gl = g.createRadialGradient(bx, by, 1, bx, by, rad);
          gl.addColorStop(0, col + '88'); gl.addColorStop(1, 'rgba(0,0,0,0)');
          g.fillStyle = gl; g.fillRect(bx - rad, by - rad, rad * 2, rad * 2);
          g.strokeStyle = col; g.lineWidth = Math.max(1.2, W * 0.003);
          for (let r = 0; r < 24; r++) {
            const a = (r / 24) * Math.PI * 2 + rand() * 0.1;
            const len = rad * (0.55 + rand() * 0.45);
            g.globalAlpha = 0.65 + rand() * 0.35;
            g.beginPath(); g.moveTo(bx + Math.cos(a) * rad * 0.12, by + Math.sin(a) * rad * 0.12);
            g.lineTo(bx + Math.cos(a) * len, by + Math.sin(a) * len); g.stroke();
          }
        }
        g.globalAlpha = 1;
      } else if (def.fType === 'bokeh') {
        for (let i = 0; i < 36; i++) {
          const x = rand() * W, y = rand() * H, r = Math.min(W, H) * (0.04 + rand() * 0.10);
          g.fillStyle = i % 2 ? def.c1 : def.c2;
          g.globalAlpha = 0.12 + rand() * 0.24;
          g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
        }
        g.globalAlpha = 1;
      } else if (def.fType === 'stars') {
        for (let i = 0; i < 120; i++) {
          const x = rand() * W, y = rand() * H, r = Math.max(1, (W / 400) * (0.6 + rand() * 1.8));
          g.fillStyle = i % 2 ? def.c2 : '#FFFFFF';
          g.globalAlpha = 0.3 + rand() * 0.7;
          g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
        }
        g.globalAlpha = 1;
      } else {
        // Festive top & bottom glitter gradient border
        const tg = g.createLinearGradient(0, 0, 0, H * 0.28);
        tg.addColorStop(0, def.c1 + 'AA'); tg.addColorStop(1, 'rgba(0,0,0,0)');
        g.fillStyle = tg; g.fillRect(0, 0, W, H * 0.28);
        for (let i = 0; i < 140; i++) {
          const x = rand() * W, y = rand() * H * 0.25;
          g.fillStyle = i % 2 ? def.c2 : def.c1;
          g.globalAlpha = 0.4 + rand() * 0.6;
          g.beginPath(); g.arc(x, y, Math.max(1.2, W * 0.005 * rand()), 0, Math.PI * 2); g.fill();
        }
        g.globalAlpha = 1;
      }
    }

    // 9. FLORAL, NATURE & WINTER
    else if (def.engine === 'floral') {
      g.fillStyle = def.bg; g.fillRect(0, 0, W, H);
      if (def.nType === 'gridLeaves') {
        drawGridLines(g, W, H, 'rgba(15,23,42,0.10)', Math.max(14, Math.round(W / 18)));
      }
      if (def.nType === 'leafCorners' || def.nType === 'gridLeaves') {
        // Tropical palm / botanical leaves from top-left and bottom-right corners
        const drawBranch = (ox, oy, angBase, col) => {
          g.save(); g.translate(ox, oy); g.rotate(angBase);
          g.strokeStyle = col; g.fillStyle = col; g.lineWidth = Math.max(2, W * 0.005);
          const len = Math.min(W, H) * 0.46;
          g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(len * 0.5, -len * 0.1, len, 0); g.stroke();
          for (let i = 1; i <= 7; i++) {
            const lx = (i / 8) * len, ls = len * (0.16 - i * 0.012);
            g.globalAlpha = 0.78;
            g.beginPath(); g.ellipse(lx, -ls * 0.7, ls * 0.45, ls, -0.5, 0, Math.PI * 2); g.fill();
            g.beginPath(); g.ellipse(lx, ls * 0.7, ls * 0.45, ls, 0.5, 0, Math.PI * 2); g.fill();
          }
          g.restore();
        };
        drawBranch(-W * 0.04, H * 0.08, 0.35, def.c1);
        drawBranch(W * 0.06, -H * 0.04, 1.05, def.c2);
        drawBranch(W * 1.04, H * 0.92, Math.PI + 0.35, def.c1);
        drawBranch(W * 0.94, H * 1.04, Math.PI + 1.05, def.c2);
      } else if (def.nType === 'floralBloom') {
        for (let f = 0; f < 6; f++) {
          const fx = f < 3 ? W * (0.1 + f * 0.38) : W * (0.12 + (f - 3) * 0.38);
          const fy = f < 3 ? H * 0.12 : H * 0.88;
          const r = Math.min(W, H) * (0.11 + rand() * 0.05);
          for (let p = 0; p < 6; p++) {
            const a = (p / 6) * Math.PI * 2;
            g.save(); g.translate(fx + Math.cos(a) * r * 0.55, fy + Math.sin(a) * r * 0.55); g.rotate(a);
            g.fillStyle = p % 2 ? def.c1 : def.c2; g.globalAlpha = 0.55;
            g.beginPath(); g.ellipse(0, 0, r * 0.55, r * 0.32, 0, 0, Math.PI * 2); g.fill();
            g.restore();
          }
          g.globalAlpha = 0.85; g.fillStyle = '#FACC15';
          g.beginPath(); g.arc(fx, fy, r * 0.16, 0, Math.PI * 2); g.fill();
        }
        g.globalAlpha = 1;
      } else if (def.nType === 'winterSnow') {
        const sg = g.createLinearGradient(0, 0, 0, H);
        sg.addColorStop(0, def.bg); sg.addColorStop(1, def.c1);
        g.fillStyle = sg; g.fillRect(0, 0, W, H);
        // Snowy rolling hills
        g.fillStyle = def.c2; g.globalAlpha = 0.85;
        g.beginPath(); g.moveTo(0, H * 0.72);
        g.quadraticCurveTo(W * 0.3, H * 0.62, W * 0.6, H * 0.74);
        g.quadraticCurveTo(W * 0.85, H * 0.82, W, H * 0.70);
        g.lineTo(W, H); g.lineTo(0, H); g.closePath(); g.fill();
        // Snowflakes
        for (let i = 0; i < 65; i++) {
          g.fillStyle = '#FFFFFF'; g.globalAlpha = 0.35 + rand() * 0.65;
          g.beginPath(); g.arc(rand() * W, rand() * H, Math.max(1.5, (W / 180) * rand() * 2.2), 0, Math.PI * 2); g.fill();
        }
        g.globalAlpha = 1;
      } else {
        // Scenic layered mountains + sun/moon
        const sg = g.createLinearGradient(0, 0, 0, H);
        sg.addColorStop(0, def.bg); sg.addColorStop(0.65, def.c2); sg.addColorStop(1, def.c1);
        g.fillStyle = sg; g.fillRect(0, 0, W, H);
        g.fillStyle = '#FFFFFFAA';
        g.beginPath(); g.arc(W * 0.72, H * 0.28, Math.min(W, H) * 0.12, 0, Math.PI * 2); g.fill();
        [0.64, 0.76, 0.86].forEach((hy, li) => {
          g.fillStyle = def.c1; g.globalAlpha = 0.35 + li * 0.26;
          g.beginPath(); g.moveTo(0, H); g.lineTo(0, H * hy);
          for (let x = 0; x <= W; x += W / 5) g.lineTo(x, H * (hy + (rand() - 0.5) * 0.14));
          g.lineTo(W, H); g.closePath(); g.fill();
        });
        g.globalAlpha = 1;
      }
    }

    // 10. MOTION-BLUR & ABSTRACT ENERGY
    else if (def.engine === 'motion') {
      const bgG = g.createLinearGradient(0, 0, W, H);
      bgG.addColorStop(0, def.bg); bgG.addColorStop(1, '#020617');
      g.fillStyle = bgG; g.fillRect(0, 0, W, H);

      if (def.mType === 'streaks' || def.mType === 'diagBlur') {
        g.save();
        if (def.mType === 'diagBlur') { g.translate(W * 0.5, H * 0.5); g.rotate(-0.35); g.translate(-W * 0.7, -H * 0.7); }
        for (let i = 0; i < 26; i++) {
          const y = rand() * H * 1.4, h = Math.max(4, H * (0.015 + rand() * 0.055));
          const x = rand() * W * 0.5, len = W * (0.4 + rand() * 0.9);
          const lg = g.createLinearGradient(x, y, x + len, y);
          const col = i % 2 ? def.c1 : def.c2;
          lg.addColorStop(0, 'rgba(0,0,0,0)'); lg.addColorStop(0.5, col + '99'); lg.addColorStop(1, 'rgba(0,0,0,0)');
          g.fillStyle = lg; g.fillRect(x, y, len, h);
        }
        g.restore();
      } else if (def.mType === 'waves') {
        for (let i = 0; i < 6; i++) {
          g.fillStyle = i % 2 ? def.c1 : def.c2;
          g.globalAlpha = 0.22 + i * 0.06;
          g.beginPath(); g.moveTo(0, H);
          const base = H * (0.28 + i * 0.12);
          g.bezierCurveTo(W * 0.3, base - H * 0.18, W * 0.7, base + H * 0.18, W, base - H * 0.05);
          g.lineTo(W, H); g.closePath(); g.fill();
        }
        g.globalAlpha = 1;
      } else if (def.mType === 'tunnel') {
        const cx = W * 0.5, cy = H * 0.5;
        for (let r = 10; r >= 1; r--) {
          const rad = (r / 10) * Math.max(W, H) * 0.72;
          g.strokeStyle = r % 2 ? def.c1 : def.c2;
          g.lineWidth = Math.max(2, W * 0.014);
          g.globalAlpha = 0.18 + (10 - r) * 0.06;
          g.beginPath(); g.ellipse(cx, cy, rad, rad * (H / W), 0, 0, Math.PI * 2); g.stroke();
        }
        g.globalAlpha = 1;
      } else {
        for (let i = 0; i < 10; i++) {
          const x = rand() * W, y = rand() * H, r = Math.max(W, H) * (0.18 + rand() * 0.26);
          const rg = g.createRadialGradient(x, y, 2, x, y, r);
          rg.addColorStop(0, (i % 2 ? def.c1 : def.c2) + 'AA'); rg.addColorStop(1, 'rgba(0,0,0,0)');
          g.fillStyle = rg; g.fillRect(x - r, y - r, r * 2, r * 2);
        }
      }
    }

    g.restore();

    // Optional Multi-Color Hue / Brightness customizer
    if (custom.hue !== 0 || custom.brightness !== 100) {
      const out = document.createElement('canvas');
      out.width = W; out.height = H;
      const og = out.getContext('2d');
      og.filter = `hue-rotate(${custom.hue}deg) brightness(${custom.brightness}%)`;
      og.drawImage(c, 0, 0);
      return out;
    }
    return c;
  }

  function drawGridLines(g, W, H, strokeStyle, step) {
    g.save();
    g.strokeStyle = strokeStyle;
    g.lineWidth = Math.max(1, W * 0.0018);
    for (let x = 0; x <= W; x += step) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
    for (let y = 0; y <= H; y += step) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    g.restore();
  }

  function addSoftGrain(g, W, H, rand, alpha) {
    g.save();
    g.globalAlpha = alpha;
    const step = Math.max(4, Math.round(W / 140));
    for (let y = 0; y < H; y += step * 2) {
      for (let x = 0; x < W; x += step * 2) {
        g.fillStyle = rand() > 0.5 ? '#FFFFFF' : '#000000';
        g.fillRect(x, y, step, step);
      }
    }
    g.restore();
  }

  /* ==================== 4. APPLY BACKGROUND + AUTO-REFLOW ON RATIO CHANGE ==================== */
  async function applyProceduralBg(def, asLayer = false) {
    const st = IG.state;
    const maxDim = 1440;
    const sc = Math.min(1, maxDim / Math.max(st.width, st.height));
    const rw = Math.max(240, Math.round(st.width * sc));
    const rh = Math.max(240, Math.round(st.height * sc));
    const rendered = renderBackgroundToCanvas(def, rw, rh, bgCustomize);
    const dataUrl = rendered.toDataURL('image/jpeg', 0.92);

    if (asLayer) {
      await IG.addImageLayerFromSrc(dataUrl, def.name, 'image', { w: st.width, h: st.height });
      IG.showToast('Added as editable layer (Tap Crop/Move)');
      return;
    }

    activeBgDef = def;
    st.bgImageSrc = dataUrl;
    st.bgImageEl = await IG.loadImage(dataUrl).catch(() => null);
    st.bgType = 'image';
    HUB.pushRecent('backgrounds', def.id);
    IG.pushHistory();
    IG.requestRender();
    IG.showToast(`BG: ${def.name}`);
  }

  // Hook smartResizeCanvas so switching ratio re-renders active procedural background with ZERO distortion!
  const _origSmartResize = HUB.smartResizeCanvas.bind(HUB);
  HUB.smartResizeCanvas = function (newW, newH, applyReflow = true) {
    _origSmartResize(newW, newH, applyReflow);
    if (activeBgDef && IG.state.bgType === 'image') {
      applyProceduralBg(activeBgDef, false);
    }
  };

  /* ==================== 5. LAZY THUMBNAIL CACHE (ZERO LAG SCROLLING) ==================== */
  const thumbDataCache = new Map();
  function getThumbUrl(def) {
    if (thumbDataCache.has(def.id)) return thumbDataCache.get(def.id);
    const c = renderBackgroundToCanvas(def, 120, 80, { hue: 0, brightness: 100, flip: false });
    const url = c.toDataURL('image/jpeg', 0.78);
    if (thumbDataCache.size > 260) thumbDataCache.clear();
    thumbDataCache.set(def.id, url);
    return url;
  }

  /* ==================== 6. BACKGROUNDS STUDIO UI ==================== */
  const TOP_SWATCHES = ['#FFFFFF', '#0F172A', '#38BDF8', '#22C55E', '#FACC15', '#F97316', '#EF4444', '#EC4899', '#8B5CF6', '#D4A84B'];
  const QUICK_RATIOS = [
    ['1:1', 1080, 1080], ['16:9', 1280, 720], ['9:16', 1080, 1920],
    ['4:5', 1080, 1350], ['2:3', 1080, 1620], ['A4', 2480, 3508]
  ];

  function renderBackgroundsStudio(tray, head, bindDone) {
    let cat = 'viral', query = '', mode = 'all', showCust = false;
    let visibleLimit = 24;

    tray.innerHTML = head('🌄 800+ Trending Backgrounds (Auto-Ratio & Multi-Color)') +
      // Top PicsArt-style Color Wheel + Transparent + Solid Color dots
      `<div class="bg-top-colors">
        <label class="bg-dot wheel" title="Color Wheel"><input type="color" id="bgTopWheel" value="${IG.state.bgColor || '#F97316'}" /></label>
        <button class="bg-dot trans" id="bgTopTrans" title="Transparent PNG"></button>
        ${TOP_SWATCHES.map(c => `<button class="bg-dot" style="background:${c};" data-topc="${c}"></button>`).join('')}
      </div>` +
      HUB.searchBarHtml('Search 800+ BGs (Brick, Torn, Growth, Sunburst, Glitter)...', 'bgPk') +
      // Quick Ratio Switcher + Customize Toggle + Editable Layer Action
      `<div class="scroll-row" style="margin-bottom:6px;">
        <button class="btn sm ${showCust ? 'active' : ''}" id="bgCustTog">🎨 Multi-Color/Crop</button>
        ${QUICK_RATIOS.map(([lb, w, h]) => `<button class="btn sm ${IG.state.width === w && IG.state.height === h ? 'active' : ''}" data-bqrat="${w}x${h}">${lb}</button>`).join('')}
        <button class="btn sm" id="bgMoreRat">📐 More</button>
      </div>
      <div id="bgCustWrap" class="bg-cust-bar" style="display:none;">
        <div class="row" style="margin-bottom:5px;">
          <div style="flex:1;"><div class="slider-head"><span>Color Shift (Hue)</span><span id="bgHueV">${bgCustomize.hue}°</span></div>
            <input type="range" id="bgHueSl" min="-180" max="180" value="${bgCustomize.hue}" /></div>
          <div style="flex:1;"><div class="slider-head"><span>Brightness</span><span id="bgBriV">${bgCustomize.brightness}%</span></div>
            <input type="range" id="bgBriSl" min="40" max="150" value="${bgCustomize.brightness}" /></div>
        </div>
        <div class="row" style="margin-bottom:0;">
          <button class="btn sm" id="bgFlipBtn">⇄ Flip</button>
          <button class="btn sm" id="bgResetCust">↺ Reset</button>
          <button class="btn sm teal full" id="bgAsLayerBtn">✂️ Edit/Crop Current BG as Layer</button>
        </div>
      </div>
      <div class="sub-tabs" id="bgCatTabs">
        ${BG_CATS.map(c => `<button class="sub-tab ${c.id === cat ? 'active' : ''}" data-bgc="${c.id}">${c.label}</button>`).join('')}
      </div>
      <div class="bg-grid-wrap" id="bgGridWrap">
        <div class="bg-grid" id="bgGrid"></div>
        <div style="text-align:center;margin-top:8px;">
          <button class="btn sm" id="bgLoadMore" style="display:none;">Load More Backgrounds ↓</button>
        </div>
        <div style="text-align:center;">
          <button class="bg-go-top" id="bgGoTop">▲ GO TO TOP</button>
        </div>
      </div>`;

    const gridWrap = document.getElementById('bgGridWrap');
    const grid = document.getElementById('bgGrid');
    const loadMoreBtn = document.getElementById('bgLoadMore');
    const goTopBtn = document.getElementById('bgGoTop');
    const srchIn = document.getElementById('bgPkIn');
    const favBtn = document.getElementById('bgPkFavBtn');
    const recBtn = document.getElementById('bgPkRecBtn');

    function getFilteredList() {
      if (mode === 'fav') {
        const ids = HUB.favs.backgrounds || [];
        return ALL_BGS.filter(b => ids.includes(b.id));
      }
      if (mode === 'rec') {
        const ids = HUB.getRecents('backgrounds');
        return ids.map(id => ALL_BGS.find(b => b.id === id)).filter(Boolean);
      }
      if (query) {
        const q = query.toLowerCase();
        return ALL_BGS.filter(b => b.name.toLowerCase().includes(q) || b.cat.includes(q));
      }
      return ALL_BGS.filter(b => b.cat === cat);
    }

    function drawGrid(resetScroll = false) {
      favBtn.classList.toggle('active', mode === 'fav');
      recBtn.classList.toggle('active', mode === 'rec');
      const full = getFilteredList();
      const slice = full.slice(0, visibleLimit);

      if (!slice.length) {
        grid.innerHTML = `<div style="grid-column:1/-1;font-size:12px;color:#94A3B8;padding:14px;text-align:center;">No backgrounds found.</div>`;
        loadMoreBtn.style.display = 'none';
        return;
      }

      grid.innerHTML = slice.map(b => {
        const isF = HUB.isFav('backgrounds', b.id);
        const isAct = activeBgDef && activeBgDef.id === b.id && IG.state.bgType === 'image';
        return `<div class="bg-card ${isAct ? 'active' : ''}" data-bgid="${b.id}">
          <button class="ig-fav-btn ${isF ? 'on' : ''}" data-bgfav="${b.id}">♥</button>
          <img class="bg-thumb" src="${getThumbUrl(b)}" alt="${b.name}" loading="lazy" />
          <div class="bg-nm">${b.name}</div>
        </div>`;
      }).join('');

      loadMoreBtn.style.display = full.length > visibleLimit ? 'inline-flex' : 'none';
      loadMoreBtn.textContent = `Load More (${full.length - visibleLimit} left) ↓`;
      if (resetScroll) gridWrap.scrollTop = 0;

      grid.querySelectorAll('[data-bgfav]').forEach(btn => btn.onclick = e => {
        e.stopPropagation();
        HUB.toggleFav('backgrounds', btn.dataset.bgfav);
        drawGrid(false);
      });
      grid.querySelectorAll('[data-bgid]').forEach(card => card.onclick = async () => {
        const def = ALL_BGS.find(x => x.id === card.dataset.bgid);
        if (!def) return;
        await applyProceduralBg(def, false);
        drawGrid(false);
      });
    }

    // Top Solid Color Wheel + Transparent + Swatches
    document.getElementById('bgTopWheel').oninput = e => {
      activeBgDef = null;
      IG.state.bgType = 'color'; IG.state.bgColor = e.target.value;
      IG.requestRender();
    };
    document.getElementById('bgTopTrans').onclick = () => {
      activeBgDef = null;
      IG.state.bgType = 'transparent'; IG.pushHistory(); IG.requestRender();
      IG.showToast('Transparent PNG ON');
    };
    tray.querySelectorAll('[data-topc]').forEach(b => b.onclick = () => {
      activeBgDef = null;
      IG.state.bgType = 'color'; IG.state.bgColor = b.dataset.topc;
      IG.pushHistory(); IG.requestRender();
    });

    // Quick Ratio Switcher (Auto-reflows canvas + regenerates active BG crisply!)
    tray.querySelectorAll('[data-bqrat]').forEach(b => b.onclick = () => {
      const [w, h] = b.dataset.bqrat.split('x').map(Number);
      HUB.smartResizeCanvas(w, h, HUB.smartReflow);
      tray.querySelectorAll('[data-bqrat]').forEach(x => x.classList.toggle('active', x === b));
      IG.showToast(`Ratio: ${b.textContent} (${w}×${h})`);
    });
    document.getElementById('bgMoreRat').onclick = () => HUB.openSmartRatioModal && HUB.openSmartRatioModal();

    // Multi-Color Hue / Brightness / Flip / Edit-as-Layer Customizer
    let custDeb = null;
    const refreshActiveBg = () => {
      if (!activeBgDef) return;
      clearTimeout(custDeb);
      custDeb = setTimeout(() => applyProceduralBg(activeBgDef, false), 110);
    };
    document.getElementById('bgCustTog').onclick = () => {
      showCust = !showCust;
      document.getElementById('bgCustTog').classList.toggle('active', showCust);
      document.getElementById('bgCustWrap').style.display = showCust ? 'block' : 'none';
    };
    document.getElementById('bgHueSl').oninput = e => {
      bgCustomize.hue = Number(e.target.value);
      document.getElementById('bgHueV').textContent = bgCustomize.hue + '°';
      refreshActiveBg();
    };
    document.getElementById('bgBriSl').oninput = e => {
      bgCustomize.brightness = Number(e.target.value);
      document.getElementById('bgBriV').textContent = bgCustomize.brightness + '%';
      refreshActiveBg();
    };
    document.getElementById('bgFlipBtn').onclick = () => {
      bgCustomize.flip = !bgCustomize.flip;
      refreshActiveBg();
    };
    document.getElementById('bgResetCust').onclick = () => {
      bgCustomize = { hue: 0, brightness: 100, flip: false };
      document.getElementById('bgHueSl').value = 0; document.getElementById('bgHueV').textContent = '0°';
      document.getElementById('bgBriSl').value = 100; document.getElementById('bgBriV').textContent = '100%';
      refreshActiveBg();
    };
    document.getElementById('bgAsLayerBtn').onclick = async () => {
      if (activeBgDef) {
        await applyProceduralBg(activeBgDef, true);
      } else if (IG.state.bgType === 'image' && IG.state.bgImageSrc) {
        await IG.addImageLayerFromSrc(IG.state.bgImageSrc, 'Editable BG', 'image', { w: IG.state.width, h: IG.state.height });
      } else {
        IG.showToast('Pick a background first!');
      }
    };

    // Scroll + GO TO TOP + Load More
    gridWrap.addEventListener('scroll', () => {
      goTopBtn.classList.toggle('show', gridWrap.scrollTop > 120);
    });
    goTopBtn.onclick = () => { gridWrap.scrollTo({ top: 0, behavior: 'smooth' }); };
    loadMoreBtn.onclick = () => { visibleLimit += 24; drawGrid(false); };

    // Search, Fav, Recent, Category Tabs
    srchIn.oninput = e => { query = e.target.value.trim(); mode = 'all'; visibleLimit = 24; drawGrid(true); };
    document.getElementById('bgPkClr').onclick = () => { srchIn.value = ''; query = ''; visibleLimit = 24; drawGrid(true); };
    favBtn.onclick = () => { mode = mode === 'fav' ? 'all' : 'fav'; visibleLimit = 24; drawGrid(true); };
    recBtn.onclick = () => { mode = mode === 'rec' ? 'all' : 'rec'; visibleLimit = 24; drawGrid(true); };
    tray.querySelectorAll('#bgCatTabs .sub-tab').forEach(b => b.onclick = () => {
      cat = b.dataset.bgc; mode = 'all'; visibleLimit = 24;
      tray.querySelectorAll('#bgCatTabs .sub-tab').forEach(x => x.classList.toggle('active', x === b));
      drawGrid(true);
    });

    drawGrid(true);
    bindDone();
    return true;
  }

  /* ==================== 7. UPDATE CANVAS TAB LABEL & REGISTER PACK ==================== */
  const _prevStrip = IG.renderActionStrip;
  IG.renderActionStrip = function () {
    _prevStrip();
    if (IG.state.activeTab === 'canvas') {
      IG.actionStrip.querySelectorAll('.act-btn .lb').forEach(lb => {
        if (lb.textContent.trim() === 'Free BGs') lb.textContent = 'BGs 800+';
      });
    }
  };

  HUB.registerPack('backgrounds-pack', {
    BG_CATS,
    ALL_BGS,
    renderBackgroundToCanvas,
    applyProceduralBg,
    renderTool(toolId, tray, head, bindDone) {
      if (toolId === 'bg_free') return renderBackgroundsStudio(tray, head, bindDone);
      return false;
    }
  });

  IG.renderActionStrip();
})();
