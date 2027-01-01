window.CHAKRA = window.CHAKRA || {};

(function (C) {
  'use strict';

  const $ = (id) => document.getElementById(id);

  window.closeAllModals = function () {
    ['mercModal', 'sanctuaryModal', 'viralModal', 'endModal', 'switchModal', 'settingsModal', 'achieveModal'].forEach((id) => {
      const el = $(id);
      if (el) el.classList.remove('active');
    });
    const fm = $('fullMapOverlay');
    if (fm) fm.classList.remove('active');
  };

  const Game = {
    running: false,
    paused: false,
    lastTime: 0,
    elapsed: 0,
    fpsFrames: 0,
    fpsAccum: 0,

    // Lobby Selection
    selectedSeasonId: C.Storage.data.lastSeason || 'cdb',
    selectedHeroId: C.Storage.data.lastHero || 'acp',
    selectedLocId: C.Storage.data.lastLoc || 's1_railway_phatak_001',
    battleMode: 'wave', // wave | br
    heroFilter: 'all',
    switchTab: 'gun',
    deferredInstallPrompt: null,

    // Active Run State
    state: null,
    player: { x: 0, groundY: 0, vy: 0, y: 1.85, z: 6, yaw: 0, pitch: 0 },
    input: {
      fwd: 0, strafe: 0, sprint: false, firing: false, flyUp: false, flyDown: false,
      keys: Object.create(null),
      joyId: null, joyOx: 0, joyOy: 0,
      lookId: null, lookLx: 0, lookLy: 0
    },

    enemies: [],
    boss: null,
    robotSprite: null,
    summonedBeast: null,

    // Full Map Radar
    mapZoom: 1.15, mapPanX: 0, mapPanY: 0, mapPinchDist: 0, mapDrag: null,

    /* ==================== INIT ==================== */
    init() {
      C.Audio.init();
      C.World3D.init($('gameCanvas'));
      this.applySavedHudSettings();
      this.bindLobbyEvents();
      this.bindControlEvents();
      this.bindFullMapEvents();
      this.renderLobby();
      this.applyLanguage();
      this.updateLobbyStats();

      if (C.Extras && typeof C.Extras.init === 'function') C.Extras.init();
      requestAnimationFrame((t) => this.loop(t));
    },

    t(key) {
      const lang = C.Storage.data.lang || 'en';
      return (C.I18N[lang] && C.I18N[lang][key]) || (C.I18N.en[key] || key);
    },

    applySavedHudSettings() {
      const d = C.Storage.data;
      const tc = $('touchControls');
      if (tc) {
        tc.className = 'preset-' + (d.controlPreset || 'pro_ff');
      }
      document.documentElement.style.setProperty('--hud-scale', String(d.hudScale || 1.0));
      document.documentElement.style.setProperty('--hud-opacity', String(d.hudOpacity || 0.88));
      C.World3D.cameraMode = d.cameraMode || 'tps';
      this.updateCamBtnLabel();
    },

    updateCamBtnLabel() {
      const b = $('btnCamToggle');
      if (!b) return;
      const m = C.World3D.cameraMode;
      b.textContent = m === 'top' ? '🛰 TOP' : m === 'fps' ? '👁 FPS' : '🎥 3D';
    },

    applyLanguage() {
      document.querySelectorAll('[data-i18n]').forEach((el) => {
        const k = el.getAttribute('data-i18n');
        el.textContent = this.t(k);
      });
      $('btnLang').textContent = C.Storage.data.lang === 'hi' ? 'हिं / EN' : 'EN / हिं';
      $('btnSoundToggle').textContent = C.Audio.enabled ? '🔊 Audio: ON' : '🔇 Audio: OFF';
      if (C.Audio.customName) $('customSongName').textContent = '🎵 ' + C.Audio.customName;
      this.renderSeasons();
      this.renderLocations();
    },

    updateLobbyStats() {
      const d = C.Storage.data;
      $('statBestGate').textContent = d.bestGate || 0;
      $('statShards').textContent = d.shards || 0;
      if ($('statKills')) $('statKills').textContent = d.kills || 0;
      if ($('statRobotLvl')) $('statRobotLvl').textContent = 'Lv ' + (1 + (d.upgrades.robot || 0));
    },

    /* ==================== LOBBY RENDERING ==================== */
    renderLobby() {
      this.renderSeasons();
      this.renderHeroes();
      this.renderLocations();
    },

    renderSeasons() {
      const grid = $('seasonGrid');
      const hi = C.Storage.data.lang === 'hi';
      grid.innerHTML = '';
      C.SEASONS.forEach((s) => {
        const card = document.createElement('div');
        card.className = 'season-card' + (s.id === this.selectedSeasonId ? ' selected' : '');
        card.innerHTML = `
          <div class="season-tag" style="color:${s.accent}">${s.tag}</div>
          <div class="season-name">${hi ? s.nameHi : s.nameEn}</div>
          <div class="season-desc">${hi ? s.descHi : s.descEn}</div>
        `;
        card.onclick = () => {
          C.Audio.uiClick();
          this.selectedSeasonId = s.id;
          this.selectedHeroId = s.heroes[0];
          const sLocs = C.getLocationsForSeason(s.id);
          this.selectedLocId = sLocs[0] ? sLocs[0].id : s.defaultLoc;
          C.Storage.data.lastSeason = s.id;
          C.Storage.data.lastHero = this.selectedHeroId;
          C.Storage.data.lastLoc = this.selectedLocId;
          C.Storage.save();
          this.renderLobby();
        };
        grid.appendChild(card);
      });
    },

    renderHeroes() {
      const strip = $('charStrip');
      const season = C.SEASONS.find((s) => s.id === this.selectedSeasonId) || C.SEASONS[0];
      if (!season.heroes.includes(this.selectedHeroId)) this.selectedHeroId = season.heroes[0];
      const q = ($('heroSearch') ? $('heroSearch').value : '').trim().toLowerCase();
      strip.innerHTML = '';

      let list = season.heroes.map((id) => C.CHARACTERS[id]).filter(Boolean);
      if (this.heroFilter === 'png') list = list.filter((c) => !c.procedural);
      else if (this.heroFilter === 'animal') list = list.filter((c) => c.bodyType === 'animal' || c.bodyType === 'dino');
      else if (this.heroFilter === 'robot') list = list.filter((c) => c.bodyType === 'robot' || c.bodyType === 'alien');
      else if (this.heroFilter === 'fighter') list = list.filter((c) => ['ninja', 'daku', 'commander', 'heavy', 'mystic'].includes(c.bodyType));
      if (q) list = list.filter((c) => (c.name + ' ' + c.role + ' ' + (c.bodyType || '')).toLowerCase().includes(q));

      list.forEach((ch) => {
        const card = document.createElement('div');
        card.className = 'char-card' + (ch.id === this.selectedHeroId ? ' selected' : '');
        const imgId = 'thumb-' + ch.id;
        card.innerHTML = `
          ${ch.procedural ? `<span class="char-badge-new">${ch.emblem || '3D'}</span>` : '<span class="char-badge-new">PNG</span>'}
          <img id="${imgId}" class="char-thumb" src="${C.CutoutLoader.getThumb(ch.id)}" alt="${ch.name}" loading="lazy" />
          <div class="char-name">${ch.name}</div>
          <div class="char-role">${ch.role}</div>
        `;
        card.onclick = () => {
          C.Audio.uiClick();
          this.selectedHeroId = ch.id;
          C.Storage.data.lastHero = ch.id;
          C.Storage.save();
          this.renderHeroes();
        };
        strip.appendChild(card);
      });

      const activeHero = C.CHARACTERS[this.selectedHeroId];
      $('selectedHeroLabel').textContent = activeHero ? `${activeHero.name} • ${activeHero.role}` : '';
    },

    renderLocations() {
      const sel = $('locationSelect');
      const hi = C.Storage.data.lang === 'hi';
      const q = ($('locSearch') ? $('locSearch').value : '').trim().toLowerCase();
      const sLocs = C.getLocationsForSeason(this.selectedSeasonId);
      if (!sLocs.some((l) => l.id === this.selectedLocId) && sLocs[0]) {
        this.selectedLocId = sLocs[0].id;
      }
      const filtered = q ? sLocs.filter((l) => (l.name + ' ' + l.nameHi + ' ' + l.template).toLowerCase().includes(q)) : sLocs;

      sel.innerHTML = '';
      filtered.forEach((loc) => {
        const opt = document.createElement('option');
        opt.value = loc.id;
        opt.textContent = `#${loc.seasonIndex || 1} ${hi ? loc.nameHi : loc.name}`;
        if (loc.id === this.selectedLocId) opt.selected = true;
        sel.appendChild(opt);
      });
      if ($('locationCountBadge')) $('locationCountBadge').textContent = `${C.LOCATIONS.length} Unique Worlds`;
      if ($('seasonLocBadge')) $('seasonLocBadge').textContent = `${filtered.length}/${sLocs.length} Season Worlds`;
    },

    renderSanctuary() {
      const list = $('sanctuaryList');
      const hi = C.Storage.data.lang === 'hi';
      $('sanctuaryShards').textContent = C.Storage.data.shards;
      list.innerHTML = '';
      C.SANCTUARY_UPGRADES.forEach((u) => {
        const lvl = C.Storage.data.upgrades[u.id] || 0;
        const cost = u.baseCost * (lvl + 1);
        const maxed = lvl >= u.maxLvl;
        const card = document.createElement('div');
        card.className = 'merc-card';
        card.innerHTML = `
          <div class="merc-card-title">${hi ? u.nameHi : u.nameEn} (Lv ${lvl}/${u.maxLvl})</div>
          <div class="merc-card-desc">${hi ? u.descHi : u.descEn}</div>
          <div style="margin-top:7px;font-weight:800;color:${maxed ? 'var(--emerald)' : 'var(--gold)'};">${maxed ? '✓ MAXED' : 'Upgrade: ' + cost + ' Shards'}</div>
        `;
        card.onclick = () => {
          if (maxed || C.Storage.data.shards < cost) return;
          C.Audio.lootPickup();
          C.Storage.data.shards -= cost;
          C.Storage.data.upgrades[u.id] = lvl + 1;
          C.Storage.save();
          this.renderSanctuary();
          this.updateLobbyStats();
        };
        list.appendChild(card);
      });
    },

    openSettingsModal() {
      const d = C.Storage.data;
      const hi = d.lang === 'hi';
      const pList = $('presetList');
      pList.innerHTML = '';
      C.CONTROLLER_PRESETS.forEach((pr) => {
        const div = document.createElement('div');
        div.className = 'merc-card' + (d.controlPreset === pr.id ? ' selected-preset' : '');
        div.innerHTML = `<div class="merc-card-title">${hi ? pr.nameHi : pr.nameEn}</div><div class="merc-card-desc">${hi ? pr.descHi : pr.descEn}</div>`;
        div.onclick = () => {
          C.Audio.uiClick();
          d.controlPreset = pr.id;
          C.Storage.save();
          this.applySavedHudSettings();
          this.openSettingsModal();
          this.showAlert('🎮 Controller: ' + (hi ? pr.nameHi : pr.nameEn));
        };
        pList.appendChild(div);
      });

      $('slHudScale').value = Math.round((d.hudScale || 1) * 100);
      $('hudScaleVal').textContent = $('slHudScale').value + '%';
      $('slHudOpacity').value = Math.round((d.hudOpacity || 0.88) * 100);
      $('hudOpVal').textContent = $('slHudOpacity').value + '%';
      $('slMusicVol').value = Math.round((d.musicVol ?? 0.72) * 100);
      $('musicVolVal').textContent = $('slMusicVol').value + '%';
      $('slSfxVol').value = Math.round((d.sfxVol ?? 0.85) * 100);
      $('sfxVolVal').textContent = $('slSfxVol').value + '%';

      document.querySelectorAll('#gfxRow [data-gfx]').forEach((b) => {
        b.className = 'btn ' + (d.graphics === b.dataset.gfx ? 'btn-cyan' : 'btn-ghost');
        b.onclick = () => {
          C.Audio.uiClick();
          d.graphics = b.dataset.gfx;
          C.Storage.save();
          C.World3D.applyGraphicsPreset(d.graphics);
          this.openSettingsModal();
        };
      });

      $('settingsModal').classList.add('active');
    },

    openAchievementsModal() {
      const d = C.Storage.data;
      const hi = d.lang === 'hi';
      const list = $('achieveList');
      list.innerHTML = '';
      C.ACHIEVEMENTS.forEach((a) => {
        const cur = d[a.stat] || 0;
        const done = d.unlockedAchievements.includes(a.id) || cur >= a.target;
        const card = document.createElement('div');
        card.className = 'merc-card' + (done ? ' selected-preset' : '');
        card.innerHTML = `
          <div class="merc-card-title">${a.icon} ${hi ? a.titleHi : a.titleEn}</div>
          <div class="merc-card-desc">Progress: ${Math.min(cur, a.target)} / ${a.target} • Reward: +${a.rewardShards} Shards</div>
          <div style="margin-top:6px;font-weight:800;color:${done ? 'var(--emerald)' : 'var(--cyan)'};">${done ? '✓ UNLOCKED' : 'IN PROGRESS'}</div>
        `;
        list.appendChild(card);
      });
      $('achieveModal').classList.add('active');
    },

    /* ==================== IN-GAME INSTANT QUICK-SWITCH ARMORY (ALL 266 WEAPONS, 36 VEHICLES, 5 MORPHS, 75 HEROES, 100 WORLDS) ==================== */
    openSwitchDrawer(tab) {
      if (!this.running || !this.state) return;
      this.paused = true;
      this.input.firing = false;
      this.setScope(false);
      if (tab) this.switchTab = tab;
      document.querySelectorAll('#switchTabs .f-chip').forEach((c) => c.classList.toggle('active', c.dataset.st === this.switchTab));
      $('switchSearch').value = '';
      this.renderSwitchGrid();
      $('switchModal').classList.add('active');
    },

    resumeFromSwitch() {
      if (this.running) this.paused = false;
    },

    renderSwitchGrid() {
      const s = this.state;
      const grid = $('switchGrid');
      const hi = C.Storage.data.lang === 'hi';
      const q = ($('switchSearch').value || '').trim().toLowerCase();
      const tab = this.switchTab;
      grid.innerHTML = '';

      let items = [];
      if (tab === 'gun') items = C.GUNS.map((x) => ({ id: x.id, title: `${x.icon} ${x.name}`, meta: `DMG ${x.damage} • Scope ${x.scopeZoom}x • ∞`, active: s.gun.id === x.id, pick: () => { s.gun = x; s.activeSlot = 'gun'; C.Storage.data.lastGun = x.id; C.World3D.setPlayerWeapon(x); this.updateWeaponBanner(); } }));
      else if (tab === 'blade') items = C.BLADES.map((x) => ({ id: x.id, title: `${x.icon} ${x.name}`, meta: `DMG ${x.damage} • Range ${x.range}m • ∞`, active: s.blade.id === x.id, pick: () => { s.blade = x; s.activeSlot = 'blade'; C.Storage.data.lastBlade = x.id; C.World3D.setPlayerWeapon(x); this.updateWeaponBanner(); } }));
      else if (tab === 'astra') items = C.ASTRAS.map((x) => ({ id: x.id, title: `${x.icon} ${hi ? x.nameHi : x.name}`, meta: `DMG ${x.damage} • ${x.isBow ? 'Bow ' + x.scopeZoom + 'x' : x.ranged ? 'Ranged Astra' : 'Melee Astra'} • ∞`, active: s.astra.id === x.id, pick: () => { s.astra = x; s.activeSlot = 'astra'; C.Storage.data.lastAstra = x.id; C.World3D.setPlayerWeapon(x); this.updateWeaponBanner(); } }));
      else if (tab === 'bomb') items = C.BOMBS.map((x) => ({ id: x.id, title: `${x.icon} ${x.name}`, meta: `DMG ${x.damage} • ${x.effect.replace('_', ' ')} • ∞`, active: s.bomb.id === x.id, pick: () => { s.bomb = x; C.Storage.data.lastBomb = x.id; this.updateWeaponBanner(); } }));
      else if (tab === 'vehicle') items = C.VEHICLES.map((x) => ({ id: x.id, title: `${x.icon} ${hi ? x.nameHi : x.name}`, meta: `${x.flying ? '✈ FLYING' : x.canCover ? '🛡 COVER' : '⚡ FAST'} • ${x.speedMult}x`, active: s.vehicle.id === x.id, pick: () => { s.vehicle = x; C.Storage.data.lastVehicle = x.id; $('rideIco').textContent = x.icon; if (s.riding) { C.World3D.setPlayerVehicle(x); $('btnFlyDown').classList.toggle('hidden', !x.flying); $('jumpLbl').textContent = x.flying ? 'FLY UP' : 'JUMP'; } } }));
      else if (tab === 'morph') items = C.GIANT_MORPHS.map((x) => ({ id: x.id, title: `${x.icon} ${hi ? x.nameHi : x.name}`, meta: `${x.dmgMult}x Smash • ${x.flying ? 'Flying' : 'Heavy'}`, active: s.morph.id === x.id, pick: () => { s.morph = x; C.Storage.data.lastMorph = x.id; $('giantLbl').textContent = x.icon; if (s.giantTimer > 0) C.World3D.setPlayerHero(s.heroId, x, this.getActiveWeaponObj()); } }));
      else if (tab === 'hero') {
        const season = C.SEASONS.find((x) => x.id === s.seasonId) || C.SEASONS[0];
        items = season.heroes.map((hid) => C.CHARACTERS[hid]).filter(Boolean).map((x) => ({ id: x.id, title: `${x.emblem || '🦸'} ${x.name}`, meta: `${x.role} • ${x.powerLabel}`, active: s.heroId === x.id, pick: () => { s.heroId = x.id; C.Storage.data.lastHero = x.id; C.World3D.setPlayerHero(x.id, s.giantTimer > 0 ? s.morph : null, this.getActiveWeaponObj()); this.showAlert('🦸 Switched Hero: ' + x.name); } }));
      } else if (tab === 'loc') {
        const sLocs = C.getLocationsForSeason(s.seasonId);
        items = sLocs.map((x, idx) => ({ id: x.id, title: `#${idx + 1} ${hi ? x.nameHi : x.name}`, meta: `${x.template.replace('_', ' ')} • ${x.musicMood}`, active: C.World3D.location && C.World3D.location.id === x.id, pick: () => { s.locIdx = idx; closeAllModals(); this.loadZone(s.zone, x.id); } }));
      }

      if (q) items = items.filter((it) => (it.title + ' ' + it.meta).toLowerCase().includes(q));

      items.forEach((it) => {
        const el = document.createElement('div');
        el.className = 'sw-item' + (it.active ? ' active' : '');
        el.innerHTML = `<div class="sw-title">${it.title}</div><div class="sw-meta">${it.meta}</div>`;
        el.onclick = () => {
          C.Audio.uiClick();
          it.pick();
          C.Storage.save();
          if (tab !== 'loc') {
            closeAllModals();
            this.paused = false;
          }
        };
        grid.appendChild(el);
      });
    },

    /* ==================== BIND LOBBY & SETTINGS EVENTS ==================== */
    bindLobbyEvents() {
      $('btnLang').onclick = () => { C.Audio.uiClick(); C.Storage.data.lang = C.Storage.data.lang === 'en' ? 'hi' : 'en'; C.Storage.save(); this.applyLanguage(); };
      $('btnSoundToggle').onclick = () => { C.Audio.setEnabled(!C.Audio.enabled); $('btnSoundToggle').textContent = C.Audio.enabled ? '🔊 Audio: ON' : '🔇 Audio: OFF'; };
      $('btnSettingsLobby').onclick = () => { C.Audio.uiClick(); this.openSettingsModal(); };
      $('btnPauseSettings').onclick = () => { C.Audio.uiClick(); closeAllModals(); this.openSettingsModal(); };
      $('btnAchievements').onclick = () => { C.Audio.uiClick(); this.openAchievementsModal(); };

      $('btnModeWave').onclick = () => { C.Audio.uiClick(); this.battleMode = 'wave'; $('btnModeWave').className = 'btn btn-cyan active-mode'; $('btnModeBR').className = 'btn btn-ghost'; };
      $('btnModeBR').onclick = () => { C.Audio.uiClick(); this.battleMode = 'br'; $('btnModeBR').className = 'btn btn-danger active-mode'; $('btnModeWave').className = 'btn btn-ghost'; };

      if ($('heroSearch')) $('heroSearch').oninput = () => this.renderHeroes();
      if ($('locSearch')) $('locSearch').oninput = () => this.renderLocations();
      document.querySelectorAll('#heroFilterChips .f-chip').forEach((c) => {
        c.onclick = () => {
          C.Audio.uiClick();
          this.heroFilter = c.dataset.hf;
          document.querySelectorAll('#heroFilterChips .f-chip').forEach((x) => x.classList.toggle('active', x === c));
          this.renderHeroes();
        };
      });

      document.querySelectorAll('#switchTabs .f-chip').forEach((c) => {
        c.onclick = () => {
          C.Audio.uiClick();
          this.switchTab = c.dataset.st;
          document.querySelectorAll('#switchTabs .f-chip').forEach((x) => x.classList.toggle('active', x === c));
          this.renderSwitchGrid();
        };
      });
      if ($('switchSearch')) $('switchSearch').oninput = () => this.renderSwitchGrid();

      // Settings Sliders
      $('slHudScale').oninput = (e) => { const v = Number(e.target.value) / 100; $('hudScaleVal').textContent = e.target.value + '%'; C.Storage.data.hudScale = v; C.Storage.save(); this.applySavedHudSettings(); };
      $('slHudOpacity').oninput = (e) => { const v = Number(e.target.value) / 100; $('hudOpVal').textContent = e.target.value + '%'; C.Storage.data.hudOpacity = v; C.Storage.save(); this.applySavedHudSettings(); };
      $('slMusicVol').oninput = (e) => { $('musicVolVal').textContent = e.target.value + '%'; C.Audio.setVolumes(Number(e.target.value) / 100, C.Audio.sfxVol); };
      $('slSfxVol').oninput = (e) => { $('sfxVolVal').textContent = e.target.value + '%'; C.Audio.setVolumes(C.Audio.musicVol, Number(e.target.value) / 100); };

      // Custom Song Picker
      const songInput = $('customSongInput');
      const openSong = () => { C.Audio.uiClick(); if (songInput) songInput.click(); };
      $('btnCustomSong').onclick = openSong;
      $('btnPauseSong').onclick = openSong;
      songInput.onchange = (e) => {
        const f = e.target.files && e.target.files[0]; if (!f) return;
        const nm = C.Audio.loadCustomSong(f);
        if (nm) { $('customSongName').textContent = '🎵 ' + nm; this.showAlert('🎵 Playing: ' + nm); }
      };

      $('locationSelect').onchange = (e) => { this.selectedLocId = e.target.value; C.Storage.data.lastLoc = this.selectedLocId; C.Storage.save(); };
      $('btnEcoOpen').onclick = () => $('ecoDrawer').classList.add('open');
      $('btnEcoClose').onclick = () => $('ecoDrawer').classList.remove('open');
      $('btnSanctuary').onclick = () => { C.Audio.uiClick(); this.renderSanctuary(); $('sanctuaryModal').classList.add('active'); };
      $('btnViralLab').onclick = () => { C.Audio.uiClick(); $('viralModal').classList.add('active'); };

      $('btnRotateHint').onclick = async () => {
        C.Audio.uiClick();
        try {
          if (!document.fullscreenElement && document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen();
          if (screen.orientation && screen.orientation.lock) await screen.orientation.lock(window.innerWidth > window.innerHeight ? 'portrait' : 'landscape');
        } catch (e) { this.showAlert('Rotate freely — Portrait & Landscape supported!'); }
      };

      $('btnPlayEndless').onclick = () => { C.Audio.uiClick(); this.startNewRun({ seed: 'CHAKRA-' + Date.now(), mode: this.battleMode }); };
      $('btnDaily').onclick = () => { C.Audio.uiClick(); this.startNewRun({ seed: C.getDailySeed(), mode: 'daily' }); };

      window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); this.deferredInstallPrompt = e; $('btnInstall').classList.remove('hidden'); });
      $('btnInstall').onclick = async () => { if (!this.deferredInstallPrompt) return; this.deferredInstallPrompt.prompt(); await this.deferredInstallPrompt.userChoice; this.deferredInstallPrompt = null; $('btnInstall').classList.add('hidden'); };

      $('btnPause').onclick = () => this.togglePause(true);
      $('btnResume').onclick = () => this.togglePause(false);
      $('btnRetry').onclick = () => { closeAllModals(); this.startNewRun({ seed: this.state ? this.state.baseSeed : ('CHAKRA-' + Date.now()), mode: this.battleMode }); };
      $('btnBackHome').onclick = () => this.returnHome();
      $('btnFreeRevive').onclick = () => this.triggerRewardedRevive();

      $('btnCamToggle').onclick = () => {
        C.Audio.uiClick();
        const order = ['tps', 'top', 'fps'];
        const next = order[(order.indexOf(C.World3D.cameraMode) + 1) % order.length];
        C.World3D.cameraMode = next;
        C.Storage.data.cameraMode = next;
        C.Storage.save();
        this.updateCamBtnLabel();
        this.showAlert(next === 'top' ? '🛰 Top-Down Tactical Camera' : next === 'fps' ? '👁 First-Person Camera' : '🎥 3rd-Person Free Fire / PUBG Camera');
      };
      $('btnTurn180').onclick = () => { if (this.running && !this.paused) { this.player.yaw += Math.PI; C.Audio.uiClick(); } };
      $('btnQuickSwitch').onclick = () => this.openSwitchDrawer();
      $('weaponBanner').onclick = () => this.openSwitchDrawer('gun');
      $('btnClaimMerc').onclick = () => { if (C.World3D.mercEntity && C.World3D.mercEntity.active) this.openMercModal(C.World3D.mercEntity.advanceZone); };

      $('btnPanicCam').onclick = () => { if (C.Extras && C.Extras.togglePanicCam) C.Extras.togglePanicCam(); };
      $('btnRec').onclick = () => { if (C.Extras && C.Extras.toggleRecorder) C.Extras.toggleRecorder(); };
      $('btnShareDna').onclick = () => { if (C.Extras && C.Extras.shareDna) C.Extras.shareDna(); };
    },

    /* ==================== PC + 3-PRESET MOBILE CONTROLS ==================== */
    bindControlEvents() {
      window.addEventListener('keydown', (e) => {
        const k = e.code;
        this.input.keys[k] = true;
        if (!this.running) return;
        if (k === 'Tab') { e.preventDefault(); this.openSwitchDrawer(); }
        if (k === 'KeyQ') this.toggleScope();
        if (k === 'KeyF') this.performCombatMelee();
        if (k === 'KeyB') this.throwBomb();
        if (k === 'KeyV') this.toggleRide();
        if (k === 'KeyG') this.toggleGiantMorph();
        if (k === 'KeyE') this.triggerFullClearOrPower();
        if (k === 'KeyC') this.toggleCrouch();
        if (k === 'ShiftLeft' || k === 'ShiftRight') this.performHunterDash();
        if (k === 'Space') { e.preventDefault(); this.triggerJumpOrFly(true); }
        if (k === 'KeyM') this.toggleFullMap();
        if (k === 'Escape') this.togglePause(!this.paused);
      });
      window.addEventListener('keyup', (e) => {
        this.input.keys[e.code] = false;
        if (e.code === 'Space') this.input.flyUp = false;
      });

      const canvas = $('gameCanvas');
      canvas.addEventListener('contextmenu', (e) => e.preventDefault());
      canvas.addEventListener('mousedown', (e) => {
        if (!this.running || this.paused) return;
        if (window.matchMedia('(pointer: fine)').matches && document.pointerLockElement !== canvas && canvas.requestPointerLock) canvas.requestPointerLock();
        if (e.button === 0) { this.input.firing = true; this.firePrimary(); }
        if (e.button === 2) this.toggleScope();
      });
      window.addEventListener('mouseup', () => { this.input.firing = false; });
      window.addEventListener('mousemove', (e) => {
        if (!this.running || this.paused) return;
        if (document.pointerLockElement === canvas) {
          const sens = C.World3D.scopeActive ? 0.0012 : 0.0024;
          this.rotateCamera(-e.movementX * sens, -e.movementY * sens * 0.85);
        }
      });

      // Mobile Left Joystick
      const joyZone = $('joyZone'), joyKnob = $('joyKnob'), maxR = 40;
      joyZone.addEventListener('touchstart', (e) => {
        e.preventDefault();
        const t = e.changedTouches[0]; this.input.joyId = t.identifier;
        const rect = joyZone.getBoundingClientRect();
        this.input.joyOx = rect.left + rect.width / 2; this.input.joyOy = rect.top + rect.height / 2;
        this.updateJoy(t.clientX, t.clientY, joyKnob, maxR);
      }, { passive: false });
      joyZone.addEventListener('touchmove', (e) => {
        e.preventDefault();
        for (const t of e.changedTouches) if (t.identifier === this.input.joyId) this.updateJoy(t.clientX, t.clientY, joyKnob, maxR);
      }, { passive: false });
      const endJoy = (e) => {
        for (const t of e.changedTouches) if (t.identifier === this.input.joyId) {
          this.input.joyId = null; this.input.fwd = 0; this.input.strafe = 0;
          joyKnob.style.transform = 'translate(-50%, -50%)';
        }
      };
      joyZone.addEventListener('touchend', endJoy);
      joyZone.addEventListener('touchcancel', endJoy);

      // Mobile 360° Aim Drag Zone
      const lookZone = $('lookZone');
      lookZone.addEventListener('touchstart', (e) => {
        e.preventDefault();
        const t = e.changedTouches[0];
        this.input.lookId = t.identifier; this.input.lookLx = t.clientX; this.input.lookLy = t.clientY;
      }, { passive: false });
      lookZone.addEventListener('touchmove', (e) => {
        e.preventDefault();
        for (const t of e.changedTouches) if (t.identifier === this.input.lookId) {
          const dx = t.clientX - this.input.lookLx, dy = t.clientY - this.input.lookLy;
          this.input.lookLx = t.clientX; this.input.lookLy = t.clientY;
          const sens = C.World3D.scopeActive ? 0.0024 : 0.0056;
          this.rotateCamera(-dx * sens, -dy * sens * 0.78);
        }
      }, { passive: false });
      const endLook = (e) => { for (const t of e.changedTouches) if (t.identifier === this.input.lookId) this.input.lookId = null; };
      lookZone.addEventListener('touchend', endLook);
      lookZone.addEventListener('touchcancel', endLook);

      // Dual Fire Buttons (Hold-to-Fire)
      const bindFire = (btn) => {
        if (!btn) return;
        btn.addEventListener('pointerdown', (e) => { e.preventDefault(); this.input.firing = true; this.firePrimary(); });
        const stopF = () => { this.input.firing = false; };
        btn.addEventListener('pointerup', stopF); btn.addEventListener('pointercancel', stopF); btn.addEventListener('pointerleave', stopF);
      };
      bindFire($('btnShoot'));
      bindFire($('btnFireLeft'));

      // Jump / Fly Up + Fly Down
      const bJump = $('btnJump');
      bJump.addEventListener('pointerdown', (e) => { e.preventDefault(); this.triggerJumpOrFly(true); });
      const stopJump = () => { this.input.flyUp = false; };
      bJump.addEventListener('pointerup', stopJump); bJump.addEventListener('pointercancel', stopJump); bJump.addEventListener('pointerleave', stopJump);

      const bDown = $('btnFlyDown');
      bDown.addEventListener('pointerdown', (e) => { e.preventDefault(); this.input.flyDown = true; });
      const stopDown = () => { this.input.flyDown = false; };
      bDown.addEventListener('pointerup', stopDown); bDown.addEventListener('pointercancel', stopDown); bDown.addEventListener('pointerleave', stopDown);

      $('btnScope').addEventListener('pointerdown', (e) => { e.preventDefault(); this.toggleScope(); });
      $('btnDash').addEventListener('pointerdown', (e) => { e.preventDefault(); this.performHunterDash(); });
      $('btnGiant').addEventListener('pointerdown', (e) => { e.preventDefault(); this.toggleGiantMorph(); });
      $('btnMelee').addEventListener('pointerdown', (e) => { e.preventDefault(); this.performCombatMelee(); });
      $('btnBomb').addEventListener('pointerdown', (e) => { e.preventDefault(); this.throwBomb(); });
      $('btnRide').addEventListener('pointerdown', (e) => { e.preventDefault(); this.toggleRide(); });
      $('btnFullClear').addEventListener('pointerdown', (e) => { e.preventDefault(); this.triggerFullClearOrPower(); });
      $('btnWeaponCycle').addEventListener('pointerdown', (e) => { e.preventDefault(); this.openSwitchDrawer('gun'); });
      $('btnCrouch').addEventListener('pointerdown', (e) => { e.preventDefault(); this.toggleCrouch(); });
    },

    updateJoy(cx, cy, knob, maxR) {
      let dx = cx - this.input.joyOx, dy = cy - this.input.joyOy;
      const dist = Math.hypot(dx, dy);
      if (dist > maxR) { dx = (dx / dist) * maxR; dy = (dy / dist) * maxR; }
      knob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
      this.input.strafe = dx / maxR;
      this.input.fwd = -dy / maxR;
    },

    rotateCamera(dYaw, dPitch) {
      this.player.yaw += dYaw;
      this.player.pitch = Math.max(-0.55, Math.min(0.55, this.player.pitch + dPitch));
    },

    /* ==================== RUN INITIALIZATION ==================== */
    getActiveWeaponObj() {
      const s = this.state;
      if (!s) return C.GUNS[0];
      if (s.activeSlot === 'astra') return s.astra;
      if (s.activeSlot === 'blade') return s.blade;
      return s.gun;
    },

    updateWeaponBanner() {
      const s = this.state;
      if (!s) return;
      const w = this.getActiveWeaponObj();
      $('weaponBanner').textContent = `${w.icon} ${w.name} • ${s.blade.icon} ${s.blade.name} • 💣 ${s.bomb.name} • ∞ FREE`;
      $('meleeIco').textContent = s.blade.icon;
      $('rideIco').textContent = s.vehicle.icon;
      $('giantLbl').textContent = s.giantTimer > 0 ? 'NORMAL' : s.morph.icon + ' GIANT';
    },

    async startNewRun(opts = {}) {
      try {
      const hero = (C.CHARACTERS && (C.CHARACTERS[this.selectedHeroId] || C.CHARACTERS.acp)) || { id: 'acp', name: 'Hero', hpMod: 1, dmgMod: 1, speedMod: 1, powerLabel: 'POWER' };
      const upg = (C.Storage && C.Storage.data && C.Storage.data.upgrades) || {};
      const d = (C.Storage && C.Storage.data) || {};
      const sLocs = typeof C.getLocationsForSeason === 'function' ? C.getLocationsForSeason(this.selectedSeasonId) : (C.LOCATIONS || []);
      const startIdx = Math.max(0, sLocs.findIndex((l) => l.id === this.selectedLocId));

      const guns = (C.GUNS && C.GUNS.length) ? C.GUNS : [{ id: 'gun_01', category: 'gun', icon: '🔫', name: 'Tactical Rifle', damage: 30, cooldown: 0.16, range: 55, pellets: 1, spread: 0.02, scopeZoom: 2.5, projSpeed: 55, color: 0x38e8ff, sfx: 'rifle' }];
      const blades = (C.BLADES && C.BLADES.length) ? C.BLADES : (C.WEAPONS || [{ id: 'blade_01', category: 'blade', icon: '🔪', name: 'Combat Blade', damage: 45, range: 5, cooldown: 0.25, knockback: 3, color: 0xff9b3d }]);
      const astras = (C.ASTRAS && C.ASTRAS.length) ? C.ASTRAS : [{ id: 'astra_01', category: 'astra', isBow: true, ranged: true, icon: '🏹', name: 'Agni Bow', damage: 60, cooldown: 0.34, range: 80, scopeZoom: 3.2, projSpeed: 64, color: 0xf5c451, sfx: 'bow' }];
      const bombs = (C.BOMBS && C.BOMBS.length) ? C.BOMBS : [{ id: 'bomb_01', category: 'bomb', icon: '💣', name: 'Nova Bomb', effect: 'rainbow_nova', damage: 120, radius: 9, miniKills: 3, cooldown: 0.95, color: 0xff2be6, color2: 0x38e8ff }];
      const vehs = (C.VEHICLES && C.VEHICLES.length) ? C.VEHICLES : [{ id: 'car_thar', cat: 'car', icon: '🚙', name: 'Thar 4x4', speedMult: 1.85, armor: 110, cannonDmg: 0, flying: false, canCover: true, color: 0x111827, accent: 0xef4444 }];
      const morphs = (C.GIANT_MORPHS && C.GIANT_MORPHS.length) ? C.GIANT_MORPHS : [{ id: 'giant_hulk', icon: '💪', name: 'Maha-Titan Giant', scale: 2.6, speedMult: 1.25, dmgMult: 2.8, smashRadius: 11, flying: false, duration: 16, colors: { main: 0x16a34a, accent: 0x4ade80, eye: 0xfef08a }, form: 'hulk' }];

      const gun = guns.find((x) => x.id === d.lastGun) || guns[0];
      const blade = blades.find((x) => x.id === d.lastBlade) || blades[0];
      const astra = astras.find((x) => x.id === d.lastAstra) || astras[0];
      const bomb = bombs.find((x) => x.id === d.lastBomb) || bombs[0];
      const vehicle = vehs.find((x) => x.id === d.lastVehicle) || vehs[10] || vehs[0];
      const morph = morphs.find((x) => x.id === d.lastMorph) || morphs[0];

      const maxHp = Math.round((130 + (upg.armor || 0) * 30) * (hero.hpMod || 1));

      this.state = {
        mode: opts.mode || this.battleMode || 'wave',
        baseSeed: opts.seed || ('CHAKRA-' + Date.now()),
        seasonId: this.selectedSeasonId,
        heroId: hero.id,
        zone: 1,
        locIdx: startIdx,
        hp: maxHp,
        maxHp,
        shieldHp: 40,
        stamina: 100,
        maxStamina: 100,
        fury: 25,
        furyTimer: 0,
        giantCharge: 100,
        giantTimer: 0,
        reviveUsed: false,

        activeSlot: 'gun', // gun | astra | blade
        gun, blade, astra, bomb, vehicle, morph,
        combatMoveIdx: 0,

        dmgMult: (hero.dmgMod || 1) * (1 + (upg.weapon || 0) * 0.18),
        multiShot: 1,
        bombDmg: bomb.damage + (upg.bomb || 0) * 28,
        bombRadius: bomb.radius + (upg.bomb || 0) * 0.6,
        speedBonus: (upg.ride || 0) * 0.06,
        robotPower: 1 + (upg.robot || 0),
        robotFireTimer: 0,

        riding: false,
        crouch: false,
        meleeCd: 0, fireCd: 0, bombCd: 0, dashCd: 0, powerCd: 0, invuln: 0,
        combo: 0, comboTimer: 0,
        runKills: 0, runShards: 0, runHeadshots: 0,
        zoneKills: 0, zoneTarget: 9,
        airdropTimer: 16,
        stormRadius: (opts.mode === 'br') ? C.World3D.arenaRadius : 999,
        bossSpawned: false, bossDefeated: false,
        spawnTimer: 1.2,
        startTime: performance.now(),
        lastAdTime: performance.now()
      };

      C.World3D.zoomOffset = 0;
      this.setScope(false);
      this.updateWeaponBanner();
      $('homeScreen').classList.remove('active');
      closeAllModals();
      await this.loadZone(1);
      } catch (err) {
        if ($('loadingOverlay')) $('loadingOverlay').classList.remove('active');
        if ($('homeScreen')) $('homeScreen').classList.add('active');
        const eb = $('bootErrBanner');
        if (eb) { eb.style.display = 'block'; eb.textContent = 'Start Error: ' + (err && err.message ? err.message : String(err)); }
        this.showAlert('Start Error: ' + (err && err.message ? err.message : String(err)));
      }
    },

    async loadZone(zoneNum, forcedLocId) {
      const s = this.state;
      s.zone = zoneNum;
      s.zoneKills = 0;
      s.zoneTarget = Math.min(20, 8 + zoneNum * 2);
      s.bossSpawned = false;
      s.bossDefeated = false;
      s.spawnTimer = 1.0;
      s.airdropTimer = 15;
      s.stormRadius = s.mode === 'br' ? C.World3D.arenaRadius : 999;

      const sLocs = C.getLocationsForSeason(s.seasonId);
      const loc = (forcedLocId && C.LOCATIONS.find((l) => l.id === forcedLocId)) || sLocs[s.locIdx % sLocs.length] || C.LOCATIONS[0];
      const hi = C.Storage.data.lang === 'hi';

      $('loadingOverlay').classList.add('active');
      $('loadingText').textContent = `ZONE #${zoneNum} — ${hi ? loc.nameHi : loc.name}`;
      $('bossBarWrap').classList.remove('active');
      $('btnClaimMerc').classList.add('hidden');

      C.World3D.buildOpenWorld(loc.id, s.baseSeed + '-Z' + zoneNum);
      C.World3D.setPlayerHero(s.heroId, s.giantTimer > 0 ? s.morph : null, this.getActiveWeaponObj());
      C.World3D.setPlayerVehicle(s.riding ? s.vehicle : null);
      C.World3D.setStormRing(s.mode === 'br' ? s.stormRadius : 0);

      // Start Dynamic Location Suspense / Horror Music!
      C.Audio.startMusic(loc.musicMood || 'urban_suspense');
      C.Audio.setTension(0.15, 'explore');

      this.player.x = 0; this.player.z = 7; this.player.groundY = 0; this.player.vy = 0;
      this.player.yaw = 0; this.player.pitch = 0;

      this.enemies = [];
      this.boss = null;
      this.summonedBeast = null;

      // Companion Robot-Turtle
      this.robotSprite = await C.World3D.createCharacterBillboard('turtle', 2.4, 5.5, { auraColor: 0x38e8ff, hover: true, scale: 1.45 });

      for (let i = 0; i < 6; i++) await this.spawnSeasonVillain();

      $('loadingOverlay').classList.remove('active');
      $('hud').classList.add('active');
      $('hudGate').textContent = 'ZONE #' + zoneNum;
      $('hudLocation').textContent = hi ? loc.nameHi : loc.name;
      this.updateHud();

      this.running = true;
      this.paused = false;
      this.showAlert(`⚔ ${hi ? loc.nameHi : loc.name}`);
    },

    /* ==================== TACTICAL ACTIONS: SCOPE, FIRE, BOW, COMBAT, DASH, FULL CLEAR, GIANT, VEHICLES ==================== */
    setScope(on) {
      const w = this.getActiveWeaponObj();
      const canScope = on && (w.category === 'gun' || w.ranged);
      const zoom = canScope ? (w.scopeZoom || 2.5) : 1.0;
      if (typeof C.World3D.setScope === "function") C.World3D.setScope(canScope, zoom);
      $('scopeOverlay').classList.toggle('active', canScope);
      $('btnScope').classList.toggle('active-state', canScope);
      if (canScope) $('scopeZoomTag').textContent = `${zoom.toFixed(1)}x ${w.isBow ? 'BOW ADS' : 'SCOPE'}`;
    },

    toggleScope() {
      if (!this.running || this.paused) return;
      const w = this.getActiveWeaponObj();
      if (w.category === 'blade') {
        this.state.activeSlot = 'gun';
        C.World3D.setPlayerWeapon(this.state.gun);
        this.updateWeaponBanner();
      }
      const next = !C.World3D.scopeActive;
      this.setScope(next);
      C.Audio.scopeClick(next);
    },

    toggleCrouch() {
      if (!this.running || this.paused || this.state.riding) return;
      this.state.crouch = !this.state.crouch;
      $('btnCrouch').classList.toggle('active-state', this.state.crouch);
      C.Audio.uiClick();
    },

    triggerJumpOrFly(down) {
      if (!this.running || this.paused) return;
      const s = this.state;
      const canFly = (s.riding && s.vehicle.flying) || (s.giantTimer > 0 && s.morph.flying);
      if (canFly) {
        this.input.flyUp = down;
      } else if (down && this.player.groundY <= 0.05) {
        this.player.vy = s.giantTimer > 0 ? 11.5 : 8.4;
        C.Audio.uiClick();
      }
    },

    firePrimary() {
      if (!this.running || this.paused) return;
      const s = this.state;
      if (s.fireCd > 0) return;

      // If in a Tank or Attack Helicopter, fire Heavy Cannon!
      if (s.riding && s.vehicle.cannonDmg > 0) {
        s.fireCd = 0.48;
        C.Audio.bombThrow();
        C.World3D.triggerShake(0.22, 0.16);
        const dir = new THREE.Vector3(0, 0, -1).applyQuaternion(C.World3D.camera.quaternion).normalize();
        const dmg = Math.round(s.vehicle.cannonDmg * s.dmgMult);
        C.World3D.spawnProjectile(
          this.player.x + dir.x * 2.2, (this.player.groundY || 0) + 1.8, this.player.z + dir.z * 2.2,
          dir.x * 46, dir.y * 46, dir.z * 46,
          s.vehicle.accent, false, true, dmg, 7.5,
          { fxType: 'shockwave', color2: 0xfef08a, source: 'vehicle' }
        );
        return;
      }

      // If active slot is a Blade, auto-fire equipped Gun so FIRE button always shoots!
      const w = (s.activeSlot === 'astra' && s.astra.ranged) ? s.astra : s.gun;
      const isFury = s.furyTimer > 0;
      s.fireCd = w.cooldown * (isFury ? 0.65 : 1.0);
      C.World3D.triggerRecoil();
      C.Audio.gunShot(s.multiShot, w.sfx || 'rifle');

      const dir = new THREE.Vector3(0, 0, -1).applyQuaternion(C.World3D.camera.quaternion).normalize();

      // Precision Aim Assist (stronger when ADS Scope is ON — checks for Headshot alignment!)
      let targetDir = null, bestDot = C.World3D.scopeActive ? 0.96 : 0.89;
      let isHeadAim = false;
      const camPos = C.World3D.camera.position;

      for (let i = 0; i < this.enemies.length; i++) {
        const en = this.enemies[i];
        const headY = (en.vis && en.vis.group.userData.headY) || (en.isBoss ? 3.5 : 2.3);
        const toHead = new THREE.Vector3(en.x - camPos.x, headY - camPos.y, en.z - camPos.z);
        const dist = toHead.length();
        if (dist < (w.range || 65)) {
          toHead.normalize();
          const dHead = dir.dot(toHead);
          if (dHead > bestDot) { bestDot = dHead; targetDir = toHead; isHeadAim = dHead > 0.985 || C.World3D.scopeActive; }
        }
      }
      if (targetDir) dir.lerp(targetDir, C.World3D.scopeActive ? 0.78 : 0.52).normalize();

      const totalShots = Math.min(8, (w.pellets || 1) + (s.multiShot - 1));
      const dmgBase = Math.round(w.damage * s.dmgMult * (isFury ? 1.75 : 1) * (s.giantTimer > 0 ? 1.5 : 1));
      const spd = w.projSpeed || 54;
      const startY = (this.player.groundY || 0) + (s.crouch ? 1.15 : 1.65);

      for (let i = 0; i < totalShots; i++) {
        const sp = (w.spread || 0.025) * (C.World3D.scopeActive ? 0.25 : 1);
        const sd = dir.clone();
        sd.x += (Math.random() - 0.5) * sp;
        sd.y += (Math.random() - 0.5) * sp * 0.6;
        sd.z += (Math.random() - 0.5) * sp;
        sd.normalize();

        C.World3D.spawnProjectile(
          this.player.x + sd.x * 1.1, startY, this.player.z + sd.z * 1.1,
          sd.x * spd, sd.y * spd, sd.z * spd,
          isFury ? 0xf5c451 : w.color, false, false, dmgBase, 0,
          { isArrow: !!w.isBow, source: s.riding ? 'vehicle' : (w.isBow ? 'bow' : 'gun'), headAim: isHeadAim }
        );
      }
    },

    performCombatMelee() {
      if (!this.running || this.paused) return;
      const s = this.state;
      if (s.meleeCd > 0) return;

      // Cycle Martial Arts + Blade + Giant Smash seamlessly!
      const isGiant = s.giantTimer > 0;
      const b = s.activeSlot === 'astra' && !s.astra.ranged ? s.astra : s.blade;
      const mv = C.COMBAT_MOVES[s.combatMoveIdx % 3]; // Karate, Kushti, 360 Kick
      s.combatMoveIdx++;

      const dmg = Math.round(((b.damage + mv.damage) * 0.65) * s.dmgMult * (isGiant ? s.morph.dmgMult : 1) * (s.furyTimer > 0 ? 1.8 : 1));
      const range = isGiant ? s.morph.smashRadius : Math.max(b.range, mv.range);
      s.meleeCd = (b.cooldown || 0.24) * (s.furyTimer > 0 ? 0.65 : 1);

      C.World3D.triggerSwing();
      C.Audio.meleeSwing(isGiant ? 'mace' : b.subClass || mv.id);

      if (isGiant) {
        C.Audio.giantStomp();
        C.World3D.spawnExplosion(this.player.x, 0.5, this.player.z, range, s.morph.colors.accent, 0xfef08a, 'shockwave');
        C.World3D.triggerShake(0.45, 0.3);
      }

      let hit = false;
      for (let i = this.enemies.length - 1; i >= 0; i--) {
        const en = this.enemies[i];
        const dist = Math.hypot(en.x - this.player.x, en.z - this.player.z);
        if (dist <= range + (en.isBoss ? 1.8 : 0.6)) {
          this.damageEnemy(en, dmg, isGiant ? 8.5 : (b.knockback || 4.0), true, isGiant ? 'giant' : 'melee');
          hit = true;
        }
      }
      if (hit) C.World3D.triggerShake(0.2, 0.14);
    },

    performHunterDash() {
      if (!this.running || this.paused) return;
      const s = this.state;
      if (s.dashCd > 0) return;
      s.dashCd = s.furyTimer > 0 ? 0.45 : 1.1;

      const sinY = Math.sin(this.player.yaw), cosY = Math.cos(this.player.yaw);
      const dashDist = 9.0;
      const nx = this.player.x - sinY * dashDist;
      const nz = this.player.z - cosY * dashDist;
      const res = C.World3D.resolveMove(this.player.x, this.player.z, nx, nz, 0.75, s.riding && s.vehicle.flying);

      // Slice every enemy along the Hunter Dash path!
      const dmg = Math.round(98 * s.dmgMult * (s.furyTimer > 0 ? 1.8 : 1));
      for (let i = this.enemies.length - 1; i >= 0; i--) {
        const en = this.enemies[i];
        if (Math.hypot(en.x - res.x, en.z - res.z) < 5.5 || Math.hypot(en.x - (this.player.x + res.x) * 0.5, en.z - (this.player.z + res.z) * 0.5) < 4.5) {
          this.damageEnemy(en, dmg, 4.5, true, 'melee');
        }
      }
      this.player.x = res.x; this.player.z = res.z;
      C.Audio.meleeSwing('hunter_dash');
      C.World3D.spawnExplosion(res.x, 1.0, res.z, 4.2, 0x2ee59d, 0x38e8ff, 'shockwave');
      C.World3D.triggerShake(0.22, 0.15);
    },

    triggerFullClearOrPower() {
      if (!this.running || this.paused) return;
      const s = this.state;
      if (s.powerCd > 0 && s.fury < 100) {
        this.showAlert(`⚡ Charging... ${Math.ceil(s.powerCd)}s`);
        return;
      }

      // HUNTER 1-TAP FULL CLEAR SWEEP (Wipes nearby enemies in one dramatic shockwave!)
      s.powerCd = 9.5;
      s.fury = 0;
      s.furyTimer = 8;
      C.Audio.meleeSwing('full_clear');
      C.World3D.spawnExplosion(this.player.x, 1.2, this.player.z, 24, 0xff2be6, 0x38e8ff, 'rainbow_nova');
      C.World3D.triggerShake(0.55, 0.4);
      this.showStreak('⚡ HUNTER 1-TAP FULL CLEAR!');

      const clearDmg = Math.round(260 * s.dmgMult);
      for (let i = this.enemies.length - 1; i >= 0; i--) {
        const en = this.enemies[i];
        if (Math.hypot(en.x - this.player.x, en.z - this.player.z) <= 28) {
          this.damageEnemy(en, en.isBoss ? Math.round(clearDmg * 0.65) : clearDmg, 8, true, 'power');
        }
      }
    },

    throwBomb() {
      if (!this.running || this.paused) return;
      const s = this.state;
      if (s.bombCd > 0) return;

      const bm = s.bomb;
      s.bombCd = s.furyTimer > 0 ? 0.55 : bm.cooldown;
      C.World3D.triggerSwing();
      C.Audio.bombThrow();

      const dir = new THREE.Vector3(0, 0, -1).applyQuaternion(C.World3D.camera.quaternion).normalize();
      const dmg = Math.round((bm.damage + (C.Storage.data.upgrades.bomb || 0) * 25) * s.dmgMult);

      C.World3D.spawnProjectile(
        this.player.x + dir.x * 1.1, (this.player.groundY || 0) + 1.8, this.player.z + dir.z * 1.1,
        dir.x * 26, Math.max(5, dir.y * 26 + 6.5), dir.z * 26,
        bm.color, false, true, dmg, bm.radius,
        { fxType: bm.effect, color2: bm.color2, miniKills: bm.miniKills, source: 'bomb' }
      );
    },

    toggleRide() {
      if (!this.running || this.paused) return;
      const s = this.state;
      if (s.giantTimer > 0) { this.showAlert('Exit Giant Form to enter vehicle!'); return; }

      if (s.riding) {
        // Exit vehicle -> Park Car/Tank as solid COVER you can hide behind!
        const exitedVeh = s.vehicle;
        s.riding = false;
        C.World3D.setPlayerVehicle(null);
        if (exitedVeh.canCover && this.player.groundY < 2.5) {
          C.World3D.parkVehicleAsCover(this.player.x, this.player.z, this.player.yaw, exitedVeh);
          this.player.x += Math.cos(this.player.yaw) * 2.4;
          this.player.z -= Math.sin(this.player.yaw) * 2.4;
        }
        $('btnRide').classList.remove('active-state');
        $('btnFlyDown').classList.add('hidden');
        $('jumpLbl').textContent = 'JUMP';
        C.Audio.rideToggle(false, exitedVeh.cat);
        this.showAlert(exitedVeh.canCover ? '🛡 Exited — Hide behind vehicle for Cover Attack!' : this.t('rideOff'));
      } else {
        s.riding = true;
        s.crouch = false;
        $('btnCrouch').classList.remove('active-state');
        s.shieldHp = Math.min(240, Math.max(s.shieldHp, s.vehicle.armor));
        C.World3D.setPlayerVehicle(s.vehicle);
        $('btnRide').classList.add('active-state');
        $('btnFlyDown').classList.toggle('hidden', !s.vehicle.flying);
        $('jumpLbl').textContent = s.vehicle.flying ? 'FLY UP' : 'JUMP';
        C.Audio.rideToggle(true, s.vehicle.cat);
        this.showAlert(`${s.vehicle.icon} ${s.vehicle.name} Active!`);
      }
    },

    toggleGiantMorph() {
      if (!this.running || this.paused) return;
      const s = this.state;
      if (s.giantTimer > 0) {
        s.giantTimer = 0;
        C.World3D.setPlayerHero(s.heroId, null, this.getActiveWeaponObj());
        $('btnGiant').classList.remove('active-state');
        $('btnFlyDown').classList.add('hidden');
        $('jumpLbl').textContent = 'JUMP';
        this.updateWeaponBanner();
        this.showAlert(this.t('giantOff'));
        return;
      }
      if (s.giantCharge < 50) {
        this.showAlert(`🦍 Giant Charge ${Math.round(s.giantCharge)}% — Kill villains to charge!`);
        return;
      }

      if (s.riding) this.toggleRide();
      const upg = C.Storage.data.upgrades.giant || 0;
      s.giantCharge = 0;
      s.giantTimer = s.morph.duration + upg * 2.5;
      s.shieldHp = Math.min(280, s.shieldHp + 160);
      C.World3D.setPlayerHero(s.heroId, s.morph, this.getActiveWeaponObj());
      C.World3D.spawnExplosion(this.player.x, 1.5, this.player.z, 9.5, s.morph.colors.main, s.morph.colors.accent, 'shockwave');
      C.World3D.triggerShake(0.5, 0.45);
      C.Audio.giantRoar(s.morph.form);
      $('btnGiant').classList.add('active-state');
      $('btnFlyDown').classList.toggle('hidden', !s.morph.flying);
      $('jumpLbl').textContent = s.morph.flying ? 'FLY UP' : 'JUMP';
      this.updateWeaponBanner();
      this.showStreak(`${s.morph.icon} ${s.morph.name.toUpperCase()}!`);
    },

    aoeBlast(x, z, radius, dmg, color, color2, fxType, miniKills, source) {
      C.World3D.spawnExplosion(x, 0.8, z, radius, color, color2, fxType);
      C.Audio.bombExplode(fxType);
      C.World3D.triggerShake(0.38, 0.28);

      for (let i = this.enemies.length - 1; i >= 0; i--) {
        const en = this.enemies[i];
        if (Math.hypot(en.x - x, en.z - z) <= radius + (en.isBoss ? 2.0 : 0.7)) {
          this.damageEnemy(en, dmg, 5.5, true, source || 'bomb');
        }
      }

      // Unique Colorful Mini-Cluster Blasts!
      if (miniKills && miniKills > 0) {
        const count = Math.min(5, miniKills);
        for (let m = 0; m < count; m++) {
          const ang = (m / count) * Math.PI * 2;
          const mx = x + Math.cos(ang) * (radius * 0.65);
          const mz = z + Math.sin(ang) * (radius * 0.65);
          setTimeout(() => {
            if (!this.running) return;
            C.World3D.spawnExplosion(mx, 0.6, mz, radius * 0.45, color2 || 0x38e8ff, color || 0xff2be6, fxType);
            for (let j = this.enemies.length - 1; j >= 0; j--) {
              const e2 = this.enemies[j];
              if (Math.hypot(e2.x - mx, e2.z - mz) <= radius * 0.5) {
                this.damageEnemy(e2, Math.round(dmg * 0.45), 3, false, 'bomb');
              }
            }
          }, 140 + m * 60);
        }
      }
    },

    /* ==================== ENEMIES, BOSSES, HEADSHOTS & ACHIEVEMENTS ==================== */
    async spawnSeasonVillain() {
      const s = this.state;
      const pool = C.VILLAINS.filter((v) => v.era === s.seasonId || v.era === 'all');
      const spec = pool[Math.floor(Math.random() * pool.length)] || C.VILLAINS[0];
      const ang = Math.random() * Math.PI * 2;
      const dist = 24 + Math.random() * 28;
      const x = Math.max(-58, Math.min(58, this.player.x + Math.cos(ang) * dist));
      const z = Math.max(-58, Math.min(58, this.player.z + Math.sin(ang) * dist));
      const hpScale = 1 + (s.zone - 1) * 0.22;

      const vis = await C.World3D.createVillainVisual(spec, x, z, false);
      this.enemies.push({
        spec, name: spec.name, isBoss: false, flying: !!spec.flying, ranged: !!spec.ranged,
        x, z, hp: Math.round(spec.hp * hpScale), maxHp: Math.round(spec.hp * hpScale),
        speed: spec.speed + Math.min(1.8, s.zone * 0.12),
        dmg: Math.round(spec.dmg * (1 + (s.zone - 1) * 0.1)),
        range: spec.range, attackCd: 1.0 + Math.random() * 0.9,
        flankSign: Math.random() > 0.5 ? 1 : -1, vis
      });
    },

    async spawnMegaBoss() {
      const s = this.state;
      s.bossSpawned = true;
      const sBosses = C.BOSSES.filter((b) => b.season === s.seasonId);
      const bossSpec = sBosses[(s.zone - 1) % sBosses.length] || C.BOSSES[0];
      const x = Math.max(-48, Math.min(48, this.player.x - Math.sin(this.player.yaw) * 28));
      const z = Math.max(-48, Math.min(48, this.player.z - Math.cos(this.player.yaw) * 28));
      const hp = Math.round(bossSpec.hp * (1 + (s.zone - 1) * 0.28));
      const vis = await C.World3D.createVillainVisual(bossSpec, x, z, true);

      const bossObj = {
        spec: bossSpec, name: bossSpec.name, isBoss: true, flying: bossSpec.type === 'drone',
        ranged: !!bossSpec.ranged, x, z, hp, maxHp: hp,
        speed: bossSpec.speed + Math.min(1.4, s.zone * 0.1),
        dmg: Math.round(bossSpec.dmg * (1 + (s.zone - 1) * 0.12)),
        range: bossSpec.ranged ? 22 : 3.6, attackCd: 1.2, flankSign: 1, vis
      };
      this.enemies.push(bossObj);
      this.boss = bossObj;
      $('bossName').textContent = '☠ ' + bossSpec.name;
      $('bossHpFill').style.width = '100%';
      $('bossBarWrap').classList.add('active');
      C.Audio.bossRoar();
      C.Audio.setTension(1.0, 'boss');
      C.World3D.triggerShake(0.45, 0.45);
      this.showAlert(this.t('bossAlert'));
    },

    damageEnemy(en, dmg, knockback, isCrit, source, isHeadshot) {
      if (!en || en.hp <= 0) return;
      const finalDmg = isHeadshot ? Math.round(dmg * 2.0) : dmg;
      en.hp -= finalDmg;

      if (isHeadshot) {
        C.Audio.headshotPing();
        this.state.runHeadshots++;
        C.Storage.data.headshots = (C.Storage.data.headshots || 0) + 1;
      } else {
        C.Audio.enemyHit(isCrit);
      }

      if (knockback) {
        const dx = en.x - this.player.x, dz = en.z - this.player.z, d = Math.hypot(dx, dz) || 1;
        const pushed = C.World3D.resolveMove(en.x, en.z, en.x + (dx / d) * knockback * (en.isBoss ? 0.35 : 0.72), en.z + (dz / d) * knockback * (en.isBoss ? 0.35 : 0.72), 0.7, en.flying);
        en.x = pushed.x; en.z = pushed.z;
      }

      const pos3 = new THREE.Vector3(en.x, en.isBoss ? 3.4 : 2.3, en.z);
      pos3.project(C.World3D.camera);
      if (pos3.z < 1) {
        const sx = (pos3.x * 0.5 + 0.5) * window.innerWidth;
        const sy = (-pos3.y * 0.5 + 0.5) * window.innerHeight;
        this.spawnDamagePop(sx, sy, (isHeadshot ? '🎯 HEADSHOT -' : '-') + finalDmg, (isHeadshot || isCrit) ? 'crit' : '');
      }

      if (en.vis && en.vis.hpBar) en.vis.hpBar.fill.scale.x = Math.max(0.001, en.hp / en.maxHp);
      if (en.isBoss) $('bossHpFill').style.width = `${Math.max(0, (en.hp / en.maxHp) * 100)}%`;

      if (en.hp <= 0) this.killEnemy(en, source, isHeadshot);
    },

    killEnemy(en, source, isHeadshot) {
      const s = this.state;
      C.World3D.spawnExplosion(en.x, 1.2, en.z, en.isBoss ? 9 : 3.5, en.isBoss ? 0xf5c451 : 0xff4b6e);
      C.Audio.enemyDeath();

      if (en.vis && en.vis.group) C.World3D.worldGroup.remove(en.vis.group);
      const idx = this.enemies.indexOf(en);
      if (idx >= 0) this.enemies.splice(idx, 1);

      s.combo++; s.comboTimer = 5.5;
      s.runKills++; s.zoneKills++;
      s.runShards += en.isBoss ? 75 : (isHeadshot ? 20 : 12);

      const d = C.Storage.data;
      d.kills = (d.kills || 0) + 1;
      if (s.combo > (d.bestCombo || 0)) d.bestCombo = s.combo;
      if (source === 'giant' || s.giantTimer > 0) d.giantKills = (d.giantKills || 0) + 1;
      if (source === 'vehicle' || s.riding) d.vehicleKills = (d.vehicleKills || 0) + 1;
      if (source === 'bomb') d.bombKills = (d.bombKills || 0) + 1;

      if (isHeadshot) this.showStreak('🎯 HEADSHOT KILL! +20');
      else if (s.combo === 2) this.showStreak('🔥 DOUBLE KILL!');
      else if (s.combo === 3) this.showStreak('⚡ TRIPLE KILL!');
      else if (s.combo === 5) this.showStreak('💀 UNSTOPPABLE 5x!');
      else if (s.combo >= 8 && s.combo % 4 === 0) this.showStreak(`👑 GODLIKE ${s.combo}x!`);

      s.fury = Math.min(100, s.fury + (en.isBoss ? 55 : 20));
      s.giantCharge = Math.min(100, s.giantCharge + (en.isBoss ? 50 : 16));

      // Drop Loot Orb
      const drop = C.LOOT_DROPS[Math.floor(Math.random() * C.LOOT_DROPS.length)];
      C.World3D.spawnLootOrb(en.x, en.z, drop);

      // Check Achievements -> Summon 3D White Jinn Merc right in front of Hero!
      this.checkAchievementsAndSummonMerc();

      if (!en.isBoss && !s.bossSpawned && s.zoneKills >= s.zoneTarget) this.spawnMegaBoss();

      if (en.isBoss) {
        this.boss = null;
        s.bossDefeated = true;
        $('bossBarWrap').classList.remove('active');
        C.Audio.mercChime();
        C.Audio.setTension(0.1, 'merc');
        this.showAlert(this.t('zoneClear'));
        C.World3D.spawnInWorldMerc(en.x, en.z, true, `Zone #${s.zone} Conquered!`);
        $('btnClaimMerc').classList.remove('hidden');
        this.notifyAdOpportunity('zone_clear');
      }
    },

    checkAchievementsAndSummonMerc() {
      const d = C.Storage.data;
      const hi = d.lang === 'hi';
      for (const a of C.ACHIEVEMENTS) {
        if (d.unlockedAchievements.includes(a.id)) continue;
        if ((d[a.stat] || 0) >= a.target) {
          d.unlockedAchievements.push(a.id);
          d.shards += a.rewardShards;
          C.Storage.save();
          C.Audio.mercChime();
          const mx = this.player.x - Math.sin(this.player.yaw) * 7;
          const mz = this.player.z - Math.cos(this.player.yaw) * 7;
          C.World3D.spawnInWorldMerc(mx, mz, false, `${a.icon} ${hi ? a.titleHi : a.titleEn} (+${a.rewardShards} Shards)`);
          $('btnClaimMerc').classList.remove('hidden');
          this.showAlert(`🏆 Achievement: ${hi ? a.titleHi : a.titleEn}! 3D Merc Appeared!`);
          break;
        }
      }
    },

    notifyAdOpportunity(eventName) {
      const s = this.state;
      if (!s) return;
      const now = performance.now();
      const sinceStart = (now - s.startTime) / 1000;
      const sinceLastAd = (now - s.lastAdTime) / 1000;
      if (sinceStart >= C.AD_CONFIG.gracePeriodSec && sinceLastAd >= C.AD_CONFIG.interstitialCooldownSec) {
        s.lastAdTime = now;
        try { window.dispatchEvent(new CustomEvent('chakravyuh:' + eventName, { detail: { zone: s.zone, kills: s.runKills } })); } catch (e) {}
      }
    },

    triggerRewardedRevive() {
      const s = this.state;
      if (!s || s.reviveUsed) return;
      s.reviveUsed = true;
      try { window.dispatchEvent(new CustomEvent('chakravyuh:reward_request', { detail: { type: 'free_revive' } })); } catch (e) {}
      s.hp = s.maxHp;
      s.shieldHp = 100;
      s.invuln = 3.0;
      $('endModal').classList.remove('active');
      this.running = true;
      this.paused = false;
      C.Audio.furyActivate();
      this.showStreak('⚡ REVIVED — FULL HP + SHIELD!');
    },

    /* ==================== MAIN 60 FPS GAME LOOP ==================== */
    loop(now) {
      requestAnimationFrame((t) => this.loop(t));
      const dt = Math.min(0.05, Math.max(0.001, (now - (this.lastTime || now)) / 1000));
      this.lastTime = now;
      this.elapsed += dt;

      this.fpsFrames++; this.fpsAccum += dt;
      if (this.fpsAccum >= 0.6) {
        if ($('hudFps')) $('hudFps').textContent = Math.round(this.fpsFrames / this.fpsAccum) + ' FPS';
        this.fpsFrames = 0; this.fpsAccum = 0;
      }

      if (!this.running || this.paused || !this.state) return;

      const moveMag = this.updatePlayer(dt);
      this.updateProjectiles(dt);
      this.updateEnemies(dt);
      this.updateCompanionsAndPickups(dt);
      this.updateHud();
      this.drawMiniMap();
      if ($('fullMapOverlay').classList.contains('active')) this.drawFullMap();

      const s = this.state;
      const isFlying = (s.riding && s.vehicle.flying) || (s.giantTimer > 0 && s.morph.flying);
      C.World3D.update(dt, this.elapsed, this.player, {
        moveMag,
        crouch: s.crouch,
        flying: isFlying,
        sprinting: this.input.sprint || s.furyTimer > 0,
        aiming: this.input.firing || C.World3D.scopeActive,
        giantScale: s.giantTimer > 0 ? s.morph.scale : 1.0
      });
    },

    updatePlayer(dt) {
      const s = this.state;
      const hero = C.CHARACTERS[s.heroId] || C.CHARACTERS.acp;
      const k = this.input.keys;

      if (k['ArrowLeft']) this.rotateCamera(2.3 * dt, 0);
      if (k['ArrowRight']) this.rotateCamera(-2.3 * dt, 0);

      let fwd = this.input.fwd, strafe = this.input.strafe;
      if (k['KeyW'] || k['ArrowUp']) fwd += 1;
      if (k['KeyS'] || k['ArrowDown']) fwd -= 1;
      if (k['KeyD']) strafe += 1;
      if (k['KeyA']) strafe -= 1;
      const mag = Math.hypot(fwd, strafe);
      if (mag > 1) { fwd /= mag; strafe /= mag; }

      const isFlying = (s.riding && s.vehicle.flying) || (s.giantTimer > 0 && s.morph.flying);
      if (isFlying) {
        if (this.input.flyUp || k['Space']) this.player.groundY = Math.min(26, this.player.groundY + dt * 11);
        if (this.input.flyDown || k['ControlLeft']) this.player.groundY = Math.max(0.4, this.player.groundY - dt * 11);
        else if (this.player.groundY < 5.5) this.player.groundY += dt * 4.5; // Smooth auto hover lift
        this.player.vy = 0;
      } else {
        // Gravity + Jump Physics
        if (this.player.groundY > 0 || this.player.vy > 0) {
          this.player.groundY += this.player.vy * dt;
          this.player.vy -= 22 * dt;
          if (this.player.groundY <= 0) { this.player.groundY = 0; this.player.vy = 0; }
        }
      }

      const baseSpd = 6.8 * (hero.speedMod || 1) * (1 + s.speedBonus) * (s.furyTimer > 0 ? 1.28 : 1);
      let speed = baseSpd;
      if (s.riding) speed *= s.vehicle.speedMult;
      else if (s.giantTimer > 0) speed *= s.morph.speedMult;
      else if (s.crouch) speed *= 0.65;

      const sinY = Math.sin(this.player.yaw), cosY = Math.cos(this.player.yaw);
      const dx = (-sinY * fwd + cosY * strafe) * speed * dt;
      const dz = (-cosY * fwd - sinY * strafe) * speed * dt;

      const moved = C.World3D.resolveMove(this.player.x, this.player.z, this.player.x + dx, this.player.z + dz, s.riding ? 1.4 : 0.72, isFlying);
      this.player.x = moved.x; this.player.z = moved.z;

      // Optional Battle Royale Red-Zone Storm Ring!
      if (s.mode === 'br') {
        s.stormRadius = Math.max(14, s.stormRadius - dt * 0.65);
        C.World3D.setStormRing(s.stormRadius);
        if (Math.hypot(this.player.x, this.player.z) > s.stormRadius) {
          this.damagePlayer(6 * dt, 'Red-Zone Storm!');
        }
      }

      // Parachute Airdrop Spawner
      s.airdropTimer -= dt;
      if (s.airdropTimer <= 0 && C.World3D.airdrops.length < 3) {
        s.airdropTimer = 26;
        const a = Math.random() * Math.PI * 2, d = 14 + Math.random() * 24;
        C.World3D.spawnAirdrop(Math.cos(a) * d, Math.sin(a) * d);
        C.Audio.airdropHorn();
        this.showAlert('🪂 AIRDROP INCOMING! Check Red Smoke on Radar!');
      }

      if (this.input.firing) this.firePrimary();

      // Timers
      if (s.meleeCd > 0) s.meleeCd = Math.max(0, s.meleeCd - dt);
      if (s.fireCd > 0) s.fireCd = Math.max(0, s.fireCd - dt);
      if (s.bombCd > 0) s.bombCd = Math.max(0, s.bombCd - dt);
      if (s.dashCd > 0) s.dashCd = Math.max(0, s.dashCd - dt);
      if (s.powerCd > 0) s.powerCd = Math.max(0, s.powerCd - dt);
      if (s.invuln > 0) s.invuln = Math.max(0, s.invuln - dt);

      if (s.comboTimer > 0) { s.comboTimer -= dt; if (s.comboTimer <= 0) s.combo = 0; }
      if (s.furyTimer > 0) { s.furyTimer = Math.max(0, s.furyTimer - dt); s.fury = (s.furyTimer / 8) * 100; }

      if (s.giantTimer > 0) {
        s.giantTimer = Math.max(0, s.giantTimer - dt);
        if (s.giantTimer <= 0) {
          C.World3D.setPlayerHero(s.heroId, null, this.getActiveWeaponObj());
          $('btnGiant').classList.remove('active-state');
          $('btnFlyDown').classList.add('hidden');
          $('jumpLbl').textContent = 'JUMP';
          this.updateWeaponBanner();
          this.showAlert(this.t('giantOff'));
        }
      }

      return mag;
    },

    updateProjectiles(dt) {
      const list = C.World3D.projectiles;
      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        p.life -= dt;
        if (p.isBomb) p.vy -= 18 * dt;
        p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
        p.mesh.position.set(p.x, p.y, p.z);

        let remove = p.life <= 0;
        if (p.isBomb && p.y <= 0.35) {
          this.aoeBlast(p.x, p.z, p.blastRadius, p.dmg, p.color, p.color2, p.fxType, p.miniKills, p.source);
          remove = true;
        } else if (!p.isEnemy) {
          for (let j = this.enemies.length - 1; j >= 0; j--) {
            const en = this.enemies[j];
            const hitR = en.isBoss ? 2.5 : 1.4;
            const headY = (en.vis && en.vis.group.userData.headY) || (en.isBoss ? 3.5 : 2.3);
            if (Math.hypot(p.x - en.x, p.z - en.z) < hitR && Math.abs(p.y - (en.flying ? 2.4 : 1.5)) < (en.isBoss ? 3.4 : 2.1)) {
              if (p.isBomb) {
                this.aoeBlast(p.x, p.z, p.blastRadius, p.dmg, p.color, p.color2, p.fxType, p.miniKills, p.source);
              } else {
                const isHS = Math.abs(p.y - headY) < (en.isBoss ? 0.95 : 0.65) || C.World3D.scopeActive;
                this.damageEnemy(en, p.dmg, 0.9, isHS, p.source, isHS);
              }
              remove = true;
              break;
            }
          }
        } else {
          // Enemy projectile vs Player (Cover / Crouch halves hit risk!)
          const py = (this.player.groundY || 0) + (this.state.crouch ? 0.9 : 1.4);
          if (Math.hypot(p.x - this.player.x, p.z - this.player.z) < (this.state.crouch ? 0.85 : 1.2) && Math.abs(p.y - py) < 1.35) {
            const inCover = this.state.crouch && C.World3D.isNearCover(this.player.x, this.player.z);
            this.damagePlayer(inCover ? Math.round(p.dmg * 0.35) : p.dmg, 'Enemy Strike!');
            remove = true;
          }
        }

        if (remove) {
          C.World3D.worldGroup.remove(p.mesh);
          list.splice(i, 1);
        }
      }
    },

    updateEnemies(dt) {
      const s = this.state;
      if (!s.bossSpawned && this.enemies.length < 7) {
        s.spawnTimer -= dt;
        if (s.spawnTimer <= 0) { s.spawnTimer = 2.4; this.spawnSeasonVillain(); }
      }

      let showTop = false, showBot = false, showLeft = false, showRight = false;
      const fwdX = -Math.sin(this.player.yaw), fwdZ = -Math.cos(this.player.yaw);
      const rightX = Math.cos(this.player.yaw), rightZ = -Math.sin(this.player.yaw);
      let nearestDanger = 999;

      for (let i = 0; i < this.enemies.length; i++) {
        const en = this.enemies[i];
        const dx = this.player.x - en.x, dz = this.player.z - en.z;
        const dist = Math.hypot(dx, dz) || 1;
        if (dist < nearestDanger) nearestDanger = dist;

        // Smart Tactical Flanking AI (strafe around cover instead of brainless straight line!)
        const desired = en.ranged ? Math.min(en.range * 0.65, 13) : 1.7;
        let mx = 0, mz = 0;
        if (dist > desired) {
          mx = (dx / dist) * en.speed * dt;
          mz = (dz / dist) * en.speed * dt;
          if (dist < 18 && !en.isBoss) {
            mx += (-dz / dist) * en.flankSign * en.speed * 0.35 * dt;
            mz += (dx / dist) * en.flankSign * en.speed * 0.35 * dt;
          }
        } else if (en.ranged) {
          mx = (-dz / dist) * en.flankSign * en.speed * 0.55 * dt;
          mz = (dx / dist) * en.flankSign * en.speed * 0.55 * dt;
        }
        const next = C.World3D.resolveMove(en.x, en.z, en.x + mx, en.z + mz, 0.78, en.flying);
        en.x = next.x; en.z = next.z;

        const grp = en.vis.group;
        grp.position.set(en.x, en.flying ? Math.sin(this.elapsed * 4 + i) * 0.4 : 0, en.z);
        if (!en.vis.isBillboard) grp.rotation.y = Math.atan2(dx, dz);
        if (grp.userData.rotor) grp.userData.rotor.rotation.z = this.elapsed * 9;
        if (grp.userData.legL && grp.userData.legR) {
          const w = Math.sin(this.elapsed * 8 + i) * 0.45;
          grp.userData.legL.rotation.x = w; grp.userData.legR.rotation.x = -w;
        }
        if (en.vis.hpBar) en.vis.hpBar.group.lookAt(C.World3D.camera.position);

        en.attackCd -= dt;
        if (en.attackCd <= 0) {
          if (en.ranged && dist <= en.range) {
            en.attackCd = en.isBoss ? 1.45 : 2.3;
            const aimX = dx / dist, aimZ = dz / dist, py = en.flying ? 2.4 : 1.75;
            C.World3D.spawnProjectile(en.x + aimX, py, en.z + aimZ, aimX * 20, (((this.player.groundY || 0) + 1.4) - py) * (20 / dist), aimZ * 20, en.spec.accent || 0xff3b5c, true, false, en.dmg, 0);
          } else if (dist <= (en.isBoss ? 3.2 : 2.4) && (this.player.groundY || 0) < 3.5) {
            en.attackCd = 1.25;
            this.damagePlayer(en.dmg, `${en.name} struck you!`);
          }
        }

        if (dist < 24) {
          const rx = -dx / dist, rz = -dz / dist;
          const dotFwd = rx * fwdX + rz * fwdZ, dotRight = rx * rightX + rz * rightZ;
          if (dotFwd < 0.35) {
            if (dotFwd < -0.5) showBot = true;
            else if (dotRight > 0) showRight = true;
            else showLeft = true;
          } else if (dist < 7) showTop = true;
        }
      }

      $('arrowTop').classList.toggle('show', showTop);
      $('arrowBottom').classList.toggle('show', showBot);
      $('arrowLeft').classList.toggle('show', showLeft);
      $('arrowRight').classList.toggle('show', showRight);

      // Feed live danger tension to Horror / Suspense Audio Engine!
      const threat = Math.max(0, Math.min(1, 1 - (nearestDanger - 3) / 18));
      C.Audio.setTension(threat, s.bossSpawned && !s.bossDefeated ? 'boss' : (threat > 0.4 ? 'combat' : 'explore'));

      if (s.furyTimer > 0) $('dangerVignette').style.boxShadow = 'inset 0 0 95px rgba(245, 196, 81, 0.38)';
      else $('dangerVignette').style.boxShadow = `inset 0 0 95px rgba(255, 24, 60, ${(threat * 0.48).toFixed(2)})`;
    },

    updateCompanionsAndPickups(dt) {
      const s = this.state;
      const hi = C.Storage.data.lang === 'hi';

      // 1. Robot-Turtle Auto-Laser Companion
      if (this.robotSprite) {
        const ang = this.elapsed * 1.9;
        const rx = this.player.x + Math.cos(ang) * 2.8, rz = this.player.z + Math.sin(ang) * 2.8;
        this.robotSprite.group.position.set(rx, (this.player.groundY || 0), rz);
        s.robotFireTimer -= dt;
        if (s.robotFireTimer <= 0 && this.enemies.length > 0) {
          let target = null, minD = 28 + s.robotPower * 3;
          for (const en of this.enemies) { const d = Math.hypot(en.x - rx, en.z - rz); if (d < minD) { minD = d; target = en; } }
          if (target) {
            s.robotFireTimer = Math.max(0.28, 1.12 - s.robotPower * 0.12);
            const dx = target.x - rx, dz = target.z - rz, d = Math.hypot(dx, dz) || 1;
            C.Audio.robotLaser();
            C.World3D.spawnProjectile(rx, (this.player.groundY || 0) + 1.5, rz, (dx / d) * 40, ((target.flying ? 2.4 : 1.5) - ((this.player.groundY || 0) + 1.5)) * (40 / d), (dz / d) * 40, 0x2ee59d, false, false, Math.round(20 + s.robotPower * 9), 0);
          }
        }
      }

      // 2. Collect Villain Loot Orbs
      for (let i = C.World3D.lootOrbs.length - 1; i >= 0; i--) {
        const lo = C.World3D.lootOrbs[i];
        if (lo.collected) continue;
        const dx = this.player.x - lo.x, dz = this.player.z - lo.z, d = Math.hypot(dx, dz);
        if (d < 8.5 && d > 0.1) { lo.x += (dx / d) * 15 * dt; lo.z += (dz / d) * 15 * dt; lo.grp.position.x = lo.x; lo.grp.position.z = lo.z; }
        if (d < 2.2) {
          lo.collected = true; C.World3D.worldGroup.remove(lo.grp); C.World3D.lootOrbs.splice(i, 1);
          lo.lootDef.apply(s); C.Audio.lootPickup();
          this.showAlert(hi ? lo.lootDef.labelHi : lo.lootDef.label);
        }
      }

      // 3. Secret Supply Chests + Parachute Airdrops
      for (const ch of C.World3D.chests) {
        if (!ch.opened && Math.hypot(ch.x - this.player.x, ch.z - this.player.z) < 2.8) {
          ch.opened = true; ch.grp.visible = false;
          s.robotPower += 1; s.runShards += 35; s.shieldHp = Math.min(180, s.shieldHp + 45);
          C.Audio.mercChime(); this.showAlert('🎁 Secret Chest! Robot Lv UP + 35 Shards!');
        }
      }
      for (const ad of C.World3D.airdrops) {
        if (ad.landed && !ad.opened && Math.hypot(ad.x - this.player.x, ad.z - this.player.z) < 3.2) {
          ad.opened = true; ad.grp.visible = false;
          s.hp = s.maxHp; s.shieldHp = 180; s.giantCharge = 100; s.fury = 100; s.runShards += 60;
          C.Audio.mercChime(); this.showStreak('🪂 AIRDROP LOOT: FULL POWER +60 SHARDS!');
        }
      }

      // 4. Touch 3D In-World White Jinn Merc directly in the field!
      if (C.World3D.mercEntity && C.World3D.mercEntity.active) {
        const m = C.World3D.mercEntity;
        if (Math.hypot(m.x - this.player.x, m.z - this.player.z) < 3.2) {
          this.openMercModal(m.advanceZone);
        }
      }
    },

    damagePlayer(amount, reason) {
      const s = this.state;
      if (s.invuln > 0) return;
      if (amount > 2) s.invuln = 0.45;
      if (s.shieldHp > 0) { const ab = Math.min(s.shieldHp, amount); s.shieldHp -= ab; amount -= ab; }
      if (amount > 0) s.hp = Math.max(0, s.hp - amount);
      if (amount > 2) { C.Audio.damage(); C.World3D.triggerShake(0.26, 0.2); }
      if (s.hp <= 0) this.gameOver(reason);
    },

    /* ==================== WHITE JINN MERC GIFT REWARD ==================== */
    openMercModal(advanceZone) {
      const s = this.state;
      this.paused = true; this.input.firing = false; this.setScope(false);
      $('btnClaimMerc').classList.add('hidden');
      if (document.pointerLockElement && document.exitPointerLock) document.exitPointerLock();

      C.Audio.mercChime();
      const hi = C.Storage.data.lang === 'hi';
      $('mercModalImg').src = C.CutoutLoader.getThumb('merc');

      if (advanceZone) {
        const bonus = 45 + s.zone * 15;
        s.runShards += bonus; C.Storage.data.shards += bonus;
        if (s.zone > C.Storage.data.bestGate) C.Storage.data.bestGate = s.zone;
        C.Storage.save();
        $('mercTitle').textContent = `Zone #${s.zone} Conquered! (+${bonus} Shards)`;
        $('mercQuote').textContent = this.t('mercGreet');
      } else {
        $('mercTitle').textContent = (C.World3D.mercEntity && C.World3D.mercEntity.titleText) || '✨ 3D White Jinn Merc Gift!';
        $('mercQuote').textContent = this.t('midMercGreet');
      }

      const pool = C.MERC_CARDS.slice().sort(() => Math.random() - 0.5).slice(0, 3);
      const row = $('mercCardsRow'); row.innerHTML = '';
      pool.forEach((card) => {
        const div = document.createElement('div');
        div.className = 'merc-card';
        div.innerHTML = `<div class="merc-card-title">${hi ? card.titleHi : card.titleEn}</div><div class="merc-card-desc">${hi ? card.descHi : card.descEn}</div>`;
        div.onclick = () => {
          C.Audio.lootPickup();
          card.apply(s);
          $('mercModal').classList.remove('active');
          C.World3D.hideMerc();
          if (advanceZone) {
            const sLocs = C.getLocationsForSeason(s.seasonId);
            s.locIdx = (s.locIdx + 1) % sLocs.length;
            this.loadZone(s.zone + 1);
          } else {
            this.paused = false;
            this.showAlert(`✨ Merc Gift: ${hi ? card.titleHi : card.titleEn}`);
          }
        };
        row.appendChild(div);
      });
      $('mercModal').classList.add('active');
    },

    /* ==================== PAUSE, GAME OVER & DNA ==================== */
    togglePause(shouldPause) {
      if (!this.running) return;
      this.paused = shouldPause; this.input.firing = false; this.setScope(false);
      if (this.paused) {
        if (document.pointerLockElement && document.exitPointerLock) document.exitPointerLock();
        $('endTitle').textContent = this.t('pausedTitle');
        $('endTitle').style.color = 'var(--gold)';
        $('endReason').textContent = `Zone #${this.state.zone} • Kills: ${this.state.runKills} • Headshots: ${this.state.runHeadshots}`;
        $('btnResume').classList.remove('hidden');
        $('btnFreeRevive').classList.add('hidden');
        this.fillDnaCard();
        $('endModal').classList.add('active');
      } else {
        $('endModal').classList.remove('active');
      }
    },

    gameOver(reason) {
      this.running = false; this.paused = true; this.input.firing = false; this.setScope(false);
      if (document.pointerLockElement && document.exitPointerLock) document.exitPointerLock();
      const s = this.state;
      C.Storage.data.shards += s.runShards;
      if (s.zone - 1 > C.Storage.data.bestGate) C.Storage.data.bestGate = s.zone - 1;
      C.Storage.save();

      $('endTitle').textContent = this.t('caughtTitle');
      $('endTitle').style.color = 'var(--crimson)';
      $('endReason').textContent = reason;
      $('btnResume').classList.add('hidden');
      $('btnFreeRevive').classList.toggle('hidden', !!s.reviveUsed);
      this.fillDnaCard();
      $('endModal').classList.add('active');
      this.notifyAdOpportunity('game_over');
      if (C.Extras && C.Extras.onGameOver) C.Extras.onGameOver(s);
    },

    fillDnaCard() {
      const s = this.state;
      const secs = Math.max(1, Math.round((performance.now() - s.startTime) / 1000));
      const hero = C.CHARACTERS[s.heroId] || C.CHARACTERS.acp;
      const rank = s.zone >= 5 ? 'Chakravyuh Emperor' : (s.runKills >= 25 ? 'Grandmaster Hunter' : 'Tactical Warrior');
      $('dnaRank').textContent = rank;
      $('dnaStats').innerHTML = `
        Hero: <strong>${hero.name}</strong> • Zone: <strong>#${s.zone}</strong><br/>
        Kills: <strong>${s.runKills}</strong> • Headshots: <strong>${s.runHeadshots}</strong> • Robot Lv: <strong>${s.robotPower}</strong><br/>
        Time: <strong>${secs}s</strong> • Shards: <strong>+${s.runShards}</strong>
      `;
    },

    returnHome() {
      this.running = false; this.paused = false; this.input.firing = false; this.setScope(false);
      C.Audio.stopMusic();
      closeAllModals();
      $('hud').classList.remove('active');
      $('bossBarWrap').classList.remove('active');
      $('btnClaimMerc').classList.add('hidden');
      $('homeScreen').classList.add('active');
      $('dangerVignette').style.boxShadow = 'none';
      this.updateLobbyStats();
    },

    /* ==================== HUD, BANNERS & POPUPS ==================== */
    updateHud() {
      const s = this.state;
      $('hpFill').style.width = `${Math.max(0, Math.min(100, (s.hp / s.maxHp) * 100))}%`;
      $('shieldFill').style.width = `${Math.max(0, Math.min(100, (s.shieldHp / 200) * 100))}%`;
      $('furyFill').style.width = `${Math.max(0, Math.min(100, s.fury))}%`;
      $('giantFill').style.width = `${s.giantTimer > 0 ? Math.min(100, (s.giantTimer / 16) * 100) : Math.min(100, s.giantCharge)}%`;

      const inCover = s.crouch && C.World3D.isNearCover(this.player.x, this.player.z);
      $('hudCoverTag').classList.toggle('hidden', !inCover);

      if (s.bossDefeated) {
        $('hudObjective').textContent = '✨ Claim 3D White Jinn Merc Gift!';
        $('hudObjective').style.color = '#38e8ff';
      } else if (s.bossSpawned) {
        $('hudObjective').textContent = '☠ DEFEAT MEGA BOSS!';
        $('hudObjective').style.color = '#ff5a7e';
      } else {
        $('hudObjective').textContent = `${this.t('waveProg')}: ${s.zoneKills}/${s.zoneTarget} • 🐢Lv${s.robotPower}`;
        $('hudObjective').style.color = 'var(--gold-soft)';
      }

      $('hudCombo').textContent = s.combo > 1 ? `🔥 ${s.combo}x` : '';
      $('btnFullClear').classList.toggle('active-state', s.fury >= 100);
      $('btnGiant').style.opacity = (s.giantCharge >= 50 || s.giantTimer > 0) ? '1' : '0.52';
    },

    showAlert(msg) {
      const b = $('alertBanner'); if (!b) return;
      b.textContent = msg; b.classList.add('show');
      clearTimeout(this._alertTo);
      this._alertTo = setTimeout(() => b.classList.remove('show'), 2500);
    },

    showStreak(msg) {
      const b = $('streakBanner'); if (!b) return;
      b.textContent = msg; b.classList.add('show');
      clearTimeout(this._streakTo);
      this._streakTo = setTimeout(() => b.classList.remove('show'), 1400);
    },

    spawnDamagePop(x, y, text, cls) {
      const layer = $('floatingDamageLayer'); if (!layer) return;
      const el = document.createElement('div');
      el.className = 'dmg-pop ' + (cls || '');
      el.style.left = Math.max(24, Math.min(window.innerWidth - 24, x)) + 'px';
      el.style.top = Math.max(30, Math.min(window.innerHeight - 30, y)) + 'px';
      el.textContent = text;
      layer.appendChild(el);
      setTimeout(() => el.remove(), 760);
    },

    /* ==================== 360° TACTICAL RADAR (FREE FIRE / PUBG STYLE TOP VIEW) ==================== */
    drawRadarOnCanvas(ctx, w, h, zoom, panX, panY) {
      ctx.fillStyle = '#060c18'; ctx.fillRect(0, 0, w, h);
      const R = C.World3D.arenaRadius;
      const scale = (Math.min(w, h) * 0.44 * zoom) / R;
      const cx = w / 2 + panX, cy = h / 2 + panY;

      ctx.strokeStyle = 'rgba(56, 232, 255, 0.24)'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(cx, cy, R * scale, 0, Math.PI * 2); ctx.stroke();

      if (this.state && this.state.mode === 'br' && this.state.stormRadius < R) {
        ctx.strokeStyle = '#ff2b55'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(cx, cy, this.state.stormRadius * scale, 0, Math.PI * 2); ctx.stroke();
      }

      if (C.World3D.riverMesh) {
        ctx.fillStyle = 'rgba(22, 139, 184, 0.35)';
        ctx.fillRect(cx - 5.5 * scale, cy - R * scale, 11 * scale, R * 2 * scale);
      }

      // Buildings, Labyrinth Walls & Cover Points
      ctx.fillStyle = 'rgba(130, 165, 210, 0.42)';
      for (const c of C.World3D.colliders) {
        ctx.beginPath(); ctx.arc(cx + c.x * scale, cy + c.z * scale, Math.max(1.5, c.r * scale), 0, Math.PI * 2); ctx.fill();
      }

      // Airdrops (Blinking Red Squares)
      ctx.fillStyle = '#ff3b5c';
      for (const ad of C.World3D.airdrops) {
        if (!ad.opened) ctx.fillRect(cx + ad.x * scale - 3.5, cy + ad.z * scale - 3.5, 7, 7);
      }

      // Secret Chests
      ctx.fillStyle = '#f5c451';
      for (const ch of C.World3D.chests) { if (!ch.opened) ctx.fillRect(cx + ch.x * scale - 2.5, cy + ch.z * scale - 2.5, 5, 5); }

      // 3D White Jinn Merc
      if (C.World3D.mercEntity && C.World3D.mercEntity.active) {
        ctx.fillStyle = '#38e8ff';
        ctx.beginPath(); ctx.arc(cx + C.World3D.mercEntity.x * scale, cy + C.World3D.mercEntity.z * scale, 5.5, 0, Math.PI * 2); ctx.fill();
      }

      // Villains & Boss
      for (const en of this.enemies) {
        ctx.fillStyle = en.isBoss ? '#ffe36b' : '#ff2b55';
        ctx.beginPath(); ctx.arc(cx + en.x * scale, cy + en.z * scale, en.isBoss ? 5.5 : 3.4, 0, Math.PI * 2); ctx.fill();
      }

      // Player Arrow + Vision Cone
      const px = cx + this.player.x * scale, py = cy + this.player.z * scale;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(-this.player.yaw);
      ctx.fillStyle = 'rgba(46, 229, 157, 0.22)';
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 18, -Math.PI * 0.72, -Math.PI * 0.28); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#2ee59d';
      ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(4.5, 4.5); ctx.lineTo(-4.5, 4.5); ctx.closePath(); ctx.fill();
      ctx.restore();
    },

    drawMiniMap() { const c = $('miniMapCanvas'); if (c) this.drawRadarOnCanvas(c.getContext('2d'), c.width, c.height, 1.0, 0, 0); },

    toggleFullMap() {
      if (!this.running) return;
      const ov = $('fullMapOverlay');
      const open = !ov.classList.contains('active');
      ov.classList.toggle('active', open);
      this.paused = open;
      if (open) {
        if (document.pointerLockElement && document.exitPointerLock) document.exitPointerLock();
        const c = $('fullMapCanvas');
        c.width = c.clientWidth || window.innerWidth - 24;
        c.height = c.clientHeight || window.innerHeight - 90;
        this.drawFullMap();
      }
    },

    drawFullMap() { const c = $('fullMapCanvas'); if (c) this.drawRadarOnCanvas(c.getContext('2d'), c.width, c.height, this.mapZoom, this.mapPanX, this.mapPanY); },

    bindFullMapEvents() {
      $('miniMapBtn').onclick = () => this.toggleFullMap();
      $('btnMapClose').onclick = () => this.toggleFullMap();
      $('btnMapZoomIn').onclick = () => { this.mapZoom = Math.min(3.5, this.mapZoom + 0.35); this.drawFullMap(); };
      $('btnMapZoomOut').onclick = () => { this.mapZoom = Math.max(0.7, this.mapZoom - 0.35); this.drawFullMap(); };

      const fc = $('fullMapCanvas');
      fc.addEventListener('wheel', (e) => { e.preventDefault(); this.mapZoom = Math.max(0.7, Math.min(3.8, this.mapZoom + (e.deltaY < 0 ? 0.18 : -0.18))); this.drawFullMap(); }, { passive: false });
      fc.addEventListener('touchstart', (e) => {
        if (e.touches.length === 2) this.mapPinchDist = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
        else if (e.touches.length === 1) this.mapDrag = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }, { passive: true });
      fc.addEventListener('touchmove', (e) => {
        e.preventDefault();
        if (e.touches.length === 2 && this.mapPinchDist) {
          const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
          this.mapZoom = Math.max(0.7, Math.min(3.8, this.mapZoom * (d / this.mapPinchDist)));
          this.mapPinchDist = d; this.drawFullMap();
        } else if (e.touches.length === 1 && this.mapDrag) {
          this.mapPanX += e.touches[0].clientX - this.mapDrag.x; this.mapPanY += e.touches[0].clientY - this.mapDrag.y;
          this.mapDrag = { x: e.touches[0].clientX, y: e.touches[0].clientY }; this.drawFullMap();
        }
      }, { passive: false });
    }
  };

  C.Game = Game;
  window.addEventListener('DOMContentLoaded', () => Game.init());
})(window.CHAKRA);
