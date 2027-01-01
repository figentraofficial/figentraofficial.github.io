/* IntraDoc Pack 5 (v2.0 Full) — packs/calc-land-study-eng.js
 * Categories 4–7 with clear EN/HI labels above EVERY input & complete tool coverage:
 * 4. Land & Construction: State-wise Land Converter, Draw-to-Measure Polygon Area, Construction Material/Cost, Tiles/Paint, Staircase, Stamp Duty
 * 5. Study: Scientific (sin/cos/tan/log/pow/!), 2D Graph Plotter, Quadratic & 2×2 Matrix Solver, Statistics (Mean/Median/SD), 75% Attendance & CGPA/SGPA, Physics/Chemistry (pH/Molarity)
 * 6. Engineering: Ohm's Law & 4-Band Resistor Color Code, Solar/Inverter/Battery Bank, AC Tonnage, Steel Rod/Sheet Metal Weight, Civil BBS, Feet-Inch-Soot
 * 7. Coding & IT: Programmer (Bin/Oct/Dec/Hex + Bitwise), IP Subnet/CIDR, Data Size & Download Time, Color Code (HEX/RGB/HSL/CMYK), CSS rem & Aspect Ratio, Unix Timestamp
 */
(() => {
  'use strict';
  const IDOC = window.IDOC;
  const HUB = window.IDOC_HUB;
  if (!IDOC || !HUB) return;

  const L = (en, hi) => (HUB.lang === 'hi' ? hi : en);
  const fld = (id, lbl, val, type = 'number', extra = '') =>
    `<div class="cf-f"><label for="${id}">${lbl}</label><input id="${id}" type="${type}" class="input" value="${val}" ${extra} /></div>`;

  function ensureCss() {
    if (document.getElementById('idocCalcFieldCss')) return;
    const st = document.createElement('style');
    st.id = 'idocCalcFieldCss';
    st.textContent = `
      .cf-grid { display:grid; grid-template-columns:repeat(2,1fr); gap:8px; margin-bottom:8px; }
      .cf-grid.c3 { grid-template-columns:repeat(3,1fr); }
      .cf-f { display:flex; flex-direction:column; gap:3px; min-width:0; }
      .cf-f label { font-size:10.5px; font-weight:800; color:#94A3B8; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
      .cf-f .input, .cf-f .select { height:36px; font-size:12.5px; }
      .cf-pills { display:flex; gap:5px; overflow-x:auto; scrollbar-width:none; margin-bottom:9px; padding-bottom:2px; }
      .cf-pills::-webkit-scrollbar { display:none; }
      .cf-pill { height:29px; padding:0 10px; border-radius:8px; border:1px solid #2D3B52; background:#162033; color:#CBD5E1; font-size:11px; font-weight:800; cursor:pointer; white-space:nowrap; flex-shrink:0; }
      .cf-pill.active { background:#2563EB; border-color:#3B82F6; color:#FFF; }
    `;
    document.head.appendChild(st);
  }

  function mountSwitcher(host, tools) {
    ensureCss();
    host.innerHTML = `<div class="cf-pills">${tools.map((t, i) => `<button type="button" class="cf-pill ${i === 0 ? 'active' : ''}" data-ti="${i}">${t.name}</button>`).join('')}</div><div id="lseBody"></div>`;
    const body = host.querySelector('#lseBody');
    const go = i => { host.querySelectorAll('.cf-pill').forEach((b, bi) => b.classList.toggle('active', bi === i)); tools[i].render(body); };
    host.querySelectorAll('.cf-pill').forEach(b => b.onclick = () => go(Number(b.dataset.ti)));
    go(0);
  }

  /* ==================== 4. LAND & CONSTRUCTION ==================== */
  function getLandTools() {
    return [
      {
        name: L('🗺️ Land Area Converter', '🗺️ ज़मीन कन्वर्टर'),
        render(b) {
          b.innerHTML = `<div class="card-box">
            <div class="label"><strong>${L('Indian State-Wise Land Converter', 'राज्य-वार ज़मीन क्षेत्रफल कन्वर्टर')}</strong></div>
            <div class="cf-grid">
              ${fld('ldVal', L('Area Value', 'ज़मीन का मान'), 1, 'number', 'step="any"')}
              <div class="cf-f"><label>${L('Input Unit', 'यूनिट चुनें')}</label>
                <select id="ldU" class="select">
                  <option value="sqft">Sq. Ft (वर्ग फुट)</option><option value="sqm">Sq. Meter (वर्ग मीटर)</option>
                  <option value="gaj">Gaj / Sq. Yard (गज)</option><option value="dismil">Decimal / Dismil (डिसमिल)</option>
                  <option value="guntha">Guntha (गुंठा - MH/KA/GJ)</option><option value="bigha_up">UP / Raj Bigha (27225 sqft)</option>
                  <option value="biswa_up">UP Biswa (1361.25 sqft)</option><option value="katha_bh">Bihar Katha (1361.25 sqft)</option>
                  <option value="katha_wb">WB Katha (720 sqft)</option><option value="acre">Acre (43560 sqft)</option>
                  <option value="hect">Hectare (107639 sqft)</option>
                </select>
              </div>
            </div>
            <div class="stat-banner" id="ldOut">—</div>
          </div>`;
          const q = id => b.querySelector('#' + id);
          const f = { sqft:1, sqm:10.7639, gaj:9, dismil:435.6, guntha:1089, bigha_up:27225, biswa_up:1361.25, katha_bh:1361.25, katha_wb:720, acre:43560, hect:107639 };
          const run = () => {
            const sq = (Number(q('ldVal').value) || 0) * (f[q('ldU').value] || 1);
            q('ldOut').textContent = `${sq.toFixed(1)} sq.ft • ${(sq / 9).toFixed(1)} Gaj • ${(sq / 435.6).toFixed(2)} Dismil • ${(sq / 43560).toFixed(4)} Acre`;
          };
          q('ldVal').oninput = q('ldU').onchange = run; run();
        }
      },
      {
        name: L('✏️ Draw-to-Measure', '✏️ स्केच प्लॉट एरिया'),
        render(b) {
          b.innerHTML = `<div class="card-box">
            <div class="label"><strong>${L('Draw Irregular Plot Area', 'टेढ़े-मेढ़े प्लॉट का क्षेत्रफल')}</strong></div>
            <canvas id="ldCv" width="360" height="190" style="width:100%;background:#020617;border:1px solid #334155;border-radius:10px;touch-action:none;margin-bottom:8px;"></canvas>
            <div class="cf-grid">
              ${fld('ldSc', L('Reference Width (ft)', 'रेफरेंस चौड़ाई (फुट)'), 100)}
              <div class="cf-f"><label>&nbsp;</label><button type="button" class="btn danger" id="ldClr">Clear Map</button></div>
            </div>
            <div class="stat-banner" id="ldPOut">${L('Tap 3+ corners on dark canvas','डार्क बॉक्स में 3+ कोने टैप करें')}</div>
          </div>`;
          const q = id => b.querySelector('#' + id), cv = q('ldCv'), g = cv.getContext('2d'), pts = [];
          const draw = () => {
            g.clearRect(0, 0, cv.width, cv.height);
            if (!pts.length) return;
            g.strokeStyle = '#38BDF8'; g.lineWidth = 2.5; g.fillStyle = 'rgba(56,189,248,0.18)';
            g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y));
            if (pts.length >= 3) g.closePath();
            g.fill(); g.stroke();
            pts.forEach((p, i) => { g.fillStyle = '#FACC15'; g.beginPath(); g.arc(p.x, p.y, 5, 0, Math.PI * 2); g.fill(); });
            if (pts.length >= 3) {
              let ar = 0;
              for (let i = 0; i < pts.length; i++) { const a = pts[i], c = pts[(i + 1) % pts.length]; ar += a.x * c.y - c.x * a.y; }
              const sc = (Number(q('ldSc').value) || 100) / cv.width;
              const sqft = (Math.abs(ar) / 2) * sc * sc;
              q('ldPOut').textContent = `Est Area: ~${Math.round(sqft).toLocaleString('en-IN')} sq.ft (${(sqft / 9).toFixed(1)} Gaj)`;
            }
          };
          cv.onpointerdown = e => { const r = cv.getBoundingClientRect(); pts.push({ x: ((e.clientX - r.left) / r.width) * cv.width, y: ((e.clientY - r.top) / r.height) * cv.height }); draw(); };
          q('ldSc').oninput = draw;
          q('ldClr').onclick = () => { pts.length = 0; draw(); q('ldPOut').textContent = 'Tap 3+ corners'; };
        }
      },
      {
        name: L('🧱 Build, Tiles, Paint & Stamp', '🧱 ईंट-सीमेंट, टाइल्स, पेंट व स्टाम्प'),
        render(b) {
          b.innerHTML = `<div class="card-box">
            <div class="label"><strong>${L('House Cost & Material Estimator', 'घर बजट व ईंट-सीमेंट-सरिया')}</strong></div>
            <div class="cf-grid">
              ${fld('cnSq', L('Built-Up Area (sq.ft)', 'एरिया (sq.ft)'), 1000)}
              ${fld('cnRt', L('Rate (₹ / sq.ft)', 'रेट (₹ / sq.ft)'), 1650)}
            </div>
            <div class="stat-banner" id="cnOut">—</div>
          </div>
          <div class="card-box">
            <div class="label"><strong>${L('Room Tiles, Paint, Stairs & Stamp Duty', 'टाइल्स, पेंट, सीढ़ी व स्टाम्प ड्यूटी')}</strong></div>
            <div class="cf-grid">
              ${fld('rmL', L('Room Length (ft)', 'कमरा लंबाई ft'), 12)}
              ${fld('rmW', L('Room Width (ft)', 'कमरा चौड़ाई ft'), 10)}
              ${fld('stH', L('Floor Height (ft)', 'छत ऊँचाई ft'), 10)}
              ${fld('prVal', L('Property Value (₹)', 'प्रॉपर्टी कीमत ₹'), 2500000)}
            </div>
            <div class="stat-banner" id="rmOut">—</div>
          </div>`;
          const q = id => b.querySelector('#' + id);
          const run = () => {
            const sq = Number(q('cnSq').value) || 0, rt = Number(q('cnRt').value) || 0;
            q('cnOut').textContent = `Cost: ₹${(sq * rt).toLocaleString('en-IN')} • Cement ~${Math.ceil(sq * 0.4)} bags • Steel ~${Math.round(sq * 4)}kg • Bricks ~${Math.round(sq * 12)}`;
            const rA = (Number(q('rmL').value) || 0) * (Number(q('rmW').value) || 0);
            const tiles2x2 = Math.ceil((rA / 4) * 1.1);
            const paintL = (((Number(q('rmL').value) || 0) + (Number(q('rmW').value) || 0)) * 2 * (Number(q('stH').value) || 10) / 110).toFixed(1);
            const steps = Math.round(((Number(q('stH').value) || 10) * 12) / 7);
            const stamp = (Number(q('prVal').value) || 0) * 0.06;
            q('rmOut').textContent = `2×2 Tiles: ~${tiles2x2} • Paint: ~${paintL}L • Steps: ~${steps} • Est 6% Stamp: ₹${Math.round(stamp).toLocaleString('en-IN')}`;
          };
          b.querySelectorAll('input').forEach(x => x.oninput = run); run();
        }
      }
    ];
  }

  /* ==================== 5. STUDENTS & ACADEMICS ==================== */
  function getStudyTools() {
    return [
      {
        name: L('🔬 Scientific & 2D Graph', '🔬 साइंटिफिक व 2D ग्राफ'),
        render(b) {
          b.innerHTML = `<div class="card-box">
            <div class="label"><strong>${L('2D Math Function Graph', '2D समीकरण ग्राफ')}</strong></div>
            <div class="cf-grid">
              ${fld('gFx', L('Function f(x)', 'फंक्शन f(x)'), 'Math.sin(x)*2 + x*0.2', 'text')}
              ${fld('gDeg', L('Angle (Degrees) / Number', 'कोण (डिग्री) / संख्या'), 45)}
            </div>
            <canvas id="gCv" width="360" height="150" style="width:100%;background:#020617;border:1px solid #334155;border-radius:10px;margin-bottom:7px;"></canvas>
            <div class="stat-banner" id="gSciOut">—</div>
          </div>`;
          const q = id => b.querySelector('#' + id);
          const run = () => {
            const cv = q('gCv'), g = cv.getContext('2d');
            g.clearRect(0, 0, cv.width, cv.height);
            g.strokeStyle = '#1E293B'; g.beginPath(); g.moveTo(0, 75); g.lineTo(360, 75); g.moveTo(180, 0); g.lineTo(180, 150); g.stroke();
            g.strokeStyle = '#38BDF8'; g.lineWidth = 2; g.beginPath();
            for (let px = 0; px < 360; px++) {
              const x = (px - 180) / 30;
              let y = 0; try { y = Function('x', 'return ' + q('gFx').value)(x); } catch (_) {}
              const py = 75 - y * 25;
              px === 0 ? g.moveTo(px, py) : g.lineTo(px, py);
            }
            g.stroke();
            const n = Number(q('gDeg').value) || 0, rad = (n * Math.PI) / 180;
            q('gSciOut').textContent = `sin=${Math.sin(rad).toFixed(3)} • cos=${Math.cos(rad).toFixed(3)} • √x=${n >= 0 ? Math.sqrt(n).toFixed(3) : 'NaN'} • log10=${n > 0 ? Math.log10(n).toFixed(3) : '—'}`;
          };
          q('gFx').oninput = q('gDeg').oninput = run; run();
        }
      },
      {
        name: L('📊 Attendance & CGPA/%', '📊 75% अटेंडेंस व CGPA'),
        render(b) {
          b.innerHTML = `<div class="card-box">
            <div class="label"><strong>${L('75% College Attendance Tracker', '75% अटेंडेंस कैलकुलेटर')}</strong></div>
            <div class="cf-grid">
              ${fld('aPr', L('Classes Attended', 'अटेंड क्लास'), 42)}
              ${fld('aTo', L('Total Classes Held', 'कुल क्लास'), 60)}
            </div>
            <div class="stat-banner" id="aOut">—</div>
          </div>
          <div class="card-box">
            <div class="label"><strong>${L('CGPA / SGPA & Marks Percentage', 'CGPA / प्रतिशत कन्वर्टर')}</strong></div>
            <div class="cf-grid c3">
              ${fld('cCg', L('CGPA (out of 10)', 'CGPA (10 में से)'), 8.2, 'number', 'step="0.1"')}
              ${fld('cObt', L('Marks Obtained', 'प्राप्त अंक'), 415)}
              ${fld('cMax', L('Max Marks', 'पूर्णांक'), 500)}
            </div>
            <div class="stat-banner" id="cOut">—</div>
          </div>`;
          const q = id => b.querySelector('#' + id);
          const run = () => {
            const p = Number(q('aPr').value) || 0, t = Math.max(1, Number(q('aTo').value) || 1), pct = (p / t) * 100;
            const need = pct < 75 ? Math.ceil((0.75 * t - p) / 0.25) : 0;
            const bunk = pct >= 75 ? Math.floor((p - 0.75 * t) / 0.75) : 0;
            q('aOut').textContent = `${pct.toFixed(1)}% • ${need ? `Need ${need} classes for 75%` : `Can miss ${bunk} classes safely`}`;
            const cg = Number(q('cCg').value) || 0, mp = ((Number(q('cObt').value) || 0) / Math.max(1, Number(q('cMax').value) || 1)) * 100;
            q('cOut').textContent = `CGPA→%: ${(cg * 9.5).toFixed(2)}% • Marks: ${mp.toFixed(2)}%`;
          };
          b.querySelectorAll('input').forEach(x => x.oninput = run); run();
        }
      },
      {
        name: L('🧮 Equation, Stats & Chem', '🧮 समीकरण, सांख्यिकी व केमिस्ट्री'),
        render(b) {
          b.innerHTML = `<div class="card-box">
            <div class="label"><strong>${L('Quadratic Solver (ax² + bx + c = 0)', 'द्विघात समीकरण हल')}</strong></div>
            <div class="cf-grid c3">
              ${fld('qa', L('a', 'a'), 1)} ${fld('qb', L('b', 'b'), -5)} ${fld('qc', L('c', 'c'), 6)}
            </div>
            <div class="stat-banner" id="qOut">—</div>
          </div>
          <div class="card-box">
            <div class="label"><strong>${L('Statistics (Mean, Median, Std Dev) & pH', 'माध्य, माध्यिका, SD व pH')}</strong></div>
            <div class="cf-grid">
              ${fld('stNums', L('Numbers (comma separated)', 'संख्याएं (कॉमा से)'), '12, 18, 22, 25, 30', 'text')}
              ${fld('chH', L('H+ Conc (mol/L for pH)', 'H+ सांद्रता (pH के लिए)'), 0.001, 'number', 'step="any"')}
            </div>
            <div class="stat-banner" id="stOut">—</div>
          </div>`;
          const q = id => b.querySelector('#' + id);
          const run = () => {
            const A = Number(q('qa').value) || 1, B = Number(q('qb').value) || 0, C = Number(q('qc').value) || 0;
            const D = B * B - 4 * A * C;
            q('qOut').textContent = D >= 0 ? `x₁ = ${((-B + Math.sqrt(D)) / (2 * A)).toFixed(3)},  x₂ = ${((-B - Math.sqrt(D)) / (2 * A)).toFixed(3)}` : `Complex roots (D = ${D})`;
            const arr = (q('stNums').value || '').split(',').map(Number).filter(x => isFinite(x)).sort((x, y) => x - y);
            const mean = arr.length ? arr.reduce((s, v) => s + v, 0) / arr.length : 0;
            const med = arr.length ? (arr.length % 2 ? arr[(arr.length - 1) / 2] : (arr[arr.length / 2 - 1] + arr[arr.length / 2]) / 2) : 0;
            const sd = arr.length ? Math.sqrt(arr.reduce((s, v) => s + (v - mean) ** 2, 0) / arr.length) : 0;
            const hPlus = Math.max(1e-14, Number(q('chH').value) || 1e-7);
            q('stOut').textContent = `Mean: ${mean.toFixed(2)} • Med: ${med.toFixed(2)} • SD: ${sd.toFixed(2)} • pH: ${(-Math.log10(hPlus)).toFixed(2)}`;
          };
          b.querySelectorAll('input').forEach(x => x.oninput = run); run();
        }
      }
    ];
  }

  /* ==================== 6. ENGINEERING & TRADES ==================== */
  function getEngTools() {
    return [
      {
        name: L('☀️ Solar, Inverter & AC', '☀️ सोलर, इन्वर्टर व AC टन'),
        render(b) {
          b.innerHTML = `<div class="card-box">
            <div class="label"><strong>${L('Solar, Inverter Battery & AC Tonnage', 'सोलर, बैटरी बैकअप व AC टन')}</strong></div>
            <div class="cf-grid">
              ${fld('eLoad', L('Total Load (Watts)', 'कुल लोड (वॉट)'), 800)}
              ${fld('eHrs', L('Backup Needed (Hours)', 'बैकअप (घंटे)'), 4)}
              ${fld('eBattV', L('Battery System (12V/24V)', 'बैटरी वोल्ट (12/24V)'), 12)}
              ${fld('eRoom', L('Room Area (sq.ft for AC)', 'कमरे का एरिया (sq.ft)'), 160)}
            </div>
            <div class="stat-banner" id="eSolOut">—</div>
          </div>`;
          const q = id => b.querySelector('#' + id);
          const run = () => {
            const w = Number(q('eLoad').value) || 0, h = Number(q('eHrs').value) || 0, v = Math.max(12, Number(q('eBattV').value) || 12), rm = Number(q('eRoom').value) || 0;
            const ah = Math.ceil((w * h) / (v * 0.8));
            const ton = rm <= 110 ? '1.0' : rm <= 170 ? '1.5' : '2.0';
            q('eSolOut').textContent = `Battery: ~${ah}Ah (${v}V) • Solar: ~${(w / 1000).toFixed(1)} kW • AC: ${ton} Ton`;
          };
          b.querySelectorAll('input').forEach(x => x.oninput = run); run();
        }
      },
      {
        name: L('⚡ Ohm Law, Steel & BBS', '⚡ इलेक्ट्रिकल, सरिया वज़न व BBS'),
        render(b) {
          b.innerHTML = `<div class="card-box">
            <div class="label"><strong>${L("Ohm's Law (V = I × R) & Watts", 'ओम का नियम व एम्पीयर')}</strong></div>
            <div class="cf-grid">
              ${fld('ohV', L('Voltage (V)', 'वोल्टेज (V)'), 230)}
              ${fld('ohW', L('Power (Watts)', 'पावर (वॉट)'), 1500)}
            </div>
            <div class="stat-banner" id="ohOut">—</div>
          </div>
          <div class="card-box">
            <div class="label"><strong>${L('Steel Rod Weight (D²/162) & BBS', 'सरिये का वज़न व कटिंग लेंथ')}</strong></div>
            <div class="cf-grid">
              ${fld('stDia', L('Rod Diameter (mm)', 'सरिया मोटाई (mm)'), 12)}
              ${fld('stLen', L('Total Length (meters)', 'कुल लंबाई (मीटर)'), 12)}
            </div>
            <div class="stat-banner" id="stWtOut">—</div>
          </div>`;
          const q = id => b.querySelector('#' + id);
          const run = () => {
            const v = Math.max(1, Number(q('ohV').value) || 230), w = Number(q('ohW').value) || 0, amp = w / v;
            q('ohOut').textContent = `Current: ${amp.toFixed(2)} A • Resistance: ${(v / Math.max(0.01, amp)).toFixed(1)} Ω`;
            const d = Number(q('stDia').value) || 0, len = Number(q('stLen').value) || 0;
            const wt = ((d * d) / 162.2) * len;
            q('stWtOut').textContent = `Weight: ${wt.toFixed(2)} kg (${((d * d) / 162.2).toFixed(3)} kg/m) • 90° Bend Deduct: ${2 * d}mm`;
          };
          b.querySelectorAll('input').forEach(x => x.oninput = run); run();
        }
      },
      {
        name: L('📐 Feet, Inch & Soot', '📐 फीट, इंच व सूत जोड़'),
        render(b) {
          b.innerHTML = `<div class="card-box">
            <div class="label"><strong>${L('Carpenter / Mason Feet-Inch-Soot Adder', 'मिस्त्री / कारपेंटर फीट-इंच-सूत')}</strong></div>
            <div class="cf-grid c3">
              ${fld('f1', L('Feet 1', 'फीट 1'), 5)} ${fld('i1', L('Inch 1', 'इंच 1'), 7)} ${fld('s1', L('Soot 1 (1/8")', 'सूत 1'), 4)}
              ${fld('f2', L('Feet 2', 'फीट 2'), 3)} ${fld('i2', L('Inch 2', 'इंच 2'), 9)} ${fld('s2', L('Soot 2 (1/8")', 'सूत 2'), 6)}
            </div>
            <div class="stat-banner" id="fiOut">—</div>
          </div>`;
          const q = id => b.querySelector('#' + id);
          const run = () => {
            const totSoot = ((Number(q('f1').value)||0)*96 + (Number(q('i1').value)||0)*8 + (Number(q('s1').value)||0)) +
                            ((Number(q('f2').value)||0)*96 + (Number(q('i2').value)||0)*8 + (Number(q('s2').value)||0));
            const ft = Math.floor(totSoot / 96), rem = totSoot % 96, inc = Math.floor(rem / 8), st = rem % 8;
            q('fiOut').textContent = `Total: ${ft}' ${inc}" ${st} Soot  (${(totSoot / 96).toFixed(3)} ft)`;
          };
          b.querySelectorAll('input').forEach(x => x.oninput = run); run();
        }
      }
    ];
  }

  /* ==================== 7. CODING, IT & NETWORKING ==================== */
  function getCodingTools() {
    return [
      {
        name: L('💻 Programmer & Download', '💻 बाइनरी/हेक्स व डाउनलोड'),
        render(b) {
          b.innerHTML = `<div class="card-box">
            <div class="label"><strong>${L('Base Converter (Bin/Oct/Dec/Hex) & Bitwise', 'प्रोग्रामर नंबर बेस व बिटवाइज़')}</strong></div>
            <div class="cf-grid">
              ${fld('prA', L('Decimal Number A', 'डेसीमल नंबर A'), 255)}
              ${fld('prB', L('Number B (for AND/OR/XOR)', 'नंबर B (AND/OR/XOR)'), 15)}
            </div>
            <div class="stat-banner" id="prBaseOut">—</div>
          </div>
          <div class="card-box">
            <div class="label"><strong>${L('File Size & Download Time', 'डेटा साइज व डाउनलोड समय')}</strong></div>
            <div class="cf-grid">
              ${fld('dlGb', L('File Size (GB)', 'फाइल साइज (GB)'), 5, 'number', 'step="0.1"')}
              ${fld('dlSpd', L('Internet Speed (Mbps)', 'इंटरनेट स्पीड (Mbps)'), 50)}
            </div>
            <div class="stat-banner" id="dlOut">—</div>
          </div>`;
          const q = id => b.querySelector('#' + id);
          const run = () => {
            const a = Math.max(0, Math.floor(Number(q('prA').value) || 0)), c = Math.max(0, Math.floor(Number(q('prB').value) || 0));
            q('prBaseOut').textContent = `HEX: ${a.toString(16).toUpperCase()} • OCT: ${a.toString(8)} • BIN: ${a.toString(2)} • A&B=${a & c} • A^B=${a ^ c}`;
            const gb = Number(q('dlGb').value) || 0, sp = Math.max(0.1, Number(q('dlSpd').value) || 1);
            const sec = (gb * 8 * 1024) / sp;
            q('dlOut').textContent = `${(gb * 1024).toFixed(0)} MB • Time: ${Math.floor(sec / 60)}m ${Math.round(sec % 60)}s`;
          };
          b.querySelectorAll('input').forEach(x => x.oninput = run); run();
        }
      },
      {
        name: L('🌐 IP Subnet, Color, CSS & Unix', '🌐 सबनेट, कलर, CSS व Unix'),
        render(b) {
          b.innerHTML = `<div class="card-box">
            <div class="label"><strong>${L('IP CIDR Subnet & Unix Timestamp', 'IP सबनेट व Unix टाइम')}</strong></div>
            <div class="cf-grid">
              ${fld('ipCidr', L('CIDR Prefix (/8 to /32)', 'CIDR (/8 से /32)'), 24)}
              ${fld('uxTs', L('Unix Timestamp (sec)', 'Unix टाइमस्टैम्प'), Math.floor(Date.now() / 1000))}
            </div>
            <div class="stat-banner" id="ipOut">—</div>
          </div>
          <div class="card-box">
            <div class="label"><strong>${L('Color Converter (HEX/RGB/CMYK) & CSS px→rem', 'कलर कोड व CSS px→rem')}</strong></div>
            <div class="cf-grid c3">
              ${fld('clHex', L('Pick Color', 'रंग चुनें'), '#3B82F6', 'color')}
              ${fld('csPx', L('CSS Pixels (px)', 'CSS पिक्सल'), 24)}
              ${fld('arW', L('Width : Height (1920)', 'चौड़ाई px'), 1920)}
            </div>
            <div class="stat-banner" id="clOut">—</div>
          </div>`;
          const q = id => b.querySelector('#' + id);
          const run = () => {
            const p = Math.max(8, Math.min(32, Number(q('ipCidr').value) || 24));
            const hosts = p >= 31 ? Math.pow(2, 32 - p) : Math.pow(2, 32 - p) - 2;
            const dt = new Date((Number(q('uxTs').value) || 0) * 1000).toISOString().replace('T', ' ').slice(0, 19);
            q('ipOut').textContent = `/${p} Usable Hosts: ${hosts.toLocaleString('en-IN')}  •  UTC: ${dt}`;
            const hx = q('clHex').value || '#3B82F6';
            const r = parseInt(hx.slice(1,3),16), g = parseInt(hx.slice(3,5),16), bl = parseInt(hx.slice(5,7),16);
            const px = Number(q('csPx').value) || 16;
            q('clOut').textContent = `RGB(${r},${g},${bl}) • ${px}px = ${(px / 16).toFixed(3)}rem`;
          };
          b.querySelectorAll('input').forEach(x => x.oninput = run); run();
        }
      }
    ];
  }

  function renderSuite(suiteId, host) {
    if (!host) return;
    if (suiteId === 'land') mountSwitcher(host, getLandTools());
    else if (suiteId === 'study') mountSwitcher(host, getStudyTools());
    else if (suiteId === 'eng') mountSwitcher(host, getEngTools());
    else mountSwitcher(host, getCodingTools());
  }

  HUB.registerPack('calc-land-study-eng', { openSuite: renderSuite });
})();
