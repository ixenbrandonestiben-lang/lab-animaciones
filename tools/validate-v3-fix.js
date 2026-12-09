// Prueba de regresión v4: anti-victoria prematura, Código Limpio obligatorio, Escáner 0 falsos positivos, Vocabulario y Explicador en 300 niveles.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const ctx = {
  window: {},
  LAB: {
    worlds: [], stages: [], levels: [],
    addWorlds(w) { this.worlds.push(...w); },
    addStages(s) { this.stages.push(...s); },
    addLevels(l) { this.levels.push(...l); },
  },
};
ctx.window = ctx;

vm.runInNewContext(fs.readFileSync(path.join(root, 'app/levels/worlds.js'), 'utf8'), ctx);
vm.runInNewContext(fs.readFileSync(path.join(root, 'app/levels/stages.js'), 'utf8'), ctx);
for (let i = 1; i <= 30; i++) {
  const f = path.join(root, `app/levels/stage-${String(i).padStart(2, '0')}.js`);
  vm.runInNewContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f });
}
vm.runInNewContext(fs.readFileSync(path.join(root, 'app/game/vocab-data.js'), 'utf8'), ctx);
vm.runInNewContext(fs.readFileSync(path.join(root, 'app/game/ghost-code.js'), 'utf8'), ctx);
vm.runInNewContext(fs.readFileSync(path.join(root, 'app/game/validator.js'), 'utf8'), ctx);
vm.runInNewContext(fs.readFileSync(path.join(root, 'app/game/scanner.js'), 'utf8'), ctx);
vm.runInNewContext(fs.readFileSync(path.join(root, 'app/game/explainer.js'), 'utf8'), ctx);
vm.runInNewContext(fs.readFileSync(path.join(root, 'app/game/steps-generator.js'), 'utf8'), ctx);

const levels = ctx.LAB.levels.sort((a, b) => a.id - b.id);
const v = ctx.LAB.validator;
const sc = ctx.LAB.scanner;
const g = ctx.LAB.ghost;
const ex = ctx.LAB.explainer;
const st = ctx.LAB.steps;

let errs = 0;
const fail = msg => { console.log('✗', msg); errs++; };

for (const lv of levels) {
  const tier = g.getDifficulty(lv.id).mode;
  const sol = st.levelSolution(lv);
  const plan = st.getGamePlan(lv);

  if (v.evaluateRound2Complete(lv, { html: '', css: '', js: '' }, tier, 0).allDone) {
    fail(`Nivel ${lv.id}: pasó con código vacío`);
  }

  const firstHtmlLine = (sol.html || '').split('\n')[0].slice(0, 6);
  if (firstHtmlLine && v.evaluateRound2Complete(lv, { html: firstHtmlLine, css: '', js: '' }, tier, 0).allDone) {
    fail(`Nivel ${lv.id}: pasó prematuramente con "${firstHtmlLine}"`);
  }

  if (sol.css.trim() || sol.js.trim()) {
    if (v.evaluateRound2Complete(lv, { html: sol.html, css: '', js: '' }, tier, 0).allDone) {
      fail(`Nivel ${lv.id}: pasó prematuramente solo con HTML`);
    }
  }

  if (lv.id <= 80 && sol.css.trim()) {
    const cssLines = sol.css.trim().split('\n');
    if (cssLines.length >= 3) {
      const almostCss = cssLines.slice(0, cssLines.length - 1).join('\n');
      if (v.evaluateRound2Complete(lv, { html: sol.html, css: almostCss, js: sol.js }, tier, 0).allDone) {
        fail(`Nivel ${lv.id}: pasó prematuramente faltando la última línea de CSS`);
      }
      const midCut = [cssLines[0], cssLines[cssLines.length - 1]].join('\n');
      if (cssLines.length >= 4 && v.evaluateRound2Complete(lv, { html: sol.html, css: midCut, js: sol.js }, tier, 0).allDone) {
        fail(`Nivel ${lv.id}: pasó prematuramente faltando propiedades intermedias`);
      }
    }
  }

  if (sol.css.trim()) {
    const brokenCss = sol.css.split('\n').slice(0, 2).join('\n').replace(/}/g, '');
    if (v.evaluateRound2Complete(lv, { html: sol.html, css: brokenCss, js: sol.js }, tier, 0).allDone) {
      fail(`Nivel ${lv.id}: pasó con CSS sin cerrar llave`);
    }
  }

  if (v.evaluateRound2Complete(lv, sol, tier, 1).allDone) {
    fail(`Nivel ${lv.id}: pasó aún con error en consola`);
  }

  const full = v.evaluateRound2Complete(lv, sol, tier, 0);
  if (!full.allDone) {
    fail(`Nivel ${lv.id} (${tier}): solución completa NO pasó -> ${full.statusBanner}`);
  }
  for (const lang of ['html', 'css', 'js']) {
    const d = sc.diagnoseTab(lang, sol[lang], sol[lang], tier, lv, '');
    if (!d.ok) {
      fail(`Nivel ${lv.id} scanner dio falso positivo en ${lang}: ${d.error.title} -> ${d.error.what}`);
    }
  }

  plan.round2.forEach((step, i) => {
    if (!step.test(sol)) fail(`Nivel ${lv.id} paso ${i + 1} falla con solución`);
  });

  const expl = ex.explainLevel(lv, sol);
  if (!expl.items || expl.items.length < 2) {
    fail(`Nivel ${lv.id}: explainer devolvió menos de 2 tarjetas`);
  }
  if (!expl.vocab || !expl.vocab.term) {
    fail(`Nivel ${lv.id}: explainer sin vocabulario de industria`);
  }
}

// Pruebas unitarias de errores de sintaxis y Código Limpio obligatorio
const lv1 = levels[0];
const lv71 = levels[70]; // Nv 71: width & height
const lv112 = levels[111]; // Nv 112 (antiguo 12)

const eHtml = sc.diagnoseTab('html', '<h1>Hola', '<h1>Hola</h1>', 'full', lv1, '');
if (eHtml.ok || !/h1/i.test(eHtml.error.title)) fail('Scanner falló detectando <h1> sin cerrar');

const eSemi = sc.diagnoseTab('css', '.caja {\n  width: 220px\n  height: 140px;\n}', lv112.solution.css, 'partial', lv112, '');
if (eSemi.ok || eSemi.error.line !== 1 || !/punto y coma/i.test(eSemi.error.title)) fail('Scanner falló detectando falta de ; en línea 2');

// Última propiedad antes de } sin ;
const eLastSemi = sc.diagnoseTab('css', '.caja {\n  width: 220px;\n  height: 140px\n}', '.caja {\n  width: 220px;\n  height: 140px;\n}', 'full', lv71, '');
if (eLastSemi.ok || eLastSemi.error.line !== 2 || !/punto y coma/i.test(eLastSemi.error.title)) {
  fail('Scanner falló detectando falta de ; en la última propiedad antes de }');
}

// CSS sin sangría de 2 espacios
const eNoIndentCss = sc.diagnoseTab('css', '.caja {\nwidth: 220px;\n  height: 140px;\n}', '.caja {\n  width: 220px;\n  height: 140px;\n}', 'full', lv71, '');
if (eNoIndentCss.ok || eNoIndentCss.error.line !== 1 || eNoIndentCss.error.category !== 'clean') {
  fail('Scanner/CleanCode falló rechazando CSS sin sangría');
}
if (v.evaluateRound2Complete(lv71, { html: lv71.html, css: '.caja {\nwidth: 220px;\n  height: 140px;\n}', js: '' }, 'full', 0).allDone) {
  fail('Validator permitió pasar CSS sin sangría de 2 espacios');
}

// Tabulación real \t
const eTab = sc.diagnoseTab('css', '.caja {\n\twidth: 220px;\n\theight: 140px;\n}', '.caja {\n  width: 220px;\n  height: 140px;\n}', 'full', lv71, '');
if (eTab.ok || eTab.error.category !== 'clean') fail('Scanner falló rechazando tabulación real \\t');

// Regla CSS compactada en 1 línea cuando la solución es multilínea
const eInlineCss = sc.diagnoseTab('css', '.caja { width: 220px; height: 140px; }', '.caja {\n  width: 220px;\n  height: 140px;\n}', 'partial', lv71, '');
if (eInlineCss.ok || eInlineCss.error.category !== 'clean') fail('Scanner falló rechazando regla CSS amontonada en una línea');

// HTML hijo sin sangría
const eIndentHtml = sc.diagnoseTab('html', '<div class="caja">\n<h2>Hola</h2>\n</div>', '<div class="caja">\n  <h2>Hola</h2>\n</div>', 'full', lv1, '');
if (eIndentHtml.ok || eIndentHtml.error.line !== 1 || eIndentHtml.error.category !== 'clean') {
  fail('Scanner falló rechazando HTML hijo sin sangría de 2 espacios');
}

const eTypo = sc.diagnoseTab('css', '.caja {\n  widht: 220px;\n  height: 140px;\n}', lv112.solution.css, 'partial', lv112, '');
if (eTypo.ok || eTypo.error.line !== 1 || !/width/i.test(eTypo.error.fix)) fail('Scanner falló detectando typo widht -> width');

const eJs = sc.diagnoseTab('js', 'const x = (;\n', 'const x = 1;', 'master', lv1, '');
if (eJs.ok || !/sintaxis/i.test(eJs.error.title)) fail('Scanner falló detectando SyntaxError JS');

if (errs) {
  console.log(`\n${errs} error(es) encontrados`);
  process.exit(1);
}
console.log(`✓ Validación 100% calco + Código Limpio obligatorio + Escáner (0 falsos positivos) + Vocabulario + Explicador OK en los ${levels.length} niveles`);
