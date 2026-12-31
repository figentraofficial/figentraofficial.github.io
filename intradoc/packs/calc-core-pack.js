/* IntraDoc Pack 3 — packs/calc-core-pack.js
 * World-Class Pro Calculator Engine + Smart Parcha + Hinglish Notepad + Future Modes + Hidden Vault + 32-Category Hub
 * 100% Offline, Zero Ads on Calculator Screen, Bilingual (EN | हिंदी)
 */
(() => {
  'use strict';
  const IDOC = window.IDOC;
  const HUB = window.IDOC_HUB;
  if (!IDOC || !HUB) return;

  const css = document.createElement('style');
  css.id = 'idocCalcCoreCss';
  css.textContent = `
    .cp-top-tabs { display:flex; gap:6px; overflow-x:auto; scrollbar-width:none; margin-bottom:10px; }
    .cp-top-tabs::-webkit-scrollbar { display:none; }
    .cp-tab { height:33px; padding:0 12px; border-radius:10px; border:1px solid #2D3B52; background:#111827; color:#94A3B8; font-size:11.5px; font-weight:800; cursor:pointer; white-space:nowrap; flex-shrink:0; }
    .cp-tab.active { background:#2563EB; border-color:#3B82F6; color:#FFF; }

    .cp-shell { background:#111827; border:1px solid #2D3B52; border-radius:16px; padding:11px; margin-bottom:12px; }
    .cp-shell.stealth .cp-res { font-size:18px !important; opacity:0.65; }
    .cp-shell.stealth .cp-expr { filter:blur(2px); }
    .cp-shell.onehand-l .cp-keypad { width:84%; margin-right:auto; }
    .cp-shell.onehand-r .cp-keypad { width:84%; margin-left:auto; }

    .cp-disp { background:#020617; border:1px solid #1E293B; border-radius:13px; padding:10px 12px; text-align:right; margin-bottom:8px; position:relative; touch-action:pan-y; }
    .cp-badges { display:flex; justify-content:space-between; align-items:center; gap:4px; margin-bottom:4px; flex-wrap:wrap; }
    .cp-chip { font-size:9.5px; font-weight:800; padding:2px 7px; border-radius:999px; background:#1E293B; color:#94A3B8; border:1px solid #334155; cursor:pointer; }
    .cp-chip.on { background:rgba(20,184,166,0.2); color:#5EEAD4; border-color:#14B8A6; }
    .cp-chip.warn { background:rgba(245,158,11,0.2); color:#FDE047; border-color:#F59E0B; }

    .cp-expr { font-size:14px; color:#94A3B8; min-height:20px; word-break:break-all; line-height:1.3; }
    .cp-res { font-size:30px; font-weight:900; color:#F8FAFC; font-variant-numeric:tabular-nums; margin-top:2px; line-height:1.15; transition:font-size 0.15s; }
    .cp-words { font-size:11px; color:#5EEAD4; font-weight:700; min-height:16px; margin-top:3px; }
    .cp-timecost { font-size:10.5px; color:#FDBA74; font-weight:700; margin-top:2px; display:none; }
    .cp-fatwarn { font-size:10.5px; color:#FDE047; background:rgba(245,158,11,0.16); border:1px solid rgba(245,158,11,0.4); border-radius:7px; padding:4px 8px; margin-top:5px; text-align:left; display:none; }

    .cp-chhutta { display:flex; gap:5px; overflow-x:auto; scrollbar-width:none; margin-bottom:7px; }
    .cp-chhutta::-webkit-scrollbar { display:none; }
    .cp-ch-btn { height:25px; padding:0 8px; border-radius:7px; border:1px solid #2D3B52; background:#162033; color:#CBD5E1; font-size:10px; font-weight:800; white-space:nowrap; cursor:pointer; flex-shrink:0; }
    .cp-ch-btn:active { background:#2563EB; color:#FFF; }

    .cp-bubbles { display:flex; gap:5px; margin-bottom:8px; overflow-x:auto; scrollbar-width:none; }
    .cp-bubbles::-webkit-scrollbar { display:none; }
    .cp-bub { height:27px; padding:0 9px; border-radius:999px; font-size:10px; font-weight:800; border:1.5px solid; cursor:pointer; white-space:nowrap; flex-shrink:0; display:inline-flex; align-items:center; gap:4px; }

    .cp-util-row { display:flex; gap:5px; margin-bottom:7px; overflow-x:auto; scrollbar-width:none; }
    .cp-util-row::-webkit-scrollbar { display:none; }
    .cp-ukey { height:31px; padding:0 9px; border-radius:8px; border:1px solid #2D3B52; background:#162033; color:#E2E8F0; font-size:11px; font-weight:800; cursor:pointer; white-space:nowrap; flex-shrink:0; }
    .cp-ukey:active { background:#2563EB; color:#FFF; }
    .cp-ukey.on { background:#0F766E; border-color:#14B8A6; color:#FFF; }

    .cp-keypad { display:grid; grid-template-columns:repeat(4,1fr); gap:6px; transition:width 0.15s; }
    .cp-k { height:50px; border-radius:12px; border:1px solid #2D3B52; background:#1E293B; color:#F8FAFC; font-size:18px; font-weight:800; cursor:pointer; user-select:none; }
    .cp-k:active { transform:scale(0.95); background:#334155; }
    .cp-k.op { background:#1E3A8A; border-color:#3B82F6; color:#93C5FD; }
    .cp-k.fn { background:#162033; border-color:#334155; color:#CBD5E1; font-size:13.5px; }
    .cp-k.clr { background:rgba(239,68,68,0.18); border-color:rgba(239,68,68,0.45); color:#FCA5A5; }
    .cp-k.eq { background:linear-gradient(135deg,#14B8A6,#0D9488); border-color:#14B8A6; color:#042F2E; font-size:22px; }

    .cp-slider-box { background:#0B1120; border:1px solid #2D3B52; border-radius:10px; padding:7px 10px; margin-bottom:8px; display:none; }
    .cp-slider-box.show { display:block; }

    .cp-parcha-row { display:flex; align-items:center; gap:6px; background:#1E293B; border:1px solid #2D3B52; border-radius:10px; padding:7px 9px; margin-bottom:6px; }
    .cp-np-wrap { display:grid; grid-template-columns:1fr 96px; gap:6px; align-items:stretch; }
    .cp-np-out { background:#020617; border:1px solid #1E293B; border-radius:10px; padding:8px 6px; font-size:12px; font-weight:800; color:#5EEAD4; text-align:right; line-height:1.58; overflow-y:auto; max-height:200px; }

    .cp-cat-grid { display:grid; grid-template-columns:repeat(2,1fr); gap:8px; }
    .cp-cat-card { background:#1E293B; border:1px solid #2D3B52; border-radius:12px; padding:10px; text-align:left; color:#F8FAFC; cursor:pointer; display:flex; flex-direction:column; gap:4px; }
    .cp-cat-card:active { border-color:#3B82F6; transform:scale(0.98); }
  `;
  document.head.appendChild(css);

  /* ==================== HELPERS: EXACT MATH, INDIAN/INTL WORDS, DESI VOICE PARSER ==================== */
  const cleanNum = n => (isFinite(n) ? Number(Number(n).toPrecision(12)) : 0);

  const ONES_EN = ['','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Eleven','Twelve','Thirteen','Fourteen','Fifteen','Sixteen','Seventeen','Eighteen','Nineteen'];
  const TENS_EN = ['','','Twenty','Thirty','Forty','Fifty','Sixty','Seventy','Eighty','Ninety'];
  function twoDigitEn(n) {
    if (n < 20) return ONES_EN[n];
    return TENS_EN[Math.floor(n / 10)] + (n % 10 ? ' ' + ONES_EN[n % 10] : '');
  }
  function numberToWords(num, style = 'in', lang = 'en') {
    if (!isFinite(num)) return '';
    if (num === 0) return lang === 'hi' ? 'शून्य' : 'Zero';
    const neg = num < 0;
    const abs = Math.abs(num);
    const intPart = Math.floor(abs);
    if (lang === 'hi') {
      if (abs >= 1e7) return (neg ? 'माइनस ' : '') + (abs / 1e7).toFixed(2).replace(/\.00$/, '') + ' करोड़';
      if (abs >= 1e5) return (neg ? 'माइनस ' : '') + (abs / 1e5).toFixed(2).replace(/\.00$/, '') + ' लाख';
      if (abs >= 1e3) return (neg ? 'माइनस ' : '') + (abs / 1e3).toFixed(2).replace(/\.00$/, '') + ' हज़ार';
      return (neg ? 'माइनस ' : '') + abs.toLocaleString('en-IN');
    }
    if (intPart >= 1e12) return (neg ? 'Minus ' : '') + (abs / 1e9).toFixed(2) + ' Billion';
    const parts = [];
    let rem = intPart;
    if (style === 'in') {
      const cr = Math.floor(rem / 1e7); rem %= 1e7;
      const lk = Math.floor(rem / 1e5); rem %= 1e5;
      const th = Math.floor(rem / 1e3); rem %= 1e3;
      const hd = Math.floor(rem / 100); rem %= 100;
      if (cr) parts.push((cr < 100 ? twoDigitEn(cr) : cr.toLocaleString('en-IN')) + ' Crore');
      if (lk) parts.push(twoDigitEn(lk) + ' Lakh');
      if (th) parts.push(twoDigitEn(th) + ' Thousand');
      if (hd) parts.push(ONES_EN[hd] + ' Hundred');
      if (rem) parts.push(twoDigitEn(rem));
    } else {
      const bn = Math.floor(rem / 1e9); rem %= 1e9;
      const mn = Math.floor(rem / 1e6); rem %= 1e6;
      const th = Math.floor(rem / 1e3); rem %= 1e3;
      const hd = Math.floor(rem / 100); rem %= 100;
      if (bn) parts.push(twoDigitEn(bn) + ' Billion');
      if (mn) parts.push((mn < 100 ? twoDigitEn(mn) : mn) + ' Million');
      if (th) parts.push((th < 100 ? twoDigitEn(th) : th) + ' Thousand');
      if (hd) parts.push(ONES_EN[hd] + ' Hundred');
      if (rem) parts.push(twoDigitEn(rem));
    }
    const dec = Math.round((abs - intPart) * 100);
    const out = (neg ? 'Minus ' : '') + (parts.join(' ') || 'Zero') + (dec > 0 ? ` .${String(dec).padStart(2, '0')}` : '');
    return out;
  }

  // Evaluate expression in BODMAS or Indian Shopkeeper Step-by-Step mode
  function evaluateExpr(rawExpr, mode = 'bodmas') {
    if (!rawExpr || !rawExpr.trim()) return { ok: true, val: 0 };
    let s = rawExpr.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/,/g, '');
    // Smart percent: A + B% => A + (A*B/100), A - B% => A - (A*B/100)
    s = s.replace(/(\d+(?:\.\d+)?)\s*([+\-])\s*(\d+(?:\.\d+)?)%/g, '($1$2($1*$3/100))');
    s = s.replace(/(\d+(?:\.\d+)?)%/g, '($1/100)');
    s = s.replace(/[^0-9+\-*\/.()]/g, '');
    s = s.replace(/[+\-*\/.]+$/, '');
    if (!s) return { ok: true, val: 0 };

    if (mode === 'shop') {
      // Left-to-right step-by-step evaluation like Casio desk calculator (10 + 10 * 2 = 40)
      const tokens = s.match(/\d+(?:\.\d+)?|[+\-*\/]/g);
      if (!tokens || !tokens.length) return { ok: false, val: 0 };
      let acc = parseFloat(tokens[0]) || 0;
      for (let i = 1; i < tokens.length - 1; i += 2) {
        const op = tokens[i], rhs = parseFloat(tokens[i + 1]);
        if (isNaN(rhs)) break;
        if (op === '+') acc += rhs;
        else if (op === '-') acc -= rhs;
        else if (op === '*') acc *= rhs;
        else if (op === '/') acc = rhs === 0 ? 0 : acc / rhs;
      }
      return { ok: isFinite(acc), val: cleanNum(acc) };
    }

    try {
      const v = Function('"use strict";return (' + s + ')')();
      return { ok: isFinite(v), val: cleanNum(v) };
    } catch (_) {
      return { ok: false, val: 0 };
    }
  }

  // Desi Hindi/Hinglish Natural Voice Parser
  function parseDesiVoice(spoken) {
    let t = String(spoken || '').toLowerCase().trim();
    const rep = [
      [/सवा\s*दो\s*हज़ार|sawa\s*do\s*hazar/g, '2250'],
      [/सवा\s*लाख|sawa\s*lakh/g, '125000'],
      [/डेढ़\s*लाख|dedh\s*lakh/g, '150000'],
      [/ढाई\s*लाख|dhai\s*lakh/g, '250000'],
      [/सवा\s*हज़ार|sawa\s*hazar/g, '1250'],
      [/डेढ़\s*हज़ार|dedh\s*hazar/g, '1500'],
      [/ढाई\s*हज़ार|dhai\s*hazar/g, '2500'],
      [/सवा\s*सौ|sawa\s*sau/g, '125'],
      [/डेढ़\s*सौ|dedh\s*sau/g, '150'],
      [/ढाई\s*सौ|dhai\s*sau/g, '250'],
      [/पौने\s*तीन|paune\s*teen/g, '2.75'],
      [/पौने\s*दो|paune\s*do/g, '1.75'],
      [/डेढ़\s*गुना|dedh\s*guna/g, '*1.5'],
      [/दुगुना|duguna|double/g, '*2'],
      [/आधा|aadha|half/g, '/2'],
      [/दर्जन|darjan|dozen/g, '*12'],
      [/हज़ार|hazar|thousand/g, '*1000'],
      [/लाख|lakh/g, '*100000'],
      [/करोड़|crore/g, '*10000000'],
      [/सौ|sau|hundred/g, '*100'],
      [/जोड़|जमा|plus|add|aur|और/g, '+'],
      [/घटाव|माइनस|minus|kam|कम/g, '-'],
      [/गुणा|guna|times|into|x/g, '*'],
      [/भाग|bhaag|divide|by/g, '/'],
      [/प्रतिशत|टका|percent|gst/g, '%']
    ];
    rep.forEach(([rx, r]) => { t = t.replace(rx, ' ' + r + ' '); });
    const expr = t.replace(/[^0-9+\-*\/.%()]/g, '');
    return expr;
  }

  // Smart Dirty Copy-Paste Sanitizer ("₹14,500/-" or "Rs. 2,350.50" -> "14500")
  function sanitizeDirtyPaste(txt) {
    return String(txt || '')
      .replace(/₹|rs\.?|inr|\$|€|£|\/\-|,/gi, '')
      .replace(/×/g, '*').replace(/÷/g, '/')
      .replace(/[^0-9+\-*\/.%()]/g, '');
  }

  /* ==================== HIDDEN CALCULATOR VAULT (INDEXEDDB) ==================== */
  let cvDbP = null;
  function getCalcVaultDB() {
    if (!cvDbP) {
      cvDbP = new Promise((res, rej) => {
        const q = indexedDB.open('IntraDocCalcVaultDB', 1);
        q.onupgradeneeded = () => { if (!q.result.objectStoreNames.contains('items')) q.result.createObjectStore('items', { keyPath: 'id' }); };
        q.onsuccess = () => res(q.result);
        q.onerror = () => rej(q.error);
      });
    }
    return cvDbP;
  }
  const cvAll = async () => { const db = await getCalcVaultDB(); return new Promise((r, j) => { const q = db.transaction('items', 'readonly').objectStore('items').getAll(); q.onsuccess = () => r(q.result || []); q.onerror = () => j(q.error); }); };
  const cvPut = async o => { const db = await getCalcVaultDB(); return new Promise((r, j) => { const t = db.transaction('items', 'readwrite'); t.objectStore('items').put(o); t.oncomplete = r; t.onerror = () => j(t.error); }); };
  const cvDel = async id => { const db = await getCalcVaultDB(); return new Promise((r, j) => { const t = db.transaction('items', 'readwrite'); t.objectStore('items').delete(id); t.oncomplete = r; t.onerror = () => j(t.error); }); };

  /* ==================== 32-CATEGORY HUB INDEX (LAZY LOADS BATCH 4 & 5 PACKS) ==================== */
  const CALC_SUITES = [
    { id: 'daily', pack: 'calc-daily-finance', ic: '📅', en: 'Daily, Date, Units & Bills', hi: 'दैनिक, उम्र, यूनिट, छूट, बिजली', sub: 'Age, Date Diff, Time Zone, Units, Double Discount, Bargain, Shrinkflation, Fuel, Electricity, Tip' },
    { id: 'finance', pack: 'calc-daily-finance', ic: '💰', en: 'Finance, Bank, Gold & Tax', hi: 'EMI, SIP, ब्याज, सोना, टैक्स, करेंसी', sub: 'EMI, No-Cost EMI Meter, SIP, Interest, FD/RD/PPF/EPF/NPS, SWP, CTC-Tax, Gold 22K/24K, 160+ Currency, Inflation' },
    { id: 'business', pack: 'calc-daily-finance', ic: '🏪', en: 'Business, GST & Cash Counter', hi: 'GST, नोट काउंटर, मार्जिन, शिपिंग', sub: 'GST+/GST-, Cash Note Counter, Margin/Markup, Break-Even, ROI/ROAS, Payroll, Volumetric, Auto-Bucket, Leakage' },
    { id: 'land', pack: 'calc-land-study-eng', ic: '🗺️', en: 'Land, Property & Construction', hi: 'बीघा/कट्ठा, नक्शा एरिया, ईंट-सीमेंट', sub: 'State-wise Land Converter, Draw-to-Measure Area, Construction Cost, Brick/Cement/Steel, Tiles/Paint, Stamp Duty' },
    { id: 'study', pack: 'calc-land-study-eng', ic: '🎓', en: 'Students, Scientific & Graph', hi: 'साइंटिफिक, ग्राफ, 75% अटेंडेंस, CGPA', sub: 'Scientific, 2D Graphing, Equation/Matrix/Stats, Percentage/CGPA/SGPA, 75% Attendance, Molar Mass & pH' },
    { id: 'eng', pack: 'calc-land-study-eng', ic: '⚙️', en: 'Engineering, Solar & Trades', hi: 'इलेक्ट्रिकल, सोलर, AC टन, फीट-इंच', sub: 'Ohm Law/Resistor, Solar/Inverter Backup, AC Tonnage, Metal Weight, Civil BBS, Feet-Inch-Soot' },
    { id: 'coding', pack: 'calc-land-study-eng', ic: '💻', en: 'Coding, IT & Networking', hi: 'बाइनरी/हेक्स, IP सबनेट, कलर, CSS', sub: 'Programmer (Bin/Oct/Dec/Hex/Bitwise), IP Subnet/CIDR, Data/Download Time, HEX/RGB/CMYK, CSS/Aspect, Unix' },
    { id: 'health', pack: 'calc-pro-niche', ic: '❤️', en: 'Health, Fitness & Medical', hi: 'BMI, कैलोरी, प्रोटीन, प्रेग्नेंसी, नींद', sub: 'BMI, BMR/TDEE, Macro/Protein, Body Fat, Water, Period/Pregnancy, Pace, Sleep Cycle, Medical Dosage' },
    { id: 'farming', pack: 'calc-pro-niche', ic: '🌾', en: 'Farming, Dairy & Pets', hi: 'बीज/खाद, दूध फैट-SNF, पंप HP, पेट्स', sub: 'Seed/Fertilizer, Milk Fat/SNF Rate, Crop Yield/Pump HP, Pet Age/Food, Aquarium, Poultry/Cattle Feed' },
    { id: 'creator', pack: 'calc-pro-niche', ic: '🎬', en: 'Creators, E-Com, Crypto & Print', hi: 'YouTube/IG, Amazon सेलर, प्रिंट/बुक', sub: 'YT/IG RPM, Video Bitrate, BPM, Exposure, Amazon/Flipkart/Meesho Profit, CPM/CPC, Crypto/SaaS, Book Spine/GSM/CBM' },
    { id: 'niche', pack: 'calc-pro-niche', ic: '🧭', en: 'EV, Sports, Culture, Home & Lab', hi: 'EV, क्रिकेट NRR, ज़कात, पार्टी, लकड़ी CFT', sub: 'EV Charge, Cricket NRR, Chess Elo, Zakat/Numerology/Hijri, Weather/dB, WPM, Party/Pizza, Wood CFT, Bakery, Drone, Decision Matrix' },
    { id: 'unique', pack: 'calc-pro-niche', ic: '🚀', en: 'Live Meter, Tap-Count & Formulas', hi: 'लाइव मीटर, फोटो गिनती, कस्टम फॉर्मूला', sub: 'Live Running Meter (₹/hr), Photo Tap-to-Count, Visual Linked Cards, Custom Shareable Formula Builder, Saved-It Streak' }
  ];

  /* ==================== MOUNT MAIN CALCULATOR PRO UI ==================== */
  function mount(root) {
    if (!root || root.dataset.mounted === '1') return;
    root.dataset.mounted = '1';

    root.innerHTML = `
      <div class="idoc-guide-box" data-guide-tool="calc_core">
        <div class="idoc-guide-head">
          <span class="idoc-guide-title" id="cpGuideTog">💡 <span id="cpGuideLbl">Quick Pro Calc Tips</span> <small style="opacity:.7;">▾</small></span>
          <div class="idoc-guide-ctrl">
            <button type="button" class="idoc-g-lang ${HUB.lang === 'en' ? 'active' : ''}" data-cgl="en">EN</button>
            <button type="button" class="idoc-g-lang ${HUB.lang === 'hi' ? 'active' : ''}" data-cgl="hi">हिंदी</button>
          </div>
        </div>
        <div class="idoc-guide-body" id="cpGuideBody"></div>
      </div>

      <div class="cp-top-tabs" id="cpMainTabs">
        <button type="button" class="cp-tab active" data-cpt="calc">🧮 Main Pro</button>
        <button type="button" class="cp-tab" data-cpt="parcha">🧾 Parcha &amp; Notepad</button>
        <button type="button" class="cp-tab" data-cpt="smart">⚡ Smart Modes</button>
        <button type="button" class="cp-tab" data-cpt="suites">📚 All 32 Fields</button>
      </div>

      <!-- TAB 1: MAIN PRO CALCULATOR -->
      <div id="cpPane_calc">
        <div class="cp-shell" id="cpShell">
          <div class="cp-disp" id="cpDisp">
            <div class="cp-badges">
              <div style="display:flex;gap:4px;flex-wrap:wrap;">
                <button type="button" class="cp-chip on" id="cpModeBtn">BODMAS</button>
                <button type="button" class="cp-chip" id="cpFmtBtn">IN (1,00,000)</button>
                <button type="button" class="cp-chip" id="cpHandBtn">👐 Full</button>
                <button type="button" class="cp-chip" id="cpStealthBtn">👁️ Normal</button>
              </div>
              <div style="display:flex;gap:4px;">
                <button type="button" class="cp-chip" id="cpUndoClrBtn" title="Undo Clear">↶ Undo</button>
                <button type="button" class="cp-chip" id="cpPasteBtn" title="Smart Dirty Paste">📋 Paste</button>
              </div>
            </div>
            <div class="cp-expr" id="cpExpr"></div>
            <div class="cp-res" id="cpRes">0</div>
            <div class="cp-words" id="cpWords">Zero</div>
            <div class="cp-timecost" id="cpTimeCost"></div>
            <div class="cp-fatwarn" id="cpFatWarn"></div>
          </div>

          <!-- Instant Chhutta / Change & Shop Rounding Strip -->
          <div class="cp-chhutta" id="cpChhutta"></div>

          <!-- Color-Coded Memory Bubbles -->
          <div class="cp-bubbles" id="cpBubbles"></div>

          <!-- What-If Number Slider -->
          <div class="cp-slider-box" id="cpSliderBox">
            <div class="label"><span>🎚️ What-If Slider (Last Number)</span><span id="cpSlVal">0</span></div>
            <input type="range" id="cpWhatIfSl" min="0" max="1000" value="0" />
          </div>

          <!-- Pro Action Strip -->
          <div class="cp-util-row">
            <button type="button" class="cp-ukey" id="cpVoiceBtn">🎤 Desi Voice</button>
            <button type="button" class="cp-ukey" id="cpSpeakBtn">🔊 Read Back</button>
            <button type="button" class="cp-ukey" id="cpSliderTog">🎚️ Slider</button>
            <button type="button" class="cp-ukey" id="cpAddParchaBtn">➕ Parcha</button>
            <button type="button" class="cp-ukey" id="cpUpiQrBtn">▦ Pay QR</button>
            <button type="button" class="cp-ukey" id="cpRound5Btn">₹5 Round</button>
            <button type="button" class="cp-ukey" id="cpRound10Btn">₹10 Round</button>
            <button type="button" class="cp-ukey" id="cpVaultCfgBtn">🔐 Vault PIN</button>
          </div>

          <!-- Pro Keypad (Includes 00, 000, GT, MU, M+, %) -->
          <div class="cp-keypad" id="cpKeypad">
            <button type="button" class="cp-k fn" data-k="GT">GT</button>
            <button type="button" class="cp-k fn" data-k="MU">MU</button>
            <button type="button" class="cp-k fn" data-k="M+">M+</button>
            <button type="button" class="cp-k fn" data-k="MR">MR</button>

            <button type="button" class="cp-k clr" data-k="C">C</button>
            <button type="button" class="cp-k fn" data-k="BS">⌫</button>
            <button type="button" class="cp-k op" data-k="%">%</button>
            <button type="button" class="cp-k op" data-k="/">÷</button>

            <button type="button" class="cp-k" data-k="7">7</button>
            <button type="button" class="cp-k" data-k="8">8</button>
            <button type="button" class="cp-k" data-k="9">9</button>
            <button type="button" class="cp-k op" data-k="*">×</button>

            <button type="button" class="cp-k" data-k="4">4</button>
            <button type="button" class="cp-k" data-k="5">5</button>
            <button type="button" class="cp-k" data-k="6">6</button>
            <button type="button" class="cp-k op" data-k="-">−</button>

            <button type="button" class="cp-k" data-k="1">1</button>
            <button type="button" class="cp-k" data-k="2">2</button>
            <button type="button" class="cp-k" data-k="3">3</button>
            <button type="button" class="cp-k op" data-k="+">+</button>

            <button type="button" class="cp-k" data-k="00">00</button>
            <button type="button" class="cp-k" data-k="0">0</button>
            <button type="button" class="cp-k" data-k=".">.</button>
            <button type="button" class="cp-k eq" data-k="=">=</button>
          </div>
          <div style="display:flex;gap:6px;margin-top:6px;">
            <button type="button" class="btn sm" style="flex:1;" data-k="000">000</button>
            <button type="button" class="btn sm" style="flex:1;" id="cpGstPlus">+18% GST</button>
            <button type="button" class="btn sm" style="flex:1;" id="cpGstMinus">−18% GST</button>
            <button type="button" class="btn sm" style="flex:1;" id="cpCopyRes">📋 Copy</button>
          </div>
        </div>

        <!-- Inline UPI QR / Vault / SOS Dynamic Drawer -->
        <div class="card-box" id="cpModalBox" style="display:none;"></div>
      </div>

      <!-- TAB 2: ITEMIZED DIGITAL PARCHA & HINGLISH NOTEPAD MATH -->
      <div id="cpPane_parcha" style="display:none;">
        <div class="card-box">
          <div class="label"><span>🧾 Itemized Digital Parcha (WhatsApp Receipt + Settlement)</span><strong id="cpParchaTot" style="color:#5EEAD4;">₹ 0</strong></div>
          <div class="row" style="margin-bottom:7px;">
            <input id="cpPrLabel" class="input" placeholder="Item name (e.g. Chini 5kg)" />
            <input id="cpPrAmt" type="number" class="input" placeholder="Amount ₹" style="max-width:110px;" />
            <button type="button" class="btn primary" id="cpPrAdd" style="max-width:60px;">+</button>
          </div>
          <div id="cpParchaList" style="max-height:210px;overflow-y:auto;margin-bottom:8px;"></div>
          <div class="row" style="margin-bottom:6px;">
            <button type="button" class="btn sm primary" id="cpPrPng">🖼️ WhatsApp PNG</button>
            <button type="button" class="btn sm teal" id="cpPrSettle">✅ Lock &amp; Settle</button>
            <button type="button" class="btn sm" id="cpPrShift">🔄 Shift Handover</button>
            <button type="button" class="btn sm danger" id="cpPrClr" style="max-width:48px;">🗑</button>
          </div>
        </div>

        <div class="card-box">
          <div class="label"><span>📝 Smart Hinglish Notepad Math + Range + Mixed Units</span><strong id="cpNpTotal" style="color:#FACC15;">Total: 0</strong></div>
          <div class="cp-np-wrap">
            <textarea id="cpNpIn" class="textarea" style="min-height:170px;font-size:12.5px;line-height:1.58;" placeholder="Kiraya 12000&#10;Bijli 1850&#10;Chini 2*48&#10;2 kg + 350 g&#10;12000..15000 * 6&#10;$15 + 1200"></textarea>
            <div class="cp-np-out" id="cpNpOut"></div>
          </div>
          <div style="font-size:10.5px;color:#94A3B8;margin-top:6px;">Edit any line above — total updates live! Supports <code>kg+g</code>, <code>hr+min</code>, <code>$ + ₹</code> &amp; Range <code>12000..15000*6</code>.</div>
        </div>
      </div>

      <!-- TAB 3: FUTURE SMART MODES (TIME-COST, REVERSE TARGET-FIRST, QR TRANSFER) -->
      <div id="cpPane_smart" style="display:none;">
        <div class="card-box">
          <div class="label"><span>⏳ Time-Cost Mode (Zindagi ke Ghante Gino)</span></div>
          <div class="row" style="margin-bottom:7px;">
            <input id="cpTcIncome" type="number" class="input" placeholder="Monthly Income ₹ (Private)" />
            <input id="cpTcHours" type="number" class="input" value="200" placeholder="Work Hrs/Mo" style="max-width:110px;" />
            <button type="button" class="btn teal" id="cpTcSave" style="max-width:85px;">Save</button>
          </div>
          <div id="cpTcHint" style="font-size:11px;color:#94A3B8;">Once set, Main Pro Calculator automatically shows how many hours/days of work any price equals!</div>
        </div>

        <div class="card-box">
          <div class="label"><span>🔁 Reverse / Target-First Calculator (Ulta Hisaab)</span></div>
          <div class="field">
            <select id="cpRevType" class="select">
              <option value="invoice">Need Exact In-Hand ₹ after GST + TDS → Find Invoice</option>
              <option value="mrp">Have Fixed Budget ₹ after Discount % → Find Max MRP</option>
            </select>
          </div>
          <div class="row" style="margin-bottom:8px;">
            <input id="cpRevTarget" type="number" class="input" value="50000" placeholder="Target ₹" />
            <input id="cpRevP1" type="number" class="input" value="18" placeholder="GST/Disc %" style="max-width:95px;" />
            <input id="cpRevP2" type="number" class="input" value="10" placeholder="TDS %" style="max-width:85px;" />
          </div>
          <div class="stat-banner" id="cpRevOut">Result will appear here</div>
        </div>

        <div class="card-box">
          <div class="label"><span>🔋 Battery-Dead QR Transfer (Move Hisaab to Another Phone)</span></div>
          <div class="row" style="margin-bottom:8px;">
            <button type="button" class="btn primary" id="cpQrGen">▦ Generate Transfer QR</button>
            <button type="button" class="btn teal" id="cpQrCopy">📋 Copy Sync Code</button>
          </div>
          <div id="cpQrOut" style="text-align:center;"></div>
        </div>
      </div>

      <!-- TAB 4: ALL 32 FIELD CALCULATORS HUB -->
      <div id="cpPane_suites" style="display:none;">
        <div class="search-bar" style="margin-bottom:8px;">
          <span class="search-ic">🔍</span>
          <input type="search" id="cpSuiteSearch" placeholder="Search: emi, bigha, gst, bmi, solar, gold, attendance, cricket..." />
        </div>
        <div class="cp-cat-grid" id="cpSuiteGrid"></div>
        <div id="cpSuiteHost" style="margin-top:10px;"></div>
      </div>
    `;

    /* ---------- GUIDE STRIP ---------- */
    const setGuide = l => {
      root.querySelectorAll('[data-cgl]').forEach(x => x.classList.toggle('active', x.dataset.cgl === l));
      root.querySelector('#cpGuideLbl').textContent = l === 'hi' ? 'प्रो कैलकुलेटर शॉर्ट गाइड' : 'Quick Pro Calc Tips';
      root.querySelector('#cpGuideBody').textContent = l === 'hi'
        ? '1. सामान्य हिसाब करें (00/000, Undo, Paste, Desi Voice, Swipe ×2/÷2) → 2. Parcha टैब में WhatsApp रसीद व Hinglish नोटपैड → 3. हिडन वॉल्ट के लिए गुप्त PIN (डिफ़ॉल्ट 7860) + = दबाएं।'
        : '1. Calculate fast (00/000, Clear Undo, Smart Paste, Voice, Swipe ×2/÷2) → 2. Use Parcha for WhatsApp receipts & Hinglish Notepad → 3. Hidden Vault: type secret PIN (default 7860) + =.';
    };
    setGuide(HUB.lang);
    root.querySelector('#cpGuideTog').onclick = () => root.querySelector('.idoc-guide-box').classList.toggle('collapsed');
    root.querySelectorAll('[data-cgl]').forEach(b => b.onclick = () => setGuide(b.dataset.cgl));

    /* ---------- MAIN TABS ---------- */
    root.querySelectorAll('#cpMainTabs .cp-tab').forEach(b => b.onclick = () => {
      const t = b.dataset.cpt;
      root.querySelectorAll('#cpMainTabs .cp-tab').forEach(x => x.classList.toggle('active', x === b));
      ['calc', 'parcha', 'smart', 'suites'].forEach(p => { root.querySelector('#cpPane_' + p).style.display = t === p ? 'block' : 'none'; });
      if (t === 'suites') renderSuitesGrid();
    });

    /* ---------- STATE & PERSISTENCE ---------- */
    const loadJ = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || 'null') || d; } catch (_) { return d; } };
    const saveJ = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {} };

    let expr = localStorage.getItem('idoc_calc_expr') || '';
    let lastCleared = '';
    let calcMode = localStorage.getItem('idoc_calc_mode') || 'bodmas'; // bodmas | shop
    let numStyle = localStorage.getItem('idoc_calc_fmt') || 'in'; // in | intl
    let handMode = 0; // 0 full, 1 left, 2 right
    let stealth = false;
    let grandTotal = 0;
    let memVal = 0;
    let curVal = 0;
    let parcha = loadJ('idoc_calc_parcha', []);
    let bubbles = loadJ('idoc_calc_bubbles', [
      { id: 'udhaar', name: 'Udhaar', col: '#EF4444', val: 0 },
      { id: 'bachat', name: 'Bachat', col: '#22C55E', val: 0 },
      { id: 'trip', name: 'Trip', col: '#3B82F6', val: 0 },
      { id: 'extra', name: 'Extra', col: '#F59E0B', val: 0 }
    ]);

    const el = id => root.querySelector('#' + id);

    function formatDisplayNum(n) {
      if (!isFinite(n)) return '0';
      return n.toLocaleString(numStyle === 'in' ? 'en-IN' : 'en-US', { maximumFractionDigits: 8 });
    }

    function updateTimeCost(v) {
      const inc = Number(localStorage.getItem('idoc_tc_income') || 0);
      const hrs = Number(localStorage.getItem('idoc_tc_hours') || 200);
      const box = el('cpTimeCost');
      if (inc > 0 && hrs > 0 && Math.abs(v) > 0) {
        const rate = inc / hrs;
        const needHrs = Math.abs(v) / rate;
        const days = (needHrs / 8).toFixed(1);
        box.style.display = 'block';
        box.textContent = HUB.lang === 'hi'
          ? `⏳ यह खरीदने के लिए ~${needHrs.toFixed(1)} घंटे (${days} दिन) काम लगेगा`
          : `⏳ Costs ~${needHrs.toFixed(1)} hrs (${days} work days) of your life`;
      } else box.style.display = 'none';
    }

    function checkFatFinger(raw) {
      const nums = (raw.match(/\d+(?:\.\d+)?/g) || []).map(Number).filter(n => n > 0);
      const warn = el('cpFatWarn');
      if (nums.length >= 3) {
        const last = nums[nums.length - 1];
        const prevAvg = nums.slice(0, -1).reduce((a, b) => a + b, 0) / (nums.length - 1);
        if (prevAvg > 0 && last > prevAvg * 25) {
          warn.style.display = 'block';
          warn.textContent = HUB.lang === 'hi'
            ? `⚠️ Fat-Finger अलर्ट: ${last.toLocaleString('en-IN')} बाकी संख्याओं से बहुत बड़ा है, कृपया जांच लें!`
            : `⚠️ Fat-Finger Guard: ${last.toLocaleString('en-IN')} is 25× larger than average — double check!`;
          if (navigator.vibrate) navigator.vibrate(40);
          return;
        }
      }
      warn.style.display = 'none';
    }

    function renderChhutta(v) {
      const box = el('cpChhutta');
      if (!isFinite(v) || v <= 0 || v > 50000) { box.innerHTML = ''; return; }
      const notes = [50, 100, 200, 500, 1000, 2000, 5000].filter(n => n > v).slice(0, 4);
      box.innerHTML = notes.map(n => `<button type="button" class="cp-ch-btn" data-ch="${n}">₹${n} → ₹${cleanNum(n - v)} back</button>`).join('');
    }

    function renderBubbles() {
      const box = el('cpBubbles');
      box.innerHTML = bubbles.map((b, i) => `
        <button type="button" class="cp-bub" data-bi="${i}" style="color:${b.col};border-color:${b.col};background:${b.col}18;" title="Tap to insert, Long-press or double-tap to save">
          ● ${b.name}: ${b.val ? b.val.toLocaleString('en-IN') : '0'}
        </button>
      `).join('');
      box.querySelectorAll('[data-bi]').forEach(btn => {
        let pressT = null;
        btn.onpointerdown = () => {
          pressT = setTimeout(() => {
            const b = bubbles[Number(btn.dataset.bi)];
            b.val = curVal; saveJ('idoc_calc_bubbles', bubbles); renderBubbles();
            IDOC.showToast(`Saved ${curVal} to ${b.name}`);
            pressT = null;
          }, 420);
        };
        btn.onpointerup = () => {
          if (pressT) {
            clearTimeout(pressT); pressT = null;
            const b = bubbles[Number(btn.dataset.bi)];
            if (b.val) { expr += String(b.val); renderCalc(); }
            else { b.val = curVal; saveJ('idoc_calc_bubbles', bubbles); renderBubbles(); IDOC.showToast(`Saved ${curVal} to ${b.name}`); }
          }
        };
      });
    }

    function renderCalc() {
      el('cpExpr').textContent = expr.split('*').join('×').split('/').join('÷');
      const r = evaluateExpr(expr, calcMode);
      if (r.ok) {
        curVal = r.val;
        el('cpRes').textContent = formatDisplayNum(curVal);
        el('cpWords').textContent = numberToWords(curVal, numStyle, HUB.lang);
        updateTimeCost(curVal);
        renderChhutta(curVal);
      }
      checkFatFinger(expr);
      try { localStorage.setItem('idoc_calc_expr', expr); } catch (_) {}
    }

    /* ---------- KEYPAD + HIDDEN VAULT + 1-TAP SOS GPS ---------- */
    function openHiddenVaultModal() {
      const box = el('cpModalBox');
      box.style.display = 'block';
      const renderItems = async () => {
        const list = (await cvAll()).sort((a, b) => b.ts - a.ts);
        box.innerHTML = `
          <div class="label"><span>🔐 Hidden Calculator Vault (Private On-Device)</span><button type="button" class="btn sm danger" id="cvCloseBtn">✕ Lock</button></div>
          <div class="row" style="margin-bottom:7px;">
            <input id="cvNoteIn" class="input" placeholder="Private Note / Secret text..." />
            <button type="button" class="btn sm teal" id="cvAddNote" style="max-width:75px;">+ Note</button>
          </div>
          <label class="btn sm primary full" for="cvFileIn" style="margin-bottom:8px;">📷 Hide Photo / PDF inside Vault</label>
          <input type="file" id="cvFileIn" class="hidden-input" accept="image/*,application/pdf" />
          <div class="file-list">${list.length ? list.map(it => `
            <div class="file-item">
              <div class="fi-info"><div class="fi-name">${it.kind === 'note' ? '📝 ' + it.text : '🔒 ' + it.name}</div><div class="fi-meta">${new Date(it.ts).toLocaleString()}</div></div>
              ${it.blob ? `<button type="button" class="btn sm primary" data-cvdl="${it.id}">⬇️</button>` : ''}
              <button type="button" class="btn sm danger" data-cvrm="${it.id}">✕</button>
            </div>
          `).join('') : '<div style="font-size:11.5px;color:#94A3B8;text-align:center;padding:10px;">Vault empty. Add private notes or photos/PDFs.</div>'}</div>
        `;
        el('cvCloseBtn').onclick = () => { box.style.display = 'none'; box.innerHTML = ''; };
        el('cvAddNote').onclick = async () => {
          const txt = el('cvNoteIn').value.trim(); if (!txt) return;
          await cvPut({ id: 'N_' + Date.now(), kind: 'note', text: txt, ts: Date.now() });
          renderItems();
        };
        el('cvFileIn').onchange = async e => {
          const f = e.target.files?.[0]; if (!f) return;
          await cvPut({ id: 'F_' + Date.now(), kind: 'file', name: f.name, mime: f.type, blob: f, ts: Date.now() });
          renderItems(); e.target.value = '';
        };
        box.querySelectorAll('[data-cvdl]').forEach(b => b.onclick = () => {
          const it = list.find(x => x.id === b.dataset.cvdl);
          if (it?.blob) IDOC.downloadBlob(it.blob, it.name);
        });
        box.querySelectorAll('[data-cvrm]').forEach(b => b.onclick = async () => {
          await cvDel(b.dataset.cvrm); renderItems();
        });
      };
      renderItems();
    }

    function openSosModal() {
      const box = el('cpModalBox');
      box.style.display = 'block';
      const savedNum = localStorage.getItem('idoc_sos_num') || '';
      box.innerHTML = `
        <div class="label"><span>🚨 1-Tap SOS GPS Alert</span><button type="button" class="btn sm" id="sosClose">✕</button></div>
        <div class="row" style="margin-bottom:7px;">
          <input id="sosNum" class="input" placeholder="Emergency WhatsApp/Phone (e.g. 9198...)" value="${savedNum}" />
          <button type="button" class="btn sm teal" id="sosSaveNum" style="max-width:75px;">Save</button>
        </div>
        <button type="button" class="btn danger full" id="sosSendBtn">📍 Send Live GPS Location via WhatsApp</button>
      `;
      el('sosClose').onclick = () => { box.style.display = 'none'; };
      el('sosSaveNum').onclick = () => { localStorage.setItem('idoc_sos_num', el('sosNum').value.trim()); IDOC.showToast('SOS contact saved'); };
      el('sosSendBtn').onclick = () => {
        const num = (el('sosNum').value || '').replace(/\D/g, '');
        const sendUrl = loc => {
          const msg = encodeURIComponent(`EMERGENCY SOS! Please help me. My location: ${loc}`);
          window.open(num ? `https://wa.me/${num}?text=${msg}` : `https://wa.me/?text=${msg}`, '_blank');
        };
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(p => sendUrl(`https://maps.google.com/?q=${p.coords.latitude},${p.coords.longitude}`), () => sendUrl('GPS unavailable'));
        } else sendUrl('GPS unavailable');
      };
    }

    function handleKey(k) {
      if (navigator.vibrate) navigator.vibrate(10);
      if (k === 'C') {
        if (expr) lastCleared = expr;
        expr = ''; curVal = 0; renderCalc(); return;
      }
      if (k === 'BS') { expr = expr.slice(0, -1); renderCalc(); return; }
      if (k === 'GT') { expr = String(cleanNum(grandTotal)); renderCalc(); IDOC.showToast('Grand Total: ' + grandTotal); return; }
      if (k === 'M+') { memVal = cleanNum(memVal + curVal); IDOC.showToast('M+ Memory: ' + memVal); return; }
      if (k === 'MR') { expr += String(memVal); renderCalc(); return; }
      if (k === 'MU') {
        // Markup: Cost / (1 - Margin%) -> if expr is A+B% or A/B, show quick markup
        const m = expr.match(/^(\d+(?:\.\d+)?)\s*[+\-*\/]\s*(\d+(?:\.\d+)?)$/);
        if (m) {
          const cost = Number(m[1]), pct = Number(m[2]);
          if (pct > 0 && pct < 100) { expr = String(cleanNum(cost / (1 - pct / 100))); renderCalc(); IDOC.showToast(`MU (${pct}% margin)`); return; }
        }
        IDOC.showToast('MU tip: Type Cost + Margin% then tap MU'); return;
      }
      if (k === '=') {
        const vaultPin = localStorage.getItem('idoc_calc_vault_pin') || '7860';
        if (expr === vaultPin) { expr = ''; renderCalc(); openHiddenVaultModal(); return; }
        if (expr === '112*112') { openSosModal(); }
        const r = evaluateExpr(expr, calcMode);
        if (r.ok) {
          grandTotal = cleanNum(grandTotal + r.val);
          expr = String(r.val);
          renderCalc();
        }
        return;
      }
      expr += k;
      renderCalc();
    }

    root.querySelectorAll('[data-k]').forEach(b => b.onclick = () => handleKey(b.dataset.k));

    /* ---------- TOP BADGES & UTILITIES ---------- */
    el('cpModeBtn').onclick = () => {
      calcMode = calcMode === 'bodmas' ? 'shop' : 'bodmas';
      localStorage.setItem('idoc_calc_mode', calcMode);
      el('cpModeBtn').textContent = calcMode === 'bodmas' ? 'BODMAS' : 'SHOP MODE';
      renderCalc();
    };
    el('cpModeBtn').textContent = calcMode === 'bodmas' ? 'BODMAS' : 'SHOP MODE';

    el('cpFmtBtn').onclick = () => {
      numStyle = numStyle === 'in' ? 'intl' : 'in';
      localStorage.setItem('idoc_calc_fmt', numStyle);
      el('cpFmtBtn').textContent = numStyle === 'in' ? 'IN (1,00,000)' : 'INTL (100,000)';
      renderCalc();
    };
    el('cpHandBtn').onclick = () => {
      handMode = (handMode + 1) % 3;
      const sh = el('cpShell');
      sh.classList.remove('onehand-l', 'onehand-r');
      if (handMode === 1) sh.classList.add('onehand-l');
      if (handMode === 2) sh.classList.add('onehand-r');
      el('cpHandBtn').textContent = handMode === 0 ? '👐 Full' : handMode === 1 ? '👈 Left' : '👉 Right';
    };
    el('cpStealthBtn').onclick = () => {
      stealth = !stealth;
      el('cpShell').classList.toggle('stealth', stealth);
      el('cpStealthBtn').classList.toggle('on', stealth);
      el('cpStealthBtn').textContent = stealth ? '🕶️ Stealth' : '👁️ Normal';
    };
    el('cpUndoClrBtn').onclick = () => {
      if (lastCleared) { expr = lastCleared; lastCleared = ''; renderCalc(); IDOC.showToast('Restored!'); }
      else IDOC.showToast('Nothing to undo');
    };
    el('cpPasteBtn').onclick = async () => {
      try {
        const txt = await navigator.clipboard.readText();
        const cleaned = sanitizeDirtyPaste(txt);
        if (cleaned) { expr += cleaned; renderCalc(); IDOC.showToast('Pasted: ' + cleaned); }
        else IDOC.showToast('No numbers in clipboard');
      } catch (_) {
        const manual = prompt('Paste dirty text (e.g. ₹14,500/-):');
        if (manual) { expr += sanitizeDirtyPaste(manual); renderCalc(); }
      }
    };
    el('cpGstPlus').onclick = () => { if (curVal) { expr = `${curVal}+18%`; renderCalc(); } };
    el('cpGstMinus').onclick = () => { if (curVal) { expr = String(cleanNum(curVal / 1.18)); renderCalc(); IDOC.showToast('Removed 18% GST'); } };
    el('cpCopyRes').onclick = () => { navigator.clipboard?.writeText(String(curVal)).catch(() => {}); IDOC.showToast('Copied: ' + curVal); };

    // Shop Rounding ₹5 / ₹10
    const roundTo = step => {
      const rounded = Math.round(curVal / step) * step;
      const diff = cleanNum(rounded - curVal);
      expr = String(rounded); renderCalc();
      IDOC.showToast(`Rounded to ₹${rounded} (${diff >= 0 ? '+' : ''}₹${diff})`);
    };
    el('cpRound5Btn').onclick = () => roundTo(5);
    el('cpRound10Btn').onclick = () => roundTo(10);

    // What-If Number Slider
    el('cpSliderTog').onclick = () => {
      const box = el('cpSliderBox');
      box.classList.toggle('show');
      if (box.classList.contains('show')) {
        const m = expr.match(/(\d+(?:\.\d+)?)$/);
        const base = m ? Number(m[1]) : (curVal || 100);
        const sl = el('cpWhatIfSl');
        sl.min = Math.max(0, Math.floor(base * 0.1));
        sl.max = Math.max(100, Math.ceil(base * 3));
        sl.value = base;
        el('cpSlVal').textContent = base;
      }
    };
    el('cpWhatIfSl').oninput = e => {
      const v = e.target.value;
      el('cpSlVal').textContent = v;
      if (/(\d+(?:\.\d+)?)$/.test(expr)) expr = expr.replace(/(\d+(?:\.\d+)?)$/, v);
      else expr = v;
      renderCalc();
    };

    // Swipe Result Gesture (Right ×2, Left ÷2)
    let swX = null;
    el('cpDisp').addEventListener('pointerdown', e => { swX = e.clientX; });
    el('cpDisp').addEventListener('pointerup', e => {
      if (swX === null) return;
      const dx = e.clientX - swX; swX = null;
      if (Math.abs(dx) > 65 && curVal) {
        expr = String(cleanNum(dx > 0 ? curVal * 2 : curVal / 2));
        renderCalc();
        IDOC.showToast(dx > 0 ? 'Swiped ×2' : 'Swiped ÷2');
      }
    });

    // Desi Voice Input
    el('cpVoiceBtn').onclick = () => {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) {
        const spoken = prompt('Type Desi voice phrase (e.g. "सवा दो हज़ार + 500"):');
        if (spoken) { const pe = parseDesiVoice(spoken); if (pe) { expr = pe; renderCalc(); } }
        return;
      }
      const rec = new SR();
      rec.lang = HUB.lang === 'hi' ? 'hi-IN' : 'en-IN';
      rec.onresult = e => {
        const txt = e.results?.[0]?.[0]?.transcript || '';
        const pe = parseDesiVoice(txt);
        if (pe) { expr = pe; renderCalc(); IDOC.showToast('Heard: ' + txt); }
        else IDOC.showToast('Could not parse: ' + txt);
      };
      rec.onerror = () => IDOC.showToast('Mic permission or voice unavailable');
      rec.start();
      IDOC.showToast('🎤 Listening (Hindi/English)...');
    };

    // Read-Back Double Check Speaker
    el('cpSpeakBtn').onclick = () => {
      if (!('speechSynthesis' in window)) { IDOC.showToast('Speech not supported'); return; }
      speechSynthesis.cancel();
      const text = parcha.length
        ? parcha.map((p, i) => `${i + 1}, ${p.name}, ${p.amt}`).join('. ') + `. Total ${parcha.reduce((a, b) => a + b.amt, 0)}`
        : `${el('cpWords').textContent}`;
      const u = new SpeechSynthesisUtterance(text);
      u.lang = HUB.lang === 'hi' ? 'hi-IN' : 'en-IN';
      u.rate = 0.9;
      speechSynthesis.speak(u);
      IDOC.showToast('🔊 Reading back...');
    };

    // Dynamic UPI QR directly from Result
    el('cpUpiQrBtn').onclick = () => {
      const upi = localStorage.getItem('idoc_calc_upi') || prompt('Enter your UPI ID (saved locally, e.g. name@upi):');
      if (!upi) return;
      localStorage.setItem('idoc_calc_upi', upi.trim());
      const box = el('cpModalBox');
      box.style.display = 'block';
      const amt = Math.max(0, curVal);
      const url = `upi://pay?pa=${encodeURIComponent(upi.trim())}&pn=IntraDoc&am=${amt.toFixed(2)}&cu=INR`;
      const qrc = IDOC.makeQrCanvas(url, 220);
      box.innerHTML = `<div class="label"><span>💳 Dynamic UPI QR — ₹${amt.toLocaleString('en-IN')}</span><button type="button" class="btn sm" id="qrMClose">✕</button></div><div style="text-align:center;"><img src="${qrc.toDataURL()}" style="width:200px;height:200px;border-radius:10px;background:#FFF;padding:6px;" /><div style="font-size:11px;color:#94A3B8;margin-top:5px;">UPI: ${upi}</div></div>`;
      el('qrMClose').onclick = () => { box.style.display = 'none'; };
    };

    // Configure Vault PIN
    el('cpVaultCfgBtn').onclick = () => {
      const cur = localStorage.getItem('idoc_calc_vault_pin') || '7860';
      const np = prompt(`Current Hidden Vault Passcode is ${cur} (type passcode then = to open).\nEnter new 4-6 digit passcode:`, cur);
      if (np && /^\d{4,6}$/.test(np.trim())) {
        localStorage.setItem('idoc_calc_vault_pin', np.trim());
        IDOC.showToast('Vault passcode updated!');
      }
    };

    // Add current result to Parcha
    el('cpAddParchaBtn').onclick = () => {
      if (!curVal) { IDOC.showToast('Calculate an amount first'); return; }
      const nm = prompt('Item label (optional):', 'Item ' + (parcha.length + 1));
      if (nm === null) return;
      parcha.push({ name: nm.trim() || ('Item ' + (parcha.length + 1)), amt: curVal, ts: Date.now() });
      saveJ('idoc_calc_parcha', parcha);
      renderParcha();
      IDOC.showToast('Added to Digital Parcha');
    };

    /* ---------- TAB 2: DIGITAL PARCHA & HINGLISH NOTEPAD ---------- */
    function renderParcha() {
      const tot = cleanNum(parcha.reduce((a, b) => a + (Number(b.amt) || 0), 0));
      el('cpParchaTot').textContent = '₹ ' + tot.toLocaleString('en-IN');
      el('cpParchaList').innerHTML = parcha.length ? parcha.map((p, i) => `
        <div class="cp-parcha-row">
          <div style="flex:1;"><strong style="font-size:12.5px;">${i + 1}. ${p.name}</strong></div>
          <strong style="color:#5EEAD4;font-size:13px;">₹${Number(p.amt).toLocaleString('en-IN')}</strong>
          <button type="button" class="btn sm danger" data-prdel="${i}" style="max-width:32px;height:26px;padding:0;">✕</button>
        </div>
      `).join('') : '<div style="font-size:11.5px;color:#94A3B8;text-align:center;padding:12px;">No items in Parcha yet.</div>';
      el('cpParchaList').querySelectorAll('[data-prdel]').forEach(b => b.onclick = () => {
        parcha.splice(Number(b.dataset.prdel), 1); saveJ('idoc_calc_parcha', parcha); renderParcha();
      });
    }
    el('cpPrAdd').onclick = () => {
      const amt = Number(el('cpPrAmt').value);
      if (!amt) return;
      parcha.push({ name: el('cpPrLabel').value.trim() || ('Item ' + (parcha.length + 1)), amt, ts: Date.now() });
      el('cpPrLabel').value = ''; el('cpPrAmt').value = '';
      saveJ('idoc_calc_parcha', parcha); renderParcha();
    };
    el('cpPrClr').onclick = () => { if (confirm('Clear Parcha?')) { parcha = []; saveJ('idoc_calc_parcha', parcha); renderParcha(); } };

    function exportParchaImage(settled = false) {
      const tot = cleanNum(parcha.reduce((a, b) => a + (Number(b.amt) || 0), 0));
      const c = document.createElement('canvas');
      c.width = 720; c.height = Math.max(460, 260 + parcha.length * 46);
      const g = c.getContext('2d');
      g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, c.width, c.height);
      g.fillStyle = '#0F172A'; g.fillRect(0, 0, 720, 96);
      g.fillStyle = '#FFFFFF'; g.font = '800 30px sans-serif'; g.fillText(settled ? 'SETTLED PARCHA / RECEIPT' : 'DIGITAL PARCHA', 30, 52);
      g.fillStyle = '#94A3B8'; g.font = '600 16px sans-serif'; g.fillText(new Date().toLocaleString(), 30, 80);
      let y = 140;
      g.font = '600 21px sans-serif'; g.fillStyle = '#1E293B';
      parcha.forEach((p, i) => {
        g.fillText(`${i + 1}. ${p.name}`, 34, y);
        g.textAlign = 'right'; g.fillText('₹ ' + Number(p.amt).toLocaleString('en-IN'), 686, y); g.textAlign = 'left';
        g.strokeStyle = '#E2E8F0'; g.beginPath(); g.moveTo(30, y + 12); g.lineTo(690, y + 12); g.stroke();
        y += 44;
      });
      g.fillStyle = '#0F172A'; g.fillRect(30, y + 6, 660, 50);
      g.fillStyle = '#FFFFFF'; g.font = '800 25px sans-serif'; g.fillText('TOTAL', 46, y + 39);
      g.textAlign = 'right'; g.fillText('₹ ' + tot.toLocaleString('en-IN'), 674, y + 39); g.textAlign = 'left';
      if (settled) {
        g.strokeStyle = '#16A34A'; g.lineWidth = 4; g.strokeRect(430, 18, 260, 58);
        g.fillStyle = '#22C55E'; g.font = '900 20px sans-serif'; g.fillText('✓ HISAB CHUKTA', 456, 48);
        g.font = '700 12px monospace'; g.fillText('ID: ' + Date.now().toString(36).toUpperCase(), 456, 68);
      }
      g.fillStyle = '#64748B'; g.font = '600 14px sans-serif'; g.fillText('Calculated with IntraDoc Pro', 30, c.height - 20);
      c.toBlob(b => b && IDOC.shareOrDownload(b, (settled ? 'Settled_' : 'Parcha_') + IDOC.todayStr() + '.png', 'image/png'), 'image/png');
    }
    el('cpPrPng').onclick = () => exportParchaImage(false);
    el('cpPrSettle').onclick = () => exportParchaImage(true);
    el('cpPrShift').onclick = () => {
      exportParchaImage(true);
      parcha = []; grandTotal = 0; saveJ('idoc_calc_parcha', parcha); renderParcha();
      IDOC.showToast('Shift closed & reset to 0');
    };

    // Hinglish Notepad Math (with Range Math & Mixed Units/Currency)
    function evalNotepadLine(line) {
      const s = line.trim();
      if (!s) return { disp: '', add: 0 };
      // Range Math: 12000..15000 * 6
      const rm = s.match(/(\d+(?:\.\d+)?)\.\.(\d+(?:\.\d+)?)(.*)/);
      if (rm) {
        const a = evaluateExpr(rm[1] + rm[3]).val, b = evaluateExpr(rm[2] + rm[3]).val;
        const avg = cleanNum((a + b) / 2);
        return { disp: `${Math.round(a)}..${Math.round(b)}`, add: avg };
      }
      // Mixed Weight: kg + g
      if (/\b(kg|g|gm)\b/i.test(s)) {
        let grams = 0;
        const ms = s.matchAll(/(\d+(?:\.\d+)?)\s*(kg|gm|g)\b/gi);
        for (const m of ms) grams += m[2].toLowerCase() === 'kg' ? Number(m[1]) * 1000 : Number(m[1]);
        return { disp: (grams / 1000).toFixed(2) + ' kg', add: 0 };
      }
      // Mixed Time: hr + min
      if (/\b(hr|hrs|hour|min)\b/i.test(s)) {
        let mins = 0;
        const ms = s.matchAll(/(\d+(?:\.\d+)?)\s*(hrs?|hour|min)\b/gi);
        for (const m of ms) mins += /^h/i.test(m[2]) ? Number(m[1]) * 60 : Number(m[1]);
        return { disp: `${Math.floor(mins / 60)}h ${Math.round(mins % 60)}m`, add: 0 };
      }
      // Mixed Currency ($ + € + ₹)
      if (/[\$€£]/.test(s)) {
        let inr = s.replace(/\$(\d+(?:\.\d+)?)/g, '($1*85)').replace(/€(\d+(?:\.\d+)?)/g, '($1*92)').replace(/£(\d+(?:\.\d+)?)/g, '($1*108)');
        const r = evaluateExpr(inr, 'bodmas');
        return r.ok ? { disp: '₹' + Math.round(r.val), add: r.val } : { disp: '—', add: 0 };
      }
      const exprPart = s.replace(/[^0-9+\-*\/.%()]/g, '');
      if (!exprPart) return { disp: '—', add: 0 };
      const r = evaluateExpr(exprPart, 'bodmas');
      return r.ok ? { disp: r.val.toLocaleString('en-IN'), add: r.val } : { disp: '—', add: 0 };
    }

    function updateNotepad() {
      const lines = (el('cpNpIn').value || '').split('\n');
      let sum = 0;
      const out = lines.map(l => {
        const res = evalNotepadLine(l);
        sum += res.add;
        return res.disp || '&nbsp;';
      });
      el('cpNpOut').innerHTML = out.join('<br/>');
      el('cpNpTotal').textContent = 'Total: ₹ ' + cleanNum(sum).toLocaleString('en-IN');
      localStorage.setItem('idoc_calc_notepad', el('cpNpIn').value);
    }
    el('cpNpIn').value = localStorage.getItem('idoc_calc_notepad') || 'Kiraya 12000\nBijli 1850\nInternet 799';
    el('cpNpIn').oninput = updateNotepad;
    updateNotepad();

    /* ---------- TAB 3: SMART MODES ---------- */
    el('cpTcIncome').value = localStorage.getItem('idoc_tc_income') || '';
    el('cpTcHours').value = localStorage.getItem('idoc_tc_hours') || '200';
    el('cpTcSave').onclick = () => {
      localStorage.setItem('idoc_tc_income', el('cpTcIncome').value);
      localStorage.setItem('idoc_tc_hours', el('cpTcHours').value || '200');
      updateTimeCost(curVal);
      IDOC.showToast('Time-Cost Mode active!');
    };

    function updateReverse() {
      const t = el('cpRevType').value;
      const tgt = Number(el('cpRevTarget').value) || 0;
      const p1 = Number(el('cpRevP1').value) || 0;
      const p2 = Number(el('cpRevP2').value) || 0;
      if (t === 'invoice') {
        const base = tgt / Math.max(0.05, 1 + (p1 - p2) / 100);
        const gst = base * (p1 / 100), tds = base * (p2 / 100);
        el('cpRevOut').textContent = `Base: ₹${Math.round(base).toLocaleString('en-IN')} + GST ₹${Math.round(gst)} − TDS ₹${Math.round(tds)} = ₹${tgt.toLocaleString('en-IN')} In-Hand`;
      } else {
        const mrp = tgt / Math.max(0.05, 1 - p1 / 100);
        el('cpRevOut').textContent = `Max MRP to shop: ₹${Math.round(mrp).toLocaleString('en-IN')} (after ${p1}% off = ₹${tgt.toLocaleString('en-IN')})`;
      }
    }
    ['cpRevType', 'cpRevTarget', 'cpRevP1', 'cpRevP2'].forEach(id => el(id).oninput = updateReverse);
    updateReverse();

    el('cpQrGen').onclick = () => {
      const payload = `INTRADOC|${expr}|TOT:${parcha.reduce((a, b) => a + b.amt, 0)}|N:${parcha.length}`;
      const qrc = IDOC.makeQrCanvas(payload, 200);
      el('cpQrOut').innerHTML = `<img src="${qrc.toDataURL()}" style="width:180px;height:180px;border-radius:10px;background:#FFF;padding:6px;" /><div style="font-size:11px;color:#94A3B8;margin-top:4px;">Scan on any phone to view calculation summary</div>`;
    };
    el('cpQrCopy').onclick = () => {
      const txt = parcha.map(p => `${p.name}: ₹${p.amt}`).join('\n') + `\nTotal: ₹${parcha.reduce((a, b) => a + b.amt, 0)}`;
      navigator.clipboard?.writeText(txt).catch(() => {});
      IDOC.showToast('Sync summary copied!');
    };

    /* ---------- TAB 4: ALL 32 FIELD CALCULATORS HUB ---------- */
    function renderSuitesGrid() {
      const q = (el('cpSuiteSearch').value || '').trim().toLowerCase();
      const grid = el('cpSuiteGrid');
      const isHi = HUB.lang === 'hi';
      const list = CALC_SUITES.filter(s => !q || (s.en + ' ' + s.hi + ' ' + s.sub).toLowerCase().includes(q));
      grid.innerHTML = list.map(s => `
        <button type="button" class="cp-cat-card" data-sid="${s.id}" data-spack="${s.pack}">
          <div style="font-size:20px;">${s.ic}</div>
          <div style="font-size:12.5px;font-weight:800;">${isHi ? s.hi : s.en}</div>
          <div style="font-size:10px;color:#94A3B8;line-height:1.3;">${s.sub}</div>
        </button>
      `).join('');
      grid.querySelectorAll('[data-sid]').forEach(b => b.onclick = async () => {
        const pkName = b.dataset.spack, sid = b.dataset.sid;
        IDOC.showToast('Loading ' + b.querySelector('div:nth-child(2)').textContent + '...');
        const pk = await HUB.loadPack(pkName);
        if (pk && typeof pk.openSuite === 'function') {
          pk.openSuite(sid, el('cpSuiteHost'));
          el('cpSuiteHost').scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          IDOC.showToast(`Upload packs/${pkName}.js in Batch 4/5!`);
        }
      });
    }
    el('cpSuiteSearch').oninput = renderSuitesGrid;

    renderBubbles();
    renderParcha();
    renderCalc();
  }

  HUB.registerPack('calc-core-pack', { mount });
})();
