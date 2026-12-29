/* ==========================================================================
   VARNOVYA: ASTRAGUARD v2 — HD PROCEDURAL TEXTURES & SCULPTED 3D BUILDER
   Pure-JS realistic textures + non-boxy sculpted 3D heroes, villains & props
   ========================================================================== */

(function (global) {
  'use strict';

  const textureCache = {};
  let cachedShadowTex = null;

  function makeCanvas(w, h) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return c;
  }

  /* -------------------- CONTACT SHADOW TEXTURE -------------------- */
  function getShadowTexture() {
    if (cachedShadowTex) return cachedShadowTex;
    const c = makeCanvas(128, 128);
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(64, 64, 8, 64, 64, 60);
    g.addColorStop(0, 'rgba(0,0,0,0.62)');
    g.addColorStop(0.55, 'rgba(0,0,0,0.28)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(c);
    cachedShadowTex = tex;
    return tex;
  }

  function createContactShadow(radiusX, radiusZ) {
    const geo = new THREE.PlaneGeometry(radiusX * 2, radiusZ * 2);
    const mat = new THREE.MeshBasicMaterial({
      map: getShadowTexture(),
      transparent: true,
      depthWrite: false
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.y = 0.03;
    return mesh;
  }

  /* -------------------- HD PROCEDURAL ROAD TEXTURES -------------------- */
  function getRoadTexture(roadCfg) {
    const key = roadCfg.textureType + '_' + roadCfg.primary;
    if (textureCache[key]) return textureCache[key];

    const c = makeCanvas(512, 512);
    const ctx = c.getContext('2d');
    const t = roadCfg.textureType;

    // Base fill
    ctx.fillStyle = roadCfg.primary;
    ctx.fillRect(0, 0, 512, 512);

    // Side shoulders (left & right strips)
    ctx.fillStyle = roadCfg.shoulderColor;
    ctx.fillRect(0, 0, 46, 512);
    ctx.fillRect(466, 0, 46, 512);

    // Subtle organic surface grain for natural realism
    for (let i = 0; i < 1800; i++) {
      const x = 44 + Math.random() * 424;
      const y = Math.random() * 512;
      const sz = 1 + Math.random() * 3.2;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(0,0,0,0.11)' : 'rgba(255,255,255,0.07)';
      ctx.fillRect(x, y, sz, sz);
    }

    // World-specific road detailing
    if (t === 'dirt_village' || t === 'jungle_mud') {
      // Wheel ruts & mud streaks
      ctx.fillStyle = roadCfg.secondary;
      [135, 256, 377].forEach((cx) => {
        ctx.globalAlpha = 0.35;
        ctx.fillRect(cx - 26, 0, 52, 512);
      });
      ctx.globalAlpha = 1;
      for (let i = 0; i < 95; i++) {
        ctx.fillStyle = i % 3 === 0 ? 'rgba(40,28,16,0.38)' : 'rgba(210,185,140,0.22)';
        ctx.beginPath();
        ctx.ellipse(55 + Math.random() * 402, Math.random() * 512, 4 + Math.random() * 8, 2 + Math.random() * 5, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (t === 'stone_trail' || t === 'royal_cobble' || t === 'horror_stone') {
      // Cobblestone / carved stone blocks
      const rows = 8;
      const cols = 6;
      const bh = 512 / rows;
      const bw = 420 / cols;
      for (let r = 0; r < rows; r++) {
        const offset = (r % 2) * (bw * 0.5);
        for (let col = -1; col <= cols; col++) {
          const x = 46 + col * bw + offset;
          const y = r * bh;
          ctx.fillStyle = (r + col) % 2 === 0 ? roadCfg.primary : roadCfg.secondary;
          ctx.fillRect(x + 3, y + 3, bw - 6, bh - 6);
          ctx.strokeStyle = 'rgba(0,0,0,0.36)';
          ctx.lineWidth = 3;
          ctx.strokeRect(x + 3, y + 3, bw - 6, bh - 6);
        }
      }
      if (t === 'royal_cobble') {
        // Golden royal edge trim
        ctx.fillStyle = '#D4A84B';
        ctx.fillRect(46, 0, 10, 512);
        ctx.fillRect(456, 0, 10, 512);
      }
    } else if (t === 'industrial_steel') {
      // Riveted steel plates + hazard stripes
      ctx.strokeStyle = 'rgba(0,0,0,0.45)';
      ctx.lineWidth = 4;
      for (let y = 0; y < 512; y += 128) {
        ctx.beginPath();
        ctx.moveTo(46, y);
        ctx.lineTo(466, y);
        ctx.stroke();
      }
      // Yellow/black industrial edge hazard chevrons
      for (let y = 0; y < 512; y += 48) {
        ctx.fillStyle = (y / 48) % 2 === 0 ? '#E5A93B' : '#1E2126';
        ctx.fillRect(46, y, 14, 48);
        ctx.fillRect(452, y, 14, 48);
      }
      // Steel rivets
      ctx.fillStyle = 'rgba(220,230,240,0.28)';
      for (let y = 16; y < 512; y += 64) {
        [74, 190, 322, 438].forEach((x) => {
          ctx.beginPath();
          ctx.arc(x, y, 3.2, 0, Math.PI * 2);
          ctx.fill();
        });
      }
    } else if (t === 'cyber_neon') {
      // Futuristic Cyber City — crisp neon grid (strictly limited to Cyber world)
      ctx.strokeStyle = 'rgba(0, 229, 255, 0.25)';
      ctx.lineWidth = 2;
      for (let y = 0; y < 512; y += 64) {
        ctx.beginPath();
        ctx.moveTo(46, y);
        ctx.lineTo(466, y);
        ctx.stroke();
      }
      ctx.fillStyle = '#FF2E88';
      ctx.fillRect(46, 0, 8, 512);
      ctx.fillRect(458, 0, 8, 512);
    } else if (t === 'ai_circuit') {
      // Subtle neural circuit traces
      ctx.strokeStyle = 'rgba(56, 232, 176, 0.26)';
      ctx.lineWidth = 2.5;
      for (let i = 0; i < 16; i++) {
        const y = i * 32 + 12;
        ctx.beginPath();
        ctx.moveTo(60, y);
        ctx.lineTo(150 + (i % 3) * 45, y);
        ctx.lineTo(175 + (i % 3) * 45, y + 18);
        ctx.lineTo(445, y + 18);
        ctx.stroke();
      }
    } else if (t === 'cartoon_road') {
      // Bold clean ink borders
      ctx.fillStyle = '#181C24';
      ctx.fillRect(44, 0, 8, 512);
      ctx.fillRect(460, 0, 8, 512);
    } else if (t === 'veggie_path') {
      // Fresh garden tile & leaf accents
      for (let i = 0; i < 42; i++) {
        ctx.fillStyle = i % 2 === 0 ? 'rgba(242,140,40,0.22)' : 'rgba(58,125,68,0.32)';
        ctx.beginPath();
        ctx.ellipse(60 + Math.random() * 392, Math.random() * 512, 7, 3, Math.random() * Math.PI, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (t === 'alien_crater') {
      // Alien rings & amber veins
      for (let i = 0; i < 18; i++) {
        const cx = 75 + Math.random() * 362;
        const cy = Math.random() * 512;
        const rad = 10 + Math.random() * 24;
        ctx.strokeStyle = 'rgba(245, 158, 86, 0.26)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.stroke();
      }
    } else if (t === 'space_bridge') {
      // Obsidian starbridge with metallic gold trim
      ctx.fillStyle = '#D4A84B';
      ctx.fillRect(46, 0, 8, 512);
      ctx.fillRect(458, 0, 8, 512);
      for (let i = 0; i < 90; i++) {
        ctx.fillStyle = 'rgba(255,244,210,0.35)';
        ctx.fillRect(58 + Math.random() * 396, Math.random() * 512, 2, 2);
      }
    } else {
      // Asphalt subtle lane tire wear
      ctx.fillStyle = roadCfg.secondary;
      ctx.globalAlpha = 0.35;
      [116, 256, 396].forEach((cx) => ctx.fillRect(cx - 28, 0, 56, 512));
      ctx.globalAlpha = 1;
    }

    // 3-Lane Divider Dashes (exact visual guide for left / center / right lanes)
    ctx.fillStyle = roadCfg.lineColor;
    ctx.globalAlpha = t === 'dirt_village' || t === 'jungle_mud' ? 0.42 : 0.86;
    [186, 326].forEach((lx) => {
      for (let y = 16; y < 512; y += 64) {
        ctx.fillRect(lx - 4, y, 8, 34);
      }
    });
    ctx.globalAlpha = 1;

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(1, 14);
    if (tex.anisotropy !== undefined) tex.anisotropy = 4;
    textureCache[key] = tex;
    return tex;
  }

  /* -------------------- REALISTIC SKY BACKDROP TEXTURE -------------------- */
  function getSkyTexture(world) {
    const key = 'sky_' + world.id;
    if (textureCache[key]) return textureCache[key];

    const c = makeCanvas(512, 512);
    const ctx = c.getContext('2d');
    const L = world.lighting;

    const grad = ctx.createLinearGradient(0, 0, 0, 512);
    grad.addColorStop(0, L.skyTop);
    grad.addColorStop(0.68, L.skyBottom);
    grad.addColorStop(1, L.fogColor);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);

    // Sun, Moon, Twin Suns, or Stars depending on World
    if (world.id === 'space_multiverse' || world.id === 'cyber_city' || world.id === 'ai_duniya') {
      for (let i = 0; i < 160; i++) {
        const a = 0.25 + Math.random() * 0.75;
        ctx.fillStyle = 'rgba(255,255,255,' + a.toFixed(2) + ')';
        const s = Math.random() < 0.15 ? 2.5 : 1.3;
        ctx.fillRect(Math.random() * 512, Math.random() * 340, s, s);
      }
    } else if (world.id === 'other_planet') {
      // Twin Alien Suns
      [{ x: 185, y: 150, r: 42, col: '#FFD58A' }, { x: 270, y: 180, r: 24, col: '#FF7B54' }].forEach((sun) => {
        const sg = ctx.createRadialGradient(sun.x, sun.y, 4, sun.x, sun.y, sun.r * 2.2);
        sg.addColorStop(0, sun.col);
        sg.addColorStop(0.45, 'rgba(255,160,90,0.45)');
        sg.addColorStop(1, 'rgba(255,160,90,0)');
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.arc(sun.x, sun.y, sun.r * 2.2, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (world.id === 'horror_duniya') {
      // Pale eerie full moon behind mist
      const mg = ctx.createRadialGradient(256, 130, 14, 256, 130, 95);
      mg.addColorStop(0, 'rgba(225,238,255,0.92)');
      mg.addColorStop(0.32, 'rgba(170,198,224,0.4)');
      mg.addColorStop(1, 'rgba(170,198,224,0)');
      ctx.fillStyle = mg;
      ctx.beginPath();
      ctx.arc(256, 130, 95, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Warm natural sun glow + soft clouds
      const sg = ctx.createRadialGradient(256, 180, 10, 256, 180, 150);
      sg.addColorStop(0, L.sunColor);
      sg.addColorStop(0.35, 'rgba(255,220,160,0.34)');
      sg.addColorStop(1, 'rgba(255,220,160,0)');
      ctx.fillStyle = sg;
      ctx.fillRect(0, 0, 512, 360);

      ctx.fillStyle = 'rgba(255,255,255,0.16)';
      for (let i = 0; i < 9; i++) {
        ctx.beginPath();
        ctx.ellipse(50 + i * 56, 95 + (i % 3) * 34, 48, 16, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const tex = new THREE.CanvasTexture(c);
    textureCache[key] = tex;
    return tex;
  }

  /* -------------------- SCULPTED GEOMETRY HELPERS -------------------- */
  function stdMat(color, roughness, metalness, emissive, emissiveIntensity) {
    return new THREE.MeshStandardMaterial({
      color: new THREE.Color(color),
      roughness: roughness !== undefined ? roughness : 0.45,
      metalness: metalness !== undefined ? metalness : 0.25,
      emissive: emissive ? new THREE.Color(emissive) : new THREE.Color(0x000000),
      emissiveIntensity: emissiveIntensity || 0
    });
  }

  // Smooth rounded capsule limb (compatible across ALL Three.js versions)
  function createSculptedLimb(topR, botR, length, mat) {
    const g = new THREE.Group();
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(topR, botR, length, 10), mat);
    cyl.position.y = -length * 0.5;
    cyl.castShadow = true;
    g.add(cyl);

    const topCap = new THREE.Mesh(new THREE.SphereGeometry(topR, 10, 8), mat);
    g.add(topCap);

    const botCap = new THREE.Mesh(new THREE.SphereGeometry(botR, 10, 8), mat);
    botCap.position.y = -length;
    g.add(botCap);
    return g;
  }

  /* -------------------- SCULPTED 3D HERO BUILDER -------------------- */
  function buildHeroMesh(heroData) {
    const m = heroData.model;
    const root = new THREE.Group();
    const body = new THREE.Group();
    root.add(body);

    const scaleW = m.build === 'heavy' ? 1.18 : (m.build === 'agile' ? 0.9 : 1.0);
    const scaleH = m.build === 'heavy' ? 1.06 : 1.0;

    const primaryMat = stdMat(m.primary, 0.36, 0.45);
    const secondaryMat = stdMat(m.secondary, 0.5, 0.35);
    const accentMat = stdMat(m.accent, 0.26, 0.78, m.emissive, 0.22);
    const skinMat = stdMat(m.skin, 0.62, 0.05);
    const hairMat = stdMat(m.hair, 0.48, 0.15, m.hair === '#1EA7FF' ? '#1EA7FF' : null, m.hair === '#1EA7FF' ? 0.35 : 0);
    const eyeMat = stdMat('#FFFFFF', 0.2, 0.1, '#FFFFFF', 0.65);

    // 1. Sculpted Tapered Torso (Chest + Abs + Belt)
    const torso = new THREE.Group();
    torso.position.y = 1.18 * scaleH;
    body.add(torso);

    const chest = new THREE.Mesh(
      new THREE.CylinderGeometry(0.36 * scaleW, 0.25 * scaleW, 0.58 * scaleH, 12),
      primaryMat
    );
    chest.position.y = 0.26;
    chest.scale.set(1.08, 1, 0.76);
    chest.castShadow = true;
    torso.add(chest);

    // Chest Emblem Crest
    const emblem = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), accentMat);
    emblem.position.set(0, 0.32, 0.27 * scaleW);
    emblem.scale.set(1.4, 0.85, 0.4);
    torso.add(emblem);

    // Sculpted Armor Belt
    const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.26 * scaleW, 0.27 * scaleW, 0.12, 12), secondaryMat);
    belt.scale.set(1.05, 1, 0.78);
    torso.add(belt);
    const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.11, 0.08), accentMat);
    buckle.position.set(0, 0, 0.22 * scaleW);
    torso.add(buckle);

    // Shoulder Pauldrons
    [-1, 1].forEach((side) => {
      const pauldron = new THREE.Mesh(new THREE.SphereGeometry(0.17 * scaleW, 10, 8), accentMat);
      pauldron.position.set(side * 0.42 * scaleW, 0.46 * scaleH, 0);
      pauldron.scale.set(1.15, 0.82, 0.95);
      pauldron.castShadow = true;
      torso.add(pauldron);
    });

    // 2. Sculpted Head + Hair / Horns / Antennae
    const head = new THREE.Group();
    head.position.set(0, 0.74 * scaleH, 0);
    torso.add(head);

    const skull = new THREE.Mesh(new THREE.SphereGeometry(0.23, 14, 12), skinMat);
    skull.scale.set(0.94, 1.05, 0.98);
    skull.castShadow = true;
    head.add(skull);

    // Hair / Helmet Crown
    const hair = new THREE.Mesh(
      new THREE.SphereGeometry(0.242, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.62),
      hairMat
    );
    hair.position.y = 0.03;
    hair.rotation.x = -0.15;
    head.add(hair);

    // Eyes (facing forward along -Z so hero runs INTO the 3D track!)
    [-0.08, 0.08].forEach((ex) => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 6), eyeMat);
      eye.position.set(ex, 0.02, -0.2);
      head.add(eye);
    });

    if (m.horns) {
      [-1, 1].forEach((side) => {
        const horn = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.28, 8), accentMat);
        horn.position.set(side * 0.19, 0.19, -0.02);
        horn.rotation.z = -side * 0.55;
        head.add(horn);
      });
    }
    if (m.antennae) {
      [-1, 1].forEach((side) => {
        const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.02, 0.26, 6), accentMat);
        ant.position.set(side * 0.11, 0.29, -0.04);
        ant.rotation.z = -side * 0.3;
        head.add(ant);
      });
    }

    // 3. Articulated Sculpted Arms
    const leftArm = createSculptedLimb(0.11 * scaleW, 0.085 * scaleW, 0.56, primaryMat);
    leftArm.position.set(-0.44 * scaleW, 0.44 * scaleH, 0);
    torso.add(leftArm);

    const rightArm = createSculptedLimb(0.11 * scaleW, 0.085 * scaleW, 0.56, primaryMat);
    rightArm.position.set(0.44 * scaleW, 0.44 * scaleH, 0);
    torso.add(rightArm);

    // Signature Shield (Commander Veer)
    let shield = null;
    if (m.shield) {
      shield = new THREE.Group();
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.06, 20), accentMat);
      disc.rotation.z = Math.PI / 2;
      const boss = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), stdMat('#FFE394', 0.2, 0.88, '#F5C451', 0.35));
      boss.position.x = 0.05;
      shield.add(disc, boss);
      shield.position.set(0.12, -0.34, -0.06);
      rightArm.add(shield);
    }

    // Dual Wrist Blades (Blue Shadow / Crow Man)
    if (m.blades) {
      const bladeMat = stdMat(m.accent, 0.15, 0.8, m.emissive, 0.85);
      [leftArm, rightArm].forEach((arm, idx) => {
        const blade = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.46, 6), bladeMat);
        blade.rotation.x = -Math.PI * 0.55;
        blade.position.set(idx === 0 ? -0.06 : 0.06, -0.42, -0.24);
        arm.add(blade);
      });
    }

    // 4. Sculpted Turtle Shell
    if (m.shell) {
      const shellMesh = new THREE.Mesh(new THREE.SphereGeometry(0.44, 14, 12), stdMat('#2D5A27', 0.5, 0.2));
      shellMesh.scale.set(0.96, 1.15, 0.58);
      shellMesh.position.set(0, 0.25, 0.26);
      shellMesh.castShadow = true;
      torso.add(shellMesh);
    }

    // 5. Flowing Cape
    let cape = null;
    if (m.cape) {
      const capeGeo = new THREE.PlaneGeometry(0.68, 1.05, 2, 4);
      const capeMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(m.cape),
        roughness: 0.72,
        side: THREE.DoubleSide
      });
      cape = new THREE.Mesh(capeGeo, capeMat);
      cape.position.set(0, 0.48, 0.24);
      cape.geometry.translate(0, -0.5, 0);
      cape.rotation.x = 0.28;
      torso.add(cape);
    }

    // 6. Articulated Sculpted Wings (Garud / Crow / Fly Girl)
    let leftWing = null;
    let rightWing = null;
    if (m.wings) {
      const isButterfly = m.wings === 'butterfly';
      const wingMat = isButterfly
        ? new THREE.MeshStandardMaterial({
            color: new THREE.Color('#FFE07A'),
            emissive: new THREE.Color('#FFB830'),
            emissiveIntensity: 0.55,
            transparent: true,
            opacity: 0.78,
            side: THREE.DoubleSide
          })
        : stdMat(m.wings === 'crow' ? '#191C24' : '#D4A84B', 0.35, 0.55);

      const makeWing = (side) => {
        const wg = new THREE.Group();
        wg.position.set(side * 0.16, 0.4, 0.22);
        const mainBlade = new THREE.Mesh(
          new THREE.PlaneGeometry(isButterfly ? 0.78 : 0.95, isButterfly ? 0.62 : 0.42),
          wingMat
        );
        mainBlade.position.set(side * 0.44, 0.08, 0.08);
        mainBlade.rotation.y = side * -0.35;
        mainBlade.rotation.z = side * 0.2;
        wg.add(mainBlade);
        if (isButterfly) {
          const lower = new THREE.Mesh(new THREE.PlaneGeometry(0.54, 0.42), wingMat);
          lower.position.set(side * 0.32, -0.22, 0.08);
          lower.rotation.y = side * -0.3;
          wg.add(lower);
        }
        return wg;
      };
      leftWing = makeWing(-1);
      rightWing = makeWing(1);
      torso.add(leftWing, rightWing);
    }

    // 7. Articulated Legs + Armored Boots
    const leftLeg = createSculptedLimb(0.135 * scaleW, 0.1 * scaleW, 0.74, secondaryMat);
    leftLeg.position.set(-0.17 * scaleW, 1.05 * scaleH, 0);
    body.add(leftLeg);

    const rightLeg = createSculptedLimb(0.135 * scaleW, 0.1 * scaleW, 0.74, secondaryMat);
    rightLeg.position.set(0.17 * scaleW, 1.05 * scaleH, 0);
    body.add(rightLeg);

    // 8. Power Aura Ring (visible during Hero Power / Shield)
    const auraRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.75, 0.05, 8, 24),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(m.emissive || '#D4A84B'), transparent: true, opacity: 0.0 })
    );
    auraRing.rotation.x = Math.PI / 2;
    auraRing.position.y = 0.85;
    body.add(auraRing);

    // 9. Ground Contact Shadow
    const shadow = createContactShadow(0.65 * scaleW, 0.72);
    root.add(shadow);

    return {
      group: root,
      parts: { body, torso, head, leftArm, rightArm, leftLeg, rightLeg, cape, leftWing, rightWing, shield, auraRing, shadow }
    };
  }

  /* -------------------- WORLD-SPECIFIC SCULPTED VILLAINS -------------------- */
  function buildVillainMesh(villain, world) {
    const g = new THREE.Group();
    const bodyMat = stdMat(villain.color, 0.45, 0.3);
    const accMat = stdMat(villain.accent, 0.3, 0.65, villain.accent, world && world.lighting.isNeon ? 0.55 : 0.18);
    const eyeMat = stdMat('#FF2A2A', 0.2, 0.1, '#FF2A2A', 0.9);
    const mt = villain.modelType;

    if (mt === 'dino_trex' || mt === 'dino_raptor') {
      const isBig = mt === 'dino_trex';
      const s = isBig ? 1.35 : 0.95;
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.55 * s, 12, 10), bodyMat);
      body.scale.set(0.85, 0.9, 1.5);
      body.position.set(0, 1.1 * s, 0);
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.58 * s, 0.46 * s, 0.82 * s), bodyMat);
      head.position.set(0, 1.55 * s, 0.7 * s);
      const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.46 * s, 0.18 * s, 0.68 * s), accMat);
      jaw.position.set(0, 1.24 * s, 0.76 * s);
      const tail = new THREE.Mesh(new THREE.ConeGeometry(0.28 * s, 1.4 * s, 8), bodyMat);
      tail.rotation.x = -Math.PI * 0.45;
      tail.position.set(0, 1.0 * s, -1.05 * s);
      [-0.22, 0.22].forEach((ex) => {
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.06 * s, 6, 6), eyeMat);
        eye.position.set(ex * s, 1.66 * s, 0.92 * s);
        g.add(eye);
      });
      g.add(body, head, jaw, tail);
    } else if (mt === 'dino_flyer' || mt === 'drone_heavy' || mt === 'cyber_turret') {
      const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.55, 1), bodyMat);
      core.scale.set(1.2, 0.6, 1.1);
      core.position.y = 2.05;
      const wingL = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.08, 0.45), accMat);
      wingL.position.set(-0.9, 2.08, 0);
      wingL.rotation.z = 0.22;
      const wingR = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.08, 0.45), accMat);
      wingR.position.set(0.9, 2.08, 0);
      wingR.rotation.z = -0.22;
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 8), eyeMat);
      eye.position.set(0, 2.0, 0.52);
      g.add(core, wingL, wingR, eye);
    } else if (mt === 'boulder' || mt === 'veggie_kaddu') {
      const isKaddu = mt === 'veggie_kaddu';
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.92, isKaddu ? 1 : 0), bodyMat);
      rock.position.y = 0.95;
      g.add(rock);
      if (isKaddu) {
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.16, 0.35, 8), accMat);
        stem.position.y = 1.92;
        g.add(stem);
      }
    } else if (mt === 'veggie_baingan' || mt === 'veggie_mirchi') {
      const veg = new THREE.Mesh(new THREE.SphereGeometry(0.58, 12, 10), bodyMat);
      veg.scale.set(0.85, mt === 'veggie_mirchi' ? 1.55 : 1.35, 0.85);
      veg.position.y = 0.98;
      const cap = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.34, 6), accMat);
      cap.position.y = 1.78;
      [-0.18, 0.18].forEach((ex) => {
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.08, 6, 6), eyeMat);
        eye.position.set(ex, 1.12, 0.46);
        g.add(eye);
      });
      g.add(veg, cap);
    } else if (mt === 'horror_ghost') {
      const ghostMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(villain.color),
        emissive: new THREE.Color('#6C99BA'),
        emissiveIntensity: 0.45,
        transparent: true,
        opacity: 0.84
      });
      const cloak = new THREE.Mesh(new THREE.ConeGeometry(0.65, 1.75, 12), ghostMat);
      cloak.position.y = 1.65;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.38, 12, 10), ghostMat);
      head.position.y = 2.45;
      [-0.13, 0.13].forEach((ex) => {
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.07, 6, 6), stdMat('#0A0D14', 0.2, 0, '#7DD3FC', 0.8));
        eye.position.set(ex, 2.48, 0.34);
        g.add(eye);
      });
      g.add(cloak, head);
    } else if (mt === 'toon_glove') {
      const spring = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 1.1, 8), stdMat('#D0D5DD', 0.25, 0.8));
      spring.rotation.x = Math.PI / 2;
      spring.position.set(0, 1.45, -0.5);
      const glove = new THREE.Mesh(new THREE.SphereGeometry(0.62, 12, 10), bodyMat);
      glove.scale.set(1.05, 0.95, 1.15);
      glove.position.set(0, 1.45, 0.28);
      const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.22, 10), accMat);
      cuff.rotation.x = Math.PI / 2;
      cuff.position.set(0, 1.45, -0.25);
      g.add(spring, glove, cuff);
    } else if (mt === 'vehicle_auto' || mt === 'vehicle_van') {
      const isVan = mt === 'vehicle_van';
      const chassis = new THREE.Mesh(new THREE.BoxGeometry(isVan ? 1.85 : 1.45, isVan ? 1.35 : 1.15, isVan ? 3.0 : 2.1), bodyMat);
      chassis.position.y = isVan ? 0.95 : 0.82;
      const topRoof = new THREE.Mesh(new THREE.BoxGeometry(isVan ? 1.7 : 1.35, 0.35, isVan ? 2.4 : 1.7), accMat);
      topRoof.position.y = isVan ? 1.72 : 1.48;
      [-0.5, 0.5].forEach((hx) => {
        const light = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), stdMat('#FFF4C4', 0.1, 0, '#FFE484', 0.9));
        light.position.set(hx, 0.72, isVan ? 1.52 : 1.07);
        g.add(light);
      });
      g.add(chassis, topRoof);
    } else if (mt === 'cosmic_orb' || mt === 'ai_core' || mt === 'ai_glitch') {
      const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.62, 0), bodyMat);
      core.position.y = 1.45;
      const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.07, 8, 22), accMat);
      ring1.position.y = 1.45;
      const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.06, 8, 20), accMat);
      ring2.rotation.x = Math.PI / 2;
      ring2.position.y = 1.45;
      g.add(core, ring1, ring2);
    } else if (mt === 'mech_heavy' || mt === 'mech_drill') {
      const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.52, 1.25, 8), bodyMat);
      torso.position.y = 1.42;
      const visor = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.18, 0.2), eyeMat);
      visor.position.set(0, 1.75, 0.58);
      const drill = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.95, 8), accMat);
      drill.rotation.x = Math.PI / 2;
      drill.position.set(0.76, 1.32, 0.45);
      g.add(torso, visor, drill);
    } else if (mt === 'projectile_arrows') {
      for (let i = -1; i <= 1; i++) {
        const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.45, 6), bodyMat);
        shaft.rotation.x = Math.PI / 2;
        shaft.position.set(i * 0.42, 1.65 + (i === 0 ? 0.18 : 0), 0);
        const tip = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.28, 6), accMat);
        tip.rotation.x = Math.PI / 2;
        tip.position.set(i * 0.42, 1.65 + (i === 0 ? 0.18 : 0), 0.78);
        g.add(shaft, tip);
      }
    } else {
      // Sculpted Humanoid / Warrior / King / Caveman / Bandit / Beast / Skeleton
      const isLow = mt === 'beast_low' || mt === 'alien_crawler';
      const torso = new THREE.Mesh(
        new THREE.CylinderGeometry(isLow ? 0.46 : 0.42, isLow ? 0.42 : 0.3, isLow ? 0.65 : 0.98, 10),
        bodyMat
      );
      torso.position.y = isLow ? 0.58 : 1.12;
      const head = new THREE.Mesh(new THREE.SphereGeometry(isLow ? 0.32 : 0.28, 10, 8), bodyMat);
      head.position.set(0, isLow ? 0.72 : 1.82, isLow ? 0.45 : 0);
      const weapon = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 1.3, 8), accMat);
      weapon.position.set(0.54, isLow ? 0.65 : 1.35, 0.25);
      weapon.rotation.x = 0.65;
      [-0.1, 0.1].forEach((ex) => {
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.055, 6, 6), eyeMat);
        eye.position.set(ex, isLow ? 0.78 : 1.86, isLow ? 0.72 : 0.26);
        g.add(eye);
      });
      if (mt === 'royal_king') {
        const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.22, 0.22, 6), accMat);
        crown.position.y = 2.12;
        g.add(crown);
      }
      g.add(torso, head, weapon);
    }

    g.add(createContactShadow(0.85, 0.85));
    return g;
  }

  /* -------------------- IMMORTAL BOSS MWOSA MESH -------------------- */
  function buildBossMesh(bossData) {
    const m = bossData.model;
    const g = new THREE.Group();
    const darkMat = stdMat(m.primary, 0.32, 0.65);
    const goldMat = stdMat(m.accent, 0.24, 0.85, '#D4A84B', 0.25);
    const eyeMat = stdMat(m.eyeGlow, 0.1, 0.1, m.eyeGlow, 1.2);

    const torso = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 0.95, 2.3, 12), darkMat);
    torso.position.y = 2.4;
    const chestGold = new THREE.Mesh(new THREE.OctahedronGeometry(0.62, 0), goldMat);
    chestGold.position.set(0, 2.65, 1.15);
    chestGold.scale.set(1.5, 0.9, 0.4);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.68, 12, 10), darkMat);
    head.position.y = 4.05;

    [-1, 1].forEach((side) => {
      // Giant Curved Horns
      const horn = new THREE.Mesh(new THREE.ConeGeometry(0.22, 1.25, 8), goldMat);
      horn.position.set(side * 0.68, 4.65, 0.1);
      horn.rotation.z = -side * 0.58;
      g.add(horn);

      // Spiked Shoulder Armor
      const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.75, 10, 8), darkMat);
      shoulder.position.set(side * 1.65, 3.3, 0);
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.85, 6), goldMat);
      spike.position.set(side * 2.0, 3.9, 0);
      spike.rotation.z = -side * 0.45;
      g.add(shoulder, spike);

      // Blazing Crimson Eyes
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), eyeMat);
      eye.position.set(side * 0.24, 4.12, 0.62);
      g.add(eye);
    });

    const portalRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.8, 0.14, 10, 28),
      new THREE.MeshBasicMaterial({ color: 0xD4A84B, transparent: true, opacity: 0.72 })
    );
    portalRing.position.set(0, 2.8, -0.75);
    g.add(torso, chestGold, head, portalRing);
    return g;
  }

  /* -------------------- WORLD SCENERY PROP BUILDER -------------------- */
  function buildWorldProp(propStyle) {
    const g = new THREE.Group();
    if (propStyle === 'village' || propStyle === 'dino' || propStyle === 'veggie') {
      const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.34, propStyle === 'dino' ? 4.2 : 2.8, 8),
        stdMat(propStyle === 'veggie' ? '#E67E22' : '#5E4229', 0.8, 0.05)
      );
      trunk.position.y = propStyle === 'dino' ? 2.1 : 1.4;
      const crownColor = propStyle === 'veggie' ? '#2ECC71' : (propStyle === 'dino' ? '#2C5E26' : '#3E7A34');
      const crown = new THREE.Mesh(new THREE.DodecahedronGeometry(propStyle === 'veggie' ? 1.45 : 1.25, 1), stdMat(crownColor, 0.72, 0.05));
      crown.position.y = propStyle === 'dino' ? 4.3 : 3.0;
      g.add(trunk, crown);
    } else if (propStyle === 'king' || propStyle === 'stone') {
      const pillar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.65, 0.8, 4.6, 8),
        stdMat(propStyle === 'king' ? '#7D6A54' : '#635A4F', 0.75, 0.1)
      );
      pillar.position.y = 2.3;
      const topCap = new THREE.Mesh(
        new THREE.ConeGeometry(0.92, 1.1, 8),
        stdMat(propStyle === 'king' ? '#A81824' : '#4E463C', 0.5, 0.25)
      );
      topCap.position.y = 5.1;
      g.add(pillar, topCap);
    } else if (propStyle === 'horror') {
      const deadTrunk = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.36, 4.4, 7), stdMat('#21252C', 0.9, 0.05));
      deadTrunk.position.y = 2.2;
      deadTrunk.rotation.z = 0.12;
      const branch = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.16, 1.8, 6), stdMat('#21252C', 0.9, 0.05));
      branch.position.set(0.55, 3.2, 0);
      branch.rotation.z = -0.85;
      g.add(deadTrunk, branch);
    } else if (propStyle === 'cyber' || propStyle === 'ai') {
      const isCyber = propStyle === 'cyber';
      const tower = new THREE.Mesh(
        new THREE.BoxGeometry(1.5, 6.2, 1.5),
        stdMat(isCyber ? '#14182B' : '#10242E', 0.3, 0.65)
      );
      tower.position.y = 3.1;
      const strip = new THREE.Mesh(
        new THREE.BoxGeometry(0.16, 5.6, 1.55),
        stdMat(isCyber ? '#00F0FF' : '#38E8B0', 0.2, 0.2, isCyber ? '#00F0FF' : '#38E8B0', isCyber ? 1.1 : 0.65)
      );
      strip.position.y = 3.1;
      g.add(tower, strip);
    } else if (propStyle === 'alien' || propStyle === 'space') {
      const crystal = new THREE.Mesh(
        new THREE.OctahedronGeometry(1.15, 0),
        stdMat(propStyle === 'alien' ? '#9C4266' : '#2C365E', 0.3, 0.55, propStyle === 'alien' ? '#F59E56' : '#D4A84B', 0.35)
      );
      crystal.scale.set(0.7, 2.2, 0.7);
      crystal.position.y = 2.0;
      g.add(crystal);
    } else if (propStyle === 'cartoon') {
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.38, 2.4, 10), stdMat('#FFF5D6', 0.5, 0.05));
      stem.position.y = 1.2;
      const cap = new THREE.Mesh(new THREE.SphereGeometry(1.18, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), stdMat('#FF3B30', 0.4, 0.08));
      cap.position.y = 2.2;
      g.add(stem, cap);
    } else {
      // Town / Mega City / Global / Robotic buildings & steel towers
      const h = 4.2 + Math.random() * 3.2;
      const bldg = new THREE.Mesh(
        new THREE.BoxGeometry(1.75, h, 1.75),
        stdMat(propStyle === 'robot' ? '#3C424A' : '#434A59', 0.52, propStyle === 'robot' ? 0.65 : 0.25)
      );
      bldg.position.y = h * 0.5;
      const band = new THREE.Mesh(
        new THREE.BoxGeometry(1.8, 0.35, 1.8),
        stdMat(propStyle === 'robot' ? '#E5A93B' : '#D4A84B', 0.35, 0.5)
      );
      band.position.y = h - 0.5;
      g.add(bldg, band);
    }
    return g;
  }

  global.AstraTextures = {
    getRoadTexture,
    getSkyTexture,
    getShadowTexture,
    createContactShadow,
    buildHeroMesh,
    buildVillainMesh,
    buildBossMesh,
    buildWorldProp
  };
})(window);
