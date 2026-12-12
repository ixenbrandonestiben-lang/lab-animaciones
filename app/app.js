(() => {
  'use strict';

  const STORAGE_KEY_V5 = 'lab_animaciones_v5';
  const STORAGE_KEY_V4 = 'lab_animaciones_v4';
  const STORAGE_KEY_V3 = 'lab_animaciones_v3';
  const STORAGE_KEY_V2 = 'lab_animaciones_v2';
  const VENDOR_PATHS = {
    anime: 'vendor/anime.umd.min.js',
    gsap: 'vendor/gsap/gsap.min.js',
    ScrollTrigger: 'vendor/gsap/ScrollTrigger.min.js',
    Flip: 'vendor/gsap/Flip.min.js',
    Draggable: 'vendor/gsap/Draggable.min.js',
    MotionPathPlugin: 'vendor/gsap/MotionPathPlugin.min.js',
    SplitText: 'vendor/gsap/SplitText.min.js',
    DrawSVGPlugin: 'vendor/gsap/DrawSVGPlugin.min.js',
    MorphSVGPlugin: 'vendor/gsap/MorphSVGPlugin.min.js',
    TextPlugin: 'vendor/gsap/TextPlugin.min.js',
    CustomEase: 'vendor/gsap/CustomEase.min.js',
    Observer: 'vendor/gsap/Observer.min.js',
    InertiaPlugin: 'vendor/gsap/InertiaPlugin.min.js',
    ScrambleTextPlugin: 'vendor/gsap/ScrambleTextPlugin.min.js',
  };

  // Remapeo de IDs de v2 (100 niveles) -> v3 (200 niveles) para conservar progreso
  const V2_TO_V3_STAGE_OFFSET = { 1: 40, 2: 40, 3: 40, 4: 40, 5: 60, 6: 60, 7: 60, 8: 80, 9: 80, 10: 80 };
  function remapV2Id(oldId) {
    const oldStage = Math.ceil(oldId / 10);
    return oldId + (V2_TO_V3_STAGE_OFFSET[oldStage] || 0);
  }

  const RANKS = [
    { minStars: 0,   label: '🌱 Novato' },
    { minStars: 45,  label: '⚡ Aprendiz de Píxeles' },
    { minStars: 120, label: '🧱 Constructor' },
    { minStars: 240, label: '🎨 Mago del Movimiento' },
    { minStars: 400, label: '🎬 Director de Escena' },
    { minStars: 580, label: '💎 Maestro Pro' },
    { minStars: 760, label: '🚀 Arquitecto Web' },
    { minStars: 860, label: '👑 Leyenda' },
  ];

  const WIN_QUOTES = [
    'Lo escribiste desde cero. Eso ya vive en tu memoria muscular.',
    'Mientras el 99% copia y pega, tú ya entiendes cada línea que mueve la pantalla.',
    'Tu cerebro acaba de ganar dopamina limpia: crear algo de la nada.',
    'Recuerda cerrar tu sprint cuando completes los 20 minutos. Mañana sigues con hambre.',
    'HTML da el cuerpo, CSS da la forma y JS da el cerebro. Lo estás dominando.',
  ];

  // ---------- Estado persistente ----------
  const defaultState = () => ({
    done: [],
    stars: {},
    unlockedSpells: [],
    roundCode: {},
    r2DoneSteps: {},
    challenges: {},
    arenaProjects: [],
    xp: 0,
    streak: 0,
    lastDay: null,
    lastLevel: 1,
    openStage: 1,
    mode: 'adventure',
    modeChosen: false,
    onboardingDone: false,
    homeView: 'path',
    shieldsBest: {},
    chestsOpened: [],
    opts: {
      ghostAuto: true,
      voice: true,
      voiceRate: 1.04,
      voiceName: '',
      xray: true,
      unlock: false,
      sound: true,
      sprintMin: 20,
    },
  });

  function normalizeMigratedKeys(obj, mapFn) {
    const out = {};
    if (obj && typeof obj === 'object') {
      for (const [k, v] of Object.entries(obj)) out[mapFn(Number(k))] = v;
    }
    return out;
  }

  function loadState() {
    try {
      const d = defaultState();
      const rawV5 = localStorage.getItem(STORAGE_KEY_V5);
      if (rawV5) {
        const parsed = JSON.parse(rawV5);
        return {
          ...d,
          ...parsed,
          opts: { ...d.opts, ...(parsed.opts || {}) },
          done: Array.isArray(parsed.done) ? parsed.done : [],
          unlockedSpells: Array.isArray(parsed.unlockedSpells) ? parsed.unlockedSpells : [],
          stars: parsed.stars && typeof parsed.stars === 'object' ? parsed.stars : {},
          roundCode: parsed.roundCode && typeof parsed.roundCode === 'object' ? parsed.roundCode : {},
          challenges: parsed.challenges && typeof parsed.challenges === 'object' ? parsed.challenges : {},
          arenaProjects: Array.isArray(parsed.arenaProjects) ? parsed.arenaProjects : [],
          shieldsBest: parsed.shieldsBest && typeof parsed.shieldsBest === 'object' ? parsed.shieldsBest : {},
          chestsOpened: Array.isArray(parsed.chestsOpened) ? parsed.chestsOpened : [],
        };
      }
      const rawV4 = localStorage.getItem(STORAGE_KEY_V4);
      if (rawV4) {
        const parsed = JSON.parse(rawV4);
        return {
          ...d,
          ...parsed,
          opts: { ...d.opts, ...(parsed.opts || {}) },
          done: Array.isArray(parsed.done) ? parsed.done : [],
          unlockedSpells: Array.isArray(parsed.unlockedSpells) ? parsed.unlockedSpells : [],
          stars: parsed.stars && typeof parsed.stars === 'object' ? parsed.stars : {},
          roundCode: parsed.roundCode && typeof parsed.roundCode === 'object' ? parsed.roundCode : {},
          challenges: parsed.challenges && typeof parsed.challenges === 'object' ? parsed.challenges : {},
          arenaProjects: Array.isArray(parsed.arenaProjects) ? parsed.arenaProjects : [],
        };
      }
      const rawV3 = localStorage.getItem(STORAGE_KEY_V3);
      if (rawV3) {
        const v3 = JSON.parse(rawV3);
        const shiftV3 = id => id + 100;
        return {
          ...d,
          xp: v3.xp || 0,
          streak: v3.streak || 0,
          lastDay: v3.lastDay || null,
          arenaProjects: Array.isArray(v3.arenaProjects) ? v3.arenaProjects : [],
          opts: { ...d.opts, ...(v3.opts || {}) },
          done: Array.isArray(v3.done) ? v3.done.map(shiftV3) : [],
          unlockedSpells: Array.isArray(v3.unlockedSpells) ? v3.unlockedSpells.map(shiftV3) : [],
          stars: normalizeMigratedKeys(v3.stars, shiftV3),
        };
      }
      const rawV2 = localStorage.getItem(STORAGE_KEY_V2);
      if (rawV2) {
        const v2 = JSON.parse(rawV2);
        const shiftV2 = id => remapV2Id(id) + 100;
        return {
          ...d,
          xp: v2.xp || 0,
          streak: v2.streak || 0,
          lastDay: v2.lastDay || null,
          arenaProjects: Array.isArray(v2.arenaProjects) ? v2.arenaProjects : [],
          opts: { ...d.opts, ...(v2.opts || {}) },
          done: Array.isArray(v2.done) ? v2.done.map(shiftV2) : [],
          unlockedSpells: Array.isArray(v2.unlockedSpells) ? v2.unlockedSpells.map(shiftV2) : [],
          stars: normalizeMigratedKeys(v2.stars, shiftV2),
        };
      }
      return d;
    } catch {
      return defaultState();
    }
  }

  let state = loadState();
  const save = () => {
    try { localStorage.setItem(STORAGE_KEY_V5, JSON.stringify(state)); } catch {}
  };

  // ---------- Audio (Web Audio API 100% offline) ----------
  let audioCtx = null;
  function beep(notes) {
    if (!state.opts.sound) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const now = audioCtx.currentTime;
      notes.forEach(([freq, delay, dur = 0.14, type = 'triangle', gain = 0.12]) => {
        const osc = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now + delay);
        g.gain.setValueAtTime(0.001, now + delay);
        g.gain.exponentialRampToValueAtTime(gain, now + delay + 0.02);
        g.gain.exponentialRampToValueAtTime(0.001, now + delay + dur);
        osc.connect(g).connect(audioCtx.destination);
        osc.start(now + delay);
        osc.stop(now + delay + dur + 0.02);
      });
    } catch {}
  }
  const sfxCheck = () => beep([[523, 0, 0.1], [659, 0.06, 0.12]]);
  const sfxHit = () => beep([[320, 0, 0.08, 'sawtooth', 0.09], [540, 0.05, 0.12]]);
  const sfxWin = () => beep([[523, 0, 0.14], [659, 0.09, 0.14], [784, 0.18, 0.16], [1046, 0.28, 0.35]]);
  const sfxPhase = () => beep([[440, 0, 0.18], [554, 0.15, 0.22]]);
  const sfxEnd = () => beep([[587, 0, 0.18], [523, 0.18, 0.18], [659, 0.36, 0.35]]);
  const sfxScanTick = () => beep([[680, 0, 0.045, 'sine', 0.05]]);
  const sfxScanError = () => beep([[240, 0, 0.14, 'sawtooth', 0.11], [180, 0.11, 0.22, 'sawtooth', 0.11]]);
  const sfxWorldUnlock = () => beep([[440, 0, 0.14], [554, 0.09, 0.14], [659, 0.18, 0.16], [880, 0.28, 0.22], [1108, 0.4, 0.4]]);
  const sfxChest = () => beep([[523, 0, 0.12], [659, 0.08, 0.12], [784, 0.16, 0.14], [1046, 0.24, 0.35], [1318, 0.32, 0.4]]);
  const sfxSnap = () => beep([[720, 0, 0.05, 'triangle', 0.07]]);

  // ---------- Helpers DOM ----------
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const byId = id => document.getElementById(id);

  LAB.levels.sort((a, b) => a.id - b.id);
  const TOTAL_LEVELS = LAB.levels.length || 300;
  const MAX_STARS = TOTAL_LEVELS * 3;
  const getLevel = id => LAB.levels.find(l => l.id === id);
  const getStage = id => LAB.stages.find(s => s.id === id);
  const getWorld = id => (LAB.worlds || []).find(w => w.id === id);
  const worldForStage = stId => {
    const st = getStage(stId);
    return (st && getWorld(st.world)) || (LAB.worlds || [])[0] || { id: 1, name: 'Blueprint HTML', themeName: 'Amanecer Digital', color: '#38bdf8' };
  };
  const worldForLevel = lvId => {
    const lv = getLevel(lvId);
    return lv ? worldForStage(lv.stage) : ((LAB.worlds || [])[0] || { id: 1, name: 'Blueprint HTML', themeName: 'Amanecer Digital', color: '#38bdf8' });
  };

  const grimorioCatalog = LAB.buildGrimorio(LAB.stages, LAB.levels);

  function totalStars() {
    return Object.values(state.stars).reduce((acc, s) => acc + (Number(s) || 0), 0);
  }
  function rankForStars(n) {
    let cur = RANKS[0].label;
    for (const r of RANKS) if (n >= r.minStars) cur = r.label;
    return cur;
  }

  function highestUnlocked() {
    if (state.opts.unlock) return TOTAL_LEVELS;
    const maxDone = state.done.length ? Math.max(...state.done) : 0;
    return Math.min(TOTAL_LEVELS, maxDone + 1);
  }
  function isUnlocked(id) {
    return state.opts.unlock || id <= highestUnlocked() || state.done.includes(id);
  }
  function nextPendingLevel() {
    for (const l of LAB.levels) if (!state.done.includes(l.id)) return l.id;
    return LAB.levels[LAB.levels.length - 1]?.id || 1;
  }

  // ---------- Mundos progresivos y tema animado ----------
  let activeHomeWorld = worldForLevel(nextPendingLevel()).id || 1;

  function isWorldUnlocked(worldId) {
    if (state.opts.unlock) return true;
    const w = getWorld(worldId);
    if (!w || w.id === 1 || !w.unlockReq) return true;
    if (state.done.includes(w.unlockReq)) return true;
    const [minId, maxId] = w.levelRange || [1, 1];
    return highestUnlocked() >= minId || state.done.some(id => id >= minId && id <= maxId);
  }

  const WORLD_EDITOR_TITLES = {
    1: '⚓ El Editor del Capitán',
    2: '🎨 El Estudio del Artista',
    3: '⚙️ Consola Cinética',
    4: '⚡ Terminal del Reactor',
    5: '🌌 Puente de Mando Leyenda',
  };

  function applyWorldTheme(worldId) {
    const w = getWorld(worldId) || getWorld(1);
    const id = w ? w.id : 1;
    document.body.dataset.world = String(id);
    document.body.classList.toggle('world-mid', id >= 3);
    const chip = byId('worldThemeChip');
    if (chip && w) {
      chip.textContent = `🎨 Escenario: ${w.themeName}`;
    }
    const edTitle = byId('editorBrandTitle');
    if (edTitle) {
      edTitle.textContent = WORLD_EDITOR_TITLES[id] || WORLD_EDITOR_TITLES[1];
    }
    const monDecor = byId('monitorDecorHost');
    if (monDecor && LAB.art?.renderMonitorDecor) {
      monDecor.innerHTML = LAB.art.renderMonitorDecor(id);
    }
  }

  let sidebarCollapsed = false;

  function applyMode(mode, { persist = true } = {}) {
    const nextMode = mode === 'pro' ? 'pro' : 'adventure';
    state.mode = nextMode;
    document.body.dataset.mode = nextMode;
    sidebarCollapsed = nextMode === 'adventure';
    document.body.classList.toggle('sidebar-collapsed', sidebarCollapsed);

    const label = nextMode === 'pro' ? '💼 Modo Pro' : '🧒 Modo Aventura';
    const homeBtn = byId('homeModeSwitchBtn');
    const lvBtn = byId('levelModeSwitchBtn');
    if (homeBtn) homeBtn.textContent = label;
    if (lvBtn) lvBtn.textContent = nextMode === 'pro' ? '💼 Pro' : '🧒 Aventura';
    if (persist) save();
  }

  function toggleSidebar() {
    sidebarCollapsed = !sidebarCollapsed;
    document.body.classList.toggle('sidebar-collapsed', sidebarCollapsed);
  }

  function toggleAppMode() {
    const next = state.mode === 'pro' ? 'adventure' : 'pro';
    applyMode(next);
    toast(next === 'pro'
      ? '💼 Modo Estudio Pro activado: herramientas completas y rigor desde Nivel 1.'
      : '🧒 Modo Aventura activado: camino guiado, fichas mágicas y vista limpia.');
    if (currentLevel && !byId('level').classList.contains('hidden')) {
      currentEnforceClean = (next === 'pro') || (currentLevel.id > 10);
      questPlan = LAB.quest ? LAB.quest.buildQuestPlan(currentLevel, next) : [];
      if (currentRound === 1) {
        const clamped = Math.min(questIdx, Math.max(0, questPlan.length - 2));
        renderQuestStep(clamped, false);
      } else {
        renderQuestProgress();
        if (currentRound === 2) {
          updateTabLocksUI();
          syncGhostOverlay();
          evaluateRound2();
        } else if (currentRound === 3) {
          updateTabLocksUI();
          evaluateRound3();
        }
      }
    }
  }

  function checkWorldUnlock(completedLevelId) {
    return (LAB.worlds || []).find(w => w.unlockReq === completedLevelId) || null;
  }

  function showWorldUnlockModal(world) {
    const modal = byId('worldUnlockModal');
    if (!modal || !world) return;
    sfxWorldUnlock();
    applyWorldTheme(world.id);
    activeHomeWorld = world.id;
    const wuIcon = byId('wuIcon');
    if (wuIcon) {
      wuIcon.innerHTML = LAB.art?.renderWorldIslandBadge
        ? LAB.art.renderWorldIslandBadge(world.id, 118)
        : world.icon;
    }
    byId('wuTitle').textContent = `Mundo ${world.id}: ${world.name}`;
    byId('wuSubtitle').textContent = `${world.subtitle} · Escenario ${world.themeName}`;
    byId('wuDesc').textContent = world.desc;
    const targetLv = world.levelRange ? world.levelRange[0] : (currentLevel ? currentLevel.id + 1 : 1);
    byId('wuGoBtn').onclick = () => {
      modal.classList.add('hidden');
      openLevel(targetLv);
    };
    byId('wuStayBtn').onclick = () => {
      modal.classList.add('hidden');
      renderSidebar();
      if (!byId('home').classList.contains('hidden')) renderHome();
    };
    modal.classList.remove('hidden');
    LAB.voice.speak(`¡Felicidades! Desbloqueaste el Mundo ${world.id}: ${world.name}. El escenario evolucionó a ${world.themeName}.`, { force: true });
  }

  // ---------- Escudos de Precisión y Cofres de Hito ----------
  let shieldsLeft = 3;

  function renderShields() {
    const el = byId('shieldPill');
    if (!el) return;
    const on = '🛡️'.repeat(shieldsLeft);
    const off = '·'.repeat(Math.max(0, 3 - shieldsLeft));
    el.textContent = on + off;
    el.classList.toggle('low', shieldsLeft <= 1);
  }

  function loseShield(tipText = '') {
    if (shieldsLeft > 0) shieldsLeft--;
    renderShields();
    const el = byId('shieldPill');
    if (el) {
      el.classList.remove('lost-shake');
      void el.offsetWidth;
      el.classList.add('lost-shake');
    }
    LAB.mascot?.setMood('oops', 1800);
    if (tipText) toast(tipText);
  }

  function openChestReward(chestId, milestoneId) {
    const opened = Array.isArray(state.chestsOpened) ? state.chestsOpened : [];
    const key = String(chestId || milestoneId);
    if (opened.includes(key) || opened.includes(String(milestoneId))) {
      toast('Ya abriste este cofre.');
      return;
    }
    state.chestsOpened = [...opened, String(milestoneId)];
    state.xp += 75;
    save();
    sfxChest();
    renderStats();
    const modal = byId('chestModal');
    if (modal) {
      const pill = byId('chestMilestonePill');
      if (pill) pill.textContent = `Nivel ${milestoneId} · Hito`;
      const iconEl = byId('chestIcon');
      if (iconEl && LAB.art?.renderTreasureChest) {
        iconEl.innerHTML = LAB.art.renderTreasureChest('open', 148);
      }
      byId('chestTitle').textContent = `¡Cofre del Nivel ${milestoneId}!`;
      byId('chestDesc').textContent = `Completaste los 5 retos hasta el nivel ${milestoneId}. ¡Sigue acumulando poder!`;
      byId('chestXpBadge').textContent = '+75 XP';
      modal.classList.remove('hidden');
      LAB.fx?.animateChestModal(modal);
    }
    if (!byId('home').classList.contains('hidden')) renderHome();
  }

  // ---------- Toast ----------
  let toastTimer;
  function toast(msg) {
    const el = byId('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
  }

  // ---------- Racha diaria ----------
  function todayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }
  function touchStreak() {
    const today = todayKey();
    if (state.lastDay === today) return;
    if (state.lastDay) {
      const prev = new Date(state.lastDay + 'T12:00:00');
      const curr = new Date(today + 'T12:00:00');
      const diff = Math.round((curr - prev) / 86400000);
      state.streak = diff === 1 ? state.streak + 1 : 1;
    } else {
      state.streak = 1;
    }
    state.lastDay = today;
  }

  // ---------- Voz & Mentor ----------
  function updateVoiceUI(isSpeaking = false) {
    const on = Boolean(state.opts.voice);
    const btn = byId('voiceToggleBtn');
    btn.classList.toggle('on', on);
    btn.classList.toggle('speaking', on && isSpeaking);
    byId('voiceBtnIcon').textContent = on ? '🔊' : '🔇';
    byId('voiceBtnLabel').textContent = on ? 'Voz' : 'Silencio';
    byId('mentorAvatar').classList.toggle('speaking', on && isSpeaking);
    LAB.mascot?.setSpeaking(on && isSpeaking);
  }

  function mentorSay(displayHtml, spokenText, speakNow = true) {
    byId('mentorText').innerHTML = displayHtml;
    const hintEl = byId('editorBrandHint');
    if (hintEl) hintEl.innerHTML = displayHtml;
    const toSpeak = spokenText || displayHtml;
    if (speakNow) LAB.voice.speak(toSpeak);
  }

  // ---------- Render Sidebar & Home ----------
  function renderStats() {
    const stars = totalStars();
    byId('statXP').textContent = state.xp;
    byId('statStars').textContent = stars;
    byId('statStarsMax').textContent = `/${MAX_STARS} ⭐`;
    byId('statStreak').textContent = state.streak;
    byId('rankBadge').textContent = rankForStars(stars);
    byId('statDoneMini').textContent = `${state.done.length}/${TOTAL_LEVELS}`;
    byId('sideSpellCount').textContent = `${state.unlockedSpells.length}/${TOTAL_LEVELS}`;
    byId('mapTitle').textContent = `Tu mapa de ${(LAB.worlds || []).length || 5} Mundos · ${TOTAL_LEVELS} niveles`;
    byId('progressBar').style.width = `${(state.done.length / Math.max(1, TOTAL_LEVELS)) * 100}%`;
  }

  function renderSidebar() {
    renderStats();
    const list = byId('stageList');
    list.innerHTML = '';
    const worlds = (LAB.worlds && LAB.worlds.length) ? LAB.worlds : [{ id: 1, name: 'Blueprint HTML', icon: '📐', color: '#38bdf8', stages: LAB.stages.map(s => s.id) }];

    for (const w of worlds) {
      const wOpen = isWorldUnlocked(w.id);
      const div = document.createElement('div');
      div.className = 'world-divider' + (wOpen ? '' : ' locked');
      div.style.setProperty('--wc', w.color);
      div.innerHTML = `<span>${w.icon} Mundo ${w.id} · ${w.name}</span><span>${wOpen ? '✓' : '🔒'}</span>`;
      list.appendChild(div);

      const wStages = LAB.stages.filter(st => st.world === w.id || (!st.world && w.id === 1));
      for (const st of wStages) {
        const stLevels = LAB.levels.filter(l => l.stage === st.id);
        const doneCount = stLevels.filter(l => state.done.includes(l.id)).length;
        const stageUnlocked = stLevels.some(l => isUnlocked(l.id));
        const item = document.createElement('div');
        item.className = 'stage-item' + (state.openStage === st.id ? ' open' : '') + (stageUnlocked ? '' : ' locked');
        item.style.setProperty('--c', st.color);

        const head = document.createElement('button');
        head.className = 'stage-head';
        head.innerHTML = `
          <span class="stage-num">${st.id}</span>
          <span class="stage-meta"><strong>${st.name}</strong><small>${st.tag}</small></span>
          <span class="stage-count">${doneCount}/${stLevels.length}</span>
        `;
        head.addEventListener('click', () => {
          state.openStage = state.openStage === st.id ? 0 : st.id;
          save();
          renderSidebar();
        });
        item.appendChild(head);

        const dots = document.createElement('div');
        dots.className = 'level-dots';
        for (const lv of stLevels) {
          const unlocked = isUnlocked(lv.id);
          const done = state.done.includes(lv.id);
          const stCount = state.stars[lv.id] || 0;
          const isCurrent = currentLevel && currentLevel.id === lv.id && !byId('level').classList.contains('hidden');
          const b = document.createElement('button');
          b.className = 'dot' + (done ? ' done' : '') + (isCurrent ? ' current' : '') + (unlocked ? '' : ' locked') + (lv.id % 10 === 0 ? ' boss' : '');
          b.innerHTML = `<span>${lv.id}</span>${stCount ? `<small>${'★'.repeat(stCount)}</small>` : ''}`;
          b.title = `${lv.id}. ${lv.title}` + (unlocked ? '' : ' (bloqueado)');
          b.addEventListener('click', () => {
            if (!unlocked) {
              toast('Completa el nivel anterior o activa "Modo libre" en Ajustes.');
              return;
            }
            openLevel(lv.id);
          });
          dots.appendChild(b);
        }
        item.appendChild(dots);
        list.appendChild(item);
      }
    }
  }

  function syncRulesSection() {
    const sec = byId('rulesSection');
    const btn = byId('toggleRulesBtn');
    if (!sec) return;
    const shouldOpen = state.rulesOpen !== undefined && state.rulesOpen !== null
      ? Boolean(state.rulesOpen)
      : state.done.length < 3;
    sec.classList.toggle('rules-collapsed', !shouldOpen);
    if (btn) {
      btn.textContent = shouldOpen ? '✕ Ocultar reglas' : '❓ Cómo se juega (3 reglas)';
    }
    if (LAB.art) {
      for (let i = 1; i <= 3; i++) {
        const box = byId(`ruleIcon${i}`);
        if (box && !box.dataset.mounted) {
          box.innerHTML = LAB.art.renderRuleIcon(i);
          box.dataset.mounted = '1';
        }
      }
    }
  }

  function renderHome() {
    const hr = new Date().getHours();
    const greet = hr < 12 ? 'Buenos días ☀️' : hr < 19 ? 'Buenas tardes ⚡' : 'Buenas noches 🌙';
    byId('greeting').textContent = `${greet} · Tu laboratorio offline 🛡️`;
    syncRulesSection();

    const nextId = nextPendingLevel();
    const nextLv = getLevel(nextId);
    const btn = byId('continueBtn');
    btn.textContent = state.done.length ? `▶ Seguir en nivel ${nextId}` : '▶ Jugar Nivel 1';
    btn.onclick = () => openLevel(nextId);
    const tier = LAB.ghost.getDifficulty(nextId);
    byId('continueHint').textContent = nextLv ? `${nextLv.title}${state.mode === 'pro' ? ' · ' + tier.badge : ''}` : '';

    const worlds = LAB.worlds || [];
    if (!getWorld(activeHomeWorld) || (!isWorldUnlocked(activeHomeWorld) && !state.opts.unlock)) {
      activeHomeWorld = worldForLevel(nextId).id || 1;
    }
    const curWorld = getWorld(activeHomeWorld) || worlds[0];
    if (curWorld) applyWorldTheme(curWorld.id);

    const tabsEl = byId('worldTabs');
    if (tabsEl) {
      tabsEl.innerHTML = '';
      for (const w of worlds) {
        const wUnlocked = isWorldUnlocked(w.id);
        const wLevels = LAB.levels.filter(l => w.stages.includes(l.stage));
        const wDone = wLevels.filter(l => state.done.includes(l.id)).length;
        const wPct = wLevels.length ? Math.round((wDone / wLevels.length) * 100) : 0;
        const wStars = wLevels.reduce((acc, l) => acc + (state.stars[l.id] || 0), 0);
        const wStarTier = wPct >= 90 ? 3 : wPct >= 45 ? 2 : wDone > 0 ? 1 : 0;
        const tb = document.createElement('button');
        tb.className = 'world-tab' + (w.id === activeHomeWorld ? ' active' : '') + (wUnlocked ? '' : ' locked');
        tb.style.setProperty('--wc', w.color);
        const islandArt = LAB.art?.renderWorldIslandBadge
          ? LAB.art.renderWorldIslandBadge(w.id, 56)
          : `<span class="wt-icon">${w.icon}</span>`;
        tb.innerHTML = `
          <span class="world-island-wrap" style="--wthumb:url('assets/map-world-${w.id}.jpg')">${islandArt}</span>
          <span class="wt-meta">
            <strong>Mundo ${w.id}: ${w.name}</strong>
            <small>${wDone}/${wLevels.length} niveles</small>
            <span class="wt-bar"><i style="width:${wPct}%"></i></span>
          </span>
          <span class="wt-state">${wUnlocked ? `<span class="wt-stars">${'★'.repeat(wStarTier)}${'☆'.repeat(3 - wStarTier)}</span>` : `🔒`}</span>
        `;
        tb.addEventListener('click', () => {
          if (!wUnlocked) {
            toast(`Completa el JEFE nivel ${w.unlockReq} para desbloquear ${w.name} (o activa Modo Libre en Ajustes).`);
            return;
          }
          activeHomeWorld = w.id;
          applyWorldTheme(w.id);
          renderHome();
        });
        tabsEl.appendChild(tb);
      }
    }

    const bannerEl = byId('worldBanner');
    if (bannerEl && curWorld) {
      const wLevels = LAB.levels.filter(l => curWorld.stages.includes(l.stage));
      const wDone = wLevels.filter(l => state.done.includes(l.id)).length;
      bannerEl.style.setProperty('--wc', curWorld.color);
      bannerEl.innerHTML = `
        <div>
          <h3>${curWorld.icon} ${curWorld.name} · ${curWorld.subtitle}</h3>
          <p>${curWorld.desc}</p>
        </div>
        <span class="wb-stat">${wDone} / ${wLevels.length} niveles · Tema ${curWorld.themeName}</span>
      `;
    }

    const viewMode = state.homeView || 'path';
    $$('#homeViewToggle button[data-hview]').forEach(b => b.classList.toggle('active', b.dataset.hview === viewMode));

    const pathHost = byId('questPath');
    const grid = byId('stageGrid');
    const visibleStages = curWorld ? LAB.stages.filter(st => curWorld.stages.includes(st.id)) : LAB.stages;

    if (pathHost && grid) {
      pathHost.classList.toggle('hidden', viewMode !== 'path');
      grid.classList.toggle('hidden', viewMode === 'path');
    }

    if (viewMode === 'path' && pathHost && LAB.pathMap) {
      const wLevels = curWorld
        ? LAB.levels.filter(l => curWorld.stages.includes(l.stage))
        : LAB.levels;
      LAB.pathMap.render(pathHost, {
        world: curWorld,
        stages: visibleStages,
        levels: wLevels,
        state: {
          done: state.done,
          stars: state.stars,
          chestsOpened: state.chestsOpened || [],
        },
        isUnlocked,
        activeLevelId: nextId,
        onOpenLevel: id => openLevel(id),
        onLockedClick: () => toast('Completa el nodo anterior para abrir este reto (o activa Modo Libre en Ajustes).'),
        onOpenChest: (chestId, milestoneId) => openChestReward(chestId, milestoneId),
      });
    }

    grid.innerHTML = '';
    for (const st of visibleStages) {
      const stLevels = LAB.levels.filter(l => l.stage === st.id);
      const doneCount = stLevels.filter(l => state.done.includes(l.id)).length;
      const unlocked = stLevels.some(l => isUnlocked(l.id));
      const card = document.createElement('button');
      card.className = 'stage-card' + (unlocked ? '' : ' locked');
      card.style.setProperty('--c', st.color);
      const pct = stLevels.length ? Math.round((doneCount / stLevels.length) * 100) : 0;
      card.innerHTML = `
        <span class="tag">Etapa ${st.id} · ${st.tag}</span>
        <h3>${st.name}</h3>
        <p>${st.goal}</p>
        <div class="mini-bar"><i style="width:${pct}%"></i></div>
      `;
      card.addEventListener('click', () => {
        if (!unlocked) {
          toast('Desbloquea esta etapa avanzando o activa "Modo libre" en Ajustes.');
          return;
        }
        const first = stLevels.find(l => !state.done.includes(l.id)) || stLevels[0];
        if (first) openLevel(first.id);
      });
      grid.appendChild(card);
    }
  }

  function showView(name) {
    if (name !== 'level') {
      LAB.voice.stop();
      LAB.scanner.cancel();
      clearTimeout(autoScanTimer);
      hideScanErrorCard();
    }
    byId('home').classList.toggle('hidden', name !== 'home');
    byId('level').classList.toggle('hidden', name !== 'level');
    byId('arena').classList.toggle('hidden', name !== 'arena');
    if (name === 'home') {
      LAB.fx?.killMapTweens();
      renderHome();
      LAB.fx?.animateHomeEntrance();
    }
    if (name === 'arena') LAB.arena.open();
    renderSidebar();
  }

  // ---------- Estado del nivel actual & Calco Fantasma ----------
  let cm = null;
  let activeLang = 'html';
  let currentLevel = null;
  let currentPlan = null;
  let currentRound = 1;
  let r2StepIdx = 0;
  let r2UsedHint = false;
  let r3UsedHint = false;
  let r2Finished = false;
  let r3Finished = false;
  let ghostEnabled = true;
  let ghostManualOverride = null; // null = auto por dificultad
  let combo = 1;
  let workingCode = { html: '', css: '', js: '' };
  let suppressChange = false;
  let runDebounce = null;
  let evalDebounce = null;
  let autoScanTimer = null;
  let lastRuntimeErr = '';
  let lastProbe = { domCount: 0, hasVisible: false, hasMotion: false, errCount: 0 };
  let showGhostPreview = false;

  // ---------- Estado de 4 Micro-Retos v5 ----------
  let questPlan = [];
  let questIdx = 0;
  let questDone = new Set();
  let currentTargetLangs = ['html'];
  let currentEnforceClean = true;

  const CM_MODES = { html: 'htmlmixed', css: 'css', js: 'javascript' };

  function renderQuestProgress() {
    const host = byId('questProgress');
    if (!host || !questPlan.length) return;
    const icons = { tiles: '🧩', explore: '👀', fill: '🎯', bughunt: '🐛', build: '⚔️' };
    const maxUnlockedIdx = Math.min(questPlan.length - 1, questDone.size);
    host.innerHTML = questPlan.map((st, i) => {
      const done = questDone.has(i);
      const active = i === questIdx && currentRound !== 3;
      const locked = !done && i > maxUnlockedIdx;
      const cls = 'q-seg' + (done ? ' done' : '') + (active ? ' active' : '') + (locked ? ' locked' : '');
      return `<button type="button" class="${cls}" data-qstep="${i}" ${locked && state.mode === 'adventure' && !state.opts.unlock ? 'disabled' : ''} title="${escHtml(st.title)}"><span>${done ? '✓' : (icons[st.type] || (i + 1))}</span><span>${escHtml(st.shortLabel || ('Paso ' + (i + 1)))}</span></button>`;
    }).join('');
    host.querySelectorAll('.q-seg').forEach(btn => {
      btn.onclick = () => {
        const targetIdx = Number(btn.dataset.qstep);
        if (!Number.isNaN(targetIdx)) renderQuestStep(targetIdx);
      };
    });
  }

  function updateTabLocksUI() {
    const isolate = currentRound === 2 || currentRound === 3;
    const targets = new Set(currentTargetLangs);
    $$('#codeTabs button[data-code]').forEach(b => {
      const k = b.dataset.code;
      const locked = isolate && !targets.has(k);
      b.classList.toggle('tab-locked', locked);
      const baseLabel = k.toUpperCase();
      b.textContent = locked ? `🔒 ${baseLabel}` : baseLabel;
      b.title = locked ? `${baseLabel} ya viene listo de fondo en este nivel` : `Editar ${baseLabel}`;
    });
    if (cm) {
      const ro = isolate && !targets.has(activeLang);
      cm.setOption('readOnly', ro);
    }
  }

  function isPuzzleSymbolMode() {
    if (!currentLevel || state.mode === 'pro') return false;
    const sol = LAB.steps.levelSolution(currentLevel);
    const code = sol[activeLang] || '';
    return code.split('\n').length <= 12;
  }

  function setEditorSurfaceMode(mode) {
    const isInteractive = mode === 'interactive';
    const qHost = byId('questInteractiveHost');
    const codeTabs = byId('codeTabs');
    const edHost = byId('editorHost');
    const stBar = byId('editorStatusBar');
    const symBar = byId('symbolBar');
    const ctaBar = byId('editorCtaBar');

    if (qHost) qHost.classList.toggle('hidden', !isInteractive);
    if (codeTabs) codeTabs.classList.toggle('hidden', isInteractive);
    if (edHost) edHost.classList.toggle('hidden', isInteractive);
    if (symBar) symBar.classList.toggle('hidden', isInteractive);
    if (ctaBar) ctaBar.classList.toggle('hidden', isInteractive);
    if (isInteractive && stBar) stBar.classList.add('hidden');

    if (!isInteractive) {
      updateTabLocksUI();
      if (symBar && LAB.symbolBar && cm) {
        LAB.symbolBar.render(symBar, activeLang, cm, { puzzleMode: isPuzzleSymbolMode() });
      }
      setTimeout(() => { cm?.refresh(); LAB.ghost.render(); }, 15);
    }
  }

  function syncGhostOverlay() {
    const diffBadge = byId('ghostDiffBadge');
    const pctEl = byId('ghostPct');
    const toggleBtn = byId('codeGhostBtn');

    if (!currentLevel || currentRound !== 2 || !currentTargetLangs.includes(activeLang)) {
      diffBadge.classList.add('hidden');
      pctEl.classList.add('hidden');
      toggleBtn.classList.add('hidden');
      LAB.ghost.setTarget({ rawText: '', lang: activeLang, mode: 'master', enabled: false });
      return;
    }

    const tier = LAB.ghost.getDifficulty(currentLevel.id);
    const sol = LAB.steps.levelSolution(currentLevel);
    const rawText = sol[activeLang] || '';

    // En modo maestro, solo se activa si el usuario pulsa manualmente 👻 Calco (mostrando guía comentada)
    const effectiveMode = (tier.mode === 'master' && ghostManualOverride === true) ? 'comments' : tier.mode;
    const isOn = ghostManualOverride !== null
      ? ghostManualOverride
      : (state.opts.ghostAuto !== false && tier.mode !== 'master');

    ghostEnabled = isOn;

    diffBadge.className = `ghost-diff-badge ${tier.cls}`;
    diffBadge.textContent = tier.badge;
    diffBadge.classList.remove('hidden');

    toggleBtn.classList.remove('hidden');
    toggleBtn.classList.toggle('active', isOn);
    pctEl.classList.toggle('hidden', !isOn || !rawText.trim() || effectiveMode === 'comments');

    byId('calcoInfoBadge').className = `ghost-diff-badge ${tier.cls}`;
    byId('calcoInfoBadge').textContent = tier.badge;
    byId('calcoInfoDesc').textContent = tier.desc;

    LAB.ghost.setTarget({
      rawText,
      lang: activeLang,
      mode: effectiveMode,
      enabled: isOn && Boolean(rawText.trim()),
    });
  }

  function initEditor() {
    cm = CodeMirror(byId('editorHost'), {
      value: '',
      mode: 'htmlmixed',
      theme: 'material-darker',
      lineNumbers: true,
      tabSize: 2,
      indentUnit: 2,
      indentWithTabs: false,
      lineWrapping: true,
      autoCloseBrackets: true,
      autoCloseTags: true,
      matchBrackets: true,
      styleActiveLine: true,
      extraKeys: {
        'Tab': cmInst => cmInst.replaceSelection('  ', 'end'),
        'Ctrl-Enter': () => runPreview(true),
        'Cmd-Enter': () => runPreview(true),
      },
    });
    LAB.ghost.attach(cm, ({ active, pct }) => {
      const pctEl = byId('ghostPct');
      if (!pctEl) return;
      if (active) pctEl.textContent = `${pct}%`;
    });
    cm.on('change', () => {
      if (suppressChange || !currentLevel) return;
      LAB.scanner.cancel();
      clearTimeout(autoScanTimer);
      hideScanErrorCard();
      byId('scanBtn')?.classList.remove('scan-ready');
      workingCode[activeLang] = cm.getValue();
      if (currentRound === 2 || currentRound === 3) {
        const key = currentRound === 2 ? 'r2' : 'r3';
        state.roundCode[currentLevel.id] = state.roundCode[currentLevel.id] || {};
        state.roundCode[currentLevel.id][key] = { ...workingCode };
        save();
      }
      if (byId('autoRun').checked) {
        clearTimeout(runDebounce);
        runDebounce = setTimeout(() => runPreview(false), 260);
      }
      clearTimeout(evalDebounce);
      evalDebounce = setTimeout(() => {
        if (currentRound === 2) evaluateRound2();
        if (currentRound === 3) evaluateRound3();
      }, 320);
    });
  }

  function setCodeTab(lang) {
    activeLang = lang;
    $$('#codeTabs button[data-code]').forEach(b => b.classList.toggle('active', b.dataset.code === lang));
    if (!cm) return;
    suppressChange = true;
    cm.setOption('mode', CM_MODES[lang]);
    cm.setValue(workingCode[lang] || '');
    cm.clearHistory();
    suppressChange = false;
    updateTabLocksUI();
    const symBar = byId('symbolBar');
    if (symBar && !symBar.classList.contains('hidden') && LAB.symbolBar) {
      LAB.symbolBar.render(symBar, lang, cm, { puzzleMode: isPuzzleSymbolMode() });
    }
    syncGhostOverlay();
    setTimeout(() => { cm.refresh(); LAB.ghost.render(); }, 10);
  }

  function bumpCombo(up) {
    combo = up ? Math.min(10, combo + 1) : 1;
    const el = byId('comboPill');
    el.textContent = `🔥 x${combo}`;
    if (up) {
      el.classList.remove('bump');
      void el.offsetWidth;
      el.classList.add('bump');
    }
  }

  // ---------- Vista Previa Viva + Rayos-X + Sonda Real ----------
  const BASE_PREVIEW_CSS = `*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:#11131a;color:#e8e8f0;font-family:system-ui,-apple-system,sans-serif}`;
  const BASE_HREF = new URL('./', window.location.href).href;

  function buildSrcdoc(level, code, opts = {}) {
    const libs = (level.libs || []).map(k => VENDOR_PATHS[k]).filter(Boolean);
    const libTags = libs.map(p => `<script src="${BASE_HREF}${p}"></script>`).join('\n');
    const safeJs = (code.js || '').replace(/<\/script>/gi, '<\\/script>');
    const safeCss = (code.css || '').replace(/<\/style>/gi, '<\\/style>');

    const xrayBlock = opts.xray ? `
      :where(div,section,article,header,footer,main,nav,ul,li,button,a,span,p,h1,h2,h3,svg,canvas):not([data-lab-styled]){
        outline: 1.5px dashed rgba(34,211,238,.55);
        outline-offset: 2px;
      }
      :where(div,section,article,button,svg,canvas):empty:not([data-lab-styled]){
        min-width: 76px;
        min-height: 76px;
        border-radius: 10px;
        background: rgba(34,211,238,.08);
      }
    ` : '';

    return `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<base href="${BASE_HREF}">
<style>${BASE_PREVIEW_CSS}</style>
<style id="lab-xray">${xrayBlock}</style>
<style id="lab-user">${safeCss}</style>
<style id="lab-r1-override"></style>
</head>
<body>
${code.html || ''}
<script>
(function(){
  const isGhost = ${opts.ghost ? 'true' : 'false'};
  if (isGhost) return;
  let errCount = 0;
  const send = (kind, msg) => parent.postMessage({ type: 'lab-console', kind, msg: String(msg) }, '*');
  window.__labReportErr = msg => { errCount++; send('err', msg); };
  window.addEventListener('error', e => { errCount++; send('err', e.message + (e.lineno ? ' (línea ' + e.lineno + ')' : '')); });
  window.addEventListener('unhandledrejection', e => { errCount++; send('err', e.reason); });
  const origLog = console.log;
  console.log = function(...args){
    send('log', args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' '));
    origLog.apply(console, args);
  };

  function probe() {
    const els = [...document.body.querySelectorAll('*')].filter(el => el.tagName !== 'SCRIPT' && el.tagName !== 'STYLE');
    let hasVisible = false, hasMotion = false;
    for (const el of els) {
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      if (r.width >= 10 && r.height >= 10) hasVisible = true;
      if (cs.backgroundColor !== 'rgba(0, 0, 0, 0)' && cs.backgroundColor !== 'transparent' && !el.hasAttribute('data-lab-styled')) {
        el.setAttribute('data-lab-styled', '1');
      }
      if ((parseFloat(cs.transitionDuration) || 0) > 0 || (cs.animationName && cs.animationName !== 'none') || (cs.transform && cs.transform !== 'none')) {
        hasMotion = true;
      }
    }
    parent.postMessage({ type: 'lab-probe', domCount: els.length, hasVisible, hasMotion, errCount }, '*');
  }
  setInterval(probe, 420);
  window.addEventListener('load', () => setTimeout(probe, 60));
  ['mouseover','click','keydown'].forEach(ev => window.addEventListener(ev, () => setTimeout(probe, 120), true));

  let paused = false;
  let simHover = false;
  let hoverRulesInjected = false;
  function ensureHoverClone() {
    if (hoverRulesInjected) return;
    hoverRulesInjected = true;
    const styleText = document.getElementById('lab-user')?.textContent || '';
    const replaced = styleText.replace(/:hover/g, '.lab-sim-hover');
    const st = document.createElement('style');
    st.textContent = replaced;
    document.head.appendChild(st);
  }
  window.addEventListener('message', e => {
    const d = e.data;
    if (!d || d.type !== 'lab-r1-ctrl') return;
    const ov = document.getElementById('lab-r1-override');
    if (d.id === 'zoom') {
      ov.textContent = 'body { zoom: ' + (Number(d.value) || 1) + '; }';
    } else if (d.id === 'dur') {
      ov.textContent = '* { transition-duration: ' + d.value + 's !important; }';
    } else if (d.id === 'ease') {
      ov.textContent = '* { transition-timing-function: ' + d.value + ' !important; }';
    } else if (d.id === 'speed') {
      const spd = Number(d.value) || 1;
      if (window.gsap?.globalTimeline) window.gsap.globalTimeline.timeScale(spd);
      if (window.anime?.engine) window.anime.engine.speed = spd;
      document.getAnimations().forEach(a => { try { a.playbackRate = spd; } catch {} });
    } else if (d.id === 'pauseToggle') {
      paused = !paused;
      ov.textContent = paused ? '* { animation-play-state: paused !important; }' : '';
      if (window.gsap?.globalTimeline) window.gsap.globalTimeline.paused(paused);
      if (window.anime?.engine) paused ? window.anime.engine.pause() : window.anime.engine.resume();
    } else if (d.id === 'hoverToggle') {
      ensureHoverClone();
      simHover = !simHover;
      document.body.querySelectorAll('*').forEach(el => el.classList.toggle('lab-sim-hover', simHover));
    } else if (d.id === 'triggerClick') {
      const target = document.querySelector('button, .btn, .pro-btn, .tarjeta, .card, .caja, [class]') || document.body.firstElementChild;
      if (target) target.click();
    }
  });
})();
</script>
${libTags}
<script>
try {
${safeJs}
} catch (err) {
  if (window.__labReportErr) window.__labReportErr(err && err.message ? err.message : String(err));
}
</script>
</body>
</html>`;
  }

  function runPreview(clearConsole = true) {
    if (!currentLevel) return;
    if (clearConsole) {
      byId('console').innerHTML = '';
      lastRuntimeErr = '';
      lastProbe = { domCount: 0, hasVisible: false, hasMotion: false, errCount: 0 };
    }
    const xray = currentRound !== 1 && byId('xrayToggle').checked;
    byId('frame').srcdoc = buildSrcdoc(currentLevel, workingCode, { xray });
    if (showGhostPreview && currentRound !== 1) {
      const sol = LAB.steps.levelSolution(currentLevel);
      byId('ghostFrame').srcdoc = buildSrcdoc(currentLevel, sol, { ghost: true });
    }
  }

  window.addEventListener('message', e => {
    if (!e.data) return;
    if (e.data.type === 'lab-console') {
      const con = byId('console');
      const line = document.createElement('div');
      line.className = e.data.kind === 'err' ? 'err' : 'log';
      line.textContent = (e.data.kind === 'err' ? '⚠ ' : '› ') + e.data.msg;
      if (e.data.kind === 'err' && !lastRuntimeErr) lastRuntimeErr = e.data.msg;
      con.appendChild(line);
      con.scrollTop = con.scrollHeight;
    } else if (e.data.type === 'lab-probe') {
      lastProbe = e.data;
      if (currentRound === 2) evaluateRound2();
      if (currentRound === 3) evaluateRound3();
    }
  });

  // ---------- Jefe HP Bar ----------
  function updateBossBar(hp, hit = false) {
    const bar = byId('bossBar');
    if (!currentPlan?.isBoss || currentRound === 1) {
      bar.classList.add('hidden');
      return;
    }
    bar.classList.remove('hidden');
    const clamped = Math.max(0, Math.round(hp));
    byId('bossName').textContent = `👑 JEFE: ${currentPlan.bossName}`;
    byId('bossHpText').textContent = `HP ${clamped} / 100`;
    byId('bossHpFill').style.width = `${clamped}%`;
    if (hit) {
      bar.classList.remove('hit');
      void bar.offsetWidth;
      bar.classList.add('hit');
    }
  }

  // ---------- Flujo 4 Micro-Retos v5 ----------
  function showInteractiveControls(ctrlList) {
    const host = byId('r1Controls');
    if (!host) return;
    host.innerHTML = '';
    (ctrlList || []).forEach(ctrl => {
      if (ctrl.type === 'range') {
        const row = document.createElement('div');
        row.className = 'r1-row';
        row.innerHTML = `<span>${ctrl.label}</span><input type="range" min="${ctrl.min}" max="${ctrl.max}" step="${ctrl.step}" value="${ctrl.value}"><span class="r1-val">${ctrl.value}${ctrl.unit || ''}</span>`;
        const inp = row.querySelector('input');
        const valEl = row.querySelector('.r1-val');
        inp.addEventListener('input', () => {
          valEl.textContent = inp.value + (ctrl.unit || '');
          byId('frame').contentWindow?.postMessage({ type: 'lab-r1-ctrl', id: ctrl.id, value: inp.value }, '*');
        });
        host.appendChild(row);
      } else if (ctrl.type === 'choice') {
        const row = document.createElement('div');
        row.className = 'r1-row';
        row.innerHTML = `<span>${ctrl.label}</span><div class="r1-choices"></div>`;
        const box = row.querySelector('.r1-choices');
        ctrl.options.forEach((opt, i) => {
          const b = document.createElement('button');
          b.className = 'r1-choice' + (i === 0 ? ' active' : '');
          b.textContent = opt.label;
          b.addEventListener('click', () => {
            $$('button', box).forEach(x => x.classList.remove('active'));
            b.classList.add('active');
            byId('frame').contentWindow?.postMessage({ type: 'lab-r1-ctrl', id: ctrl.id, value: opt.value }, '*');
          });
          box.appendChild(b);
        });
        host.appendChild(row);
      } else if (ctrl.type === 'button') {
        const b = document.createElement('button');
        b.className = 'ghost small';
        b.textContent = ctrl.label;
        b.addEventListener('click', () => {
          if (ctrl.id === 'replay') runPreview(true);
          else byId('frame').contentWindow?.postMessage({ type: 'lab-r1-ctrl', id: ctrl.id }, '*');
        });
        host.appendChild(b);
      }
    });
  }

  let levelPhase = 'practice';

  function setLevelPhase(phase) {
    levelPhase = phase === 'theory' ? 'theory' : 'practice';
    const isTheory = levelPhase === 'theory';
    document.body.classList.toggle('phase-theory', isTheory);
    document.body.classList.toggle('phase-practice', !isTheory);
    const theoryLeft = byId('theoryLeftPanel');
    const previewPanel = document.querySelector('#level .workspace > .preview');
    const backMapBtn = byId('theoryBackToMapBtn');
    const openTheoryBtn = byId('openTheoryBtn');
    if (isTheory) {
      theoryLeft?.classList.remove('hidden');
      previewPanel?.classList.add('hidden');
      backMapBtn?.classList.add('hidden');
      byId('theoryBeforeBtn')?.classList.remove('active');
      byId('theoryMetaBtn')?.classList.remove('active');
    } else {
      theoryLeft?.classList.add('hidden');
      previewPanel?.classList.remove('hidden');
      backMapBtn?.classList.add('hidden');
      LAB.fx?.killMapTweens();
      LAB.fx?.animatePracticeEntrance();
    }
    openTheoryBtn?.classList.toggle('active', isTheory);
  }

  function extractConceptCards(lv) {
    const sol = LAB.steps.levelSolution(lv);
    const badges = [];
    const primary = LAB.quest ? LAB.quest.getPrimaryLang(lv) : 'html';
    const src = sol[primary] || sol.html || sol.css || sol.js || '';

    if (primary === 'html') {
      const seen = new Set();
      for (const m of src.matchAll(/<([a-z][a-z0-9-]*)\b/gi)) {
        const tag = `<${m[1].toLowerCase()}>`;
        if (!seen.has(tag)) { seen.add(tag); badges.push(tag); }
        if (badges.length >= 2) break;
      }
    } else if (primary === 'css') {
      const seen = new Set();
      if (/@keyframes\b/i.test(src)) { seen.add('@keyframes'); badges.push('@keyframes'); }
      for (const m of src.matchAll(/([a-z-]+)\s*:/gi)) {
        const prop = m[1].toLowerCase();
        if (!seen.has(prop)) { seen.add(prop); badges.push(prop); }
        if (badges.length >= 2) break;
      }
    } else {
      const seen = new Set();
      for (const m of src.matchAll(/\b(querySelector|addEventListener|classList\.\w+|requestAnimationFrame|gsap\.\w+|anime|getContext|setInterval|Math\.\w+)\b/g)) {
        const tok = m[1];
        if (!seen.has(tok)) { seen.add(tok); badges.push(tok); }
        if (badges.length >= 2) break;
      }
    }

    const vocab = LAB.vocab ? LAB.vocab.getForLevel(lv) : null;
    if (badges.length === 0) badges.push(vocab?.term || primary.toUpperCase());
    if (badges.length === 1) badges.push(vocab?.category || `Nivel ${lv.id}`);

    const concepts = Array.isArray(lv.concept) ? lv.concept : [];
    const cleanTxt = s => String(s || '').replace(/<[^>]+>/g, '').trim();
    const c1 = cleanTxt(concepts[0]) || lv.hook || 'Pieza clave de esta misión.';
    const c2 = cleanTxt(concepts[1]) || lv.mission || 'Aplica esta regla para ver el resultado en vivo.';
    return [
      { badge: badges[0], desc: c1.length > 96 ? `${c1.slice(0, 93)}...` : c1 },
      { badge: badges[1], desc: c2.length > 96 ? `${c2.slice(0, 93)}...` : c2 },
    ];
  }

  function renderTheoryStage(lv, speak = true) {
    if (!lv) return;
    currentRound = 1;
    setLevelPhase('theory');
    byId('paneR1').classList.add('active');
    byId('paneR2').classList.remove('active');
    byId('paneR3').classList.remove('active');
    $$('#roundStepper button').forEach(b => b.classList.toggle('active', Number(b.dataset.round) === 1));

    byId('lvHook').textContent = lv.hook || '';
    byId('lvConcept').innerHTML = (lv.concept || []).map(p => `<p>${p}</p>`).join('');
    byId('lvAnalogy').innerHTML = lv.analogy || '';
    byId('r1Prompt').textContent = currentPlan?.round1?.prompt || '';

    const cardsHost = byId('conceptCardsHost');
    if (cardsHost) {
      const cards = extractConceptCards(lv);
      cardsHost.innerHTML = cards.map(c => `
        <article class="concept-card">
          <code class="concept-badge">${escHtml(c.badge)}</code>
          <p>${escHtml(c.desc)}</p>
        </article>
      `).join('');
    }

    const anaHost = byId('analogyIconHost');
    if (anaHost && LAB.art?.renderAnalogyNotebook) {
      anaHost.innerHTML = LAB.art.renderAnalogyNotebook(54);
    }

    const mapHost = byId('stageIslandMapHost');
    if (mapHost && LAB.art?.renderStageIslandMap) {
      const st = getStage(lv.stage);
      const stLevels = LAB.levels.filter(l => l.stage === lv.stage).sort((a, b) => a.id - b.id);
      const lvWorld = worldForStage(lv.stage);
      mapHost.innerHTML = LAB.art.renderStageIslandMap(st, stLevels, {
        doneIds: state.done,
        starsMap: state.stars,
        currentLevelId: lv.id,
        isUnlockedFn: isUnlocked,
        chestsOpened: state.chestsOpened || [],
        worldId: lvWorld?.id || 1,
      });
      mapHost.querySelectorAll('.island-node[data-level-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          const targetId = Number(btn.dataset.levelId);
          if (!isUnlocked(targetId)) {
            toast('Completa el nivel anterior para desbloquear esta parada.');
            return;
          }
          if (targetId !== currentLevel?.id) openLevel(targetId);
        });
      });
      mapHost.querySelectorAll('.island-chest[data-milestone]').forEach(btn => {
        btn.addEventListener('click', () => {
          const cid = btn.dataset.chestId;
          const mid = Number(btn.dataset.milestone);
          if (btn.classList.contains('ready')) openChestReward(cid, mid);
          else toast('Completa los 5 niveles previos para abrir este cofre.');
        });
      });
      LAB.fx?.animateIslandMap(mapHost, lvWorld?.id || 1);
    }
    LAB.fx?.animateTheoryEntrance();

    const goBtn = byId('goR2Btn');
    if (goBtn) {
      goBtn.textContent = '¡Listo! Vamos a la Práctica →';
      goBtn.onclick = () => {
        setLevelPhase('practice');
        if (questPlan.length) {
          if (questPlan[0]?.type === 'explore') {
            questDone.add(0);
            renderQuestStep(1, true);
          } else {
            renderQuestStep(0, true);
          }
        } else {
          setRound(2, true);
        }
      };
    }

    mentorSay(
      `<b>¡Hola Aventurero!</b> ${lv.hook || lv.title}`,
      `${lv.title}. ${lv.hook || ''}`,
      speak
    );
  }

  function showTheoryPreview(kind) {
    if (!currentLevel) return;
    const theoryLeft = byId('theoryLeftPanel');
    const previewPanel = document.querySelector('#level .workspace > .preview');
    const backBtn = byId('theoryBackToMapBtn');
    theoryLeft?.classList.add('hidden');
    previewPanel?.classList.remove('hidden');
    backBtn?.classList.remove('hidden');
    byId('theoryBeforeBtn')?.classList.toggle('active', kind === 'before');
    byId('theoryMetaBtn')?.classList.toggle('active', kind === 'meta');
    const shown = kind === 'meta'
      ? LAB.steps.levelSolution(currentLevel)
      : { html: currentLevel.html || '', css: currentLevel.css || '', js: currentLevel.js || '' };
    workingCode = { html: shown.html || '', css: shown.css || '', js: shown.js || '' };
    runPreview(true);
    LAB.fx?.popElement(byId('liveMonitor'));
  }

  function renderQuestStep(idx, speak = true) {
    if (!currentLevel || !questPlan.length) return;
    setLevelPhase('practice');
    const clampedIdx = Math.max(0, Math.min(idx, questPlan.length - 1));
    const step = questPlan[clampedIdx];
    questIdx = clampedIdx;
    LAB.scanner.cancel();
    clearTimeout(autoScanTimer);
    hideScanErrorCard();
    byId('scanBtn')?.classList.remove('scan-ready');
    renderQuestProgress();

    if (step.type === 'build') {
      setRound(2, speak);
      return;
    }

    currentRound = 1;
    $$('#roundStepper button').forEach(b => b.classList.toggle('active', Number(b.dataset.round) === 1));
    byId('paneR1').classList.add('active');
    byId('paneR2').classList.remove('active');
    byId('paneR3').classList.remove('active');
    setEditorSurfaceMode('interactive');
    updateBossBar(currentPlan?.isBoss ? 100 : 0, false);

    byId('lvHook').textContent = currentLevel.hook || '';
    byId('lvConcept').innerHTML = (currentLevel.concept || []).map(p => `<p>${p}</p>`).join('');
    byId('lvAnalogy').innerHTML = currentLevel.analogy || '';
    byId('r1Prompt').textContent = step.description || '';

    const nextStepIdx = Math.min(questPlan.length - 1, clampedIdx + 1);
    const goBtn = byId('goR2Btn');
    const nextStep = questPlan[nextStepIdx];
    goBtn.textContent = `Siguiente: ${nextStep?.shortLabel || 'Construir'} →`;
    goBtn.onclick = () => {
      questDone.add(clampedIdx);
      renderQuestStep(nextStepIdx, true);
    };

    const qHost = byId('questInteractiveHost');
    const r1CtrlWrap = byId('r1Controls');
    const previewMerged = merged => {
      workingCode = { html: merged.html || '', css: merged.css || '', js: merged.js || '' };
      runPreview(false);
    };

    if (step.type === 'tiles' && LAB.tiles && step.challenge) {
      if (r1CtrlWrap) r1CtrlWrap.innerHTML = '';
      previewMerged(step.backgroundCode || { html: '', css: '', js: '' });
      LAB.tiles.mountTiles(qHost, step.challenge, {
        backgroundCode: step.backgroundCode,
        onPreview: w => { sfxSnap(); previewMerged(w); },
        onWrong: () => loseShield('Orden distinto. Toca las ranuras para reacomodar sin perder tu avance.'),
        onSolved: () => {
          sfxCheck();
          questDone.add(0);
          state.xp += 15;
          save();
          renderStats();
          renderQuestProgress();
          LAB.mascot?.setMood('happy', 1500);
          flashLiveCelebration('+15 XP 🏆');
          mentorSay('¡Bien armado! Así se ve tu código cobrando vida. Vamos a completar huecos.', '¡Bien armado! Vamos al paso dos.', speak);
          setTimeout(() => renderQuestStep(1, false), 850);
        },
      });
      mentorSay(`<b>Paso 1 · Fichas:</b> ${step.description}`, step.title, speak);
    } else if (step.type === 'explore') {
      showInteractiveControls((step.controls || []).filter(c => c.type !== 'toggle'));
      let viewKind = 'before';
      const renderExploreCard = () => {
        const shown = viewKind === 'meta' ? step.metaCode : step.beforeCode;
        workingCode = { html: shown.html || '', css: shown.css || '', js: shown.js || '' };
        runPreview(true);
        qHost.innerHTML = `
          <div class="quest-guide-card">
            <h3>👀 Compara el Antes y la Meta</h3>
            <p>${escHtml(step.description)}</p>
            <div class="before-meta-bar">
              <button type="button" data-ev="before" class="${viewKind === 'before' ? 'active' : ''}">🧱 Ver Antes (inicio)</button>
              <button type="button" data-ev="meta" class="${viewKind === 'meta' ? 'active' : ''}">✨ Ver Meta (terminado)</button>
            </div>
          </div>
          <pre class="tiles-context">${escHtml(shown[step.lang] || shown.css || shown.html || shown.js || '// Sin código aún')}</pre>
          <div class="tile-actions">
            <button type="button" class="btn-fill-check" id="exploreNextBtn">🎯 Listo, ir a Huecos →</button>
          </div>
        `;
        qHost.querySelectorAll('[data-ev]').forEach(b => {
          b.onclick = () => { viewKind = b.dataset.ev; renderExploreCard(); };
        });
        qHost.querySelector('#exploreNextBtn').onclick = () => {
          questDone.add(0);
          renderQuestStep(1, true);
        };
      };
      renderExploreCard();
      mentorSay(`<b>Paso 1 · Descubrir:</b> Mira la diferencia entre Antes y Meta antes de programar.`, step.title, speak);
    } else if (step.type === 'fill' && LAB.tiles && step.challenge) {
      if (r1CtrlWrap) r1CtrlWrap.innerHTML = '';
      LAB.tiles.mountFill(qHost, step.challenge, {
        backgroundCode: step.backgroundCode,
        onPreview: w => previewMerged(w),
        onWrong: d => loseShield(`Revisa el hueco ${d.index + 1}: usa las sugerencias debajo del código.`),
        onSolved: () => {
          sfxCheck();
          questDone.add(1);
          state.xp += 20;
          save();
          renderStats();
          renderQuestProgress();
          LAB.mascot?.setMood('happy', 1500);
          flashLiveCelebration('+20 XP 🏆');
          mentorSay('¡Exacto! Ya dominas las piezas clave. Ahora busca el bug escondido.', '¡Exacto! Ahora caza el bug.', speak);
          setTimeout(() => renderQuestStep(2, false), 850);
        },
      });
      previewMerged({
        ...step.backgroundCode,
        [step.challenge.lang]: step.challenge.template || step.backgroundCode?.[step.challenge.lang] || '',
      });
      mentorSay(`<b>Paso 2 · Completa el Hueco:</b> ${step.description}`, step.title, speak);
    } else if (step.type === 'bughunt' && LAB.bugHunter && step.challenge) {
      if (r1CtrlWrap) r1CtrlWrap.innerHTML = '';
      previewMerged({
        ...step.backgroundCode,
        [step.challenge.lang]: step.challenge.buggyCode,
      });
      LAB.bugHunter.mountBugHunter(qHost, step.challenge, {
        backgroundCode: step.backgroundCode,
        onPreview: w => previewMerged(w),
        onWrongPick: () => loseShield('Esa línea no tiene error. Revisa etiquetas abiertas, ";" o sangría.'),
        onSolved: () => {
          sfxCheck();
          questDone.add(2);
          state.xp += 25;
          save();
          renderStats();
          renderQuestProgress();
          LAB.mascot?.setMood('celebrate', 1600);
          flashLiveCelebration('+25 XP 🏆');
          mentorSay('¡Bug cazado y reparado! Ya estás listo para construirlo tú solo en el editor.', '¡Bug reparado! Último paso: escríbelo en el editor.', speak);
          setTimeout(() => renderQuestStep(3, true), 950);
        },
      });
      mentorSay(`<b>Paso 3 · Caza el Bug:</b> Toca la línea rota para detectar y curar el fallo.`, step.title, speak);
    }
  }

  // ---------- Ronda 1 ----------
  function renderRound1() {
    const r1 = currentPlan.round1;
    byId('lvHook').textContent = currentLevel.hook;
    byId('lvConcept').innerHTML = (currentLevel.concept || []).map(p => `<p>${p}</p>`).join('');
    byId('lvAnalogy').innerHTML = currentLevel.analogy || '';
    byId('r1Prompt').textContent = r1.prompt;
    showInteractiveControls(r1.controls);
  }

  // ---------- Ronda 2 ----------
  function renderRound2Step() {
    const steps = currentPlan.round2;
    const total = steps.length;
    const idx = Math.min(r2StepIdx, total - 1);
    const st = steps[idx];

    byId('r2StepBadge').textContent = `Paso ${Math.min(r2StepIdx + 1, total)} de ${total}`;
    byId('r2TabHint').textContent = `Pestaña: ${st.tab.toUpperCase()}`;
    byId('r2BarFill').style.width = `${(r2StepIdx / total) * 100}%`;
    byId('r2StepTitle').textContent = st.title;
    byId('r2StepInstr').innerHTML = st.instruction;
    byId('r2Snippet').classList.add('hidden');
    byId('r2Snippet').querySelector('code').textContent = st.snippet || '';
    byId('r2ScaffoldBtn').classList.toggle('hidden', !st.canInsertScaffold);

    const list = byId('r2StepList');
    list.innerHTML = steps.map((s, i) => {
      const ok = i < r2StepIdx || r2Finished;
      const cur = i === r2StepIdx && !r2Finished;
      return `<li class="${ok ? 'ok' : ''} ${cur ? 'current-step' : ''}"><span class="ic">${ok ? '✓' : i + 1}</span><span><b>[${s.tab.toUpperCase()}]</b> ${s.title}</span></li>`;
    }).join('');

    if (currentPlan.isBoss) {
      const hp = r2Finished ? 15 : 100 - (r2StepIdx / total) * 85;
      updateBossBar(hp, false);
    }
  }

  function updateEditorStatusBar(evalRes) {
    const bar = byId('editorStatusBar');
    const msg = byId('edStatusMsg');
    const nextBtn = byId('edNextTabBtn');
    if (!bar || !currentLevel || currentRound !== 2) {
      if (bar) bar.classList.add('hidden');
      $$('#codeTabs button[data-code]').forEach(b => b.classList.remove('tab-done', 'tab-next'));
      return;
    }

    bar.classList.remove('hidden', 'err', 'ok');
    if (evalRes.statusType === 'err') bar.classList.add('err');
    else if (evalRes.statusType === 'ok') bar.classList.add('ok');
    msg.textContent = evalRes.statusBanner;

    // Resaltar pestañas listas o pendientes sin mover el cursor del usuario
    const nextPendingTab = ['html', 'css', 'js'].find(k => evalRes.tabs[k].required && !evalRes.tabs[k].complete);
    $$('#codeTabs button[data-code]').forEach(b => {
      const k = b.dataset.code;
      const t = evalRes.tabs[k];
      b.classList.toggle('tab-done', t.required && t.complete);
      b.classList.toggle('tab-next', k === nextPendingTab && k !== activeLang && evalRes.tabs[activeLang].complete);
    });

    if (evalRes.tabs[activeLang]?.complete && nextPendingTab && nextPendingTab !== activeLang) {
      nextBtn.textContent = `➡ Ir a ${nextPendingTab.toUpperCase()}`;
      nextBtn.classList.remove('hidden');
      nextBtn.onclick = () => setCodeTab(nextPendingTab);
    } else {
      nextBtn.classList.add('hidden');
    }
  }

  // ---------- Escaner visual linea por linea ----------
  function hideScanErrorCard() {
    byId('scanErrorCard')?.classList.add('hidden');
  }

  function showScanErrorCard(err) {
    const card = byId('scanErrorCard');
    if (!card || !err) return;
    LAB.mascot?.setMood('oops', 2600);
    const isClean = err.category === 'clean';
    card.classList.toggle('clean-err', isClean);
    byId('scanErrTitle').textContent = isClean ? `✨ ${err.title}` : `❌ ${err.title}`;
    byId('scanErrLoc').textContent = `${err.lang.toUpperCase()} · Línea ${err.line + 1}${isClean ? ' · Regla de Industria' : ''}`;
    byId('scanErrCode').textContent = err.codeLine || '';
    byId('scanErrWhat').textContent = err.what || '';
    byId('scanErrFix').textContent = `👉 Cómo corregirlo: ${err.fix || ''}`;
    byId('scanErrSpeakBtn').onclick = () => {
      LAB.voice.speak(`Error en ${err.lang}, línea ${err.line + 1}. ${err.what} ${err.fix}`, { force: true });
    };
    byId('scanErrGotoBtn').onclick = () => {
      hideScanErrorCard();
      setCodeTab(err.lang);
      if (cm) {
        cm.focus();
        cm.setCursor({ line: err.line, ch: (cm.getLine(err.line) || '').length });
      }
    };
    card.classList.remove('hidden');
  }

  function triggerCodeScan(autoFinish = false) {
    if (!currentLevel || !cm) return;
    if (currentRound === 1) {
      toast('Pasa a Ronda 2 o 3 para revisar tu código línea por línea.');
      return;
    }
    clearTimeout(autoScanTimer);
    hideScanErrorCard();
    byId('scanBtn')?.classList.remove('scan-ready');

    const bar = byId('editorStatusBar');
    const msg = byId('edStatusMsg');
    bar?.classList.remove('hidden', 'err', 'ok');

    const isIsolatedRound = currentRound === 2 || currentRound === 3;
    LAB.scanner.runScan({
      cm,
      level: currentLevel,
      workingCode,
      setCodeTab,
      runtimeErr: lastRuntimeErr,
      targetLangs: isIsolatedRound ? currentTargetLangs : null,
      enforceCleanCode: isIsolatedRound ? currentEnforceClean : true,
      skipCalcoMatch: currentRound === 3,
      onStatus(text, kind) {
        if (!bar || !msg) return;
        bar.classList.remove('hidden', 'err', 'ok');
        if (kind === 'err') bar.classList.add('err');
        else if (kind === 'ok') bar.classList.add('ok');
        msg.textContent = text;
      },
      onTickSound: sfxScanTick,
      onErrorSound: sfxScanError,
      onError(err) {
        loseShield();
        showScanErrorCard(err);
      },
      onSuccess() {
        if (currentRound === 2 && !r2Finished) {
          const tier = LAB.ghost.getDifficulty(currentLevel.id);
          const fullEval = LAB.validator.evaluateRound2Complete(
            currentLevel,
            workingCode,
            tier.mode,
            lastProbe.errCount,
            { targetLangs: currentTargetLangs, enforceCleanCode: currentEnforceClean }
          );
          if (fullEval.allDone) {
            r2Finished = true;
            questDone.add(3);
            renderQuestProgress();
            byId('r2BarFill').style.width = '100%';
            renderRound2Step();
            runPreview(false);
            completeRound2();
            return;
          }
        }
        if (currentRound === 3 && !r3Finished) {
          const allTargetsFilled = currentTargetLangs.every(k => Boolean((workingCode[k] || '').trim()));
          if (lastProbe.errCount !== 0 || !allTargetsFilled) {
            toast('Revisa que tu código objetivo no esté vacío ni tenga errores.');
            return;
          }
          r3Finished = true;
          if (currentPlan.isBoss) updateBossBar(0, true);
          const earnedStars = r3UsedHint ? 2 : 3;
          const prevStars = state.stars[currentLevel.id] || 0;
          state.stars[currentLevel.id] = Math.max(prevStars, earnedStars);
          const isFirstWin = !state.done.includes(currentLevel.id);
          if (isFirstWin) state.done.push(currentLevel.id);
          if (!state.unlockedSpells.includes(currentLevel.id)) state.unlockedSpells.push(currentLevel.id);
          const xpGain = (currentLevel.id % 10 === 0 ? 250 : 150) + combo * 15;
          state.xp += xpGain;
          touchStreak();
          save();
          renderSidebar();
          runPreview(false);
          const unlockedWorld = isFirstWin ? checkWorldUnlock(currentLevel.id) : null;
          flashLiveCelebration(`+${xpGain} XP 🏆`);
          showWinModal({ stars: earnedStars, xpGain, spell: null, fromRound: 3, unlockedWorld });
          return;
        }
        if (!autoFinish) toast('✅ Revisión limpia: sin errores.');
      },
    });
  }

  function evaluateRound2() {
    if (!currentPlan || r2Finished) return;
    const steps = currentPlan.round2;
    const tier = LAB.ghost.getDifficulty(currentLevel.id);
    const fullEval = LAB.validator.evaluateRound2Complete(
      currentLevel,
      workingCode,
      tier.mode,
      lastProbe.errCount,
      { targetLangs: currentTargetLangs, enforceCleanCode: currentEnforceClean }
    );
    updateEditorStatusBar(fullEval);

    if (r2StepIdx < steps.length) {
      let advanced = false;
      while (r2StepIdx < steps.length) {
        const isLastStep = r2StepIdx === steps.length - 1;
        const stepOk = isLastStep ? fullEval.allDone : steps[r2StepIdx].test(workingCode);
        if (!stepOk) break;
        r2StepIdx++;
        advanced = true;
        if (!r2UsedHint) {
          bumpCombo(true);
          state.xp += 15 * combo;
        } else {
          state.xp += 10;
        }
      }
      if (advanced) {
        sfxCheck();
        if (currentPlan.isBoss) {
          const hp = r2StepIdx >= steps.length ? 15 : 100 - (r2StepIdx / steps.length) * 85;
          updateBossBar(hp, true);
          sfxHit();
        }
        renderRound2Step();
        renderStats();
        save();
        if (r2StepIdx < steps.length) {
          const nextStep = steps[r2StepIdx];
          mentorSay(`¡Bien! ${nextStep.instruction}`, nextStep.voiceLine);
        }
      }
    }

    if (r2StepIdx >= steps.length && fullEval.allDone) {
      byId('scanBtn')?.classList.add('scan-ready');
      byId('edStatusMsg').textContent = '🔍 Código completo. Revisando línea por línea...';
      clearTimeout(autoScanTimer);
      autoScanTimer = setTimeout(() => triggerCodeScan(true), 950);
    }
  }

  function completeRound2() {
    const earnedStars = r2UsedHint ? 1 : 2;
    const prevStars = state.stars[currentLevel.id] || 0;
    state.stars[currentLevel.id] = Math.max(prevStars, earnedStars);

    const isFirstWin = !state.done.includes(currentLevel.id);
    if (isFirstWin) state.done.push(currentLevel.id);

    const spellUnlocked = !state.unlockedSpells.includes(currentLevel.id);
    if (spellUnlocked) state.unlockedSpells.push(currentLevel.id);

    const goldenBonus = shieldsLeft === 3 ? 50 : 0;
    const xpGain = (currentLevel.id % 10 === 0 ? 150 : 80) + combo * 10 + goldenBonus;
    state.xp += xpGain;
    state.shieldsBest = state.shieldsBest || {};
    state.shieldsBest[currentLevel.id] = Math.max(state.shieldsBest[currentLevel.id] || 0, shieldsLeft);
    questDone.add(3);
    renderQuestProgress();
    touchStreak();
    save();
    renderSidebar();

    if (goldenBonus > 0) toast('🛡️ ¡Escudo Dorado! +50 XP extra');
    flashLiveCelebration(`+${xpGain} XP 🏆`);
    if (isFirstWin && currentLevel.id % 5 === 0) {
      toast(`🎁 ¡Cofre del Nivel ${currentLevel.id} listo en el Camino!`);
    }

    const spell = LAB.grimorio.getSpell(currentLevel.id);
    if (spellUnlocked && spell) LAB.grimorio.showUnlockBanner(spell);

    const unlockedWorld = isFirstWin ? checkWorldUnlock(currentLevel.id) : null;
    showWinModal({
      stars: earnedStars,
      xpGain,
      spell: spellUnlocked ? spell : null,
      fromRound: 2,
      unlockedWorld,
    });
  }

  // ---------- Ronda 3 ----------
  function renderRound3() {
    byId('r3Goal').innerHTML = currentPlan.round3.goal;
    byId('r3HintText').innerHTML = currentPlan.round3.hint || '';
    byId('r3HintBox').classList.toggle('hidden', !r3UsedHint);
    renderChallenges();
    evaluateRound3();
  }

  function renderChallenges() {
    const doneCh = new Set(state.challenges[currentLevel.id] || []);
    const chList = byId('lvChallenges');
    chList.innerHTML = '';
    (currentLevel.challenges || []).forEach((text, idx) => {
      const li = document.createElement('li');
      const lab = document.createElement('label');
      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.checked = doneCh.has(idx);
      cb.addEventListener('change', () => {
        const arr = new Set(state.challenges[currentLevel.id] || []);
        if (cb.checked) {
          if (!arr.has(idx)) {
            arr.add(idx);
            state.xp += 25;
            sfxCheck();
            toast('+25 XP por reto extra 🔥');
          }
        } else {
          arr.delete(idx);
          state.xp = Math.max(0, state.xp - 25);
        }
        state.challenges[currentLevel.id] = [...arr];
        save();
        renderStats();
      });
      const sp = document.createElement('span');
      sp.innerHTML = text;
      lab.append(cb, sp);
      li.appendChild(lab);
      chList.appendChild(li);
    });
  }

  function setProbeState(id, ok) {
    const el = byId(id);
    if (!el) return;
    el.classList.toggle('ok', ok);
    el.querySelector('.ic').textContent = ok ? '✓' : '·';
  }

  function evaluateRound3() {
    if (!currentPlan) return;
    const req = currentPlan.round3.probeRequirements;
    const sol = LAB.steps.levelSolution(currentLevel);
    const targets = currentTargetLangs.length ? currentTargetLangs : ['html'];

    let synOk = true;
    for (const k of targets) {
      const code = workingCode[k] || '';
      if (!code.trim()) { synOk = false; break; }
      const r = k === 'html' ? LAB.validator.checkHtmlSyntax(code)
        : k === 'css' ? LAB.validator.checkCssSyntax(code)
        : LAB.validator.checkJsSyntax(code);
      if (!r.ok) { synOk = false; break; }
    }

    let badClean = null;
    if (currentEnforceClean) {
      for (const k of targets) {
        const res = LAB.validator.checkCleanCode(k, workingCode[k] || '', sol[k] || '');
        if (!res.ok) { badClean = res; break; }
      }
    }
    const cleanOk = !badClean;
    const domOk = !req.requireDom || lastProbe.domCount > 0;
    const visOk = !req.requireDom || lastProbe.hasVisible;
    const checksOk = synOk && cleanOk && currentPlan.round3.checks.every(ch => LAB.steps.testRegex(workingCode, ch));
    const errOk = lastProbe.errCount === 0 && synOk && cleanOk;

    setProbeState('probeDom', domOk);
    setProbeState('probeVis', visOk);
    setProbeState('probeChecks', checksOk);
    setProbeState('probeErr', errOk);
    const errSpan = byId('probeErr')?.querySelector('span:last-child');
    if (errSpan) {
      errSpan.textContent = badClean ? `Código limpio: ${badClean.title}` : 'Sin errores de ejecución ni código limpio';
    }

    if (domOk && visOk && checksOk && errOk && !r3Finished) {
      byId('scanBtn')?.classList.add('scan-ready');
      clearTimeout(autoScanTimer);
      autoScanTimer = setTimeout(() => triggerCodeScan(true), 950);
    }
  }

  // ---------- Cambiar de Ronda ----------
  function setRound(roundNum, speak = true) {
    if (!currentLevel || !currentPlan) return;
    LAB.scanner.cancel();
    clearTimeout(autoScanTimer);
    hideScanErrorCard();
    byId('scanBtn')?.classList.remove('scan-ready');
    currentRound = roundNum;

    $$('#roundStepper button').forEach(b => {
      const r = Number(b.dataset.round);
      b.classList.toggle('active', r === roundNum);
      b.classList.toggle('done', (r === 2 && r2Finished) || (r === 3 && r3Finished));
    });

    byId('paneR1').classList.toggle('active', roundNum === 1);
    byId('paneR2').classList.toggle('active', roundNum === 2);
    byId('paneR3').classList.toggle('active', roundNum === 3);

    if (roundNum === 1) {
      showGhostPreview = false;
      byId('ghostFrame').classList.add('hidden');
      byId('ghostBadge').classList.add('hidden');
      byId('ghostToggleBtn').classList.remove('active');
      if (questPlan.length) {
        renderQuestStep(0, speak);
      } else {
        setEditorSurfaceMode('code');
        workingCode = LAB.steps.levelSolution(currentLevel);
        setCodeTab(currentLevel.js?.trim() ? 'js' : (currentLevel.css?.trim() ? 'css' : 'html'));
        renderRound1();
        mentorSay(currentPlan.round1.prompt, currentPlan.round1.voiceLine, speak);
        updateBossBar(currentPlan.isBoss ? 100 : 0, false);
        runPreview(true);
      }
      syncGhostOverlay();
      updateEditorStatusBar(null);
      return;
    } else if (roundNum === 2) {
      setLevelPhase('practice');
      setEditorSurfaceMode('code');
      questIdx = Math.max(0, questPlan.length - 1);
      renderQuestProgress();
      const savedR2 = state.roundCode[currentLevel.id]?.r2;
      const bg = LAB.quest ? LAB.quest.getBackgroundCode(currentLevel, { forBuild: true }) : { html: '', css: '', js: '' };
      const targets = new Set(currentTargetLangs);
      workingCode = {
        html: targets.has('html') ? (savedR2?.html ?? (bg.html || '')) : (bg.html || ''),
        css: targets.has('css') ? (savedR2?.css ?? (bg.css || '')) : (bg.css || ''),
        js: targets.has('js') ? (savedR2?.js ?? (bg.js || '')) : (bg.js || ''),
      };
      const tier = LAB.ghost.getDifficulty(currentLevel.id);
      const initEval = LAB.validator.evaluateRound2Complete(
        currentLevel,
        workingCode,
        tier.mode,
        lastProbe.errCount,
        { targetLangs: currentTargetLangs, enforceCleanCode: currentEnforceClean }
      );
      r2StepIdx = 0;
      while (r2StepIdx < currentPlan.round2.length) {
        const isLastStep = r2StepIdx === currentPlan.round2.length - 1;
        const ok = isLastStep ? initEval.allDone : currentPlan.round2[r2StepIdx].test(workingCode);
        if (!ok) break;
        r2StepIdx++;
      }
      r2Finished = r2StepIdx >= currentPlan.round2.length && initEval.allDone;
      const activeStep = currentPlan.round2[Math.min(r2StepIdx, currentPlan.round2.length - 1)];
      setCodeTab(currentTargetLangs[0] || activeStep.tab);
      updateTabLocksUI();
      renderRound2Step();
      if (r2Finished) {
        mentorSay('¡Ya completaste este reto! Puedes ir a Ronda 3 Sin Red por la tercera estrella.', 'Ya completaste este reto. Puedes ir a la ronda tres sin red por la tercera estrella.', speak);
      } else {
        const prefix = r2StepIdx === 0 && tier.mode !== 'master' ? `${tier.desc} ` : '';
        mentorSay(prefix + activeStep.instruction, prefix + activeStep.voiceLine, speak);
      }
    } else {
      setLevelPhase('practice');
      setEditorSurfaceMode('code');
      const savedR3 = state.roundCode[currentLevel.id]?.r3;
      const bg = LAB.quest ? LAB.quest.getBackgroundCode(currentLevel, { forBuild: false }) : { html: '', css: '', js: '' };
      const targets = new Set(currentTargetLangs);
      workingCode = {
        html: targets.has('html') ? (savedR3?.html ?? '') : (bg.html || ''),
        css: targets.has('css') ? (savedR3?.css ?? '') : (bg.css || ''),
        js: targets.has('js') ? (savedR3?.js ?? '') : (bg.js || ''),
      };
      r3Finished = false;
      setCodeTab(currentTargetLangs[0] || 'html');
      updateTabLocksUI();
      renderRound3();
      const targetTxt = currentTargetLangs.map(l => l.toUpperCase()).join(' + ');
      const hasLocked = ['html', 'css', 'js'].some(k => !targets.has(k) && Boolean((bg[k] || '').trim()));
      const lockedNote = hasLocked ? ' Las pestañas con 🔒 ya vienen listas de fondo.' : '';
      mentorSay(
        `Lienzo 100% en blanco en ${targetTxt} (sin calco).${lockedNote} Puedes abrir tu Grimorio gratis.`,
        currentPlan.round3.voiceLine,
        speak
      );
    }

    syncGhostOverlay();
    if (roundNum === 2) {
      const tier = LAB.ghost.getDifficulty(currentLevel.id);
      updateEditorStatusBar(LAB.validator.evaluateRound2Complete(
        currentLevel,
        workingCode,
        tier.mode,
        lastProbe.errCount,
        { targetLangs: currentTargetLangs, enforceCleanCode: currentEnforceClean }
      ));
    } else {
      updateEditorStatusBar(null);
    }
    updateBossBar(currentPlan.isBoss ? 100 : 0, false);
    runPreview(true);
  }

  function escHtml(s) {
    return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // ---------- Modal de Victoria + Ventana Explicativa ----------
  function showWinModal({ stars, xpGain, spell, fromRound, unlockedWorld = null }) {
    sfxWin();
    LAB.mascot?.setMood('celebrate', 3400);
    const isBoss = currentPlan.isBoss;
    const winMascot = byId('winMascot');
    if (winMascot && LAB.mascot?.renderSvg) {
      winMascot.innerHTML = LAB.mascot.renderSvg('celebrate', 76);
    }
    const winStarsEl = byId('winStars');
    if (winStarsEl) {
      if (LAB.art?.renderHeroStars) winStarsEl.innerHTML = LAB.art.renderHeroStars(stars, 3, 156);
      else winStarsEl.textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
    }
    const shieldBonusEl = byId('winShieldBonus');
    if (shieldBonusEl) {
      shieldBonusEl.classList.toggle('hidden', !(fromRound === 2 && shieldsLeft === 3));
    }
    byId('winTitle').textContent = fromRound === 3
      ? (isBoss ? `¡JEFE ${currentLevel.id} DERROTADO!` : `¡Nivel ${currentLevel.id} dominado sin red!`)
      : `¡Nivel ${currentLevel.id} completado!`;
    byId('winText').textContent = WIN_QUOTES[currentLevel.id % WIN_QUOTES.length];
    byId('winXP').textContent = `+${xpGain} XP`;

    const spellEl = byId('winSpell');
    if (spell) {
      spellEl.classList.remove('hidden');
      spellEl.innerHTML = `${spell.icon} Nuevo hechizo: <b>${escHtml(spell.name)}</b>`;
    } else {
      spellEl.classList.add('hidden');
    }

    // Ventana educativa: que hace cada cosa y para que sirve
    const expl = LAB.explainer.explainLevel(currentLevel, workingCode);
    const vocabCard = byId('winVocabCard');
    if (vocabCard) {
      if (expl.vocab && expl.vocab.term) {
        vocabCard.classList.remove('hidden');
        byId('winVocabTerm').textContent = expl.vocab.term;
        byId('winVocabCat').textContent = expl.vocab.category || '';
      } else {
        vocabCard.classList.add('hidden');
      }
    }
    const grid = byId('explainGrid');
    grid.innerHTML = expl.items.map(it => `
      <article class="explain-card">
        <div class="explain-top">
          <span class="explain-lang l-${escHtml(it.lang)}">${escHtml(it.lang)}</span>
          <code>${escHtml(it.code)}</code>
        </div>
        <p><b>Qué hace:</b> ${escHtml(it.what)}</p>
        <p><b>Para qué sirve:</b> ${escHtml(it.why)}</p>
      </article>
    `).join('');

    const ruleWrap = byId('winGoldenWrap');
    if (expl.goldenRule) {
      ruleWrap.classList.remove('hidden');
      byId('winGoldenRule').innerHTML = expl.goldenRule;
    } else {
      ruleWrap.classList.add('hidden');
    }

    byId('explainSpeakBtn').onclick = () => LAB.voice.speak(expl.speechSummary, { force: true });

    const actions = byId('winActions');
    actions.innerHTML = '';

    const stayBtn = document.createElement('button');
    stayBtn.className = 'ghost';
    stayBtn.textContent = 'Seguir jugando';
    stayBtn.onclick = () => {
      byId('winModal').classList.add('hidden');
      if (unlockedWorld) showWorldUnlockModal(unlockedWorld);
    };
    actions.appendChild(stayBtn);

    if (fromRound === 2) {
      const r3Btn = document.createElement('button');
      r3Btn.className = 'ghost';
      r3Btn.textContent = '⚔️ Ronda 3: Sin Red (por 3⭐)';
      r3Btn.onclick = () => {
        byId('winModal').classList.add('hidden');
        setRound(3, true);
      };
      actions.appendChild(r3Btn);
    }

    const nextLv = getLevel(currentLevel.id + 1);
    const nextBtn = document.createElement('button');
    nextBtn.className = 'primary';
    nextBtn.textContent = unlockedWorld
      ? `🌍 ¡Desbloqueaste Mundo ${unlockedWorld.id}! →`
      : (nextLv ? `Siguiente: Nivel ${nextLv.id} →` : 'Volver al inicio');
    nextBtn.onclick = () => {
      byId('winModal').classList.add('hidden');
      if (unlockedWorld) {
        showWorldUnlockModal(unlockedWorld);
      } else if (nextLv) {
        openLevel(nextLv.id);
      } else {
        showView('home');
      }
    };
    actions.appendChild(nextBtn);

    const burst = byId('burst');
    burst.innerHTML = '';
    const colors = ['#22d3ee', '#a78bfa', '#f472b6', '#34d399', '#fbbf24', '#fb923c'];
    for (let i = 0; i < 36; i++) {
      const p = document.createElement('i');
      const ang = (Math.PI * 2 * i) / 36 + (Math.random() - 0.5) * 0.3;
      const dist = 95 + Math.random() * 150;
      p.style.background = colors[i % colors.length];
      p.style.setProperty('--dx', `${Math.cos(ang) * dist}px`);
      p.style.setProperty('--dy', `${Math.sin(ang) * dist - 40}px`);
      p.style.setProperty('--r', `${Math.round(Math.random() * 540 - 270)}deg`);
      burst.appendChild(p);
    }

    byId('winModal').classList.remove('hidden');
    LAB.fx?.animateVictoryModal(byId('winModal'));
    if (spell) {
      LAB.voice.speak(`¡Genial! Desbloqueaste el hechizo ${spell.name}.`);
    } else {
      LAB.voice.speak(fromRound === 3 ? '¡Victoria total sin red!' : '¡Ronda dos superada! ¿Listo para la ronda tres sin red?');
    }
  }

  // ---------- Abrir nivel ----------
  function openLevel(id) {
    const lv = getLevel(id);
    if (!lv) return;
    currentLevel = lv;
    currentPlan = LAB.steps.getGamePlan(lv);
    questPlan = LAB.quest ? LAB.quest.buildQuestPlan(lv, state.mode || 'adventure') : [];
    currentTargetLangs = LAB.quest ? LAB.quest.getTargetLangs(lv) : ['html', 'css', 'js'];
    currentEnforceClean = (state.mode === 'pro') || (lv.id > 10);
    shieldsLeft = 3;
    questIdx = 0;
    questDone = new Set();
    renderShields();
    renderQuestProgress();
    r2UsedHint = false;
    r3UsedHint = false;
    r2Finished = false;
    r3Finished = false;
    ghostManualOverride = null;
    combo = 1;
    bumpCombo(false);

    state.lastLevel = id;
    state.openStage = lv.stage;
    save();

    const st = getStage(lv.stage);
    document.documentElement.style.setProperty('--stage', st ? st.color : '#22d3ee');
    const lvWorld = worldForStage(lv.stage);
    if (lvWorld) {
      activeHomeWorld = lvWorld.id;
      applyWorldTheme(lvWorld.id);
    }

    byId('lvStage').textContent = `Etapa ${lv.stage} · Nv.${lv.id}/${TOTAL_LEVELS}`;
    byId('lvMode').textContent = currentPlan.modeLabel;
    const vocabEl = byId('lvVocab');
    if (vocabEl) {
      const v = LAB.vocab ? LAB.vocab.getForLevel(lv) : null;
      vocabEl.textContent = v ? `🏷️ ${v.term}` : '';
      vocabEl.title = v ? `Vocabulario de industria (${v.category}): ${v.term}` : '';
      vocabEl.classList.toggle('hidden', !v);
    }
    byId('lvTitle').textContent = lv.title;
    byId('xrayToggle').checked = state.opts.xray !== false;
    const zRange = byId('previewZoomRange');
    const zVal = byId('previewZoomVal');
    const frEl = byId('frame');
    if (zRange) zRange.value = '1';
    if (zVal) zVal.textContent = '1x';
    if (frEl) frEl.style.transform = '';
    byId('liveCelebrationBanner')?.classList.add('hidden');

    showView('level');
    renderTheoryStage(lv, true);

    byId('prevBtn').disabled = !getLevel(id - 1);
    byId('nextBtn').disabled = !getLevel(id + 1) || !isUnlocked(id + 1);
  }

  // ---------- Sprint Timer ----------
  const RING_LEN = 94.25;
  let sprintTimer = null;
  let sprintRunning = false;
  let sprintElapsed = 0;
  let sprintPhaseShown = false;

  function sprintConfig() {
    const total = (Number(state.opts.sprintMin) || 20) * 60;
    const observe = total <= 900 ? 240 : 300;
    return { total, observe };
  }
  function formatMMSS(sec) {
    const s = Math.max(0, Math.floor(sec));
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }
  function updateSprintUI() {
    const { total, observe } = sprintConfig();
    const wrap = byId('sprint');
    const ring = byId('sprintRing');
    const phaseEl = byId('sprintPhase');
    const timeEl = byId('sprintTime');
    const iconEl = byId('sprintIcon');

    if (!sprintRunning && sprintElapsed === 0) {
      wrap.classList.remove('observe', 'break');
      ring.style.strokeDashoffset = RING_LEN;
      phaseEl.textContent = `Sprint ${Math.round(total / 60)} min`;
      timeEl.textContent = `${Math.round(observe / 60)} mirar + ${Math.round((total - observe) / 60)} crear`;
      iconEl.textContent = '▶';
      return;
    }

    const frac = Math.min(1, sprintElapsed / total);
    ring.style.strokeDashoffset = (RING_LEN * (1 - frac)).toFixed(2);
    iconEl.textContent = sprintRunning ? '⏸' : '▶';

    if (sprintElapsed < observe) {
      wrap.classList.add('observe');
      wrap.classList.remove('break');
      phaseEl.textContent = '👀 Descubrir';
      timeEl.textContent = `${formatMMSS(observe - sprintElapsed)}`;
    } else {
      wrap.classList.remove('observe');
      wrap.classList.add('break');
      phaseEl.textContent = '🧱 Construir';
      timeEl.textContent = `${formatMMSS(total - sprintElapsed)}`;
    }
  }

  function openSprintModal(emoji, title, text, buttons) {
    byId('sprintEmoji').textContent = emoji;
    byId('sprintTitle').textContent = title;
    byId('sprintText').textContent = text;
    const act = byId('sprintActions');
    act.innerHTML = '';
    buttons.forEach(b => {
      const btn = document.createElement('button');
      btn.className = b.primary ? 'primary' : 'ghost';
      btn.textContent = b.label;
      btn.onclick = () => {
        byId('sprintModal').classList.add('hidden');
        if (b.onClick) b.onClick();
      };
      act.appendChild(btn);
    });
    byId('sprintModal').classList.remove('hidden');
  }

  function toggleSprint() {
    if (sprintRunning) {
      sprintRunning = false;
      clearInterval(sprintTimer);
      updateSprintUI();
      return;
    }
    sprintRunning = true;
    updateSprintUI();
    sprintTimer = setInterval(() => {
      sprintElapsed++;
      const { total, observe } = sprintConfig();
      if (sprintElapsed === observe && !sprintPhaseShown) {
        sprintPhaseShown = true;
        sfxPhase();
        if (currentRound === 1) setRound(2, true);
        toast('🧱 ¡Hora de escribir desde cero!');
      }
      if (sprintElapsed >= total) {
        sprintRunning = false;
        clearInterval(sprintTimer);
        sprintElapsed = 0;
        sprintPhaseShown = false;
        sfxEnd();
        openSprintModal(
          '🧠',
          '¡Sprint completado! Detente aquí.',
          'Cumpliste tu sesión antes de que llegue el aburrimiento. Cierra la app y deja que tu cerebro consolide lo que construiste hoy.',
          [
            { label: 'Seguir 5 min más', primary: false },
            { label: 'Volver al inicio (gané el día)', primary: true, onClick: () => showView('home') },
          ]
        );
      }
      updateSprintUI();
    }, 1000);
  }

  // ---------- Eventos UI ----------
  function populateVoiceList() {
    const sel = byId('optVoiceName');
    if (!sel) return;
    const list = LAB.voice.listVoices();
    const cur = state.opts.voiceName || '';
    sel.innerHTML = `<option value="">Automática (español)</option>` +
      list.map(v => `<option value="${v.name}">${v.name} (${v.lang})</option>`).join('');
    sel.value = cur;
  }

  function startHomeTourFlow() {
    if (!LAB.onboarding) return;
    const steps = [
      {
        selector: '#continueBtn',
        title: 'Tu botón principal de juego',
        desc: 'Toca aquí para entrar directo a tu siguiente reto. No tienes que configurar nada.',
        mood: 'happy',
      },
      {
        selector: state.homeView === 'stages' ? '#stageGrid' : '#worldTabs, #questPath',
        title: 'Tus 5 Mundos y el Mapa de Islas',
        desc: 'Cada mundo cambia el bioma y el monitor vivo. Cada 5 niveles se abre un cofre con +75 XP.',
        mood: 'celebrate',
      },
      {
        selector: '#homeModeSwitchBtn',
        title: 'Modo Aventura o Modo Pro',
        desc: 'En Modo Aventura tienes mapa de isla, fichas puzzle y vista limpia. En Modo Pro activas el panel técnico completo.',
        mood: 'idle',
      },
    ];
    LAB.onboarding.startTour({
      steps,
      onComplete: () => {
        state.onboardingDone = true;
        save();
      },
    });
  }

  function runInitialOnboarding() {
    if (!LAB.onboarding) return;
    if (!state.modeChosen) {
      LAB.onboarding.openModePicker({
        onSelect: chosen => {
          state.modeChosen = true;
          applyMode(chosen);
          renderHome();
          if (!state.onboardingDone) {
            setTimeout(() => startHomeTourFlow(), 260);
          }
        },
      });
    } else if (!state.onboardingDone) {
      setTimeout(() => startHomeTourFlow(), 280);
    }
  }

  function bindEvents() {
    byId('goHome').onclick = () => showView('home');
    byId('exitLevelBtn')?.addEventListener('click', () => showView('home'));
    byId('toggleSidebarBtn')?.addEventListener('click', toggleSidebar);
    byId('homeModeSwitchBtn')?.addEventListener('click', toggleAppMode);
    byId('levelModeSwitchBtn')?.addEventListener('click', toggleAppMode);
    $$('#homeViewToggle button[data-hview]').forEach(b => {
      b.onclick = () => {
        state.homeView = b.dataset.hview === 'stages' ? 'stages' : 'path';
        save();
        renderHome();
      };
    });
    byId('changeModeSettingsBtn')?.addEventListener('click', () => {
      byId('settingsModal')?.classList.add('hidden');
      LAB.onboarding?.openModePicker({
        onSelect: chosen => {
          state.modeChosen = true;
          applyMode(chosen);
          renderHome();
          if (currentLevel && !byId('level').classList.contains('hidden')) openLevel(currentLevel.id);
        },
      });
    });
    byId('replayTourBtn')?.addEventListener('click', () => {
      byId('settingsModal')?.classList.add('hidden');
      showView('home');
      setTimeout(() => startHomeTourFlow(), 180);
    });
    byId('sprintBtn').onclick = toggleSprint;
    byId('scanBtn').onclick = () => triggerCodeScan(false);
    byId('scanErrClose').onclick = hideScanErrorCard;
    byId('runBtn').onclick = () => runPreview(true);
    byId('replayBtn').onclick = () => runPreview(true);

    byId('openGrimorioSide').onclick = () => LAB.grimorio.open(currentLevel?.stage);
    byId('homeGrimorioBtn').onclick = () => LAB.grimorio.open();
    byId('levelGrimorioBtn').onclick = () => LAB.grimorio.open(currentLevel?.stage);
    byId('r3GrimorioBtn').onclick = () => LAB.grimorio.open(currentLevel?.stage);
    byId('arenaGrimorioBtn').onclick = () => LAB.grimorio.open();

    byId('openArenaSide').onclick = () => showView('arena');
    byId('homeArenaBtn').onclick = () => showView('arena');

    byId('voiceToggleBtn').onclick = () => {
      state.opts.voice = !state.opts.voice;
      LAB.voice.setEnabled(state.opts.voice);
      save();
      updateVoiceUI(false);
      if (state.opts.voice) LAB.voice.repeat();
    };
    byId('mentorRepeatBtn').onclick = () => LAB.voice.repeat();

    byId('codeGhostBtn').onclick = () => {
      ghostManualOverride = !ghostEnabled;
      const tier = currentLevel ? LAB.ghost.getDifficulty(currentLevel.id) : null;
      if (tier?.mode === 'master' && ghostManualOverride) {
        bumpCombo(false);
        toast('Guía comentada activada en Modo Maestro.');
      }
      syncGhostOverlay();
    };

    $$('#roundStepper button[data-round]').forEach(b => {
      b.onclick = () => setRound(Number(b.dataset.round), true);
    });
    byId('goR2Btn').onclick = () => setRound(2, true);

    byId('r2HintBtn').onclick = () => {
      r2UsedHint = true;
      bumpCombo(false);
      byId('r2Snippet').classList.toggle('hidden');
    };

    byId('r2ScaffoldBtn').onclick = () => {
      const st = currentPlan?.round2?.[r2StepIdx];
      if (!st?.scaffoldCode) return;
      r2UsedHint = true;
      bumpCombo(false);
      workingCode[st.tab] = st.scaffoldCode;
      state.roundCode[currentLevel.id] = state.roundCode[currentLevel.id] || {};
      state.roundCode[currentLevel.id].r2 = { ...workingCode };
      save();
      setCodeTab(st.tab);
      runPreview(true);
      evaluateRound2();
      toast('Escenario base cargado. ¡Ahora rómpelo y complétalo!');
    };

    const clearCurRound = () => {
      if (!currentLevel) return;
      if (state.roundCode[currentLevel.id]) {
        delete state.roundCode[currentLevel.id][currentRound === 2 ? 'r2' : 'r3'];
        save();
      }
      if (currentRound === 2) {
        const bg = LAB.quest ? LAB.quest.getBackgroundCode(currentLevel, { forBuild: true }) : { html: '', css: '', js: '' };
        workingCode = {
          html: bg.html || '',
          css: bg.css || '',
          js: bg.js || '',
        };
        r2StepIdx = 0;
        r2Finished = false;
        setCodeTab(currentTargetLangs[0] || 'html');
        updateTabLocksUI();
        renderRound2Step();
        evaluateRound2();
        toast('Tu código del reto quedó limpio (el fondo sigue listo).');
      } else {
        const bg = LAB.quest ? LAB.quest.getBackgroundCode(currentLevel, { forBuild: false }) : { html: '', css: '', js: '' };
        const targets = new Set(currentTargetLangs);
        workingCode = {
          html: targets.has('html') ? '' : (bg.html || ''),
          css: targets.has('css') ? '' : (bg.css || ''),
          js: targets.has('js') ? '' : (bg.js || ''),
        };
        r3Finished = false;
        setCodeTab(currentTargetLangs[0] || 'html');
        updateTabLocksUI();
        evaluateRound3();
        toast('Tu código del reto quedó limpio (el fondo sigue listo).');
      }
      runPreview(true);
    };
    byId('r2ClearBtn').onclick = clearCurRound;
    byId('r3ClearBtn').onclick = clearCurRound;

    byId('r3HintBtn').onclick = () => {
      r3UsedHint = true;
      bumpCombo(false);
      byId('r3HintBox').classList.remove('hidden');
      if (currentPlan?.round3?.hint) LAB.voice.speak(currentPlan.round3.hint);
    };

    byId('xrayToggle').onchange = () => runPreview(false);

    byId('ghostToggleBtn').onclick = () => {
      if (currentRound === 1) {
        toast('En Ronda 1 ya estás viendo la meta original.');
        return;
      }
      showGhostPreview = !showGhostPreview;
      byId('ghostToggleBtn').classList.toggle('active', showGhostPreview);
      byId('ghostFrame').classList.toggle('hidden', !showGhostPreview);
      byId('ghostBadge').classList.toggle('hidden', !showGhostPreview);
      if (showGhostPreview && currentLevel) {
        const sol = LAB.steps.levelSolution(currentLevel);
        byId('ghostFrame').srcdoc = buildSrcdoc(currentLevel, sol, { ghost: true });
      }
    };

    byId('fullBtn').onclick = () => {
      const w = byId('frameWrap');
      w.classList.toggle('full');
      if (w.classList.contains('full')) toast('Pulsa Esc para salir de pantalla completa');
    };

    byId('prevBtn').onclick = () => { if (currentLevel && currentLevel.id > 1) openLevel(currentLevel.id - 1); };
    byId('nextBtn').onclick = () => {
      if (currentLevel && isUnlocked(currentLevel.id + 1)) openLevel(currentLevel.id + 1);
    };

    $$('#codeTabs button[data-code]').forEach(b => b.onclick = () => setCodeTab(b.dataset.code));

    // Ajustes
    byId('openSettings').onclick = () => {
      populateVoiceList();
      byId('optGhost').checked = state.opts.ghostAuto !== false;
      byId('optVoice').checked = state.opts.voice !== false;
      byId('optVoiceRate').value = String(state.opts.voiceRate || 1.04);
      byId('optXray').checked = state.opts.xray !== false;
      byId('optUnlock').checked = Boolean(state.opts.unlock);
      byId('optSound').checked = state.opts.sound !== false;
      byId('optSprint').value = String(state.opts.sprintMin || 20);
      byId('settingsModal').classList.remove('hidden');
    };
    byId('optGhost').onchange = e => {
      state.opts.ghostAuto = e.target.checked;
      ghostManualOverride = null;
      save();
      syncGhostOverlay();
    };
    byId('optVoice').onchange = e => {
      state.opts.voice = e.target.checked;
      LAB.voice.setEnabled(state.opts.voice);
      save();
      updateVoiceUI(false);
    };
    byId('optVoiceName').onchange = e => {
      state.opts.voiceName = e.target.value;
      LAB.voice.setVoice(state.opts.voiceName);
      save();
      LAB.voice.speak('Hola, así suena mi voz para guiarte mientras programas.', { force: true });
    };
    byId('optVoiceRate').onchange = e => {
      state.opts.voiceRate = Number(e.target.value) || 1.04;
      LAB.voice.setRate(state.opts.voiceRate);
      save();
    };
    byId('optXray').onchange = e => {
      state.opts.xray = e.target.checked;
      save();
    };
    byId('optUnlock').onchange = e => {
      state.opts.unlock = e.target.checked;
      save();
      renderSidebar();
      if (!byId('home').classList.contains('hidden')) renderHome();
      if (currentLevel) byId('nextBtn').disabled = !getLevel(currentLevel.id + 1) || !isUnlocked(currentLevel.id + 1);
    };
    byId('optSound').onchange = e => { state.opts.sound = e.target.checked; save(); };
    byId('optSprint').onchange = e => {
      state.opts.sprintMin = Number(e.target.value) || 20;
      save();
      if (!sprintRunning && sprintElapsed === 0) updateSprintUI();
    };

    byId('exportBtn').onclick = () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `lab-animaciones-progreso-${todayKey()}.json`;
      a.click();
      URL.revokeObjectURL(a.href);
      toast('Progreso exportado.');
    };
    byId('importBtn').onclick = () => byId('importFile').click();
    byId('importFile').onchange = async e => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const parsed = JSON.parse(await file.text());
        state = { ...defaultState(), ...parsed };
        save();
        renderSidebar();
        renderHome();
        toast('Progreso importado correctamente.');
      } catch {
        toast('Archivo inválido.');
      }
      e.target.value = '';
    };
    byId('resetAll').onclick = () => {
      if (!confirm('¿Seguro que quieres borrar todo tu progreso, estrellas y hechizos?')) return;
      localStorage.removeItem(STORAGE_KEY_V5);
      localStorage.removeItem(STORAGE_KEY_V4);
      localStorage.removeItem(STORAGE_KEY_V3);
      state = defaultState();
      byId('settingsModal').classList.add('hidden');
      showView('home');
      toast('Progreso reiniciado.');
    };

    byId('chestCloseBtn')?.addEventListener('click', () => {
      byId('chestModal')?.classList.add('hidden');
      renderHome();
    });
    $$('[data-close]').forEach(b => b.onclick = () => b.closest('.modal').classList.add('hidden'));
    $$('.modal').forEach(m => m.addEventListener('click', e => { if (e.target === m) m.classList.add('hidden'); }));

    window.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        byId('frameWrap').classList.remove('full');
        $$('.modal').forEach(m => m.classList.add('hidden'));
        if (levelPhase === 'theory' && !byId('theoryBackToMapBtn')?.classList.contains('hidden')) {
          setLevelPhase('theory');
        }
      }
      if (e.altKey && e.key === 'ArrowLeft' && currentLevel && currentLevel.id > 1) {
        e.preventDefault();
        openLevel(currentLevel.id - 1);
      }
      if (e.altKey && e.key === 'ArrowRight' && currentLevel && isUnlocked(currentLevel.id + 1)) {
        e.preventDefault();
        openLevel(currentLevel.id + 1);
      }
    });
  }

  // ---------- Inicio ----------
  const brandBit = byId('brandBitHost');
  if (brandBit && LAB.mascot) {
    brandBit.innerHTML = LAB.mascot.renderSvg('happy', 34);
  }
  byId('homeToggleSidebarBtn')?.addEventListener('click', toggleSidebar);
  byId('openTheoryBtn')?.addEventListener('click', () => {
    if (!currentLevel) return;
    if (levelPhase === 'theory') {
      setLevelPhase('practice');
      if (questPlan.length) renderQuestStep(questIdx, false);
      else setRound(2, false);
    } else {
      renderTheoryStage(currentLevel, false);
    }
  });
  byId('theoryBeforeBtn')?.addEventListener('click', () => showTheoryPreview('before'));
  byId('theoryMetaBtn')?.addEventListener('click', () => showTheoryPreview('meta'));
  byId('theoryBackToMapBtn')?.addEventListener('click', () => setLevelPhase('theory'));

  let liveCelebrationTimer = null;
  function flashLiveCelebration(xpLabel = '+50 XP 🏆') {
    const el = byId('liveCelebrationBanner');
    const xpEl = byId('liveCelebrationXp');
    if (!el) return;
    if (xpEl) xpEl.textContent = xpLabel;
    el.classList.remove('hidden');
    LAB.fx?.popElement(el);
    LAB.fx?.burstConfetti(byId('liveMonitor') || el, 20);
    clearTimeout(liveCelebrationTimer);
    liveCelebrationTimer = setTimeout(() => el.classList.add('hidden'), 2400);
  }

  byId('checkCodeCta')?.addEventListener('click', () => triggerCodeScan(false));
  byId('previewReplayBottomBtn')?.addEventListener('click', () => runPreview(true));
  byId('previewZoomRange')?.addEventListener('input', e => {
    const val = Number(e.target.value) || 1;
    const lbl = byId('previewZoomVal');
    if (lbl) lbl.textContent = `${val}x`;
    const fr = byId('frame');
    if (fr) {
      fr.style.transform = val === 1 ? '' : `scale(${val})`;
      fr.style.transformOrigin = 'top center';
    }
  });
  byId('toggleRulesBtn')?.addEventListener('click', () => {
    const curOpen = state.rulesOpen !== undefined && state.rulesOpen !== null
      ? Boolean(state.rulesOpen)
      : state.done.length < 3;
    state.rulesOpen = !curOpen;
    save();
    syncRulesSection();
  });
  LAB.mascot?.mount(byId('mentorAvatar'), { size: 42, withWaves: true });
  LAB.voice.init({
    enabled: state.opts.voice !== false,
    rate: state.opts.voiceRate || 1.04,
    voiceName: state.opts.voiceName || '',
  });
  LAB.voice.onStateChange(speaking => updateVoiceUI(speaking));

  LAB.grimorio.init({
    catalog: grimorioCatalog,
    worlds: LAB.worlds,
    stages: LAB.stages,
    getUnlocked: () => new Set(state.unlockedSpells),
    onToast: toast,
  });

  LAB.arena.init({
    getSaved: () => state.arenaProjects || [],
    setSaved: arr => { state.arenaProjects = arr; save(); },
    onToast: toast,
  });

  initEditor();
  bindEvents();
  applyMode(state.mode || 'adventure', { persist: false });
  updateVoiceUI(false);
  updateSprintUI();
  showView('home');
  runInitialOnboarding();
})();
