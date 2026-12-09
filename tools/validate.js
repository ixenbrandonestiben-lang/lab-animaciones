// Uso: node tools/validate.js [archivo1.js archivo2.js ...]   (sin argumentos valida todos)
// Revisa formato de niveles y que los checks FALLEN con el código inicial y PASEN con la solución.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const dir = path.join(__dirname, '..', 'app', 'levels');
const files = process.argv.slice(2).length
  ? process.argv.slice(2)
  : fs.readdirSync(dir).filter(f => /^stage-\d+\.js$/.test(f)).sort().map(f => path.join(dir, f));

const LIBS = ['anime', 'gsap', 'ScrollTrigger', 'Flip', 'Draggable', 'MotionPathPlugin', 'SplitText', 'DrawSVGPlugin',
  'MorphSVGPlugin', 'TextPlugin', 'CustomEase', 'Observer', 'InertiaPlugin', 'ScrambleTextPlugin'];
const REQ = ['id', 'stage', 'title', 'hook', 'concept', 'analogy', 'observe', 'mission', 'checks', 'challenges', 'goldenRule', 'html', 'css', 'js', 'solution'];

const run = (code, c) => c.every(ch => {
  const ok = new RegExp(ch.re, ch.flags ?? 'i').test(code[ch.in] || '');
  return ch.not ? !ok : ok;
});

let errors = 0, total = 0;
const ids = new Set();
for (const file of files) {
  const levels = [];
  const ctx = { LAB: { addLevels: l => levels.push(...l), addStages: () => {} } };
  try { vm.runInNewContext(fs.readFileSync(file, 'utf8'), ctx, { filename: file }); }
  catch (e) { console.log(`✗ ${path.basename(file)}: error de sintaxis -> ${e.message}`); errors++; continue; }
  for (const L of levels) {
    total++;
    const err = m => { console.log(`✗ ${path.basename(file)} nivel ${L.id}: ${m}`); errors++; };
    for (const k of REQ) if (L[k] === undefined) err(`falta "${k}"`);
    if (L.id <= 100 && (!L.vocab || !L.vocab.term)) err('nivel 1-100 sin vocab.term');
    if (ids.has(L.id)) err('id duplicado'); ids.add(L.id);
    if (!Array.isArray(L.concept) || !Array.isArray(L.observe) || !Array.isArray(L.challenges) || !Array.isArray(L.checks)) err('concept/observe/challenges/checks deben ser arrays');
    if (!L.checks?.length) { err('sin checks'); continue; }
    for (const ch of L.checks) {
      if (!['html', 'css', 'js'].includes(ch.in)) err(`check.in inválido: ${ch.in}`);
      try { new RegExp(ch.re, ch.flags ?? 'i'); } catch (e) { err(`regex inválida: ${ch.re}`); }
      if (!ch.hint) err('check sin hint');
    }
    for (const lib of L.libs || []) if (!LIBS.includes(lib)) err(`lib desconocida: ${lib}`);
    const start = { html: L.html, css: L.css, js: L.js };
    const solved = { ...start, ...L.solution };
    try {
      if (run(start, L.checks)) err('los checks YA pasan con el código inicial (la misión no obliga a nada)');
      if (!run(solved, L.checks)) {
        const failing = L.checks.filter(ch => !run(solved, [ch])).map(c => c.re);
        err(`la solución NO pasa los checks: ${failing.join(' | ')}`);
      }
    } catch (e) { err(e.message); }
    for (const k of ['html', 'css', 'js']) if (/https?:\/\//.test(solved[k] || '')) err(`URL externa en ${k}`);
  }
}
console.log(errors ? `\n${errors} problema(s) en ${total} niveles` : `\n✓ ${total} niveles OK`);
process.exit(errors ? 1 : 0);
