/* ==========================================================================
   FIGENTRA SUPER APP — UNIFIED MASTER ENGINE (content.js)
   7 Brands • 55 Verified Social Accounts • 5 Live Sheet Tabs • 5 Sub-Apps
   ========================================================================== */

const FIGENTRA_CONFIG = {
  brandName: "FIGENTRA",
  tagline: "Official Creator, AI & Entertainment Super App",
  siteUrl: "https://figentraofficial.github.io",
  businessEmail: "figentrabusiness@gmail.com",
  floatingDmUrl: "https://www.instagram.com/figentraofficial?hvrq=N2I2Y2toYXlmbHI0",
  floatingDmHandle: "@figentraofficial",
  sheetId: "1xquCzD3BrcorI6OOSmB8XhiRtTiL0Figj6jQ5POBovs",
  tabs: {
    prompts: "Prompts",
    store: "Store",
    guides: "Guides",
    comics: "Comic",
    materials: "Materials"
  }
};

/* ==========================================================================
   FIGENTRA ECOSYSTEM APPS & GAMES (2 GAMES + 3 CREATOR APPS)
   ========================================================================== */
const FIGENTRA_APPS = [
  {
    id: "chakravyuh",
    category: "games",
    name: "Varnovya: Chakravyuh",
    nameHi: "वार्नोव्या: चक्रव्यूह 3D",
    badge: "3D Open-World Action",
    desc: "4 Seasons, 20 Real 3D Worlds, Unlimited Astra & Bombs, Rides & Mega Bosses.",
    descHi: "4 सीज़न, 20 ओपन-वर्ल्ड 3D लोकेशन, अनलिमिटेड अस्त्र, बॉम्ब और मेगा बॉस फाइट।",
    url: "./chakravyuh/",
    icon: "./chakravyuh/icon-192.png",
    accent: "#f5c451"
  },
  {
    id: "astraguard",
    category: "games",
    name: "Varnovya: AstraGuard",
    nameHi: "वार्नोव्या: एस्ट्रागार्ड",
    badge: "3D Endless Runner",
    desc: "105+ Worlds, 76 Free Heroes, Rides, Helicopters, Giant Forms & Unlimited Weapons.",
    descHi: "105+ वर्ल्ड्स, 76 फ्री हीरोज़, गाड़ियाँ, हेलीकॉप्टर, जाइंट फॉर्म और अनलिमिटेड हथियार।",
    url: "./astraguard/",
    icon: "./astraguard/icon-192.png",
    accent: "#38bdf8"
  },
  {
    id: "intraedit",
    category: "apps",
    name: "IntraEdit",
    nameHi: "इंट्राएडिट (IntraEdit)",
    badge: "Video & Media Editor",
    desc: "Browser-based creator editing workspace with zero watermark.",
    descHi: "बिना वॉटरमार्क वाला क्रिएटर एडिटिंग टूल सीधे ब्राउज़र में।",
    url: "./intraedit/",
    icon: "./intraedit.png",
    accent: "#a855f7"
  },
  {
    id: "intragraphic",
    category: "apps",
    name: "IntraGraphic",
    nameHi: "इंट्राग्राफिक (IntraGraphic)",
    badge: "Graphic & Thumbnail Studio",
    desc: "Design thumbnails, posters, banners, and social graphics free.",
    descHi: "थंबनेल, पोस्टर और सोशल मीडिया ग्राफिक्स बिल्कुल फ्री बनाएं।",
    url: "./intragraphic/",
    icon: "./intragraphic.png",
    accent: "#00f5c4"
  },
  {
    id: "intradoc",
    category: "apps",
    name: "IntraDoc",
    nameHi: "इंट्राडॉक (IntraDoc)",
    badge: "PDF & Document Utility",
    desc: "Fast offline-ready document and PDF creator tool for students & creators.",
    descHi: "स्टूडेंट्स और क्रिएटर्स के लिए तेज़ और फ्री PDF व डॉक्यूमेंट टूल।",
    url: "./intradoc/",
    icon: "./intradoc/icon-192.png",
    accent: "#2575fc"
  }
];

/* ==========================================================================
   ALL 7 BRANDS & 55 VERIFIED SOCIAL ACCOUNTS (LOGO-MATCHED COLORS)
   ========================================================================== */
const FIGENTRA_BRANDS = [
  {
    id: "main",
    tabLabel: "Main",
    name: "Figentra",
    handle: "@figentra",
    logo: "main.png",
    accent: "#ffffff",
    accentSoft: "rgba(255, 255, 255, 0.14)",
    accentText: "#090b10",
    bio: "Official Tech & Digital Media Network — Jio SIM tips, video editing workflows, and practical tech guides.",
    accountsTitle: "FIGENTRA OFFICIAL ACCOUNTS",
    links: [
      { platform: "youtube", name: "YouTube", handle: "@figentra", url: "https://youtube.com/@figentra?si=lH5DP20l6qS5GLuu" },
      { platform: "instagram", name: "Instagram", handle: "@figentraofficial", url: "https://www.instagram.com/figentraofficial?hvrq=N2I2Y2toYXlmbHI0" },
      { platform: "threads", name: "Threads", handle: "@figentraofficial", url: "https://www.threads.com/@figentraofficial" },
      { platform: "facebook", name: "Facebook", handle: "Figentra", url: "https://www.facebook.com/share/1GDNYeDYeW/" },
      { platform: "telegram", name: "Telegram", handle: "@figentra", url: "https://t.me/figentra" },
      { platform: "whatsapp", name: "WhatsApp", handle: "Official Channel", url: "https://whatsapp.com/channel/0029Vb78QDjCMY0H5CzCan2C" },
      { platform: "x", name: "X (Twitter)", handle: "@figentra_", url: "https://x.com/figentra_" },
      { platform: "snapchat", name: "Snapchat", handle: "@figentra1", url: "https://www.snapchat.com/add/figentra1?share_id=ld3pr41-YkA&locale=en-IN" },
      { platform: "pinterest", name: "Pinterest", handle: "@figentra", url: "https://pin.it/5MhUvwp01" },
      { platform: "moj", name: "Moj", handle: "@figentra", url: "https://mojapp.in/@figentra?referrer=VcxTdIS-fEg65t" },
      { platform: "sharechat", name: "ShareChat", handle: "@figentra", url: "https://sharechat.com/profile/figentra?d=n" }
    ]
  },
  {
    id: "facts",
    tabLabel: "Facts",
    name: "Figentra Facts",
    handle: "@figentrafacts",
    logo: "facts.png",
    accent: "#2563eb",
    accentSoft: "rgba(37, 99, 235, 0.22)",
    accentText: "#ffffff",
    bio: "Mind-blowing facts, science stories, untold mysteries, and deep knowledge bites.",
    accountsTitle: "FIGENTRA FACTS ACCOUNTS",
    links: [
      { platform: "youtube", name: "YouTube", handle: "@figentrafact", url: "https://youtube.com/@figentrafact?si=YQPVsAfc6uCU7JD8" },
      { platform: "instagram", name: "Instagram", handle: "@figentrafacts", url: "https://www.instagram.com/figentrafacts?jplx=MXdxM3Z0dnVuZjd6aA==" },
      { platform: "threads", name: "Threads", handle: "@figentrafacts", url: "https://www.threads.com/@figentrafacts" },
      { platform: "facebook", name: "Facebook", handle: "Figentra Facts", url: "https://www.facebook.com/share/1EnC1EDWPn/" },
      { platform: "telegram", name: "Telegram", handle: "@figentrafact", url: "https://t.me/figentrafact" },
      { platform: "whatsapp", name: "WhatsApp", handle: "Official Channel", url: "https://whatsapp.com/channel/0029Vb9fBe4KLaHf9MR9LU45" },
      { platform: "snapchat", name: "Snapchat", handle: "@asunaraaz", url: "https://www.snapchat.com/add/asunaraaz?share_id=_t_PkhUrNZ8&locale=en-IN" },
      { platform: "moj", name: "Moj", handle: "@figentrafacts", url: "https://mojapp.in/@figentrafacts?referrer=VcxVBA4-hVKeQH" },
      { platform: "sharechat", name: "ShareChat", handle: "@figentrafacts", url: "https://sharechat.com/profile/figentrafacts?d=n" }
    ]
  },
  {
    id: "updates",
    tabLabel: "Updates",
    name: "Figentra Updates",
    handle: "@figentraupdates",
    logo: "updates.png",
    accent: "#ffe600",
    accentSoft: "rgba(255, 230, 0, 0.22)",
    accentText: "#090b10",
    bio: "Fast trending updates, viral highlights, and daily digital alerts from around the world.",
    accountsTitle: "FIGENTRA UPDATES ACCOUNTS",
    links: [
      { platform: "youtube", name: "YouTube", handle: "@figentra_update", url: "https://youtube.com/@figentra_update?si=kTRhTM8U4dwhPl3w" },
      { platform: "instagram", name: "Instagram", handle: "@figentraupdates", url: "https://www.instagram.com/figentraupdates?avpt=MXhpd213aGEwNms1cg==" },
      { platform: "threads", name: "Threads", handle: "@figentraupdates", url: "https://www.threads.com/@figentraupdates" },
      { platform: "facebook", name: "Facebook", handle: "Figentra Updates", url: "https://www.facebook.com/share/1HJ271JXDp/" },
      { platform: "telegram", name: "Telegram", handle: "@figentraupdate", url: "https://t.me/figentraupdate" },
      { platform: "whatsapp", name: "WhatsApp", handle: "Official Channel", url: "https://whatsapp.com/channel/0029Vb9XGU62v1IxgrdPDr3i" },
      { platform: "snapchat", name: "Snapchat", handle: "@figentraupdate", url: "https://www.snapchat.com/add/figentraupdate?share_id=Cz38OGYAUAA&locale=en-IN" },
      { platform: "moj", name: "Moj", handle: "@figentrupates", url: "https://mojapp.in/@figentrupates?referrer=VcxTtZI-12RE4er" },
      { platform: "sharechat", name: "ShareChat", handle: "@figentraupdates", url: "https://sharechat.com/profile/figentraupdates?d=n" }
    ]
  },
  {
    id: "ai",
    tabLabel: "AI",
    name: "Figentra AI",
    handle: "@figentraai",
    logo: "ai.png",
    accent: "#a855f7",
    accentSoft: "rgba(168, 85, 247, 0.22)",
    accentText: "#ffffff",
    bio: "AI tutorials, realistic AI videos, master prompts, and next-gen creator workflows.",
    accountsTitle: "FIGENTRA AI ACCOUNTS",
    links: [
      { platform: "youtube", name: "YouTube", handle: "@figentraai", url: "https://youtube.com/@figentraai?si=qJXM7m3lVKfvOFwT" },
      { platform: "instagram", name: "Instagram", handle: "@figentraai", url: "https://www.instagram.com/figentraai?dmpr=MTZ2YXUwa2U1a3F0Ng==" },
      { platform: "threads", name: "Threads", handle: "@figentraai", url: "https://www.threads.com/@figentraai" },
      { platform: "facebook", name: "Facebook", handle: "Figentra AI", url: "https://www.facebook.com/share/1CkuW9aNdC/" },
      { platform: "telegram", name: "Telegram", handle: "@figentraAi", url: "https://t.me/figentraAi" },
      { platform: "whatsapp", name: "WhatsApp", handle: "Official Channel", url: "https://whatsapp.com/channel/0029Vb63EsKADTOAFBdl2q3v" },
      { platform: "pinterest", name: "Pinterest", handle: "@figentraai", url: "https://pin.it/602FFYWKq" }
    ]
  },
  {
    id: "digital",
    tabLabel: "Digital",
    name: "Figentra Digital",
    handle: "@figentradigital",
    logo: "digital.png",
    accent: "#00f5c4",
    accentSoft: "rgba(0, 245, 196, 0.22)",
    accentText: "#04221c",
    bio: "Social media updates, creator growth systems, digital skills, and online earning guides.",
    accountsTitle: "FIGENTRA DIGITAL ACCOUNTS",
    links: [
      { platform: "youtube", name: "YouTube", handle: "@figentradigital", url: "https://youtube.com/@figentradigital?si=dph_Fb69BBf_mh32" },
      { platform: "instagram", name: "Instagram", handle: "@figentradigital", url: "https://www.instagram.com/figentradigital?fqnt=ajcyMmxhZXZuYWxy" },
      { platform: "facebook", name: "Facebook", handle: "Figentra Digital", url: "https://www.facebook.com/share/1J6zoSMxk7/" },
      { platform: "telegram", name: "Telegram", handle: "@Figentradigital", url: "https://t.me/Figentradigital" },
      { platform: "whatsapp", name: "WhatsApp", handle: "Official Channel", url: "https://whatsapp.com/channel/0029VbBblhUKWEKqAdLnKK2l" },
      { platform: "pinterest", name: "Pinterest", handle: "@figentradigital", url: "https://pin.it/31HmnIY98" }
    ]
  },
  {
    id: "store",
    tabLabel: "Store",
    name: "Figentra Store",
    handle: "@figentrastore",
    logo: "store.png",
    accent: "#f2b42d",
    accentSoft: "rgba(242, 180, 45, 0.24)",
    accentText: "#1a1202",
    bio: "Handpicked Men's & Women's fashion — sneakers, apparel, watches, and everyday style picks.",
    accountsTitle: "FIGENTRA STORE ACCOUNTS",
    links: [
      { platform: "youtube", name: "YouTube", handle: "@figentrastore", url: "https://youtube.com/@figentrastore?si=IuRlgXgUhv5kXZvK" },
      { platform: "instagram", name: "Instagram", handle: "@figentrastore", url: "https://www.instagram.com/figentrastore?cnvx=dGhtODE5NXFpbWJ6" },
      { platform: "threads", name: "Threads", handle: "@figentrastore", url: "https://www.threads.com/@figentrastore" },
      { platform: "facebook", name: "Facebook", handle: "Figentra Store", url: "https://www.facebook.com/share/1ABgBQ95KX/" },
      { platform: "telegram", name: "Telegram", handle: "@Figentrastore", url: "https://t.me/Figentrastore" },
      { platform: "whatsapp", name: "WhatsApp", handle: "Daily Deals Channel", url: "https://whatsapp.com/channel/0029VbDhpMlGehELS2vM6l3Y" },
      { platform: "pinterest", name: "Pinterest", handle: "@figentrastore", url: "https://pin.it/4oGROqHew" }
    ]
  },
  {
    id: "varnovya",
    tabLabel: "Varnovya",
    name: "Varnovya Comics",
    handle: "@varnovya",
    logo: "varnovya.png",
    accent: "#2575fc",
    accentSoft: "rgba(37, 117, 252, 0.28)",
    accentText: "#ffffff",
    bio: "Official Comics & Manhwa Studio by Figentra — Read free English & Hindi Action, Sci-Fi, Comedy, Romance, and Horror comics.",
    accountsTitle: "VARNOVYA OFFICIAL ACCOUNTS",
    links: [
      { platform: "instagram", name: "Instagram", handle: "@varnovya", url: "https://www.instagram.com/varnovya?fqnt=MW53dmc1ZWNmbGt2bQ==" },
      { platform: "instagram", name: "Instagram 2", handle: "@varnovya1", url: "https://www.instagram.com/varnovya1?evlk=MTJsZDNvNDY5dGg2Mw==" },
      { platform: "youtube", name: "YouTube", handle: "@Varnovya", url: "https://www.youtube.com/@Varnovya" },
      { platform: "youtube", name: "YouTube 2", handle: "@Varnovya1", url: "https://www.youtube.com/@Varnovya1" },
      { platform: "telegram", name: "Telegram", handle: "t.me/varnoviya", url: "https://t.me/varnoviya" },
      { platform: "whatsapp", name: "WhatsApp", handle: "Official Channel", url: "https://whatsapp.com/channel/0029Vb9nPad8KMqk0u4pCH14" }
    ]
  }
];

/* ==========================================================================
   CRISP INLINE PLATFORM ICONS (ZERO EXTERNAL CDN DEPENDENCY)
   ========================================================================== */
const PLATFORM_ICONS = {
  youtube: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1c.4-1.9.5-3.8.5-5.8 0-2-.1-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>`,
  instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>`,
  threads: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12a7 7 0 1 0-3.2 5.9"/><path d="M12 8.5c2.2 0 3.5 1.3 3.5 3.5 0 2.5-1.4 3.5-3 3.5-1.5 0-2.5-.9-2.5-2.1 0-1.3 1-2.1 2.5-2.1 1.2 0 2.3.5 3 1.3"/></svg>`,
  facebook: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"/></svg>`,
  telegram: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.9 4.2c.3-1.2-.5-1.7-1.6-1.3L2.6 9.7c-1.2.5-1.2 1.2-.2 1.5l4.5 1.4 10.5-6.6c.5-.3.9-.1.6.2l-8.5 7.7-.3 4.7c.5 0 .7-.2 1-.5l2.3-2.2 4.8 3.5c.9.5 1.5.2 1.7-.8l2.9-14.4z"/></svg>`,
  whatsapp: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.8 14.2c-.2.7-1.4 1.3-1.9 1.4-.5.1-1.1.1-1.8-.1-.4-.1-1-.3-1.7-.6-3-1.3-4.9-4.4-5.1-4.6-.1-.2-1.2-1.6-1.2-3.1s.8-2.2 1-2.5c.3-.3.6-.4.8-.4h.6c.2 0 .5-.1.7.5.3.6.9 2.2 1 2.4.1.2.1.4 0 .6-.1.2-.2.4-.4.6l-.5.6c-.2.2-.3.4-.1.7.2.4.9 1.5 2 2.4 1.3 1.2 2.4 1.6 2.8 1.7.4.2.6.1.8-.1.2-.2.9-1.1 1.2-1.4.2-.4.5-.3.8-.2.4.1 2.2 1 2.6 1.2.4.2.6.3.7.4.1.2.1.8-.1 1.5z"/></svg>`,
  x: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
  snapchat: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.2 2c3.2 0 5.5 2.2 5.5 5.6 0 1-.1 1.9-.2 2.4.4.2.9.2 1.2.1.4-.1.7.2.8.5.1.5-.3.9-1.1 1.2-.3.1-.7.2-.8.5-.1.3.4 1.5 1.8 2.4.7.4 1.4.6 1.8.8.4.1.5.5.4.8-.2.5-1 .8-2.3 1-.2.5-.3 1-.7 1.2-.5.2-1.2 0-2.1 0-1 0-1.6.4-2.3.9-.7.5-1.4.9-2.2.9s-1.5-.4-2.2-.9c-.7-.5-1.3-.9-2.3-.9-.9 0-1.6.2-2.1 0-.4-.2-.5-.7-.7-1.2-1.3-.2-2.1-.5-2.3-1-.1-.3 0-.7.4-.8.4-.2 1.1-.4 1.8-.8 1.4-.9 1.9-2.1 1.8-2.4-.1-.3-.5-.4-.8-.5-.8-.3-1.2-.7-1.1-1.2.1-.3.4-.6.8-.5.3.1.8.1 1.2-.1-.1-.5-.2-1.4-.2-2.4C6.7 4.2 9 2 12.2 2z"/></svg>`,
  pinterest: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.6 19.3c-.1-.8-.1-2 .1-2.9l1.3-5.4s-.3-.7-.3-1.7c0-1.6.9-2.8 2.1-2.8 1 0 1.5.7 1.5 1.6 0 1-.6 2.4-1 3.8-.3 1.1.6 2 1.7 2 2 0 3.5-2.1 3.5-5.1 0-2.7-1.9-4.5-4.7-4.5-3.2 0-5.1 2.4-5.1 4.9 0 1 .4 2 .8 2.6.1.1.1.2.1.3l-.3 1.3c-.1.2-.2.3-.4.2-1.5-.7-2.4-2.8-2.4-4.6 0-3.7 2.7-7.1 7.8-7.1 4.1 0 7.3 2.9 7.3 6.8 0 4.1-2.6 7.4-6.1 7.4-1.2 0-2.3-.6-2.7-1.4l-.7 2.8c-.3 1-.9 2.2-1.4 3A10 10 0 1 0 12 2z"/></svg>`,
  moj: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 18V6l8 7 8-7v12"/></svg>`,
  sharechat: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5c-1.4 0-2.7-.3-3.9-.9L3 21l1.9-5.2A8.5 8.5 0 1 1 21 11.5z"/><path d="M9.5 14c.6.7 1.5 1 2.5 1 1.4 0 2.4-.7 2.4-1.8 0-1-.8-1.5-2.3-1.8-1.4-.3-2.2-.8-2.2-1.8 0-1 .9-1.7 2.2-1.7.9 0 1.7.3 2.2.8"/></svg>`
};

/* ==========================================================================
   STARTER FALLBACK GUIDES (AUTO-REPLACED ONCE YOU ADD ROWS IN 'Guides' TAB)
   ========================================================================== */
const STARTER_GUIDES = [
  {
    code: "FG-G01",
    brand: "AI",
    title: "How to Write Clean Prompts for Realistic AI Videos",
    date: "2026-12-23",
    image: "",
    content: "1. Lock your subject first: define age, clothing, lighting, and camera lens in one clear paragraph.\n\n2. Keep motion simple: describe one primary action per 6–8 second shot so visuals stay natural and glitch-free.\n\n3. Specify real lighting: natural daylight, overcast sky, or warm indoor lamp lighting always looks far more authentic than generic buzzwords.\n\n4. Test and iterate: change one detail at a time whenever a scene feels off."
  },
  {
    code: "FG-G02",
    brand: "Digital",
    title: "Creator Workflow: Organizing Multi-Platform Content Without Burnout",
    date: "2026-12-23",
    image: "",
    content: "Running multiple channels across YouTube, Instagram, Facebook, and Telegram works best when you batch tasks.\n\n• Script and prompt 5–7 short pieces in one focused morning session.\n• Keep reusable templates and assets neatly sorted by brand folder.\n• Maintain one central hub (like Figentra) so followers from every platform can quickly find your prompts, guides, and comics."
  },
  {
    code: "FG-G03",
    brand: "Main",
    title: "Quick Checklist for Crisp Mobile Video Editing",
    date: "2026-12-23",
    image: "",
    content: "Before exporting any vertical 9:16 video:\n\n1. Hook viewers within the first 2 seconds with clear movement or a bold visual question.\n2. Keep captions inside the safe middle zone so platform icons never cover your text.\n3. Balance background music 15–20 dB below voiceover so every word stays crystal clear on phone speakers."
  }
];

/* ==========================================================================
   SHARED UTILITIES (GOOGLE SHEETS + DRIVE PREVIEW / AUDIO / 1-TAP DOWNLOAD)
   ========================================================================== */
const FigentraEngine = {
  escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  },

  safeUrl(url) {
    const raw = String(url || "").trim();
    if (!raw) return "";
    if (/^(https?:\/\/|mailto:|\/|\.?\/|[a-zA-Z0-9._-]+\.html)/i.test(raw)) {
      return raw;
    }
    return "";
  },

  getYouTubeId(url) {
    const raw = String(url || "").trim();
    if (!raw) return null;
    const match = raw.match(
      /(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
    );
    return match ? match[1] : null;
  },

  getDriveFileId(url) {
    const raw = String(url || "").trim();
    if (!raw || raw.includes("PASTE_")) return null;
    if (!raw.includes("drive.google.com") && !raw.includes("docs.google.com")) return null;
    const match = raw.match(/\/d\/([a-zA-Z0-9_-]+)/) || raw.match(/[?&]id=([a-zA-Z0-9_-]+)/);
    return match ? match[1] : null;
  },

  getDrivePreviewUrl(url) {
    const id = this.getDriveFileId(url);
    return id ? `https://drive.google.com/file/d/${id}/preview` : null;
  },

  getDriveDownloadUrl(url) {
    const raw = String(url || "").trim();
    if (!raw) return "";
    const id = this.getDriveFileId(raw);
    return id ? `https://drive.google.com/uc?export=download&id=${id}` : this.safeUrl(raw);
  },

  getDriveAudioUrl(url) {
    const raw = String(url || "").trim();
    if (!raw) return "";
    const id = this.getDriveFileId(raw);
    return id ? `https://docs.google.com/uc?export=open&id=${id}` : this.safeUrl(raw);
  },

  normalizeImageUrl(url) {
    const raw = String(url || "").trim();
    if (!raw) return "";
    const ytId = this.getYouTubeId(raw);
    if (ytId) return `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`;
    const driveId = this.getDriveFileId(raw);
    if (driveId) return `https://lh3.googleusercontent.com/d/${driveId}`;
    return this.safeUrl(raw);
  },

  async fetchSheetTab(tabName) {
    const endpoint =
      `https://docs.google.com/spreadsheets/d/${FIGENTRA_CONFIG.sheetId}/gviz/tq` +
      `?tqx=out:json&headers=1&sheet=${encodeURIComponent(tabName)}`;

    const res = await fetch(endpoint, { cache: "no-store" });
    if (!res.ok) throw new Error(`Sheet fetch failed (${res.status})`);
    const text = await res.text();

    const start = text.indexOf("{");
    const end = text.lastIndexOf("}");
    if (start === -1 || end === -1) return [];

    const json = JSON.parse(text.slice(start, end + 1));
    const table = json.table;
    if (!table || !table.cols || !table.rows) return [];

    const headers = table.cols.map((col, idx) =>
      String(col.label || `col${idx}`).trim().toLowerCase()
    );

    const rows = [];
    for (const row of table.rows) {
      if (!row || !row.c) continue;
      const obj = {};
      let hasAnyValue = false;

      headers.forEach((key, idx) => {
        const cell = row.c[idx];
        let val = "";
        if (cell) {
          if (cell.f !== undefined && cell.f !== null && String(cell.f).trim() !== "") {
            val = String(cell.f).trim();
          } else if (cell.v !== undefined && cell.v !== null) {
            val = String(cell.v).trim();
          }
        }
        if (val) hasAnyValue = true;
        obj[key] = val;
      });

      if (hasAnyValue) rows.push(obj);
    }

    return rows;
  },

  initTheme(toggleBtnId) {
    const saved = localStorage.getItem("figentra_theme") || "dark";
    document.documentElement.setAttribute("data-theme", saved);

    const btn = toggleBtnId ? document.getElementById(toggleBtnId) : null;
    const syncIcon = (theme) => {
      if (!btn) return;
      btn.setAttribute("aria-label", theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode");
      btn.innerHTML = theme === "dark"
        ? `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`
        : `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
    };

    syncIcon(saved);

    if (btn) {
      btn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme") || "dark";
        const next = current === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem("figentra_theme", next);
        syncIcon(next);
      });
    }
  }
};
