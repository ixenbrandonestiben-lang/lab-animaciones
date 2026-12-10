// Validador estricto de sintaxis y completitud real para Calco Fantasma y Ronda 2/3.
// Evita que un nivel se complete con 1 o 2 lineas o sintaxis rota sin cerrar.
(() => {
  'use strict';

  const PAIRED_TAGS = [
    'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'div', 'span', 'strong', 'em', 'b', 'i',
    'mark', 'small', 'code', 'pre', 'blockquote', 'cite', 'sub', 'sup', 'del',
    'button', 'a', 'ul', 'ol', 'li', 'dl', 'dt', 'dd',
    'section', 'article', 'header', 'footer', 'main', 'nav', 'aside',
    'figure', 'figcaption', 'details', 'summary', 'time',
    'label', 'form', 'textarea', 'select', 'option', 'fieldset', 'legend',
    'table', 'thead', 'tbody', 'tr', 'th', 'td',
    'svg', 'canvas', 'g', 'defs', 'lineargradient', 'text',
  ];

  const HTML_INDENT_PARENTS = new Set([
    'div', 'section', 'article', 'header', 'footer', 'main', 'nav', 'aside',
    'ul', 'ol', 'dl', 'form', 'fieldset', 'figure', 'details', 'select',
    'blockquote', 'table', 'thead', 'tbody', 'tr',
    'svg', 'g', 'defs', 'lineargradient',
  ]);

  function stripCssComments(s) {
    return (s || '').replace(/\/\*[\s\S]*?\*\//g, '');
  }
  function stripJsComments(s) {
    return (s || '').replace(/\/\/[^\n]*/g, '').replace(/\/\*[\s\S]*?\*\//g, '');
  }
  function stripHtmlComments(s) {
    return (s || '').replace(/<!--[\s\S]*?-->/g, '');
  }

  function checkHtmlSyntax(html) {
    const clean = stripHtmlComments(html).trim();
    if (!clean) return { ok: true, reason: '' };
    if (/<[^>]*$/.test(clean)) {
      return { ok: false, reason: 'Falta cerrar el símbolo > en una etiqueta HTML.' };
    }
    for (const tag of PAIRED_TAGS) {
      const openRe = new RegExp(`<${tag}(?:\\s[^>]*)?>`, 'gi');
      const selfRe = new RegExp(`<${tag}(?:\\s[^>]*)?/>`, 'gi');
      const closeRe = new RegExp(`</${tag}\\s*>`, 'gi');
      const opens = (clean.match(openRe) || []).length - (clean.match(selfRe) || []).length;
      const closes = (clean.match(closeRe) || []).length;
      if (opens > closes) {
        return { ok: false, reason: `Falta cerrar la etiqueta </${tag}>.` };
      }
      if (closes > opens) {
        return { ok: false, reason: `Hay un cierre </${tag}> sin apertura <${tag}>.` };
      }
    }
    return { ok: true, reason: '' };
  }

  function checkCssSyntax(css) {
    const clean = stripCssComments(css).trim();
    if (!clean) return { ok: true, reason: '' };
    const opens = (clean.match(/\{/g) || []).length;
    const closes = (clean.match(/\}/g) || []).length;
    if (opens === 0) {
      return { ok: false, reason: 'Falta abrir llaves { ... } en tu regla CSS.' };
    }
    if (opens > closes) {
      return { ok: false, reason: 'Falta cerrar una llave } en CSS.' };
    }
    if (closes > opens) {
      return { ok: false, reason: 'Sobra una llave de cierre } en CSS.' };
    }
    if (/\{\s*\}/.test(clean)) {
      return { ok: false, reason: 'Hay una regla CSS vacía { } sin propiedades adentro.' };
    }
    if (/[a-z-]+\s*:\s*[;}]/i.test(clean)) {
      return { ok: false, reason: 'Hay una propiedad CSS sin valor después de los dos puntos (:).' };
    }
    // Detecta falta de ; entre dos propiedades dentro de una misma regla
    const lines = clean.split('\n');
    let depth = 0;
    let pDepth = 0;
    for (let i = 0; i < lines.length; i++) {
      const l = lines[i].trim();
      const prevDepth = depth;
      const prevP = pDepth;
      for (const ch of l) {
        if (ch === '{') depth++;
        else if (ch === '}') depth = Math.max(0, depth - 1);
        else if (ch === '(') pDepth++;
        else if (ch === ')') pDepth = Math.max(0, pDepth - 1);
      }
      if (prevDepth > 0 && prevP === 0 && pDepth === 0 && /^[a-z-]+\s*:\s*[^;{},(]+$/i.test(l)) {
        // Buscar la siguiente linea no vacia
        let next = '';
        for (let j = i + 1; j < lines.length; j++) {
          if (lines[j].trim()) { next = lines[j].trim(); break; }
        }
        if (/^[a-z-]+\s*:/i.test(next) && !/,\s*$/.test(l)) {
          return { ok: false, reason: `Falta el punto y coma ; al final de "${l}".` };
        }
      }
    }
    return { ok: true, reason: '' };
  }

  function checkJsSyntax(js) {
    const clean = (js || '').trim();
    if (!clean) return { ok: true, reason: '' };
    try {
      new Function(clean);
      return { ok: true, reason: '' };
    } catch (err) {
      return { ok: false, reason: `Error de sintaxis JS: ${err && err.message ? err.message : 'revisa paréntesis o llaves'}` };
    }
  }

  function hasCrammedHtmlLine(text) {
    const clean = stripHtmlComments(text || '').trim();
    if (!clean) return false;
    return clean.split('\n').some(line => {
      const blocks = line.match(/<(div|section|article|header|footer|main|nav|aside|ul|ol|li|form|fieldset|figure|h[1-6]|p)\b/gi) || [];
      return blocks.length >= 3;
    });
  }

  function checkCleanCode(lang, userText, solText = '') {
    const text = (userText || '').replace(/\r\n/g, '\n');
    if (!text.trim()) return { ok: true };
    const lines = text.split('\n');

    for (let i = 0; i < lines.length; i++) {
      if (lines[i].includes('\t')) {
        return {
          ok: false,
          line: i,
          rule: 'tabs',
          title: 'Tabulación real detectada (usa 2 espacios)',
          what: 'La industria prohíbe mezclar tabulaciones reales (\\t) porque cada editor las dibuja de distinto ancho.',
          fix: 'Reemplaza la tabulación por 2 espacios exactos.',
        };
      }
    }

    if (lang === 'html') {
      const solClean = stripHtmlComments(solText || '').trim();
      const solNonEmpty = solClean ? solClean.split('\n').map(l => l.trim()).filter(Boolean).length : 0;
      const solHasCrammed = hasCrammedHtmlLine(solText);
      const stack = [];
      let inPre = false;
      let inCodeBlock = false;

      for (let i = 0; i < lines.length; i++) {
        const raw = lines[i];
        const clean = stripHtmlComments(raw).trim();
        if (!clean) continue;

        if (!inPre && !inCodeBlock && !solHasCrammed && (solNonEmpty >= 3 || !solClean)) {
          const blocks = clean.match(/<(div|section|article|header|footer|main|nav|aside|ul|ol|li|form|fieldset|figure|h[1-6]|p)\b/gi) || [];
          if (blocks.length >= 3) {
            return {
              ok: false,
              line: i,
              rule: 'html-crammed',
              title: 'Etiquetas HTML amontonadas en una línea',
              what: 'Poner muchas etiquetas bloque en una sola línea vuelve imposible leer la jerarquía del proyecto en equipo.',
              fix: 'Separa cada etiqueta en su propia línea con sangría de 2 espacios.',
            };
          }
        }

        const closesFirst = clean.match(/^<\/([a-z][a-z0-9-]*)\s*>/i);
        const effectiveDepth = closesFirst ? Math.max(0, stack.length - 1) : stack.length;
        if (!inPre && !inCodeBlock && effectiveDepth > 0) {
          const spaces = raw.match(/^ */)[0].length;
          if (spaces < 2 || spaces % 2 !== 0) {
            return {
              ok: false,
              line: i,
              rule: 'html-indent',
              title: 'Falta sangría de 2 espacios en HTML',
              what: `Todo elemento hijo dentro de <${stack[stack.length - 1]}> debe llevar sangría en múltiplos de 2 espacios (tienes ${spaces}).`,
              fix: `Agrega ${Math.max(2, effectiveDepth * 2)} espacios al inicio de esta línea.`,
            };
          }
        }

        for (const m of clean.matchAll(/<\/?([a-z][a-z0-9-]*)[^>]*?(\/?)>/gi)) {
          const full = m[0];
          const tag = m[1].toLowerCase();
          const isSelf = Boolean(m[2]);
          const isClose = full.startsWith('</');
          if (tag === 'pre') inPre = !isClose && !isSelf;
          if (tag === 'code') inCodeBlock = !isClose && !isSelf;
          if (!HTML_INDENT_PARENTS.has(tag)) continue;
          if (isClose) {
            const idx = stack.lastIndexOf(tag);
            if (idx !== -1) stack.splice(idx, 1);
          } else if (!isSelf) {
            stack.push(tag);
          }
        }
      }
      return { ok: true };
    }

    if (lang === 'css') {
      const solClean = stripCssComments(solText || '');
      const solHasInlineBlocks = /\{[^}\n]*:[^}\n]*\}/.test(solClean);
      let braceDepth = 0;
      let parenDepth = 0;

      for (let i = 0; i < lines.length; i++) {
        const raw = lines[i];
        const clean = stripCssComments(raw).trim();
        if (!clean) continue;
        const prevBrace = braceDepth;
        const prevParen = parenDepth;

        if (!solHasInlineBlocks && /\{[^}\n]*:[^}\n]*\}/.test(clean)) {
          return {
            ok: false,
            line: i,
            rule: 'css-inline-rule',
            title: 'Regla CSS compactada en una sola línea',
            what: 'En equipos reales cada propiedad CSS va en su propia línea para evitar conflictos de Git y facilitar cambios.',
            fix: 'Abre "{", baja cada propiedad con 2 espacios y cierra "}" en otra línea.',
          };
        }

        if (prevBrace > 0 && !clean.startsWith('}')) {
          const spaces = raw.match(/^ */)[0].length;
          if (prevParen === 0 && (spaces < 2 || spaces % 2 !== 0)) {
            return {
              ok: false,
              line: i,
              rule: 'css-indent',
              title: 'Sangría obligatoria de 2 espacios en CSS',
              what: `Las propiedades dentro de { } deben ir alineadas con múltiplos de 2 espacios (tienes ${spaces}).`,
              fix: `Agrega ${prevBrace * 2} espacios al inicio de esta línea.`,
            };
          }
        }

        if (/:\s*[^;{}]+\s*\}/.test(clean) && !/;\s*\}/.test(clean)) {
          return {
            ok: false,
            line: i,
            rule: 'css-semi',
            title: 'Falta punto y coma ";" antes de cerrar }',
            what: 'Aunque CSS a veces tolera omitir el último ";", al agregar otra propiedad rompe toda la regla.',
            fix: 'Escribe ";" justo al terminar el valor de la propiedad.',
          };
        }

        for (const ch of clean) {
          if (ch === '{') braceDepth++;
          else if (ch === '}') braceDepth = Math.max(0, braceDepth - 1);
          else if (ch === '(') parenDepth++;
          else if (ch === ')') parenDepth = Math.max(0, parenDepth - 1);
        }

        if (prevBrace > 0 && prevParen === 0 && parenDepth === 0 && /^([a-z-]+|--[a-z0-9-]+)\s*:\s*[^;{},(]+$/i.test(clean) && !/,\s*$/.test(clean)) {
          let nextClean = '';
          for (let j = i + 1; j < lines.length; j++) {
            const t = stripCssComments(lines[j]).trim();
            if (t) { nextClean = t; break; }
          }
          if (!nextClean || nextClean.startsWith('}') || /^([a-z-]+|--[a-z0-9-]+)\s*:/i.test(nextClean)) {
            return {
              ok: false,
              line: i,
              rule: 'css-semi',
              title: 'Falta punto y coma ";" al final de la propiedad',
              what: 'Toda propiedad CSS en producción debe terminar con ";" incluso si es la última antes de "}".',
              fix: 'Agrega ";" al final de esta línea.',
            };
          }
        }
      }
      return { ok: true };
    }

    if (lang === 'js') {
      let braceDepth = 0;
      for (let i = 0; i < lines.length; i++) {
        const raw = lines[i];
        const clean = stripJsComments(raw).trim();
        if (!clean) continue;
        const prevBrace = braceDepth;
        if (prevBrace > 0 && !/^[}\])]/.test(clean)) {
          const spaces = raw.match(/^ */)[0].length;
          if (spaces < 2) {
            return {
              ok: false,
              line: i,
              rule: 'js-indent',
              title: 'Falta sangría dentro de bloque { } en JS',
              what: 'Las instrucciones dentro de funciones, condicionales o bucles deben indentarse con 2 espacios.',
              fix: 'Agrega 2 espacios al inicio de esta línea.',
            };
          }
        }
        for (const ch of clean) {
          if (ch === '{') braceDepth++;
          else if (ch === '}') braceDepth = Math.max(0, braceDepth - 1);
        }
      }
    }

    return { ok: true };
  }

  function checkSyntax(code, sol) {
    const htmlRes = sol?.html?.trim() ? checkHtmlSyntax(code.html || '') : { ok: true, reason: '' };
    if (!htmlRes.ok) return { ok: false, lang: 'html', reason: htmlRes.reason };
    const cssRes = sol?.css?.trim() ? checkCssSyntax(code.css || '') : { ok: true, reason: '' };
    if (!cssRes.ok) return { ok: false, lang: 'css', reason: cssRes.reason };
    const jsRes = sol?.js?.trim() ? checkJsSyntax(code.js || '') : { ok: true, reason: '' };
    if (!jsRes.ok) return { ok: false, lang: 'js', reason: jsRes.reason };
    return { ok: true, lang: '', reason: '' };
  }

  function extractStructureTokens(lang, text) {
    const tokens = new Set();
    if (lang === 'html') {
      const clean = stripHtmlComments(text);
      for (const m of clean.matchAll(/<([a-z][a-z0-9-]*)/gi)) tokens.add('tag:' + m[1].toLowerCase());
      for (const m of clean.matchAll(/\bclass\s*=\s*["']([^"']+)["']/gi)) {
        m[1].trim().split(/\s+/).filter(Boolean).forEach(c => tokens.add('cls:' + c));
      }
      for (const m of clean.matchAll(/\bid\s*=\s*["']([^"']+)["']/gi)) {
        tokens.add('id:' + m[1].trim());
      }
    } else if (lang === 'css') {
      const clean = stripCssComments(text);
      for (const m of clean.matchAll(/([.#]?[a-zA-Z0-9_-]+(?::+[a-zA-Z0-9_-]+)?)\s*\{/g)) {
        tokens.add('sel:' + m[1].toLowerCase());
      }
      for (const m of clean.matchAll(/([a-z-]+|--[a-z0-9-]+)\s*:/gi)) {
        tokens.add('prop:' + m[1].toLowerCase());
      }
      for (const m of clean.matchAll(/@keyframes\s+([a-z0-9_-]+)/gi)) {
        tokens.add('kf:' + m[1].toLowerCase());
      }
    } else if (lang === 'js') {
      const clean = stripJsComments(text);
      for (const m of clean.matchAll(/\b(let|const|var|function|if|else|for|return|new)\b/g)) {
        tokens.add('kw:' + m[1]);
      }
      for (const m of clean.matchAll(/\b(querySelector|querySelectorAll|getElementById|addEventListener|classList|createElement|appendChild|remove|setTimeout|setInterval|requestAnimationFrame|getContext|animate|createTimeline|stagger|to|from|fromTo|timeline|registerPlugin|quickTo|matchMedia)\b/g)) {
        tokens.add('api:' + m[1]);
      }
    }
    return [...tokens];
  }

  function tokenizeNormalized(lang, text) {
    let s = text || '';
    if (lang === 'html') {
      s = stripHtmlComments(s).replace(/>([^<]+)</g, (_, inner) => (inner.trim() ? '>_<' : '><'));
    } else if (lang === 'css') {
      s = stripCssComments(s);
    } else {
      s = stripJsComments(s);
    }
    return (s.toLowerCase().match(/[a-z0-9_#-]+|[^\s]/g) || []);
  }

  function orderedTokenMatchPct(lang, userText, solText) {
    const uToks = tokenizeNormalized(lang, userText);
    const sToks = tokenizeNormalized(lang, solText);
    if (!sToks.length) return 100;
    if (!uToks.length) return 0;

    let ui = 0;
    let matched = 0;
    for (let si = 0; si < sToks.length; si++) {
      const target = sToks[si];
      let found = -1;
      for (let look = ui; look < Math.min(uToks.length, ui + 12); look++) {
        if (uToks[look] === target) { found = look; break; }
      }
      if (found !== -1) {
        matched++;
        ui = found + 1;
      }
    }
    return Math.round((matched / sToks.length) * 100);
  }

  function countNonEmptyLines(lang, text) {
    let s = text || '';
    if (lang === 'css') s = stripCssComments(s);
    else if (lang === 'js') s = stripJsComments(s);
    else s = stripHtmlComments(s);
    return s.split('\n').map(l => l.trim()).filter(Boolean).length;
  }

  function getTargetLangs(level) {
    if (!level) return ['html'];
    const sol = level.solution || {};
    const solLangs = ['html', 'css', 'js'].filter(k => Boolean((sol[k] || '').trim()));
    if (solLangs.length) return solLangs;
    const baseLangs = ['html', 'css', 'js'].filter(k => Boolean((level[k] || '').trim()));
    return baseLangs.length ? baseLangs : ['html'];
  }

  function evaluateTab(lang, userText, solText, tierMode = 'full', opts = {}) {
    if (opts && opts.required === false) {
      return { required: false, complete: true, pct: 100, syntax: { ok: true, reason: '' }, clean: { ok: true }, missingHint: '' };
    }
    if (!solText || !solText.trim()) {
      return { required: false, complete: true, pct: 100, syntax: { ok: true, reason: '' }, clean: { ok: true }, missingHint: '' };
    }
    const uTrim = (userText || '').trim();
    if (!uTrim) {
      return {
        required: true,
        complete: false,
        pct: 0,
        syntax: { ok: true, reason: '' },
        clean: { ok: true },
        missingHint: `Falta escribir el código en ${lang.toUpperCase()}.`,
      };
    }

    const syntax = lang === 'html'
      ? checkHtmlSyntax(userText)
      : lang === 'css'
      ? checkCssSyntax(userText)
      : checkJsSyntax(userText);
    const enforceClean = !opts || opts.enforceCleanCode !== false;
    const clean = (syntax.ok && enforceClean) ? checkCleanCode(lang, userText, solText) : { ok: true };

    const solTokens = extractStructureTokens(lang, solText);
    const userTokens = new Set(extractStructureTokens(lang, userText));
    let present = 0;
    const missing = [];
    for (const t of solTokens) {
      if (userTokens.has(t)) present++;
      else missing.push(t.replace(/^[a-z]+:/, ''));
    }
    const structRatio = solTokens.length ? present / solTokens.length : 1;

    const solLines = countNonEmptyLines(lang, solText);
    const userLines = countNonEmptyLines(lang, userText);
    const lineRatio = solLines > 0 ? userLines / solLines : 1;

    const matchPct = orderedTokenMatchPct(lang, userText, solText);
    const pct = Math.min(100, Math.round((structRatio * 50) + (matchPct * 0.5)));

    let complete = false;
    let missingHint = '';

    if (!syntax.ok) {
      complete = false;
      missingHint = syntax.reason;
    } else if (!clean.ok) {
      complete = false;
      missingHint = `✨ Código Limpio (${lang.toUpperCase()} L${clean.line + 1}): ${clean.title}`;
    } else if (tierMode === 'full') {
      const needLines = userLines >= solLines;
      complete = structRatio === 1 && needLines && matchPct >= 97;
      if (!complete) {
        missingHint = missing.length
          ? `Falta en ${lang.toUpperCase()}: ${missing.slice(0, 3).join(', ')}`
          : `Termina de copiar todas las líneas en ${lang.toUpperCase()} (${pct}%).`;
      }
    } else if (tierMode === 'partial') {
      const needLines = solLines >= 3 ? lineRatio >= 0.85 : userLines >= solLines;
      complete = structRatio >= 0.90 && needLines && matchPct >= 62;
      if (!complete) {
        missingHint = missing.length
          ? `Falta en ${lang.toUpperCase()}: ${missing.slice(0, 3).join(', ')}`
          : `Completa todas las propiedades clave en ${lang.toUpperCase()} (${pct}%).`;
      }
    } else {
      // comments / master: estructura principal + sintaxis limpia + codigo limpio obligatorio
      complete = structRatio >= 0.5 && (solLines >= 2 ? userLines >= 1 : true);
      if (!complete) {
        missingHint = `Completa tu código en ${lang.toUpperCase()} para continuar.`;
      }
    }

    return {
      required: true,
      complete,
      pct: complete ? 100 : Math.min(99, pct),
      syntax,
      clean,
      missing,
      missingHint,
    };
  }

  function runChecks(level, code) {
    const checks = level.checks || [];
    const positives = checks.filter(c => !c.not);
    return checks.map(ch => {
      try {
        const matched = new RegExp(ch.re, ch.flags ?? 'i').test(code[ch.in] || '');
        if (!ch.not) return { check: ch, ok: matched };
        const hasCode = Boolean((code[ch.in] || '').trim());
        const posOk = !positives.length || positives.every(p => new RegExp(p.re, p.flags ?? 'i').test(code[p.in] || ''));
        return { check: ch, ok: hasCode && posOk && !matched };
      } catch {
        return { check: ch, ok: false };
      }
    });
  }

  function evaluateRound2Complete(level, workingCode, tierMode = 'full', errCount = 0, opts = {}) {
    const sol = {
      html: level.solution?.html ?? level.html ?? '',
      css: level.solution?.css ?? level.css ?? '',
      js: level.solution?.js ?? level.js ?? '',
    };

    const allowed = Array.isArray(opts?.targetLangs) && opts.targetLangs.length ? new Set(opts.targetLangs) : null;
    const enforceCleanCode = opts?.enforceCleanCode !== false;

    const tabs = {
      html: evaluateTab('html', workingCode.html || '', sol.html, tierMode, { required: !allowed || allowed.has('html'), enforceCleanCode }),
      css: evaluateTab('css', workingCode.css || '', sol.css, tierMode, { required: !allowed || allowed.has('css'), enforceCleanCode }),
      js: evaluateTab('js', workingCode.js || '', sol.js, tierMode, { required: !allowed || allowed.has('js'), enforceCleanCode }),
    };

    const checkResults = runChecks(level, workingCode);
    const checksOk = checkResults.every(r => r.ok);
    const tabsOk = tabs.html.complete && tabs.css.complete && tabs.js.complete;
    const noRuntimeErr = (errCount || 0) === 0;
    const allDone = tabsOk && checksOk && noRuntimeErr;

    let statusBanner = '';
    let statusType = 'info';
    if (!noRuntimeErr) {
      statusType = 'err';
      statusBanner = '⚠ Corrige el error de ejecución en la consola antes de completar.';
    } else if (!tabs.html.syntax.ok) {
      statusType = 'err';
      statusBanner = `⚠ HTML: ${tabs.html.syntax.reason}`;
    } else if (!tabs.css.syntax.ok) {
      statusType = 'err';
      statusBanner = `⚠ CSS: ${tabs.css.syntax.reason}`;
    } else if (!tabs.js.syntax.ok) {
      statusType = 'err';
      statusBanner = `⚠ JS: ${tabs.js.syntax.reason}`;
    } else if (tabs.html.clean && !tabs.html.clean.ok) {
      statusType = 'err';
      statusBanner = `✨ Código Limpio HTML (L${tabs.html.clean.line + 1}): ${tabs.html.clean.title}`;
    } else if (tabs.css.clean && !tabs.css.clean.ok) {
      statusType = 'err';
      statusBanner = `✨ Código Limpio CSS (L${tabs.css.clean.line + 1}): ${tabs.css.clean.title}`;
    } else if (tabs.js.clean && !tabs.js.clean.ok) {
      statusType = 'err';
      statusBanner = `✨ Código Limpio JS (L${tabs.js.clean.line + 1}): ${tabs.js.clean.title}`;
    } else if (!allDone) {
      const firstIncomplete = ['html', 'css', 'js'].find(k => tabs[k].required && !tabs[k].complete);
      if (firstIncomplete) {
        statusBanner = tabs[firstIncomplete].missingHint;
      } else {
        const failed = checkResults.find(r => !r.ok);
        statusBanner = failed ? failed.check.hint : 'Completa el código para superar el nivel.';
      }
    } else {
      statusType = 'ok';
      statusBanner = '✓ ¡Todo el código completo y sin errores!';
    }

    return {
      allDone,
      tabsOk,
      checksOk,
      noRuntimeErr,
      tabs,
      checkResults,
      statusBanner,
      statusType,
    };
  }

  window.LAB = window.LAB || {};
  window.LAB.validator = {
    checkHtmlSyntax,
    checkCssSyntax,
    checkJsSyntax,
    checkSyntax,
    checkCleanCode,
    getTargetLangs,
    evaluateTab,
    runChecks,
    evaluateRound2Complete,
  };
})();
