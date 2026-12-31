/* IntraEdit Pack 6D — packs/maps-pack.js
 * 124+ Animated & Static Maps Studio (India Political/Physical/States, World Political/Physical,
 * Continents, Animated Location Pins, Flight Paths, Radar Pulses & Ken-Burns Map Zooms)
 * 100% Procedural Offline HD Vector/Canvas — works in Video Export & Static Images!
 */
(() => {
  'use strict';
  const IE = window.IE;
  const HUB = window.IE_HUB;
  if (!IE || !HUB) return;

  const css = document.createElement('style');
  css.textContent = `
    .mp6-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:6px; max-height:158px; overflow-y:auto; padding-right:2px; }
    .mp6-tile { background:#1B2436; border:1px solid #2D3B52; border-radius:9px; padding:5px; display:flex; flex-direction:column; align-items:center; gap:3px; cursor:pointer; color:#E2E8F0; }
    .mp6-tile:active { border-color:#38BDF8; }
    .mp6-tile img { width:100%; height:44px; object-fit:contain; border-radius:5px; }
    .mp6-nm { font-size:9px; font-weight:700; text-align:center; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; width:100%; }
  `;
  document.head.appendChild(css);

  const svgUrl = (vb, body) => 'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vb}">${body}</svg>`);

  const INDIA_PATH = 'M118,16 L136,24 L144,44 L132,58 L148,74 L176,84 L198,80 L216,90 L210,110 L196,108 L184,126 L168,120 L158,144 L140,164 L132,194 L118,224 L106,246 L94,224 L82,192 L76,162 L58,148 L48,128 L66,118 L52,102 L68,84 L84,78 L92,56 L104,34 Z';
  const WORLD_LAND = '<path d="M18,46 L68,26 L108,34 L94,76 L72,92 L60,82 L36,78 Z M72,102 L106,104 L116,138 L94,174 L78,164 L66,130 Z M136,36 L178,28 L194,54 L176,74 L146,74 L134,58 Z M142,82 L188,80 L204,114 L182,162 L158,158 L140,116 Z M194,30 L282,26 L300,66 L266,98 L236,106 L210,88 L190,62 Z M246,124 L292,126 L298,162 L258,166 L242,148 Z"';

  const MAP_THEMES = [
    ['Satellite Dark','#0B1120','#1E3A8A','#38BDF8','#FACC15'],
    ['Political Color','#E0F2FE','#16A34A','#14532D','#EF4444'],
    ['Physical Relief','#FEF3C7','#D97706','#78350F','#2563EB'],
    ['Cyber Neon','#020617','#0F172A','#22D3EE','#EC4899'],
    ['Royal Gold','#1C1917','#78350F','#FACC15','#FFFFFF'],
    ['News Red Alert','#09090B','#450A0A','#EF4444','#FEF08A'],
    ['Vintage Atlas','#FAF3E6','#D6B88D','#78350F','#991B1B'],
    ['Clean Minimal','#F8FAFC','#CBD5E1','#334155','#2563EB']
  ];

  const MAP_CATS = [
    { id:'india', label:'India Maps (40)' },
    { id:'world', label:'World Maps (32)' },
    { id:'regions', label:'Continents/States (32)' },
    { id:'pins', label:'Route/Pins/Radar (24)' }
  ];

  const MAPS_DB = [];
  let mSeq = 1;
  const addM = (cat, name, src, aspect = 1.4, anim = 'zoom_in') => MAPS_DB.push({ id:`mp_${mSeq++}`, cat, name, src, aspect, anim });

  // 1. India Political, Physical, Rivers, Highlight & News Maps (40)
  const indiaModes = [
    ['India Full Map', (bg, l, st, ac) => `<rect width="260" height="270" rx="14" fill="${bg}"/><path d="${INDIA_PATH}" fill="${l}" stroke="${st}" stroke-width="4"/><circle cx="106" cy="86" r="6" fill="${ac}"/><text x="130" y="260" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="14" fill="${st}">INDIA</text>`],
    ['India Capital Pin', (bg, l, st, ac) => `<rect width="260" height="270" rx="14" fill="${bg}"/><path d="${INDIA_PATH}" fill="${l}" stroke="${st}" stroke-width="4"/><circle cx="108" cy="84" r="14" fill="${ac}" opacity="0.3"/><circle cx="108" cy="84" r="6" fill="${ac}"/><text x="134" y="88" font-family="sans-serif" font-weight="900" font-size="12" fill="${ac}">DELHI</text>`],
    ['India Flight Route', (bg, l, st, ac) => `<rect width="260" height="270" rx="14" fill="${bg}"/><path d="${INDIA_PATH}" fill="${l}" stroke="${st}" stroke-width="4"/><path d="M108,84 Q146,118 82,158" fill="none" stroke="${ac}" stroke-width="4" stroke-dasharray="7,5"/><circle cx="108" cy="84" r="5" fill="${ac}"/><circle cx="82" cy="158" r="5" fill="${ac}"/>`],
    ['India Physical Grid', (bg, l, st, ac) => `<rect width="260" height="270" rx="14" fill="${bg}"/><g stroke="${st}" stroke-opacity="0.2" stroke-width="1"><line x1="0" y1="68" x2="260" y2="68"/><line x1="0" y1="135" x2="260" y2="135"/><line x1="0" y1="202" x2="260" y2="202"/><line x1="86" y1="0" x2="86" y2="270"/><line x1="172" y1="0" x2="172" y2="270"/></g><path d="${INDIA_PATH}" fill="${l}" stroke="${st}" stroke-width="4"/>`],
    ['India Cutout PNG', (bg, l, st, ac) => `<path d="${INDIA_PATH}" fill="${l}" stroke="${st}" stroke-width="5"/><circle cx="108" cy="84" r="6" fill="${ac}"/>`]
  ];
  MAP_THEMES.forEach(([tn, bg, l, st, ac]) => {
    indiaModes.forEach(([mn, fn]) => addM('india', `${tn} ${mn}`, svgUrl('260 270', fn(bg, l, st, ac)), 0.96, 'ken_burns'));
  });

  // 2. World Political, Physical, Flight & Radar Maps (32)
  MAP_THEMES.forEach(([tn, bg, l, st, ac]) => {
    addM('world', `${tn} World Map`, svgUrl('320 190', `<rect width="320" height="190" rx="12" fill="${bg}"/>${WORLD_LAND} fill="${l}" stroke="${st}" stroke-width="2.5"/>`), 1.68, 'ken_burns');
    addM('world', `${tn} Global Routes`, svgUrl('320 190', `<rect width="320" height="190" rx="12" fill="${bg}"/>${WORLD_LAND} fill="${l}" stroke="${st}" stroke-width="2"/><path d="M74,62 Q150,14 232,76" fill="none" stroke="${ac}" stroke-width="3" stroke-dasharray="6,4"/><path d="M164,56 Q216,42 268,144" fill="none" stroke="${ac}" stroke-width="3" stroke-dasharray="6,4"/><circle cx="74" cy="62" r="5" fill="${ac}"/><circle cx="232" cy="76" r="5" fill="${ac}"/>`), 1.68, 'zoom_in');
    addM('world', `${tn} World Grid`, svgUrl('320 190', `<rect width="320" height="190" rx="12" fill="${bg}"/><g stroke="${st}" stroke-opacity="0.2"><line x1="0" y1="64" x2="320" y2="64"/><line x1="0" y1="128" x2="320" y2="128"/><line x1="80" y1="0" x2="80" y2="190"/><line x1="160" y1="0" x2="160" y2="190"/><line x1="240" y1="0" x2="240" y2="190"/></g>${WORLD_LAND} fill="${l}" stroke="${st}" stroke-width="2.5"/>`), 1.68, 'ken_burns');
    addM('world', `${tn} World Cutout`, svgUrl('320 190', `${WORLD_LAND} fill="${l}" stroke="${st}" stroke-width="3"/>`), 1.68, 'pop_in');
  });

  // 3. Continents & Key Indian Regions / States Focus Cards (32)
  ['Asia','Europe','North America','South America','Africa','Australia','Middle East','South Asia','North India','South India','West India','East India','Northeast India','Uttar Pradesh','Maharashtra','Rajasthan','Gujarat','Bihar','West Bengal','Madhya Pradesh','Tamil Nadu','Karnataka','Kerala','Punjab','Haryana','Delhi NCR','Jammu & Kashmir','Uttarakhand','Assam','Odisha','Telangana','Goa'].forEach((reg, i) => {
    const [, bg, l, st, ac] = MAP_THEMES[i % MAP_THEMES.length];
    addM('regions', `${reg} Focus`, svgUrl('240 150', `<rect width="240" height="150" rx="14" fill="${bg}" stroke="${st}" stroke-width="4"/><circle cx="120" cy="64" r="38" fill="${l}" stroke="${st}" stroke-width="3"/><circle cx="120" cy="64" r="10" fill="${ac}"/><text x="120" y="130" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="16" fill="${ac}">${reg.toUpperCase()}</text>`), 1.6, 'pop_in');
  });

  // 4. Animated Location Pins, Radar Pulses, Compass & Flight Paths (24)
  ['#EF4444','#FACC15','#22D3EE','#4ADE80','#EC4899','#FFFFFF'].forEach((col, i) => {
    addM('pins', `GPS Pin ${i+1}`, svgUrl('120 140', `<path d="M60,12 C34,12 16,32 16,58 C16,92 60,130 60,130 C60,130 104,92 104,58 C104,32 86,12 60,12 Z" fill="${col}" stroke="#0F172A" stroke-width="5"/><circle cx="60" cy="56" r="18" fill="#0F172A"/>`), 0.86, 'bounce');
    addM('pins', `Radar Pulse ${i+1}`, svgUrl('140 140', `<circle cx="70" cy="70" r="58" fill="none" stroke="${col}" stroke-width="4" opacity="0.45"/><circle cx="70" cy="70" r="36" fill="none" stroke="${col}" stroke-width="5" opacity="0.75"/><circle cx="70" cy="70" r="14" fill="${col}"/>`), 1.0, 'pulse');
    addM('pins', `Flight Arc ${i+1}`, svgUrl('220 110', `<path d="M18,92 Q110,4 202,92" fill="none" stroke="${col}" stroke-width="6" stroke-dasharray="10,7"/><circle cx="18" cy="92" r="8" fill="${col}"/><circle cx="202" cy="92" r="8" fill="${col}"/><text x="110" y="34" text-anchor="middle" font-size="24">✈️</text>`), 2.0, 'slide_left');
    addM('pins', `Compass Pro ${i+1}`, svgUrl('140 140', `<circle cx="70" cy="70" r="56" fill="#0F172A" stroke="${col}" stroke-width="5"/><polygon points="70,18 82,70 70,58 58,70" fill="${col}"/><polygon points="70,122 82,70 70,82 58,70" fill="#94A3B8"/><text x="70" y="16" text-anchor="middle" font-size="12" font-weight="900" fill="${col}">N</text>`), 1.0, 'spin_in');
  });

  let mapCat = 'india';
  function renderMapsStudio(tray, head, bindDone) {
    let q = '';
    const draw = () => {
      tray.innerHTML = head('🗺️ 128+ Animated Maps (India, World, States & Route Pins)') +
        HUB.searchBarHtml('Search maps (India, World, Delhi, UP, Radar, Pin, Flight)...', 'mp6Sr') +
        `<div class="sub-tabs" id="mp6Cats">${MAP_CATS.map(c => `<button class="sub-tab ${mapCat === c.id ? 'active' : ''}" data-mc="${c.id}">${c.label}</button>`).join('')}</div>
         <div class="mp6-grid" id="mp6Grid"></div>`;
      const renderList = () => {
        let list = q ? MAPS_DB : MAPS_DB.filter(x => x.cat === mapCat);
        if (q) list = list.filter(x => (x.name + ' ' + x.cat).toLowerCase().includes(q));
        const g = document.getElementById('mp6Grid');
        g.innerHTML = list.map(m => `<div class="mp6-tile" data-mid="${m.id}"><img src="${m.src}" alt="${m.name}" loading="lazy" /><span class="mp6-nm">${m.name}</span></div>`).join('') || '<div style="grid-column:1/-1;font-size:11px;color:#94A3B8;padding:10px;text-align:center;">No maps found.</div>';
        g.querySelectorAll('[data-mid]').forEach(card => card.onclick = () => {
          const m = MAPS_DB.find(x => x.id === card.dataset.mid); if (!m) return;
          const it = {
            id: IE.uid('S'), name: '🗺 ' + m.name, src: m.src,
            start: IE.state.currentTime, duration: 5, x: 50, y: 48,
            size: m.cat === 'pins' ? 28 : 56, aspect: m.aspect,
            opacity: 1, rotation: 0, animation: m.anim, animSpeed: 0.9, keyframes: []
          };
          IE.state.stickers.push(it); IE.selectItem('sticker', it.id);
          IE.pushUndo(); IE.renderTimeline(); IE.syncMonitor(false);
          IE.showToast(m.name + ' added to timeline!');
        });
      };
      tray.querySelectorAll('#mp6Cats .sub-tab').forEach(b => b.onclick = () => { mapCat = b.dataset.mc; tray.querySelectorAll('#mp6Cats .sub-tab').forEach(x => x.classList.toggle('active', x === b)); renderList(); });
      document.getElementById('mp6SrIn').oninput = e => { q = e.target.value.trim().toLowerCase(); renderList(); };
      document.getElementById('mp6SrClr').onclick = () => { document.getElementById('mp6SrIn').value = ''; q = ''; renderList(); };
      renderList(); bindDone();
    };
    draw();
    return true;
  }

  HUB.registerPack('maps-pack', {
    MAP_CATS, MAPS_DB,
    renderTool(toolId, tray, head, bindDone) {
      if (toolId === 'maps') return renderMapsStudio(tray, head, bindDone);
      return false;
    }
  });
})();
