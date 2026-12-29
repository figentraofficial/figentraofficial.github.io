/* ==========================================================================
   VARNOVYA: ASTRAGUARD v2 — 3D MULTIVERSE ACTION RUNNER ENGINE
   Sculpted 3D Heroes, 15 Worlds, Active Attacking Villains, Boss MWOSA,
   Close-Call Slow-Mo, 5s Rewind, Ghost Runner & MP3 Beat-Sync Visuals
   ========================================================================== */

(function (global) {
  'use strict';

  const LANES = [-2.6, 0, 2.6];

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
      this.skyMesh = null;

      // Entities
      this.heroObj = null;
      this.ghostMesh = null;
      this.bossGroup = null;
      this.obstacles = [];
      this.coins = [];
      this.props = [];
      this.particles = [];
      this.scarsMeshes = [];
      this.portalMesh = null;

      // Game State
      this.state = 'menu'; // menu | playing | gameover | paused
      this.selectedHeroId = localStorage.getItem('astra_v2_hero') || 'veer';
      this.worldIndex = 0;
      this.currentWorld = ASTRA_DATA.getWorldByIndex(0);
      this.worldsCleared = 0;
      this.nextPortalDist = ASTRA_DATA.V2_CONFIG.worldSegmentMeters;

      // Player Physics
      this.lane = 1; // 0, 1, 2
      this.targetX = 0;
      this.playerX = 0;
      this.playerY = 0;
      this.velY = 0;
      this.isGrounded = true;
      this.lastGroundedTime = 0;
      this.slideTimer = 0;
      this.invulnTimer = 0;

      // Input Buffering
      this.bufferedJumpUntil = 0;
      this.bufferedSlideUntil = 0;

      // Run Metrics
      this.speed = 26;
      this.baseSpeed = 26;
      this.distance = 0;
      this.score = 0;
      this.coinCount = 0;
      this.combo = 0;
      this.bestScore = Number(localStorage.getItem('astra_v2_best') || 0);
      this.hazardBoost = 1.0;

      // Hero Power
      this.powerActiveTimer = 0;
      this.powerCooldownTimer = 0;

      // Villain & Boss Timers
      this.spawnTimer = 0;
      this.villainTimer = 3.6;
      this.propTimer = 0;
      this.bossActive = false;
      this.bossTimer = 0;
      this.bossHp = 4;
      this.bossHitsTotal = 0;
      this.bossAttackTimer = 2.5;
      this.bossTargetLane = 1;

      // Juice (Slow-mo, Camera Shake, Tilt)
      this.slowMoTimer = 0;
      this.shakeTimer = 0;
      this.shakeIntensity = 0;
      this.camTilt = 0;
      this.runAnimTime = 0;
      this.rewindSampleAccum = 0;

      // Loop
      this.lastFrameTime = 0;
      this.rafId = null;

      this._initThree();
      this._initControls();
      this.setHero(this.selectedHeroId);
      this._applyWorld(0, false);
      this._loop(performance.now());
    }

    /* ---------------- THREE.JS SETUP ---------------- */
    _initThree() {
      this.scene = new THREE.Scene();
      this.scene.fog = new THREE.FogExp2(0x141519, 0.012);

      const w = this.canvas.clientWidth || global.innerWidth;
      const h = this.canvas.clientHeight || global.innerHeight;
      this.camera = new THREE.PerspectiveCamera(62, w / h, 0.1, 220);
      this.camera.position.set(0, 4.7, 7.6);
      this.camera.lookAt(0, 1.5, -14);

      this.renderer = new THREE.WebGLRenderer({
        canvas: this.canvas,
        antialias: true,
        powerPreference: 'high-performance',
        preserveDrawingBuffer: true
      });
      this.renderer.setPixelRatio(Math.min(global.devicePixelRatio || 1, 1.75));
      this.renderer.setSize(w, h, false);
      this.renderer.shadowMap.enabled = false; // Contact shadows keep 60 FPS on budget phones

      // 3-Point Realistic Lighting (Ambient + Sun Key + Warm Rim)
      this.ambientLight = new THREE.HemisphereLight(0xffe8c8, 0x262933, 0.78);
      this.scene.add(this.ambientLight);

      this.sunLight = new THREE.DirectionalLight(0xffe4b5, 1.3);
      this.sunLight.position.set(14, 24, 10);
      this.scene.add(this.sunLight);

      this.rimLight = new THREE.DirectionalLight(0xffb347, 0.9);
      this.rimLight.position.set(-12, 10, -18);
      this.scene.add(this.rimLight);

      // Sky Backdrop Dome
      const skyGeo = new THREE.SphereGeometry(140, 16, 12);
      const skyMat = new THREE.MeshBasicMaterial({ side: THREE.BackSide, fog: false });
      this.skyMesh = new THREE.Mesh(skyGeo, skyMat);
      this.scene.add(this.skyMesh);

      // Infinite 3-Lane Road
      const roadGeo = new THREE.PlaneGeometry(11.2, 220);
      this.roadMat = new THREE.MeshStandardMaterial({ roughness: 0.78, metalness: 0.12 });
      this.roadMesh = new THREE.Mesh(roadGeo, this.roadMat);
      this.roadMesh.rotation.x = -Math.PI / 2;
      this.roadMesh.position.set(0, 0, -90);
      this.scene.add(this.roadMesh);

      // Ghost Shadow Runner Mesh
      this.ghostMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.42, 0.32, 1.75, 10),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.42, wireframe: true })
      );
      this.ghostMesh.visible = false;
      this.scene.add(this.ghostMesh);

      // Boss MWOSA Mesh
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

    /* ---------------- HERO SELECTION ---------------- */
    setHero(heroId) {
      const data = ASTRA_DATA.getHero(heroId);
      this.selectedHeroId = data.id;
      localStorage.setItem('astra_v2_hero', data.id);

      if (this.heroObj && this.heroObj.group) {
        this.scene.remove(this.heroObj.group);
      }
      this.heroObj = AstraTextures.buildHeroMesh(data);
      this.heroObj.group.position.set(this.playerX, this.playerY, 0);
      this.scene.add(this.heroObj.group);
      return data;
    }

    /* ---------------- WORLD SWITCH & LIGHTING ---------------- */
    _applyWorld(idx, announce) {
      this.worldIndex = idx;
      this.currentWorld = ASTRA_DATA.getWorldByIndex(idx);
      const w = this.currentWorld;
      const L = w.lighting;

      const isMidnight = global.AstraV2 && AstraV2.isMidnightActive();
      const isBattery = global.AstraV2 && AstraV2.isBatteryAlertActive();

      // Road & Sky Procedural HD Textures
      this.roadMat.map = AstraTextures.getRoadTexture(w.road);
      this.roadMat.needsUpdate = true;

      this.skyMesh.material.map = AstraTextures.getSkyTexture(w);
      this.skyMesh.material.color.set(isMidnight ? '#4A5578' : (isBattery ? '#994444' : '#FFFFFF'));
      this.skyMesh.material.needsUpdate = true;

      // Natural Lighting (Neon strictly limited to Cyber City / subtle AI)
      this.scene.fog.color.set(isMidnight ? '#090D1A' : (isBattery ? '#2B0D12' : L.fogColor));
      this.scene.fog.density = isMidnight ? L.fogDensity * 1.25 : L.fogDensity;

      this.ambientLight.color.set(L.ambientColor);
      this.ambientLight.intensity = isMidnight ? L.ambientIntensity * 0.65 : L.ambientIntensity;
      this.sunLight.color.set(L.sunColor);
      this.sunLight.intensity = isMidnight ? L.sunIntensity * 0.58 : L.sunIntensity;
      this.rimLight.color.set(isBattery ? '#FF3B30' : L.rimColor);
      this.rimLight.intensity = L.rimIntensity;

      if (global.AstraSound) {
        AstraSound.setWorldTheme(w.audioTheme);
      }

      // Render Permadeath Scars for this world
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
      const scars = AstraV2.getScarsForWorld(worldId);
      scars.forEach((s) => {
        const marker = new THREE.Mesh(
          new THREE.RingGeometry(0.45, 0.72, 12),
          new THREE.MeshBasicMaterial({ color: 0xa81824, side: THREE.DoubleSide })
        );
        marker.rotation.x = -Math.PI / 2;
        marker.position.set(LANES[s.l] || 0, 0.05, -25 - (s.d % 80));
        this.scene.add(marker);
        this.scarsMeshes.push(marker);
      });
    }

    /* ---------------- CONTROLS (SWIPE + KEYBOARD + BUFFER) ---------------- */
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
        if (Math.abs(dx) < 22 && Math.abs(dy) < 22) return;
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
        } else if (e.code === 'KeyE' || e.code === 'ShiftLeft') {
          this.triggerPower();
        } else if (e.code === 'KeyR') {
          this.triggerRewind();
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
      const now = performance.now();
      const canCoyote = this.isGrounded || (now - this.lastGroundedTime <= ASTRA_DATA.V2_CONFIG.coyoteTimeMs);
      if (canCoyote) {
        const hero = ASTRA_DATA.getHero(this.selectedHeroId);
        this.velY = 14.8 * hero.stats.jump;
        this.isGrounded = false;
        this.slideTimer = 0;
        if (global.AstraSound) AstraSound.playJump();
      } else {
        this.bufferedJumpUntil = now + ASTRA_DATA.V2_CONFIG.inputBufferMs;
      }
    }

    triggerSlide() {
      const now = performance.now();
      if (this.isGrounded) {
        this.slideTimer = 0.62;
        if (global.AstraSound) AstraSound.playSlide();
      } else {
        // Fast-drop slam into slide
        this.velY = -24;
        this.bufferedSlideUntil = now + ASTRA_DATA.V2_CONFIG.inputBufferMs;
      }
    }

    triggerPower() {
      if (this.state !== 'playing') return;
      if (this.powerCooldownTimer > 0 || this.powerActiveTimer > 0) return;
      const hero = ASTRA_DATA.getHero(this.selectedHeroId);
      this.powerActiveTimer = hero.powerDuration;
      this.powerCooldownTimer = hero.powerCooldown;
      this._addShake(0.28, 0.25);
      if (global.AstraSound) AstraSound.playPower();
      if (this.ui.onAlert) this.ui.onAlert(hero.powerName.toUpperCase() + ' ACTIVE!', 'gold');
    }

    /* ---------------- 5-SECOND TIME-REWIND ---------------- */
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
      this.invulnTimer = 2.0;

      // Clear immediate hazards near player
      this.obstacles = this.obstacles.filter((o) => {
        if (o.mesh.position.z > -32) {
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
      if (this.ui.onAlert) this.ui.onAlert('⏪ TIME REWOUND! GO!', 'gold');
      return true;
    }

    /* ---------------- START / INSTANT ZERO-WAIT RESTART ---------------- */
    startGame(mode) {
      this._clearEntities();
      const initCfg = global.AstraV2 ? AstraV2.startRun(mode) : { startDistance: 0, startScore: 0, startWorldIndex: 0, hazardBoost: 1.0 };

      this.state = 'playing';
      this.lane = 1;
      this.targetX = 0;
      this.playerX = 0;
      this.playerY = 0;
      this.velY = 0;
      this.isGrounded = true;
      this.slideTimer = 0;
      this.invulnTimer = 1.0;

      const hero = ASTRA_DATA.getHero(this.selectedHeroId);
      this.baseSpeed = 26 * hero.stats.speed;
      this.speed = this.baseSpeed;
      this.distance = initCfg.startDistance;
      this.score = initCfg.startScore;
      this.coinCount = 0;
      this.combo = 0;
      this.worldsCleared = initCfg.startWorldIndex;
      this.hazardBoost = initCfg.hazardBoost;
      this.nextPortalDist = this.distance + ASTRA_DATA.V2_CONFIG.worldSegmentMeters;

      this.powerActiveTimer = 0;
      this.powerCooldownTimer = 0;
      this.spawnTimer = 0.8;
      this.villainTimer = 3.2;
      this.bossActive = false;
      this.bossGroup.visible = false;
      this.bossHitsTotal = 0;

      this._applyWorld(initCfg.startWorldIndex, true);
      if (global.AstraSound) {
        AstraSound.init();
        AstraSound.startBgm(this.currentWorld.audioTheme);
      }
      if (this.ui.onStateChange) this.ui.onStateChange('playing');
    }

    _clearEntities() {
      this.obstacles.forEach((o) => this.scene.remove(o.mesh));
      this.coins.forEach((c) => this.scene.remove(c.mesh));
      this.props.forEach((p) => this.scene.remove(p.mesh));
      this.particles.forEach((p) => this.scene.remove(p.mesh));
      if (this.portalMesh) {
        this.scene.remove(this.portalMesh);
        this.portalMesh = null;
      }
      this.obstacles = [];
      this.coins = [];
      this.props = [];
      this.particles = [];
    }

    /* ---------------- SPAWNERS (OBSTACLES, COINS, ACTIVE VILLAINS) ---------------- */
    _rand() {
      return global.AstraV2 ? AstraV2.nextRandom() : Math.random();
    }

    _spawnPattern() {
      const laneIdx = Math.floor(this._rand() * 3);
      const isRiskLane = this._rand() < 0.34;
      const obsTypeRoll = this._rand();

      // Standard sculpted obstacle (barrier / low hurdle / overhead gate)
      const isLow = obsTypeRoll < 0.42;
      const isHigh = !isLow && obsTypeRoll < 0.72;
      const w = this.currentWorld;
      const col = isHigh ? w.road.lineColor : w.road.shoulderColor;

      const g = new THREE.Group();
      const mat = new THREE.MeshStandardMaterial({ color: new THREE.Color(col), roughness: 0.45, metalness: 0.35 });
      if (isLow) {
        const bar = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.9, 0.75), mat);
        bar.position.y = 0.48;
        g.add(bar);
      } else if (isHigh) {
        const beam = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.75, 0.7), mat);
        beam.position.y = 2.05;
        const pL = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 2.3, 6), mat);
        pL.position.set(-1.0, 1.15, 0);
        const pR = pL.clone();
        pR.position.x = 1.0;
        g.add(beam, pL, pR);
      } else {
        const block = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.85, 2.1, 8), mat);
        block.position.y = 1.05;
        g.add(block);
      }
      g.add(AstraTextures.createContactShadow(0.9, 0.65));
      g.position.set(LANES[laneIdx], 0, -115);
      this.scene.add(g);

      this.obstacles.push({
        kind: 'obstacle',
        mesh: g,
        lane: laneIdx,
        isLow,
        isHigh,
        closeCallDone: false
      });

      // Spawn Coins (Risk-Reward lane spawns 2x Golden Coins right behind/above obstacle)
      const coinLane = isRiskLane ? laneIdx : (laneIdx + 1 + Math.floor(this._rand() * 2)) % 3;
      const coinY = isRiskLane && isLow ? 2.15 : 1.05;
      for (let i = 0; i < 4; i++) {
        const cMesh = new THREE.Mesh(
          new THREE.CylinderGeometry(0.36, 0.36, 0.12, 12),
          new THREE.MeshStandardMaterial({
            color: isRiskLane ? 0xffd700 : 0xd4a84b,
            emissive: isRiskLane ? 0xff9f1c : 0x5c4210,
            emissiveIntensity: 0.45,
            metalness: 0.8,
            roughness: 0.2
          })
        );
        cMesh.rotation.x = Math.PI / 2;
        cMesh.position.set(LANES[coinLane], coinY, -104 - i * 4.2);
        this.scene.add(cMesh);
        this.coins.push({ mesh: cMesh, value: isRiskLane ? 2 : 1 });
      }
    }

    // Active World-Specific Villain Ambush & Attack!
    _spawnWorldVillain() {
      const w = this.currentWorld;
      const list = w.villains || [];
      if (!list.length) return;

      const vData = list[Math.floor(this._rand() * list.length)];
      const spawnLane = this.lane; // Targets player's current lane for real tension!
      const mesh = AstraTextures.buildVillainMesh(vData, w);
      mesh.position.set(LANES[spawnLane], 0, -105);
      this.scene.add(mesh);

      // 1-Second Telegraph Warning Cue
      if (global.AstraSound) AstraSound.playTelegraph(vData.attackType);
      if (this.ui.onAlert) {
        this.ui.onAlert('⚠️ ' + vData.telegraphText + ' (' + vData.dodgeHint + ')', 'danger');
      }

      this.obstacles.push({
        kind: 'villain',
        villain: vData,
        worldTheme: w.audioTheme,
        mesh,
        lane: spawnLane,
        targetLane: spawnLane,
        isLow: ['mud_rush', 'ground_grab', 'ground_drill', 'charge_ram', 'ground_erupt'].includes(vData.attackType),
        isHigh: ['sky_dive', 'aerial_lock', 'fog_jumpscare', 'arrow_rain', 'boxing_punch', 'beam_sweep'].includes(vData.attackType),
        attackExecuted: false,
        closeCallDone: false
      });
    }

    _spawnSideProp() {
      const style = this.currentWorld.road.propStyle;
      [-1, 1].forEach((side) => {
        const mesh = AstraTextures.buildWorldProp(style);
        mesh.position.set(side * (7.2 + this._rand() * 3.2), 0, -125);
        this.scene.add(mesh);
        this.props.push({ mesh });
      });
    }

    /* ---------------- BOSS MWOSA PORTAL BATTLE ---------------- */
    _startBossFight() {
      this.bossActive = true;
      this.bossHp = ASTRA_DATA.BOSS.baseHp + Math.floor(this.worldsCleared / 3);
      this.bossTimer = ASTRA_DATA.BOSS.durationSeconds;
      this.bossAttackTimer = 2.2;
      this.bossGroup.visible = true;
      this.bossGroup.position.set(0, 0.4, -26);

      this._addShake(0.6, 0.45);
      if (global.AstraSound) AstraSound.playBossEntrance();
      if (this.ui.onAlert) this.ui.onAlert('🔥 IMMORTAL BOSS MWOSA APPEARS! COUNTER ORBS!', 'danger');
    }

    _spawnBossOrb() {
      const laneIdx = Math.floor(this._rand() * 3);
      const isCounterOrb = this._rand() < 0.48; // Gold counter orb damages MWOSA!
      const orb = new THREE.Mesh(
        new THREE.SphereGeometry(0.62, 12, 10),
        new THREE.MeshStandardMaterial({
          color: isCounterOrb ? 0xffd166 : 0xc1121f,
          emissive: isCounterOrb ? 0xd4a84b : 0xff2a2a,
          emissiveIntensity: 0.9,
          roughness: 0.2
        })
      );
      orb.position.set(LANES[laneIdx], 1.25, -24);
      this.scene.add(orb);

      if (global.AstraSound) AstraSound.playTelegraph('boss_orb');
      this.obstacles.push({
        kind: isCounterOrb ? 'boss_counter' : 'boss_hazard',
        mesh: orb,
        lane: laneIdx,
        isLow: false,
        isHigh: false,
        closeCallDone: false
      });
    }

    /* ---------------- PARTICLES & DEBRIS SMASH ---------------- */
    _spawnDebris(x, y, z, colorHex, count) {
      const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(colorHex || '#D4A84B') });
      for (let i = 0; i < (count || 10); i++) {
        const p = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.22), mat);
        p.position.set(x, y, z);
        this.scene.add(p);
        this.particles.push({
          mesh: p,
          vx: (Math.random() - 0.5) * 11,
          vy: 3 + Math.random() * 8,
          vz: (Math.random() - 0.5) * 11,
          life: 0.65
        });
      }
    }

    _addShake(duration, intensity) {
      this.shakeTimer = Math.max(this.shakeTimer, duration);
      this.shakeIntensity = Math.max(this.shakeIntensity, intensity);
    }

    /* ---------------- MAIN GAME LOOP ---------------- */
    _loop(now) {
      this.rafId = requestAnimationFrame((t) => this._loop(t));
      const rawDt = Math.min(0.05, (now - (this.lastFrameTime || now)) / 1000);
      this.lastFrameTime = now;

      // Micro Slow-Mo Close-Call
      let dt = rawDt;
      if (this.slowMoTimer > 0) {
        this.slowMoTimer -= rawDt * 1000;
        dt = rawDt * ASTRA_DATA.V2_CONFIG.slowMoFactor;
      }

      if (this.state === 'playing') {
        this._updatePlaying(dt, now);
      } else {
        // Menu idle hero showcase animation
        if (this.heroObj) {
          this.heroObj.group.rotation.y = Math.sin(now * 0.0012) * 0.35;
        }
      }

      this.renderer.render(this.scene, this.camera);
    }

    _updatePlaying(dt, now) {
      // Optional Mic Shout-to-Jump
      if (global.AstraV2 && AstraV2.checkMicJumpTrigger()) {
        this.triggerJump();
      }

      // MP3 Beat-Sync Energy
      const beat = global.AstraSound ? AstraSound.getBeatData() : { energy: 0, isBeat: false };
      if (beat.isBeat) {
        this.rimLight.intensity = this.currentWorld.lighting.rimIntensity * (1.25 + beat.bass * 0.5);
      } else {
        this.rimLight.intensity += (this.currentWorld.lighting.rimIntensity - this.rimLight.intensity) * 0.12;
      }

      // Progressive Speed + Score
      const speedCap = 52;
      this.speed = Math.min(speedCap, this.baseSpeed + this.distance * 0.008 + (beat.active ? beat.bass * 4 : 0));
      const moveZ = this.speed * dt;
      this.distance += moveZ;

      const mult = global.AstraV2 ? AstraV2.getScoreMultiplier() : 1;
      this.score += moveZ * 1.4 * mult;

      // Road Texture Scroll
      if (this.roadMat.map) {
        this.roadMat.map.offset.y += moveZ * 0.065;
      }

      // Player X smooth lane glide + Y gravity
      this.playerX += (this.targetX - this.playerX) * Math.min(1, dt * 16);
      if (!this.isGrounded) {
        this.velY -= 38 * dt;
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
      if (this.powerActiveTimer > 0) this.powerActiveTimer -= dt;
      if (this.powerCooldownTimer > 0) this.powerCooldownTimer = Math.max(0, this.powerCooldownTimer - dt);

      // Sculpted Hero Animation (limbs, wings, cape, aura)
      this._animateHero(dt);

      // Camera Follow + Dynamic Tilt + Shake
      this.camTilt += (0 - this.camTilt) * Math.min(1, dt * 8);
      let sx = 0;
      let sy = 0;
      if (this.shakeTimer > 0) {
        this.shakeTimer -= dt;
        sx = (Math.random() - 0.5) * this.shakeIntensity;
        sy = (Math.random() - 0.5) * this.shakeIntensity;
      }
      this.camera.position.x += (this.playerX * 0.58 + sx - this.camera.position.x) * Math.min(1, dt * 9);
      this.camera.position.y = 4.7 + this.playerY * 0.3 + sy;
      this.camera.rotation.z = this.camTilt;

      // Record 5s Rewind Buffer & Ghost Samples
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

      // Ghost Shadow Runner Playback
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

      // World Transition Portal Check
      if (this.distance >= this.nextPortalDist && !this.bossActive) {
        this.worldsCleared += 1;
        this.nextPortalDist = this.distance + ASTRA_DATA.V2_CONFIG.worldSegmentMeters;
        if (global.AstraSound) AstraSound.playPortal();
        this._spawnDebris(this.playerX, 1.5, -4, '#D4A84B', 16);
        this._applyWorld(this.worldIndex + 1, true);

        if (this.worldsCleared % ASTRA_DATA.V2_CONFIG.bossEveryNWorlds === 0) {
          this._startBossFight();
        }
      }

      // Boss MWOSA Active Update
      if (this.bossActive) {
        this.bossTimer -= dt;
        this.bossAttackTimer -= dt;
        this.bossGroup.position.x = Math.sin(now * 0.0022) * 3.1;
        this.bossGroup.position.y = 0.4 + Math.sin(now * 0.004) * 0.35;

        if (this.bossAttackTimer <= 0) {
          this.bossAttackTimer = 1.65;
          this._spawnBossOrb();
        }
        if (this.bossTimer <= 0 || this.bossHp <= 0) {
          this.bossActive = false;
          this.bossGroup.visible = false;
          if (this.bossHp <= 0) {
            this.score += 500;
            this._spawnDebris(0, 2.8, -24, '#D4A84B', 24);
            if (this.ui.onAlert) this.ui.onAlert('⚔️ MWOSA RETREATS! +500 BONUS!', 'gold');
          }
        }
      } else {
        // Normal Spawners
        this.spawnTimer -= dt * this.hazardBoost;
        if (this.spawnTimer <= 0) {
          this._spawnPattern();
          this.spawnTimer = Math.max(0.68, 1.55 - this.speed * 0.016);
        }

        // World-Specific Active Villains Attack Spawner
        this.villainTimer -= dt * this.hazardBoost;
        if (this.villainTimer <= 0) {
          this._spawnWorldVillain();
          this.villainTimer = Math.max(2.6, 5.2 - this.worldsCleared * 0.15);
        }
      }

      // Side Scenery Props
      this.propTimer -= dt;
      if (this.propTimer <= 0) {
        this._spawnSideProp();
        this.propTimer = 0.42;
      }

      this._updateObstacles(dt, moveZ);
      this._updateCoins(dt, moveZ);
      this._updatePropsAndParticles(dt, moveZ);

      // Live HUD Callback
      if (this.ui.onHudUpdate) {
        this.ui.onHudUpdate({
          score: Math.floor(this.score),
          distance: Math.floor(this.distance),
          coins: this.coinCount,
          world: this.currentWorld,
          powerActive: this.powerActiveTimer > 0,
          powerCooldown: Math.ceil(this.powerCooldownTimer),
          canRewind: global.AstraV2 ? AstraV2.canRewind() : false
        });
      }
    }

    _animateHero(dt) {
      if (!this.heroObj) return;
      const p = this.heroObj.parts;
      this.runAnimTime += dt * (this.speed * 0.42);
      const swing = Math.sin(this.runAnimTime);

      this.heroObj.group.position.set(this.playerX, this.playerY, 0);
      this.heroObj.group.rotation.y = 0;

      // Slide squash vs normal running posture
      if (this.slideTimer > 0) {
        p.body.scale.set(1.08, 0.52, 1.15);
        p.body.position.y = -0.1;
      } else {
        p.body.scale.set(1, 1, 1);
        p.body.position.y = this.isGrounded ? Math.abs(swing) * 0.08 : 0.12;
      }

      p.leftLeg.rotation.x = this.isGrounded ? swing * 0.85 : 0.45;
      p.rightLeg.rotation.x = this.isGrounded ? -swing * 0.85 : -0.35;
      p.leftArm.rotation.x = -swing * 0.72;
      p.rightArm.rotation.x = swing * 0.72;

      if (p.cape) p.cape.rotation.x = 0.35 + Math.sin(this.runAnimTime * 1.3) * 0.14;
      if (p.leftWing && p.rightWing) {
        const flap = Math.sin(this.runAnimTime * 1.6) * 0.38;
        p.leftWing.rotation.y = flap;
        p.rightWing.rotation.y = -flap;
      }

      // Power Aura visibility
      if (p.auraRing) {
        p.auraRing.material.opacity = this.powerActiveTimer > 0 ? 0.82 : 0.0;
        p.auraRing.rotation.z += dt * 4.5;
      }

      // Ground contact shadow shrinks with jump height
      if (p.shadow) {
        const s = Math.max(0.35, 1 - this.playerY * 0.18);
        p.shadow.scale.set(s, s, 1);
        p.shadow.position.y = -this.playerY + 0.03;
      }
    }

    _updateObstacles(dt, moveZ) {
      const hero = ASTRA_DATA.getHero(this.selectedHeroId);
      const isFlyingPower = this.powerActiveTimer > 0 && (hero.id === 'garud' || hero.id === 'flygirl');
      if (isFlyingPower && this.playerY < 2.2) {
        this.playerY += (2.2 - this.playerY) * Math.min(1, dt * 8);
      }

      for (let i = this.obstacles.length - 1; i >= 0; i--) {
        const o = this.obstacles[i];
        const speedBoost = o.kind === 'villain' ? 1.24 : (o.kind.startsWith('boss_') ? 1.38 : 1.0);
        o.mesh.position.z += moveZ * speedBoost;

        // World Villain Active Mid-Run Attack Execution!
        if (o.kind === 'villain' && !o.attackExecuted && o.mesh.position.z > -46) {
          o.attackExecuted = true;
          if (global.AstraSound) AstraSound.playVillainAttack(o.worldTheme);
          const atk = o.villain.attackType;
          if (atk === 'side_charge' || atk === 'lane_swerve' || atk === 'leap_ambush' || atk === 'cavalry_charge') {
            o.targetLane = this.lane; // Lunges toward player's lane!
          } else if (atk === 'gravity_pull') {
            // Pulls player gently toward villain lane
            if (o.lane < this.lane) this.moveLane(-1);
            else if (o.lane > this.lane) this.moveLane(1);
          }
        }

        if (o.kind === 'villain') {
          const tx = LANES[o.targetLane];
          o.mesh.position.x += (tx - o.mesh.position.x) * Math.min(1, dt * 5.2);
          if (o.villain.attackType === 'rolling_boulder' || o.villain.attackType === 'pumpkin_roll') {
            o.mesh.rotation.x += dt * 6;
          }
        }

        // Collision & Close-Call Check
        const dz = Math.abs(o.mesh.position.z);
        const dx = Math.abs(o.mesh.position.x - this.playerX);

        if (dz < 1.35 && dx < 1.12) {
          // Boss Counter Orb
          if (o.kind === 'boss_counter') {
            this.bossHp -= 1;
            this.bossHitsTotal += 1;
            this.score += 120;
            this._spawnDebris(o.mesh.position.x, 1.2, 0, '#FFD166', 14);
            this._addShake(0.25, 0.3);
            if (global.AstraSound) AstraSound.playBossHit();
            this.scene.remove(o.mesh);
            this.obstacles.splice(i, 1);
            continue;
          }

          // Jump over low OR Slide under high
          const clearedLow = o.isLow && this.playerY > 1.05;
          const clearedHigh = o.isHigh && this.slideTimer > 0;
          const clearedFly = isFlyingPower;

          if (!clearedLow && !clearedHigh && !clearedFly) {
            if (this.powerActiveTimer > 0 || this.invulnTimer > 0) {
              // Smash obstacle / villain into debris!
              this.score += 75;
              this._spawnDebris(o.mesh.position.x, 1.1, 0, '#D4A84B', 14);
              this._addShake(0.22, 0.25);
              if (global.AstraSound) AstraSound.playSmash();
              this.scene.remove(o.mesh);
              this.obstacles.splice(i, 1);
              continue;
            } else {
              this._triggerGameOver();
              return;
            }
          }
        } else if (!o.closeCallDone && dz < 1.5 && dx < ASTRA_DATA.V2_CONFIG.closeCallRadius && dx >= 1.12) {
          // Micro Slow-Mo Close-Call!
          o.closeCallDone = true;
          this.slowMoTimer = ASTRA_DATA.V2_CONFIG.slowMoDurationMs;
          this.score += 50;
          if (global.AstraSound) AstraSound.playCloseCall();
          if (this.ui.onAlert) this.ui.onAlert('⚡ CLOSE CALL! +50', 'gold');
        }

        if (o.mesh.position.z > 14) {
          this.scene.remove(o.mesh);
          this.obstacles.splice(i, 1);
        }
      }
    }

    _updateCoins(dt, moveZ) {
      const magnet = this.powerActiveTimer > 0 && (this.selectedHeroId === 'crow' || this.selectedHeroId === 'flygirl');
      for (let i = this.coins.length - 1; i >= 0; i--) {
        const c = this.coins[i];
        c.mesh.position.z += moveZ;
        c.mesh.rotation.z += dt * 4;

        if (magnet && c.mesh.position.z > -16 && c.mesh.position.z < 2) {
          c.mesh.position.x += (this.playerX - c.mesh.position.x) * Math.min(1, dt * 12);
          c.mesh.position.y += (this.playerY + 1.0 - c.mesh.position.y) * Math.min(1, dt * 12);
        }

        const dz = Math.abs(c.mesh.position.z);
        const dx = Math.abs(c.mesh.position.x - this.playerX);
        const dy = Math.abs(c.mesh.position.y - (this.playerY + 1.0));

        if (dz < 1.4 && dx < 1.25 && dy < 1.35) {
          this.coinCount += c.value;
          this.combo += 1;
          this.score += 15 * c.value;
          if (global.AstraSound) AstraSound.playCoin(this.combo);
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

    _updatePropsAndParticles(dt, moveZ) {
      for (let i = this.props.length - 1; i >= 0; i--) {
        const p = this.props[i];
        p.mesh.position.z += moveZ;
        if (p.mesh.position.z > 16) {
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
      this._addShake(0.45, 0.5);
      this._spawnDebris(this.playerX, 1.2, 0, '#A81824', 18);

      if (global.AstraV2) {
        AstraV2.recordScar(this.currentWorld.id, this.distance, this.lane);
      }
      if (this.score > this.bestScore) {
        this.bestScore = Math.floor(this.score);
        localStorage.setItem('astra_v2_best', String(this.bestScore));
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
