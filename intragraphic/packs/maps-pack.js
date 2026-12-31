/* IntraGraphic Pack 6D — maps-pack.js
 * 120+ Procedural Vector Maps (Physical + Political + Dark Neon + Vintage + Blank Outline)
 * Categories:
 *   - India Full Maps (12 Styles: Political, Physical, Blank, Neon, Tiranga, Rivers, Mountains, Highways)
 *   - All 28 Indian States + 8 UTs (36 State Focus Maps with Capital & Region Pin — Political & Physical)
 *   - World & Continents Maps (24 Styles: World Political/Physical/Dark/Vintage + 7 Continents)
 *   - Major Countries Maps (24 Countries: USA, UK, Russia, China, Japan, UAE, Germany, France, Brazil...)
 *   - Map Pins, Compass & Route Overlays (28 Items: Glowing Pins, Radar, Flight Routes, Compass Roses, Callouts)
 * Features: Live Style Switcher (Political / Physical / Dark / Vintage / Blank), Labels ON/OFF,
 *           Universal Search, Favorites (❤️), Recent (🕒), GO TO TOP
 */
(() => {
  'use strict';
  const IG = window.IG;
  const HUB = window.IG_HUB;
  if (!IG || !HUB) return;

  /* ==================== 1. STYLES ==================== */
  const mapStyle = document.createElement('style');
  mapStyle.textContent = `
    .mp-grid-wrap { position:relative; max-height:205px; overflow-y:auto; padding-right:2px; }
    .mp-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:7px; }
    .mp-card { position:relative; background:#1E293B; border:1px solid #334155; border-radius:10px; padding:5px; cursor:pointer; display:flex; flex-direction:column; align-items:center; gap:3px; }
    .mp-card:active { border-color:#F97316; transform:scale(0.97); }
    .mp-card img { width:100%; aspect-ratio:4/3; object-fit:contain; border-radius:6px; background:#0F172A; }
    .mp-nm { font-size:9.5px; color:#E2E8F0; font-weight:700; text-align:center; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; width:100%; }
  `;
  document.head.appendChild(mapStyle);

  const svgWrap = (vb, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vb}">${body}</svg>`;
  const svgToUrl = (svg) => 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);

  /* ==================== 2. MAP THEMES (POLITICAL / PHYSICAL / DARK / VINTAGE / BLANK) ==================== */
  const MAP_THEMES = {
    political: { name: 'Political', ocean: '#BAE6FD', land: '#FDE68A', land2: '#86EFAC', land3: '#FDBA74', land4: '#C4B5FD', land5: '#FCA5A5', stroke: '#0F172A', text: '#0F172A', accent: '#DC2626' },
    physical:  { name: 'Physical',  ocean: '#7DD3FC', land: '#86EFAC', land2: '#4ADE80', land3: '#D97706', land4: '#A16207', land5: '#F8FAFC', stroke: '#14532D', text: '#1C1917', accent: '#0284C7' },
    dark:      { name: 'Dark Neon', ocean: '#020617', land: '#1E293B', land2: '#0F172A', land3: '#1E3A8A', land4: '#312E81', land5: '#334155', stroke: '#38BDF8', text: '#F8FAFC', accent: '#FACC15' },
    vintage:   { name: 'Vintage',   ocean: '#E7D5C0', land: '#D6B88D', land2: '#C4A484', land3: '#B48A60', land4: '#E5D3B3', land5: '#A67C52', stroke: '#451A03', text: '#451A03', accent: '#991B1B' },
    blank:     { name: 'Outline',   ocean: '#FFFFFF', land: '#FFFFFF', land2: '#F8FAFC', land3: '#FFFFFF', land4: '#F8FAFC', land5: '#FFFFFF', stroke: '#0F172A', text: '#0F172A', accent: '#EF4444' }
  };

  /* ==================== 3. CRISP INDIA SILHOUETTE & REGIONAL PATHS ==================== */
  const INDIA_OUTLINE = 'M102,16 L118,12 L134,20 L144,32 L134,44 L144,54 L132,64 L146,76 L166,82 L182,80 L196,72 L212,76 L220,90 L206,104 L200,122 L192,116 L186,98 L172,102 L168,118 L156,128 L142,146 L124,168 L114,196 L104,224 L94,242 L84,224 L74,192 L64,162 L58,136 L44,124 L26,118 L30,104 L46,98 L40,86 L58,72 L72,56 L82,36 L90,22 Z';

  // Regional overlay polygons inside India for Political/Physical richness
  const INDIA_REGIONS = [
    { name: 'North', d: 'M82,36 L102,16 L134,20 L144,32 L132,64 L112,74 L84,72 L72,56 Z', idx: 1 },
    { name: 'West', d: 'M58,72 L84,72 L96,108 L76,136 L58,136 L44,124 L26,118 L30,104 L46,98 L40,86 Z', idx: 3 },
    { name: 'Central', d: 'M84,72 L132,64 L146,76 L156,128 L128,136 L96,136 L76,136 L96,108 Z', idx: 0 },
    { name: 'East', d: 'M146,76 L166,82 L172,102 L168,118 L156,128 L142,146 L128,136 Z', idx: 4 },
    { name: 'Northeast', d: 'M166,82 L182,80 L196,72 L212,76 L220,90 L206,104 L200,122 L192,116 L186,98 L172,102 Z', idx: 2 },
    { name: 'South', d: 'M74,136 L142,146 L124,168 L114,196 L104,224 L94,242 L84,224 L74,192 L64,162 Z', idx: 5 }
  ];

  function buildIndiaMapSvg(themeKey, opts = {}) {
    const t = MAP_THEMES[themeKey] || MAP_THEMES.political;
    const cols = [t.land, t.land2, t.land3, t.land4, t.land5, t.land2];
    const showLbl = opts.labels !== false;
    let body = `<rect width="240" height="260" rx="14" fill="${t.ocean}"/>`;

    if (opts.tiranga) {
      body += `<defs><clipPath id="inTri"><path d="${INDIA_OUTLINE}"/></clipPath></defs>
        <g clip-path="url(#inTri)">
          <rect x="0" y="0" width="240" height="90" fill="#FF9933"/>
          <rect x="0" y="90" width="240" height="80" fill="#FFFFFF"/>
          <rect x="0" y="170" width="240" height="90" fill="#138808"/>
          <circle cx="106" cy="130" r="18" fill="none" stroke="#000080" stroke-width="3"/>
        </g>
        <path d="${INDIA_OUTLINE}" fill="none" stroke="#0F172A" stroke-width="3"/>`;
    } else {
      body += `<path d="${INDIA_OUTLINE}" fill="${t.land}" stroke="${t.stroke}" stroke-width="3"/>`;
      if (themeKey !== 'blank') {
        body += `<defs><clipPath id="inClip"><path d="${INDIA_OUTLINE}"/></clipPath></defs><g clip-path="url(#inClip)">`;
        INDIA_REGIONS.forEach(r => {
          body += `<path d="${r.d}" fill="${cols[r.idx % cols.length]}" stroke="${t.stroke}" stroke-width="1.2" opacity="0.92"/>`;
        });
        if (themeKey === 'physical' || opts.rivers) {
          // Himalayas + Rivers (Ganga, Brahmaputra, Godavari, Narmada)
          body += `<path d="M84,34 Q118,46 164,74" fill="none" stroke="#FFFFFF" stroke-width="6" opacity="0.7" stroke-linecap="round"/>`;
          body += `<path d="M98,66 Q126,86 166,104 M198,84 Q182,92 168,104 M66,128 Q106,124 148,136 M80,162 Q108,166 130,174" fill="none" stroke="#0284C7" stroke-width="2.5" stroke-linecap="round"/>`;
        }
        if (opts.highways) {
          // Golden Quadrilateral
          body += `<path d="M96,82 L54,148 L96,204 L156,118 Z" fill="none" stroke="#EF4444" stroke-width="2.5" stroke-dasharray="5,3"/>`;
        }
        body += `</g><path d="${INDIA_OUTLINE}" fill="none" stroke="${t.stroke}" stroke-width="2.8"/>`;
      }
    }

    // Islands (Lakshadweep & Andaman-Nicobar) + Compass
    body += `<g fill="${t.land2}" stroke="${t.stroke}" stroke-width="1">
      <circle cx="62" cy="212" r="2.2"/><circle cx="60" cy="220" r="1.8"/><circle cx="64" cy="226" r="1.8"/>
      <ellipse cx="182" cy="196" rx="2.5" ry="6"/><ellipse cx="184" cy="212" rx="2.5" ry="7"/><ellipse cx="186" cy="230" rx="2.2" ry="5"/>
    </g>`;

    // Highlight specific state pin if provided
    if (opts.pin) {
      const [px, py, stName, cap] = opts.pin;
      body += `<circle cx="${px}" cy="${py}" r="14" fill="${t.accent}" opacity="0.28"/>
        <circle cx="${px}" cy="${py}" r="6" fill="${t.accent}" stroke="#FFFFFF" stroke-width="2"/>`;
      if (showLbl) {
        body += `<rect x="14" y="218" width="212" height="32" rx="8" fill="rgba(15,23,42,0.88)" stroke="${t.accent}" stroke-width="2"/>
          <text x="120" y="233" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="11.5" fill="#FFFFFF">${stName}</text>
          <text x="120" y="245" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="8.5" fill="#FACC15">Capital: ${cap}</text>`;
      }
    } else if (showLbl) {
      body += `<text x="108" y="128" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="15" fill="${t.text}" opacity="0.88">INDIA</text>
        <circle cx="96" cy="82" r="3.5" fill="${t.accent}" stroke="#FFF" stroke-width="1.2"/>
        <text x="96" y="76" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="8" fill="${t.text}">New Delhi</text>
        <text x="38" y="182" font-family="sans-serif" font-style="italic" font-size="7.5" fill="${t.text}" opacity="0.65">Arabian Sea</text>
        <text x="142" y="182" font-family="sans-serif" font-style="italic" font-size="7.5" fill="${t.text}" opacity="0.65">Bay of Bengal</text>`;
    }
    if (opts.badge) {
      body += `<rect x="10" y="10" width="84" height="20" rx="6" fill="rgba(15,23,42,0.82)"/><text x="52" y="23" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="9" fill="#FACC15">${opts.badge}</text>`;
    }
    return svgWrap('240 260', body);
  }

  /* ==================== 4. WORLD & CONTINENTS VECTOR ENGINE ==================== */
  const CONTINENTS = {
    na: { name: 'North America', d: 'M18,24 L62,18 L86,34 L76,58 L54,66 L60,82 L46,78 L34,62 L18,46 Z', cx: 48, cy: 46 },
    sa: { name: 'South America', d: 'M62,88 L82,92 L94,114 L82,148 L68,158 L62,134 L56,106 Z', cx: 74, cy: 118 },
    eu: { name: 'Europe', d: 'M116,24 L152,20 L156,44 L138,52 L118,48 L112,36 Z', cx: 134, cy: 36 },
    af: { name: 'Africa', d: 'M114,56 L146,56 L160,76 L152,118 L134,136 L120,110 L108,82 Z', cx: 134, cy: 88 },
    as: { name: 'Asia', d: 'M154,20 L226,22 L248,44 L236,78 L206,88 L192,98 L176,82 L156,64 L152,44 Z', cx: 198, cy: 52 },
    au: { name: 'Australia', d: 'M208,112 L242,112 L248,136 L224,144 L204,132 Z', cx: 226, cy: 128 },
    an: { name: 'Antarctica', d: 'M40,168 L220,168 L232,176 L28,176 Z', cx: 130, cy: 173 }
  };

  function buildWorldMapSvg(themeKey, opts = {}) {
    const t = MAP_THEMES[themeKey] || MAP_THEMES.political;
    const cols = [t.land, t.land2, t.land3, t.land4, t.land5, t.land2, '#E2E8F0'];
    const showLbl = opts.labels !== false;
    let body = `<rect width="260" height="180" rx="12" fill="${t.ocean}"/>`;
    // Subtle lat/lon graticule
    body += `<g stroke="${t.stroke}" stroke-opacity="0.12" stroke-width="1">
      <line x1="0" y1="45" x2="260" y2="45"/><line x1="0" y1="90" x2="260" y2="90"/><line x1="0" y1="135" x2="260" y2="135"/>
      <line x1="65" y1="0" x2="65" y2="180"/><line x1="130" y1="0" x2="130" y2="180"/><line x1="195" y1="0" x2="195" y2="180"/>
    </g>`;

    const keys = Object.keys(CONTINENTS);
    keys.forEach((k, idx) => {
      const c = CONTINENTS[k];
      const isFocus = opts.focus === k;
      const fill = isFocus ? t.accent : (themeKey === 'blank' ? '#FFFFFF' : cols[idx % cols.length]);
      const op = opts.focus && !isFocus ? 0.38 : 0.95;
      body += `<path d="${c.d}" fill="${fill}" stroke="${t.stroke}" stroke-width="${isFocus ? 2.4 : 1.6}" opacity="${op}"/>`;
      if (showLbl && (!opts.focus || isFocus)) {
        body += `<text x="${c.cx}" y="${c.cy}" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="${isFocus ? 10 : 7}" fill="${isFocus ? '#FFFFFF' : t.text}">${c.name}</text>`;
      }
    });

    if (opts.routes) {
      body += `<path d="M52,46 Q116,18 190,66 M134,38 Q166,52 190,66 M190,66 Q210,96 226,126" fill="none" stroke="${t.accent}" stroke-width="2.2" stroke-dasharray="4,3"/>`;
    }
    if (opts.title && showLbl) {
      body += `<rect x="8" y="8" width="110" height="19" rx="6" fill="rgba(15,23,42,0.82)"/><text x="63" y="21" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="8.5" fill="#FACC15">${opts.title}</text>`;
    }
    return svgWrap('260 180', body);
  }

  /* ==================== 5. BUILD ALL 124 MAPS & MAP OVERLAYS ==================== */
  const MAP_CATS = [
    { id: 'india', label: 'India Maps (12)' },
    { id: 'states', label: 'All 36 States/UT' },
    { id: 'world', label: 'World/Cont (24)' },
    { id: 'countries', label: 'Countries (24)' },
    { id: 'pins', label: 'Pins/Routes (28)' }
  ];

  // All 28 Indian States + 8 Union Territories with approximate (x,y) pin on 240x260 India map
  const INDIA_STATES = [
    ['Andhra Pradesh', 'Amaravati', 112, 184],
    ['Arunachal Pradesh', 'Itanagar', 208, 82],
    ['Assam', 'Dispur', 196, 94],
    ['Bihar', 'Patna', 146, 98],
    ['Chhattisgarh', 'Raipur', 124, 134],
    ['Goa', 'Panaji', 70, 174],
    ['Gujarat', 'Gandhinagar', 50, 118],
    ['Haryana', 'Chandigarh', 90, 74],
    ['Himachal Pradesh', 'Shimla', 98, 52],
    ['Jharkhand', 'Ranchi', 148, 114],
    ['Karnataka', 'Bengaluru', 84, 186],
    ['Kerala', 'Thiruvananthapuram', 84, 218],
    ['Madhya Pradesh', 'Bhopal', 98, 120],
    ['Maharashtra', 'Mumbai', 76, 150],
    ['Manipur', 'Imphal', 208, 104],
    ['Meghalaya', 'Shillong', 188, 98],
    ['Mizoram', 'Aizawl', 202, 116],
    ['Nagaland', 'Kohima', 210, 94],
    ['Odisha', 'Bhubaneswar', 146, 136],
    ['Punjab', 'Chandigarh', 84, 60],
    ['Rajasthan', 'Jaipur', 68, 94],
    ['Sikkim', 'Gangtok', 170, 86],
    ['Tamil Nadu', 'Chennai', 102, 212],
    ['Telangana', 'Hyderabad', 104, 162],
    ['Tripura', 'Agartala', 192, 112],
    ['Uttar Pradesh', 'Lucknow', 118, 92],
    ['Uttarakhand', 'Dehradun', 108, 66],
    ['West Bengal', 'Kolkata', 164, 116],
    // 8 Union Territories
    ['Delhi (NCT)', 'New Delhi', 96, 82],
    ['Jammu & Kashmir', 'Srinagar / Jammu', 94, 34],
    ['Ladakh', 'Leh', 118, 28],
    ['Chandigarh (UT)', 'Chandigarh', 94, 62],
    ['Puducherry (UT)', 'Puducherry', 108, 214],
    ['Andaman & Nicobar', 'Port Blair', 184, 210],
    ['Lakshadweep (UT)', 'Kavaratti', 62, 218],
    ['Dadra & Daman (UT)', 'Daman', 58, 138]
  ];

  const MAJOR_COUNTRIES = [
    ['USA', 'Washington D.C.', '🇺🇸', 'M22,42 L134,34 L144,84 L106,104 L68,94 L24,82 Z'],
    ['United Kingdom', 'London', '🇬🇧', 'M68,20 L92,26 L98,74 L108,116 L58,124 L54,84 L64,52 Z'],
    ['Russia', 'Moscow', '🇷🇺', 'M14,54 L66,30 L146,36 L148,74 L112,92 L58,86 L18,82 Z'],
    ['China', 'Beijing', '🇨🇳', 'M24,44 L78,24 L132,38 L142,84 L108,116 L58,108 L22,82 Z'],
    ['Japan', 'Tokyo', '🇯🇵', 'M96,18 L116,32 L106,66 L84,96 L52,118 L40,104 L74,78 L88,46 Z'],
    ['UAE / Dubai', 'Abu Dhabi', '🇦🇪', 'M26,94 L72,88 L118,34 L134,54 L126,104 L42,112 Z'],
    ['Saudi Arabia', 'Riyadh', '🇸🇦', 'M32,34 L84,26 L134,76 L112,118 L52,112 L24,68 Z'],
    ['Germany', 'Berlin', '🇩🇪', 'M52,20 L108,24 L118,68 L106,124 L48,120 L42,68 Z'],
    ['France', 'Paris', '🇫🇷', 'M46,28 L102,22 L124,64 L108,118 L54,122 L32,72 Z'],
    ['Italy', 'Rome', '🇮🇹', 'M44,24 L82,22 L92,52 L116,104 L104,122 L76,92 L54,54 Z'],
    ['Canada', 'Ottawa', '🇨🇦', 'M18,52 L68,20 L138,32 L144,88 L88,104 L24,92 Z'],
    ['Australia', 'Canberra', '🇦🇺', 'M26,48 L78,26 L136,42 L140,94 L94,116 L32,102 Z'],
    ['Brazil', 'Brasília', '🇧🇷', 'M46,22 L116,34 L136,74 L94,128 L68,124 L34,72 Z'],
    ['Nepal', 'Kathmandu', '🇳🇵', 'M18,52 L64,44 L144,76 L134,98 L62,84 L14,72 Z'],
    ['Sri Lanka', 'Colombo', '🇱🇰', 'M68,20 L92,38 L104,88 L88,126 L62,122 L54,76 Z'],
    ['Bangladesh', 'Dhaka', '🇧🇩', 'M56,22 L104,34 L112,92 L92,124 L54,112 L48,62 Z'],
    ['Pakistan', 'Islamabad', '🇵🇰', 'M76,20 L118,32 L112,86 L76,124 L36,112 L48,68 Z'],
    ['South Korea', 'Seoul', '🇰🇷', 'M56,22 L98,28 L108,82 L94,122 L54,114 L48,64 Z'],
    ['Singapore', 'Singapore', '🇸🇬', 'M26,64 L82,36 L138,58 L112,104 L46,102 Z'],
    ['Israel', 'Jerusalem', '🇮🇱', 'M72,16 L92,22 L96,76 L82,128 L68,124 L66,64 Z'],
    ['Egypt', 'Cairo', '🇪🇬', 'M32,26 L122,28 L128,118 L32,118 Z'],
    ['South Africa', 'Pretoria', '🇿🇦', 'M34,42 L118,28 L134,76 L96,120 L42,108 Z'],
    ['Mexico', 'Mexico City', '🇲🇽', 'M20,30 L74,36 L118,86 L138,108 L98,114 L52,82 L18,52 Z'],
    ['Argentina', 'Buenos Aires', '🇦🇷', 'M62,16 L108,28 L96,86 L72,134 L54,122 L56,64 Z']
  ];

  const MAP_PINS = [
    ['Red Pin', '#EF4444', 'pin'], ['Blue Pin', '#3B82F6', 'pin'], ['Green Pin', '#22C55E', 'pin'], ['Gold Pin', '#FACC15', 'pin'],
    ['Purple Pin', '#A855F7', 'pin'], ['Orange Pin', '#F97316', 'pin'], ['Cyan Pin', '#06B6D4', 'pin'], ['Black Pin', '#0F172A', 'pin'],
    ['Radar Red', '#EF4444', 'radar'], ['Radar Cyan', '#22D3EE', 'radar'], ['Radar Green', '#22C55E', 'radar'], ['Radar Gold', '#FACC15', 'radar'],
    ['Compass Classic', '#0F172A', 'compass'], ['Compass Gold', '#F59E0B', 'compass'], ['Compass Cyan', '#06B6D4', 'compass'], ['Compass Red', '#DC2626', 'compass'],
    ['Route Curved Red', '#EF4444', 'route'], ['Route Curved Gold', '#FACC15', 'route'], ['Route Curved Cyan', '#22D3EE', 'route'], ['Route Flight Plane', '#38BDF8', 'flight'],
    ['Flag Marker Red', '#DC2626', 'flagpin'], ['Flag Marker Green', '#16A34A', 'flagpin'], ['Flag Marker Gold', '#EAB308', 'flagpin'], ['Flag Marker Blue', '#2563EB', 'flagpin'],
    ['Map Legend Box', '#0F172A', 'legend'], ['Scale Bar 500km', '#0F172A', 'scale'], ['North Arrow N', '#FACC15', 'north'], ['Target Crosshair', '#EF4444', 'crosshair']
  ];

  function buildPinSvg(name, col, type) {
    if (type === 'pin') {
      return svgWrap('120 140', `<path d="M60 12 C32 12 16 32 16 56 C16 90 60 132 60 132 C60 132 104 90 104 56 C104 32 88 12 60 12 Z" fill="${col}" stroke="#FFFFFF" stroke-width="5"/><circle cx="60" cy="54" r="18" fill="#FFFFFF"/>`);
    }
    if (type === 'radar') {
      return svgWrap('140 140', `<circle cx="70" cy="70" r="58" fill="${col}" opacity="0.16"/><circle cx="70" cy="70" r="40" fill="${col}" opacity="0.28"/><circle cx="70" cy="70" r="22" fill="${col}" opacity="0.5"/><circle cx="70" cy="70" r="10" fill="${col}" stroke="#FFFFFF" stroke-width="3"/>`);
    }
    if (type === 'compass') {
      return svgWrap('140 140', `<circle cx="70" cy="70" r="56" fill="#0F172A" stroke="${col}" stroke-width="5"/><polygon points="70,16 82,70 70,58 58,70" fill="#EF4444"/><polygon points="70,124 82,70 70,82 58,70" fill="#E2E8F0"/><text x="70" y="13" text-anchor="middle" font-size="13" font-weight="900" fill="${col}">N</text>`);
    }
    if (type === 'route' || type === 'flight') {
      return svgWrap('200 100', `<path d="M16 80 Q100 6 184 68" fill="none" stroke="${col}" stroke-width="6" stroke-dasharray="10,7" stroke-linecap="round"/><circle cx="16" cy="80" r="8" fill="${col}" stroke="#FFF" stroke-width="2"/><circle cx="184" cy="68" r="8" fill="${col}" stroke="#FFF" stroke-width="2"/>${type === 'flight' ? `<text x="100" y="38" text-anchor="middle" font-size="26">✈️</text>` : ''}`);
    }
    if (type === 'flagpin') {
      return svgWrap('120 140', `<rect x="28" y="16" width="8" height="112" rx="4" fill="#CBD5E1"/><polygon points="36,18 104,38 36,64" fill="${col}" stroke="#FFFFFF" stroke-width="3"/>`);
    }
    if (type === 'legend') {
      return svgWrap('200 110', `<rect x="6" y="6" width="188" height="98" rx="12" fill="#0F172A" stroke="#FACC15" stroke-width="4"/><text x="20" y="30" font-family="sans-serif" font-weight="900" font-size="14" fill="#FACC15">MAP LEGEND</text><rect x="20" y="42" width="16" height="12" fill="#EF4444"/><text x="44" y="53" font-family="sans-serif" font-size="12" fill="#FFF">Highlight Zone</text><rect x="20" y="64" width="16" height="12" fill="#22C55E"/><text x="44" y="75" font-family="sans-serif" font-size="12" fill="#FFF">Safe / Active</text><rect x="20" y="84" width="16" height="12" fill="#38BDF8"/><text x="44" y="95" font-family="sans-serif" font-size="12" fill="#FFF">Water / Route</text>`);
    }
    if (type === 'scale') {
      return svgWrap('220 70', `<rect x="10" y="28" width="50" height="14" fill="#0F172A" stroke="#FFF" stroke-width="2"/><rect x="60" y="28" width="50" height="14" fill="#FFFFFF" stroke="#0F172A" stroke-width="2"/><rect x="110" y="28" width="50" height="14" fill="#0F172A" stroke="#FFF" stroke-width="2"/><rect x="160" y="28" width="50" height="14" fill="#FFFFFF" stroke="#0F172A" stroke-width="2"/><text x="110" y="60" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="14" fill="#FFFFFF">0 — 500 KM</text>`);
    }
    if (type === 'north') {
      return svgWrap('100 130', `<polygon points="50,12 78,86 50,68 22,86" fill="${col}" stroke="#0F172A" stroke-width="4"/><text x="50" y="118" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="28" fill="${col}">N</text>`);
    }
    return svgWrap('140 140', `<circle cx="70" cy="70" r="46" fill="none" stroke="${col}" stroke-width="6"/><line x1="70" y1="8" x2="70" y2="132" stroke="${col}" stroke-width="4"/><line x1="8" y1="70" x2="132" y2="70" stroke="${col}" stroke-width="4"/><circle cx="70" cy="70" r="8" fill="${col}"/>`);
  }

  function buildCountryCardSvg(name, cap, flag, pathD, themeKey, showLbl) {
    const t = MAP_THEMES[themeKey] || MAP_THEMES.political;
    let body = `<rect width="160" height="150" rx="12" fill="${t.ocean}"/>
      <path d="${pathD}" fill="${t.land}" stroke="${t.stroke}" stroke-width="3"/>`;
    if (showLbl) {
      body += `<rect x="8" y="112" width="144" height="30" rx="7" fill="rgba(15,23,42,0.88)"/>
        <text x="80" y="126" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="11" fill="#FFFFFF">${flag} ${name}</text>
        <text x="80" y="138" text-anchor="middle" font-family="sans-serif" font-size="8" fill="#FACC15">${cap}</text>`;
    }
    return svgWrap('160 150', body);
  }

  /* ==================== 6. MAPS STUDIO UI RENDERER ==================== */
  function renderMapsStudio(tray, head, bindDone) {
    let cat = 'india', theme = 'political', showLabels = true, query = '', mode = 'all';

    tray.innerHTML = head('🗺️ Maps Studio — India, 36 States & World (Physical + Political)') +
      HUB.searchBarHtml('Search state, country, world, rivers, pin (e.g. Bihar, USA)...', 'mpSr') +
      `<div class="scroll-row" style="margin-bottom:6px;">
        ${Object.keys(MAP_THEMES).map(tk => `<button class="btn sm ${tk === theme ? 'active' : ''}" data-mpth="${tk}">${MAP_THEMES[tk].name}</button>`).join('')}
        <button class="btn sm ${showLabels ? 'teal' : ''}" id="mpLblTog">🏷️ Labels: ${showLabels ? 'ON' : 'OFF'}</button>
      </div>
      <div class="sub-tabs" id="mpCatTabs">
        ${MAP_CATS.map(c => `<button class="sub-tab ${c.id === cat ? 'active' : ''}" data-mpc="${c.id}">${c.label}</button>`).join('')}
      </div>
      <div class="mp-grid-wrap" id="mpWrap">
        <div class="mp-grid" id="mpGrid"></div>
        <div style="text-align:center;">
          <button class="bg-go-top" id="mpGoTop">▲ GO TO TOP</button>
        </div>
      </div>`;

    const wrap = document.getElementById('mpWrap');
    const grid = document.getElementById('mpGrid');
    const goTop = document.getElementById('mpGoTop');
    const srchIn = document.getElementById('mpSrIn');
    const favBtn = document.getElementById('mpSrFavBtn');
    const recBtn = document.getElementById('mpSrRecBtn');

    function getCatalogItems() {
      const items = [];
      // 1. India Full Maps (12)
      const indiaVariants = [
        ['mp_in_pol', 'India Political', () => buildIndiaMapSvg('political', { labels: showLabels, badge: 'POLITICAL' })],
        ['mp_in_phy', 'India Physical', () => buildIndiaMapSvg('physical', { labels: showLabels, rivers: true, badge: 'PHYSICAL' })],
        ['mp_in_drk', 'India Dark Neon', () => buildIndiaMapSvg('dark', { labels: showLabels, badge: 'DARK NEON' })],
        ['mp_in_vin', 'India Vintage', () => buildIndiaMapSvg('vintage', { labels: showLabels, badge: 'VINTAGE' })],
        ['mp_in_blk', 'India Blank Quiz', () => buildIndiaMapSvg('blank', { labels: false, badge: 'OUTLINE' })],
        ['mp_in_tri', 'India Tiranga Map', () => buildIndiaMapSvg(theme, { labels: showLabels, tiranga: true, badge: 'TIRANGA' })],
        ['mp_in_riv', 'India Rivers Map', () => buildIndiaMapSvg('physical', { labels: showLabels, rivers: true, badge: 'RIVERS' })],
        ['mp_in_hwy', 'India Highways', () => buildIndiaMapSvg('dark', { labels: showLabels, highways: true, badge: 'HIGHWAYS' })],
        ['mp_in_cur', `India (${MAP_THEMES[theme].name})`, () => buildIndiaMapSvg(theme, { labels: showLabels })],
        ['mp_in_nl', 'India No Labels', () => buildIndiaMapSvg(theme, { labels: false })],
        ['mp_in_phy2', 'Himalaya & Plains', () => buildIndiaMapSvg('physical', { labels: false, rivers: true })],
        ['mp_in_neon2', 'India News Desk', () => buildIndiaMapSvg('dark', { labels: showLabels, highways: true, badge: 'LIVE NEWS' })]
      ];
      indiaVariants.forEach(([id, name, fn]) => items.push({ id, cat: 'india', name, tags: (name + ' india bharat physical political').toLowerCase(), build: fn }));

      // 2. All 28 States + 8 UTs (36)
      INDIA_STATES.forEach(([st, cap, px, py], i) => {
        items.push({
          id: `mp_st_${i}`, cat: 'states', name: st,
          tags: `${st} ${cap} india state ut map`.toLowerCase(),
          build: () => buildIndiaMapSvg(theme, { labels: showLabels, pin: [px, py, st, cap] })
        });
      });

      // 3. World & Continents (24)
      const worldVars = [
        ['mp_wd_pol', 'World Political', () => buildWorldMapSvg('political', { labels: showLabels, title: 'WORLD POLITICAL' })],
        ['mp_wd_phy', 'World Physical', () => buildWorldMapSvg('physical', { labels: showLabels, title: 'WORLD PHYSICAL' })],
        ['mp_wd_drk', 'World Dark Neon', () => buildWorldMapSvg('dark', { labels: showLabels, title: 'GLOBAL NEWS' })],
        ['mp_wd_vin', 'World Vintage', () => buildWorldMapSvg('vintage', { labels: showLabels, title: 'ATLAS VINTAGE' })],
        ['mp_wd_blk', 'World Blank Map', () => buildWorldMapSvg('blank', { labels: false, title: 'OUTLINE' })],
        ['mp_wd_rte', 'World Air Routes', () => buildWorldMapSvg('dark', { labels: showLabels, routes: true, title: 'GLOBAL ROUTES' })],
        ['mp_wd_cur', `World (${MAP_THEMES[theme].name})`, () => buildWorldMapSvg(theme, { labels: showLabels })],
        ['mp_wd_nl', 'World Clean', () => buildWorldMapSvg(theme, { labels: false })],
        ['mp_wd_trd', 'Global Trade Map', () => buildWorldMapSvg('political', { labels: showLabels, routes: true, title: 'TRADE ROUTES' })],
        ['mp_wd_phy2', 'World Terrain', () => buildWorldMapSvg('physical', { labels: false })]
      ];
      worldVars.forEach(([id, name, fn]) => items.push({ id, cat: 'world', name, tags: (name + ' world earth globe atlas').toLowerCase(), build: fn }));
      Object.keys(CONTINENTS).forEach(k => {
        const cn = CONTINENTS[k].name;
        items.push({ id: `mp_cn_${k}`, cat: 'world', name: `${cn} Political`, tags: `${cn} continent world political`.toLowerCase(), build: () => buildWorldMapSvg('political', { labels: showLabels, focus: k, title: cn.toUpperCase() }) });
        items.push({ id: `mp_cnp_${k}`, cat: 'world', name: `${cn} Physical`, tags: `${cn} continent world physical`.toLowerCase(), build: () => buildWorldMapSvg('physical', { labels: showLabels, focus: k, title: cn.toUpperCase() }) });
      });

      // 4. Major Countries (24)
      MAJOR_COUNTRIES.forEach(([nm, cap, fl, d], i) => {
        items.push({
          id: `mp_ct_${i}`, cat: 'countries', name: `${fl} ${nm}`,
          tags: `${nm} ${cap} country map world`.toLowerCase(),
          build: () => buildCountryCardSvg(nm, cap, fl, d, theme, showLabels)
        });
      });

      // 5. Map Pins, Compass & Routes (28)
      MAP_PINS.forEach(([nm, col, tp], i) => {
        items.push({
          id: `mp_pn_${i}`, cat: 'pins', name: nm,
          tags: `${nm} ${tp} map pin marker compass route`.toLowerCase(),
          build: () => buildPinSvg(nm, col, tp)
        });
      });
      return items;
    }

    function drawMaps(resetScroll = false) {
      favBtn.classList.toggle('active', mode === 'fav');
      recBtn.classList.toggle('active', mode === 'rec');
      const all = getCatalogItems();
      let list = all;
      if (mode === 'fav') {
        const ids = HUB.favs.maps || [];
        list = all.filter(m => ids.includes(m.id));
      } else if (mode === 'rec') {
        const ids = HUB.getRecents('maps');
        list = ids.map(id => all.find(m => m.id === id)).filter(Boolean);
      } else if (query) {
        const q = query.toLowerCase();
        list = all.filter(m => m.tags.includes(q));
      } else {
        list = all.filter(m => m.cat === cat);
      }

      if (resetScroll) wrap.scrollTop = 0;
      if (!list.length) {
        grid.innerHTML = `<div style="grid-column:1/-1;font-size:12px;color:#94A3B8;padding:14px;text-align:center;">No maps found.</div>`;
        return;
      }

      grid.innerHTML = list.map(m => {
        const isF = HUB.isFav('maps', m.id);
        return `<div class="mp-card" data-mpid="${m.id}">
          <button class="ig-fav-btn ${isF ? 'on' : ''}" data-mpfav="${m.id}">♥</button>
          <img src="${svgToUrl(m.build())}" alt="${m.name}" loading="lazy" />
          <div class="mp-nm">${m.name}</div>
        </div>`;
      }).join('');

      grid.querySelectorAll('[data-mpfav]').forEach(btn => btn.onclick = e => {
        e.stopPropagation();
        HUB.toggleFav('maps', btn.dataset.mpfav);
        drawMaps(false);
      });
      grid.querySelectorAll('[data-mpid]').forEach(card => card.onclick = async () => {
        const item = list.find(x => x.id === card.dataset.mpid);
        if (!item) return;
        await IG.addImageLayerFromSrc(svgToUrl(item.build()), item.name, 'sticker');
        HUB.pushRecent('maps', item.id);
      });
    }

    tray.querySelectorAll('[data-mpth]').forEach(b => b.onclick = () => {
      theme = b.dataset.mpth;
      tray.querySelectorAll('[data-mpth]').forEach(x => x.classList.toggle('active', x === b));
      drawMaps(false);
    });
    document.getElementById('mpLblTog').onclick = () => {
      showLabels = !showLabels;
      const btn = document.getElementById('mpLblTog');
      btn.classList.toggle('teal', showLabels);
      btn.textContent = `🏷️ Labels: ${showLabels ? 'ON' : 'OFF'}`;
      drawMaps(false);
    };
    tray.querySelectorAll('#mpCatTabs .sub-tab').forEach(b => b.onclick = () => {
      cat = b.dataset.mpc; mode = 'all';
      tray.querySelectorAll('#mpCatTabs .sub-tab').forEach(x => x.classList.toggle('active', x === b));
      drawMaps(true);
    });
    wrap.addEventListener('scroll', () => goTop.classList.toggle('show', wrap.scrollTop > 120));
    goTop.onclick = () => wrap.scrollTo({ top: 0, behavior: 'smooth' });
    srchIn.oninput = e => { query = e.target.value.trim(); mode = 'all'; drawMaps(true); };
    document.getElementById('mpSrClr').onclick = () => { srchIn.value = ''; query = ''; drawMaps(true); };
    favBtn.onclick = () => { mode = mode === 'fav' ? 'all' : 'fav'; drawMaps(true); };
    recBtn.onclick = () => { mode = mode === 'rec' ? 'all' : 'rec'; drawMaps(true); };

    drawMaps(true);
    bindDone();
    return true;
  }

  /* ==================== 7. UPDATE ELEMENTS TAB LABEL & REGISTER PACK ==================== */
  const _prevStrip = IG.renderActionStrip;
  IG.renderActionStrip = function () {
    _prevStrip();
    if (IG.state.activeTab === 'objects') {
      IG.actionStrip.querySelectorAll('.act-btn .lb').forEach(lb => {
        if (lb.textContent.trim() === 'Maps') lb.textContent = 'Maps 120+';
      });
    }
  };

  HUB.registerPack('maps-pack', {
    MAP_CATS,
    INDIA_STATES,
    MAJOR_COUNTRIES,
    renderTool(toolId, tray, head, bindDone) {
      if (toolId === 'maps_panel') return renderMapsStudio(tray, head, bindDone);
      return false;
    }
  });

  IG.renderActionStrip();
})();
