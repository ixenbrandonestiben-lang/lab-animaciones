// Validador integral v5: 300 niveles en Modo Aventura y Modo Pro, Mascota Bit, Camino Visual Duolingo,
// Fichas Magnéticas, Completa el Hueco, Caza el Bug, Symbol Bar, Aislamiento de Pestañas y Código Limpio.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');

function makeMockEl(tag = 'div') {
  const cls = new Set();
  const children = [];
  const attrs = {};
  const el = {
    tagName: tag.toUpperCase(),
    id: '',
    className: '',
    innerHTML: '',
    textContent: '',
    style: { setProperty() {} },
    dataset: {},
    children,
    classList: {
      add(...c) { c.forEach(x => cls.add(x)); },
      remove(...c) { c.forEach(x => cls.delete(x)); },
      toggle(c, f) {
        const has = cls.has(c);
        const on = f === undefined ? !has : Boolean(f);
        if (on) cls.add(c); else cls.delete(c);
        return on;
      },
      contains(c) { return cls.has(c); },
    },
    setAttribute(k, v) { attrs[k] = String(v); },
    getAttribute(k) { return attrs[k] || null; },
    appendChild(child) { children.push(child); return child; },
    querySelector() { return null; },
    querySelectorAll() { return []; },
    addEventListener() {},
    removeEventListener() {},
    scrollIntoView() {},
  };
  return el;
}

const headEl = makeMockEl('head');
const ctx = {
  window: {},
  console,
  setTimeout,
  clearTimeout,
  requestAnimationFrame() { return 0; },
  addEventListener() {},
  removeEventListener() {},
  document: {
    head: headEl,
    body: makeMockEl('body'),
    getElementById() { return null; },
    querySelector() { return null; },
    querySelectorAll() { return []; },
    createElement(tag) { return makeMockEl(tag); },
  },
  LAB: {
    worlds: [], stages: [], levels: [],
    addWorlds(w) { this.worlds.push(...w); },
    addStages(s) { this.stages.push(...s); },
    addLevels(l) { this.levels.push(...l); },
  },
};
ctx.window = ctx;
ctx.window.document = ctx.document;

const scripts = [
  'app/levels/worlds.js',
  'app/levels/stages.js',
  ...Array.from({ length: 30 }, (_, i) => `app/levels/stage-${String(i + 1).padStart(2, '0')}.js`),
  'app/game/vocab-data.js',
  'app/game/ghost-code.js',
  'app/game/validator.js',
  'app/game/scanner.js',
  'app/game/explainer.js',
  'app/game/steps-generator.js',
  'app/game/mascot.js',
  'app/game/onboarding.js',
  'app/game/path-map.js',
  'app/game/symbol-bar.js',
  'app/game/tiles-ui.js',
  'app/game/bug-hunter.js',
  'app/game/quest-engine.js',
];

for (const rel of scripts) {
  const full = path.join(root, rel);
  vm.runInNewContext(fs.readFileSync(full, 'utf8'), ctx, { filename: full });
}

const levels = ctx.LAB.levels.slice().sort((a, b) => a.id - b.id);
const v = ctx.LAB.validator;
const sc = ctx.LAB.scanner;
const g = ctx.LAB.ghost;
const st = ctx.LAB.steps;
const q = ctx.LAB.quest;
const tiles = ctx.LAB.tiles;
const bh = ctx.LAB.bugHunter;
const mascot = ctx.LAB.mascot;
const onboarding = ctx.LAB.onboarding;
const pathMap = ctx.LAB.pathMap;
const symBar = ctx.LAB.symbolBar;

let errs = 0;
const fail = msg => {
  console.log('✗', msg);
  errs++;
};

// 1. Verificar Mascota Bit
for (const mood of ['idle', 'happy', 'thinking', 'oops', 'celebrate', 'speaking']) {
  const svg = mascot.renderSvg(mood, 64);
  if (!svg.includes('<svg') || svg.includes('xmlns=') || svg.includes('http://') || svg.includes('https://')) {
    fail(`Mascota Bit mood "${mood}" generó SVG inválido o con URL/xmlns prohibido.`);
  }
}

// 2. Verificar Onboarding
const homeTour = onboarding.buildDefaultHomeTour();
const lvTour = onboarding.buildDefaultLevelTour();
if (!Array.isArray(homeTour) || homeTour.length < 3) fail('Home tour tiene menos de 3 pasos.');
if (!Array.isArray(lvTour) || lvTour.length < 3) fail('Level tour tiene menos de 3 pasos.');

// 3. Verificar Camino Visual Duolingo
function collectHtml(node) {
  if (!node) return '';
  let out = node.innerHTML || '';
  if (Array.isArray(node.children)) {
    for (const ch of node.children) out += '\n' + collectHtml(ch);
  }
  return out;
}

const mapHost = makeMockEl('div');
const w1 = ctx.LAB.worlds[0];
const w1Stages = ctx.LAB.stages.filter(s => w1.stages.includes(s.id));
const w1Levels = levels.filter(l => w1.stages.includes(l.stage));
pathMap.render(mapHost, {
  world: w1,
  stages: w1Stages,
  levels: w1Levels,
  state: { done: [1, 2, 3, 4, 5], stars: { 1: 2 }, chestsOpened: [], opts: {} },
  activeLevelId: 6,
});
const mapHtml = collectHtml(mapHost);
const nodeCount = (mapHtml.match(/class="path-node(?=["\s])/g) || []).length;
const chestCount = (mapHtml.match(/class="path-chest(?=["\s])/g) || []).length;
if (nodeCount !== w1Levels.length) fail(`Path map mundo 1 renderizó ${nodeCount} nodos, esperaba ${w1Levels.length}`);
if (chestCount < 2) fail(`Path map mundo 1 renderizó pocos cofres: ${chestCount}`);
if (!mapHtml.includes('node-mascot') && !mapHtml.includes('bit-mascot') && !mapHtml.includes('path-mascot')) {
  fail('Path map no montó a Bit en el nodo activo.');
}

// 4. Verificar Symbol Bar
for (const lang of ['html', 'css', 'js']) {
  const keys = symBar.getButtonsForLang ? symBar.getButtonsForLang(lang) : null;
  if (!keys || keys.length < 5) fail(`Symbol Bar tiene pocas teclas para ${lang}`);
}

// 5. Verificar los 300 niveles en Adventure + Pro
let advTilesCount = 0;
let advExploreCount = 0;

for (const lv of levels) {
  const targetLangs = q.getTargetLangs(lv);
  if (!Array.isArray(targetLangs) || targetLangs.length === 0) {
    fail(`Nivel ${lv.id}: getTargetLangs vacío.`);
    continue;
  }

  const advPlan = q.buildQuestPlan(lv, 'adventure');
  const proPlan = q.buildQuestPlan(lv, 'pro');

  for (const [modeName, plan] of [['adventure', advPlan], ['pro', proPlan]]) {
    if (!Array.isArray(plan) || plan.length !== 4) {
      fail(`Nivel ${lv.id} (${modeName}): el plan debe tener exactamente 4 pasos, tiene ${plan?.length}`);
      continue;
    }
    if (plan[1].type !== 'fill') fail(`Nivel ${lv.id} (${modeName}): paso 2 debe ser "fill"`);
    if (plan[2].type !== 'bughunt') fail(`Nivel ${lv.id} (${modeName}): paso 3 debe ser "bughunt"`);
    if (plan[3].type !== 'build') fail(`Nivel ${lv.id} (${modeName}): paso 4 debe ser "build"`);
  }

  if (advPlan[0].type === 'tiles') advTilesCount++;
  else if (advPlan[0].type === 'explore') advExploreCount++;
  else fail(`Nivel ${lv.id} (adventure): paso 1 inesperado "${advPlan[0].type}"`);

  // Verificar Fichas, Fill y Caza el Bug
  const primaryLang = q.getPrimaryLang(lv);
  const tCh = tiles.generateTileChallenge(lv, primaryLang, 'adventure');
  if (!tCh || !Array.isArray(tCh.tokens) || tCh.tokens.length === 0 || !Array.isArray(tCh.answerIndices) || tCh.answerIndices.length === 0) {
    fail(`Nivel ${lv.id}: generateTileChallenge no generó bloques.`);
  }

  const fCh = tiles.generateFillChallenge(lv, primaryLang);
  if (!fCh || !Array.isArray(fCh.blanks) || fCh.blanks.length === 0 || !fCh.templateCode || !fCh.templateCode.includes('___')) {
    fail(`Nivel ${lv.id}: generateFillChallenge no generó huecos válidos.`);
  }

  const bCh = bh.createBugChallenge(lv, primaryLang);
  if (!bCh || !bCh.buggyCode || bCh.buggyCode === bCh.fixedCode || !Array.isArray(bCh.repairChoices) || bCh.repairChoices.length < 2) {
    fail(`Nivel ${lv.id}: createBugChallenge no generó bug determinista válido.`);
  }

  // Verificar validación aislada por pestañas
  const sol = st.levelSolution(lv);
  const bg = q.getBackgroundCode(lv, { forBuild: true });
  const tier = g.getDifficulty(lv.id).mode;

  // Construir payload aislado: solución en targetLangs, background en las demás
  const isolatedCode = {
    html: targetLangs.includes('html') ? sol.html : (bg.html || ''),
    css: targetLangs.includes('css') ? sol.css : (bg.css || ''),
    js: targetLangs.includes('js') ? sol.js : (bg.js || ''),
  };

  if (v.evaluateRound2Complete(lv, { html: '', css: '', js: '' }, tier, 0, { targetLangs, enforceCleanCode: false }).allDone) {
    fail(`Nivel ${lv.id}: pasó aislado con código vacío.`);
  }

  const advEval = v.evaluateRound2Complete(lv, isolatedCode, tier, 0, {
    targetLangs,
    enforceCleanCode: lv.id > 10,
  });
  if (!advEval.allDone) {
    fail(`Nivel ${lv.id}: solución aislada falló en Modo Aventura: ${advEval.summary}`);
  }

  const proEval = v.evaluateRound2Complete(lv, isolatedCode, tier, 0, {
    targetLangs,
    enforceCleanCode: true,
  });
  if (!proEval.allDone) {
    fail(`Nivel ${lv.id}: solución aislada falló en Modo Pro: ${proEval.summary}`);
  }

  // Verificar escáner sin falsos positivos en targetLangs (Ronda 2 y Ronda 3 Sin Red)
  for (const lang of targetLangs) {
    if ((isolatedCode[lang] || '').trim()) {
      const diag = sc.diagnoseTab(lang, isolatedCode[lang], sol[lang], tier, lv, '', { enforceCleanCode: true });
      if (diag && !diag.ok) {
        const err = diag.error || {};
        fail(`Nivel ${lv.id} (${lang}): falso positivo de escáner: L${(err.line ?? 0) + 1} ${err.title || ''}`);
      }
    }
  }

  // Verificar aislamiento Ronda 3 Sin Red (fondo en pestañas bloqueadas, objetivo en blanco -> solución)
  const bgR3 = q.getBackgroundCode(lv, { forBuild: false });
  const r3Code = {
    html: targetLangs.includes('html') ? sol.html : (bgR3.html || ''),
    css: targetLangs.includes('css') ? sol.css : (bgR3.css || ''),
    js: targetLangs.includes('js') ? sol.js : (bgR3.js || ''),
  };
  const r3ChecksOk = (lv.checks || []).every(ch => st.testRegex(r3Code, ch));
  const r3SynOk = targetLangs.every(k => (
    k === 'html' ? v.checkHtmlSyntax(r3Code.html)
      : k === 'css' ? v.checkCssSyntax(r3Code.css)
      : v.checkJsSyntax(r3Code.js)
  ).ok);
  const r3CleanOk = targetLangs.every(k => v.checkCleanCode(k, r3Code[k] || '', sol[k] || '').ok);
  const r3ScanOk = targetLangs.every(k => sc.diagnoseTab(k, r3Code[k] || '', sol[k] || '', tier, lv, '', { enforceCleanCode: true, skipCalcoMatch: true }).ok);
  if (!r3ChecksOk || !r3SynOk || !r3CleanOk || !r3ScanOk) {
    fail(`Nivel ${lv.id}: falló validación aislada de Ronda 3 (checks=${r3ChecksOk}, syn=${r3SynOk}, clean=${r3CleanOk}, scan=${r3ScanOk}).`);
  }
}

// 6. Pruebas puntuales clave de aislamiento y flexibilidad Aventura Nv 1..10 y Ronda 3
const lv1 = levels[0];
if (!v.evaluateRound2Complete(lv1, { html: '<h1>Estudio Arcade</h1>', css: '', js: '' }, 'ghost', 0, { targetLangs: ['html'], enforceCleanCode: false }).allDone) {
  fail('Nivel 1 debe pasar SOLO con HTML en targetLangs:["html"] aunque CSS esté vacío.');
}
const lv1R3Custom = sc.diagnoseTab('html', '<h1>Mi Juego</h1>', st.levelSolution(lv1).html, 'full', lv1, '', { enforceCleanCode: false, skipCalcoMatch: true });
if (!lv1R3Custom.ok || !(lv1.checks || []).every(ch => st.testRegex({ html: '<h1>Mi Juego</h1>', css: q.getBackgroundCode(lv1).css, js: '' }, ch))) {
  fail('Nivel 1 Ronda 3 debe aceptar HTML propio válido sin exigir el texto exacto del calco ni editar CSS.');
}
const lv1R3Empty = sc.diagnoseTab('html', '', st.levelSolution(lv1).html, 'full', lv1, '', { enforceCleanCode: false, skipCalcoMatch: true });
if (lv1R3Empty.ok) {
  fail('Nivel 1 Ronda 3 debe rechazar HTML vacío aunque el CSS de fondo esté presente.');
}

const lv51 = levels.find(x => x.id === 51);
if (lv51) {
  const tl51 = q.getTargetLangs(lv51);
  const bg51 = q.getBackgroundCode(lv51, { forBuild: true });
  const sol51 = st.levelSolution(lv51);
  const isolated51 = {
    html: tl51.includes('html') ? sol51.html : bg51.html,
    css: tl51.includes('css') ? sol51.css : bg51.css,
    js: tl51.includes('js') ? sol51.js : bg51.js,
  };
  if (!v.evaluateRound2Complete(lv51, isolated51, g.getDifficulty(51).mode, 0, { targetLangs: tl51, enforceCleanCode: true }).allDone) {
    fail('Nivel 51 falló prueba puntual aislada.');
  }
  const bg51R3 = q.getBackgroundCode(lv51, { forBuild: false });
  const r3_51 = {
    html: tl51.includes('html') ? sol51.html : (bg51R3.html || ''),
    css: tl51.includes('css') ? sol51.css : (bg51R3.css || ''),
    js: tl51.includes('js') ? sol51.js : (bg51R3.js || ''),
  };
  const r3_51_scan = tl51.every(k => sc.diagnoseTab(k, r3_51[k], sol51[k], g.getDifficulty(51).mode, lv51, '', { enforceCleanCode: true, skipCalcoMatch: true }).ok);
  const r3_51_checks = (lv51.checks || []).every(ch => st.testRegex(r3_51, ch));
  if (!r3_51_scan || !r3_51_checks) {
    fail('Nivel 51 Ronda 3 falló validación aislada (solo CSS + HTML de fondo).');
  }
}

// Verificar que Modo Pro sí exige sangría limpia en Nv 3 y Aventura Nv 3 permite tolerancia
const lv3 = levels.find(x => x.id === 3);
if (lv3 && (lv3.solution?.html || lv3.html || '').includes('\n')) {
  const sol3 = st.levelSolution(lv3);
  const unindented = sol3.html.split('\n').map(l => l.trim()).join('\n');
  const proDirty = v.evaluateRound2Complete(lv3, { html: unindented, css: sol3.css, js: sol3.js }, 'ghost', 0, { targetLangs: q.getTargetLangs(lv3), enforceCleanCode: true });
  if (proDirty.cleanOk) {
    fail('Modo Pro en Nivel 3 debería detectar falta de sangría en HTML multilínea.');
  }
}

if (errs === 0) {
  console.log(`✓ v5 VALIDADO: Mascota Bit SVG (6 moods), Onboarding (Home+Level), PathMap (${nodeCount} nodos M1, ${chestCount} cofres), SymbolBar (HTML/CSS/JS)`);
  console.log(`✓ 300 niveles v5 OK (Aventura Paso 1: ${advTilesCount} Fichas + ${advExploreCount} Antes/Meta) | Aislamiento 100% | Escáner 0 falsos positivos.`);
} else {
  console.error(`\nTotal errores v5: ${errs}`);
  process.exit(1);
}
