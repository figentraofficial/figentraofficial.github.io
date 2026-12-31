/* IntraDoc Pack 2 — packs/cyber-office-pack.js
 * 1. Resume, Job Bio-Data & Shadi (Marriage) Bio-Data Maker (resume_biodata)
 * 2. Quick GST/Non-GST Bill/Invoice, UPI/Wi-Fi QR Standee & 10-on-1 Visiting Card Sheet (invoice_qr)
 * 3. Ready Hindi/English Applications & Letters + College Assignment Cover Page (letter_cover)
 * 4. Image-to-Text (OCR EN+HI), PDF Unlock (Password Remover) & Bulk ZIP/Unzip (ocr_pdf_lock)
 * 5. Offline 4-Digit PIN-Locked Document Vault via IndexedDB (doc_vault)
 */
(() => {
  'use strict';
  const IDOC = window.IDOC;
  const HUB = window.IDOC_HUB;
  if (!IDOC || !HUB) return;

  const el = id => document.getElementById(id);

  /* ==================== SHARED: CANVAS -> A4 PDF DOWNLOAD / SHARE ==================== */
  async function canvasToA4PdfBlob(canvas) {
    if (typeof PDFLib === 'undefined') { IDOC.showToast('PDF engine loading, retry in 2s'); return null; }
    const doc = await PDFLib.PDFDocument.create();
    const jpgBytes = await new Promise(res => canvas.toBlob(b => b.arrayBuffer().then(res), 'image/jpeg', 0.93));
    const emb = await doc.embedJpg(jpgBytes);
    const pg = doc.addPage([595.28, 841.89]);
    pg.drawImage(emb, { x: 0, y: 0, width: 595.28, height: 841.89 });
    IDOC.scrubPdfMeta(doc);
    return new Blob([await doc.save()], { type: 'application/pdf' });
  }

  function wrapCanvasText(g, text, x, y, maxW, lineH) {
    const paras = String(text || '').replace(/\r/g, '').split('\n');
    let cy = y;
    for (const para of paras) {
      if (!para.trim()) { cy += lineH * 0.6; continue; }
      const words = para.split(/\s+/);
      let line = '';
      for (const w of words) {
        const test = line ? line + ' ' + w : w;
        if (g.measureText(test).width > maxW && line) {
          g.fillText(line, x, cy);
          cy += lineH;
          line = w;
        } else line = test;
      }
      if (line) { g.fillText(line, x, cy); cy += lineH; }
    }
    return cy;
  }

  /* ==================== 1. RESUME, JOB BIO-DATA & SHADI BIO-DATA MAKER ==================== */
  let rbBuilt = false;
  function buildResumeBioData() {
    const body = HUB.ensureToolView(
      'resume_biodata',
      'Resume, Job & Shadi Bio-Data',
      '1-Tap ATS Job Resume, Job Bio-Data & Marriage Bio-Data PDF Maker',
      'रिज़्यूमे, जॉब और शादी बायो-डेटा मेकर',
      '1-टैप में ATS जॉब रिज़्यूमे, जॉब बायो-डेटा और शादी बायो-डेटा PDF बनाएं'
    );
    if (rbBuilt) return;
    rbBuilt = true;

    body.innerHTML = `
      <div class="card-box">
        <div class="sub-tabs" id="rbTabs">
          <button type="button" class="sub-tab active" data-rbt="resume">💼 Job Resume</button>
          <button type="button" class="sub-tab" data-rbt="jobbio">📋 Job Bio-Data</button>
          <button type="button" class="sub-tab" data-rbt="shadi">💍 Shadi Bio-Data</button>
        </div>

        <div class="row" style="margin-bottom:8px;">
          <label class="btn sm full" for="rbPhotoIn">📸 <span id="rbPhotoLbl">Add Photo (Optional)</span></label>
          <select id="rbTheme" class="select" style="height:32px;">
            <option value="navy">Classic Navy</option>
            <option value="teal">Modern Teal</option>
            <option value="royal">Royal Maroon &amp; Gold</option>
          </select>
        </div>
        <input type="file" id="rbPhotoIn" class="hidden-input" accept="image/*" />

        <!-- Shared Identity -->
        <div class="row" style="margin-bottom:7px;">
          <input id="rbName" class="input" placeholder="Full Name / पूरा नाम" />
          <input id="rbPhone" class="input" placeholder="Mobile No." />
        </div>
        <div class="row" style="margin-bottom:7px;">
          <input id="rbEmail" class="input" placeholder="Email / City" />
          <input id="rbDob" class="input" placeholder="DOB (e.g. 15-08-2001)" />
        </div>
        <div class="field">
          <input id="rbAddr" class="input" placeholder="Address / पता" />
        </div>

        <!-- Pane 1: ATS Job Resume -->
        <div id="rbPane_resume">
          <div class="field"><input id="rbRole" class="input" placeholder="Job Title / Target Role (e.g. Office Assistant, Web Developer)" /></div>
          <div class="field"><textarea id="rbSummary" class="textarea" placeholder="Career Objective / Summary..."></textarea></div>
          <div class="field"><textarea id="rbEdu" class="textarea" placeholder="Education (1 per line):&#10;B.A. Honours - XYZ University (2025)&#10;12th Board - 84% (2022)"></textarea></div>
          <div class="field"><textarea id="rbExp" class="textarea" placeholder="Experience / Projects (1 per line):&#10;Computer Operator - ABC Office (2024-2026)&#10;Handled MS Office, GST Billing &amp; Data Entry"></textarea></div>
          <div class="field"><input id="rbSkills" class="input" placeholder="Skills (comma separated): MS Excel, Tally, Typing, Communication" /></div>
        </div>

        <!-- Pane 2: Job Bio-Data -->
        <div id="rbPane_jobbio" style="display:none;">
          <div class="row" style="margin-bottom:7px;">
            <input id="jbFather" class="input" placeholder="Father's Name / पिता का नाम" />
            <input id="jbGender" class="input" placeholder="Gender / Marital Status" />
          </div>
          <div class="row" style="margin-bottom:7px;">
            <input id="jbNat" class="input" value="Indian" placeholder="Nationality" />
            <input id="jbLang" class="input" value="Hindi, English" placeholder="Languages Known" />
          </div>
          <div class="field"><textarea id="jbQual" class="textarea" placeholder="Academic Qualification (10th, 12th, Graduation, Computer Diploma)..."></textarea></div>
          <div class="field"><textarea id="jbWork" class="textarea" placeholder="Work Experience / Computer Skills / Hobbies..."></textarea></div>
          <div class="field"><input id="jbDecl" class="input" value="I hereby declare that all information given above is true to the best of my knowledge." /></div>
        </div>

        <!-- Pane 3: Shadi / Marriage Bio-Data -->
        <div id="rbPane_shadi" style="display:none;">
          <div class="field"><input id="shHeading" class="input" value="॥ श्री गणेशाय नमः ॥   MARRIAGE BIO-DATA" /></div>
          <div class="row" style="margin-bottom:7px;">
            <input id="shHeight" class="input" placeholder="Height / Complexion (e.g. 5'8&quot;, Fair)" />
            <input id="shCaste" class="input" placeholder="Religion / Caste / Gotra" />
          </div>
          <div class="row" style="margin-bottom:7px;">
            <input id="shEdu" class="input" placeholder="Education / शिक्षा" />
            <input id="shJob" class="input" placeholder="Occupation / Income / नौकरी" />
          </div>
          <div class="field"><textarea id="shFamily" class="textarea" placeholder="Family Details (Father, Mother, Brothers, Sisters):&#10;Father: Shri ... (Business/Govt Job)&#10;Mother: Smt. ... (Homemaker)&#10;Siblings: 1 Brother, 1 Sister"></textarea></div>
          <div class="field"><input id="shMaternal" class="input" placeholder="Maternal / Contact Person (Optional)" /></div>
        </div>

        <button type="button" class="btn primary full" id="rbPreviewBtn" style="margin-bottom:9px;">👁️ Generate Live A4 Preview</button>
        <div class="preview-box" style="background:#FFF;"><canvas id="rbCanvas"></canvas></div>
        <div class="row">
          <button type="button" class="btn primary" id="rbDlPdf">📄 Download A4 PDF</button>
          <button type="button" class="btn teal" id="rbSharePdf">📤 Share PDF</button>
        </div>
      </div>
    `;

    let mode = 'resume', photoImg = null;
    const THEMES = {
      navy: { pri: '#1E3A8A', acc: '#2563EB', bg: '#FFFFFF', soft: '#EFF6FF', txt: '#0F172A' },
      teal: { pri: '#0F766E', acc: '#14B8A6', bg: '#FFFFFF', soft: '#F0FDFA', txt: '#0F172A' },
      royal: { pri: '#7C2D12', acc: '#D97706', bg: '#FFFDF7', soft: '#FEF3C7', txt: '#1C1917' }
    };

    el('rbTabs').querySelectorAll('[data-rbt]').forEach(b => b.onclick = () => {
      mode = b.dataset.rbt;
      el('rbTabs').querySelectorAll('[data-rbt]').forEach(x => x.classList.toggle('active', x === b));
      ['resume', 'jobbio', 'shadi'].forEach(k => el('rbPane_' + k).style.display = mode === k ? 'block' : 'none');
      if (mode === 'shadi') el('rbTheme').value = 'royal';
      renderRbCanvas();
    });

    el('rbPhotoIn').onchange = async e => {
      const f = e.target.files?.[0];
      if (!f) return;
      photoImg = await IDOC.loadFileAsImage(f);
      el('rbPhotoLbl').textContent = '✓ Photo Added';
      renderRbCanvas();
      e.target.value = '';
    };

    function renderRbCanvas() {
      const c = el('rbCanvas');
      const W = 1240, H = 1754;
      c.width = W; c.height = H;
      const g = c.getContext('2d');
      const th = THEMES[el('rbTheme').value] || THEMES.navy;
      const font = '"Noto Sans Devanagari",-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif';

      g.fillStyle = th.bg; g.fillRect(0, 0, W, H);
      // Clean outer border for Shadi & Job Bio-Data
      if (mode !== 'resume') {
        g.strokeStyle = th.pri; g.lineWidth = 8; g.strokeRect(36, 36, W - 72, H - 72);
        g.strokeStyle = th.acc; g.lineWidth = 3; g.strokeRect(50, 50, W - 100, H - 100);
      }

      const nm = el('rbName').value.trim() || 'YOUR FULL NAME';
      const ph = el('rbPhone').value.trim();
      const em = el('rbEmail').value.trim();
      const dob = el('rbDob').value.trim();
      const addr = el('rbAddr').value.trim();

      let y = 70;
      if (mode === 'resume') {
        g.fillStyle = th.pri; g.fillRect(0, 0, W, 235);
        g.fillStyle = '#FFFFFF';
        g.font = `800 50px ${font}`;
        g.fillText(nm, 64, 92);
        const role = el('rbRole').value.trim();
        if (role) { g.fillStyle = '#E2E8F0'; g.font = `700 26px ${font}`; g.fillText(role, 64, 136); }
        g.fillStyle = '#CBD5E1'; g.font = `600 21px ${font}`;
        const contact = [ph && ('Mob: ' + ph), em, dob && ('DOB: ' + dob)].filter(Boolean).join('   |   ');
        g.fillText(contact, 64, 178);
        if (addr) g.fillText(addr, 64, 210);
        if (photoImg) {
          g.save(); g.beginPath(); g.arc(W - 140, 118, 82, 0, Math.PI * 2); g.clip();
          const sc = Math.max(164 / photoImg.width, 164 / photoImg.height);
          g.drawImage(photoImg, W - 140 - (photoImg.width * sc) / 2, 118 - (photoImg.height * sc) / 2, photoImg.width * sc, photoImg.height * sc);
          g.restore();
          g.strokeStyle = '#FFF'; g.lineWidth = 5; g.beginPath(); g.arc(W - 140, 118, 82, 0, Math.PI * 2); g.stroke();
        }
        y = 285;
        const drawSec = (title, text) => {
          if (!text.trim()) return;
          g.fillStyle = th.soft; g.fillRect(58, y - 28, W - 116, 42);
          g.fillStyle = th.pri; g.fillRect(58, y - 28, 8, 42);
          g.font = `800 24px ${font}`; g.fillText(title, 80, y + 1);
          y += 38;
          g.fillStyle = th.txt; g.font = `500 22px ${font}`;
          y = wrapCanvasText(g, text, 66, y, W - 132, 34) + 28;
        };
        drawSec('CAREER OBJECTIVE / SUMMARY', el('rbSummary').value);
        drawSec('EDUCATION / QUALIFICATION', el('rbEdu').value);
        drawSec('EXPERIENCE & PROJECTS', el('rbExp').value);
        drawSec('SKILLS', el('rbSkills').value);
      } else if (mode === 'jobbio') {
        g.fillStyle = th.pri; g.font = `800 44px ${font}`; g.textAlign = 'center';
        g.fillText('CURRICULUM VITAE / JOB BIO-DATA', W / 2, 118);
        g.textAlign = 'left';
        g.fillStyle = th.acc; g.fillRect(80, 138, W - 160, 4);
        if (photoImg) {
          const pw = 190, phh = 230, px = W - 275, py = 170;
          const sc = Math.max(pw / photoImg.width, phh / photoImg.height);
          g.save(); g.beginPath(); g.rect(px, py, pw, phh); g.clip();
          g.drawImage(photoImg, px + (pw - photoImg.width * sc) / 2, py + (phh - photoImg.height * sc) / 2, photoImg.width * sc, photoImg.height * sc);
          g.restore();
          g.strokeStyle = th.pri; g.lineWidth = 4; g.strokeRect(px, py, pw, phh);
        }
        y = 200;
        const rows = [
          ['Full Name', nm],
          ["Father's Name", el('jbFather').value],
          ['Date of Birth', dob],
          ['Gender / Status', el('jbGender').value],
          ['Mobile Number', ph],
          ['Email / City', em],
          ['Nationality', el('jbNat').value],
          ['Languages', el('jbLang').value],
          ['Address', addr]
        ];
        rows.forEach(([k, v]) => {
          if (!v || !v.trim()) return;
          g.fillStyle = th.pri; g.font = `700 23px ${font}`; g.fillText(k, 90, y);
          g.fillStyle = th.txt; g.font = `500 23px ${font}`; g.fillText(':  ' + v, 340, y);
          y += 42;
        });
        y = Math.max(y + 20, 435);
        const drawBlock = (t, txt) => {
          if (!txt.trim()) return;
          g.fillStyle = th.soft; g.fillRect(80, y - 26, W - 160, 40);
          g.fillStyle = th.pri; g.font = `800 23px ${font}`; g.fillText(t, 96, y + 2);
          y += 38;
          g.fillStyle = th.txt; g.font = `500 22px ${font}`;
          y = wrapCanvasText(g, txt, 90, y, W - 180, 34) + 26;
        };
        drawBlock('ACADEMIC QUALIFICATION', el('jbQual').value);
        drawBlock('EXPERIENCE, SKILLS & HOBBIES', el('jbWork').value);
        drawBlock('DECLARATION', el('jbDecl').value);
        g.fillStyle = th.txt; g.font = `700 22px ${font}`;
        g.fillText('Date: ' + IDOC.todayStr(), 90, H - 120);
        g.textAlign = 'right'; g.fillText('Signature: _________________', W - 90, H - 120);
        g.textAlign = 'left';
      } else {
        // Shadi / Marriage Bio-Data
        g.fillStyle = th.pri; g.font = `800 38px ${font}`; g.textAlign = 'center';
        g.fillText(el('shHeading').value.trim() || 'MARRIAGE BIO-DATA', W / 2, 118);
        g.textAlign = 'left';
        g.fillStyle = th.acc; g.fillRect(90, 140, W - 180, 4);
        if (photoImg) {
          const pw = 210, phh = 260, px = W - 295, py = 172;
          const sc = Math.max(pw / photoImg.width, phh / photoImg.height);
          g.save(); g.beginPath(); g.rect(px, py, pw, phh); g.clip();
          g.drawImage(photoImg, px + (pw - photoImg.width * sc) / 2, py + (phh - photoImg.height * sc) / 2, photoImg.width * sc, photoImg.height * sc);
          g.restore();
          g.strokeStyle = th.acc; g.lineWidth = 5; g.strokeRect(px, py, pw, phh);
        }
        y = 205;
        const pRows = [
          ['Name / नाम', nm],
          ['Date of Birth', dob],
          ['Height / Complexion', el('shHeight').value],
          ['Religion / Caste', el('shCaste').value],
          ['Education / शिक्षा', el('shEdu').value],
          ['Occupation / नौकरी', el('shJob').value],
          ['Contact No.', ph],
          ['City / Email', em]
        ];
        pRows.forEach(([k, v]) => {
          if (!v || !v.trim()) return;
          g.fillStyle = th.pri; g.font = `700 23px ${font}`; g.fillText(k, 90, y);
          g.fillStyle = th.txt; g.font = `500 23px ${font}`; g.fillText(':  ' + v, 360, y);
          y += 44;
        });
        y = Math.max(y + 24, 465);
        const drawSh = (t, txt) => {
          if (!txt.trim()) return;
          g.fillStyle = th.soft; g.fillRect(84, y - 26, W - 168, 42);
          g.fillStyle = th.pri; g.font = `800 24px ${font}`; g.fillText(t, 100, y + 2);
          y += 40;
          g.fillStyle = th.txt; g.font = `500 23px ${font}`;
          y = wrapCanvasText(g, txt, 94, y, W - 188, 36) + 26;
        };
        drawSh('FAMILY DETAILS / पारिवारिक विवरण', el('shFamily').value);
        drawSh('ADDRESS & CONTACT / पता', [addr, el('shMaternal').value].filter(Boolean).join('\n'));
      }
    }

    el('rbPreviewBtn').onclick = () => { renderRbCanvas(); IDOC.showToast('Preview updated'); };
    el('rbTheme').onchange = renderRbCanvas;
    el('rbDlPdf').onclick = async () => {
      renderRbCanvas();
      const b = await canvasToA4PdfBlob(el('rbCanvas'));
      if (b) IDOC.downloadBlob(b, IDOC.cleanName(el('rbName').value || mode, mode) + '_' + mode + '.pdf');
    };
    el('rbSharePdf').onclick = async () => {
      renderRbCanvas();
      const b = await canvasToA4PdfBlob(el('rbCanvas'));
      if (b) IDOC.shareOrDownload(b, IDOC.cleanName(el('rbName').value || mode, mode) + '_' + mode + '.pdf', 'application/pdf');
    };
    renderRbCanvas();
  }

  /* ==================== 2. BILL / INVOICE, UPI-WIFI QR STANDEE & VISITING CARDS ==================== */
  let invBuilt = false;
  function buildInvoiceQr() {
    const body = HUB.ensureToolView(
      'invoice_qr',
      'Bill / Invoice & UPI-WiFi QR',
      'GST/Non-GST Shop Bill PDF, UPI/Wi-Fi QR Standee & 10-on-1 Visiting Cards',
      'बिल / इनवॉइस, UPI-WiFi QR और विजिटिंग कार्ड',
      'दुकान का GST/सादा बिल PDF, UPI/Wi-Fi QR स्टैन्डी और विजिटिंग कार्ड शीट'
    );
    if (invBuilt) return;
    invBuilt = true;

    body.innerHTML = `
      <div class="card-box">
        <div class="sub-tabs" id="iqTabs">
          <button type="button" class="sub-tab active" data-iqt="bill">🧾 Shop Bill / Invoice</button>
          <button type="button" class="sub-tab" data-iqt="qr">▦ UPI / Wi-Fi QR</button>
          <button type="button" class="sub-tab" data-iqt="vcard">🪪 Visiting Cards (10)</button>
        </div>

        <!-- Tab 1: Quick Shop Bill / Invoice -->
        <div id="iqPane_bill">
          <div class="row" style="margin-bottom:7px;">
            <input id="blShop" class="input" placeholder="Shop / Business Name" value="My Shop Enterprises" />
            <input id="blPhone" class="input" placeholder="Shop Phone" />
          </div>
          <div class="row" style="margin-bottom:7px;">
            <input id="blCust" class="input" placeholder="Customer Name" />
            <input id="blUpi" class="input" placeholder="UPI ID (auto QR on bill)" />
          </div>
          <div class="row" style="margin-bottom:7px;">
            <select id="blGst" class="select">
              <option value="0">No GST (0%)</option>
              <option value="5">GST 5%</option>
              <option value="12">GST 12%</option>
              <option value="18" selected>GST 18%</option>
              <option value="28">GST 28%</option>
            </select>
            <input id="blDisc" type="number" class="input" placeholder="Discount ₹" value="0" min="0" />
          </div>
          <div class="label"><span>Items (Item Name | Qty | Rate ₹)</span><button type="button" class="btn sm teal" id="blAddRow">+ Add Item</button></div>
          <div id="blItemsWrap" style="display:flex;flex-direction:column;gap:6px;margin-bottom:9px;"></div>
          <button type="button" class="btn primary full" id="blPrevBtn" style="margin-bottom:8px;">👁️ Preview Bill</button>
          <div class="preview-box" style="background:#FFF;"><canvas id="blCanvas"></canvas></div>
          <div class="row">
            <button type="button" class="btn primary" id="blDlPdf">📄 Save Bill PDF</button>
            <button type="button" class="btn teal" id="blShare">📤 Share Bill</button>
          </div>
        </div>

        <!-- Tab 2: UPI / Wi-Fi / WhatsApp QR Standee -->
        <div id="iqPane_qr" style="display:none;">
          <div class="field">
            <select id="qrType" class="select">
              <option value="upi">💳 UPI Payment Standee (Shop Counter)</option>
              <option value="wifi">📶 Wi-Fi Auto-Connect QR Card</option>
              <option value="wa">💬 WhatsApp Chat / Link QR</option>
            </select>
          </div>
          <div class="field"><input id="qrTitle" class="input" placeholder="Card Heading (e.g. SCAN &amp; PAY)" value="SCAN & PAY (UPI)" /></div>
          <div class="field"><input id="qrSub" class="input" placeholder="Shop Name / Wi-Fi Name (SSID)" value="My Store" /></div>
          <div class="field"><input id="qrMainVal" class="input" placeholder="UPI ID (name@upi) / Wi-Fi Password / WhatsApp No." /></div>
          <div class="preview-box" style="background:#FFF;"><canvas id="qrStandeeCanvas"></canvas></div>
          <div class="row">
            <button type="button" class="btn primary" id="qrDlPng">⬇️ Save HD PNG</button>
            <button type="button" class="btn orange" id="qrDlPdf">📄 Save A4 PDF</button>
          </div>
        </div>

        <!-- Tab 3: 10-on-1 A4 Visiting Card Print Sheet -->
        <div id="iqPane_vcard" style="display:none;">
          <div class="row" style="margin-bottom:7px;">
            <input id="vcName" class="input" placeholder="Your Name" value="Rahul Kumar" />
            <input id="vcRole" class="input" placeholder="Role / Title" value="Founder / Director" />
          </div>
          <div class="row" style="margin-bottom:7px;">
            <input id="vcBiz" class="input" placeholder="Business / Shop Name" value="Figentra Studio" />
            <input id="vcPhone" class="input" placeholder="Mobile No." value="+91 98XXXXXX00" />
          </div>
          <div class="row" style="margin-bottom:7px;">
            <input id="vcAddr" class="input" placeholder="Address / Website / Email" value="Main Market, India" />
            <select id="vcStyle" class="select" style="max-width:130px;">
              <option value="dark">Dark Gold</option>
              <option value="blue">Royal Blue</option>
              <option value="white">Clean White</option>
            </select>
          </div>
          <div class="preview-box" style="background:#FFF;"><canvas id="vcCanvas"></canvas></div>
          <div class="row">
            <button type="button" class="btn primary" id="vcDlPdf">📄 Save 10-Card A4 PDF</button>
            <button type="button" class="btn teal" id="vcDlJpg">⬇️ Save JPG</button>
          </div>
        </div>
      </div>
    `;

    el('iqTabs').querySelectorAll('[data-iqt]').forEach(b => b.onclick = () => {
      const k = b.dataset.iqt;
      el('iqTabs').querySelectorAll('[data-iqt]').forEach(x => x.classList.toggle('active', x === b));
      ['bill', 'qr', 'vcard'].forEach(p => el('iqPane_' + p).style.display = k === p ? 'block' : 'none');
      if (k === 'qr') renderQrStandee();
      if (k === 'vcard') renderVisitingSheet();
    });

    // Bill items
    const items = [{ name: 'Service / Item 1', qty: 1, rate: 500 }];
    function renderBillRows() {
      const wrap = el('blItemsWrap');
      wrap.innerHTML = items.map((it, i) => `
        <div class="row">
          <input class="input" style="flex:2;height:34px;" value="${it.name}" data-bn="${i}" placeholder="Item" />
          <input class="input" style="max-width:58px;height:34px;" type="number" value="${it.qty}" data-bq="${i}" min="1" />
          <input class="input" style="max-width:85px;height:34px;" type="number" value="${it.rate}" data-br="${i}" min="0" />
          <button type="button" class="btn sm danger" style="max-width:34px;" data-bd="${i}">✕</button>
        </div>
      `).join('');
      wrap.querySelectorAll('[data-bn]').forEach(x => x.oninput = () => { items[Number(x.dataset.bn)].name = x.value; });
      wrap.querySelectorAll('[data-bq]').forEach(x => x.oninput = () => { items[Number(x.dataset.bq)].qty = Math.max(1, Number(x.value) || 1); });
      wrap.querySelectorAll('[data-br]').forEach(x => x.oninput = () => { items[Number(x.dataset.br)].rate = Math.max(0, Number(x.value) || 0); });
      wrap.querySelectorAll('[data-bd]').forEach(x => x.onclick = () => { if (items.length > 1) { items.splice(Number(x.dataset.bd), 1); renderBillRows(); renderBillCanvas(); } });
    }
    el('blAddRow').onclick = () => { items.push({ name: 'Item ' + (items.length + 1), qty: 1, rate: 100 }); renderBillRows(); };

    function renderBillCanvas() {
      const c = el('blCanvas'); c.width = 1240; c.height = 1754;
      const g = c.getContext('2d');
      const font = '"Noto Sans Devanagari",-apple-system,sans-serif';
      g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, 1240, 1754);
      g.fillStyle = '#0F172A'; g.fillRect(0, 0, 1240, 195);
      g.fillStyle = '#FFFFFF'; g.font = `800 44px ${font}`;
      g.fillText(el('blShop').value.trim() || 'INVOICE', 60, 82);
      g.fillStyle = '#94A3B8'; g.font = `600 22px ${font}`;
      g.fillText('Phone: ' + (el('blPhone').value.trim() || '—') + '   |   Date: ' + IDOC.todayStr(), 60, 130);
      g.fillStyle = '#38BDF8'; g.font = `800 26px ${font}`;
      g.textAlign = 'right'; g.fillText('INVOICE / BILL', 1180, 92);
      g.fillStyle = '#CBD5E1'; g.font = `600 20px ${font}`; g.fillText('#INV-' + String(Date.now()).slice(-5), 1180, 130);
      g.textAlign = 'left';

      let y = 250;
      g.fillStyle = '#0F172A'; g.font = `700 24px ${font}`;
      g.fillText('Bill To: ' + (el('blCust').value.trim() || 'Walk-in Customer'), 60, y);
      y += 50;

      // Table Header
      g.fillStyle = '#EFF6FF'; g.fillRect(60, y - 30, 1120, 48);
      g.fillStyle = '#1E3A8A'; g.font = `800 22px ${font}`;
      g.fillText('#', 75, y + 2); g.fillText('Description', 135, y + 2);
      g.fillText('Qty', 760, y + 2); g.fillText('Rate (₹)', 875, y + 2); g.fillText('Amount (₹)', 1030, y + 2);
      y += 50;

      let sub = 0;
      g.font = `500 22px ${font}`; g.fillStyle = '#1E293B';
      items.forEach((it, idx) => {
        const amt = (it.qty || 1) * (it.rate || 0);
        sub += amt;
        g.fillText(String(idx + 1), 75, y);
        g.fillText((it.name || 'Item').slice(0, 36), 135, y);
        g.fillText(String(it.qty || 1), 765, y);
        g.fillText(Number(it.rate || 0).toLocaleString('en-IN'), 880, y);
        g.fillText(amt.toLocaleString('en-IN'), 1035, y);
        g.strokeStyle = '#E2E8F0'; g.lineWidth = 2; g.beginPath(); g.moveTo(60, y + 16); g.lineTo(1180, y + 16); g.stroke();
        y += 48;
      });

      const disc = Math.max(0, Number(el('blDisc').value) || 0);
      const gstPct = Number(el('blGst').value) || 0;
      const taxable = Math.max(0, sub - disc);
      const gstAmt = (taxable * gstPct) / 100;
      const grand = taxable + gstAmt;

      y += 28;
      const sumX = 760;
      g.font = `600 23px ${font}`; g.fillStyle = '#334155';
      g.fillText('Subtotal:', sumX, y); g.textAlign = 'right'; g.fillText('₹ ' + sub.toLocaleString('en-IN'), 1170, y); g.textAlign = 'left'; y += 38;
      if (disc > 0) { g.fillText('Discount:', sumX, y); g.textAlign = 'right'; g.fillText('- ₹ ' + disc.toLocaleString('en-IN'), 1170, y); g.textAlign = 'left'; y += 38; }
      if (gstPct > 0) { g.fillText(`GST (${gstPct}%):`, sumX, y); g.textAlign = 'right'; g.fillText('₹ ' + gstAmt.toFixed(2), 1170, y); g.textAlign = 'left'; y += 38; }
      g.fillStyle = '#0F172A'; g.fillRect(sumX - 15, y - 26, 435, 54);
      g.fillStyle = '#FFFFFF'; g.font = `800 28px ${font}`;
      g.fillText('TOTAL:', sumX, y + 10); g.textAlign = 'right'; g.fillText('₹ ' + grand.toLocaleString('en-IN', { maximumFractionDigits: 2 }), 1170, y + 10); g.textAlign = 'left';

      const upi = el('blUpi').value.trim();
      if (upi) {
        const upiUrl = `upi://pay?pa=${encodeURIComponent(upi)}&pn=${encodeURIComponent(el('blShop').value.trim() || 'Shop')}&am=${grand.toFixed(2)}&cu=INR`;
        const qrc = IDOC.makeQrCanvas(upiUrl, 220);
        g.drawImage(qrc, 70, y - 80, 210, 210);
        g.fillStyle = '#0F172A'; g.font = `700 18px ${font}`;
        g.fillText('Scan UPI to Pay ₹' + grand.toFixed(0), 70, y + 150);
      }
      g.fillStyle = '#64748B'; g.font = `600 18px ${font}`;
      g.fillText('Thank you for your business! • Generated with IntraDoc', 60, 1680);
    }

    renderBillRows();
    renderBillCanvas();
    el('blPrevBtn').onclick = renderBillCanvas;
    el('blDlPdf').onclick = async () => { renderBillCanvas(); const b = await canvasToA4PdfBlob(el('blCanvas')); if (b) IDOC.downloadBlob(b, 'Invoice_' + IDOC.todayStr() + '.pdf'); };
    el('blShare').onclick = async () => { renderBillCanvas(); const b = await canvasToA4PdfBlob(el('blCanvas')); if (b) IDOC.shareOrDownload(b, 'Invoice_' + IDOC.todayStr() + '.pdf', 'application/pdf'); };

    // QR Standee
    function renderQrStandee() {
      const c = el('qrStandeeCanvas'); c.width = 900; c.height = 1200;
      const g = c.getContext('2d');
      const type = el('qrType').value;
      const title = el('qrTitle').value.trim() || 'SCAN QR';
      const sub = el('qrSub').value.trim() || 'IntraDoc';
      const val = el('qrMainVal').value.trim();
      let payload = 'https://figentraofficial.github.io/';
      if (type === 'upi' && val) payload = `upi://pay?pa=${encodeURIComponent(val)}&pn=${encodeURIComponent(sub)}&cu=INR`;
      else if (type === 'wifi') payload = `WIFI:T:WPA;S:${sub};P:${val};;`;
      else if (type === 'wa' && val) payload = /^https?:\/\//i.test(val) ? val : `https://wa.me/${val.replace(/\D/g, '')}`;

      const gr = g.createLinearGradient(0, 0, 900, 1200);
      gr.addColorStop(0, type === 'upi' ? '#1E3A8A' : type === 'wifi' ? '#0F766E' : '#166534');
      gr.addColorStop(1, '#0F172A');
      g.fillStyle = gr; g.fillRect(0, 0, 900, 1200);
      g.fillStyle = '#FFFFFF';
      g.beginPath(); g.roundRect(70, 210, 760, 820, 36); g.fill();
      g.fillStyle = '#FFFFFF'; g.font = '800 50px sans-serif'; g.textAlign = 'center';
      g.fillText(title.slice(0, 24), 450, 120);
      g.fillStyle = '#FACC15'; g.font = '700 32px sans-serif';
      g.fillText(sub.slice(0, 30), 450, 175);
      const qrc = IDOC.makeQrCanvas(payload, 560);
      g.drawImage(qrc, 170, 265, 560, 560);
      g.fillStyle = '#0F172A'; g.font = '800 30px sans-serif';
      g.fillText(val ? val.slice(0, 32) : 'Enter details above', 450, 895);
      g.fillStyle = '#64748B'; g.font = '600 22px sans-serif';
      g.fillText(type === 'upi' ? 'GPay • PhonePe • Paytm • BHIM Accepted' : type === 'wifi' ? 'Point phone camera to connect Wi-Fi' : 'Scan with phone camera', 450, 965);
    }
    ['qrType', 'qrTitle', 'qrSub', 'qrMainVal'].forEach(id => el(id).oninput = renderQrStandee);
    el('qrDlPng').onclick = () => { renderQrStandee(); el('qrStandeeCanvas').toBlob(b => b && IDOC.downloadBlob(b, 'QR_Standee.png'), 'image/png'); };
    el('qrDlPdf').onclick = async () => { renderQrStandee(); const b = await canvasToA4PdfBlob(el('qrStandeeCanvas')); if (b) IDOC.downloadBlob(b, 'QR_Standee.pdf'); };

    // 10-on-1 Visiting Card Sheet
    function renderVisitingSheet() {
      const c = el('vcCanvas'); c.width = 1240; c.height = 1754;
      const g = c.getContext('2d');
      g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, 1240, 1754);
      const st = el('vcStyle').value;
      const bg = st === 'dark' ? '#0F172A' : st === 'blue' ? '#1E3A8A' : '#F8FAFC';
      const fg = st === 'white' ? '#0F172A' : '#FFFFFF';
      const acc = st === 'dark' ? '#FACC15' : st === 'blue' ? '#38BDF8' : '#2563EB';
      const cw = 540, ch = 310, gapX = 40, gapY = 28, sx = 60, sy = 44;
      for (let r = 0; r < 5; r++) {
        for (let col = 0; col < 2; col++) {
          const x = sx + col * (cw + gapX), y = sy + r * (ch + gapY);
          g.fillStyle = bg; g.fillRect(x, y, cw, ch);
          g.fillStyle = acc; g.fillRect(x, y, 14, ch);
          g.fillStyle = acc; g.font = '800 22px sans-serif'; g.fillText((el('vcBiz').value || 'BUSINESS').slice(0, 26), x + 36, y + 54);
          g.fillStyle = fg; g.font = '800 32px sans-serif'; g.fillText((el('vcName').value || 'Your Name').slice(0, 22), x + 36, y + 128);
          g.fillStyle = st === 'white' ? '#475569' : '#CBD5E1'; g.font = '600 20px sans-serif'; g.fillText((el('vcRole').value || '').slice(0, 28), x + 36, y + 162);
          g.fillStyle = fg; g.font = '700 21px sans-serif'; g.fillText('📞 ' + (el('vcPhone').value || ''), x + 36, y + 225);
          g.font = '500 18px sans-serif'; g.fillText((el('vcAddr').value || '').slice(0, 38), x + 36, y + 265);
          g.strokeStyle = '#94A3B8'; g.lineWidth = 1.5; g.strokeRect(x, y, cw, ch);
        }
      }
    }
    ['vcName', 'vcRole', 'vcBiz', 'vcPhone', 'vcAddr', 'vcStyle'].forEach(id => el(id).oninput = renderVisitingSheet);
    el('vcDlPdf').onclick = async () => { renderVisitingSheet(); const b = await canvasToA4PdfBlob(el('vcCanvas')); if (b) IDOC.downloadBlob(b, 'Visiting_Cards_10x_A4.pdf'); };
    el('vcDlJpg').onclick = () => { renderVisitingSheet(); el('vcCanvas').toBlob(b => b && IDOC.downloadBlob(b, 'Visiting_Cards_10x_A4.jpg'), 'image/jpeg', 0.94); };
  }

  /* ==================== 3. READY HI/EN LETTERS & ASSIGNMENT COVER PAGE ==================== */
  const LETTER_TPLS = [
    { id: 'leave_hi', name: 'छुट्टी का आवेदन (हिंदी)', text: 'सेवा में,\nश्रीमान प्रधानाचार्य / प्रबंधक महोदय,\n[स्कूल / ऑफिस का नाम]\n\nविषय: दो दिन के अवकाश हेतु प्रार्थना पत्र।\n\nमहोदय,\nसविनय निवेदन है कि मुझे आवश्यक कार्य / अस्वस्थता के कारण दिनांक [तारीख] से [तारीख] तक उपस्थित होने में असमर्थता है। अतः आपसे विनम्र निवेदन है कि मुझे 2 दिन का अवकाश प्रदान करने की कृपा करें।\n\nधन्यवाद।\n\nआपका आज्ञाकारी / भवदीय,\nनाम: [आपका नाम]\nकक्षा / पद: [विवरण]\nदिनांक: ' + IDOC.todayStr() },
    { id: 'leave_en', name: 'Leave Application (EN)', text: 'To,\nThe Principal / Manager,\n[Institution / Company Name]\n\nSubject: Application for 2 days leave.\n\nRespected Sir/Madam,\nI respectfully request you to grant me leave from [Start Date] to [End Date] due to urgent personal work / health reasons. I will complete all pending tasks upon my return.\n\nThanking you.\n\nYours faithfully,\nName: [Your Name]\nID / Class: [Details]\nDate: ' + IDOC.todayStr() },
    { id: 'bank_hi', name: 'बैंक KYC / मोबाइल अपडेट (हिंदी)', text: 'सेवा में,\nश्रीमान शाखा प्रबंधक महोदय,\n[बैंक का नाम व शाखा]\n\nविषय: बैंक खाते में मोबाइल नंबर अपडेट / KYC हेतु आवेदन।\n\nमहोदय,\nमेरा बचत खाता संख्या [खाता नंबर] आपकी शाखा में है। कृपया मेरे खाते में नया मोबाइल नंबर [नया नंबर] लिंक करने एवं KYC अपडेट करने की कृपा करें। आवश्यक दस्तावेज़ संलग्न हैं।\n\nभवदीय,\nनाम: [आपका नाम]\nमोबाइल: [नंबर]\nदिनांक: ' + IDOC.todayStr() },
    { id: 'bank_en', name: 'Bank KYC / Mobile Update (EN)', text: 'To,\nThe Branch Manager,\n[Bank Name & Branch]\n\nSubject: Request for Mobile Number Update / KYC.\n\nSir/Madam,\nI hold a savings account (A/C No: [Account Number]) at your branch. Kindly update my registered mobile number to [New Number] and complete my KYC. Self-attested ID proof is attached.\n\nThanking you,\nName: [Your Name]\nDate: ' + IDOC.todayStr() },
    { id: 'noc_en', name: 'NOC / Bonafide Request', text: 'To,\nThe Head of Department / HR Manager,\n[Organization / College Name]\n\nSubject: Request for No Objection Certificate (NOC) / Bonafide.\n\nRespected Sir/Madam,\nI am [Your Name] (Roll/Emp ID: [ID]). I require an official NOC / Bonafide certificate for [Purpose: Scholarship / Passport / Internship]. Kindly issue the same at the earliest.\n\nSincerely,\n[Your Name]\nDate: ' + IDOC.todayStr() },
    { id: 'rent_en', name: 'Simple Rent Agreement Draft', text: 'RENT AGREEMENT DRAFT\n\nThis Rent Agreement is made on ' + IDOC.todayStr() + ' between:\nLandlord: [Owner Name], residing at [Owner Address]\nAND\nTenant: [Tenant Name], residing at [Tenant Permanent Address].\n\n1. Property Address: [Rented Address]\n2. Monthly Rent: Rs. [Amount] payable before 5th of every month.\n3. Security Deposit: Rs. [Deposit Amount] (Refundable).\n4. Duration: 11 Months starting from [Start Date].\n\nLandlord Signature: ____________    Tenant Signature: ____________' }
  ];

  let lcBuilt = false;
  function buildLetterCover() {
    const body = HUB.ensureToolView(
      'letter_cover',
      'Letters, Applications & Cover Page',
      'Ready Hindi/English Applications + College Assignment Front Page PDF',
      'एप्लिकेशन, लेटर और असाइनमेंट कवर पेज',
      'हिंदी/अंग्रेज़ी तैयार एप्लिकेशन और कॉलेज असाइनमेंट कवर पेज PDF'
    );
    if (lcBuilt) return;
    lcBuilt = true;

    body.innerHTML = `
      <div class="card-box">
        <div class="sub-tabs" id="lcTabs">
          <button type="button" class="sub-tab active" data-lct="letter">✉️ Ready Letters (HI/EN)</button>
          <button type="button" class="sub-tab" data-lct="cover">🎓 Assignment Cover</button>
        </div>

        <div id="lcPane_letter">
          <div class="scroll-row" id="lcChips" style="margin-bottom:8px;"></div>
          <textarea id="lcTxt" class="textarea" style="min-height:200px;margin-bottom:8px;"></textarea>
          <div class="row">
            <button type="button" class="btn primary" id="lcDlPdf">📄 Download A4 PDF</button>
            <button type="button" class="btn teal" id="lcCopy">📋 Copy Text</button>
          </div>
        </div>

        <div id="lcPane_cover" style="display:none;">
          <div class="field"><input id="cvCollege" class="input" placeholder="College / School Name" value="XYZ UNIVERSITY / COLLEGE" /></div>
          <div class="field"><input id="cvDept" class="input" placeholder="Department / Course (e.g. B.A. Honours)" value="DEPARTMENT OF ARTS" /></div>
          <div class="field"><input id="cvSubj" class="input" placeholder="Subject / Paper Name" value="Skill Enhancement Course (SEC)" /></div>
          <div class="field"><input id="cvTopic" class="input" placeholder="Assignment / Project Topic" value="Digital Documentation & Utility Systems" /></div>
          <div class="row" style="margin-bottom:7px;">
            <input id="cvBy" class="input" placeholder="Submitted By (Name &amp; Roll No.)" value="Student Name (Roll: 01)" />
            <input id="cvTo" class="input" placeholder="Submitted To (Teacher Name)" value="Prof. / Dr. Name" />
          </div>
          <div class="row" style="margin-bottom:8px;">
            <input id="cvSess" class="input" placeholder="Session / Year" value="Session: 2026-27" />
            <select id="cvBorder" class="select" style="max-width:135px;">
              <option value="double">Classic Double</option>
              <option value="royal">Royal Navy</option>
              <option value="modern">Modern Teal</option>
            </select>
          </div>
          <div class="preview-box" style="background:#FFF;"><canvas id="cvCanvas"></canvas></div>
          <div class="row">
            <button type="button" class="btn primary" id="cvDlPdf">📄 Download Cover PDF</button>
            <button type="button" class="btn teal" id="cvShare">📤 Share</button>
          </div>
        </div>
      </div>
    `;

    el('lcTabs').querySelectorAll('[data-lct]').forEach(b => b.onclick = () => {
      const k = b.dataset.lct;
      el('lcTabs').querySelectorAll('[data-lct]').forEach(x => x.classList.toggle('active', x === b));
      el('lcPane_letter').style.display = k === 'letter' ? 'block' : 'none';
      el('lcPane_cover').style.display = k === 'cover' ? 'block' : 'none';
      if (k === 'cover') renderCover();
    });

    const chips = el('lcChips');
    chips.innerHTML = LETTER_TPLS.map((t, i) => `<button type="button" class="btn sm ${i === 0 ? 'active' : ''}" data-lti="${i}">${t.name}</button>`).join('');
    el('lcTxt').value = LETTER_TPLS[0].text;
    chips.querySelectorAll('[data-lti]').forEach(b => b.onclick = () => {
      chips.querySelectorAll('[data-lti]').forEach(x => x.classList.toggle('active', x === b));
      el('lcTxt').value = LETTER_TPLS[Number(b.dataset.lti)].text;
    });

    el('lcCopy').onclick = () => { navigator.clipboard?.writeText(el('lcTxt').value).catch(() => {}); IDOC.showToast('Letter copied!'); };
    el('lcDlPdf').onclick = async () => {
      const c = document.createElement('canvas'); c.width = 1240; c.height = 1754;
      const g = c.getContext('2d');
      g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, 1240, 1754);
      g.fillStyle = '#111827'; g.font = '500 28px "Noto Sans Devanagari",-apple-system,sans-serif';
      wrapCanvasText(g, el('lcTxt').value, 95, 130, 1050, 46);
      const b = await canvasToA4PdfBlob(c);
      if (b) IDOC.downloadBlob(b, 'Application_Letter_' + IDOC.todayStr() + '.pdf');
    };

    function renderCover() {
      const c = el('cvCanvas'); c.width = 1240; c.height = 1754;
      const g = c.getContext('2d');
      const st = el('cvBorder').value;
      const pri = st === 'modern' ? '#0F766E' : '#1E3A8A';
      const acc = st === 'modern' ? '#14B8A6' : '#D97706';
      const font = '"Noto Sans Devanagari",Georgia,serif';
      g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, 1240, 1754);
      g.strokeStyle = pri; g.lineWidth = 10; g.strokeRect(48, 48, 1144, 1658);
      g.strokeStyle = acc; g.lineWidth = 4; g.strokeRect(68, 68, 1104, 1618);

      g.textAlign = 'center';
      g.fillStyle = pri; g.font = `800 46px ${font}`;
      g.fillText((el('cvCollege').value || 'COLLEGE NAME').toUpperCase(), 620, 210);
      g.fillStyle = '#475569'; g.font = `700 28px ${font}`;
      g.fillText(el('cvDept').value || '', 620, 275);
      g.fillStyle = acc; g.fillRect(260, 315, 720, 5);

      g.fillStyle = '#0F172A'; g.font = `800 38px ${font}`;
      g.fillText('ASSIGNMENT / PROJECT REPORT', 620, 470);
      g.fillStyle = pri; g.font = `700 30px ${font}`;
      g.fillText('Subject: ' + (el('cvSubj').value || ''), 620, 560);

      g.fillStyle = '#F8FAFC'; g.fillRect(140, 640, 960, 210);
      g.strokeStyle = pri; g.lineWidth = 3; g.strokeRect(140, 640, 960, 210);
      g.fillStyle = '#64748B'; g.font = `700 22px ${font}`; g.fillText('TOPIC', 620, 690);
      g.fillStyle = '#0F172A'; g.font = `800 34px ${font}`;
      g.fillText((el('cvTopic').value || '').slice(0, 44), 620, 765);

      g.fillStyle = '#334155'; g.font = `700 28px ${font}`;
      g.fillText(el('cvSess').value || '', 620, 980);

      g.textAlign = 'left';
      g.fillStyle = pri; g.font = `800 26px ${font}`;
      g.fillText('Submitted To:', 130, 1280);
      g.fillStyle = '#0F172A'; g.font = `600 26px ${font}`;
      g.fillText(el('cvTo').value || '', 130, 1330);

      g.textAlign = 'right';
      g.fillStyle = pri; g.font = `800 26px ${font}`;
      g.fillText('Submitted By:', 1110, 1280);
      g.fillStyle = '#0F172A'; g.font = `600 26px ${font}`;
      g.fillText(el('cvBy').value || '', 1110, 1330);
      g.textAlign = 'left';
    }
    ['cvCollege', 'cvDept', 'cvSubj', 'cvTopic', 'cvBy', 'cvTo', 'cvSess', 'cvBorder'].forEach(id => el(id).oninput = renderCover);
    el('cvDlPdf').onclick = async () => { renderCover(); const b = await canvasToA4PdfBlob(el('cvCanvas')); if (b) IDOC.downloadBlob(b, 'Assignment_Cover.pdf'); };
    el('cvShare').onclick = async () => { renderCover(); const b = await canvasToA4PdfBlob(el('cvCanvas')); if (b) IDOC.shareOrDownload(b, 'Assignment_Cover.pdf', 'application/pdf'); };
  }

  /* ==================== 4. IMAGE-TO-TEXT OCR, PDF UNLOCK & BULK ZIP/UNZIP ==================== */
  let ocrBuilt = false;
  function buildOcrLockZip() {
    const body = HUB.ensureToolView(
      'ocr_pdf_lock',
      'Image to Text (OCR), PDF Unlock & ZIP',
      'Extract Hindi/English text from photos, Unlock password PDF & ZIP/Unzip files',
      'फोटो से टेक्स्ट (OCR), PDF अनलॉक और ZIP/Unzip',
      'नोट्स की फोटो से टेक्स्ट निकालें, पासवर्ड PDF अनलॉक करें और ZIP बनाएं/खोलें'
    );
    if (ocrBuilt) return;
    ocrBuilt = true;

    body.innerHTML = `
      <div class="card-box">
        <div class="sub-tabs" id="olTabs">
          <button type="button" class="sub-tab active" data-olt="ocr">📷 Photo → Text (OCR)</button>
          <button type="button" class="sub-tab" data-olt="unlock">🔓 Unlock PDF</button>
          <button type="button" class="sub-tab" data-olt="zip">📦 ZIP / Unzip</button>
        </div>

        <!-- Tab 1: OCR -->
        <div id="olPane_ocr">
          <div class="row" style="margin-bottom:8px;">
            <select id="ocrLang" class="select">
              <option value="eng">English (Fast)</option>
              <option value="hin">Hindi / हिंदी</option>
              <option value="eng+hin">English + Hindi</option>
            </select>
            <label class="btn primary" for="ocrIn">📷 Select Image</label>
          </div>
          <input type="file" id="ocrIn" class="hidden-input" accept="image/*" />
          <div class="progress-wrap" id="ocrProg"><div class="label"><span id="ocrProgTxt">Scanning...</span><span id="ocrProgPct">0%</span></div><div class="progress-bar"><div class="progress-fill" id="ocrFill"></div></div></div>
          <textarea id="ocrOut" class="textarea" style="min-height:150px;margin-bottom:8px;" placeholder="Extracted text will appear here..."></textarea>
          <div class="row">
            <button type="button" class="btn primary" id="ocrCopy">📋 Copy Text</button>
            <button type="button" class="btn teal" id="ocrToPdf">📝 Send to Text → PDF</button>
          </div>
        </div>

        <!-- Tab 2: PDF Unlock (Password Remover) -->
        <div id="olPane_unlock" style="display:none;">
          <div class="warn-note">Enter the known password of your bank statement, e-PAN or protected PDF to generate an unlocked print-ready copy locally on your device.</div>
          <label class="dropzone" for="ulPdfIn" style="margin-bottom:8px;">
            <span class="dz-ic">🔓</span>
            <span class="dz-main" id="ulLbl">Tap to Select Locked PDF</span>
            <span class="dz-sub">100% on-device — password never leaves your phone</span>
          </label>
          <input type="file" id="ulPdfIn" class="hidden-input" accept="application/pdf" />
          <div class="field"><input id="ulPass" type="password" class="input" placeholder="Enter PDF Password..." /></div>
          <div class="progress-wrap" id="ulProg"><div class="label"><span id="ulProgTxt">Unlocking...</span><span id="ulProgPct">0%</span></div><div class="progress-bar"><div class="progress-fill" id="ulFill"></div></div></div>
          <button type="button" class="btn primary full" id="ulRunBtn">🔓 Unlock &amp; Save Clean PDF</button>
        </div>

        <!-- Tab 3: Bulk ZIP & Unzip -->
        <div id="olPane_zip" style="display:none;">
          <div class="row" style="margin-bottom:9px;">
            <label class="btn primary full" for="zpMakeIn">📦 Select Files → Create ZIP</label>
            <label class="btn teal full" for="zpOpenIn">📂 Open / Unzip .ZIP</label>
          </div>
          <input type="file" id="zpMakeIn" class="hidden-input" multiple />
          <input type="file" id="zpOpenIn" class="hidden-input" accept=".zip,application/zip" />
          <div class="file-list" id="zpList"></div>
        </div>
      </div>
    `;

    el('olTabs').querySelectorAll('[data-olt]').forEach(b => b.onclick = () => {
      const k = b.dataset.olt;
      el('olTabs').querySelectorAll('[data-olt]').forEach(x => x.classList.toggle('active', x === b));
      ['ocr', 'unlock', 'zip'].forEach(p => el('olPane_' + p).style.display = k === p ? 'block' : 'none');
    });

    // Lazy-load Tesseract.js only when user runs OCR
    function ensureTesseract() {
      if (window.Tesseract) return Promise.resolve(window.Tesseract);
      return new Promise((res, rej) => {
        const s = document.createElement('script');
        s.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';
        s.onload = () => res(window.Tesseract);
        s.onerror = () => rej(new Error('Need internet once to load OCR language data'));
        document.body.appendChild(s);
      });
    }

    el('ocrIn').onchange = async e => {
      const f = e.target.files?.[0];
      if (!f) return;
      el('ocrProg').classList.add('show');
      el('ocrProgTxt').textContent = 'Loading OCR engine...';
      el('ocrFill').style.width = '15%';
      try {
        const T = await ensureTesseract();
        const lang = el('ocrLang').value;
        const { data } = await T.recognize(f, lang, {
          logger: m => {
            if (m.status) el('ocrProgTxt').textContent = m.status;
            if (typeof m.progress === 'number') {
              const p = Math.round(m.progress * 100);
              el('ocrProgPct').textContent = p + '%';
              el('ocrFill').style.width = p + '%';
            }
          }
        });
        el('ocrOut').value = (data.text || '').trim();
        IDOC.showToast('Text extracted!');
      } catch (err) {
        IDOC.showToast(err?.message || 'OCR failed (check internet for 1st-time language pack)');
      }
      el('ocrProg').classList.remove('show');
      e.target.value = '';
    };
    el('ocrCopy').onclick = () => { navigator.clipboard?.writeText(el('ocrOut').value).catch(() => {}); IDOC.showToast('Copied!'); };
    el('ocrToPdf').onclick = () => {
      const t = el('ocrOut').value.trim();
      if (!t) { IDOC.showToast('No text to send'); return; }
      const ta = el('idT2p_text');
      if (ta) ta.value = t;
      el('idT2p_modal')?.classList.add('open');
    };

    // PDF Unlock
    let ulFile = null;
    el('ulPdfIn').onchange = e => {
      const f = e.target.files?.[0];
      if (!f) return;
      ulFile = f;
      el('ulLbl').textContent = `${f.name} (${IDOC.fmtBytes(f.size)})`;
      e.target.value = '';
    };
    el('ulRunBtn').onclick = async () => {
      if (!ulFile || !IDOC.ensurePdfJs() || typeof PDFLib === 'undefined') { IDOC.showToast('Select locked PDF first'); return; }
      const pass = el('ulPass').value;
      el('ulProg').classList.add('show');
      try {
        const pdf = await pdfjsLib.getDocument({ data: await ulFile.arrayBuffer(), password: pass }).promise;
        const out = await PDFLib.PDFDocument.create();
        for (let p = 1; p <= pdf.numPages; p++) {
          const pct = Math.round((p / pdf.numPages) * 100);
          el('ulProgTxt').textContent = `Unlocking Page ${p}/${pdf.numPages}`;
          el('ulProgPct').textContent = pct + '%'; el('ulFill').style.width = pct + '%';
          await IDOC.yieldUI();
          const pg = await pdf.getPage(p), vp = pg.getViewport({ scale: 1.8 });
          const c = document.createElement('canvas'); c.width = Math.round(vp.width); c.height = Math.round(vp.height);
          const g = c.getContext('2d'); g.fillStyle = '#FFF'; g.fillRect(0, 0, c.width, c.height);
          await pg.render({ canvasContext: g, viewport: vp }).promise;
          const emb = await out.embedJpg(await new Promise(res => c.toBlob(b => b.arrayBuffer().then(res), 'image/jpeg', 0.92)));
          const orig = pg.getViewport({ scale: 1 });
          out.addPage([orig.width, orig.height]).drawImage(emb, { x: 0, y: 0, width: orig.width, height: orig.height });
        }
        IDOC.scrubPdfMeta(out);
        IDOC.downloadBlob(new Blob([await out.save()], { type: 'application/pdf' }), IDOC.baseNameNoExt(ulFile.name) + '_unlocked.pdf');
      } catch (err) {
        IDOC.showToast('Wrong password or unreadable PDF');
      }
      el('ulProg').classList.remove('show');
    };

    // Bulk ZIP / Unzip
    el('zpMakeIn').onchange = async e => {
      const files = Array.from(e.target.files || []);
      if (!files.length || typeof JSZip === 'undefined') return;
      const zip = new JSZip();
      files.forEach(f => zip.file(f.name, f));
      const blob = await zip.generateAsync({ type: 'blob' });
      IDOC.downloadBlob(blob, 'IntraDoc_Bundle_' + IDOC.todayStr() + '.zip');
      el('zpList').innerHTML = `<div class="stat-banner"><span>Packed ${files.length} files (${IDOC.fmtBytes(blob.size)})</span></div>`;
      e.target.value = '';
    };
    el('zpOpenIn').onchange = async e => {
      const f = e.target.files?.[0];
      if (!f || typeof JSZip === 'undefined') return;
      try {
        const zip = await JSZip.loadAsync(f);
        const entries = Object.values(zip.files).filter(x => !x.dir);
        el('zpList').innerHTML = entries.map((en, i) => `
          <div class="file-item">
            <div class="fi-info"><div class="fi-name">📄 ${en.name}</div></div>
            <button type="button" class="btn sm primary" data-zex="${i}">⬇️ Extract</button>
          </div>
        `).join('') || '<div style="font-size:12px;color:#94A3B8;">Empty ZIP archive.</div>';
        el('zpList').querySelectorAll('[data-zex]').forEach(b => b.onclick = async () => {
          const en = entries[Number(b.dataset.zex)];
          const blob = await en.async('blob');
          IDOC.downloadBlob(blob, en.name.split('/').pop() || 'file');
        });
      } catch (_) { IDOC.showToast('Invalid ZIP file'); }
      e.target.value = '';
    };
  }

  /* ==================== 5. OFFLINE PIN-LOCKED DOCUMENT VAULT (INDEXEDDB) ==================== */
  let vaultBuilt = false;
  let vaultDbP = null;
  function getVaultDB() {
    if (!vaultDbP) {
      vaultDbP = new Promise((res, rej) => {
        const q = indexedDB.open('IntraDocVaultDB', 1);
        q.onupgradeneeded = () => { if (!q.result.objectStoreNames.contains('docs')) q.result.createObjectStore('docs', { keyPath: 'id' }); };
        q.onsuccess = () => res(q.result);
        q.onerror = () => rej(q.error);
      });
    }
    return vaultDbP;
  }
  const vAll = async () => { const db = await getVaultDB(); return new Promise((r, j) => { const q = db.transaction('docs', 'readonly').objectStore('docs').getAll(); q.onsuccess = () => r(q.result || []); q.onerror = () => j(q.error); }); };
  const vPut = async o => { const db = await getVaultDB(); return new Promise((r, j) => { const t = db.transaction('docs', 'readwrite'); t.objectStore('docs').put(o); t.oncomplete = r; t.onerror = () => j(t.error); }); };
  const vDel = async id => { const db = await getVaultDB(); return new Promise((r, j) => { const t = db.transaction('docs', 'readwrite'); t.objectStore('docs').delete(id); t.oncomplete = r; t.onerror = () => j(t.error); }); };

  function buildDocVault() {
    const body = HUB.ensureToolView(
      'doc_vault',
      'Offline PIN Doc Vault',
      '4-Digit PIN protected local storage for IDs, Marksheets, Tickets & PDFs',
      'PIN लॉक डॉक्यूमेंट वॉल्ट (ऑफ़लाइन)',
      'जरूरी PDF, मार्कशीट और ID कार्ड 4-अंक PIN में फोन के अंदर सुरक्षित रखें'
    );
    if (vaultBuilt) return;
    vaultBuilt = true;

    body.innerHTML = `
      <div class="card-box" id="vlLockScreen" style="text-align:center;">
        <div style="font-size:34px;margin-bottom:6px;">🔐</div>
        <div id="vlPinHeading" style="font-size:14px;font-weight:800;margin-bottom:6px;">Enter 4-Digit Vault PIN</div>
        <p style="font-size:11px;color:#94A3B8;margin-bottom:10px;">Files stay 100% offline inside this phone's private browser storage.</p>
        <input id="vlPinIn" type="password" inputmode="numeric" maxlength="6" class="input" style="max-width:200px;margin:0 auto 9px;text-align:center;font-size:20px;letter-spacing:6px;" placeholder="••••" />
        <div><button type="button" class="btn primary" id="vlUnlockBtn" style="min-width:160px;">🔓 Unlock Vault</button></div>
      </div>

      <div id="vlOpenScreen" style="display:none;">
        <div class="card-box">
          <div class="row" style="margin-bottom:8px;">
            <input id="vlDocTitle" class="input" placeholder="Document Label (e.g. Marksheet, RC, DL)" />
            <label class="btn primary" for="vlFileIn" style="max-width:130px;">➕ Add File</label>
          </div>
          <input type="file" id="vlFileIn" class="hidden-input" accept="application/pdf,image/*" />
          <div class="file-list" id="vlList"></div>
          <div class="row" style="margin-top:10px;">
            <button type="button" class="btn sm" id="vlChangePinBtn">🔑 Change PIN</button>
            <button type="button" class="btn sm danger" id="vlLockNowBtn">🔒 Lock Vault</button>
          </div>
        </div>
      </div>
    `;

    function refreshPinScreen() {
      const saved = localStorage.getItem('intradoc_vault_pin');
      el('vlPinHeading').textContent = saved ? 'Enter Vault PIN to Unlock' : 'Create a New 4-Digit PIN';
      el('vlUnlockBtn').textContent = saved ? '🔓 Unlock Vault' : '✅ Set PIN & Open';
      el('vlPinIn').value = '';
    }

    async function renderVaultDocs() {
      const docs = (await vAll()).sort((a, b) => b.ts - a.ts);
      el('vlList').innerHTML = docs.length ? docs.map(d => `
        <div class="file-item">
          <div class="fi-thumb" style="display:grid;place-items:center;font-size:18px;background:#0F172A;">${d.mime?.includes('pdf') ? '📄' : '🖼️'}</div>
          <div class="fi-info"><div class="fi-name">${d.title}</div><div class="fi-meta">${d.name} • ${IDOC.fmtBytes(d.size || 0)}</div></div>
          <button type="button" class="btn sm primary" data-vdl="${d.id}">⬇️</button>
          <button type="button" class="btn sm teal" data-vsh="${d.id}">📤</button>
          <button type="button" class="btn sm danger" data-vrm="${d.id}">✕</button>
        </div>
      `).join('') : '<div style="text-align:center;font-size:12px;color:#94A3B8;padding:16px 0;">Vault is empty. Tap "+ Add File" to save PDFs or IDs offline.</div>';

      el('vlList').querySelectorAll('[data-vdl]').forEach(b => b.onclick = () => {
        const d = docs.find(x => x.id === b.dataset.vdl);
        if (d?.blob) IDOC.downloadBlob(d.blob, d.name);
      });
      el('vlList').querySelectorAll('[data-vsh]').forEach(b => b.onclick = () => {
        const d = docs.find(x => x.id === b.dataset.vsh);
        if (d?.blob) IDOC.shareOrDownload(d.blob, d.name, d.mime);
      });
      el('vlList').querySelectorAll('[data-vrm]').forEach(b => b.onclick = async () => {
        if (!confirm('Remove from vault?')) return;
        await vDel(b.dataset.vrm); renderVaultDocs();
      });
    }

    el('vlUnlockBtn').onclick = () => {
      const pin = el('vlPinIn').value.trim();
      if (pin.length < 4) { IDOC.showToast('Enter at least 4 digits'); return; }
      const saved = localStorage.getItem('intradoc_vault_pin');
      if (!saved) {
        localStorage.setItem('intradoc_vault_pin', pin);
        IDOC.showToast('Vault PIN Created!');
      } else if (saved !== pin) {
        IDOC.showToast('Wrong PIN');
        return;
      }
      el('vlLockScreen').style.display = 'none';
      el('vlOpenScreen').style.display = 'block';
      renderVaultDocs();
    };

    el('vlLockNowBtn').onclick = () => {
      el('vlOpenScreen').style.display = 'none';
      el('vlLockScreen').style.display = 'block';
      refreshPinScreen();
    };

    el('vlChangePinBtn').onclick = () => {
      const np = prompt('Enter New 4-Digit PIN:');
      if (np && np.trim().length >= 4) {
        localStorage.setItem('intradoc_vault_pin', np.trim());
        IDOC.showToast('PIN Updated!');
      }
    };

    el('vlFileIn').onchange = async e => {
      const f = e.target.files?.[0];
      if (!f) return;
      const title = el('vlDocTitle').value.trim() || IDOC.baseNameNoExt(f.name);
      await vPut({ id: 'V_' + Date.now(), title, name: f.name, size: f.size, mime: f.type, blob: f, ts: Date.now() });
      el('vlDocTitle').value = '';
      renderVaultDocs();
      IDOC.showToast('Saved privately in Vault');
      e.target.value = '';
    };

    refreshPinScreen();
  }

  HUB.registerPack('cyber-office-pack', {
    open(toolId) {
      const builders = {
        resume_biodata: buildResumeBioData,
        invoice_qr: buildInvoiceQr,
        letter_cover: buildLetterCover,
        ocr_pdf_lock: buildOcrLockZip,
        doc_vault: buildDocVault
      };
      if (builders[toolId]) {
        builders[toolId]();
        document.getElementById('view_' + toolId)?.classList.add('active');
      }
    }
  });
})();
