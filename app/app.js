(() => {
  'use strict';

  const STORAGE_KEY = 'lab_animaciones_v1';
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

  const WIN_QUOTES = [
    'Tu cerebro acaba de recibir una dosis limpia de dopamina. Eso es aprender sin sufrir.',
    'Mientras el 99% sigue leyendo teoría, tú ya moviste píxeles de verdad.',
    'Un nivel dominado vale más que 3 horas de videos en YouTube.',
    'Recuerda: cuando termines tu sprint, cierra la compu. Has ganado el día.',
    'Rompiste el código, lo arreglaste y ahora lo controlas. Así se aprende.',
  ];

  // ---------- Estado persistente ----------
  const defaultState = () => ({
    done: [],          // ids de niveles superados
    challenges: {},    // { [levelId]: [idx, ...] }
    code: {},          // { [levelId]: { html, css, js } }
    xp: 0,
    streak: 0,
    lastDay: null,
    lastLevel: 1,
    openStage: 1,
    opts: { unlock: false, sound: true, sprintMin: 20 },
  });

  function loadState() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      const d = defaultState();
      return {
        ...d,
        ...raw,
        opts: { ...d.opts, ...(raw.opts || {}) },
        done: Array.isArray(raw.done) ? raw.done : [],
        challenges: raw.challenges && typeof raw.challenges === 'object' ? raw.challenges : {},
        code: raw.code && typeof raw.code === 'object' ? raw.code : {},
      };
    } catch {
      return defaultState();
    }
  }

  let state = loadState();
  const save = () => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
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
  const sfxWin = () => beep([[523, 0, 0.14], [659, 0.09, 0.14], [784, 0.18, 0.16], [1046, 0.28, 0.35]]);
  const sfxPhase = () => beep([[440, 0, 0.18], [554, 0.15, 0.22]]);
  const sfxEnd = () => beep([[587, 0, 0.18], [523, 0.18, 0.18], [659, 0.36, 0.35]]);

  // ---------- Helpers DOM ----------
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const byId = id => document.getElementById(id);

  // Ordenar niveles por id
  LAB.levels.sort((a, b) => a.id - b.id);
  const getLevel = id => LAB.levels.find(l => l.id === id);
  const getStage = id => LAB.stages.find(s => s.id === id);

  function highestUnlocked() {
    if (state.opts.unlock) return 100;
    const maxDone = state.done.length ? Math.max(...state.done) : 0;
    return Math.min(100, maxDone + 1);
  }
  function isUnlocked(id) {
    return state.opts.unlock || id <= highestUnlocked() || state.done.includes(id);
  }
  function nextPendingLevel() {
    for (const l of LAB.levels) if (!state.done.includes(l.id)) return l.id;
    return LAB.levels[LAB.levels.length - 1]?.id || 1;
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

  // ---------- Render Sidebar & Home ----------
  function renderStats() {
    byId('statXP').textContent = state.xp;
    byId('statStreak').textContent = state.streak;
    byId('statDone').textContent = state.done.length;
    byId('progressBar').style.width = `${(state.done.length / Math.max(1, LAB.levels.length)) * 100}%`;
  }

  function renderSidebar() {
    renderStats();
    const list = byId('stageList');
    list.innerHTML = '';
    for (const st of LAB.stages) {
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
        const isCurrent = currentLevel && currentLevel.id === lv.id && !byId('level').classList.contains('hidden');
        const b = document.createElement('button');
        b.className = 'dot' + (done ? ' done' : '') + (isCurrent ? ' current' : '') + (unlocked ? '' : ' locked') + (lv.id % 10 === 0 ? ' boss' : '');
        b.textContent = lv.id;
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

  function renderHome() {
    const hr = new Date().getHours();
    const greet = hr < 12 ? 'Buenos días ☀️' : hr < 19 ? 'Buenas tardes ⚡' : 'Buenas noches 🌙';
    byId('greeting').textContent = `${greet} · Tu laboratorio offline`;

    const nextId = nextPendingLevel();
    const nextLv = getLevel(nextId);
    const btn = byId('continueBtn');
    btn.textContent = state.done.length ? `▶ Seguir en nivel ${nextId}` : '▶ Empezar misión de hoy (Nivel 1)';
    btn.onclick = () => openLevel(nextId);
    byId('continueHint').textContent = nextLv ? `${nextLv.title} · ~20 min` : '';

    const grid = byId('stageGrid');
    grid.innerHTML = '';
    for (const st of LAB.stages) {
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
    byId('home').classList.toggle('hidden', name !== 'home');
    byId('level').classList.toggle('hidden', name !== 'level');
    if (name === 'home') renderHome();
    renderSidebar();
  }

})();
