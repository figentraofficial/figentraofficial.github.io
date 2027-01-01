window.CHAKRA = window.CHAKRA || {};

(function (C) {
  'use strict';

  /* ==================== 1. CUTOUT PORTRAIT LOADER (FOR LOBBY CARDS & HUD ONLY) ==================== */
  const textureCache = new Map();
  const thumbCache = new Map();

  function buildProceduralHeroCanvas(info) {
    const c = document.createElement('canvas');
    c.width = 140; c.height = 175;
    const ctx = c.getContext('2d');
    const col = info.colors || { armor: '#1f3354', accent: '#38e8ff', visor: '#00ffd5', skin: '#dca47e' };
    const aura = ctx.createRadialGradient(70, 80, 10, 70, 80, 72);
    aura.addColorStop(0, col.accent + '66');
    aura.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = aura; ctx.fillRect(0, 0, 140, 175);
    ctx.fillStyle = col.armor;
    ctx.beginPath(); ctx.roundRect(38, 76, 64, 72, 14); ctx.fill();
    ctx.strokeStyle = col.accent; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = col.skin;
    ctx.beginPath(); ctx.arc(70, 46, 22, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = col.visor; ctx.fillRect(54, 41, 32, 8);
    ctx.font = 'bold 22px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(info.emblem || '⚡', 70, 118);
    return c;
  }

  C.CutoutLoader = {
    load(charId) {
      if (textureCache.has(charId)) return Promise.resolve(textureCache.get(charId));
      const info = C.CHARACTERS[charId];
      if (!info) return Promise.resolve({ texture: null, aspect: 0.75 });
      if (info.procedural || !info.file) {
        const canvas = buildProceduralHeroCanvas(info);
        const tex = new THREE.CanvasTexture(canvas); tex.encoding = THREE.sRGBEncoding;
        const res = { texture: tex, aspect: 0.8 };
        textureCache.set(charId, res); thumbCache.set(charId, canvas.toDataURL('image/png'));
        return Promise.resolve(res);
      }
      return new Promise((resolve) => {
        let done = false;
        const finish = (res) => { if (!done) { done = true; resolve(res); } };
        setTimeout(() => {
          const fb = buildProceduralHeroCanvas(info);
          finish({ texture: new THREE.CanvasTexture(fb), aspect: 0.8 });
        }, 2000);
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
          try {
            const w = Math.min(256, img.width || 160), h = Math.min(320, img.height || 200);
            const canvas = document.createElement('canvas'); canvas.width = w; canvas.height = h;
            const ctx = canvas.getContext('2d'); ctx.drawImage(img, 0, 0, w, h);
            const tex = new THREE.CanvasTexture(canvas); tex.encoding = THREE.sRGBEncoding;
            const res = { texture: tex, aspect: w / h };
            textureCache.set(charId, res); thumbCache.set(charId, './chars/' + info.file);
            finish(res);
          } catch (e) {
            const fb = buildProceduralHeroCanvas(info);
            finish({ texture: new THREE.CanvasTexture(fb), aspect: 0.8 });
          }
        };
        img.onerror = () => {
          const fb = buildProceduralHeroCanvas(info);
          finish({ texture: new THREE.CanvasTexture(fb), aspect: 0.8 });
        };
        img.src = './chars/' + info.file;
      });
    },
    getThumb(charId) {
      if (thumbCache.has(charId)) return thumbCache.get(charId);
      const info = C.CHARACTERS[charId];
      if (info && info.file) return './chars/' + info.file;
      if (info) {
        const u = buildProceduralHeroCanvas(info).toDataURL('image/png');
        thumbCache.set(charId, u); return u;
      }
      return './icon-192.png';
    }
  };

  /* ==================== 2. SHARED PROCEDURAL TEXTURES (MULTI-COLOR REALISTIC + 60 FPS!) ==================== */
  const texCache = new Map();

  function getGroundTexture(style) {
    const key = 'g_' + style;
    if (texCache.has(key)) return texCache.get(key);
    const size = 512;
    const c = document.createElement('canvas'); c.width = c.height = size;
    const ctx = c.getContext('2d');

    const pal = {
      grass: ['#3f7a38', '#33692d', '#549449', '#6ca859'],
      dirt_grass: ['#6b8544', '#8f754e', '#4d7839', '#a68b60'],
      asphalt: ['#3d4452', '#323845', '#4b5363', '#5c6578'],
      stone: ['#8c8578', '#787165', '#a39c8e', '#b8b1a3'],
      dirt: ['#9e764d', '#85603c', '#b58d62', '#c7a175'],
      lava_rock: ['#3a2826', '#291c1a', '#523834', '#ff5722'],
      snow: ['#dcebf5', '#c5dceb', '#edf6fc', '#ffffff'],
      sand: ['#d9b37c', '#c49c64', '#e6c593', '#f0d5aa'],
      space: ['#1d2440', '#141930', '#2b365e', '#38e8ff'],
      metal: ['#485463', '#39434f', '#5a687a', '#708094'],
      alien: ['#246652', '#1b4f40', '#34856c', '#9333ea'],
      lunar: ['#7a8294', '#636a7a', '#9199ab', '#a8b0c2']
    }[style] || ['#3f7a38', '#33692d', '#549449', '#6ca859'];

    ctx.fillStyle = pal[0]; ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 55; i++) {
      const x = Math.abs(Math.sin(i * 19.13) * 43758.5) % size;
      const y = Math.abs(Math.cos(i * 31.71) * 29311.3) % size;
      const rad = 26 + (i % 5) * 22;
      const g = ctx.createRadialGradient(x, y, 2, x, y, rad);
      g.addColorStop(0, (i % 2 === 0 ? pal[2] : pal[1]) + '77');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.fill();
    }
    if (style === 'stone') {
      ctx.strokeStyle = 'rgba(0,0,0,0.14)'; ctx.lineWidth = 2;
      for (let y = 0; y < size; y += 64) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(size, y); ctx.stroke();
        for (let x = (y % 128 ? 32 : 0); x < size; x += 64) {
          ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 64); ctx.stroke();
        }
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(18, 18);
    tex.encoding = THREE.sRGBEncoding; tex.anisotropy = 4;
    texCache.set(key, tex);
    return tex;
  }

  function getBuildingFacadeTexture(wallHex, winHex) {
    const key = 'b_' + wallHex + '_' + winHex;
    if (texCache.has(key)) return texCache.get(key);
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = wallHex; ctx.fillRect(0, 0, 256, 256);
    // Subtle plaster bands
    ctx.fillStyle = 'rgba(0,0,0,0.08)';
    for (let y = 0; y < 256; y += 64) ctx.fillRect(0, y, 256, 6);
    // Crisp glass windows with dark frames
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 4; col++) {
        const wx = 14 + col * 60, wy = 14 + row * 60;
        ctx.fillStyle = '#1e293b'; ctx.fillRect(wx - 2, wy - 2, 38, 40);
        ctx.fillStyle = winHex; ctx.fillRect(wx, wy, 34, 36);
        ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(wx + 2, wy + 2, 12, 32);
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.encoding = THREE.sRGBEncoding;
    texCache.set(key, tex);
    return tex;
  }

  function getRoadTexture(isDirt) {
    const key = isDirt ? 'road_dirt' : 'road_asphalt';
    if (texCache.has(key)) return texCache.get(key);
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    if (isDirt) {
      ctx.fillStyle = '#b58d5e'; ctx.fillRect(0, 0, 256, 256);
      ctx.fillStyle = '#997349'; ctx.fillRect(0, 0, 24, 256); ctx.fillRect(232, 0, 24, 256);
    } else {
      ctx.fillStyle = '#2d333d'; ctx.fillRect(0, 0, 256, 256);
      // Sidewalks / curbs
      ctx.fillStyle = '#cbd5e1'; ctx.fillRect(0, 0, 18, 256); ctx.fillRect(238, 0, 18, 256);
      // Yellow side lines
      ctx.fillStyle = '#facc15'; ctx.fillRect(22, 0, 4, 256); ctx.fillRect(230, 0, 4, 256);
      // White center dashed lane markings
      ctx.fillStyle = '#f8fafc';
      for (let y = 12; y < 256; y += 56) ctx.fillRect(124, y, 8, 32);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(1, 14);
    tex.encoding = THREE.sRGBEncoding;
    texCache.set(key, tex);
    return tex;
  }

  /* ==================== 3. SMOOTH REALISTIC 3D HUMAN & GIANT/BEAST RIG (NO BOXY CUBES!) ==================== */
  function buildSculptedHero3D(heroInfo, morphObj) {
    const root = new THREE.Group();
    const parts = {};

    if (morphObj) {
      const mc = morphObj.colors;
      const matBody = new THREE.MeshStandardMaterial({ color: mc.main, roughness: 0.52, metalness: 0.12 });
      const matAcc = new THREE.MeshStandardMaterial({ color: mc.accent, roughness: 0.42, metalness: 0.22 });
      const matEye = new THREE.MeshBasicMaterial({ color: mc.eye });
      const sc = morphObj.scale || 2.5;

      // Sculpted Muscular Legs
      const legGeo = new THREE.CylinderGeometry(0.24, 0.20, 0.96, 10);
      parts.legL = new THREE.Mesh(legGeo, matBody); parts.legL.position.set(-0.34, 0.48, 0);
      parts.legR = new THREE.Mesh(legGeo, matBody); parts.legR.position.set(0.34, 0.48, 0);

      // Broad Sculpted Torso
      const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.46, 1.24, 12), matBody);
      torso.position.y = 1.54;
      const pecs = new THREE.Mesh(new THREE.SphereGeometry(0.56, 12, 10), matAcc);
      pecs.scale.set(1.2, 0.72, 0.75); pecs.position.set(0, 0.2, -0.18);
      torso.add(pecs);
      parts.torso = torso;

      // Muscular Arms or Giant Bat Wings
      parts.armL = new THREE.Group(); parts.armL.position.set(-0.76, 2.02, 0);
      parts.armR = new THREE.Group(); parts.armR.position.set(0.76, 2.02, 0);
      if (morphObj.form === 'bat') {
        const wL = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.08, 1.2), matAcc); wL.position.x = -1.15;
        const wR = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.08, 1.2), matAcc); wR.position.x = 1.15;
        parts.armL.add(wL); parts.armR.add(wR);
      } else {
        const shGeo = new THREE.SphereGeometry(0.30, 10, 10);
        const uArm = new THREE.CylinderGeometry(0.22, 0.19, 1.12, 10);
        const fist = new THREE.SphereGeometry(0.26, 10, 10);
        const sL = new THREE.Mesh(shGeo, matBody), aL = new THREE.Mesh(uArm, matBody), fL = new THREE.Mesh(fist, matAcc);
        aL.position.y = -0.52; fL.position.y = -1.08; parts.armL.add(sL, aL, fL);
        const sR = new THREE.Mesh(shGeo, matBody), aR = new THREE.Mesh(uArm, matBody), fR = new THREE.Mesh(fist, matAcc);
        aR.position.y = -0.52; fR.position.y = -1.08; parts.armR.add(sR, aR, fR);
      }

      // Sculpted Head (Dino snout / Gorilla brow / Hulk jaw)
      parts.head = new THREE.Group(); parts.head.position.set(0, 2.48, morphObj.form === 'dino' ? 0.34 : 0.05);
      const skull = new THREE.Mesh(new THREE.SphereGeometry(0.38, 14, 12), matBody);
      if (morphObj.form === 'dino') skull.scale.set(0.9, 0.95, 1.65);
      const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 8), matEye); eyeL.position.set(-0.14, 0.08, morphObj.form === 'dino' ? -0.54 : -0.34);
      const eyeR = eyeL.clone(); eyeR.position.x = 0.14;
      parts.head.add(skull, eyeL, eyeR);

      if (morphObj.form === 'dino' || morphObj.form === 'monkey') {
        const tail = new THREE.Mesh(new THREE.ConeGeometry(0.22, 1.9, 8), matAcc);
        tail.rotation.x = Math.PI / 2.3; tail.position.set(0, 1.05, 1.05);
        root.add(tail);
      }

      parts.weaponMount = new THREE.Group(); parts.weaponMount.position.set(0, -1.05, -0.35);
      parts.armR.add(parts.weaponMount);

      const shadow = new THREE.Mesh(new THREE.CircleGeometry(1.1, 20), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.35, depthWrite: false }));
      shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.03;

      root.add(parts.legL, parts.legR, parts.torso, parts.armL, parts.armR, parts.head, shadow);
      root.scale.setScalar(sc * 0.68);
      root.userData = { parts, isMorph: true, morphForm: morphObj.form };
      return root;
    }

    // REALISTIC SCULPTED HUMAN / HERO PROPORTIONS (Like Indian Bikes Driving 3D / Free Fire!)
    const col = (heroInfo && heroInfo.colors) || { armor: '#1f2937', accent: '#f5c451', visor: '#38e8ff', skin: '#dca47e' };
    const bType = (heroInfo && heroInfo.bodyType) || 'human';
    const matTop = new THREE.MeshStandardMaterial({ color: col.armor, roughness: 0.58, metalness: bType === 'robot' ? 0.72 : 0.15 });
    const matPants = new THREE.MeshStandardMaterial({ color: bType === 'robot' ? 0x1e293b : 0x1f2937, roughness: 0.72 });
    const matAcc = new THREE.MeshStandardMaterial({ color: col.accent, roughness: 0.35, metalness: 0.45 });
    const matSkin = new THREE.MeshStandardMaterial({ color: col.skin, roughness: 0.65 });
    const matHair = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.85 });
    const matShoe = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.6 });

    // 1. Sculpted Legs (Tapered Cylinders + Sneakers/Boots)
    parts.legL = new THREE.Group(); parts.legL.position.set(-0.16, 0.90, 0);
    parts.legR = new THREE.Group(); parts.legR.position.set(0.16, 0.90, 0);
    const legGeo = new THREE.CylinderGeometry(0.115, 0.088, 0.84, 10);
    const shoeGeo = new THREE.BoxGeometry(0.18, 0.14, 0.30);
    const lM = new THREE.Mesh(legGeo, matPants); lM.position.y = -0.42;
    const lS = new THREE.Mesh(shoeGeo, matShoe); lS.position.set(0, -0.82, -0.05);
    parts.legL.add(lM, lS);
    const rM = new THREE.Mesh(legGeo, matPants); rM.position.y = -0.42;
    const rS = new THREE.Mesh(shoeGeo, matShoe); rS.position.set(0, -0.82, -0.05);
    parts.legR.add(rM, rS);

    // 2. Athletic Tapered Torso (Broad shoulders, trim waist, belt & collar)
    parts.torso = new THREE.Group(); parts.torso.position.set(0, 1.32, 0);
    const chest = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.21, 0.78, 12), matTop);
    chest.scale.set(1.22, 1.0, 0.78);
    const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.225, 0.225, 0.09, 12), matAcc);
    belt.scale.set(1.2, 1, 0.82); belt.position.y = -0.35;
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, 0.16, 10), matSkin);
    neck.position.y = 0.44;
    parts.torso.add(chest, belt, neck);

    // 3. Rounded Shoulders & Tapered Arms + Hands
    parts.armL = new THREE.Group(); parts.armL.position.set(-0.38, 1.62, 0);
    parts.armR = new THREE.Group(); parts.armR.position.set(0.38, 1.62, 0);
    const shGeo = new THREE.SphereGeometry(0.115, 10, 10);
    const armGeo = new THREE.CylinderGeometry(0.085, 0.068, 0.64, 10);
    const handGeo = new THREE.SphereGeometry(0.075, 8, 8);

    const sL = new THREE.Mesh(shGeo, matTop);
    const aL = new THREE.Mesh(armGeo, bType === 'human' || bType === 'daku' ? matSkin : matTop); aL.position.y = -0.32;
    const hL = new THREE.Mesh(handGeo, matSkin); hL.position.y = -0.66;
    parts.armL.add(sL, aL, hL);

    const sR = new THREE.Mesh(shGeo, matTop);
    const aR = new THREE.Mesh(armGeo, bType === 'human' || bType === 'daku' ? matSkin : matTop); aR.position.y = -0.32;
    const hR = new THREE.Mesh(handGeo, matSkin); hR.position.y = -0.66;
    parts.weaponMount = new THREE.Group(); parts.weaponMount.position.set(0, -0.64, -0.18);
    parts.armR.add(sR, aR, hR, parts.weaponMount);

    // 4. Sculpted Head (Hair / Helmet / Animal Snout / Robot Visor)
    parts.head = new THREE.Group(); parts.head.position.set(0, 1.94, 0);
    const headSph = new THREE.Mesh(new THREE.SphereGeometry(0.20, 14, 12), matSkin);
    headSph.scale.set(0.95, 1.08, 1.0);
    parts.head.add(headSph);
    if (bType === 'robot') {
      const visor = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.08, 0.12), new THREE.MeshBasicMaterial({ color: col.visor }));
      visor.position.set(0, 0.02, -0.16);
      parts.head.add(visor);
    } else if (bType === 'animal' || bType === 'dino') {
      const snout = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 0.22, 8), matAcc);
      snout.rotation.x = Math.PI / 2; snout.position.set(0, -0.04, -0.22);
      parts.head.add(snout);
    } else {
      const hair = new THREE.Mesh(new THREE.SphereGeometry(0.212, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.56), bType === 'daku' ? matAcc : matHair);
      hair.position.y = 0.03;
      const shades = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.065, 0.08), new THREE.MeshBasicMaterial({ color: 0x0f172a }));
      shades.position.set(0, 0.03, -0.18);
      parts.head.add(hair, shades);
    }

    // Natural Contact Shadow under feet (No neon gamey circle!)
    const shadow = new THREE.Mesh(new THREE.CircleGeometry(0.55, 18), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.34, depthWrite: false }));
    shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.03;

    root.add(parts.legL, parts.legR, parts.torso, parts.armL, parts.armR, parts.head, shadow);
    root.userData = { parts, isMorph: false };
    return root;
  }

  /* ==================== 4. 3D WEAPONS & 36 VEHICLES (INCLUDING AEROPLANES) ==================== */
  function buildWeapon3D(weaponObj) {
    const grp = new THREE.Group();
    if (!weaponObj) return grp;
    const col = weaponObj.color || 0x38e8ff;
    const matMetal = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.78, roughness: 0.25 });
    const matGlow = new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.45, metalness: 0.55, roughness: 0.25 });

    if (weaponObj.isBow) {
      const arc = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.032, 8, 16, Math.PI), matGlow);
      arc.rotation.y = Math.PI / 2; arc.rotation.z = -Math.PI / 2;
      const arrow = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.92, 6), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
      arrow.rotation.x = Math.PI / 2; arrow.position.z = -0.24;
      grp.add(arc, arrow);
    } else if (weaponObj.category === 'gun') {
      const len = weaponObj.subClass === 'sniper' ? 1.22 : weaponObj.subClass === 'pistol' ? 0.42 : 0.85;
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.14, len * 0.6), matMetal);
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.032, len, 8), matMetal);
      barrel.rotation.x = Math.PI / 2; barrel.position.set(0, 0.04, -len * 0.35);
      const trim = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.035, len * 0.42), matGlow);
      trim.position.set(0, 0.04, -len * 0.1);
      grp.add(body, barrel, trim);
    } else {
      const hilt = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.032, 0.30, 8), matMetal);
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.88, 0.035), matGlow);
      blade.position.y = 0.54; grp.add(hilt, blade); grp.rotation.x = -Math.PI / 2.6;
    }
    return grp;
  }

  function buildVehicle3D(veh) {
    const grp = new THREE.Group();
    const matMain = new THREE.MeshStandardMaterial({ color: veh.color, roughness: 0.32, metalness: 0.55 });
    const matAcc = new THREE.MeshStandardMaterial({ color: veh.accent, roughness: 0.28, metalness: 0.45 });
    const matGlass = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.1, metalness: 0.9, transparent: true, opacity: 0.78 });
    const matWheel = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.88 });

    if (veh.cat === 'aeroplane') {
      // Sleek 3D Aeroplane / Fighter Jet!
      const fuse = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.58, 7.6, 12), matMain); fuse.rotation.x = Math.PI / 2; fuse.position.y = 1.6;
      const nose = new THREE.Mesh(new THREE.ConeGeometry(0.72, 1.8, 12), matAcc); nose.rotation.x = -Math.PI / 2; nose.position.set(0, 1.6, -4.7);
      const wing = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.16, 2.0), matMain); wing.position.set(0, 1.45, -0.4);
      const tail = new THREE.Mesh(new THREE.BoxGeometry(0.2, 2.2, 1.5), matAcc); tail.position.set(0, 2.6, 3.2);
      const cockpit = new THREE.Mesh(new THREE.SphereGeometry(0.68, 12, 10), matGlass); cockpit.scale.set(0.95, 0.75, 2.0); cockpit.position.set(0, 2.1, -1.6);
      grp.add(fuse, nose, wing, tail, cockpit);
    } else if (veh.cat === 'tank') {
      const hull = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.95, 4.1), matMain); hull.position.y = 0.72;
      const treadL = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.68, 4.3), matWheel); treadL.position.set(-1.35, 0.42, 0);
      const treadR = treadL.clone(); treadR.position.x = 1.35;
      const turret = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.65, 2.0), matMain); turret.position.set(0, 1.48, 0.1);
      const cannon = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 3.0, 10), matAcc);
      cannon.rotation.x = Math.PI / 2; cannon.position.set(0, 1.52, -1.9);
      grp.add(hull, treadL, treadR, turret, cannon);
    } else if (veh.cat === 'helicopter') {
      const body = new THREE.Mesh(new THREE.BoxGeometry(1.85, 1.35, 3.8), matMain); body.position.y = 1.35;
      const cockpit = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.88, 1.35), matGlass); cockpit.position.set(0, 1.45, -1.85);
      const tail = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.42, 3.2), matMain); tail.position.set(0, 1.55, 3.0);
      const rotor = new THREE.Group(); rotor.position.y = 2.48;
      rotor.add(new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.06, 0.24), matAcc), new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.06, 6.8), matAcc));
      grp.add(body, cockpit, tail, rotor);
      grp.userData.rotor = rotor;
    } else if (veh.cat === 'flying_car' || veh.cat === 'car') {
      const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.72, 4.3), matMain); chassis.position.y = 0.72;
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.82, 0.74, 2.1), matGlass); cabin.position.set(0, 1.38, 0.1);
      const roof = new THREE.Mesh(new THREE.BoxGeometry(1.84, 0.12, 2.05), matMain); roof.position.set(0, 1.76, 0.1);
      const hlL = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.18, 0.1), new THREE.MeshBasicMaterial({ color: 0xfff8cc })); hlL.position.set(-0.68, 0.78, -2.16);
      const hlR = hlL.clone(); hlR.position.x = 0.68;
      grp.add(chassis, cabin, roof, hlL, hlR);
      if (veh.flying) {
        [[-1.25, -1.2], [1.25, -1.2], [-1.25, 1.2], [1.25, 1.2]].forEach(([wx, wz]) => {
          const thr = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.08, 8, 16), matAcc);
          thr.rotation.x = Math.PI / 2; thr.position.set(wx, 0.48, wz); grp.add(thr);
        });
      } else {
        const wGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.3, 12);
        [[-1.08, -1.3], [1.08, -1.3], [-1.08, 1.3], [1.08, 1.3]].forEach(([wx, wz]) => {
          const wh = new THREE.Mesh(wGeo, matWheel); wh.rotation.z = Math.PI / 2; wh.position.set(wx, 0.42, wz); grp.add(wh);
        });
      }
    } else {
      const frame = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.50, 2.05), matMain); frame.position.y = 0.72;
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.92, 8), matAcc); bar.rotation.z = Math.PI / 2; bar.position.set(0, 1.15, -0.78);
      const wGeo = new THREE.TorusGeometry(0.36, 0.09, 8, 14);
      const wF = new THREE.Mesh(wGeo, veh.flying ? matAcc : matWheel); wF.rotation.y = Math.PI / 2; wF.position.set(0, 0.42, -0.92);
      const wB = wF.clone(); wB.position.z = 0.92;
      grp.add(frame, bar, wF, wB);
    }
    return grp;
  }

  /* ==================== 5. SCULPTED 3D VILLAINS ==================== */
  function createHealthBarSprite() {
    const grp = new THREE.Group();
    const bg = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.16), new THREE.MeshBasicMaterial({ color: 0x090c14, side: THREE.DoubleSide }));
    const fill = new THREE.Mesh(new THREE.PlaneGeometry(1.32, 0.10), new THREE.MeshBasicMaterial({ color: 0xff3b5c, side: THREE.DoubleSide }));
    fill.position.z = 0.01; grp.add(bg, fill);
    return { group: grp, fill };
  }

  function buildVillain3D(vType, colHex, accHex, isBoss) {
    const root = new THREE.Group();
    const s = isBoss ? 1.68 : 1.02;
    const matMain = new THREE.MeshStandardMaterial({ color: colHex, roughness: 0.48, metalness: vType === 'robot' || vType === 'drone' ? 0.65 : 0.2 });
    const matAcc = new THREE.MeshStandardMaterial({ color: accHex, emissive: accHex, emissiveIntensity: 0.55, roughness: 0.28 });
    const matDark = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.72 });

    if (vType === 'drone' || vType === 'ufo_scout' || vType === 'blood_bat' || vType === 'bhoot_wraith') {
      const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.66 * s, 1), matMain); core.position.y = 2.4 * s;
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.24 * s, 10, 10), matAcc); eye.position.set(0, 2.4 * s, 0.54 * s);
      const rotor = new THREE.Mesh(new THREE.TorusGeometry(1.05 * s, 0.07 * s, 8, 20), matAcc);
      rotor.rotation.x = Math.PI / 2; rotor.position.y = 2.4 * s;
      root.add(core, eye, rotor); root.userData.rotor = rotor; root.userData.headY = 2.4 * s; root.userData.hpHeight = 3.4 * s;
    } else {
      const legL = new THREE.Mesh(new THREE.CylinderGeometry(0.14 * s, 0.11 * s, 0.96 * s, 8), matDark); legL.position.set(-0.22 * s, 0.48 * s, 0);
      const legR = legL.clone(); legR.position.x = 0.22 * s;
      const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.38 * s, 0.28 * s, 1.0 * s, 10), matMain); torso.position.y = 1.44 * s;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.26 * s, 12, 10), matDark); head.position.y = 2.18 * s;
      const eyes = new THREE.Mesh(new THREE.BoxGeometry(0.34 * s, 0.09 * s, 0.08 * s), matAcc); eyes.position.set(0, 2.20 * s, 0.22 * s);
      const armL = new THREE.Mesh(new THREE.CylinderGeometry(0.11 * s, 0.09 * s, 0.86 * s, 8), matMain); armL.position.set(-0.50 * s, 1.46 * s, 0.16 * s); armL.rotation.x = 0.45;
      const armR = armL.clone(); armR.position.x = 0.50 * s;
      root.add(legL, legR, torso, head, eyes, armL, armR);
      root.userData.legL = legL; root.userData.legR = legR; root.userData.headY = 2.18 * s; root.userData.hpHeight = 3.0 * s;
    }

    const hpBar = createHealthBarSprite(); hpBar.group.position.y = root.userData.hpHeight || 3.0;
    root.add(hpBar.group);
    return { group: root, hpBar };
  }

  /* ==================== 6. WORLD3D ENGINE (MULTI-COLOR REALISTIC WORLDS + DAY/SUNSET/NIGHT + SMOOTH SLIDE) ==================== */
  C.World3D = {
    renderer: null, scene: null, camera: null, worldGroup: null,
    hemiLight: null, sunLight: null, skyMesh: null,
    playerRig: null, playerVehicleMesh: null, playerWeaponMesh: null, playerLight: null,
    location: null, lightingMode: 'day', arenaRadius: 72,
    colliders: [], coverPoints: [], parkedVehicles: [], swayProps: [], movingProps: [],
    billboards: [], projectiles: [], explosions: [], lootOrbs: [], chests: [], airdrops: [],
    particles: null, particleType: 'dust', riverMesh: null, mercEntity: null, stormRingMesh: null,
    cameraMode: 'tps', scopeActive: false, scopeZoom: 1.0, baseFov: 66, zoomOffset: 0,
    shakeTime: 0, shakeAmp: 0, swingAnim: 0, recoilAnim: 0,

    init(canvas) {
      this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
      this.applyGraphicsPreset(C.Storage.data.graphics || 'medium');
      this.renderer.setSize(window.innerWidth, window.innerHeight);
      this.renderer.outputEncoding = THREE.sRGBEncoding;
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 1.18;

      this.scene = new THREE.Scene();
      this.camera = new THREE.PerspectiveCamera(66, window.innerWidth / window.innerHeight, 0.15, 300);
      this.scene.add(this.camera);

      this.playerLight = new THREE.PointLight(0xfff4d6, 0.6, 22, 1.5);
      this.scene.add(this.playerLight);

      this.lightingMode = C.Storage.data.lightingMode || 'day';
      window.addEventListener('resize', () => this.onResize());
      window.addEventListener('orientationchange', () => setTimeout(() => this.onResize(), 180));
    },

    applyGraphicsPreset(level) {
      const p = C.GRAPHICS_PRESETS[level] || C.GRAPHICS_PRESETS.medium;
      if (this.renderer) this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, p.pixelRatio));
      if (this.camera) { this.camera.far = p.viewDist; this.camera.updateProjectionMatrix(); }
      return p;
    },

    setLightingMode(mode) {
      this.lightingMode = mode || 'day';
      if (!this.scene || !this.location) return;
      const loc = this.location;
      const isSpace = loc.ground === 'space' || loc.ground === 'lunar';
      let top = loc.skyTop, bot = loc.skyBot, fog = loc.fog, sunCol = loc.sun, hemiInt = 1.15, sunInt = 1.25;
      if (mode === 'sunset') {
        top = 0x2c3e75; bot = 0xf08c54; fog = 0xd99b73; sunCol = 0xffae52; hemiInt = 0.95; sunInt = 1.15;
      } else if (mode === 'night') {
        top = 0x050a18; bot = 0x162442; fog = 0x0d1629; sunCol = 0x93c5fd; hemiInt = 0.55; sunInt = 0.72;
      } else if (!isSpace) {
        hemiInt = 1.2; sunInt = 1.3;
      }
      this.scene.background = new THREE.Color(bot);
      if (this.scene.fog) this.scene.fog.color.setHex(fog);
      if (this.hemiLight) this.hemiLight.intensity = hemiInt;
      if (this.sunLight) { this.sunLight.color.setHex(sunCol); this.sunLight.intensity = sunInt; }
      if (this.skyMesh) {
        const skyC = document.createElement('canvas'); skyC.width = 16; skyC.height = 128;
        const sctx = skyC.getContext('2d');
        const sg = sctx.createLinearGradient(0, 0, 0, 128);
        sg.addColorStop(0, '#' + top.toString(16).padStart(6, '0'));
        sg.addColorStop(0.55, '#' + bot.toString(16).padStart(6, '0'));
        sg.addColorStop(1, '#' + fog.toString(16).padStart(6, '0'));
        sctx.fillStyle = sg; sctx.fillRect(0, 0, 16, 128);
        const stex = new THREE.CanvasTexture(skyC); stex.encoding = THREE.sRGBEncoding;
        this.skyMesh.material.map = stex; this.skyMesh.material.needsUpdate = true;
      }
    },

    onResize() {
      if (!this.renderer || !this.camera) return;
      const w = window.innerWidth, h = window.innerHeight;
      this.camera.aspect = w / h;
      this.baseFov = w > h ? 64 : 74;
      this.applyZoom();
      this.renderer.setSize(w, h);
    },

    applyZoom() {
      if (!this.camera) return;
      let targetFov = this.baseFov + this.zoomOffset;
      if (this.scopeActive) targetFov = Math.max(14, this.baseFov / Math.max(1.5, this.scopeZoom || 2.5));
      this.camera.fov = Math.max(14, Math.min(92, targetFov));
      this.camera.updateProjectionMatrix();
    },

    adjustZoom(delta) { this.zoomOffset = Math.max(-22, Math.min(18, this.zoomOffset + delta)); this.applyZoom(); },
    setScope(active, zoomLevel) { this.scopeActive = !!active; if (zoomLevel) this.scopeZoom = zoomLevel; this.applyZoom(); },
    triggerShake(amp, dur) { this.shakeAmp = Math.max(this.shakeAmp, amp || 0.22); this.shakeTime = Math.max(this.shakeTime, dur || 0.2); },
    triggerSwing() { this.swingAnim = 1.0; },
    triggerRecoil() { this.recoilAnim = 1.0; },

    setPlayerHero(heroId, morphObj, weaponObj) {
      if (this.playerRig && this.worldGroup) this.worldGroup.remove(this.playerRig);
      const info = C.CHARACTERS[heroId] || C.CHARACTERS.acp;
      this.playerRig = buildSculptedHero3D(info, morphObj || null);
      if (this.worldGroup) this.worldGroup.add(this.playerRig);
      if (weaponObj) this.setPlayerWeapon(weaponObj);
    },

    setPlayerWeapon(weaponObj) {
      if (!this.playerRig || !this.playerRig.userData.parts) return;
      const mount = this.playerRig.userData.parts.weaponMount;
      while (mount.children.length) mount.remove(mount.children[0]);
      if (weaponObj) { this.playerWeaponMesh = buildWeapon3D(weaponObj); mount.add(this.playerWeaponMesh); }
    },

    setPlayerVehicle(vehObj) {
      if (this.playerVehicleMesh && this.worldGroup) { this.worldGroup.remove(this.playerVehicleMesh); this.playerVehicleMesh = null; }
      if (vehObj && this.worldGroup) { this.playerVehicleMesh = buildVehicle3D(vehObj); this.worldGroup.add(this.playerVehicleMesh); }
    },

    parkVehicleAsCover(x, z, yaw, vehObj) {
      if (!vehObj || !vehObj.canCover || !this.worldGroup) return;
      const mesh = buildVehicle3D(vehObj);
      mesh.position.set(x, 0, z); mesh.rotation.y = yaw;
      this.worldGroup.add(mesh);
      const col = { x, z, r: vehObj.cat === 'tank' ? 2.4 : 2.0, isCover: true };
      this.colliders.push(col); this.coverPoints.push(col);
      this.parkedVehicles.push({ mesh, vehObj, x, z, yaw });
      if (this.parkedVehicles.length > 4) this.worldGroup.remove(this.parkedVehicles.shift().mesh);
    },

    setStormRing(radius) {
      if (!this.worldGroup) return;
      if (!this.stormRingMesh) {
        this.stormRingMesh = new THREE.Mesh(
          new THREE.CylinderGeometry(1, 1, 32, 40, 1, true),
          new THREE.MeshBasicMaterial({ color: 0xff1e4d, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false })
        );
        this.stormRingMesh.position.y = 16; this.worldGroup.add(this.stormRingMesh);
      }
      this.stormRingMesh.visible = radius > 0 && radius < this.arenaRadius + 5;
      this.stormRingMesh.scale.set(Math.max(4, radius), 1, Math.max(4, radius));
    },

    disposeWorld() {
      if (this.worldGroup) {
        this.worldGroup.traverse((obj) => {
          if (obj.geometry) obj.geometry.dispose();
          if (obj.material) {
            if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
            else obj.material.dispose();
          }
        });
        this.scene.remove(this.worldGroup);
      }
      this.worldGroup = new THREE.Group();
      this.scene.add(this.worldGroup);
      this.playerRig = null; this.playerVehicleMesh = null; this.stormRingMesh = null; this.skyMesh = null;
      this.colliders = []; this.coverPoints = []; this.parkedVehicles = []; this.swayProps = [];
      this.movingProps = []; this.billboards = []; this.projectiles = []; this.explosions = [];
      this.lootOrbs = []; this.chests = []; this.airdrops = []; this.particles = null;
      this.riverMesh = null; this.mercEntity = null;
    },

    buildOpenWorld(locId, seedStr) {
      this.disposeWorld();
      const loc = C.LOCATIONS.find((l) => l.id === locId) || C.LOCATIONS[0];
      const gfx = this.applyGraphicsPreset(C.Storage.data.graphics || 'medium');
      this.location = loc; this.particleType = loc.particle;
      const rng = C.createRNG(seedStr + '-' + loc.id);
      const R = this.arenaRadius;

      this.scene.fog = new THREE.FogExp2(loc.fog, loc.fogDens * gfx.fogMult);
      this.hemiLight = new THREE.HemisphereLight(loc.amb, 0x475569, 1.2);
      this.sunLight = new THREE.DirectionalLight(loc.sun, 1.3);
      this.sunLight.position.set(48, 78, 36);
      this.worldGroup.add(this.hemiLight, this.sunLight);

      // 1. Bright Realistic Sky Dome + Clouds + Sun
      this.skyMesh = new THREE.Mesh(
        new THREE.SphereGeometry(240, 20, 14),
        new THREE.MeshBasicMaterial({ side: THREE.BackSide, fog: false })
      );
      this.worldGroup.add(this.skyMesh);
      this.setLightingMode(this.lightingMode);

      const sunOrb = new THREE.Mesh(new THREE.SphereGeometry(9, 16, 16), new THREE.MeshBasicMaterial({ color: 0xfff8cc, fog: false }));
      sunOrb.position.set(86, 94, -104); this.worldGroup.add(sunOrb);

      // Fluffy White Daylight Clouds (Instant realistic depth!)
      if (loc.ground !== 'space' && loc.ground !== 'lunar') {
        const cloudMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.72, fog: false });
        for (let i = 0; i < 10; i++) {
          const cg = new THREE.Group();
          const ang = (i / 10) * Math.PI * 2;
          cg.position.set(Math.cos(ang) * 90, 42 + (i % 3) * 8, Math.sin(ang) * 90);
          cg.add(new THREE.Mesh(new THREE.SphereGeometry(7, 8, 6), cloudMat));
          const c2 = new THREE.Mesh(new THREE.SphereGeometry(5.5, 8, 6), cloudMat); c2.position.set(6, -1, 0); cg.add(c2);
          cg.scale.set(1.5, 0.55, 1.0);
          this.worldGroup.add(cg);
        }
      }

      // 2. Smooth Multi-Tone Ground
      const ground = new THREE.Mesh(
        new THREE.PlaneGeometry(R * 3.4, R * 3.4),
        new THREE.MeshStandardMaterial({ map: getGroundTexture(loc.ground), roughness: 0.85, metalness: 0.05 })
      );
      ground.rotation.x = -Math.PI / 2;
      this.worldGroup.add(ground);

      // 3. CLEAR CROSSROADS / PATHS (Always Know Where To Go!)
      const hasRiver = loc.features.includes('river') || loc.features.includes('lava_river');
      const isDirtRoad = loc.era === 'yug' || loc.era === 'adim';
      const roadTex = getRoadTexture(isDirtRoad);
      const roadMat = new THREE.MeshStandardMaterial({ map: roadTex, roughness: 0.75 });
      const roadEW = new THREE.Mesh(new THREE.PlaneGeometry(9.5, R * 2.0), roadMat);
      roadEW.rotation.x = -Math.PI / 2; roadEW.rotation.z = Math.PI / 2; roadEW.position.set(0, 0.025, 0);
      this.worldGroup.add(roadEW);
      if (!hasRiver && !loc.features.includes('runway')) {
        const roadNS = new THREE.Mesh(new THREE.PlaneGeometry(9.5, R * 2.0), roadMat);
        roadNS.rotation.x = -Math.PI / 2; roadNS.position.set(0, 0.022, 0);
        this.worldGroup.add(roadNS);
      }

      // 4. Distant Green Hills / City Skyline
      const hillCol = loc.era === 'yug' ? 0x3b6e38 : loc.era === 'adim' ? 0x8f7556 : 0x475569;
      const hillMat = new THREE.MeshStandardMaterial({ color: hillCol, roughness: 0.9 });
      for (let i = 0; i < 28; i++) {
        const ang = (i / 28) * Math.PI * 2, dist = R + 30 + rng() * 14, h = 16 + rng() * 24, w = 14 + rng() * 12;
        const m = loc.features.includes('buildings')
          ? new THREE.Mesh(new THREE.BoxGeometry(w * 0.7, h * 1.3, w * 0.7), hillMat)
          : new THREE.Mesh(new THREE.ConeGeometry(w, h, 6), hillMat);
        m.position.set(Math.cos(ang) * dist, h * 0.45, Math.sin(ang) * dist);
        this.worldGroup.add(m);
      }

      // 5. River / Lava + Bridges + Boats
      const isLava = loc.features.includes('lava_river');
      if (hasRiver) {
        this.riverMesh = new THREE.Mesh(
          new THREE.PlaneGeometry(11.5, R * 2.4),
          new THREE.MeshStandardMaterial({ color: isLava ? 0xff4514 : 0x0ea5e9, emissive: isLava ? 0xd42c00 : 0x0369a1, emissiveIntensity: isLava ? 0.8 : 0.2, roughness: 0.14, transparent: true, opacity: 0.88 })
        );
        this.riverMesh.rotation.x = -Math.PI / 2; this.riverMesh.position.set(0, 0.03, 0);
        this.worldGroup.add(this.riverMesh);
      }
      if (loc.features.includes('bridge') || hasRiver) [-24, 0, 24].forEach((bz) => this.addBridge(0, bz, loc.era === 'cdb' || loc.era === 'ballcity'));
      if (loc.features.includes('boat') && hasRiver) [-14, 14, -34].forEach((bz, bi) => this.addBoat(bi % 2 ? -2.2 : 2.2, bz));

      // 6. Signature Real Props
      if (loc.features.includes('railway_tracks')) this.addRailwayLine(loc.features.includes('railway_phatak'), loc.features.includes('train_coach'), loc.features.includes('platform_shed'));
      if (loc.features.includes('runway')) this.addAirportRunway(loc.features.includes('aeroplane'), loc.features.includes('control_tower'), loc.features.includes('hangar'));
      if (loc.features.includes('labyrinth_rings')) this.addChakravyuhRings(loc.labyrinthRings || 1, loc);

      // 7. Multi-Color Varied Buildings, Houses, Trees & Cover (Keeping Crossroads Clear!)
      const scaleN = (n) => Math.max(2, Math.round(n * gfx.propDensity));
      const isClear = (x, z, minR) => {
        if (Math.hypot(x, z) < 13) return false;
        if (Math.abs(z) < 7.5 || Math.abs(x) < 7.5) return false; // Keep crossroads wide & open!
        if (loc.features.includes('railway_tracks') && Math.abs(z + 20) < 8) return false;
        for (const c of this.colliders) if (Math.hypot(x - c.x, z - c.z) < c.r + minR) return false;
        return true;
      };
      const placeRandom = (count, minR, fn) => {
        for (let i = 0; i < count; i++) {
          for (let tries = 0; tries < 10; tries++) {
            const ang = rng() * Math.PI * 2, d = 14 + rng() * (R - 18);
            const x = Math.cos(ang) * d, z = Math.sin(ang) * d;
            if (isClear(x, z, minR)) { fn(x, z, rng); break; }
          }
        }
      };

      if (loc.features.includes('enterable_houses')) placeRandom(scaleN(6), 7.5, (x, z) => this.addEnterableHouse(x, z, loc, rng));
      if (loc.features.includes('village_huts')) placeRandom(scaleN(9), 5.4, (x, z) => this.addVillageHut(x, z, rng));
      if (loc.features.includes('palace_domes')) placeRandom(scaleN(7), 6.5, (x, z) => this.addPalaceDome(x, z, loc, rng));
      if (loc.features.includes('buildings')) placeRandom(scaleN(10), 7.2, (x, z) => this.addMultiColorBuilding(x, z, loc, rng));
      if (loc.features.includes('ruins')) placeRandom(scaleN(8), 4.8, (x, z) => this.addRuinArch(x, z, rng));
      if (loc.features.includes('space_towers')) placeRandom(scaleN(9), 4.6, (x, z) => this.addSpaceTower(x, z, rng));
      if (loc.features.includes('trees')) placeRandom(scaleN(22), 3.0, (x, z) => this.addTree(x, z, false, rng));
      if (loc.features.includes('pines')) placeRandom(scaleN(22), 2.8, (x, z) => this.addTree(x, z, true, rng));
      if (loc.features.includes('rocks')) placeRandom(scaleN(14), 2.8, (x, z) => this.addBoulder(x, z, loc, rng));
      if (loc.features.includes('dino_bones')) placeRandom(scaleN(5), 4.2, (x, z) => this.addDinoBones(x, z, rng));
      if (loc.features.includes('crates') || loc.features.includes('labyrinth_cover')) placeRandom(scaleN(12), 2.8, (x, z) => this.addTacticalCover(x, z, rng));
      if (loc.features.includes('lamps')) placeRandom(scaleN(10), 2.2, (x, z) => this.addLamp(x, z));
      if (loc.features.includes('well')) placeRandom(2, 4.0, (x, z) => this.addWell(x, z));
      if (loc.features.includes('birds')) for (let i = 0; i < 8; i++) this.addFlyingBird(rng);
      if (loc.features.includes('animals')) placeRandom(6, 2.2, (x, z) => this.addVillageAnimal(x, z, rng));
      if (loc.features.includes('bushes')) {
        for (let i = 0; i < scaleN(26); i++) {
          const ang = rng() * Math.PI * 2, d = 10 + rng() * (R - 12);
          const x = Math.cos(ang) * d, z = Math.sin(ang) * d;
          if (Math.abs(x) < 7 || Math.abs(z) < 7) continue;
          this.addBush(x, z, rng);
        }
      }

      placeRandom(4, 2.4, (x, z) => this.spawnChest(x, z));
      this.buildParticles(loc, gfx.particles);
    },

    /* ==================== MULTI-COLOR REALISTIC PROPS ==================== */
    addMultiColorBuilding(x, z, loc, rng) {
      const grp = new THREE.Group(); grp.position.set(x, 0, z);
      const w = 5.6 + rng() * 3.2, h = 10 + rng() * 14;
      const wallColors = ['#e2e8f0', '#f5e6d3', '#dbeafe', '#fde68a', '#fed7aa', '#cbd5e1', '#f1f5f9'];
      const winColors = ['#38bdf8', '#0ea5e9', '#60a5fa', '#fef08a'];
      const wc = wallColors[Math.floor(rng() * wallColors.length)];
      const winc = winColors[Math.floor(rng() * winColors.length)];
      const mat = new THREE.MeshStandardMaterial({ map: getBuildingFacadeTexture(wc, winc), roughness: 0.65 });
      const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), mat); b.position.y = h / 2;
      const roof = new THREE.Mesh(new THREE.BoxGeometry(w + 0.35, 0.45, w + 0.35), new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.8 }));
      roof.position.y = h + 0.2;
      grp.add(b, roof);
      this.worldGroup.add(grp);
      this.colliders.push({ x, z, r: w * 0.62, isCover: true });
    },

    addEnterableHouse(x, z, loc, rng) {
      const grp = new THREE.Group(); grp.position.set(x, 0, z);
      const rot = Math.floor(rng() * 4) * (Math.PI / 2); grp.rotation.y = rot;
      const W = 7.2, H = 4.0, D = 6.2;
      const houseColors = [0xf5e6d3, 0xfef3c7, 0xe0f2fe, 0xfecdd3, 0xdcfce7, 0xe2e8f0];
      const roofColors = [0xb91c1c, 0x9a3412, 0x334155, 0x0f766e];
      const matW = new THREE.MeshStandardMaterial({ color: houseColors[Math.floor(rng() * houseColors.length)], roughness: 0.78 });
      const matRoof = new THREE.MeshStandardMaterial({ color: roofColors[Math.floor(rng() * roofColors.length)], roughness: 0.75 });

      const flr = new THREE.Mesh(new THREE.PlaneGeometry(W, D), new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.85 }));
      flr.rotation.x = -Math.PI / 2; flr.position.y = 0.04;
      const back = new THREE.Mesh(new THREE.BoxGeometry(W, H, 0.45), matW); back.position.set(0, H / 2, -D / 2);
      const left = new THREE.Mesh(new THREE.BoxGeometry(0.45, H, D), matW); left.position.set(-W / 2, H / 2, 0);
      const right = new THREE.Mesh(new THREE.BoxGeometry(0.45, H, D), matW); right.position.set(W / 2, H / 2, 0);
      const fL = new THREE.Mesh(new THREE.BoxGeometry(2.3, H, 0.45), matW); fL.position.set(-W / 2 + 1.15, H / 2, D / 2);
      const fR = new THREE.Mesh(new THREE.BoxGeometry(2.3, H, 0.45), matW); fR.position.set(W / 2 - 1.15, H / 2, D / 2);
      const fTop = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.1, 0.45), matW); fTop.position.set(0, H - 0.55, D / 2);
      const roof = new THREE.Mesh(new THREE.BoxGeometry(W + 0.7, 0.38, D + 0.7), matRoof); roof.position.y = H + 0.16;
      grp.add(flr, back, left, right, fL, fR, fTop, roof);
      this.worldGroup.add(grp);

      const cosR = Math.cos(rot), sinR = Math.sin(rot);
      const addC = (lx, lz, r) => {
        const c = { x: x + lx * cosR + lz * sinR, z: z - lx * sinR + lz * cosR, r, isCover: true };
        this.colliders.push(c); this.coverPoints.push(c);
      };
      addC(-W / 2, -D / 2, 1.15); addC(0, -D / 2, 1.25); addC(W / 2, -D / 2, 1.15);
      addC(-W / 2, 0, 1.15); addC(W / 2, 0, 1.15);
      addC(-W / 2 + 0.9, D / 2, 1.0); addC(W / 2 - 0.9, D / 2, 1.0);
    },

    addVillageHut(x, z, rng) {
      const grp = new THREE.Group(); grp.position.set(x, 0, z); grp.rotation.y = rng() * Math.PI * 2;
      const mudCols = [0xe8cfa8, 0xf2dfc4, 0xd9b382, 0xebd1b0];
      const roofCols = [0xa16207, 0x9a3412, 0x854d0e];
      const mud = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.5, 2.7, 10), new THREE.MeshStandardMaterial({ color: mudCols[Math.floor(rng() * mudCols.length)], roughness: 0.9 }));
      mud.position.y = 1.35;
      const thatch = new THREE.Mesh(new THREE.ConeGeometry(3.2, 2.2, 10), new THREE.MeshStandardMaterial({ color: roofCols[Math.floor(rng() * roofCols.length)], roughness: 0.92 }));
      thatch.position.y = 3.65;
      const door = new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.8, 0.2), new THREE.MeshStandardMaterial({ color: 0x5c3416 }));
      door.position.set(0, 0.9, 2.35);
      grp.add(mud, thatch, door); this.worldGroup.add(grp);
      this.colliders.push({ x, z, r: 2.7, isCover: true });
    },

    addChakravyuhRings(ringCount, loc) {
      const matWall = new THREE.MeshStandardMaterial({ color: loc.era === 'adim' ? 0xd4a373 : 0x64748b, roughness: 0.72 });
      const matTrim = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.4 });
      for (let rIdx = 0; rIdx < ringCount; rIdx++) {
        const rad = 24 + rIdx * 19, segs = 12 + rIdx * 4;
        for (let i = 0; i < segs; i++) {
          if (i % 3 === 0) continue;
          const ang = (i / segs) * Math.PI * 2;
          const x = Math.cos(ang) * rad, z = Math.sin(ang) * rad;
          if (Math.abs(x) < 7 || Math.abs(z) < 7) continue;
          const wallLen = (2 * Math.PI * rad) / segs * 0.72;
          const wall = new THREE.Mesh(new THREE.BoxGeometry(wallLen, 3.6, 1.4), matWall);
          wall.position.set(x, 1.8, z); wall.rotation.y = -ang + Math.PI / 2;
          const cap = new THREE.Mesh(new THREE.BoxGeometry(wallLen + 0.1, 0.25, 1.5), matTrim); cap.position.y = 1.85;
          wall.add(cap); this.worldGroup.add(wall);
          const dirX = Math.cos(wall.rotation.y), dirZ = -Math.sin(wall.rotation.y);
          [-wallLen * 0.28, 0, wallLen * 0.28].forEach((off) => {
            const c = { x: x + dirX * off, z: z + dirZ * off, r: 1.4, isCover: true };
            this.colliders.push(c); this.coverPoints.push(c);
          });
        }
      }
    },

    addRailwayLine(hasPhatak, hasTrain, hasShed) {
      const rz = -20;
      const railMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.85, roughness: 0.25 });
      const woodMat = new THREE.MeshStandardMaterial({ color: 0x5c381c, roughness: 0.9 });
      [-1.0, 1.0].forEach((off) => {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(this.arenaRadius * 2.1, 0.14, 0.14), railMat);
        rail.position.set(0, 0.08, rz + off); this.worldGroup.add(rail);
      });
      for (let rx = -this.arenaRadius; rx <= this.arenaRadius; rx += 2.2) {
        const tie = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.08, 2.8), woodMat);
        tie.position.set(rx, 0.04, rz); this.worldGroup.add(tie);
      }
      if (hasPhatak) {
        [-4.2, 4.2].forEach((pz, idx) => {
          const post = new THREE.Mesh(new THREE.BoxGeometry(0.45, 2.2, 0.45), new THREE.MeshStandardMaterial({ color: 0xfacc15 })); post.position.set(-7, 1.1, rz + pz);
          const arm = new THREE.Mesh(new THREE.BoxGeometry(11.5, 0.18, 0.18), new THREE.MeshStandardMaterial({ color: idx === 0 ? 0xfacc15 : 0x111827 })); arm.position.set(-1.5, 1.65, rz + pz);
          const light = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 10), new THREE.MeshBasicMaterial({ color: 0xff1e4d })); light.position.set(-7, 2.45, rz + pz);
          this.worldGroup.add(post, arm, light); this.movingProps.push({ type: 'blink', mesh: light, phase: idx * 3.14 });
        });
      }
      if (hasTrain) {
        const coachMat = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.35, metalness: 0.4 });
        const stripeMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
        const winMat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe });
        [20, 34].forEach((cx) => {
          const grp = new THREE.Group(); grp.position.set(cx, 0, rz);
          const body = new THREE.Mesh(new THREE.BoxGeometry(12.2, 3.2, 3.0), coachMat); body.position.y = 2.05;
          const stripe = new THREE.Mesh(new THREE.BoxGeometry(12.25, 0.28, 3.05), stripeMat); stripe.position.y = 1.6;
          grp.add(body, stripe);
          for (let wx = -4.5; wx <= 4.5; wx += 1.8) {
            const w1 = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.9), winMat); w1.position.set(wx, 2.5, 1.52);
            const w2 = w1.clone(); w2.position.z = -1.52; w2.rotation.y = Math.PI; grp.add(w1, w2);
          }
          this.worldGroup.add(grp);
          [-4.2, 0, 4.2].forEach((ox) => { const c = { x: cx + ox, z: rz, r: 2.0, isCover: true }; this.colliders.push(c); this.coverPoints.push(c); });
        });
      }
      if (hasShed) {
        const plat = new THREE.Mesh(new THREE.BoxGeometry(34, 0.7, 5.2), new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.85 })); plat.position.set(-16, 0.35, rz - 5.2);
        const roof = new THREE.Mesh(new THREE.BoxGeometry(32, 0.25, 5.0), new THREE.MeshStandardMaterial({ color: 0x1e293b })); roof.position.set(-16, 4.8, rz - 5.2);
        this.worldGroup.add(plat, roof);
      }
    },

    addAirportRunway(hasPlanes, hasTower, hasHangar) {
      const rw = new THREE.Mesh(new THREE.PlaneGeometry(14, this.arenaRadius * 2.1), new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.6 }));
      rw.rotation.x = -Math.PI / 2; rw.position.y = 0.03; this.worldGroup.add(rw);
      for (let z = -this.arenaRadius + 6; z <= this.arenaRadius - 6; z += 9) {
        const dash = new THREE.Mesh(new THREE.PlaneGeometry(0.65, 4.2), new THREE.MeshBasicMaterial({ color: 0xffffff }));
        dash.rotation.x = -Math.PI / 2; dash.position.set(0, 0.05, z); this.worldGroup.add(dash);
      }
      const makePlane = (isFlying) => {
        const p = new THREE.Group();
        const bodyMat = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.4, roughness: 0.25 });
        const accMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.3 });
        const fuse = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 0.95, 13, 12), bodyMat); fuse.rotation.x = Math.PI / 2; fuse.position.y = 2.0;
        const wing = new THREE.Mesh(new THREE.BoxGeometry(14.5, 0.24, 2.8), bodyMat); wing.position.set(0, 1.85, -0.5);
        const tail = new THREE.Mesh(new THREE.BoxGeometry(0.28, 3.2, 2.2), accMat); tail.position.set(0, 3.5, 5.4);
        p.add(fuse, wing, tail); if (isFlying) p.scale.setScalar(0.85); return p;
      };
      if (hasPlanes) {
        const parked = makePlane(false); parked.position.set(-24, 0, -16); parked.rotation.y = 0.6; this.worldGroup.add(parked);
        this.colliders.push({ x: -24, z: -16, r: 5.5, isCover: true });
        const flyer = makePlane(true); flyer.position.set(0, 36, 0); this.worldGroup.add(flyer);
        this.movingProps.push({ type: 'orbit', mesh: flyer, rad: 48, height: 34, speed: 0.32, phase: 0 });
      }
      if (hasTower) {
        const grp = new THREE.Group(); grp.position.set(24, 0, -22);
        const shaft = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 2.4, 15, 8), new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.5 })); shaft.position.y = 7.5;
        const deck = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 2.8, 2.8, 8), new THREE.MeshStandardMaterial({ color: 0x0ea5e9, metalness: 0.7, roughness: 0.1 })); deck.position.y = 16.2;
        grp.add(shaft, deck); this.worldGroup.add(grp); this.colliders.push({ x: 24, z: -22, r: 3.2, isCover: true });
      }
      if (hasHangar) {
        const h = new THREE.Mesh(new THREE.CylinderGeometry(7, 7, 14, 12, 1, false, 0, Math.PI), new THREE.MeshStandardMaterial({ color: 0x64748b, side: THREE.DoubleSide }));
        h.rotation.z = Math.PI / 2; h.position.set(28, 0, 16); this.worldGroup.add(h); this.colliders.push({ x: 28, z: 16, r: 6.5, isCover: true });
      }
    },

    addPalaceDome(x, z, loc, rng) {
      const grp = new THREE.Group(); grp.position.set(x, 0, z);
      const stone = new THREE.MeshStandardMaterial({ color: rng() > 0.5 ? 0xf5d6a7 : 0xe8c59e, roughness: 0.72 });
      const gold = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.68, roughness: 0.25 });
      const base = new THREE.Mesh(new THREE.BoxGeometry(5.8, 4.4, 5.8), stone); base.position.y = 2.2;
      const dome = new THREE.Mesh(new THREE.SphereGeometry(2.6, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.65), gold); dome.position.y = 4.3;
      grp.add(base, dome); this.worldGroup.add(grp); this.colliders.push({ x, z, r: 3.6, isCover: true });
    },

    addBoat(x, z) {
      const grp = new THREE.Group(); grp.position.set(x, 0.25, z);
      const hull = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.65, 4.6), new THREE.MeshStandardMaterial({ color: 0x7c4a1d, roughness: 0.85 }));
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 3.2, 6), new THREE.MeshStandardMaterial({ color: 0x452710 })); mast.position.y = 1.6;
      const sail = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 2.2), new THREE.MeshStandardMaterial({ color: 0xffffff, side: THREE.DoubleSide })); sail.position.set(0.6, 1.8, 0); sail.rotation.y = Math.PI / 2;
      grp.add(hull, mast, sail); this.worldGroup.add(grp); this.movingProps.push({ type: 'bob', mesh: grp, baseY: 0.25, phase: z * 0.2 });
    },

    addFlyingBird(rng) {
      const grp = new THREE.Group();
      const mat = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide });
      const wL = new THREE.Mesh(new THREE.PlaneGeometry(0.75, 0.28), mat); wL.position.x = -0.38;
      const wR = new THREE.Mesh(new THREE.PlaneGeometry(0.75, 0.28), mat); wR.position.x = 0.38;
      grp.add(wL, wR); this.worldGroup.add(grp);
      this.movingProps.push({ type: 'bird', mesh: grp, wL, wR, rad: 18 + rng() * 34, height: 11 + rng() * 14, speed: 0.45 + rng() * 0.35, phase: rng() * 6.28 });
    },

    addVillageAnimal(x, z, rng) {
      const grp = new THREE.Group(); grp.position.set(x, 0, z);
      const mat = new THREE.MeshStandardMaterial({ color: rng() > 0.5 ? 0xf5f5f4 : 0x854d0e, roughness: 0.88 });
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.65, 1.45), mat); body.position.y = 0.85;
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.45, 0.55), mat); head.position.set(0, 1.18, 0.82);
      grp.add(body, head); grp.rotation.y = rng() * Math.PI * 2; this.worldGroup.add(grp);
      this.movingProps.push({ type: 'graze', mesh: grp, phase: rng() * 6.28 });
    },

    addDinoBones(x, z, rng) {
      const grp = new THREE.Group(); grp.position.set(x, 0, z); grp.rotation.y = rng() * Math.PI;
      const boneMat = new THREE.MeshStandardMaterial({ color: 0xf5f5f4, roughness: 0.78 });
      for (let i = -2; i <= 2; i++) {
        const rib = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.18, 6, 12, Math.PI), boneMat); rib.position.set(0, 0.1, i * 1.15); grp.add(rib);
      }
      this.worldGroup.add(grp); this.colliders.push({ x, z, r: 2.5, isCover: true });
    },

    addTacticalCover(x, z, rng) {
      const cols = [0x92400e, 0x475569, 0x1e40af, 0xb45309];
      const b = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.4, 1.1), new THREE.MeshStandardMaterial({ color: cols[Math.floor(rng() * cols.length)], roughness: 0.75 }));
      b.position.set(x, 0.7, z); b.rotation.y = rng() * Math.PI; this.worldGroup.add(b);
      const c = { x, z, r: 1.6, isCover: true }; this.colliders.push(c); this.coverPoints.push(c);
    },

    addTree(x, z, isPine, rng) {
      const grp = new THREE.Group(); grp.position.set(x, 0, z);
      const scale = 0.85 + rng() * 0.65;
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.24 * scale, 0.42 * scale, 3.8 * scale, 8), new THREE.MeshStandardMaterial({ color: 0x6b4226, roughness: 0.9 }));
      trunk.position.y = 1.9 * scale; grp.add(trunk);
      if (isPine) {
        [3.4, 4.9, 6.2].forEach((yy, i) => {
          const cone = new THREE.Mesh(new THREE.ConeGeometry((2.4 - i * 0.55) * scale, 2.4 * scale, 8), new THREE.MeshStandardMaterial({ color: i === 2 ? 0xe0f2fe : 0x166534, roughness: 0.85 }));
          cone.position.y = yy * scale; grp.add(cone);
        });
      } else {
        const leafMat = new THREE.MeshStandardMaterial({ color: rng() > 0.5 ? 0x228b22 : 0x2e8b57, roughness: 0.82 });
        const crown = new THREE.Group(); crown.position.y = 4.2 * scale;
        [[0, 0.4, 0, 2.1], [-1.1, -0.2, 0.7, 1.4], [1.1, -0.1, -0.6, 1.45]].forEach(([cx, cy, cz, cr]) => {
          const b = new THREE.Mesh(new THREE.DodecahedronGeometry(cr * scale, 1), leafMat); b.position.set(cx * scale, cy * scale, cz * scale); crown.add(b);
        });
        grp.add(crown); this.swayProps.push({ obj: crown, phase: rng() * 6.28, amp: 0.025 });
      }
      this.worldGroup.add(grp); this.colliders.push({ x, z, r: 0.75 * scale });
    },

    addBush(x, z, rng) {
      const m = new THREE.Mesh(new THREE.DodecahedronGeometry(0.95, 1), new THREE.MeshStandardMaterial({ color: rng() > 0.5 ? 0x15803d : 0x16a34a, roughness: 0.9 }));
      m.position.set(x, 0.55, z); this.worldGroup.add(m);
    },

    addBridge(x, z, isModern) {
      const grp = new THREE.Group(); grp.position.set(x, 0, z);
      const deck = new THREE.Mesh(new THREE.BoxGeometry(14.5, 0.35, 5.4), new THREE.MeshStandardMaterial({ color: isModern ? 0x475569 : 0x85532a, roughness: 0.7 })); deck.position.y = 0.22; grp.add(deck);
      [-2.5, 2.5].forEach((rz) => {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(14.2, 0.16, 0.16), new THREE.MeshStandardMaterial({ color: isModern ? 0xfacc15 : 0x5c3818 })); rail.position.set(0, 1.25, rz); grp.add(rail);
      });
      this.worldGroup.add(grp);
    },

    addRuinArch(x, z, rng) {
      const grp = new THREE.Group(); grp.position.set(x, 0, z); grp.rotation.y = rng() * Math.PI;
      const mat = new THREE.MeshStandardMaterial({ color: 0xb8a386, roughness: 0.85 });
      const pL = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.55, 5.2, 8), mat); pL.position.set(-2.2, 2.6, 0);
      const pR = pL.clone(); pR.position.x = 2.2;
      const top = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.85, 1.2), mat); top.position.y = 5.4;
      grp.add(pL, pR, top); this.worldGroup.add(grp); this.colliders.push({ x, z, r: 1.5, isCover: true });
    },

    addSpaceTower(x, z, rng) {
      const grp = new THREE.Group(); grp.position.set(x, 0, z);
      const h = 7 + rng() * 9;
      const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 1.6, h, 6), new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.65, roughness: 0.25 })); spire.position.y = h / 2;
      const ring = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.12, 8, 20), new THREE.MeshBasicMaterial({ color: 0x38e8ff })); ring.rotation.x = Math.PI / 2; ring.position.y = h * 0.68;
      grp.add(spire, ring); this.worldGroup.add(grp); this.colliders.push({ x, z, r: 1.75, isCover: true });
    },

    addBoulder(x, z, loc, rng) {
      const r = 1.2 + rng() * 1.4;
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), new THREE.MeshStandardMaterial({ color: loc.ground === 'snow' ? 0x94a3b8 : 0x78716c, roughness: 0.9 }));
      rock.position.set(x, r * 0.6, z); this.worldGroup.add(rock); this.colliders.push({ x, z, r: r * 1.05, isCover: true });
    },

    addLamp(x, z) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.15, 4.6, 8), new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.6 })); post.position.set(x, 2.3, z);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 8), new THREE.MeshBasicMaterial({ color: 0xfff3c4 })); bulb.position.set(x, 4.7, z);
      this.worldGroup.add(post, bulb); this.colliders.push({ x, z, r: 0.35 });
    },

    addWell(x, z) {
      const grp = new THREE.Group(); grp.position.set(x, 0, z);
      const base = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.65, 1.2, 12), new THREE.MeshStandardMaterial({ color: 0xa8a29e, roughness: 0.85 })); base.position.y = 0.6;
      const water = new THREE.Mesh(new THREE.CircleGeometry(1.3, 12), new THREE.MeshBasicMaterial({ color: 0x0ea5e9 })); water.rotation.x = -Math.PI / 2; water.position.y = 1.05;
      grp.add(base, water); this.worldGroup.add(grp); this.colliders.push({ x, z, r: 1.8, isCover: true });
    },

    buildParticles(loc, count) {
      const n = count || 140;
      const span = this.arenaRadius * 2.2;
      const pos = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) {
        pos[i * 3] = (Math.random() - 0.5) * span;
        pos[i * 3 + 1] = 0.6 + Math.random() * 20;
        pos[i * 3 + 2] = (Math.random() - 0.5) * span;
      }
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      const cMap = { rain: 0x99d6ff, snow: 0xffffff, embers: 0xff7722, fireflies: 0xfef08a, dust: 0xf5deb3, bubbles: 0x70f5ff, stars: 0xffffff };
      this.particles = new THREE.Points(geo, new THREE.PointsMaterial({ color: cMap[loc.particle] || 0xffffff, size: 0.22, transparent: true, opacity: 0.72 }));
      this.worldGroup.add(this.particles);
    },

    /* ==================== ENTITIES, VFX & 3D MERC ==================== */
    async createVillainVisual(spec, x, z, isBoss) {
      const res = buildVillain3D(spec.type || spec.id, spec.color, spec.accent, isBoss);
      res.group.position.set(x, 0, z);
      this.worldGroup.add(res.group);
      return res;
    },

    async createCharacterBillboard(charId, x, z, opts = {}) {
      const loaded = await C.CutoutLoader.load(charId);
      const h = opts.scale || 1.6, w = h * (loaded.aspect || 0.75);
      const group = new THREE.Group(); group.position.set(x, 0, z);
      const plane = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: loaded.texture, transparent: true, alphaTest: 0.12, side: THREE.DoubleSide }));
      plane.position.y = h * 0.5 + (opts.hover ? 0.5 : 0.05); group.add(plane);
      this.worldGroup.add(group);
      const entry = { charId, group, plane, baseY: plane.position.y, hover: !!opts.hover, bobPhase: Math.random() * 6.28 };
      this.billboards.push(entry); return entry;
    },

    spawnProjectile(x, y, z, vx, vy, vz, color, isEnemy, isBomb, dmg, blastRadius, meta) {
      const m = meta || {};
      const geo = isBomb ? new THREE.SphereGeometry(0.32, 10, 10) : m.isArrow ? new THREE.CylinderGeometry(0.04, 0.04, 1.2, 6) : new THREE.SphereGeometry(0.18, 8, 8);
      const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: color || 0x38e8ff }));
      mesh.position.set(x, y, z); if (m.isArrow) mesh.lookAt(x + vx, y + vy, z + vz);
      this.worldGroup.add(mesh);
      const p = { mesh, x, y, z, vx, vy, vz, isEnemy, isBomb, dmg, blastRadius: blastRadius || 8, life: isBomb ? 2.6 : 1.9, fxType: m.fxType || 'shockwave', color: color || 0xff6b24, color2: m.color2 || 0xfacc15, miniKills: m.miniKills || 0, source: m.source || 'gun' };
      this.projectiles.push(p); return p;
    },

    spawnExplosion(x, y, z, radius, color, color2, fxType) {
      const grp = new THREE.Group(); grp.position.set(x, y, z);
      const c1 = color || 0xff6b24, c2 = color2 || 0xffe478;
      const sphere = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 12), new THREE.MeshBasicMaterial({ color: c1, transparent: true, opacity: 0.78 }));
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.65, 1.18, 24), new THREE.MeshBasicMaterial({ color: c2, transparent: true, opacity: 0.9, side: THREE.DoubleSide })); ring.rotation.x = -Math.PI / 2;
      grp.add(sphere, ring); this.worldGroup.add(grp);
      this.explosions.push({ grp, sphere, ring, maxR: radius || 7, age: 0, dur: 0.52 });
    },

    spawnLootOrb(x, z, lootDef) {
      const grp = new THREE.Group(); grp.position.set(x, 1.1, z);
      const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.4, 0), new THREE.MeshStandardMaterial({ color: lootDef.color, emissive: lootDef.color, emissiveIntensity: 0.85 }));
      grp.add(orb); this.worldGroup.add(grp);
      const entry = { grp, x, z, lootDef, collected: false }; this.lootOrbs.push(entry); return entry;
    },

    spawnChest(x, z) {
      const grp = new THREE.Group(); grp.position.set(x, 0, z);
      const box = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.85, 0.95), new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.6 })); box.position.y = 0.42;
      const trim = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.16, 1.0), new THREE.MeshStandardMaterial({ color: 0xf5c451, metalness: 0.8 })); trim.position.y = 0.82;
      grp.add(box, trim); this.worldGroup.add(grp); this.chests.push({ grp, x, z, opened: false });
    },

    spawnAirdrop(x, z) {
      const grp = new THREE.Group(); grp.position.set(x, 32, z);
      const crate = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.4, 1.6), new THREE.MeshStandardMaterial({ color: 0xdc2626 })); crate.position.y = 0.7;
      const chute = new THREE.Mesh(new THREE.SphereGeometry(2.4, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), new THREE.MeshStandardMaterial({ color: 0xffffff, side: THREE.DoubleSide })); chute.position.y = 4.5;
      const smoke = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.9, 24, 8, 1, true), new THREE.MeshBasicMaterial({ color: 0xff2b55, transparent: true, opacity: 0.22, side: THREE.DoubleSide })); smoke.position.y = 12; smoke.visible = false;
      grp.add(crate, chute, smoke); this.worldGroup.add(grp);
      const ad = { grp, chute, smoke, x, y: 32, z, landed: false, opened: false }; this.airdrops.push(ad); return ad;
    },

    async spawnInWorldMerc(x, z, advanceZone, titleText) {
      if (this.mercEntity && this.mercEntity.grp) this.worldGroup.remove(this.mercEntity.grp);
      const grp = new THREE.Group(); grp.position.set(x, 0, z);
      const jinnMat = new THREE.MeshStandardMaterial({ color: 0xe0f2fe, emissive: 0x38bdf8, emissiveIntensity: 0.5, roughness: 0.2 });
      const goldMat = new THREE.MeshStandardMaterial({ color: 0xf5c451, metalness: 0.8 });
      const vortex = new THREE.Mesh(new THREE.ConeGeometry(1.5, 3.0, 12, 1, true), new THREE.MeshBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: 0.4, side: THREE.DoubleSide })); vortex.rotation.x = Math.PI; vortex.position.y = 1.5;
      const r1 = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.09, 8, 24), new THREE.MeshBasicMaterial({ color: 0xf5c451 })); r1.position.y = 2.6;
      const r2 = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.07, 8, 24), new THREE.MeshBasicMaterial({ color: 0x38e8ff })); r2.position.y = 2.6;
      const jTorso = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.22, 1.85, 10), jinnMat); jTorso.position.y = 2.2;
      const jHead = new THREE.Mesh(new THREE.SphereGeometry(0.42, 12, 10), jinnMat); jHead.position.y = 3.5;
      const turban = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.14, 8, 14), goldMat); turban.rotation.x = Math.PI / 2; turban.position.y = 3.82;
      grp.add(vortex, r1, r2, jTorso, jHead, turban); this.worldGroup.add(grp);
      this.spawnExplosion(x, 1.8, z, 6, 0x38e8ff, 0xf5c451, 'rainbow_nova');
      this.mercEntity = { grp, vortex, r1, r2, x, z, advanceZone: !!advanceZone, titleText: titleText || '', age: 0, active: true };
      return this.mercEntity;
    },

    hideMerc() { if (this.mercEntity && this.mercEntity.grp) { this.mercEntity.grp.visible = false; this.mercEntity.active = false; } },

    /* ==================== SMOOTH WALL-SLIDING COLLISION (ZERO STICKING!) ==================== */
    resolveMove(curX, curZ, nextX, nextZ, radius, isFlying) {
      const r = radius || 0.62;
      let fx = nextX, fz = nextZ;
      const maxR = this.arenaRadius - 1.5;
      const dist = Math.hypot(fx, fz);
      if (dist > maxR) { fx = (fx / dist) * maxR; fz = (fz / dist) * maxR; }
      if (isFlying) return { x: fx, z: fz };

      // 2-pass smooth circle push-out so character glides smoothly along corners & never gets stuck!
      for (let pass = 0; pass < 2; pass++) {
        for (let i = 0; i < this.colliders.length; i++) {
          const c = this.colliders[i];
          const dx = fx - c.x, dz = fz - c.z;
          const minD = r + c.r;
          const dSq = dx * dx + dz * dz;
          if (dSq < minD * minD && dSq > 0.00001) {
            const d = Math.sqrt(dSq);
            const nx = dx / d, nz = dz / d;
            fx = c.x + nx * (minD + 0.01);
            fz = c.z + nz * (minD + 0.01);
          }
        }
      }
      return { x: fx, z: fz };
    },

    isNearCover(x, z) {
      for (let i = 0; i < this.coverPoints.length; i++) {
        const c = this.coverPoints[i];
        if (Math.hypot(x - c.x, z - c.z) <= c.r + 2.3) return true;
      }
      return false;
    },

    /* ==================== 60 FPS FRAME UPDATE ==================== */
    update(dt, time, player, opts) {
      if (!this.worldGroup) return;
      const st = opts || {};
      const moveMag = st.moveMag || 0, crouch = !!st.crouch, flying = !!st.flying, giantScale = st.giantScale || 1.0;

      if (this.playerRig) {
        this.playerRig.position.set(player.x, player.groundY || 0, player.z);
        this.playerRig.rotation.y = player.yaw;
        this.playerRig.visible = (this.cameraMode !== 'fps' && !this.scopeActive);
        const parts = this.playerRig.userData && this.playerRig.userData.parts;
        if (parts) {
          const walkSpd = st.sprinting ? 14 : 9.5;
          const swing = moveMag > 0.08 && !flying ? Math.sin(time * walkSpd) * 0.7 * moveMag : 0;
          if (parts.legL) parts.legL.rotation.x = swing;
          if (parts.legR) parts.legR.rotation.x = -swing;
          const baseTorsoY = this.playerRig.userData.isMorph ? 1.54 : 1.32;
          const baseHeadY = this.playerRig.userData.isMorph ? 2.48 : 1.94;
          if (parts.torso) parts.torso.position.y = crouch ? baseTorsoY - 0.34 : baseTorsoY;
          if (parts.head) parts.head.position.y = crouch ? baseHeadY - 0.36 : baseHeadY;

          if (this.playerRig.userData.morphForm === 'bat') {
            const flap = Math.sin(time * 12) * 0.55;
            parts.armL.rotation.z = flap; parts.armR.rotation.z = -flap;
          } else if (this.swingAnim > 0) {
            this.swingAnim = Math.max(0, this.swingAnim - dt * 4.8);
            const p = Math.sin(this.swingAnim * Math.PI);
            parts.armR.rotation.set(-1.35 * p - 0.35, 0.7 * p, 0);
          } else if (this.recoilAnim > 0) {
            this.recoilAnim = Math.max(0, this.recoilAnim - dt * 7.5);
            parts.armR.rotation.set(1.32 + this.recoilAnim * 0.3, 0, 0);
          } else {
            parts.armL.rotation.set(-swing * 0.6, 0, 0);
            parts.armR.rotation.set(st.aiming ? 1.3 : (0.35 + swing * 0.5), 0, 0);
          }
        }
      }

      if (this.playerVehicleMesh) {
        this.playerVehicleMesh.position.set(player.x, Math.max(0, (player.groundY || 0) - 0.08), player.z);
        this.playerVehicleMesh.rotation.y = player.yaw;
        if (this.playerVehicleMesh.userData.rotor) this.playerVehicleMesh.userData.rotor.rotation.y = time * 24;
      }

      const sinY = Math.sin(player.yaw), cosY = Math.cos(player.yaw);
      const baseH = (player.groundY || 0) + (crouch ? 1.2 : 1.75) * Math.min(2.2, giantScale * 0.7 + 0.3);
      if (this.scopeActive) {
        this.camera.position.set(player.x - sinY * 0.45, baseH + 0.15, player.z - cosY * 0.45);
        this.camera.rotation.order = 'YXZ'; this.camera.rotation.y = player.yaw; this.camera.rotation.x = player.pitch;
      } else if (this.cameraMode === 'top') {
        const dist = this.playerVehicleMesh ? 16 : 12.5, h = this.playerVehicleMesh ? 18 : 14.5;
        this.camera.position.set(player.x + sinY * dist, (player.groundY || 0) + h, player.z + cosY * dist);
        this.camera.lookAt(player.x - sinY * 4, (player.groundY || 0) + 1.2, player.z - cosY * 4);
      } else if (this.cameraMode === 'fps') {
        this.camera.position.set(player.x, baseH, player.z);
        this.camera.rotation.order = 'YXZ'; this.camera.rotation.y = player.yaw; this.camera.rotation.x = player.pitch;
      } else {
        const extraDist = this.playerVehicleMesh ? 4.4 : (giantScale > 1.3 ? 3.8 : 0);
        const camDist = 5.6 + extraDist;
        const camH = baseH + (this.playerVehicleMesh ? 2.5 : 1.35) - Math.sin(player.pitch) * 2.4;
        const shoulderOff = this.playerVehicleMesh ? 0 : 0.65;
        this.camera.position.set(player.x + sinY * camDist + cosY * shoulderOff, Math.max((player.groundY || 0) + 0.85, camH), player.z + cosY * camDist - sinY * shoulderOff);
        this.camera.lookAt(player.x - sinY * 18, baseH + Math.sin(player.pitch) * 14, player.z - cosY * 18);
      }

      if (this.shakeTime > 0) {
        this.shakeTime -= dt; const s = this.shakeAmp * Math.max(0, this.shakeTime * 3.5);
        this.camera.position.x += (Math.random() - 0.5) * s; this.camera.position.y += (Math.random() - 0.5) * s;
      }
      this.playerLight.position.set(player.x, baseH + 1.5, player.z);

      for (let i = 0; i < this.swayProps.length; i++) this.swayProps[i].obj.rotation.z = Math.sin(time * 2 + this.swayProps[i].phase) * this.swayProps[i].amp;
      for (let i = 0; i < this.movingProps.length; i++) {
        const mp = this.movingProps[i];
        if (mp.type === 'bird') {
          const a = time * mp.speed + mp.phase;
          mp.mesh.position.set(Math.cos(a) * mp.rad, mp.height + Math.sin(a * 2) * 1.2, Math.sin(a) * mp.rad);
          mp.mesh.rotation.y = -a; const f = Math.sin(time * 11 + mp.phase) * 0.6; mp.wL.rotation.z = f; mp.wR.rotation.z = -f;
        } else if (mp.type === 'orbit') {
          const a = time * mp.speed + mp.phase; mp.mesh.position.set(Math.cos(a) * mp.rad, mp.height, Math.sin(a) * mp.rad); mp.mesh.rotation.y = -a + Math.PI;
        } else if (mp.type === 'bob') { mp.mesh.position.y = mp.baseY + Math.sin(time * 2.4 + mp.phase) * 0.1; }
        else if (mp.type === 'blink') { mp.mesh.visible = Math.sin(time * 7 + mp.phase) > 0; }
      }
      const cx = this.camera.position.x, cz = this.camera.position.z;
      for (let i = 0; i < this.billboards.length; i++) {
        const b = this.billboards[i]; if (!b.group.visible) continue;
        b.group.rotation.y = Math.atan2(cx - b.group.position.x, cz - b.group.position.z);
        if (b.hover) b.plane.position.y = b.baseY + Math.sin(time * 2.8 + b.bobPhase) * 0.18;
      }
      for (let i = 0; i < this.lootOrbs.length; i++) {
        const lo = this.lootOrbs[i]; if (!lo.collected) { lo.grp.rotation.y = time * 2.4; lo.grp.position.y = 1.1 + Math.sin(time * 3.5 + i) * 0.2; }
      }
      for (let i = 0; i < this.airdrops.length; i++) {
        const ad = this.airdrops[i]; if (ad.opened || ad.landed) continue;
        ad.y = Math.max(0, ad.y - dt * 5.2); ad.grp.position.y = ad.y;
        if (ad.y <= 0.05) { ad.landed = true; ad.chute.visible = false; ad.smoke.visible = true; }
      }
      if (this.mercEntity && this.mercEntity.active && this.mercEntity.grp.visible) {
        this.mercEntity.vortex.rotation.y = time * 3.2; this.mercEntity.r1.rotation.z = time * 1.6; this.mercEntity.r2.rotation.z = -time * 2.0;
      }
      for (let i = this.explosions.length - 1; i >= 0; i--) {
        const ex = this.explosions[i]; ex.age += dt; const k = Math.min(1, ex.age / ex.dur); const sc = 0.5 + k * ex.maxR;
        ex.sphere.scale.setScalar(sc * 0.65); ex.sphere.material.opacity = (1 - k) * 0.72;
        ex.ring.scale.setScalar(sc); ex.ring.material.opacity = (1 - k) * 0.9;
        if (ex.age >= ex.dur) { this.worldGroup.remove(ex.grp); this.explosions.splice(i, 1); }
      }
      if (this.particles) {
        const attr = this.particles.geometry.attributes.position, arr = attr.array, type = this.particleType;
        for (let i = 0; i < arr.length; i += 3) {
          if (type === 'rain') { arr[i + 1] -= dt * 16; if (arr[i + 1] < 0.2) arr[i + 1] = 20; }
          else if (type === 'snow') { arr[i + 1] -= dt * 2.3; if (arr[i + 1] < 0.2) arr[i + 1] = 20; }
          else { arr[i + 1] += Math.sin(time * 1.4 + i) * dt * 0.3; }
        }
        attr.needsUpdate = true;
      }
      this.renderer.render(this.scene, this.camera);
    }
  };
})(window.CHAKRA);
