/* IntraGraphic Pack 6A — elements-pack-1.js
 * Unified Elements & Stickers Discover Hub (Auto-links elements-pack-2.js & elements-pack-3.js)
 * Built-in Pack 1 Categories (850+ Procedural HD SVG/Canvas Stickers):
 *   - 3D Glossy Multi-Color Reaction Emojis (96 items — Blue/Red/Green/Purple/Yellow/Black/White + Glow Toggle!)
 *   - Glowing Skull, Demon & Aura Pack (75 items — Red Laser Eyes, Mind-Blown, Crown Skull, Angry Aura)
 *   - Classic & Expressive Emojis (180 items)
 *   - Social Media Logos, Play Buttons & Analytics (80 items)
 *   - Growth/Downfall Graphs & Arrows (75 items)
 *   - Paper Cuts & Torn Rip Overlays (75 items)
 *   - #Wings, #Dripping & #Neon Pack (80 items)
 *   - #Quotes, #TypeLab, #Music, #Gems & #Frames (80 items)
 *   - Cameras, Logo Shapes, Shadows, Glow & Glitch (80 items)
 * Features: "Create Your Sticker" Banner, #Hashtag Pills, Universal Search, Color/Glow Toggle,
 *           Favorites (❤️), Recent (🕒), Figentra Hub Link, Lazy-Loading, GO TO TOP
 */
(() => {
  'use strict';
  const IG = window.IG;
  const HUB = window.IG_HUB;
  if (!IG || !HUB) return;

  /* ==================== 1. STYLES ==================== */
  const elStyle = document.createElement('style');
  elStyle.textContent = `
    .el-create-banner { display:flex; align-items:center; justify-content:space-between; gap:8px; padding:8px 11px; border-radius:12px; margin-bottom:7px; border:1px solid #A855F7; background:linear-gradient(135deg,#1E1B4B,#3B0764); cursor:pointer; }
    .el-create-banner:active { transform:scale(0.99); }
    .el-create-pill { background:linear-gradient(135deg,#EC4899,#A855F7); color:#FFF; font-size:11px; font-weight:800; padding:6px 11px; border-radius:999px; white-space:nowrap; }
    .el-hash-row { display:flex; gap:5px; overflow-x:auto; padding-bottom:6px; scrollbar-width:none; }
    .el-hash-row::-webkit-scrollbar { display:none; }
    .el-hash { height:28px; padding:0 10px; border-radius:8px; border:1px solid #7C3AED; background:#151E2E; color:#E2E8F0; font-size:11px; font-weight:800; cursor:pointer; white-space:nowrap; flex-shrink:0; }
    .el-hash.active { background:#7C3AED; color:#FFF; border-color:#A855F7; }
    .el-grid-wrap { position:relative; max-height:205px; overflow-y:auto; padding-right:2px; }
    .el-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:6px; }
    .el-tile { position:relative; background:#1E293B; border:1px solid #334155; border-radius:10px; padding:5px 4px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:3px; cursor:pointer; min-height:74px; }
    .el-tile:active { border-color:#F97316; transform:scale(0.96); }
    .el-tile img { max-width:100%; max-height:46px; object-fit:contain; }
    .el-tile .el-emo { font-size:32px; line-height:1.15; }
    .el-tile span.el-lb { font-size:9px; color:#CBD5E1; text-align:center; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; width:100%; font-weight:700; }
  `;
  document.head.appendChild(elStyle);

  /* ==================== 2. SHARED ELEMENTS REGISTRY (FOR PACK 1, PACK 2 & PACK 3) ==================== */
  const svgWrap = (vb, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vb}">${body}</svg>`;
  const svgToUrl = (svg) => 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);

  // Render an Emoji or Symbol cleanly to transparent high-res PNG so user can crop/erase/shadow/resize freely
  function emojiToPngUrl(emoji, glowColor = '') {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const g = c.getContext('2d');
    if (glowColor) {
      g.shadowColor = glowColor;
      g.shadowBlur = 28;
    }
    g.font = '168px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(emoji, 128, 138);
    return c.toDataURL('image/png');
  }

  const EL_REGISTRY = {
    categories: [],
    items: [],
    addCategory(catObj) {
      if (!this.categories.find(c => c.id === catObj.id)) this.categories.push(catObj);
    },
    addItems(list) {
      list.forEach(it => this.items.push(it));
    },
    svgWrap,
    svgToUrl,
    emojiToPngUrl
  };
  window.IG_ELEMENTS_REG = EL_REGISTRY;

  /* ==================== 3. PACK 1 CATEGORIES (INCLUDING LAZY POINTERS TO PACK 2 & PACK 3) ==================== */
  const PACK1_CATS = [
    { id: 'glossy3d', label: '#3D Emojis (96)', pack: 1 },
    { id: 'skullaura', label: '#Skull/Aura (75)', pack: 1 },
    { id: 'emojis', label: '#Emoji (180)', pack: 1 },
    { id: 'social', label: '#Social/Play (80)', pack: 1 },
    { id: 'graphs', label: '#Graphs/Arrows (75)', pack: 1 },
    { id: 'papercuts', label: '#PaperCuts (75)', pack: 1 },
    { id: 'wingsneon', label: '#Wings/Drip/Neon (80)', pack: 1 },
    { id: 'quotesmusic', label: '#Quotes/Music/Gems (80)', pack: 1 },
    { id: 'camfx', label: '#Cam/Logo/FX (80)', pack: 1 },
    // Lazy-loaded from elements-pack-2.js
    { id: 'explainers', label: '#Explainers (75)', pack: 2 },
    { id: 'avatars', label: '#Avatars/Anime (80)', pack: 2 },
    { id: 'heroes', label: '#Heroes/Robots (80)', pack: 2 },
    { id: 'soldiers', label: '#Soldiers/Ancient (75)', pack: 2 },
    { id: 'flags', label: '#Flags (120+)', pack: 2 },
    { id: 'money', label: '#Money/Crypto (80)', pack: 2 },
    { id: 'religion', label: '#Religion/Fest (80)', pack: 2 },
    // Lazy-loaded from elements-pack-3.js
    { id: 'fashion', label: '#Fashion/Dress (100)', pack: 3 },
    { id: 'facekit', label: '#Beard/Lens/Jewel (80)', pack: 3 },
    { id: 'food', label: '#Food/Grocery (100)', pack: 3 },
    { id: 'animals', label: '#Animals/Dino (100)', pack: 3 },
    { id: 'nature', label: '#Nature/Wonders (80)', pack: 3 },
    { id: 'home', label: '#Home/Vehicles (80)', pack: 3 },
    { id: 'kids', label: '#Kids/Sports (100)', pack: 3 }
  ];
  PACK1_CATS.forEach(c => EL_REGISTRY.addCategory(c));

  /* ==================== 4. BUILD PACK 1 ITEMS (821+ UNIQUE STICKERS) ==================== */
  function buildPack1Items() {
    const out = [];
    let uidN = 1;
    const addSvg = (cat, name, vb, body, tags = '') => {
      out.push({ id: `el1_${uidN++}`, cat, name, tags: (name + ' ' + cat + ' ' + tags).toLowerCase(), kind: 'svg', svg: svgWrap(vb, body) });
    };
    const addEmo = (cat, name, emoji, tags = '') => {
      out.push({ id: `el1_${uidN++}`, cat, name, tags: (name + ' ' + cat + ' ' + tags).toLowerCase(), kind: 'emoji', emoji });
    };

    // --- A. 3D GLOSSY MULTI-COLOR REACTION EMOJIS (8 Colors × 12 Expressions = 96 Items!) ---
    const orbColors = [
      ['Blue', '#60A5FA', '#2563EB', '#1E3A8A'],
      ['Red', '#F87171', '#DC2626', '#7F1D1D'],
      ['Green', '#4ADE80', '#16A34A', '#14532D'],
      ['Purple', '#C084FC', '#9333EA', '#4C1D95'],
      ['Yellow', '#FEF08A', '#EAB308', '#A16207'],
      ['Black', '#64748B', '#1E293B', '#020617'],
      ['White', '#FFFFFF', '#CBD5E1', '#64748B'],
      ['Cyan', '#67E8F9', '#06B6D4', '#164E63']
    ];
    const orbExprs = [
      ['Shush Quiet', (gid) => `<ellipse cx="62" cy="70" rx="14" ry="10" fill="#FFF"/><ellipse cx="102" cy="70" rx="14" ry="10" fill="#FFF"/><circle cx="64" cy="72" r="5" fill="#0F172A"/><circle cx="100" cy="72" r="5" fill="#0F172A"/><path d="M48 56 Q62 50 74 58 M90 58 Q102 50 116 56" stroke="#0F172A" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="82" cy="100" rx="10" ry="7" fill="#991B1B"/><rect x="75" y="88" width="14" height="44" rx="7" fill="#F8FAFC" stroke="#475569" stroke-width="3"/><circle cx="82" cy="130" r="14" fill="#F8FAFC" stroke="#475569" stroke-width="3"/>`],
      ['Cool Shades', () => `<rect x="34" y="54" width="44" height="28" rx="8" fill="#0F172A" stroke="#CBD5E1" stroke-width="3"/><rect x="86" y="54" width="44" height="28" rx="8" fill="#0F172A" stroke="#CBD5E1" stroke-width="3"/><line x1="78" y1="64" x2="86" y2="64" stroke="#CBD5E1" stroke-width="4"/><line x1="42" y1="60" x2="54" y2="74" stroke="#FFF" stroke-opacity="0.35" stroke-width="3"/><path d="M58 106 Q82 122 108 102" stroke="#0F172A" stroke-width="6" fill="none" stroke-linecap="round"/>`],
      ['Attitude Smirk', () => `<path d="M42 54 L74 62 M122 54 L90 62" stroke="#0F172A" stroke-width="6" stroke-linecap="round"/><ellipse cx="60" cy="72" rx="12" ry="9" fill="#FFF"/><ellipse cx="104" cy="72" rx="12" ry="9" fill="#FFF"/><circle cx="62" cy="72" r="5" fill="#0F172A"/><circle cx="106" cy="72" r="5" fill="#0F172A"/><path d="M56 106 Q86 116 112 96" stroke="#0F172A" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M48 30 L64 16 L82 28 L100 16 L116 30 Z" fill="#FACC15" stroke="#78350F" stroke-width="3"/>`],
      ['Shocked Scream', () => `<circle cx="58" cy="64" r="18" fill="#FFF" stroke="#0F172A" stroke-width="3"/><circle cx="106" cy="64" r="18" fill="#FFF" stroke="#0F172A" stroke-width="3"/><circle cx="60" cy="66" r="8" fill="#0F172A"/><circle cx="104" cy="66" r="8" fill="#0F172A"/><ellipse cx="82" cy="112" rx="22" ry="26" fill="#7F1D1D" stroke="#0F172A" stroke-width="4"/><ellipse cx="82" cy="126" rx="13" ry="8" fill="#F43F5E"/>`],
      ['Fire Punch', () => `<path d="M42 52 L74 64 M122 52 L90 64" stroke="#0F172A" stroke-width="7" stroke-linecap="round"/><ellipse cx="60" cy="70" rx="12" ry="9" fill="#FFF"/><ellipse cx="104" cy="70" rx="12" ry="9" fill="#FFF"/><circle cx="63" cy="70" r="5" fill="#0F172A"/><circle cx="101" cy="70" r="5" fill="#0F172A"/><rect x="52" y="94" width="60" height="24" rx="10" fill="#FFF" stroke="#0F172A" stroke-width="4"/><line x1="52" y1="106" x2="112" y2="106" stroke="#0F172A" stroke-width="3"/><path d="M10 112 Q18 68 38 84 Q48 64 56 96 Q44 134 14 126 Z" fill="#F97316"/><circle cx="32" cy="108" r="18" fill="#F8FAFC" stroke="#475569" stroke-width="3"/>`],
      ['Crying Loud', () => `<path d="M44 58 L70 50 M120 58 L94 50" stroke="#0F172A" stroke-width="5" stroke-linecap="round"/><ellipse cx="60" cy="70" rx="13" ry="11" fill="#FFF"/><ellipse cx="104" cy="70" rx="13" ry="11" fill="#FFF"/><circle cx="60" cy="72" r="5" fill="#0F172A"/><circle cx="104" cy="72" r="5" fill="#0F172A"/><path d="M46 78 Q36 94 48 104 M118 78 Q128 94 116 104" stroke="#38BDF8" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M56 116 Q82 88 108 116 Q82 134 56 116 Z" fill="#7F1D1D" stroke="#0F172A" stroke-width="4"/>`],
      ['Double Thumbs Up', () => `<ellipse cx="60" cy="68" rx="12" ry="12" fill="#FFF"/><ellipse cx="104" cy="68" rx="12" ry="12" fill="#FFF"/><circle cx="60" cy="68" r="6" fill="#0F172A"/><circle cx="104" cy="68" r="6" fill="#0F172A"/><path d="M56 98 Q82 120 108 98" stroke="#0F172A" stroke-width="6" fill="none" stroke-linecap="round"/><rect x="8" y="84" width="24" height="32" rx="10" fill="#F8FAFC" stroke="#475569" stroke-width="3"/><rect x="132" y="84" width="24" height="32" rx="10" fill="#F8FAFC" stroke="#475569" stroke-width="3"/>`],
      ['Star Eyes Grin', () => `<polygon points="56,46 62,60 76,62 65,71 68,85 56,77 44,85 47,71 36,62 50,60" fill="#FACC15" stroke="#78350F" stroke-width="2.5"/><polygon points="108,46 114,60 128,62 117,71 120,85 108,77 96,85 99,71 88,62 102,60" fill="#FACC15" stroke="#78350F" stroke-width="2.5"/><path d="M46 96 Q82 134 118 96 Z" fill="#FFFFFF" stroke="#0F172A" stroke-width="4"/>`],
      ['Angry Thumbs Dn', () => `<path d="M44 52 L74 64 M120 52 L90 64" stroke="#0F172A" stroke-width="7" stroke-linecap="round"/><circle cx="60" cy="70" r="7" fill="#0F172A"/><circle cx="104" cy="70" r="7" fill="#0F172A"/><path d="M62 110 Q82 96 102 110" stroke="#0F172A" stroke-width="6" fill="none" stroke-linecap="round"/><rect x="8" y="74" width="24" height="38" rx="10" fill="#F8FAFC" stroke="#475569" stroke-width="3"/>`],
      ['Laughing Tears', () => `<path d="M46 66 Q60 54 74 66 M90 66 Q104 54 118 66" stroke="#0F172A" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M46 92 Q82 136 118 92 Z" fill="#FFFFFF" stroke="#0F172A" stroke-width="4"/><circle cx="38" cy="78" r="8" fill="#38BDF8"/><circle cx="126" cy="78" r="8" fill="#38BDF8"/>`],
      ['Money Rich', () => `<circle cx="58" cy="68" r="14" fill="#FFF"/><circle cx="106" cy="68" r="14" fill="#FFF"/><text x="58" y="75" text-anchor="middle" font-size="18" font-weight="900" fill="#16A34A">$</text><text x="106" y="75" text-anchor="middle" font-size="18" font-weight="900" fill="#16A34A">$</text><path d="M52 98 Q82 128 112 98 Z" fill="#7F1D1D" stroke="#0F172A" stroke-width="4"/><rect x="6" y="74" width="26" height="40" rx="4" fill="#22C55E" stroke="#14532D" stroke-width="2"/><rect x="132" y="74" width="26" height="40" rx="4" fill="#22C55E" stroke="#14532D" stroke-width="2"/>`],
      ['Devious Evil', () => `<path d="M42 56 Q62 46 76 66 M122 56 Q102 46 88 66" stroke="#0F172A" stroke-width="6" fill="none"/><ellipse cx="60" cy="70" rx="14" ry="10" fill="#FFF"/><ellipse cx="104" cy="70" rx="14" ry="10" fill="#FFF"/><circle cx="64" cy="70" r="5" fill="#0F172A"/><circle cx="100" cy="70" r="5" fill="#0F172A"/><path d="M48 96 Q82 126 116 96" stroke="#0F172A" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M56 102 L108 102" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>`]
    ];
    orbColors.forEach(([cn, hi, mid, dk], ci) => {
      orbExprs.forEach(([en, faceFn], ei) => {
        const gid = `g3d_${ci}_${ei}`;
        const body = `<defs><radialGradient id="${gid}" cx="35%" cy="28%" r="70%"><stop offset="0%" stop-color="${hi}"/><stop offset="55%" stop-color="${mid}"/><stop offset="100%" stop-color="${dk}"/></radialGradient></defs>
          <circle cx="82" cy="82" r="68" fill="url(#${gid})" stroke="${dk}" stroke-width="3"/>
          <ellipse cx="60" cy="42" rx="28" ry="14" fill="#FFFFFF" opacity="0.34" transform="rotate(-18 60 42)"/>
          ${faceFn(gid)}`;
        addSvg('glossy3d', `${cn} ${en}`, '164 164', body, '3d glossy emoji reaction ' + cn);
      });
    });

    // --- B. GLOWING SKULL, DEMON & ANGRY AURA PACK (75 Items) ---
    const skullPalettes = [
      ['White', '#F8FAFC', '#CBD5E1', '#EF4444'],
      ['Dark', '#334155', '#0F172A', '#EF4444'],
      ['Gold', '#FEF08A', '#D97706', '#F97316'],
      ['Cyan', '#CFFAFE', '#06B6D4', '#22D3EE'],
      ['Crimson', '#FCA5A5', '#DC2626', '#FEF08A'],
      ['Purple', '#E9D5FF', '#9333EA', '#EC4899'],
      ['Toxic', '#BBF7D0', '#16A34A', '#4ADE80'],
      ['Orange', '#FED7AA', '#EA580C', '#FACC15'],
      ['Shadow', '#1E293B', '#020617', '#F43F5E'],
      ['Ice', '#E0F2FE', '#38BDF8', '#FFFFFF'],
      ['Flame', '#FEF9C3', '#EF4444', '#FACC15'],
      ['Pink', '#FCE7F3', '#EC4899', '#F472B6'],
      ['Steel', '#E2E8F0', '#475569', '#38BDF8'],
      ['Neon', '#F0FDF4', '#22C55E', '#A855F7'],
      ['Blood', '#FEE2E2', '#991B1B', '#EF4444']
    ];
    const skullModes = [
      ['Laser Eyes Skull', 'laser'],
      ['Mind Blown Skull', 'boom'],
      ['Crown King Skull', 'crown'],
      ['Demon Horns Aura', 'horns'],
      ['Angry Fire Aura', 'angry']
    ];
    skullPalettes.forEach(([pn, s1, s2, eyeCol], si) => {
      skullModes.forEach(([mn, mode], mi) => {
        const gid = `sk_${si}_${mi}`;
        let body = `<defs><radialGradient id="${gid}"><stop offset="0%" stop-color="${s1}"/><stop offset="100%" stop-color="${s2}"/></radialGradient><filter id="gl_${gid}"><feGaussianBlur stdDeviation="4"/></filter></defs>`;
        if (mode === 'horns') {
          body += `<path d="M24 72 Q12 24 48 16 Q38 42 54 58 Z" fill="${eyeCol}" stroke="#000" stroke-width="3"/><path d="M136 72 Q148 24 112 16 Q122 42 106 58 Z" fill="${eyeCol}" stroke="#000" stroke-width="3"/>`;
        } else if (mode === 'angry') {
          body += `<path d="M80 8 Q115 36 128 84 Q142 126 80 152 Q18 126 32 84 Q45 36 80 8 Z" fill="${eyeCol}" opacity="0.45" filter="url(#gl_${gid})"/>`;
        } else if (mode === 'boom') {
          body += `<path d="M40 52 Q28 24 58 20 Q80 4 102 20 Q132 24 120 52 Z" fill="${eyeCol}" opacity="0.85"/><circle cx="80" cy="34" r="22" fill="${s1}" opacity="0.65"/>`;
        } else if (mode === 'crown') {
          body += `<polygon points="40,46 48,14 66,32 80,10 94,32 112,14 120,46" fill="#FACC15" stroke="#78350F" stroke-width="3"/>`;
        }
        // Skull head + jaw
        body += `<ellipse cx="80" cy="84" rx="48" ry="44" fill="url(#${gid})" stroke="#0F172A" stroke-width="4"/>
          <rect x="52" y="114" width="56" height="28" rx="10" fill="url(#${gid})" stroke="#0F172A" stroke-width="4"/>
          <line x1="66" y1="118" x2="66" y2="140" stroke="#0F172A" stroke-width="3"/><line x1="80" y1="118" x2="80" y2="140" stroke="#0F172A" stroke-width="3"/><line x1="94" y1="118" x2="94" y2="140" stroke="#0F172A" stroke-width="3"/>
          <circle cx="62" cy="84" r="13" fill="#0F172A"/><circle cx="98" cy="84" r="13" fill="#0F172A"/>
          <polygon points="80,94 74,108 86,108" fill="#0F172A"/>`;
        if (mode === 'laser' || mode === 'angry' || mode === 'horns') {
          body += `<circle cx="62" cy="84" r="7" fill="${eyeCol}" filter="url(#gl_${gid})"/><circle cx="98" cy="84" r="7" fill="${eyeCol}" filter="url(#gl_${gid})"/>
            <line x1="12" y1="84" x2="148" y2="84" stroke="${eyeCol}" stroke-width="4" opacity="0.7" filter="url(#gl_${gid})"/>
            <circle cx="62" cy="84" r="3.5" fill="#FFFFFF"/><circle cx="98" cy="84" r="3.5" fill="#FFFFFF"/>`;
        }
        addSvg('skullaura', `${pn} ${mn}`, '160 160', body, 'skull aura demon angry troll glowing');
      });
    });

    // --- C. 180 CLASSIC & VIRAL EMOJIS ---
    const emojiList = [
      ['Smile','😀'],['Grin','😁'],['Laugh Tears','😂'],['ROFL','🤣'],['Warm Smile','😊'],['Angel','😇'],['Wink','😉'],['Heart Eyes','😍'],
      ['Star Struck','🤩'],['Kiss','😘'],['Yum','😋'],['Tongue','😜'],['Zany','🤪'],['Money Face','🤑'],['Hug','🤗'],['Shush','🤫'],
      ['Thinking','🤔'],['Zip Mouth','🤐'],['Raised Brow','🤨'],['Neutral','😐'],['Smirk','😏'],['Unamused','😒'],['Roll Eyes','🙄'],['Grimace','😬'],
      ['Relieved','😌'],['Pensive','😔'],['Sleepy','😪'],['Drool','🤤'],['Sleeping','😴'],['Mask','😷'],['Hot','🥵'],['Cold','🥶'],
      ['Dizzy','😵'],['Mind Blown','🤯'],['Cowboy','🤠'],['Party','🥳'],['Disguise','🥸'],['Sunglasses','😎'],['Nerd','🤓'],['Monocle','🧐'],
      ['Confused','😕'],['Worried','😟'],['Frown','🙁'],['Open Mouth','😮'],['Hushed','😯'],['Astonished','😲'],['Flushed','😳'],['Pleading','🥺'],
      ['Cry','😢'],['Sob','😭'],['Scream','😱'],['Sweat','😓'],['Angry','😠'],['Rage','😡'],['Swear','🤬'],['Devil','😈'],
      ['Imp','👿'],['Skull','💀'],['Crossbones','☠️'],['Clown','🤡'],['Ogre','👹'],['Ghost','👻'],['Alien','👽'],['Robot','🤖'],
      ['Poop','💩'],['Cat Joy','😹'],['Heart Cat','😻'],['See No Evil','🙈'],['Hear No Evil','🙉'],['Speak No Evil','🙊'],['Red Heart','❤️'],['Orange Heart','🧡'],
      ['Yellow Heart','💛'],['Green Heart','💚'],['Blue Heart','💙'],['Purple Heart','💜'],['Black Heart','🖤'],['White Heart','🤍'],['Broken Heart','💔'],['Sparkle Heart','💖'],
      ['Fire Heart','❤️‍🔥'],['100','💯'],['Anger','💢'],['Boom','💥'],['Dizzy Star','💫'],['Sweat Drops','💦'],['Dash','💨'],['Speech','💬'],
      ['Wave','👋'],['Raised Hand','✋'],['OK Hand','👌'],['Pinch','🤌'],['Victory','✌️'],['Crossed','🤞'],['Love You','🤟'],['Rock On','🤘'],
      ['Call Me','🤙'],['Point Left','👈'],['Point Right','👉'],['Point Up','👆'],['Point Down','👇'],['Thumbs Up','👍'],['Thumbs Down','👎'],['Fist','✊'],
      ['Punch','👊'],['Clap','👏'],['Raise Hands','🙌'],['Folded Hands','🙏'],['Handshake','🤝'],['Muscle','💪'],['Brain','🧠'],['Eyes','👀'],
      ['Eye','👁️'],['Lips','👄'],['Crown','👑'],['Ring','💍'],['Gem','💎'],['Lipstick','💄'],['Fire','🔥'],['Sparkles','✨'],
      ['Star','⭐'],['Glow Star','🌟'],['Lightning','⚡'],['Sun','☀️'],['Moon','🌙'],['Rainbow','🌈'],['Cloud','☁️'],['Rain','🌧️'],
      ['Snow','❄️'],['Rose','🌹'],['Sunflower','🌻'],['Hibiscus','🌺'],['Lotus','🪷'],['Cherry','🌸'],['Four Leaf','🍀'],['Trophy','🏆'],
      ['Gold Medal','🥇'],['Silver Medal','🥈'],['Bronze Medal','🥉'],['Soccer','⚽'],['Cricket','🏏'],['Basketball','🏀'],['Target','🎯'],['Game','🎮'],
      ['Music','🎵'],['Notes','🎶'],['Mic','🎤'],['Headphones','🎧'],['Guitar','🎸'],['Drum','🥁'],['Camera','📷'],['Video','🎥'],
      ['Clapper','🎬'],['TV','📺'],['Phone','📱'],['Laptop','💻'],['Money Bag','💰'],['Dollar','💵'],['Rupee','🪙'],['Chart Up','📈'],
      ['Chart Down','📉'],['Rocket','🚀'],['Car','🚗'],['Bike','🏍️'],['Plane','✈️'],['Gift','🎁'],['Balloon','🎈'],['Cake','🎂'],
      ['Party Popper','🎉'],['Confetti','🎊'],['Diya','🪔'],['Bell','🔔'],['Warning','⚠️'],['Check','✅'],['Cross','❌'],['Question','❓'],
      ['Exclaim','❗'],['India Flag','🇮🇳'],['USA Flag','🇺🇸'],['UK Flag','🇬🇧']
    ];
    emojiList.forEach(([nm, em]) => addEmo('emojis', nm, em, 'emoji sticker face reaction'));

    // --- D. SOCIAL MEDIA LOGOS, PLAY BUTTONS & ANALYTICS CARDS (80 Items) ---
    const socBrands = [
      ['YouTube', '#FF0000', '#991B1B', '<polygon points="48,36 48,64 74,50" fill="#FFF"/>'],
      ['Instagram', '#E1306C', '#833AB4', '<rect x="32" y="32" width="36" height="36" rx="10" fill="none" stroke="#FFF" stroke-width="5"/><circle cx="50" cy="50" r="9" fill="none" stroke="#FFF" stroke-width="4"/><circle cx="62" cy="39" r="2.5" fill="#FFF"/>'],
      ['Facebook', '#1877F2', '#1E3A8A', '<text x="50" y="72" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="60" fill="#FFF">f</text>'],
      ['WhatsApp', '#25D366', '#15803D', '<circle cx="50" cy="48" r="20" fill="none" stroke="#FFF" stroke-width="5"/><polygon points="34,62 30,74 44,68" fill="#FFF"/><path d="M43 42 Q47 52 57 55" stroke="#FFF" stroke-width="4" fill="none" stroke-linecap="round"/>'],
      ['Telegram', '#229ED9', '#0369A1', '<polygon points="28,50 72,32 62,68 48,56" fill="#FFF"/>'],
      ['X / Social', '#0F172A', '#000000', '<text x="50" y="68" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="48" fill="#FFF">𝕏</text>'],
      ['Play Silver', '#E2E8F0', '#64748B', '<polygon points="44,36 44,64 68,50" fill="#0F172A"/>'],
      ['Play Gold', '#FEF08A', '#B45309', '<polygon points="44,36 44,64 68,50" fill="#451A03"/>'],
      ['Play Diamond', '#BAE6FD', '#0284C7', '<polygon points="44,36 44,64 68,50" fill="#FFFFFF"/>'],
      ['Live Stream', '#DC2626', '#7F1D1D', '<circle cx="34" cy="50" r="7" fill="#FEF08A"/><text x="58" y="57" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="22" fill="#FFF">LIVE</text>']
    ];
    const socShapes = [
      ['Circle 3D', (c1, c2, ic, id) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs><circle cx="50" cy="50" r="44" fill="url(#${id})" stroke="#FFF" stroke-width="3"/>${ic}`],
      ['Rounded Sq', (c1, c2, ic, id) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs><rect x="8" y="8" width="84" height="84" rx="22" fill="url(#${id})" stroke="#FFF" stroke-width="3"/>${ic}`],
      ['Crowned VIP', (c1, c2, ic, id) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs><rect x="10" y="22" width="80" height="70" rx="18" fill="url(#${id})"/><polygon points="28,24 34,6 50,18 66,6 72,24" fill="#FACC15" stroke="#78350F" stroke-width="2"/><g transform="translate(0,8)">${ic}</g>`],
      ['Neon Outline', (c1, c2, ic) => `<rect x="8" y="8" width="84" height="84" rx="22" fill="#0F172A" stroke="${c1}" stroke-width="5"/>${ic}`],
      ['Cracked Split', (c1, c2, ic) => `<rect x="8" y="8" width="84" height="84" rx="20" fill="${c1}"/>${ic}<polyline points="50,6 44,32 56,52 46,74 52,94" fill="none" stroke="#000" stroke-width="6"/>`],
      ['Dark Pill', (c1, c2, ic) => `<rect x="4" y="16" width="92" height="68" rx="34" fill="#0F172A" stroke="${c1}" stroke-width="4"/>${ic}`]
    ];
    socBrands.forEach(([bn, c1, c2, ic], bi) => {
      socShapes.forEach(([sn, fn], si) => {
        addSvg('social', `${bn} ${sn}`, '100 100', fn(c1, c2, ic, `sb_${bi}_${si}`), 'social media logo play button ' + bn);
      });
    });
    // + 20 Analytics, Views, Subscribe, Follow & Revenue Cards (60 + 20 = 80!)
    const creatorCards = [
      ['Views 4.8M', '#0F172A', '#22C55E', 'Views', '4.8M ▲'],
      ['Views 341K', '#0F172A', '#22C55E', 'Views', '341,083 ↑'],
      ['Views 0 Low', '#18181B', '#EF4444', 'Views', '0 ↓'],
      ['Subs +127K', '#052E16', '#4ADE80', 'Subscribers', '+127K'],
      ['Revenue $1000', '#FFFFFF', '#16A34A', 'Est. Revenue', '$1,000 ↑'],
      ['Revenue ₹50K', '#0F172A', '#FACC15', 'Monthly', '₹50,000+'],
      ['Before Card', '#450A0A', '#EF4444', 'BEFORE', '122 Views'],
      ['After Card', '#052E16', '#22C55E', 'AFTER', '300K Views'],
      ['Toggle ON', '#16A34A', '#FFFFFF', 'SETTINGS', 'ON ●'],
      ['Toggle OFF', '#334155', '#EF4444', 'SETTINGS', '● OFF'],
      ['Subscribe Red', '#DC2626', '#FFFFFF', '🔔', 'SUBSCRIBE'],
      ['Follow Blue', '#2563EB', '#FFFFFF', '+ ', 'FOLLOW ME'],
      ['Like & Share', '#0F172A', '#38BDF8', '👍 ❤️', 'LIKE & SHARE'],
      ['Verified Pro', '#1D4ED8', '#FFFFFF', '✓', 'VERIFIED'],
      ['Trending #1', '#EA580C', '#FEF08A', '🔥', 'TRENDING #1'],
      ['New Video', '#7C3AED', '#FFFFFF', '▶', 'NEW VIDEO'],
      ['100K Plaque', '#CBD5E1', '#0F172A', '▶', '100K SUBS'],
      ['1M Gold Plaque', '#FACC15', '#451A03', '▶', '1M GOLD'],
      ['DM For Order', '#EC4899', '#FFFFFF', '📩', 'DM ORDER'],
      ['Link In Bio', '#0F172A', '#FACC15', '🔗', 'LINK IN BIO']
    ];
    creatorCards.forEach(([nm, bg, fg, top, main]) => {
      const b = `<rect x="6" y="8" width="228" height="84" rx="16" fill="${bg}" stroke="${fg}" stroke-width="4"/>
        <text x="120" y="34" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="16" fill="${fg}" opacity="0.85">${top}</text>
        <text x="120" y="72" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="30" fill="${fg}">${main}</text>`;
      addSvg('social', nm, '240 100', b, 'analytics views revenue subscribe card');
    });

    // --- E. GROWTH/DOWNFALL GRAPHS & ARROWS (75 Items) ---
    const arrowCols = [['Green','#22C55E','#14532D'], ['Red','#EF4444','#7F1D1D'], ['Yellow','#FACC15','#78350F'], ['White','#FFFFFF','#0F172A'], ['Cyan','#22D3EE','#083344'], ['Orange','#F97316','#7C2D12'], ['Purple','#A855F7','#3B0764'], ['Pink','#EC4899','#500724'], ['Blue','#3B82F6','#1E3A8A'], ['Gold','#F59E0B','#451A03'], ['Lime','#84CC16','#1A2E05'], ['Crimson','#E11D48','#4C0519'], ['Teal','#14B8A6','#042F2E'], ['Silver','#CBD5E1','#1E293B'], ['Black','#0F172A','#FFFFFF']];
    const graphShapes = [
      ['Growth Line', (c1, c2) => `<polyline points="14,126 52,98 78,108 118,58 142,68 180,22" fill="none" stroke="${c1}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><polygon points="184,18 154,22 178,46" fill="${c1}"/>`],
      ['Downfall Line', (c1, c2) => `<polyline points="14,26 56,56 82,42 122,94 146,82 180,126" fill="none" stroke="${c1}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><polygon points="184,130 156,126 180,102" fill="${c1}"/>`],
      ['Bar Chart Up', (c1, c2) => `<rect x="20" y="96" width="24" height="36" rx="4" fill="${c1}" stroke="${c2}" stroke-width="2"/><rect x="56" y="74" width="24" height="58" rx="4" fill="${c1}" stroke="${c2}" stroke-width="2"/><rect x="92" y="52" width="24" height="80" rx="4" fill="${c1}" stroke="${c2}" stroke-width="2"/><rect x="128" y="26" width="24" height="106" rx="4" fill="${c1}" stroke="${c2}" stroke-width="2"/>`],
      ['Curved Arrow', (c1, c2) => `<path d="M22,118 Q62,24 148,56 L138,24 L184,68 L128,96 L140,72 Q72,56 36,126 Z" fill="${c1}" stroke="${c2}" stroke-width="4" stroke-linejoin="round"/>`],
      ['3D Check/Circle', (c1, c2) => `<circle cx="100" cy="75" r="56" fill="${c1}" stroke="${c2}" stroke-width="6"/><path d="M72,76 L92,96 L130,54" fill="none" stroke="#FFFFFF" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`]
    ];
    arrowCols.forEach(([cn, c1, c2]) => {
      graphShapes.forEach(([gn, fn]) => {
        addSvg('graphs', `${cn} ${gn}`, '200 150', fn(c1, c2), 'graph arrow growth downfall check');
      });
    });

    // --- F. PAPER CUTS & TORN RIP PNG STICKERS (75 Items) ---
    const ripCols = [['White','#FFFFFF','#CBD5E1'], ['Cream','#FAF3E6','#D6B88D'], ['Black','#0F172A','#334155'], ['Red','#DC2626','#7F1D1D'], ['Yellow','#FACC15','#CA8A04'], ['Blue','#2563EB','#1E3A8A'], ['Green','#16A34A','#14532D'], ['Pink','#EC4899','#831843'], ['Kraft','#C69258','#78350F'], ['Grey','#94A3B8','#334155'], ['Purple','#7C3AED','#3B0764'], ['Orange','#F97316','#9A3412'], ['Cyan','#06B6D4','#164E63'], ['Gold','#FDE047','#A16207'], ['Newsprint','#E7E5E4','#57534E']];
    const ripTypes = [
      ['Horiz Strip', (c1, c2) => `<path d="M0,26 L20,18 L40,28 L65,16 L90,26 L120,15 L150,27 L180,18 L210,26 L240,18 L240,86 L210,94 L180,82 L150,96 L120,84 L90,94 L65,82 L40,94 L20,84 L0,92 Z" fill="${c1}" stroke="${c2}" stroke-width="3"/>`],
      ['Top Rip Edge', (c1, c2) => `<path d="M0,0 L240,0 L240,68 L215,78 L190,62 L162,80 L134,64 L106,82 L78,64 L50,78 L24,62 L0,76 Z" fill="${c1}" stroke="${c2}" stroke-width="3"/>`],
      ['Wall Tear Hole', (c1, c2) => `<path d="M60,18 L92,8 L128,22 L176,12 L208,42 L224,78 L196,102 L154,112 L112,100 L68,112 L28,88 L16,52 L44,34 Z" fill="${c1}" stroke="${c2}" stroke-width="4"/><path d="M74,30 L102,22 L134,34 L168,28 L190,52 L198,74 L176,88 L142,96 L104,86 L74,94 L46,76 L40,54 Z" fill="#09090B"/>`],
      ['Corner Note Tape', (c1, c2) => `<rect x="24" y="20" width="192" height="82" fill="${c1}" stroke="${c2}" stroke-width="3"/><rect x="86" y="6" width="68" height="22" fill="#FEF08A" opacity="0.85" transform="rotate(-4 120 17)"/>`],
      ['Cut Mark Slash', (c1, c2) => `<polygon points="10,96 226,12 234,26 18,110" fill="${c1}" stroke="${c2}" stroke-width="3"/><polygon points="24,104 218,32 222,40 28,112" fill="${c2}" opacity="0.65"/>`]
    ];
    ripCols.forEach(([cn, c1, c2]) => {
      ripTypes.forEach(([rn, fn]) => {
        addSvg('papercuts', `${cn} ${rn}`, '240 120', fn(c1, c2), 'paper cut torn rip sticker wall');
      });
    });

    // --- G. #WINGS, #DRIPPING & #NEON PACK (80 Items) ---
    const fxCols = [['White','#FFFFFF','#CBD5E1'], ['Gold','#FEF08A','#D97706'], ['Neon Pink','#F472B6','#EC4899'], ['Neon Cyan','#67E8F9','#06B6D4'], ['Fire Red','#FCA5A5','#DC2626'], ['Electric Purple','#E9D5FF','#9333EA'], ['Matrix Green','#BBF7D0','#22C55E'], ['Royal Blue','#93C5FD','#2563EB'], ['Sunset Orange','#FED7AA','#F97316'], ['Black Dark','#334155','#020617'], ['Yellow','#FEF9C3','#EAB308'], ['Rose','#FFE4E6','#E11D48'], ['Teal','#CCFBF1','#14B8A6'], ['Lime','#ECFCCB','#84CC16'], ['Crimson','#FECDD3','#9F1239'], ['Indigo','#E0E7FF','#4F46E5']];
    const wnShapes = [
      ['Angel Wings', (c1, c2) => `<path d="M96,86 Q56,20 10,32 Q24,58 46,66 Q22,68 16,84 Q42,88 58,86 Q34,96 32,110 Q66,112 94,96 Z" fill="${c1}" stroke="${c2}" stroke-width="3"/><path d="M104,86 Q144,20 190,32 Q176,58 154,66 Q178,68 184,84 Q158,88 142,86 Q166,96 168,110 Q134,112 106,96 Z" fill="${c1}" stroke="${c2}" stroke-width="3"/>`],
      ['Demon Wings', (c1, c2) => `<path d="M96,80 L48,22 L12,56 L36,78 L24,104 L62,92 L78,114 Z" fill="${c2}" stroke="${c1}" stroke-width="3"/><path d="M104,80 L152,22 L188,56 L164,78 L176,104 L138,92 L122,114 Z" fill="${c2}" stroke="${c1}" stroke-width="3"/>`],
      ['Paint Drip', (c1, c2) => `<path d="M10,16 L190,16 L190,52 Q176,52 174,88 Q172,102 162,102 Q152,102 150,64 Q142,52 132,64 L130,118 Q128,132 116,132 Q104,132 102,114 L100,66 Q88,56 80,72 L78,96 Q76,108 66,108 Q56,108 54,74 Q42,54 32,76 L30,114 Q28,124 20,124 Q10,124 10,104 Z" fill="${c2}" stroke="${c1}" stroke-width="3"/>`],
      ['Neon Ring', (c1, c2) => `<circle cx="100" cy="75" r="56" fill="none" stroke="${c2}" stroke-width="10"/><circle cx="100" cy="75" r="56" fill="none" stroke="${c1}" stroke-width="4"/>`],
      ['Neon Crown/Bolt', (c1, c2) => `<polygon points="112,8 54,80 96,80 84,142 146,66 104,66" fill="${c1}" stroke="${c2}" stroke-width="4"/>`]
    ];
    fxCols.forEach(([cn, c1, c2]) => {
      wnShapes.forEach(([sn, fn]) => {
        addSvg('wingsneon', `${cn} ${sn}`, '200 150', fn(c1, c2), 'wings dripping neon brush glow');
      });
    });

    // --- H. #QUOTES, #TYPELAB, #MUSIC, #GEMS & #FRAMES (80 Items) ---
    const quoteWords = [
      'Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday','Good Vibes',
      'New Post','Aesthetic','Love Yourself','Stay Strong','Dream Big','Blessed','Memories','Travel',
      'Music On','Weekend','Coffee Time','Self Care','King','Queen','Legend','Official',
      'शुभ दिन','ज़िंदगी','सुकून','यादें','दोस्ती','प्यार','जीत','सपने'
    ];
    const qColors = [['#FACC15','#0F172A'], ['#EC4899','#FFFFFF'], ['#22D3EE','#0F172A'], ['#FFFFFF','#0F172A']];
    quoteWords.forEach((w, i) => {
      const [bg, fg] = qColors[i % qColors.length];
      const b = i % 2 === 0
        ? `<rect x="8" y="18" width="224" height="64" rx="32" fill="${bg}" stroke="#FFF" stroke-width="3"/><text x="120" y="60" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="28" fill="${fg}">${w}</text>`
        : `<text x="120" y="64" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-weight="700" font-size="38" fill="${bg}" stroke="#000" stroke-width="2" paint-order="stroke">${w}</text>`;
      addSvg('quotesmusic', `Quote: ${w}`, '240 100', b, 'quotes text typelab word sticker');
    });
    // 16 Music Stickers + 16 Gems/Crystals + 16 Taped Polaroid/Film Frames = 48 + 32 = 80!
    const gemCols = ['#EF4444','#3B82F6','#22C55E','#A855F7','#FACC15','#22D3EE','#EC4899','#F8FAFC'];
    gemCols.forEach((col, i) => {
      addSvg('quotesmusic', `Gem Crystal ${i+1}`, '120 120', `<polygon points="60,8 106,42 90,108 30,108 14,42" fill="${col}" stroke="#FFF" stroke-width="3"/><polygon points="60,8 82,42 60,108 38,42" fill="#FFFFFF" opacity="0.28"/>`, 'gem diamond crystal jewel');
      addSvg('quotesmusic', `Diamond Cut ${i+1}`, '120 120', `<polygon points="28,24 92,24 112,50 60,108 8,50" fill="${col}" stroke="#FFF" stroke-width="3"/><line x1="8" y1="50" x2="112" y2="50" stroke="#FFF" stroke-width="2"/>`, 'diamond crystal gem');
      addSvg('quotesmusic', `Music Note ${i+1}`, '120 120', `<path d="M44,88 L44,24 L96,14 L96,76" fill="none" stroke="${col}" stroke-width="8" stroke-linecap="round"/><circle cx="34" cy="90" r="14" fill="${col}"/><circle cx="86" cy="78" r="14" fill="${col}"/>`, 'music note song audio');
      addSvg('quotesmusic', `Sound Wave ${i+1}`, '160 100', `<g fill="${col}">${[18,34,50,66,82,98,114,130].map((x,k)=>{const h=22+((k*29)%54);return `<rect x="${x}" y="${50-h/2}" width="9" height="${h}" rx="4"/>`;}).join('')}</g>`, 'music audio wave equalizer');
      addSvg('quotesmusic', `Polaroid Frame ${i+1}`, '140 160', `<rect x="8" y="8" width="124" height="144" rx="4" fill="#FFFFFF" stroke="${col}" stroke-width="4"/><rect x="18" y="18" width="104" height="96" fill="none" stroke="#CBD5E1" stroke-width="2"/><rect x="44" y="0" width="52" height="14" fill="${col}" opacity="0.8"/>`, 'frame polaroid photo');
      addSvg('quotesmusic', `Neon Frame ${i+1}`, '140 140', `<rect x="12" y="12" width="116" height="116" rx="16" fill="none" stroke="${col}" stroke-width="7"/><rect x="20" y="20" width="100" height="100" rx="12" fill="none" stroke="#FFFFFF" stroke-width="2"/>`, 'frame border neon');
    });

    // --- I. CAMERAS, LOGO SHAPES, SHADOWS, GLOW & GLITCH (80 Items) ---
    // Include existing 48 built-in stickers + 32 custom Camera & Logo Maker icons = 80!
    const camCols = [['Yellow','#FACC15','#0F172A'], ['White','#FFFFFF','#1E293B'], ['Red','#EF4444','#FFFFFF'], ['Cyan','#22D3EE','#0F172A'], ['Gold','#F59E0B','#451A03'], ['Pink','#EC4899','#FFFFFF'], ['Green','#22C55E','#052E16'], ['Purple','#A855F7','#FFFFFF']];
    camCols.forEach(([cn, c1, c2]) => {
      addSvg('camfx', `${cn} DSLR Camera`, '160 120', `<rect x="14" y="34" width="132" height="74" rx="14" fill="${c1}" stroke="${c2}" stroke-width="5"/><path d="M52,34 L62,16 L98,16 L108,34 Z" fill="${c1}" stroke="${c2}" stroke-width="5"/><circle cx="80" cy="72" r="24" fill="${c2}" stroke="#FFF" stroke-width="4"/><circle cx="80" cy="72" r="11" fill="${c1}"/><circle cx="126" cy="48" r="6" fill="#EF4444"/>`, 'camera editor logo dslr');
      addSvg('camfx', `${cn} Shutter Lens`, '120 120', `<circle cx="60" cy="60" r="50" fill="${c2}" stroke="${c1}" stroke-width="6"/><circle cx="60" cy="60" r="26" fill="none" stroke="${c1}" stroke-width="4"/><g stroke="${c1}" stroke-width="4"><line x1="60" y1="10" x2="78" y2="44"/><line x1="110" y1="60" x2="76" y2="78"/><line x1="60" y1="110" x2="42" y2="76"/><line x1="10" y1="60" x2="44" y2="42"/></g>`, 'camera lens shutter logo');
      addSvg('camfx', `${cn} Shield Logo`, '120 130', `<path d="M60,8 L108,26 L100,82 Q82,112 60,122 Q38,112 20,82 L12,26 Z" fill="${c2}" stroke="${c1}" stroke-width="6"/><polygon points="60,34 70,56 94,58 76,74 82,96 60,84 38,96 44,74 26,58 50,56" fill="${c1}"/>`, 'logo badge shield crest');
      addSvg('camfx', `${cn} Brush Ring`, '120 120', `<circle cx="60" cy="60" r="46" fill="none" stroke="${c1}" stroke-width="10" stroke-dasharray="190 40 40 20" stroke-linecap="round"/><circle cx="60" cy="60" r="32" fill="none" stroke="${c2}" stroke-width="4"/>`, 'logo ring monogram circle');
    });
    (IG.BUILTIN_STICKERS || []).forEach(s => {
      addSvg('camfx', s.name, '200 120', s.svg.replace(/^<svg[^>]*>|<\/svg>$/g, ''), s.cat + ' shadow glow glitch blur');
    });

    EL_REGISTRY.addItems(out);
  }
  buildPack1Items();

  /* ==================== 5. UNIFIED STICKERS & ELEMENTS DISCOVER UI ==================== */
  let activeCat = 'glossy3d';
  let emojiGlowOn = false;
  let emojiGlowColor = '#FACC15';

  async function ensureSubPack(packNum) {
    if (packNum === 2) return HUB.loadPack('elements-pack-2');
    if (packNum === 3) return HUB.loadPack('elements-pack-3');
    return true;
  }

  function renderElementsHub(tray, head, bindDone) {
    let query = '', mode = 'all', visibleLimit = 32;

    tray.innerHTML = head('🌟 Elements & Stickers Studio (2,500+ PNGs)') +
      // PicsArt-style "Create Your Sticker" Banner
      `<div class="el-create-banner" id="elCreateBanner">
        <div>
          <div style="font-size:12px;font-weight:800;color:#F8FAFC;">✂️ Make Custom Cutout Sticker</div>
          <div style="font-size:9.5px;color:#C4B5FD;">Add white/neon outline &amp; shadow to any photo</div>
        </div>
        <span class="el-create-pill">Create your sticker</span>
      </div>` +
      HUB.hubBannerHtml('Need Real Photo Cutouts?', 'Open Figentra Free Materials Hub') +
      HUB.searchBarHtml('Search all stickers, 3D emojis, flags, money, wings, food...', 'elSr') +
      `<div class="el-hash-row" id="elCatRow">
        ${EL_REGISTRY.categories.map(c => `<button class="el-hash ${c.id === activeCat ? 'active' : ''}" data-elc="${c.id}">${c.label}</button>`).join('')}
      </div>
      <div id="elGlowBar" class="row" style="display:none;background:#0F172A;padding:5px 8px;border-radius:9px;margin-bottom:6px;">
        <button class="btn sm ${emojiGlowOn ? 'active' : ''}" id="elGlowTog">✨ Glow: ${emojiGlowOn ? 'ON' : 'OFF'}</button>
        <input type="color" id="elGlowCol" value="${emojiGlowColor}" style="width:30px;height:26px;border:none;background:none;" />
        <span style="font-size:10.5px;color:#94A3B8;">Adds glowing aura to emojis!</span>
      </div>
      <div class="el-grid-wrap" id="elGridWrap">
        <div class="el-grid" id="elGrid"></div>
        <div style="text-align:center;margin-top:8px;">
          <button class="btn sm" id="elMoreBtn" style="display:none;">Load More ↓</button>
        </div>
        <div style="text-align:center;">
          <button class="bg-go-top" id="elGoTop">▲ GO TO TOP</button>
        </div>
      </div>`;

    const wrap = document.getElementById('elGridWrap');
    const grid = document.getElementById('elGrid');
    const moreBtn = document.getElementById('elMoreBtn');
    const goTop = document.getElementById('elGoTop');
    const glowBar = document.getElementById('elGlowBar');
    const srchIn = document.getElementById('elSrIn');
    const favBtn = document.getElementById('elSrFavBtn');
    const recBtn = document.getElementById('elSrRecBtn');

    async function drawGrid(resetScroll = false) {
      favBtn.classList.toggle('active', mode === 'fav');
      recBtn.classList.toggle('active', mode === 'rec');
      const isEmoCat = activeCat === 'glossy3d' || activeCat === 'skullaura' || activeCat === 'emojis';
      glowBar.style.display = isEmoCat ? 'flex' : 'none';

      const catMeta = EL_REGISTRY.categories.find(c => c.id === activeCat);
      if (catMeta && catMeta.pack > 1 && mode === 'all' && !query) {
        const hasItems = EL_REGISTRY.items.some(it => it.cat === activeCat);
        if (!hasItems) {
          grid.innerHTML = `<div style="grid-column:1/-1;font-size:12px;color:#5EEAD4;padding:14px;text-align:center;">Loading Pack ${catMeta.pack}...</div>`;
          const loaded = await ensureSubPack(catMeta.pack);
          if (!loaded) {
            grid.innerHTML = `<div style="grid-column:1/-1;font-size:11.5px;color:#CBD5E1;padding:12px;text-align:center;">Upload <strong>packs/elements-pack-${catMeta.pack}.js</strong> in the next step to unlock <strong>${catMeta.label}</strong>!</div>`;
            moreBtn.style.display = 'none';
            return;
          }
        }
      }

      if (query) {
        // Silently pre-load packs 2 & 3 if available so global search covers everything
        ensureSubPack(2); ensureSubPack(3);
      }

      let list = EL_REGISTRY.items;
      if (mode === 'fav') {
        const ids = HUB.favs.elements || [];
        list = list.filter(it => ids.includes(it.id));
      } else if (mode === 'rec') {
        const ids = HUB.getRecents('elements');
        list = ids.map(id => EL_REGISTRY.items.find(it => it.id === id)).filter(Boolean);
      } else if (query) {
        const q = query.toLowerCase();
        list = list.filter(it => it.tags.includes(q));
      } else {
        list = list.filter(it => it.cat === activeCat);
      }

      const slice = list.slice(0, visibleLimit);
      if (resetScroll) wrap.scrollTop = 0;

      if (!slice.length) {
        grid.innerHTML = `<div style="grid-column:1/-1;font-size:12px;color:#94A3B8;padding:14px;text-align:center;">No elements found.</div>`;
        moreBtn.style.display = 'none';
        return;
      }

      grid.innerHTML = slice.map(it => {
        const isF = HUB.isFav('elements', it.id);
        const visual = it.kind === 'emoji'
          ? `<div class="el-emo" style="${emojiGlowOn ? `text-shadow:0 0 14px ${emojiGlowColor};` : ''}">${it.emoji}</div>`
          : `<img src="${svgToUrl(it.svg)}" alt="${it.name}" loading="lazy" style="${emojiGlowOn && isEmoCat ? `filter:drop-shadow(0 0 6px ${emojiGlowColor});` : ''}" />`;
        return `<div class="el-tile" data-elid="${it.id}">
          <button class="ig-fav-btn ${isF ? 'on' : ''}" data-elfav="${it.id}">♥</button>
          ${visual}
          <span class="el-lb">${it.name}</span>
        </div>`;
      }).join('');

      moreBtn.style.display = list.length > visibleLimit ? 'inline-flex' : 'none';
      moreBtn.textContent = `Load More (${list.length - visibleLimit} left) ↓`;

      grid.querySelectorAll('[data-elfav]').forEach(btn => btn.onclick = e => {
        e.stopPropagation();
        HUB.toggleFav('elements', btn.dataset.elfav);
        drawGrid(false);
      });
      grid.querySelectorAll('[data-elid]').forEach(card => card.onclick = async () => {
        const it = EL_REGISTRY.items.find(x => x.id === card.dataset.elid);
        if (!it) return;
        const extra = emojiGlowOn ? { shadowBlur: 28, shadowColor: emojiGlowColor } : {};
        if (it.kind === 'emoji') {
          const pngUrl = emojiToPngUrl(it.emoji, emojiGlowOn ? emojiGlowColor : '');
          await IG.addImageLayerFromSrc(pngUrl, it.name, 'sticker', extra);
        } else {
          await IG.addImageLayerFromSrc(svgToUrl(it.svg), it.name, 'sticker', extra);
        }
        HUB.pushRecent('elements', it.id);
      });
    }

    document.getElementById('elCreateBanner').onclick = () => {
      IG.state.activeTool = null;
      IG.openToolTray('sticker_maker');
    };
    document.getElementById('elGlowTog').onclick = () => {
      emojiGlowOn = !emojiGlowOn;
      document.getElementById('elGlowTog').classList.toggle('active', emojiGlowOn);
      document.getElementById('elGlowTog').textContent = `✨ Glow: ${emojiGlowOn ? 'ON' : 'OFF'}`;
      drawGrid(false);
    };
    document.getElementById('elGlowCol').oninput = e => {
      emojiGlowColor = e.target.value;
      if (!emojiGlowOn) {
        emojiGlowOn = true;
        document.getElementById('elGlowTog').classList.add('active');
        document.getElementById('elGlowTog').textContent = '✨ Glow: ON';
      }
      drawGrid(false);
    };
    tray.querySelectorAll('#elCatRow .el-hash').forEach(b => b.onclick = () => {
      activeCat = b.dataset.elc; mode = 'all'; visibleLimit = 32;
      tray.querySelectorAll('#elCatRow .el-hash').forEach(x => x.classList.toggle('active', x === b));
      drawGrid(true);
    });
    moreBtn.onclick = () => { visibleLimit += 32; drawGrid(false); };
    wrap.addEventListener('scroll', () => goTop.classList.toggle('show', wrap.scrollTop > 120));
    goTop.onclick = () => wrap.scrollTo({ top: 0, behavior: 'smooth' });
    srchIn.oninput = e => { query = e.target.value.trim(); mode = 'all'; visibleLimit = 32; drawGrid(true); };
    document.getElementById('elSrClr').onclick = () => { srchIn.value = ''; query = ''; visibleLimit = 32; drawGrid(true); };
    favBtn.onclick = () => { mode = mode === 'fav' ? 'all' : 'fav'; visibleLimit = 32; drawGrid(true); };
    recBtn.onclick = () => { mode = mode === 'rec' ? 'all' : 'rec'; visibleLimit = 32; drawGrid(true); };

    drawGrid(true);
    bindDone();
    return true;
  }

  /* ==================== 6. UPDATE ELEMENTS TAB LABEL & REGISTER PACK ==================== */
  const _prevStrip = IG.renderActionStrip;
  IG.renderActionStrip = function () {
    _prevStrip();
    if (IG.state.activeTab === 'objects') {
      IG.actionStrip.querySelectorAll('.act-btn .lb').forEach(lb => {
        if (lb.textContent.trim().startsWith('Stickers')) lb.textContent = 'Stickers 2K+';
      });
    }
  };

  HUB.registerPack('elements-pack-1', {
    EL_REGISTRY,
    renderTool(toolId, tray, head, bindDone) {
      if (toolId === 'stickers_panel') return renderElementsHub(tray, head, bindDone);
      return false;
    }
  });

  IG.renderActionStrip();
})();
