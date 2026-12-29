/* Varnovya: AstraGuard - 100% Offline Universal Copyright-Free Audio Engine */
window.AG_SFX = (() => {
  let ctx = null;
  let sfxOn = true;
  let musicOn = true;
  let voiceOn = true;
  let musicTimer = null;
  let musicStep = 0;
  let currentZone = 'village';
  let tempoScale = 1.0;

  const ensureCtx = () => {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  };

  const unlock = () => { ensureCtx(); };
  window.addEventListener('pointerdown', unlock, { passive: true });
  window.addEventListener('keydown', unlock, { passive: true });

  const tone = (freq, dur, type = 'sine', vol = 0.16, freqEnd = null, delay = 0) => {
    if (!sfxOn) return;
    const c = ensureCtx(); if (!c) return;
    const t0 = c.currentTime + delay;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(30, freq), t0);
    if (freqEnd !== null) osc.frequency.exponentialRampToValueAtTime(Math.max(30, freqEnd), t0 + dur);
    g.gain.setValueAtTime(0.001, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + Math.min(0.02, dur * 0.25));
    g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    osc.connect(g); g.connect(c.destination);
    osc.start(t0); osc.stop(t0 + dur + 0.02);
  };

  const noise = (dur, vol = 0.16, filterFreq = 1200, delay = 0, band = 'bandpass') => {
    if (!sfxOn) return;
    const c = ensureCtx(); if (!c) return;
    const t0 = c.currentTime + delay;
    const len = Math.max(512, Math.floor(c.sampleRate * dur));
    const buf = c.createBuffer(1, len, c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-(i / len) * 2.5);
    const src = c.createBufferSource(); src.buffer = buf;
    const flt = c.createBiquadFilter(); flt.type = band; flt.frequency.setValueAtTime(filterFreq, t0);
    const g = c.createGain();
    g.gain.setValueAtTime(vol, t0);
    g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    src.connect(flt); flt.connect(g); g.connect(c.destination);
    src.start(t0); src.stop(t0 + dur + 0.02);
  };

  const play = (name) => {
    if (!sfxOn) return;
    switch (name) {
      case 'swipe':      tone(280, 0.08, 'triangle', 0.12, 520); break;
      case 'jump':       tone(220, 0.16, 'sine', 0.16, 620); tone(330, 0.12, 'triangle', 0.08, 780, 0.03); break;
      case 'slide':      noise(0.16, 0.12, 850, 0, 'lowpass'); tone(210, 0.14, 'sawtooth', 0.06, 95); break;
      case 'coin':       tone(988, 0.07, 'sine', 0.13, 1318); tone(1318, 0.11, 'sine', 0.11, 1568, 0.05); break;
      case 'diamond':    [880, 1174, 1568, 2093].forEach((f, i) => tone(f, 0.14, 'triangle', 0.12, f * 1.04, i * 0.045)); break;
      case 'gem':        [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, 0.22, 'sine', 0.15, f * 1.08, i * 0.06)); break;
      case 'hit':        tone(140, 0.28, 'sawtooth', 0.24, 38); noise(0.24, 0.26, 420, 0, 'lowpass'); break;
      case 'shield':     tone(320, 0.22, 'triangle', 0.16, 760); tone(640, 0.25, 'sine', 0.12, 980, 0.05); break;
      case 'portal':     tone(180, 0.45, 'sine', 0.16, 880); tone(420, 0.45, 'triangle', 0.12, 1240, 0.08); noise(0.38, 0.1, 1600, 0.04); break;
      case 'heroSwitch': tone(440, 0.12, 'triangle', 0.14, 880); tone(660, 0.16, 'sine', 0.13, 1320, 0.07); break;
      case 'nearMiss':   tone(620, 0.1, 'sine', 0.11, 940); break;
      case 'combo':      tone(587, 0.09, 'triangle', 0.12, 880); tone(880, 0.12, 'triangle', 0.12, 1175, 0.06); break;
      case 'bossIntro':  tone(92, 0.75, 'sawtooth', 0.22, 46); tone(138, 0.7, 'square', 0.12, 68, 0.1); noise(0.55, 0.18, 300, 0, 'lowpass'); break;
      case 'bossHit':    tone(190, 0.25, 'square', 0.2, 65); noise(0.2, 0.22, 900); break;
      case 'overdrive':  [440, 554, 659, 880, 1108, 1318].forEach((f, i) => tone(f, 0.3, 'sawtooth', 0.11, f * 1.15, i * 0.06)); break;

      case 'roar':        tone(125, 0.55, 'sawtooth', 0.24, 52); tone(95, 0.5, 'square', 0.14, 42, 0.04); noise(0.45, 0.2, 380, 0, 'lowpass'); break;
      case 'screech':     tone(1450, 0.42, 'sawtooth', 0.14, 2400); tone(1850, 0.38, 'square', 0.1, 920, 0.06); break;
      case 'shellSpin':   tone(160, 0.4, 'sawtooth', 0.16, 680); noise(0.38, 0.15, 1400); break;
      case 'shieldClang': tone(740, 0.32, 'triangle', 0.18, 520); tone(1180, 0.28, 'sine', 0.14, 880, 0.02); break;
      case 'charmWave':   [659, 784, 987, 1318, 1568].forEach((f, i) => tone(f, 0.26, 'sine', 0.11, f * 1.03, i * 0.055)); break;
      case 'swarmBlast':  noise(0.35, 0.2, 2200, 0, 'bandpass'); tone(260, 0.25, 'sawtooth', 0.15, 80, 0.08); break;
      case 'wingBoost':   noise(0.3, 0.18, 900, 0, 'bandpass'); tone(260, 0.28, 'triangle', 0.15, 760); break;
      case 'bladeDash':   noise(0.14, 0.2, 3200, 0, 'highpass'); tone(920, 0.14, 'sawtooth', 0.12, 260); break;

      case 'trishul': noise(0.32, 0.25, 2400, 0, 'bandpass'); tone(920, 0.28, 'sawtooth', 0.18, 140); tone(180, 0.35, 'square', 0.14, 55, 0.04); break;
      case 'chakra':  [0, 0.09, 0.18, 0.27].forEach((d) => tone(680, 0.1, 'triangle', 0.14, 1180, d)); noise(0.36, 0.1, 2100); break;
      case 'gada':    tone(115, 0.45, 'sawtooth', 0.26, 36); noise(0.38, 0.28, 280, 0, 'lowpass'); break;
      case 'bansuri': [523, 587, 659, 784, 880, 784, 659].forEach((f, i) => tone(f, 0.18, 'sine', 0.13, f * 1.01, i * 0.085)); break;
      case 'shankh':  tone(246, 0.85, 'sawtooth', 0.16, 262); tone(493, 0.8, 'triangle', 0.12, 520, 0.03); tone(740, 0.72, 'sine', 0.07, 770, 0.06); break;
      case 'dhanush': tone(340, 0.1, 'triangle', 0.14, 160); noise(0.22, 0.16, 2600, 0.06); tone(720, 0.18, 'sine', 0.12, 1280, 0.08); break;
      case 'bhala':   noise(0.22, 0.18, 1800); tone(620, 0.22, 'sawtooth', 0.16, 170); break;
      case 'katar':   noise(0.1, 0.22, 3600, 0, 'highpass'); noise(0.1, 0.22, 3200, 0.1, 'highpass'); tone(1100, 0.12, 'triangle', 0.12, 420); break;
      case 'vajra':   noise(0.45, 0.3, 1800, 0, 'bandpass'); tone(160, 0.45, 'sawtooth', 0.22, 42, 0.05); break;
      case 'damru':   [0, 0.12, 0.24, 0.36].forEach((d, i) => tone(i % 2 === 0 ? 220 : 175, 0.09, 'triangle', 0.2, 95, d)); break;
      default:        tone(440, 0.08, 'sine', 0.1);
    }
  };

  const speak = (text, lang = 'en', clipId = null) => {
    if (!voiceOn) return;
    if (clipId) {
      const a = new Audio(`./voices/${clipId}.mp3`);
      a.volume = 0.85;
      a.play().catch(() => {});
    }
    if ('speechSynthesis' in window && text) {
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = lang === 'hi' ? 'hi-IN' : 'en-US';
        u.rate = 1.15;
        u.pitch = 1.0;
        u.volume = 0.72;
        window.speechSynthesis.speak(u);
      } catch (_) {}
    }
  };

  const ZONE_SCALES = {
    village: [261.6, 293.7, 329.6, 392.0, 440.0, 392.0, 329.6, 293.7],
    town:    [293.7, 349.2, 392.0, 440.0, 523.2, 440.0, 392.0, 349.2],
    city:    [220.0, 261.6, 293.7, 329.6, 392.0, 329.6, 293.7, 261.6],
    global:  [246.9, 293.7, 329.6, 370.0, 440.0, 370.0, 329.6, 293.7],
    cyber:   [196.0, 233.1, 261.6, 293.7, 349.2, 293.7, 261.6, 233.1],
    space:   [174.6, 207.7, 261.6, 311.1, 349.2, 311.1, 261.6, 207.7]
  };

  const musicTick = () => {
    if (!musicOn) return;
    const c = ensureCtx();
    if (!c || c.state !== 'running') return;
    const scale = ZONE_SCALES[currentZone] || ZONE_SCALES.city;
    const note = scale[musicStep % scale.length];
    const isKick = musicStep % 4 === 0;
    const isSnare = musicStep % 4 === 2;
    const t0 = c.currentTime;

    if (isKick) {
      const o = c.createOscillator(), g = c.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(currentZone === 'village' ? 145 : 118, t0);
      o.frequency.exponentialRampToValueAtTime(42, t0 + 0.13);
      g.gain.setValueAtTime(0.11, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.14);
      o.connect(g); g.connect(c.destination); o.start(t0); o.stop(t0 + 0.15);
    }
    if (isSnare) {
      const o = c.createOscillator(), g = c.createGain();
      o.type = 'triangle'; o.frequency.setValueAtTime(currentZone === 'village' ? 240 : 190, t0);
      o.frequency.exponentialRampToValueAtTime(95, t0 + 0.08);
      g.gain.setValueAtTime(0.06, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.09);
      o.connect(g); g.connect(c.destination); o.start(t0); o.stop(t0 + 0.1);
    }
    if (musicStep % 2 === 0) {
      const o = c.createOscillator(), g = c.createGain();
      o.type = currentZone === 'cyber' || currentZone === 'space' ? 'sawtooth' : 'triangle';
      o.frequency.setValueAtTime(note, t0);
      g.gain.setValueAtTime(0.038, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.18);
      o.connect(g); g.connect(c.destination); o.start(t0); o.stop(t0 + 0.19);
    }
    musicStep++;
  };

  const startMusic = (zone = 'village') => {
    currentZone = zone;
    stopMusic();
    if (!musicOn) return;
    const ms = Math.max(125, Math.round(210 / tempoScale));
    musicTimer = setInterval(musicTick, ms);
  };

  const setZoneMusic = (zone, speedFactor = 1.0) => {
    currentZone = zone;
    tempoScale = Math.max(0.95, Math.min(1.45, speedFactor));
    if (musicTimer && musicOn) startMusic(zone);
  };

  const stopMusic = () => {
    if (musicTimer) { clearInterval(musicTimer); musicTimer = null; }
  };

  return {
    play,
    speak,
    startMusic,
    setZoneMusic,
    stopMusic,
    unlock,
    setSfx: (v) => { sfxOn = !!v; },
    setMusic: (v) => { musicOn = !!v; if (!musicOn) stopMusic(); else startMusic(currentZone); },
    setVoice: (v) => { voiceOn = !!v; },
    getState: () => ({ sfxOn, musicOn, voiceOn })
  };
})();
