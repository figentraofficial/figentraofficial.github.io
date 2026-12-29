/* ==========================================================================
   VARNOVYA: ASTRAGUARD v3 — PRO 3D ENDLESS MULTIVERSE RUNNER ENGINE
   Sculpted Humanoid Animation, Unlimited Real Hero Attacks, Unique Pickups
   (Trishul, Magnet, Kavach, Jetpack, 2X Sona), Manual/Auto 15-World Switch
   ========================================================================== */

(function (global) {
  'use strict';

  const LANES = [-2.7, 0, 2.7];

  class AstraGameEngine {
    constructor(canvasEl, uiHooks) {
      this.canvas = canvasEl;
      this.ui = uiHooks || {};

      // Three.js core
      this.scene = null;
      this.camera = null;
      this.renderer = null;
      this.ambientLight = null;
      this.sunLight = null;
      this.rimLight = null;
      this.roadMesh = null;
      this.roadMat = null;
      this.terrainMesh = null;
      this.terrainMat = null;
      this.skyMesh = null;

      // Entities
      this.heroObj = null;
      this.ghostMesh = null;
      this.bossGroup = null;
      this.obstacles = [];
      this.attacks = [];
      this.coins = [];
      this.pickups = [];
      this.props = [];
      this.particles = [];
      this.scarsMeshes = [];

      // State & Selection
      this.state = 'menu'; // menu | playing | gameover
      this.selectedHeroId = localStorage.getItem('astra_v3_hero') || 'veer';
      this.worldIndex = global.AstraV2 ? AstraV2.selectedWorldIndex : 0;
      this.currentWorld = ASTRA_DATA.getWorldByIndex(this.worldIndex);
      this.worldsCleared = 0;
      this.nextPortalDist = ASTRA_DATA.V3_CONFIG.worldSegmentMeters;

      // Player Physics (Subway-Surfers responsive feel)
      this.lane = 1;
      this.targetX = 0;
      this.playerX = 0;
      this.playerY = 0;
      this.velY = 0;
      this.isGrounded = true;
      this.lastGroundedTime = 0;
      this.slideTimer = 0;
      this.invulnTimer = 0;

      // Input Buffers
      this.bufferedJumpUntil = 0;
      this.bufferedSlideUntil = 0;

      // Run Metrics
      this.speed = 27;
      this.baseSpeed = 27;
      this.distance = 0;
      this.score = 0;
      this.coinCount = 0;
      this.goldBars = 0;
      this.kills = 0;
      this.combo = 0;
      this.bestScore = Number(localStorage.getItem('astra_v3_best') || 0);
      this.hazardBoost = 1.0;

      // Unlimited Hero Attack State (NEVER runs out!)
      this.lastAttackTime = 0;
      this.attackAnimTimer = 0;

      // Unique Divine Pickups Timers
      this.buffs = {
        trishul: 0,
        magnet: 0,
        kavach: 0,
        jetpack: 0,
        double_gold: 0
      };

      // Spawner Timers
      this.spawnTimer = 0;
      this.villainTimer = 3.2;
      this.pickupTimer = 7.5;
      this.propTimer = 0;

      // Boss MWOSA
      this.bossActive = false;
      this.bossTimer = 0;
      this.bossHp = 5;
      this.bossHitsTotal = 0;
      this.bossAttackTimer = 2.0;

      // Juice (Slow-mo, Shake, Bank Tilt)
      this.slowMoTimer = 0;
      this.shakeTimer = 0;
      this.shakeIntensity = 0;
      this.camTilt = 0;
      this.runAnimTime = 0;
      this.rewindSampleAccum = 0;

      this.lastFrameTime = 0;
      this.rafId = null;

      this._initThree();
      this._initControls();
      this.setHero(this.selectedHeroId);
      this._applyWorld(this.worldIndex, false);
      this._prepopulateScenery();
      this._loop(performance.now());
    }

    /* ---------------- THREE.JS CORE SETUP ---------------- */
    _initThree() {
      this.scene = new THREE.Scene();
      this.scene.fog = new THREE.FogExp2(0x141519, 0.008);

      const w = this.canvas.clientWidth || global.innerWidth;
      const h = this.canvas.clientHeight || global.innerHeight;
      this.camera = new THREE.PerspectiveCamera(62, w / h, 0.1, 240);
      this.camera.position.set(0, 4.9, 7.8);
      this.camera.lookAt(0, 1.45, -16);

      this.renderer = new THREE.WebGLRenderer({
        canvas: this.canvas,
        antialias: true,
        powerPreference: 'high-performance',
        preserveDrawingBuffer: true
      });
      this.renderer.setPixelRatio(Math.min(global.devicePixelRatio || 1, 1.75));
      this.renderer.setSize(w, h, false);
      this.renderer.shadowMap.enabled = false;

      // 3-Point Realistic Daylight / World Lighting
      this.ambientLight = new THREE.HemisphereLight(0xfff2d6, 0x2a2f3a, 0.9);
      this.scene.add(this.ambientLight);

      this.sunLight = new THREE.DirectionalLight(0xffe4a8, 1.4);
      this.sunLight.position.set(16, 28, 14);
      this.scene.add(this.sunLight);

      this.rimLight = new THREE.DirectionalLight(0xffb347, 0.85);
      this.rimLight.position.set(-14, 12, -20);
      this.scene.add(this.rimLight);

      // Sky Dome
      const skyGeo = new THREE.SphereGeometry(165, 18, 12);
      const skyMat = new THREE.MeshBasicMaterial({ side: THREE.BackSide, fog: false });
      this.skyMesh = new THREE.Mesh(skyGeo, skyMat);
      this.scene.add(this.skyMesh);

      // Wide Outer Terrain Ground (so sides never look empty!)
      this.terrainMat = new THREE.MeshStandardMaterial({ color: 0x3b6e28, roughness: 0.95, metalness: 0.02 });
      this.terrainMesh = new THREE.Mesh(new THREE.PlaneGeometry(180, 240), this.terrainMat);
      this.terrainMesh.rotation.x = -Math.PI / 2;
      this.terrainMesh.position.set(0, -0.06, -95);
      this.scene.add(this.terrainMesh);

      // 3-Lane HD Track
      this.roadMat = new THREE.MeshStandardMaterial({ roughness: 0.72, metalness: 0.14 });
      this.roadMesh = new THREE.Mesh(new THREE.PlaneGeometry(11.4, 240), this.roadMat);
      this.roadMesh.rotation.x = -Math.PI / 2;
      this.roadMesh.position.set(0, 0, -95);
      this.scene.add(this.roadMesh);

      // Ghost Shadow Runner
      this.ghostMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.42, 0.34, 1.8, 10),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.45, wireframe: true })
      );
      this.ghostMesh.visible = false;
      this.scene.add(this.ghostMesh);

      // Boss MWOSA
      this.bossGroup = AstraTextures.buildBossMesh(ASTRA_DATA.BOSS);
      this.bossGroup.visible = false;
      this.scene.add(this.bossGroup);

      global.addEventListener('resize', () => this._onResize());
    }

    _onResize() {
      const w = global.innerWidth;
      const h = global.innerHeight;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h, false);
    }

    /* ---------------- HERO & LOCATION SELECTION ---------------- */
    setHero(heroId) {
      const data = ASTRA_DATA.getHero(heroId);
      this.selectedHeroId = data.id;
      localStorage.setItem('astra_v3_hero', data.id);

      if (this.heroObj && this.heroObj.group) {
        this.scene.remove(this.heroObj.group);
      }
      this.heroObj = AstraTextures.buildHeroMesh(data);
      this.heroObj.group.position.set(this.playerX, this.playerY, 0);
      this.scene.add(this.heroObj.group);
      return data;
    }

    previewWorld(worldIdx) {
      if (global.AstraV2) AstraV2.setSelectedWorldIndex(worldIdx);
      this._applyWorld(worldIdx, false);
      this._clearPropsOnly();
      this._prepopulateScenery();
    }

    switchWorldManual(step) {
      const nextIdx = (this.worldIndex + (step || 1) + ASTRA_DATA.WORLDS.length) % ASTRA_DATA.WORLDS.length;
      if (global.AstraV2) AstraV2.setSelectedWorldIndex(nextIdx);
      this._clearPropsOnly();
      this._applyWorld(nextIdx, true);
      this._prepopulateScenery();
      if (global.AstraSound) AstraSound.playPortal();
      this._spawnDebris(this.playerX, 1.4, -3, '#FFD166', 14);
    }

    _applyWorld(idx, announce) {
      this.worldIndex = ((idx % ASTRA_DATA.WORLDS.length) + ASTRA_DATA.WORLDS.length) % ASTRA_DATA.WORLDS.length;
      this.currentWorld = ASTRA_DATA.getWorldByIndex(this.worldIndex);
      const w = this.currentWorld;
      const L = w.lighting;

      const isMidnight = global.AstraV2 && AstraV2.isMidnightActive();
      const isBattery = global.AstraV2 && AstraV2.isBatteryAlertActive();

      this.roadMat.map = AstraTextures.getRoadTexture(w.road);
      this.roadMat.needsUpdate = true;

      // Outer terrain matches world ground naturally
      const terrainCol = w.road.propStyle === 'space' ? '#050814' : w.road.shoulderColor;
      this.terrainMat.color.set(isMidnight ? '#121826' : terrainCol);

      this.skyMesh.material.map = AstraTextures.getSkyTexture(w);
      this.skyMesh.material.color.set(isMidnight ? '#4A5578' : (isBattery ? '#994444' : '#FFFFFF'));
      this.skyMesh.material.needsUpdate = true;

      this.scene.fog.color.set(isMidnight ? '#090D1A' : (isBattery ? '#2B0D12' : L.fogColor));
      this.scene.fog.density = isMidnight ? L.fogDensity * 1.25 : L.fogDensity;

      this.ambientLight.color.set(L.ambientColor);
      this.ambientLight.intensity = isMidnight ? L.ambientIntensity * 0.65 : L.ambientIntensity;
      this.sunLight.color.set(L.sunColor);
      this.sunLight.intensity = isMidnight ? L.sunIntensity * 0.6 : L.sunIntensity;
      this.rimLight.color.set(isBattery ? '#FF3B30' : L.rimColor);
      this.rimLight.intensity = L.rimIntensity;

      if (global.AstraSound) {
        AstraSound.setWorldTheme(w.audioTheme);
      }

      this._refreshScars(w.id);

      if (announce && this.ui.onWorldChange) {
        const split = global.AstraV2 ? AstraV2.recordWorldSplit(w.id) : null;
        this.ui.onWorldChange(w, split);
      }
    }

    _refreshScars(worldId) {
      this.scarsMeshes.forEach((m) => this.scene.remove(m));
      this.scarsMeshes = [];
      if (!global.AstraV2 || !AstraV2.permadeathEnabled) return;
      AstraV2.getScarsForWorld(worldId).forEach((s) => {
        const marker = new THREE.Mesh(
          new THREE.RingGeometry(0.45, 0.72, 12),
          new THREE.MeshBasicMaterial({ color: 0xa81824, side: THREE.DoubleSide })
        );
        marker.rotation.x = -Math.PI / 2;
        marker.position.set(LANES[s.l] || 0, 0.05, -24 - (s.d % 80));
        this.scene.add(marker);
        this.scarsMeshes.push(marker);
      });
    }

    /* ---------------- CONTROLS (SWIPE + KEYBOARD) ---------------- */
    _initControls() {
      let sx = 0;
      let sy = 0;
      let activeTouch = false;

      this.canvas.addEventListener('touchstart', (e) => {
        if (this.state !== 'playing') return;
        const t = e.touches[0];
        sx = t.clientX;
        sy = t.clientY;
        activeTouch = true;
      }, { passive: true });

      this.canvas.addEventListener('touchend', (e) => {
        if (!activeTouch || this.state !== 'playing') return;
        activeTouch = false;
        const t = e.changedTouches[0];
        const dx = t.clientX - sx;
        const dy = t.clientY - sy;
        if (Math.abs(dx) < 18 && Math.abs(dy) < 18) return;
        if (Math.abs(dx) > Math.abs(dy)) {
          this.moveLane(dx > 0 ? 1 : -1);
        } else if (dy < 0) {
          this.triggerJump();
        } else {
          this.triggerSlide();
        }
      }, { passive: true });

      global.addEventListener('keydown', (e) => {
        if (this.state !== 'playing') return;
        if (e.code === 'ArrowLeft' || e.code === 'KeyA') this.moveLane(-1);
        else if (e.code === 'ArrowRight' || e.code === 'KeyD') this.moveLane(1);
        else if (e.code === 'ArrowUp' || e.code === 'KeyW' || e.code === 'Space') {
          e.preventDefault();
          this.triggerJump();
        } else if (e.code === 'ArrowDown' || e.code === 'KeyS') {
          this.triggerSlide();
        } else if (e.code === 'KeyE' || e.code === 'KeyF' || e.code === 'ShiftLeft') {
          this.triggerHeroAttack();
        } else if (e.code === 'KeyR') {
          this.triggerRewind();
        } else if (e.code === 'KeyN') {
          this.switchWorldManual(1);
        }
      });
    }

    moveLane(dir) {
      const next = Math.max(0, Math.min(2, this.lane + dir));
      if (next !== this.lane) {
        this.lane = next;
        this.targetX = LANES[this.lane];
        this.camTilt = -dir * 0.085;
        if (global.AstraSound) AstraSound.playSwipe();
      }
    }

    triggerJump() {
      if (this.buffs.jetpack > 0) return;
      const now = performance.now();
      const canCoyote = this.isGrounded || (now - this.lastGroundedTime <= ASTRA_DATA.V3_CONFIG.coyoteTimeMs);
      if (canCoyote) {
        const hero = ASTRA_DATA.getHero(this.selectedHeroId);
        this.velY = 15.2 * hero.stats.jump;
        this.isGrounded = false;
        this.slideTimer = 0;
        if (global.AstraSound) AstraSound.playJump();
      } else {
        this.bufferedJumpUntil = now + ASTRA_DATA.V3_CONFIG.inputBufferMs;
      }
    }

    triggerSlide() {
      if (this.buffs.jetpack > 0) return;
      const now = performance.now();
      if (this.isGrounded) {
        this.slideTimer = 0.62;
        if (global.AstraSound) AstraSound.playSlide();
      } else {
        this.velY = -26;
        this.bufferedSlideUntil = now + ASTRA_DATA.V3_CONFIG.inputBufferMs;
      }
    }

    /* ---------------- UNLIMITED REAL HERO SIGNATURE ATTACK ---------------- */
    triggerHeroAttack() {
      if (this.state !== 'playing') return;
      const now = performance.now();
      if (now - this.lastAttackTime < ASTRA_DATA.V3_CONFIG.attackFireIntervalMs) return;
      this.lastAttackTime = now;
      this.attackAnimTimer = 0.28;

      const hero = ASTRA_DATA.getHero(this.selectedHeroId);
      const mesh = AstraTextures.buildHeroAttackMesh(hero);
      mesh.position.set(this.playerX, this.playerY + 1.15, -1.5);
      this.scene.add(mesh);

      // Sonic screech, ground smash, prism wing cover a wider blast radius!
      const isWide = ['sonic_screech', 'ground_smash', 'sonic_wing', 'feather_storm'].includes(hero.powerType);
      this.attacks.push({
        mesh,
        type: hero.powerType,
        color: hero.powerColor,
        wideRadius: isWide ? 3.2 : 1.75,
        speed: 68,
        life: 1.45,
        pierce: isWide ? 3 : 2
      });

      this._addShake(0.14, 0.16);
      if (global.AstraSound) AstraSound.playHeroAttack(hero.powerType);
    }

    /* ---------------- 5-SECOND TIME REWIND ---------------- */
    triggerRewind() {
      if (!global.AstraV2 || !AstraV2.canRewind()) return false;
      const snap = AstraV2.consumeRewindSnapshot();
      if (!snap) return false;

      this.state = 'playing';
      this.lane = snap.lane;
      this.targetX = LANES[this.lane];
      this.playerX = snap.playerX;
      this.playerY = snap.playerY;
      this.velY = 0;
      this.distance = snap.distance;
      this.score = snap.score;
      this.invulnTimer = 2.2;

      this.obstacles = this.obstacles.filter((o) => {
        if (o.mesh.position.z > -36) {
          this.scene.remove(o.mesh);
          return false;
        }
        return true;
      });

      if (global.AstraSound) {
        AstraSound.playRewind();
        AstraSound.startBgm(this.currentWorld.audioTheme);
      }
      if (this.ui.onRewind) this.ui.onRewind();
      if (this.ui.onAlert) this.ui.onAlert('⏪ 5s TIME REWOUND! GO!', 'gold');
      return true;
    }

    /* ---------------- START / INSTANT ZERO-WAIT RESTART ---------------- */
    startGame(mode) {
      this._clearEntities();
      const initCfg = global.AstraV2 ? AstraV2.startRun(mode) : { startDistance: 0, startScore: 0, startWorldIndex: this.worldIndex, hazardBoost: 1.0 };

      this.state = 'playing';
      this.lane = 1;
      this.targetX = 0;
      this.playerX = 0;
      this.playerY = 0;
      this.velY = 0;
      this.isGrounded = true;
      this.slideTimer = 0;
      this.invulnTimer = 1.1;

      const hero = ASTRA_DATA.getHero(this.selectedHeroId);
      this.baseSpeed = 27 * hero.stats.speed;
      this.speed = this.baseSpeed;
      this.distance = initCfg.startDistance;
      this.score = initCfg.startScore;
      this.coinCount = 0;
      this.goldBars = 0;
      this.kills = 0;
      this.combo = 0;
      this.worldsCleared = 0;
      this.hazardBoost = initCfg.hazardBoost;
      this.nextPortalDist = this.distance + ASTRA_DATA.V3_CONFIG.worldSegmentMeters;

      this.buffs = { trishul: 0, magnet: 0, kavach: 0, jetpack: 0, double_gold: 0 };
      this.spawnTimer = 0.75;
      this.villainTimer = 2.8;
      this.pickupTimer = 6.5;
      this.propTimer = 0.1;

      this.bossActive = false;
      this.bossGroup.visible = false;
      this.bossHitsTotal = 0;

      this._applyWorld(initCfg.startWorldIndex, true);
      this._prepopulateScenery();

      if (global.AstraSound) {
        AstraSound.init();
        AstraSound.startBgm(this.currentWorld.audioTheme);
      }
      if (this.ui.onStateChange) this.ui.onStateChange('playing');
    }

    _clearPropsOnly() {
      this.props.forEach((p) => this.scene.remove(p.mesh));
      this.props = [];
    }

    _clearEntities() {
      this.obstacles.forEach((o) => this.scene.remove(o.mesh));
      this.attacks.forEach((a) => this.scene.remove(a.mesh));
      this.coins.forEach((c) => this.scene.remove(c.mesh));
      this.pickups.forEach((pk) => this.scene.remove(pk.mesh));
      this.props.forEach((p) => this.scene.remove(p.mesh));
      this.particles.forEach((p) => this.scene.remove(p.mesh));
      this.obstacles = [];
      this.attacks = [];
      this.coins = [];
      this.pickups = [];
      this.props = [];
      this.particles = [];
    }

    _prepopulateScenery() {
      for (let z = -14; z >= -130; z -= 11) {
        this._spawnSidePropAt(z);
      }
    }

    _rand() {
      return global.AstraV2 ? AstraV2.nextRandom() : Math.random();
    }

    /* ---------------- SPAWNERS (OBSTACLES, SONA, UNIQUE PICKUPS, ALIENS) ---------------- */
    _spawnPattern() {
      const laneIdx = Math.floor(this._rand() * 3);
      const roll = this._rand();
      const kind = roll < 0.38 ? 'low' : (roll < 0.68 ? 'high' : 'tall');
      const mesh = AstraTextures.buildObstacleMesh(kind, this.currentWorld);
      mesh.position.set(LANES[laneIdx], 0, -122);
      this.scene.add(mesh);

      this.obstacles.push({
        kind: 'obstacle',
        mesh,
        lane: laneIdx,
        isLow: kind === 'low',
        isHigh: kind === 'high',
        closeCallDone: false
      });

      // Spawn Coins + Occasional Shiny Gold Bar (Sona)!
      const coinLane = (laneIdx + 1 + Math.floor(this._rand() * 2)) % 3;
      const isAerial = this.buffs.jetpack > 0;
      const coinY = isAerial ? 3.5 : 1.05;
      const spawnGoldBar = this._rand() < 0.24;

      if (spawnGoldBar) {
        const gMesh = AstraTextures.buildGoldBarMesh();
        gMesh.position.set(LANES[coinLane], coinY + 0.2, -112);
        this.scene.add(gMesh);
        this.coins.push({ mesh: gMesh, value: 5, isGoldBar: true });
      } else {
        for (let i = 0; i < 4; i++) {
          const cMesh = new THREE.Mesh(
            new THREE.CylinderGeometry(0.36, 0.36, 0.12, 12),
            new THREE.MeshStandardMaterial({
              color: 0xffd700,
              emissive: 0xd4a84b,
              emissiveIntensity: 0.5,
              metalness: 0.85,
              roughness: 0.18
            })
          );
          cMesh.rotation.x = Math.PI / 2;
          cMesh.position.set(LANES[coinLane], coinY, -108 - i * 4.0);
          this.scene.add(cMesh);
          this.coins.push({ mesh: cMesh, value: 1, isGoldBar: false });
        }
      }
    }

    _spawnUniquePickup() {
      const keys = Object.keys(ASTRA_DATA.UNIQUE_PICKUPS);
      // Higher weight for iconic Divya Trishul!
      const id = this._rand() < 0.3 ? 'trishul' : keys[Math.floor(this._rand() * keys.length)];
      const laneIdx = Math.floor(this._rand() * 3);
      const mesh = AstraTextures.buildPickupMesh(id);
      mesh.position.set(LANES[laneIdx], 1.35, -120);
      this.scene.add(mesh);
      this.pickups.push({ id, mesh, lane: laneIdx });
    }

    _spawnWorldVillain() {
      const w = this.currentWorld;
      const list = w.villains || [];
      if (!list.length) return;

      const vData = list[Math.floor(this._rand() * list.length)];
      const spawnLane = this.lane;
      const mesh = AstraTextures.buildVillainMesh(vData, w);
      mesh.position.set(LANES[spawnLane], 0, -114);
      this.scene.add(mesh);

      if (global.AstraSound) AstraSound.playTelegraph();
      if (this.ui.onAlert) {
        this.ui.onAlert('👽 ' + vData.telegraphText + ' (' + vData.dodgeHint + ')', 'danger');
      }

      this.obstacles.push({
        kind: 'villain',
        villain: vData,
        mesh,
        lane: spawnLane,
        targetLane: spawnLane,
        isLow: ['mud_rush', 'ground_grab', 'ground_drill', 'charge_ram', 'ground_erupt', 'rolling_boulder', 'pumpkin_roll'].includes(vData.attackType),
        isHigh: ['sky_dive', 'fog_jumpscare', 'arrow_rain', 'boxing_punch', 'beam_sweep'].includes(vData.attackType),
        attackExecuted: false,
        closeCallDone: false
      });
    }

    _spawnSidePropAt(zPos) {
      const style = this.currentWorld.road.propStyle;
      [-1, 1].forEach((side) => {
        const mesh = AstraTextures.buildWorldProp(style, side);
        const offsetX = 7.4 + Math.random() * 4.2;
        mesh.position.set(side * offsetX, 0, zPos);
        this.scene.add(mesh);
        this.props.push({ mesh });
      });
    }

    /* ---------------- BOSS MWOSA BATTLE ---------------- */
    _startBossFight() {
      this.bossActive = true;
      this.bossHp = ASTRA_DATA.BOSS.baseHp + Math.floor(this.worldsCleared / 3);
      this.bossTimer = ASTRA_DATA.BOSS.durationSeconds;
      this.bossAttackTimer = 1.9;
      this.bossGroup.visible = true;
      this.bossGroup.position.set(0, 0.3, -27);

      this._addShake(0.55, 0.4);
      if (global.AstraSound) AstraSound.playBossEntrance();
      if (this.ui.onAlert) this.ui.onAlert('🔥 BOSS MWOSA! APNA POWER SE BLAST KARO!', 'danger');
    }

    _spawnBossOrb() {
      const laneIdx = Math.floor(this._rand() * 3);
      const isCounterOrb = this._rand() < 0.45;
      const orb = new THREE.Mesh(
        new THREE.SphereGeometry(0.62, 12, 10),
        new THREE.MeshStandardMaterial({
          color: isCounterOrb ? 0xffd166 : 0xc1121f,
          emissive: isCounterOrb ? 0xd4a84b : 0xff2a2a,
          emissiveIntensity: 0.95
        })
      );
      orb.position.set(LANES[laneIdx], 1.25, -25);
      this.scene.add(orb);

      if (global.AstraSound) AstraSound.playTelegraph();
      this.obstacles.push({
        kind: isCounterOrb ? 'boss_counter' : 'boss_hazard',
        mesh: orb,
        lane: laneIdx,
        isLow: false,
        isHigh: false,
        closeCallDone: false
      });
    }

    _damageBoss(amount, hitX) {
      this.bossHp -= amount;
      this.bossHitsTotal += 1;
      this.score += 150;
      this._spawnDebris(hitX || 0, 2.5, -25, '#FFD166', 16);
      this._addShake(0.24, 0.28);
      if (global.AstraSound) AstraSound.playBossHit();
      if (this.bossHp <= 0) {
        this.bossActive = false;
        this.bossGroup.visible = false;
        this.score += 600;
        this._spawnDebris(0, 3.0, -25, '#FFD700', 28);
        if (this.ui.onAlert) this.ui.onAlert('⚔️ MWOSA DEFEATED! +600 BONUS!', 'gold');
      }
    }

    /* ---------------- DEBRIS & CAMERA SHAKE ---------------- */
    _spawnDebris(x, y, z, colorHex, count) {
      const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(colorHex || '#FFD166') });
      for (let i = 0; i < (count || 10); i++) {
        const p = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, 0.24), mat);
        p.position.set(x, y, z);
        this.scene.add(p);
        this.particles.push({
          mesh: p,
          vx: (Math.random() - 0.5) * 12,
          vy: 3.5 + Math.random() * 8.5,
          vz: (Math.random() - 0.5) * 12,
          life: 0.65
        });
      }
    }

    _addShake(duration, intensity) {
      this.shakeTimer = Math.max(this.shakeTimer, duration);
      this.shakeIntensity = Math.max(this.shakeIntensity, intensity);
    }

    /* ---------------- MAIN LOOP ---------------- */
    _loop(now) {
      this.rafId = requestAnimationFrame((t) => this._loop(t));
      const rawDt = Math.min(0.05, (now - (this.lastFrameTime || now)) / 1000);
      this.lastFrameTime = now;

      let dt = rawDt;
      if (this.slowMoTimer > 0) {
        this.slowMoTimer -= rawDt * 1000;
        dt = rawDt * ASTRA_DATA.V3_CONFIG.slowMoFactor;
      }

      if (this.state === 'playing') {
        this._updatePlaying(dt, now);
      } else {
        // Live 3D showcase idle behind Menu!
        if (this.heroObj) {
          this.heroObj.group.rotation.y = Math.sin(now * 0.0014) * 0.45;
          this.heroObj.parts.body.position.y = Math.sin(now * 0.003) * 0.05;
        }
        if (this.roadMat.map) this.roadMat.map.offset.y += dt * 0.5;
      }

      this.renderer.render(this.scene, this.camera);
    }

    _updatePlaying(dt, now) {
      if (global.AstraV2 && AstraV2.checkMicJumpTrigger()) {
        this.triggerJump();
      }

      const beat = global.AstraSound ? AstraSound.getBeatData() : { active: false, bass: 0, isBeat: false };
      if (beat.isBeat) {
        this.rimLight.intensity = this.currentWorld.lighting.rimIntensity * (1.3 + beat.bass * 0.5);
      } else {
        this.rimLight.intensity += (this.currentWorld.lighting.rimIntensity - this.rimLight.intensity) * 0.12;
      }

      // Tick unique pickup buff timers
      Object.keys(this.buffs).forEach((k) => {
        if (this.buffs[k] > 0) this.buffs[k] = Math.max(0, this.buffs[k] - dt);
      });

      const jetBoost = this.buffs.jetpack > 0 ? 1.38 : 1.0;
      const speedCap = 54;
      this.speed = Math.min(speedCap, (this.baseSpeed + this.distance * 0.0065) * jetBoost + (beat.active ? beat.bass * 4 : 0));
      const moveZ = this.speed * dt;
      this.distance += moveZ;

      const mult = (global.AstraV2 ? AstraV2.getScoreMultiplier() : 1) * (this.buffs.double_gold > 0 ? 2 : 1);
      this.score += moveZ * 1.5 * mult;

      if (this.roadMat.map) {
        this.roadMat.map.offset.y += moveZ * 0.068;
      }

      // Player X smooth glide
      this.playerX += (this.targetX - this.playerX) * Math.min(1, dt * 16);

      // Player Y (Jetpack flight vs normal gravity)
      if (this.buffs.jetpack > 0) {
        this.playerY += (3.1 - this.playerY) * Math.min(1, dt * 7);
        this.velY = 0;
        this.isGrounded = false;
      } else if (!this.isGrounded || this.playerY > 0) {
        this.velY -= 39 * dt;
        this.playerY += this.velY * dt;
        if (this.playerY <= 0) {
          this.playerY = 0;
          this.velY = 0;
          this.isGrounded = true;
          this.lastGroundedTime = now;
          if (now <= this.bufferedJumpUntil) {
            this.bufferedJumpUntil = 0;
            this.triggerJump();
          } else if (now <= this.bufferedSlideUntil) {
            this.bufferedSlideUntil = 0;
            this.triggerSlide();
          }
        }
      } else {
        this.lastGroundedTime = now;
      }

      if (this.slideTimer > 0) this.slideTimer -= dt;
      if (this.invulnTimer > 0) this.invulnTimer -= dt;
      if (this.attackAnimTimer > 0) this.attackAnimTimer -= dt;

      this._animateHero(dt);

      // Dynamic Follow Camera
      this.camTilt += (0 - this.camTilt) * Math.min(1, dt * 8);
      let sx = 0;
      let sy = 0;
      if (this.shakeTimer > 0) {
        this.shakeTimer -= dt;
        sx = (Math.random() - 0.5) * this.shakeIntensity;
        sy = (Math.random() - 0.5) * this.shakeIntensity;
      }
      this.camera.position.x += (this.playerX * 0.56 + sx - this.camera.position.x) * Math.min(1, dt * 9);
      this.camera.position.y = 4.9 + this.playerY * 0.35 + sy;
      this.camera.rotation.z = this.camTilt;

      // Rewind & Ghost sampling
      this.rewindSampleAccum += dt;
      if (global.AstraV2 && this.rewindSampleAccum >= 0.033) {
        this.rewindSampleAccum = 0;
        AstraV2.pushRewindFrame({
          lane: this.lane,
          playerX: this.playerX,
          playerY: this.playerY,
          distance: this.distance,
          score: this.score
        });
        AstraV2.recordGhostPoint(this.distance, this.lane, this.playerY);
      }

      if (global.AstraV2 && AstraV2.mode === 'ghost') {
        const gp = AstraV2.getGhostPoseAt(this.distance);
        if (gp) {
          this.ghostMesh.visible = true;
          this.ghostMesh.position.set(LANES[Math.round(gp.lane)] || 0, 0.9 + gp.y, -2.2);
        } else {
          this.ghostMesh.visible = false;
        }
      } else {
        this.ghostMesh.visible = false;
      }

      // Endless World Auto-Switch Check (only switches automatically if Auto-Switch is ON!)
      if (this.distance >= this.nextPortalDist && !this.bossActive) {
        this.worldsCleared += 1;
        this.nextPortalDist = this.distance + ASTRA_DATA.V3_CONFIG.worldSegmentMeters;
        const autoOn = !global.AstraV2 || AstraV2.autoSwitchWorlds;
        if (autoOn) {
          if (global.AstraSound) AstraSound.playPortal();
          this._spawnDebris(this.playerX, 1.5, -4, '#FFD166', 18);
          this._clearPropsOnly();
          this._applyWorld(this.worldIndex + 1, true);
          this._prepopulateScenery();
        }
        if (this.worldsCleared % ASTRA_DATA.V3_CONFIG.bossEveryNWorlds === 0) {
          this._startBossFight();
        }
      }

      // Boss MWOSA Update
      if (this.bossActive) {
        this.bossTimer -= dt;
        this.bossAttackTimer -= dt;
        this.bossGroup.position.x = Math.sin(now * 0.0023) * 3.1;
        this.bossGroup.position.y = 0.35 + Math.sin(now * 0.0045) * 0.32;

        if (this.bossAttackTimer <= 0) {
          this.bossAttackTimer = 1.65;
          this._spawnBossOrb();
        }
        if (this.bossTimer <= 0) {
          this.bossActive = false;
          this.bossGroup.visible = false;
        }
      } else {
        this.spawnTimer -= dt * this.hazardBoost;
        if (this.spawnTimer <= 0) {
          this._spawnPattern();
          this.spawnTimer = Math.max(0.66, 1.48 - this.speed * 0.015);
        }

        this.villainTimer -= dt * this.hazardBoost;
        if (this.villainTimer <= 0) {
          this._spawnWorldVillain();
          this.villainTimer = Math.max(2.4, 4.8 - this.worldsCleared * 0.14);
        }
      }

      // Unique Divine Pickup Spawner
      this.pickupTimer -= dt;
      if (this.pickupTimer <= 0) {
        this._spawnUniquePickup();
        this.pickupTimer = 10.5 + this._rand() * 5.0;
      }

      // Dense Living Side Environment Spawner
      this.propTimer -= dt;
      if (this.propTimer <= 0) {
        this._spawnSidePropAt(-132);
        this.propTimer = Math.max(0.24, 11.0 / this.speed);
      }

      this._updateHeroAttacks(dt);
      this._updateObstacles(dt, moveZ);
      this._updateCoins(dt, moveZ);
      this._updatePickups(dt, moveZ);
      this._updatePropsAndParticles(dt, moveZ);

      if (this.ui.onHudUpdate) {
        this.ui.onHudUpdate({
          score: Math.floor(this.score),
          distance: Math.floor(this.distance),
          coins: this.coinCount,
          goldBars: this.goldBars,
          kills: this.kills,
          world: this.currentWorld,
          buffs: this.buffs,
          canRewind: global.AstraV2 ? AstraV2.canRewind() : false
        });
      }
    }

    /* ---------------- REALISTIC HUMANOID ANIMATION ---------------- */
    _animateHero(dt) {
      if (!this.heroObj) return;
      const p = this.heroObj.parts;
      this.runAnimTime += dt * (this.speed * 0.44);
      const swing = Math.sin(this.runAnimTime);

      this.heroObj.group.position.set(this.playerX, this.playerY, 0);
      this.heroObj.group.rotation.y = 0;

      // Subtle lean into lane movement (Subway Surfers juice!)
      const leanZ = (this.playerX - this.targetX) * 0.08;
      p.body.rotation.z = leanZ;

      if (this.slideTimer > 0) {
        p.body.scale.set(1.06, 0.52, 1.15);
        p.body.position.y = -0.08;
        p.chest.rotation.x = 0.35;
      } else {
        const s = ASTRA_DATA.getHero(this.selectedHeroId).visual.scale || 1.0;
        p.body.scale.setScalar(s);
        p.body.position.y = this.isGrounded ? Math.abs(swing) * 0.09 : 0.14;
        p.chest.rotation.x = this.buffs.jetpack > 0 ? -0.35 : -0.14;
      }

      // Articulated Thigh + Knee Bending
      if (this.isGrounded) {
        p.leftLeg.rotation.x = swing * 0.88;
        p.rightLeg.rotation.x = -swing * 0.88;
        p.leftKnee.rotation.x = Math.max(0, -swing * 0.95);
        p.rightKnee.rotation.x = Math.max(0, swing * 0.95);
      } else {
        p.leftLeg.rotation.x = 0.45;
        p.rightLeg.rotation.x = -0.35;
        p.leftKnee.rotation.x = 0.55;
        p.rightKnee.rotation.x = 0.45;
      }

      // Attack Thrust Arm Animation vs Running Arms
      if (this.attackAnimTimer > 0) {
        p.leftArm.rotation.x = -1.45;
        p.rightArm.rotation.x = -1.45;
      } else {
        p.leftArm.rotation.x = -swing * 0.78;
        p.rightArm.rotation.x = swing * 0.78;
      }

      if (p.cape) p.cape.rotation.x = 0.35 + Math.sin(this.runAnimTime * 1.4) * 0.16;
      if (p.leftWing && p.rightWing) {
        const flap = Math.sin(this.runAnimTime * 1.8) * 0.42;
        p.leftWing.rotation.y = flap;
        p.rightWing.rotation.y = -flap;
      }

      // Visual Auras for Hero Power Flash + Divine Pickups
      p.auraRing.material.opacity = this.attackAnimTimer > 0 || this.buffs.trishul > 0 ? 0.88 : 0.0;
      p.auraRing.rotation.z += dt * 6;

      p.kavachSphere.material.opacity = this.buffs.kavach > 0 ? 0.38 : 0.0;
      p.kavachSphere.rotation.y += dt * 1.8;

      p.trishulOrbit.visible = this.buffs.trishul > 0;
      if (p.trishulOrbit.visible) p.trishulOrbit.rotation.y += dt * 7.5;

      p.jetpack.visible = this.buffs.jetpack > 0;

      if (p.shadow) {
        const sc = Math.max(0.3, 1 - this.playerY * 0.16);
        p.shadow.scale.set(sc, sc, 1);
        p.shadow.position.y = -this.playerY + 0.03;
      }
    }

    /* ---------------- REAL HERO ATTACK COLLISIONS ---------------- */
    _updateHeroAttacks(dt) {
      for (let i = this.attacks.length - 1; i >= 0; i--) {
        const atk = this.attacks[i];
        atk.life -= dt;
        atk.mesh.position.z -= atk.speed * dt;

        // Spin / expand signature attacks for juicy visual impact
        if (atk.type === 'shield_throw' || atk.type === 'shell_spin') {
          atk.mesh.rotation.y += dt * 18;
        } else if (atk.type === 'sonic_screech' || atk.type === 'sonic_wing' || atk.type === 'ground_smash') {
          const grow = 1 + dt * 1.45;
          atk.mesh.scale.multiplyScalar(grow);
        }

        let consumed = false;

        // Direct Hit on Boss MWOSA!
        if (this.bossActive && atk.mesh.position.z <= -23 && Math.abs(atk.mesh.position.x - this.bossGroup.position.x) < 3.0) {
          this._damageBoss(1, this.bossGroup.position.x);
          consumed = true;
        }

        // Hit Aliens, Villains, or Obstacles!
        if (!consumed) {
          for (let j = this.obstacles.length - 1; j >= 0; j--) {
            const o = this.obstacles[j];
            if (o.kind === 'boss_counter') continue;
            const dz = Math.abs(atk.mesh.position.z - o.mesh.position.z);
            const dx = Math.abs(atk.mesh.position.x - o.mesh.position.x);
            if (dz < 2.6 && dx < atk.wideRadius) {
              const isEnemy = o.kind === 'villain' || o.kind === 'boss_hazard';
              this.score += isEnemy ? 120 : 45;
              if (isEnemy) this.kills += 1;
              this._spawnDebris(o.mesh.position.x, 1.3, o.mesh.position.z, atk.color, 15);
              this._addShake(0.18, 0.2);
              if (global.AstraSound) AstraSound.playSmash();
              this.scene.remove(o.mesh);
              this.obstacles.splice(j, 1);

              atk.pierce -= 1;
              if (atk.pierce <= 0) {
                consumed = true;
                break;
              }
            }
          }
        }

        if (consumed || atk.life <= 0 || atk.mesh.position.z < -110) {
          this.scene.remove(atk.mesh);
          this.attacks.splice(i, 1);
        }
      }
    }

    _updateObstacles(dt, moveZ) {
      const hasTrishul = this.buffs.trishul > 0;
      const isFlying = this.buffs.jetpack > 0;

      for (let i = this.obstacles.length - 1; i >= 0; i--) {
        const o = this.obstacles[i];
        const speedBoost = o.kind === 'villain' ? 1.2 : (o.kind.startsWith('boss_') ? 1.36 : 1.0);
        o.mesh.position.z += moveZ * speedBoost;

        if (o.kind === 'villain' && !o.attackExecuted && o.mesh.position.z > -48) {
          o.attackExecuted = true;
          if (global.AstraSound) AstraSound.playVillainAttack();
          const atk = o.villain.attackType;
          if (atk === 'side_charge' || atk === 'lane_swerve' || atk === 'leap_ambush' || atk === 'cavalry_charge') {
            o.targetLane = this.lane;
          } else if (atk === 'gravity_pull') {
            if (o.lane < this.lane) this.moveLane(-1);
            else if (o.lane > this.lane) this.moveLane(1);
          }
        }

        if (o.kind === 'villain') {
          const tx = LANES[o.targetLane];
          o.mesh.position.x += (tx - o.mesh.position.x) * Math.min(1, dt * 5.0);
          if (o.villain.attackType === 'rolling_boulder' || o.villain.attackType === 'pumpkin_roll') {
            o.mesh.rotation.x += dt * 6;
          }
        }

        const dz = Math.abs(o.mesh.position.z);
        const dx = Math.abs(o.mesh.position.x - this.playerX);

        // Divya Trishul Auto-Destroy Aura clears anything approaching closely!
        if (hasTrishul && o.kind !== 'boss_counter' && dz < 4.5 && dx < 2.2) {
          this.score += 90;
          if (o.kind === 'villain') this.kills += 1;
          this._spawnDebris(o.mesh.position.x, 1.4, o.mesh.position.z, '#FFD700', 16);
          if (global.AstraSound) AstraSound.playSmash();
          this.scene.remove(o.mesh);
          this.obstacles.splice(i, 1);
          continue;
        }

        if (dz < 1.38 && dx < 1.15) {
          if (o.kind === 'boss_counter') {
            this._damageBoss(1, o.mesh.position.x);
            this.scene.remove(o.mesh);
            this.obstacles.splice(i, 1);
            continue;
          }

          const clearedLow = o.isLow && this.playerY > 1.0;
          const clearedHigh = o.isHigh && this.slideTimer > 0;
          if (!clearedLow && !clearedHigh && !isFlying) {
            if (this.invulnTimer > 0) {
              this._spawnDebris(o.mesh.position.x, 1.2, 0, '#FFD166', 12);
              this.scene.remove(o.mesh);
              this.obstacles.splice(i, 1);
              continue;
            } else if (this.buffs.kavach > 0) {
              // Vajra Kavach absorbs hit!
              this.buffs.kavach = 0;
              this.invulnTimer = 1.6;
              this._spawnDebris(this.playerX, 1.2, 0, '#38BDF8', 20);
              this._addShake(0.32, 0.35);
              if (global.AstraSound) AstraSound.playSmash();
              if (this.ui.onAlert) this.ui.onAlert('🛡️ VAJRA KAVACH SAVED YOU!', 'gold');
              this.scene.remove(o.mesh);
              this.obstacles.splice(i, 1);
              continue;
            } else {
              this._triggerGameOver();
              return;
            }
          }
        } else if (!o.closeCallDone && dz < 1.55 && dx < ASTRA_DATA.V3_CONFIG.closeCallRadius && dx >= 1.15) {
          o.closeCallDone = true;
          this.slowMoTimer = ASTRA_DATA.V3_CONFIG.slowMoDurationMs;
          this.score += 55;
          if (global.AstraSound) AstraSound.playCloseCall();
          if (this.ui.onAlert) this.ui.onAlert('⚡ CLOSE CALL! +55', 'gold');
        }

        if (o.mesh.position.z > 14) {
          this.scene.remove(o.mesh);
          this.obstacles.splice(i, 1);
        }
      }
    }

    _updateCoins(dt, moveZ) {
      const magnet = this.buffs.magnet > 0 || this.buffs.jetpack > 0;
      const mult = this.buffs.double_gold > 0 ? 2 : 1;

      for (let i = this.coins.length - 1; i >= 0; i--) {
        const c = this.coins[i];
        c.mesh.position.z += moveZ;
        if (c.isGoldBar) c.mesh.rotation.y += dt * 3.5;
        else c.mesh.rotation.z += dt * 4.5;

        if (magnet && c.mesh.position.z > -20 && c.mesh.position.z < 2) {
          c.mesh.position.x += (this.playerX - c.mesh.position.x) * Math.min(1, dt * 14);
          c.mesh.position.y += (this.playerY + 1.1 - c.mesh.position.y) * Math.min(1, dt * 14);
        }

        const dz = Math.abs(c.mesh.position.z);
        const dx = Math.abs(c.mesh.position.x - this.playerX);
        const dy = Math.abs(c.mesh.position.y - (this.playerY + 1.1));

        if (dz < 1.5 && dx < 1.35 && dy < 1.5) {
          this.coinCount += c.value * mult;
          this.combo += 1;
          this.score += (c.isGoldBar ? 100 : 18) * mult;
          if (c.isGoldBar) {
            this.goldBars += 1;
            if (global.AstraSound) AstraSound.playGoldBar();
            if (this.ui.onAlert) this.ui.onAlert('🪙 SONA BAR! +' + (100 * mult), 'gold');
          } else if (global.AstraSound) {
            AstraSound.playCoin(this.combo);
          }
          this.scene.remove(c.mesh);
          this.coins.splice(i, 1);
          continue;
        }

        if (c.mesh.position.z > 12) {
          this.scene.remove(c.mesh);
          this.coins.splice(i, 1);
        }
      }
    }

    _updatePickups(dt, moveZ) {
      for (let i = this.pickups.length - 1; i >= 0; i--) {
        const pk = this.pickups[i];
        pk.mesh.position.z += moveZ;
        pk.mesh.rotation.y += dt * 3.2;

        const dz = Math.abs(pk.mesh.position.z);
        const dx = Math.abs(pk.mesh.position.x - this.playerX);
        if (dz < 1.6 && dx < 1.45) {
          const info = ASTRA_DATA.UNIQUE_PICKUPS[pk.id];
          this.buffs[pk.id] = info.duration;
          this.score += 125;
          this._spawnDebris(pk.mesh.position.x, 1.3, 0, info.color, 18);
          if (global.AstraSound) AstraSound.playPickup(pk.id);
          if (this.ui.onAlert) this.ui.onAlert(info.icon + ' ' + info.name.toUpperCase() + '! ' + info.desc, 'gold');
          this.scene.remove(pk.mesh);
          this.pickups.splice(i, 1);
          continue;
        }

        if (pk.mesh.position.z > 12) {
          this.scene.remove(pk.mesh);
          this.pickups.splice(i, 1);
        }
      }
    }

    _updatePropsAndParticles(dt, moveZ) {
      for (let i = this.props.length - 1; i >= 0; i--) {
        const p = this.props[i];
        p.mesh.position.z += moveZ;
        if (p.mesh.position.z > 18) {
          this.scene.remove(p.mesh);
          this.props.splice(i, 1);
        }
      }
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const pt = this.particles[i];
        pt.life -= dt;
        pt.vy -= 22 * dt;
        pt.mesh.position.x += pt.vx * dt;
        pt.mesh.position.y += pt.vy * dt;
        pt.mesh.position.z += pt.vz * dt;
        pt.mesh.rotation.x += dt * 7;
        if (pt.life <= 0) {
          this.scene.remove(pt.mesh);
          this.particles.splice(i, 1);
        }
      }
    }

    _triggerGameOver() {
      this.state = 'gameover';
      this._addShake(0.45, 0.45);
      this._spawnDebris(this.playerX, 1.2, 0, '#EF233C', 20);

      if (global.AstraV2) {
        AstraV2.recordScar(this.currentWorld.id, this.distance, this.lane);
      }
      if (this.score > this.bestScore) {
        this.bestScore = Math.floor(this.score);
        localStorage.setItem('astra_v3_best', String(this.bestScore));
      }
      if (global.AstraSound) {
        AstraSound.stopBgm();
        AstraSound.playGameOver();
      }
      if (this.ui.onGameOver) {
        this.ui.onGameOver({
          score: Math.floor(this.score),
          bestScore: this.bestScore,
          distance: Math.floor(this.distance),
          coins: this.coinCount,
          goldBars: this.goldBars,
          kills: this.kills,
          worldsCleared: this.worldsCleared,
          bossHits: this.bossHitsTotal,
          worldName: this.currentWorld.name,
          heroId: this.selectedHeroId,
          heroName: ASTRA_DATA.getHero(this.selectedHeroId).name,
          canRewind: global.AstraV2 ? AstraV2.canRewind() : false
        });
      }
    }
  }

  global.AstraGameEngine = AstraGameEngine;
})(window);
