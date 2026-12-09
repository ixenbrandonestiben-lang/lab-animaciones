// Generador del plan de 3 rondas para los 200 niveles (desde editor vacio + Calco Fantasma).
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
      return code => testRegex(code, check);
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
      1:  '🧱 HTML · Cero Absoluto',
      2:  '🎨 CSS · Pintar y Forma',
      3:  '📐 CSS · Flex y Grid',
      4:  '🎭 CSS · Capas y Hover',
      5:  '⚡ Misión · Transiciones',
      6:  '🧊 Lab 3D · Espacio',
      7:  '💓 Motor · Keyframes',
      8:  '🖋️ Trazo Vivo · SVG',
      9:  '🧠 JS · Cero Absoluto',
      10: '🔌 JS · DOM y Eventos',
      11: '🪄 Reflejo · JS + CSS',
      12: '🪐 Física Real · 60 FPS',
      13: '🎆 Lienzo · Canvas',
      14: '🧩 UI de Producción',
      15: '🕹️ Fábrica de Juegos',
      16: '✨ Atajo · anime.js',
      17: '🎬 Orquesta · GSAP',
      18: '👑 Leyenda · GSAP Pro',
      19: '💎 Efectos de Agencia',
      20: '🏆 Maestría Total',
    };
    return map[level.stage] || '⚡ Misión Práctica';
  }

  function buildRound1(level) {
    const st = level.stage;
    const basePrompt = level.observe?.[0] || 'Mira cómo funciona la escena y prueba los controles en vivo.';
    let controls = [];

    if (st <= 2) {
      controls = [
        { type: 'range', id: 'zoom', label: 'Zoom visual', min: 0.7, max: 1.5, step: 0.1, value: 1, unit: 'x' },
        { type: 'button', id: 'replay', label: '⟲ Ver de nuevo' },
      ];
    } else if (st === 3 || st === 4) {
      controls = [
        { type: 'range', id: 'zoom', label: 'Zoom visual', min: 0.7, max: 1.5, step: 0.1, value: 1, unit: 'x' },
        { type: 'button', id: 'hoverToggle', label: '👆 Simular Hover' },
        { type: 'button', id: 'replay', label: '⟲ Reiniciar' },
      ];
    } else if (st === 5) {
      controls = [
        { type: 'range', id: 'dur', label: 'Duración', min: 0.1, max: 2.2, step: 0.1, value: 0.4, unit: 's' },
        { type: 'choice', id: 'ease', label: 'Curva', value: 'ease', options: [
          { label: 'linear', value: 'linear' },
          { label: 'ease-out', value: 'ease-out' },
          { label: 'gelatina', value: 'cubic-bezier(0.68, -0.55, 0.27, 1.55)' },
        ]},
        { type: 'button', id: 'hoverToggle', label: '👆 Simular Hover' },
      ];
    } else if (st === 6) {
      controls = [
        { type: 'range', id: 'speed', label: 'Velocidad', min: 0.25, max: 2.5, step: 0.25, value: 1, unit: 'x' },
        { type: 'button', id: 'hoverToggle', label: '🧊 Activar Transform / 3D' },
        { type: 'button', id: 'replay', label: '⟲ Repetir' },
      ];
    } else if (st === 7 || st === 8) {
      controls = [
        { type: 'range', id: 'speed', label: 'Velocidad', min: 0.25, max: 2.5, step: 0.25, value: 1, unit: 'x' },
        { type: 'button', id: 'pauseToggle', label: '⏸ Pausar / Seguir' },
        { type: 'button', id: 'replay', label: '⟲ Reiniciar' },
      ];
    } else if (st >= 9 && st <= 11) {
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

  // Pasos artesanales desde cero para Etapa 5 (ex Etapa 1: Transiciones CSS, niveles 41 al 50)
  function stage5Handcrafted(level) {
    const sol = levelSolution(level);
    const localIdx = level.id - 40; // 1..10
    const steps = [];

    if (localIdx === 1) {
      steps.push(
        {
          tab: 'html',
          title: 'Crea la caja en HTML',
          instruction: 'Escribe un <code>&lt;div class="caja"&gt;Tócame&lt;/div&gt;</code> en HTML (guíate del calco).',
          voiceLine: 'Paso uno en HTML. Crea una etiqueta div con la clase caja.',
          snippet: `<div class="caja"><span>Tócame</span></div>`,
          test: c => /<div[^>]*class\s*=\s*["'][^"']*\bcaja\b/i.test(c.html),
        },
        {
          tab: 'css',
          title: 'Dale tamaño y color en CSS',
          instruction: 'En CSS crea <code>.caja { ... }</code> con <code>width</code>, <code>height</code> y <code>background</code>.',
          voiceLine: 'Paso dos en CSS. Dale ancho, alto y color de fondo a punto caja.',
          snippet: `.caja {\n  width: 150px;\n  height: 150px;\n  background: #22d3ee;\n  border-radius: 26px;\n  display: grid;\n  place-items: center;\n}`,
          test: c => /\.caja\s*\{[^}]*(width|height)[^}]*background|\.caja\s*\{[^}]*background[^}]*(width|height)/is.test(c.css),
        },
        {
          tab: 'css',
          title: 'Haz que reaccione al mouse',
          instruction: 'Agrega <code>.caja:hover { transform: scale(1.22) rotate(12deg); }</code>.',
          voiceLine: 'Paso tres. Haz que punto caja crezca y gire con dos puntos hover.',
          snippet: `.caja:hover {\n  transform: scale(1.22) rotate(12deg);\n}`,
          test: c => /\.caja:hover\s*\{[^}]*transform\s*:/is.test(c.css),
        }
      );
    } else if (localIdx === 2) {
      steps.push(
        {
          tab: 'html',
          title: 'Arma la pista y las dos bolas',
          instruction: 'Crea <code>.pista</code> con <code>.bola.nerviosa</code> y <code>.bola.perezosa</code>.',
          voiceLine: 'Paso uno en HTML. Crea la pista con una bola nerviosa y una bola perezosa.',
          snippet: sol.html,
          canInsertScaffold: true,
          scaffoldCode: sol.html,
          test: c => /class\s*=\s*["'][^"']*\bpista\b/i.test(c.html) && /nerviosa/i.test(c.html) && /perezosa/i.test(c.html),
        },
        {
          tab: 'css',
          title: 'Dibuja la pista y las bolas',
          instruction: 'En CSS da estilo a <code>.pista</code> y <code>.bola</code> (ancho, alto, color).',
          voiceLine: 'Paso dos en CSS. Dale forma a punto pista y a punto bola.',
          snippet: `.pista { width: 320px; padding: 16px; background: #1a1f2e; border-radius: 16px; }\n.bola { width: 42px; height: 42px; border-radius: 50%; background: #22d3ee; }`,
          canInsertScaffold: true,
          scaffoldCode: sol.css,
          test: c => /\.bola\s*\{[^}]*(width|height)/is.test(c.css) && /\.pista\s*\{/is.test(c.css),
        },
        {
          tab: 'css',
          title: 'Mueve las bolas al hacer hover',
          instruction: 'Crea <code>.pista:hover .bola { transform: translateX(220px); }</code> y agrega <code>transition: 0.12s;</code> a <code>.nerviosa</code>.',
          voiceLine: 'Paso tres. Mueve las bolas al pasar el mouse y dale cero punto doce segundos a la nerviosa.',
          snippet: `.nerviosa { transition: 0.12s; }\n.pista:hover .bola { transform: translateX(220px); }`,
          test: c => /\.pista:hover[^{]*\{[^}]*transform\s*:/is.test(c.css) && /\.nerviosa\s*\{[^}]*transition\s*:/is.test(c.css),
        }
      );
    } else if (localIdx === 3) {
      steps.push(
        {
          tab: 'html',
          title: 'Crea la pista de carreras',
          instruction: 'Crea <code>.pista</code> con las naves <code>.nave.robot</code>, <code>.nave.cohete</code> y <code>.nave.freno</code>.',
          voiceLine: 'Paso uno en HTML. Crea la pista con tres naves.',
          snippet: sol.html,
          canInsertScaffold: true,
          scaffoldCode: sol.html,
          test: c => /pista/i.test(c.html) && /cohete/i.test(c.html) && /freno/i.test(c.html),
        },
        {
          tab: 'css',
          title: 'Estiliza la pista y el movimiento',
          instruction: 'En CSS dale estilo a <code>.pista</code>, <code>.nave</code> y agrega <code>.pista:hover .nave { transform: translateX(220px); }</code>.',
          voiceLine: 'Paso dos en CSS. Dibuja la pista y haz que las naves avancen.',
          snippet: sol.css,
          canInsertScaffold: true,
          scaffoldCode: sol.css,
          test: c => /\.nave\s*\{/is.test(c.css) && /:hover[^{]*\{[^}]*transform\s*:/is.test(c.css),
        }
      );
    } else if (localIdx === 4) {
      steps.push(
        {
          tab: 'html',
          title: 'Crea el botón de gelatina',
          instruction: 'En HTML escribe <code>&lt;button class="gelatina"&gt;BOOM&lt;/button&gt;</code>.',
          voiceLine: 'Paso uno en HTML. Crea un botón con la clase gelatina.',
          snippet: `<button class="gelatina">💥 BOOM</button>`,
          test: c => /class\s*=\s*["'][^"']*\bgelatina\b/i.test(c.html),
        },
        {
          tab: 'css',
          title: 'Diseña el botón y su :hover',
          instruction: 'Estiliza <code>.gelatina</code> y haz que crezca en <code>.gelatina:hover</code>.',
          voiceLine: 'Paso dos en CSS. Dale estilo a punto gelatina y haz que crezca con dos puntos hover.',
          snippet: sol.css,
          test: c => /\.gelatina\s*\{[^}]*(background|padding)/is.test(c.css) && /\.gelatina:hover\s*\{[^}]*transform\s*:/is.test(c.css),
        }
      );
    } else if (localIdx === 5) {
      steps.push(
        {
          tab: 'html',
          title: 'Crea el portal',
          instruction: 'Escribe <code>&lt;div class="portal"&gt;PORTAL&lt;/div&gt;</code> en HTML.',
          voiceLine: 'Paso uno en HTML. Crea un div con la clase portal.',
          snippet: `<div class="portal">PORTAL</div>`,
          test: c => /class\s*=\s*["'][^"']*\bportal\b/i.test(c.html),
        },
        {
          tab: 'css',
          title: 'Pinta el portal y su estado :hover',
          instruction: 'Estiliza <code>.portal</code> y cambia tamaño + color en <code>.portal:hover</code>.',
          voiceLine: 'Paso dos en CSS. Pinta punto portal y cambia su color y escala al pasar el mouse.',
          snippet: sol.css,
          test: c => /\.portal\s*\{[^}]*background/is.test(c.css) && /\.portal:hover\s*\{[^}]*transform/is.test(c.css),
        }
      );
    } else if (localIdx === 6) {
      steps.push(
        {
          tab: 'html',
          title: 'Crea las 5 barras del ecualizador',
          instruction: 'Crea un <code>&lt;div class="ecualizador"&gt;</code> con 5 <code>&lt;div class="barra"&gt;&lt;/div&gt;</code> dentro.',
          voiceLine: 'Paso uno en HTML. Crea el ecualizador con cinco barras adentro.',
          snippet: sol.html,
          canInsertScaffold: true,
          scaffoldCode: sol.html,
          test: c => /ecualizador/i.test(c.html) && (c.html.match(/barra/gi) || []).length >= 3,
        },
        {
          tab: 'css',
          title: 'Estiliza las barras y el :hover',
          instruction: 'Alinea <code>.ecualizador</code> con flex y anima <code>.barra</code> en <code>:hover</code>.',
          voiceLine: 'Paso dos en CSS. Alinea las barras y haz que se estiren al pasar el mouse.',
          snippet: sol.css,
          canInsertScaffold: true,
          scaffoldCode: sol.css,
          test: c => /\.barra\s*\{[^}]*(width|height)/is.test(c.css) && /:hover[^{]*\{[^}]*transform/is.test(c.css),
        }
      );
    } else if (localIdx === 7) {
      steps.push(
        {
          tab: 'html',
          title: 'Crea el botón PLAY',
          instruction: 'Escribe <code>&lt;button class="btn"&gt;▶ PLAY&lt;/button&gt;</code> en HTML.',
          voiceLine: 'Paso uno en HTML. Crea el botón con la clase b t n.',
          snippet: `<button class="btn">▶ PLAY</button>`,
          test: c => /<button[^>]*class\s*=\s*["'][^"']*\bbtn\b/i.test(c.html),
        },
        {
          tab: 'css',
          title: 'Dale aspecto 3D con sombra',
          instruction: 'Estiliza <code>.btn</code> con <code>background</code>, <code>padding</code>, <code>box-shadow</code> y <code>transition</code>.',
          voiceLine: 'Paso dos en CSS. Dale sombra abajo para que parezca un botón físico.',
          snippet: sol.css,
          test: c => /\.btn\s*\{[^}]*(background|padding)/is.test(c.css) && /\.btn\s*\{[^}]*transition\s*:/is.test(c.css),
        }
      );
    } else if (localIdx === 8) {
      steps.push(
        {
          tab: 'html',
          title: 'Crea la tarjeta con su cohete',
          instruction: 'Crea <code>.card</code> con un hijo <code>.cohete</code> adentro.',
          voiceLine: 'Paso uno en HTML. Crea una tarjeta card con el cohete adentro.',
          snippet: sol.html,
          canInsertScaffold: true,
          scaffoldCode: sol.html,
          test: c => /class\s*=\s*["'][^"']*\bcard\b/i.test(c.html) && /class\s*=\s*["'][^"']*\bcohete\b/i.test(c.html),
        },
        {
          tab: 'css',
          title: 'Prepara la tarjeta y el cohete',
          instruction: 'Estiliza <code>.card</code> y pon <code>transition</code> en <code>.cohete</code>.',
          voiceLine: 'Paso dos en CSS. Pinta la tarjeta y dale transición al cohete.',
          snippet: sol.css,
          canInsertScaffold: true,
          scaffoldCode: sol.css,
          test: c => /\.card\s*\{/is.test(c.css) && /\.cohete\s*\{[^}]*transition/is.test(c.css),
        }
      );
    } else if (localIdx === 9) {
      steps.push(
        {
          tab: 'html',
          title: 'Crea el enlace',
          instruction: 'Escribe <code>&lt;a class="link" href="#"&gt;Explorar el futuro&lt;/a&gt;</code> en HTML.',
          voiceLine: 'Paso uno en HTML. Crea un enlace con la clase link.',
          snippet: sol.html,
          test: c => /<a[^>]*class\s*=\s*["'][^"']*\blink\b/i.test(c.html),
        },
        {
          tab: 'css',
          title: 'Prepara la posición del enlace',
          instruction: 'Estiliza <code>.link</code> con <code>position: relative;</code>.',
          voiceLine: 'Paso dos en CSS. Pon position relative en punto link.',
          snippet: sol.css,
          test: c => /\.link\s*\{[^}]*position\s*:\s*relative/is.test(c.css),
        }
      );
    } else if (localIdx === 10) {
      steps.push(
        {
          tab: 'html',
          title: 'Forja el botón del Jefe',
          instruction: 'Crea <code>&lt;button class="pro-btn"&gt;&lt;span&gt;⚡ Desbloquear&lt;/span&gt;&lt;/button&gt;</code>.',
          voiceLine: 'Batalla de jefe. Paso uno en HTML: crea el botón pro guion btn con un span adentro.',
          snippet: sol.html,
          test: c => /class\s*=\s*["'][^"']*\bpro-btn\b/i.test(c.html) && /<span/i.test(c.html),
        },
        {
          tab: 'css',
          title: 'Cuerpo y relleno oculto ::before',
          instruction: 'Estiliza <code>.pro-btn</code> (<code>overflow: hidden;</code>) y <code>.pro-btn::before</code>.',
          voiceLine: 'Paso dos en CSS. Prepara el cuerpo del botón y el relleno de before.',
          snippet: sol.css,
          canInsertScaffold: true,
          scaffoldCode: sol.css,
          test: c => /\.pro-btn\s*\{[^}]*overflow\s*:\s*hidden/is.test(c.css) && /\.pro-btn::?before\s*\{[^}]*content\s*:/is.test(c.css),
        }
      );
    }

    (level.checks || []).forEach(ch => {
      steps.push({
        tab: ch.in,
        title: ch.not ? 'Ajuste fino final' : 'Completa el hechizo',
        instruction: ch.hint,
        voiceLine: ch.hint,
        snippet: extractSnippet(sol[ch.in], ch.re, ch.flags),
        test: makeStepTest(level, ch),
      });
    });

    return steps;
  }

  // Generador inteligente para cualquier nivel (1-200)
  function generateSmartSteps(level) {
    const sol = levelSolution(level);
    const steps = [];
    const htmlTrim = (sol.html || '').trim();
    const cssTrim = (sol.css || '').trim();
    const jsTrim = (sol.js || '').trim();
    const htmlLines = htmlTrim ? htmlTrim.split('\n').length : 0;
    const cssLines = cssTrim ? cssTrim.split('\n').length : 0;
    const isCalcoTier = level.id <= 40;

    // --- PASO 1: HTML desde cero ---
    if (htmlTrim) {
      const hasCanvas = /<canvas/i.test(sol.html);
      const hasSvg = /<svg/i.test(sol.html);
      const idMatches = [...sol.html.matchAll(/\bid\s*=\s*["']([a-zA-Z0-9_-]+)["']/g)].map(m => m[1]);
      const clsMatches = [...sol.html.matchAll(/\bclass\s*=\s*["']([^"']+)["']/g)]
        .flatMap(m => m[1].trim().split(/\s+/))
        .filter(Boolean);
      const firstTag = (sol.html.match(/<([a-z][a-z0-9]*)/i) || [])[1] || 'div';

      let reStr = `<${firstTag}`;
      let hintText = isCalcoTier
        ? 'Copia el código fantasma en HTML que ves de fondo en el editor.'
        : 'Crea la estructura HTML del nivel.';

      if (hasCanvas) {
        const cid = idMatches[0];
        reStr = cid ? `<canvas[^>]*id\\s*=\\s*["']${cid}["']` : '<canvas';
        hintText = cid
          ? `Crea un <code>&lt;canvas id="${cid}"&gt;&lt;/canvas&gt;</code> en el editor HTML.`
          : 'Crea un elemento <code>&lt;canvas&gt;&lt;/canvas&gt;</code> en el editor HTML.';
      } else if (hasSvg) {
        reStr = '<svg';
        hintText = 'Crea el contenedor <code>&lt;svg viewBox="..."&gt;...&lt;/svg&gt;</code> con su figura dentro.';
      } else if (clsMatches.length) {
        const mainCls = clsMatches[0];
        const secondCls = clsMatches.find(c => c !== mainCls && (sol.js.includes(c) || sol.css.includes(c)));
        reStr = secondCls
          ? `class\\s*=\\s*["'][^"']*\\b${mainCls}\\b[\\s\\S]*class\\s*=\\s*["'][^"']*\\b${secondCls}\\b`
          : `class\\s*=\\s*["'][^"']*\\b${mainCls}\\b`;
        hintText = isCalcoTier
          ? `Copia el HTML del fondo (creando <code>.${mainCls}</code>).`
          : secondCls
          ? `Crea <code>.${mainCls}</code> y <code>.${secondCls}</code> en HTML.`
          : `Crea un elemento con <code>class="${mainCls}"</code> en HTML.`;
      } else if (idMatches.length) {
        reStr = `id\\s*=\\s*["']${idMatches[0]}["']`;
        hintText = `Crea el elemento con <code>id="${idMatches[0]}"</code> en HTML.`;
      } else if (firstTag) {
        hintText = isCalcoTier
          ? `Copia el código HTML fantasma empezando con <code>&lt;${firstTag}&gt;</code>.`
          : `Crea la etiqueta <code>&lt;${firstTag}&gt;</code> en HTML.`;
      }

      const htmlTest = c => Boolean((c.html || '').trim()) && new RegExp(reStr, 'i').test(c.html);
      const htmlAlreadySoleCheck = (level.checks || []).length === 1 && level.checks[0].in === 'html' && !cssTrim && !jsTrim;

      if (htmlAlreadySoleCheck) {
        // Nivel puramente HTML de 1 check: divide en etiqueta de apertura + check completo
        const openTest = c => new RegExp(`<${firstTag}\\b`, 'i').test(c.html || '');
        if (openTest(sol) && !openTest(EMPTY)) {
          steps.push({
            tab: 'html',
            title: `Abre tu etiqueta <${firstTag}>`,
            instruction: `Empieza escribiendo <code>&lt;${firstTag}&gt;</code> copiando el texto fantasma del editor.`,
            voiceLine: `Paso uno en HTML. Escribe la etiqueta de apertura ${firstTag} guiándote del código fantasma.`,
            snippet: htmlTrim,
            test: openTest,
          });
        }
      } else if (htmlTest(sol) && !htmlTest(EMPTY)) {
        steps.push({
          tab: 'html',
          title: isCalcoTier ? 'Copia la estructura HTML' : 'Construye el HTML desde cero',
          instruction: hintText,
          voiceLine: `Paso uno en HTML. ${hintText}`,
          snippet: htmlTrim,
          canInsertScaffold: htmlLines > 7 && level.id > 40,
          scaffoldCode: htmlTrim,
          test: htmlTest,
        });
      }
    }

    // --- PASO 2: CSS base ---
    if (cssTrim) {
      const cssCheckRe = '\\{[^}]*(width|height|background|color|border|display|padding|margin|position|perspective|font-size|stroke|fill|min-height|gap|box-shadow|opacity|filter)\\s*:';
      const cssBaseTest = c => new RegExp(cssCheckRe, 'is').test(c.css || '');
      const hasCssMissionCheck = (level.checks || []).some(ch => ch.in === 'css' && !ch.not);
      // En niveles donde CSS solo tiene 1 regla corta y ya es el check de la mision (etapa 2), no duplicar si solo hay 1 propiedad
      const cssRulesCount = (cssTrim.match(/\{/g) || []).length;
      const skipExtraCss = level.stage === 2 && cssRulesCount === 1 && (level.checks || []).length === 1 && level.checks[0].in === 'css';

      if (!skipExtraCss && cssBaseTest(sol) && !cssBaseTest(EMPTY)) {
        const firstSel = (sol.css.match(/([.#a-zA-Z][^{,\n]*)\s*\{/) || [])[1]?.trim() || 'tu elemento';
        const cssInstr = isCalcoTier
          ? `Pasa a CSS y copia el estilo de <code>${firstSel}</code> sobre el texto fantasma.`
          : `En CSS estiliza <code>${firstSel}</code> con dimensiones, posición o color.`;
        steps.push({
          tab: 'css',
          title: 'Pinta y da forma en CSS',
          instruction: cssInstr,
          voiceLine: `Ahora pasa a CSS. Dale forma a ${firstSel}.`,
          snippet: sol.css.split('\n').slice(0, Math.min(12, cssLines)).join('\n').trim(),
          canInsertScaffold: (cssLines > 16 || (!hasCssMissionCheck && cssLines > 6)) && level.id > 40,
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
        const motionTest = c => new RegExp(motionRe, 'i').test(c.css || '');
        if (motionTest(sol) && !motionTest(EMPTY)) {
          steps.push({
            tab: 'css',
            title: 'Prepara el estado o transición CSS',
            instruction: `Agrega en CSS la regla (<code>${motionToken}</code>) que activará JavaScript.`,
            voiceLine: `En CSS, prepara ${motionToken}.`,
            snippet: extractSnippet(sol.css, motionRe, 'i'),
            canInsertScaffold: cssLines > 14 && level.id > 40,
            scaffoldCode: cssTrim,
            test: motionTest,
          });
        }
      }
    }

    // --- PASO 3: JS conexion inicial ---
    if (jsTrim) {
      const hasDomQuery = /document\.(querySelector|getElementById)/.test(sol.js);
      const alreadyChecked = (level.checks || []).some(ch => ch.in === 'js' && /querySelector|getElementById|getContext/.test(ch.re));
      if (hasDomQuery && !alreadyChecked && sol.js.split('\n').length >= 4) {
        const jsConnTest = c => /document\.(querySelector|querySelectorAll|getElementById)\s*\(/i.test(c.js || '');
        if (jsConnTest(sol) && !jsConnTest(EMPTY)) {
          steps.push({
            tab: 'js',
            title: 'Conecta JS con tu HTML',
            instruction: 'En JS selecciona tus elementos usando <code>document.querySelector(...)</code> o <code>getElementById(...)</code>.',
            voiceLine: 'Pasa a JavaScript y conecta tus elementos del HTML.',
            snippet: sol.js.split('\n').slice(0, 4).join('\n').trim(),
            canInsertScaffold: sol.js.split('\n').length > 26 && level.id > 40,
            scaffoldCode: jsTrim,
            test: jsConnTest,
          });
        }
      }
    }

    // --- PASOS FINALES: las misiones reales del nivel ---
    (level.checks || []).forEach((ch, idx) => {
      const test = makeStepTest(level, ch);
      if (!test(sol) || test(EMPTY)) return;
      steps.push({
        tab: ch.in,
        title: idx === level.checks.length - 1 ? 'Completa la animación final' : 'Activa la mecánica',
        instruction: ch.hint,
        voiceLine: ch.hint,
        snippet: extractSnippet(sol[ch.in], ch.re, ch.flags),
        canInsertScaffold: ch.in === 'js' && sol.js.split('\n').length > 30 && level.id > 40,
        scaffoldCode: (sol[ch.in] || '').trim(),
        test,
      });
    });

    if (steps.length < 2 && cssTrim && !steps.some(s => s.tab === 'css')) {
      steps.splice(1, 0, {
        tab: 'css',
        title: 'Estiliza la escena',
        instruction: 'Agrega los estilos en CSS siguiendo el calco fantasma.',
        voiceLine: 'Agrega los estilos en CSS.',
        snippet: cssTrim,
        test: c => (c.css || '').trim().length > 6,
      });
    }

    return steps;
  }

  function getGamePlan(level) {
    const isBoss = level.id % 10 === 0;
    const sol = levelSolution(level);
    const round1 = buildRound1(level);
    const round2 = level.stage === 5 ? stage5Handcrafted(level) : generateSmartSteps(level);

    const round3 = {
      goal: level.mission,
      voiceLine: `Ronda tres, sin red ni calco. Editor en blanco. ${level.mission}`,
      hint: level.goldenRule,
      checks: level.checks || [],
      solution: sol,
      probeRequirements: {
        requireDom: Boolean(sol.html.trim()),
        requireCssMotion: level.stage >= 5 && level.stage <= 8 && level.id !== 79,
        requireNoErrors: true,
      },
    };

    return {
      levelId: level.id,
      isBoss,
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
