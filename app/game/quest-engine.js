// Motor de micro-retos de 4 pasos (Fichas/Explorar -> Huecos -> Caza el Bug -> Construir).
(() => {
  'use strict';

  const LANG_ORDER = ['html', 'css', 'js'];

  function getTargetLangs(level) {
    if (!level) return ['html'];
    const sol = level.solution || {};
    const fromSol = LANG_ORDER.filter(k => Boolean((sol[k] || '').trim()));
    if (fromSol.length) return fromSol;

    const fromStarter = LANG_ORDER.filter(k => Boolean((level[k] || '').trim()));
    if (fromStarter.length) return fromStarter;

    return ['html'];
  }

  function getPrimaryLang(level) {
    return getTargetLangs(level)[0] || 'html';
  }

  function getBackgroundCode(level, opts = {}) {
    if (!level) return { html: '', css: '', js: '' };
    const targets = new Set(getTargetLangs(level));
    const forBuild = Boolean(opts && opts.forBuild);
    const out = { html: '', css: '', js: '' };

    for (const k of LANG_ORDER) {
      if (!targets.has(k)) {
        out[k] = level[k] || '';
      } else if (forBuild) {
        // Precarga inteligente en Paso 4 solo si existe un esqueleto inicial distinto a la solucion
        const starter = level[k] || '';
        const sol = (level.solution && level.solution[k]) || '';
        out[k] = starter && starter.trim() !== sol.trim() ? starter : '';
      } else {
        out[k] = '';
      }
    }
    return out;
  }

  function buildExploreControls(level, primaryLang) {
    const st = Number(level?.stage || 1);
    const controls = [
      { type: 'toggle', id: 'viewMode', label: 'Vista', initial: 'before', options: ['before', 'meta'] },
      { type: 'range', id: 'zoom', label: 'Zoom', min: 0.7, max: 1.5, step: 0.1, value: 1, unit: 'x' },
    ];
    if (primaryLang === 'css' || primaryLang === 'js' || st >= 15) {
      controls.push({
        type: 'range',
        id: 'speed',
        label: 'Velocidad',
        min: 0.25,
        max: 2,
        step: 0.25,
        value: 1,
        unit: 'x',
      });
    }
    controls.push({ type: 'button', id: 'replay', label: '⟲ Repetir' });
    return controls;
  }

  function buildQuestPlan(level, mode = 'adventure') {
    const targetLangs = getTargetLangs(level);
    const primaryLang = targetLangs[0] || 'html';
    const sol = (level && level.solution) || {};
    const primaryCode = String(sol[primaryLang] || (level && level[primaryLang]) || '').replace(/\r\n/g, '\n');
    const lineCount = primaryCode ? primaryCode.split('\n').length : 0;
    const backgroundCode = getBackgroundCode(level);

    const tilesApi = window.LAB && window.LAB.tiles;
    const bugApi = window.LAB && window.LAB.bugHunter;

    // Paso 1: Fichas (si modo aventura y <= 16 lineas) o Explorar Antes/Meta
    let step1;
    if (mode === 'adventure' && lineCount <= 16) {
      const challenge = tilesApi && typeof tilesApi.generateTileChallenge === 'function'
        ? tilesApi.generateTileChallenge(level, primaryLang)
        : null;
      step1 = {
        id: 1,
        type: 'tiles',
        shortLabel: 'Fichas',
        title: `Arma las fichas de ${primaryLang.toUpperCase()}`,
        description: 'Conecta las piezas clave en orden para ver la escena cobrar vida.',
        lang: primaryLang,
        targetLangs,
        backgroundCode,
        challenge,
      };
    } else {
      const beforeCode = {
        html: level?.html || '',
        css: level?.css || '',
        js: level?.js || '',
      };
      const metaCode = {
        html: sol.html ?? level?.html ?? '',
        css: sol.css ?? level?.css ?? '',
        js: sol.js ?? level?.js ?? '',
      };
      step1 = {
        id: 1,
        type: 'explore',
        shortLabel: 'Antes/Meta',
        title: 'Explora el Antes y la Meta',
        description: (level?.observe && level.observe[0]) || 'Compara la escena inicial (Antes) contra la Meta y prueba los controles en vivo.',
        lang: primaryLang,
        targetLangs,
        initialView: 'before',
        beforeCode,
        metaCode,
        controls: buildExploreControls(level, primaryLang),
      };
    }

    // Paso 2: Completa el Hueco
    const fillChallenge = tilesApi && typeof tilesApi.generateFillChallenge === 'function'
      ? tilesApi.generateFillChallenge(level, primaryLang)
      : null;
    const step2 = {
      id: 2,
      type: 'fill',
      shortLabel: 'Huecos',
      title: `Completa el hueco en ${primaryLang.toUpperCase()}`,
      description: 'Identifica las palabras y valores clave dentro del código real.',
      lang: primaryLang,
      targetLangs,
      backgroundCode,
      challenge: fillChallenge,
    };

    // Paso 3: Caza el Bug
    const bugChallenge = bugApi && typeof bugApi.createBugChallenge === 'function'
      ? bugApi.createBugChallenge(level)
      : null;
    const step3 = {
      id: 3,
      type: 'bughunt',
      shortLabel: 'Bug',
      title: 'Caza el Bug',
      description: 'Detecta la línea con el error y elige la reparación limpia.',
      lang: (bugChallenge && bugChallenge.lang) || primaryLang,
      targetLangs,
      backgroundCode,
      challenge: bugChallenge,
    };

    // Paso 4: Construir desde el editor con CodeMirror + barra de simbolos
    const step4 = {
      id: 4,
      type: 'build',
      shortLabel: 'Construir',
      title: 'Construye el reto real',
      description: level?.mission || `Escribe el código de ${targetLangs.map(l => l.toUpperCase()).join(' + ')} en el editor.`,
      lang: primaryLang,
      targetLangs,
      backgroundCode: getBackgroundCode(level, { forBuild: true }),
      targetCode: {
        html: sol.html ?? '',
        css: sol.css ?? '',
        js: sol.js ?? '',
      },
    };

    return [step1, step2, step3, step4];
  }

  window.LAB = window.LAB || {};
  window.LAB.quest = {
    getTargetLangs,
    getPrimaryLang,
    getBackgroundCode,
    buildQuestPlan,
  };
})();
