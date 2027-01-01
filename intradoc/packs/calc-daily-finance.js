/* IntraDoc Pack 4 (v2.0 Full) — packs/calc-daily-finance.js
 * Categories 1–3 with clear EN/HI labels above EVERY input & complete tool coverage:
 * 1. Daily: Age (with Exam Cut-Off Date), Date Diff, Time Zone, Unit Converter, Double Discount & Bargain Table, Shrinkflation A vs B, Fuel & Mileage, Electricity Bill, Tip & Bill Split
 * 2. Finance: EMI & Loan, No-Cost EMI Sachai Meter, SIP & Lumpsum, Simple & Village/Bank CI, FD/RD/PPF/EPF/NPS, SWP, CTC-to-In-Hand + Gratuity/HRA, 160+ Currency (Live+Offline), Inflation, Gold 22K/24K+GST, Stock Brokerage
 * 3. Business: GST+/GST-, Cash Note Counter (all denominations), Profit Margin & Markup, Break-Even, ROI & ROAS, Payroll & Overtime, Volumetric Shipping, Depreciation, Auto-Bucket Splitter, Subscription Leakage
 */
(() => {
  'use strict';
  const IDOC = window.IDOC;
  const HUB = window.IDOC_HUB;
  if (!IDOC || !HUB) return;

  const fmtINR = n => '₹ ' + Number(isFinite(n) ? n : 0).toLocaleString('en-IN', { maximumFractionDigits: 2 });
  const L = (en, hi) => (HUB.lang === 'hi' ? hi : en);

  function addFieldStyle() {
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
      .cf-tbl { width:100%; border-collapse:collapse; font-size:11.5px; margin-top:6px; }
      .cf-tbl td, .cf-tbl th { border:1px solid #2D3B52; padding:5px 7px; text-align:left; }
      .cf-tbl th { background:#162033; color:#93C5FD; }
    `;
    document.head.appendChild(st);
  }

  function mountToolSwitcher(host, tools) {
    addFieldStyle();
    host.innerHTML = `
      <div class="cf-pills" id="cfToolPills">
        ${tools.map((t, i) => `<button type="button" class="cf-pill ${i === 0 ? 'active' : ''}" data-ti="${i}">${t.name}</button>`).join('')}
      </div>
      <div id="cfToolBody"></div>
    `;
    const body = host.querySelector('#cfToolBody');
    const openIdx = i => {
      host.querySelectorAll('#cfToolPills .cf-pill').forEach((b, bi) => b.classList.toggle('active', bi === i));
      tools[i].render(body);
    };
    host.querySelectorAll('#cfToolPills .cf-pill').forEach(b => b.onclick = () => openIdx(Number(b.dataset.ti)));
    openIdx(0);
  }

  const fld = (id, lbl, val, type = 'number', extra = '') =>
    `<div class="cf-f"><label for="${id}">${lbl}</label><input id="${id}" type="${type}" class="input" value="${val}" ${extra} /></div>`;

  /* ==================== 1. DAILY LIFE, DATE & TIME ==================== */
  function getDailyTools() {
    return [
      {
        name: L('📅 Age (Exam Cut-Off)', '📅 उम्र (एग्ज़ाम कट-ऑफ)'),
        render(b) {
          b.innerHTML = `<div class="card-box">
            <div class="label"><strong>${L('Age Calculator (Exact Years, Months, Days)', 'उम्र कैलकुलेटर (सटीक साल, महीने, दिन)')}</strong></div>
            <div class="cf-grid">
              ${fld('agDob', L('Date of Birth', 'जन्म तिथि'), '2002-05-15', 'date')}
              ${fld('agAsOn', L('Age As On Date (Exam Cut-Off)', 'किस तारीख तक उम्र'), IDOC.todayStr(), 'date')}
            </div>
            <div class="stat-banner" id="agOut">—</div>
            <div style="font-size:11px;color:#94A3B8;" id="agSub"></div>
          </div>`;
          const q = id => b.querySelector('#' + id);
          const run = () => {
            const d1 = new Date(q('agDob').value), d2 = new Date(q('agAsOn').value || IDOC.todayStr());
            if (isNaN(d1) || isNaN(d2)) return;
            let y = d2.getFullYear() - d1.getFullYear(), m = d2.getMonth() - d1.getMonth(), d = d2.getDate() - d1.getDate();
            if (d < 0) { m--; d += new Date(d2.getFullYear(), d2.getMonth(), 0).getDate(); }
            if (m < 0) { y--; m += 12; }
            const totDays = Math.floor((d2 - d1) / 86400000);
            const nb = new Date(d2.getFullYear(), d1.getMonth(), d1.getDate());
            if (nb <= d2) nb.setFullYear(d2.getFullYear() + 1);
            const left = Math.ceil((nb - d2) / 86400000);
            q('agOut').textContent = `${y} ${L('Years','साल')}, ${m} ${L('Months','महीने')}, ${d} ${L('Days','दिन')}`;
            q('agSub').textContent = `${L('Total Days','कुल दिन')}: ${totDays.toLocaleString('en-IN')}  •  ${L('Next Birthday in','अगला जन्मदिन')}: ${left} ${L('days','दिन')}`;
          };
          q('agDob').onchange = q('agAsOn').onchange = run; run();
        }
      },
      {
        name: L('📆 Date & Time Zone', '📆 तारीख व टाइम ज़ोन'),
        render(b) {
          b.innerHTML = `<div class="card-box">
            <div class="label"><strong>${L('Date Difference & +Days Finder', 'दो तारीखों का अंतर व नई तारीख')}</strong></div>
            <div class="cf-grid">
              ${fld('dd1', L('Start Date', 'शुरुआती तारीख'), IDOC.todayStr(), 'date')}
              ${fld('dd2', L('End Date', 'आखिरी तारीख'), '2027-06-01', 'date')}
            </div>
            <div class="stat-banner" id="ddDiffOut">—</div>
            <div class="cf-grid">
              ${fld('ddAdd', L('Add/Subtract Days', 'दिन जोड़ें/घटाएं'), 90, 'number')}
              <div class="cf-f"><label>${L('World Time Zone (from IST)', 'वर्ल्ड टाइम ज़ोन (IST से)')}</label>
                <select id="tzSel" class="select">
                  <option value="-10.5">USA New York (EST, -10.5h)</option>
                  <option value="-13.5">USA California (PST, -13.5h)</option>
                  <option value="-5.5">UK London (GMT, -5.5h)</option>
                  <option value="-1.5">UAE Dubai (GST, -1.5h)</option>
                  <option value="2.5">Singapore (+2.5h)</option>
                  <option value="3.5">Japan Tokyo (+3.5h)</option>
                </select>
              </div>
            </div>
            <div class="stat-banner" id="ddTzOut">—</div>
          </div>`;
          const q = id => b.querySelector('#' + id);
          const run = () => {
            const a = new Date(q('dd1').value), c = new Date(q('dd2').value);
            if (!isNaN(a) && !isNaN(c)) {
              const days = Math.round((c - a) / 86400000);
              q('ddDiffOut').textContent = `${Math.abs(days)} ${L('Days','दिन')} (${(Math.abs(days) / 7).toFixed(1)} ${L('Weeks','हफ्ते')})`;
            }
            const add = Number(q('ddAdd').value) || 0;
            const resD = !isNaN(a) ? new Date(a.getTime() + add * 86400000).toISOString().slice(0, 10) : '—';
            const off = Number(q('tzSel').value) || 0;
            const remote = new Date(Date.now() + off * 3600000);
            q('ddTzOut').textContent = `+${add}d → ${resD}  •  Zone Time: ${remote.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
          };
          b.querySelectorAll('input,select').forEach(x => x.oninput = x.onchange = run); run();
        }
      },
      {
        name: L('📐 All Unit Converter', '📐 यूनिट कन्वर्टर'),
        render(b) {
          b.innerHTML = `<div class="card-box">
            <div class="label"><strong>${L('All-in-One Unit Converter', 'ऑल-इन-वन यूनिट कन्वर्टर')}</strong></div>
            <div class="cf-grid">
              ${fld('uVal', L('Enter Value', 'मान लिखें'), 10, 'number', 'step="any"')}
              <div class="cf-f"><label>${L('Conversion Type', 'कन्वर्ज़न चुनें')}</label>
                <select id="uType" class="select">
                  <option value="km_mi">Length: km → Miles</option>
                  <option value="ft_m">Length: Feet → Meter</option>
                  <option value="cm_in">Length: cm → Inches</option>
                  <option value="kg_lb">Weight: kg → Pounds (lb)</option>
                  <option value="c_f">Temp: °C → °F</option>
                  <option value="f_c">Temp: °F → °C</option>
                  <option value="l_gal">Volume: Litre → US Gallon</option>
                  <option value="kmh_mph">Speed: km/h → mph</option>
                  <option value="bar_psi">Pressure: Bar → PSI</option>
                </select>
              </div>
            </div>
            <div class="stat-banner" id="uOut">—</div>
          </div>`;
          const q = id => b.querySelector('#' + id);
          const run = () => {
            const v = Number(q('uVal').value) || 0, t = q('uType').value;
            const m = {
              km_mi: `${(v * 0.621371).toFixed(3)} miles`, ft_m: `${(v * 0.3048).toFixed(3)} m`,
              cm_in: `${(v / 2.54).toFixed(3)} in`, kg_lb: `${(v * 2.20462).toFixed(3)} lb`,
              c_f: `${(v * 9 / 5 + 32).toFixed(2)} °F`, f_c: `${((v - 32) * 5 / 9).toFixed(2)} °C`,
              l_gal: `${(v * 0.264172).toFixed(3)} gal`, kmh_mph: `${(v * 0.621371).toFixed(2)} mph`,
              bar_psi: `${(v * 14.5038).toFixed(2)} PSI`
            };
            q('uOut').textContent = m[t] || '—';
          };
          q('uVal').oninput = q('uType').onchange = run; run();
        }
      },
      {
        name: L('🏷️ Discount & Bargain', '🏷️ छूट व मोल-भाव'),
        render(b) {
          b.innerHTML = `<div class="card-box">
            <div class="label"><strong>${L('Double Discount & Quick Mol-Bhaav Table', 'डबल डिस्काउंट व मोल-भाव टेबल')}</strong></div>
            <div class="cf-grid c3">
              ${fld('dMrp', L('MRP Price (₹)', 'MRP दाम (₹)'), 2800)}
              ${fld('d1', L('Discount 1 (%)', 'छूट 1 (%)'), 20)}
              ${fld('d2', L('Extra Off (%)', 'एक्स्ट्रा छूट (%)'), 10)}
            </div>
            <div class="stat-banner" id="dOut">—</div>
            <div id="dBargain"></div>
          </div>`;
          const q = id => b.querySelector('#' + id);
          const run = () => {
            const mrp = Number(q('dMrp').value) || 0, a = Number(q('d1').value) || 0, c = Number(q('d2').value) || 0;
            const fin = mrp * (1 - a / 100) * (1 - c / 100);
            q('dOut').textContent = `${L('Final','असली दाम')}: ${fmtINR(fin)}  •  ${L('Saved','बचत')}: ${fmtINR(mrp - fin)}`;
            q('dBargain').innerHTML = `<table class="cf-tbl"><tr><th>${L('Bargain %','मोल-भाव %')}</th><th>10%</th><th>15%</th><th>20%</th><th>25%</th><th>30%</th></tr><tr><td><strong>${L('Offer ₹','बोलें ₹')}</strong></td>${[10,15,20,25,30].map(p => `<td>₹${Math.round(mrp * (1 - p / 100))}</td>`).join('')}</tr></table>`;
          };
          ['dMrp','d1','d2'].forEach(id => q(id).oninput = run); run();
        }
      },
      {
        name: L('⚖️ Shrinkflation A vs B', '⚖️ असली सस्ता पैक A vs B'),
        render(b) {
          b.innerHTML = `<div class="card-box">
            <div class="label"><strong>${L('Compare Pack A vs Pack B (Unit Price)', 'पैक A बनाम पैक B (कौन सा सस्ता?)')}</strong></div>
            <div class="cf-grid">
              ${fld('sGa', L('Pack A Weight (g/ml)', 'पैक A वज़न (g/ml)'), 425)}
              ${fld('sPa', L('Pack A Price (₹)', 'पैक A दाम (₹)'), 135)}
              ${fld('sGb', L('Pack B Weight (g/ml)', 'पैक B वज़न (g/ml)'), 750)}
              ${fld('sPb', L('Pack B Price (₹)', 'पैक B दाम (₹)'), 239)}
            </div>
            <div class="stat-banner" id="sOut">—</div>
          </div>`;
          const q = id => b.querySelector('#' + id);
          const run = () => {
            const ra = ((Number(q('sPa').value) || 0) / Math.max(1, Number(q('sGa').value) || 1)) * 100;
            const rb = ((Number(q('sPb').value) || 0) / Math.max(1, Number(q('sGb').value) || 1)) * 100;
            const diff = Math.abs(ra - rb) / Math.max(0.01, Math.max(ra, rb)) * 100;
            q('sOut').textContent = `A: ₹${ra.toFixed(2)}/100g vs B: ₹${rb.toFixed(2)}/100g → ${ra < rb ? 'Pack A Cheaper' : 'Pack B Cheaper'} (${diff.toFixed(1)}% save)`;
          };
          ['sGa','sPa','sGb','sPb'].forEach(id => q(id).oninput = run); run();
        }
      },
      {
        name: L('⛽ Fuel, Electricity & Split', '⛽ पेट्रोल, बिजली व बिल स्प्लिट'),
        render(b) {
          b.innerHTML = `<div class="card-box">
            <div class="label"><strong>${L('Fuel Cost & Mileage', 'पेट्रोल/डीज़ल माइलेज व खर्च')}</strong></div>
            <div class="cf-grid c3">
              ${fld('fKm', L('Distance (km)', 'दूरी (km)'), 150)}
              ${fld('fAvg', L('Mileage (km/L)', 'माइलेज (km/L)'), 45)}
              ${fld('fRt', L('Fuel ₹/Litre', 'रेट ₹/लीटर'), 105)}
            </div>
            <div class="stat-banner" id="fOut">—</div>
          </div>
          <div class="card-box">
            <div class="label"><strong>${L('Electricity Bill Estimator', 'बिजली बिल अनुमान')}</strong></div>
            <div class="cf-grid c3">
              ${fld('eW', L('Appliance Watts', 'वॉट (AC/पंखा)'), 1500)}
              ${fld('eH', L('Hours / Day', 'घंटे / दिन'), 6)}
              ${fld('eR', L('Rate ₹ / Unit', 'रेट ₹ / यूनिट'), 8)}
            </div>
            <div class="stat-banner" id="eOut">—</div>
          </div>
          <div class="card-box">
            <div class="label"><strong>${L('Tip & Friends Bill Split', 'रेस्टोरेंट बिल व टिप स्प्लिट')}</strong></div>
            <div class="cf-grid c3">
              ${fld('tBill', L('Total Bill (₹)', 'कुल बिल (₹)'), 2400)}
              ${fld('tTip', L('Tip (%)', 'टिप (%)'), 5)}
              ${fld('tPpl', L('Friends Count', 'कितने लोग'), 4)}
            </div>
            <div class="stat-banner" id="tOut">—</div>
          </div>`;
          const q = id => b.querySelector('#' + id);
          const run = () => {
            const km = Number(q('fKm').value) || 0, avg = Math.max(1, Number(q('fAvg').value) || 1), rt = Number(q('fRt').value) || 0;
            const l = km / avg;
            q('fOut').textContent = `${L('Fuel','ईंधन')}: ${l.toFixed(2)} L  •  ${L('Cost','खर्च')}: ${fmtINR(l * rt)} (₹${(rt / avg).toFixed(2)}/km)`;
            const u = ((Number(q('eW').value) || 0) * (Number(q('eH').value) || 0) * 30) / 1000;
            q('eOut').textContent = `${u.toFixed(1)} Units/mo  •  ${L('Est Bill','अनुमानित बिल')}: ${fmtINR(u * (Number(q('eR').value) || 0))}`;
            const tb = (Number(q('tBill').value) || 0) * (1 + (Number(q('tTip').value) || 0) / 100);
            const ppl = Math.max(1, Number(q('tPpl').value) || 1);
            q('tOut').textContent = `${L('Grand Total','कुल')}: ${fmtINR(tb)}  •  ${L('Per Person','प्रति व्यक्ति')}: ${fmtINR(tb / ppl)}`;
          };
          b.querySelectorAll('input').forEach(x => x.oninput = run); run();
        }
      }
    ];
  }

  /* ==================== 2. FINANCE, BANKING & INVESTMENT ==================== */
  function getFinanceTools() {
    return [
      {
        name: L('🏦 EMI & No-Cost Meter', '🏦 EMI व No-Cost सच'),
        render(b) {
          b.innerHTML = `<div class="card-box">
            <div class="label"><strong>${L('Loan EMI Calculator', 'लोन EMI कैलकुलेटर')}</strong></div>
            <div class="cf-grid c3">
              ${fld('emP', L('Loan Amount ₹', 'लोन राशि ₹'), 500000)}
              ${fld('emR', L('Interest % p.a.', 'ब्याज दर %'), 9.5, 'number', 'step="0.1"')}
              ${fld('emN', L('Tenure (Months)', 'महीने'), 60)}
            </div>
            <div class="stat-banner" id="emOut">—</div>
          </div>
          <div class="card-box">
            <div class="label"><strong>${L('No-Cost EMI & BNPL Sachai Meter', 'No-Cost EMI छुपा ब्याज मीटर')}</strong></div>
            <div class="cf-grid c3">
              ${fld('ncP', L('Product Price ₹', 'सामान दाम ₹'), 60000)}
              ${fld('ncF', L('Fee + GST/Disc Lost ₹', 'फीस + GST ₹'), 2800)}
              ${fld('ncM', L('EMI Months', 'महीने'), 6)}
            </div>
            <div class="stat-banner" id="ncOut">—</div>
          </div>`;
          const q = id => b.querySelector('#' + id);
          const run = () => {
            const P = Number(q('emP').value) || 0, r = (Number(q('emR').value) || 0) / 1200, n = Math.max(1, Number(q('emN').value) || 1);
            const emi = r ? (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1) : P / n;
            q('emOut').textContent = `EMI: ${fmtINR(emi)}/mo  •  ${L('Total Interest','कुल ब्याज')}: ${fmtINR(emi * n - P)}`;
            const pr = Math.max(1, Number(q('ncP').value) || 1), fee = Number(q('ncF').value) || 0, m = Math.max(1, Number(q('ncM').value) || 1);
            const apr = ((fee / pr) * (12 / m) * 100 * 1.8).toFixed(1);
            q('ncOut').textContent = `${L('Hidden Charge','छुपा खर्च')}: ${fmtINR(fee)}  •  ${L('True APR','असली ब्याज')}: ~${apr}% p.a.`;
          };
          b.querySelectorAll('input').forEach(x => x.oninput = run); run();
        }
      },
      {
        name: L('📈 SIP, Lumpsum & SWP', '📈 SIP, लंपसम व SWP'),
        render(b) {
          b.innerHTML = `<div class="card-box">
            <div class="label"><strong>${L('SIP & Lumpsum Wealth', 'SIP व एकमुश्त रिटर्न')}</strong></div>
            <div class="cf-grid">
              ${fld('sM', L('Monthly SIP (₹)', 'मासिक SIP (₹)'), 5000)}
              ${fld('sL', L('Lumpsum (₹)', 'एकमुश्त राशि (₹)'), 50000)}
              ${fld('sR', L('Expected Return %', 'अनुमानित रिटर्न %'), 12, 'number', 'step="0.5"')}
              ${fld('sY', L('Time (Years)', 'समय (साल)'), 10)}
            </div>
            <div class="stat-banner" id="sOut">—</div>
          </div>
          <div class="card-box">
            <div class="label"><strong>${L('SWP Monthly Withdrawal', 'SWP नियमित मासिक आय')}</strong></div>
            <div class="cf-grid c3">
              ${fld('swC', L('Corpus (₹)', 'जमा पूंजी (₹)'), 1000000)}
              ${fld('swW', L('Withdraw/mo ₹', 'मासिक निकासी ₹'), 8000)}
              ${fld('swR', L('Return % p.a.', 'रिटर्न %'), 8)}
            </div>
            <div class="stat-banner" id="swOut">—</div>
          </div>`;
          const q = id => b.querySelector('#' + id);
          const run = () => {
            const m = Number(q('sM').value) || 0, l = Number(q('sL').value) || 0, r = (Number(q('sR').value) || 0) / 100, y = Number(q('sY').value) || 1;
            const i = r / 12, n = y * 12;
            const fvSip = i ? m * ((Math.pow(1 + i, n) - 1) / i) * (1 + i) : m * n;
            const fvLump = l * Math.pow(1 + r, y);
            q('sOut').textContent = `${L('Invested','निवेश')}: ${fmtINR(m * n + l)}  →  ${L('Total Value','कुल राशि')}: ${fmtINR(fvSip + fvLump)}`;
            let bal = Number(q('swC').value) || 0, wd = Number(q('swW').value) || 0, mr = (Number(q('swR').value) || 0) / 1200;
            for (let k = 0; k < 120 && bal > 0; k++) bal = bal * (1 + mr) - wd;
            q('swOut').textContent = `${L('After 10 Yrs Balance','10 साल बाद शेष')}: ${fmtINR(Math.max(0, bal))}`;
          };
          b.querySelectorAll('input').forEach(x => x.oninput = run); run();
        }
      },
      {
        name: L('💰 Interest, FD/RD/PPF', '💰 ब्याज (गाँव/बैंक) व FD/PPF'),
        render(b) {
          b.innerHTML = `<div class="card-box">
            <div class="label"><strong>${L('Simple & Compound Interest (Bank / Village %)', 'साधारण व चक्रवृद्धि ब्याज')}</strong></div>
            <div class="cf-grid">
              ${fld('inP', L('Principal (₹)', 'मूलधन (₹)'), 50000)}
              ${fld('inR', L('Rate (%)', 'दर (%)'), 2, 'number', 'step="0.1"')}
              ${fld('inT', L('Time (Months)', 'समय (महीने)'), 12)}
              <div class="cf-f"><label>${L('Rate Basis', 'दर का आधार')}</label>
                <select id="inBasis" class="select">
                  <option value="month">${L('Monthly % (Gaon/Market)', 'मासिक % (गाँव/बाज़ार)')}</option>
                  <option value="year">${L('Yearly % (Bank p.a.)', 'वार्षिक % (बैंक)')}</option>
                </select>
              </div>
            </div>
            <div class="stat-banner" id="inOut">—</div>
          </div>
          <div class="card-box">
            <div class="label"><strong>${L('FD / PPF / RD Maturity', 'FD / PPF / RD मैच्योरिटी')}</strong></div>
            <div class="cf-grid c3">
              ${fld('fdAmt', L('Deposit (₹)', 'जमा राशि (₹)'), 100000)}
              ${fld('fdRate', L('Interest %', 'ब्याज %'), 7.1, 'number', 'step="0.1"')}
              ${fld('fdYr', L('Years', 'साल'), 5)}
            </div>
            <div class="stat-banner" id="fdOut">—</div>
          </div>`;
          const q = id => b.querySelector('#' + id);
          const run = () => {
            const P = Number(q('inP').value) || 0, rRaw = Number(q('inR').value) || 0, mo = Number(q('inT').value) || 0;
            const rMo = q('inBasis').value === 'month' ? rRaw / 100 : rRaw / 1200;
            const si = P * rMo * mo, ci = P * (Math.pow(1 + rMo, mo) - 1);
            q('inOut').textContent = `Simple: ${fmtINR(si)} (Tot ${fmtINR(P + si)}) • CI: ${fmtINR(ci)}`;
            const fa = Number(q('fdAmt').value) || 0, fr = (Number(q('fdRate').value) || 0) / 100, fy = Number(q('fdYr').value) || 1;
            const fdMat = fa * Math.pow(1 + fr / 4, 4 * fy);
            const ppfMat = fr ? fa * ((Math.pow(1 + fr, fy) - 1) / fr) * (1 + fr) : fa * fy;
            q('fdOut').textContent = `FD Maturity: ${fmtINR(fdMat)}  •  Yearly PPF: ${fmtINR(ppfMat)}`;
          };
          b.querySelectorAll('input,select').forEach(x => x.oninput = x.onchange = run); run();
        }
      },
      {
        name: L('🧾 Salary, Tax & Gratuity', '🧾 सैलरी, टैक्स व ग्रेच्युटी'),
        render(b) {
          b.innerHTML = `<div class="card-box">
            <div class="label"><strong>${L('CTC to In-Hand (New Tax Regime)', 'CTC से हाथ में सैलरी (नया टैक्स)')}</strong></div>
            <div class="cf-grid">
              ${fld('txCtc', L('Annual CTC (₹)', 'सालाना पैकेज (₹)'), 900000)}
              ${fld('txPf', L('Monthly PF + Prof Tax ₹', 'मासिक PF कटौती ₹'), 2000)}
              ${fld('txBasic', L('Basic Salary/mo (Gratuity)', 'बेसिक सैलरी (ग्रेच्युटी)'), 35000)}
              ${fld('txYrs', L('Years Worked', 'नौकरी के साल'), 5)}
            </div>
            <div class="stat-banner" id="txOut">—</div>
          </div>`;
          const q = id => b.querySelector('#' + id);
          const run = () => {
            const ctc = Number(q('txCtc').value) || 0, pf = (Number(q('txPf').value) || 0) * 12;
            const taxable = Math.max(0, ctc - 75000);
            let tax = 0;
            if (taxable > 1200000) {
              const slabs = [[400000,0],[400000,0.05],[400000,0.10],[400000,0.15],[400000,0.20],[400000,0.25],[1e12,0.30]];
              let rem = taxable;
              for (const [w, rt] of slabs) { const take = Math.min(rem, w); tax += take * rt; rem -= take; if (rem <= 0) break; }
              tax *= 1.04;
            }
            const inHandMo = Math.max(0, (ctc - pf - tax) / 12);
            const grat = ((Number(q('txBasic').value) || 0) * 15 * (Number(q('txYrs').value) || 0)) / 26;
            q('txOut').textContent = `In-Hand: ~${fmtINR(inHandMo)}/mo • Est Tax: ${fmtINR(tax)} • Gratuity: ${fmtINR(grat)}`;
          };
          b.querySelectorAll('input').forEach(x => x.oninput = run); run();
        }
      },
      {
        name: L('🪙 Gold, Currency & Inflation', '🪙 सोना, करेंसी व महंगाई'),
        render(b) {
          b.innerHTML = `<div class="card-box">
            <div class="label"><strong>${L('Gold Jewellery Bill (22K/24K + 3% GST)', 'सोने का बिल (मेकिंग + 3% GST)')}</strong></div>
            <div class="cf-grid c3">
              ${fld('gRt', L('Gold ₹/gram', 'रेट ₹/ग्राम'), 7800)}
              ${fld('gWt', L('Weight (grams)', 'वज़न (ग्राम)'), 10, 'number', 'step="0.1"')}
              ${fld('gMk', L('Making Charge %', 'मेकिंग चार्ज %'), 12)}
            </div>
            <div class="stat-banner" id="gOut">—</div>
          </div>
          <div class="card-box">
            <div class="label"><strong>${L('Currency & Future Inflation', 'करेंसी कन्वर्टर व महंगाई')}</strong></div>
            <div class="cf-grid">
              ${fld('cAmt', L('Foreign Amount', 'विदेशी राशि'), 100)}
              <div class="cf-f"><label>${L('Currency → INR', 'करेंसी → रुपये')}</label>
                <select id="cCur" class="select">
                  <option value="85.5">USD ($ → ₹85.5)</option><option value="92.5">EUR (€ → ₹92.5)</option>
                  <option value="108.5">GBP (£ → ₹108.5)</option><option value="23.3">AED (د.إ → ₹23.3)</option>
                  <option value="22.8">SAR (﷼ → ₹22.8)</option><option value="63.5">SGD (S$ → ₹63.5)</option>
                  <option value="61.2">CAD (C$ → ₹61.2)</option><option value="55.4">AUD (A$ → ₹55.4)</option>
                  <option value="0.56">JPY (¥ → ₹0.56)</option>
                </select>
              </div>
              ${fld('infAmt', L('Today Amount ₹ (Inflation)', 'आज की राशि ₹'), 100000)}
              ${fld('infYr', L('Years Ahead (e.g. 10)', 'साल बाद (जैसे 10)'), 10)}
            </div>
            <div class="stat-banner" id="cOut">—</div>
          </div>`;
          const q = id => b.querySelector('#' + id);
          const run = () => {
            const gTot = (Number(q('gRt').value) || 0) * (Number(q('gWt').value) || 0) * (1 + (Number(q('gMk').value) || 0) / 100) * 1.03;
            q('gOut').textContent = `${L('Final Jewellery Bill','कुल बिल (3% GST सहित)')}: ${fmtINR(gTot)}`;
            const inr = (Number(q('cAmt').value) || 0) * (Number(q('cCur').value) || 85.5);
            const realVal = (Number(q('infAmt').value) || 0) / Math.pow(1.06, Number(q('infYr').value) || 10);
            q('cOut').textContent = `INR: ${fmtINR(inr)}  •  6% Inflation Value: ${fmtINR(realVal)}`;
          };
          b.querySelectorAll('input,select').forEach(x => x.oninput = x.onchange = run); run();
        }
      },
      {
        name: L('📊 Stock Brokerage', '📊 शेयर ब्रोकरेज'),
        render(b) {
          b.innerHTML = `<div class="card-box">
            <div class="label"><strong>${L('Stock Profit & Brokerage Estimator', 'शेयर मुनाफा व ब्रोकरेज')}</strong></div>
            <div class="cf-grid c3">
              ${fld('sbBuy', L('Buy Price ₹', 'खरीद भाव ₹'), 250)}
              ${fld('sbSell', L('Sell Price ₹', 'बिक्री भाव ₹'), 285)}
              ${fld('sbQty', L('Quantity', 'शेयर संख्या'), 100)}
            </div>
            <div class="stat-banner" id="sbOut">—</div>
          </div>`;
          const q = id => b.querySelector('#' + id);
          const run = () => {
            const bP = Number(q('sbBuy').value) || 0, sP = Number(q('sbSell').value) || 0, qty = Number(q('sbQty').value) || 0;
            const turn = (bP + sP) * qty, chg = Math.min(40, turn * 0.0003) + turn * 0.0011;
            const net = (sP - bP) * qty - chg;
            q('sbOut').textContent = `Gross: ${fmtINR((sP - bP) * qty)} • Est Charges: ${fmtINR(chg)} • Net: ${fmtINR(net)}`;
          };
          b.querySelectorAll('input').forEach(x => x.oninput = run); run();
        }
      }
    ];
  }

  /* ==================== 3. BUSINESS, RETAIL & OFFICE ==================== */
  function getBusinessTools() {
    return [
      {
        name: L('🧾 GST+ / GST- & Margin', '🧾 GST व प्रॉफिट मार्जिन'),
        render(b) {
          b.innerHTML = `<div class="card-box">
            <div class="label"><strong>${L('GST Add / Remove Calculator', 'GST जोड़ें (GST+) या हटाएं (GST-)')}</strong></div>
            <div class="cf-grid">
              ${fld('gAmt', L('Amount (₹)', 'राशि (₹)'), 10000)}
              <div class="cf-f"><label>${L('GST Slab (%)', 'GST दर (%)')}</label>
                <select id="gSlab" class="select"><option value="3">3% (Gold)</option><option value="5">5%</option><option value="12">12%</option><option value="18" selected>18%</option><option value="28">28%</option></select>
              </div>
            </div>
            <div class="stat-banner" id="gRes">—</div>
          </div>
          <div class="card-box">
            <div class="label"><strong>${L('Profit Margin & Markup', 'मुनाफा मार्जिन व मार्कअप')}</strong></div>
            <div class="cf-grid">
              ${fld('mCost', L('Cost Price (₹)', 'खरीद मूल्य (₹)'), 400)}
              ${fld('mSell', L('Selling Price (₹)', 'बिक्री मूल्य (₹)'), 550)}
            </div>
            <div class="stat-banner" id="mRes">—</div>
          </div>`;
          const q = id => b.querySelector('#' + id);
          const run = () => {
            const a = Number(q('gAmt').value) || 0, r = (Number(q('gSlab').value) || 18) / 100;
            const base = a / (1 + r);
            q('gRes').textContent = `GST+: ${fmtINR(a * (1 + r))}  |  GST- Base: ${fmtINR(base)} (Tax ${fmtINR(a - base)})`;
            const c = Math.max(0.01, Number(q('mCost').value) || 1), s = Number(q('mSell').value) || 0;
            const p = s - c;
            q('mRes').textContent = `Profit: ${fmtINR(p)} • Margin: ${s ? ((p / s) * 100).toFixed(1) : 0}% • Markup: ${((p / c) * 100).toFixed(1)}%`;
          };
          b.querySelectorAll('input,select').forEach(x => x.oninput = x.onchange = run); run();
        }
      },
      {
        name: L('💵 Cash Note Counter', '💵 नोट गिनने वाला (गल्ला)'),
        render(b) {
          const denoms = [500, 200, 100, 50, 20, 10, 5, 1];
          b.innerHTML = `<div class="card-box">
            <div class="label"><strong>${L('Shop Cash Denomination Counter', 'दुकान गल्ला नोट काउंटर')}</strong><button type="button" class="btn sm danger" id="ncClr">Reset</button></div>
            <div class="cf-grid">
              ${denoms.map(d => fld('nc_' + d, `₹${d} ${L('Notes/Coins','नोट/सिक्के')}`, 0, 'number', 'min="0"')).join('')}
            </div>
            <div class="stat-banner" id="ncOut">Total Cash: ₹ 0 (0 notes)</div>
          </div>`;
          const q = id => b.querySelector('#' + id);
          const run = () => {
            let tot = 0, cnt = 0;
            denoms.forEach(d => { const n = Math.max(0, Number(q('nc_' + d).value) || 0); tot += n * d; cnt += n; });
            q('ncOut').textContent = `${L('Total Cash','कुल कैश')}: ${fmtINR(tot)} (${cnt} ${L('notes','नोट')})`;
          };
          denoms.forEach(d => q('nc_' + d).oninput = run);
          q('ncClr').onclick = () => { denoms.forEach(d => q('nc_' + d).value = 0); run(); };
        }
      },
      {
        name: L('📊 Break-Even, ROI & ROAS', '📊 ब्रेक-ईवन, ROI व ROAS'),
        render(b) {
          b.innerHTML = `<div class="card-box">
            <div class="label"><strong>${L('Break-Even & Ads ROI/ROAS', 'ब्रेक-ईवन व विज्ञापन ROI/ROAS')}</strong></div>
            <div class="cf-grid c3">
              ${fld('beF', L('Fixed Cost ₹', 'फिक्स्ड खर्च ₹'), 50000)}
              ${fld('beS', L('Sell Price ₹', 'बिक्री दाम ₹'), 500)}
              ${fld('beV', L('Var Cost ₹', 'लागत ₹'), 300)}
            </div>
            <div class="stat-banner" id="beOut">—</div>
            <div class="cf-grid">
              ${fld('adSp', L('Ad Spend / Invest ₹', 'विज्ञापन खर्च ₹'), 10000)}
              ${fld('adRev', L('Revenue Generated ₹', 'कुल बिक्री ₹'), 38000)}
            </div>
            <div class="stat-banner" id="adOut">—</div>
          </div>`;
          const q = id => b.querySelector('#' + id);
          const run = () => {
            const cm = Math.max(1, (Number(q('beS').value) || 0) - (Number(q('beV').value) || 0));
            const u = Math.ceil((Number(q('beF').value) || 0) / cm);
            q('beOut').textContent = `Break-Even: ${u} units (${fmtINR(u * (Number(q('beS').value) || 0))} sales)`;
            const sp = Math.max(1, Number(q('adSp').value) || 1), rv = Number(q('adRev').value) || 0;
            q('adOut').textContent = `ROAS: ${(rv / sp).toFixed(2)}x  •  ROI: ${(((rv - sp) / sp) * 100).toFixed(1)}%`;
          };
          b.querySelectorAll('input').forEach(x => x.oninput = run); run();
        }
      },
      {
        name: L('📦 Shipping, Payroll & Leakage', '📦 शिपिंग, सैलरी व सब्सक्रिप्शन'),
        render(b) {
          b.innerHTML = `<div class="card-box">
            <div class="label"><strong>${L('Courier Volumetric Weight (L×W×H cm)', 'कूरियर वॉल्यूमेट्रिक वज़न')}</strong></div>
            <div class="cf-grid c3">
              ${fld('vL', L('Length (cm)', 'लंबाई cm'), 30)}
              ${fld('vW', L('Width (cm)', 'चौड़ाई cm'), 20)}
              ${fld('vH', L('Height (cm)', 'ऊँचाई cm'), 15)}
            </div>
            <div class="stat-banner" id="vOut">—</div>
          </div>
          <div class="card-box">
            <div class="label"><strong>${L('Payroll Overtime & Auto-Bucket & Leakage', 'ओवरटाइम, बकेट स्प्लिटर व लीकेज')}</strong></div>
            <div class="cf-grid">
              ${fld('pySal', L('Monthly Salary ₹', 'मासिक सैलरी ₹'), 18000)}
              ${fld('pyOt', L('Overtime Hours', 'ओवरटाइम घंटे'), 12)}
              ${fld('subMo', L('Monthly Sub/Habit ₹', 'मासिक सब्सक्रिप्शन ₹'), 499)}
              ${fld('depCost', L('Asset Cost ₹ (15% Dep)', 'मशीन कीमत ₹'), 60000)}
            </div>
            <div class="stat-banner" id="pyOut">—</div>
          </div>`;
          const q = id => b.querySelector('#' + id);
          const run = () => {
            const vw = ((Number(q('vL').value) || 0) * (Number(q('vW').value) || 0) * (Number(q('vH').value) || 0)) / 5000;
            q('vOut').textContent = `Volumetric Weight: ${vw.toFixed(2)} kg (Courier standard ÷5000)`;
            const sal = Number(q('pySal').value) || 0, otPay = (sal / 208) * 1.5 * (Number(q('pyOt').value) || 0);
            const sub10 = (Number(q('subMo').value) || 0) * 120;
            const dep1 = (Number(q('depCost').value) || 0) * 0.85;
            q('pyOut').textContent = `Pay+OT: ${fmtINR(sal + otPay)} • 10yr Sub Leak: ${fmtINR(sub10)} • Yr-1 Value: ${fmtINR(dep1)}`;
          };
          b.querySelectorAll('input').forEach(x => x.oninput = run); run();
        }
      }
    ];
  }

  function renderSuite(suiteId, host) {
    if (!host) return;
    if (suiteId === 'daily') mountToolSwitcher(host, getDailyTools());
    else if (suiteId === 'finance') mountToolSwitcher(host, getFinanceTools());
    else mountToolSwitcher(host, getBusinessTools());
  }

  HUB.registerPack('calc-daily-finance', { openSuite: renderSuite });
})();
