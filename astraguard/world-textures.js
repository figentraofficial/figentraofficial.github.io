/* ==========================================================================
   VARNOVYA: ASTRAGUARD v4 — MULTI-COLOR REALISTIC 3D BUILDER
   Sculpted Heroes + Custom Dress Override + 20 Vehicles/Helicopters/Aeroplanes
   + 5 Giant/Beast Morphs + Weapon/Bomb Projectiles + Sky-Ramps + 105 World Props
   ========================================================================== */

(function (global) {
  'use strict';

  const textureCache = {};
  const matCache = {};
  let cachedShadowTex = null;

  function makeCanvas(w, h) {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    return c;
  }

  function stdMat(colorHex, roughness, metalness, emissiveHex, emissiveInt) {
    const key = [colorHex, roughness || 0.6, metalness || 0.15, emissiveHex || '', emissiveInt || 0].join('_');
    if (matCache[key]) return matCache[key];
    const opts = {
      color: new THREE.Color(colorHex),
      roughness: roughness !== undefined ? roughness : 0.6,
      metalness: metalness !== undefined ? metalness : 0.15
    };
    if (emissiveHex) {
      opts.emissive = new THREE.Color(emissiveHex);
      opts.emissiveIntensity = emissiveInt || 0.6;
    }
    const m = new THREE.MeshStandardMaterial(opts);
    matCache[key] = m;
    return m;
  }

  function getShadowTexture() {
    if (cachedShadowTex) return cachedShadowTex;
    const c = makeCanvas(128, 128);
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(64, 64, 10, 64, 64, 60);
    g.addColorStop(0, 'rgba(0,0,0,0.68)');
    g.addColorStop(0.55, 'rgba(0,0,0,0.3)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128);
    cachedShadowTex = new THREE.CanvasTexture(c);
    return cachedShadowTex;
  }

  function createContactShadow(rx, rz) {
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry((rx || 0.8) * 2, (rz || 0.8) * 2),
      new THREE.MeshBasicMaterial({ map: getShadowTexture(), transparent: true, depthWrite: false })
    );
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.y = 0.03;
    return mesh;
  }

  /* ---------------- HD PROCEDURAL ROAD & MULTI-COLOR FACADE TEXTURES ---------------- */
  function getRoadTexture(roadCfg) {
    const key = 'road_' + roadCfg.textureType + '_' + roadCfg.primary;
    if (textureCache[key]) return textureCache[key];

    const c = makeCanvas(512, 512);
    const ctx = c.getContext('2d');
    const t = roadCfg.textureType;

    ctx.fillStyle = roadCfg.primary; ctx.fillRect(0, 0, 512, 512);
    ctx.fillStyle = roadCfg.shoulderColor; ctx.fillRect(0, 0, 52, 512); ctx.fillRect(460, 0, 52, 512);
    ctx.fillStyle = 'rgba(0,0,0,0.28)'; ctx.fillRect(50, 0, 6, 512); ctx.fillRect(456, 0, 6, 512);

    for (let i = 0; i < 1600; i++) {
      const x = 52 + Math.random() * 408, y = Math.random() * 512, sz = 1 + Math.random() * 3;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(0,0,0,0.10)' : 'rgba(255,255,255,0.08)';
      ctx.fillRect(x, y, sz, sz);
    }

    if (t === 'dirt_village' || t === 'jungle_mud' || t === 'stone_trail' || t === 'haunted_dirt') {
      ctx.fillStyle = roadCfg.secondary; ctx.globalAlpha = 0.34;
      [136, 256, 376].forEach((cx) => ctx.fillRect(cx - 26, 0, 52, 512));
      ctx.globalAlpha = 1;
    } else if (t === 'royal_cobble' || t === 'lava_stone') {
      ctx.strokeStyle = t === 'lava_stone' ? 'rgba(255,95,20,0.45)' : 'rgba(0,0,0,0.22)';
      ctx.lineWidth = 2;
      for (let y = 0; y < 512; y += 32) {
        const off = (y / 32) % 2 === 0 ? 0 : 28;
        for (let x = 52; x < 460; x += 56) ctx.strokeRect(x + off, y, 54, 30);
      }
    } else if (t === 'cyber_grid' || t === 'space_highway' || t === 'alien_crystal' || t === 'metal_deck') {
      ctx.strokeStyle = roadCfg.lineColor; ctx.globalAlpha = 0.28; ctx.lineWidth = 2;
      for (let y = 0; y < 512; y += 64) { ctx.beginPath(); ctx.moveTo(52, y); ctx.lineTo(460, y); ctx.stroke(); }
      ctx.globalAlpha = 1;
    }

    ctx.fillStyle = roadCfg.lineColor; ctx.globalAlpha = 0.85;
    [186, 326].forEach((lx) => { for (let y = 14; y < 512; y += 64) ctx.fillRect(lx - 4, y, 8, 34); });
    ctx.fillRect(58, 0, 5, 512); ctx.fillRect(449, 0, 5, 512);
    ctx.globalAlpha = 1;

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(1, 18);
    textureCache[key] = tex;
    return tex;
  }

  function getBuildingTex(wallHex, winHex) {
    const key = 'bld_' + wallHex + '_' + winHex;
    if (textureCache[key]) return textureCache[key];
    const c = makeCanvas(256, 256);
    const ctx = c.getContext('2d');
    ctx.fillStyle = wallHex; ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = 'rgba(0,0,0,0.08)';
    for (let y = 0; y < 256; y += 64) ctx.fillRect(0, y, 256, 6);
    for (let r = 0; r < 4; r++) {
      for (let col = 0; col < 4; col++) {
        const wx = 14 + col * 60, wy = 14 + r * 60;
        ctx.fillStyle = '#1E293B'; ctx.fillRect(wx - 2, wy - 2, 38, 40);
        ctx.fillStyle = winHex; ctx.fillRect(wx, wy, 34, 36);
        ctx.fillStyle = 'rgba(255,255,255,0.38)'; ctx.fillRect(wx + 2, wy + 2, 12, 32);
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    textureCache[key] = tex;
    return tex;
  }

  function getSkyTexture(worldCfg, lightingMode) {
    const mode = lightingMode || 'day';
    const key = 'sky_' + worldCfg.id + '_' + mode;
    if (textureCache[key]) return textureCache[key];

    const c = makeCanvas(512, 256);
    const ctx = c.getContext('2d');
    const L = worldCfg.lighting;
    let top = L.skyTop, hor = L.skyHorizon, fog = L.fogColor;
    if (mode === 'sunset') { top = '#2C3E75'; hor = '#F08C54'; fog = '#D99B73'; }
    else if (mode === 'night') { top = '#050A18'; hor = '#162442'; fog = '#0D1629'; }

    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, top); grad.addColorStop(0.62, hor); grad.addColorStop(1, fog);
    ctx.fillStyle = grad; ctx.fillRect(0, 0, 512, 256);

    const style = worldCfg.road.propStyle;
    if (mode === 'night' || style === 'space' || style === 'alien' || style === 'haunted') {
      for (let i = 0; i < 200; i++) {
        ctx.fillStyle = i % 5 === 0 ? '#A5F3FC' : '#FFFFFF';
        ctx.globalAlpha = 0.45 + Math.random() * 0.55;
        ctx.fillRect(Math.random() * 512, Math.random() * 165, 1.5, 1.5);
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = style === 'alien' ? '#34D399' : '#E0F2FE';
      ctx.beginPath(); ctx.arc(380, 72, 22, 0, Math.PI * 2); ctx.fill();
    } else {
      const sg = ctx.createRadialGradient(256, 92, 6, 256, 92, 68);
      sg.addColorStop(0, 'rgba(255,250,220,0.92)');
      sg.addColorStop(0.4, 'rgba(255,230,170,0.38)');
      sg.addColorStop(1, 'rgba(255,230,170,0)');
      ctx.fillStyle = sg; ctx.fillRect(160, 10, 192, 160);
      ctx.fillStyle = 'rgba(255,255,255,0.42)';
      for (let i = 0; i < 16; i++) {
        ctx.beginPath();
        ctx.ellipse(Math.random() * 512, 24 + Math.random() * 84, 34 + Math.random() * 34, 9 + Math.random() * 8, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const tex = new THREE.CanvasTexture(c);
    textureCache[key] = tex;
    return tex;
  }

  /* ---------------- SCULPTED 3D HERO + CUSTOM DRESS + GIANT MORPHS ---------------- */
  function buildHeroMesh(heroData, customDress, morphObj) {
    const root = new THREE.Group();
    const body = new THREE.Group();
    root.add(body);

    // 1. GIANT / BEAST MORPH BUILDER (Hulk, Gorilla, Giant Bat, Maha-Vanar, T-Rex)
    if (morphObj && morphObj.id !== 'none') {
      const mc = morphObj.colors;
      const mMain = stdMat(mc.main, 0.5, 0.15);
      const mAcc = stdMat(mc.accent, 0.4, 0.25);
      const mEye = new THREE.MeshBasicMaterial({ color: new THREE.Color(mc.eye) });

      const legL = new THREE.Group(); legL.position.set(-0.34, 0.9, 0);
      const legR = new THREE.Group(); legR.position.set(0.34, 0.9, 0);
      const lGeo = new THREE.CylinderGeometry(0.22, 0.18, 0.9, 10);
      const lm1 = new THREE.Mesh(lGeo, mMain); lm1.position.y = -0.45; legL.add(lm1);
      const lm2 = new THREE.Mesh(lGeo, mMain); lm2.position.y = -0.45; legR.add(lm2);
      const kneeL = new THREE.Group(), kneeR = new THREE.Group();
      legL.add(kneeL); legR.add(kneeR);

      const chest = new THREE.Group(); chest.position.y = 1.05;
      const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.44, 1.15, 12), mMain); torso.position.y = 0.55;
      const pec = new THREE.Mesh(new THREE.SphereGeometry(0.52, 10, 8), mAcc); pec.scale.set(1.2, 0.7, 0.72); pec.position.set(0, 0.72, -0.18);
      chest.add(torso, pec);

      const armL = new THREE.Group(); armL.position.set(-0.75, 0.95, 0);
      const armR = new THREE.Group(); armR.position.set(0.75, 0.95, 0);
      let leftWing = null, rightWing = null;
      if (morphObj.form === 'bat') {
        leftWing = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.08, 0.95), mAcc); leftWing.position.x = -0.95; armL.add(leftWing);
        rightWing = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.08, 0.95), mAcc); rightWing.position.x = 0.95; armR.add(rightWing);
      } else {
        const aGeo = new THREE.CylinderGeometry(0.2, 0.17, 1.05, 10);
        const fGeo = new THREE.SphereGeometry(0.24, 8, 8);
        const a1 = new THREE.Mesh(aGeo, mMain); a1.position.y = -0.5; const f1 = new THREE.Mesh(fGeo, mAcc); f1.position.y = -1.0; armL.add(a1, f1);
        const a2 = new THREE.Mesh(aGeo, mMain); a2.position.y = -0.5; const f2 = new THREE.Mesh(fGeo, mAcc); f2.position.y = -1.0; armR.add(a2, f2);
      }
      chest.add(armL, armR);

      const head = new THREE.Group(); head.position.set(0, 1.42, morphObj.form === 'dino' ? -0.25 : 0);
      const skull = new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 10), mMain);
      if (morphObj.form === 'dino') skull.scale.set(0.9, 0.92, 1.65);
      const eL = new THREE.Mesh(new THREE.SphereGeometry(0.07, 6, 6), mEye); eL.position.set(-0.14, 0.06, -0.32);
      const eR = eL.clone(); eR.position.x = 0.14;
      head.add(skull, eL, eR); chest.add(head);

      if (morphObj.form === 'dino' || morphObj.form === 'monkey') {
        const tail = new THREE.Mesh(new THREE.ConeGeometry(0.2, 1.65, 8), mAcc);
        tail.rotation.x = Math.PI / 2.2; tail.position.set(0, 0.95, 0.95);
        body.add(tail);
      }

      body.add(legL, legR, chest);
      body.scale.setScalar((morphObj.scale || 1.7) * 0.72);

      const auraRing = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.06, 8, 28), new THREE.MeshBasicMaterial({ color: new THREE.Color(mc.accent), transparent: true, opacity: 0.45 }));
      auraRing.rotation.x = Math.PI / 2; auraRing.position.y = 0.2;
      const kavachSphere = new THREE.Mesh(new THREE.SphereGeometry(1.6, 14, 10), new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.0, wireframe: true }));
      kavachSphere.position.y = 1.4;
      const trishulOrbit = new THREE.Group(); trishulOrbit.position.y = 1.5; trishulOrbit.visible = false;
      const tMini = _createTrishulGeometryMesh(0.8); tMini.position.set(1.5, 0, 0); trishulOrbit.add(tMini);
      const jetpack = new THREE.Group(); jetpack.visible = false;
      const shadow = createContactShadow(1.15, 1.0);
      root.add(auraRing, kavachSphere, trishulOrbit, jetpack, shadow);

      return {
        group: root,
        parts: { body, chest, head, leftArm: armL, rightArm: armR, leftLeg: legL, rightLeg: legR, leftKnee: kneeL, rightKnee: kneeR, cape: null, leftWing, rightWing, auraRing, kavachSphere, trishulOrbit, jetpack, shadow }
      };
    }

    // 2. NORMAL SCULPTED HUMANOID HERO + CUSTOM DRESS STUDIO OVERRIDE
    const baseV = heroData.visual || {};
    const cd = customDress || {};
    const v = {
      skin: baseV.skin || '#D69E73',
      hair: baseV.hair || '#1A1614',
      suitPrimary: cd.suitPrimary || baseV.suitPrimary || '#1E2D45',
      suitSecondary: cd.suitSecondary || baseV.suitSecondary || '#D4A84B',
      boots: baseV.boots || '#1B2028',
      cape: cd.capeColor !== undefined ? cd.capeColor : baseV.cape,
      accessory: (cd.accessory && cd.accessory !== 'default') ? cd.accessory : baseV.accessory,
      scale: baseV.scale || 1.0,
      slim: !!baseV.slim
    };
    const pCol = cd.glowColor || heroData.powerColor || '#FFD166';
    const slim = v.slim;

    const suitMat = stdMat(v.suitPrimary, 0.42, 0.32);
    const accentMat = stdMat(v.suitSecondary, 0.28, 0.65, v.suitSecondary, 0.2);
    const skinMat = stdMat(v.skin, 0.62, 0.05);
    const hairMat = stdMat(v.hair, 0.72, 0.05);
    const bootMat = stdMat(v.boots, 0.45, 0.25);

    const torsoW = slim ? 0.34 : 0.44;
    const hipW = slim ? 0.27 : 0.32;

    const pelvis = new THREE.Mesh(new THREE.CylinderGeometry(hipW, hipW * 0.9, 0.24, 12), suitMat); pelvis.position.y = 0.88;
    const belt = new THREE.Mesh(new THREE.CylinderGeometry(hipW + 0.025, hipW + 0.025, 0.09, 12), accentMat); belt.position.y = 0.99;
    body.add(pelvis, belt);

    const chest = new THREE.Group(); chest.position.y = 1.02; body.add(chest);
    const lowerTorso = new THREE.Mesh(new THREE.CylinderGeometry(torsoW * 0.82, hipW, 0.26, 12), suitMat); lowerTorso.position.y = 0.12;
    const upperChest = new THREE.Mesh(new THREE.CylinderGeometry(torsoW, torsoW * 0.8, 0.36, 12), suitMat); upperChest.scale.set(1.08, 1, 0.72); upperChest.position.y = 0.4;
    const emblem = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), stdMat(pCol, 0.2, 0.6, pCol, 0.85)); emblem.scale.set(1, 1.2, 0.4); emblem.position.set(0, 0.42, -torsoW * 0.66);
    chest.add(lowerTorso, upperChest, emblem);

    [-1, 1].forEach((side) => {
      const pad = new THREE.Mesh(new THREE.SphereGeometry(slim ? 0.14 : 0.18, 10, 8), accentMat);
      pad.position.set(side * (torsoW + 0.06), 0.52, 0); chest.add(pad);
    });

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.14, 10), skinMat); neck.position.y = 0.63; chest.add(neck);
    const head = new THREE.Group(); head.position.y = 0.83; chest.add(head);
    const skull = new THREE.Mesh(new THREE.SphereGeometry(0.21, 14, 12), v.accessory === 'tech_helmet' ? suitMat : skinMat); skull.scale.set(0.92, 1.06, 0.98); head.add(skull);

    if (v.accessory === 'tech_helmet') {
      const faceplate = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.12, 0.1), accentMat); faceplate.position.set(0, 0, -0.17);
      const visor = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.05, 0.06), stdMat('#38BDF8', 0.1, 0.8, '#38BDF8', 1.2)); visor.position.set(0, 0.03, -0.2);
      head.add(faceplate, visor);
    } else {
      const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.222, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.62), hairMat); hairCap.position.y = 0.03; head.add(hairCap);
      if (slim) {
        const backHair = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.42, 8), hairMat); backHair.position.set(0, -0.12, 0.14); backHair.rotation.x = 0.25; head.add(backHair);
      }
      [-0.065, 0.065].forEach((ex) => {
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.025, 6, 6), stdMat('#FFFFFF', 0.2, 0.1, pCol, 0.6)); eye.position.set(ex, 0.02, -0.19); head.add(eye);
      });
    }

    function makeArm(side) {
      const armPivot = new THREE.Group(); armPivot.position.set(side * (torsoW + 0.09), 0.5, 0);
      const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.075, 0.34, 10), suitMat); upper.position.y = -0.17;
      const fore = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.065, 0.32, 10), v.accessory === 'heavy_fists' ? skinMat : accentMat); fore.position.set(0, -0.45, -0.05); fore.rotation.x = -0.32;
      const fist = new THREE.Mesh(new THREE.SphereGeometry(v.accessory === 'heavy_fists' ? 0.13 : 0.075, 8, 8), v.accessory === 'heavy_fists' ? skinMat : bootMat); fist.position.set(0, -0.6, -0.1);
      armPivot.add(upper, fore, fist); return armPivot;
    }
    const leftArm = makeArm(-1), rightArm = makeArm(1);
    chest.add(leftArm, rightArm);

    function makeLeg(side) {
      const legPivot = new THREE.Group(); legPivot.position.set(side * (hipW * 0.56), 0.82, 0);
      const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.092, 0.42, 10), suitMat); thigh.position.y = -0.21;
      const knee = new THREE.Group(); knee.position.y = -0.42;
      const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.075, 0.36, 10), bootMat); shin.position.y = -0.18;
      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.1, 0.28), bootMat); foot.position.set(0, -0.37, -0.06);
      knee.add(shin, foot); legPivot.add(thigh, knee); return { legPivot, knee };
    }
    const L = makeLeg(-1), R = makeLeg(1);
    body.add(L.legPivot, R.legPivot);

    let cape = null, leftWing = null, rightWing = null;
    if (v.cape) {
      cape = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.96, 0.04), stdMat(v.cape, 0.72, 0.05));
      cape.position.set(0, 0.1, 0.26); cape.rotation.x = 0.28; chest.add(cape);
    }
    if (v.accessory === 'shield') {
      const shield = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.06, 18), stdMat('#D4A84B', 0.25, 0.85, '#FFD166', 0.28));
      shield.rotation.z = Math.PI / 2; shield.position.set(-0.14, -0.44, -0.08); leftArm.add(shield);
    } else if (v.accessory === 'shell') {
      const shell = new THREE.Mesh(new THREE.SphereGeometry(0.46, 12, 10), stdMat('#2D5A36', 0.45, 0.3));
      shell.scale.set(0.95, 1.18, 0.65); shell.position.set(0, 0.32, 0.28); chest.add(shell);
    } else if (v.accessory === 'twin_blades') {
      const bMat = stdMat('#38BDF8', 0.15, 0.7, '#38BDF8', 1.1);
      [leftArm, rightArm].forEach((arm) => {
        const blade = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.56, 6), bMat); blade.rotation.x = -Math.PI / 2; blade.position.set(0, -0.58, -0.34); arm.add(blade);
      });
    } else if (v.accessory === 'gold_wings' || v.accessory === 'crow_wings' || v.accessory === 'butterfly_wings') {
      const wCol = v.accessory === 'gold_wings' ? '#E5B43B' : (v.accessory === 'crow_wings' ? '#181822' : '#38BDF8');
      const wEm = v.accessory === 'butterfly_wings' ? '#EC4899' : (v.accessory === 'gold_wings' ? '#9A6E14' : '#3B0764');
      const wMat = stdMat(wCol, 0.38, 0.35, wEm, 0.42);
      const makeWing = (side) => {
        const wg = new THREE.Group(); wg.position.set(side * 0.2, 0.44, 0.22);
        const m1 = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.46, 0.04), wMat); m1.position.set(side * 0.44, 0.12, 0.05); m1.rotation.z = side * 0.22;
        const m2 = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.32, 0.04), wMat); m2.position.set(side * 0.32, -0.18, 0.06); m2.rotation.z = -side * 0.18;
        wg.add(m1, m2); return wg;
      };
      leftWing = makeWing(-1); rightWing = makeWing(1); chest.add(leftWing, rightWing);
    }

    const auraRing = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.05, 8, 28), new THREE.MeshBasicMaterial({ color: new THREE.Color(pCol), transparent: true, opacity: 0.0 }));
    auraRing.rotation.x = Math.PI / 2; auraRing.position.y = 0.2;
    const kavachSphere = new THREE.Mesh(new THREE.SphereGeometry(1.18, 16, 12), new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.0, wireframe: true }));
    kavachSphere.position.y = 1.05;
    const trishulOrbit = new THREE.Group(); trishulOrbit.position.y = 1.15; trishulOrbit.visible = false;
    const tMini = _createTrishulGeometryMesh(0.65); tMini.position.set(1.15, 0, 0); trishulOrbit.add(tMini);

    const jetpack = new THREE.Group(); jetpack.position.set(0, 0.32, 0.3); jetpack.visible = false;
    [-0.14, 0.14].forEach((jx) => {
      const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.44, 10), stdMat('#F97316', 0.3, 0.6)); tank.position.x = jx;
      const flame = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.45, 8), new THREE.MeshBasicMaterial({ color: 0xffd166 })); flame.rotation.x = Math.PI; flame.position.set(jx, -0.4, 0);
      jetpack.add(tank, flame);
    });
    chest.add(jetpack);

    body.scale.setScalar(v.scale);
    const shadow = createContactShadow(0.65, 0.55);
    root.add(auraRing, kavachSphere, trishulOrbit, shadow);

    return {
      group: root,
      parts: { body, chest, head, leftArm, rightArm, leftLeg: L.legPivot, rightLeg: R.legPivot, leftKnee: L.knee, rightKnee: R.knee, cape, leftWing, rightWing, auraRing, kavachSphere, trishulOrbit, jetpack, shadow }
    };
  }

  /* ---------------- 3D RUNNER VEHICLES (CARS, BIKES, TANKS, HELICOPTERS, AEROPLANES) ---------------- */
  function buildVehicleMesh(veh) {
    const grp = new THREE.Group();
    if (!veh || veh.cat === 'foot') return grp;
    const mMain = stdMat(veh.color, 0.32, 0.55);
    const mAcc = stdMat(veh.accent, 0.25, 0.5, veh.accent, 0.28);
    const mGlass = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.1, metalness: 0.88, transparent: true, opacity: 0.78 });
    const mWheel = stdMat('#111827', 0.88, 0.1);

    if (veh.cat === 'aeroplane') {
      const fuse = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.38, 4.4, 12), mMain); fuse.rotation.x = Math.PI / 2; fuse.position.y = 0.85;
      const nose = new THREE.Mesh(new THREE.ConeGeometry(0.46, 1.1, 12), mAcc); nose.rotation.x = -Math.PI / 2; nose.position.set(0, 0.85, -2.75);
      const wing = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.12, 1.25), mMain); wing.position.set(0, 0.78, -0.2);
      const tail = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.35, 0.95), mAcc); tail.position.set(0, 1.48, 1.85);
      const cock = new THREE.Mesh(new THREE.SphereGeometry(0.42, 10, 8), mGlass); cock.scale.set(0.95, 0.72, 1.8); cock.position.set(0, 1.18, -0.9);
      grp.add(fuse, nose, wing, tail, cock);
    } else if (veh.cat === 'helicopter') {
      const body = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.0, 2.8), mMain); body.position.y = 0.95;
      const cock = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.65, 1.0), mGlass); cock.position.set(0, 1.02, -1.35);
      const tail = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.32, 2.2), mMain); tail.position.set(0, 1.1, 2.2);
      const rotor = new THREE.Group(); rotor.position.y = 1.75;
      rotor.add(new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.05, 0.18), mAcc), new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.05, 4.8), mAcc));
      grp.add(body, cock, tail, rotor);
      grp.userData.rotor = rotor;
    } else if (veh.cat === 'tank') {
      const hull = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.75, 3.1), mMain); hull.position.y = 0.58;
      const tL = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.54, 3.2), mWheel); tL.position.set(-1.0, 0.32, 0);
      const tR = tL.clone(); tR.position.x = 1.0;
      const tur = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.5, 1.45), mMain); tur.position.set(0, 1.15, 0.1);
      const gun = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 2.2, 8), mAcc); gun.rotation.x = Math.PI / 2; gun.position.set(0, 1.18, -1.4);
      grp.add(hull, tL, tR, tur, gun);
    } else if (veh.cat === 'car' || veh.cat === 'flying_car') {
      const ch = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.58, 3.3), mMain); ch.position.y = 0.55;
      const cab = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.56, 1.65), mGlass); cab.position.set(0, 1.08, 0.05);
      const rf = new THREE.Mesh(new THREE.BoxGeometry(1.44, 0.1, 1.6), mMain); rf.position.set(0, 1.38, 0.05);
      const hl1 = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.14, 0.08), new THREE.MeshBasicMaterial({ color: 0xfff8cc })); hl1.position.set(-0.52, 0.62, -1.66);
      const hl2 = hl1.clone(); hl2.position.x = 0.52;
      grp.add(ch, cab, rf, hl1, hl2);
      if (veh.flying) {
        [[-0.95, -0.95], [0.95, -0.95], [-0.95, 0.95], [0.95, 0.95]].forEach(([wx, wz]) => {
          const thr = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.06, 8, 14), mAcc); thr.rotation.x = Math.PI / 2; thr.position.set(wx, 0.35, wz); grp.add(thr);
        });
      } else {
        const wGeo = new THREE.CylinderGeometry(0.34, 0.34, 0.24, 12);
        [[-0.85, -1.0], [0.85, -1.0], [-0.85, 1.0], [0.85, 1.0]].forEach(([wx, wz]) => {
          const wh = new THREE.Mesh(wGeo, mWheel); wh.rotation.z = Math.PI / 2; wh.position.set(wx, 0.34, wz); grp.add(wh);
        });
      }
    } else {
      // Bike / Flying Bike
      const fr = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 1.85), mMain); fr.position.y = 0.58;
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.78, 8), mAcc); bar.rotation.z = Math.PI / 2; bar.position.set(0, 0.95, -0.68);
      const wGeo = new THREE.TorusGeometry(0.3, 0.08, 8, 14);
      const wF = new THREE.Mesh(wGeo, veh.flying ? mAcc : mWheel); wF.rotation.y = Math.PI / 2; wF.position.set(0, 0.34, -0.78);
      const wB = wF.clone(); wB.position.z = 0.78;
      grp.add(fr, bar, wF, wB);
    }
    return grp;
  }

  /* ---------------- WEAPON, HERO POWER & BOMB PROJECTILES ---------------- */
  function buildWeaponProjectileMesh(weaponObj, heroData) {
    if (!weaponObj || weaponObj.cat === 'hero') return buildHeroAttackMesh(heroData);
    const g = new THREE.Group();
    const col = new THREE.Color(weaponObj.color || '#38BDF8');

    if (weaponObj.cat === 'gun') {
      const len = weaponObj.id === 'gun_awm' || weaponObj.id === 'gun_plasma' ? 2.4 : 1.3;
      const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, len, 8), new THREE.MeshBasicMaterial({ color: col }));
      bolt.rotation.x = Math.PI / 2;
      const glow = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 8), new THREE.MeshBasicMaterial({ color: 0xffffff }));
      g.add(bolt, glow);
    } else if (weaponObj.cat === 'astra') {
      if (weaponObj.id === 'astra_chakra') {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.1, 8, 20), new THREE.MeshBasicMaterial({ color: col }));
        ring.rotation.x = Math.PI / 2; g.add(ring);
      } else if (weaponObj.id === 'astra_trishul') {
        const tr = _createTrishulGeometryMesh(0.85); tr.rotation.x = -Math.PI / 2; g.add(tr);
      } else {
        const arrow = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.8, 6), new THREE.MeshBasicMaterial({ color: col }));
        arrow.rotation.x = Math.PI / 2;
        const tip = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.42, 6), new THREE.MeshBasicMaterial({ color: 0xfff8dc }));
        tip.rotation.x = -Math.PI / 2; tip.position.z = -1.0;
        g.add(arrow, tip);
      }
    } else {
      // Blade Wave
      const arc = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.1, 8, 16, Math.PI), new THREE.MeshBasicMaterial({ color: col }));
      arc.rotation.x = Math.PI / 2; g.add(arc);
    }
    return g;
  }

  function buildBombProjectileMesh(bombObj) {
    const g = new THREE.Group();
    const c1 = new THREE.Color(bombObj.color || '#FF2BE6');
    const c2 = new THREE.Color(bombObj.color2 || '#38E8FF');
    const core = new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 10), new THREE.MeshBasicMaterial({ color: c1 }));
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.06, 8, 16), new THREE.MeshBasicMaterial({ color: c2 }));
    g.add(core, ring);
    return g;
  }

  function buildHeroAttackMesh(heroData) {
    const g = new THREE.Group();
    const type = heroData.powerType, pCol = heroData.powerColor, aCol = heroData.powerAccent;
    if (type === 'sonic_screech') {
      for (let i = 0; i < 3; i++) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.55 + i * 0.32, 0.07, 8, 22), new THREE.MeshBasicMaterial({ color: new THREE.Color(i % 2 === 0 ? pCol : aCol), transparent: true, opacity: 0.9 - i * 0.2 }));
        ring.position.z = -i * 0.55; g.add(ring);
      }
    } else if (type === 'shield_throw') {
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.72, 0.12, 20), stdMat('#D4A84B', 0.2, 0.85, '#FFD166', 0.9));
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.06, 8, 24), new THREE.MeshBasicMaterial({ color: 0xffd166 })); ring.rotation.x = Math.PI / 2;
      g.add(disc, ring);
    } else if (type === 'ground_smash') {
      const wave = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.18, 8, 20, Math.PI), stdMat('#EF233C', 0.2, 0.4, '#FF4500', 1.2));
      wave.rotation.x = Math.PI / 2; wave.position.y = -0.5; g.add(wave);
    } else if (type === 'feather_storm') {
      [-0.65, 0, 0.65].forEach((fx) => {
        const f = new THREE.Mesh(new THREE.ConeGeometry(0.16, 1.15, 6), stdMat('#F4C430', 0.2, 0.7, '#FFF3B0', 1.0)); f.rotation.x = -Math.PI / 2; f.position.set(fx, 0, -Math.abs(fx) * 0.3); g.add(f);
      });
    } else if (type === 'plasma_slash') {
      [-0.55, 0.55].forEach((rot) => { const arc = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.14, 0.22), new THREE.MeshBasicMaterial({ color: 0x38bdf8 })); arc.rotation.z = rot; g.add(arc); });
    } else if (type === 'shell_spin') {
      const shell = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.84, 0.42, 14), stdMat('#2EC4B6', 0.3, 0.5, '#2EC4B6', 0.8));
      const trim = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.08, 8, 20), stdMat('#FFD166', 0.2, 0.8, '#FFD166', 0.9)); trim.rotation.x = Math.PI / 2; g.add(shell, trim);
    } else if (type === 'quantum_laser') {
      [-0.35, 0.35].forEach((lx) => { const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 2.2, 8), new THREE.MeshBasicMaterial({ color: 0xff3b30 })); beam.rotation.x = Math.PI / 2; beam.position.x = lx; g.add(beam); });
    } else {
      const cr = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.11, 8, 20, Math.PI), new THREE.MeshBasicMaterial({ color: 0xec4899 })); cr.rotation.x = Math.PI / 2;
      const inn = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.07, 8, 20, Math.PI), new THREE.MeshBasicMaterial({ color: 0x38bdf8 })); inn.rotation.x = Math.PI / 2; g.add(cr, inn);
    }
    return g;
  }

  /* ---------------- SKY-RAMP JUMP & NITRO BOOST PAD ---------------- */
  function buildSkyRampMesh() {
    const g = new THREE.Group();
    const ramp = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.24, 3.8), stdMat('#F59E0B', 0.3, 0.5, '#FACC15', 0.7));
    ramp.position.set(0, 0.55, 0); ramp.rotation.x = 0.28;
    const strip = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.06, 3.4), new THREE.MeshBasicMaterial({ color: 0x38e8ff }));
    strip.position.set(0, 0.7, 0); strip.rotation.x = 0.28;
    g.add(ramp, strip);
    return g;
  }

  /* ---------------- PICKUPS, GOLD BARS, OBSTACLES, VILLAINS, BOSS ---------------- */
  function _createTrishulGeometryMesh(scaleVal) {
    const g = new THREE.Group();
    const goldMat = stdMat('#FFD700', 0.18, 0.88, '#FFA500', 0.95);
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.55, 8), goldMat);
    const mid = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.56, 6), goldMat); mid.position.y = 1.02;
    const cross = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.08, 0.08), goldMat); cross.position.y = 0.65;
    [-0.28, 0.28].forEach((px) => { const s = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.44, 6), goldMat); s.position.set(px, 0.88, 0); s.rotation.z = px > 0 ? -0.22 : 0.22; g.add(s); });
    g.add(shaft, mid, cross); if (scaleVal) g.scale.setScalar(scaleVal); return g;
  }

  function buildPickupMesh(pickupId) {
    const g = new THREE.Group();
    const halo = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.04, 8, 22), new THREE.MeshBasicMaterial({ color: pickupId === 'trishul' ? 0xffd700 : 0x38bdf8 }));
    g.add(halo);
    if (pickupId === 'trishul') g.add(_createTrishulGeometryMesh(0.75));
    else if (pickupId === 'magnet') {
      const u = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.1, 8, 16, Math.PI), stdMat('#EF4444', 0.3, 0.6, '#EF4444', 0.5)); u.rotation.z = Math.PI;
      const t1 = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.18, 0.18), stdMat('#E5E7EB', 0.2, 0.8)); t1.position.set(-0.32, 0.05, 0);
      const t2 = t1.clone(); t2.position.x = 0.32; g.add(u, t1, t2);
    } else if (pickupId === 'kavach') {
      const sh = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 1), stdMat('#38BDF8', 0.2, 0.7, '#38BDF8', 0.8)); sh.scale.set(0.85, 1.15, 0.45); g.add(sh);
    } else if (pickupId === 'jetpack') {
      [-0.16, 0.16].forEach((x) => { const t = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.56, 10), stdMat('#F97316', 0.25, 0.7, '#F97316', 0.5)); t.position.x = x; g.add(t); });
    } else {
      g.add(new THREE.Mesh(new THREE.OctahedronGeometry(0.44, 0), stdMat('#A855F7', 0.15, 0.8, '#D8B4FE', 0.9)));
    }
    return g;
  }

  function buildGoldBarMesh() {
    const g = new THREE.Group();
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.28, 0.38), stdMat('#FFD700', 0.18, 0.9, '#FFA500', 0.48));
    const sp = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 0), new THREE.MeshBasicMaterial({ color: 0xfff8dc })); sp.position.y = 0.3;
    g.add(bar, sp); return g;
  }

  function buildObstacleMesh(kind, worldCfg) {
    const g = new THREE.Group();
    const style = worldCfg.road.propStyle;
    if (kind === 'low') {
      const barCol = (style === 'village' || style === 'stoneage' || style === 'jungle') ? '#784E2C' : '#EAB308';
      const bar = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.82, 0.58), stdMat(barCol, 0.55, 0.25)); bar.position.y = 0.44;
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.18, 0.18, 0.62), stdMat('#DC2626', 0.4, 0.2)); stripe.position.y = 0.62;
      g.add(bar, stripe);
    } else if (kind === 'high') {
      const postMat = stdMat('#475569', 0.4, 0.5);
      const pL = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 2.55, 8), postMat); pL.position.set(-1.05, 1.28, 0);
      const pR = pL.clone(); pR.position.x = 1.05;
      const isSciFi = style === 'cyber' || style === 'space' || style === 'alien' || style === 'robot';
      const beam = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.72, 0.55), stdMat(isSciFi ? '#06B6D4' : '#B91C1C', 0.35, 0.4, isSciFi ? '#38BDF8' : '', isSciFi ? 0.8 : 0)); beam.position.y = 2.15;
      g.add(pL, pR, beam);
    } else {
      if (style === 'city' || style === 'town' || style === 'ocean' || style === 'cyber' || style === 'railway' || style === 'airport') {
        const busCols = ['#2563EB', '#DC2626', '#EAB308', '#0D9488', '#7C3AED'];
        const busCol = busCols[Math.floor(Math.random() * busCols.length)];
        const body = new THREE.Mesh(new THREE.BoxGeometry(2.1, 2.25, 4.4), stdMat(busCol, 0.35, 0.45)); body.position.y = 1.32;
        const ws = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.75, 0.1), stdMat('#93C5FD', 0.15, 0.8, '#38BDF8', 0.35)); ws.position.set(0, 1.72, 2.22);
        const hl1 = new THREE.Mesh(new THREE.SphereGeometry(0.15, 8, 8), new THREE.MeshBasicMaterial({ color: 0xfef08a })); hl1.position.set(-0.68, 0.78, 2.22);
        const hl2 = hl1.clone(); hl2.position.x = 0.68; g.add(body, ws, hl1, hl2);
      } else if (style === 'stoneage' || style === 'volcano' || style === 'snow') {
        const rockCol = style === 'snow' ? '#BAE6FD' : (style === 'volcano' ? '#291D1D' : '#6B5B4D');
        const b = new THREE.Mesh(new THREE.DodecahedronGeometry(1.22, 1), stdMat(rockCol, 0.85, 0.1)); b.scale.set(1, 1.15, 1); b.position.y = 1.18; g.add(b);
      } else if (style === 'space' || style === 'alien') {
        const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 1.05, 2.35, 10), stdMat('#312E81', 0.25, 0.75, '#38BDF8', 0.5)); pod.position.y = 1.2;
        const ring = new THREE.Mesh(new THREE.TorusGeometry(1.08, 0.1, 8, 18), stdMat('#34D399', 0.2, 0.6, '#34D399', 0.9)); ring.rotation.x = Math.PI / 2; ring.position.y = 1.2;
        g.add(pod, ring);
      } else {
        const cart = new THREE.Mesh(new THREE.BoxGeometry(2.0, 1.55, 2.8), stdMat('#7C4D2B', 0.78, 0.08)); cart.position.y = 1.08;
        const hay = new THREE.Mesh(new THREE.CylinderGeometry(0.88, 0.98, 0.85, 8), stdMat('#D4A84B', 0.9, 0.0)); hay.position.y = 2.05;
        g.add(cart, hay);
      }
    }
    g.add(createContactShadow(1.05, 1.2));
    return g;
  }

  function buildVillainMesh(vData, worldCfg) {
    const g = new THREE.Group();
    const mainMat = stdMat(vData.color, 0.38, 0.38);
    const accMat = stdMat(vData.accent, 0.25, 0.6, vData.accent, 0.55);
    if (vData.attackType === 'rolling_boulder' || vData.attackType === 'pumpkin_roll') {
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(1.05, 1), mainMat); rock.position.y = 1.1; g.add(rock);
    } else if (vData.attackType === 'sky_dive' || vData.attackType === 'gravity_pull') {
      const saucer = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 1.15, 0.42, 16), mainMat); saucer.position.y = 2.15;
      const dome = new THREE.Mesh(new THREE.SphereGeometry(0.52, 12, 10), accMat); dome.position.y = 2.38;
      const beam = new THREE.Mesh(new THREE.ConeGeometry(0.85, 1.7, 12, 1, true), new THREE.MeshBasicMaterial({ color: new THREE.Color(vData.color), transparent: true, opacity: 0.28, side: THREE.DoubleSide })); beam.position.y = 1.15;
      g.add(saucer, dome, beam);
    } else if (vData.isAlien) {
      const legs = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.26, 0.85, 8), accMat); legs.position.y = 0.45;
      const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.32, 0.82, 10), mainMat); torso.position.y = 1.2;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 10), stdMat('#39FF14', 0.35, 0.2, '#16A34A', 0.45)); head.scale.set(0.95, 1.22, 1); head.position.y = 1.9;
      [-0.14, 0.14].forEach((ex) => {
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), new THREE.MeshBasicMaterial({ color: 0xff1122 })); eye.position.set(ex, 1.92, 0.3);
        const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.35, 6), accMat); ant.position.set(ex * 1.4, 2.32, 0); ant.rotation.z = ex > 0 ? -0.3 : 0.3;
        g.add(eye, ant);
      });
      const blaster = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 0.72, 8), accMat); blaster.rotation.x = Math.PI / 2; blaster.position.set(0.54, 1.25, 0.42);
      g.add(legs, torso, head, blaster);
    } else {
      const body = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.85, 1.65), mainMat); body.position.y = 0.95;
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.56, 0.62), mainMat); head.position.set(0, 1.25, 0.95);
      [-0.32, 0.32].forEach((hx) => { const h = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.45, 6), accMat); h.position.set(hx, 1.56, 1.05); h.rotation.z = hx > 0 ? -0.5 : 0.5; g.add(h); });
      g.add(body, head);
    }
    g.add(createContactShadow(0.95, 0.95));
    return g;
  }

  function buildBossMesh(bossData) {
    const g = new THREE.Group();
    const darkMat = stdMat(bossData.color, 0.32, 0.68);
    const goldMat = stdMat(bossData.armorColor, 0.24, 0.82, '#D4A84B', 0.35);
    const eyeMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(bossData.eyeColor) });
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 0.9, 2.5, 12), darkMat); torso.position.y = 2.4;
    const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.55, 0), eyeMat); core.position.set(0, 2.5, 1.2);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.75, 12, 10), darkMat); head.position.y = 4.25;
    [-0.25, 0.25].forEach((ex) => {
      const eye = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.12, 0.12), eyeMat); eye.position.set(ex, 4.3, 0.68);
      const horn = new THREE.Mesh(new THREE.ConeGeometry(0.22, 1.35, 8), goldMat); horn.position.set(ex * 3.1, 4.95, 0); horn.rotation.z = ex > 0 ? -0.52 : 0.52;
      const sh = new THREE.Mesh(new THREE.SphereGeometry(0.75, 10, 8), goldMat); sh.position.set(ex * 6.8, 3.35, 0);
      g.add(eye, horn, sh);
    });
    g.add(torso, core, head);
    return g;
  }

  /* ---------------- MULTI-COLOR LIVING WORLD PROPS (INCLUDING RAILWAY & AIRPORT!) ---------------- */
  function _makeTree(trunkCol, leafCol, scaleVal) {
    const t = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.34, 2.4, 8), stdMat(trunkCol || '#6B4423', 0.85, 0.05)); trunk.position.y = 1.2;
    const c1 = new THREE.Mesh(new THREE.DodecahedronGeometry(1.35, 1), stdMat(leafCol || '#2E7D32', 0.8, 0.05)); c1.position.y = 2.95;
    const c2 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.95, 1), stdMat(leafCol || '#388E3C', 0.8, 0.05)); c2.position.set(0.65, 2.45, 0.35);
    t.add(trunk, c1, c2); if (scaleVal) t.scale.setScalar(scaleVal); return t;
  }

  function _makeAnimal(bodyCol, hornCol, scaleVal) {
    const a = new THREE.Group();
    const mat = stdMat(bodyCol || '#EAE0D5', 0.75, 0.05);
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.65, 1.38), mat); body.position.y = 0.88;
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.4, 0.48), mat); head.position.set(0, 1.12, 0.82);
    [[-0.24, -0.45], [0.24, -0.45], [-0.24, 0.45], [0.24, 0.45]].forEach(([lx, lz]) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.07, 0.62, 6), mat); l.position.set(lx, 0.31, lz); a.add(l); });
    if (hornCol) [-0.18, 0.18].forEach((hx) => { const h = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.32, 6), stdMat(hornCol, 0.5, 0.1)); h.position.set(hx, 1.38, 0.88); h.rotation.z = hx > 0 ? -0.4 : 0.4; a.add(h); });
    a.add(body, head); if (scaleVal) a.scale.setScalar(scaleVal); return a;
  }

  function _makeRiverWithBoat(waterCol, boatCol) {
    const g = new THREE.Group();
    const water = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 12.5), stdMat(waterCol || '#1D84B5', 0.18, 0.45, '#0EA5E9', 0.2)); water.rotation.x = -Math.PI / 2; water.position.y = 0.06;
    const hull = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.42, 2.75), stdMat(boatCol || '#7C4A21', 0.72, 0.08)); hull.position.set(0, 0.26, 0);
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.65, 6), stdMat('#5C3A21', 0.8, 0.05)); mast.position.set(0, 1.05, 0);
    const sail = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 1.15), stdMat('#F8FAFC', 0.8, 0.0)); sail.position.set(0.45, 1.2, 0);
    g.add(water, hull, mast, sail); return g;
  }

  function buildWorldProp(propStyle, side) {
    const g = new THREE.Group();
    const roll = Math.random();

    if (propStyle === 'railway') {
      if (roll < 0.55) {
        // Blue-Yellow Indian Express Train Coach on side track!
        const body = new THREE.Mesh(new THREE.BoxGeometry(2.8, 3.0, 9.5), stdMat('#1D4ED8', 0.35, 0.45)); body.position.y = 1.8;
        const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.85, 0.28, 9.55), new THREE.MeshBasicMaterial({ color: 0xfacc15 })); stripe.position.y = 1.4;
        g.add(body, stripe);
      } else {
        // Yellow-Black Railway Phatak Signal + Tree
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.35, 3.5, 0.35), stdMat('#FACC15', 0.4, 0.2)); post.position.y = 1.75;
        const light = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 8), new THREE.MeshBasicMaterial({ color: 0xef4444 })); light.position.y = 3.6;
        g.add(post, light, _makeTree('#5C4033', '#228B22', 1.2));
      }
    } else if (propStyle === 'airport') {
      if (roll < 0.5) {
        // Parked White-Red Passenger Aeroplane!
        const fuse = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.7, 8.8, 10), stdMat('#F8FAFC', 0.3, 0.4)); fuse.rotation.x = Math.PI / 2; fuse.position.y = 1.8;
        const wing = new THREE.Mesh(new THREE.BoxGeometry(8.5, 0.2, 2.0), stdMat('#E2E8F0', 0.35, 0.4)); wing.position.y = 1.65;
        const tail = new THREE.Mesh(new THREE.BoxGeometry(0.25, 2.6, 1.8), stdMat('#DC2626', 0.35, 0.3)); tail.position.set(0, 2.9, 3.8);
        g.add(fuse, wing, tail);
      } else {
        // Airport Control Tower
        const shaft = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.6, 9.5, 8), stdMat('#F1F5F9', 0.5, 0.2)); shaft.position.y = 4.75;
        const deck = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.0, 2.2, 8), stdMat('#0EA5E9', 0.2, 0.7)); deck.position.y = 10.2;
        g.add(shaft, deck);
      }
    } else if (propStyle === 'village') {
      if (roll < 0.38) {
        const wallCols = ['#F5E6D3', '#FEF3C7', '#E0F2FE', '#FECDD3', '#DCFCE7'];
        const roofCols = ['#A16207', '#B91C1C', '#9A3412'];
        const walls = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.3, 3.0), stdMat(wallCols[Math.floor(Math.random() * wallCols.length)], 0.85, 0.04)); walls.position.y = 1.15;
        const roof = new THREE.Mesh(new THREE.ConeGeometry(2.65, 1.75, 4), stdMat(roofCols[Math.floor(Math.random() * roofCols.length)], 0.9, 0.02)); roof.rotation.y = Math.PI / 4; roof.position.y = 3.12;
        g.add(walls, roof);
      } else if (roll < 0.58) g.add(_makeRiverWithBoat('#0EA5E9', '#7C4A21'));
      else if (roll < 0.80) { const cow = _makeAnimal(Math.random() < 0.5 ? '#F5EFE6' : '#6B4423', '#D4A84B', 1.1); cow.rotation.y = side > 0 ? -1.2 : 1.2; const tr = _makeTree('#6B4423', '#228B22', 1.2); tr.position.set(side * 2.2, 0, -1.5); g.add(cow, tr); }
      else g.add(_makeTree('#6B4423', '#2E8B57', 1.35));
    } else if (propStyle === 'town') {
      if (roll < 0.52) {
        const cols = ['#FDE68A', '#FED7AA', '#DBEAFE', '#FCE7F3', '#E2E8F0'];
        const shop = new THREE.Mesh(new THREE.BoxGeometry(3.6, 3.8, 3.4), stdMat(cols[Math.floor(Math.random() * cols.length)], 0.7, 0.08)); shop.position.y = 1.9;
        const awning = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.18, 3.2), stdMat(Math.random() < 0.5 ? '#DC2626' : '#0284C7', 0.6, 0.1)); awning.position.set(side > 0 ? -2.2 : 2.2, 2.2, 0); awning.rotation.z = side > 0 ? 0.35 : -0.35;
        g.add(shop, awning);
      } else if (roll < 0.78) {
        const base = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.9, 2.3), stdMat('#16A34A', 0.45, 0.3)); base.position.y = 0.65;
        const top = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.85, 1.9), stdMat('#FACC15', 0.4, 0.25)); top.position.y = 1.48; g.add(base, top);
      } else g.add(_makeTree('#5C4033', '#2E7D32', 1.15));
    } else if (propStyle === 'city') {
      if (roll < 0.65) {
        const h = 8.5 + Math.random() * 10;
        const wCols = ['#E2E8F0', '#F5E6D3', '#DBEAFE', '#FDE68A', '#CBD5E1'];
        const winCols = ['#38BDF8', '#0EA5E9', '#60A5FA', '#FEF08A'];
        const mat = new THREE.MeshStandardMaterial({ map: getBuildingTex(wCols[Math.floor(Math.random() * wCols.length)], winCols[Math.floor(Math.random() * winCols.length)]), roughness: 0.6 });
        const bldg = new THREE.Mesh(new THREE.BoxGeometry(4.4, h, 4.4), mat); bldg.position.y = h * 0.5;
        g.add(bldg);
      } else g.add(_makeTree('#5C4033', '#228B22', 1.25));
    } else if (propStyle === 'stoneage') {
      if (roll < 0.35) {
        const p1 = new THREE.Mesh(new THREE.BoxGeometry(1.1, 4.4, 1.2), stdMat('#8A735C', 0.9, 0.05)); p1.position.set(-1.3, 2.2, 0);
        const p2 = p1.clone(); p2.position.x = 1.3;
        const top = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.0, 1.5), stdMat('#75604D', 0.9, 0.05)); top.position.y = 4.6; g.add(p1, p2, top);
      } else if (roll < 0.62) { const b = _makeAnimal('#5C4033', '#F5F5DC', 1.85); b.rotation.y = side > 0 ? -1.1 : 1.1; g.add(b); }
      else g.add(_makeRiverWithBoat('#0EA5E9', '#5C3A21'));
    } else if (propStyle === 'jungle') {
      if (roll < 0.52) g.add(_makeTree('#4E342E', Math.random() < 0.5 ? '#1B5E20' : '#2E7D32', 1.65));
      else if (roll < 0.78) { const ele = _makeAnimal('#64748B', '#F8FAFC', 1.75); ele.rotation.y = side > 0 ? -1.2 : 1.2; g.add(ele); }
      else g.add(_makeRiverWithBoat('#0D9488', '#6B4423'));
    } else if (propStyle === 'snow') {
      if (roll < 0.5) {
        const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 1.6, 8), stdMat('#5C3A21', 0.85, 0.05)); tr.position.y = 0.8;
        const c1 = new THREE.Mesh(new THREE.ConeGeometry(1.6, 2.8, 8), stdMat('#166534', 0.8, 0.05)); c1.position.y = 2.6;
        const cap = new THREE.Mesh(new THREE.ConeGeometry(1.15, 1.7, 8), stdMat('#F8FAFC', 0.7, 0.1)); cap.position.y = 3.6; g.add(tr, c1, cap);
      } else {
        const cab = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.4, 3.0), stdMat('#92400E', 0.8, 0.05)); cab.position.y = 1.2;
        const rf = new THREE.Mesh(new THREE.ConeGeometry(2.6, 1.7, 4), stdMat('#EFF6FF', 0.65, 0.1)); rf.rotation.y = Math.PI / 4; rf.position.y = 3.2; g.add(cab, rf);
      }
    } else if (propStyle === 'desert') {
      if (roll < 0.42) { const cam = _makeAnimal('#C28E4E', null, 1.4); cam.rotation.y = side > 0 ? -1.2 : 1.2; g.add(cam); }
      else {
        const tw = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.9, 6.2, 10), stdMat('#E8C59E', 0.8, 0.05)); tw.position.y = 3.1;
        const dm = new THREE.Mesh(new THREE.SphereGeometry(1.5, 10, 8), stdMat('#F59E0B', 0.5, 0.3)); dm.position.y = 6.3; g.add(tw, dm);
      }
    } else if (propStyle === 'kingdom') {
      if (roll < 0.6) {
        const tw = new THREE.Mesh(new THREE.BoxGeometry(3.4, 6.5, 3.4), stdMat('#E8C59E', 0.7, 0.15)); tw.position.y = 3.25;
        const dm = new THREE.Mesh(new THREE.SphereGeometry(1.65, 12, 10), stdMat('#F59E0B', 0.25, 0.75)); dm.position.y = 6.8; g.add(tw, dm);
      } else { const h = _makeAnimal('#F8FAFC', null, 1.35); h.rotation.y = side > 0 ? -1.2 : 1.2; g.add(h); }
    } else if (propStyle === 'ocean') {
      if (roll < 0.6) g.add(_makeRiverWithBoat('#0284C7', '#E2E8F0'));
      else {
        const lh = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.45, 7.8, 12), stdMat('#F8FAFC', 0.5, 0.15)); lh.position.y = 3.9;
        const bd = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.3, 1.8, 12), stdMat('#DC2626', 0.5, 0.15)); bd.position.y = 4.2;
        g.add(lh, bd);
      }
    } else if (propStyle === 'haunted') {
      const hv = new THREE.Mesh(new THREE.BoxGeometry(3.8, 5.2, 3.6), stdMat('#33264A', 0.8, 0.1)); hv.position.y = 2.6;
      const sp = new THREE.Mesh(new THREE.ConeGeometry(2.5, 3.2, 4), stdMat('#1E1630', 0.8, 0.1)); sp.rotation.y = Math.PI / 4; sp.position.y = 6.7;
      g.add(hv, sp);
    } else if (propStyle === 'volcano') {
      const cn = new THREE.Mesh(new THREE.ConeGeometry(3.4, 7.2, 10), stdMat('#332424', 0.9, 0.05)); cn.position.y = 3.6;
      const lv = new THREE.Mesh(new THREE.SphereGeometry(0.95, 8, 8), new THREE.MeshBasicMaterial({ color: 0xff4500 })); lv.position.y = 7.1; g.add(cn, lv);
    } else if (propStyle === 'cyber' || propStyle === 'robot') {
      const h = 7.5 + Math.random() * 8.5;
      const mat = new THREE.MeshStandardMaterial({ map: getBuildingTex(propStyle === 'cyber' ? '#1E293B' : '#475569', propStyle === 'cyber' ? '#38E8FF' : '#FACC15'), roughness: 0.45 });
      const b = new THREE.Mesh(new THREE.BoxGeometry(3.8, h, 3.8), mat); b.position.y = h * 0.5; g.add(b);
    } else {
      if (roll < 0.5) {
        const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 2.2, 0.65, 16), stdMat('#334155', 0.25, 0.85)); sh.position.y = 4.8;
        const ck = new THREE.Mesh(new THREE.SphereGeometry(0.9, 12, 10), stdMat('#38BDF8', 0.15, 0.8, '#38BDF8', 1.0)); ck.position.y = 5.2;
        const rg = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.12, 8, 22), new THREE.MeshBasicMaterial({ color: 0x34d399 })); rg.rotation.x = Math.PI / 2; rg.position.y = 4.8;
        g.add(sh, ck, rg);
      } else {
        const pl = new THREE.Mesh(new THREE.SphereGeometry(2.2, 12, 10), stdMat(propStyle === 'space' ? '#7C3AED' : '#10B981', 0.4, 0.3)); pl.position.y = 6.0;
        const rg = new THREE.Mesh(new THREE.TorusGeometry(3.2, 0.16, 8, 20), stdMat('#FFD166', 0.4, 0.5)); rg.rotation.x = 1.2; rg.position.y = 6.0;
        g.add(pl, rg);
      }
    }
    return g;
  }

  global.AstraTextures = {
    getRoadTexture,
    getSkyTexture,
    getShadowTexture,
    createContactShadow,
    buildHeroMesh,
    buildVehicleMesh,
    buildWeaponProjectileMesh,
    buildBombProjectileMesh,
    buildHeroAttackMesh,
    buildSkyRampMesh,
    buildPickupMesh,
    buildGoldBarMesh,
    buildObstacleMesh,
    buildVillainMesh,
    buildBossMesh,
    buildWorldProp
  };
})(window);
