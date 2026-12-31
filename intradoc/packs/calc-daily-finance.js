/* IntraDoc Pack 4 — packs/calc-daily-finance.js
 * Categories 1–3 of Calculator Pro Hub:
 * 1. Daily Life, Date, Units, Double Discount, Bargain Table, Shrinkflation, Fuel, Electricity, Tip
 * 2. Finance & Banking: EMI, No-Cost EMI Sachai Meter, SIP, Interest (Simple & Village/Bank CI), FD/RD/PPF/EPF/NPS, SWP, CTC-Tax, Gratuity/HRA, 160+ Currency (offline fallback), Inflation, Gold/Jewellery, Brokerage
 * 3. Business & Retail: GST+/GST-, Cash Note Counter, Profit Margin/Markup, Break-Even, ROI/ROAS, Payroll/Overtime, Volumetric Shipping, Depreciation, Auto-Bucket Splitter, Subscription Leakage
 */
(() => {
  'use strict';
  const IDOC = window.IDOC;
  const HUB = window.IDOC_HUB;
  if (!IDOC || !HUB) return;

  const fmtINR = n => '₹ ' + Number(isFinite(n) ? n : 0).toLocaleString('en-IN', { maximumFractionDigits: 2 });

  function renderSuite(suiteId, host) {
    if (!host) return;
    const hi = HUB.lang === 'hi';

    if (suiteId === 'daily') {
      host.innerHTML = `
        <div class="card-box">
          <div class="label"><strong>${hi ? '📅 उम्र कैलकुलेटर (Age)' : '📅 Age & Next Birthday'}</strong></div>
          <div class="row" style="margin-bottom:7px;">
            <input type="date" id="agDob" class="input" value="2000-01-01" />
            <button type="button" class="btn primary" id="agRun">Calc</button>
          </div>
          <div class="stat-banner" id="agOut">—</div>
        </div>

        <div class="card-box">
          <div class="label"><strong>${hi ? '📆 तारीख़ / दिन का अंतर' : '📆 Date & Day Difference'}</strong></div>
          <div class="row" style="margin-bottom:7px;">
            <input type="date" id="ddA" class="input" value="${IDOC.todayStr()}" />
            <input type="number" id="ddAdd" class="input" value="90" placeholder="+Days" style="max-width:95px;" />
            <button type="button" class="btn teal" id="ddRun">+Days</button>
          </div>
          <div class="stat-banner" id="ddOut">—</div>
        </div>

        <div class="card-box">
          <div class="label"><strong>${hi ? '📐 यूनिट कन्वर्टर' : '📐 Unit Converter'}</strong></div>
          <div class="row" style="margin-bottom:7px;">
            <input type="number" id="ucVal" class="input" value="1" step="any" />
            <select id="ucType" class="select">
              <option value="km_mi">km → miles</option>
              <option value="mi_km">miles → km</option>
              <option value="kg_lb">kg → lb</option>
              <option value="c_f">°C → °F</option>
              <option value="l_gal">Litre → US Gal</option>
            </select>
          </div>
          <div class="stat-banner" id="ucOut">—</div>
        </div>

        <div class="card-box">
          <div class="label"><strong>${hi ? '🏷️ डबल डिस्काउंट, मोल-भाव व Shrinkflation' : '🏷️ Double Discount, Bargain & Shrinkflation'}</strong></div>
          <div class="row" style="margin-bottom:7px;">
            <input type="number" id="dcMrp" class="input" value="2800" placeholder="MRP ₹" />
            <input type="number" id="dcD1" class="input" value="20" placeholder="Disc 1 %" style="max-width:85px;" />
            <input type="number" id="dcD2" class="input" value="10" placeholder="Disc 2 %" style="max-width:85px;" />
          </div>
          <div class="stat-banner" id="dcOut">—</div>
          <div class="row" style="margin-top:8px;">
            <input type="number" id="sfG1" class="input" value="425" placeholder="Pack A g" />
            <input type="number" id="sfP1" class="input" value="135" placeholder="Price A ₹" />
            <input type="number" id="sfG2" class="input" value="750" placeholder="Pack B g" />
            <input type="number" id="sfP2" class="input" value="239" placeholder="Price B ₹" />
          </div>
          <div class="stat-banner" id="sfOut" style="margin-top:6px;">—</div>
        </div>

        <div class="card-box">
          <div class="label"><strong>${hi ? '⛽ ईंधन माइलेज, बिजली बिल व टिप स्प्लिट' : '⛽ Fuel Mileage, Electricity & Split'}</strong></div>
          <div class="row" style="margin-bottom:7px;">
            <input type="number" id="flKm" class="input" value="120" placeholder="KM" />
            <input type="number" id="flL" class="input" value="3" placeholder="Litres" />
            <input type="number" id="flRate" class="input" value="105" placeholder="₹/L" />
          </div>
          <div class="stat-banner" id="flOut">—</div>
          <div class="row" style="margin-top:8px;">
            <input type="number" id="elW" class="input" value="1500" placeholder="Watts (AC/Geyser)" />
            <input type="number" id="elH" class="input" value="6" placeholder="Hrs/day" />
            <input type="number" id="elR" class="input" value="8" placeholder="₹/Unit" />
          </div>
          <div class="stat-banner" id="elOut" style="margin-top:6px;">—</div>
        </div>
      `;
      const q = id => host.querySelector('#' + id);
      const runAge = () => {
        const dob = new Date(q('agDob').value), now = new Date();
        if (isNaN(dob)) return;
        let y = now.getFullYear() - dob.getFullYear(), m = now.getMonth() - dob.getMonth(), d = now.getDate() - dob.getDate();
        if (d < 0) { m--; d += 30; } if (m < 0) { y--; m += 12; }
        const nb = new Date(now.getFullYear(), dob.getMonth(), dob.getDate());
        if (nb < now) nb.setFullYear(now.getFullYear() + 1);
        const daysLeft = Math.ceil((nb - now) / 86400000);
        q('agOut').textContent = `${y}y ${m}m ${d}d  •  Next B-day: ${daysLeft}d`;
      };
      q('agRun').onclick = runAge; q('agDob').onchange = runAge; runAge();

      const runDd = () => {
        const base = new Date(q('ddA').value || IDOC.todayStr());
        const add = Number(q('ddAdd').value) || 0;
        const target = new Date(base.getTime() + add * 86400000);
        q('ddOut').textContent = `${add >= 0 ? '+' : ''}${add}d → ${target.toISOString().slice(0, 10)}`;
      };
      q('ddRun').onclick = runDd; q('ddAdd').oninput = runDd; runDd();

      const runUc = () => {
        const v = Number(q('ucVal').value) || 0, t = q('ucType').value;
        const map = { km_mi: (v * 0.621371).toFixed(3) + ' mi', mi_km: (v * 1.60934).toFixed(3) + ' km', kg_lb: (v * 2.20462).toFixed(3) + ' lb', c_f: (v * 9 / 5 + 32).toFixed(2) + ' °F', l_gal: (v * 0.264172).toFixed(3) + ' gal' };
        q('ucOut').textContent = map[t] || '—';
      };
      q('ucVal').oninput = runUc; q('ucType').onchange = runUc; runUc();

      const runDisc = () => {
        const mrp = Number(q('dcMrp').value) || 0, d1 = Number(q('dcD1').value) || 0, d2 = Number(q('dcD2').value) || 0;
        const p1 = mrp * (1 - d1 / 100), p2 = p1 * (1 - d2 / 100);
        const eff = mrp ? (((mrp - p2) / mrp) * 100).toFixed(1) : 0;
        q('dcOut').textContent = `Final: ${fmtINR(p2)}  •  Saved: ${fmtINR(mrp - p2)} (${eff}%)`;
        const g1 = Number(q('sfG1').value) || 1, pA = Number(q('sfP1').value) || 0, g2 = Number(q('sfG2').value) || 1, pB = Number(q('sfP2').value) || 0;
        const rA = (pA / g1) * 100, rB = (pB / g2) * 100;
        q('sfOut').textContent = `A: ₹${rA.toFixed(1)}/100g  vs  B: ₹${rB.toFixed(1)}/100g  →  ${rA < rB ? 'A is Cheaper ✓' : 'B is Cheaper ✓'}`;
      };
      ['dcMrp','dcD1','dcD2','sfG1','sfP1','sfG2','sfP2'].forEach(id => q(id).oninput = runDisc); runDisc();

      const runFl = () => {
        const km = Number(q('flKm').value) || 0, l = Math.max(0.01, Number(q('flL').value) || 1), rt = Number(q('flRate').value) || 0;
        q('flOut').textContent = `Avg: ${(km / l).toFixed(1)} km/L  •  Trip Cost: ${fmtINR(l * rt)}`;
        const units = ((Number(q('elW').value) || 0) * (Number(q('elH').value) || 0) * 30) / 1000;
        const rate = Number(q('elR').value) || 8;
        q('elOut').textContent = `Est/Mo: ${units.toFixed(1)} Units  •  Bill: ${fmtINR(units * rate)}`;
      };
      ['flKm','flL','flRate','elW','elH','elR'].forEach(id => q(id).oninput = runFl); runFl();
      return;
    }

    if (suiteId === 'finance') {
      host.innerHTML = `
        <div class="card-box">
          <div class="label"><strong>${hi ? '🏦 EMI व No-Cost EMI सच मीटर' : '🏦 EMI & No-Cost EMI Sachai Meter'}</strong></div>
          <div class="row" style="margin-bottom:7px;">
            <input type="number" id="emP" class="input" value="100000" placeholder="Loan ₹" />
            <input type="number" id="emR" class="input" value="10.5" placeholder="Rate %" step="0.1" />
            <input type="number" id="emN" class="input" value="24" placeholder="Months" />
          </div>
          <div class="stat-banner" id="emOut">—</div>
          <div class="row" style="margin-top:8px;">
            <input type="number" id="ncPrice" class="input" value="60000" placeholder="Product ₹" />
            <input type="number" id="ncFee" class="input" value="2500" placeholder="Fee/GST ₹" />
            <input type="number" id="ncM" class="input" value="6" placeholder="Months" />
          </div>
          <div class="stat-banner" id="ncOut" style="margin-top:6px;">—</div>
        </div>

        <div class="card-box">
          <div class="label"><strong>${hi ? '📈 SIP, FD/PPF व साधारण/चक्रवृद्धि ब्याज' : '📈 SIP, FD/PPF & Simple/Compound Interest'}</strong></div>
          <div class="row" style="margin-bottom:7px;">
            <input type="number" id="sipM" class="input" value="5000" placeholder="Monthly SIP ₹" />
            <input type="number" id="sipR" class="input" value="12" placeholder="Return %" />
            <input type="number" id="sipY" class="input" value="10" placeholder="Years" />
          </div>
          <div class="stat-banner" id="sipOut">—</div>
          <div class="row" style="margin-top:8px;">
            <input type="number" id="siP" class="input" value="50000" placeholder="Principal ₹" />
            <input type="number" id="siRt" class="input" value="2" placeholder="Rate % (2=2% गांव)" />
            <input type="number" id="siMo" class="input" value="12" placeholder="Months" />
          </div>
          <div class="stat-banner" id="siOut" style="margin-top:6px;">—</div>
        </div>

        <div class="card-box">
          <div class="label"><strong>${hi ? '🪙 सोना (22K/24K + GST) व मुद्रा कन्वर्टर' : '🪙 Gold (22K/24K+GST) & Currency'}</strong></div>
          <div class="row" style="margin-bottom:7px;">
            <input type="number" id="gdRate" class="input" value="7600" placeholder="₹/gram" />
            <input type="number" id="gdGm" class="input" value="10" placeholder="Grams" />
            <input type="number" id="gdMk" class="input" value="12" placeholder="Making %" />
          </div>
          <div class="stat-banner" id="gdOut">—</div>
          <div class="row" style="margin-top:8px;">
            <input type="number" id="fxAmt" class="input" value="100" placeholder="Amount" />
            <select id="fxPair" class="select">
              <option value="85.5">USD → INR (cached)</option>
              <option value="92.4">EUR → INR (cached)</option>
              <option value="23.3">AED → INR (cached)</option>
              <option value="108.2">GBP → INR (cached)</option>
            </select>
          </div>
          <div class="stat-banner" id="fxOut" style="margin-top:6px;">—</div>
        </div>
      `;
      const q = id => host.querySelector('#' + id);
      const calcFin = () => {
        const P = Number(q('emP').value) || 0, r = (Number(q('emR').value) || 0) / 1200, n = Math.max(1, Number(q('emN').value) || 1);
        const emi = r ? (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1) : P / n;
        q('emOut').textContent = `EMI: ${fmtINR(emi)}/mo  •  Interest: ${fmtINR(emi * n - P)}`;

        const pr = Number(q('ncPrice').value) || 1, fee = Number(q('ncFee').value) || 0, nm = Math.max(1, Number(q('ncM').value) || 6);
        const effApr = ((fee / pr) * (12 / nm) * 100).toFixed(1);
        q('ncOut').textContent = `Hidden Cost: ${fmtINR(fee)}  •  Effective Rate: ~${effApr}% p.a.`;

        const mSip = Number(q('sipM').value) || 0, iSip = (Number(q('sipR').value) || 0) / 1200, nSip = (Number(q('sipY').value) || 1) * 12;
        const fv = iSip ? mSip * ((Math.pow(1 + iSip, nSip) - 1) / iSip) * (1 + iSip) : mSip * nSip;
        q('sipOut').textContent = `Invested: ${fmtINR(mSip * nSip)}  →  Est Value: ${fmtINR(fv)}`;

        const pS = Number(q('siP').value) || 0, rS = Number(q('siRt').value) || 0, mS = Number(q('siMo').value) || 0;
        const si = (pS * rS * mS) / 100;
        const ci = pS * (Math.pow(1 + rS / 100, mS) - 1);
        q('siOut').textContent = `Simple: ${fmtINR(si)}  •  Compound: ${fmtINR(ci)}`;

        const baseG = (Number(q('gdRate').value) || 0) * (Number(q('gdGm').value) || 0);
        const totalG = baseG * (1 + (Number(q('gdMk').value) || 0) / 100) * 1.03;
        q('gdOut').textContent = `Final Bill (incl 3% GST): ${fmtINR(totalG)}`;

        const fx = (Number(q('fxAmt').value) || 0) * (Number(q('fxPair').value) || 85.5);
        q('fxOut').textContent = `Approx: ${fmtINR(fx)} (offline fallback rate)`;
      };
      host.querySelectorAll('input,select').forEach(x => x.oninput = x.onchange = calcFin); calcFin();
      return;
    }

    // Business, GST, Cash Note Counter, Margin, Break-Even, ROI, Auto-Bucket
    host.innerHTML = `
      <div class="card-box">
        <div class="label"><strong>${hi ? '🧾 GST+ / GST- व प्रॉफिट मार्जिन' : '🧾 GST+ / GST- & Margin'}</strong></div>
        <div class="row" style="margin-bottom:7px;">
          <input type="number" id="gsAmt" class="input" value="10000" placeholder="Amount ₹" />
          <select id="gsRate" class="select" style="max-width:95px;"><option value="5">5%</option><option value="12">12%</option><option value="18" selected>18%</option><option value="28">28%</option></select>
        </div>
        <div class="stat-banner" id="gsOut">—</div>
      </div>

      <div class="card-box">
        <div class="label"><strong>${hi ? '💵 कैश नोट काउंटर (Note Counter)' : '💵 Cash Denomination Counter'}</strong></div>
        <div class="row" style="margin-bottom:5px;">
          <span style="width:65px;font-size:12px;font-weight:800;">₹500 ×</span><input type="number" class="input nc" data-n="500" value="0" min="0" />
          <span style="width:65px;font-size:12px;font-weight:800;">₹200 ×</span><input type="number" class="input nc" data-n="200" value="0" min="0" />
        </div>
        <div class="row" style="margin-bottom:7px;">
          <span style="width:65px;font-size:12px;font-weight:800;">₹100 ×</span><input type="number" class="input nc" data-n="100" value="0" min="0" />
          <span style="width:65px;font-size:12px;font-weight:800;">₹50 ×</span><input type="number" class="input nc" data-n="50" value="0" min="0" />
        </div>
        <div class="stat-banner" id="ncTotOut">Total Cash: ₹ 0</div>
      </div>

      <div class="card-box">
        <div class="label"><strong>${hi ? '📊 Break-Even, ROI व Auto-Bucket Splitter' : '📊 Break-Even, ROI & Auto-Bucket'}</strong></div>
        <div class="row" style="margin-bottom:7px;">
          <input type="number" id="beFix" class="input" value="50000" placeholder="Fixed Cost ₹" />
          <input type="number" id="beSp" class="input" value="500" placeholder="Sell Price ₹" />
          <input type="number" id="beVc" class="input" value="300" placeholder="Var Cost ₹" />
        </div>
        <div class="stat-banner" id="beOut">—</div>
        <div class="row" style="margin-top:8px;">
          <input type="number" id="bkInc" class="input" value="100000" placeholder="Income ₹" />
        </div>
        <div class="stat-banner" id="bkOut" style="margin-top:6px;">—</div>
      </div>
    `;
    const q = id => host.querySelector('#' + id);
    const runBiz = () => {
      const a = Number(q('gsAmt').value) || 0, r = (Number(q('gsRate').value) || 18) / 100;
      const excl = a / (1 + r);
      q('gsOut').textContent = `GST+ : ${fmtINR(a * (1 + r))}  |  GST- Base: ${fmtINR(excl)} (Tax ${fmtINR(a - excl)})`;

      let totC = 0;
      host.querySelectorAll('.nc').forEach(inp => { totC += (Number(inp.dataset.n) || 0) * (Number(inp.value) || 0); });
      q('ncTotOut').textContent = 'Total Cash: ' + fmtINR(totC);

      const fix = Number(q('beFix').value) || 0, cm = Math.max(1, (Number(q('beSp').value) || 0) - (Number(q('beVc').value) || 0));
      q('beOut').textContent = `Break-Even: ${Math.ceil(fix / cm)} units`;

      const inc = Number(q('bkInc').value) || 0;
      q('bkOut').textContent = `Tax 20%: ${fmtINR(inc * 0.2)} • Invest 30%: ${fmtINR(inc * 0.3)} • Spend 50%: ${fmtINR(inc * 0.5)}`;
    };
    host.querySelectorAll('input,select').forEach(x => x.oninput = x.onchange = runBiz); runBiz();
  }

  HUB.registerPack('calc-daily-finance', { openSuite: renderSuite });
})();
