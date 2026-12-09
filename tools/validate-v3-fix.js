// Prueba de regresion: anti-victoria prematura (incluyendo casi-terminado), escaner linea por linea y explicador en los 200 niveles.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const ctx = {
  window: {},
  LAB: { stages: [], levels: [], addStages(s) { this.stages.push(...s); }, addLevels(l) { this.levels.push(...l); } },
};
ctx.window = ctx;

vm.runInNewContext(fs.readFileSync(path.join(root, 'app/levels/stages.js'), 'utf8'), ctx);
for (let i = 1; i <= 20; i++) {
  const f = path.join(root, `app/levels/stage-${String(i).padStart(2, '0')}.js`);
  vm.runInNewContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f });
}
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

  // 1. Vacio nunca pasa
  if (v.evaluateRound2Complete(lv, { html: '', css: '', js: '' }, tier, 0).allDone) {
    fail(`Nivel ${lv.id}: paso con codigo vacio`);
  }

  // 2. Solo 1 palabra / 1ra linea parcial de HTML nunca pasa
  const firstHtmlLine = (sol.html || '').split('\n')[0].slice(0, 6);
  if (v.evaluateRound2Complete(lv, { html: firstHtmlLine, css: '', js: '' }, tier, 0).allDone) {
    fail(`Nivel ${lv.id}: paso prematuramente con "${firstHtmlLine}"`);
  }

  // 3. HTML completo sin CSS/JS requerido nunca pasa
  if (sol.css.trim() || sol.js.trim()) {
    if (v.evaluateRound2Complete(lv, { html: sol.html, css: '', js: '' }, tier, 0).allDone) {
      fail(`Nivel ${lv.id}: paso prematuramente solo con HTML`);
    }
  }

  // 4. En Calco Completo (1-40), si falta la ultima linea de CSS o ultimos chars del calco, NO pasa
  if (lv.id <= 40 && sol.css.trim()) {
    const cssLines = sol.css.trim().split('\n');
    if (cssLines.length >= 3) {
      const almostCss = cssLines.slice(0, cssLines.length - 1).join('\n');
      if (v.evaluateRound2Complete(lv, { html: sol.html, css: almostCss, js: sol.js }, tier, 0).allDone) {
        fail(`Nivel ${lv.id}: paso prematuramente faltando la ultima linea de CSS`);
      }
      // Si falta una propiedad del medio pero mantiene } al final, tampoco pasa
      const midCut = [cssLines[0], cssLines[cssLines.length - 1]].join('\n');
      if (cssLines.length >= 4 && v.evaluateRound2Complete(lv, { html: sol.html, css: midCut, js: sol.js }, tier, 0).allDone) {
        fail(`Nivel ${lv.id}: paso prematuramente faltando propiedades intermedias`);
      }
    }
  }

  // 5. CSS con llave abierta sin cerrar nunca pasa
  if (sol.css.trim()) {
    const brokenCss = sol.css.split('\n').slice(0, 2).join('\n').replace(/}/g, '');
    if (v.evaluateRound2Complete(lv, { html: sol.html, css: brokenCss, js: sol.js }, tier, 0).allDone) {
      fail(`Nivel ${lv.id}: paso con CSS sin cerrar llave`);
    }
  }

  // 6. Error de consola bloquea victoria
  if (v.evaluateRound2Complete(lv, sol, tier, 1).allDone) {
    fail(`Nivel ${lv.id}: paso aun con error en consola`);
  }

  // 7. Solucion completa SIEMPRE pasa validator + scanner.diagnoseTab en todas las pestanas
  const full = v.evaluateRound2Complete(lv, sol, tier, 0);
  if (!full.allDone) {
    fail(`Nivel ${lv.id} (${tier}): solucion completa NO paso -> ${full.statusBanner}`);
  }
  for (const lang of ['html', 'css', 'js']) {
    const d = sc.diagnoseTab(lang, sol[lang], sol[lang], tier, lv, '');
    if (!d.ok) {
      fail(`Nivel ${lv.id} scanner dio falso positivo en ${lang}: ${d.error.title} -> ${d.error.what}`);
    }
  }

  // 8. Todos los pasos de round2 pasan con la solucion
  plan.round2.forEach((step, i) => {
    if (!step.test(sol)) fail(`Nivel ${lv.id} paso ${i + 1} falla con solucion`);
  });

  // 9. Ventana explicativa >= 2 tarjetas
  const expl = ex.explainLevel(lv, sol);
  if (!expl.items || expl.items.length < 2) {
    fail(`Nivel ${lv.id}: explainer devolvio menos de 2 tarjetas`);
  }
}

// 10. Pruebas unitarias de errores concretos del escaner
const lv1 = levels[0];
const lv12 = levels[11];
const eHtml = sc.diagnoseTab('html', '<h1>Hola', '<h1>Hola</h1>', 'full', lv1, '');
if (eHtml.ok || !/h1/i.test(eHtml.error.title)) fail('Scanner fallo detectando <h1> sin cerrar');

const eSemi = sc.diagnoseTab('css', '.caja {\n  width: 220px\n  height: 140px;\n}', lv12.solution.css, 'full', lv12, '');
if (eSemi.ok || eSemi.error.line !== 1 || !/punto y coma/i.test(eSemi.error.title)) fail('Scanner fallo detectando falta de ; en linea 2');

const eTypo = sc.diagnoseTab('css', '.caja {\n  widht: 220px;\n  height: 140px;\n}', lv12.solution.css, 'full', lv12, '');
if (eTypo.ok || eTypo.error.line !== 1 || !/width/i.test(eTypo.error.fix)) fail('Scanner fallo detectando typo widht -> width');

const eJs = sc.diagnoseTab('js', 'const x = (;\n', 'const x = 1;', 'full', lv1, '');
if (eJs.ok || !/sintaxis/i.test(eJs.error.title)) fail('Scanner fallo detectando SyntaxError JS');

if (errs) {
  console.log(`\n${errs} error(es) encontrados`);
  process.exit(1);
}
console.log(`✓ Validación 100% calco + Escáner (0 falsos positivos) + Errores unitarios + Explicador OK en los ${levels.length} niveles`);
