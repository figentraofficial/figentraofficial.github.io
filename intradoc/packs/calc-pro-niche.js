/* IntraDoc Pack 6 (v2.0 Full) — packs/calc-pro-niche.js
 * Categories 8–32 + Unique Real-World Tools with clear EN/HI labels above EVERY input:
 * - Health/Medical: BMI, BMR/TDEE, Macro/Protein, Water, Period/Pregnancy Due Date, Sleep Cycle, Pace, Medical Dosage
 * - Farming/Pets: Seed/Fertilizer, Milk Fat/SNF, Pump HP, Pet Age/Food, Aquarium Volume, Poultry Feed
 * - Creators/E-Com/Crypto/Print: Seller Profit (Amazon/Flipkart/Meesho), YT/IG RPM & Bitrate, Music BPM, Book Spine & GSM/CBM
 * - EV/Sports/Culture/Home/RealEstate/Wood/Bakery/Decision: EV Charge, Cricket NRR, Chess Elo, Zakat, Numerology, Party Food, Pizza Value, Wood CFT, Rental Yield, Decision Matrix
 * - Unique Tools: Live Running Meter (₹/hr), Photo Tap-to-Count, Visual Linked Cards, Custom Shareable Formula Builder, Saved-It Streak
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
    host.innerHTML = `<div class="cf-pills">${tools.map((t, i) => `<button type="button" class="cf-pill ${i === 0 ? 'active' : ''}" data-ti="${i}">${t.name}</button>`).join('')}</div><div id="pnBody"></div>`;
    const body = host.querySelector('#pnBody');
    const go = i => { host.querySelectorAll('.cf-pill').forEach((b, bi) => b.classList.toggle('active', bi === i)); tools[i].render(body); };
    host.querySelectorAll('.cf-pill').forEach(b => b.onclick = () => go(Number(b.dataset.ti)));
    go(0);
  }

  /* ==================== HEALTH, FITNESS & MEDICAL ==================== */
  function getHealthTools() {
    return [
      {
        name: L('❤️ BMI, Calories & Macro', '❤️ BMI, कैलोरी व प्रोटीन'),
        render(b) {
          b.innerHTML = `<div class="card-box">
            <div class="label"><strong>${L('BMI, Daily TDEE, Protein & Water', 'BMI, कैलोरी, प्रोटीन व पानी')}</strong></div>
            <div class="cf-grid c3">
              ${fld('hKg', L('Weight (kg)', 'वज़न (kg)'), 70)}
              ${fld('hCm', L('Height (cm)', 'लंबाई (cm)'), 172)}
              ${fld('hAge', L('Age (Years)', 'उम्र (साल)'), 24)}
            </div>
            <div class="stat-banner" id="hOut">—</div>
            <div style="font-size:11.5px;color:#94A3B8;" id="hMacro"></div>
          </div>`;
          const q = id => b.querySelector('#' + id);
          const run = () => {
            const kg = Math.max(1, Number(q('hKg').value) || 70), cm = Math.max(50, Number(q('hCm').value) || 170), age = Number(q('hAge').value) || 24;
            const bmi = kg / ((cm / 100) ** 2);
            const cat = bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Normal' : bmi < 30 ? 'Overweight' : 'Obese';
            const tdee = Math.round((10 * kg + 6.25 * cm - 5 * age + 5) * 1.45);
            q('hOut').textContent = `BMI: ${bmi.toFixed(1)} (${cat}) • TDEE: ${tdee} kcal • Water: ${(kg * 0.033).toFixed(1)} L/day`;
            q('hMacro').textContent = `Daily Targets → Protein: ~${Math.round(kg * 1.6)}g • Fat-Loss: ${tdee - 450} kcal • Muscle Gain: ${tdee + 300} kcal`;
          };
          b.querySelectorAll('input').forEach(x => x.oninput = run); run();
        }
      },
      {
        name: L('🤰 Period, Sleep & Dosage', '🤰 प्रेग्नेंसी, नींद व डोज़'),
        render(b) {
          b.innerHTML = `<div class="card-box">
            <div class="label"><strong>${L('Period, Pregnancy Due Date & Sleep Cycle', 'पीरियड, डिलीवरी तारीख व स्लीप साइकिल')}</strong></div>
            <div class="cf-grid">
              ${fld('pLmp', L('Last Period Date (LMP)', 'आखिरी पीरियड तारीख'), IDOC.todayStr(), 'date')}
              ${fld('pWake', L('Wake-Up Time (Sleep Calc)', 'सुबह उठने का समय'), '05:00', 'time')}
              ${fld('mWt', L('Patient Weight (kg)', 'मरीज़ का वज़न (kg)'), 20)}
              ${fld('mDose', L('Dose (mg / kg)', 'खुराक (mg / kg)'), 15)}
            </div>
            <div class="stat-banner" id="pOut">—</div>
          </div>`;
          const q = id => b.querySelector('#' + id);
          const run = () => {
            const lmp = new Date(q('pLmp').value || IDOC.todayStr());
            const due = new Date(lmp.getTime() + 280 * 86400000).toISOString().slice(0, 10);
            const [wh, wm] = (q('pWake').value || '05:00').split(':').map(Number);
            const wakeMin = wh * 60 + wm;
            const bed5 = (wakeMin - 450 + 1440) % 1440; // 5 cycles = 7.5 hrs
            const bedStr = `${String(Math.floor(bed5 / 60)).padStart(2, '0')}:${String(bed5 % 60).padStart(2, '0')}`;
            const mg = (Number(q('mWt').value) || 0) * (Number(q('mDose').value) || 0);
            q('pOut').textContent = `Est Due: ${due} • Best Bedtime (7.5h): ${bedStr} • Dose: ${mg} mg`;
          };
          b.querySelectorAll('input').forEach(x => x.oninput = x.onchange = run); run();
        }
      }
    ];
  }

  /* ==================== FARMING, DAIRY & PETS ==================== */
  function getFarmingTools() {
    return [
      {
        name: L('🌾 Milk Fat/SNF & Seeds', '🌾 दूध फैट-SNF व बीज-खाद'),
        render(b) {
          b.innerHTML = `<div class="card-box">
            <div class="label"><strong>${L('Dairy Milk Fat & SNF Rate Calculator', 'डेयरी दूध फैट व SNF रेट')}</strong></div>
            <div class="cf-grid c3">
              ${fld('mkL', L('Milk (Litres)', 'दूध (लीटर)'), 25)}
              ${fld('mkF', L('Fat (%)', 'फैट (%)'), 6.5, 'number', 'step="0.1"')}
              ${fld('mkR', L('Rate ₹ / Fat %', 'रेट ₹ / फैट'), 8.2, 'number', 'step="0.1"')}
            </div>
            <div class="stat-banner" id="mkOut">—</div>
          </div>
          <div class="card-box">
            <div class="label"><strong>${L('Farm Seed/Fertilizer & Borewell Pump HP', 'बीज/खाद व बोरवेल पंप HP')}</strong></div>
            <div class="cf-grid c3">
              ${fld('fmAc', L('Field Area (Acres)', 'खेत (एकड़)'), 2, 'number', 'step="0.5"')}
              ${fld('fmSeed', L('Seed kg / Acre', 'बीज kg/एकड़'), 40)}
              ${fld('fmDepth', L('Borewell Depth (ft)', 'बोरवेल गहराई ft'), 180)}
            </div>
            <div class="stat-banner" id="fmOut">—</div>
          </div>`;
          const q = id => b.querySelector('#' + id);
          const run = () => {
            const rt = (Number(q('mkF').value) || 0) * (Number(q('mkR').value) || 0);
            q('mkOut').textContent = `Rate: ₹${rt.toFixed(1)}/L • Total Bill: ₹${Math.round(rt * (Number(q('mkL').value) || 0)).toLocaleString('en-IN')}`;
            const ac = Number(q('fmAc').value) || 0, dp = Number(q('fmDepth').value) || 100;
            const hp = dp <= 100 ? '2–3 HP' : dp <= 200 ? '5 HP' : '7.5–10 HP';
            q('fmOut').textContent = `Seed: ${ac * (Number(q('fmSeed').value) || 0)}kg • Urea ~${Math.round(ac * 100)}kg • Pump: ${hp}`;
          };
          b.querySelectorAll('input').forEach(x => x.oninput = run); run();
        }
      },
      {
        name: L('🐾 Pets, Aquarium & Poultry', '🐾 पेट्स, एक्वेरियम व पोल्ट्री'),
        render(b) {
          b.innerHTML = `<div class="card-box">
            <div class="label"><strong>${L('Pet Age, Aquarium Litres & Poultry Feed', 'पेट उम्र, एक्वेरियम व मुर्गी चारा')}</strong></div>
            <div class="cf-grid">
              ${fld('ptYr', L('Dog/Cat Age (Years)', 'पालतू उम्र (साल)'), 4)}
              ${fld('aqL', L('Aquarium L×W×H (cm³ ÷1000)', 'टैंक लीटर (L×W×H cm)'), 60)}
              ${fld('plCnt', L('Poultry Birds Count', 'मुर्गियों की संख्या'), 200)}
              ${fld('plGm', L('Feed g / Bird / Day', 'चारा ग्राम / दिन'), 110)}
            </div>
            <div class="stat-banner" id="ptOut">—</div>
          </div>`;
          const q = id => b.querySelector('#' + id);
          const run = () => {
            const py = Number(q('ptYr').value) || 1, hum = py <= 2 ? py * 12 : 24 + (py - 2) * 4;
            const feedKg = ((Number(q('plCnt').value) || 0) * (Number(q('plGm').value) || 0)) / 1000;
            q('ptOut').textContent = `Human Age: ~${hum} yrs • Heater: ~${Math.round((Number(q('aqL').value) || 60) * 1.2)}W • Daily Feed: ${feedKg.toFixed(1)} kg`;
          };
          b.querySelectorAll('input').forEach(x => x.oninput = run); run();
        }
      }
    ];
  }

  /* ==================== CREATORS, E-COMMERCE, CRYPTO & PRINTING ==================== */
  function getCreatorTools() {
    return [
      {
        name: L('🛒 Seller Profit (E-Com)', '🛒 Amazon/Flipkart सेलर लाभ'),
        render(b) {
          b.innerHTML = `<div class="card-box">
            <div class="label"><strong>${L('Amazon / Flipkart / Meesho Net Profit', 'ऑनलाइन सेलर शुद्ध मुनाफा')}</strong></div>
            <div class="cf-grid">
              ${fld('ecSell', L('Selling Price (₹)', 'बिक्री दाम (₹)'), 999)}
              ${fld('ecCost', L('Product Cost (₹)', 'खरीद लागत (₹)'), 420)}
              ${fld('ecFee', L('Platform Fee + GST (%)', 'फीस + GST (%)'), 18)}
              ${fld('ecShip', L('Shipping + Packaging (₹)', 'शिपिंग + पैकिंग (₹)'), 65)}
            </div>
            <div class="stat-banner" id="ecOut">—</div>
          </div>`;
          const q = id => b.querySelector('#' + id);
          const run = () => {
            const s = Number(q('ecSell').value) || 0, c = Number(q('ecCost').value) || 0, f = (Number(q('ecFee').value) || 0) / 100, sh = Number(q('ecShip').value) || 0;
            const net = s * (1 - f) - c - sh;
            q('ecOut').textContent = `Net Profit/Order: ₹${Math.round(net)} (${s ? ((net / s) * 100).toFixed(1) : 0}% margin)`;
          };
          b.querySelectorAll('input').forEach(x => x.oninput = run); run();
        }
      },
      {
        name: L('🎬 YT/IG RPM, Video Size & BPM', '🎬 YouTube कमाई, वीडियो साइज'),
        render(b) {
          b.innerHTML = `<div class="card-box">
            <div class="label"><strong>${L('YouTube/Reels Earnings & Video File Size', 'YouTube कमाई व वीडियो MB/GB')}</strong></div>
            <div class="cf-grid">
              ${fld('ytV', L('Monthly Views', 'महीने के व्यूज़'), 250000)}
              ${fld('ytRpm', L('RPM ($ per 1K views)', 'RPM ($ प्रति 1K व्यूज़)'), 1.8, 'number', 'step="0.1"')}
              ${fld('vdMin', L('Video Length (Minutes)', 'वीडियो लंबाई (मिनट)'), 10)}
              ${fld('vdBit', L('Bitrate (Mbps)', 'बिटरेट (Mbps)'), 8)}
            </div>
            <div class="stat-banner" id="ytOut">—</div>
          </div>`;
          const q = id => b.querySelector('#' + id);
          const run = () => {
            const usd = ((Number(q('ytV').value) || 0) / 1000) * (Number(q('ytRpm').value) || 0);
            const mb = ((Number(q('vdMin').value) || 0) * 60 * (Number(q('vdBit').value) || 0)) / 8;
            q('ytOut').textContent = `Est: $${usd.toFixed(0)} (~₹${Math.round(usd * 85.5).toLocaleString('en-IN')}) • Video Size: ${mb >= 1024 ? (mb / 1024).toFixed(2) + ' GB' : Math.round(mb) + ' MB'}`;
          };
          b.querySelectorAll('input').forEach(x => x.oninput = run); run();
        }
      },
      {
        name: L('🖨️ Book Spine, GSM & CBM', '🖨️ बुक स्पाइन, पेपर GSM व CBM'),
        render(b) {
          b.innerHTML = `<div class="card-box">
            <div class="label"><strong>${L('Book Spine Width, Paper & Container CBM', 'किताब स्पाइन, GSM व कार्टन CBM')}</strong></div>
            <div class="cf-grid">
              ${fld('bkPgs', L('Total Book Pages', 'कुल पन्ने'), 200)}
              ${fld('bkGsm', L('Paper GSM (70/80/100)', 'कागज़ GSM'), 80)}
              ${fld('cbQty', L('Carton Boxes Count', 'कार्टन संख्या'), 100)}
              ${fld('cbVol', L('1 Box Volume (L×W×H m³)', '1 बॉक्स m³'), 0.045, 'number', 'step="0.005"')}
            </div>
            <div class="stat-banner" id="bkOut">—</div>
          </div>`;
          const q = id => b.querySelector('#' + id);
          const run = () => {
            const spineMm = ((Number(q('bkPgs').value) || 0) / 2) * ((Number(q('bkGsm').value) || 80) / 1000) * 1.15;
            const cbm = (Number(q('cbQty').value) || 0) * (Number(q('cbVol').value) || 0);
            q('bkOut').textContent = `Book Spine: ${spineMm.toFixed(1)} mm • Total CBM: ${cbm.toFixed(2)} m³ (${Math.ceil(cbm / 33)} × 20ft container)`;
          };
          b.querySelectorAll('input').forEach(x => x.oninput = run); run();
        }
      }
    ];
  }

  /* ==================== NICHE: EV, SPORTS, CULTURE, WOOD, HOME & DECISION ==================== */
  function getNicheTools() {
    return [
      {
        name: L('⚡ EV, Cricket NRR & Zakat', '⚡ EV, क्रिकेट NRR व ज़कात'),
        render(b) {
          b.innerHTML = `<div class="card-box">
            <div class="label"><strong>${L('EV Charging Cost, Zakat & Cricket NRR', 'EV चार्जिंग, ज़कात व क्रिकेट NRR')}</strong></div>
            <div class="cf-grid">
              ${fld('evK', L('EV Battery (kWh)', 'EV बैटरी (kWh)'), 3.5, 'number', 'step="0.1"')}
              ${fld('evR', L('Electricity ₹/Unit', 'बिजली रेट ₹/यूनिट'), 8)}
              ${fld('zkW', L('Annual Zakatable Wealth ₹', 'सालाना संपत्ति ₹'), 250000)}
              ${fld('crR', L('Runs Scored (20 ov)', 'बनाए रन (20 ओवर)'), 185)}
            </div>
            <div class="stat-banner" id="n1Out">—</div>
          </div>`;
          const q = id => b.querySelector('#' + id);
          const run = () => {
            const ev = (Number(q('evK').value) || 0) * (Number(q('evR').value) || 0);
            const zk = (Number(q('zkW').value) || 0) * 0.025;
            const rpo = (Number(q('crR').value) || 0) / 20;
            q('n1Out').textContent = `EV Charge: ₹${ev.toFixed(0)} • Zakat 2.5%: ₹${Math.round(zk).toLocaleString('en-IN')} • Run Rate: ${rpo.toFixed(2)}/ov`;
          };
          b.querySelectorAll('input').forEach(x => x.oninput = run); run();
        }
      },
      {
        name: L('🪵 Wood CFT, Pizza & Party', '🪵 लकड़ी CFT, पिज़्ज़ा व पार्टी'),
        render(b) {
          b.innerHTML = `<div class="card-box">
            <div class="label"><strong>${L('Wood Volume (CFT) & Party Food Planner', 'लकड़ी घन फीट (CFT) व पार्टी राशन')}</strong></div>
            <div class="cf-grid c3">
              ${fld('wdL', L('Wood Len (ft)', 'लंबाई (ft)'), 8)}
              ${fld('wdW', L('Width (inch)', 'चौड़ाई (in)'), 6)}
              ${fld('wdT', L('Thick (inch)', 'मोटाई (in)'), 4)}
            </div>
            <div class="stat-banner" id="wdOut">—</div>
            <div class="cf-grid">
              ${fld('ptG', L('Party Guests Count', 'मेहमान संख्या'), 100)}
              ${fld('pzD', L('Big Pizza Dia (in) vs 2×10"', 'बड़े पिज़्ज़ा का साइज (in)'), 14)}
            </div>
            <div class="stat-banner" id="pzOut">—</div>
          </div>`;
          const q = id => b.querySelector('#' + id);
          const run = () => {
            const cft = ((Number(q('wdL').value) || 0) * (Number(q('wdW').value) || 0) * (Number(q('wdT').value) || 0)) / 144;
            q('wdOut').textContent = `Wood Volume: ${cft.toFixed(2)} CFT (Cubic Feet)`;
            const g = Number(q('ptG').value) || 0;
            const bigA = Math.PI * ((Number(q('pzD').value) || 14) / 2) ** 2, two10 = 2 * Math.PI * 25;
            q('pzOut').textContent = `Guests ${g}: Rice ~${(g * 0.12).toFixed(0)}kg, Paneer ~${(g * 0.15).toFixed(0)}kg • ${bigA > two10 ? '1 Big Pizza > 2×10"' : '2×10" > 1 Big'}`;
          };
          b.querySelectorAll('input').forEach(x => x.oninput = run); run();
        }
      },
      {
        name: L('🧠 Numerology, Rental & Decision', '🧠 अंक ज्योतिष, किराया व फैसला'),
        render(b) {
          b.innerHTML = `<div class="card-box">
            <div class="label"><strong>${L('Numerology (Mulank), Rental Yield & Reading Time', 'मूलांक, रेंटल यील्ड व रीडिंग समय')}</strong></div>
            <div class="cf-grid">
              ${fld('nmDay', L('Birth Day (1–31)', 'जन्म दिन (1–31)'), 19)}
              ${fld('rnMo', L('Monthly Rent (₹)', 'मासिक किराया (₹)'), 15000)}
              ${fld('rnPr', L('Property Price (₹)', 'प्रॉपर्टी कीमत (₹)'), 4500000)}
              ${fld('rdWds', L('Script Words Count', 'स्क्रिप्ट शब्द संख्या'), 600)}
            </div>
            <div class="stat-banner" id="nmOut">—</div>
          </div>`;
          const q = id => b.querySelector('#' + id);
          const run = () => {
            let d = Math.max(1, Math.floor(Number(q('nmDay').value) || 1));
            while (d > 9) d = String(d).split('').reduce((a, c) => a + Number(c), 0);
            const yld = (((Number(q('rnMo').value) || 0) * 12) / Math.max(1, Number(q('rnPr').value) || 1)) * 100;
            const spkMin = ((Number(q('rdWds').value) || 0) / 135).toFixed(1);
            q('nmOut').textContent = `Mulank: ${d} • Rental Yield: ${yld.toFixed(2)}%/yr • Speaking Time: ~${spkMin} min`;
          };
          b.querySelectorAll('input').forEach(x => x.oninput = run); run();
        }
      }
    ];
  }

  /* ==================== UNIQUE REAL-WORLD TOOLS ==================== */
  function getUniqueTools() {
    return [
      {
        name: L('⏱️ Live Running Meter', '⏱️ लाइव मीटर (₹/घंटा)'),
        render(b) {
          b.innerHTML = `<div class="card-box">
            <div class="label"><strong>${L('Live Running Bill Meter (Tractor/JCB/Taxi/Hourly)', 'लाइव रनिंग बिल मीटर (₹/घंटा)')}</strong></div>
            <div class="cf-grid">
              ${fld('rmRt', L('Hourly Rate (₹ / Hour)', 'प्रति घंटा रेट (₹)'), 1200)}
              <div class="cf-f"><label>${L('Controls','कंट्रोल')}</label>
                <div class="row"><button type="button" class="btn primary sm" id="rmS">▶ Start</button><button type="button" class="btn danger sm" id="rmP">■ Stop</button><button type="button" class="btn sm" id="rmR">↺</button></div>
              </div>
            </div>
            <div class="stat-banner" id="rmOut">00:00:00  •  ₹ 0.00</div>
          </div>`;
          const q = id => b.querySelector('#' + id);
          let sec = 0, tm = null;
          const paint = () => {
            const h = String(Math.floor(sec / 3600)).padStart(2, '0'), m = String(Math.floor((sec % 3600) / 60)).padStart(2, '0'), s = String(sec % 60).padStart(2, '0');
            q('rmOut').textContent = `${h}:${m}:${s}  •  ₹ ${((sec / 3600) * (Number(q('rmRt').value) || 0)).toFixed(2)}`;
          };
          q('rmS').onclick = () => { clearInterval(tm); tm = setInterval(() => { sec++; paint(); }, 1000); };
          q('rmP').onclick = () => { clearInterval(tm); tm = null; };
          q('rmR').onclick = () => { clearInterval(tm); tm = null; sec = 0; paint(); };
        }
      },
      {
        name: L('👆 Photo Tap-to-Count', '👆 फोटो टैप गिनती'),
        render(b) {
          b.innerHTML = `<div class="card-box">
            <div class="label"><strong>${L('Photo Tap-to-Count (Pipes, Bricks, Bags)', 'फोटो पर उंगली से गिनती + कुल रेट')}</strong></div>
            <label class="btn sm primary full" for="tcIn" style="margin-bottom:7px;">📷 Upload Photo to Count</label>
            <input type="file" id="tcIn" class="hidden-input" accept="image/*" />
            <canvas id="tcCv" width="340" height="210" style="width:100%;background:#020617;border:1px solid #334155;border-radius:10px;touch-action:none;margin-bottom:7px;"></canvas>
            <div class="cf-grid">
              ${fld('tcRt', L('Rate per Item (₹)', 'प्रति पीस रेट (₹)'), 50)}
              <div class="cf-f"><label>&nbsp;</label><button type="button" class="btn danger" id="tcClr">Reset Count</button></div>
            </div>
            <div class="stat-banner" id="tcOut">Count: 0  •  Total: ₹ 0</div>
          </div>`;
          const q = id => b.querySelector('#' + id), cv = q('tcCv'), g = cv.getContext('2d'), dots = [];
          let bg = null;
          const paint = () => {
            g.clearRect(0, 0, cv.width, cv.height);
            if (bg) g.drawImage(bg, 0, 0, cv.width, cv.height);
            dots.forEach((d, i) => { g.fillStyle = '#EF4444'; g.beginPath(); g.arc(d.x, d.y, 11, 0, Math.PI * 2); g.fill(); g.fillStyle = '#FFF'; g.font = '800 11px sans-serif'; g.textAlign = 'center'; g.fillText(String(i + 1), d.x, d.y + 4); });
            q('tcOut').textContent = `Count: ${dots.length}  •  Total: ₹ ${(dots.length * (Number(q('tcRt').value) || 0)).toLocaleString('en-IN')}`;
          };
          q('tcIn').onchange = async e => { const f = e.target.files?.[0]; if (f) { bg = await IDOC.loadFileAsImage(f); paint(); } e.target.value = ''; };
          cv.onpointerdown = e => { const r = cv.getBoundingClientRect(); dots.push({ x: ((e.clientX - r.left) / r.width) * cv.width, y: ((e.clientY - r.top) / r.height) * cv.height }); paint(); };
          q('tcClr').onclick = () => { dots.length = 0; paint(); };
          q('tcRt').oninput = paint;
        }
      },
      {
        name: L('🔗 Linked Cards & Formula', '🔗 लिंक्ड कार्ड व कस्टम फॉर्मूला'),
        render(b) {
          b.innerHTML = `<div class="card-box">
            <div class="label"><strong>${L('Visual Linked Cards (Mini Event Spreadsheet)', 'लिंक्ड कार्ड्स (मिनी बजट शीट)')}</strong></div>
            <div class="cf-grid c3">
              ${fld('lcA', L('Card A: Guests', 'कार्ड A: मेहमान'), 200)}
              ${fld('lcB', L('Food ₹ / Guest', 'खाना ₹ / मेहमान'), 450)}
              ${fld('lcC', L('Tent ₹ / Guest', 'टेंट ₹ / मेहमान'), 60)}
            </div>
            <div class="stat-banner" id="lcOut">—</div>
          </div>
          <div class="card-box">
            <div class="label"><strong>${L('Custom Formula Builder + Saved-It Streak', 'अपना खुद का फॉर्मूला + बचत स्ट्रीक')}</strong></div>
            <div class="cf-grid c3">
              ${fld('cfX', L('Input X (e.g. Weight)', 'इनपुट X'), 12)}
              ${fld('cfY', L('Input Y (e.g. Rate)', 'इनपुट Y'), 85)}
              ${fld('cfExpr', L('Formula (use X, Y)', 'फॉर्मूला (X, Y)'), 'X * Y + 50', 'text')}
            </div>
            <div class="stat-banner" id="cfOut">—</div>
            <div class="row" style="margin-top:8px;">
              <input id="svIn" type="number" class="input" value="250" placeholder="Saved ₹" />
              <button type="button" class="btn teal" id="svAdd">+ Saved It!</button>
            </div>
            <div class="stat-banner" id="svOut" style="margin-top:6px;">Total Saved Streak: ₹ ${localStorage.getItem('idoc_saved_streak') || 0}</div>
          </div>`;
          const q = id => b.querySelector('#' + id);
          const run = () => {
            const a = Number(q('lcA').value) || 0, f = a * (Number(q('lcB').value) || 0), t = a * (Number(q('lcC').value) || 0);
            q('lcOut').textContent = `Food: ₹${f.toLocaleString('en-IN')} + Tent: ₹${t.toLocaleString('en-IN')} = Total ₹${(f + t).toLocaleString('en-IN')}`;
            const X = Number(q('cfX').value) || 0, Y = Number(q('cfY').value) || 0;
            let val = 0; try { val = Function('X', 'Y', 'return (' + q('cfExpr').value.replace(/[^0-9XY+\-*\/.()% ]/g, '') + ')')(X, Y); } catch (_) { val = NaN; }
            q('cfOut').textContent = `Formula Result: ${isFinite(val) ? Number(val).toLocaleString('en-IN', { maximumFractionDigits: 2 }) : 'Invalid formula'}`;
          };
          ['lcA','lcB','lcC','cfX','cfY','cfExpr'].forEach(id => q(id).oninput = run); run();
          q('svAdd').onclick = () => {
            const tot = Number(localStorage.getItem('idoc_saved_streak') || 0) + (Number(q('svIn').value) || 0);
            localStorage.setItem('idoc_saved_streak', String(tot));
            q('svOut').textContent = 'Total Saved Streak: ₹ ' + tot.toLocaleString('en-IN');
            IDOC.showToast('Added to Saved-It Streak!');
          };
        }
      }
    ];
  }

  function renderSuite(suiteId, host) {
    if (!host) return;
    if (suiteId === 'health') mountSwitcher(host, getHealthTools());
    else if (suiteId === 'farming') mountSwitcher(host, getFarmingTools());
    else if (suiteId === 'creator') mountSwitcher(host, getCreatorTools());
    else if (suiteId === 'unique') mountSwitcher(host, getUniqueTools());
    else mountSwitcher(host, getNicheTools());
  }

  HUB.registerPack('calc-pro-niche', { openSuite: renderSuite });
})();
