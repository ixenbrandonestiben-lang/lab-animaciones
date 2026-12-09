// Generador del plan de 3 rondas para los 100 niveles (aprendizaje desde editor 100% vacio).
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
    if (level.id % 10 === 0) return '👑 JEFE · Componente UI';
    const map = {
      1: '⚡ Misión Arcade · Transiciones',
      2: '🧊 Lab 3D · Espacio',
      3: '💓 Motor Autónomo · Keyframes',
      4: '🖋️ Trazo Vivo · SVG',
      5: '🧠 Reflejo · JS + CSS',
      6: '🪐 Física Real · 60 FPS',
      7: '🎆 Lienzo Mágico · Canvas',
      8: '🪄 Atajo · anime.js',
      9: '🎬 Orquesta · GSAP',
      10: '👑 Nivel Leyenda · GSAP Pro',
    };
    return map[level.stage] || '⚡ Misión Práctica';
  }

  function buildRound1(level) {
    const st = level.stage;
    const basePrompt = level.observe?.[0] || 'Toca la vista previa y mueve los controles para ver qué cambia.';
    let controls = [];

    if (st === 1) {
      controls = [
        { type: 'range', id: 'dur', label: 'Duración', min: 0.1, max: 2.2, step: 0.1, value: 0.4, unit: 's' },
        { type: 'choice', id: 'ease', label: 'Curva', value: 'ease', options: [
          { label: 'linear', value: 'linear' },
          { label: 'ease-out', value: 'ease-out' },
          { label: 'gelatina', value: 'cubic-bezier(0.68, -0.55, 0.27, 1.55)' },
        ]},
        { type: 'button', id: 'hoverToggle', label: '👆 Simular Hover' },
      ];
    } else if (st === 2) {
      controls = [
        { type: 'range', id: 'speed', label: 'Velocidad', min: 0.25, max: 2.5, step: 0.25, value: 1, unit: 'x' },
        { type: 'button', id: 'hoverToggle', label: '🧊 Activar Transform / 3D' },
        { type: 'button', id: 'replay', label: '⟲ Repetir' },
      ];
    } else if (st === 3 || st === 4) {
      controls = [
        { type: 'range', id: 'speed', label: 'Velocidad', min: 0.25, max: 2.5, step: 0.25, value: 1, unit: 'x' },
        { type: 'button', id: 'pauseToggle', label: '⏸ Pausar / Seguir' },
        { type: 'button', id: 'replay', label: '⟲ Reiniciar' },
      ];
    } else if (st === 5) {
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

  // Pasos artesanales desde cero para Etapa 1 (niveles 1 al 10)
  function stage1Handcrafted(level) {
    const sol = levelSolution(level);
    const id = level.id;
    const steps = [];

    if (id === 1) {
      steps.push(
        {
          tab: 'html',
          title: 'Crea la caja en HTML',
          instruction: 'Escribe un <code>&lt;div class="caja"&gt;Tócame&lt;/div&gt;</code> en el editor HTML.',
          voiceLine: 'Paso uno en HTML. Crea una etiqueta div con la clase caja.',
          snippet: `<div class="caja"><span>Tócame</span></div>`,
          test: c => /<div[^>]*class\s*=\s*["'][^"']*\bcaja\b/i.test(c.html),
        },
        {
          tab: 'css',
          title: 'Dale tamaño y color en CSS',
          instruction: 'En CSS crea la regla <code>.caja { ... }</code> con <code>width</code>, <code>height</code> y <code>background</code>.',
          voiceLine: 'Paso dos en CSS. Dale ancho, alto y color de fondo a punto caja.',
          snippet: `.caja {\n  width: 150px;\n  height: 150px;\n  background: #22d3ee;\n  border-radius: 26px;\n  display: grid;\n  place-items: center;\n}`,
          test: c => /\.caja\s*\{[^}]*(width|height)[^}]*background|\.caja\s*\{[^}]*background[^}]*(width|height)/is.test(c.css),
        },
        {
          tab: 'css',
          title: 'Haz que reaccione al mouse',
          instruction: 'Agrega <code>.caja:hover { transform: scale(1.22) rotate(12deg); }</code> para moverla al pasar el mouse.',
          voiceLine: 'Paso tres. Haz que punto caja crezca y gire con dos puntos hover.',
          snippet: `.caja:hover {\n  transform: scale(1.22) rotate(12deg);\n}`,
          test: c => /\.caja:hover\s*\{[^}]*transform\s*:/is.test(c.css),
        }
      );
    } else if (id === 2) {
      steps.push(
        {
          tab: 'html',
          title: 'Arma la pista y las dos bolas',
          instruction: 'Crea una <code>.pista</code> con dos elementos: <code>.bola.nerviosa</code> y <code>.bola.perezosa</code>.',
          voiceLine: 'Paso uno en HTML. Crea la pista con una bola nerviosa y una bola perezosa.',
          snippet: sol.html,
          canInsertScaffold: true,
          scaffoldCode: sol.html,
          test: c => /class\s*=\s*["'][^"']*\bpista\b/i.test(c.html) && /nerviosa/i.test(c.html) && /perezosa/i.test(c.html),
        },
        {
          tab: 'css',
          title: 'Dibuja la pista y las bolas',
          instruction: 'En CSS da estilo a <code>.pista</code> y <code>.bola</code> (ancho, alto, bordes redondeados y color).',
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
          voiceLine: 'Paso tres. Mueve las bolas al pasar el mouse por la pista y dale cero punto doce segundos a la nerviosa.',
          snippet: `.nerviosa { transition: 0.12s; }\n.pista:hover .bola { transform: translateX(220px); }`,
          test: c => /\.pista:hover[^{]*\{[^}]*transform\s*:/is.test(c.css) && /\.nerviosa\s*\{[^}]*transition\s*:/is.test(c.css),
        }
      );
    } else if (id === 3) {
      steps.push(
        {
          tab: 'html',
          title: 'Crea la pista de carreras',
          instruction: 'Crea <code>.pista</code> con las naves <code>.nave.robot</code>, <code>.nave.cohete</code> y <code>.nave.freno</code>.',
          voiceLine: 'Paso uno en HTML. Crea la pista con tres naves: robot, cohete y freno.',
          snippet: sol.html,
          canInsertScaffold: true,
          scaffoldCode: sol.html,
          test: c => /pista/i.test(c.html) && /cohete/i.test(c.html) && /freno/i.test(c.html),
        },
        {
          tab: 'css',
          title: 'Estiliza la pista y el movimiento',
          instruction: 'En CSS dale estilo a <code>.pista</code>, <code>.nave</code> y agrega <code>.pista:hover .nave { transform: translateX(220px); }</code>.',
          voiceLine: 'Paso dos en CSS. Dibuja la pista y haz que las naves avancen cuando el mouse entre.',
          snippet: `.pista { width: 320px; padding: 14px; background: #1a1f2e; }\n.nave { display: inline-block; font-size: 28px; transition: transform 1.2s; }\n.pista:hover .nave { transform: translateX(220px); }`,
          canInsertScaffold: true,
          scaffoldCode: sol.css,
          test: c => /\.nave\s*\{/is.test(c.css) && /:hover[^{]*\{[^}]*transform\s*:/is.test(c.css),
        }
      );
    } else if (id === 4) {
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
          instruction: 'Estiliza <code>.gelatina</code> (padding, color, border-radius) y haz que crezca en <code>.gelatina:hover</code>.',
          voiceLine: 'Paso dos en CSS. Dale estilo a punto gelatina y haz que crezca con dos puntos hover.',
          snippet: `.gelatina {\n  padding: 18px 34px;\n  border: 0;\n  border-radius: 18px;\n  background: #f472b6;\n  color: #fff;\n  font-weight: 800;\n}\n.gelatina:hover {\n  transform: scale(1.25);\n}`,
          test: c => /\.gelatina\s*\{[^}]*(background|padding)/is.test(c.css) && /\.gelatina:hover\s*\{[^}]*transform\s*:/is.test(c.css),
        }
      );
    } else if (id === 5) {
      steps.push(
        {
          tab: 'html',
          title: 'Crea el portal',
          instruction: 'Escribe <code>&lt;div class="portal"&gt;PORTAL&lt;/div&gt;</code> en el HTML.',
          voiceLine: 'Paso uno en HTML. Crea un div con la clase portal.',
          snippet: `<div class="portal">PORTAL</div>`,
          test: c => /class\s*=\s*["'][^"']*\bportal\b/i.test(c.html),
        },
        {
          tab: 'css',
          title: 'Pinta el portal y su estado :hover',
          instruction: 'Estiliza <code>.portal</code> con tamaño y <code>background</code>, y cambia tamaño + color en <code>.portal:hover</code>.',
          voiceLine: 'Paso dos en CSS. Pinta punto portal y cambia su color y escala al pasar el mouse.',
          snippet: `.portal {\n  width: 140px; height: 140px; border-radius: 28px;\n  display: grid; place-items: center;\n  background: #38bdf8;\n}\n.portal:hover {\n  background: #f472b6;\n  transform: scale(1.25) rotate(15deg);\n}`,
          test: c => /\.portal\s*\{[^}]*background/is.test(c.css) && /\.portal:hover\s*\{[^}]*transform/is.test(c.css),
        }
      );
    } else if (id === 6) {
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
          instruction: 'Pon <code>display: flex</code> en <code>.ecualizador</code>, tamaño y <code>transition: transform 0.3s;</code> en <code>.barra</code>, y escala en <code>.ecualizador:hover .barra</code>.',
          voiceLine: 'Paso dos en CSS. Alinea las barras y haz que se estiren al pasar el mouse.',
          snippet: `.ecualizador { display: flex; gap: 10px; align-items: end; height: 130px; }\n.barra { width: 22px; height: 100px; background: #22d3ee; transition: transform .3s; }\n.ecualizador:hover .barra { transform: scaleY(1.4); }`,
          canInsertScaffold: true,
          scaffoldCode: sol.css,
          test: c => /\.barra\s*\{[^}]*(width|height)/is.test(c.css) && /:hover[^{]*\{[^}]*transform/is.test(c.css),
        }
      );
    } else if (id === 7) {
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
          voiceLine: 'Paso dos en CSS. Dale sombra sólida abajo para que parezca un botón físico.',
          snippet: `.btn {\n  padding: 16px 32px; border: 0; border-radius: 14px;\n  background: #22d3ee; color: #08121a; font-weight: 800;\n  box-shadow: 0 8px 0 #0891b2;\n  transition: transform 0.12s, box-shadow 0.12s;\n}`,
          test: c => /\.btn\s*\{[^}]*(background|padding)/is.test(c.css) && /\.btn\s*\{[^}]*transition\s*:/is.test(c.css),
        }
      );
    } else if (id === 8) {
      steps.push(
        {
          tab: 'html',
          title: 'Crea la tarjeta con su cohete',
          instruction: 'Crea <code>&lt;div class="card"&gt;</code> con un hijo <code>&lt;div class="cohete"&gt;🚀&lt;/div&gt;</code> y texto.',
          voiceLine: 'Paso uno en HTML. Crea una tarjeta card con el cohete adentro.',
          snippet: sol.html,
          canInsertScaffold: true,
          scaffoldCode: sol.html,
          test: c => /class\s*=\s*["'][^"']*\bcard\b/i.test(c.html) && /class\s*=\s*["'][^"']*\bcohete\b/i.test(c.html),
        },
        {
          tab: 'css',
          title: 'Prepara la tarjeta y el cohete',
          instruction: 'Estiliza <code>.card</code> (fondo, padding, borde) y pon <code>transition: transform 0.4s;</code> en <code>.cohete</code>.',
          voiceLine: 'Paso dos en CSS. Pinta la tarjeta y dale transición al cohete.',
          snippet: `.card { display: flex; gap: 16px; align-items: center; padding: 20px; border-radius: 18px; background: #1b2030; }\n.cohete { font-size: 34px; transition: transform 0.4s cubic-bezier(.34,1.56,.64,1); }`,
          canInsertScaffold: true,
          scaffoldCode: sol.css,
          test: c => /\.card\s*\{/is.test(c.css) && /\.cohete\s*\{[^}]*transition/is.test(c.css),
        }
      );
    } else if (id === 9) {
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
          instruction: 'Estiliza <code>.link</code> con <code>position: relative;</code> para que su línea invisible se sujete a él.',
          voiceLine: 'Paso dos en CSS. Pon position relative en punto link.',
          snippet: `.link {\n  position: relative;\n  color: #e8e8f0;\n  text-decoration: none;\n  font-size: 22px;\n  font-weight: 700;\n}`,
          test: c => /\.link\s*\{[^}]*position\s*:\s*relative/is.test(c.css),
        }
      );
    } else if (id === 10) {
      steps.push(
        {
          tab: 'html',
          title: 'Forja el botón del Jefe',
          instruction: 'Crea <code>&lt;button class="pro-btn"&gt;&lt;span&gt;⚡ Desbloquear&lt;/span&gt;&lt;/button&gt;</code> en HTML.',
          voiceLine: 'Batalla de jefe. Paso uno en HTML: crea el botón pro guion btn con un span adentro.',
          snippet: sol.html,
          test: c => /class\s*=\s*["'][^"']*\bpro-btn\b/i.test(c.html) && /<span/i.test(c.html),
        },
        {
          tab: 'css',
          title: 'Cuerpo y relleno oculto ::before',
          instruction: 'Estiliza <code>.pro-btn</code> (<code>position: relative; overflow: hidden;</code>) y <code>.pro-btn::before</code> escondido con <code>translateX(-100%)</code>.',
          voiceLine: 'Paso dos en CSS. Prepara el cuerpo del botón y esconde el relleno de before a la izquierda.',
          snippet: `.pro-btn { position: relative; overflow: hidden; padding: 16px 34px; border: 2px solid #22d3ee; border-radius: 14px; background: #141824; color: #fff; font-weight: 800; }\n.pro-btn span { position: relative; z-index: 1; }\n.pro-btn::before { content: ""; position: absolute; inset: 0; background: #22d3ee; transform: translateX(-100%); transition: transform 0.35s; }`,
          canInsertScaffold: true,
          scaffoldCode: sol.css,
          test: c => /\.pro-btn\s*\{[^}]*overflow\s*:\s*hidden/is.test(c.css) && /\.pro-btn::?before\s*\{[^}]*content\s*:/is.test(c.css),
        }
      );
    }

    // Agregar las verificaciones finales reales del nivel como los pasos decisivos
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

  // Generador inteligente para niveles 11 a 100
  function generateSmartSteps(level) {
    const sol = levelSolution(level);
    const steps = [];
    const htmlLines = (sol.html || '').trim() ? sol.html.trim().split('\n').length : 0;
    const cssLines = (sol.css || '').trim() ? sol.css.trim().split('\n').length : 0;

    // --- PASO 1: HTML desde cero ---
    if (sol.html.trim()) {
      const hasCanvas = /<canvas/i.test(sol.html);
      const hasSvg = /<svg/i.test(sol.html);
      const idMatches = [...sol.html.matchAll(/\bid\s*=\s*["']([a-zA-Z0-9_-]+)["']/g)].map(m => m[1]);
      const clsMatches = [...sol.html.matchAll(/\bclass\s*=\s*["']([^"']+)["']/g)]
        .flatMap(m => m[1].trim().split(/\s+/))
        .filter(Boolean);

      let reStr = '<[a-z]+';
      let hintText = 'Crea la estructura HTML del nivel.';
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
        hintText = secondCls
          ? `Crea el contenedor <code>.${mainCls}</code> y el elemento <code>.${secondCls}</code> en HTML.`
          : `Crea un elemento con <code>class="${mainCls}"</code> en el editor HTML.`;
      } else if (idMatches.length) {
        reStr = `id\\s*=\\s*["']${idMatches[0]}["']`;
        hintText = `Crea el elemento con <code>id="${idMatches[0]}"</code> en HTML.`;
      }

      const htmlTest = c => {
        if (!(c.html || '').trim()) return false;
        return new RegExp(reStr, 'i').test(c.html);
      };

      if (htmlTest(sol) && !htmlTest(EMPTY)) {
        steps.push({
          tab: 'html',
          title: 'Construye el HTML desde cero',
          instruction: hintText,
          voiceLine: `Paso uno en HTML. ${hintText}`,
          snippet: sol.html.trim(),
          canInsertScaffold: htmlLines > 5,
          scaffoldCode: sol.html.trim(),
          test: htmlTest,
        });
      }
    }

    // --- PASO 2: CSS base ---
    if (sol.css.trim()) {
      const cssCheckRe = '\\{[^}]*(width|height|background|color|border|display|padding|margin|position|perspective|font-size|stroke|fill|min-height)\\s*:';
      const cssBaseTest = c => new RegExp(cssCheckRe, 'is').test(c.css || '');
      const hasCssMissionCheck = (level.checks || []).some(ch => ch.in === 'css' && !ch.not);
      // En niveles donde solo hay 1 regla corta y la mision esta en CSS, aun pedimos primero el cuerpo visual si tiene propiedades visuales
      if (cssBaseTest(sol) && !cssBaseTest(EMPTY)) {
        const firstSel = (sol.css.match(/([.#a-zA-Z][^{,\n]*)\s*\{/) || [])[1]?.trim() || 'tu elemento';
        const cssInstr = `En CSS estiliza <code>${firstSel}</code> con dimensiones, posición o color (ej. <code>width</code>, <code>height</code>, <code>background</code>).`;
        steps.push({
          tab: 'css',
          title: 'Pinta y da forma en CSS',
          instruction: cssInstr,
          voiceLine: `Ahora pasa a CSS. Dale tamaño, posición o color a ${firstSel}.`,
          snippet: sol.css.split('\n').slice(0, Math.min(12, cssLines)).join('\n').trim(),
          canInsertScaffold: cssLines > 16 || (!hasCssMissionCheck && cssLines > 6),
          scaffoldCode: sol.css.trim(),
          test: cssBaseTest,
        });
      }

      // Si el nivel es de JS (etapas 5..10) pero su CSS tiene estados/transiciones/keyframes, agrega un paso CSS intermedio
      const allChecksInJs = (level.checks || []).every(ch => ch.in === 'js');
      const cssMotionMatch = sol.css.match(/@keyframes\s+[a-z0-9_-]+|transition\s*:|transform\s*:|:hover|\.[a-z0-9_-]+\.(?:activo|girar|abierto|visible|volando|ver)\b/i);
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
            instruction: `Agrega en CSS la regla de movimiento o estado (<code>${motionToken}</code>) que usará JavaScript.`,
            voiceLine: `En CSS, prepara ${motionToken} para que la animación sea fluida.`,
            snippet: extractSnippet(sol.css, motionRe, 'i'),
            canInsertScaffold: cssLines > 14,
            scaffoldCode: sol.css.trim(),
            test: motionTest,
          });
        }
      }
    }

    // --- PASO 3: JS conexion inicial (cuando aplica y no duplica checks) ---
    if (sol.js.trim()) {
      const hasDomQuery = /document\.(querySelector|getElementById)/.test(sol.js);
      const alreadyChecked = (level.checks || []).some(ch => ch.in === 'js' && /querySelector|getElementById|getContext/.test(ch.re));
      if (hasDomQuery && !alreadyChecked && sol.js.split('\n').length >= 4) {
        const jsConnTest = c => /document\.(querySelector|querySelectorAll|getElementById)\s*\(/i.test(c.js || '');
        if (jsConnTest(sol) && !jsConnTest(EMPTY)) {
          steps.push({
            tab: 'js',
            title: 'Conecta JS con tu HTML',
            instruction: 'En JS selecciona tus elementos del HTML usando <code>document.querySelector(...)</code> o <code>getElementById(...)</code>.',
            voiceLine: 'Pasa a JavaScript. Conecta tus elementos del HTML usando query selector o get element by i d.',
            snippet: sol.js.split('\n').slice(0, 4).join('\n').trim(),
            canInsertScaffold: sol.js.split('\n').length > 26,
            scaffoldCode: sol.js.trim(),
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
        canInsertScaffold: ch.in === 'js' && sol.js.split('\n').length > 30,
        scaffoldCode: sol[ch.in].trim(),
        test,
      });
    });

    // Garantía de mínimo 3 pasos si algún nivel tuvo menos
    if (steps.length < 3 && sol.css.trim() && !steps.some(s => s.tab === 'css')) {
      steps.splice(1, 0, {
        tab: 'css',
        title: 'Estiliza la escena',
        instruction: 'Agrega estilos básicos en CSS para dar tamaño y color a tu escena.',
        voiceLine: 'Agrega los estilos básicos en CSS.',
        snippet: sol.css.trim(),
        test: c => (c.css || '').trim().length > 8,
      });
    }

    return steps;
  }

  function getGamePlan(level) {
    const isBoss = level.id % 10 === 0;
    const sol = levelSolution(level);
    const round1 = buildRound1(level);
    const round2 = level.stage === 1 ? stage1Handcrafted(level) : generateSmartSteps(level);

    const round3 = {
      goal: level.mission,
      voiceLine: `Ronda tres, sin red. Editor en blanco. ${level.mission}`,
      hint: level.goldenRule,
      checks: level.checks || [],
      solution: sol,
      probeRequirements: {
        requireDom: Boolean(sol.html.trim()),
        requireCssMotion: level.stage <= 4 && level.id !== 39,
        requireNoErrors: true,
      },
    };

    return {
      levelId: level.id,
      isBoss,
      modeLabel: modeLabelFor(level),
      bossName: isBoss ? level.title.replace(/^JEFE:\s*/i, '') : '',
      bossMaxHp: 100,
      round1,
      round2,
      round3,
    };
  }

  window.LAB = window.LAB || {};
  window.LAB.steps = { getGamePlan, levelSolution, testRegex };
})();
