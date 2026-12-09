// Valida los 5 mundos, 30 etapas, 300 niveles, 300 hechizos del Grimorio, Vocabulario, 3 rondas y Calco Fantasma.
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
vm.runInNewContext(fs.readFileSync(path.join(root, 'app/game/grimorio-data.js'), 'utf8'), ctx);
vm.runInNewContext(fs.readFileSync(path.join(root, 'app/game/ghost-code.js'), 'utf8'), ctx);
vm.runInNewContext(fs.readFileSync(path.join(root, 'app/game/validator.js'), 'utf8'), ctx);
vm.runInNewContext(fs.readFileSync(path.join(root, 'app/game/steps-generator.js'), 'utf8'), ctx);

const { worlds, stages, levels } = ctx.LAB;
levels.sort((a, b) => a.id - b.id);

let errs = 0;
const fail = msg => { console.log('✗', msg); errs++; };

if (worlds.length !== 5) fail(`Mundos: ${worlds.length} (esperado 5)`);
if (stages.length !== 30) fail(`Etapas: ${stages.length} (esperado 30)`);
if (levels.length !== 300) fail(`Niveles: ${levels.length} (esperado 300)`);
for (let i = 1; i <= 300; i++) {
  if (!levels.find(l => l.id === i)) fail(`Falta nivel ${i}`);
}
for (const st of stages) {
  if (!worlds.find(w => w.id === st.world)) fail(`Etapa ${st.id} sin mundo válido`);
}

// 1. Validar Grimorio y Vocabulario
const spells = ctx.LAB.buildGrimorio(stages, levels);
if (spells.length !== 300) fail(`Grimorio tiene ${spells.length} cartas (esperado 300)`);
for (const sp of spells) {
  for (const k of ['id', 'name', 'rarity', 'icon', 'syntax', 'summary', 'speak', 'vocab']) {
    if (!sp[k]) fail(`Hechizo ${sp.id} sin campo ${k}`);
  }
}

// 2. Validar 3 rondas y Calco Fantasma en los 300 niveles
const EMPTY = { html: '', css: '', js: '' };
let minSteps = 99, maxSteps = 0;

for (const lv of levels) {
  const plan = ctx.LAB.steps.getGamePlan(lv);
  if (!plan.round1?.controls?.length) fail(`Nivel ${lv.id}: round1 sin controles`);
  if (!Array.isArray(plan.round2) || plan.round2.length < 1) fail(`Nivel ${lv.id}: round2 vacío`);
  minSteps = Math.min(minSteps, plan.round2.length);
  maxSteps = Math.max(maxSteps, plan.round2.length);

  const sol = ctx.LAB.steps.levelSolution(lv);
  plan.round2.forEach((st, idx) => {
    if (st.test(EMPTY)) fail(`Nivel ${lv.id} paso ${idx + 1} (${st.title}) PASA con código vacío`);
    if (!st.test(sol)) fail(`Nivel ${lv.id} paso ${idx + 1} (${st.title}) FALLA con la solución`);
  });

  const r3Empty = plan.round3.checks.every(ch => ctx.LAB.steps.testRegex(EMPTY, ch));
  const r3Sol = plan.round3.checks.every(ch => ctx.LAB.steps.testRegex(sol, ch));
  if (r3Empty) fail(`Nivel ${lv.id} round3 PASA con código vacío`);
  if (!r3Sol) fail(`Nivel ${lv.id} round3 FALLA con solución`);

  const tier = ctx.LAB.ghost.getDifficulty(lv.id);
  for (const lang of ['html', 'css', 'js']) {
    if ((sol[lang] || '').trim()) {
      const g = ctx.LAB.ghost.formatTarget(sol[lang], lang, tier.mode);
      if (tier.mode === 'master' && g !== '') fail(`Nivel ${lv.id} modo master debe devolver vacío`);
      if (tier.mode !== 'master' && !g.trim()) fail(`Nivel ${lv.id} calco ${tier.mode} devolvió vacío para ${lang}`);
    }
  }
}

if (errs) {
  console.log(`\n${errs} error(es) en validación v4`);
  process.exit(1);
}
console.log(`✓ ${worlds.length} mundos | ${stages.length} etapas | Grimorio OK (${spells.length} hechizos) | ✓ ${levels.length} niveles 3 rondas + Calco OK (pasos: ${minSteps}..${maxSteps})`);
