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

  // ---------- CodeMirror Editor ----------
  let cm = null;
  let activeLang = 'css';
  let currentLevel = null;
  let workingCode = { html: '', css: '', js: '' };
  let suppressChange = false;
  let runDebounce = null;
  let prevCheckPass = [];

  const CM_MODES = { html: 'htmlmixed', css: 'css', js: 'javascript' };

  function initEditor() {
    cm = CodeMirror(byId('editorHost'), {
      value: '',
      mode: 'css',
      theme: 'material-darker',
      lineNumbers: true,
      tabSize: 2,
      indentUnit: 2,
      lineWrapping: true,
      autoCloseBrackets: true,
      autoCloseTags: true,
      matchBrackets: true,
      styleActiveLine: true,
      extraKeys: {
        'Ctrl-Enter': () => runPreview(true),
        'Cmd-Enter': () => runPreview(true),
      },
    });
    cm.on('change', () => {
      if (suppressChange || !currentLevel) return;
      workingCode[activeLang] = cm.getValue();
      state.code[currentLevel.id] = { ...workingCode };
      save();
      evaluateChecks(true);
      if (byId('autoRun').checked) {
        clearTimeout(runDebounce);
        runDebounce = setTimeout(() => runPreview(false), 380);
      }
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
    setTimeout(() => cm.refresh(), 10);
  }

  function setLessonTab(tab) {
    $$('#lessonTabs button[data-tab]').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
    $$('.lesson-body .pane').forEach(p => p.classList.toggle('active', p.dataset.pane === tab));
  }

  // ---------- Vista Previa en iframe ----------
  const BASE_PREVIEW_CSS = `*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:#11131a;color:#e8e8f0;font-family:system-ui,-apple-system,sans-serif}`;

  const BASE_HREF = new URL('./', window.location.href).href;

  function buildSrcdoc(level, code) {
    const libs = (level.libs || []).map(k => VENDOR_PATHS[k]).filter(Boolean);
    const libTags = libs.map(p => `<script src="${BASE_HREF}${p}"></script>`).join('\n');
    const safeJs = (code.js || '').replace(/<\/script>/gi, '<\\/script>');
    const safeCss = (code.css || '').replace(/<\/style>/gi, '<\\/style>');
    return `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<base href="${BASE_HREF}">
<style>${BASE_PREVIEW_CSS}</style>
<style>${safeCss}</style>
</head>
<body>
${code.html || ''}
<script>
(function(){
  const send = (kind, msg) => parent.postMessage({ type: 'lab-console', kind, msg: String(msg) }, '*');
  window.addEventListener('error', e => send('err', e.message + (e.lineno ? ' (línea ' + e.lineno + ')' : '')));
  window.addEventListener('unhandledrejection', e => send('err', e.reason));
  const origLog = console.log;
  console.log = function(...args){
    send('log', args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' '));
    origLog.apply(console, args);
  };
})();
</script>
${libTags}
<script>
try {
${safeJs}
} catch (err) {
  parent.postMessage({ type: 'lab-console', kind: 'err', msg: err && err.message ? err.message : String(err) }, '*');
}
</script>
</body>
</html>`;
  }

  function runPreview(clearConsole = true) {
    if (!currentLevel) return;
    if (clearConsole) byId('console').innerHTML = '';
    const frame = byId('frame');
    frame.srcdoc = buildSrcdoc(currentLevel, workingCode);
  }

  window.addEventListener('message', e => {
    if (!e.data || e.data.type !== 'lab-console') return;
    const con = byId('console');
    const line = document.createElement('div');
    line.className = e.data.kind === 'err' ? 'err' : 'log';
    line.textContent = (e.data.kind === 'err' ? '⚠ ' : '› ') + e.data.msg;
    con.appendChild(line);
    con.scrollTop = con.scrollHeight;
  });

  // ---------- Verificador de misión ----------
  function testCheck(ch, code) {
    try {
      const ok = new RegExp(ch.re, ch.flags ?? 'i').test(code[ch.in] || '');
      return ch.not ? !ok : ok;
    } catch {
      return false;
    }
  }

  function evaluateChecks(allowCelebrate) {
    if (!currentLevel) return;
    const checks = currentLevel.checks || [];
    const results = checks.map(ch => testCheck(ch, workingCode));
    const list = byId('lvChecks');
    const items = $$('li', list);

    results.forEach((ok, i) => {
      if (items[i]) {
        items[i].classList.toggle('ok', ok);
        items[i].querySelector('.ic').textContent = ok ? '✓' : '·';
      }
      if (allowCelebrate && ok && !prevCheckPass[i]) sfxCheck();
    });
    prevCheckPass = results;

    if (allowCelebrate && results.length && results.every(Boolean)) {
      if (!state.done.includes(currentLevel.id)) {
        state.done.push(currentLevel.id);
        const xpGain = currentLevel.id % 10 === 0 ? 200 : 100;
        state.xp += xpGain;
        touchStreak();
        save();
        renderSidebar();
        showWinModal(xpGain);
      }
    }
  }

  function showWinModal(xpGain) {
    sfxWin();
    const isBoss = currentLevel.id % 10 === 0;
    byId('winEmoji').textContent = isBoss ? '👑' : '🏆';
    byId('winTitle').textContent = isBoss ? `¡JEFE ${currentLevel.id} derrotado!` : `¡Nivel ${currentLevel.id} superado!`;
    byId('winText').textContent = WIN_QUOTES[currentLevel.id % WIN_QUOTES.length];
    byId('winXP').textContent = `+${xpGain} XP`;

    const nextLv = getLevel(currentLevel.id + 1);
    const nextBtn = byId('winNext');
    nextBtn.textContent = nextLv ? `Siguiente: Nivel ${nextLv.id} →` : 'Volver al inicio';
    nextBtn.onclick = () => {
      byId('winModal').classList.add('hidden');
      if (nextLv) openLevel(nextLv.id); else showView('home');
    };

    // Confetti
    const burst = byId('burst');
    burst.innerHTML = '';
    const colors = ['#22d3ee', '#a78bfa', '#f472b6', '#34d399', '#fbbf24', '#fb923c'];
    for (let i = 0; i < 32; i++) {
      const p = document.createElement('i');
      const ang = (Math.PI * 2 * i) / 32 + (Math.random() - 0.5) * 0.3;
      const dist = 90 + Math.random() * 140;
      p.style.background = colors[i % colors.length];
      p.style.setProperty('--dx', `${Math.cos(ang) * dist}px`);
      p.style.setProperty('--dy', `${Math.sin(ang) * dist - 40}px`);
      p.style.setProperty('--r', `${Math.round(Math.random() * 540 - 270)}deg`);
      burst.appendChild(p);
    }

    byId('winModal').classList.remove('hidden');
  }

  // ---------- Abrir nivel ----------
  function defaultTabForLevel(lv) {
    const chIn = lv.checks?.[0]?.in;
    if (chIn) return chIn;
    if (lv.js && lv.js.trim()) return 'js';
    return 'css';
  }

  function openLevel(id) {
    const lv = getLevel(id);
    if (!lv) return;
    currentLevel = lv;
    state.lastLevel = id;
    state.openStage = lv.stage;
    save();

    const st = getStage(lv.stage);
    document.documentElement.style.setProperty('--stage', st ? st.color : '#22d3ee');

    byId('lvStage').textContent = `Etapa ${lv.stage} · Nivel ${lv.id}/100`;
    byId('lvTitle').textContent = lv.title;
    byId('lvHook').textContent = lv.hook;
    byId('lvConcept').innerHTML = (lv.concept || []).map(p => `<p>${p}</p>`).join('');
    byId('lvAnalogy').innerHTML = lv.analogy || '';
    byId('lvObserve').innerHTML = (lv.observe || []).map(o => `<li>${o}</li>`).join('');
    byId('lvMission').innerHTML = lv.mission || '';
    byId('lvSteps').innerHTML = (lv.steps || []).map(s => `<li>${s}</li>`).join('');
    byId('lvSteps').classList.toggle('hidden', !(lv.steps && lv.steps.length));
    byId('lvGolden').innerHTML = lv.goldenRule || '';

    // Checks
    byId('lvChecks').innerHTML = (lv.checks || []).map(c =>
      `<li><span class="ic">·</span><span>${c.hint}</span></li>`
    ).join('');

    // Retos anti-aburrimiento
    const doneCh = new Set(state.challenges[lv.id] || []);
    const chList = byId('lvChallenges');
    chList.innerHTML = '';
    (lv.challenges || []).forEach((text, idx) => {
      const li = document.createElement('li');
      const lab = document.createElement('label');
      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.checked = doneCh.has(idx);
      cb.addEventListener('change', () => {
        const arr = new Set(state.challenges[lv.id] || []);
        if (cb.checked) {
          if (!arr.has(idx)) {
            arr.add(idx);
            state.xp += 25;
            sfxCheck();
            toast('+25 XP por reto completado 🔥');
          }
        } else {
          arr.delete(idx);
          state.xp = Math.max(0, state.xp - 25);
        }
        state.challenges[lv.id] = [...arr];
        save();
        renderStats();
      });
      const sp = document.createElement('span');
      sp.innerHTML = text;
      lab.append(cb, sp);
      li.appendChild(lab);
      chList.appendChild(li);
    });

    // Código guardado o inicial
    const saved = state.code[lv.id];
    workingCode = saved
      ? { html: saved.html ?? lv.html, css: saved.css ?? lv.css, js: saved.js ?? lv.js }
      : { html: lv.html, css: lv.css, js: lv.js };

    // Marcar pestañas con punto si tienen código
    $$('#codeTabs button[data-code]').forEach(b => {
      const k = b.dataset.code;
      const has = Boolean((workingCode[k] || '').trim());
      b.textContent = k.toUpperCase() + (has ? '' : '');
    });

    prevCheckPass = (lv.checks || []).map(ch => testCheck(ch, workingCode));
    showView('level');
    setLessonTab('learn');
    setCodeTab(defaultTabForLevel(lv));
    evaluateChecks(false);
    runPreview(true);

    byId('prevBtn').disabled = !getLevel(id - 1);
    byId('nextBtn').disabled = !getLevel(id + 1) || !isUnlocked(id + 1);
  }

  // ---------- Sprint Timer (5 min mirar + 15 min romper) ----------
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
      phaseEl.textContent = `Sprint de ${Math.round(total / 60)} min`;
      timeEl.textContent = `${Math.round(observe / 60)} mirar + ${Math.round((total - observe) / 60)} romper`;
      iconEl.textContent = '▶';
      return;
    }

    const frac = Math.min(1, sprintElapsed / total);
    ring.style.strokeDashoffset = (RING_LEN * (1 - frac)).toFixed(2);
    iconEl.textContent = sprintRunning ? '⏸' : '▶';

    if (sprintElapsed < observe) {
      wrap.classList.add('observe');
      wrap.classList.remove('break');
      phaseEl.textContent = '👀 Fase MIRAR';
      timeEl.textContent = `${formatMMSS(observe - sprintElapsed)} para tocar código`;
    } else {
      wrap.classList.remove('observe');
      wrap.classList.add('break');
      phaseEl.textContent = '🔨 Fase ROMPER';
      timeEl.textContent = `${formatMMSS(total - sprintElapsed)} restantes`;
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
        setLessonTab('mission');
        toast('🔨 ¡Tiempo de ROMPER código! Pasa a la misión.');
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
          'Cumpliste tus 20 minutos antes de que llegue el aburrimiento. Cierra la app y deja que tu cerebro consolide lo que moviste hoy. Mañana vuelves con ganas.',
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
  function bindEvents() {
    byId('goHome').onclick = () => showView('home');
    byId('sprintBtn').onclick = toggleSprint;
    byId('runBtn').onclick = () => runPreview(true);
    byId('replayBtn').onclick = () => runPreview(true);

    byId('fullBtn').onclick = () => {
      const w = byId('frameWrap');
      w.classList.toggle('full');
      if (w.classList.contains('full')) toast('Pulsa Esc para salir de pantalla completa');
    };

    byId('prevBtn').onclick = () => { if (currentLevel && currentLevel.id > 1) openLevel(currentLevel.id - 1); };
    byId('nextBtn').onclick = () => {
      if (currentLevel && isUnlocked(currentLevel.id + 1)) openLevel(currentLevel.id + 1);
    };

    $$('#lessonTabs button[data-tab]').forEach(b => b.onclick = () => setLessonTab(b.dataset.tab));
    $$('#codeTabs button[data-code]').forEach(b => b.onclick = () => setCodeTab(b.dataset.code));
    $$('[data-goto]').forEach(b => b.onclick = () => setLessonTab(b.dataset.goto));

    byId('resetCode').onclick = () => {
      if (!currentLevel) return;
      workingCode = { html: currentLevel.html, css: currentLevel.css, js: currentLevel.js };
      delete state.code[currentLevel.id];
      save();
      setCodeTab(activeLang);
      evaluateChecks(false);
      runPreview(true);
      toast('Código reiniciado al punto de partida.');
    };

    byId('showSolution').onclick = () => {
      if (!currentLevel || !currentLevel.solution) return;
      workingCode = {
        html: currentLevel.solution.html ?? currentLevel.html,
        css: currentLevel.solution.css ?? currentLevel.css,
        js: currentLevel.solution.js ?? currentLevel.js,
      };
      state.code[currentLevel.id] = { ...workingCode };
      save();
      setCodeTab(activeLang);
      evaluateChecks(false);
      runPreview(true);
      toast('Solución cargada. ¡Ahora rómpela para entenderla!');
    };

    byId('winStay').onclick = () => byId('winModal').classList.add('hidden');

    // Ajustes
    byId('openSettings').onclick = () => {
      byId('optUnlock').checked = Boolean(state.opts.unlock);
      byId('optSound').checked = state.opts.sound !== false;
      byId('optSprint').value = String(state.opts.sprintMin || 20);
      byId('settingsModal').classList.remove('hidden');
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
      if (!confirm('¿Seguro que quieres borrar todo tu progreso y código guardado?')) return;
      localStorage.removeItem(STORAGE_KEY);
      state = defaultState();
      byId('settingsModal').classList.add('hidden');
      showView('home');
      toast('Progreso reiniciado.');
    };

    $$('[data-close]').forEach(b => b.onclick = () => b.closest('.modal').classList.add('hidden'));
    $$('.modal').forEach(m => m.addEventListener('click', e => { if (e.target === m) m.classList.add('hidden'); }));

    // Atajos de teclado
    window.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        byId('frameWrap').classList.remove('full');
        $$('.modal').forEach(m => m.classList.add('hidden'));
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
  initEditor();
  bindEvents();
  updateSprintUI();
  showView('home');
})();
