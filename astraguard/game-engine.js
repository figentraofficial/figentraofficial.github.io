/* Varnovya: AstraGuard — Full 3D Three.js + 2.5D Auto-Fallback Engine | A Figentra Game */
(() => {
  const D = window.AG_DATA;
  const SFX = window.AG_SFX;
  const $ = (id) => document.getElementById(id);

  // Detect In-App Browsers (WhatsApp, Instagram, FB)
  const ua = navigator.userAgent || '';
  if (/FBAN|FBAV|Instagram|WhatsApp/i.test(ua)) {
    const b = $('inAppBanner');
    if (b) b.style.display = 'flex';
  }
  if ($('dismissInApp')) $('dismissInApp').onclick = () => { $('inAppBanner').style.display = 'none'; };

  // Persistent Local Storage State (100% Free Progression)
  const SAVE_KEY = 'varnovya_astraguard_v1';
  const defaultSave = {
    lang: 'en',
    gold: 250,
    dia: 5,
    best: 0,
    heroId: 'veer',
    worldIdx: 0,
    heroLevels: { veer:1, raktkaal:1, garud:1, blueshadow:1, turtle:1, crow:1, chinta:1, flygirl:1 },
    belt: { shield: 2, magnet: 2, astra: 2, revive: 1 },
    quality: 'auto',
    sfx: true,
    music: true,
    voice: true
  };
  let save = { ...defaultSave };
  try {
    const raw = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null');
    if (raw) {
      save = {
        ...defaultSave,
        ...raw,
        heroLevels: { ...defaultSave.heroLevels, ...(raw.heroLevels || {}) },
        belt: { ...defaultSave.belt, ...(raw.belt || {}) }
      };
    }
  } catch (_) {}

  const persist = () => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (_) {} };
  SFX.setSfx(save.sfx); SFX.setMusic(save.music); SFX.setVoice(save.voice);

  const T = (k) => (D.UI[save.lang] || D.UI.en)[k] || k;
  const L = (obj) => (obj && (obj[save.lang] || obj.en)) || '';
  const getHero = (id = save.heroId) => D.HEROES.find((h) => h.id === id) || D.HEROES[0];
  const getRank = (sc) => {
    let r = D.RANKS[0];
    for (const rk of D.RANKS) if (sc >= rk.min) r = rk;
    return L(r);
  };

  // Runtime Game State
  const LANES = [-2.55, 0, 2.55];
  let mode = 'home';
  let use3D = false;
  let activeQuality = save.quality === 'auto' ? 'high' : save.quality;

  let run = {};
  const resetRunState = () => {
    run = {
      heroId: save.heroId,
      worldIdx: save.worldIdx,
      score: 0,
      dist: 0,
      nextPortalDist: 620,
      gold: 0,
      dia: 0,
      speed: 24,
      lane: 1,
      x: 0,
      y: 0,
      vy: 0,
      sliding: 0,
      powerActive: 0,
      powerCd: 0,
      shieldTime: 0,
      magnetTime: 0,
      slowTime: 0,
      charmTime: 0,
      overdriveTime: 0,
      invulnTime: 0,
      combo: 1,
      comboTimer: 0,
      kills: 0,
      gems: new Set(),
      heldAstra: D.ASTRAS[0],
      astraCd: 0,
      boss: null,
      nextBossTime: 58,
      elapsed: 0,
      eventTimer: 40,
      activeEvent: null,
      eventLeft: 0,
      shake: 0,
      spawnTimer: 0.9,
      missionIdx: 0,
      missionProg: 0,
      revivedOnce: false
    };
  };
  resetRunState();

  const MISSIONS = [
    { type: 'gold', target: 35,  en: 'Collect 35 Gold',    hi: '35 सोना इकट्ठा करें', rewardGold: 80,  rewardDia: 1 },
    { type: 'kill', target: 5,   en: 'Defeat 5 Enemies',   hi: '5 दुश्मनों को हराएँ', rewardGold: 120, rewardDia: 2 },
    { type: 'dist', target: 700, en: 'Reach 700m Portal',  hi: '700m पोर्टल पार करें', rewardGold: 150, rewardDia: 2 },
    { type: 'gem',  target: 2,   en: 'Grab 2 Cosmic Gems', hi: '2 ब्रह्मांड मणियाँ लें', rewardGold: 180, rewardDia: 3 }
  ];

  let shoutTimer = null;
  const showShout = (msg, ms = 1400, color = '#fde047') => {
    const el = $('shoutPop');
    el.textContent = msg;
    el.style.color = color;
    el.classList.add('show');
    clearTimeout(shoutTimer);
    shoutTimer = setTimeout(() => el.classList.remove('show'), ms);
  };

  // =========================================================
  // 3D THREE.JS RENDERER + 2.5D AUTO-FALLBACK ENGINE
  // =========================================================
  const glCanvas = $('glCanvas');
  const fbCanvas = $('fallbackCanvas');
  const fbCtx = fbCanvas.getContext('2d');

  let renderer = null, scene = null, camera = null;
  let dirLight = null, ambLight = null, hemiLight = null;
  let roadMesh = null, groundMesh = null, roadLines = [], scenery = [], starsMesh = null;
  let heroGroup = null, heroAura = null, heroShieldMesh = null, heroParts = {};
  let bossGroup = null, portalRing = null;
  let entities = [];
  let particles = [];
  let worldGeoCache = {};

  function init3D() {
    if (!window.THREE) return false;
    try {
      const testCanvas = document.createElement('canvas');
      const ctxOk = testCanvas.getContext('webgl2') || testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl');
      if (!ctxOk) return false;

      renderer = new THREE.WebGLRenderer({ canvas: glCanvas, antialias: activeQuality !== 'low', powerPreference: 'high-performance' });
      applyQualitySettings();
      renderer.setSize(window.innerWidth, window.innerHeight);

      glCanvas.addEventListener('webglcontextlost', (e) => {
        e.preventDefault();
        showShout('Recovering 3D...', 1200, '#38bdf8');
      }, false);
      glCanvas.addEventListener('webglcontextrestored', () => {
        applyWorldTheme(run.worldIdx);
      }, false);

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.1, 210);
      camera.position.set(0, 5.2, 8.6);
      camera.lookAt(0, 1.8, -14);

      ambLight = new THREE.AmbientLight(0xffffff, 0.72);
      scene.add(ambLight);
      hemiLight = new THREE.HemisphereLight(0x88ccff, 0x223344, 0.65);
      scene.add(hemiLight);
      dirLight = new THREE.DirectionalLight(0xfff5e4, 0.95);
      dirLight.position.set(10, 22, 12);
      scene.add(dirLight);

      worldGeoCache = {
        box: new THREE.BoxGeometry(1, 1, 1),
        cyl: new THREE.CylinderGeometry(0.5, 0.5, 1, 10),
        sph: new THREE.SphereGeometry(0.5, 12, 10),
        cone: new THREE.ConeGeometry(0.6, 1.3, 8),
        oct: new THREE.OctahedronGeometry(0.45, 0),
        torus: new THREE.TorusGeometry(0.6, 0.16, 8, 18),
        ring: new THREE.TorusGeometry(3.6, 0.25, 10, 28)
      };

      groundMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(240, 260),
        new THREE.MeshLambertMaterial({ color: 0x4d7c0f })
      );
      groundMesh.rotation.x = -Math.PI / 2;
      groundMesh.position.set(0, -0.05, -90);
      scene.add(groundMesh);

      roadMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(9.2, 260),
        new THREE.MeshLambertMaterial({ color: 0x78553a })
      );
      roadMesh.rotation.x = -Math.PI / 2;
      roadMesh.position.set(0, 0, -90);
      scene.add(roadMesh);

      const lineMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
      for (let i = 0; i < 24; i++) {
        for (const lx of [-1.28, 1.28]) {
          const seg = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 3.2), lineMat);
          seg.rotation.x = -Math.PI / 2;
          seg.position.set(lx, 0.02, -i * 9);
          scene.add(seg);
          roadLines.push(seg);
        }
      }

      const starGeo = new THREE.BufferGeometry();
      const sPos = new Float32Array(450 * 3);
      for (let i = 0; i < 450; i++) {
        sPos[i * 3] = (Math.random() - 0.5) * 140;
        sPos[i * 3 + 1] = 8 + Math.random() * 55;
        sPos[i * 3 + 2] = -Math.random() * 170;
      }
      starGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
      starsMesh = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.45 }));
      scene.add(starsMesh);

      portalRing = new THREE.Mesh(worldGeoCache.ring, new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
      portalRing.visible = false;
      scene.add(portalRing);

      for (let i = 0; i < 36; i++) {
        const g = new THREE.Group();
        const side = i % 2 === 0 ? -1 : 1;
        g.position.set(side * (7.2 + Math.random() * 11), 0, -i * 5.2);
        const body = new THREE.Mesh(worldGeoCache.box, new THREE.MeshLambertMaterial({ color: 0xd97706 }));
        const top = new THREE.Mesh(worldGeoCache.cone, new THREE.MeshLambertMaterial({ color: 0x15803d }));
        g.add(body); g.add(top);
        g.userData = { body, top, side, seed: Math.random() };
        scene.add(g);
        scenery.push(g);
      }

      buildHero3D(save.heroId);
      buildBoss3D();
      applyWorldTheme(save.worldIdx);
      return true;
    } catch (_) {
      return false;
    }
  }

  function applyQualitySettings() {
    if (!renderer) return;
    const dpr = window.devicePixelRatio || 1;
    const cap = activeQuality === 'low' ? 0.85 : activeQuality === 'med' ? 1.15 : Math.min(1.5, dpr);
    renderer.setPixelRatio(cap);
  }

  function buildHero3D(heroId) {
    if (!use3D) return;
    if (heroGroup) scene.remove(heroGroup);
    const h = getHero(heroId);
    heroGroup = new THREE.Group();
    heroParts = {};

    const isTitan = h.style === 'titan';
    const scaleBody = isTitan ? 1.28 : 1.0;

    const suitMat = new THREE.MeshLambertMaterial({ color: h.suit });
    const accMat = new THREE.MeshLambertMaterial({ color: h.accent, emissive: h.accent, emissiveIntensity: 0.22 });
    const skinMat = new THREE.MeshLambertMaterial({ color: h.skin });
    const hairMat = new THREE.MeshLambertMaterial({ color: h.hair });

    const torso = new THREE.Mesh(worldGeoCache.box, suitMat);
    torso.scale.set(0.85 * scaleBody, 1.05 * scaleBody, 0.52 * scaleBody);
    torso.position.y = 1.45 * scaleBody;
    heroGroup.add(torso);

    const emblem = new THREE.Mesh(worldGeoCache.oct, accMat);
    emblem.scale.set(0.32, 0.32, 0.14);
    emblem.position.set(0, 1.55 * scaleBody, -0.28 * scaleBody);
    heroGroup.add(emblem);

    const head = new THREE.Mesh(worldGeoCache.sph, h.style === 'ant' ? suitMat : skinMat);
    head.scale.set(0.56 * scaleBody, 0.62 * scaleBody, 0.56 * scaleBody);
    head.position.y = 2.28 * scaleBody;
    heroGroup.add(head);

    const hair = new THREE.Mesh(worldGeoCache.sph, h.style === 'ant' ? accMat : hairMat);
    hair.scale.set(0.6 * scaleBody, 0.38 * scaleBody, 0.6 * scaleBody);
    hair.position.set(0, 2.46 * scaleBody, 0.04);
    heroGroup.add(hair);

    const legL = new THREE.Mesh(worldGeoCache.box, isTitan ? accMat : suitMat);
    legL.scale.set(0.3 * scaleBody, 0.9 * scaleBody, 0.32 * scaleBody);
    legL.position.set(-0.22 * scaleBody, 0.45 * scaleBody, 0);
    const legR = legL.clone(); legR.position.x = 0.22 * scaleBody;
    heroGroup.add(legL, legR);

    const armL = new THREE.Mesh(worldGeoCache.box, isTitan ? skinMat : suitMat);
    armL.scale.set(0.24 * scaleBody, 0.85 * scaleBody, 0.26 * scaleBody);
    armL.position.set(-0.56 * scaleBody, 1.42 * scaleBody, 0);
    const armR = armL.clone(); armR.position.x = 0.56 * scaleBody;
    heroGroup.add(armL, armR);
    heroParts = { torso, head, legL, legR, armL, armR };

    if (h.style === 'titan') {
      const hornMat = new THREE.MeshLambertMaterial({ color: 0xe5e7eb });
      const hL = new THREE.Mesh(worldGeoCache.cone, hornMat);
      hL.scale.set(0.18, 0.42, 0.18); hL.position.set(-0.34, 2.65 * scaleBody, 0); hL.rotation.z = 0.6;
      const hR = hL.clone(); hR.position.x = 0.34; hR.rotation.z = -0.6;
      heroGroup.add(hL, hR);
    } else if (h.style === 'shield') {
      const sh = new THREE.Mesh(worldGeoCache.torus, new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
      sh.scale.set(0.85, 0.85, 0.25); sh.position.set(0.68, 1.38, -0.2);
      heroGroup.add(sh); heroParts.watchShield = sh;
    } else if (h.style === 'wings' || h.style === 'butterfly') {
      const wMat = new THREE.MeshBasicMaterial({ color: h.accent, side: THREE.DoubleSide, transparent: true, opacity: 0.9 });
      const wL = new THREE.Mesh(new THREE.PlaneGeometry(1.55, 1.15), wMat);
      wL.position.set(-0.95, 1.65, 0.32); wL.rotation.y = 0.35;
      const wR = wL.clone(); wR.position.x = 0.95; wR.rotation.y = -0.35;
      heroGroup.add(wL, wR); heroParts.wingL = wL; heroParts.wingR = wR;
    } else if (h.style === 'shell') {
      const shBack = new THREE.Mesh(worldGeoCache.sph, new THREE.MeshLambertMaterial({ color: 0x16a34a, emissive: 0x14532d }));
      shBack.scale.set(0.95, 1.15, 0.55); shBack.position.set(0, 1.48, 0.34);
      heroGroup.add(shBack);
      const ball = new THREE.Mesh(worldGeoCache.sph, new THREE.MeshLambertMaterial({ color: 0x22c55e, emissive: 0x15803d }));
      ball.scale.set(1.4, 1.4, 1.4); ball.position.y = 1.05; ball.visible = false;
      heroGroup.add(ball); heroParts.shellBall = ball;
    } else if (h.style === 'crow') {
      const cape = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 1.55), new THREE.MeshLambertMaterial({ color: 0x090d16, side: THREE.DoubleSide }));
      cape.position.set(0, 1.25, 0.34); cape.rotation.x = 0.2;
      heroGroup.add(cape); heroParts.cape = cape;
    } else if (h.style === 'ant') {
      const antMat = new THREE.MeshBasicMaterial({ color: 0xf43f5e });
      const aL = new THREE.Mesh(worldGeoCache.cyl, antMat);
      aL.scale.set(0.06, 0.5, 0.06); aL.position.set(-0.18, 2.75, 0); aL.rotation.z = 0.35;
      const aR = aL.clone(); aR.position.x = 0.18; aR.rotation.z = -0.35;
      heroGroup.add(aL, aR);
    } else if (h.style === 'stealth') {
      const hairBack = new THREE.Mesh(worldGeoCache.box, new THREE.MeshLambertMaterial({ color: 0x2563eb, emissive: 0x1d4ed8, emissiveIntensity: 0.35 }));
      hairBack.scale.set(0.55, 0.8, 0.2); hairBack.position.set(0, 2.0, 0.32);
      heroGroup.add(hairBack);
    }

    heroAura = new THREE.Mesh(worldGeoCache.torus, new THREE.MeshBasicMaterial({ color: h.color, transparent: true, opacity: 0.85 }));
    heroAura.rotation.x = Math.PI / 2;
    heroAura.scale.set(1.5, 1.5, 1.5);
    heroAura.position.y = 0.18;
    heroAura.visible = false;
    heroGroup.add(heroAura);

    heroShieldMesh = new THREE.Mesh(worldGeoCache.sph, new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.28, wireframe: true }));
    heroShieldMesh.scale.set(2.5, 3.0, 2.5);
    heroShieldMesh.position.y = 1.4;
    heroShieldMesh.visible = false;
    heroGroup.add(heroShieldMesh);

    heroGroup.position.set(run.x, run.y, 0);
    scene.add(heroGroup);
  }

  function buildBoss3D() {
    if (!use3D) return;
    bossGroup = new THREE.Group();
    const darkMat = new THREE.MeshLambertMaterial({ color: 0x1f2937 });
    const goldMat = new THREE.MeshLambertMaterial({ color: 0xf59e0b, emissive: 0xb45309, emissiveIntensity: 0.3 });
    const skinMat = new THREE.MeshLambertMaterial({ color: 0x4b5563 });
    const body = new THREE.Mesh(worldGeoCache.box, darkMat); body.scale.set(2.2, 2.6, 1.4); body.position.y = 2.6;
    const chest = new THREE.Mesh(worldGeoCache.box, goldMat); chest.scale.set(2.3, 0.5, 1.5); chest.position.y = 3.2;
    const head = new THREE.Mesh(worldGeoCache.sph, skinMat); head.scale.set(1.15, 1.25, 1.15); head.position.y = 4.55;
    const hL = new THREE.Mesh(worldGeoCache.cone, goldMat); hL.scale.set(0.35, 0.9, 0.35); hL.position.set(-0.75, 5.2, 0); hL.rotation.z = 0.7;
    const hR = hL.clone(); hR.position.x = 0.75; hR.rotation.z = -0.7;
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
    const eL = new THREE.Mesh(worldGeoCache.sph, eyeMat); eL.scale.set(0.22, 0.16, 0.2); eL.position.set(-0.24, 4.65, 0.52);
    const eR = eL.clone(); eR.position.x = 0.24;
    bossGroup.add(body, chest, head, hL, hR, eL, eR);
    bossGroup.visible = false;
    scene.add(bossGroup);
  }

  function applyWorldTheme(wIdx) {
    const w = D.WORLDS[wIdx % D.WORLDS.length];
    $('hudWorldBadge').textContent = `${w.icon} ${L(w.name)}`;
    $('bannerWorldTag').textContent = `${w.icon} ${L(w.name)}`;
    if (mode === 'playing') SFX.setZoneMusic(w.musicMode, run.speed / 24);
    if (!use3D || !scene) return;

    scene.background = new THREE.Color(w.skyTop);
    scene.fog = new THREE.FogExp2(w.fog, w.id === 'space' ? 0.0085 : 0.0115);
    groundMesh.material.color.setHex(w.ground);
    roadMesh.material.color.setHex(w.road);
    roadLines.forEach((l) => l.material.color.setHex(w.line));
    dirLight.color.setHex(w.light);
    starsMesh.visible = (w.id === 'space' || w.id === 'cyber' || w.id === 'megacity');

    scenery.forEach((g) => {
      const { body, top, seed } = g.userData;
      body.material.color.setHex(w.propA);
      top.material.color.setHex(w.propB);
      if (w.id === 'village') {
        const isTree = seed > 0.45;
        body.scale.set(isTree ? 0.65 : 3.2, isTree ? 3.2 : 2.4, isTree ? 0.65 : 3.0);
        body.position.y = body.scale.y / 2;
        top.scale.set(isTree ? 2.6 : 3.6, isTree ? 3.4 : 1.7, isTree ? 2.6 : 3.6);
        top.position.y = body.scale.y + top.scale.y * 0.4;
        body.material.color.setHex(isTree ? 0x713f12 : 0xd97706);
        top.material.color.setHex(isTree ? 0x15803d : 0xb45309);
      } else if (w.id === 'space') {
        const hY = 3 + seed * 12;
        body.scale.set(1.6 + seed * 2, 1.6 + seed * 2, 1.6 + seed * 2);
        body.position.y = hY;
        top.scale.set(2.4 + seed * 2.5, 0.3, 2.4 + seed * 2.5);
        top.position.y = hY;
      } else if (w.id === 'cyber' || w.id === 'megacity' || w.id === 'global') {
        const bh = 6 + seed * 14;
        body.scale.set(3.4, bh, 3.4);
        body.position.y = bh / 2;
        top.scale.set(3.6, 0.6, 3.6);
        top.position.y = bh + 0.3;
      } else {
        const bh = 3.2 + seed * 3.5;
        body.scale.set(3.2, bh, 3.2);
        body.position.y = bh / 2;
        top.scale.set(3.5, 0.5, 3.5);
        top.position.y = bh + 0.25;
      }
    });
  }

  function createEntityMesh(ent) {
    if (!use3D) return null;
    const g = new THREE.Group();
    if (ent.kind === 'coin') {
      const m = new THREE.Mesh(worldGeoCache.cyl, new THREE.MeshLambertMaterial({ color: 0xfacc15, emissive: 0xb45309, emissiveIntensity: 0.45 }));
      m.rotation.z = Math.PI / 2; m.scale.set(0.68, 0.16, 0.68);
      g.add(m);
    } else if (ent.kind === 'diamond') {
      const m = new THREE.Mesh(worldGeoCache.oct, new THREE.MeshLambertMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.6 }));
      m.scale.set(0.95, 1.35, 0.95);
      g.add(m);
    } else if (ent.kind === 'gem') {
      const m = new THREE.Mesh(worldGeoCache.oct, new THREE.MeshBasicMaterial({ color: ent.colorHex }));
      m.scale.set(1.2, 1.45, 1.2);
      const r = new THREE.Mesh(worldGeoCache.torus, new THREE.MeshBasicMaterial({ color: 0xffffff }));
      r.scale.set(0.85, 0.85, 0.85);
      g.add(m, r);
    } else if (ent.kind === 'astra') {
      const m = new THREE.Mesh(worldGeoCache.torus, new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
      m.scale.set(1.05, 1.05, 1.05);
      const core = new THREE.Mesh(worldGeoCache.oct, new THREE.MeshBasicMaterial({ color: ent.colorHex }));
      core.scale.set(0.85, 0.85, 0.85);
      g.add(m, core);
    } else if (ent.kind === 'barrier') {
      const mat = new THREE.MeshLambertMaterial({ color: ent.high ? 0x0ea5e9 : 0xf97316 });
      const b = new THREE.Mesh(worldGeoCache.box, mat);
      if (ent.high) {
        b.scale.set(2.2, 0.85, 0.55); b.position.y = 2.05;
        const pL = new THREE.Mesh(worldGeoCache.box, new THREE.MeshLambertMaterial({ color: 0x334155 }));
        pL.scale.set(0.22, 2.5, 0.35); pL.position.set(-1.05, 1.25, 0);
        const pR = pL.clone(); pR.position.x = 1.05;
        g.add(b, pL, pR);
      } else {
        b.scale.set(2.1, 1.15, 0.75); b.position.y = 0.58;
        g.add(b);
      }
    } else if (ent.kind === 'enemy') {
      const ed = D.ENEMIES[ent.enemyKey];
      const m1 = new THREE.MeshLambertMaterial({ color: ed.color });
      const m2 = new THREE.MeshBasicMaterial({ color: ed.accent });
      if (ent.enemyKey === 'chhaya_eye' || ent.enemyKey === 'gravity_orb') {
        const orb = new THREE.Mesh(worldGeoCache.sph, m1); orb.scale.set(1.4, 1.4, 1.4); orb.position.y = 1.75;
        const ring = new THREE.Mesh(worldGeoCache.torus, m2); ring.scale.set(1.4, 1.4, 1.4); ring.position.y = 1.75;
        g.add(orb, ring);
      } else if (ent.enemyKey === 'dank_swarm') {
        for (const ox of [-0.55, 0, 0.55]) {
          const wasp = new THREE.Mesh(worldGeoCache.cone, m2);
          wasp.scale.set(0.45, 0.75, 0.45); wasp.rotation.x = Math.PI / 2; wasp.position.set(ox, 1.9 + Math.abs(ox) * 0.4, 0);
          g.add(wasp);
        }
      } else {
        const sc = ed.hp > 1 ? 1.35 : 1.0;
        const body = new THREE.Mesh(worldGeoCache.box, m1); body.scale.set(1.0 * sc, 1.35 * sc, 0.85 * sc); body.position.y = 0.9 * sc;
        const head = new THREE.Mesh(ed.kind === 'alien' ? worldGeoCache.oct : worldGeoCache.sph, m2);
        head.scale.set(0.68 * sc, 0.68 * sc, 0.68 * sc); head.position.y = 1.95 * sc;
        g.add(body, head);
      }
    } else if (ent.kind === 'bossOrb') {
      const m = new THREE.Mesh(worldGeoCache.sph, new THREE.MeshBasicMaterial({ color: ent.counter ? 0x38bdf8 : 0xef4444 }));
      m.scale.set(1.25, 1.25, 1.25); m.position.y = 1.2;
      g.add(m);
    } else if (ent.kind === 'proj') {
      const m = new THREE.Mesh(worldGeoCache.torus, new THREE.MeshBasicMaterial({ color: ent.colorHex || 0xfacc15 }));
      m.rotation.x = Math.PI / 2; m.scale.set(1.6, 1.6, 0.7); m.position.y = 1.4;
      g.add(m);
    }
    g.position.set(ent.x, ent.y, ent.z);
    scene.add(g);
    return g;
  }

  function spawnBurst(x, y, z, colorHex, count = 10) {
    if (!use3D) return;
    const lim = activeQuality === 'low' ? Math.min(4, count) : count;
    const mat = new THREE.MeshBasicMaterial({ color: colorHex });
    for (let i = 0; i < lim; i++) {
      const m = new THREE.Mesh(worldGeoCache.box, mat);
      m.scale.set(0.22, 0.22, 0.22);
      m.position.set(x, y, z);
      scene.add(m);
      particles.push({ mesh: m, vx: (Math.random() - 0.5) * 9, vy: 2 + Math.random() * 6, vz: (Math.random() - 0.5) * 9, life: 0.48 });
    }
  }

  function clearEntities() {
    entities.forEach((e) => { if (e.mesh && scene) scene.remove(e.mesh); });
    entities = [];
    particles.forEach((p) => { if (p.mesh && scene) scene.remove(p.mesh); });
    particles = [];
    if (bossGroup) bossGroup.visible = false;
    if (portalRing) portalRing.visible = false;
  }

  // =========================================================
  // GAMEPLAY SPAWNERS, POWERS, ASTRAS & MWOSA BOSS
  // =========================================================
  function addEntity(obj) {
    obj.mesh = createEntityMesh(obj);
    entities.push(obj);
  }

  function spawnWave() {
    const w = D.WORLDS[run.worldIdx % D.WORLDS.length];
    const zStart = -115;

    if (run.activeEvent === 'gold') {
      const ln = Math.floor(Math.random() * 3);
      for (let k = 0; k < 5; k++) {
        addEntity({ kind: k === 4 ? 'diamond' : 'coin', lane: ln, x: LANES[ln], y: 1.0, z: zStart - k * 3.4 });
      }
      return;
    }

    const freeLane = Math.floor(Math.random() * 3);
    const numHazards = (run.activeEvent === 'swarm' || Math.random() < 0.42) ? 2 : 1;

    for (let i = 0; i < 3; i++) {
      if (i === freeLane) continue;
      if (numHazards === 1 && Math.random() < 0.5 && i !== (freeLane + 1) % 3) continue;

      if (Math.random() < 0.62) {
        const key = w.enemies[Math.floor(Math.random() * w.enemies.length)];
        const ed = D.ENEMIES[key];
        addEntity({
          kind: 'enemy', enemyKey: key, hp: ed.hp,
          lane: i, x: LANES[i], y: 0, z: zStart - Math.random() * 6,
          behavior: ed.behavior, phase: Math.random() * 6, blinked: false, nearMissed: false
        });
      } else {
        const high = Math.random() < 0.42;
        addEntity({ kind: 'barrier', high, lane: i, x: LANES[i], y: 0, z: zStart, nearMissed: false });
      }
    }

    const lootRoll = Math.random();
    if (lootRoll < 0.11 && run.gems.size < 6) {
      const missing = D.GEMS.filter((g) => !run.gems.has(g.id));
      const gPick = missing[Math.floor(Math.random() * missing.length)];
      addEntity({ kind: 'gem', gem: gPick, colorHex: parseInt(gPick.color.slice(1), 16), lane: freeLane, x: LANES[freeLane], y: 1.25, z: zStart - 3 });
    } else if (lootRoll < 0.25) {
      const aPick = D.ASTRAS[Math.floor(Math.random() * D.ASTRAS.length)];
      addEntity({ kind: 'astra', astra: aPick, colorHex: parseInt(aPick.color.slice(1), 16), lane: freeLane, x: LANES[freeLane], y: 1.3, z: zStart - 3 });
    } else {
      for (let k = 0; k < 4; k++) {
        addEntity({ kind: (k === 3 && Math.random() < 0.25) ? 'diamond' : 'coin', lane: freeLane, x: LANES[freeLane], y: 1.0, z: zStart - k * 3.5 });
      }
    }
  }

  function startBossPhase() {
    const maxHp = 6 + Math.floor(run.dist / 900) * 2;
    run.boss = { hp: maxHp, maxHp, z: -26, lane: 1, x: 0, atkTimer: 1.5 };
    if (bossGroup) { bossGroup.visible = true; bossGroup.position.set(0, 1.5, -26); }
    $('bossBarWrap').style.display = 'flex';
    updateBossBar();
    SFX.play('bossIntro');
    const lines = D.MWOSA.lines.enter[save.lang] || D.MWOSA.lines.enter.en;
    const line = lines[Math.floor(Math.random() * lines.length)];
    showShout(`😈 ${line}`, 2200, '#fb7185');
    SFX.speak(line, save.lang, 'mwosa');
  }

  function damageBoss(dmg = 1) {
    if (!run.boss) return;
    run.boss.hp = Math.max(0, run.boss.hp - dmg);
    SFX.play('bossHit');
    run.shake = 0.35;
    spawnBurst(run.boss.x, 3, run.boss.z, 0xfacc15, 14);
    updateBossBar();
    if (run.boss.hp <= 0) {
      const rLines = D.MWOSA.lines.retreat[save.lang] || D.MWOSA.lines.retreat.en;
      const line = rLines[Math.floor(Math.random() * rLines.length)];
      showShout(`😈 ${line} (+5💎 +100🪙)`, 2400, '#38bdf8');
      SFX.speak(line, save.lang, 'mwosa');
      SFX.play('diamond');
      run.dia += 5;
      run.gold += 100;
      run.score += 650;
      run.boss = null;
      run.nextBossTime = run.elapsed + 68;
      if (bossGroup) bossGroup.visible = false;
      $('bossBarWrap').style.display = 'none';
    }
  }

  function updateBossBar() {
    if (!run.boss) return;
    const pct = Math.round((run.boss.hp / run.boss.maxHp) * 100);
    $('bossFill').style.width = pct + '%';
    $('bossHpTxt').textContent = pct + '%';
  }

  function activateHeroPower() {
    if (mode !== 'playing' || run.powerCd > 0) return;
    const h = getHero(run.heroId);
    const lv = save.heroLevels[h.id] || 1;
    const bonus = (lv - 1) * 0.45;
    const baseDur = h.stats.shieldSec || h.stats.rageSec || h.stats.flySec || h.stats.dashSec || h.stats.shellSec || h.stats.sonicSec || h.stats.swarmSec || 6.5;
    run.powerActive = baseDur + bonus;
    run.powerCd = Math.max(5.5, h.stats.cd - (lv - 1) * 0.35);
    run.shake = 0.25;
    SFX.play(h.sfx);
    showShout(`⚡ ${L(h.shout)}`, 1500, '#facc15');
    SFX.speak(L(h.shout), save.lang, h.id);

    if (h.style === 'shield') run.shieldTime = Math.max(run.shieldTime, run.powerActive);
    if (h.style === 'stealth') run.magnetTime = Math.max(run.magnetTime, run.powerActive);
    if (h.style === 'butterfly') run.charmTime = Math.max(run.charmTime, run.powerActive);

    addEntity({ kind: 'proj', x: run.x, y: 1.2, z: -2, lane: run.lane, colorHex: h.color, radius: h.style === 'crow' ? 6.5 : 3.2, dmg: 2 });
    if (run.boss) damageBoss(2);
    spawnBurst(run.x, 1.5, 0, h.color, 14);
  }

  function activateAstra() {
    if (mode !== 'playing' || !run.heldAstra || run.astraCd > 0) return;
    const a = run.heldAstra;
    const h = getHero(run.heroId);
    const isCombo = h.comboAstra === a.id;
    run.astraCd = 4.5;
    run.shake = 0.4;
    SFX.play(a.sfx);
    showShout(`${a.icon} ${L(a.name)}${isCombo ? ' — MEGA COMBO!' : '!'}`, 1700, a.color);
    SFX.speak(L(a.name), save.lang);

    const col = parseInt(a.color.slice(1), 16);
    if (a.effect === 'charm') {
      run.charmTime = Math.max(run.charmTime, isCombo ? 8 : 5.5);
    } else if (a.effect === 'slow') {
      run.slowTime = Math.max(run.slowTime, isCombo ? 7.5 : 5.5);
      run.magnetTime = Math.max(run.magnetTime, 5.5);
    } else {
      const wide = ['pierce', 'quake', 'push', 'thunder', 'arrows'].includes(a.effect);
      addEntity({ kind: 'proj', x: wide ? 0 : run.x, y: 1.4, z: -2, lane: run.lane, colorHex: col, radius: wide ? 8.0 : 3.8, dmg: isCombo ? 4 : 2 });
    }
    if (run.boss) damageBoss(isCombo ? 3 : 2);
    if (isCombo) run.score += 250;
    spawnBurst(run.x, 1.8, -1, col, 18);
  }

  function triggerPortalWorld(nextIdx) {
    run.worldIdx = ((nextIdx % D.WORLDS.length) + D.WORLDS.length) % D.WORLDS.length;
    run.invulnTime = Math.max(run.invulnTime, 1.8);
    if (portalRing) { portalRing.visible = true; portalRing.position.set(0, 2.6, -24); }
    SFX.play('portal');
    const w = D.WORLDS[run.worldIdx];
    showShout(`${T('portalOpen')}${w.icon} ${L(w.name)}`, 1900, '#38bdf8');
    applyWorldTheme(run.worldIdx);
  }

  function collectGem(gem) {
    SFX.play('gem');
    run.gems.add(gem.id);
    addMissionProgress('gem', 1);
    run.score += 180;
    if (gem.id === 'kaal') run.slowTime = Math.max(run.slowTime, 6);
    if (gem.id === 'vayu') run.magnetTime = Math.max(run.magnetTime, 8);
    if (gem.id === 'kavach') run.shieldTime = Math.max(run.shieldTime, 8);
    if (gem.id === 'maya') run.charmTime = Math.max(run.charmTime, 6);
    if (gem.id === 'agni' || gem.id === 'brahmand') {
      addEntity({ kind: 'proj', x: 0, y: 1.4, z: -2, lane: 1, colorHex: 0xfacc15, radius: 9, dmg: 3 });
      if (run.boss) damageBoss(2);
    }
    showShout(`${gem.icon} ${L(gem.name)}! (${run.gems.size}/6)`, 1500, gem.color);

    if (run.gems.size >= 6) {
      run.gems.clear();
      run.overdriveTime = 15;
      run.magnetTime = Math.max(run.magnetTime, 15);
      run.shieldTime = Math.max(run.shieldTime, 15);
      SFX.play('overdrive');
      showShout(T('overdrive'), 2500, '#fde047');
    }
    renderGemBar();
  }

  function addMissionProgress(type, amt) {
    const m = MISSIONS[run.missionIdx % MISSIONS.length];
    if (m.type !== type) return;
    run.missionProg = type === 'dist' ? amt : (run.missionProg + amt);
    if (run.missionProg >= m.target) {
      run.gold += m.rewardGold;
      run.dia += m.rewardDia;
      run.score += 300;
      SFX.play('diamond');
      showShout(`🎯 MISSION CLEAR! +${m.rewardGold}🪙 +${m.rewardDia}💎`, 1800, '#4ade80');
      run.missionIdx++;
      run.missionProg = 0;
    }
  }

  function handlePlayerHit(ent) {
    const h = getHero(run.heroId);
    const smasher = run.overdriveTime > 0 || (run.powerActive > 0 && ['titan', 'shell', 'shield', 'stealth'].includes(h.style));
    if (smasher || run.charmTime > 0) {
      if (ent) destroyEnemy(ent, true);
      return;
    }
    if (run.shieldTime > 0) {
      run.shieldTime = 0;
      run.invulnTime = 1.6;
      run.shake = 0.35;
      SFX.play('shield');
      showShout('🛡️ SHIELD SAVED!', 1200, '#38bdf8');
      if (ent) destroyEnemy(ent, false);
      return;
    }
    if (run.invulnTime > 0) return;

    SFX.play('hit');
    run.shake = 0.55;
    endGame();
  }

  function destroyEnemy(ent, reward = true) {
    ent.dead = true;
    if (ent.mesh && scene) scene.remove(ent.mesh);
    spawnBurst(ent.x, 1.4, ent.z, 0xf97316, 10);
    if (reward && ent.kind === 'enemy') {
      const ed = D.ENEMIES[ent.enemyKey];
      const mult = run.overdriveTime > 0 ? 10 : run.combo;
      run.gold += Math.min(80, ed?.gold || 10);
      run.score += 65 * mult;
      run.kills++;
      run.combo = Math.min(10, run.combo + 1);
      run.comboTimer = 4.2;
      addMissionProgress('kill', 1);
      SFX.play('combo');
    }
  }

  // =========================================================
  // CONTROLS (MOBILE REELS SWIPE + PC KEYBOARD + BELT)
  // =========================================================
  function moveLane(dir) {
    if (mode !== 'playing') return;
    const next = Math.max(0, Math.min(2, run.lane + dir));
    if (next !== run.lane) { run.lane = next; SFX.play('swipe'); }
  }
  function doJump() {
    if (mode !== 'playing') return;
    const h = getHero(run.heroId);
    if (run.y <= 0.08) { run.vy = 13.8 * (h.stats.jump || 1); run.sliding = 0; SFX.play('jump'); }
  }
  function doSlide() {
    if (mode !== 'playing') return;
    if (run.y > 0.2) run.vy = -22;
    run.sliding = 0.65;
    SFX.play('slide');
  }

  let touchX = 0, touchY = 0, touchActive = false;
  $('stageWrap').addEventListener('pointerdown', (e) => {
    if (mode !== 'playing') return;
    touchActive = true; touchX = e.clientX; touchY = e.clientY;
  });
  $('stageWrap').addEventListener('pointermove', (e) => {
    if (!touchActive || mode !== 'playing') return;
    const dx = e.clientX - touchX, dy = e.clientY - touchY;
    if (Math.hypot(dx, dy) < 28) return;
    if (Math.abs(dx) > Math.abs(dy)) moveLane(dx > 0 ? 1 : -1);
    else if (dy < 0) doJump();
    else doSlide();
    touchActive = false;
  });
  $('stageWrap').addEventListener('pointerup', () => { touchActive = false; });

  let lastTap = 0;
  $('stageWrap').addEventListener('click', () => {
    if (mode !== 'playing') return;
    const now = Date.now();
    if (now - lastTap < 270) useBeltItem('shield');
    lastTap = now;
  });

  window.addEventListener('keydown', (e) => {
    if (mode !== 'playing') return;
    const k = e.key.toLowerCase();
    if (k === 'arrowleft' || k === 'a') moveLane(-1);
    else if (k === 'arrowright' || k === 'd') moveLane(1);
    else if (k === 'arrowup' || k === 'w' || k === ' ') { e.preventDefault(); doJump(); }
    else if (k === 'arrowdown' || k === 's') doSlide();
    else if (k === 'e' || k === 'shift') activateHeroPower();
    else if (k === 'q' || k === 'f') activateAstra();
    else if (k === '1') useBeltItem('shield');
    else if (k === '2') useBeltItem('magnet');
    else if (k === 'escape' || k === 'p') pauseGame();
  });

  function useBeltItem(id) {
    if (mode !== 'playing') return;
    if ((save.belt[id] || 0) <= 0) { showShout('Belt Empty! Buy with Free Gold', 1000, '#94a3b8'); return; }
    save.belt[id]--;
    persist();
    if (id === 'shield') {
      run.shieldTime = Math.max(run.shieldTime, 12);
      SFX.play('shield');
      showShout('🛡️ ENERGY SHIELD ON!', 1200, '#38bdf8');
    } else if (id === 'magnet') {
      run.magnetTime = Math.max(run.magnetTime, 12);
      SFX.play('combo');
      showShout('🧲 MEGA MAGNET ON!', 1200, '#facc15');
    }
    updateBeltUI();
  }

  // =========================================================
  // MAIN GAME LOOP + AUTO-FPS GUARD + 2.5D FALLBACK
  // =========================================================
  let lastTs = 0, fpsFrames = 0, fpsTime = 0;

  function stepGame(dt) {
    const h = getHero(run.heroId);
    const timeScale = run.slowTime > 0 ? 0.55 : 1.0;
    const gdt = dt * timeScale;
    run.elapsed += dt;

    const targetSpeed = Math.min(52, (24 + run.dist * 0.0065) * (h.stats.speed || 1) * (run.overdriveTime > 0 ? 1.25 : 1));
    run.speed += (targetSpeed - run.speed) * Math.min(1, dt * 2);

    const dz = run.speed * gdt;
    run.dist += dz * 0.48;
    run.score += dz * (run.overdriveTime > 0 ? 4.5 : 1.2) * (1 + (run.combo - 1) * 0.15);
    addMissionProgress('dist', Math.floor(run.dist));

    if (run.sliding > 0) run.sliding = Math.max(0, run.sliding - dt);
    if (run.powerActive > 0) run.powerActive = Math.max(0, run.powerActive - dt);
    if (run.powerCd > 0) run.powerCd = Math.max(0, run.powerCd - dt);
    if (run.astraCd > 0) run.astraCd = Math.max(0, run.astraCd - dt);
    if (run.shieldTime > 0) run.shieldTime = Math.max(0, run.shieldTime - dt);
    if (run.magnetTime > 0) run.magnetTime = Math.max(0, run.magnetTime - dt);
    if (run.slowTime > 0) run.slowTime = Math.max(0, run.slowTime - dt);
    if (run.charmTime > 0) run.charmTime = Math.max(0, run.charmTime - dt);
    if (run.overdriveTime > 0) run.overdriveTime = Math.max(0, run.overdriveTime - dt);
    if (run.invulnTime > 0) run.invulnTime = Math.max(0, run.invulnTime - dt);
    if (run.shake > 0) run.shake = Math.max(0, run.shake - dt * 1.4);
    if (run.comboTimer > 0) { run.comboTimer -= dt; if (run.comboTimer <= 0) run.combo = 1; }

    if (run.dist >= run.nextPortalDist) {
      run.nextPortalDist += 640;
      triggerPortalWorld(run.worldIdx + 1);
    }

    run.eventTimer -= dt;
    if (run.eventTimer <= 0 && !run.boss) {
      run.eventTimer = 46;
      run.activeEvent = Math.random() < 0.55 ? 'gold' : 'swarm';
      run.eventLeft = 9;
      showShout(run.activeEvent === 'gold' ? '🪙 GOLDEN TREASURE RUSH!' : '👽 ALIEN SWARM ALERT!', 1800, run.activeEvent === 'gold' ? '#facc15' : '#f43f5e');
    }
    if (run.eventLeft > 0) { run.eventLeft -= dt; if (run.eventLeft <= 0) run.activeEvent = null; }

    if (!run.boss && run.elapsed >= run.nextBossTime) startBossPhase();
    if (run.boss) {
      run.boss.x += (LANES[run.boss.lane] - run.boss.x) * Math.min(1, dt * 4);
      run.boss.atkTimer -= gdt;
      if (run.boss.atkTimer <= 0) {
        run.boss.lane = Math.floor(Math.random() * 3);
        run.boss.atkTimer = 1.65;
        const counter = Math.random() < 0.34;
        addEntity({ kind: 'bossOrb', counter, lane: run.boss.lane, x: LANES[run.boss.lane], y: 1.0, z: run.boss.z + 2 });
      }
      if (bossGroup) {
        bossGroup.position.set(run.boss.x, 1.8 + Math.sin(run.elapsed * 4) * 0.45, run.boss.z);
        bossGroup.rotation.y = Math.sin(run.elapsed * 2.5) * 0.25;
      }
    }

    run.x += (LANES[run.lane] - run.x) * Math.min(1, dt * 15);
    const isFlying = run.overdriveTime > 0 || (run.powerActive > 0 && (h.style === 'wings' || h.style === 'butterfly'));
    if (isFlying) {
      run.y += (3.1 - run.y) * Math.min(1, dt * 8);
      run.vy = 0;
    } else {
      run.y += run.vy * dt;
      run.vy -= 36 * dt;
      if (run.y < 0) { run.y = 0; run.vy = 0; }
    }

    run.spawnTimer -= gdt;
    if (run.spawnTimer <= 0) {
      spawnWave();
      run.spawnTimer = Math.max(0.55, 1.25 - run.dist * 0.00012);
    }

    const isMicro = run.powerActive > 0 && h.style === 'ant';
    for (let i = entities.length - 1; i >= 0; i--) {
      const e = entities[i];
      if (e.dead) { entities.splice(i, 1); continue; }

      if (e.kind === 'proj') {
        e.z -= 62 * dt;
        for (const t of entities) {
          if (t.dead || (t.kind !== 'enemy' && t.kind !== 'barrier')) continue;
          if (Math.abs(t.z - e.z) < 3.2 && Math.abs(t.x - e.x) < e.radius) destroyEnemy(t, true);
        }
        if (e.z < -110) { e.dead = true; if (e.mesh && scene) scene.remove(e.mesh); }
      } else {
        e.z += dz * (e.kind === 'bossOrb' ? 1.35 : 1.0);

        if (e.kind === 'enemy' && run.charmTime <= 0) {
          if (e.behavior === 'zigzag' || e.behavior === 'hop') {
            e.phase += dt * 4;
            e.x = LANES[e.lane] + Math.sin(e.phase) * 0.7;
          } else if (e.behavior === 'blink' && !e.blinked && e.z > -38) {
            e.blinked = true;
            e.lane = run.lane;
            e.x = LANES[e.lane];
            spawnBurst(e.x, 1.6, e.z, 0xe879f9, 6);
          } else if (e.behavior === 'pull' && e.z > -22 && e.z < 2) {
            run.x += (e.x - run.x) * dt * 1.4;
          }
        }

        if ((e.kind === 'coin' || e.kind === 'diamond' || e.kind === 'gem') && (run.magnetTime > 0 || run.overdriveTime > 0) && e.z > -28 && e.z < 4) {
          e.x += (run.x - e.x) * Math.min(1, dt * 12);
          e.y += (run.y + 1.2 - e.y) * Math.min(1, dt * 12);
        }

        if (Math.abs(e.z) < 1.35 && Math.abs(e.x - run.x) < 1.25) {
          if (e.kind === 'coin') {
            const addG = run.overdriveTime > 0 ? 10 : 1;
            run.gold += addG; run.score += 12 * addG;
            addMissionProgress('gold', addG);
            SFX.play('coin');
            spawnBurst(e.x, e.y, 0, 0xfacc15, 4);
            e.dead = true; if (e.mesh && scene) scene.remove(e.mesh);
          } else if (e.kind === 'diamond') {
            run.dia += 1; run.score += 80;
            SFX.play('diamond');
            spawnBurst(e.x, e.y, 0, 0x38bdf8, 6);
            e.dead = true; if (e.mesh && scene) scene.remove(e.mesh);
          } else if (e.kind === 'gem') {
            collectGem(e.gem);
            e.dead = true; if (e.mesh && scene) scene.remove(e.mesh);
          } else if (e.kind === 'astra') {
            run.heldAstra = e.astra;
            run.astraCd = 0;
            SFX.play('combo');
            showShout(`${e.astra.icon} ${L(e.astra.name)} READY!`, 1300, e.astra.color);
            e.dead = true; if (e.mesh && scene) scene.remove(e.mesh);
          } else if (e.kind === 'bossOrb') {
            if (e.counter) { damageBoss(2); showShout('⚡ COUNTER BLAST!', 900, '#38bdf8'); }
            else handlePlayerHit(e);
            e.dead = true; if (e.mesh && scene) scene.remove(e.mesh);
          } else if (e.kind === 'barrier') {
            const cleared = e.high ? (run.sliding > 0 || isMicro || run.y > 2.8) : (run.y > 1.05);
            if (!cleared) handlePlayerHit(e);
          } else if (e.kind === 'enemy') {
            const flyingOver = run.y > 2.35 && e.behavior !== 'fly';
            if (!flyingOver) handlePlayerHit(e);
          }
        } else if (!e.nearMissed && (e.kind === 'enemy' || e.kind === 'barrier') && e.z > 1.6 && e.z < 3.5 && Math.abs(e.x - run.x) < 2.9) {
          e.nearMissed = true;
          run.score += 35 * run.combo;
          SFX.play('nearMiss');
        }

        if (e.z > 14) { e.dead = true; if (e.mesh && scene) scene.remove(e.mesh); }
      }

      if (e.mesh && !e.dead) {
        e.mesh.position.set(e.x, e.y, e.z);
        if (['coin', 'diamond', 'gem', 'astra', 'proj'].includes(e.kind)) e.mesh.rotation.y += dt * 4.2;
      }
    }

    if (use3D) {
      roadLines.forEach((l) => { l.position.z += dz; if (l.position.z > 10) l.position.z -= 216; });
      scenery.forEach((g) => { g.position.z += dz; if (g.position.z > 14) g.position.z -= 187; });
      if (portalRing && portalRing.visible) {
        portalRing.position.z += dz * 1.4;
        portalRing.rotation.z += dt * 6;
        if (portalRing.position.z > 12) portalRing.visible = false;
      }

      if (heroGroup) {
        heroGroup.position.set(run.x, run.y, 0);
        const hScale = isMicro ? 0.45 : (run.sliding > 0 ? 0.62 : 1.0);
        heroGroup.scale.set(isMicro ? 0.45 : 1, hScale, isMicro ? 0.45 : 1);

        const swing = Math.sin(run.elapsed * 16) * 0.65;
        if (heroParts.legL) heroParts.legL.rotation.x = run.y > 0.1 ? 0.3 : swing;
        if (heroParts.legR) heroParts.legR.rotation.x = run.y > 0.1 ? -0.3 : -swing;
        if (heroParts.armL) heroParts.armL.rotation.x = -swing * 0.8;
        if (heroParts.armR) heroParts.armR.rotation.x = swing * 0.8;
        if (heroParts.wingL) {
          const fl = Math.sin(run.elapsed * 18) * 0.45;
          heroParts.wingL.rotation.y = 0.35 + fl;
          heroParts.wingR.rotation.y = -0.35 - fl;
        }
        if (heroParts.watchShield) heroParts.watchShield.rotation.z += dt * 6;
        if (heroParts.shellBall) {
          const ballMode = run.powerActive > 0 && h.style === 'shell';
          heroParts.shellBall.visible = ballMode;
          heroParts.torso.visible = !ballMode;
          heroParts.head.visible = !ballMode;
          if (ballMode) heroParts.shellBall.rotation.x -= dt * 18;
        }
        heroAura.visible = run.powerActive > 0 || run.overdriveTime > 0;
        if (heroAura.visible) heroAura.rotation.z += dt * 8;
        heroShieldMesh.visible = run.shieldTime > 0 || run.overdriveTime > 0;
        if (heroShieldMesh.visible) heroShieldMesh.rotation.y += dt * 2.5;
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life -= dt;
        p.mesh.position.x += p.vx * dt;
        p.mesh.position.y += p.vy * dt;
        p.mesh.position.z += p.vz * dt;
        p.vy -= 18 * dt;
        if (p.life <= 0) { scene.remove(p.mesh); particles.splice(i, 1); }
      }

      const sx = run.shake > 0 ? (Math.random() - 0.5) * run.shake * 0.8 : 0;
      const sy = run.shake > 0 ? (Math.random() - 0.5) * run.shake * 0.8 : 0;
      camera.position.x += (run.x * 0.55 + sx - camera.position.x) * Math.min(1, dt * 8);
      camera.position.y += (5.0 + run.y * 0.42 + sy - camera.position.y) * Math.min(1, dt * 8);
      camera.lookAt(run.x * 0.25, 1.8 + run.y * 0.25, -16);
    }

    updateHud();
  }

  function renderFallback25D() {
    const W = fbCanvas.width = window.innerWidth;
    const H = fbCanvas.height = window.innerHeight;
    const w = D.WORLDS[run.worldIdx % D.WORLDS.length];
    const hex = (n) => '#' + n.toString(16).padStart(6, '0');

    const grad = fbCtx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, hex(w.skyTop));
    grad.addColorStop(0.5, hex(w.skyBot));
    grad.addColorStop(0.51, hex(w.ground));
    grad.addColorStop(1, '#090d16');
    fbCtx.fillStyle = grad;
    fbCtx.fillRect(0, 0, W, H);

    const horY = H * 0.44;
    fbCtx.fillStyle = hex(w.road);
    fbCtx.beginPath();
    fbCtx.moveTo(W * 0.42, horY); fbCtx.lineTo(W * 0.58, horY);
    fbCtx.lineTo(W * 0.94, H); fbCtx.lineTo(W * 0.06, H);
    fbCtx.closePath(); fbCtx.fill();

    const proj = (x3, y3, z3) => {
      const depth = Math.max(2, 12 - z3);
      const sc = 360 / depth;
      return { sx: W / 2 + x3 * sc * 0.45, sy: horY + (H * 0.44) * (10 / depth) - y3 * sc * 0.28, sc };
    };

    const sorted = [...entities].sort((a, b) => a.z - b.z);
    for (const e of sorted) {
      if (e.z < -105 || e.z > 8) continue;
      const p = proj(e.x, e.y, e.z);
      const rad = Math.max(4, p.sc * 0.22);
      fbCtx.fillStyle = e.kind === 'coin' ? '#facc15' : e.kind === 'diamond' ? '#38bdf8' : e.kind === 'enemy' ? '#ef4444' : e.kind === 'barrier' ? '#f97316' : '#a855f7';
      fbCtx.beginPath(); fbCtx.arc(p.sx, p.sy, rad, 0, Math.PI * 2); fbCtx.fill();
    }

    const hp = proj(run.x, run.y, 0);
    const hero = getHero(run.heroId);
    fbCtx.fillStyle = hex(hero.color);
    fbCtx.fillRect(hp.sx - 20, hp.sy - 56, 40, 56);
    if (run.shieldTime > 0 || run.overdriveTime > 0) {
      fbCtx.strokeStyle = '#38bdf8'; fbCtx.lineWidth = 3;
      fbCtx.beginPath(); fbCtx.arc(hp.sx, hp.sy - 28, 36, 0, Math.PI * 2); fbCtx.stroke();
    }
  }

  function animate(ts) {
    requestAnimationFrame(animate);
    if (!lastTs) lastTs = ts;
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;

    if (mode === 'playing') {
      stepGame(dt);
      if (save.quality === 'auto' && use3D) {
        fpsFrames++; fpsTime += dt;
        if (fpsTime >= 3.0) {
          const fps = fpsFrames / fpsTime;
          if (fps < 32 && activeQuality !== 'low') {
            activeQuality = activeQuality === 'high' ? 'med' : 'low';
            applyQualitySettings();
          }
          fpsFrames = 0; fpsTime = 0;
        }
      }
    } else if (use3D && heroGroup) {
      heroGroup.rotation.y += dt * 0.7;
    }

    if (use3D && renderer && scene && camera) renderer.render(scene, camera);
    else renderFallback25D();
  }

  // =========================================================
  // UI RENDERING & NAVIGATION
  // =========================================================
  function renderHome() {
    const h = getHero(save.heroId);
    const w = D.WORLDS[save.worldIdx % D.WORLDS.length];
    const lv = save.heroLevels[h.id] || 1;
    const upgCost = lv * 100;

    $('homeGold').textContent = save.gold;
    $('homeDia').textContent = save.dia;
    $('homeBest').textContent = Math.floor(save.best);
    $('brandSub').textContent = T('brandSub');
    $('playTxt').textContent = T('play');
    $('tabHeroes').textContent = T('heroes');
    $('tabWorlds').textContent = T('worlds');
    $('tabArmory').textContent = T('armory');
    $('allFreeNote').textContent = T('allFreeNote');
    $('autoJourneyNote').textContent = '🌀 ' + T('autoJourney');
    $('controlsHint').textContent = T('controlsHint');

    $('bannerImg').src = h.img;
    $('bannerHeroName').textContent = `${L(h.name)} • Lv.${lv}`;
    $('bannerHeroDesc').textContent = `${L(h.powerName)}: ${L(h.powerDesc)}`;
    $('bannerRank').textContent = `⭐ ${getRank(save.best)}`;
    $('bannerWorldTag').textContent = `${w.icon} ${L(w.name)}`;
    $('bannerModeTag').textContent = use3D ? '3D WebGL' : '2.5D Lite';
    $('upgLabel').textContent = lv >= 10 ? T('maxed') : T('upgrade');
    $('upgCost').textContent = lv >= 10 ? 'MAX ★' : `Lv.${lv} → 🪙${upgCost}`;

    $('heroGrid').innerHTML = D.HEROES.map((hr) => {
      const hLv = save.heroLevels[hr.id] || 1;
      const sel = hr.id === save.heroId;
      return `<div class="h-card ${sel ? 'sel' : ''}" data-hid="${hr.id}">
        <span class="h-lv">Lv.${hLv}</span>
        <span class="h-free">FREE</span>
        <img src="${hr.img}" alt="${hr.id}" loading="lazy" />
        <div class="h-meta">
          <div class="h-nm">${L(hr.name)}</div>
          <div class="h-pw">${L(hr.powerName)}</div>
        </div>
      </div>`;
    }).join('');
    $('heroGrid').querySelectorAll('.h-card').forEach((el) => {
      el.onclick = () => {
        save.heroId = el.dataset.hid;
        persist(); SFX.play('heroSwitch'); buildHero3D(save.heroId); renderHome();
      };
    });

    $('worldGrid').innerHTML = D.WORLDS.map((wd, idx) => `
      <div class="w-card ${idx === save.worldIdx ? 'sel' : ''}" data-wi="${idx}">
        <div class="w-ic">${wd.icon}</div>
        <div class="w-nm">${L(wd.name)}</div>
        <div class="w-sb">${L(wd.sub)}</div>
      </div>`).join('');
    $('worldGrid').querySelectorAll('.w-card').forEach((el) => {
      el.onclick = () => {
        save.worldIdx = Number(el.dataset.wi);
        persist(); SFX.play('portal'); applyWorldTheme(save.worldIdx); renderHome();
      };
    });

    $('shopGrid').innerHTML = D.SHOP_ITEMS.map((it) => {
      const owned = save.belt[it.id] || 0;
      const price = it.costGold > 0 ? `🪙 ${it.costGold}` : `💎 ${it.costDia}`;
      return `<div class="s-card">
        <div class="s-top"><span style="font-size:22px">${it.icon}</span><span class="mini-tag">x${owned}</span></div>
        <strong style="font-size:12.5px">${L(it.name)}</strong>
        <small style="font-size:10.5px;color:var(--sub)">${L(it.desc)}</small>
        <button class="s-buy" data-sid="${it.id}">${price}</button>
      </div>`;
    }).join('');
    $('shopGrid').querySelectorAll('.s-buy').forEach((b) => {
      b.onclick = () => {
        const it = D.SHOP_ITEMS.find((x) => x.id === b.dataset.sid);
        if (!it) return;
        if (it.costGold > 0 && save.gold >= it.costGold) {
          save.gold -= it.costGold; save.belt[it.id] = (save.belt[it.id] || 0) + 1;
          SFX.play('coin'); persist(); renderHome();
        } else if (it.costDia > 0 && save.dia >= it.costDia) {
          save.dia -= it.costDia; save.belt[it.id] = (save.belt[it.id] || 0) + 1;
          SFX.play('diamond'); persist(); renderHome();
        } else {
          showShout('Play to earn more free Gold / Diamonds!', 1200, '#fb7185');
        }
      };
    });

    $('astraList').innerHTML = D.ASTRAS.map((a) => `
      <div class="a-item">
        <span style="font-size:22px">${a.icon}</span>
        <div style="min-width:0">
          <div style="font-size:12px;font-weight:900;color:${a.color}">${L(a.name)}</div>
          <div style="font-size:10.5px;color:var(--sub);line-height:1.25">${L(a.desc)}</div>
        </div>
      </div>`).join('');
  }

  function renderGemBar() {
    $('gemBar').innerHTML = D.GEMS.map((g) => `<span class="gem-slot ${run.gems.has(g.id) ? 'on' : ''}" title="${L(g.name)}">${g.icon}</span>`).join('');
  }

  function updateBeltUI() {
    $('cntShield').textContent = save.belt.shield || 0;
    $('cntMagnet').textContent = save.belt.magnet || 0;
  }

  function updateHud() {
    $('hudScore').textContent = Math.floor(run.score);
    $('hudGold').textContent = run.gold;
    $('hudDia').textContent = run.dia;
    $('hudDist').textContent = Math.floor(run.dist) + 'm';

    const m = MISSIONS[run.missionIdx % MISSIONS.length];
    $('hudMission').textContent = `🎯 ${L(m)} (${Math.min(m.target, run.missionProg)}/${m.target})`;

    const cb = $('hudCombo');
    if (run.combo > 1) { cb.style.display = 'block'; cb.textContent = `×${run.combo} COMBO`; }
    else cb.style.display = 'none';

    const pb = $('powerBtn'), ab = $('astraBtn');
    pb.classList.toggle('cooling', run.powerCd > 0);
    $('powerCd').textContent = Math.ceil(run.powerCd);
    $('powerLbl').textContent = T('powerReady');

    ab.classList.toggle('cooling', run.astraCd > 0);
    $('astraCd').textContent = Math.ceil(run.astraCd);
    $('astraIcon').textContent = run.heldAstra ? run.heldAstra.icon : '🔱';
    $('astraLbl').textContent = T('astraReady');

    const buffs = [];
    if (run.overdriveTime > 0) buffs.push(`✨ OVERDRIVE ${Math.ceil(run.overdriveTime)}s`);
    if (run.powerActive > 0) buffs.push(`⚡ POWER ${Math.ceil(run.powerActive)}s`);
    if (run.shieldTime > 0) buffs.push(`🛡️ ${Math.ceil(run.shieldTime)}s`);
    if (run.magnetTime > 0) buffs.push(`🧲 ${Math.ceil(run.magnetTime)}s`);
    if (run.slowTime > 0) buffs.push(`⏳ SLOW ${Math.ceil(run.slowTime)}s`);
    if (run.charmTime > 0) buffs.push(`🪈 CHARM ${Math.ceil(run.charmTime)}s`);
    $('statusStrip').innerHTML = buffs.map((b) => `<span class="buff-pill">${b}</span>`).join('');
  }

  function startGame() {
    SFX.unlock();
    clearEntities();
    resetRunState();
    buildHero3D(run.heroId);
    if (heroGroup) heroGroup.rotation.y = 0;
    applyWorldTheme(run.worldIdx);
    renderGemBar();
    updateBeltUI();
    $('bossBarWrap').style.display = 'none';
    $('homeScreen').classList.remove('active');
    $('hudScreen').classList.add('active');
    closeAllModals();
    mode = 'playing';
    SFX.startMusic(D.WORLDS[run.worldIdx].musicMode);
    showShout(`${L(getHero(run.heroId).name)} — GO!`, 1300, '#facc15');
  }

  function pauseGame() {
    if (mode !== 'playing') return;
    mode = 'paused';
    SFX.stopMusic();
    $('pauseTitle').textContent = T('paused');
    $('resumeBtn').textContent = '▶ ' + T('resume');
    $('pauseHeroBtn').textContent = '🦸 ' + T('switchHero');
    $('pauseWorldBtn').textContent = '🌀 ' + T('switchWorld');
    $('restartBtn').textContent = '🔄 ' + T('restart');
    $('homeBtn').textContent = '🏠 ' + T('home');
    $('pauseModal').classList.add('open');
  }

  function resumeGame() {
    closeAllModals();
    mode = 'playing';
    lastTs = performance.now();
    SFX.startMusic(D.WORLDS[run.worldIdx].musicMode);
  }

  function goHome() {
    mode = 'home';
    SFX.stopMusic();
    clearEntities();
    closeAllModals();
    $('hudScreen').classList.remove('active');
    $('homeScreen').classList.add('active');
    renderHome();
  }

  function endGame() {
    mode = 'gameover';
    SFX.stopMusic();
    save.gold += run.gold;
    save.dia += run.dia;
    if (run.score > save.best) save.best = Math.floor(run.score);
    persist();

    $('overTitle').textContent = T('gameOver');
    $('overRank').textContent = `⭐ ${getRank(save.best)}`;
    $('ovScore').textContent = Math.floor(run.score);
    $('ovBest').textContent = Math.floor(save.best);
    $('ovGold').textContent = '+' + run.gold;
    $('ovDia').textContent = '+' + run.dia;
    $('ovScoreLbl').textContent = T('score');
    $('ovBestLbl').textContent = T('best');
    $('ovGoldLbl').textContent = T('gold');
    $('ovDiaLbl').textContent = T('dia');
    const revBtn = $('reviveBtn');
    const canRev = !run.revivedOnce && (save.belt.revive || 0) > 0;
    revBtn.style.display = canRev ? 'block' : 'none';
    revBtn.textContent = `💫 ${T('reviveBtn')} (x${save.belt.revive || 0})`;
    $('againBtn').textContent = '▶ ' + T('playAgain');
    $('overHomeBtn').textContent = '🏠 ' + T('home');
    $('overModal').classList.add('open');
  }

  function openSwitchModal(kind) {
    if (mode === 'playing') { mode = 'paused'; SFX.stopMusic(); }
    closeAllModals();
    $('switchTitle').textContent = kind === 'hero' ? '🦸 ' + T('switchHero') : '🌀 ' + T('switchWorld');
    if (kind === 'hero') {
      $('switchGrid').innerHTML = D.HEROES.map((hr) => `
        <button class="q-tile ${hr.id === run.heroId ? 'sel' : ''}" data-id="${hr.id}">
          <img src="${hr.img}" alt="${hr.id}" />
          <div><strong style="font-size:12px">${L(hr.name)}</strong><div style="font-size:10px;color:var(--cyan)">${L(hr.powerName)}</div></div>
        </button>`).join('');
      $('switchGrid').querySelectorAll('.q-tile').forEach((b) => {
        b.onclick = () => {
          run.heroId = b.dataset.id;
          save.heroId = b.dataset.id;
          persist();
          buildHero3D(run.heroId);
          if (heroGroup) heroGroup.rotation.y = 0;
          run.invulnTime = 1.4;
          SFX.play('heroSwitch');
          showShout(`🦸 ${L(getHero(run.heroId).name)}!`, 1300, '#facc15');
          resumeGame();
        };
      });
    } else {
      $('switchGrid').innerHTML = D.WORLDS.map((wd, idx) => `
        <button class="q-tile ${idx === run.worldIdx ? 'sel' : ''}" data-idx="${idx}">
          <span style="font-size:24px">${wd.icon}</span>
          <div><strong style="font-size:12px">${L(wd.name)}</strong><div style="font-size:10px;color:var(--sub)">${L(wd.sub)}</div></div>
        </button>`).join('');
      $('switchGrid').querySelectorAll('.q-tile').forEach((b) => {
        b.onclick = () => { triggerPortalWorld(Number(b.dataset.idx)); resumeGame(); };
      });
    }
    $('switchModal').classList.add('open');
  }

  function openSettings() {
    $('togQualityBtn').textContent = `🎮 ${T('quality')}: ${save.quality.toUpperCase()}`;
    $('togSfxBtn').textContent = `🔊 ${T('sound')}: ${save.sfx ? 'ON' : 'OFF'}`;
    $('togMusicBtn').textContent = `🎵 ${T('music')}: ${save.music ? 'ON' : 'OFF'}`;
    $('togVoiceBtn').textContent = `🗣️ ${T('voice')}: ${save.voice ? 'ON' : 'OFF'}`;
    $('settingsModal').classList.add('open');
  }

  function closeAllModals() {
    ['pauseModal', 'switchModal', 'settingsModal', 'appsModal', 'overModal'].forEach((id) => $(id).classList.remove('open'));
  }

  $('playBtn').onclick = startGame;
  $('upgradeBtn').onclick = () => {
    const lv = save.heroLevels[save.heroId] || 1;
    if (lv >= 10) return;
    const cost = lv * 100;
    if (save.gold < cost) { showShout(`Need ${cost} Gold!`, 1100, '#fb7185'); return; }
    save.gold -= cost;
    save.heroLevels[save.heroId] = lv + 1;
    persist(); SFX.play('diamond');
    showShout(`⚡ LEVEL ${lv + 1} UPGRADED!`, 1200, '#4ade80');
    renderHome();
  };

  document.querySelectorAll('.tab-btn').forEach((b) => {
    b.onclick = () => {
      document.querySelectorAll('.tab-btn').forEach((x) => x.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
      $('panel-' + b.dataset.tab).classList.add('active');
    };
  });

  const toggleLang = () => {
    save.lang = save.lang === 'en' ? 'hi' : 'en';
    persist(); renderHome();
    if (mode === 'paused') pauseGame();
  };
  $('langBtn').onclick = toggleLang;
  $('pauseLangBtn').onclick = toggleLang;

  $('settingsBtn').onclick = openSettings;
  $('pauseSetBtn').onclick = () => { $('pauseModal').classList.remove('open'); openSettings(); };
  $('closeSettingsBtn').onclick = () => { $('settingsModal').classList.remove('open'); if (mode === 'paused') $('pauseModal').classList.add('open'); };

  $('togQualityBtn').onclick = () => {
    const order = ['auto', 'high', 'med', 'low'];
    save.quality = order[(order.indexOf(save.quality) + 1) % order.length];
    activeQuality = save.quality === 'auto' ? 'high' : save.quality;
    applyQualitySettings(); persist(); openSettings();
  };
  $('togSfxBtn').onclick = () => { save.sfx = !save.sfx; SFX.setSfx(save.sfx); persist(); openSettings(); };
  $('togMusicBtn').onclick = () => { save.music = !save.music; SFX.setMusic(save.music); persist(); openSettings(); };
  $('togVoiceBtn').onclick = () => { save.voice = !save.voice; SFX.setVoice(save.voice); persist(); openSettings(); };

  $('powerBtn').onclick = activateHeroPower;
  $('astraBtn').onclick = activateAstra;
  $('beltShieldBtn').onclick = () => useBeltItem('shield');
  $('beltMagnetBtn').onclick = () => useBeltItem('magnet');

  $('pauseBtn').onclick = pauseGame;
  $('closePauseBtn').onclick = resumeGame;
  $('resumeBtn').onclick = resumeGame;
  $('restartBtn').onclick = startGame;
  $('homeBtn').onclick = goHome;
  $('overHomeBtn').onclick = goHome;
  $('againBtn').onclick = startGame;
  $('reviveBtn').onclick = () => {
    if ((save.belt.revive || 0) <= 0) return;
    save.belt.revive--; persist();
    run.revivedOnce = true;
    run.invulnTime = 3.0;
    run.shieldTime = Math.max(run.shieldTime, 5);
    entities.forEach((e) => { if ((e.kind === 'enemy' || e.kind === 'barrier' || e.kind === 'bossOrb') && e.z > -26) destroyEnemy(e, false); });
    SFX.play('overdrive');
    showShout('💫 COSMIC REVIVE!', 1500, '#38bdf8');
    resumeGame();
  };

  $('quickHeroBtn').onclick = () => openSwitchModal('hero');
  $('pauseHeroBtn').onclick = () => openSwitchModal('hero');
  $('quickWorldBtn').onclick = () => openSwitchModal('world');
  $('hudWorldBadge').onclick = () => openSwitchModal('world');
  $('pauseWorldBtn').onclick = () => openSwitchModal('world');
  $('closeSwitchBtn').onclick = resumeGame;

  const showChakravyuhSoon = () => showShout('🌀 Varnovya: Chakravyuh — Coming Soon!', 1700, '#c084fc');
  $('chakravyuhLinkBtn').onclick = showChakravyuhSoon;
  $('modalChakravyuh').onclick = () => { closeAllModals(); showChakravyuhSoon(); };
  $('moreAppsBtn').onclick = () => $('appsModal').classList.add('open');
  $('closeAppsBtn').onclick = closeAllModals;

  window.addEventListener('resize', () => {
    if (use3D && renderer && camera) {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.fov = window.innerWidth > window.innerHeight ? 55 : 66;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    }
  });

  use3D = init3D();
  if (!use3D) {
    glCanvas.style.display = 'none';
    fbCanvas.style.display = 'block';
  } else {
    camera.fov = window.innerWidth > window.innerHeight ? 55 : 66;
    camera.updateProjectionMatrix();
  }

  renderHome();
  requestAnimationFrame(animate);
})();
