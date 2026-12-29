/* ==========================================================================
   VARNOVYA: ASTRAGUARD v3 — PRO 3D HUMANOID, LIVING WORLDS & ATTACK BUILDER
   Sculpted Humanoid Heroes, Real 3D Power Projectiles, Unique Pickups
   (Trishul, Magnet, Kavach, Jetpack, Gold Bars) & 15 Living Environments
   ========================================================================== */

(function (global) {
  'use strict';

  const textureCache = {};
  const matCache = {};
  let cachedShadowTex = null;

  function makeCanvas(w, h) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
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

  /* ---------------- CONTACT SHADOW ---------------- */
  function getShadowTexture() {
    if (cachedShadowTex) return cachedShadowTex;
    const c = makeCanvas(128, 128);
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(64, 64, 10, 64, 64, 60);
    g.addColorStop(0, 'rgba(0,0,0,0.68)');
    g.addColorStop(0.55, 'rgba(0,0,0,0.3)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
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

  /* ---------------- HD PROCEDURAL ROAD TEXTURES ---------------- */
  function getRoadTexture(roadCfg) {
    const key = 'road_' + roadCfg.textureType + '_' + roadCfg.primary;
    if (textureCache[key]) return textureCache[key];

    const c = makeCanvas(512, 512);
    const ctx = c.getContext('2d');
    const t = roadCfg.textureType;

    // Base road fill
    ctx.fillStyle = roadCfg.primary;
    ctx.fillRect(0, 0, 512, 512);

    // Side curbs / natural shoulders
    ctx.fillStyle = roadCfg.shoulderColor;
    ctx.fillRect(0, 0, 52, 512);
    ctx.fillRect(460, 0, 52, 512);

    // Subtle curb border edge
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.fillRect(50, 0, 6, 512);
    ctx.fillRect(456, 0, 6, 512);

    // Realistic road grain & texture noise
    for (let i = 0; i < 2000; i++) {
      const x = 52 + Math.random() * 408;
      const y = Math.random() * 512;
      const sz = 1 + Math.random() * 3.2;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(0,0,0,0.12)' : 'rgba(255,255,255,0.08)';
      ctx.fillRect(x, y, sz, sz);
    }

    // World-specific surface detailing
    if (t === 'dirt_village' || t === 'jungle_mud' || t === 'stone_trail' || t === 'haunted_dirt') {
      // Wheel ruts, pebbles & grass tufts on shoulder
      ctx.fillStyle = roadCfg.secondary;
      ctx.globalAlpha = 0.36;
      [136, 256, 376].forEach((cx) => ctx.fillRect(cx - 28, 0, 56, 512));
      ctx.globalAlpha = 1;
      for (let i = 0; i < 140; i++) {
        ctx.fillStyle = i % 2 === 0 ? 'rgba(0,0,0,0.22)' : 'rgba(255,255,255,0.15)';
        ctx.beginPath();
        ctx.arc(58 + Math.random() * 396, Math.random() * 512, 2 + Math.random() * 4, 0, Math.PI * 2);
        ctx.fill();
      }
      // Natural grass / moss blades on shoulders
      for (let i = 0; i < 180; i++) {
        ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.18)';
        const sx = i % 2 === 0 ? Math.random() * 46 : 464 + Math.random() * 46;
        ctx.fillRect(sx, Math.random() * 512, 3, 10);
      }
    } else if (t === 'royal_cobble' || t === 'lava_stone') {
      ctx.strokeStyle = t === 'lava_stone' ? 'rgba(255,95,20,0.45)' : 'rgba(0,0,0,0.28)';
      ctx.lineWidth = 2;
      for (let y = 0; y < 512; y += 32) {
        const off = (y / 32) % 2 === 0 ? 0 : 28;
        for (let x = 52; x < 460; x += 56) {
          ctx.strokeRect(x + off, y, 54, 30);
        }
      }
    } else if (t === 'cyber_grid' || t === 'space_highway' || t === 'alien_crystal' || t === 'metal_deck') {
      ctx.strokeStyle = roadCfg.lineColor;
      ctx.globalAlpha = 0.25;
      ctx.lineWidth = 2;
      for (let y = 0; y < 512; y += 64) {
        ctx.beginPath();
        ctx.moveTo(52, y);
        ctx.lineTo(460, y);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    // Crisp 3-Lane Divider Lines (Subway-Surfers clarity!)
    ctx.fillStyle = roadCfg.lineColor;
    ctx.globalAlpha = 0.78;
    [186, 326].forEach((lx) => {
      for (let y = 14; y < 512; y += 64) {
        ctx.fillRect(lx - 4, y, 8, 34);
      }
    });
    // Outer track trim lines
    ctx.fillRect(58, 0, 5, 512);
    ctx.fillRect(449, 0, 5, 512);
    ctx.globalAlpha = 1;

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(1, 18);
    textureCache[key] = tex;
    return tex;
  }

  /* ---------------- HD PROCEDURAL SKY TEXTURE ---------------- */
  function getSkyTexture(worldCfg) {
    const key = 'sky_' + worldCfg.id;
    if (textureCache[key]) return textureCache[key];

    const c = makeCanvas(512, 256);
    const ctx = c.getContext('2d');
    const L = worldCfg.lighting;

    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, L.skyTop);
    grad.addColorStop(0.62, L.skyHorizon);
    grad.addColorStop(1, L.fogColor);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 256);

    const style = worldCfg.road.propStyle;
    if (style === 'space' || style === 'alien' || style === 'cyber' || style === 'haunted') {
      // Starfield & Moon/Nebula
      for (let i = 0; i < 240; i++) {
        ctx.fillStyle = i % 5 === 0 ? '#A5F3FC' : '#FFFFFF';
        ctx.globalAlpha = 0.4 + Math.random() * 0.6;
        const r = 0.8 + Math.random() * 1.8;
        ctx.fillRect(Math.random() * 512, Math.random() * 165, r, r);
      }
      ctx.globalAlpha = 1;
      // Glowing Moon or Alien Planet in sky
      ctx.fillStyle = style === 'haunted' ? '#E9D5FF' : (style === 'alien' ? '#34D399' : '#E0F2FE');
      ctx.beginPath();
      ctx.arc(380, 72, 22, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Soft realistic sun glow & clouds
      const sg = ctx.createRadialGradient(256, 92, 6, 256, 92, 68);
      sg.addColorStop(0, 'rgba(255,250,220,0.92)');
      sg.addColorStop(0.4, 'rgba(255,230,170,0.38)');
      sg.addColorStop(1, 'rgba(255,230,170,0)');
      ctx.fillStyle = sg;
      ctx.fillRect(160, 10, 192, 160);

      ctx.fillStyle = 'rgba(255,255,255,0.28)';
      for (let i = 0; i < 14; i++) {
        const cx = Math.random() * 512;
        const cy = 28 + Math.random() * 88;
        ctx.beginPath();
        ctx.ellipse(cx, cy, 32 + Math.random() * 34, 8 + Math.random() * 8, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const tex = new THREE.CanvasTexture(c);
    textureCache[key] = tex;
    return tex;
  }

  /* ---------------- SCULPTED HUMANOID 3D HERO BUILDER ---------------- */
  function buildHeroMesh(heroData) {
    const v = heroData.visual;
    const slim = !!v.slim;
    const root = new THREE.Group();
    const body = new THREE.Group();
    root.add(body);

    const suitMat = stdMat(v.suitPrimary, 0.42, 0.32);
    const accentMat = stdMat(v.suitSecondary, 0.28, 0.65, v.suitSecondary, 0.18);
    const skinMat = stdMat(v.skin, 0.62, 0.05);
    const hairMat = stdMat(v.hair, 0.72, 0.05);
    const bootMat = stdMat(v.boots, 0.45, 0.25);

    const torsoW = slim ? 0.34 : 0.44;
    const hipW = slim ? 0.27 : 0.32;

    // 1. Pelvis / Belt
    const pelvis = new THREE.Mesh(new THREE.CylinderGeometry(hipW, hipW * 0.9, 0.24, 12), suitMat);
    pelvis.position.y = 0.88;
    body.add(pelvis);

    const belt = new THREE.Mesh(new THREE.CylinderGeometry(hipW + 0.025, hipW + 0.025, 0.09, 12), accentMat);
    belt.position.y = 0.99;
    body.add(belt);

    // 2. Sculpted Athletic Torso (Chest + Abs taper)
    const chest = new THREE.Group();
    chest.position.y = 1.02;
    body.add(chest);

    const lowerTorso = new THREE.Mesh(new THREE.CylinderGeometry(torsoW * 0.82, hipW, 0.26, 12), suitMat);
    lowerTorso.position.y = 0.12;
    chest.add(lowerTorso);

    const upperChest = new THREE.Mesh(new THREE.CylinderGeometry(torsoW, torsoW * 0.8, 0.36, 12), suitMat);
    upperChest.scale.set(1.08, 1, 0.72);
    upperChest.position.y = 0.4;
    chest.add(upperChest);

    // Chest Armor Emblem (glowing core)
    const emblem = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.11, 0),
      stdMat(heroData.powerColor, 0.2, 0.6, heroData.powerColor, 0.85)
    );
    emblem.scale.set(1, 1.2, 0.4);
    emblem.position.set(0, 0.42, -torsoW * 0.66);
    chest.add(emblem);

    // Shoulder Pads
    [-1, 1].forEach((side) => {
      const pad = new THREE.Mesh(new THREE.SphereGeometry(slim ? 0.14 : 0.18, 10, 8), accentMat);
      pad.position.set(side * (torsoW + 0.06), 0.52, 0);
      chest.add(pad);
    });

    // 3. Neck & Sculpted Human Head
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.14, 10), skinMat);
    neck.position.y = 0.63;
    chest.add(neck);

    const head = new THREE.Group();
    head.position.y = 0.83;
    chest.add(head);

    const skull = new THREE.Mesh(new THREE.SphereGeometry(0.21, 14, 12), v.accessory === 'tech_helmet' ? suitMat : skinMat);
    skull.scale.set(0.92, 1.06, 0.98);
    head.add(skull);

    // Hair / Helmet crest
    if (v.accessory === 'tech_helmet') {
      const faceplate = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.12, 0.1), accentMat);
      faceplate.position.set(0, 0.0, -0.17);
      head.add(faceplate);
      const visor = new THREE.Mesh(
        new THREE.BoxGeometry(0.2, 0.05, 0.06),
        stdMat('#38BDF8', 0.1, 0.8, '#38BDF8', 1.2)
      );
      visor.position.set(0, 0.03, -0.2);
      head.add(visor);
    } else {
      const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.222, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.62), hairMat);
      hairCap.position.y = 0.03;
      head.add(hairCap);
      // Long hair back flow for slim heroes
      if (slim) {
        const backHair = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.42, 8), hairMat);
        backHair.position.set(0, -0.12, 0.14);
        backHair.rotation.x = 0.25;
        head.add(backHair);
      }
      // Hero glowing eyes (visible in showcase)
      [-0.065, 0.065].forEach((ex) => {
        const eye = new THREE.Mesh(
          new THREE.SphereGeometry(0.025, 6, 6),
          stdMat('#FFFFFF', 0.2, 0.1, heroData.powerColor, 0.6)
        );
        eye.position.set(ex, 0.02, -0.19);
        head.add(eye);
      });
    }

    // 4. Sculpted Articulated Arms (Upper Arm + Forearm + Glove/Hand)
    function makeArm(side) {
      const armPivot = new THREE.Group();
      armPivot.position.set(side * (torsoW + 0.09), 0.5, 0);
      const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.075, 0.34, 10), suitMat);
      upper.position.y = -0.17;
      const fore = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.065, 0.32, 10), v.accessory === 'heavy_fists' ? skinMat : accentMat);
      fore.position.set(0, -0.45, -0.05);
      fore.rotation.x = -0.32;
      const fistSize = v.accessory === 'heavy_fists' ? 0.13 : 0.075;
      const fist = new THREE.Mesh(new THREE.SphereGeometry(fistSize, 8, 8), v.accessory === 'heavy_fists' ? skinMat : bootMat);
      fist.position.set(0, -0.6, -0.1);
      armPivot.add(upper, fore, fist);
      return armPivot;
    }

    const leftArm = makeArm(-1);
    const rightArm = makeArm(1);
    chest.add(leftArm, rightArm);

    // 5. Sculpted Articulated Legs (Thigh + Knee + Shin + Boot)
    function makeLeg(side) {
      const legPivot = new THREE.Group();
      legPivot.position.set(side * (hipW * 0.56), 0.82, 0);
      const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.092, 0.42, 10), suitMat);
      thigh.position.y = -0.21;
      const knee = new THREE.Group();
      knee.position.y = -0.42;
      const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.075, 0.36, 10), bootMat);
      shin.position.y = -0.18;
      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.1, 0.28), bootMat);
      foot.position.set(0, -0.37, -0.06);
      knee.add(shin, foot);
      legPivot.add(thigh, knee);
      return { legPivot, knee };
    }

    const L = makeLeg(-1);
    const R = makeLeg(1);
    body.add(L.legPivot, R.legPivot);

    // 6. Hero Signature Gear (Shield, Cape, Wings, Shell, Blades)
    let cape = null;
    let leftWing = null;
    let rightWing = null;

    if (v.cape) {
      cape = new THREE.Mesh(
        new THREE.BoxGeometry(0.66, 0.96, 0.04),
        stdMat(v.cape, 0.72, 0.05)
      );
      cape.position.set(0, 0.1, 0.26);
      cape.rotation.x = 0.28;
      chest.add(cape);
    }

    if (v.accessory === 'shield') {
      const shield = new THREE.Mesh(
        new THREE.CylinderGeometry(0.36, 0.36, 0.06, 18),
        stdMat('#D4A84B', 0.25, 0.85, '#FFD166', 0.28)
      );
      shield.rotation.z = Math.PI / 2;
      shield.position.set(-0.14, -0.44, -0.08);
      leftArm.add(shield);
    } else if (v.accessory === 'shell') {
      const shell = new THREE.Mesh(
        new THREE.SphereGeometry(0.46, 12, 10),
        stdMat('#2D5A36', 0.45, 0.3)
      );
      shell.scale.set(0.95, 1.18, 0.65);
      shell.position.set(0, 0.32, 0.28);
      chest.add(shell);
    } else if (v.accessory === 'twin_blades') {
      const bMat = stdMat('#38BDF8', 0.15, 0.7, '#38BDF8', 1.1);
      [leftArm, rightArm].forEach((arm) => {
        const blade = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.56, 6), bMat);
        blade.rotation.x = -Math.PI / 2;
        blade.position.set(0, -0.58, -0.34);
        arm.add(blade);
      });
    } else if (v.accessory === 'gold_wings' || v.accessory === 'crow_wings' || v.accessory === 'butterfly_wings') {
      const wCol = v.accessory === 'gold_wings' ? '#E5B43B' : (v.accessory === 'crow_wings' ? '#181822' : '#38BDF8');
      const wEm = v.accessory === 'butterfly_wings' ? '#EC4899' : (v.accessory === 'gold_wings' ? '#9A6E14' : '#3B0764');
      const wMat = stdMat(wCol, 0.38, 0.35, wEm, 0.42);
      const makeWing = (side) => {
        const wg = new THREE.Group();
        wg.position.set(side * 0.2, 0.44, 0.22);
        const mainPanel = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.46, 0.04), wMat);
        mainPanel.position.set(side * 0.44, 0.12, 0.05);
        mainPanel.rotation.z = side * 0.22;
        const lowerPanel = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.32, 0.04), wMat);
        lowerPanel.position.set(side * 0.32, -0.18, 0.06);
        lowerPanel.rotation.z = -side * 0.18;
        wg.add(mainPanel, lowerPanel);
        return wg;
      };
      leftWing = makeWing(-1);
      rightWing = makeWing(1);
      chest.add(leftWing, rightWing);
    }

    // 7. Dynamic Power & Pickup Auras Attached to Hero
    const auraRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.85, 0.05, 8, 28),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(heroData.powerColor), transparent: true, opacity: 0.0 })
    );
    auraRing.rotation.x = Math.PI / 2;
    auraRing.position.y = 0.2;
    root.add(auraRing);

    // Kavach Protective Bubble
    const kavachSphere = new THREE.Mesh(
      new THREE.SphereGeometry(1.18, 16, 12),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.0, wireframe: true })
    );
    kavachSphere.position.y = 1.05;
    root.add(kavachSphere);

    // Orbiting Divya Trishul Aura (hidden until Trishul pickup!)
    const trishulOrbit = new THREE.Group();
    trishulOrbit.position.y = 1.15;
    trishulOrbit.visible = false;
    const tMini = _createTrishulGeometryMesh(0.65);
    tMini.position.set(1.15, 0, 0);
    trishulOrbit.add(tMini);
    root.add(trishulOrbit);

    // Vayu Jetpack (hidden until Jetpack pickup!)
    const jetpack = new THREE.Group();
    jetpack.position.set(0, 0.32, 0.3);
    jetpack.visible = false;
    [-0.14, 0.14].forEach((jx) => {
      const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.44, 10), stdMat('#F97316', 0.3, 0.6));
      tank.position.x = jx;
      const flame = new THREE.Mesh(
        new THREE.ConeGeometry(0.11, 0.45, 8),
        new THREE.MeshBasicMaterial({ color: 0xffd166 })
      );
      flame.rotation.x = Math.PI;
      flame.position.set(jx, -0.4, 0);
      jetpack.add(tank, flame);
    });
    chest.add(jetpack);

    body.scale.setScalar(v.scale || 1.0);
    const shadow = createContactShadow(0.65, 0.55);
    root.add(shadow);

    return {
      group: root,
      parts: {
        body,
        chest,
        head,
        leftArm,
        rightArm,
        leftLeg: L.legPivot,
        rightLeg: R.legPivot,
        leftKnee: L.knee,
        rightKnee: R.knee,
        cape,
        leftWing,
        rightWing,
        auraRing,
        kavachSphere,
        trishulOrbit,
        jetpack,
        shadow
      }
    };
  }

  /* ---------------- REAL 3D HERO SIGNATURE ATTACK PROJECTILES ---------------- */
  function buildHeroAttackMesh(heroData) {
    const g = new THREE.Group();
    const type = heroData.powerType;
    const pCol = heroData.powerColor;
    const aCol = heroData.powerAccent;

    if (type === 'sonic_screech') {
      // Crow Man: Kaan-Faad Concentric Sonic Sound Waves + Flying Shadow Crows!
      for (let i = 0; i < 3; i++) {
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(0.55 + i * 0.32, 0.07, 8, 22),
          new THREE.MeshBasicMaterial({ color: new THREE.Color(i % 2 === 0 ? pCol : aCol), transparent: true, opacity: 0.9 - i * 0.2 })
        );
        ring.position.z = -i * 0.55;
        g.add(ring);
      }
      // 2 Dark Shadow Crows swooping forward
      [-0.75, 0.75].forEach((cx) => {
        const crow = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.55, 5), stdMat('#111118', 0.4, 0.2, '#7C3AED', 0.8));
        crow.rotation.x = -Math.PI / 2;
        crow.position.set(cx, 0.35, -0.4);
        const wing = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.04, 0.22), stdMat('#181822', 0.5, 0.2, '#A855F7', 0.5));
        wing.position.set(cx, 0.38, -0.4);
        g.add(crow, wing);
      });
    } else if (type === 'shield_throw') {
      // Commander Veer: Blazing Spinning Golden Shield
      const disc = new THREE.Mesh(
        new THREE.CylinderGeometry(0.72, 0.72, 0.12, 20),
        stdMat('#D4A84B', 0.2, 0.85, '#FFD166', 0.9)
      );
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.88, 0.06, 8, 24),
        new THREE.MeshBasicMaterial({ color: 0xffd166 })
      );
      ring.rotation.x = Math.PI / 2;
      g.add(disc, ring);
    } else if (type === 'ground_smash') {
      // Raktkaal: Wide Fiery Crimson Shockwave Wave
      const wave = new THREE.Mesh(
        new THREE.TorusGeometry(1.15, 0.18, 8, 20, Math.PI),
        stdMat('#EF233C', 0.2, 0.4, '#FF4500', 1.2)
      );
      wave.rotation.x = Math.PI / 2;
      wave.position.y = -0.5;
      g.add(wave);
    } else if (type === 'feather_storm') {
      // Garud Man: Triple Golden Razor Feathers
      [-0.65, 0, 0.65].forEach((fx) => {
        const feather = new THREE.Mesh(
          new THREE.ConeGeometry(0.16, 1.15, 6),
          stdMat('#F4C430', 0.2, 0.7, '#FFF3B0', 1.0)
        );
        feather.rotation.x = -Math.PI / 2;
        feather.position.set(fx, 0, -Math.abs(fx) * 0.3);
        g.add(feather);
      });
    } else if (type === 'plasma_slash') {
      // Blue Shadow: Electric Cross-Slash Blades
      [-0.55, 0.55].forEach((rot) => {
        const arc = new THREE.Mesh(
          new THREE.BoxGeometry(1.65, 0.14, 0.22),
          new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
        );
        arc.rotation.z = rot;
        g.add(arc);
      });
    } else if (type === 'shell_spin') {
      // Turtle Man: Giant Spinning Vajra Shell + Vortex
      const shell = new THREE.Mesh(
        new THREE.CylinderGeometry(0.76, 0.84, 0.42, 14),
        stdMat('#2EC4B6', 0.3, 0.5, '#2EC4B6', 0.8)
      );
      const trim = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.08, 8, 20), stdMat('#FFD166', 0.2, 0.8, '#FFD166', 0.9));
      trim.rotation.x = Math.PI / 2;
      g.add(shell, trim);
    } else if (type === 'quantum_laser') {
      // Chinta Man: Twin High-Energy Laser Beams
      [-0.35, 0.35].forEach((lx) => {
        const beam = new THREE.Mesh(
          new THREE.CylinderGeometry(0.1, 0.1, 2.2, 8),
          new THREE.MeshBasicMaterial({ color: 0xff3b30 })
        );
        beam.rotation.x = Math.PI / 2;
        beam.position.x = lx;
        g.add(beam);
      });
    } else {
      // Fly Girl: Prism Wing Sonic Crescent
      const crescent = new THREE.Mesh(
        new THREE.TorusGeometry(0.95, 0.11, 8, 20, Math.PI),
        new THREE.MeshBasicMaterial({ color: 0xec4899 })
      );
      const inner = new THREE.Mesh(
        new THREE.TorusGeometry(0.68, 0.07, 8, 20, Math.PI),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
      );
      crescent.rotation.x = Math.PI / 2;
      inner.rotation.x = Math.PI / 2;
      g.add(crescent, inner);
    }

    return g;
  }

  /* ---------------- UNIQUE PICKUPS & TREASURE (TRISHUL, GOLD BARS) ---------------- */
  function _createTrishulGeometryMesh(scaleVal) {
    const g = new THREE.Group();
    const goldMat = stdMat('#FFD700', 0.18, 0.88, '#FFA500', 0.95);
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.55, 8), goldMat);
    const midProng = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.56, 6), goldMat);
    midProng.position.y = 1.02;
    const cross = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.08, 0.08), goldMat);
    cross.position.y = 0.65;
    [-0.28, 0.28].forEach((px) => {
      const sideProng = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.44, 6), goldMat);
      sideProng.position.set(px, 0.88, 0);
      sideProng.rotation.z = px > 0 ? -0.22 : 0.22;
      g.add(sideProng);
    });
    g.add(shaft, midProng, cross);
    if (scaleVal) g.scale.setScalar(scaleVal);
    return g;
  }

  function buildPickupMesh(pickupId) {
    const g = new THREE.Group();
    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(0.62, 0.04, 8, 22),
      new THREE.MeshBasicMaterial({ color: pickupId === 'trishul' ? 0xffd700 : 0x38bdf8 })
    );
    g.add(halo);

    if (pickupId === 'trishul') {
      g.add(_createTrishulGeometryMesh(0.75));
    } else if (pickupId === 'magnet') {
      const u = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.1, 8, 16, Math.PI), stdMat('#EF4444', 0.3, 0.6, '#EF4444', 0.5));
      u.rotation.z = Math.PI;
      const t1 = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.18, 0.18), stdMat('#E5E7EB', 0.2, 0.8));
      t1.position.set(-0.32, 0.05, 0);
      const t2 = t1.clone();
      t2.position.x = 0.32;
      g.add(u, t1, t2);
    } else if (pickupId === 'kavach') {
      const shield = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 1), stdMat('#38BDF8', 0.2, 0.7, '#38BDF8', 0.8));
      shield.scale.set(0.85, 1.15, 0.45);
      g.add(shield);
    } else if (pickupId === 'jetpack') {
      [-0.16, 0.16].forEach((x) => {
        const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.56, 10), stdMat('#F97316', 0.25, 0.7, '#F97316', 0.5));
        tube.position.x = x;
        g.add(tube);
      });
    } else {
      // 2X Sona Shakti Gem
      const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.44, 0), stdMat('#A855F7', 0.15, 0.8, '#D8B4FE', 0.9));
      g.add(gem);
    }
    return g;
  }

  function buildGoldBarMesh() {
    const g = new THREE.Group();
    const bar = new THREE.Mesh(
      new THREE.BoxGeometry(0.68, 0.28, 0.38),
      stdMat('#FFD700', 0.18, 0.9, '#FFA500', 0.48)
    );
    const sparkle = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.16, 0),
      new THREE.MeshBasicMaterial({ color: 0xfff8dc })
    );
    sparkle.position.y = 0.3;
    g.add(bar, sparkle);
    return g;
  }

  /* ---------------- WORLD-THEMED 3D OBSTACLES (SUBWAY-SURFERS FEEL) ---------------- */
  function buildObstacleMesh(kind, worldCfg) {
    const g = new THREE.Group();
    const style = worldCfg.road.propStyle;

    if (kind === 'low') {
      // Jumpable barricade / wooden fence / stone log
      const barCol = (style === 'village' || style === 'stoneage' || style === 'jungle') ? '#784E2C' : '#EAB308';
      const bar = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.82, 0.58), stdMat(barCol, 0.55, 0.25));
      bar.position.y = 0.44;
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.18, 0.18, 0.62), stdMat('#DC2626', 0.4, 0.2));
      stripe.position.y = 0.62;
      g.add(bar, stripe);
    } else if (kind === 'high') {
      // Slide-under overhead gate / bridge beam / laser barrier
      const postMat = stdMat('#475569', 0.4, 0.5);
      const pL = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 2.55, 8), postMat);
      pL.position.set(-1.05, 1.28, 0);
      const pR = pL.clone();
      pR.position.x = 1.05;
      const isSciFi = style === 'cyber' || style === 'space' || style === 'alien' || style === 'robot';
      const beam = new THREE.Mesh(
        new THREE.BoxGeometry(2.3, 0.72, 0.55),
        stdMat(isSciFi ? '#06B6D4' : '#B91C1C', 0.35, 0.4, isSciFi ? '#38BDF8' : '', isSciFi ? 0.8 : 0)
      );
      beam.position.y = 2.15;
      g.add(pL, pR, beam);
    } else {
      // Tall full-lane blocker: City Bus / Village Bullock Cart / Stone Boulder / Space Pod!
      if (style === 'city' || style === 'town' || style === 'ocean' || style === 'cyber') {
        const busCol = style === 'cyber' ? '#1E1B4B' : (style === 'town' ? '#EAB308' : '#2563EB');
        const body = new THREE.Mesh(new THREE.BoxGeometry(2.1, 2.25, 4.4), stdMat(busCol, 0.35, 0.45));
        body.position.y = 1.32;
        const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.75, 0.1), stdMat('#93C5FD', 0.15, 0.8, '#38BDF8', 0.35));
        windshield.position.set(0, 1.72, 2.22);
        const hl1 = new THREE.Mesh(new THREE.SphereGeometry(0.15, 8, 8), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
        hl1.position.set(-0.68, 0.78, 2.22);
        const hl2 = hl1.clone();
        hl2.position.x = 0.68;
        g.add(body, windshield, hl1, hl2);
      } else if (style === 'stoneage' || style === 'volcano' || style === 'snow') {
        const rockCol = style === 'snow' ? '#BAE6FD' : (style === 'volcano' ? '#291D1D' : '#6B5B4D');
        const boulder = new THREE.Mesh(new THREE.DodecahedronGeometry(1.22, 1), stdMat(rockCol, 0.85, 0.1));
        boulder.scale.set(1.0, 1.15, 1.0);
        boulder.position.y = 1.18;
        g.add(boulder);
      } else if (style === 'space' || style === 'alien') {
        const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 1.05, 2.35, 10), stdMat('#312E81', 0.25, 0.75, '#38BDF8', 0.5));
        pod.position.y = 1.2;
        const ring = new THREE.Mesh(new THREE.TorusGeometry(1.08, 0.1, 8, 18), stdMat('#34D399', 0.2, 0.6, '#34D399', 0.9));
        ring.rotation.x = Math.PI / 2;
        ring.position.y = 1.2;
        g.add(pod, ring);
      } else {
        // Village / Jungle / Desert / Kingdom Wooden Cart / Crate Stack
        const cart = new THREE.Mesh(new THREE.BoxGeometry(2.0, 1.55, 2.8), stdMat('#7C4D2B', 0.78, 0.08));
        cart.position.y = 1.08;
        const hay = new THREE.Mesh(new THREE.CylinderGeometry(0.88, 0.98, 0.85, 8), stdMat('#D4A84B', 0.9, 0.0));
        hay.position.y = 2.05;
        g.add(cart, hay);
      }
    }

    g.add(createContactShadow(1.05, 1.2));
    return g;
  }

  /* ---------------- SCULPTED 3D ALIENS & VILLAINS ---------------- */
  function buildVillainMesh(vData, worldCfg) {
    const g = new THREE.Group();
    const mainMat = stdMat(vData.color, 0.38, 0.38);
    const accMat = stdMat(vData.accent, 0.25, 0.6, vData.accent, 0.55);

    if (vData.attackType === 'rolling_boulder' || vData.attackType === 'pumpkin_roll') {
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(1.05, 1), mainMat);
      rock.position.y = 1.1;
      g.add(rock);
    } else if (vData.attackType === 'sky_dive' || vData.attackType === 'gravity_pull') {
      // Hovering Alien UFO Saucer / Attack Drone!
      const saucer = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 1.15, 0.42, 16), mainMat);
      saucer.position.y = 2.15;
      const dome = new THREE.Mesh(new THREE.SphereGeometry(0.52, 12, 10), accMat);
      dome.position.y = 2.38;
      const beam = new THREE.Mesh(
        new THREE.ConeGeometry(0.85, 1.7, 12, 1, true),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(vData.color), transparent: true, opacity: 0.28, side: THREE.DoubleSide })
      );
      beam.position.y = 1.15;
      g.add(saucer, dome, beam);
    } else if (vData.isAlien) {
      // Sculpted Alien Invader (Armor, Big Alien Head, Glowing Eyes, Antennae & Blaster)
      const legs = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.26, 0.85, 8), accMat);
      legs.position.y = 0.45;
      const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.32, 0.82, 10), mainMat);
      torso.position.y = 1.2;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 10), stdMat('#39FF14', 0.35, 0.2, '#16A34A', 0.45));
      head.scale.set(0.95, 1.22, 1.0);
      head.position.y = 1.9;
      [-0.14, 0.14].forEach((ex) => {
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), new THREE.MeshBasicMaterial({ color: 0xff1122 }));
        eye.position.set(ex, 1.92, 0.3);
        const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.35, 6), accMat);
        ant.position.set(ex * 1.4, 2.32, 0);
        ant.rotation.z = ex > 0 ? -0.3 : 0.3;
        g.add(eye, ant);
      });
      const blaster = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 0.72, 8), accMat);
      blaster.rotation.x = Math.PI / 2;
      blaster.position.set(0.54, 1.25, 0.42);
      g.add(legs, torso, head, blaster);
    } else {
      // Sculpted Charging Beast (Bull / Shadow Knight)
      const body = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.85, 1.65), mainMat);
      body.position.y = 0.95;
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.56, 0.62), mainMat);
      head.position.set(0, 1.25, 0.95);
      [-0.32, 0.32].forEach((hx) => {
        const horn = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.45, 6), accMat);
        horn.position.set(hx, 1.56, 1.05);
        horn.rotation.z = hx > 0 ? -0.5 : 0.5;
        g.add(horn);
      });
      g.add(body, head);
    }

    g.add(createContactShadow(0.95, 0.95));
    return g;
  }

  /* ---------------- IMMORTAL BOSS MWOSA ---------------- */
  function buildBossMesh(bossData) {
    const g = new THREE.Group();
    const darkMat = stdMat(bossData.color, 0.32, 0.68);
    const goldMat = stdMat(bossData.armorColor, 0.24, 0.82, '#D4A84B', 0.35);
    const eyeMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(bossData.eyeColor) });

    const torso = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 0.9, 2.5, 12), darkMat);
    torso.position.y = 2.4;
    const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.55, 0), eyeMat);
    core.position.set(0, 2.5, 1.2);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.75, 12, 10), darkMat);
    head.position.y = 4.25;

    [-0.25, 0.25].forEach((ex) => {
      const eye = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.12, 0.12), eyeMat);
      eye.position.set(ex, 4.3, 0.68);
      const horn = new THREE.Mesh(new THREE.ConeGeometry(0.22, 1.35, 8), goldMat);
      horn.position.set(ex * 3.1, 4.95, 0);
      horn.rotation.z = ex > 0 ? -0.52 : 0.52;
      const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.75, 10, 8), goldMat);
      shoulder.position.set(ex * 6.8, 3.35, 0);
      g.add(eye, horn, shoulder);
    });

    g.add(torso, core, head);
    return g;
  }

  /* ---------------- LIVING WORLD ENVIRONMENT PROPS (15 WORLDS!) ---------------- */
  function _makeTree(trunkCol, leafCol, scaleVal) {
    const t = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.34, 2.4, 8), stdMat(trunkCol || '#6B4423', 0.85, 0.05));
    trunk.position.y = 1.2;
    const crown1 = new THREE.Mesh(new THREE.DodecahedronGeometry(1.35, 1), stdMat(leafCol || '#2E7D32', 0.8, 0.05));
    crown1.position.y = 2.95;
    const crown2 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.95, 1), stdMat(leafCol || '#388E3C', 0.8, 0.05));
    crown2.position.set(0.65, 2.45, 0.35);
    t.add(trunk, crown1, crown2);
    if (scaleVal) t.scale.setScalar(scaleVal);
    return t;
  }

  function _makeAnimal(bodyCol, hornCol, scaleVal) {
    const a = new THREE.Group();
    const mat = stdMat(bodyCol || '#EAE0D5', 0.75, 0.05);
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.65, 1.38), mat);
    body.position.y = 0.88;
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.4, 0.48), mat);
    head.position.set(0, 1.12, 0.82);
    [[-0.24, -0.45], [0.24, -0.45], [-0.24, 0.45], [0.24, 0.45]].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.07, 0.62, 6), mat);
      leg.position.set(lx, 0.31, lz);
      a.add(leg);
    });
    if (hornCol) {
      [-0.18, 0.18].forEach((hx) => {
        const h = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.32, 6), stdMat(hornCol, 0.5, 0.1));
        h.position.set(hx, 1.38, 0.88);
        h.rotation.z = hx > 0 ? -0.4 : 0.4;
        a.add(h);
      });
    }
    a.add(body, head);
    if (scaleVal) a.scale.setScalar(scaleVal);
    return a;
  }

  function _makeRiverWithBoat(waterCol, boatCol) {
    const g = new THREE.Group();
    const water = new THREE.Mesh(
      new THREE.PlaneGeometry(7.2, 12.5),
      stdMat(waterCol || '#1D84B5', 0.18, 0.45, '#0EA5E9', 0.2)
    );
    water.rotation.x = -Math.PI / 2;
    water.position.y = 0.06;
    // Wooden Boat (Naav) floating on river/pond
    const hull = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.42, 2.75), stdMat(boatCol || '#7C4A21', 0.72, 0.08));
    hull.position.set(0, 0.26, 0);
    const prow = new THREE.Mesh(new THREE.ConeGeometry(0.58, 0.85, 4), stdMat(boatCol || '#7C4A21', 0.72, 0.08));
    prow.rotation.x = Math.PI / 2;
    prow.position.set(0, 0.28, 1.72);
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.65, 6), stdMat('#5C3A21', 0.8, 0.05));
    mast.position.set(0, 1.05, 0);
    const sail = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 1.15), stdMat('#F8FAFC', 0.8, 0.0));
    sail.position.set(0.45, 1.2, 0);
    g.add(water, hull, prow, mast, sail);
    return g;
  }

  function buildWorldProp(propStyle, side) {
    const g = new THREE.Group();
    const roll = Math.random();

    if (propStyle === 'village') {
      if (roll < 0.34) {
        // Indian Village Mud Hut (Jhopdi with thatched roof & warm glowing door)
        const walls = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.3, 3.0), stdMat('#D9B99B', 0.88, 0.04));
        walls.position.y = 1.15;
        const roof = new THREE.Mesh(new THREE.ConeGeometry(2.65, 1.75, 4), stdMat('#9E6B30', 0.92, 0.02));
        roof.rotation.y = Math.PI / 4;
        roof.position.y = 3.12;
        const door = new THREE.Mesh(new THREE.BoxGeometry(0.85, 1.4, 0.12), stdMat('#4A2C14', 0.75, 0.05, '#F59E0B', 0.3));
        door.position.set(side > 0 ? -1.62 : 1.62, 0.7, 0);
        door.rotation.y = Math.PI / 2;
        g.add(walls, roof, door);
      } else if (roll < 0.56) {
        // Village River/Pond + Wooden Naav!
        g.add(_makeRiverWithBoat('#1D84B5', '#7C4A21'));
      } else if (roll < 0.78) {
        // Grazing Village Cow / Bull + Neem Tree
        const cow = _makeAnimal(Math.random() < 0.5 ? '#F5EFE6' : '#6B4423', '#D4A84B', 1.1);
        cow.rotation.y = side > 0 ? -1.2 : 1.2;
        const tree = _makeTree('#6B4423', '#2E7D32', 1.15);
        tree.position.set(side * 2.2, 0, -1.5);
        g.add(cow, tree);
      } else {
        // Pucca Village Brick House + Tree
        const house = new THREE.Mesh(new THREE.BoxGeometry(3.6, 3.1, 3.4), stdMat('#E8D3B9', 0.78, 0.05));
        house.position.y = 1.55;
        const trim = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.35, 3.6), stdMat('#B45309', 0.7, 0.1));
        trim.position.y = 3.2;
        g.add(house, trim);
      }
    } else if (propStyle === 'town') {
      if (roll < 0.48) {
        // Desi Bazaar Shop with striped awning
        const shop = new THREE.Mesh(new THREE.BoxGeometry(3.6, 3.6, 3.4), stdMat(Math.random() < 0.5 ? '#E2C290' : '#CBD5E1', 0.72, 0.08));
        shop.position.y = 1.8;
        const awning = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.18, 3.2), stdMat('#DC2626', 0.6, 0.1));
        awning.position.set(side > 0 ? -2.2 : 2.2, 2.2, 0);
        awning.rotation.z = side > 0 ? 0.35 : -0.35;
        const board = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.72, 2.8), stdMat('#FACC15', 0.4, 0.2, '#F59E0B', 0.35));
        board.position.set(side > 0 ? -1.85 : 1.85, 3.1, 0);
        g.add(shop, awning, board);
      } else if (roll < 0.76) {
        // Parked Yellow-Green Desi Auto Rickshaw
        const base = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.9, 2.3), stdMat('#16A34A', 0.45, 0.3));
        base.position.y = 0.65;
        const top = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.85, 1.9), stdMat('#FACC15', 0.4, 0.25));
        top.position.y = 1.48;
        g.add(base, top);
      } else {
        g.add(_makeTree('#5C4033', '#388E3C', 1.1));
      }
    } else if (propStyle === 'city') {
      if (roll < 0.58) {
        // Tall Modern Skyscraper with glowing glass bands
        const h = 8.5 + Math.random() * 9.5;
        const bldg = new THREE.Mesh(new THREE.BoxGeometry(4.2, h, 4.2), stdMat(Math.random() < 0.5 ? '#334155' : '#475569', 0.35, 0.55));
        bldg.position.y = h * 0.5;
        for (let wy = 2.0; wy < h - 1.2; wy += 2.1) {
          const band = new THREE.Mesh(new THREE.BoxGeometry(4.3, 0.55, 4.3), stdMat('#93C5FD', 0.15, 0.85, '#60A5FA', 0.45));
          band.position.y = wy;
          g.add(band);
        }
        g.add(bldg);
      } else if (roll < 0.84) {
        // Big City Car / SUV on side service lane
        const carCol = ['#DC2626', '#2563EB', '#F8FAFC', '#111827'][Math.floor(Math.random() * 4)];
        const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.85, 3.8), stdMat(carCol, 0.3, 0.6));
        chassis.position.y = 0.62;
        const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.72, 2.0), stdMat('#93C5FD', 0.15, 0.85));
        cabin.position.set(0, 1.35, -0.2);
        g.add(chassis, cabin);
      } else {
        // Tall Highway Street Lamp
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 6.2, 8), stdMat('#64748B', 0.4, 0.6));
        pole.position.y = 3.1;
        const arm = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.14, 0.14), stdMat('#64748B', 0.4, 0.6));
        arm.position.set(side > 0 ? -1.0 : 1.0, 6.1, 0);
        const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.18, 0.35), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
        lamp.position.set(side > 0 ? -1.9 : 1.9, 5.95, 0);
        g.add(pole, arm, lamp);
      }
    } else if (propStyle === 'stoneage') {
      if (roll < 0.3) {
        // Giant Stone Bridge Arch / Ruined Megalith!
        const p1 = new THREE.Mesh(new THREE.BoxGeometry(1.1, 4.4, 1.2), stdMat('#7A6A58', 0.9, 0.05));
        p1.position.set(-1.3, 2.2, 0);
        const p2 = p1.clone();
        p2.position.x = 1.3;
        const top = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.0, 1.5), stdMat('#6B5B4D', 0.9, 0.05));
        top.position.y = 4.6;
        g.add(p1, p2, top);
      } else if (roll < 0.56) {
        // Prehistoric Giant Mammoth / Beast!
        const beast = _makeAnimal('#5C4033', '#F5F5DC', 1.85);
        beast.rotation.y = side > 0 ? -1.1 : 1.1;
        g.add(beast);
      } else if (roll < 0.78) {
        // Prehistoric River & Wooden Log Boat (Naav)
        g.add(_makeRiverWithBoat('#2B7A78', '#5C3A21'));
      } else {
        // Broken Boulders + Campfire
        const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(1.8, 1), stdMat('#7E6A56', 0.92, 0.04));
        rock.position.y = 1.35;
        const fire = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.25, 6), new THREE.MeshBasicMaterial({ color: 0xf97316 }));
        fire.position.set(side > 0 ? -1.6 : 1.6, 0.65, 1.2);
        g.add(rock, fire);
      }
    } else if (propStyle === 'jungle') {
      if (roll < 0.45) {
        g.add(_makeTree('#4E342E', '#1B5E20', 1.65));
      } else if (roll < 0.72) {
        // Sculpted Jungle Elephant!
        const ele = _makeAnimal('#64748B', '#F8FAFC', 1.75);
        ele.rotation.y = side > 0 ? -1.2 : 1.2;
        g.add(ele);
      } else {
        g.add(_makeRiverWithBoat('#0D9488', '#6B4423'));
      }
    } else if (propStyle === 'snow') {
      if (roll < 0.45) {
        // Snow Pine Tree
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 1.6, 8), stdMat('#5C3A21', 0.85, 0.05));
        trunk.position.y = 0.8;
        const c1 = new THREE.Mesh(new THREE.ConeGeometry(1.6, 2.8, 8), stdMat('#1E4E3D', 0.8, 0.05));
        c1.position.y = 2.6;
        const snowCap = new THREE.Mesh(new THREE.ConeGeometry(1.15, 1.7, 8), stdMat('#F8FAFC', 0.7, 0.1));
        snowCap.position.y = 3.6;
        g.add(trunk, c1, snowCap);
      } else if (roll < 0.75) {
        // Mountain Wooden Cabin with Snow Roof
        const cabin = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.4, 3.0), stdMat('#7C4A21', 0.8, 0.05));
        cabin.position.y = 1.2;
        const roof = new THREE.Mesh(new THREE.ConeGeometry(2.6, 1.7, 4), stdMat('#EFF6FF', 0.65, 0.1));
        roof.rotation.y = Math.PI / 4;
        roof.position.y = 3.2;
        g.add(cabin, roof);
      } else {
        const yak = _makeAnimal('#334155', '#E2E8F0', 1.35);
        yak.rotation.y = side > 0 ? -1.1 : 1.1;
        g.add(yak);
      }
    } else if (propStyle === 'desert') {
      if (roll < 0.38) {
        // Desert Camel!
        const camel = _makeAnimal('#C28E4E', null, 1.4);
        const hump = new THREE.Mesh(new THREE.SphereGeometry(0.45, 8, 8), stdMat('#B88242', 0.8, 0.0));
        hump.position.y = 1.65;
        camel.add(hump);
        camel.rotation.y = side > 0 ? -1.2 : 1.2;
        g.add(camel);
      } else if (roll < 0.72) {
        // Rajasthan Sandstone Fort Tower (Qila)
        const tower = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.9, 6.2, 10), stdMat('#D4A373', 0.82, 0.05));
        tower.position.y = 3.1;
        const dome = new THREE.Mesh(new THREE.SphereGeometry(1.5, 10, 8), stdMat('#E9C46A', 0.6, 0.2));
        dome.position.y = 6.3;
        g.add(tower, dome);
      } else {
        g.add(_makeRiverWithBoat('#0EA5E9', '#8B5A2B'));
      }
    } else if (propStyle === 'kingdom') {
      if (roll < 0.55) {
        // Royal Palace Pillar + Golden Dome + Mashal Torch
        const tower = new THREE.Mesh(new THREE.BoxGeometry(3.4, 6.5, 3.4), stdMat('#B08968', 0.7, 0.15));
        tower.position.y = 3.25;
        const dome = new THREE.Mesh(new THREE.SphereGeometry(1.65, 12, 10), stdMat('#D4A84B', 0.25, 0.75));
        dome.position.y = 6.8;
        const flame = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.95, 6), new THREE.MeshBasicMaterial({ color: 0xf97316 }));
        flame.position.set(side > 0 ? -1.9 : 1.9, 3.4, 0);
        g.add(tower, dome, flame);
      } else {
        const horse = _makeAnimal('#F8FAFC', null, 1.35);
        horse.rotation.y = side > 0 ? -1.2 : 1.2;
        g.add(horse);
      }
    } else if (propStyle === 'ocean') {
      if (roll < 0.62) {
        g.add(_makeRiverWithBoat('#0284C7', '#E2E8F0'));
      } else {
        // Red & White Striped Lighthouse
        const lh = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.45, 7.8, 12), stdMat('#F8FAFC', 0.5, 0.15));
        lh.position.y = 3.9;
        const band = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.3, 1.8, 12), stdMat('#DC2626', 0.5, 0.15));
        band.position.y = 4.2;
        const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.7, 10, 8), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
        beacon.position.y = 8.1;
        g.add(lh, band, beacon);
      }
    } else if (propStyle === 'haunted') {
      if (roll < 0.5) {
        // Haunted Mansion Haveli
        const haveli = new THREE.Mesh(new THREE.BoxGeometry(3.8, 5.2, 3.6), stdMat('#272036', 0.8, 0.1));
        haveli.position.y = 2.6;
        const spire = new THREE.Mesh(new THREE.ConeGeometry(2.5, 3.2, 4), stdMat('#1A1426', 0.8, 0.1));
        spire.rotation.y = Math.PI / 4;
        spire.position.y = 6.7;
        const win = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.2, 0.15), new THREE.MeshBasicMaterial({ color: 0xa855f7 }));
        win.position.set(side > 0 ? -1.92 : 1.92, 3.0, 0);
        win.rotation.y = Math.PI / 2;
        g.add(haveli, spire, win);
      } else {
        g.add(_makeTree('#1F1929', '#3B2554', 1.4));
      }
    } else if (propStyle === 'volcano') {
      // Smoking Volcano Peak & Lava Glow
      const cone = new THREE.Mesh(new THREE.ConeGeometry(3.4, 7.2, 10), stdMat('#2C2020', 0.9, 0.05));
      cone.position.y = 3.6;
      const lava = new THREE.Mesh(new THREE.SphereGeometry(0.95, 8, 8), new THREE.MeshBasicMaterial({ color: 0xff4500 }));
      lava.position.y = 7.1;
      g.add(cone, lava);
    } else if (propStyle === 'cyber' || propStyle === 'robot') {
      // Cyber Neon Tower / Factory Crane + Hovering Car
      const h = 7.5 + Math.random() * 8.5;
      const col = propStyle === 'cyber' ? '#13182B' : '#374151';
      const glow = propStyle === 'cyber' ? '#06B6D4' : '#F59E0B';
      const bldg = new THREE.Mesh(new THREE.BoxGeometry(3.8, h, 3.8), stdMat(col, 0.35, 0.65));
      bldg.position.y = h * 0.5;
      const strip = new THREE.Mesh(new THREE.BoxGeometry(3.95, 0.4, 3.95), stdMat(glow, 0.2, 0.8, glow, 1.1));
      strip.position.y = h - 1.2;
      g.add(bldg, strip);
    } else if (propStyle === 'alien' || propStyle === 'space') {
      if (roll < 0.45) {
        // Hovering Alien Spaceship / Saucer!
        const ship = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 2.2, 0.65, 16), stdMat('#334155', 0.25, 0.85));
        ship.position.y = 4.6 + Math.random() * 2.5;
        const cockpit = new THREE.Mesh(new THREE.SphereGeometry(0.9, 12, 10), stdMat('#38BDF8', 0.15, 0.8, '#38BDF8', 1.0));
        cockpit.position.y = ship.position.y + 0.4;
        const ring = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.12, 8, 22), new THREE.MeshBasicMaterial({ color: 0x34d399 }));
        ring.rotation.x = Math.PI / 2;
        ring.position.y = ship.position.y;
        g.add(ship, cockpit, ring);
      } else if (roll < 0.78) {
        // Glowing Alien Crystal Spire / Floating Planet!
        if (propStyle === 'space') {
          const planet = new THREE.Mesh(new THREE.SphereGeometry(2.3, 14, 12), stdMat('#7C3AED', 0.5, 0.2, '#4C1D95', 0.45));
          planet.position.y = 6.2;
          const ring = new THREE.Mesh(new THREE.TorusGeometry(3.4, 0.18, 8, 24), stdMat('#FFD166', 0.4, 0.5));
          ring.rotation.x = 1.2;
          ring.position.y = 6.2;
          g.add(planet, ring);
        } else {
          const crys = new THREE.Mesh(new THREE.OctahedronGeometry(1.5, 0), stdMat('#10B981', 0.2, 0.5, '#34D399', 0.9));
          crys.scale.set(0.75, 2.5, 0.75);
          crys.position.y = 2.6;
          g.add(crys);
        }
      } else {
        // Friendly/Watching Alien Monolith + Floating Asteroid
        const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(1.6, 1), stdMat('#475569', 0.8, 0.2));
        rock.position.y = 3.2 + Math.random() * 2.5;
        g.add(rock);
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
    buildHeroAttackMesh,
    buildPickupMesh,
    buildGoldBarMesh,
    buildObstacleMesh,
    buildVillainMesh,
    buildBossMesh,
    buildWorldProp
  };
})(window);
