// Escaner visual linea por linea en CodeMirror 5 + diagnostico claro de errores en espanol.
(() => {
  'use strict';

  const VOID_OR_SVG_SELF = new Set([
    'input', 'br', 'hr', 'img', 'meta', 'link',
    'circle', 'rect', 'line', 'polygon', 'polyline', 'path', 'stop', 'mpath', 'animate', 'animatetransform', 'set',
  ]);
  const PAIRED = new Set([
    'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'div', 'span', 'strong', 'em', 'b', 'i',
    'mark', 'small', 'code', 'pre', 'blockquote', 'cite', 'sub', 'sup', 'del',
    'button', 'a', 'ul', 'ol', 'li', 'dl', 'dt', 'dd',
    'section', 'article', 'header', 'footer', 'main', 'nav', 'aside',
    'figure', 'figcaption', 'details', 'summary', 'time',
    'label', 'form', 'textarea', 'select', 'option', 'fieldset', 'legend',
    'table', 'thead', 'tbody', 'tr', 'th', 'td',
    'svg', 'canvas', 'g', 'defs', 'lineargradient', 'text',
  ]);

  function editDistance(a, b) {
    const m = a.length, n = b.length;
    if (Math.abs(m - n) > 2) return 99;
    const dp = Array.from({ length: m + 1 }, (_, i) => [i]);
    for (let j = 1; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      }
    }
    return dp[m][n];
  }

  function makeErr(lang, line, lines, title, what, fix, category = 'syntax') {
    const idx = Math.max(0, Math.min(line, Math.max(0, lines.length - 1)));
    return {
      ok: false,
      error: {
        lang,
        line: idx,
        codeLine: (lines[idx] || '').trim() || '(línea vacía)',
        title,
        what,
        fix,
        category,
      },
    };
  }

  function normLineForCompare(lang, s) {
    let t = (s || '').trim().toLowerCase();
    if (lang === 'html') t = t.replace(/>([^<]+)</g, (_, x) => (x.trim() ? '>_<' : '><'));
    return t.replace(/\s+/g, ' ');
  }

  function diagnoseHtml(userText, solText, tierMode, level, opts = {}) {
    const lines = (userText || '').split('\n');
    const fullClean = (userText || '').replace(/<!--[\s\S]*?-->/g, '');
    if (/<[^>]*$/.test(fullClean.trim())) {
      const openPos = fullClean.lastIndexOf('<');
      const errLine = fullClean.slice(0, openPos).split('\n').length - 1;
      return makeErr('html', errLine, lines, 'Etiqueta sin cerrar >', 'Abriste una etiqueta con < pero faltó cerrarla con >.', 'Agrega > al final de tu etiqueta.');
    }

    const stack = [];
    const tags = [...fullClean.matchAll(/<\/?([a-z][a-z0-9-]*)[^>]*?(\/?)>/gi)];
    for (const m of tags) {
      const full = m[0];
      const tag = m[1].toLowerCase();
      const isSelf = Boolean(m[2]) || VOID_OR_SVG_SELF.has(tag);
      const isClose = full.startsWith('</');
      const lineIdx = fullClean.slice(0, m.index).split('\n').length - 1;
      if (!PAIRED.has(tag)) continue;
      if (isClose) {
        if (!stack.length || stack[stack.length - 1].tag !== tag) {
          return makeErr('html', lineIdx, lines, `Cierre </${tag}> inesperado`, `Cerraste </${tag}> pero no corresponde con la etiqueta abierta.`, `Revisa que cada <${tag}> abra y cierre en orden.`);
        }
        stack.pop();
      } else if (!isSelf) {
        stack.push({ tag, line: lineIdx });
      }
    }

    if (stack.length) {
      const unclosed = stack[stack.length - 1];
      return makeErr('html', unclosed.line, lines, `Falta cerrar </${unclosed.tag}>`, `Abriste <${unclosed.tag}> en esta línea pero no tiene su cierre </${unclosed.tag}>.`, `Escribe </${unclosed.tag}> después de su contenido.`);
    }

    const v = window.LAB?.validator;
    if (opts?.enforceCleanCode !== false && v?.checkCleanCode) {
      const cleanRes = v.checkCleanCode('html', userText, solText);
      if (!cleanRes.ok) {
        return makeErr('html', cleanRes.line, lines, `Código Limpio · ${cleanRes.title}`, cleanRes.what, cleanRes.fix, 'clean');
      }
    }

    if (!opts?.skipCalcoMatch && v && solText.trim()) {
      const ev = v.evaluateTab('html', userText, solText, tierMode, opts);
      if (!ev.complete) {
        if (tierMode === 'full') {
          const uNonEmpty = lines.map((l, i) => ({ t: normLineForCompare('html', l), i })).filter(x => x.t);
          const sNonEmpty = solText.split('\n').map(l => normLineForCompare('html', l)).filter(Boolean);
          for (let k = 0; k < sNonEmpty.length; k++) {
            if (!uNonEmpty[k]) {
              return makeErr('html', Math.max(0, lines.length - 1), lines, 'Faltan líneas en HTML', `Todavía faltan ${sNonEmpty.length - uNonEmpty.length} línea(s) del calco HTML.`, 'Copia las líneas fantasma que faltan debajo.');
            }
            if (uNonEmpty[k].t !== sNonEmpty[k]) {
              return makeErr('html', uNonEmpty[k].i, lines, 'Revisa esta línea HTML', ev.missingHint || 'Esta línea aún no coincide con la estructura del calco.', 'Compara esta línea con el texto fantasma de fondo.');
            }
          }
        }
        return makeErr('html', Math.max(0, lines.length - 1), lines, 'HTML incompleto', ev.missingHint, 'Completa todas las etiquetas requeridas en HTML.');
      }
    }

    const htmlChecks = (level?.checks || []).filter(c => c.in === 'html');
    for (const ch of htmlChecks) {
      const ok = new RegExp(ch.re, ch.flags ?? 'i').test(userText);
      if (ch.not ? ok : !ok) {
        return makeErr('html', Math.max(0, lines.length - 1), lines, 'Requisito HTML pendiente', ch.hint, ch.hint);
      }
    }
    return { ok: true };
  }

  function diagnoseCss(userText, solText, tierMode, level, opts = {}) {
    const lines = (userText || '').split('\n');
    const solProps = new Set([...(solText || '').matchAll(/([a-z-]+)\s*:/gi)].map(m => m[1].toLowerCase()));
    const braceStack = [];
    let parenDepth = 0;

    for (let i = 0; i < lines.length; i++) {
      const clean = lines[i].replace(/\/\*[\s\S]*?\*\//g, '').trim();
      if (!clean) continue;

      const prevDepth = braceStack.length;
      const prevParen = parenDepth;

      if (/\{\s*\}/.test(clean)) {
        return makeErr('css', i, lines, 'Regla CSS vacía { }', 'Creaste llaves { } sin ninguna propiedad adentro.', 'Escribe al menos una propiedad dentro de las llaves.');
      }
      let nextClean = '';
      for (let j = i + 1; j < lines.length; j++) {
        const t = lines[j].replace(/\/\*[\s\S]*?\*\//g, '').trim();
        if (t) { nextClean = t; break; }
      }
      if (/[a-z-]+\s*:\s*[;}]/i.test(clean) || (prevDepth > 0 && /^[a-z-]+\s*:\s*$/i.test(clean) && (!nextClean || nextClean.startsWith('}')))) {
        return makeErr('css', i, lines, 'Falta el valor en CSS', 'Escribiste la propiedad con ":" pero sin valor antes del punto y coma.', 'Escribe el valor después de ":" y termina con ";".');
      }

      // Typo check contra propiedades esperadas de este nivel
      if (prevDepth > 0 && prevParen === 0) {
        const pm = clean.match(/^([a-z-]+)\s*:/i);
        if (pm) {
          const prop = pm[1].toLowerCase();
          if (solProps.size && !solProps.has(prop)) {
            for (const sp of solProps) {
              if (editDistance(prop, sp) <= 2) {
                return makeErr('css', i, lines, `Posible error al escribir "${prop}"`, `La propiedad "${prop}" no coincide y se parece mucho a "${sp}".`, `Cámbiala por "${sp}:"`);
              }
            }
          }
        }
      }

      for (const ch of clean) {
        if (ch === '{') braceStack.push(i);
        else if (ch === '}') {
          if (!braceStack.length) {
            return makeErr('css', i, lines, 'Llave } sobrante', 'Hay una llave de cierre "}" sin su llave de apertura "{".', 'Borra esta "}" o abre la regla arriba con "{".');
          }
          braceStack.pop();
        } else if (ch === '(') parenDepth++;
        else if (ch === ')') parenDepth = Math.max(0, parenDepth - 1);
      }

      if (prevDepth > 0 && prevParen === 0 && parenDepth === 0 && /^[a-z-]+\s*:\s*[^;{},(]+$/i.test(clean) && !/,\s*$/.test(clean)) {
        let next = '';
        for (let j = i + 1; j < lines.length; j++) {
          const t = lines[j].replace(/\/\*[\s\S]*?\*\//g, '').trim();
          if (t) { next = t; break; }
        }
        if (/^[a-z-]+\s*:/i.test(next)) {
          return makeErr('css', i, lines, 'Falta punto y coma ";"', 'Las propiedades CSS se separan con ";" al final de cada línea.', 'Agrega ";" al final de esta línea.');
        }
      }
    }

    if (braceStack.length) {
      const openLine = braceStack[braceStack.length - 1];
      return makeErr('css', openLine, lines, 'Falta cerrar la llave "}"', 'Abriste esta regla CSS con "{" pero nunca la cerraste.', 'Agrega "}" al final de esta regla CSS.');
    }

    const v = window.LAB?.validator;
    if (opts?.enforceCleanCode !== false && v?.checkCleanCode) {
      const cleanRes = v.checkCleanCode('css', userText, solText);
      if (!cleanRes.ok) {
        return makeErr('css', cleanRes.line, lines, `Código Limpio · ${cleanRes.title}`, cleanRes.what, cleanRes.fix, 'clean');
      }
    }

    if (!opts?.skipCalcoMatch && v && solText.trim()) {
      const ev = v.evaluateTab('css', userText, solText, tierMode, opts);
      if (!ev.complete) {
        if (tierMode === 'full') {
          const uNonEmpty = lines.map((l, i) => ({ t: normLineForCompare('css', l), i })).filter(x => x.t);
          const sNonEmpty = solText.split('\n').map(l => normLineForCompare('css', l)).filter(Boolean);
          for (let k = 0; k < sNonEmpty.length; k++) {
            if (!uNonEmpty[k]) {
              return makeErr('css', Math.max(0, lines.length - 1), lines, 'Faltan líneas en CSS', `Todavía faltan ${sNonEmpty.length - uNonEmpty.length} línea(s) del calco CSS.`, 'Copia las líneas que faltan debajo.');
            }
            if (uNonEmpty[k].t !== sNonEmpty[k]) {
              return makeErr('css', uNonEmpty[k].i, lines, 'Revisa esta línea CSS', ev.missingHint || 'Esta línea aún no coincide con el calco.', 'Compara carácter por carácter con el calco fantasma.');
            }
          }
        }
        return makeErr('css', Math.max(0, lines.length - 1), lines, 'CSS incompleto', ev.missingHint, 'Completa todas las propiedades y valores requeridos en CSS.');
      }
    }

    const cssChecks = (level?.checks || []).filter(c => c.in === 'css');
    for (const ch of cssChecks) {
      const ok = new RegExp(ch.re, ch.flags ?? 'i').test(userText);
      if (ch.not ? ok : !ok) {
        return makeErr('css', Math.max(0, lines.length - 1), lines, 'Requisito CSS pendiente', ch.hint, ch.hint);
      }
    }
    return { ok: true };
  }

  function locateJsSyntaxLine(userText, err) {
    const m = String(err?.stack || '').match(/<anonymous>:(\d+):/);
    if (m) return Math.max(0, Number(m[1]) - 3);
    const lines = userText.split('\n');
    for (let i = 0; i < lines.length; i++) {
      const slice = lines.slice(0, i + 1).join('\n');
      try { new Function(slice); } catch (e) {
        if (!/Unexpected end of input/i.test(e.message)) return i;
      }
    }
    return Math.max(0, lines.length - 1);
  }

  function diagnoseJs(userText, solText, tierMode, level, runtimeErr, opts = {}) {
    const lines = (userText || '').split('\n');
    try {
      new Function(userText || '');
    } catch (err) {
      const line = locateJsSyntaxLine(userText, err);
      return makeErr('js', line, lines, 'Error de sintaxis en JavaScript', `JS detectó un fallo cerca de esta línea (${err.message}).`, 'Revisa paréntesis (), llaves {}, comas o comillas sin cerrar.');
    }

    if (runtimeErr) {
      const lm = String(runtimeErr).match(/\(línea\s+(\d+)\)/i);
      const line = lm ? Math.max(0, Number(lm[1]) - 1) : Math.max(0, lines.length - 1);
      return makeErr('js', line, lines, 'Error al ejecutar JavaScript', runtimeErr, 'Corrige el nombre de la variable, selector o función en esa línea.');
    }

    const v = window.LAB?.validator;
    if (opts?.enforceCleanCode !== false && v?.checkCleanCode) {
      const cleanRes = v.checkCleanCode('js', userText, solText);
      if (!cleanRes.ok) {
        return makeErr('js', cleanRes.line, lines, `Código Limpio · ${cleanRes.title}`, cleanRes.what, cleanRes.fix, 'clean');
      }
    }

    if (!opts?.skipCalcoMatch && v && solText.trim()) {
      const ev = v.evaluateTab('js', userText, solText, tierMode, opts);
      if (!ev.complete) {
        return makeErr('js', Math.max(0, lines.length - 1), lines, 'JavaScript incompleto', ev.missingHint, 'Completa todas las instrucciones necesarias en JS.');
      }
    }

    const jsChecks = (level?.checks || []).filter(c => c.in === 'js');
    for (const ch of jsChecks) {
      const ok = new RegExp(ch.re, ch.flags ?? 'i').test(userText);
      if (ch.not ? ok : !ok) {
        return makeErr('js', Math.max(0, lines.length - 1), lines, 'Requisito JS pendiente', ch.hint, ch.hint);
      }
    }
    return { ok: true };
  }

  function diagnoseTab(lang, userText, solText, tierMode, level, runtimeErr = '', opts = {}) {
    if (opts && opts.required === false) return { ok: true };
    if (solText && solText.trim() && !(userText || '').trim()) {
      return {
        ok: false,
        error: {
          lang,
          line: 0,
          codeLine: '(pestaña vacía)',
          title: `Falta el código de ${lang.toUpperCase()}`,
          what: `Este ejercicio necesita código en la pestaña ${lang.toUpperCase()}, pero está vacía.`,
          fix: `Escribe el código correspondiente en ${lang.toUpperCase()} antes de revisar.`,
        },
      };
    }
    if (!solText?.trim() && !(userText || '').trim()) return { ok: true };
    if (lang === 'html') return diagnoseHtml(userText, solText, tierMode, level, opts);
    if (lang === 'css') return diagnoseCss(userText, solText, tierMode, level, opts);
    return diagnoseJs(userText, solText, tierMode, level, runtimeErr, opts);
  }

  // ---------- Animacion visual del escaner ----------
  let scanTimer = null;
  let scanning = false;
  let activeCm = null;

  function clearClasses(cm) {
    if (!cm) return;
    const count = cm.lineCount();
    for (let i = 0; i < count; i++) {
      cm.removeLineClass(i, 'background', 'cm-scan-line');
      cm.removeLineClass(i, 'background', 'cm-scan-error');
      cm.removeLineClass(i, 'background', 'cm-scan-ok');
    }
  }

  function cancel() {
    clearTimeout(scanTimer);
    scanning = false;
    if (activeCm) clearClasses(activeCm);
  }

  function runScan({ cm, level, workingCode, setCodeTab, runtimeErr, targetLangs = null, enforceCleanCode = true, skipCalcoMatch = false, onStatus, onTickSound, onErrorSound, onSuccess, onError }) {
    cancel();
    if (!cm || !level) return;
    activeCm = cm;
    scanning = true;

    const sol = {
      html: level.solution?.html ?? level.html ?? '',
      css: level.solution?.css ?? level.css ?? '',
      js: level.solution?.js ?? level.js ?? '',
    };
    const tierMode = window.LAB?.ghost?.getDifficulty(level.id)?.mode || 'full';

    const allowed = Array.isArray(targetLangs) && targetLangs.length ? new Set(targetLangs) : null;
    const langs = ['html', 'css', 'js'].filter(k => {
      if (allowed && !allowed.has(k)) return false;
      return Boolean(sol[k].trim() || (workingCode[k] || '').trim());
    });
    let lIdx = 0;

    function scanNextTab() {
      if (!scanning) return;
      if (lIdx >= langs.length) {
        scanning = false;
        clearClasses(cm);
        if (onStatus) onStatus('✓ Escaneo completo: todas las líneas están limpias.', 'ok');
        scanTimer = setTimeout(() => { if (onSuccess) onSuccess(); }, 320);
        return;
      }

      const lang = langs[lIdx];
      setCodeTab(lang);
      clearClasses(cm);

      const diag = diagnoseTab(lang, workingCode[lang] || '', sol[lang], tierMode, level, lang === 'js' ? runtimeErr : '', { enforceCleanCode, skipCalcoMatch });
      const total = Math.max(1, cm.lineCount());
      const stepMs = Math.max(85, Math.min(220, Math.floor(1300 / total)));
      const stopLine = diag.ok ? -1 : Math.min(diag.error.line, total - 1);
      let line = 0;

      function scanLine() {
        if (!scanning) return;
        if (line > 0) {
          cm.removeLineClass(line - 1, 'background', 'cm-scan-line');
          cm.addLineClass(line - 1, 'background', 'cm-scan-ok');
        }
        if (line >= total) {
          lIdx++;
          scanTimer = setTimeout(scanNextTab, 180);
          return;
        }

        cm.addLineClass(line, 'background', 'cm-scan-line');
        cm.scrollIntoView({ line, ch: 0 }, 70);
        if (onTickSound) onTickSound();
        if (onStatus) onStatus(`🔍 Revisando ${lang.toUpperCase()} · línea ${line + 1} de ${total}...`, 'info');

        scanTimer = setTimeout(() => {
          if (!scanning) return;
          if (!diag.ok && line === stopLine) {
            scanning = false;
            cm.removeLineClass(line, 'background', 'cm-scan-line');
            cm.addLineClass(line, 'background', 'cm-scan-error');
            if (onErrorSound) onErrorSound();
            if (onStatus) onStatus(`❌ ${diag.error.lang.toUpperCase()} (línea ${line + 1}): ${diag.error.title}`, 'err');
            if (onError) onError(diag.error);
            return;
          }
          line++;
          scanLine();
        }, stepMs);
      }

      scanTimer = setTimeout(scanLine, 90);
    }

    scanNextTab();
  }

  window.LAB = window.LAB || {};
  window.LAB.scanner = {
    diagnoseTab,
    runScan,
    cancel,
    isScanning: () => scanning,
  };
})();
