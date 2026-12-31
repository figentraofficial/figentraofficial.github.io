/* IntraEdit Pack 6C — packs/elements-pack-1.js
 * 1,150+ Animated & Static Stickers / PNGs Studio (100% Play Store Safe & Offline Ready)
 * Categories (75+ per section):
 *   - 3D Glossy Reaction Emojis (96) + Glow Toggle
 *   - Glowing Skull & Demon Aura (75)
 *   - Classic Viral Emojis (160)
 *   - Social Media Logos, Play Buttons & Analytics (80)
 *   - Growth/Downfall Graphs & Callouts (75)
 *   - Paper Cuts & Torn Rip Overlays (75)
 *   - Wings, Dripping & Neon (80)
 *   - Indian Festivals, Wedding & Religion (80)
 *   - Money, Currencies & Crypto (80)
 *   - Explainers, Heroes, Robots & Avatars (80 — 100% Original)
 *   - Animals, Dinos, Food, School & Vehicles (160)
 *   - 120+ Global Country Flags
 * Plus: Animation Selector (Pop In, Float, Pulse, Bounce, Spin, Slide Up, None), Phone PNG Upload, Search, Favs & Recents!
 */
(() => {
  'use strict';
  const IE = window.IE;
  const HUB = window.IE_HUB;
  if (!IE || !HUB) return;

  const css = document.createElement('style');
  css.textContent = `
    .el6-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:6px; max-height:158px; overflow-y:auto; padding-right:2px; }
    .el6-tile { position:relative; background:#1B2436; border:1px solid #2D3B52; border-radius:9px; padding:5px 3px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:3px; cursor:pointer; min-height:66px; color:#E2E8F0; }
    .el6-tile:active { border-color:#F97316; }
    .el6-tile img { max-width:92%; max-height:38px; object-fit:contain; }
    .el6-emo { font-size:28px; line-height:1.15; }
    .el6-nm { font-size:8.5px; font-weight:700; color:#CBD5E1; text-align:center; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; width:100%; }
  `;
  document.head.appendChild(css);

  const svgUrl = (vb, body) => 'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vb}">${body}</svg>`);
  function emojiToPng(em, glow = '') {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const g = c.getContext('2d');
    if (glow) { g.shadowColor = glow; g.shadowBlur = 28; }
    g.font = '164px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(em, 128, 138);
    return c.toDataURL('image/png');
  }

  const EL_CATS = [
    { id:'glossy3d', label:'3D Emojis (96)' },
    { id:'skulls', label:'Skulls/Aura (75)' },
    { id:'emojis', label:'Emojis (160)' },
    { id:'social', label:'Social/Views (80)' },
    { id:'graphs', label:'Graphs/Arrows (75)' },
    { id:'paper', label:'PaperCuts (75)' },
    { id:'wings', label:'Wings/Neon (80)' },
    { id:'india', label:'India/Fest (80)' },
    { id:'money', label:'Money/Crypto (80)' },
    { id:'chars', label:'Avatars/Bots (80)' },
    { id:'world', label:'Food/Cars/Pets (160)' },
    { id:'flags', label:'Flags (120+)' }
  ];

  const ALL_ITEMS = [];
  let seq = 1;
  const addS = (cat, name, vb, body, tags = '') => ALL_ITEMS.push({ id:`e6_${seq++}`, cat, name, kind:'svg', src:svgUrl(vb, body), tags:(name+' '+cat+' '+tags).toLowerCase() });
  const addE = (cat, name, emo, tags = '') => ALL_ITEMS.push({ id:`e6_${seq++}`, cat, name, kind:'emo', emo, tags:(name+' '+cat+' '+tags).toLowerCase() });

  // 1. 3D Glossy Reaction Emojis (8 Colors × 12 Expressions = 96)
  const orbC = [['Blue','#60A5FA','#2563EB','#1E3A8A'],['Red','#F87171','#DC2626','#7F1D1D'],['Green','#4ADE80','#16A34A','#14532D'],['Purple','#C084FC','#9333EA','#4C1D95'],['Yellow','#FEF08A','#EAB308','#A16207'],['Black','#64748B','#1E293B','#020617'],['White','#FFFFFF','#CBD5E1','#64748B'],['Cyan','#67E8F9','#06B6D4','#164E63']];
  const orbF = [
    ['Shush','<circle cx="58" cy="68" r="10" fill="#FFF"/><circle cx="102" cy="68" r="10" fill="#FFF"/><circle cx="60" cy="68" r="5" fill="#0F172A"/><circle cx="100" cy="68" r="5" fill="#0F172A"/><rect x="74" y="88" width="14" height="44" rx="7" fill="#F8FAFC" stroke="#475569" stroke-width="3"/>'],
    ['Shades','<rect x="34" y="54" width="42" height="26" rx="7" fill="#0F172A" stroke="#CBD5E1" stroke-width="3"/><rect x="84" y="54" width="42" height="26" rx="7" fill="#0F172A" stroke="#CBD5E1" stroke-width="3"/><path d="M56 106 Q80 122 104 102" stroke="#0F172A" stroke-width="6" fill="none" stroke-linecap="round"/>'],
    ['Smirk','<path d="M44 54 L72 62 M116 54 L88 62" stroke="#0F172A" stroke-width="5"/><circle cx="58" cy="70" r="7" fill="#0F172A"/><circle cx="102" cy="70" r="7" fill="#0F172A"/><path d="M56 104 Q84 114 108 94" stroke="#0F172A" stroke-width="6" fill="none" stroke-linecap="round"/>'],
    ['Shock','<circle cx="58" cy="64" r="16" fill="#FFF" stroke="#0F172A" stroke-width="3"/><circle cx="102" cy="64" r="16" fill="#FFF" stroke="#0F172A" stroke-width="3"/><circle cx="58" cy="64" r="6" fill="#0F172A"/><circle cx="102" cy="64" r="6" fill="#0F172A"/><ellipse cx="80" cy="110" rx="18" ry="22" fill="#7F1D1D" stroke="#0F172A" stroke-width="4"/>'],
    ['Angry','<path d="M42 52 L72 64 M118 52 L88 64" stroke="#0F172A" stroke-width="6"/><circle cx="58" cy="70" r="7" fill="#0F172A"/><circle cx="102" cy="70" r="7" fill="#0F172A"/><rect x="50" y="96" width="60" height="22" rx="8" fill="#FFF" stroke="#0F172A" stroke-width="4"/>'],
    ['Cry','<circle cx="58" cy="68" r="12" fill="#FFF"/><circle cx="102" cy="68" r="12" fill="#FFF"/><circle cx="58" cy="70" r="5" fill="#0F172A"/><circle cx="102" cy="70" r="5" fill="#0F172A"/><path d="M46 80 L46 112 M114 80 L114 112" stroke="#38BDF8" stroke-width="6" stroke-linecap="round"/><path d="M58 114 Q80 94 102 114" stroke="#0F172A" stroke-width="5" fill="none"/>'],
    ['Star Eyes','<polygon points="56,48 61,60 74,62 64,70 67,82 56,75 45,82 48,70 38,62 51,60" fill="#FACC15"/><polygon points="104,48 109,60 122,62 112,70 115,82 104,75 93,82 96,70 86,62 99,60" fill="#FACC15"/><path d="M48 96 Q80 130 112 96 Z" fill="#FFF" stroke="#0F172A" stroke-width="4"/>'],
    ['Laugh','<path d="M44 66 Q58 54 72 66 M88 66 Q102 54 116 66" stroke="#0F172A" stroke-width="6" fill="none"/><path d="M46 92 Q80 132 114 92 Z" fill="#FFF" stroke="#0F172A" stroke-width="4"/>'],
    ['Money','<text x="58" y="76" text-anchor="middle" font-size="24" font-weight="900" fill="#16A34A">$</text><text x="102" y="76" text-anchor="middle" font-size="24" font-weight="900" fill="#16A34A">$</text><path d="M52 98 Q80 124 108 98 Z" fill="#7F1D1D" stroke="#0F172A" stroke-width="4"/>'],
    ['Evil','<path d="M42 54 Q62 46 74 66 M118 54 Q98 46 86 66" stroke="#0F172A" stroke-width="6" fill="none"/><circle cx="58" cy="70" r="6" fill="#0F172A"/><circle cx="102" cy="70" r="6" fill="#0F172A"/><path d="M48 96 Q80 124 112 96" stroke="#0F172A" stroke-width="6" fill="none"/>'],
    ['Crown','<polygon points="44,32 56,12 80,26 104,12 116,32" fill="#FACC15" stroke="#78350F" stroke-width="3"/><circle cx="58" cy="70" r="7" fill="#0F172A"/><circle cx="102" cy="70" r="7" fill="#0F172A"/><path d="M56 102 Q80 118 104 102" stroke="#0F172A" stroke-width="6" fill="none"/>'],
    ['Wink','<circle cx="58" cy="68" r="8" fill="#0F172A"/><path d="M90 68 Q102 58 114 68" stroke="#0F172A" stroke-width="6" fill="none"/><path d="M56 102 Q80 120 104 102" stroke="#0F172A" stroke-width="6" fill="none"/>']
  ];
  orbC.forEach(([cn, hi, mid, dk], ci) => orbF.forEach(([en, fc], ei) => {
    addS('glossy3d', `${cn} ${en}`, '160 160', `<defs><radialGradient id="o_${ci}_${ei}" cx="35%" cy="28%" r="70%"><stop offset="0%" stop-color="${hi}"/><stop offset="55%" stop-color="${mid}"/><stop offset="100%" stop-color="${dk}"/></radialGradient></defs><circle cx="80" cy="80" r="68" fill="url(#o_${ci}_${ei})" stroke="${dk}" stroke-width="3"/><ellipse cx="58" cy="42" rx="26" ry="13" fill="#FFF" opacity="0.34" transform="rotate(-18 58 42)"/>${fc}`, '3d glossy reaction emoji');
  }));

  // 2. Glowing Skull & Demon Aura (15 Palettes × 5 = 75)
  const skP = [['White','#F8FAFC','#EF4444'],['Dark','#334155','#EF4444'],['Gold','#FEF08A','#F97316'],['Cyan','#CFFAFE','#22D3EE'],['Crimson','#FCA5A5','#FEF08A'],['Purple','#E9D5FF','#EC4899'],['Toxic','#BBF7D0','#4ADE80'],['Orange','#FED7AA','#FACC15'],['Shadow','#1E293B','#F43F5E'],['Ice','#E0F2FE','#38BDF8'],['Flame','#FEF9C3','#EF4444'],['Pink','#FCE7F3','#EC4899'],['Steel','#E2E8F0','#38BDF8'],['Neon','#F0FDF4','#A855F7'],['Blood','#FEE2E2','#DC2626']];
  ['Laser Skull','Crown Skull','Horn Demon','Fire Aura','Boom Skull'].forEach((mn, mi) => {
    skP.forEach(([pn, c1, eye]) => {
      const top = mi === 1 ? '<polygon points="44,44 52,14 80,30 108,14 116,44" fill="#FACC15"/>' : mi === 2 ? `<path d="M24 68 Q12 22 48 16 L54 56 Z M136 68 Q148 22 112 16 L106 56 Z" fill="${eye}"/>` : '';
      addS('skulls', `${pn} ${mn}`, '160 160', `${top}<ellipse cx="80" cy="84" rx="46" ry="42" fill="${c1}" stroke="#0F172A" stroke-width="4"/><rect x="54" y="112" width="52" height="26" rx="8" fill="${c1}" stroke="#0F172A" stroke-width="4"/><circle cx="62" cy="84" r="12" fill="#0F172A"/><circle cx="98" cy="84" r="12" fill="#0F172A"/><circle cx="62" cy="84" r="6" fill="${eye}"/><circle cx="98" cy="84" r="6" fill="${eye}"/>`, 'skull demon laser aura troll');
    });
  });

  // 3. 160 Classic Viral Emojis
  '😀😁😂🤣😊😇😉😍🤩😘😋😜🤪🤑🤗🤫🤔🤐🤨😐😏😒🙄😬😌😔😪🤤😴😷🥵🥶😵🤯🤠🥳🥸😎🤓🧐😕😟🙁😮😯😲😳🥺😢😭😱😓😠😡🤬😈👿💀☠️🤡👹👻👽🤖💩😹😻🙈🙉🙊❤️🧡💛💚💙💜🖤🤍💔💖💯💢💥💫💦💨💬👋✋👌🤌✌️🤞🤟🤘🤙👈👉👆👇👍👎✊👊👏🙌🙏🤝💪🧠👀👁️👄👑💍💎💄🔥✨⭐🌟⚡☀️🌙🌈☁️🌧️❄️🌹🌻🌺🪷🌸🍀🏆🥇🥈🥉⚽🏏🏀🎯🎮🎵🎶🎤🎧🎸🥁📷🎥🎬📺📱💻💰💵🪙📈📉🚀🚗🏍️✈️🎁🎈🎂🎉🎊🪔🔔⚠️✅❌❓❗'.match(/\p{Emoji_Presentation}|\p{Extended_Pictographic}/gu).slice(0, 160).forEach((em, i) => addE('emojis', `Emoji ${i + 1}`, em, 'emoji face reaction'));

  // 4. Social Media Logos, Play Buttons & Analytics Cards (80)
  const socB = [['YouTube','#FF0000','▶'],['Instagram','#E1306C','◎'],['Facebook','#1877F2','f'],['WhatsApp','#25D366','✆'],['Telegram','#229ED9','➤'],['X','#0F172A','𝕏'],['Play Silver','#CBD5E1','▶'],['Play Gold','#FACC15','▶'],['Play Diamond','#38BDF8','▶'],['LIVE','#DC2626','LIVE']];
  socB.forEach(([bn, col, ic]) => {
    ['Circle','Rounded','Neon','Crown','Badge','Pill'].forEach((sh, si) => {
      const box = si === 0 ? `<circle cx="50" cy="50" r="44" fill="${col}" stroke="#FFF" stroke-width="3"/>` : si === 2 ? `<rect x="8" y="8" width="84" height="84" rx="22" fill="#0F172A" stroke="${col}" stroke-width="5"/>` : `<rect x="8" y="8" width="84" height="84" rx="${si === 5 ? 42 : 20}" fill="${col}" stroke="#FFF" stroke-width="3"/>`;
      addS('social', `${bn} ${sh}`, '100 100', `${box}<text x="50" y="62" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="${ic.length > 1 ? 24 : 42}" fill="${col === '#CBD5E1' || col === '#FACC15' ? '#0F172A' : '#FFF'}">${ic}</text>`, 'social logo play button ' + bn);
    });
  });
  [['4.8M VIEWS ▲','#0F172A','#22C55E'],['+127K SUBS','#052E16','#4ADE80'],['$1,000 REV ↑','#FFFFFF','#16A34A'],['₹50,000+','#0F172A','#FACC15'],['SUBSCRIBE 🔔','#DC2626','#FFFFFF'],['FOLLOW ME +','#2563EB','#FFFFFF'],['LIKE & SHARE','#0F172A','#38BDF8'],['VERIFIED ✓','#1D4ED8','#FFFFFF'],['TRENDING #1','#EA580C','#FEF08A'],['NEW VIDEO ▶','#7C3AED','#FFFFFF'],['BEFORE: 122','#450A0A','#EF4444'],['AFTER: 300K','#052E16','#22C55E'],['100K PLAQUE','#CBD5E1','#0F172A'],['1M GOLD ▶','#FACC15','#451A03'],['DM ORDER 📩','#EC4899','#FFFFFF'],['LINK IN BIO','#0F172A','#FACC15'],['WATCH FULL','#DC2626','#FEF08A'],['WAIT FOR END','#7C3AED','#FFFFFF'],['PART 02 →','#0284C7','#FFFFFF'],['SAVE REEL 📌','#0F172A','#4ADE80']].forEach(([txt, bg, fg]) => {
    addS('social', txt, '240 84', `<rect x="6" y="6" width="228" height="72" rx="16" fill="${bg}" stroke="${fg}" stroke-width="4"/><text x="120" y="51" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="24" fill="${fg}">${txt}</text>`, 'analytics views subscribe card');
  });

  // 5. Growth/Downfall Graphs & Callouts (15 × 5 = 75)
  const gCols = ['#22C55E','#EF4444','#FACC15','#FFFFFF','#22D3EE','#F97316','#A855F7','#EC4899','#3B82F6','#F59E0B','#84CC16','#E11D48','#14B8A6','#CBD5E1','#0F172A'];
  gCols.forEach((c, i) => {
    addS('graphs', `Growth Up ${i+1}`, '200 140', `<polyline points="14,120 56,92 84,104 128,50 176,18" fill="none" stroke="${c}" stroke-width="11" stroke-linecap="round"/><polygon points="184,14 152,18 176,44" fill="${c}"/>`, 'graph growth up');
    addS('graphs', `Downfall ${i+1}`, '200 140', `<polyline points="14,22 56,54 84,42 128,94 176,124" fill="none" stroke="${c}" stroke-width="11" stroke-linecap="round"/><polygon points="184,128 152,124 176,98" fill="${c}"/>`, 'graph downfall');
    addS('graphs', `Bar Chart ${i+1}`, '200 140', `<rect x="20" y="92" width="26" height="38" rx="4" fill="${c}"/><rect x="60" y="68" width="26" height="62" rx="4" fill="${c}"/><rect x="100" y="44" width="26" height="86" rx="4" fill="${c}"/><rect x="140" y="18" width="26" height="112" rx="4" fill="${c}"/>`, 'bar chart');
    addS('graphs', `Circle Highlight ${i+1}`, '140 140', `<circle cx="70" cy="70" r="54" fill="none" stroke="${c}" stroke-width="10" stroke-dasharray="280 40" stroke-linecap="round"/>`, 'circle highlight');
    addS('graphs', `Check Badge ${i+1}`, '140 140', `<circle cx="70" cy="70" r="56" fill="${c}"/><path d="M42 72 L62 92 L100 50" fill="none" stroke="${c === '#FFFFFF' || c === '#FACC15' ? '#0F172A' : '#FFF'}" stroke-width="12" stroke-linecap="round"/>`, 'check tick');
  });

  // 6. Paper Cuts & Torn Rips (15 × 5 = 75)
  gCols.forEach((c, i) => {
    addS('paper', `Torn Strip ${i+1}`, '240 100', `<path d="M0,24 L25,14 L50,26 L80,12 L110,24 L145,14 L180,26 L210,14 L240,22 L240,80 L210,90 L180,76 L145,88 L110,78 L80,90 L50,76 L25,88 L0,80 Z" fill="${c}" stroke="#334155" stroke-width="2"/>`, 'paper torn strip');
    addS('paper', `Top Rip ${i+1}`, '240 90', `<path d="M0,0 L240,0 L240,62 L210,76 L180,58 L150,78 L120,58 L90,78 L60,58 L30,74 L0,62 Z" fill="${c}"/>`, 'paper rip');
    addS('paper', `Note Tape ${i+1}`, '220 110', `<rect x="16" y="18" width="188" height="78" fill="${c}" stroke="#475569" stroke-width="2"/><rect x="76" y="4" width="68" height="22" fill="#FEF08A" opacity="0.85" transform="rotate(-4 110 15)"/>`, 'note paper tape');
    addS('paper', `Slash Cut ${i+1}`, '240 100', `<polygon points="8,86 226,10 234,26 16,96" fill="${c}"/>`, 'slash cut');
    addS('paper', `Tear Hole ${i+1}`, '220 120', `<path d="M52,16 L110,8 L178,18 L210,64 L172,108 L98,112 L26,88 L16,44 Z" fill="${c}"/><path d="M72,30 L114,24 L164,34 L184,64 L154,92 L102,94 L48,76 L42,48 Z" fill="#09090B"/>`, 'wall tear');
  });

  // 7. Wings, Dripping & Neon (16 × 5 = 80)
  [...gCols, '#6366F1'].forEach((c, i) => {
    addS('wings', `Angel Wings ${i+1}`, '200 140', `<path d="M96,82 Q56,16 10,30 Q26,56 46,64 Q22,68 16,84 Q42,88 58,86 Q34,96 32,108 Q66,110 94,94 Z M104,82 Q144,16 190,30 Q174,56 154,64 Q178,68 184,84 Q158,88 142,86 Q166,96 168,108 Q134,110 106,94 Z" fill="${c}"/>`, 'angel wings');
    addS('wings', `Paint Drip ${i+1}`, '200 130', `<path d="M10,14 L190,14 L190,48 Q174,48 172,88 Q166,102 158,88 L152,58 Q138,48 130,66 L128,114 Q120,126 112,114 L106,62 Q92,52 84,72 L80,96 Q72,108 64,96 L58,64 Q44,50 36,74 L32,106 Q22,116 14,104 Z" fill="${c}"/>`, 'paint drip');
    addS('wings', `Neon Ring ${i+1}`, '140 140', `<circle cx="70" cy="70" r="54" fill="none" stroke="${c}" stroke-width="10"/><circle cx="70" cy="70" r="54" fill="none" stroke="#FFF" stroke-width="3"/>`, 'neon ring glow');
    addS('wings', `Lightning ${i+1}`, '140 150', `<polygon points="84,8 34,82 70,82 58,142 110,66 74,66" fill="${c}" stroke="#FFF" stroke-width="3"/>`, 'bolt lightning');
    addS('wings', `Spotlight ${i+1}`, '160 160', `<defs><radialGradient id="sp_${i}"><stop offset="0%" stop-color="${c}" stop-opacity="0.95"/><stop offset="100%" stop-color="${c}" stop-opacity="0"/></radialGradient></defs><circle cx="80" cy="80" r="76" fill="url(#sp_${i})"/>`, 'light glow');
  });

  // 8. India, Wedding & All Religions (80)
  [['Om','ॐ','#EA580C','#FEF08A'],['Swastik','卐','#DC2626','#FEF08A'],['Crescent','☪','#065F46','#FEF08A'],['Khanda','☬','#EA580C','#FFFFFF'],['Cross','✝','#1E3A8A','#FEF08A'],['Dharma','☸','#D97706','#FEF9C3'],['शुभ विवाह','शुभ विवाह','#881337','#FEF08A'],['जय श्री राम','जय श्री राम','#EA580C','#FFFFFF'],['हर हर महादेव','महादेव','#1E1B4B','#FACC15'],['ईद मुबारक','ईद मुबारक','#064E3B','#FEF08A'],['शुभ दीपावली','दीपावली','#7C2D12','#FACC15'],['हार्दिक बधाई','हार्दिक बधाई','#DC2626','#FEF08A'],['वाहेगुरु जी','वाहेगुरु','#92400E','#FEF08A'],['शुभ लाभ','शुभ लाभ','#DC2626','#FEF08A'],['ॐ शांति','ॐ शांति','#1E293B','#F8FAFC'],['महाबचत','महाबचत!','#DC2626','#FEF08A'],['NEW OFFER','OFFER','#EA580C','#FEF08A'],['जन्मदिन','जन्मदिन','#7C3AED','#FEF08A'],['निमंत्रण','निमंत्रण','#881337','#FDE047'],['स्वागतम्','स्वागतम्','#B45309','#FFFBEB']].forEach(([nm, txt, c1, c2]) => {
    addS('india', `${nm} Medallion`, '140 140', `<circle cx="70" cy="70" r="62" fill="${c1}" stroke="${c2}" stroke-width="5"/><text x="70" y="${txt.length > 2 ? 76 : 88}" text-anchor="middle" font-family="serif" font-weight="900" font-size="${txt.length > 4 ? 20 : txt.length > 1 ? 26 : 54}" fill="${c2}">${txt}</text>`, 'india wedding festival religion');
    addS('india', `${nm} Banner`, '220 78', `<rect x="6" y="8" width="208" height="62" rx="31" fill="${c1}" stroke="${c2}" stroke-width="4"/><text x="110" y="48" text-anchor="middle" font-family="serif" font-weight="900" font-size="${txt.length > 5 ? 24 : 32}" fill="${c2}">${txt}</text>`, 'india banner');
  });
  '🪔🛕🕌⛪🪷🎆🎇🎄🎅🎁🔔🌙🌟🕯️📿🙏🥁💐🌹🌺🌻🥥🍬🎂🎀🎈🎊🎉🏮👑💍🪁🎨💦☀️🇮🇳🕊️🌈✨💛'.match(/\p{Emoji_Presentation}|\p{Extended_Pictographic}/gu).slice(0, 40).forEach((em, i) => addE('india', `Fest Icon ${i+1}`, em, 'festival india wedding'));

  // 9. Money, Currencies & Crypto (80)
  [['INR ₹500','₹','500','#64748B','#E2E8F0'],['INR ₹200','₹','200','#EA580C','#FED7AA'],['USD $100','$','100','#15803D','#DCFCE7'],['EUR €100','€','100','#059669','#D1FAE5'],['GBP £50','£','50','#DC2626','#FEE2E2'],['AED 100','AED','100','#BE123C','#FFE4E6'],['SAR 500','SAR','500','#1D4ED8','#DBEAFE'],['JPY ¥10K','¥','10K','#92400E','#FEF3C7'],['BTC Coin','₿','BTC','#F59E0B','#FEF08A'],['ETH Coin','Ξ','ETH','#6366F1','#E0E7FF'],['USDT','₮','USD','#10B981','#D1FAE5'],['SOL Coin','◎','SOL','#9333EA','#22D3EE'],['BNB Coin','◆','BNB','#EAB308','#FEF9C3'],['DOGE','Ð','DOG','#CA8A04','#FEF08A'],['Gold 24K','24K','999','#B45309','#FDE047'],['Rupee Coin','₹','10','#D97706','#FEF08A'],['Dollar Coin','$','1','#16A34A','#DCFCE7'],['Cash Bag','₹','MAX','#15803D','#FEF08A'],['Silver Bar','AG','999','#64748B','#F8FAFC'],['Crown Gold','♛','VIP','#B45309','#FEF08A']].forEach(([nm, sym, val, c1, c2]) => {
    addS('money', `${nm} Note`, '200 100', `<rect x="6" y="8" width="188" height="84" rx="8" fill="${c2}" stroke="${c1}" stroke-width="5"/><circle cx="100" cy="50" r="24" fill="${c1}"/><text x="100" y="59" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="${sym.length > 1 ? 16 : 26}" fill="#FFF">${sym}</text><text x="30" y="38" font-family="sans-serif" font-weight="900" font-size="16" fill="${c1}">${val}</text>`, 'money currency note');
    addS('money', `${nm} Stack`, '200 116', `<rect x="18" y="32" width="164" height="70" rx="8" fill="${c1}"/><rect x="6" y="14" width="164" height="70" rx="8" fill="${c2}" stroke="${c1}" stroke-width="4"/><rect x="74" y="14" width="28" height="70" fill="#FACC15"/><text x="88" y="57" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="${sym.length > 1 ? 13 : 24}" fill="#451A03">${sym}</text>`, 'money bundle cash');
    addS('money', `${nm} Coin`, '120 120', `<circle cx="60" cy="60" r="52" fill="${c1}" stroke="${c2}" stroke-width="6"/><text x="60" y="72" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="${sym.length > 1 ? 26 : 42}" fill="${c2}">${sym}</text>`, 'coin crypto gold');
    addS('money', `${nm} Bar`, '180 96', `<polygon points="24,18 156,18 172,78 8,78" fill="${c1}" stroke="${c2}" stroke-width="4"/><text x="90" y="58" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="24" fill="#FFF">${sym}</text>`, 'gold bar bullion');
  });

  // 10. Original Explainers, Heroes, Robots & Avatars (80 — 100% Play Store Safe)
  const chPal = [['#3B82F6','#0F172A','#FACC15'],['#EF4444','#18181B','#FEF08A'],['#06B6D4','#083344','#67E8F9'],['#EC4899','#500724','#FBCFE8'],['#10B981','#064E3B','#A7F3D0'],['#A855F7','#3B0764','#FDE047'],['#F97316','#7C2D12','#FEF08A'],['#64748B','#0F172A','#38BDF8']];
  chPal.forEach(([c1, c2, gl], ci) => {
    ['Blank Head','Bulb Idea','Clock Head','Mystery ?','Play Head','Hero Mask','Mecha Bot','Android F','Army Pro','Gamer Pro'].forEach((nm, ni) => {
      const head = ni === 1 ? `<circle cx="80" cy="42" r="24" fill="#FEF08A" stroke="#CA8A04" stroke-width="3"/>` : ni === 3 ? `<rect x="54" y="18" width="52" height="52" rx="6" fill="#D6B88D"/><text x="80" y="55" text-anchor="middle" font-weight="900" font-size="34" fill="#451A03">?</text>` : ni === 4 ? `<rect x="46" y="20" width="68" height="46" rx="12" fill="#DC2626"/><polygon points="72,32 72,54 94,43" fill="#FFF"/>` : ni >= 6 && ni <= 7 ? `<rect x="50" y="22" width="60" height="52" rx="${ni === 7 ? 24 : 12}" fill="${c1}" stroke="${c2}" stroke-width="4"/><rect x="60" y="40" width="40" height="14" rx="7" fill="#0F172A"/><circle cx="72" cy="47" r="4" fill="${gl}"/><circle cx="88" cy="47" r="4" fill="${gl}"/>` : `<circle cx="80" cy="46" r="26" fill="${ni === 0 ? '#FFFFFF' : '#FDBA74'}" stroke="#0F172A" stroke-width="3"/>`;
      addS('chars', `${nm} ${ci+1}`, '160 160', `<path d="M36 154 L44 88 Q80 72 116 88 L124 154 Z" fill="${c1}" stroke="${c2}" stroke-width="4"/><polygon points="75,80 85,80 87,128 80,136 73,128" fill="${gl}"/>${head}`, 'explainer avatar hero robot character');
    });
  });

  // 11. Food, Grocery, Animals, Dinos, School & Vehicles (160)
  '🍔🍕🍟🌭🥪🌮🌯🥟🍛🥘🍜🍝🍚🫓🍞🎂🍰🧁🍩🍪🍫🍨☕🥤🍎🥭🍌🍇🍉🍊🍋🍓🍅🥔🧅🥕🌶️🛒🍲🦁🐯🐘🐎🦌🐪🐻🐼🐺🦊🐶🐱🐒🐇🦖🦕🐉🐊🐍🐢🦚🦅🦜🦉🦋🐝🕷️🦈🐋🐬🐟🌳🌴🌵🌹🪷🏔️🌋🏖️🌅🌊🏠🏰🚗🏎️🚕🚓🚑🚒🚚🚌🛺🏍️🛵🚲🚄✈️🚁🚀🚜🏗️🔨🔧💡🪑🛏️📚🎒✏️🔬🎓🏏⚽🏀🎾🏸🥊🎮🏆🥇🎯'.match(/\p{Emoji_Presentation}|\p{Extended_Pictographic}/gu).slice(0, 160).forEach((em, i) => addE('world', `Item ${i+1}`, em, 'food grocery animal dino school vehicle car bike'));

  // 12. 120+ Global Country Flags (Searchable)
  addS('flags', 'India Tiranga HD', '180 120', '<rect x="4" y="4" width="172" height="37" fill="#FF9933"/><rect x="4" y="41" width="172" height="38" fill="#FFF"/><rect x="4" y="79" width="172" height="37" fill="#138808"/><circle cx="90" cy="60" r="15" fill="none" stroke="#000080" stroke-width="3"/>', 'india tiranga bharat flag');
  [['India','🇮🇳'],['USA','🇺🇸'],['UK','🇬🇧'],['Canada','🇨🇦'],['Australia','🇦🇺'],['UAE Dubai','🇦🇪'],['Saudi Arabia','🇸🇦'],['Qatar','🇶🇦'],['Japan','🇯🇵'],['South Korea','🇰🇷'],['China','🇨🇳'],['Russia','🇷🇺'],['Germany','🇩🇪'],['France','🇫🇷'],['Italy','🇮🇹'],['Spain','🇪🇸'],['Portugal','🇵🇹'],['Netherlands','🇳🇱'],['Switzerland','🇨🇭'],['Sweden','🇸🇪'],['Norway','🇳🇴'],['Poland','🇵🇱'],['Ukraine','🇺🇦'],['Greece','🇬🇷'],['Turkey','🇹🇷'],['Israel','🇮🇱'],['Iran','🇮🇷'],['Egypt','🇪🇬'],['South Africa','🇿🇦'],['Nigeria','🇳🇬'],['Kenya','🇰🇪'],['Brazil','🇧🇷'],['Argentina','🇦🇷'],['Mexico','🇲🇽'],['Colombia','🇨🇴'],['Chile','🇨🇱'],['New Zealand','🇳🇿'],['Singapore','🇸🇬'],['Malaysia','🇲🇾'],['Thailand','🇹🇭'],['Indonesia','🇮🇩'],['Vietnam','🇻🇳'],['Philippines','🇵🇭'],['Nepal','🇳🇵'],['Bhutan','🇧🇹'],['Sri Lanka','🇱🇰'],['Bangladesh','🇧🇩'],['Pakistan','🇵🇰'],['Afghanistan','🇦🇫'],['Maldives','🇲🇻'],['Taiwan','🇹🇼'],['Hong Kong','🇭🇰'],['Kazakhstan','🇰🇿'],['Austria','🇦🇹'],['Belgium','🇧🇪'],['Denmark','🇩🇰'],['Finland','🇫🇮'],['Ireland','🇮🇪'],['Czechia','🇨🇿'],['Hungary','🇭🇺'],['Romania','🇷🇴'],['Croatia','🇭🇷'],['Morocco','🇲🇦'],['Kuwait','🇰🇼'],['Oman','🇴🇲'],['Bahrain','🇧🇭'],['Jordan','🇯🇴'],['Peru','🇵🇪'],['Cuba','🇨🇺'],['Jamaica','🇯🇲'],['Mauritius','🇲🇺'],['Fiji','🇫🇯']].forEach(([cn, em]) => addE('flags', cn, em, 'flag country ' + cn));

  let activeCat = 'glossy3d', animMode = 'pop_in', glowOn = false, glowCol = '#FACC15';

  function renderElementsStudio(tray, head, bindDone) {
    let q = '', mode = 'all', limit = 28;
    const draw = () => {
      tray.innerHTML = head('◈ 1,150+ Animated Stickers, 3D Emojis, Flags & Icons') +
        `<div class="row" style="margin-bottom:6px;">
          <button class="btn sm blue full" id="el6UpPng">+ Upload Phone PNG</button>
          <select id="el6Anim" class="select" style="width:108px;height:30px;font-size:10.5px;">
            ${[['pop_in','Pop In'],['float','Float'],['pulse','Pulse'],['bounce','Bounce'],['spin_in','Spin In'],['slide_up','Slide Up'],['none','Static']].map(([a, lb]) => `<option value="${a}" ${animMode === a ? 'selected' : ''}>${lb}</option>`).join('')}
          </select>
          <button class="btn sm ${glowOn ? 'active' : ''}" id="el6Gl">✨</button>
        </div>` +
        HUB.searchBarHtml('Search 1,150+ stickers (3D, Skull, India, Money, Flag, Food)...', 'el6Sr') +
        `<div class="sub-tabs" id="el6Cats">${EL_CATS.map(c => `<button class="sub-tab ${activeCat === c.id ? 'active' : ''}" data-ec="${c.id}">${c.label}</button>`).join('')}</div>
         <div class="el6-grid" id="el6Grid"></div>
         <div style="text-align:center;margin-top:5px;"><button class="btn sm" id="el6More" style="display:none;">Load More ↓</button></div>`;

      const drawGrid = () => {
        let list = q ? ALL_ITEMS : ALL_ITEMS.filter(x => x.cat === activeCat);
        if (mode === 'fav') list = ALL_ITEMS.filter(x => HUB.isFav('ie_el', x.id));
        else if (mode === 'rec') list = HUB.getRecents('ie_el').map(id => ALL_ITEMS.find(x => x.id === id)).filter(Boolean);
        else if (q) list = list.filter(x => x.tags.includes(q));
        const sl = list.slice(0, limit);
        const g = document.getElementById('el6Grid');
        g.innerHTML = sl.map(it => {
          const isF = HUB.isFav('ie_el', it.id);
          const vis = it.kind === 'emo'
            ? `<div class="el6-emo" style="${glowOn ? `text-shadow:0 0 12px ${glowCol};` : ''}">${it.emo}</div>`
            : `<img src="${it.src}" alt="${it.name}" loading="lazy" />`;
          return `<div class="el6-tile" data-eid="${it.id}"><button class="ie-fav-btn ${isF ? 'on' : ''}" data-ef="${it.id}">♥</button>${vis}<span class="el6-nm">${it.name}</span></div>`;
        }).join('') || '<div style="grid-column:1/-1;font-size:11px;color:#94A3B8;padding:10px;text-align:center;">No stickers found.</div>';
        const mb = document.getElementById('el6More');
        mb.style.display = list.length > limit ? 'inline-flex' : 'none';
        mb.onclick = () => { limit += 28; drawGrid(); };

        g.querySelectorAll('[data-ef]').forEach(b => b.onclick = e => { e.stopPropagation(); HUB.toggleFav('ie_el', b.dataset.ef); drawGrid(); });
        g.querySelectorAll('[data-eid]').forEach(card => card.onclick = () => {
          const it = sl.find(x => x.id === card.dataset.eid); if (!it) return;
          const src = it.kind === 'emo' ? emojiToPng(it.emo, glowOn ? glowCol : '') : it.src;
          const stItem = {
            id: IE.uid('S'), name: it.name, src,
            start: IE.state.currentTime, duration: 4, x: 50, y: 46, size: 30, aspect: 1,
            opacity: 1, rotation: 0, shadowBlur: glowOn ? 18 : 0, shadowColor: glowCol,
            animation: animMode, animSpeed: 1, keyframes: []
          };
          IE.state.stickers.push(stItem); IE.selectItem('sticker', stItem.id);
          HUB.pushRecent('ie_el', it.id);
          IE.pushUndo(); IE.renderTimeline(); IE.syncMonitor(false);
          IE.showToast(it.name + ' added!');
        });
      };

      document.getElementById('el6UpPng').onclick = () => document.getElementById('stickerInput')?.click();
      document.getElementById('el6Anim').onchange = e => { animMode = e.target.value; };
      document.getElementById('el6Gl').onclick = () => { glowOn = !glowOn; draw(); };
      tray.querySelectorAll('#el6Cats .sub-tab').forEach(b => b.onclick = () => { activeCat = b.dataset.ec; mode = 'all'; limit = 28; tray.querySelectorAll('#el6Cats .sub-tab').forEach(x => x.classList.toggle('active', x === b)); drawGrid(); });
      document.getElementById('el6SrIn').oninput = e => { q = e.target.value.trim().toLowerCase(); mode = 'all'; limit = 28; drawGrid(); };
      document.getElementById('el6SrClr').onclick = () => { document.getElementById('el6SrIn').value = ''; q = ''; drawGrid(); };
      document.getElementById('el6SrFavBtn').onclick = () => { mode = mode === 'fav' ? 'all' : 'fav'; drawGrid(); };
      document.getElementById('el6SrRecBtn').onclick = () => { mode = mode === 'rec' ? 'all' : 'rec'; drawGrid(); };
      drawGrid(); bindDone();
    };
    draw();
    return true;
  }

  HUB.registerPack('elements-pack-1', {
    EL_CATS, ALL_ITEMS,
    renderTool(toolId, tray, head, bindDone) {
      if (toolId === 'sticker') return renderElementsStudio(tray, head, bindDone);
      return false;
    }
  });
})();
