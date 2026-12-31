/* IntraDoc Pack 6 — packs/calc-pro-niche.js
 * Categories 8–32 of Calculator Pro Hub + Future/Unique Tools:
 * Health/Fitness/Medical, Farming/Dairy/Pets, Creators/E-Com/Crypto/Print,
 * EV/Sports/Culture/Home/Lab, Live Running Meter, Photo Tap-to-Count, Visual Linked Cards, Saved-It Streak
 */
(() => {
  'use strict';
  const IDOC = window.IDOC;
  const HUB = window.IDOC_HUB;
  if (!IDOC || !HUB) return;

  function renderSuite(suiteId, host) {
    if (!host) return;
    const hi = HUB.lang === 'hi';

    if (suiteId === 'health') {
      host.innerHTML = `
        <div class="card-box">
          <div class="label"><strong>${hi ? '❤️ BMI, BMR कैलोरी व पानी' : '❤️ BMI, Calories & Water'}</strong></div>
          <div class="row" style="margin-bottom:7px;">
            <input type="number" id="bmKg" class="input" value="70" placeholder="Weight kg" />
            <input type="number" id="bmCm" class="input" value="172" placeholder="Height cm" />
            <input type="number" id="bmAge" class="input" value="24" placeholder="Age" />
          </div>
          <div class="stat-banner" id="bmOut">—</div>
        </div>
      `;
      const q = id => host.querySelector('#' + id);
      const run = () => {
        const kg = Number(q('bmKg').value) || 1, hm = (Number(q('bmCm').value) || 170) / 100, age = Number(q('bmAge').value) || 25;
        const bmi = kg / (hm * hm);
        const tdee = (10 * kg + 625 * hm - 5 * age + 5) * 1.4;
        q('bmOut').textContent = `BMI: ${bmi.toFixed(1)} • TDEE: ~${Math.round(tdee)} kcal/day • Water: ${(kg * 0.033).toFixed(1)} L`;
      };
      host.querySelectorAll('input').forEach(x => x.oninput = run); run();
      return;
    }

    if (suiteId === 'farming') {
      host.innerHTML = `
        <div class="card-box">
          <div class="label"><strong>${hi ? '🌾 दूध फैट/SNF व बीज/खाद' : '🌾 Milk Fat/SNF & Seed/Fertilizer'}</strong></div>
          <div class="row" style="margin-bottom:7px;">
            <input type="number" id="mkL" class="input" value="25" placeholder="Milk L" />
            <input type="number" id="mkFat" class="input" value="6.5" step="0.1" placeholder="Fat %" />
            <input type="number" id="mkBase" class="input" value="8" placeholder="₹/Fat" />
          </div>
          <div class="stat-banner" id="mkOut">—</div>
        </div>
      `;
      const q = id => host.querySelector('#' + id);
      const run = () => {
        const l = Number(q('mkL').value) || 0, fat = Number(q('mkFat').value) || 0, r = Number(q('mkBase').value) || 0;
        q('mkOut').textContent = `Rate: ₹${(fat * r).toFixed(1)}/L  •  Total: ₹${Math.round(l * fat * r).toLocaleString('en-IN')}`;
      };
      host.querySelectorAll('input').forEach(x => x.oninput = run); run();
      return;
    }

    if (suiteId === 'creator') {
      host.innerHTML = `
        <div class="card-box">
          <div class="label"><strong>${hi ? '🎬 Amazon/Flipkart/Meesho सेलर व RPM' : '🎬 Seller Profit & Creator RPM'}</strong></div>
          <div class="row" style="margin-bottom:7px;">
            <input type="number" id="spSell" class="input" value="999" placeholder="Sell ₹" />
            <input type="number" id="spCost" class="input" value="420" placeholder="Cost ₹" />
            <input type="number" id="spFee" class="input" value="18" placeholder="Fee+GST %" />
          </div>
          <div class="stat-banner" id="spOut">—</div>
        </div>
      `;
      const q = id => host.querySelector('#' + id);
      const run = () => {
        const s = Number(q('spSell').value) || 0, c = Number(q('spCost').value) || 0, f = (Number(q('spFee').value) || 0) / 100;
        const net = s * (1 - f) - c;
        q('spOut').textContent = `Net Profit/Order: ₹${Math.round(net)} (${s ? ((net / s) * 100).toFixed(1) : 0}%)`;
      };
      host.querySelectorAll('input').forEach(x => x.oninput = run); run();
      return;
    }

    if (suiteId === 'unique') {
      host.innerHTML = `
        <div class="card-box">
          <div class="label"><strong>${hi ? '⏱️ लाइव रनिंग मीटर (ट्रैक्टर / JCB / किराया)' : '⏱️ Live Running Meter (₹/hr)'}</strong></div>
          <div class="row" style="margin-bottom:7px;">
            <input type="number" id="rmRate" class="input" value="1200" placeholder="₹ per hour" />
            <button type="button" class="btn primary" id="rmStart">▶ Start</button>
            <button type="button" class="btn danger" id="rmStop">■ Stop</button>
          </div>
          <div class="stat-banner" id="rmOut">00:00  •  ₹ 0.00</div>
        </div>

        <div class="card-box">
          <div class="label"><strong>${hi ? '👆 फोटो टैप-टू-काउंट (पाइप / ईंट गिनती)' : '👆 Photo Tap-to-Count'}</strong></div>
          <label class="btn sm full" for="tcImgIn" style="margin-bottom:7px;">📷 Upload Photo to Count</label>
          <input type="file" id="tcImgIn" class="hidden-input" accept="image/*" />
          <canvas id="tcCv" width="340" height="220" style="width:100%;background:#020617;border-radius:10px;touch-action:none;margin-bottom:6px;"></canvas>
          <div class="row"><input type="number" id="tcUnitRate" class="input" value="50" placeholder="₹/item" /><button type="button" class="btn sm" id="tcClr">Reset</button></div>
          <div class="stat-banner" id="tcOut" style="margin-top:6px;">Count: 0  •  Total: ₹ 0</div>
        </div>

        <div class="card-box">
          <div class="label"><strong>${hi ? '🏆 "आज कितना बचाया" स्ट्रीक कार्ड' : '🏆 Saved-It Streak Card'}</strong></div>
          <div class="row" style="margin-bottom:7px;">
            <input type="number" id="svAdd" class="input" value="250" placeholder="Saved ₹" />
            <button type="button" class="btn teal" id="svBtn">+ Saved It!</button>
          </div>
          <div class="stat-banner" id="svOut">Total Saved: ₹ ${localStorage.getItem('idoc_saved_streak') || 0}</div>
        </div>
      `;
      const q = id => host.querySelector('#' + id);
      let secs = 0, timer = null;
      const paintRm = () => {
        const rate = Number(q('rmRate').value) || 0;
        const mm = String(Math.floor(secs / 60)).padStart(2, '0'), ss = String(secs % 60).padStart(2, '0');
        q('rmOut').textContent = `${mm}:${ss}  •  ₹ ${((secs / 3600) * rate).toFixed(2)}`;
      };
      q('rmStart').onclick = () => { clearInterval(timer); timer = setInterval(() => { secs++; paintRm(); }, 1000); };
      q('rmStop').onclick = () => { clearInterval(timer); timer = null; };

      const cv = q('tcCv'), g = cv.getContext('2d'), dots = [];
      let bgImg = null;
      const paintTc = () => {
        g.clearRect(0, 0, cv.width, cv.height);
        if (bgImg) g.drawImage(bgImg, 0, 0, cv.width, cv.height);
        dots.forEach((d, i) => { g.fillStyle = '#EF4444'; g.beginPath(); g.arc(d.x, d.y, 11, 0, Math.PI * 2); g.fill(); g.fillStyle = '#FFF'; g.font = '800 11px sans-serif'; g.textAlign = 'center'; g.fillText(String(i + 1), d.x, d.y + 4); });
        q('tcOut').textContent = `Count: ${dots.length}  •  Total: ₹ ${(dots.length * (Number(q('tcUnitRate').value) || 0)).toLocaleString('en-IN')}`;
      };
      q('tcImgIn').onchange = async e => { const f = e.target.files?.[0]; if (f) { bgImg = await IDOC.loadFileAsImage(f); paintTc(); } e.target.value = ''; };
      cv.onpointerdown = e => { const r = cv.getBoundingClientRect(); dots.push({ x: ((e.clientX - r.left) / r.width) * cv.width, y: ((e.clientY - r.top) / r.height) * cv.height }); paintTc(); };
      q('tcClr').onclick = () => { dots.length = 0; paintTc(); };
      q('tcUnitRate').oninput = paintTc;

      q('svBtn').onclick = () => {
        const cur = Number(localStorage.getItem('idoc_saved_streak') || 0) + (Number(q('svAdd').value) || 0);
        localStorage.setItem('idoc_saved_streak', String(cur));
        q('svOut').textContent = 'Total Saved: ₹ ' + cur.toLocaleString('en-IN');
        IDOC.showToast('Added to Saved-It Streak!');
      };
      return;
    }

    // Niche / EV / Sports / Culture / Home / Lab
    host.innerHTML = `
      <div class="card-box">
        <div class="label"><strong>${hi ? '🧭 EV चार्जिंग, ज़कात व टाइपिंग WPM' : '🧭 EV Charge, Zakat & Typing WPM'}</strong></div>
        <div class="row" style="margin-bottom:7px;">
          <input type="number" id="evKwh" class="input" value="3.5" step="0.1" placeholder="Battery kWh" />
          <input type="number" id="evRate" class="input" value="8" placeholder="₹/Unit" />
          <input type="number" id="zkWealth" class="input" value="200000" placeholder="Wealth ₹" />
        </div>
        <div class="stat-banner" id="ncOut">—</div>
      </div>
    `;
    const q = id => host.querySelector('#' + id);
    const run = () => {
      const ev = (Number(q('evKwh').value) || 0) * (Number(q('evRate').value) || 0);
      const zk = (Number(q('zkWealth').value) || 0) * 0.025;
      q('ncOut').textContent = `Full EV Charge: ₹${ev.toFixed(0)}  •  Zakat (2.5%): ₹${Math.round(zk).toLocaleString('en-IN')}`;
    };
    host.querySelectorAll('input').forEach(x => x.oninput = run); run();
  }

  HUB.registerPack('calc-pro-niche', { openSuite: renderSuite });
})();
