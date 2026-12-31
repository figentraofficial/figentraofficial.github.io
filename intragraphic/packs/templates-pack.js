/* IntraGraphic Pack 5 — templates-pack.js
 * 780+ Fully Editable Multi-Layer Templates (Zero-Distortion Smart Auto-Resize)
 * 10 Studio Categories (75-85+ each): Thumbnails, Business/Grocery, News Desk, Global Wedding Cards,
 *   Birthday Studio (Auto-Calendar & Collage), Shayari Studio (720+ Unique Shayaris — 120/Topic),
 *   ID Cards (Front + Back 2-Page), DP/Highlights/Social Kit, Photo Edit Templates, Book Covers & Festivals
 * Universal Search, Favorites (❤️), Recent (🕒), Quick Ratio Switcher, 1-Tap Photo Replace, GO TO TOP
 */
(() => {
  'use strict';
  const IG = window.IG;
  const HUB = window.IG_HUB;
  if (!IG || !HUB) return;

  /* ==================== 1. STYLES ==================== */
  const tplStyle = document.createElement('style');
  tplStyle.textContent = `
    .tp-grid-wrap { position:relative; max-height:210px; overflow-y:auto; padding-right:2px; }
    .tp-grid { display:grid; grid-template-columns:repeat(2,1fr); gap:8px; }
    .tp-card { position:relative; background:#1E293B; border:1px solid #334155; border-radius:11px; padding:5px; cursor:pointer; display:flex; flex-direction:column; gap:4px; }
    .tp-card:active { border-color:#F97316; transform:scale(0.985); }
    .tp-prev { width:100%; aspect-ratio:16/10; border-radius:8px; position:relative; overflow:hidden; display:flex; flex-direction:column; align-items:center; justify-content:center; padding:6px; text-align:center; }
    .tp-badge { position:absolute; top:4px; left:4px; background:rgba(15,23,42,0.82); color:#FACC15; font-size:8.5px; font-weight:800; padding:2px 5px; border-radius:5px; }
    .tp-nm { font-size:10.5px; font-weight:700; color:#F8FAFC; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; padding:0 2px; }
    .tp-sub { font-size:9px; color:#94A3B8; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; padding:0 2px; }
    .tp-shayari-card { background:#1E293B; border:1px solid #334155; border-radius:10px; padding:8px 10px; margin-bottom:6px; }
    .tp-shayari-txt { font-size:12px; color:#F8FAFC; line-height:1.45; white-space:pre-line; margin-bottom:6px; }
  `;
  document.head.appendChild(tplStyle);

  /* ==================== 2. 720 UNIQUE HINDI SHAYARIS (120 PER TOPIC × 6 TOPICS) ==================== */
  const SHAYARI_TOPICS = [
    { id: 'love', label: 'Love / Romantic (120)' },
    { id: 'sad', label: 'Sad / Dard (120)' },
    { id: 'attitude', label: 'Attitude / Swag (120)' },
    { id: 'motivation', label: 'Motivation (120)' },
    { id: 'dosti', label: 'Dosti / Yaari (120)' },
    { id: 'festival', label: 'Shaadi / Festival (120)' }
  ];
  const SHAYARI_BASE = {"love": ["तेरी मुस्कान से रोशन है मेरी हर सुबह,\nतुम साथ हो तो हर लम्हा लगता है दुआ।", "दिल की हर धड़कन में बस तेरा ही नाम है,\nतेरे बिना ये ज़िंदगी अधूरी सी शाम है।", "आँखों में तेरी तस्वीर बसा कर रखा है,\nहर ख्वाब को हमने तुझसे सजा कर रखा है।", "मोहब्बत लफ़्ज़ों की मोहताज नहीं होती,\nये वो एहसास है जो खामोशी में भी बोलती है।", "तुम मिले तो लगा जैसे जहाँ मिल गया,\nभटके हुए मुसाफ़िर को आसमाँ मिल गया।", "तेरा हाथ थाम कर चलना है उम्र भर,\nहर मोड़ पर बस तेरा ही साथ रहे हर पहर।", "चाँद भी शर्मा जाए तेरी सादगी देखकर,\nतारे भी झुक जाएं तेरी हँसी देखकर।", "इश्क़ वो नहीं जो दुनिया को दिखाया जाए,\nइश्क़ वो है जो रूह से निभाया जाए।", "तेरी एक झलक से सुकून मिल जाता है,\nथका हुआ दिल फिर से खिल जाता है।", "हर दुआ में बस तेरी खुशी माँगी है,\nतेरे नाम से ही अपनी ज़िंदगी बाँधी है।", "तुम पास हो तो वक्त ठहर सा जाता है,\nतेरे बिना हर पल अधूरा सा जाता है।", "तेरी बातों में जो मिठास घुली है,\nउसी से मेरी हर शाम सजी है।", "नज़रें मिलें तो दिल की बात हो जाए,\nबिन कहे ही मुलाक़ात हो जाए।", "तू मेरी सुबह की पहली किरण है,\nतू ही मेरे दिल का सबसे प्यारा चमन है।", "जब से तुम ज़िंदगी में आए हो,\nहर ग़म को हँसी में बदल लाए हो।", "तुझसे जुड़कर ही खुद को पाया है,\nतेरे प्यार ने जीना सिखाया है।", "तेरा नाम लबों पर आते ही चेहरे पे नूर आ जाता है,\nतू दूर हो कर भी दिल के सबसे पास आ जाता है।", "साँसों की तरह ज़रूरी हो गए हो तुम,\nमेरी हर कहानी की पूरी हो गए हो तुम।", "इश्क़ में तेरे हम कुछ यूँ खो गए,\nसारे जहाँ से बेखबर तेरे हो गए।", "तेरे बिना ये शहर सूना लगता है,\nतेरे साथ हर रास्ता सुहाना लगता है।"], "sad": ["खामोशी बहुत कुछ कह जाती है,\nजब दिल की बात दिल में ही रह जाती है।", "मुस्कुराहट के पीछे कितने दर्द छुपे हैं,\nये बात हर कोई कहाँ समझ पाता है।", "वक्त के साथ सब बदल जाते हैं,\nकल जो अपने थे आज अजनबी बन जाते हैं।", "टूटे हुए दिल की आवाज़ नहीं होती,\nपर उसकी तकलीफ़ हर साँस में होती है।", "कुछ लोग ज़िंदगी में सबक बनकर आते हैं,\nहँसाते कम हैं और रुलाकर चले जाते हैं।", "हमने चाहा था जिसे जान से भी ज़्यादा,\nउसी ने तोड़ दिया हर एक वादा।", "अकेले चलना अब आदत सी बन गई है,\nभीड़ में भी तन्हाई साथ चलती है।", "आँसू पोछने वाला जब कोई न हो,\nतो इंसान खुद ही पत्थर बन जाता है।", "यादें बहुत सताती हैं रात के सन्नाटे में,\nजब कोई अपना दूर चला जाता है।", "दिल भर आया है पर रो नहीं सकते,\nजो खो गया उसे फिर पा नहीं सकते।", "सपने टूटते हैं तो शोर नहीं होता,\nबस अंदर ही अंदर इंसान बिखर जाता है।", "हमने हर रिश्ता दिल से निभाया था,\nशायद इसीलिए सबसे ज़्यादा दर्द पाया था।", "अब किसी से कोई गिला नहीं रहा,\nजो चाहा था वो कभी मिला नहीं रहा।", "चुप रहना ही बेहतर समझ लिया हमने,\nक्योंकि समझाने से कोई अपना नहीं होता।", "ज़ख्म गहरे हैं पर दिखाते नहीं,\nहम टूट कर भी किसी को बताते नहीं।", "वक्त ने ऐसा मोड़ दिखाया,\nजिसे सबसे ज़्यादा चाहा वही पराया।", "कभी-कभी खामोश हो जाना ही ठीक है,\nक्योंकि हर किसी को दर्द की कद्र नहीं होती।", "भीगी पलकों के साथ मुस्कुराना सीख लिया,\nहमने अपना ग़म खुद से छुपाना सीख लिया।", "कुछ अधूरे ख्वाब आज भी जगाते हैं,\nबीते हुए पल बहुत याद आते हैं।", "भरोसा टूट जाए तो रिश्ता सिर्फ़ नाम का रह जाता है,\nइंसान साथ होकर भी बहुत दूर चला जाता है।"], "attitude": ["हम अपने अंदाज़ में जीते हैं,\nलोगों की सोच से हमारी पहचान नहीं बदलती।", "खामोश हूँ तो कमज़ोर मत समझना,\nतूफ़ान आने से पहले समंदर भी शांत रहता है।", "हमारी बराबरी करने के लिए वक्त नहीं,\nजिगरा और काबिलियत दोनों चाहिए।", "नज़रिया बदलो जनाब, नज़ारे बदल जाएंगे,\nहम वो नहीं जो किसी के इशारों पर चल जाएं।", "इज्ज़त दोगे तो इज्ज़त पाओगे,\nअकड़ दिखाओगे तो रास्ते से हटाए जाओगे।", "हमारा नाम ही काफी है पहचान के लिए,\nहमें किसी की सिफारिश की ज़रूरत नहीं।", "शेर की खामोशी को उसकी हार मत समझो,\nवो बस सही मौके का इंतज़ार करता है।", "भीड़ का हिस्सा नहीं, भीड़ की वजह बनो,\nअपनी कहानी खुद अपने दम पर लिखो।", "जो हमें पसंद करते हैं उनके दिल में रहते हैं,\nजो जलते हैं उनके दिमाग में रहते हैं।", "मेहनत इतनी खामोशी से करो,\nकि तुम्हारी कामयाबी शोर मचा दे।", "हम वो खेल नहीं खेलते जहाँ जीतना तय हो,\nहम वहाँ उतरते हैं जहाँ हारना मना हो।", "अपनी कीमत खुद तय करनी पड़ती है,\nवरना दुनिया मुफ्त में भी सौदा कर लेती है।", "रास्ता खुद बनाना सीख लिया है हमने,\nअब किसी के सहारे की आदत नहीं रही।", "हमारी सादगी को हमारी कमज़ोरी मत समझो,\nवक्त आने पर जवाब भी शाही देते हैं।", "ज़िंदगी अपनी शर्तों पर जीनी चाहिए,\nदूसरों के हिसाब से तो कठपुतलियाँ नाचती हैं।", "जीत का मज़ा तब है जब सब तुम्हारे हारने का इंतज़ार कर रहे हों।", "हम बदलते नहीं, बस वक्त के साथ और बेहतर बनते जाते हैं।", "अकेले चलने का हौसला रखो,\nकाफ़िला एक दिन खुद पीछे चलेगा।", "ताज पहनने से कोई राजा नहीं बनता,\nअसली बादशाह वो है जो दिलों पर राज करे।", "कम बोलो और बड़ा करके दिखाओ,\nयही असली पहचान है।"], "motivation": ["सपने वो नहीं जो नींद में आते हैं,\nसपने वो हैं जो तुम्हें सोने न दें।", "हर बड़ी कामयाबी की शुरुआत,\nएक छोटे से मजबूत कदम से होती है।", "गिरकर उठना ही असली जीत है,\nरुक जाना कभी मंज़िल नहीं होता।", "आज की मेहनत कल की पहचान बनेगी,\nबस खुद पर भरोसा कायम रखो।", "मुश्किलें उसी के रास्ते में आती हैं,\nजो बड़ी मंज़िल की तरफ़ बढ़ता है।", "वक्त सबको मिलता है ज़िंदगी बदलने के लिए,\nपर ज़िंदगी दोबारा नहीं मिलती वक्त बदलने के लिए।", "असफलता अंत नहीं, बल्कि बेहतर शुरुआत का सबक है।", "जितना बड़ा संघर्ष होगा,\nजीत उतनी ही शानदार होगी।", "खुद को इतना काबिल बनाओ,\nकि कामयाबी खुद तुम्हारा पता पूछे।", "बहाने छोड़ो और काम शुरू करो,\nकल कभी नहीं आता, जो करना है आज करो।", "पसीने की स्याही से जो लिखते हैं इरादे,\nउनके मुकद्दर के पन्ने कभी कोरे नहीं होते।", "हौसले बुलंद हों तो पत्थर भी रास्ता छोड़ देते हैं।", "छोटे-छोटे रोज़ के प्रयास ही एक दिन बड़ा इतिहास रचते हैं।", "दूसरों से तुलना छोड़ो,\nबस कल से बेहतर आज बनो।", "अगर रास्ता कठिन है तो समझ लो,\nतुम सही दिशा में आगे बढ़ रहे हो।", "अँधेरा कितना भी गहरा हो,\nएक छोटा सा दीया उसे हराने के लिए काफी है।", "किस्मत के भरोसे मत बैठो,\nअपनी मेहनत से खुद की तक़दीर लिखो।", "डर के आगे ही असली जीत का दरवाज़ा खुलता है।", "धीमे चलो पर लगातार चलो,\nमंज़िल ज़रूर कदम चूमेगी।", "जब इरादा पक्का हो तो कोई भी पहाड़ छोटा लगने लगता है।"], "dosti": ["दोस्ती वो रिश्ता है जो खून से नहीं,\nदिल से निभाया जाता है।", "सच्चा दोस्त वही है जो मुसीबत में साये की तरह साथ खड़ा रहे।", "लाखों की भीड़ में बस एक सच्चा यार काफी है,\nज़िंदगी को खूबसूरत बनाने के लिए।", "दोस्ती में कोई शर्त नहीं होती,\nबस एक आवाज़ पर हाज़िर होने का वादा होता है।", "वक्त बदल जाए पर यारी पुरानी ही रहती है,\nसच्चे दोस्तों की बात ही निराली रहती है।", "हँसते चेहरों के पीछे जो दर्द पढ़ ले,\nवही असली दोस्त कहलाता है।", "चाय की चुस्की और यारों की महफ़िल,\nइससे बड़ी दौलत और क्या होगी।", "दोस्त कम हों पर ऐसे हों,\nजो हर हाल में तुम्हारा हाथ न छोड़ें।", "यारी हमारी नाम की नहीं,\nबुरे वक्त में काम आने की पहचान है।", "दूर रहकर भी जो दिल के सबसे करीब रहे,\nउसी को सच्चा दोस्त कहते हैं।", "ख़ुशियाँ दोगुनी और ग़म आधे हो जाते हैं,\nजब सच्चे दोस्त साथ बैठ जाते हैं।", "रिश्ते तो बहुत बनते हैं ज़िंदगी में,\nपर यारी जैसा सुकून कहीं नहीं मिलता।", "दोस्ती किताब की तरह होती है,\nजितनी पुरानी हो उतनी कीमती होती है।", "एक सच्चा दोस्त सौ रिश्तेदारों के बराबर होता है।", "जिंदगी की सबसे खूबसूरत यादें,\nदोस्तों के साथ बिताए पलों से बनती हैं।", "जब पूरी दुनिया साथ छोड़ दे,\nतब जो कंधे पर हाथ रखे वही यार है।", "दोस्ती में गिला-शिकवा पल भर का होता है,\nअपनापन उम्र भर का होता है।", "हर मोड़ पर साथ देने वाले यार,\nकिस्मत वालों को ही मिलते हैं।", "मुस्कुराने की वजह बन जाते हैं दोस्त,\nज़िंदगी को जश्न बना जाते हैं दोस्त।", "ना कोई दिखावा, ना कोई हिसाब,\nसच्ची दोस्ती होती है सबसे लाजवाब।"], "festival": ["शुभ विवाह के इस पावन अवसर पर,\nनवदम्पति को खुशियों और समृद्धि की हार्दिक शुभकामनाएं।", "सात फेरों का यह पवित्र बंधन,\nजीवन भर प्रेम और विश्वास से महकता रहे।", "जन्मदिन की ढेरों शुभकामनाएं!\nआपका हर नया साल नई ऊँचाइयाँ और खुशियाँ लेकर आए।", "दीयों की रोशनी से जगमगाए आपका आँगन,\nसुख, शांति और समृद्धि से भरा रहे आपका जीवन।", "रंगों का यह प्यारा त्योहार,\nआपके जीवन में खुशियों के हज़ारों रंग भर दे।", "ईद का चाँद लाए आपके जीवन में अमन, सुकून और बेशुमार खुशियाँ।", "नया साल लाए नई उम्मीदें, नए सपने और हर कदम पर सफलता।", "शादी की सालगिरह मुबारक हो!\nआपकी जोड़ी यूँ ही सलामत और खुशहाल रहे।", "माँ दुर्गा की कृपा से आपके जीवन में हर कार्य सिद्ध हो,\nनवरात्रि की हार्दिक शुभकामनाएं।", "महादेव की असीम कृपा आप और आपके परिवार पर सदा बनी रहे,\nहर हर महादेव!", "देश की आज़ादी और तिरंगे के सम्मान को नमन,\nस्वतंत्रता दिवस की हार्दिक शुभकामनाएं।", "गणतंत्र दिवस के पावन पर्व पर सभी देशवासियों को हार्दिक बधाई,\nजय हिन्द!", "क्रिसमस का यह त्योहार आपके घर में प्रेम, शांति और नई खुशियाँ लाए।", "गुरुपर्व के पावन अवसर पर वाहेगुरु जी की मेहर सदा आप पर बनी रहे।", "रक्षाबंधन का यह पवित्र धागा,\nभाई-बहन के अटूट स्नेह को सदा मजबूत रखे।", "मकर संक्रांति और लोहड़ी की लख-लख बधाइयाँ,\nमिठास और खुशहाली बनी रहे।", "श्री कृष्ण जन्माष्टमी की हार्दिक शुभकामनाएं,\nकान्हा आपके जीवन में सदा आनंद बरसाएं।", "गणेश चतुर्थी के शुभ अवसर पर विघ्नहर्ता आपके सभी संकट दूर करें।", "विजयादशमी पर बुराई पर अच्छाई की जीत हो,\nआपको दशहरे की मंगल शुभकामनाएं।", "ईश्वर आपकी हर मनोकामना पूर्ण करे और परिवार में सदा खुशहाली रहे।"]};
  const SHAYARI_L1 = {"love": ["तेरे नाम से ही मेरी सुबह मुस्कुराती है,", "जब तू सामने हो तो दुनिया थम सी जाती है,", "तेरी एक हँसी पे दिल हार बैठे हैं हम,", "चाँदनी रातों में बस तेरा ख्याल आता है,", "मेरी हर कहानी का सबसे हसीन पन्ना हो तुम,", "तेरे साथ बिताया हर लम्हा जन्नत सा है,", "तेरी आँखों की गहराई में सुकून मिलता है,", "दिल के हर कोने में तेरी ही खुशबू बसी है,", "बिन बोले ही तू मेरे दिल की बात समझ लेता है,", "तेरे प्यार ने मेरी ज़िंदगी को नया रंग दिया है,"], "sad": ["दिल की बात जुबाँ पर लाते-लाते रुक गए,", "रात के सन्नाटे में तेरी यादें फिर जाग उठीं,", "जिन्हें अपना माना था वही दूर हो गए,", "मुस्कुराते चेहरे के पीछे समंदर सा दर्द है,", "वक्त ने सब छीन लिया पर यादें रह गईं,", "खामोश आँखों में अनकही कहानियाँ छुपी हैं,", "जिस मोड़ पर साथ छूटा वहीं ठहर से गए,", "कुछ रिश्ते टूटकर भी दिल से नहीं जाते,", "भीड़ में रहकर भी खुद को तन्हा पाया,", "उम्मीदों का शहर एक पल में वीरान हो गया,"], "attitude": ["हम अपनी पहचान खुद अपने काम से बनाते हैं,", "वक्त कितना भी कठिन हो, हौसला नहीं झुकता,", "हमारी खामोशी को हमारी हार मत समझना,", "शेर कभी भीड़ के साथ नहीं चला करता,", "जो सामने से वार करे हम उसी का सम्मान करते हैं,", "अपनी शर्तों पर जीने का मज़ा ही अलग है,", "हम वो नहीं जो हालात देखकर रास्ता बदल लें,", "जलने वालों की दुआ से ही हम और चमकते हैं,", "काबिलियत हो तो ताज खुद चलकर आता है,", "हमारा अंदाज़ देखकर ही लोग रास्ता छोड़ देते हैं,"], "motivation": ["हर सुबह एक नया मौका लेकर आती है,", "मेहनत करने वालों की कभी हार नहीं होती,", "सपनों को सच करने के लिए जागना पड़ता है,", "छोटे कदम ही बड़े सफर को पूरा करते हैं,", "खुद पर यकीन हो तो हर मंज़िल आसान है,", "संघर्ष जितना कठिन होगा, चमक उतनी तेज़ होगी,", "वक्त की कद्र करो तो वक्त तुम्हारी कद्र करेगा,", "रास्ता बंद लगे तो नया रास्ता खुद बनाओ,", "सीखते रहो और आगे बढ़ते रहो हर रोज़,", "इरादे नेक और मजबूत हों तो किस्मत भी झुकती है,"], "dosti": ["सच्ची दोस्ती वक्त की मोहताज नहीं होती,", "यारों के साथ हर शाम त्यौहार लगती है,", "मुश्किल वक्त में जो हाथ थामे वही दोस्त है,", "हँसी-मज़ाक और पुरानी यादें ही यारी की जान हैं,", "लाखों रिश्तों से बढ़कर एक सच्चा यार होता है,", "दोस्ती का रिश्ता दिल से दिल का जुड़ाव है,", "चाय की टपरी और दोस्तों की बातें अनमोल हैं,", "दूरियाँ कभी सच्ची दोस्ती को कम नहीं करतीं,", "खुशियों में शामिल हों या न हों, ग़म में साथ रहते हैं,", "यारी हमारी हर दौलत से बढ़कर है,"], "festival": ["इस पावन अवसर पर आपके जीवन में खुशियाँ बरसें,", "परिवार में सदा प्रेम, सुख और शांति बनी रहे,", "नई उमंग और नए उल्लास के साथ यह दिन शुभ हो,", "ईश्वर की कृपा से आपके हर सपने साकार हों,", "आपका आँगन सदा मुस्कान और समृद्धि से महके,", "इस खास दिन पर दिल से ढेरों मंगलकामनाएं,", "प्रेम और सौहार्द का यह बंधन सदा मजबूत रहे,", "हर नया सवेरा आपके लिए नई कामयाबी लाए,", "खुशियों के दीप आपके जीवन में सदा जलते रहें,", "अपनों का साथ और बड़ों का आशीर्वाद सदा बना रहे,"]};
  const SHAYARI_L2 = {"love": ["तुझसे जुड़कर ही मेरी हर दुआ पूरी होती है।", "बस यूँ ही उम्र भर मेरा हाथ थामे रखना।", "तेरे बिना ये दिल कहीं भी नहीं लगता।", "तू है तो हर मौसम बहार सा लगता है।", "मेरी हर धड़कन में बस तेरा ही एहसास है।", "खुदा से माँगी हुई सबसे प्यारी नेमत हो तुम।", "तेरी सादगी पर ही तो हम फ़िदा हो गए।", "हर जनम में बस तेरा ही साथ चाहिए।", "तेरी मौजूदगी से ही मेरा जहाँ मुकम्मल है।", "इश्क़ का सबसे खूबसूरत नाम सिर्फ़ तुम हो।"], "sad": ["शायद हमारी वफ़ा ही हमारी सबसे बड़ी भूल थी।", "अब किसी से कोई उम्मीद रखना छोड़ दिया।", "दर्द सहते-सहते हमने मुस्कुराना सीख लिया।", "जो बदल गया उसे रोकना मुमकिन नहीं था।", "कुछ ज़ख्म वक्त के साथ भी नहीं भरते।", "खामोश रहना ही अब सबसे बड़ा सुकून है।", "दिल टूटने की आवाज़ कोई नहीं सुनता।", "अधूरे वादे आज भी आँखें नम कर जाते हैं।", "हमने हर किसी को अपना समझा, यही सज़ा मिली।", "तन्हाई ही अब सबसे वफ़ादार साथी बन गई।"], "attitude": ["हम किसी की नकल नहीं, अपनी मिसाल खुद हैं।", "वक्त आने पर जवाब कामयाबी से देते हैं।", "हमारा रुतबा हमारी मेहनत की कमाई है।", "सिर झुकाना हमने सिर्फ़ भगवान के आगे सीखा है।", "हमसे उलझने से पहले अपनी औकात देख लेना।", "नाम बनाने में वक्त लगता है, पर फिर गूँजता है।", "हमारी रफ़्तार देखकर ही लोग हैरान रह जाते हैं।", "अकेले चलकर भी हमने बड़ा मुकाम पाया है।", "हम वो कहानी हैं जिसे लोग दोहराते हैं।", "जीत हमारी आदत है और मेहनत हमारी ताकत।"], "motivation": ["बस आज का दिन पूरी लगन से जी लो।", "तुम्हारी कामयाबी का दिन अब दूर नहीं है।", "हार मानने वालों को सिर्फ़ बहाने मिलते हैं।", "लगातार कोशिश ही तुम्हें सबसे आगे ले जाएगी।", "अपने लक्ष्य पर नज़र रखो और बढ़ते चलो।", "आज का पसीना कल की मुस्कुराहट बनेगा।", "दुनिया तुम्हारी काबिलियत को एक दिन सलाम करेगी।", "असंभव कुछ नहीं, बस शुरुआत करने की देर है।", "सफलता उन्हीं के कदम चूमती है जो डटे रहते हैं।", "खुद की पहचान बनाने के लिए मेहनत ही सबसे बड़ा हथियार है।"], "dosti": ["दुआ है हमारी यह दोस्ती उम्र भर सलामत रहे।", "तुम्हारे जैसा दोस्त मिलना बड़ी किस्मत की बात है।", "हर मुश्किल आसान लगती है जब यार साथ हों।", "जिंदगी का असली मज़ा तो दोस्तों के साथ ही है।", "सच्ची यारी कभी पुरानी नहीं पड़ती।", "एक कॉल पर जो दौड़ा चला आए वही असली यार है।", "यारों की दुआएँ हर बला को टाल देती हैं।", "हमारी दोस्ती की मिसाल दुनिया देती रहे।", "सुकून मिलता है जब अपने पुराने दोस्त मिल जाते हैं।", "खुश रहो यार, तुम्हारी हँसी ही हमारी ताकत है।"], "festival": ["यही हमारी दिल से हार्दिक शुभकामनाएं हैं।", "आपका हर दिन खुशियों और तरक्की से भरा रहे।", "सपरिवार आपको इस शुभ अवसर की ढेरों बधाई।", "सुख-समृद्धि और उत्तम स्वास्थ्य सदा आपके साथ रहे।", "आपकी ज़िंदगी में मिठास और उजाला सदा बना रहे।", "हर कार्य में सफलता और अपार सम्मान मिले।", "यह पावन पर्व आपके जीवन में नई खुशियाँ लाए।", "प्रभु का आशीर्वाद सदा आपके परिवार पर बना रहे।", "हँसी-खुशी और उमंग से भरा रहे आपका हर पल।", "आपको एवं आपके समस्त परिवार को मंगलकामनाएं!"]};

  function getShayariList(topicId) {
    const base = SHAYARI_BASE[topicId] || [];
    const l1 = SHAYARI_L1[topicId] || [];
    const l2 = SHAYARI_L2[topicId] || [];
    const out = base.slice();
    for (let i = 0; i < l1.length; i++) {
      for (let j = 0; j < l2.length; j++) {
        out.push(l1[i] + '\n' + l2[j]);
      }
    }
    return out;
  }

  /* ==================== 3. 10 TEMPLATE STUDIO CATEGORIES (75-85+ EACH = 790+ TOTAL) ==================== */
  const TPL_CATS = [
    { id: 'thumb', label: 'Thumbnails (80)' },
    { id: 'business', label: 'Business/Shop (80)' },
    { id: 'news', label: 'News Desk (75)' },
    { id: 'wedding', label: 'Wedding All (80)' },
    { id: 'birthday', label: 'Birthday (80)' },
    { id: 'shayari', label: 'Shayari 720+' },
    { id: 'idcard', label: 'ID Front+Back (75)' },
    { id: 'social', label: 'DP/Social/HL (80)' },
    { id: 'photoedit', label: 'Photo Edit (75)' },
    { id: 'books', label: 'Books/Fest (80)' }
  ];

  const ALL_TEMPLATES = [];

  function buildTemplates() {
    if (ALL_TEMPLATES.length) return;
    const add = (cat, id, name, w, h, c1, c2, cfg) => ALL_TEMPLATES.push({ cat, id, name, w, h, c1, c2, ...cfg });

    // --- 1. VIRAL THUMBNAILS (80 Varied Non-Boring Layouts) ---
    const thumbNiches = [
      ['Vlog Tour', 'DELHI EXPLORE', 'FULL VLOG', '#FACC15', '#EA580C', '#0F172A', 'Anton'],
      ['Income / Finance', '$5,797 / MONTH', 'EARNING PROOF', '#4ADE80', '#15803D', '#052E16', 'Archivo Black'],
      ['Gaming Live', 'RANK PUSH LIVE', 'PRO GAMEPLAY', '#FACC15', '#DC2626', '#09090B', 'Russo One'],
      ['Tech Compare', 'PRO vs FREE', 'WHICH IS BEST?', '#38BDF8', '#2563EB', '#020617', 'Montserrat'],
      ['Exposed / Mystery', 'EXPOSED!', 'THE REAL TRUTH', '#EF4444', '#991B1B', '#09090B', 'Bebas Neue'],
      ['Hindi Viral', 'बड़ा खुलासा!', 'अंत तक देखें', '#FEF08A', '#DC2626', '#1C040A', 'Bakbak One'],
      ['Editing Tutorial', 'PRO EDITOR', 'FREE ON PHONE', '#22D3EE', '#7C3AED', '#090D1F', 'Oswald'],
      ['Mini Vlog', 'A DAY IN MY LIFE', 'MINI VLOG', '#F472B6', '#EC4899', '#1E1B4B', 'Poppins'],
      ['Growth / Views', '61 → 4M VIEWS', 'VIRAL TRICK', '#22C55E', '#EF4444', '#0F172A', 'Anton'],
      ['Comeback Story', 'COMEBACK', 'NEVER GIVE UP', '#FFFFFF', '#F97316', '#0B1120', 'Bebas Neue'],
      ['Podcast Clip', 'UNFILTERED', 'EPISODE 01', '#FDE047', '#0F172A', '#1E293B', 'Montserrat'],
      ['Hindi Tech', 'पैसे कैसे कमाएं?', '100% असली तरीका', '#86EFAC', '#16A34A', '#052E16', 'Yatra One'],
      ['Giveaway / Offer', 'MEGA GIVEAWAY', 'JOIN NOW', '#FACC15', '#9333EA', '#1E1B4B', 'Bangers'],
      ['Documentary', 'HIDDEN SECRET', 'FULL CASE STUDY', '#FCA5A5', '#7F1D1D', '#09090B', 'Oswald'],
      ['Home Tour', 'MY HOME TOUR', 'DREAM SETUP', '#FEF08A', '#D97706', '#29170D', 'Poppins'],
      ['Study / Exam', 'HOW TO TOP', 'CONSISTENT PLAN', '#38BDF8', '#0284C7', '#0F172A', 'Montserrat']
    ];
    const thumbLayouts = [
      ['Left Photo', 'thumbLeft'],
      ['Right Photo', 'thumbRight'],
      ['Text Behind', 'thumbBehind'],
      ['Split VS', 'thumbSplit'],
      ['3-Strip Collage', 'thumb3Strip']
    ];
    let n = 1;
    thumbNiches.forEach(([nm, title, sub, acc, c2, c1, font]) => {
      thumbLayouts.forEach(([ln, layout]) => {
        add('thumb', `tp_th_${n++}`, `${nm} • ${ln}`, 1280, 720, c1, c2, {
          builder: 'thumbnail', layout, title, sub, acc, font
        });
      });
    });

    // --- 2. BUSINESS, GROCERY & PRO STUDIO (80) ---
    const bizNiches = [
      ['Grocery Store', 'FRESH GROCERY', 'FLAT 30% OFF TODAY', '₹199 SE SHURU', '#15803D', '#052E16', '#FACC15'],
      ['Fast Food Burger', 'CRISPY BURGER', 'FREE HOME DELIVERY', '50% OFF', '#EA580C', '#0F172A', '#FACC15'],
      ['Samosa & Snacks', 'HOT SAMOSA', 'FRESH & CRISPY', 'ORDER NOW', '#16A34A', '#14532D', '#FEF08A'],
      ['Bakery & Cakes', 'ROYAL BAKERY', 'CUSTOM BIRTHDAY CAKES', 'FRESH DAILY', '#BE185D', '#4C0519', '#FDE68A'],
      ['Hair Salon', 'LUXE HAIR SALON', 'HAIRCUT • SPA • BRIDAL', 'BOOK NOW', '#D97706', '#1C1917', '#FEF08A'],
      ['Real Estate', 'DREAM HOME SALE', '3 BHK • PRIME LOCATION', 'CALL NOW', '#B45309', '#0F172A', '#FDE047'],
      ['Travel Agency', 'TRAVEL THE WORLD', 'HOLIDAY PACKAGES', '₹9,999 ONLY', '#0D9488', '#042F2E', '#FFFFFF'],
      ['Digital Agency', 'GROW YOUR BRAND', 'ADS • SEO • DESIGN', 'DM FOR ORDER', '#2563EB', '#0F172A', '#38BDF8'],
      ['Medical Clinic', 'CITY CARE CLINIC', '24×7 EMERGENCY & LAB', 'BOOK VISIT', '#0284C7', '#082F49', '#FFFFFF'],
      ['Coaching / Student', 'ADMISSION OPEN', 'NEW BATCH • TOP RESULTS', 'FREE DEMO', '#7C3AED', '#1E1B4B', '#FACC15'],
      ['Kirana Hindi', 'महाबचत ऑफर!', 'राशन व किराना पर भारी छूट', 'आज ही आएं', '#DC2626', '#450A0A', '#FEF08A'],
      ['Gym & Fitness', 'POWER GYM', 'TRANSFORM YOUR BODY', 'JOIN TODAY', '#EF4444', '#09090B', '#FACC15'],
      ['Mobile & Tech Shop', 'MOBILE ZONE', '5G PHONES • EASY EMI', 'EXCHANGE OFFER', '#0EA5E9', '#0F172A', '#FEF08A'],
      ['Boutique & Fashion', 'TRENDY BOUTIQUE', 'NEW FESTIVE COLLECTION', 'UP TO 40% OFF', '#EC4899', '#500724', '#FCE7F3'],
      ['Engineer / Office', 'CORPORATE MEET', 'BUSINESS PROPOSAL 2026', 'CONTACT US', '#1E3A8A', '#0F172A', '#38BDF8'],
      ['Public Banner', 'हार्दिक स्वागत', 'जन-सेवा एवं समारोह पोस्टर', 'संपर्क करें', '#EA580C', '#7C2D12', '#FEF08A']
    ];
    const bizLayouts = [
      ['Hero Offer', 'bizHero'],
      ['Menu / Price List', 'bizMenu'],
      ['3-Circle Grid', 'bizCircles'],
      ['Diagonal Promo', 'bizDiag'],
      ['Agency Flyer', 'bizFlyer']
    ];
    n = 1;
    bizNiches.forEach(([nm, title, sub, badge, c2, c1, acc]) => {
      bizLayouts.forEach(([ln, layout]) => {
        add('business', `tp_bz_${n++}`, `${nm} • ${ln}`, 1080, 1350, c1, c2, {
          builder: 'business', layout, title, sub, badge, acc
        });
      });
    });

    // --- 3. NEWS & BROADCAST DESK (75) ---
    const newsThemes = [
      ['Breaking Red', 'BREAKING NEWS', 'आज की सबसे बड़ी खबर यहाँ लिखें', '#DC2626', '#0F172A', '#FEF08A'],
      ['Live TV Hindi', 'ताज़ा समाचार', 'शहर में नया नियम लागू, देखें पूरी रिपोर्ट', '#B91C1C', '#1E3A8A', '#FFFFFF'],
      ['Daily Newspaper', 'THE DAILY NEWS', 'SPECIAL EDITION • FRONT PAGE STORY', '#1C1917', '#F5F5F4', '#DC2626'],
      ['Economy Orange', 'ECONOMY NEWS', 'मार्केट अपडेट और बड़ी आर्थिक खबर', '#EA580C', '#09090B', '#FACC15'],
      ['World Summit', 'WORLD REPORT', 'GLOBAL UPDATE • WHAT YOU NEED TO KNOW', '#0284C7', '#0F172A', '#FFFFFF'],
      ['National Press', 'PRESS REPORT', 'FREE PRESS • STRONG DEMOCRACY', '#1E3A8A', '#FEF3C7', '#EA580C'],
      ['Traffic / City', 'CITY ALERT', 'NEW TRAFFIC RULES TAKE EFFECT TODAY', '#DC2626', '#18181B', '#FFFFFF'],
      ['Sports News', 'SPORTS DESK', 'INDIA WINS THRILLING MATCH!', '#16A34A', '#0F172A', '#FACC15'],
      ['Tech Bulletin', 'TECH NEWS', 'NEW GADGET LAUNCH & FULL SPECS', '#7C3AED', '#090D1F', '#38BDF8'],
      ['Crime / Alert', 'SPECIAL REPORT', 'EXCLUSIVE INVESTIGATION TONIGHT', '#991B1B', '#000000', '#FCA5A5'],
      ['Weather Watch', 'WEATHER ALERT', 'HEAVY RAIN & MONSOON UPDATE', '#0E7490', '#082F49', '#FEF08A'],
      ['Education News', 'EXAM UPDATE', 'BOARD RESULT & ADMIT CARD NOTICE', '#2563EB', '#0F172A', '#FFFFFF'],
      ['Viral News', 'VIRAL STORY', 'सोशल मीडिया पर छाया यह नया वीडियो', '#EC4899', '#1E1B4B', '#FEF08A'],
      ['Local Hindi', 'आज की बड़ी खबर', 'अपने क्षेत्र की खबरों के लिए जुड़ें', '#DC2626', '#1E3A8A', '#FACC15'],
      ['Editorial Dark', 'TODAY SPECIAL', 'IN-DEPTH ANALYSIS & LIVE DEBATE', '#7F1D1D', '#09090B', '#FFFFFF']
    ];
    const newsLayouts = [
      ['Social Headline', 'newsSocial'],
      ['TV Broadcast', 'newsBroadcast'],
      ['Dual Anchor Box', 'newsDual'],
      ['Newspaper Page', 'newsPaper'],
      ['Vertical Live', 'newsVert']
    ];
    n = 1;
    newsThemes.forEach(([nm, tag, headline, c2, c1, acc]) => {
      newsLayouts.forEach(([ln, layout]) => {
        const isWide = layout === 'newsBroadcast' || layout === 'newsDual';
        add('news', `tp_nw_${n++}`, `${nm} • ${ln}`, isWide ? 1920 : 1080, isWide ? 1080 : 1350, c1, c2, {
          builder: 'news', layout, tag, headline, acc
        });
      });
    });

    // --- 4. GLOBAL WEDDING CARDS — ALL RELIGIONS & COUNTRIES (80) ---
    const wedStyles = [
      ['Hindu Royal Maroon', '॥ श्री गणेशाय नमः ॥', 'शुभ विवाह', 'चि. आरव  संग  सौ. मीरा', '15 फरवरी 2026 • सायं 7 बजे', '#4C0519', '#881337', '#FDE047', 'Amita'],
      ['Hindu Cream Lotus', '॥ शुभ विवाह ॥', 'सादर निमंत्रण', 'राहुल  संग  प्रिया', 'रविवार, 22 नवम्बर 2026', '#FAF3E6', '#EEDCC3', '#881337', 'Rozha One'],
      ['Hindu Gold Palace', 'SAVE THE DATE', 'WEDDING INVITE', 'Ishan & Natasha', '8th & 9th April, 2026', '#FFFBEB', '#FDE68A', '#92400E', 'Great Vibes'],
      ['Hindu Peacock Ivory', '॥ शुभ निमंत्रण ॥', 'विवाह समारोह', 'शिवांश  संग  कृतिका', 'स्थान: रॉयल गार्डन, जयपुर', '#F5EFE6', '#E7D5C0', '#7C2D12', 'Tiro Devanagari Hindi'],
      ['Muslim Nikah Royal', 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ', 'NIKAH INVITATION', 'Aisha & Akhlaqur', 'Thursday, 9 April 2026 • 8 PM', '#4C0519', '#701A3B', '#FEF08A', 'Great Vibes'],
      ['Muslim Walima Cream', 'NIKAH CEREMONY', 'TOGETHER FOREVER', 'Hassan & Ayesha', '15 June 2026 • Grand Palace', '#FAF5EB', '#EFE3CE', '#78350F', 'Cinzel'],
      ['Muslim Emerald Gold', 'WALIMA INVITE', 'WITH BLESSINGS', 'Zoya & Sameer', 'Saturday, 14 Feb 2026 • 7 PM', '#022C22', '#064E3B', '#FDE047', 'Playfair Display'],
      ['Muslim Lavender', 'NIKAH & WALIMA', 'SAVE THE DATE', 'Fatima & Bilal', '20 May 2026 • Royal Lawn', '#F3E8FF', '#DDD6FE', '#581C87', 'Alex Brush'],
      ['Christian White Lace', 'TOGETHER WITH FAMILIES', 'WEDDING DAY', 'Daniel & Sophia', 'Saturday, 18 July 2026 • 4 PM', '#FFFFFF', '#F1F5F9', '#334155', 'Great Vibes'],
      ['Christian Rose Gold', 'SAVE THE DATE', 'HOLY MATRIMONY', 'Noah & Clara', 'St. Mary Chapel • 12 Oct 2026', '#FFF1F2', '#FFE4E6', '#881337', 'Playfair Display'],
      ['Sikh Anand Karaj', 'ੴ सतनाम श्री वाहेगुरु', 'ANAND KARAJ', 'Harpreet & Simran', 'Gurudwara Sahib • 10 AM', '#451A03', '#92400E', '#FEF08A', 'Cinzel'],
      ['Sikh Royal Ivory', 'ANAND KARAJ INVITE', 'TWO SOULS ONE HEART', 'Gurpreet & Jasleen', '25 Nov 2026 • Chandigarh', '#FFFBEB', '#FEF3C7', '#9A3412', 'Playfair Display'],
      ['Jain Shubh Vivah', '॥ णमो अरिहंताणं ॥', 'शुभ विवाह निमंत्रण', 'सिद्धार्थ  संग  अंकिता', 'शुभ तिथि: 18 दिसम्बर 2026', '#FAF5EB', '#FDE68A', '#7C2D12', 'Laila'],
      ['Global Minimalist', 'WE ARE GETTING MARRIED', 'SAVE THE DATE', 'Liam & Emma', '28 November 2026 • Paris', '#F8FAFC', '#E2E8F0', '#0F172A', 'Cinzel'],
      ['Global Luxury Black', 'THE WEDDING OF', 'ROYAL GALA', 'Alexander & Elena', '12 December 2026 • Dubai', '#09090B', '#1E293B', '#FACC15', 'Cinzel'],
      ['Pink Floral Global', 'YOU ARE INVITED', 'WEDDING CELEBRATION', 'Ali & Maya', '14 Feb 2026 • Orchid Lawn', '#FDF2F8', '#FBCFE8', '#9D174D', 'Dancing Script']
    ];
    const wedLayouts = [
      ['Royal Arch', 'wedArch'],
      ['Double Border', 'wedBorder'],
      ['Couple Photo Slot', 'wedPhoto'],
      ['Date Calendar', 'wedCal'],
      ['Luxury Envelope', 'wedEnv']
    ];
    n = 1;
    wedStyles.forEach(([nm, topTxt, heading, names, details, c1, c2, acc, font]) => {
      wedLayouts.forEach(([ln, layout]) => {
        add('wedding', `tp_wd_${n++}`, `${nm} • ${ln}`, 1080, 1620, c1, c2, {
          builder: 'wedding', layout, topTxt, heading, names, details, acc, font
        });
      });
    });

    // --- 5. BIRTHDAY CARDS & POSTERS (80 — ALL AGES, GENDERS, AUTO-CALENDAR & COLLAGE) ---
    const bdayThemes = [
      ['Boy Cinematic Dark', 'HAPPY BIRTHDAY', 'ROHAN', 'Wishing you a cinematic year!', '#0F172A', '#1E293B', '#FACC15', 'Bebas Neue'],
      ['Girl Floral Pink', 'Happy Birthday', 'PRIYA', 'May all your dreams come true!', '#FFF1F2', '#FBCFE8', '#BE185D', 'Dancing Script'],
      ['Kids 1st Birthday', 'OUR LITTLE PRINCE', 'AHAD • 1ST', '365 Days of Pure Joy!', '#E0F2FE', '#BAE6FD', '#0284C7', 'Fredoka'],
      ['Kids Princess Cute', 'HAPPY BIRTHDAY', 'AANYA • 5TH', 'Stay Happy & Blessed Always!', '#FDF2F8', '#F9A8D4', '#DB2777', 'Fredoka'],
      ['Luxury Gold Beige', 'Happy Birthday!', 'SHIVANYA', 'Enjoy every moment of your day', '#FAF5EB', '#E7D5C0', '#78350F', 'Great Vibes'],
      ['Dark Calendar', 'Happy Birthday', 'ANANYA', 'Special Day Highlighted!', '#09090B', '#27272A', '#F43F5E', 'Dancing Script'],
      ['Hindi Birthday', 'जन्मदिन की बधाई', 'अमन शर्मा', 'ईश्वर आपको दीर्घायु प्रदान करें', '#4C0519', '#881337', '#FEF08A', 'Rozha One'],
      ['Magazine Bold Boy', 'BIRTHDAY KING', 'VIKRAM', 'CHEERS TO AN AMAZING YEAR', '#F8FAFC', '#E2E8F0', '#DC2626', 'Anton'],
      ['Purple Aesthetic', 'Happy Birthday', 'MEERA', 'Shining Brighter Every Year', '#F3E8FF', '#DDD6FE', '#6D28D9', 'Playfair Display'],
      ['Watercolor Portrait', 'Happy Birthday', 'DEEPIKA', 'Wishing you love & laughter', '#FFF7ED', '#FED7AA', '#9A3412', 'Great Vibes'],
      ['Blue Sky Elegant', 'HAPPY BIRTHDAY', 'SPECIAL DAY', 'May your year be filled with joy', '#0284C7', '#38BDF8', '#FFFFFF', 'Bebas Neue'],
      ['Couple Anniversary', 'Forever Together', 'LOVE ALWAYS', 'Happy Birthday My Love ❤️', '#1E1B4B', '#4C1D95', '#FDE047', 'Dancing Script'],
      ['Elders Respect', 'Warm Birthday Wishes', 'DEAR DAD', 'Lots of Love & Blessings!', '#FFFBEB', '#FEF3C7', '#78350F', 'Playfair Display'],
      ['Neon Party Night', 'PARTY TIME!', 'HAPPY B-DAY', 'Let’s Celebrate Tonight!', '#090D1F', '#581C87', '#22D3EE', 'Orbitron'],
      ['Handmade Kraft', 'Happy Birthday!', 'BEST FRIEND', 'A day as special as you!', '#F5EFE6', '#D6B88D', '#431407', 'Caveat'],
      ['Ivory Elegance', 'HAPPY BIRTHDAY', 'BEAUTIFUL DAY', 'Wishing you endless smiles', '#FFFFFF', '#E2E8F0', '#B45309', 'Cinzel']
    ];
    const bdayLayouts = [
      ['Auto-Calendar', 'bdayCalendar'],
      ['Photo Collage (4)', 'bdayCollage'],
      ['Big Name Behind', 'bdayBigName'],
      ['Number Frame', 'bdayNumber'],
      ['Luxury Card', 'bdayCard']
    ];
    n = 1;
    bdayThemes.forEach(([nm, headTxt, nameTxt, wishTxt, c1, c2, acc, font]) => {
      bdayLayouts.forEach(([ln, layout]) => {
        add('birthday', `tp_bd_${n++}`, `${nm} • ${ln}`, 1080, 1350, c1, c2, {
          builder: 'birthday', layout, headTxt, nameTxt, wishTxt, acc, font
        });
      });
    });

    // --- 6. SHAYARI POSTER TEMPLATES (80 Visual Layouts + 720 Shayaris Picker!) ---
    const shayariVisuals = [
      ['Romantic Dark', 'love', '#4C0519', '#0F172A', '#FDA4AF', 'Kalam'],
      ['Heartbreak Noir', 'sad', '#09090B', '#1E293B', '#E2E8F0', 'Karma'],
      ['Attitude Fire', 'attitude', '#450A0A', '#09090B', '#FACC15', 'Rozha One'],
      ['Motivation Gold', 'motivation', '#0F172A', '#1E3A8A', '#FDE047', 'Yatra One'],
      ['Dosti Sunset', 'dosti', '#7C2D12', '#EA580C', '#FEF08A', 'Baloo 2'],
      ['Shaadi Royal', 'festival', '#4C0519', '#881337', '#FEF08A', 'Amita'],
      ['Soft Cream Poem', 'love', '#FAF5EB', '#E7D5C0', '#451A03', 'Tiro Devanagari Hindi'],
      ['Midnight Rain', 'sad', '#020617', '#1E3A8A', '#93C5FD', 'Kalam'],
      ['Neon Quote', 'attitude', '#090D1F', '#581C87', '#22D3EE', 'Bakbak One'],
      ['Emerald Peace', 'motivation', '#022C22', '#065F46', '#A7F3D0', 'Gotu'],
      ['Pink Aesthetic', 'love', '#FDF2F8', '#FBCFE8', '#831843', 'Laila'],
      ['Vintage Paper', 'sad', '#FEF3C7', '#D6B88D', '#29170D', 'Sahitya'],
      ['Saffron Bhakti', 'festival', '#7C2D12', '#EA580C', '#FFFFFF', 'Rozha One'],
      ['Minimal White', 'motivation', '#FFFFFF', '#F1F5F9', '#0F172A', 'Noto Sans Devanagari'],
      ['Teal Friends', 'dosti', '#042F2E', '#0D9488', '#FEF08A', 'Kalam'],
      ['Royal Purple', 'attitude', '#1E1B4B', '#4C1D95', '#FDE047', 'Yatra One']
    ];
    const shayariLayouts = [
      ['Center Quote', 'shCenter'],
      ['Photo Top + Shayari', 'shPhotoTop'],
      ['Circle DP + Shayari', 'shCircleDP'],
      ['Paper Card Box', 'shPaperBox'],
      ['9:16 Status Reel', 'shStatus']
    ];
    n = 1;
    shayariVisuals.forEach(([nm, topic, c1, c2, acc, font], vi) => {
      shayariLayouts.forEach(([ln, layout], li) => {
        const isTall = layout === 'shStatus';
        const sampleSh = (SHAYARI_BASE[topic] || [''])[ (vi + li) % 20 ];
        add('shayari', `tp_sh_${n++}`, `${nm} • ${ln}`, 1080, isTall ? 1920 : 1080, c1, c2, {
          builder: 'shayari', layout, topic, text: sampleSh, acc, font
        });
      });
    });

    // --- 7. ID CARDS (FRONT + BACK 2-PAGE AUTO) & DOCUMENTS (75) ---
    const idThemes = [
      ['Green Corporate', 'BRAND NAME', 'YOUR NAME', 'GRAPHIC DESIGNER', '#16A34A', '#FFFFFF', '#052E16'],
      ['Navy Gold Office', 'APEX TECH PVT LTD', 'RAHUL VERMA', 'SENIOR MANAGER', '#0F172A', '#FFFFFF', '#F59E0B'],
      ['School High Sec', 'GOVT. HIGH SEC. SCHOOL', 'RADHIKA SHARMA', 'CLASS — 10TH • ROLL 14', '#DC2626', '#FFFFFF', '#1E3A8A'],
      ['College Liberty', 'LIBERTY COLLEGE', 'AMAN KUMAR', 'B.A. HONOURS • ID 105', '#1E3A8A', '#FFFFFF', '#991B1B'],
      ['Hospital Nurse', 'CITY CARE HOSPITAL', 'DR. NEHA PATEL', 'MEDICAL OFFICER', '#0284C7', '#FFFFFF', '#0C4A6E'],
      ['Creative Studio', 'FIGENTRA STUDIO', 'ARJUN SINGH', 'CREATIVE DIRECTOR', '#7C2D12', '#FAF5EB', '#EA580C'],
      ['Purple Modern', 'NOVA DIGITAL', 'PRIYA NAIR', 'UI/UX DESIGNER', '#6D28D9', '#FFFFFF', '#3B0764'],
      ['Teal Clean ID', 'GLOBAL SYSTEMS', 'VIKAS YADAV', 'DATA ANALYST', '#0D9488', '#FFFFFF', '#042F2E'],
      ['Yellow Tech ID', 'CYBER WORKS', 'ROHIT MEHTA', 'SOFTWARE ENGINEER', '#EAB308', '#FFFFFF', '#0F172A'],
      ['Press / Media Pass', 'INDIA NEWS 24', 'SANJAY RAO', 'PRESS REPORTER', '#DC2626', '#FFFFFF', '#09090B'],
      ['Event VIP Pass', 'CREATOR SUMMIT', 'VIP GUEST', 'ALL ACCESS PASS', '#09090B', '#18181B', '#FACC15'],
      ['Gym Member Card', 'IRON FITNESS CLUB', 'KARAN GILL', 'GOLD MEMBER • 2026', '#EF4444', '#0F172A', '#FFFFFF'],
      ['Library Card', 'CENTRAL LIBRARY', 'SNEHA GUPTA', 'MEMBER ID: LIB-402', '#1D4ED8', '#F8FAFC', '#0F172A'],
      ['Staff Visitor', 'OFFICE SECURITY', 'VISITOR PASS', 'VALID TODAY ONLY', '#475569', '#FFFFFF', '#F97316'],
      ['Coaching ID', 'SUCCESS ACADEMY', 'DEEPAK JOSHI', 'BATCH 2026 • ROLL 09', '#059669', '#FFFFFF', '#064E3B']
    ];
    const idLayouts = [
      ['Front + Back (Vert)', 'idFrontBack'],
      ['Circle Photo (2p)', 'idCircle2p'],
      ['Horizontal Pass', 'idHoriz'],
      ['Minimal Modern', 'idMinimal'],
      ['A4 Print Sheet', 'idPrintA4']
    ];
    n = 1;
    idThemes.forEach(([nm, org, person, role, c2, c1, acc]) => {
      idLayouts.forEach(([ln, layout]) => {
        const w = layout === 'idHoriz' ? 1012 : (layout === 'idPrintA4' ? 2480 : 638);
        const h = layout === 'idHoriz' ? 638 : (layout === 'idPrintA4' ? 3508 : 1012);
        add('idcard', `tp_id_${n++}`, `${nm} • ${ln}`, w, h, c1, c2, {
          builder: 'idcard', layout, org, person, role, acc
        });
      });
    });

    // --- 8. DP, HIGHLIGHTS & SOCIAL MEDIA KIT (80) ---
    const socThemes = [
      ['Tiranga DP', 'JAI HIND', 'PROUD INDIAN', '#EA580C', '#16A34A', '#FFFFFF'],
      ['Bold Name DP', 'SHUBHAM', 'CREATOR', '#1D4ED8', '#0F172A', '#FFFFFF'],
      ['Golden Halo DP', 'ONE LAST', 'ATTITUDE', '#09090B', '#18181B', '#FACC15'],
      ['Editor Neon DP', 'EDITOR', 'PRO GRAPHICS', '#991B1B', '#09090B', '#FFFFFF'],
      ['Soft Floral Girl', 'SWARA', 'BE YOURSELF', '#831843', '#4C0519', '#FBCFE8'],
      ['YouTube Banner', 'MY CHANNEL', 'NEW VIDEOS EVERY WEEK', '#0F172A', '#1E293B', '#38BDF8'],
      ['YouTube Gaming', 'GAMING HUB', 'LIVE DAILY AT 8 PM', '#450A0A', '#DC2626', '#FACC15'],
      ['Facebook Cover', 'FOLLOW ME', 'OFFICIAL PAGE', '#0F172A', '#1E3A8A', '#60A5FA'],
      ['Insta Post Light', 'YOUR_BRAND', 'Save = Follow Me ❤️', '#FFFFFF', '#F8FAFC', '#0F172A'],
      ['Insta Post Dark', 'CREATOR_PRO', '9,311 Likes • #Template', '#0F172A', '#1E293B', '#FFFFFF'],
      ['Insta Carousel', 'BUILD A BRAND', 'SWIPE RIGHT →', '#1C1917', '#EA580C', '#FFFFFF'],
      ['Facebook Promo', 'MEGA OFFER', 'Like • Comment • Share', '#2563EB', '#1E3A8A', '#FEF08A'],
      ['Highlight Aura', 'TRAVEL', 'AURA COVER', '#F97316', '#EC4899', '#FFFFFF'],
      ['Highlight Onyx', 'ABOUT US', 'SMALL BIZ', '#09090B', '#18181B', '#FACC15'],
      ['Highlight Minimal', 'REVIEWS', 'PORTFOLIO', '#FAF5EB', '#E7D5C0', '#1C1917'],
      ['Logo Monogram', 'GD', 'GRAPHIC DESIGNER', '#0F172A', '#1E293B', '#F59E0B']
    ];
    const socLayouts = [
      ['Circle DP (1:1)', 'socDP', 1080, 1080],
      ['Highlight (1:1)', 'socHighlight', 1080, 1080],
      ['YT Banner Safe', 'socYTBanner', 2560, 1440],
      ['FB Cover', 'socFBCover', 1640, 624],
      ['Post Mockup', 'socPostMock', 1080, 1350]
    ];
    n = 1;
    socThemes.forEach(([nm, title, sub, c1, c2, acc]) => {
      socLayouts.forEach(([ln, layout, w, h]) => {
        add('social', `tp_sc_${n++}`, `${nm} • ${ln}`, w, h, c1, c2, {
          builder: 'social', layout, title, sub, acc
        });
      });
    });

    // --- 9. CREATIVE PHOTO EDITING TEMPLATES (75) ---
    const peThemes = [
      ['Watercolor Cream', 'AESTHETIC', 'PORTRAIT ART', '#FAF5EB', '#E7D5C0', '#7C2D12'],
      ['Torn 3-Strip B&W', 'MEMORIES', 'COLOR REVEAL', '#09090B', '#27272A', '#FFFFFF'],
      ['Vertical Name Red', 'ALIF', 'LIMITED EDITION', '#FAF3E6', '#EFE4D6', '#DC2626'],
      ['Purple Floral Cut', 'GLOWING', 'SPECIAL MOMENT', '#F3E8FF', '#DDD6FE', '#6D28D9'],
      ['Retro Sun Circle', 'GLOWING', 'SUNSET VIBE', '#F5EFE6', '#E5D3B3', '#EA580C'],
      ['Slice Strips', 'CINEMA', 'MULTI FRAME', '#1E293B', '#0F172A', '#F8FAFC'],
      ['Queen Soft Pink', 'Queen', 'ROYAL VIBES', '#FFF1F2', '#FBCFE8', '#BE185D'],
      ['Bridal S-Curve', 'Bride', 'INDIAN BRIDAL', '#E7D5C0', '#D6B88D', '#881337'],
      ['Newspaper Art', 'FEATURED', 'RETRO COLLAGE', '#E7E5E4', '#D6D3D1', '#1C1917'],
      ['Neon Rim Edit', 'FUTURE', 'CYBER PORTRAIT', '#090D1F', '#3B0764', '#22D3EE'],
      ['Golden Smoke', 'LEGEND', 'CINEMATIC EDIT', '#0C0A09', '#451A03', '#FACC15'],
      ['Ocean Mist', 'SERENE', 'BLUE AESTHETIC', '#082F49', '#0284C7', '#E0F2FE'],
      ['Emerald Nature', 'FRESH', 'BOTANICAL EDIT', '#022C22', '#065F46', '#A7F3D0'],
      ['Crimson Drama', 'BOLD', 'STUDIO PORTRAIT', '#450A0A', '#09090B', '#FCA5A5'],
      ['Minimal Magazine', 'VOGUE', 'COVER STORY', '#FFFFFF', '#F1F5F9', '#0F172A']
    ];
    const peLayouts = [
      ['3-Strip Torn', 'peTorn3'],
      ['Vertical Slices', 'peSlices'],
      ['Big Side Name', 'peSideName'],
      ['Sun Circle Halo', 'peSunHalo'],
      ['Polaroid Stack', 'pePolaroid']
    ];
    n = 1;
    peThemes.forEach(([nm, title, sub, c1, c2, acc]) => {
      peLayouts.forEach(([ln, layout]) => {
        add('photoedit', `tp_pe_${n++}`, `${nm} • ${ln}`, 1080, 1350, c1, c2, {
          builder: 'photoedit', layout, title, sub, acc
        });
      });
    });

    // --- 10. BOOK COVERS & FESTIVALS (80) ---
    const bfThemes = [
      ['Book: Hardcover', 'BOOK MOCKUP', 'HARDCOVER EDITION', 'AUTHOR NAME', '#FACC15', '#1E293B', '#0F172A', 'book'],
      ['Book: Dark Psych', 'DARK PSYCHOLOGY', 'SECRETS OF THE HUMAN MIND', 'ONLY ₹49', '#09090B', '#18181B', '#EF4444', 'book'],
      ['Book: Investor', 'THE EFFECTIVE INVESTOR', 'BUILD WEALTH STEP BY STEP', 'BESTSELLER', '#FFFFFF', '#E2E8F0', '#CA8A04', 'book'],
      ['Book: Your Story', 'WHAT IS YOUR STORY?', 'A JOURNEY OF COURAGE', 'EDITION 2026', '#EAB308', '#CA8A04', '#0F172A', 'book'],
      ['Book: Hindi Novel', 'अधूरी कहानी', 'एक यादगार उपन्यास', 'लेखक का नाम', '#4C0519', '#881337', '#FEF08A', 'book'],
      ['Book: Recipe Guide', 'DESI KITCHEN', '100+ HOME RECIPES', 'CHEF SPECIAL', '#FFF7ED', '#FED7AA', '#EA580C', 'book'],
      ['Diwali Festival', 'शुभ दीपावली', 'रोशनी और खुशियों का पावन पर्व', 'हार्दिक शुभकामनाएं', '#451A03', '#B45309', '#FEF08A', 'fest'],
      ['Holi Festival', 'होली की शुभकामनाएं', 'रंगों से भरा रहे आपका जीवन', 'HAPPY HOLI', '#7C3AED', '#EC4899', '#FACC15', 'fest'],
      ['Eid Mubarak', 'EID MUBARAK', 'May peace & joy fill your home', 'चाँद मुबारक', '#022C22', '#065F46', '#FDE047', 'fest'],
      ['Christmas Joy', 'MERRY CHRISTMAS', 'Peace, Love & Warm Wishes', 'DECEMBER 25', '#7F1D1D', '#14532D', '#FEF08A', 'fest'],
      ['Independence Day', '15 AUGUST', 'स्वतंत्रता दिवस की हार्दिक शुभकामनाएं', 'जय हिन्द 🇮🇳', '#EA580C', '#16A34A', '#FFFFFF', 'fest'],
      ['Republic Day', '26 JANUARY', 'गणतंत्र दिवस की शुभकामनाएं', 'वन्दे मातरम्', '#1E3A8A', '#0F172A', '#F97316', 'fest'],
      ['Navratri Bhakti', 'शुभ नवरात्रि', 'जय माता दी • शक्ति का पर्व', 'हार्दिक बधाई', '#991B1B', '#EA580C', '#FEF08A', 'fest'],
      ['Mahashivratri', 'ॐ नमः शिवाय', 'महाशिवरात्रि की पावन शुभकामनाएं', 'हर हर महादेव', '#0F172A', '#312E81', '#FDE047', 'fest'],
      ['Happy New Year', 'HAPPY NEW YEAR', '2027 • NEW CHAPTER', 'BEST WISHES', '#09090B', '#451A03', '#FACC15', 'fest'],
      ['Gurpurab Wishes', 'GURPURAB', 'गुरुपर्व की लख-लख बधाइयाँ', 'वाहेगुरु जी', '#78350F', '#D97706', '#FFFBEB', 'fest']
    ];
    const bfLayouts = [
      ['Classic Cover', 'bfClassic'],
      ['Modern Split', 'bfSplit'],
      ['Frame Photo', 'bfPhoto'],
      ['Royal Border', 'bfRoyal'],
      ['Minimal Bold', 'bfMinimal']
    ];
    n = 1;
    bfThemes.forEach(([nm, title, sub, tag, c1, c2, acc, kind]) => {
      bfLayouts.forEach(([ln, layout]) => {
        const isBook = kind === 'book';
        add('books', `tp_bf_${n++}`, `${nm} • ${ln}`, isBook ? 1080 : 1080, isBook ? 1620 : 1350, c1, c2, {
          builder: 'bookfest', layout, title, sub, tag, acc, kind
        });
      });
    });
  }
  buildTemplates();

  /* ==================== 4. PHOTO SLOT & AUTO-CALENDAR LAYER GENERATORS ==================== */
  function makePhotoSlotDataUrl(label = 'TAP TO ADD PHOTO', bg = '#1E293B', stroke = '#94A3B8', isCircle = false) {
    const c = document.createElement('canvas');
    c.width = 420; c.height = 420;
    const g = c.getContext('2d');
    g.fillStyle = bg;
    if (isCircle) { g.beginPath(); g.arc(210, 210, 204, 0, Math.PI * 2); g.fill(); }
    else g.fillRect(0, 0, 420, 420);
    g.strokeStyle = stroke; g.lineWidth = 8; g.setLineDash([16, 12]);
    if (isCircle) { g.beginPath(); g.arc(210, 210, 196, 0, Math.PI * 2); g.stroke(); }
    else g.strokeRect(12, 12, 396, 396);
    g.setLineDash([]);
    g.fillStyle = stroke;
    g.font = '800 56px sans-serif'; g.textAlign = 'center'; g.fillText('📷', 210, 195);
    g.font = '800 24px sans-serif'; g.fillText(label, 210, 255);
    g.font = '600 18px sans-serif'; g.fillText('Tap "Replace Photo" above', 210, 290);
    return c.toDataURL('image/png');
  }

  function makeCalendarDataUrl(monthIdx, year, highlightDay, fg = '#FFFFFF', accent = '#F43F5E') {
    const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    const days = ['S','M','T','W','T','F','S'];
    const firstDay = new Date(year, monthIdx, 1).getDay();
    const totalDays = new Date(year, monthIdx + 1, 0).getDate();
    const c = document.createElement('canvas');
    c.width = 520; c.height = 430;
    const g = c.getContext('2d');
    g.fillStyle = 'rgba(15,23,42,0.72)';
    g.beginPath(); g.roundRect(8, 8, 504, 414, 24); g.fill();
    g.strokeStyle = accent; g.lineWidth = 4; g.stroke();

    g.fillStyle = accent; g.font = '800 34px sans-serif'; g.textAlign = 'center';
    g.fillText(`${months[monthIdx]} ${year}`, 260, 56);
    g.fillStyle = fg; g.globalAlpha = 0.75; g.font = '800 22px sans-serif';
    days.forEach((d, i) => g.fillText(d, 56 + i * 68, 104));
    g.globalAlpha = 1;

    g.font = '700 24px sans-serif';
    let row = 0, col = firstDay;
    for (let d = 1; d <= totalDays; d++) {
      const cx = 56 + col * 68, cy = 152 + row * 48;
      if (d === highlightDay) {
        g.fillStyle = accent;
        g.beginPath(); g.arc(cx, cy - 8, 22, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#FFFFFF';
      } else {
        g.fillStyle = fg;
      }
      g.fillText(String(d), cx, cy);
      col++;
      if (col > 6) { col = 0; row++; }
    }
    return c.toDataURL('image/png');
  }

  // Hidden input for 1-Tap "Replace Photo" on any selected image/placeholder layer
  const replacePhotoIn = document.createElement('input');
  replacePhotoIn.type = 'file';
  replacePhotoIn.accept = 'image/*';
  replacePhotoIn.className = 'hidden-input';
  document.body.appendChild(replacePhotoIn);
  replacePhotoIn.onchange = e => {
    const f = e.target.files?.[0];
    const sel = IG.getSelected();
    if (!f || !sel || (sel.type !== 'image' && sel.type !== 'sticker')) return;
    const r = new FileReader();
    r.onload = async () => {
      const img = await IG.loadImage(r.result).catch(() => null);
      if (!img) return;
      // Cover-crop smoothly to keep exact slot dimensions so layout NEVER breaks!
      const c = document.createElement('canvas');
      c.width = Math.max(200, Math.round(sel.w));
      c.height = Math.max(200, Math.round(sel.h));
      const g = c.getContext('2d');
      const sc = Math.max(c.width / img.width, c.height / img.height);
      const dw = img.width * sc, dh = img.height * sc;
      g.drawImage(img, (c.width - dw) / 2, (c.height - dh) / 2, dw, dh);
      const url = c.toDataURL('image/png');
      sel.src = url;
      sel.imgEl = await IG.loadImage(url);
      sel.name = f.name.slice(0, 16);
      IG.pushHistory();
      IG.requestRender();
      IG.showToast('Photo replaced cleanly!');
    };
    r.readAsDataURL(f);
    e.target.value = '';
  };

  // Add "📷 Replace" button to floating Quick Pill when an image layer is selected
  const qpEditEl = document.getElementById('qpEdit');
  const qpReplBtn = document.createElement('button');
  qpReplBtn.className = 'qp-btn';
  qpReplBtn.id = 'qpReplacePhoto';
  qpReplBtn.textContent = '📷 Replace';
  qpReplBtn.style.display = 'none';
  qpReplBtn.onclick = () => replacePhotoIn.click();
  if (qpEditEl) qpEditEl.insertAdjacentElement('afterend', qpReplBtn);

  const _origUpdateQuickPill = IG.updateQuickPill;
  IG.updateQuickPill = function () {
    _origUpdateQuickPill();
    const sel = IG.getSelected();
    qpReplBtn.style.display = (sel && !IG.state.drawMode && !IG.state.cleanPreview && (sel.type === 'image' || sel.type === 'sticker')) ? 'inline-flex' : 'none';
  };

  /* ==================== 5. MULTI-LAYER EDITABLE TEMPLATE GENERATOR ENGINE ==================== */
  let chosenRatio = 'auto'; // 'auto' | '1080x1080' | '1280x720' | '1080x1920' | '1080x1350' | '1080x1620' | '2480x3508'
  let bdayCalCfg = { month: new Date().getMonth(), year: new Date().getFullYear(), day: new Date().getDate() };

  async function applyTemplateToCanvas(tpl) {
    const st = IG.state;
    let W = tpl.w, H = tpl.h;
    if (chosenRatio !== 'auto') {
      const [rw, rh] = chosenRatio.split('x').map(Number);
      if (rw && rh) { W = rw; H = rh; }
    }

    st.width = W; st.height = H;
    st.bgType = 'gradient'; st.bgGradType = 'linear';
    st.bgColor = tpl.c1; st.bgColor2 = tpl.c2; st.bgColor3 = '';
    st.bgBlur = 0; st.bgImageSrc = null; st.bgImageEl = null;
    st.frame = { style: 'none', color: tpl.acc || '#FFFFFF', width: 20 };
    st.globalFx = IG.defaultFx();
    st.layers = [];
    st.selectedId = null;
    st.soloId = null;

    const unit = Math.min(W, H);
    const addTxt = (text, opts = {}) => {
      const l = {
        id: IG.uid(), type: 'text', name: text.slice(0, 18), text,
        x: W * 0.5, y: H * 0.5, rotation: 0, opacity: 1, skewX: 0, skewY: 0,
        fontSize: Math.round(unit * 0.08), font: tpl.font || 'Montserrat',
        fillMode: 'solid', color: '#FFFFFF', color2: tpl.acc || '#FACC15', color3: '',
        useGradient: false, textureSrc: null, bold: true, italic: false, underline: false,
        uppercase: false, align: 'center', lineHeight: 1.2, letterSpacing: 0, wordSpacing: 0, curve: 0,
        strokeWidth: 0, strokeColor: '#000000', stroke2Width: 0, stroke2Color: '#FFFFFF',
        stroke3Width: 0, stroke3Color: '#EF4444', shadowBlur: 12, shadowColor: 'rgba(0,0,0,0.55)',
        shadowX: 0, shadowY: 4, innerShadowBlur: 0, innerShadowColor: '#000000',
        emboss: false, reflection: false, bgEnabled: false, bgGradient: false,
        bgColor: '#0F172A', bgColor2: '#F97316', bgTextureSrc: null, bgRadius: 12, bgPadX: 22, bgPadY: 12,
        blend: 'source-over', locked: false, hidden: false, ...opts
      };
      if (HUB.packs['fonts-pack'] && HUB.packs['fonts-pack'].ensureSingleFontLoaded) {
        HUB.packs['fonts-pack'].ensureSingleFontLoaded(l.font);
      }
      st.layers.push(l);
      return l;
    };

    const addBox = (name, x, y, w, h, opts = {}) => {
      const l = {
        id: IG.uid(), type: 'shape', name, shape: 'rounded', arrowStyle: 'classic',
        x, y, w, h, rotation: 0, opacity: 1, skewX: 0, skewY: 0,
        fillMode: 'solid', useGradient: false, color: tpl.acc || '#FACC15',
        color2: tpl.c2 || '#F97316', color3: '', textureSrc: null,
        strokeWidth: 0, strokeColor: '#FFFFFF', shadowBlur: 10, shadowColor: 'rgba(0,0,0,0.45)',
        neon: false, blend: 'source-over', locked: false, hidden: false, ...opts
      };
      st.layers.push(l);
      return l;
    };

    const addPhotoSlot = async (name, x, y, w, h, opts = {}) => {
      const isCir = opts.mask === 'circle';
      const src = makePhotoSlotDataUrl(opts.slotLabel || 'ADD PHOTO', opts.slotBg || '#1E293B', opts.slotStroke || (tpl.acc || '#94A3B8'), isCir);
      const imgEl = await IG.loadImage(src);
      const l = {
        id: IG.uid(), type: 'image', name, src, imgEl, x, y, w, h,
        rotation: 0, opacity: 1, skewX: 0, skewY: 0, flipX: false, flipY: false,
        mask: opts.mask || 'rounded', borderWidth: opts.borderWidth ?? 6, borderColor: opts.borderColor || (tpl.acc || '#FFFFFF'),
        featherBottom: opts.featherBottom || 0, shadowBlur: opts.shadowBlur ?? 16, shadowColor: 'rgba(0,0,0,0.55)',
        blend: 'source-over', fx: IG.defaultFx(), locked: false, hidden: false
      };
      st.layers.push(l);
      return l;
    };

    // --- BUILD BY STUDIO TYPE ---
    if (tpl.builder === 'thumbnail') {
      if (tpl.layout === 'thumbLeft') {
        await addPhotoSlot('Creator Photo', W * 0.27, H * 0.54, W * 0.42, H * 0.84, { mask: 'rounded', borderWidth: 6 });
        addTxt(tpl.sub, { x: W * 0.72, y: H * 0.28, fontSize: Math.round(unit * 0.068), bgEnabled: true, bgColor: '#DC2626', color: '#FFFFFF' });
        addTxt(tpl.title, { x: W * 0.72, y: H * 0.58, fontSize: Math.round(unit * 0.145), color: tpl.acc, strokeWidth: 8, strokeColor: '#000000', stroke2Width: 14, stroke2Color: '#FFFFFF', emboss: true });
      } else if (tpl.layout === 'thumbRight') {
        await addPhotoSlot('Creator Photo', W * 0.73, H * 0.54, W * 0.42, H * 0.84, { mask: 'rounded', borderWidth: 6 });
        addTxt(tpl.sub, { x: W * 0.28, y: H * 0.26, fontSize: Math.round(unit * 0.065), bgEnabled: true, bgColor: tpl.acc, color: '#0F172A' });
        addTxt(tpl.title, { x: W * 0.28, y: H * 0.58, fontSize: Math.round(unit * 0.145), color: '#FFFFFF', strokeWidth: 8, strokeColor: '#000000', shadowBlur: 20 });
      } else if (tpl.layout === 'thumbBehind') {
        addTxt(tpl.title, { x: W * 0.5, y: H * 0.34, fontSize: Math.round(unit * 0.22), color: tpl.acc, strokeWidth: 6, strokeColor: '#000000', opacity: 0.94 });
        await addPhotoSlot('Center Cutout', W * 0.5, H * 0.62, W * 0.36, H * 0.72, { mask: 'circle', borderWidth: 8, slotLabel: 'CUTOUT PHOTO' });
        addTxt(tpl.sub, { x: W * 0.5, y: H * 0.88, fontSize: Math.round(unit * 0.065), bgEnabled: true, bgColor: '#0F172A', color: '#FFFFFF' });
      } else if (tpl.layout === 'thumbSplit') {
        addBox('Left Panel', W * 0.25, H * 0.5, W * 0.5, H, { shape: 'rect', color: '#7F1D1D', shadowBlur: 0 });
        addBox('Right Panel', W * 0.75, H * 0.5, W * 0.5, H, { shape: 'rect', color: '#14532D', shadowBlur: 0 });
        await addPhotoSlot('Before Photo', W * 0.24, H * 0.56, W * 0.38, H * 0.64, { slotLabel: 'BEFORE' });
        await addPhotoSlot('After Photo', W * 0.76, H * 0.56, W * 0.38, H * 0.64, { slotLabel: 'AFTER' });
        addTxt('VS', { x: W * 0.5, y: H * 0.52, fontSize: Math.round(unit * 0.12), bgEnabled: true, bgColor: '#FACC15', color: '#0F172A', bgRadius: 40 });
        addTxt(tpl.title, { x: W * 0.5, y: H * 0.14, fontSize: Math.round(unit * 0.10), color: '#FFFFFF', strokeWidth: 7, strokeColor: '#000000' });
      } else {
        await addPhotoSlot('Strip 1', W * 0.18, H * 0.45, W * 0.30, H * 0.74, { slotLabel: 'PHOTO 1' });
        await addPhotoSlot('Strip 2', W * 0.50, H * 0.45, W * 0.30, H * 0.74, { slotLabel: 'PHOTO 2' });
        await addPhotoSlot('Strip 3', W * 0.82, H * 0.45, W * 0.30, H * 0.74, { slotLabel: 'PHOTO 3' });
        addTxt(tpl.title, { x: W * 0.5, y: H * 0.83, fontSize: Math.round(unit * 0.13), color: tpl.acc, strokeWidth: 8, strokeColor: '#000000' });
      }
    }

    else if (tpl.builder === 'business') {
      if (tpl.layout === 'bizHero') {
        addTxt(tpl.title, { x: W * 0.5, y: H * 0.13, fontSize: Math.round(unit * 0.10), color: tpl.acc, strokeWidth: 5, strokeColor: '#000000' });
        addTxt(tpl.sub, { x: W * 0.5, y: H * 0.22, fontSize: Math.round(unit * 0.044), color: '#FFFFFF' });
        await addPhotoSlot('Product Photo', W * 0.5, H * 0.54, W * 0.74, H * 0.48, { mask: 'rounded', borderWidth: 8, slotLabel: 'PRODUCT PHOTO' });
        addTxt(tpl.badge, { x: W * 0.80, y: H * 0.34, fontSize: Math.round(unit * 0.052), bgEnabled: true, bgColor: '#DC2626', color: '#FEF08A', rotation: 10, bgRadius: 30 });
        addTxt('📞 +91 98XXX XXXXX  •  ORDER NOW', { x: W * 0.5, y: H * 0.88, fontSize: Math.round(unit * 0.042), bgEnabled: true, bgColor: tpl.acc, color: '#0F172A', bgRadius: 24 });
      } else if (tpl.layout === 'bizMenu') {
        addTxt(tpl.title, { x: W * 0.5, y: H * 0.10, fontSize: Math.round(unit * 0.092), color: tpl.acc });
        addBox('Menu Card', W * 0.32, H * 0.52, W * 0.54, H * 0.62, { color: 'rgba(15,23,42,0.82)', strokeWidth: 4, strokeColor: tpl.acc });
        addTxt('• Special Item 1 .... ₹99\n• Special Item 2 .... ₹149\n• Family Combo .... ₹299\n• Deluxe Pack ....... ₹499', { x: W * 0.32, y: H * 0.52, fontSize: Math.round(unit * 0.038), align: 'left', lineHeight: 1.8 });
        await addPhotoSlot('Dish 1', W * 0.78, H * 0.38, W * 0.32, W * 0.32, { mask: 'circle', slotLabel: 'ITEM 1' });
        await addPhotoSlot('Dish 2', W * 0.78, H * 0.68, W * 0.32, W * 0.32, { mask: 'circle', slotLabel: 'ITEM 2' });
        addTxt(tpl.badge + '  •  CALL: 98XXXXXX00', { x: W * 0.5, y: H * 0.91, fontSize: Math.round(unit * 0.040), bgEnabled: true, bgColor: tpl.acc, color: '#0F172A' });
      } else if (tpl.layout === 'bizCircles') {
        addTxt(tpl.title, { x: W * 0.5, y: H * 0.12, fontSize: Math.round(unit * 0.095), color: tpl.acc });
        addTxt(tpl.sub, { x: W * 0.5, y: H * 0.20, fontSize: Math.round(unit * 0.042) });
        await addPhotoSlot('Photo 1', W * 0.22, H * 0.45, W * 0.28, W * 0.28, { mask: 'circle', slotLabel: 'PHOTO 1' });
        await addPhotoSlot('Photo 2', W * 0.50, H * 0.45, W * 0.32, W * 0.32, { mask: 'circle', slotLabel: 'MAIN' });
        await addPhotoSlot('Photo 3', W * 0.78, H * 0.45, W * 0.28, W * 0.28, { mask: 'circle', slotLabel: 'PHOTO 3' });
        addTxt(tpl.badge, { x: W * 0.5, y: H * 0.72, fontSize: Math.round(unit * 0.068), bgEnabled: true, bgColor: tpl.acc, color: '#0F172A', bgRadius: 24 });
        addTxt('📍 Your Shop Address  |  📞 98XXXXXX00', { x: W * 0.5, y: H * 0.88, fontSize: Math.round(unit * 0.036) });
      } else if (tpl.layout === 'bizDiag') {
        addBox('Accent Ribbon', W * 0.5, H * 0.22, W * 1.1, H * 0.16, { shape: 'rect', color: tpl.acc, rotation: -6 });
        addTxt(tpl.title, { x: W * 0.5, y: H * 0.22, fontSize: Math.round(unit * 0.092), color: '#0F172A', rotation: -6, shadowBlur: 0 });
        await addPhotoSlot('Hero Image', W * 0.5, H * 0.58, W * 0.76, H * 0.44, { mask: 'rounded', borderWidth: 8 });
        addTxt(tpl.sub + ' • ' + tpl.badge, { x: W * 0.5, y: H * 0.89, fontSize: Math.round(unit * 0.044), color: tpl.acc });
      } else {
        addTxt(tpl.title, { x: W * 0.34, y: H * 0.16, fontSize: Math.round(unit * 0.088), color: tpl.acc, align: 'left' });
        addTxt('✓ Best Quality\n✓ Fast Delivery\n✓ Best Price', { x: W * 0.30, y: H * 0.48, fontSize: Math.round(unit * 0.042), align: 'left', lineHeight: 1.7 });
        await addPhotoSlot('Brand Photo', W * 0.72, H * 0.48, W * 0.44, H * 0.52, { mask: 'rounded', borderWidth: 6 });
        addTxt(tpl.badge + '  |  📞 +91 98XXXXXX00', { x: W * 0.5, y: H * 0.88, fontSize: Math.round(unit * 0.042), bgEnabled: true, bgColor: tpl.acc, color: '#0F172A' });
      }
    }

    else if (tpl.builder === 'news') {
      if (tpl.layout === 'newsBroadcast' || tpl.layout === 'newsDual') {
        addBox('Top Live Bar', W * 0.10, H * 0.08, W * 0.14, H * 0.07, { color: '#DC2626' });
        addTxt('● LIVE', { x: W * 0.10, y: H * 0.08, fontSize: Math.round(unit * 0.042), color: '#FFFFFF', shadowBlur: 0 });
        if (tpl.layout === 'newsDual') {
          await addPhotoSlot('Anchor Cam', W * 0.28, H * 0.45, W * 0.42, H * 0.56, { slotLabel: 'ANCHOR' });
          await addPhotoSlot('Report Cam', W * 0.72, H * 0.45, W * 0.42, H * 0.56, { slotLabel: 'LIVE FEED' });
        } else {
          await addPhotoSlot('News Visual', W * 0.5, H * 0.44, W * 0.86, H * 0.60, { slotLabel: 'NEWS PHOTO' });
        }
        addBox('Lower Third', W * 0.5, H * 0.88, W, H * 0.20, { shape: 'rect', color: '#DC2626', shadowBlur: 0 });
        addTxt(tpl.tag, { x: W * 0.18, y: H * 0.82, fontSize: Math.round(unit * 0.062), bgEnabled: true, bgColor: '#FEF08A', color: '#0F172A' });
        addTxt(tpl.headline, { x: W * 0.56, y: H * 0.90, fontSize: Math.round(unit * 0.052), color: '#FFFFFF' });
      } else if (tpl.layout === 'newsPaper') {
        st.bgType = 'color'; st.bgColor = '#F5F5F4';
        addTxt(tpl.tag, { x: W * 0.5, y: H * 0.10, fontSize: Math.round(unit * 0.10), font: 'Playfair Display', color: '#1C1917', shadowBlur: 0 });
        addBox('Rule Line', W * 0.5, H * 0.16, W * 0.88, 6, { shape: 'rect', color: '#1C1917', shadowBlur: 0 });
        await addPhotoSlot('Main Photo', W * 0.5, H * 0.46, W * 0.84, H * 0.44, { mask: 'rect', borderColor: '#1C1917', borderWidth: 4, slotBg: '#E7E5E4', slotStroke: '#44403C' });
        addTxt(tpl.headline, { x: W * 0.5, y: H * 0.78, fontSize: Math.round(unit * 0.056), font: 'Playfair Display', color: '#1C1917', shadowBlur: 0 });
        addTxt('EDITION 2026  •  EXCLUSIVE REPORT  •  PAGE 01', { x: W * 0.5, y: H * 0.91, fontSize: Math.round(unit * 0.030), color: '#DC2626', shadowBlur: 0 });
      } else {
        await addPhotoSlot('News Photo', W * 0.5, H * 0.36, W * 0.90, H * 0.54, { mask: 'rounded', borderWidth: 5 });
        addTxt(tpl.tag, { x: W * 0.28, y: H * 0.66, fontSize: Math.round(unit * 0.064), bgEnabled: true, bgColor: '#DC2626', color: '#FFFFFF' });
        addTxt(tpl.headline, { x: W * 0.5, y: H * 0.79, fontSize: Math.round(unit * 0.054), color: tpl.acc });
        addTxt('FOLLOW FOR DAILY UPDATES  •  @YOURNEWS', { x: W * 0.5, y: H * 0.93, fontSize: Math.round(unit * 0.032), bgEnabled: true, bgColor: '#0F172A', color: '#FFFFFF' });
      }
    }

    else if (tpl.builder === 'wedding') {
      st.frame = { style: 'royal', color: tpl.acc, width: 22 };
      const isLight = ['#FAF3E6','#FFFBEB','#F5EFE6','#FAF5EB','#F3E8FF','#FFFFFF','#FFF1F2','#F8FAFC','#FDF2F8'].includes(tpl.c1);
      const txtCol = isLight ? tpl.acc : '#FEF08A';
      const bodyCol = isLight ? '#29170D' : '#FFFFFF';
      if (tpl.layout === 'wedArch' || tpl.layout === 'wedPhoto') {
        addBox('Royal Arch', W * 0.5, H * 0.5, W * 0.84, H * 0.84, { shape: 'arch', color: 'rgba(255,255,255,0.06)', strokeWidth: 6, strokeColor: tpl.acc, shadowBlur: 0 });
      }
      addTxt(tpl.topTxt, { x: W * 0.5, y: H * 0.14, fontSize: Math.round(unit * 0.044), color: txtCol, font: 'Tiro Devanagari Hindi', shadowBlur: 0 });
      addTxt(tpl.heading, { x: W * 0.5, y: H * 0.24, fontSize: Math.round(unit * 0.088), color: txtCol, font: tpl.font, emboss: !isLight, shadowBlur: isLight ? 0 : 12 });
      if (tpl.layout === 'wedPhoto') {
        await addPhotoSlot('Couple Photo', W * 0.5, H * 0.48, W * 0.46, W * 0.46, { mask: 'circle', borderWidth: 8, borderColor: tpl.acc, slotLabel: 'COUPLE PHOTO' });
        addTxt(tpl.names, { x: W * 0.5, y: H * 0.72, fontSize: Math.round(unit * 0.072), color: txtCol, font: tpl.font, shadowBlur: 0 });
        addTxt(tpl.details, { x: W * 0.5, y: H * 0.84, fontSize: Math.round(unit * 0.038), color: bodyCol, shadowBlur: 0 });
      } else if (tpl.layout === 'wedCal') {
        addTxt(tpl.names, { x: W * 0.5, y: H * 0.36, fontSize: Math.round(unit * 0.078), color: txtCol, font: tpl.font, shadowBlur: 0 });
        const calUrl = makeCalendarDataUrl(bdayCalCfg.month, bdayCalCfg.year, bdayCalCfg.day, '#FFFFFF', tpl.acc);
        const calImg = await IG.loadImage(calUrl);
        st.layers.push({ id: IG.uid(), type: 'image', name: 'Wedding Date Calendar', src: calUrl, imgEl: calImg, x: W * 0.5, y: H * 0.62, w: W * 0.68, h: W * 0.56, rotation: 0, opacity: 1, skewX: 0, skewY: 0, flipX: false, flipY: false, mask: 'none', borderWidth: 0, borderColor: '#FFF', featherBottom: 0, shadowBlur: 12, shadowColor: 'rgba(0,0,0,0.4)', blend: 'source-over', fx: IG.defaultFx(), locked: false, hidden: false });
        addTxt(tpl.details, { x: W * 0.5, y: H * 0.88, fontSize: Math.round(unit * 0.038), color: bodyCol, shadowBlur: 0 });
      } else {
        addTxt('With the blessings of our families,\nwe cordially invite you to celebrate', { x: W * 0.5, y: H * 0.38, fontSize: Math.round(unit * 0.036), color: bodyCol, shadowBlur: 0, lineHeight: 1.5 });
        addTxt(tpl.names, { x: W * 0.5, y: H * 0.54, fontSize: Math.round(unit * 0.088), color: txtCol, font: tpl.font, shadowBlur: isLight ? 0 : 10 });
        addTxt(tpl.details, { x: W * 0.5, y: H * 0.72, fontSize: Math.round(unit * 0.042), color: bodyCol, bgEnabled: true, bgColor: isLight ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.12)', shadowBlur: 0 });
        addTxt('RSVP: Family Name  •  +91 98XXXXXX00', { x: W * 0.5, y: H * 0.86, fontSize: Math.round(unit * 0.034), color: txtCol, shadowBlur: 0 });
      }
    }

    else if (tpl.builder === 'birthday') {
      const isLight = ['#FFF1F2','#E0F2FE','#FDF2F8','#FAF5EB','#F8FAFC','#F3E8FF','#FFF7ED','#FFFBEB','#F5EFE6','#FFFFFF'].includes(tpl.c1);
      const bodyCol = isLight ? '#1E293B' : '#FFFFFF';
      if (tpl.layout === 'bdayCalendar') {
        await addPhotoSlot('Birthday Photo', W * 0.5, H * 0.34, W * 0.62, H * 0.44, { mask: 'rounded', borderWidth: 8, borderColor: tpl.acc });
        addTxt(tpl.headTxt + ' ' + tpl.nameTxt, { x: W * 0.5, y: H * 0.62, fontSize: Math.round(unit * 0.072), color: tpl.acc, font: tpl.font, shadowBlur: isLight ? 0 : 10 });
        const calUrl = makeCalendarDataUrl(bdayCalCfg.month, bdayCalCfg.year, bdayCalCfg.day, '#FFFFFF', tpl.acc);
        const calImg = await IG.loadImage(calUrl);
        st.layers.push({ id: IG.uid(), type: 'image', name: 'Birthday Calendar', src: calUrl, imgEl: calImg, x: W * 0.5, y: H * 0.82, w: W * 0.62, h: H * 0.28, rotation: 0, opacity: 1, skewX: 0, skewY: 0, flipX: false, flipY: false, mask: 'none', borderWidth: 0, borderColor: '#FFF', featherBottom: 0, shadowBlur: 12, shadowColor: 'rgba(0,0,0,0.4)', blend: 'source-over', fx: IG.defaultFx(), locked: false, hidden: false });
      } else if (tpl.layout === 'bdayCollage') {
        addTxt(tpl.headTxt, { x: W * 0.5, y: H * 0.10, fontSize: Math.round(unit * 0.088), color: tpl.acc, font: tpl.font, shadowBlur: isLight ? 0 : 10 });
        await addPhotoSlot('Photo 1', W * 0.27, H * 0.34, W * 0.40, H * 0.26, { slotLabel: 'PIC 1' });
        await addPhotoSlot('Photo 2', W * 0.73, H * 0.34, W * 0.40, H * 0.26, { slotLabel: 'PIC 2' });
        await addPhotoSlot('Photo 3', W * 0.27, H * 0.64, W * 0.40, H * 0.26, { slotLabel: 'PIC 3' });
        await addPhotoSlot('Photo 4', W * 0.73, H * 0.64, W * 0.40, H * 0.26, { slotLabel: 'PIC 4' });
        addTxt(tpl.nameTxt + '  •  ' + tpl.wishTxt, { x: W * 0.5, y: H * 0.88, fontSize: Math.round(unit * 0.044), color: bodyCol, shadowBlur: 0 });
      } else if (tpl.layout === 'bdayBigName') {
        addTxt(tpl.nameTxt, { x: W * 0.5, y: H * 0.36, fontSize: Math.round(unit * 0.24), color: tpl.acc, font: 'Anton', opacity: 0.88, shadowBlur: 0 });
        await addPhotoSlot('Main Portrait', W * 0.5, H * 0.52, W * 0.58, H * 0.56, { mask: 'rounded', borderWidth: 8, borderColor: '#FFFFFF' });
        addTxt(tpl.headTxt, { x: W * 0.5, y: H * 0.86, fontSize: Math.round(unit * 0.075), color: bodyCol, font: tpl.font, shadowBlur: 0 });
      } else if (tpl.layout === 'bdayNumber') {
        addTxt('1', { x: W * 0.25, y: H * 0.48, fontSize: Math.round(unit * 0.46), color: tpl.acc, font: 'Anton', strokeWidth: 8, strokeColor: '#FFFFFF', opacity: 0.9 });
        await addPhotoSlot('Kid / Star Photo', W * 0.62, H * 0.44, W * 0.52, H * 0.50, { mask: 'circle', borderWidth: 10, borderColor: tpl.acc });
        addTxt(tpl.headTxt + '\n' + tpl.nameTxt, { x: W * 0.5, y: H * 0.82, fontSize: Math.round(unit * 0.072), color: bodyCol, font: tpl.font, shadowBlur: 0 });
      } else {
        st.frame = { style: 'double', color: tpl.acc, width: 18 };
        addTxt(tpl.headTxt, { x: W * 0.5, y: H * 0.16, fontSize: Math.round(unit * 0.092), color: tpl.acc, font: tpl.font, shadowBlur: isLight ? 0 : 10 });
        await addPhotoSlot('Birthday Photo', W * 0.5, H * 0.48, W * 0.56, W * 0.56, { mask: 'circle', borderWidth: 8, borderColor: tpl.acc });
        addTxt(tpl.nameTxt, { x: W * 0.5, y: H * 0.78, fontSize: Math.round(unit * 0.076), color: tpl.acc, shadowBlur: 0 });
        addTxt(tpl.wishTxt, { x: W * 0.5, y: H * 0.88, fontSize: Math.round(unit * 0.038), color: bodyCol, shadowBlur: 0 });
      }
    }

    else if (tpl.builder === 'shayari') {
      const isLight = ['#FAF5EB','#FDF2F8','#FEF3C7','#FFFFFF'].includes(tpl.c1);
      const txtCol = isLight ? tpl.acc : '#FFFFFF';
      if (tpl.layout === 'shPhotoTop') {
        await addPhotoSlot('Your Photo', W * 0.5, H * 0.34, W * 0.78, H * 0.46, { mask: 'rounded', borderWidth: 6, borderColor: tpl.acc });
        addTxt(tpl.text, { x: W * 0.5, y: H * 0.74, fontSize: Math.round(unit * 0.048), font: tpl.font, color: txtCol, lineHeight: 1.5, shadowBlur: isLight ? 0 : 10 });
      } else if (tpl.layout === 'shCircleDP') {
        await addPhotoSlot('Profile Photo', W * 0.5, H * 0.28, unit * 0.34, unit * 0.34, { mask: 'circle', borderWidth: 8, borderColor: tpl.acc, slotLabel: 'YOUR DP' });
        addTxt(tpl.text, { x: W * 0.5, y: H * 0.66, fontSize: Math.round(unit * 0.052), font: tpl.font, color: txtCol, lineHeight: 1.55, shadowBlur: isLight ? 0 : 10 });
      } else if (tpl.layout === 'shPaperBox') {
        addBox('Quote Card', W * 0.5, H * 0.5, W * 0.84, H * 0.62, { color: isLight ? '#FFFFFF' : 'rgba(15,23,42,0.82)', strokeWidth: 4, strokeColor: tpl.acc });
        addTxt('❝', { x: W * 0.5, y: H * 0.27, fontSize: Math.round(unit * 0.12), color: tpl.acc, shadowBlur: 0 });
        addTxt(tpl.text, { x: W * 0.5, y: H * 0.54, fontSize: Math.round(unit * 0.050), font: tpl.font, color: txtCol, lineHeight: 1.55, shadowBlur: 0 });
      } else {
        st.frame = { style: 'double', color: tpl.acc, width: 16 };
        addTxt(tpl.text, { x: W * 0.5, y: H * 0.48, fontSize: Math.round(unit * 0.056), font: tpl.font, color: txtCol, lineHeight: 1.6, shadowBlur: isLight ? 0 : 12 });
      }
      addTxt('@YourName  •  IntraGraphic', { x: W * 0.5, y: H * 0.92, fontSize: Math.round(unit * 0.030), color: tpl.acc, shadowBlur: 0 });
    }

    else if (tpl.builder === 'idcard') {
      st.bgType = 'color'; st.bgColor = tpl.c1;
      const isDark = ['#09090B','#0F172A'].includes(tpl.c1);
      const ink = isDark ? '#FFFFFF' : '#0F172A';
      // FRONT PAGE
      addBox('Header Band', W * 0.5, H * 0.12, W, H * 0.24, { shape: 'rect', color: tpl.c2, shadowBlur: 0 });
      addTxt(tpl.org, { x: W * 0.5, y: H * 0.11, fontSize: Math.round(unit * 0.068), color: '#FFFFFF', shadowBlur: 0 });
      const isCir = tpl.layout === 'idCircle2p' || tpl.layout === 'idMinimal';
      if (tpl.layout === 'idHoriz') {
        await addPhotoSlot('ID Photo', W * 0.22, H * 0.58, H * 0.48, H * 0.48, { mask: isCir ? 'circle' : 'rounded', borderColor: tpl.c2, borderWidth: 6, slotLabel: 'PHOTO' });
        addTxt(tpl.person, { x: W * 0.64, y: H * 0.40, fontSize: Math.round(unit * 0.072), color: ink, shadowBlur: 0 });
        addTxt(tpl.role, { x: W * 0.64, y: H * 0.52, fontSize: Math.round(unit * 0.042), color: tpl.c2, shadowBlur: 0 });
        addTxt('ID No : 2026-0142\nPhone : +91 98XXX XXXXX\nValid : Dec 2027', { x: W * 0.64, y: H * 0.74, fontSize: Math.round(unit * 0.036), color: ink, align: 'left', shadowBlur: 0, lineHeight: 1.55 });
      } else {
        await addPhotoSlot('ID Photo', W * 0.5, H * 0.36, W * 0.44, W * 0.44, { mask: isCir ? 'circle' : 'rounded', borderColor: tpl.c2, borderWidth: 8, slotLabel: 'ID PHOTO' });
        addTxt(tpl.person, { x: W * 0.5, y: H * 0.57, fontSize: Math.round(unit * 0.078), color: ink, shadowBlur: 0 });
        addTxt(tpl.role, { x: W * 0.5, y: H * 0.64, fontSize: Math.round(unit * 0.044), bgEnabled: true, bgColor: tpl.c2, color: '#FFFFFF', shadowBlur: 0 });
        addTxt('ID No    : 2026-0142\nDOB      : 15/08/2004\nPhone   : +91 98XXX XXXXX\nAddress : City, India', { x: W * 0.5, y: H * 0.79, fontSize: Math.round(unit * 0.040), color: ink, align: 'left', shadowBlur: 0, lineHeight: 1.55 });
        addBox('Footer Bar', W * 0.5, H * 0.96, W, H * 0.08, { shape: 'rect', color: tpl.c2, shadowBlur: 0 });
      }

      // Auto-create BACK SIDE (Page 2) for Front + Back ID Cards!
      if (tpl.layout === 'idFrontBack' || tpl.layout === 'idCircle2p') {
        const frontSnap = IG.serializePage();
        st.layers = [];
        addBox('Back Top Band', W * 0.5, H * 0.08, W, H * 0.16, { shape: 'rect', color: tpl.c2, shadowBlur: 0 });
        addTxt(tpl.org + ' (BACK)', { x: W * 0.5, y: H * 0.08, fontSize: Math.round(unit * 0.056), color: '#FFFFFF', shadowBlur: 0 });
        addTxt('TERMS & INSTRUCTIONS:\n• Carry this card at all times.\n• If found, please return to office.\n• Non-transferable identity card.', { x: W * 0.5, y: H * 0.34, fontSize: Math.round(unit * 0.038), color: ink, align: 'left', shadowBlur: 0, lineHeight: 1.6 });
        addTxt('Emergency Contact: +91 98XXX XXXXX\nEmail: info@organization.com', { x: W * 0.5, y: H * 0.60, fontSize: Math.round(unit * 0.038), color: tpl.c2, shadowBlur: 0, lineHeight: 1.5 });
        addTxt('Authorized Signature\n___________________', { x: W * 0.5, y: H * 0.82, fontSize: Math.round(unit * 0.036), color: ink, shadowBlur: 0 });
        addBox('Back Bottom', W * 0.5, H * 0.96, W, H * 0.08, { shape: 'rect', color: tpl.c2, shadowBlur: 0 });
        const backSnap = IG.serializePage();
        st.pages = [frontSnap, backSnap];
        st.currentPageIdx = 0;
        await IG.restoreSnapshot(frontSnap);
        IG.renderPageStrip();
        IG.showToast('ID Card Front + Back (2 Pages) ready!');
        return;
      }
    }

    else if (tpl.builder === 'social') {
      if (tpl.layout === 'socDP') {
        addBox('Outer Ring', W * 0.5, H * 0.5, W * 0.90, H * 0.90, { shape: 'circle', color: 'rgba(255,255,255,0.06)', strokeWidth: 16, strokeColor: tpl.acc });
        addTxt(tpl.title, { x: W * 0.5, y: H * 0.34, fontSize: Math.round(unit * 0.16), color: tpl.acc, font: 'Anton', strokeWidth: 6, strokeColor: '#000000' });
        await addPhotoSlot('DP Photo', W * 0.5, H * 0.56, W * 0.56, H * 0.56, { mask: 'circle', borderWidth: 8, borderColor: tpl.acc, slotLabel: 'YOUR DP' });
        addTxt(tpl.sub, { x: W * 0.5, y: H * 0.86, fontSize: Math.round(unit * 0.052), bgEnabled: true, bgColor: '#0F172A', color: '#FFFFFF' });
      } else if (tpl.layout === 'socHighlight') {
        addBox('Highlight Circle', W * 0.5, H * 0.5, W * 0.82, H * 0.82, { shape: 'circle', color: tpl.c2, strokeWidth: 18, strokeColor: tpl.acc });
        addTxt(tpl.title, { x: W * 0.5, y: H * 0.46, fontSize: Math.round(unit * 0.12), color: tpl.acc, font: 'Montserrat' });
        addTxt(tpl.sub, { x: W * 0.5, y: H * 0.62, fontSize: Math.round(unit * 0.048), color: '#FFFFFF' });
      } else if (tpl.layout === 'socYTBanner') {
        // Exact YouTube TV/Desktop/Mobile Safe Area Box (1546 × 423 centered in 2560 × 1440)
        addBox('All Devices Safe Zone', W * 0.5, H * 0.5, W * 0.604, H * 0.294, { shape: 'rect', color: 'rgba(255,255,255,0.08)', strokeWidth: 6, strokeColor: tpl.acc });
        await addPhotoSlot('Channel DP', W * 0.28, H * 0.5, H * 0.22, H * 0.22, { mask: 'circle', borderWidth: 6, borderColor: tpl.acc, slotLabel: 'LOGO' });
        addTxt(tpl.title, { x: W * 0.54, y: H * 0.46, fontSize: Math.round(H * 0.085), color: tpl.acc, font: 'Bebas Neue' });
        addTxt(tpl.sub + '  •  SUBSCRIBE', { x: W * 0.54, y: H * 0.56, fontSize: Math.round(H * 0.036), color: '#FFFFFF' });
      } else if (tpl.layout === 'socFBCover') {
        await addPhotoSlot('Cover Photo', W * 0.22, H * 0.5, H * 0.72, H * 0.72, { mask: 'circle', borderWidth: 8, borderColor: tpl.acc });
        addTxt(tpl.title, { x: W * 0.62, y: H * 0.40, fontSize: Math.round(H * 0.18), color: tpl.acc, font: 'Anton' });
        addTxt(tpl.sub, { x: W * 0.62, y: H * 0.68, fontSize: Math.round(H * 0.08), bgEnabled: true, bgColor: '#2563EB', color: '#FFFFFF' });
      } else {
        const isLight = tpl.c1 === '#FFFFFF' || tpl.c1 === '#FAF5EB';
        addBox('Post Card', W * 0.5, H * 0.5, W * 0.88, H * 0.86, { color: isLight ? '#FFFFFF' : '#0F172A', strokeWidth: 4, strokeColor: tpl.acc });
        addTxt('@' + tpl.title.toLowerCase(), { x: W * 0.30, y: H * 0.13, fontSize: Math.round(unit * 0.042), color: isLight ? '#0F172A' : '#FFFFFF', shadowBlur: 0 });
        await addPhotoSlot('Post Media', W * 0.5, H * 0.50, W * 0.80, H * 0.56, { mask: 'rect', borderWidth: 0, slotLabel: 'POST PHOTO' });
        addTxt('❤️  💬  ✈️     ' + tpl.sub, { x: W * 0.5, y: H * 0.85, fontSize: Math.round(unit * 0.042), color: isLight ? '#0F172A' : '#FFFFFF', shadowBlur: 0 });
      }
    }

    else if (tpl.builder === 'photoedit') {
      const isLight = ['#FAF5EB','#FAF3E6','#F3E8FF','#F5EFE6','#FFF1F2','#E7D5C0','#E7E5E4','#FFFFFF'].includes(tpl.c1);
      if (tpl.layout === 'peTorn3') {
        await addPhotoSlot('Top Strip', W * 0.5, H * 0.19, W * 0.90, H * 0.27, { mask: 'rect', borderWidth: 6, borderColor: '#FFFFFF', slotLabel: 'B&W TOP' });
        await addPhotoSlot('Center Color', W * 0.5, H * 0.50, W * 0.92, H * 0.30, { mask: 'rect', borderWidth: 8, borderColor: tpl.acc, slotLabel: 'COLOR CENTER' });
        await addPhotoSlot('Bottom Strip', W * 0.5, H * 0.81, W * 0.90, H * 0.27, { mask: 'rect', borderWidth: 6, borderColor: '#FFFFFF', slotLabel: 'B&W BOTTOM' });
      } else if (tpl.layout === 'peSlices') {
        for (let i = 0; i < 4; i++) {
          await addPhotoSlot(`Slice ${i+1}`, W * (0.17 + i * 0.22), H * (0.48 + (i % 2 ? 0.04 : -0.04)), W * 0.19, H * 0.62, { mask: 'rounded', borderWidth: 4, slotLabel: `P${i+1}` });
        }
        addTxt(tpl.title, { x: W * 0.5, y: H * 0.88, fontSize: Math.round(unit * 0.088), color: tpl.acc, shadowBlur: isLight ? 0 : 12 });
      } else if (tpl.layout === 'peSideName') {
        addTxt(tpl.title, { x: W * 0.22, y: H * 0.50, fontSize: Math.round(unit * 0.20), color: tpl.acc, font: 'Anton', rotation: -90, shadowBlur: 0 });
        await addPhotoSlot('Portrait Photo', W * 0.64, H * 0.50, W * 0.58, H * 0.78, { mask: 'rounded', borderWidth: 6, borderColor: tpl.acc });
      } else if (tpl.layout === 'peSunHalo') {
        addBox('Sun Halo', W * 0.5, H * 0.38, W * 0.64, W * 0.64, { shape: 'circle', color: tpl.acc, shadowBlur: 24, shadowColor: tpl.acc });
        await addPhotoSlot('Cutout Portrait', W * 0.5, H * 0.52, W * 0.58, H * 0.60, { mask: 'circle', borderWidth: 6, borderColor: '#FFFFFF' });
        addTxt(tpl.title, { x: W * 0.5, y: H * 0.86, fontSize: Math.round(unit * 0.095), color: isLight ? '#0F172A' : '#FFFFFF', font: 'Playfair Display', shadowBlur: 0 });
      } else {
        await addPhotoSlot('Polaroid 1', W * 0.32, H * 0.36, W * 0.44, H * 0.36, { rotation: -6, borderWidth: 14, borderColor: '#FFFFFF', slotLabel: 'PIC 1' });
        await addPhotoSlot('Polaroid 2', W * 0.68, H * 0.58, W * 0.44, H * 0.36, { rotation: 6, borderWidth: 14, borderColor: '#FFFFFF', slotLabel: 'PIC 2' });
        addTxt(tpl.title + ' • ' + tpl.sub, { x: W * 0.5, y: H * 0.88, fontSize: Math.round(unit * 0.056), color: tpl.acc, shadowBlur: 0 });
      }
    }

    else {
      // BOOK COVERS & FESTIVALS
      const isLight = ['#FFFFFF','#FFF7ED','#FACC15','#EAB308'].includes(tpl.c1);
      if (tpl.layout === 'bfRoyal') st.frame = { style: 'royal', color: tpl.acc, width: 20 };
      addTxt(tpl.tag, { x: W * 0.5, y: H * 0.12, fontSize: Math.round(unit * 0.044), bgEnabled: true, bgColor: tpl.acc, color: isLight ? '#FFFFFF' : '#0F172A', bgRadius: 20 });
      addTxt(tpl.title, { x: W * 0.5, y: H * 0.28, fontSize: Math.round(unit * 0.105), color: isLight ? '#0F172A' : tpl.acc, font: tpl.kind === 'book' ? 'Anton' : 'Rozha One', shadowBlur: isLight ? 0 : 12 });
      if (tpl.layout === 'bfPhoto' || tpl.layout === 'bfSplit') {
        await addPhotoSlot('Cover Art', W * 0.5, H * 0.58, W * 0.72, H * 0.40, { mask: 'rounded', borderWidth: 6, borderColor: tpl.acc, slotLabel: 'COVER ART' });
      }
      addTxt(tpl.sub, { x: W * 0.5, y: H * 0.84, fontSize: Math.round(unit * 0.048), color: isLight ? '#1E293B' : '#FFFFFF', shadowBlur: 0 });
    }

    st.pages = [IG.serializePage()];
    st.currentPageIdx = 0;
    IG.renderPageStrip();
    IG.fitStage();
    IG.pushHistory();
    IG.updateQuickPill();
    IG.renderActionStrip();
    IG.requestRender();
    HUB.pushRecent('templates', tpl.id);
    IG.showToast(`Loaded: ${tpl.name}`);
  }

  /* ==================== 6. TEMPLATES STUDIO UI ==================== */
  const RATIO_OPTS = [
    ['Auto', 'auto'], ['1:1', '1080x1080'], ['16:9', '1280x720'],
    ['9:16', '1080x1920'], ['4:5', '1080x1350'], ['2:3', '1080x1620'], ['A4', '2480x3508']
  ];

  function renderTemplatesStudio(tray, head, bindDone) {
    let cat = 'thumb', query = '', mode = 'all', visibleLimit = 20;
    let shayariTopic = 'love', shayariLimit = 25;

    tray.innerHTML = head('🧩 790+ Editable Templates & 720+ Shayaris') +
      HUB.searchBarHtml('Search templates (Vlog, Grocery, Wedding, Birthday, ID, News)...', 'tpSr') +
      `<div class="scroll-row" style="margin-bottom:6px;">
        <span style="font-size:10px;color:#94A3B8;align-self:center;font-weight:800;">SIZE:</span>
        ${RATIO_OPTS.map(([lb, val]) => `<button class="btn sm ${chosenRatio === val ? 'active' : ''}" data-tprat="${val}">${lb}</button>`).join('')}
      </div>
      <div class="sub-tabs" id="tpCatTabs">
        ${TPL_CATS.map(c => `<button class="sub-tab ${c.id === cat ? 'active' : ''}" data-tpc="${c.id}">${c.label}</button>`).join('')}
      </div>
      <div id="tpExtraBar"></div>
      <div class="tp-grid-wrap" id="tpWrap">
        <div id="tpContent"></div>
        <div style="text-align:center;margin-top:8px;">
          <button class="btn sm" id="tpMoreBtn" style="display:none;">Load More ↓</button>
        </div>
        <div style="text-align:center;">
          <button class="bg-go-top" id="tpGoTop">▲ GO TO TOP</button>
        </div>
      </div>`;

    const wrap = document.getElementById('tpWrap');
    const content = document.getElementById('tpContent');
    const extraBar = document.getElementById('tpExtraBar');
    const moreBtn = document.getElementById('tpMoreBtn');
    const goTop = document.getElementById('tpGoTop');
    const srchIn = document.getElementById('tpSrIn');
    const favBtn = document.getElementById('tpSrFavBtn');
    const recBtn = document.getElementById('tpSrRecBtn');

    function renderExtraControls() {
      if (cat === 'birthday' || cat === 'wedding') {
        const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
        extraBar.innerHTML = `<div class="row" style="background:#0F172A;padding:5px 7px;border-radius:9px;margin-bottom:6px;">
          <span style="font-size:10.5px;color:#5EEAD4;font-weight:800;white-space:nowrap;">📅 Date:</span>
          <select id="tpCalM" class="select" style="height:28px;padding:2px 6px;font-size:11px;">${months.map((m,i)=>`<option value="${i}" ${i===bdayCalCfg.month?'selected':''}>${m}</option>`).join('')}</select>
          <input id="tpCalD" type="number" class="input" min="1" max="31" value="${bdayCalCfg.day}" style="height:28px;width:54px;padding:2px 6px;font-size:11px;" />
          <input id="tpCalY" type="number" class="input" min="1950" max="2040" value="${bdayCalCfg.year}" style="height:28px;width:68px;padding:2px 6px;font-size:11px;" />
        </div>`;
        document.getElementById('tpCalM').onchange = e => { bdayCalCfg.month = Number(e.target.value); };
        document.getElementById('tpCalD').oninput = e => { bdayCalCfg.day = Math.max(1, Math.min(31, Number(e.target.value) || 1)); };
        document.getElementById('tpCalY').oninput = e => { bdayCalCfg.year = Number(e.target.value) || 2026; };
      } else if (cat === 'shayari') {
        extraBar.innerHTML = `<div class="scroll-row" style="margin-bottom:6px;">
          <button class="btn sm ${shayariTopic==='templates'?'active':''}" data-shtp="templates">🎨 80 Card Layouts</button>
          ${SHAYARI_TOPICS.map(t => `<button class="btn sm ${shayariTopic===t.id?'active':''}" data-shtp="${t.id}">${t.label}</button>`).join('')}
        </div>`;
        extraBar.querySelectorAll('[data-shtp]').forEach(b => b.onclick = () => {
          shayariTopic = b.dataset.shtp; shayariLimit = 25; renderExtraControls(); drawContent(true);
        });
      } else {
        extraBar.innerHTML = '';
      }
    }

    function drawContent(resetScroll = false) {
      favBtn.classList.toggle('active', mode === 'fav');
      recBtn.classList.toggle('active', mode === 'rec');
      if (resetScroll) wrap.scrollTop = 0;

      // Dedicated 720+ Shayari Text Browser when a Shayari topic is chosen
      if (cat === 'shayari' && shayariTopic !== 'templates' && mode === 'all') {
        let shList = getShayariList(shayariTopic);
        if (query) {
          const q = query.toLowerCase();
          shList = shList.filter(s => s.toLowerCase().includes(q));
        }
        const slice = shList.slice(0, shayariLimit);
        content.innerHTML = slice.map((txt, idx) => `
          <div class="tp-shayari-card">
            <div class="tp-shayari-txt">${txt}</div>
            <div class="row" style="margin-bottom:0;">
              <button class="btn sm primary full" data-shadd="${idx}">+ Add Text</button>
              <button class="btn sm teal full" data-shpost="${idx}">🖼️ Make Poster</button>
            </div>
          </div>
        `).join('') || '<div style="font-size:12px;color:#94A3B8;padding:12px;text-align:center;">No shayari matched.</div>';
        moreBtn.style.display = shList.length > shayariLimit ? 'inline-flex' : 'none';
        moreBtn.textContent = `Load More Shayari (${shList.length - shayariLimit} left) ↓`;
        content.querySelectorAll('[data-shadd]').forEach(b => b.onclick = () => {
          IG.addTextLayer(slice[Number(b.dataset.shadd)], { font: 'Kalam', fontSize: Math.round(IG.state.width * 0.048), lineHeight: 1.55 });
          IG.showToast('Shayari added to canvas!');
        });
        content.querySelectorAll('[data-shpost]').forEach(b => b.onclick = () => {
          const txt = slice[Number(b.dataset.shpost)];
          applyTemplateToCanvas({
            id: 'sh_custom', name: 'Shayari Poster', w: 1080, h: 1080,
            c1: '#0F172A', c2: '#4C0519', acc: '#FDE047', font: 'Kalam',
            builder: 'shayari', layout: 'shCircleDP', text: txt
          });
        });
        return;
      }

      let list = ALL_TEMPLATES;
      if (mode === 'fav') {
        const ids = HUB.favs.templates || [];
        list = list.filter(t => ids.includes(t.id));
      } else if (mode === 'rec') {
        const ids = HUB.getRecents('templates');
        list = ids.map(id => ALL_TEMPLATES.find(t => t.id === id)).filter(Boolean);
      } else if (query) {
        const q = query.toLowerCase();
        list = list.filter(t => t.name.toLowerCase().includes(q) || t.cat.includes(q) || (t.title || '').toLowerCase().includes(q));
      } else {
        list = list.filter(t => t.cat === cat);
      }

      const slice = list.slice(0, visibleLimit);
      if (!slice.length) {
        content.innerHTML = `<div style="font-size:12px;color:#94A3B8;padding:14px;text-align:center;">No templates found.</div>`;
        moreBtn.style.display = 'none';
        return;
      }

      content.innerHTML = `<div class="tp-grid">${slice.map(t => {
        const isF = HUB.isFav('templates', t.id);
        const isLight = ['#FFFFFF','#FAF3E6','#FFFBEB','#F5EFE6','#FAF5EB','#FFF1F2','#E0F2FE','#FDF2F8','#F8FAFC','#F3E8FF','#FEF3C7'].includes(t.c1);
        const titlePreview = t.title || t.heading || t.headTxt || t.org || t.tag || t.name;
        return `<div class="tp-card" data-tpid="${t.id}">
          <button class="ig-fav-btn ${isF ? 'on' : ''}" data-tpfav="${t.id}">♥</button>
          <div class="tp-prev" style="background:linear-gradient(135deg,${t.c1},${t.c2});">
            <span class="tp-badge">${t.w}×${t.h}</span>
            <div style="font-size:12px;font-weight:900;color:${isLight ? (t.acc || '#0F172A') : (t.acc || '#FFFFFF')};line-height:1.2;max-width:94%;overflow:hidden;text-overflow:ellipsis;">${titlePreview}</div>
            <div style="font-size:9px;color:${isLight ? '#334155' : '#E2E8F0'};margin-top:2px;opacity:0.9;">${t.layout}</div>
          </div>
          <div class="tp-nm">${t.name}</div>
        </div>`;
      }).join('')}</div>`;

      moreBtn.style.display = list.length > visibleLimit ? 'inline-flex' : 'none';
      moreBtn.textContent = `Load More (${list.length - visibleLimit} left) ↓`;

      content.querySelectorAll('[data-tpfav]').forEach(btn => btn.onclick = e => {
        e.stopPropagation();
        HUB.toggleFav('templates', btn.dataset.tpfav);
        drawContent(false);
      });
      content.querySelectorAll('[data-tpid]').forEach(card => card.onclick = () => {
        const tpl = ALL_TEMPLATES.find(x => x.id === card.dataset.tpid);
        if (tpl) applyTemplateToCanvas(tpl);
      });
    }

    tray.querySelectorAll('[data-tprat]').forEach(b => b.onclick = () => {
      chosenRatio = b.dataset.tprat;
      tray.querySelectorAll('[data-tprat]').forEach(x => x.classList.toggle('active', x === b));
      IG.showToast('Template Ratio: ' + b.textContent);
    });
    tray.querySelectorAll('#tpCatTabs .sub-tab').forEach(b => b.onclick = () => {
      cat = b.dataset.tpc; mode = 'all'; visibleLimit = 20;
      if (cat === 'shayari') shayariTopic = 'templates';
      tray.querySelectorAll('#tpCatTabs .sub-tab').forEach(x => x.classList.toggle('active', x === b));
      renderExtraControls();
      drawContent(true);
    });
    moreBtn.onclick = () => {
      if (cat === 'shayari' && shayariTopic !== 'templates') shayariLimit += 25;
      else visibleLimit += 20;
      drawContent(false);
    };
    wrap.addEventListener('scroll', () => goTop.classList.toggle('show', wrap.scrollTop > 120));
    goTop.onclick = () => wrap.scrollTo({ top: 0, behavior: 'smooth' });
    srchIn.oninput = e => { query = e.target.value.trim(); mode = 'all'; visibleLimit = 20; drawContent(true); };
    document.getElementById('tpSrClr').onclick = () => { srchIn.value = ''; query = ''; visibleLimit = 20; drawContent(true); };
    favBtn.onclick = () => { mode = mode === 'fav' ? 'all' : 'fav'; visibleLimit = 20; drawContent(true); };
    recBtn.onclick = () => { mode = mode === 'rec' ? 'all' : 'rec'; visibleLimit = 20; drawContent(true); };

    renderExtraControls();
    drawContent(true);
    bindDone();
    return true;
  }

  /* ==================== 7. UPDATE PROJECTS TAB LABEL & REGISTER PACK ==================== */
  const _prevStrip = IG.renderActionStrip;
  IG.renderActionStrip = function () {
    _prevStrip();
    if (IG.state.activeTab === 'projects') {
      IG.actionStrip.querySelectorAll('.act-btn .lb').forEach(lb => {
        if (lb.textContent.trim() === 'Templates') lb.textContent = 'Templates 790+';
      });
    }
  };

  HUB.registerPack('templates-pack', {
    TPL_CATS,
    ALL_TEMPLATES,
    SHAYARI_TOPICS,
    getShayariList,
    applyTemplateToCanvas,
    renderTool(toolId, tray, head, bindDone) {
      if (toolId === 'templates_panel') return renderTemplatesStudio(tray, head, bindDone);
      return false;
    }
  });

  IG.renderActionStrip();
})();
