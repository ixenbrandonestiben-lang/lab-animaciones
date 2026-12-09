// Valida los 100 hechizos del Grimorio y el plan de 3 rondas para los 100 niveles.
// Regla critica: editor vacio NO pasa paso 1; solucion completa SI pasa todos los pasos.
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
for (let i = 1; i <= 10; i++) {
  const f = path.join(root, `app/levels/stage-${String(i).padStart(2, '0')}.js`);
  vm.runInNewContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f });
}
vm.runInNewContext(fs.readFileSync(path.join(root, 'app/game/grimorio-data.js'), 'utf8'), ctx);
vm.runInNewContext(fs.readFileSync(path.join(root, 'app/game/steps-generator.js'), 'utf8'), ctx);

const { stages, levels } = ctx.LAB;
levels.sort((a, b) => a.id - b.id);

let errs = 0;
const fail = msg => { console.log('✗', msg); errs++; };

// 1. Validar Grimorio
const spells = ctx.LAB.buildGrimorio(stages, levels);
if (spells.length !== 100) fail(`Grimorio tiene ${spells.length} cartas (esperado 100)`);
for (const sp of spells) {
  for (const k of ['id', 'name', 'rarity', 'icon', 'syntax', 'summary', 'speak']) {
    if (!sp[k]) fail(`Hechizo ${sp.id} sin campo ${k}`);
  }
}

// 2. Validar 3 rondas en los 100 niveles
const EMPTY = { html: '', css: '', js: '' };
let minSteps = 99, maxSteps = 0;

for (const lv of levels) {
  const plan = ctx.LAB.steps.getGamePlan(lv);
  if (!plan.round1?.controls?.length) fail(`Nivel ${lv.id}: round1 sin controles`);
  if (!Array.isArray(plan.round2) || plan.round2.length < 2) fail(`Nivel ${lv.id}: round2 con menos de 2 pasos`);
  minSteps = Math.min(minSteps, plan.round2.length);
  maxSteps = Math.max(maxSteps, plan.round2.length);

  const sol = ctx.LAB.steps.levelSolution(lv);
  plan.round2.forEach((st, idx) => {
    if (st.test(EMPTY)) fail(`Nivel ${lv.id} paso ${idx + 1} (${st.title}) PASA con codigo vacio`);
    if (!st.test(sol)) fail(`Nivel ${lv.id} paso ${idx + 1} (${st.title}) FALLA con la solucion`);
  });

  // Validar que round3 falla con vacio y pasa con solucion
  const r3Empty = plan.round3.checks.every(ch => ctx.LAB.steps.testRegex(EMPTY, ch));
  const r3Sol = plan.round3.checks.every(ch => ctx.LAB.steps.testRegex(sol, ch));
  if (r3Empty) fail(`Nivel ${lv.id} round3 PASA con codigo vacio`);
  if (!r3Sol) fail(`Nivel ${lv.id} round3 FALLA con solucion`);
}

if (errs) {
  console.log(`\n${errs} error(es) en validacion v2`);
  process.exit(1);
}
console.log(`✓ Grimorio OK (${spells.length} hechizos) | ✓ 100 niveles 3 rondas OK (pasos: ${minSteps}..${maxSteps})`);
