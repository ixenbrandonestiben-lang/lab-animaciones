// Validador integral v6: Arte SVG offline (5 mundos, 30 mapas de isla, 5 marcos de monitor, cofres, Grimorio RPG,
// Bit detective), CSS v6 balanceado sin dependencias externas y hooks DOM completos en index.html.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');

function makeMockEl(tag = 'div') {
  const cls = new Set();
  const children = [];
  const attrs = {};
  return {
    tagName: tag.toUpperCase(),
    id: '',
    className: '',
    innerHTML: '',
    textContent: '',
    value: '',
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
    appendChild(ch) { children.push(ch); return ch; },
    querySelector() { return null; },
    querySelectorAll() { return []; },
    addEventListener() {},
    removeEventListener() {},
  };
}

const ctx = {
  window: {},
  console,
  setTimeout,
  clearTimeout,
  requestAnimationFrame() { return 0; },
  addEventListener() {},
  removeEventListener() {},
  document: {
    head: makeMockEl('head'),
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
  'app/game/art-svg.js',
  'app/game/mascot.js',
  'app/game/symbol-bar.js',
  'app/game/grimorio-data.js',
  'app/game/grimorio.js',
];

for (const rel of scripts) {
  const full = path.join(root, rel);
  vm.runInNewContext(fs.readFileSync(full, 'utf8'), ctx, { filename: full });
}

let errs = 0;
const fail = msg => { console.log('✗', msg); errs++; };

function checkSvgString(label, html) {
  if (typeof html !== 'string' || !html.includes('<svg')) {
    fail(`${label}: no generó un <svg válido.`);
    return;
  }
  if (/xmlns=|http:\/\/|https:\/\/|\bundefined\b|\bNaN\b/.test(html)) {
    fail(`${label}: contiene atributo/valor prohibido (xmlns, URL externa, undefined o NaN).`);
  }
}

const art = ctx.LAB.art;
if (!art) fail('LAB.art no está definido.');
else {
  for (let w = 1; w <= 5; w++) {
    checkSvgString(`WorldIslandBadge M${w}`, art.renderWorldIslandBadge(w, 60));
    checkSvgString(`MonitorDecor M${w}`, art.renderMonitorDecor(w));
  }
  for (let r = 1; r <= 3; r++) checkSvgString(`RuleIcon ${r}`, art.renderRuleIcon(r));
  checkSvgString('AnalogyNotebook', art.renderAnalogyNotebook(60));
  checkSvgString('TreasureChest closed', art.renderTreasureChest('closed', 96));
  checkSvgString('TreasureChest open', art.renderTreasureChest('open', 148));
  checkSvgString('SpellBookIcon', art.renderSpellBookIcon(44));
  for (const rar of ['comun', 'raro', 'epico', 'legendario', 'locked']) {
    checkSvgString(`SpellCrest ${rar}`, art.renderSpellCrest(rar, '<p>'));
  }
  checkSvgString('HeroStars', art.renderHeroStars(3, 3, 156));
  checkSvgString('BugBadge', art.renderBugBadge(24));

  // Verificar mapa de isla para las 30 etapas
  for (const st of ctx.LAB.stages) {
    const stLevels = ctx.LAB.levels.filter(l => l.stage === st.id).sort((a, b) => a.id - b.id);
    const wObj = ctx.LAB.worlds.find(w => w.stages.includes(st.id));
    const mapHtml = art.renderStageIslandMap(st, stLevels, {
      doneIds: [stLevels[0].id],
      starsMap: { [stLevels[0].id]: 2 },
      currentLevelId: stLevels[1]?.id || stLevels[0].id,
      isUnlockedFn: id => id <= (stLevels[1]?.id || stLevels[0].id),
      chestsOpened: [],
      worldId: wObj?.id || 1,
    });
    checkSvgString(`StageIslandMap E${st.id}`, mapHtml);
    if (!mapHtml.includes('island-node')) fail(`StageIslandMap E${st.id}: no renderizó .island-node.`);
  }
}

// Verificar 7 expresiones de Mascota Bit (incluyendo detective)
for (const mood of ['idle', 'happy', 'thinking', 'oops', 'celebrate', 'speaking', 'detective']) {
  checkSvgString(`Mascot ${mood}`, ctx.LAB.mascot.renderSvg(mood, 56));
}

// Verificar symbol-bar en modo puzzle y modo compacto
const sbHost = makeMockEl('div');
ctx.LAB.symbolBar.render(sbHost, 'html', null, { puzzleMode: true });
if (!sbHost.classList.contains('is-puzzle-mode') || !sbHost.innerHTML.includes('sym-btn--puzzle')) {
  fail('SymbolBar modo puzzle no aplicó clase .is-puzzle-mode / .sym-btn--puzzle.');
}
ctx.LAB.symbolBar.render(sbHost, 'css', null, { puzzleMode: false });
if (!sbHost.classList.contains('is-compact-mode')) {
  fail('SymbolBar modo compacto no aplicó clase .is-compact-mode.');
}

// Verificar v6-theme.css (llaves balanceadas, cero URLs externas)
const css = fs.readFileSync(path.join(root, 'app/v6-theme.css'), 'utf8');
const openB = (css.match(/\{/g) || []).length;
const closeB = (css.match(/\}/g) || []).length;
if (openB !== closeB || openB < 100) fail(`v6-theme.css llaves desbalanceadas (${openB} vs ${closeB}).`);
if (/https?:\/\/|@import/i.test(css)) fail('v6-theme.css contiene URL externa o @import.');

// Verificar hooks DOM v6 en app/index.html
const html = fs.readFileSync(path.join(root, 'app/index.html'), 'utf8');
const requiredIds = [
  'brandBitHost', 'homeToggleSidebarBtn', 'rulesSection', 'toggleRulesBtn',
  'ruleIcon1', 'ruleIcon2', 'ruleIcon3', 'openTheoryBtn', 'theoryLeftPanel',
  'stageIslandMapHost', 'conceptCardsHost', 'analogyIconHost', 'theoryBeforeBtn',
  'theoryMetaBtn', 'theoryBackToMapBtn', 'editorBrandTitle', 'checkCodeCta',
  'liveMonitor', 'monitorDecorHost', 'liveCelebrationBanner', 'previewZoomRange',
  'previewReplayBottomBtn', 'grimorioBookIcon', 'grimorioProgressFill',
  'grimorioWorldTabs', 'winMascot', 'winShieldBonus', 'chestMilestonePill',
];
for (const id of requiredIds) {
  if (!html.includes(`id="${id}"`)) fail(`index.html no contiene id="${id}".`);
}

if (errs === 0) {
  console.log(`✓ v6 VALIDADO: Arte SVG 100% offline (5 islas, 30 mapas de etapa, 5 marcos de monitor, cofres, Grimorio RPG, Bit 7 moods)`);
  console.log(`✓ v6-theme.css balanceado (${openB} bloques, 0 URLs externas) | ${requiredIds.length}/${requiredIds.length} hooks DOM OK.`);
} else {
  console.error(`\nTotal errores v6: ${errs}`);
  process.exit(1);
}
