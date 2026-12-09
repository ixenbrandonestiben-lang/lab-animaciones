// Validador estricto de sintaxis y completitud real para Calco Fantasma y Ronda 2/3.
// Evita que un nivel se complete con 1 o 2 lineas o sintaxis rota sin cerrar.
(() => {
  'use strict';

  const PAIRED_TAGS = [
    'h1', 'h2', 'h3', 'h4', 'p', 'div', 'span', 'strong', 'em', 'b', 'i',
    'button', 'a', 'ul', 'ol', 'li', 'section', 'article', 'header', 'footer',
    'main', 'nav', 'label', 'form', 'svg', 'canvas', 'g', 'defs', 'lineargradient', 'text',
  ];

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

  function evaluateTab(lang, userText, solText, tierMode = 'full') {
    if (!solText || !solText.trim()) {
      return { required: false, complete: true, pct: 100, syntax: { ok: true, reason: '' }, missingHint: '' };
    }
    const uTrim = (userText || '').trim();
    if (!uTrim) {
      return {
        required: true,
        complete: false,
        pct: 0,
        syntax: { ok: true, reason: '' },
        missingHint: `Falta escribir el código en ${lang.toUpperCase()}.`,
      };
    }

    const syntax = lang === 'html'
      ? checkHtmlSyntax(userText)
      : lang === 'css'
      ? checkCssSyntax(userText)
      : checkJsSyntax(userText);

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
      // comments / master: estructura principal + sintaxis limpia (checks del nivel validan el resto)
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

  function evaluateRound2Complete(level, workingCode, tierMode = 'full', errCount = 0) {
    const sol = {
      html: level.solution?.html ?? level.html ?? '',
      css: level.solution?.css ?? level.css ?? '',
      js: level.solution?.js ?? level.js ?? '',
    };

    const tabs = {
      html: evaluateTab('html', workingCode.html || '', sol.html, tierMode),
      css: evaluateTab('css', workingCode.css || '', sol.css, tierMode),
      js: evaluateTab('js', workingCode.js || '', sol.js, tierMode),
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
    evaluateTab,
    runChecks,
    evaluateRound2Complete,
  };
})();
