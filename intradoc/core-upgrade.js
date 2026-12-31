/* IntraDoc Core Upgrade v1.0 — packs/core-upgrade.js
 * 100% Zero-Break Modular Shell for IntraDoc + Dedicated Calculator Pro Section:
 * 1. Moves Text -> PDF from floating button to Top Primary Grid Card
 * 2. Dedicated Main Switcher: [📄 Doc & Image Tools] | [🧮 Calculator Pro]
 * 3. Full Live Bilingual Engine (English + हिंदी) across ALL 21 existing tools + all new pack tools
 * 4. Collapsible 3-Step Short Guide Strip (EN | HI toggle) inside EVERY single tool view
 * 5. Profession Quick-Filter (All / Cyber Cafe / Office / Job / Study / Business / Daily)
 * 6. Lazy Pack Loader (window.IDOC_HUB) for Batches 2, 3, 4, 5 (Resize/BG, Cyber/Job/Bio-Data/Office, Calc Core + 32 Categories)
 * 7. Built-in Fast Quick Calculator preview inside Calculator Pro until Batch 3-5 packs are uploaded
 */
(() => {
  'use strict';
  const IDOC = window.IDOC;
  if (!IDOC) return;

  /* ==================== 1. STYLES ==================== */
  const css = document.createElement('style');
  css.id = 'idocCoreV1Css';
  css.textContent = `
    /* Topbar quick EN | HI toggle pill */
    .idoc-lang-pill {
      display: inline-flex; align-items: center; background: #0B1120;
      border: 1px solid #334155; border-radius: 9px; padding: 2px; gap: 2px;
    }
    .idoc-lang-btn {
      height: 26px; padding: 0 8px; border: none; border-radius: 7px;
      background: transparent; color: #94A3B8; font-size: 11px; font-weight: 800; cursor: pointer;
    }
    .idoc-lang-btn.active { background: #3B82F6; color: #FFF; }
    #langSelect { display: none !important; }

    /* Dedicated Section Switcher: Docs & Image Tools vs Calculator Pro */
    .idoc-mode-bar {
      position: sticky; top: 54px; z-index: 26;
      background: rgba(11, 17, 32, 0.96); backdrop-filter: blur(8px);
      border-bottom: 1px solid #1E293B; padding: 8px 12px;
    }
    .idoc-mode-inner {
      max-width: 720px; margin: 0 auto; display: grid; grid-template-columns: 1fr 1fr; gap: 8px;
      background: #111827; border: 1px solid #2D3B52; border-radius: 12px; padding: 4px;
    }
    .idoc-mode-tab {
      height: 36px; border: none; border-radius: 9px; background: transparent;
      color: #94A3B8; font-size: 12.5px; font-weight: 800; cursor: pointer;
      display: flex; align-items: center; justify-content: center; gap: 6px;
    }
    .idoc-mode-tab.active {
      background: linear-gradient(135deg, #2563EB, #0D9488); color: #FFF;
      box-shadow: 0 4px 12px rgba(37, 99, 235, 0.35);
    }

    /* Profession Quick-Filter Strip */
    .idoc-prof-bar {
      display: flex; gap: 6px; overflow-x: auto; padding-bottom: 7px;
      scrollbar-width: none; margin-bottom: 2px;
    }
    .idoc-prof-bar::-webkit-scrollbar { display: none; }
    .idoc-prof-chip {
      height: 29px; padding: 0 10px; border-radius: 9px;
      border: 1px solid #2D3B52; background: #162033; color: #CBD5E1;
      font-size: 11px; font-weight: 800; cursor: pointer; white-space: nowrap; flex-shrink: 0;
    }
    .idoc-prof-chip.active { background: #F97316; border-color: #F97316; color: #FFF; }

    /* Bilingual 3-Step Short Guide Strip inside EVERY tool */
    .idoc-guide-box {
      background: linear-gradient(135deg, rgba(37, 99, 235, 0.14), rgba(20, 184, 166, 0.12));
      border: 1px solid rgba(56, 189, 248, 0.35); border-radius: 12px;
      padding: 8px 10px; margin-bottom: 11px;
    }
    .idoc-guide-head {
      display: flex; align-items: center; justify-content: space-between; gap: 6px;
    }
    .idoc-guide-title {
      font-size: 11px; font-weight: 800; color: #7DD3FC; display: flex; align-items: center; gap: 5px; cursor: pointer;
    }
    .idoc-guide-ctrl { display: flex; align-items: center; gap: 4px; }
    .idoc-g-lang {
      height: 22px; padding: 0 7px; border-radius: 6px; border: 1px solid #334155;
      background: #0F172A; color: #CBD5E1; font-size: 10px; font-weight: 800; cursor: pointer;
    }
    .idoc-g-lang.active { background: #14B8A6; border-color: #14B8A6; color: #042F2E; }
    .idoc-guide-body {
      margin-top: 6px; font-size: 11.5px; color: #E2E8F0; line-height: 1.48;
      border-top: 1px solid rgba(148, 163, 184, 0.2); padding-top: 6px;
    }
    .idoc-guide-box.collapsed .idoc-guide-body { display: none; }

    /* Calculator Pro Section Shell */
    #calcHubSection { display: none; }
    #calcHubSection.active { display: block; }
    .idoc-qcalc {
      background: #111827; border: 1px solid #2D3B52; border-radius: 16px;
      padding: 12px; margin-bottom: 12px;
    }
    .idoc-qcalc-disp {
      background: #020617; border: 1px solid #1E293B; border-radius: 12px;
      padding: 10px 12px; text-align: right; margin-bottom: 9px;
    }
    .idoc-qcalc-expr { font-size: 13px; color: #94A3B8; min-height: 18px; word-break: break-all; }
    .idoc-qcalc-res { font-size: 28px; font-weight: 900; color: #F8FAFC; font-variant-numeric: tabular-nums; margin-top: 2px; }
    .idoc-qcalc-words { font-size: 11px; color: #5EEAD4; min-height: 16px; margin-top: 3px; font-weight: 700; }
    .idoc-qcalc-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 7px; }
    .idoc-qkey {
      height: 48px; border-radius: 11px; border: 1px solid #2D3B52; background: #1E293B;
      color: #F8FAFC; font-size: 17px; font-weight: 800; cursor: pointer;
    }
    .idoc-qkey:active { transform: scale(0.96); background: #334155; }
    .idoc-qkey.op { background: #1E3A8A; border-color: #3B82F6; color: #93C5FD; }
    .idoc-qkey.eq { background: #14B8A6; border-color: #14B8A6; color: #042F2E; font-size: 20px; }
    .idoc-qkey.clr { background: rgba(239,68,68,0.2); border-color: rgba(239,68,68,0.45); color: #FCA5A5; }
    .idoc-pack-pill {
      display: inline-block; font-size: 9.5px; font-weight: 800; padding: 2px 7px; border-radius: 999px;
      background: rgba(59, 130, 246, 0.2); color: #93C5FD; margin-bottom: 4px;
    }
  `;
  document.head.appendChild(css);

  /* ==================== 2. BILINGUAL DICTIONARY (EN + HI FOR ALL 21 EXISTING + NEW TOOLS) ==================== */
  const HI_TOOLS = {
    text_to_pdf: {
      t: 'टेक्स्ट से PDF बनाएं (Text → PDF)',
      d: 'हिंदी/अंग्रेज़ी नोट्स, हेडिंग और किसी भी पेज साइज में तुरंत HD PDF बनाएं।',
      b: 'नया • मुख्य'
    },
    pro_resize: {
      t: 'मैनुअल इमेज रीसाइज और फॉर्मेट',
      d: 'W×H, Percent/px/cm/in, DPI, JPG/PNG/WEBP/GIF, Quality % और BG कलर।',
      b: 'नया • प्रो'
    },
    pro_bg_studio: {
      t: 'BG रिमूव और चेंज स्टूडियो',
      d: 'बैकग्राउंड हटाएं + पासपोर्ट कलर, कस्टम कलर और यूनिक स्टूडियो बैकग्राउंड।',
      b: 'नया • स्टूडियो'
    },
    resume_biodata: {
      t: 'रिज़्यूमे, जॉब व शादी बायो-डेटा',
      d: '1-टैप में ATS जॉब रिज़्यूमे, जॉब बायो-डेटा और शादी बायो-डेटा PDF बनाएं।',
      b: 'जॉब/शादी'
    },
    invoice_qr: {
      t: 'बिल / इनवॉइस और UPI-WiFi QR',
      d: 'दुकान का GST/सादा बिल PDF, UPI QR स्टैन्डी और विजिटिंग कार्ड शीट।',
      b: 'बिज़नेस'
    },
    letter_cover: {
      t: 'एप्लिकेशन, लेटर व कवर पेज',
      d: 'हिंदी/अंग्रेज़ी छुट्टी, बैंक KYC, NOC लेटर व कॉलेज असाइनमेंट कवर पेज।',
      b: 'ऑफिस/स्टडी'
    },
    ocr_pdf_lock: {
      t: 'फोटो से टेक्स्ट (OCR) व PDF लॉक',
      d: 'किताब/नोट्स की फोटो से टेक्स्ट निकालें, PDF लॉक/अनलॉक और ZIP/Unzip।',
      b: 'स्मार्ट टूल'
    },
    doc_vault: {
      t: 'PIN लॉक डॉक्यूमेंट वॉल्ट (ऑफ़लाइन)',
      d: 'जरूरी PDF व ID कार्ड 4-अंक PIN लॉक में फोन के अंदर सुरक्षित रखें।',
      b: 'प्राइवेट'
    },
    pdf_compress: {
      t: 'सटीक KB PDF कम्प्रेस',
      d: '100KB, 200KB, 500KB या 1MB सटीक साइज + Before/After प्रिव्यू।',
      b: 'सटीक KB'
    },
    exam_presets: {
      t: 'एग्ज़ाम व वीज़ा प्रीसेट्स',
      d: 'SSC, UPSC, PAN, पासपोर्ट, वीज़ा फोटो + नाम/तारीख व फोटो-साइन जॉइनर।',
      b: '1-टैप'
    },
    batch_png: {
      t: 'बैच 25 ट्रांसपेरेंट PNG',
      d: '25 फोटो तक का सादा बैकग्राउंड एक साथ हटाकर ट्रांसपेरेंट PNG + ZIP बनाएं।',
      b: '25 इमेज'
    },
    compress: {
      t: 'इमेज कम्प्रेस (सटीक KB)',
      d: '20KB, 50KB, 100KB सटीक साइज + Before/After और DPI सेट करें।',
      b: 'सटीक KB'
    },
    pdf_editor: {
      t: 'PDF पेज एडिटर',
      d: 'PDF के पेज ऊपर-नीचे करें, 90° घुमाएं, हटाएं और मेटाडेटा साफ़ करें।',
      b: 'ड्रैग/रोटेट'
    },
    pdf_sign: {
      t: 'डिजिटल साइन और स्टैम्प',
      d: 'स्क्रीन पर साइन करें या फोटो लगाएं, तारीख/GPS प्रूफ व लॉक करें।',
      b: 'एंटी-एडिट'
    },
    id_card: {
      t: 'ID कार्ड फ्रंट-बैक A4 प्रिंट',
      d: 'आधार, पैन, DL या किसी ID का आगे-पीछे 1 प्रिंट-रेडी A4 पेज पर सेट करें।',
      b: 'साइबर प्रिंट'
    },
    passport_sheet: {
      t: 'पासपोर्ट फोटो प्रिंट शीट',
      d: '4×6" या A4 पेज पर कट-लाइन के साथ 8, 12, 24 या 32 फोटो सेट करें।',
      b: '300 DPI'
    },
    pdf_redact: {
      t: 'परमानेंट रीडैक्ट / ब्लर',
      d: 'PDF में प्राइवेट जानकारी (नंबर/पता) को हमेशा के लिए काला या ब्लर करें।',
      b: 'सुरक्षा'
    },
    pdf_pro: {
      t: 'वॉटरमार्क, बेट्स व PDF लॉक',
      d: 'सभी पेज पर वॉटरमार्क, पेज नंबर, लीगल बेट्स कोड और फ्लैट लॉक लगाएं।',
      b: 'ऑफिस प्रो'
    },
    pdf_print: {
      t: 'PDF एक्स-रे, ट्रिम व बुकलेट',
      d: 'भारी पेज जांचें, बॉर्डर काटें, 2-अप/4-अप इंक-सेवर और बुकलेट बनाएं।',
      b: 'प्रिंट प्रो'
    },
    smart_img: {
      t: 'लॉन्ग स्क्रीनशॉट और बुक स्प्लिट',
      d: 'लंबे स्क्रीनशॉट को पेज में काटें, किताब के 2 पेज अलग करें और रेशियो पैड।',
      b: 'स्टडी'
    },
    resize: {
      t: 'क्विक रीसाइज, कन्वर्ट व DPI',
      d: 'सटीक पिक्सल, पासपोर्ट/थंबनेल साइज, JPG/PNG/WEBP और DPI बदलें।',
      b: 'क्विक'
    },
    img_to_pdf: {
      t: 'फोटो से PDF (Images to PDF)',
      d: 'कई फोटो को क्रम में लगाकर A4 या फिट साइज PDF तैयार करें।',
      b: 'PDF'
    },
    merge_pdf: {
      t: 'PDF जोड़ें (Merge PDF)',
      d: '2 या अधिक PDF फाइलों को क्रम में जोड़कर एक साफ PDF बनाएं।',
      b: 'PDF'
    },
    split_pdf: {
      t: 'PDF अलग करें (Split PDF)',
      d: 'जरूरी पेज नंबर (जैसे 1-3, 5, 8) निकालकर नई PDF फाइल बनाएं।',
      b: 'PDF'
    },
    pdf_to_img: {
      t: 'PDF से फोटो निकालें',
      d: 'PDF के हर पेज को HD JPG/PNG इमेज और ZIP में बदलें।',
      b: 'PDF → इमेज'
    },
    doc_clean: {
      t: 'डॉक्यूमेंट स्कैनर क्लीन',
      d: 'नोट्स/बिल की फोटो को साफ B&W, मैजिक कलर या सफेद बैकग्राउंड बनाएं।',
      b: 'स्कैनर'
    },
    catalog: {
      t: 'कैटलॉग, मेन्यू और ई-बुक PDF',
      d: 'दुकान का WhatsApp/UPI QR प्रोडक्ट कैटलॉग या कॉमिक/ई-बुक बनाएं।',
      b: 'बिज़नेस'
    },
    audio_rename: {
      t: 'PDF ऑडियो और बैच रीनेम',
      d: 'PDF नोट्स को आवाज़ में सुनें या 50+ फाइलों के नाम एक साथ बदलें।',
      b: 'स्टडी/ऑफिस'
    },
    workflows: {
      t: '1-टैप शॉर्टकट और प्रोफाइल',
      d: 'अपने रोज़ के स्कैन→KB शॉर्टकट, फॉर्म स्निपेट और कैश क्लीनर सेट करें।',
      b: 'शॉर्टकट'
    }
  };

  /* ==================== 3. SHORT 3-STEP GUIDES (EN + HI) FOR EVERY TOOL ==================== */
  const TOOL_GUIDES = {
    text_to_pdf: {
      en: '1. Paste/type Hindi or English text (use # for colored headings) → 2. Pick Page Size, Font & Theme → 3. Tap Create & Download PDF.',
      hi: '1. हिंदी या अंग्रेज़ी टेक्स्ट पेस्ट/टाइप करें (# से रंगीन हेडिंग बनाएं) → 2. पेज साइज, फ़ॉन्ट और थीम चुनें → 3. Create & Download PDF दबाएं।'
    },
    pro_resize: {
      en: '1. Select image (original KB shows instantly) → 2. Set W×H, Unit (Percent/px/cm/in), DPI, Format & Quality % → 3. Pick BG circle & tap Resize Image.',
      hi: '1. इमेज चुनें (असली KB तुरंत दिखेगा) → 2. W×H, यूनिट (Percent/px/cm/in), DPI, फॉर्मेट व Quality % सेट करें → 3. BG रंग चुनकर Resize Image दबाएं।'
    },
    pro_bg_studio: {
      en: '1. Upload photo & adjust Tolerance/Smooth → 2. Pick Transparent, Passport Solid Color, Custom Picker or Studio BG → 3. Save HD PNG/JPG.',
      hi: '1. फोटो अपलोड करें और Tolerance/Smooth सेट करें → 2. ट्रांसपेरेंट, पासपोर्ट कलर, कस्टम कलर या स्टूडियो BG चुनें → 3. HD PNG/JPG सेव करें।'
    },
    resume_biodata: {
      en: '1. Pick ATS Resume, Job Bio-Data or Shadi Bio-Data tab → 2. Fill details & optional photo → 3. Choose template & download clean A4 PDF.',
      hi: '1. ATS रिज़्यूमे, जॉब बायो-डेटा या शादी बायो-डेटा चुनें → 2. जानकारी और फोटो भरें → 3. टेम्पलेट चुनकर प्रिंट-रेडी A4 PDF डाउनलोड करें।'
    },
    invoice_qr: {
      en: '1. Choose Bill/Invoice, UPI/Wi-Fi QR Standee or Visiting Card → 2. Enter shop/item details → 3. Download WhatsApp-ready PDF or PNG.',
      hi: '1. बिल/इनवॉइस, UPI/Wi-Fi QR कार्ड या विजिटिंग कार्ड चुनें → 2. दुकान व सामान की जानकारी भरें → 3. WhatsApp-रेडी PDF या PNG सेव करें।'
    },
    letter_cover: {
      en: '1. Pick Hindi/English Letter template or College Cover Page → 2. Edit name, date & subject → 3. Download print-ready PDF.',
      hi: '1. हिंदी/अंग्रेज़ी एप्लिकेशन टेम्पलेट या कॉलेज कवर पेज चुनें → 2. नाम, तारीख व विषय बदलें → 3. प्रिंट-रेडी PDF डाउनलोड करें।'
    },
    ocr_pdf_lock: {
      en: '1. Choose Image-to-Text (OCR), PDF Unlock/Lock or ZIP/Unzip → 2. Select file → 3. Copy text or download output.',
      hi: '1. फोटो से टेक्स्ट (OCR), PDF लॉक/अनलॉक या ZIP/Unzip चुनें → 2. फाइल सेलेक्ट करें → 3. टेक्स्ट कॉपी या फाइल डाउनलोड करें।'
    },
    doc_vault: {
      en: '1. Set/enter your 4-digit PIN (stored only on this phone) → 2. Add important PDFs/IDs → 3. Open offline anytime in 1 tap.',
      hi: '1. अपना 4-अंक PIN सेट/दर्ज करें (डेटा सिर्फ आपके फोन में रहेगा) → 2. जरूरी PDF/ID जोड़ें → 3. बिना इंटरनेट कभी भी 1-टैप में खोलें।'
    },
    pdf_compress: {
      en: '1. Upload PDF → 2. Pick Exact KB (100/200/500KB) or Keep Text mode → 3. Check Page-1 slider & Download.',
      hi: '1. PDF चुनें → 2. सटीक KB (100/200/500KB) या Keep Text मोड चुनें → 3. पेज-1 प्रिव्यू जांचकर डाउनलोड करें।'
    },
    exam_presets: {
      en: '1. Select exam/visa preset (SSC, UPSC, PAN, Visa) → 2. Upload photo (add Name/DOP if needed) → 3. Generate & Download exact KB/DPI file.',
      hi: '1. एग्ज़ाम/वीज़ा प्रीसेट चुनें (SSC, UPSC, PAN, Visa) → 2. फोटो अपलोड करें (चाहें तो नाम/तारीख जोड़ें) → 3. सटीक KB/DPI फाइल सेव करें।'
    },
    batch_png: {
      en: '1. Select up to 25 images → 2. Check live preview & Tolerance/Smooth → 3. Convert All & Download ZIP.',
      hi: '1. 25 तक इमेज चुनें → 2. लाइव प्रिव्यू में Tolerance और Edge Smooth सेट करें → 3. सभी बदलकर ZIP डाउनलोड करें।'
    },
    compress: {
      en: '1. Choose image → 2. Enter target KB (20/50/100KB) & optional DPI → 3. Tap Compress, compare slider & Save.',
      hi: '1. फोटो चुनें → 2. टारगेट KB (20/50/100KB) और DPI डालें → 3. Compress दबाएं, प्रिव्यू देखें और सेव करें।'
    },
    pdf_editor: {
      en: '1. Upload PDF → 2. Drag ⋮⋮ or tap ↑/↓/↻/🗑 on pages → 3. Tap Save Edited PDF.',
      hi: '1. PDF चुनें → 2. पेजों को ड्रैग करें या ↑/↓/↻/🗑 से सेट करें → 3. Save Edited PDF दबाएं।'
    },
    pdf_sign: {
      en: '1. Choose PDF → 2. Draw signature, upload sign photo or add Date/GPS stamp → 3. Adjust position & Save Signed PDF.',
      hi: '1. PDF चुनें → 2. साइन बनाएं, साइन फोटो लगाएं या तारीख/GPS स्टैम्प चुनें → 3. जगह सेट करके Signed PDF सेव करें।'
    },
    id_card: {
      en: '1. Upload Front & Back photos → 2. Rotate or switch Side-by-Side / Stack layout → 3. Save print-ready A4 PDF or JPG.',
      hi: '1. आगे (Front) और पीछे (Back) की फोटो चुनें → 2. रोटेट या लेआउट सेट करें → 3. प्रिंट-रेडी A4 PDF या JPG सेव करें।'
    },
    passport_sheet: {
      en: '1. Choose portrait photo → 2. Pick 4×6" or A4 & photo count (8/12/24/32) → 3. Save 300 DPI JPG or Print PDF.',
      hi: '1. पासपोर्ट फोटो चुनें → 2. 4×6" या A4 शीट और फोटो संख्या (8/12/24/32) चुनें → 3. 300 DPI JPG या PDF सेव करें।'
    },
    pdf_redact: {
      en: '1. Choose PDF → 2. Pick Blackout or Blur & drag boxes over private info → 3. Save Redacted PDF (permanent lock).',
      hi: '1. PDF चुनें → 2. Blackout या Blur चुनकर प्राइवेट हिस्से पर बॉक्स खींचें → 3. Save Redacted PDF दबाएं।'
    },
    pdf_pro: {
      en: '1. Choose PDF → 2. Tick Watermark, Page Numbers, Bates or Flatten Lock → 3. Tap Process & Save.',
      hi: '1. PDF चुनें → 2. वॉटरमार्क, पेज नंबर, बेट्स या फ्लैट लॉक चुनें → 3. Process & Save दबाएं।'
    },
    pdf_print: {
      en: '1. Upload PDF → 2. Pick X-Ray, Trim Margins, 2-Up/4-Up Ink-Saver or Booklet → 3. Run & Download.',
      hi: '1. PDF चुनें → 2. X-Ray, मार्जिन ट्रिम, 2-अप/4-अप इंक-सेवर या बुकलेट चुनें → 3. रन करके डाउनलोड करें।'
    },
    smart_img: {
      en: '1. Pick Tall Slicer, Book Split or Exact Ratio tab → 2. Upload image & adjust slider → 3. Save PDF/JPG/ZIP.',
      hi: '1. टॉल स्लाइसर, बुक स्प्लिट या रेशियो पैड चुनें → 2. फोटो अपलोड कर स्लाइडर सेट करें → 3. PDF/JPG/ZIP सेव करें।'
    },
    resize: {
      en: '1. Choose image → 2. Pick preset or enter W×H, Format & DPI → 3. Download or Share.',
      hi: '1. फोटो चुनें → 2. प्रीसेट या W×H, फॉर्मेट और DPI सेट करें → 3. डाउनलोड या शेयर करें।'
    },
    img_to_pdf: {
      en: '1. Select multiple photos → 2. Reorder with ↑/↓ & choose A4 or Fit → 3. Download PDF.',
      hi: '1. कई फोटो चुनें → 2. ↑/↓ से क्रम सेट करें और A4 या फिट चुनें → 3. Download PDF दबाएं।'
    },
    merge_pdf: {
      en: '1. Add 2 or more PDF files → 2. Arrange order with ↑/↓ → 3. Tap Merge & Download.',
      hi: '1. 2 या अधिक PDF फाइल चुनें → 2. ↑/↓ से क्रम सेट करें → 3. Merge & Download दबाएं।'
    },
    split_pdf: {
      en: '1. Choose PDF → 2. Enter page range (e.g. 1-3, 5) → 3. Tap Split & Download.',
      hi: '1. PDF चुनें → 2. जरूरी पेज नंबर लिखें (जैसे 1-3, 5) → 3. Split & Download दबाएं।'
    },
    pdf_to_img: {
      en: '1. Choose PDF → 2. Select JPG/PNG & Quality → 3. Convert & Download ZIP or single pages.',
      hi: '1. PDF चुनें → 2. JPG/PNG और क्वालिटी चुनें → 3. Convert करके ZIP या अलग पेज सेव करें।'
    },
    doc_clean: {
      en: '1. Select document photo → 2. Tap Magic Color, Crisp B&W or Ink-Saver → 3. Save JPG or PDF.',
      hi: '1. डॉक्यूमेंट फोटो चुनें → 2. Magic Color, Crisp B&W या Ink-Saver चुनें → 3. JPG या PDF सेव करें।'
    },
    catalog: {
      en: '1. Pick Shop Catalog or E-Book mode → 2. Add title, WhatsApp/UPI & product photos → 3. Create PDF.',
      hi: '1. शॉप कैटलॉग या ई-बुक चुनें → 2. नाम, WhatsApp/UPI और फोटो जोड़ें → 3. Create PDF दबाएं।'
    },
    audio_rename: {
      en: '1. Choose PDF to Audio (listen aloud) or Batch Renamer → 2. Select files → 3. Play or Download ZIP.',
      hi: '1. PDF ऑडियो (सुनने के लिए) या बैच रीनेमर चुनें → 2. फाइल सेलेक्ट करें → 3. प्ले या ZIP डाउनलोड करें।'
    },
    workflows: {
      en: '1. Save custom Scan→KB shortcut or Form Snippets → 2. Tap ▶ Run anytime to auto-process photos in 1 tap.',
      hi: '1. अपना स्कैन→KB शॉर्टकट या फॉर्म स्निपेट सेव करें → 2. कभी भी ▶ Run दबाकर 1-टैप में काम पूरा करें।'
    }
  };

  /* ==================== 4. ADD TEXT->PDF CARD AT TOP + PACK TOOL ENTRIES ==================== */
  const EXTRA_TOOLS = [
    {
      id: 'text_to_pdf', cat: 'pdf', ic: '📝', cls: 'teal', badge: 'Top • HI/EN',
      title: 'Text → PDF Pro',
      desc: 'Type/paste unlimited Hindi & English text, headings & custom page sizes into HD PDF.',
      kw: 'text to pdf notes typing hindi english markdown heading assignment',
      action: () => {
        const m = document.getElementById('idT2p_modal');
        if (m) {
          m.classList.add('open');
          injectTextModalGuide();
        }
      }
    },
    {
      id: 'pro_resize', cat: 'img', ic: '📏', cls: 'orange', badge: 'Manual Studio', bCls: 'orange',
      title: 'Manual Image Resize Studio',
      desc: 'W×H + Lock, Percent/Pixels/cm/Inches, DPI, JPG/PNG/WEBP/GIF, Quality % & BG fill.',
      kw: 'manual resize image percent pixels cm inches dpi jpg png gif webp quality background',
      pack: 'resize-bg-pack'
    },
    {
      id: 'pro_bg_studio', cat: 'img', ic: '🎨', cls: 'purple', badge: 'BG Changer', bCls: 'purple',
      title: 'BG Remove & Change Studio',
      desc: 'Remove BG + Solid Passport colors, Custom color picker, Built-in Studio BGs & brush.',
      kw: 'bg remove change background passport white blue red custom color studio gradient',
      pack: 'resize-bg-pack'
    },
    {
      id: 'resume_biodata', cat: 'exam', ic: '📄', cls: 'teal', badge: 'Job + Shadi',
      title: 'Resume, Job & Shadi Bio-Data',
      desc: '1-tap ATS Resume/CV, Job Bio-Data & Indian Marriage Bio-Data PDF maker with photo.',
      kw: 'resume cv job biodata bio data shadi marriage maker template pdf',
      pack: 'cyber-office-pack'
    },
    {
      id: 'invoice_qr', cat: 'biz', ic: '🧾', cls: 'orange', badge: 'Shop + QR', bCls: 'orange',
      title: 'Bill / Invoice & UPI-WiFi QR',
      desc: 'GST/Non-GST Shop Bill PDF, printable UPI/Wi-Fi QR Standee & 10-on-1 Visiting Cards.',
      kw: 'bill invoice quotation gst receipt upi qr standee wifi visiting card shop business',
      pack: 'cyber-office-pack'
    },
    {
      id: 'letter_cover', cat: 'biz', ic: '✉️', cls: 'purple', badge: 'HI + EN', bCls: 'purple',
      title: 'Letters, Applications & Cover',
      desc: 'Ready Hindi/English Leave, Bank KYC, NOC, Rent drafts & College Assignment Cover Page.',
      kw: 'application letter hindi english leave bank kyc noc rent affidavit assignment cover page',
      pack: 'cyber-office-pack'
    },
    {
      id: 'ocr_pdf_lock', cat: 'pdf', ic: '🔐', cls: 'red', badge: 'OCR + Lock',
      title: 'Image to Text (OCR), Lock & ZIP',
      desc: 'Extract text from notes/books, Unlock/Lock PDF password & ZIP/Unzip files offline.',
      kw: 'ocr image to text scan copy pdf lock unlock password remove zip unzip',
      pack: 'cyber-office-pack'
    },
    {
      id: 'doc_vault', cat: 'exam', ic: '🔒', cls: 'teal', badge: 'PIN Vault',
      title: 'Offline PIN Doc Vault',
      desc: 'Keep IDs, marksheets & important PDFs PIN-locked locally on your phone (offline).',
      kw: 'vault pin lock safe private id marksheet documents offline storage',
      pack: 'cyber-office-pack'
    }
  ];

  // Insert EXTRA_TOOLS at the front of IDOC.TOOLS without duplicating
  EXTRA_TOOLS.slice().reverse().forEach(t => {
    if (!IDOC.TOOLS.some(x => x.id === t.id)) IDOC.TOOLS.unshift(t);
  });

  // Profession presets for 1-tap personalized home ordering
  const PROFESSIONS = [
    { id: 'all', en: '✨ All', hi: '✨ सभी', ids: [] },
    { id: 'cyber', en: '💻 Cyber Cafe', hi: '💻 साइबर कैफे', ids: ['pro_resize', 'pro_bg_studio', 'exam_presets', 'id_card', 'passport_sheet', 'pdf_compress', 'ocr_pdf_lock', 'merge_pdf'] },
    { id: 'job', en: '💼 Job / Exam', hi: '💼 जॉब / एग्ज़ाम', ids: ['resume_biodata', 'exam_presets', 'pro_resize', 'pro_bg_studio', 'pdf_compress', 'compress', 'doc_vault'] },
    { id: 'study', en: '🎓 Study', hi: '🎓 पढ़ाई', ids: ['text_to_pdf', 'letter_cover', 'ocr_pdf_lock', 'doc_clean', 'img_to_pdf', 'pdf_print', 'smart_img', 'audio_rename'] },
    { id: 'office', en: '🏢 Office', hi: '🏢 ऑफिस', ids: ['letter_cover', 'pdf_sign', 'pdf_pro', 'pdf_redact', 'pdf_editor', 'merge_pdf', 'split_pdf', 'ocr_pdf_lock'] },
    { id: 'biz', en: '🏪 Business', hi: '🏪 बिज़नेस', ids: ['invoice_qr', 'catalog', 'pdf_sign', 'batch_png', 'pro_bg_studio', 'doc_clean', 'workflows'] },
    { id: 'daily', en: '🏠 Daily Life', hi: '🏠 रोज़मर्रा', ids: ['doc_vault', 'text_to_pdf', 'id_card', 'passport_sheet', 'pro_resize', 'compress', 'resume_biodata'] }
  ];

  /* ==================== 5. MODULAR LAZY PACK HUB (window.IDOC_HUB) ==================== */
  const HUB = {
    packs: {},
    loading: {},
    views: {},
    calcPacks: {},
    lang: localStorage.getItem('intradoc_lang') === 'hi' ? 'hi' : 'en',
    profession: localStorage.getItem('intradoc_prof') || 'all',
    section: 'docs', // 'docs' | 'calc'
    registerPack(name, api) {
      this.packs[name] = api;
      if (api && typeof api.onReady === 'function') {
        try { api.onReady(IDOC, HUB); } catch (e) { console.warn('[IDOC pack]', name, e); }
      }
    },
    loadPack(packName) {
      if (this.packs[packName]) return Promise.resolve(this.packs[packName]);
      if (this.loading[packName]) return this.loading[packName];
      this.loading[packName] = new Promise(resolve => {
        const s = document.createElement('script');
        s.src = `./packs/${packName}.js`;
        s.onload = () => resolve(this.packs[packName] || null);
        s.onerror = () => { delete this.loading[packName]; resolve(null); };
        document.body.appendChild(s);
      });
      return this.loading[packName];
    },
    ensureToolView(toolId, titleEn, subEn, titleHi, subHi) {
      let sec = document.getElementById('view_' + toolId);
      if (!sec) {
        sec = document.createElement('section');
        sec.className = 'tool-view';
        sec.id = 'view_' + toolId;
        sec.innerHTML = `<div class="tool-header"><div><h2 data-en="${titleEn}" data-hi="${titleHi || titleEn}">${this.lang === 'hi' ? (titleHi || titleEn) : titleEn}</h2><p data-en="${subEn}" data-hi="${subHi || subEn}">${this.lang === 'hi' ? (subHi || subEn) : subEn}</p></div></div><div id="body_${toolId}"></div>`;
        document.querySelector('main.container').appendChild(sec);
      }
      injectGuideIntoView(sec, toolId);
      return document.getElementById('body_' + toolId);
    },
    registerGuide(toolId, en, hi) {
      TOOL_GUIDES[toolId] = { en, hi };
    },
    t(en, hi) { return this.lang === 'hi' ? (hi || en) : en; },
    setLang,
    switchSection
  };
  window.IDOC_HUB = HUB;

  /* ==================== 6. TOPBAR EN | हिंदी TOGGLE & SECTION BAR ==================== */
  const tbRight = document.querySelector('.topbar .tb-right');
  const langPill = document.createElement('div');
  langPill.className = 'idoc-lang-pill';
  langPill.innerHTML = `<button type="button" class="idoc-lang-btn" data-l="en">EN</button><button type="button" class="idoc-lang-btn" data-l="hi">हिंदी</button>`;
  if (tbRight) tbRight.insertBefore(langPill, tbRight.firstChild);

  const modeBar = document.createElement('div');
  modeBar.className = 'idoc-mode-bar';
  modeBar.id = 'idocModeBar';
  modeBar.innerHTML = `
    <div class="idoc-mode-inner">
      <button type="button" class="idoc-mode-tab active" id="modeTabDocs">📄 <span data-en="Docs & Images" data-hi="डॉक्यूमेंट व इमेज">Docs &amp; Images</span></button>
      <button type="button" class="idoc-mode-tab" id="modeTabCalc">🧮 <span data-en="Calculator Pro" data-hi="कैलकुलेटर प्रो">Calculator Pro</span></button>
    </div>`;
  const topbarEl = document.querySelector('header.topbar');
  if (topbarEl) topbarEl.insertAdjacentElement('afterend', modeBar);

  // Add Profession Strip inside #homeView right before #catStrip
  const homeViewEl = document.getElementById('homeView');
  const catStripEl = document.getElementById('catStrip');
  const profBar = document.createElement('div');
  profBar.className = 'idoc-prof-bar';
  profBar.id = 'idocProfBar';
  if (homeViewEl && catStripEl) homeViewEl.insertBefore(profBar, catStripEl);

  function renderProfBar() {
    profBar.innerHTML = PROFESSIONS.map(p =>
      `<button type="button" class="idoc-prof-chip ${HUB.profession === p.id ? 'active' : ''}" data-prof="${p.id}">${HUB.lang === 'hi' ? p.hi : p.en}</button>`
    ).join('');
    profBar.querySelectorAll('[data-prof]').forEach(b => b.onclick = () => {
      HUB.profession = b.dataset.prof;
      localStorage.setItem('intradoc_prof', HUB.profession);
      renderProfBar();
      IDOC.renderHomeGrid();
    });
  }

  /* ==================== 7. SHORT 3-STEP BILINGUAL GUIDE STRIP IN EVERY TOOL ==================== */
  function buildGuideEl(toolId) {
    const g = TOOL_GUIDES[toolId] || {
      en: '1. Upload/enter file or data → 2. Adjust options → 3. Tap Process & Save.',
      hi: '1. फाइल या जानकारी चुनें → 2. सेटिंग्स चुनें → 3. Process & Save दबाएं।'
    };
    const box = document.createElement('div');
    box.className = 'idoc-guide-box';
    box.dataset.guideTool = toolId;
    const gLang = HUB.lang;
    box.innerHTML = `
      <div class="idoc-guide-head">
        <span class="idoc-guide-title" data-gtog="1">💡 <span class="gt-lbl">${gLang === 'hi' ? 'कैसे इस्तेमाल करें (शॉर्ट गाइड)' : 'Quick 3-Step Guide'}</span> <small style="opacity:.7;">▾</small></span>
        <div class="idoc-guide-ctrl">
          <button type="button" class="idoc-g-lang ${gLang === 'en' ? 'active' : ''}" data-gl="en">EN</button>
          <button type="button" class="idoc-g-lang ${gLang === 'hi' ? 'active' : ''}" data-gl="hi">हिंदी</button>
        </div>
      </div>
      <div class="idoc-guide-body">${gLang === 'hi' ? g.hi : g.en}</div>
    `;
    box.querySelector('[data-gtog]').onclick = () => box.classList.toggle('collapsed');
    box.querySelectorAll('[data-gl]').forEach(b => b.onclick = () => {
      const l = b.dataset.gl;
      box.querySelectorAll('[data-gl]').forEach(x => x.classList.toggle('active', x === b));
      box.querySelector('.gt-lbl').textContent = l === 'hi' ? 'कैसे इस्तेमाल करें (शॉर्ट गाइड)' : 'Quick 3-Step Guide';
      box.querySelector('.idoc-guide-body').textContent = l === 'hi' ? g.hi : g.en;
      box.classList.remove('collapsed');
    });
    return box;
  }

  function injectGuideIntoView(sec, toolId) {
    if (!sec || sec.querySelector('.idoc-guide-box')) return;
    const hdr = sec.querySelector('.tool-header');
    const gEl = buildGuideEl(toolId);
    if (hdr) hdr.insertAdjacentElement('afterend', gEl);
    else sec.prepend(gEl);
  }

  function injectTextModalGuide() {
    const card = document.querySelector('#idT2p_modal .idt2p-card');
    if (!card || card.querySelector('.idoc-guide-box')) return;
    const head = card.querySelector('.idt2p-head');
    if (head) head.insertAdjacentElement('afterend', buildGuideEl('text_to_pdf'));
  }

  // Inject into all 21 existing tool views right away
  document.querySelectorAll('section.tool-view[id^="view_"]').forEach(sec => {
    const tid = sec.id.replace(/^view_/, '');
    injectGuideIntoView(sec, tid);
  });

  function syncAllGuidesLang(lang) {
    document.querySelectorAll('.idoc-guide-box').forEach(box => {
      const tid = box.dataset.guideTool;
      const g = TOOL_GUIDES[tid];
      if (!g) return;
      box.querySelectorAll('[data-gl]').forEach(x => x.classList.toggle('active', x.dataset.gl === lang));
      const lbl = box.querySelector('.gt-lbl');
      const bd = box.querySelector('.idoc-guide-body');
      if (lbl) lbl.textContent = lang === 'hi' ? 'कैसे इस्तेमाल करें (शॉर्ट गाइड)' : 'Quick 3-Step Guide';
      if (bd) bd.textContent = lang === 'hi' ? g.hi : g.en;
    });
  }

  /* ==================== 8. DEDICATED CALCULATOR PRO SECTION SHELL ==================== */
  const mainContainer = document.querySelector('main.container');
  const calcSec = document.createElement('section');
  calcSec.id = 'calcHubSection';
  calcSec.innerHTML = `
    <div id="calcPackRoot">
      <div class="hero-note" style="margin-bottom:10px;">
        <div>
          <h1 data-en="🧮 Calculator Pro — All-in-One Engine" data-hi="🧮 कैलकुलेटर प्रो — ऑल-इन-वन इंजन">🧮 Calculator Pro — All-in-One Engine</h1>
          <p data-en="Fast Daily Calc • 32 Field Categories • Hidden Vault • Offline" data-hi="तेज़ डेली कैलकुलेटर • 32 कैटेगरी • हिडन वॉल्ट • 100% ऑफ़लाइन">Fast Daily Calc • 32 Field Categories • Hidden Vault • Offline</p>
        </div>
        <span class="priv-chip">🔒 0 Ads</span>
      </div>
      <div class="idoc-qcalc" id="idocFallbackCalc">
        <div class="idoc-qcalc-disp">
          <div class="idoc-qcalc-expr" id="qcalcExpr"></div>
          <div class="idoc-qcalc-res" id="qcalcRes">0</div>
          <div class="idoc-qcalc-words" id="qcalcWords">Zero</div>
        </div>
        <div class="idoc-qcalc-grid" id="qcalcKeys">
          <button class="idoc-qkey clr" data-k="C">C</button>
          <button class="idoc-qkey op" data-k="BS">⌫</button>
          <button class="idoc-qkey op" data-k="%">%</button>
          <button class="idoc-qkey op" data-k="/">÷</button>
          <button class="idoc-qkey" data-k="7">7</button>
          <button class="idoc-qkey" data-k="8">8</button>
          <button class="idoc-qkey" data-k="9">9</button>
          <button class="idoc-qkey op" data-k="*">×</button>
          <button class="idoc-qkey" data-k="4">4</button>
          <button class="idoc-qkey" data-k="5">5</button>
          <button class="idoc-qkey" data-k="6">6</button>
          <button class="idoc-qkey op" data-k="-">−</button>
          <button class="idoc-qkey" data-k="1">1</button>
          <button class="idoc-qkey" data-k="2">2</button>
          <button class="idoc-qkey" data-k="3">3</button>
          <button class="idoc-qkey op" data-k="+">+</button>
          <button class="idoc-qkey" data-k="00">00</button>
          <button class="idoc-qkey" data-k="0">0</button>
          <button class="idoc-qkey" data-k=".">.</button>
          <button class="idoc-qkey eq" data-k="=">=</button>
        </div>
      </div>
      <div id="calcPackStatus" style="font-size:11.5px;color:#94A3B8;text-align:center;padding:6px 4px;">
        <span data-en="Pro Calculator Suites (Batches 3–5) auto-load here as soon as uploaded to packs/." data-hi="प्रो कैलकुलेटर पैक्स (बैच 3–5) packs/ में अपलोड होते ही यहाँ अपने-आप लोड हो जाएंगे।">Pro Calculator Suites (Batches 3–5) auto-load here as soon as uploaded to packs/.</span>
      </div>
    </div>
  `;
  if (mainContainer) mainContainer.appendChild(calcSec);

  // Clean Indian Number-to-Words helper for instant calculator preview
  function numToIndianWords(n) {
    if (!isFinite(n)) return '';
    if (n === 0) return HUB.lang === 'hi' ? 'शून्य' : 'Zero';
    const neg = n < 0;
    const abs = Math.abs(n);
    if (abs >= 1e7) return (neg ? '-' : '') + (abs / 1e7).toFixed(2).replace(/\.00$/, '') + (HUB.lang === 'hi' ? ' करोड़' : ' Crore');
    if (abs >= 1e5) return (neg ? '-' : '') + (abs / 1e5).toFixed(2).replace(/\.00$/, '') + (HUB.lang === 'hi' ? ' लाख' : ' Lakh');
    if (abs >= 1e3) return (neg ? '-' : '') + (abs / 1e3).toFixed(2).replace(/\.00$/, '') + (HUB.lang === 'hi' ? ' हज़ार' : ' Thousand');
    return (neg ? '-' : '') + abs.toLocaleString('en-IN');
  }

  // Wire instant quick calculator fallback
  let qExpr = '';
  const qExprEl = document.getElementById('qcalcExpr');
  const qResEl = document.getElementById('qcalcRes');
  const qWordsEl = document.getElementById('qcalcWords');
  const evalSafe = (s) => {
    const clean = s.replace(/[^0-9+\-*\/.%()]/g, '').replace(/(\d+(?:\.\d+)?)%/g, '($1/100)');
    if (!clean) return 0;
    try {
      const val = Function('"use strict";return (' + clean + ')')();
      return isFinite(val) ? Number(val.toPrecision(12)) : 0;
    } catch (_) { return null; }
  };
  const renderQCalc = () => {
    if (!qExprEl) return;
    qExprEl.textContent = qExpr.split('*').join('×').split('/').join('÷');
    const v = evalSafe(qExpr);
    if (v !== null) {
      qResEl.textContent = v.toLocaleString('en-IN', { maximumFractionDigits: 8 });
      qWordsEl.textContent = numToIndianWords(v);
    }
  };
  document.getElementById('qcalcKeys')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-k]');
    if (!btn) return;
    const k = btn.dataset.k;
    if (k === 'C') { qExpr = ''; qResEl.textContent = '0'; qWordsEl.textContent = numToIndianWords(0); qExprEl.textContent = ''; return; }
    if (k === 'BS') { qExpr = qExpr.slice(0, -1); renderQCalc(); return; }
    if (k === '=') {
      const v = evalSafe(qExpr);
      if (v !== null) { qExpr = String(v); renderQCalc(); }
      return;
    }
    qExpr += k;
    renderQCalc();
  });

  /* ==================== 9. SECTION SWITCHER + OVERRIDE HOME GRID & OPEN TOOL ==================== */
  let calcPackChecked = false;
  async function switchSection(sec) {
    HUB.section = sec;
    document.getElementById('modeTabDocs')?.classList.toggle('active', sec === 'docs');
    document.getElementById('modeTabCalc')?.classList.toggle('active', sec === 'calc');
    const homeEl = document.getElementById('homeView');
    const homeBtn = document.getElementById('homeBtn');
    document.querySelectorAll('.tool-view').forEach(v => v.classList.remove('active'));
    if (homeBtn) homeBtn.classList.remove('show');

    if (sec === 'calc') {
      if (homeEl) homeEl.style.display = 'none';
      calcSec.classList.add('active');
      if (!calcPackChecked) {
        calcPackChecked = true;
        const pk = await HUB.loadPack('calc-core-pack');
        if (pk && typeof pk.mount === 'function') {
          pk.mount(document.getElementById('calcPackRoot'));
        }
      }
    } else {
      calcSec.classList.remove('active');
      if (homeEl) homeEl.style.display = 'block';
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  document.getElementById('modeTabDocs').onclick = () => switchSection('docs');
  document.getElementById('modeTabCalc').onclick = () => switchSection('calc');

  // Override renderHomeGrid to support EN / HI card translations + Profession prioritization
  const _origRenderHome = IDOC.getRenderHomeGrid();
  function enhancedRenderHomeGrid() {
    const q = (document.getElementById('toolSearch')?.value || '').trim().toLowerCase();
    const clr = document.getElementById('toolSearchClr');
    if (clr) clr.style.display = q ? 'block' : 'none';
    const profObj = PROFESSIONS.find(p => p.id === HUB.profession);
    const profIds = profObj ? profObj.ids : [];

    let list = IDOC.TOOLS.filter(t => {
      if (IDOC.activeCat === 'pinned' && !IDOC.pinnedTools.includes(t.id)) return false;
      if (IDOC.activeCat !== 'all' && IDOC.activeCat !== 'pinned' && t.cat !== IDOC.activeCat) return false;
      if (profIds.length && IDOC.activeCat === 'all' && !q && !profIds.includes(t.id)) return false;
      if (q) {
        const hi = HI_TOOLS[t.id] || {};
        const hay = (t.title + ' ' + t.desc + ' ' + t.kw + ' ' + (hi.t || '') + ' ' + (hi.d || '')).toLowerCase();
        return hay.includes(q);
      }
      return true;
    });

    if (profIds.length && !q) {
      list.sort((a, b) => profIds.indexOf(a.id) - profIds.indexOf(b.id));
    } else if (IDOC.activeCat === 'all' && !q) {
      list.sort((a, b) => {
        if (a.id === 'text_to_pdf') return -1;
        if (b.id === 'text_to_pdf') return 1;
        return (IDOC.pinnedTools.includes(b.id) ? 1 : 0) - (IDOC.pinnedTools.includes(a.id) ? 1 : 0);
      });
    }

    const grid = document.getElementById('toolsGrid');
    const noMsg = document.getElementById('noToolsMsg');
    if (noMsg) noMsg.style.display = list.length ? 'none' : 'block';
    const isHi = HUB.lang === 'hi';

    grid.innerHTML = list.map(t => {
      const isPin = IDOC.pinnedTools.includes(t.id);
      const hi = HI_TOOLS[t.id];
      const title = (isHi && hi?.t) ? hi.t : t.title;
      const desc = (isHi && hi?.d) ? hi.d : t.desc;
      const badge = (isHi && hi?.b) ? hi.b : t.badge;
      return `
        <div class="tool-card" data-open="${t.id}">
          <button class="tc-pin ${isPin ? 'pinned' : ''}" data-pin="${t.id}" title="Pin Tool">${isPin ? '★' : '☆'}</button>
          <div class="tc-icon ${t.cls || ''}">${t.ic}</div>
          ${badge ? `<span class="tc-badge ${t.bCls || ''}">${badge}</span>` : ''}
          <div class="tc-title">${title}</div>
          <div class="tc-desc">${desc}</div>
        </div>
      `;
    }).join('');

    grid.querySelectorAll('.tool-card').forEach(card => {
      card.onclick = e => {
        if (e.target.closest('.tc-pin')) return;
        IDOC.openTool(card.dataset.open);
      };
    });
    grid.querySelectorAll('.tc-pin').forEach(btn => {
      btn.onclick = e => {
        e.stopPropagation();
        const id = btn.dataset.pin;
        if (IDOC.pinnedTools.includes(id)) IDOC.pinnedTools = IDOC.pinnedTools.filter(x => x !== id);
        else IDOC.pinnedTools = [...IDOC.pinnedTools, id];
        localStorage.setItem('intradoc_pinned', JSON.stringify(IDOC.pinnedTools));
        enhancedRenderHomeGrid();
      };
    });
  }
  IDOC.setRenderHomeGrid(enhancedRenderHomeGrid);

  // Override openTool to support Text->PDF top card & Lazy-Loaded Pack Tools cleanly
  const _origOpenTool = IDOC.getOpenTool();
  IDOC.setOpenTool(async function (id) {
    const tool = IDOC.TOOLS.find(t => t.id === id);
    if (tool && typeof tool.action === 'function') {
      tool.action();
      return;
    }
    if (tool && tool.pack) {
      IDOC.showToast(HUB.t('Opening ' + tool.title + '...', tool.title + ' खुल रहा है...'));
      const pk = await HUB.loadPack(tool.pack);
      if (pk && typeof pk.open === 'function') {
        calcSec.classList.remove('active');
        document.getElementById('homeView').style.display = 'none';
        document.querySelectorAll('.tool-view').forEach(v => v.classList.remove('active'));
        pk.open(id);
        document.getElementById('homeBtn')?.classList.add('show');
        window.scrollTo({ top: 0, behavior: 'instant' });
        return;
      }
      IDOC.showToast(HUB.t(`Upload packs/${tool.pack}.js in next batch!`, `packs/${tool.pack}.js अगले बैच में अपलोड करें!`));
      return;
    }
    calcSec.classList.remove('active');
    _origOpenTool(id);
  });

  const _origGoHome = IDOC.getGoHome();
  IDOC.setGoHome(function () {
    calcSec.classList.remove('active');
    HUB.section = 'docs';
    document.getElementById('modeTabDocs')?.classList.add('active');
    document.getElementById('modeTabCalc')?.classList.remove('active');
    _origGoHome();
  });
  const hBtn = document.getElementById('homeBtn');
  if (hBtn) hBtn.onclick = () => IDOC.goHome();

  /* ==================== 10. LIVE BILINGUAL EN / HI ENGINE ==================== */
  function setLang(lang) {
    HUB.lang = lang === 'hi' ? 'hi' : 'en';
    localStorage.setItem('intradoc_lang', HUB.lang);
    const sel = document.getElementById('langSelect');
    if (sel) sel.value = HUB.lang;
    IDOC.applyLang(HUB.lang);

    langPill.querySelectorAll('.idoc-lang-btn').forEach(b => b.classList.toggle('active', b.dataset.l === HUB.lang));
    document.querySelectorAll('[data-en][data-hi]').forEach(el => {
      el.textContent = HUB.lang === 'hi' ? el.dataset.hi : el.dataset.en;
    });
    renderProfBar();
    syncAllGuidesLang(HUB.lang);
    enhancedRenderHomeGrid();
    renderQCalc();
    try { window.dispatchEvent(new CustomEvent('intradoc:lang', { detail: HUB.lang })); } catch (_) {}
  }

  langPill.querySelectorAll('.idoc-lang-btn').forEach(b => b.onclick = () => setLang(b.dataset.l));

  // Re-bind search & category clicks to use enhancedRenderHomeGrid
  const srch = document.getElementById('toolSearch');
  if (srch) srch.oninput = enhancedRenderHomeGrid;
  const srchClr = document.getElementById('toolSearchClr');
  if (srchClr) srchClr.onclick = () => { if (srch) srch.value = ''; enhancedRenderHomeGrid(); };
  document.querySelectorAll('#catStrip .cat-pill').forEach(b => b.onclick = () => {
    IDOC.activeCat = b.dataset.cat;
    document.querySelectorAll('#catStrip .cat-pill').forEach(x => x.classList.toggle('active', x === b));
    enhancedRenderHomeGrid();
  });

  // Boot initial bilingual state
  setLang(HUB.lang);
})();
