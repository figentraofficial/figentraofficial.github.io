/* ==========================================================================
   TUBEBEEN — PHASE 1 CORE ENGINE (app.js)
   Zero-Login • 3-Layer/1-Layer • Offline Learn/Speak/Quiz/FSRS • Gemini BYOK
   ========================================================================== */

const DEFAULT_STATE = {
  uiLang: "hi",
  nativeLang: "hi",
  targetLang: "en",
  layerMode: "3", // "3" or "1"
  singleLayerChoice: "l3", // "l2" (native script) or "l3" (target script)
  onboarded: false,
  firstUsedAt: Date.now(),
  xp: 0,
  streakDays: 1,
  trialsDone: 0,
  companionPrompted: false,
  companion: {
    persona: "crush",
    name: "Riya",
    dp: "./boss.png"
  },
  apiKey: "",
  activeBoss: "master",
  savedCards: [], // FSRS revision cards
  chatHistory: [],
  dailyTask: "आज मुझे अपनी सीखने वाली भाषा में बताओ कि तुमने सुबह नाश्ते में क्या खाया!"
};

let state = loadState();
let currentQuizIdx = 0;
let attachedFiles = []; // { mimeType, data, name }
let liveActive = false;
let meterTimer = null;
let meterSeconds = 60;
let meterWords = 0;
let meterPauses = 0;
let meterFillers = 0;
let meterLastSpeech = Date.now();
let meterRec = null;
let shadowLoop = false;

function loadState() {
  try {
    const raw = localStorage.getItem("tubebeen_state_v1");
    if (!raw) return structuredClone(DEFAULT_STATE);
    return { ...structuredClone(DEFAULT_STATE), ...JSON.parse(raw) };
  } catch (e) {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState() {
  try {
    localStorage.setItem("tubebeen_state_v1", JSON.stringify(state));
  } catch (e) {}
}

function esc(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* ==================== SFX (ZERO EXTERNAL FILES, WEB AUDIO API) ==================== */
function playSfx(type) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.connect(g);
    g.connect(ctx.destination);
    if (type === "ok") {
      o.type = "sine";
      o.frequency.setValueAtTime(523.25, ctx.currentTime);
      o.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.14);
      g.gain.setValueAtTime(0.14, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.28);
      o.start();
      o.stop(ctx.currentTime + 0.28);
    } else {
      o.type = "triangle";
      o.frequency.setValueAtTime(340, ctx.currentTime);
      o.frequency.exponentialRampToValueAtTime(280, ctx.currentTime + 0.18);
      g.gain.setValueAtTime(0.1, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
      o.start();
      o.stop(ctx.currentTime + 0.22);
    }
  } catch (e) {}
}

/* ==================== SPEECH (TTS + STT) ==================== */
function speakText(text, langId, rate = 1.0) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  const langObj = LANGUAGES.find((l) => l.id === langId) || LANGUAGES[1];
  u.lang = langObj.bcp47;
  u.rate = rate;
  window.speechSynthesis.speak(u);
}

function getSpeechRecognition() {
  return window.SpeechRecognition || window.webkitSpeechRecognition || null;
}

/* ==================== TOAST & 1.5s CLAPPING MASCOT POPUP ==================== */
let toastT;
function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastT);
  toastT = setTimeout(() => el.classList.remove("show"), 2200);
}

let mascotT;
function popMascot(msg) {
  const box = document.getElementById("mascot-popup");
  document.getElementById("mascot-msg").textContent = msg;
  box.classList.add("show");
  clearTimeout(mascotT);
  mascotT = setTimeout(() => box.classList.remove("show"), 1700);
}

/* ==================== ONBOARDING & LANGUAGE ==================== */
function populateLangSelects() {
  const opts = LANGUAGES.map((l) => `<option value="${l.id}">${l.flag} ${l.name}</option>`).join("");
  ["ob-native", "ob-target"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = opts;
  });
  document.getElementById("ob-native").value = state.nativeLang;
  document.getElementById("ob-target").value = state.targetLang;
}

function finishOnboarding() {
  state.nativeLang = document.getElementById("ob-native").value;
  state.targetLang = document.getElementById("ob-target").value;
  state.onboarded = true;
  saveState();
  document.getElementById("onboarding-modal").classList.add("hidden");
  renderAll();
  popMascot(state.uiLang === "hi" ? "स्वागत है! चलो मज़े से सीखते हैं! 👏" : "Welcome! Let's learn with fun! 👏");
}

function toggleUiLang() {
  state.uiLang = state.uiLang === "hi" ? "en" : "hi";
  saveState();
  applyUiText();
}

function toggleLayerMode() {
  state.layerMode = state.layerMode === "3" ? "1" : "3";
  saveState();
  renderAll();
  showToast(state.layerMode === "3" ? "3-Layer Mode Active" : "1-Layer Simple Mode Active");
}

function applyUiText() {
  const hi = state.uiLang === "hi";
  document.getElementById("btn-ui-lang").textContent = hi ? "हिं / EN" : "EN / हिं";
  document.getElementById("btn-layer-mode").textContent = state.layerMode === "3" ? "3-Layer" : "1-Layer";
  document.getElementById("xp-badge").textContent = `✨ ${state.xp} XP`;
}

/* ==================== NAVIGATION ==================== */
function switchTab(tab) {
  document.querySelectorAll(".tab-view").forEach((v) => v.classList.remove("active"));
  const target = document.getElementById("view-" + tab);
  if (target) target.classList.add("active");
  document.querySelectorAll("[data-tab]").forEach((b) => {
    b.classList.toggle("active", b.getAttribute("data-tab") === tab);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ==================== 1. LEARN TAB (OFFLINE 3-LAYER) ==================== */
function getActivePackKey() {
  const key = `${state.nativeLang}-${state.targetLang}`;
  if (OFFLINE_PACKS[key]) return key;
  return "hi-en";
}

function renderLearn() {
  const key = getActivePackKey();
  const list = OFFLINE_PACKS[key];
  const nat = LANGUAGES.find((l) => l.id === state.nativeLang)?.name || "Hindi";
  const tar = LANGUAGES.find((l) => l.id === state.targetLang)?.name || "English";
  document.getElementById("learn-pair-label").textContent = `${nat} ➔ ${tar}`;

  const wrap = document.getElementById("learn-list");
  wrap.innerHTML = list.map((item) => {
    const saved = state.savedCards.some((c) => c.id === item.id);
    const bodyHtml = state.layerMode === "3"
      ? `<div class="l1">${esc(item.l1)}</div>
         <div class="l2">${esc(item.l2)}</div>
         <div class="l3">${esc(item.l3)}</div>`
      : `<div class="l3">${esc(state.singleLayerChoice === "l2" ? item.l2 : item.l3)}</div>`;

    return `
      <div class="phrase-card">
        <div class="phrase-top">
          <span class="badge">${item.emoji} ${esc(item.cat)}</span>
          <div style="display:flex;gap:6px;">
            <button class="icon-mini" onclick="speakText('${esc(item.l3)}','${state.targetLang}',1.0)" title="Listen">🔊</button>
            <button class="icon-mini" onclick="speakText('${esc(item.l3)}','${state.targetLang}',0.7)" title="Slow 0.7x">🐢</button>
            <button class="icon-mini ${saved ? 'saved' : ''}" onclick="toggleSaveCard('${item.id}')">${saved ? '♥' : '♡'}</button>
          </div>
        </div>
        ${bodyHtml}
        <div class="tip-line">💡 ${esc(item.tip)}</div>
      </div>
    `;
  }).join("");
}

function toggleSaveCard(id) {
  const key = getActivePackKey();
  const item = OFFLINE_PACKS[key].find((x) => x.id === id);
  if (!item) return;
  const idx = state.savedCards.findIndex((c) => c.id === id);
  if (idx >= 0) {
    state.savedCards.splice(idx, 1);
    showToast("Removed from Revision");
  } else {
    state.savedCards.unshift({ ...item, dueAt: Date.now(), intervalDays: 1 });
    showToast("Saved to FSRS Revision ♥");
  }
  saveState();
  renderLearn();
  renderRevision();
}

/* ==================== 2. SPEAK TAB (1-MIN METER + SHADOWING) ==================== */
function startSpeakingMeter() {
  const SR = getSpeechRecognition();
  if (!SR) {
    showToast("Mic browser mein supported nahi hai — Type Practice use karein!");
    return;
  }
  stopSpeakingMeter();
  meterSeconds = 60;
  meterWords = 0;
  meterPauses = 0;
  meterFillers = 0;
  meterLastSpeech = Date.now();
  document.getElementById("meter-transcript").textContent = "Listening... bolna shuru karein!";
  document.getElementById("btn-meter-start").classList.add("hidden");
  document.getElementById("btn-meter-stop").classList.remove("hidden");

  meterRec = new SR();
  meterRec.lang = (LANGUAGES.find((l) => l.id === state.targetLang) || LANGUAGES[1]).bcp47;
  meterRec.continuous = true;
  meterRec.interimResults = true;
  meterRec.onresult = (e) => {
    let txt = "";
    for (let i = 0; i < e.results.length; i++) txt += e.results[i][0].transcript + " ";
    document.getElementById("meter-transcript").textContent = txt.trim();
    const words = txt.trim().split(/\s+/).filter(Boolean);
    meterWords = words.length;
    meterFillers = (txt.toLowerCase().match(/\b(umm|uh|actually|like|matlab)\b/g) || []).length;
    meterLastSpeech = Date.now();
    updateMeterStats();
  };
  meterRec.onerror = () => {};
  meterRec.start();

  meterTimer = setInterval(() => {
    meterSeconds--;
    if (Date.now() - meterLastSpeech > 3000) {
      meterPauses++;
      meterLastSpeech = Date.now();
    }
    document.getElementById("meter-time").textContent = `${meterSeconds}s`;
    updateMeterStats();
    if (meterSeconds <= 0) {
      stopSpeakingMeter();
      state.xp += 30;
      saveState();
      applyUiText();
      playSfx("ok");
      popMascot("शाबाश! 1 मिनट का Speaking Meter पूरा! +30 XP 👏");
    }
  }, 1000);
}

function stopSpeakingMeter() {
  if (meterTimer) clearInterval(meterTimer);
  if (meterRec) { try { meterRec.stop(); } catch (e) {} }
  meterTimer = null;
  document.getElementById("btn-meter-start").classList.remove("hidden");
  document.getElementById("btn-meter-stop").classList.add("hidden");
}

function updateMeterStats() {
  const elapsed = Math.max(1, 60 - meterSeconds);
  const wpm = Math.round((meterWords / elapsed) * 60);
  document.getElementById("meter-wpm").textContent = wpm;
  document.getElementById("meter-pauses").textContent = meterPauses;
  document.getElementById("meter-fillers").textContent = meterFillers;
}

function runShadowing(rate) {
  const list = OFFLINE_PACKS[getActivePackKey()];
  const item = list[0];
  document.getElementById("shadow-text").textContent = `${item.l3} (${item.l2})`;
  speakText(item.l3, state.targetLang, rate);
}

/* ==================== 3. LIVE TUTOR + 3 BOSS PROGRESSION + GEMINI BYOK ==================== */
function getDaysUsed() {
  return Math.floor((Date.now() - state.firstUsedAt) / (1000 * 60 * 60 * 24));
}

function renderBossBar() {
  const days = getDaysUsed();
  const wrap = document.getElementById("boss-bar");
  wrap.innerHTML = BOSS_LEVELS.map((b) => {
    const unlocked = days >= b.unlockDays;
    const active = state.activeBoss === b.id;
    const left = Math.max(0, b.unlockDays - days);
    return `
      <button class="boss-pill ${active ? 'active' : ''} ${!unlocked ? 'locked' : ''}"
        onclick="selectBoss('${b.id}')">
        <img src="${b.img}" alt="${b.name}" onerror="this.src='./icon-192.png'" />
        <div>
          <div class="boss-nm">${b.name} ${!unlocked ? '🔒' : ''}</div>
          <div class="boss-sub">${unlocked ? b.badge : `Unlocks in ${left}d`}</div>
        </div>
      </button>
    `;
  }).join("");
}

function selectBoss(id) {
  const b = BOSS_LEVELS.find((x) => x.id === id);
  if (!b) return;
  const days = getDaysUsed();
  if (days < b.unlockDays) {
    playSfx("err");
    showToast(`${b.name} unlocks after ${b.unlockDays} days of use! (${b.unlockDays - days} days left)`);
    return;
  }
  state.activeBoss = id;
  saveState();
  renderBossBar();
  showToast(`Now talking with ${b.name}!`);
}

function saveApiKey() {
  const val = document.getElementById("gemini-key-input").value.trim();
  state.apiKey = val;
  saveState();
  renderApiStatus();
  showToast(val ? "Free Gemini Key Saved on Your Phone! ✅" : "API Key Cleared");
}

function renderApiStatus() {
  const box = document.getElementById("api-setup-card");
  document.getElementById("gemini-key-input").value = state.apiKey || "";
  if (state.apiKey) {
    box.classList.add("connected");
    document.getElementById("api-status-txt").textContent = "✅ Google Gemini Connected (100% Free BYOK)";
  } else {
    box.classList.remove("connected");
    document.getElementById("api-status-txt").textContent = "🔑 Connect Your Free Google Gemini Key (Zero Cost)";
  }
}

function handleAttachments(files, type) {
  const arr = Array.from(files || []);
  const max = type === "img" ? 5 : 1;
  if (arr.length > max) {
    showToast(type === "img" ? "Max 5 handwritten pages ek baar mein!" : "Max 1 PDF (up to 10 pages)!");
  }
  arr.slice(0, max).forEach((file) => {
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = String(reader.result).split(",")[1];
      attachedFiles.push({ mimeType: file.type || "image/jpeg", data: base64, name: file.name });
      renderAttachChips();
    };
    reader.readAsDataURL(file);
  });
}

function renderAttachChips() {
  document.getElementById("attach-chips").innerHTML = attachedFiles.map((f, i) =>
    `<span class="chip">${esc(f.name)} <button onclick="attachedFiles.splice(${i},1);renderAttachChips()">✕</button></span>`
  ).join("");
}

function buildMasterSystemPrompt() {
  const nat = LANGUAGES.find((l) => l.id === state.nativeLang)?.name || "Hindi";
  const tar = LANGUAGES.find((l) => l.id === state.targetLang)?.name || "English";
  const boss = BOSS_LEVELS.find((b) => b.id === state.activeBoss) || BOSS_LEVELS[0];
  const persona = COMPANION_PERSONAS.find((p) => p.id === state.companion.persona) || COMPANION_PERSONAS[0];

  return `You are ${state.companion.name} (${persona.label}, ${boss.name} level) on TubeBeen Language App.
Tone: ${persona.style} Never scold. Always motivate warmly.
User Native Language: ${nat}. Target Language to teach: ${tar}.
STRICT ZERO-MISTAKE RULE: Double-check grammar, spelling, and natural pronunciation in EVERY language.
ALWAYS reply in this clean 3-Layer format:
1) Meaning (${nat}): ...
2) Pronunciation (in ${nat} script): ...
3) Target (${tar}): ...
Plus 1 short friendly/motivating line (or clean flirty Q&A if Crush/GF/BF mode). Keep replies concise and easy to read.`;
}

async function sendChatMessage(overrideText) {
  const input = document.getElementById("chat-input");
  const text = (overrideText !== undefined ? overrideText : input.value).trim();
  if (!text && !attachedFiles.length) return;
  if (overrideText === undefined) input.value = "";

  state.chatHistory.push({ role: "user", text: text || "[Uploaded Notes/PDF]" });
  renderChat();

  if (!state.apiKey) {
    state.chatHistory.push({
      role: "ai",
      text: "🔑 Live AI Chat ke liye upar apni Free Google Gemini Key paste karein (100% Free, no card needed). Tab tak aap Offline Learn, Speak aur Smart Quiz bina key ke chala sakte hain!"
    });
    renderChat();
    return;
  }

  const parts = [{ text: buildMasterSystemPrompt() + "\n\nUser says: " + (text || "Explain these notes/PDF simply in 3-layer format.") }];
  attachedFiles.forEach((f) => parts.push({ inline_data: { mime_type: f.mimeType, data: f.data } }));
  attachedFiles = [];
  renderAttachChips();

  state.chatHistory.push({ role: "ai", text: "Typing..." });
  renderChat();

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${TUBEBEEN_CONFIG.geminiModel}:generateContent?key=${encodeURIComponent(state.apiKey)}`;
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts }],
        generationConfig: { temperature: 0.35 }
      })
    });
    const data = await res.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "Could not connect. Please check your Gemini API Key.";
    state.chatHistory[state.chatHistory.length - 1].text = reply;
    saveState();
    renderChat();
    if (liveActive) speakText(reply.slice(0, 260), state.targetLang, 1.0);
  } catch (e) {
    state.chatHistory[state.chatHistory.length - 1].text = "Network error. Please try again.";
    renderChat();
  }
}

function renderChat() {
  const box = document.getElementById("chat-messages");
  if (!state.chatHistory.length) {
    box.innerHTML = `<div class="chat-empty">👋 Hi! Main <b>${esc(state.companion.name)}</b> hoon. Kuch bhi likho, voice note bhejo, ya handwritten notes/PDF upload karo!</div>`;
    return;
  }
  box.innerHTML = state.chatHistory.slice(-20).map((m) => `
    <div class="msg ${m.role}">
      <div class="msg-txt">${esc(m.text).replace(/\n/g, "<br>")}</div>
      ${m.role === "ai" ? `<div class="msg-tools">
        <button onclick="speakText(\`${esc(m.text).slice(0,220)}\`, '${state.targetLang}', 1.0)">🔊 Listen</button>
        <button onclick="showToast('Reported for review. Thank you!')">🚩 Report</button>
      </div>` : ""}
    </div>
  `).join("");
  box.scrollTop = box.scrollHeight;
}

function sendVoiceNote() {
  const SR = getSpeechRecognition();
  if (!SR) { showToast("Mic not supported on this browser."); return; }
  const rec = new SR();
  rec.lang = (LANGUAGES.find((l) => l.id === state.nativeLang) || LANGUAGES[0]).bcp47;
  showToast("🎙️ Listening Voice Note...");
  rec.onresult = (e) => {
    const txt = e.results[0][0].transcript;
    sendChatMessage(txt);
  };
  rec.start();
}

function toggleLiveCall() {
  liveActive = !liveActive;
  const bar = document.getElementById("live-call-banner");
  const ring = document.getElementById("live-avatar-ring");
  if (liveActive) {
    bar.classList.remove("hidden");
    ring.classList.add("pulsing");
    sendVoiceNote();
  } else {
    bar.classList.add("hidden");
    ring.classList.remove("pulsing");
    window.speechSynthesis.cancel();
  }
}

/* ==================== 4. SMART 3-LAYER QUIZ & FSRS REVISION ==================== */
function renderQuiz() {
  const qItem = QUIZ_BANK[currentQuizIdx % QUIZ_BANK.length];
  document.getElementById("quiz-emoji").textContent = qItem.emoji;
  document.getElementById("quiz-q").innerHTML = state.layerMode === "3"
    ? `<div class="l1">${esc(qItem.q.l1)}</div><div class="l2">${esc(qItem.q.l2)}</div><div class="l3">${esc(qItem.q.l3)}</div>`
    : `<div class="l1">${esc(qItem.q.l1)}</div>`;

  document.getElementById("quiz-options").innerHTML = qItem.options.map((op, i) => `
    <button class="quiz-opt" onclick="answerQuiz(${i})">
      <div class="opt-letter">${String.fromCharCode(65 + i)}</div>
      <div class="opt-body">
        <div class="l3">${esc(op.l1)}</div>
        ${state.layerMode === "3" ? `<div class="l2">(${esc(op.l2)})</div><div class="l1-sm">${esc(op.l3)}</div>` : ""}
      </div>
      <span class="icon-mini" onclick="event.stopPropagation();speakText('${esc(op.l1)}','${state.targetLang}',1.0)">🔊</span>
    </button>
  `).join("");
}

function answerQuiz(idx) {
  const qItem = QUIZ_BANK[currentQuizIdx % QUIZ_BANK.length];
  const chosen = qItem.options[idx];
  state.trialsDone++;
  if (chosen.ok) {
    state.xp += 25;
    playSfx("ok");
    popMascot("अरे वाह! बिल्कुल सही! +25 XP 👏");
    currentQuizIdx++;
    setTimeout(renderQuiz, 900);
  } else {
    playSfx("err");
    popMascot("बहुत बढ़िया कोशिश की! बस थोड़ा-सा और—इस बार पक्का सही होगा! 👏");
  }
  saveState();
  applyUiText();

  // Day-1 Companion Hook after 2-3 trials
  if (state.trialsDone >= 2 && !state.companionPrompted) {
    state.companionPrompted = true;
    saveState();
    setTimeout(() => openCompanionModal(), 1800);
  }
}

function quizSpeakAnswer() {
  const SR = getSpeechRecognition();
  if (!SR) { showToast("Mic not supported — neeche Type karke jawab dein!"); return; }
  const rec = new SR();
  rec.lang = (LANGUAGES.find((l) => l.id === state.targetLang) || LANGUAGES[1]).bcp47;
  showToast("🎙️ Speak your answer...");
  rec.onresult = (e) => {
    const said = e.results[0][0].transcript.toLowerCase();
    const qItem = QUIZ_BANK[currentQuizIdx % QUIZ_BANK.length];
    const okIdx = qItem.options.findIndex((o) => o.ok);
    if (said.includes(qItem.options[okIdx].l1.toLowerCase().slice(0, 6))) {
      answerQuiz(okIdx);
    } else {
      answerQuiz((okIdx + 1) % qItem.options.length);
    }
  };
  rec.start();
}

function quizTypeAnswer() {
  const val = document.getElementById("quiz-type-input").value.trim().toLowerCase();
  if (!val) return;
  document.getElementById("quiz-type-input").value = "";
  const qItem = QUIZ_BANK[currentQuizIdx % QUIZ_BANK.length];
  const okIdx = qItem.options.findIndex((o) => o.ok);
  if (val.includes(qItem.options[okIdx].l1.toLowerCase().slice(0, 6))) {
    answerQuiz(okIdx);
  } else {
    answerQuiz((okIdx + 1) % qItem.options.length);
  }
}

function renderRevision() {
  const wrap = document.getElementById("revision-list");
  document.getElementById("daily-task-txt").textContent = `${state.companion.name}: "${state.dailyTask}"`;
  if (!state.savedCards.length) {
    wrap.innerHTML = `<div class="empty-box">Learn tab mein kisi bhi vakya par ♡ dabao — woh yahan FSRS Revision mein aa jayega!</div>`;
    return;
  }
  wrap.innerHTML = state.savedCards.map((c, i) => `
    <div class="phrase-card">
      <div class="l1">${esc(c.l1)}</div>
      <div class="l2">${esc(c.l2)}</div>
      <div class="l3">${esc(c.l3)}</div>
      <div style="display:flex;gap:6px;margin-top:8px;">
        <button class="btn-sm" onclick="rateFsrs(${i}, 1)">Hard (1d)</button>
        <button class="btn-sm btn-green" onclick="rateFsrs(${i}, 3)">Good (3d)</button>
        <button class="btn-sm" onclick="rateFsrs(${i}, 7)">Easy (7d)</button>
      </div>
    </div>
  `).join("");
}

function rateFsrs(idx, days) {
  state.savedCards[idx].intervalDays = days;
  state.savedCards[idx].dueAt = Date.now() + days * 86400000;
  state.xp += 10;
  saveState();
  applyUiText();
  playSfx("ok");
  showToast(`Next revision in ${days} days! +10 XP`);
}

/* ==================== COMPANION MODAL (1:1 DP + NAME + PERSONA) ==================== */
function openCompanionModal() {
  document.getElementById("comp-name").value = state.companion.name;
  document.getElementById("comp-persona").innerHTML = COMPANION_PERSONAS.map((p) =>
    `<option value="${p.id}" ${p.id === state.companion.persona ? 'selected' : ''}>${p.label}</option>`
  ).join("");
  document.getElementById("comp-dp-preview").src = state.companion.dp || "./boss.png";
  document.getElementById("companion-modal").classList.remove("hidden");
}

function handleDpUpload(file) {
  if (!file) return;
  const r = new FileReader();
  r.onload = () => {
    state.companion.dp = r.result;
    document.getElementById("comp-dp-preview").src = r.result;
    saveState();
    renderCompanionHeader();
  };
  r.readAsDataURL(file);
}

function saveCompanion() {
  state.companion.name = document.getElementById("comp-name").value.trim() || "Riya";
  state.companion.persona = document.getElementById("comp-persona").value;
  saveState();
  document.getElementById("companion-modal").classList.add("hidden");
  renderCompanionHeader();
  renderRevision();
  popMascot(`${state.companion.name} अब आपका साथी है! ❤️`);
}

function renderCompanionHeader() {
  document.getElementById("header-dp").src = state.companion.dp || "./boss.png";
  document.getElementById("live-avatar-img").src = state.companion.dp || "./boss.png";
  document.getElementById("live-avatar-name").textContent = state.companion.name;
}

/* ==================== SIDE DRAWER ==================== */
function openDrawer() {
  document.getElementById("eco-links").innerHTML = ECOSYSTEM_LINKS.map((a) =>
    `<a class="drawer-link" href="${a.url}"><span>${a.icon}</span><div><b>${a.name}</b><small>${a.desc}</small></div></a>`
  ).join("");
  document.getElementById("soc-links").innerHTML = SOCIAL_LINKS.map((s) =>
    `<a class="soc-pill" href="${s.url}" target="_blank" rel="noopener">${s.icon} ${s.name}</a>`
  ).join("");
  document.getElementById("side-drawer").classList.remove("hidden");
}
function closeDrawer() { document.getElementById("side-drawer").classList.add("hidden"); }

function clearAllData() {
  if (!confirm("Clear all local data and reset TubeBeen?")) return;
  localStorage.removeItem("tubebeen_state_v1");
  location.reload();
}

/* ==================== INIT ==================== */
function renderAll() {
  applyUiText();
  renderLearn();
  renderBossBar();
  renderApiStatus();
  renderChat();
  renderQuiz();
  renderRevision();
  renderCompanionHeader();
}

window.addEventListener("DOMContentLoaded", () => {
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js").catch(() => {});
  populateLangSelects();
  if (!state.onboarded) {
    document.getElementById("onboarding-modal").classList.remove("hidden");
  }
  renderAll();
});
