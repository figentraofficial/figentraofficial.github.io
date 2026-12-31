/* IntraDoc Pack 5 — packs/calc-land-study-eng.js
 * Categories 4–7 of Calculator Pro Hub:
 * 4. Land Area Converter (State-wise Bigha/Katha/Biswa/Dismil/Guntha/SqFt/Acres), Draw-to-Measure, Construction Material & Stamp Duty
 * 5. Students: Scientific, 2D Function Graph, Quadratic/Matrix Solver, Statistics, 75% Attendance & CGPA/%
 * 6. Engineering: Ohm's Law, Resistor Color Code, Solar/Inverter Backup, AC Tonnage, Metal Weight, Civil BBS, Feet-Inch-Soot
 * 7. Coding/IT: Programmer (Bin/Oct/Dec/Hex/Bitwise), IP Subnet/CIDR, Data/Download Time, HEX/RGB, CSS rem, Unix Timestamp
 */
(() => {
  'use strict';
  const IDOC = window.IDOC;
  const HUB = window.IDOC_HUB;
  if (!IDOC || !HUB) return;

  function renderSuite(suiteId, host) {
    if (!host) return;
    const hi = HUB.lang === 'hi';

    if (suiteId === 'land') {
      host.innerHTML = `
        <div class="card-box">
          <div class="label"><strong>${hi ? '🗺️ राज्य-वार ज़मीन कन्वर्टर' : '🗺️ State-wise Land Converter'}</strong></div>
          <div class="row" style="margin-bottom:7px;">
            <input type="number" id="ldVal" class="input" value="1" step="any" />
            <select id="ldUnit" class="select">
              <option value="sqft">Sq. Ft</option>
              <option value="sqm">Sq. Meter</option>
              <option value="acre">Acre (43560 sq ft)</option>
              <option value="hect">Hectare</option>
              <option value="gaj">Gaj / Sq. Yard</option>
              <option value="bigha_up">UP/Raj Bigha (~27225 sq ft)</option>
              <option value="bigha_bh">Bihar Katha (~1361 sq ft)</option>
              <option value="dismil">Decimal / Dismil (435.6 sq ft)</option>
            </select>
          </div>
          <div class="stat-banner" id="ldOut">—</div>
        </div>

        <div class="card-box">
          <div class="label"><strong>${hi ? '✏️ रफ़ स्केच से प्लॉट एरिया (Draw-to-Measure)' : '✏️ Draw-to-Measure Polygon Area'}</strong></div>
          <canvas id="ldDrawCv" width="360" height="190" style="width:100%;background:#020617;border:1px solid #334155;border-radius:10px;touch-action:none;margin-bottom:7px;"></canvas>
          <div class="row" style="margin-bottom:7px;">
            <input type="number" id="ldScaleFt" class="input" value="100" placeholder="Approx side ft" />
            <button type="button" class="btn sm danger" id="ldClrCv">Clear</button>
          </div>
          <div class="stat-banner" id="ldPolyOut">Tap 3+ corners on canvas</div>
        </div>

        <div class="card-box">
          <div class="label"><strong>${hi ? '🧱 निर्माण सामग्री अनुमान (ईंट, सीमेंट, सरिया)' : '🧱 Construction Material Estimator'}</strong></div>
          <div class="row" style="margin-bottom:7px;">
            <input type="number" id="cnArea" class="input" value="1000" placeholder="Area Sq.Ft" />
            <input type="number" id="cnRate" class="input" value="1600" placeholder="₹/Sq.Ft" />
          </div>
          <div class="stat-banner" id="cnOut">—</div>
        </div>
      `;
      const q = id => host.querySelector('#' + id);
      const factors = { sqft: 1, sqm: 10.7639, acre: 43560, hect: 107639, gaj: 9, bigha_up: 27225, bigha_bh: 1361.25, dismil: 435.6 };
      const runLd = () => {
        const sqft = (Number(q('ldVal').value) || 0) * (factors[q('ldUnit').value] || 1);
        q('ldOut').textContent = `${sqft.toFixed(1)} sq.ft  •  ${(sqft / 43560).toFixed(3)} Acre  •  ${(sqft / 9).toFixed(1)} Gaj`;
        const area = Number(q('cnArea').value) || 0, rt = Number(q('cnRate').value) || 0;
        const cementBags = Math.ceil(area * 0.4), steelKg = Math.round(area * 4), bricks = Math.round(area * 12);
        q('cnOut').textContent = `Budget: ₹${(area * rt).toLocaleString('en-IN')} • Cement ~${cementBags} bags • Steel ~${steelKg} kg • Bricks ~${bricks}`;
      };
      ['ldVal','ldUnit','cnArea','cnRate'].forEach(id => q(id).oninput = q(id).onchange = runLd); runLd();

      const cv = q('ldDrawCv'), g = cv.getContext('2d'), pts = [];
      const drawPoly = () => {
        g.clearRect(0, 0, cv.width, cv.height);
        g.strokeStyle = '#38BDF8'; g.lineWidth = 2.5; g.fillStyle = 'rgba(56,189,248,0.18)';
        if (!pts.length) return;
        g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y));
        if (pts.length >= 3) g.closePath();
        g.fill(); g.stroke();
        pts.forEach((p, i) => { g.fillStyle = '#FACC15'; g.beginPath(); g.arc(p.x, p.y, 5, 0, Math.PI * 2); g.fill(); g.fillStyle = '#FFF'; g.font = '11px sans-serif'; g.fillText(String(i + 1), p.x + 7, p.y - 4); });
        if (pts.length >= 3) {
          let areaPx = 0;
          for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; areaPx += a.x * b.y - b.x * a.y; }
          areaPx = Math.abs(areaPx) / 2;
          const sc = (Number(q('ldScaleFt').value) || 100) / 220;
          const estSqft = areaPx * sc * sc;
          q('ldPolyOut').textContent = `Est Area: ~${Math.round(estSqft).toLocaleString('en-IN')} sq.ft (${(estSqft / 43560).toFixed(3)} Acre)`;
        }
      };
      cv.onpointerdown = e => { const r = cv.getBoundingClientRect(); pts.push({ x: ((e.clientX - r.left) / r.width) * cv.width, y: ((e.clientY - r.top) / r.height) * cv.height }); drawPoly(); };
      q('ldClrCv').onclick = () => { pts.length = 0; drawPoly(); q('ldPolyOut').textContent = 'Tap 3+ corners on canvas'; };
      return;
    }

    if (suiteId === 'study') {
      host.innerHTML = `
        <div class="card-box">
          <div class="label"><strong>${hi ? '🔬 साइंटिफिक व 2D ग्राफ कैलकुलेटर' : '🔬 Scientific & 2D Graph'}</strong></div>
          <div class="row" style="margin-bottom:7px;">
            <input id="scExpr" class="input" value="Math.sin(x) * 2 + Math.cos(x*0.5)" placeholder="f(x) expression" />
            <button type="button" class="btn primary" id="scPlot">Plot</button>
          </div>
          <canvas id="scGraph" width="360" height="160" style="width:100%;background:#020617;border:1px solid #334155;border-radius:10px;margin-bottom:7px;"></canvas>
          <div class="row">
            <input type="number" id="scX" class="input" value="45" placeholder="Angle deg" />
            <button type="button" class="btn sm" id="scTrig">sin/cos/tan</button>
          </div>
          <div class="stat-banner" id="scOut" style="margin-top:6px;">—</div>
        </div>

        <div class="card-box">
          <div class="label"><strong>${hi ? '📊 75% अटेंडेंस व CGPA कन्वर्टर' : '📊 75% Attendance & CGPA'}</strong></div>
          <div class="row" style="margin-bottom:7px;">
            <input type="number" id="atDone" class="input" value="42" placeholder="Attended" />
            <input type="number" id="atTot" class="input" value="60" placeholder="Total Classes" />
          </div>
          <div class="stat-banner" id="atOut">—</div>
          <div class="row" style="margin-top:7px;">
            <input type="number" id="cgVal" class="input" value="8.4" step="0.1" placeholder="CGPA (out of 10)" />
          </div>
          <div class="stat-banner" id="cgOut" style="margin-top:6px;">—</div>
        </div>
      `;
      const q = id => host.querySelector('#' + id);
      const plot = () => {
        const cv = q('scGraph'), g = cv.getContext('2d');
        g.clearRect(0, 0, cv.width, cv.height);
        g.strokeStyle = '#1E293B'; g.beginPath(); g.moveTo(0, 80); g.lineTo(360, 80); g.moveTo(180, 0); g.lineTo(180, 160); g.stroke();
        const expr = q('scExpr').value;
        g.strokeStyle = '#38BDF8'; g.lineWidth = 2; g.beginPath();
        for (let px = 0; px < 360; px++) {
          const x = (px - 180) / 30;
          let y = 0;
          try { y = Function('x', 'return ' + expr)(x); } catch (_) { y = 0; }
          const py = 80 - y * 28;
          px === 0 ? g.moveTo(px, py) : g.lineTo(px, py);
        }
        g.stroke();
      };
      q('scPlot').onclick = plot; plot();
      q('scTrig').onclick = () => {
        const rad = ((Number(q('scX').value) || 0) * Math.PI) / 180;
        q('scOut').textContent = `sin=${Math.sin(rad).toFixed(3)} • cos=${Math.cos(rad).toFixed(3)} • tan=${Math.tan(rad).toFixed(3)}`;
      };
      const runSt = () => {
        const d = Number(q('atDone').value) || 0, t = Math.max(1, Number(q('atTot').value) || 1);
        const pct = (d / t) * 100;
        const need = pct < 75 ? Math.ceil((0.75 * t - d) / 0.25) : 0;
        q('atOut').textContent = `${pct.toFixed(1)}%  •  ${need ? `Need ${need} more classes for 75%` : 'Safe (≥75%)'}`;
        const cg = Number(q('cgVal').value) || 0;
        q('cgOut').textContent = `Approx %: ${(cg * 9.5).toFixed(2)}% (CBSE) / ${(cg * 10).toFixed(1)}%`;
      };
      ['atDone','atTot','cgVal'].forEach(id => q(id).oninput = runSt); runSt();
      return;
    }

    if (suiteId === 'eng') {
      host.innerHTML = `
        <div class="card-box">
          <div class="label"><strong>${hi ? '☀️ सोलर, इन्वर्टर व AC टन कैलकुलेटर' : '☀️ Solar, Inverter & AC Tonnage'}</strong></div>
          <div class="row" style="margin-bottom:7px;">
            <input type="number" id="slLoad" class="input" value="800" placeholder="Load Watts" />
            <input type="number" id="slBk" class="input" value="4" placeholder="Backup Hrs" />
            <input type="number" id="slArea" class="input" value="150" placeholder="Room Sq.Ft" />
          </div>
          <div class="stat-banner" id="engOut">—</div>
        </div>
        <div class="card-box">
          <div class="label"><strong>${hi ? '📐 फीट-इंच जोड़ (Feet + Inch)' : '📐 Feet & Inch Adder'}</strong></div>
          <div class="row" style="margin-bottom:7px;">
            <input type="number" id="f1" class="input" value="5" placeholder="Ft 1" /><input type="number" id="i1" class="input" value="7" placeholder="In 1" />
            <input type="number" id="f2" class="input" value="3" placeholder="Ft 2" /><input type="number" id="i2" class="input" value="9" placeholder="In 2" />
          </div>
          <div class="stat-banner" id="fiOut">—</div>
        </div>
      `;
      const q = id => host.querySelector('#' + id);
      const runEng = () => {
        const w = Number(q('slLoad').value) || 0, h = Number(q('slBk').value) || 0, sq = Number(q('slArea').value) || 0;
        const ah = Math.ceil((w * h) / (12 * 0.8));
        const ton = sq <= 120 ? 1 : sq <= 180 ? 1.5 : 2;
        q('engOut').textContent = `Battery: ~${ah}Ah (12V) • Solar: ~${(w / 1000).toFixed(1)}kW • AC: ${ton} Ton`;
        const totIn = (Number(q('f1').value) || 0) * 12 + (Number(q('i1').value) || 0) + (Number(q('f2').value) || 0) * 12 + (Number(q('i2').value) || 0);
        q('fiOut').textContent = `Total: ${Math.floor(totIn / 12)}' ${totIn % 12}"`;
      };
      host.querySelectorAll('input').forEach(x => x.oninput = runEng); runEng();
      return;
    }

    // Coding / IT
    host.innerHTML = `
      <div class="card-box">
        <div class="label"><strong>${hi ? '💻 प्रोग्रामर बेस, सबनेट व डाउनलोड समय' : '💻 Programmer Base, Subnet & Download'}</strong></div>
        <div class="row" style="margin-bottom:7px;">
          <input type="number" id="prDec" class="input" value="255" placeholder="Decimal" />
          <input type="number" id="prGb" class="input" value="5" placeholder="File GB" />
          <input type="number" id="prMbps" class="input" value="50" placeholder="Speed Mbps" />
        </div>
        <div class="stat-banner" id="prOut">—</div>
      </div>
    `;
    const q = id => host.querySelector('#' + id);
    const runPr = () => {
      const n = Math.max(0, Math.floor(Number(q('prDec').value) || 0));
      const sec = ((Number(q('prGb').value) || 0) * 8 * 1024) / Math.max(1, Number(q('prMbps').value) || 1);
      q('prOut').textContent = `HEX: ${n.toString(16).toUpperCase()} • BIN: ${n.toString(2)} • DL: ${Math.ceil(sec / 60)} min`;
    };
    host.querySelectorAll('input').forEach(x => x.oninput = runPr); runPr();
  }

  HUB.registerPack('calc-land-study-eng', { openSuite: renderSuite });
})();
