// Prueba de regresion anti-victoria prematura y ventana explicativa sobre los 200 niveles.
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
vm.runInNewContext(fs.readFileSync(path.join(root, 'app/game/explainer.js'), 'utf8'), ctx);
vm.runInNewContext(fs.readFileSync(path.join(root, 'app/game/steps-generator.js'), 'utf8'), ctx);

const levels = ctx.LAB.levels.sort((a, b) => a.id - b.id);
const v = ctx.LAB.validator;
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

  // 4. CSS con llave abierta sin cerrar nunca pasa
  if (sol.css.trim()) {
    const brokenCss = sol.css.split('\n').slice(0, 2).join('\n').replace(/}/g, '');
    if (v.evaluateRound2Complete(lv, { html: sol.html, css: brokenCss, js: sol.js }, tier, 0).allDone) {
      fail(`Nivel ${lv.id}: paso con CSS sin cerrar llave`);
    }
  }

  // 5. Error de consola bloquea victoria
  if (v.evaluateRound2Complete(lv, sol, tier, 1).allDone) {
    fail(`Nivel ${lv.id}: paso aun con error en consola`);
  }

  // 6. Solucion completa SIEMPRE pasa
  const full = v.evaluateRound2Complete(lv, sol, tier, 0);
  if (!full.allDone) {
    fail(`Nivel ${lv.id} (${tier}): solucion completa NO paso -> ${full.statusBanner}`);
  }

  // 7. Todos los pasos de round2 pasan con la solucion
  plan.round2.forEach((step, i) => {
    if (!step.test(sol)) fail(`Nivel ${lv.id} paso ${i + 1} falla con solucion`);
  });

  // 8. Ventana explicativa genera >= 2 tarjetas
  const expl = ex.explainLevel(lv, sol);
  if (!expl.items || expl.items.length < 2) {
    fail(`Nivel ${lv.id}: explainer devolvio menos de 2 tarjetas`);
  }
}

if (errs) {
  console.log(`\n${errs} error(es) encontrados`);
  process.exit(1);
}
console.log(`✓ Regresión anti-victoria prematura + Sintaxis + Explicador OK en los ${levels.length} niveles`);
