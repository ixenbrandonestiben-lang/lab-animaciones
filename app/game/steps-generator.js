// Generador del plan de 3 rondas para los 200 niveles (orden estricto HTML -> CSS -> JS + validacion estricta).
(() => {
  'use strict';

  const EMPTY = { html: '', css: '', js: '' };

  function testRegex(code, item) {
    try {
      const ok = new RegExp(item.re, item.flags ?? 'i').test(code[item.in] || '');
      return item.not ? !ok : ok;
    } catch {
      return false;
    }
  }

  function makeStepTest(level, check) {
    if (!check.not) {
      return code => {
        if (!testRegex(code, check)) return false;
        const v = window.LAB?.validator;
        if (!v) return true;
        const syn = check.in === 'html' ? v.checkHtmlSyntax(code.html || '')
          : check.in === 'css' ? v.checkCssSyntax(code.css || '')
          : v.checkJsSyntax(code.js || '');
        return syn.ok;
      };
    }
    const positives = (level.checks || []).filter(c => !c.not);
    return code => {
      const txt = (code[check.in] || '').trim();
      if (!txt) return false;
      if (positives.length && !positives.every(p => testRegex(code, p))) return false;
      return testRegex(code, check);
    };
  }

  function levelSolution(level) {
    return {
      html: level.solution?.html ?? level.html ?? '',
      css: level.solution?.css ?? level.css ?? '',
      js: level.solution?.js ?? level.js ?? '',
    };
  }

  function extractSnippet(text, reStr, flags) {
    if (!text) return '';
    const lines = text.split('\n');
    try {
      const re = new RegExp(reStr, flags ?? 'i');
      const idx = lines.findIndex(l => re.test(l));
      if (idx >= 0) {
        return lines.slice(Math.max(0, idx - 1), Math.min(lines.length, idx + 4)).join('\n').trim();
      }
    } catch {}
    return lines.slice(0, Math.min(6, lines.length)).join('\n').trim();
  }

  function modeLabelFor(level) {
    if (level.id % 10 === 0) return '👑 JEFE · Reto Maestro';
    const map = {
      1:  '🧱 HTML · Etiquetas Base',
      2:  '📝 HTML · Textos y Énfasis',
      3:  '🔗 HTML · Enlaces y Listas',
      4:  '📋 HTML · Formularios',
      5:  '🏛️ HTML · Semántico Pro',
      6:  '🔤 CSS · Tipografía',
      7:  '🌈 CSS · Color y Fondos',
      8:  '📦 CSS · Box Model',
      9:  '🧩 CSS · Display y Flujo',
      10: '📱 CSS · Responsive',
      11: '🧱 HTML + CSS · Integración',
      12: '🎨 CSS · Pintar y Forma',
      13: '📐 CSS · Flex y Grid',
      14: '🎭 CSS · Capas y Hover',
      15: '⚡ Misión · Transiciones',
      16: '🧊 Lab 3D · Espacio',
      17: '💓 Motor · Keyframes',
      18: '🖋️ Trazo Vivo · SVG',
      19: '🧠 JS · Cero Absoluto',
      20: '🔌 JS · DOM y Eventos',
      21: '🪄 Reflejo · JS + CSS',
      22: '🪐 Física Real · 60 FPS',
      23: '🎆 Lienzo · Canvas',
      24: '🧩 UI de Producción',
      25: '🕹️ Fábrica de Juegos',
      26: '✨ Atajo · anime.js',
      27: '🎬 Orquesta · GSAP',
      28: '👑 Leyenda · GSAP Pro',
      29: '💎 Efectos de Agencia',
      30: '🏆 Maestría Total',
    };
    return map[level.stage] || '⚡ Misión Práctica';
  }

  function buildRound1(level) {
    const st = level.stage;
    const basePrompt = level.observe?.[0] || 'Mira cómo funciona la escena y prueba los controles en vivo.';
    let controls = [];

    if (st <= 8 || st === 11 || st === 12) {
      controls = [
        { type: 'range', id: 'zoom', label: 'Zoom visual', min: 0.7, max: 1.5, step: 0.1, value: 1, unit: 'x' },
        { type: 'button', id: 'replay', label: '⟲ Ver de nuevo' },
      ];
    } else if (st === 9 || st === 10 || st === 13 || st === 14) {
      controls = [
        { type: 'range', id: 'zoom', label: 'Zoom visual', min: 0.7, max: 1.5, step: 0.1, value: 1, unit: 'x' },
        { type: 'button', id: 'hoverToggle', label: '👆 Simular Hover' },
        { type: 'button', id: 'replay', label: '⟲ Reiniciar' },
      ];
    } else if (st === 15) {
      controls = [
        { type: 'range', id: 'dur', label: 'Duración', min: 0.1, max: 2.2, step: 0.1, value: 0.4, unit: 's' },
        { type: 'choice', id: 'ease', label: 'Curva', value: 'ease', options: [
          { label: 'linear', value: 'linear' },
          { label: 'ease-out', value: 'ease-out' },
          { label: 'gelatina', value: 'cubic-bezier(0.68, -0.55, 0.27, 1.55)' },
        ]},
        { type: 'button', id: 'hoverToggle', label: '👆 Simular Hover' },
      ];
    } else if (st === 16) {
      controls = [
        { type: 'range', id: 'speed', label: 'Velocidad', min: 0.25, max: 2.5, step: 0.25, value: 1, unit: 'x' },
        { type: 'button', id: 'hoverToggle', label: '🧊 Activar Transform / 3D' },
        { type: 'button', id: 'replay', label: '⟲ Repetir' },
      ];
    } else if (st === 17 || st === 18) {
      controls = [
        { type: 'range', id: 'speed', label: 'Velocidad', min: 0.25, max: 2.5, step: 0.25, value: 1, unit: 'x' },
        { type: 'button', id: 'pauseToggle', label: '⏸ Pausar / Seguir' },
        { type: 'button', id: 'replay', label: '⟲ Reiniciar' },
      ];
    } else if (st >= 19 && st <= 21) {
      controls = [
        { type: 'button', id: 'triggerClick', label: '⚡ Disparar acción' },
        { type: 'range', id: 'speed', label: 'Velocidad', min: 0.25, max: 2.5, step: 0.25, value: 1, unit: 'x' },
        { type: 'button', id: 'replay', label: '⟲ Reiniciar' },
      ];
    } else {
      controls = [
        { type: 'range', id: 'speed', label: 'Escala de tiempo', min: 0.25, max: 2.5, step: 0.25, value: 1, unit: 'x' },
        { type: 'button', id: 'pauseToggle', label: '⏸ Pausar / Seguir' },
        { type: 'button', id: 'replay', label: '⟲ Reiniciar escena' },
      ];
    }

    return {
      prompt: basePrompt,
      voiceLine: `${level.title}. ${level.hook} ${basePrompt}`,
      controls,
    };
  }

  // Pasos estrictos para niveles 1-40 (Calco Completo: 1 paso por pestaña requerida, exigiendo calco completo)
  function buildCalcoFullSteps(level) {
    const sol = levelSolution(level);
    const steps = [];
    const tier = 'full';
    const v = window.LAB?.validator;
    const targetLangs = v?.getTargetLangs ? v.getTargetLangs(level) : ['html', 'css', 'js'];

    const makeTabTest = lang => code => {
      const val = window.LAB?.validator;
      if (val) {
        const res = val.evaluateTab(lang, code[lang] || '', sol[lang] || '', tier, { required: targetLangs.includes(lang) });
        if (!res.complete) return false;
      } else {
        if (!(code[lang] || '').trim()) return false;
      }
      const tabChecks = (level.checks || []).filter(ch => ch.in === lang);
      return tabChecks.every(ch => makeStepTest(level, ch)(code));
    };

    if (sol.html.trim() && targetLangs.includes('html')) {
      const htmlOnly = !targetLangs.includes('css') && !targetLangs.includes('js');
      const firstTag = (sol.html.match(/<([a-z][a-z0-9]*)/i) || [])[1] || 'h1';
      if (htmlOnly) {
        steps.push({
          tab: 'html',
          title: `Abre la etiqueta <${firstTag}>`,
          instruction: `Empieza escribiendo la apertura <code>&lt;${firstTag}&gt;</code> sobre el código fantasma.`,
          voiceLine: `Paso uno en HTML. Abre la etiqueta ${firstTag} copiando el calco.`,
          snippet: sol.html.trim(),
          test: code => new RegExp(`<${firstTag}\\b`, 'i').test(code.html || ''),
        });
      }
      steps.push({
        tab: 'html',
        title: 'Copia completo el HTML',
        instruction: 'Copia todas las líneas HTML del calco fantasma (sin dejar etiquetas sin cerrar).',
        voiceLine: 'Completa todo el código HTML del calco fantasma.',
        snippet: sol.html.trim(),
        test: makeTabTest('html'),
      });
    }

    if (sol.css.trim() && targetLangs.includes('css')) {
      steps.push({
        tab: 'css',
        title: 'Copia completo el CSS',
        instruction: 'Pasa a la pestaña <b>CSS</b> y copia todas las propiedades del calco hasta cerrar <code>}</code>.',
        voiceLine: 'Ahora ve a la pestaña CSS y copia todas las líneas sobre el calco fantasma.',
        snippet: sol.css.trim(),
        test: makeTabTest('css'),
      });
    }

    if (sol.js.trim() && targetLangs.includes('js')) {
      steps.push({
        tab: 'js',
        title: 'Copia el código JavaScript',
        instruction: 'Pasa a la pestaña <b>JS</b> y completa todo el código fantasma.',
        voiceLine: 'Por último pasa a JavaScript y completa el código.',
        snippet: sol.js.trim(),
        test: makeTabTest('js'),
      });
    }

    // Blindar el último paso con la validación completa del nivel
    if (steps.length) {
      const last = steps[steps.length - 1];
      const prevTest = last.test;
      last.test = code => {
        if (!prevTest(code)) return false;
        const val = window.LAB?.validator;
        return val ? val.evaluateRound2Complete(level, code, tier, 0).allDone : true;
      };
    }

    return steps;
  }

  // Generador inteligente para niveles 41 a 200 (orden estricto HTML -> CSS -> JS)
  function generateSmartSteps(level) {
    const sol = levelSolution(level);
    const steps = [];
    const htmlTrim = (sol.html || '').trim();
    const cssTrim = (sol.css || '').trim();
    const jsTrim = (sol.js || '').trim();
    const htmlLines = htmlTrim ? htmlTrim.split('\n').length : 0;
    const cssLines = cssTrim ? cssTrim.split('\n').length : 0;
    const tierMode = window.LAB?.ghost?.getDifficulty(level.id)?.mode || 'partial';

    // 1. HTML primero
    if (htmlTrim) {
      const hasCanvas = /<canvas/i.test(sol.html);
      const hasSvg = /<svg/i.test(sol.html);
      const idMatches = [...sol.html.matchAll(/\bid\s*=\s*["']([a-zA-Z0-9_-]+)["']/g)].map(m => m[1]);
      const clsMatches = [...sol.html.matchAll(/\bclass\s*=\s*["']([^"']+)["']/g)]
        .flatMap(m => m[1].trim().split(/\s+/))
        .filter(Boolean);
      const firstTag = (sol.html.match(/<([a-z][a-z0-9]*)/i) || [])[1] || 'div';

      let reStr = `<${firstTag}`;
      let hintText = 'Crea la estructura HTML del nivel.';
      if (hasCanvas) {
        const cid = idMatches[0];
        reStr = cid ? `<canvas[^>]*id\\s*=\\s*["']${cid}["']` : '<canvas';
        hintText = cid ? `Crea un <code>&lt;canvas id="${cid}"&gt;&lt;/canvas&gt;</code> en HTML.` : 'Crea un <code>&lt;canvas&gt;&lt;/canvas&gt;</code> en HTML.';
      } else if (hasSvg) {
        reStr = '<svg';
        hintText = 'Crea el contenedor <code>&lt;svg viewBox="..."&gt;...&lt;/svg&gt;</code>.';
      } else if (clsMatches.length) {
        const mainCls = clsMatches[0];
        const secondCls = clsMatches.find(c => c !== mainCls && (sol.js.includes(c) || sol.css.includes(c)));
        reStr = secondCls
          ? `class\\s*=\\s*["'][^"']*\\b${mainCls}\\b[\\s\\S]*class\\s*=\\s*["'][^"']*\\b${secondCls}\\b`
          : `class\\s*=\\s*["'][^"']*\\b${mainCls}\\b`;
        hintText = secondCls
          ? `Crea <code>.${mainCls}</code> y <code>.${secondCls}</code> en HTML.`
          : `Crea un elemento con <code>class="${mainCls}"</code> en HTML.`;
      } else if (idMatches.length) {
        reStr = `id\\s*=\\s*["']${idMatches[0]}["']`;
        hintText = `Crea el elemento con <code>id="${idMatches[0]}"</code> en HTML.`;
      }

      const htmlTest = c => {
        if (!(c.html || '').trim()) return false;
        if (!new RegExp(reStr, 'i').test(c.html)) return false;
        const v = window.LAB?.validator;
        if (!v) return true;
        return v.evaluateTab('html', c.html, htmlTrim, tierMode).complete;
      };

      if (htmlTest(sol) && !htmlTest(EMPTY)) {
        steps.push({
          tab: 'html',
          title: 'Construye el HTML completo',
          instruction: hintText,
          voiceLine: `Paso uno en HTML. ${hintText}`,
          snippet: htmlTrim,
          canInsertScaffold: htmlLines > 7,
          scaffoldCode: htmlTrim,
          test: htmlTest,
        });
      }
    }

    (level.checks || []).filter(ch => ch.in === 'html').forEach(ch => {
      const test = makeStepTest(level, ch);
      if (test(sol) && !test(EMPTY)) {
        steps.push({
          tab: 'html',
          title: 'Completa el atributo o etiqueta HTML',
          instruction: ch.hint,
          voiceLine: ch.hint,
          snippet: extractSnippet(sol.html, ch.re, ch.flags),
          test,
        });
      }
    });

    // 2. CSS después
    if (cssTrim) {
      const cssCheckRe = '\\{[^}]*(width|height|background|color|border|display|padding|margin|position|perspective|font-size|stroke|fill|min-height|gap|box-shadow|opacity|filter)\\s*:';
      const cssBaseTest = c => {
        if (!new RegExp(cssCheckRe, 'is').test(c.css || '')) return false;
        const v = window.LAB?.validator;
        return v ? v.checkCssSyntax(c.css || '').ok : true;
      };

      if (cssBaseTest(sol) && !cssBaseTest(EMPTY)) {
        const firstSel = (sol.css.match(/([.#a-zA-Z][^{,\n]*)\s*\{/) || [])[1]?.trim() || 'tu elemento';
        steps.push({
          tab: 'css',
          title: 'Pinta y da forma en CSS',
          instruction: `En CSS estiliza <code>${firstSel}</code> y cierra sus llaves.`,
          voiceLine: `Ahora pasa a CSS y da forma a ${firstSel}.`,
          snippet: sol.css.split('\n').slice(0, Math.min(12, cssLines)).join('\n').trim(),
          canInsertScaffold: cssLines > 16,
          scaffoldCode: cssTrim,
          test: cssBaseTest,
        });
      }

      const allChecksInJs = (level.checks || []).every(ch => ch.in === 'js');
      const cssMotionMatch = sol.css.match(/@keyframes\s+[a-z0-9_-]+|transition\s*:|transform\s*:|:hover|\.[a-z0-9_-]+\.(?:activo|girar|abierto|visible|volando|ver|on)\b/i);
      if (allChecksInJs && cssMotionMatch) {
        const motionToken = cssMotionMatch[0].trim();
        const motionRe = motionToken.startsWith('@keyframes')
          ? '@keyframes\\s+[a-z0-9_-]+'
          : motionToken.startsWith('.')
          ? `\\${motionToken.split('.')[1]}\\s*\\{`
          : '(transition|transform|:hover|@keyframes)';
        const motionTest = c => {
          if (!new RegExp(motionRe, 'i').test(c.css || '')) return false;
          const v = window.LAB?.validator;
          return v ? v.evaluateTab('css', c.css || '', cssTrim, tierMode).complete : true;
        };
        if (motionTest(sol) && !motionTest(EMPTY)) {
          steps.push({
            tab: 'css',
            title: 'Prepara el estilo o transición CSS',
            instruction: `Completa en CSS la regla (<code>${motionToken}</code>) que usará JavaScript.`,
            voiceLine: `En CSS, prepara ${motionToken}.`,
            snippet: extractSnippet(sol.css, motionRe, 'i'),
            canInsertScaffold: cssLines > 14,
            scaffoldCode: cssTrim,
            test: motionTest,
          });
        }
      }

      (level.checks || []).filter(ch => ch.in === 'css').forEach(ch => {
        const test = makeStepTest(level, ch);
        if (test(sol) && !test(EMPTY)) {
          steps.push({
            tab: 'css',
            title: ch.not ? 'Ajuste fino CSS' : 'Completa la animación CSS',
            instruction: ch.hint,
            voiceLine: ch.hint,
            snippet: extractSnippet(sol.css, ch.re, ch.flags),
            test,
          });
        }
      });
    }

    // 3. JS al final
    if (jsTrim) {
      const hasDomQuery = /document\.(querySelector|getElementById)/.test(sol.js);
      const alreadyChecked = (level.checks || []).some(ch => ch.in === 'js' && /querySelector|getElementById|getContext/.test(ch.re));
      if (hasDomQuery && !alreadyChecked && sol.js.split('\n').length >= 4) {
        const jsConnTest = c => {
          if (!/document\.(querySelector|querySelectorAll|getElementById)\s*\(/i.test(c.js || '')) return false;
          const v = window.LAB?.validator;
          return v ? v.checkJsSyntax(c.js || '').ok : true;
        };
        if (jsConnTest(sol) && !jsConnTest(EMPTY)) {
          steps.push({
            tab: 'js',
            title: 'Conecta JS con tu HTML',
            instruction: 'En JS selecciona tus elementos usando <code>document.querySelector(...)</code> o <code>getElementById(...)</code>.',
            voiceLine: 'Pasa a JavaScript y conecta tus elementos del HTML.',
            snippet: sol.js.split('\n').slice(0, 4).join('\n').trim(),
            canInsertScaffold: sol.js.split('\n').length > 26,
            scaffoldCode: jsTrim,
            test: jsConnTest,
          });
        }
      }

      (level.checks || []).filter(ch => ch.in === 'js').forEach((ch, idx, arr) => {
        const test = makeStepTest(level, ch);
        if (test(sol) && !test(EMPTY)) {
          steps.push({
            tab: 'js',
            title: idx === arr.length - 1 ? 'Completa la lógica final' : 'Activa la mecánica JS',
            instruction: ch.hint,
            voiceLine: ch.hint,
            snippet: extractSnippet(sol.js, ch.re, ch.flags),
            canInsertScaffold: sol.js.split('\n').length > 30,
            scaffoldCode: jsTrim,
            test,
          });
        }
      });
    }

    // Asegurar que el último paso valide el nivel completo (todas las pestañas + sintaxis + checks)
    if (steps.length) {
      const last = steps[steps.length - 1];
      const prevTest = last.test;
      last.test = code => {
        if (!prevTest(code)) return false;
        const v = window.LAB?.validator;
        return v ? v.evaluateRound2Complete(level, code, tierMode, 0).allDone : true;
      };
    }

    return steps;
  }

  function getGamePlan(level) {
    const isBoss = level.id % 10 === 0;
    const sol = levelSolution(level);
    const round1 = buildRound1(level);
    const isFullCalco = (window.LAB?.ghost?.getDifficulty(level.id)?.mode || (level.id <= 80 ? 'full' : 'partial')) === 'full';
    const round2 = isFullCalco ? buildCalcoFullSteps(level) : generateSmartSteps(level);

    const round3 = {
      goal: level.mission,
      voiceLine: `Ronda tres, sin red ni calco. Editor en blanco. ${level.mission}`,
      hint: level.goldenRule,
      checks: level.checks || [],
      solution: sol,
      probeRequirements: {
        requireDom: Boolean(sol.html.trim()),
        requireCssMotion: level.stage >= 15 && level.stage <= 18 && level.id !== 179,
        requireNoErrors: true,
      },
    };

    const targetLangs = window.LAB?.validator?.getTargetLangs
      ? window.LAB.validator.getTargetLangs(level)
      : ['html', 'css', 'js'].filter(k => Boolean((level.solution?.[k] || '').trim()));

    return {
      levelId: level.id,
      isBoss,
      targetLangs,
      modeLabel: modeLabelFor(level),
      bossName: isBoss ? level.title.replace(/^JEFE(?:\s+FINAL)?:\s*/i, '') : '',
      bossMaxHp: 100,
      round1,
      round2,
      round3,
    };
  }

  window.LAB = window.LAB || {};
  window.LAB.steps = { getGamePlan, levelSolution, testRegex };
})();
