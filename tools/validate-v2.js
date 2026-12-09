// Valida los 200 hechizos del Grimorio, el plan de 3 rondas para los 200 niveles y el Calco Fantasma.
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
vm.runInNewContext(fs.readFileSync(path.join(root, 'app/game/grimorio-data.js'), 'utf8'), ctx);
vm.runInNewContext(fs.readFileSync(path.join(root, 'app/game/ghost-code.js'), 'utf8'), ctx);
vm.runInNewContext(fs.readFileSync(path.join(root, 'app/game/steps-generator.js'), 'utf8'), ctx);

const { stages, levels } = ctx.LAB;
levels.sort((a, b) => a.id - b.id);

let errs = 0;
const fail = msg => { console.log('✗', msg); errs++; };

if (stages.length !== 20) fail(`Etapas: ${stages.length} (esperado 20)`);
if (levels.length !== 200) fail(`Niveles: ${levels.length} (esperado 200)`);
for (let i = 1; i <= 200; i++) {
  if (!levels.find(l => l.id === i)) fail(`Falta nivel ${i}`);
}

// 1. Validar Grimorio
const spells = ctx.LAB.buildGrimorio(stages, levels);
if (spells.length !== 200) fail(`Grimorio tiene ${spells.length} cartas (esperado 200)`);
for (const sp of spells) {
  for (const k of ['id', 'name', 'rarity', 'icon', 'syntax', 'summary', 'speak']) {
    if (!sp[k]) fail(`Hechizo ${sp.id} sin campo ${k}`);
  }
}

// 2. Validar 3 rondas y Calco Fantasma en los 200 niveles
const EMPTY = { html: '', css: '', js: '' };
let minSteps = 99, maxSteps = 0;

for (const lv of levels) {
  const plan = ctx.LAB.steps.getGamePlan(lv);
  if (!plan.round1?.controls?.length) fail(`Nivel ${lv.id}: round1 sin controles`);
  if (!Array.isArray(plan.round2) || plan.round2.length < 2) fail(`Nivel ${lv.id}: round2 con menos de 2 pasos (${plan.round2?.length})`);
  minSteps = Math.min(minSteps, plan.round2.length);
  maxSteps = Math.max(maxSteps, plan.round2.length);

  const sol = ctx.LAB.steps.levelSolution(lv);
  plan.round2.forEach((st, idx) => {
    if (st.test(EMPTY)) fail(`Nivel ${lv.id} paso ${idx + 1} (${st.title}) PASA con codigo vacio`);
    if (!st.test(sol)) fail(`Nivel ${lv.id} paso ${idx + 1} (${st.title}) FALLA con la solucion`);
  });

  const r3Empty = plan.round3.checks.every(ch => ctx.LAB.steps.testRegex(EMPTY, ch));
  const r3Sol = plan.round3.checks.every(ch => ctx.LAB.steps.testRegex(sol, ch));
  if (r3Empty) fail(`Nivel ${lv.id} round3 PASA con codigo vacio`);
  if (!r3Sol) fail(`Nivel ${lv.id} round3 FALLA con solucion`);

  const tier = ctx.LAB.ghost.getDifficulty(lv.id);
  for (const lang of ['html', 'css', 'js']) {
    if ((sol[lang] || '').trim()) {
      const g = ctx.LAB.ghost.formatTarget(sol[lang], lang, tier.mode);
      if (tier.mode === 'master' && g !== '') fail(`Nivel ${lv.id} modo master debe devolver vacio`);
      if (tier.mode !== 'master' && !g.trim()) fail(`Nivel ${lv.id} calco ${tier.mode} devolvio vacio para ${lang}`);
    }
  }
}

if (errs) {
  console.log(`\n${errs} error(es) en validacion v3`);
  process.exit(1);
}
console.log(`✓ Grimorio OK (${spells.length} hechizos) | ✓ 200 niveles 3 rondas + Calco OK (pasos: ${minSteps}..${maxSteps})`);
