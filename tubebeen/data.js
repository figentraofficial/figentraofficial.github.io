/* ==========================================================================
   TUBEBEEN — OFFLINE 3-LAYER LANGUAGE PACKS, QUIZ BANK & COMPANION DATA
   ========================================================================== */

const TUBEBEEN_CONFIG = {
  // Jab aapka Hindi/English YouTube guide video ready ho jaye, sirf ye 2 links update kar dena:
  guideVideoHindi: "https://youtube.com/@figentra",
  guideVideoEnglish: "https://youtube.com/@figentra",
  apiKeyUrl: "https://aistudio.google.com/app/apikey",
  geminiModel: "gemini-2.5-flash"
};

const LANGUAGES = [
  { id: "hi", name: "Hindi (हिन्दी)", flag: "🇮🇳", bcp47: "hi-IN" },
  { id: "en", name: "English (अंग्रेज़ी)", flag: "🇬🇧", bcp47: "en-US" },
  { id: "bn", name: "Bengali (বাংলা)", flag: "🇮🇳", bcp47: "bn-IN" },
  { id: "bho", name: "Bhojpuri (भोजपुरी)", flag: "🇮🇳", bcp47: "hi-IN" },
  { id: "es", name: "Spanish (Español)", flag: "🇪🇸", bcp47: "es-ES" },
  { id: "ja", name: "Japanese (日本語)", flag: "🇯🇵", bcp47: "ja-JP" },
  { id: "fr", name: "French (Français)", flag: "🇫🇷", bcp47: "fr-FR" },
  { id: "ar", name: "Arabic (العربية)", flag: "🇸🇦", bcp47: "ar-SA" },
  { id: "ta", name: "Tamil (தமிழ்)", flag: "🇮🇳", bcp47: "ta-IN" },
  { id: "te", name: "Telugu (తెలుగు)", flag: "🇮🇳", bcp47: "te-IN" },
  { id: "mr", name: "Marathi (मराठी)", flag: "🇮🇳", bcp47: "mr-IN" },
  { id: "gu", name: "Gujarati (ગુજરાતી)", flag: "🇮🇳", bcp47: "gu-IN" },
  { id: "pa", name: "Punjabi (ਪੰਜਾਬੀ)", flag: "🇮🇳", bcp47: "pa-IN" },
  { id: "sat", name: "Santhali (संथाली)", flag: "🇮🇳", bcp47: "hi-IN" }
];

/* 4 Offline Starter Packs (Work 100% Without API Key) */
const OFFLINE_PACKS = {
  "hi-en": [
    { id: "he1", emoji: "🍛", cat: "Daily", l1: "मैं खाना खा रहा हूँ।", l2: "आई एम ईटिंग फूड।", l3: "I am eating food.", tip: "Natural English: 'I'm having food' bhi bol sakte hain." },
    { id: "he2", emoji: "👋", cat: "Daily", l1: "आप कैसे हैं?", l2: "हाउ आर यू?", l3: "How are you?", tip: "Friends se: 'How's it going?' aur zyada natural lagta hai." },
    { id: "he3", emoji: "🙏", cat: "Desi Fix", l1: "मेरा नाम राहुल है।", l2: "आई एम राहुल।", l3: "I am Rahul.", tip: "Indianism Fix: 'Myself Rahul' galat hai, hamesha 'I am Rahul' bolein." },
    { id: "he4", emoji: "💼", cat: "Office", l1: "क्या आप मुझे रिप्लाई कर सकते हैं?", l2: "कुड यू प्लीज़ रिप्लाई?", l3: "Could you please reply?", tip: "Indianism Fix: 'Revert back' ki jagah 'Reply' bolein." },
    { id: "he5", emoji: "🚗", cat: "Travel", l1: "स्टेशन जाने का कितना किराया है?", l2: "हाउ मच टू द स्टेशन?", l3: "How much to the station?", tip: "Short, polite aur har jagah samajh aane wala." },
    { id: "he6", emoji: "❤️", cat: "Flirty", l1: "आज तुम बहुत अच्छी लग रही हो।", l2: "यू लुक अमेज़िंग टुडे।", l3: "You look amazing today.", tip: "Pyara aur respectful compliment." },
    { id: "he7", emoji: "🥭", cat: "Food", l1: "मुझे मीठे आम बहुत पसंद हैं।", l2: "आई लव स्वीट मैंगोज़।", l3: "I love sweet mangoes.", tip: "Fruits & Daily life vocabulary." },
    { id: "he8", emoji: "⏰", cat: "Daily", l1: "मैं 5 मिनट में पहुँच रहा हूँ।", l2: "आई विल बी देयर इन फाइव मिनट्स।", l3: "I'll be there in 5 minutes.", tip: "Phone call par sabse zyada use hone wala vakya." }
  ],
  "hi-bn": [
    { id: "hb1", emoji: "🏠", cat: "Daily", l1: "मैं घर जा रहा हूँ।", l2: "आमी बाड़ी जाच्छी।", l3: "Aami baari jacchi.", tip: "Bengali mein 'घर' ko 'Baari' bolte hain." },
    { id: "hb2", emoji: "👋", cat: "Daily", l1: "तुम कैसे हो?", l2: "तुमी क्यामोन आछो?", l3: "Tumi kemon acho?", tip: "Badon ke liye 'Aapni kemon aachen?' bolein." },
    { id: "hb3", emoji: "🤷", cat: "Daily", l1: "मुझे नहीं पता।", l2: "आमी जानी ना।", l3: "Aami jaani na.", tip: "Rozmarra mein sabse zyada kaam aane wala." },
    { id: "hb4", emoji: "💧", cat: "Food", l1: "मैं पानी पी रहा हूँ।", l2: "आमी जोल खाच्छी।", l3: "Aami jol khaachhi.", tip: "Desi Bangla tip: Paani peene ko bhi 'Khaawa' (खाना) bolte hain!" },
    { id: "hb5", emoji: "👍", cat: "Daily", l1: "बहुत अच्छा है।", l2: "खूबी भालो।", l3: "Khubi bhalo.", tip: "Taareef karne ke liye best." },
    { id: "hb6", emoji: "❤️", cat: "Flirty", l1: "मैं तुमसे प्यार करता हूँ।", l2: "आमी तोमाके भालोबाशी।", l3: "Aami tomake bhalobashi.", tip: "Bengali ka sabse pyara dialogue." }
  ],
  "en-es": [
    { id: "es1", emoji: "👋", cat: "Daily", l1: "Hello, how are you?", l2: "ओला, कोमो एस्तास?", l3: "Hola, ¿cómo estás?", tip: "Spanish mein 'H' silent hota hai — 'Ola' bolein." },
    { id: "es2", emoji: "🍛", cat: "Food", l1: "I am eating food.", l2: "एस्तोय कोमिएन्दो कोमिदा।", l3: "Estoy comiendo comida.", tip: "Restaurant ya ghar dono jagah useful." },
    { id: "es3", emoji: "🙏", cat: "Daily", l1: "Thank you very much.", l2: "मुचास ग्रासियास।", l3: "Muchas gracias.", tip: "Polite aur friendly." },
    { id: "es4", emoji: "❤️", cat: "Flirty", l1: "You look very nice today.", l2: "ते वेस मुय बिएन ओय।", l3: "Te ves muy bien hoy.", tip: "Clean, warm compliment." },
    { id: "es5", emoji: "☕", cat: "Travel", l1: "One coffee, please.", l2: "उन काफ़े, पोर फ़ावोर।", l3: "Un café, por favor.", tip: "Cafe order karne ka sabse aasan tareeka." }
  ],
  "bho-en": [
    { id: "be1", emoji: "👋", cat: "Daily", l1: "का हाल बा?", l2: "हाउ आर यू?", l3: "How are you?", tip: "Bhojpuri se seedha natural English!" },
    { id: "be2", emoji: "🍛", cat: "Daily", l1: "हम खाना खात बानी।", l2: "आई एम ईटिंग फूड।", l3: "I am eating food.", tip: "Rozana bolne wala vakya." },
    { id: "be3", emoji: "🏠", cat: "Daily", l1: "हम घरे जात बानी।", l2: "आई एम गोइंग होम।", l3: "I am going home.", tip: "'Going to home' nahi, seedha 'Going home' bolein." },
    { id: "be4", emoji: "🙏", cat: "Daily", l1: "हमरा नईखे पता।", l2: "आई डोंट नो।", l3: "I don't know.", tip: "Short aur bilkul sahi." },
    { id: "be5", emoji: "🤝", cat: "Daily", l1: "तोहार नाम का ह?", l2: "व्हाट इज़ योर नेम?", l3: "What is your name?", tip: "'Good name' ki jagah seedha 'Your name' bolein." }
  ]
};

/* Smart 3-Layer Quiz Bank (Question + All 3 Options in 3-Layer) */
const QUIZ_BANK = [
  {
    pack: "hi-en",
    emoji: "🍛",
    q: { l1: "मैं खाना खा रहा हूँ", l2: "Main khaana kha raha hoon", l3: "Translate to English" },
    options: [
      { l1: "I am eating food", l2: "आई एम ईटिंग फूड", l3: "मैं खाना खा रहा हूँ", ok: true },
      { l1: "I eat food", l2: "आई ईट फूड", l3: "मैं खाना खाता हूँ", ok: false },
      { l1: "I eating food", l2: "आई ईटिंग फूड", l3: "व्याकरण गलत है (am छूटा)", ok: false }
    ]
  },
  {
    pack: "hi-en",
    emoji: "👋",
    q: { l1: "मेरा नाम राहुल है", l2: "Mera naam Rahul hai", l3: "Correct Natural English" },
    options: [
      { l1: "Myself Rahul", l2: "माईसेल्फ राहुल", l3: "गलत Indianism है", ok: false },
      { l1: "I am Rahul", l2: "आई एम राहुल", l3: "मैं राहुल हूँ (बिल्कुल सही)", ok: true },
      { l1: "Me Rahul is", l2: "मी राहुल इज़", l3: "व्याकरण गलत है", ok: false }
    ]
  },
  {
    pack: "hi-bn",
    emoji: "🏠",
    q: { l1: "मैं घर जा रहा हूँ", l2: "Main ghar ja raha hoon", l3: "Translate to Bengali" },
    options: [
      { l1: "Aami baari jacchi", l2: "आमी बाड़ी जाच्छी", l3: "मैं घर जा रहा हूँ", ok: true },
      { l1: "Aami jaani na", l2: "आमी जानी ना", l3: "मुझे नहीं पता", ok: false },
      { l1: "Khubi bhalo", l2: "खूबी भालो", l3: "बहुत अच्छा है", ok: false }
    ]
  },
  {
    pack: "en-es",
    emoji: "🙏",
    q: { l1: "Thank you very much", l2: "बहुत बहुत धन्यवाद", l3: "Translate to Spanish" },
    options: [
      { l1: "Hola amigo", l2: "ओला अमीगो", l3: "हेलो दोस्त", ok: false },
      { l1: "Muchas gracias", l2: "मुचास ग्रासियास", l3: "बहुत बहुत धन्यवाद", ok: true },
      { l1: "Por favor", l2: "पोर फ़ावोर", l3: "कृपया (Please)", ok: false }
    ]
  },
  {
    pack: "bho-en",
    emoji: "🏠",
    q: { l1: "हम घरे जात बानी", l2: "Hum ghare jaat baani", l3: "Translate to English" },
    options: [
      { l1: "I am going home", l2: "आई एम गोइंग होम", l3: "मैं घर जा रहा हूँ", ok: true },
      { l1: "I am going to home", l2: "आई एम गोइंग टू होम", l3: "'home' से पहले 'to' नहीं लगता", ok: false },
      { l1: "I home go", l2: "आई होम गो", l3: "क्रम गलत है", ok: false }
    ]
  }
];

/* 3 Boss Call Progression (Day 1 -> 7 Days -> 30 Days) */
const BOSS_LEVELS = [
  {
    id: "master",
    name: "Master",
    badge: "Level 1 • Beginner",
    img: "./master.png",
    unlockDays: 0,
    color: "#94a3b8",
    desc: "Easy & slow daily practice. Unlocked from Day 1."
  },
  {
    id: "grandmaster",
    name: "Grand Master",
    badge: "Level 2 • Intermediate",
    img: "./grandmaster.png",
    unlockDays: 7,
    color: "#ef4444",
    desc: "Real conversations & speed boost. Unlocks after 1 Week (7 days)."
  },
  {
    id: "boss",
    name: "Boss",
    badge: "Level 3 • Main Pro",
    img: "./boss.png",
    unlockDays: 30,
    color: "#00d084",
    desc: "Fluent, fast & pro-level mastery. Unlocks after 1 Month (30 days)."
  }
];

/* Companion Personalities */
const COMPANION_PERSONAS = [
  { id: "crush", label: "💘 Crush / Flirty", defaultName: "Riya", style: "Playful, warm, clean light-flirty tone. Teaches romantic & friendly sentences as fun Q&A." },
  { id: "gf", label: "❤️ Girlfriend", defaultName: "Ananya", style: "Caring, affectionate, playful girlfriend tone. Motivates with love and cute compliments." },
  { id: "bf", label: "💙 Boyfriend", defaultName: "Aarav", style: "Supportive, charming, playful boyfriend tone. Encourages daily practice warmly." },
  { id: "bestie", label: "🤝 Bestie / Bestu", defaultName: "Kabir", style: "Fun, energetic best-friend tone with casual jokes and high motivation." },
  { id: "teacher", label: "🌟 Loving Teacher", defaultName: "Meera", style: "Super kind, patient, friendly mentor. Never scolds, always simplifies." },
  { id: "family", label: "🏡 Family (Mummy/Papa)", defaultName: "Maa", style: "Warm, encouraging family tone full of care and pride." },
  { id: "boss_mentor", label: "🚀 Advanced Mentor", defaultName: "Boss", style: "Sharp, confident, practical career & fluency coach." }
];

/* Sister Apps & Social Links */
const ECOSYSTEM_LINKS = [
  { name: "FIGENTRA Super App", desc: "Comics, Prompts & Hub", url: "../", icon: "🚀" },
  { name: "Varnovya: Chakravyuh", desc: "3D Open-World Action", url: "../chakravyuh/", icon: "⚔️" },
  { name: "Varnovya: AstraGuard", desc: "3D Endless Runner", url: "../astraguard/", icon: "🛡️" },
  { name: "IntraEdit", desc: "Zero-Watermark Video Editor", url: "../intraedit/", icon: "🎬" },
  { name: "IntraGraphic", desc: "Thumbnail & Poster Studio", url: "../intragraphic/", icon: "🎨" },
  { name: "IntraDoc", desc: "Offline PDF & Doc Tool", url: "../intradoc/", icon: "📄" }
];

const SOCIAL_LINKS = [
  { name: "YouTube", url: "https://youtube.com/@figentra", icon: "▶️" },
  { name: "Instagram", url: "https://www.instagram.com/figentraofficial", icon: "📸" },
  { name: "Facebook", url: "https://www.facebook.com/share/1GDNYeDYeW/", icon: "📘" },
  { name: "Telegram", url: "https://t.me/figentra", icon: "✈️" },
  { name: "WhatsApp", url: "https://whatsapp.com/channel/0029Vb78QDjCMY0H5CzCan2C", icon: "💬" }
];
