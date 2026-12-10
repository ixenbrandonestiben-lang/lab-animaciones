// Micro-retos interactivos: Fichas Magneticas (tiles) y Completa el Hueco (fill).
(() => {
  'use strict';

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function makeRng(seedInput) {
    let s = (Number(seedInput) || 1) >>> 0;
    if (s === 0) s = 1337;
    return () => {
      s += 0x6d2b79f5;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffleDeterministic(arr, rng) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  function getSolCode(level, lang) {
    if (!level) return '';
    return String((level.solution && level.solution[lang]) || level[lang] || '').replace(/\r\n/g, '\n');
  }

  function findRepresentativeLines(level, lang, solCode) {
    const lines = solCode.split('\n');
    const starter = String((level && level[lang]) || '').replace(/\r\n/g, '\n');
    const starterLines = starter ? starter.split('\n') : [];

    const isCommentOrEmpty = (l) => {
      const t = l.trim();
      if (!t) return true;
      if (lang === 'html') return /^<!--[\s\S]*-->$/.test(t);
      if (lang === 'css') return /^\/\*[\s\S]*\*\/$/.test(t);
      return /^\/\//.test(t) || /^\/\*[\s\S]*\*\/$/.test(t);
    };

    // Buscar la primera linea donde la solucion aporta algo nuevo respecto al codigo inicial
    let startIdx = -1;
    if (starterLines.length) {
      for (let i = 0; i < lines.length; i++) {
        if (isCommentOrEmpty(lines[i])) continue;
        if (starterLines[i] !== lines[i]) {
          startIdx = i;
          break;
        }
      }
    }
    if (startIdx === -1) {
      startIdx = lines.findIndex(l => !isCommentOrEmpty(l));
    }
    if (startIdx === -1) startIdx = 0;

    // Seleccionar bloque compacto de 1 a 6 lineas
    let endIdx = startIdx;
    const maxEnd = Math.min(lines.length - 1, startIdx + 5);
    while (endIdx < maxEnd) {
      const nextLine = lines[endIdx + 1];
      if (nextLine == null || !nextLine.trim()) break;
      const candidate = lines.slice(startIdx, endIdx + 2).join('\n');
      const toks = tokenizeSnippet(candidate, lang).tokens;
      if (toks.length > 13) break;
      endIdx++;
      if (toks.length >= 8 && endIdx - startIdx >= 2) break;
    }

    // Si en CSS/JS quedo una llave abierta sin cerrar justo en la siguiente linea, intentar incluirla si cabe
    if (endIdx + 1 < lines.length && lines[endIdx + 1].trim() === '}') {
      const withClose = lines.slice(startIdx, endIdx + 2).join('\n');
      if (tokenizeSnippet(withClose, lang).tokens.length <= 14) {
        endIdx++;
      }
    }

    return {
      lines,
      startLine: startIdx,
      endLine: endIdx,
      contextBefore: startIdx > 0 ? lines.slice(0, startIdx).join('\n') : '',
      expectedLine: lines.slice(startIdx, endIdx + 1).join('\n'),
      contextAfter: endIdx < lines.length - 1 ? lines.slice(endIdx + 1).join('\n') : '',
    };
  }

  function scanBalancedTokens(snippet, lang) {
    const tokens = [];
    const separators = [];
    const re = lang === 'html'
      ? /(<\/?[a-zA-Z][a-zA-Z0-9-]*(?:\s+[^<>]*)?\/?>)|([^<\n]+)|(\S+)/g
      : lang === 'css'
      ? /([a-zA-Z-]+(?:\s*:)|#[0-9a-fA-F]{3,8}\b|[a-zA-Z0-9_-]+\([^()\n]*\)|-?(?:\d+\.\d+|\d+|\.\d+)(?:px|%|em|rem|deg|s|ms|vw|vh|fr)?|[.#]?[a-zA-Z_][a-zA-Z0-9_-]*(?::+[a-zA-Z0-9_-]+)?|[{}:;,()])/g
      : /('(?:\\.|[^'\n])*'|"(?:\\.|[^"\n])*"|`(?:\\.|[^`\n])*`|=>|===|!==|==|!=|<=|>=|\+\+|--|[a-zA-Z_$][a-zA-Z0-9_$.]*|(?:\d+\.\d+|\d+|\.\d+)|[(){}[\];,.:=+\-*/<>!])/g;

    let lastEnd = 0;
    let m;
    while ((m = re.exec(snippet)) !== null) {
      const rawTok = m[0];
      const tok = rawTok.trim();
      if (!tok) continue;
      const lead = rawTok.length - rawTok.trimStart().length;
      const sep = snippet.slice(lastEnd, m.index + lead);
      separators.push(sep);
      tokens.push(tok);
      lastEnd = m.index + rawTok.length - (rawTok.length - rawTok.trimEnd().length);
    }

    const trailingWs = snippet.slice(lastEnd);
    return { tokens, separators, trailingWs };
  }

  function mergeToCap(tokens, separators, cap) {
    if (tokens.length <= cap) return { tokens, separators };
    const t = tokens.slice();
    const s = separators.slice();
    while (t.length > cap && t.length >= 2) {
      // Buscar el par con separador sin salto de linea mas corto
      let bestIdx = -1;
      let bestLen = Infinity;
      for (let i = 0; i < t.length - 1; i++) {
        if (s[i + 1].includes('\n')) continue;
        const combinedLen = t[i].length + s[i + 1].length + t[i + 1].length;
        if (combinedLen < bestLen) {
          bestLen = combinedLen;
          bestIdx = i;
        }
      }
      if (bestIdx === -1) bestIdx = 0;
      t[bestIdx] = t[bestIdx] + s[bestIdx + 1] + t[bestIdx + 1];
      t.splice(bestIdx + 1, 1);
      s.splice(bestIdx + 1, 1);
    }
    return { tokens: t, separators: s };
  }

  function tokenizeSnippet(snippet, lang) {
    const raw = scanBalancedTokens(snippet, lang);
    if (!raw.tokens.length) {
      const trimmed = snippet.trim();
      if (!trimmed) return { tokens: [], separators: [], trailingWs: '' };
      const leadIdx = snippet.indexOf(trimmed);
      return {
        tokens: [trimmed],
        separators: [snippet.slice(0, leadIdx)],
        trailingWs: snippet.slice(leadIdx + trimmed.length),
      };
    }
    const capped = mergeToCap(raw.tokens, raw.separators, 14);
    return {
      tokens: capped.tokens,
      separators: capped.separators,
      trailingWs: raw.trailingWs,
    };
  }

  const TILE_DISTRACTORS = {
    html: ['<div>', '<span>', '<p>', '</div>', '</span>', '</p>', '<h2>', 'class="extra"', 'id="demo"'],
    css: ['margin:', 'padding:', 'opacity:', 'display:', '100%', '0px', 'auto', 'none', 'color:'],
    js: ['var', 'null', 'false', 'return', 'break', '0', 'undefined', 'new'],
  };

  function pickDistractors(lang, expectedTokens, rng, count = 2) {
    const used = new Set(expectedTokens.map(t => t.toLowerCase()));
    const pool = shuffleDeterministic(TILE_DISTRACTORS[lang] || TILE_DISTRACTORS.html, rng);
    const picked = [];
    for (const item of pool) {
      if (!used.has(item.toLowerCase())) {
        picked.push(item);
        used.add(item.toLowerCase());
      }
      if (picked.length >= count) break;
    }
    while (picked.length < count) {
      picked.push(`dato_${picked.length + 1}`);
    }
    return picked;
  }

  function generateTileChallenge(level, targetLang) {
    const lang = (targetLang || 'html').toLowerCase();
    const solCode = getSolCode(level, lang);
    const rng = makeRng((level?.id || 1) * 7919 + lang.charCodeAt(0) * 31);
    const slice = findRepresentativeLines(level, lang, solCode);
    const tokenized = tokenizeSnippet(slice.expectedLine, lang);
    const expectedTokens = tokenized.tokens;
    const distractors = pickDistractors(lang, expectedTokens, rng, 2);

    const indexedPool = [
      ...expectedTokens.map((tok, i) => ({ tok, expectedPos: i })),
      ...distractors.map(tok => ({ tok, expectedPos: -1 })),
    ];
    const shuffled = shuffleDeterministic(indexedPool, rng);

    const tokens = shuffled.map(x => x.tok);
    const answerIndices = new Array(expectedTokens.length);
    shuffled.forEach((item, poolIdx) => {
      if (item.expectedPos !== -1) {
        answerIndices[item.expectedPos] = poolIdx;
      }
    });

    const langLabel = lang.toUpperCase();
    return {
      lang,
      prompt: `Arma las fichas de ${langLabel} en el orden exacto para darle vida a la escena:`,
      contextBefore: slice.contextBefore,
      contextAfter: slice.contextAfter,
      expectedLine: slice.expectedLine,
      tokens,
      answerIndices,
      isMultiline: slice.expectedLine.includes('\n'),
      slotSeparators: tokenized.separators,
      trailingWs: tokenized.trailingWs,
      startLine: slice.startLine,
      endLine: slice.endLine,
      level,
    };
  }

  function assembleSnippetFromTokens(placedIndices, challenge) {
    const tokens = challenge.tokens || [];
    const seps = challenge.slotSeparators || [];
    let out = '';
    for (let i = 0; i < placedIndices.length; i++) {
      const tok = tokens[placedIndices[i]] || '';
      const sep = seps[i] != null ? seps[i] : (i === 0 ? '' : ' ');
      out += sep + tok;
    }
    if (placedIndices.length === (challenge.answerIndices || []).length && challenge.trailingWs) {
      out += challenge.trailingWs;
    }
    return out;
  }

  function composeFullLangCode(snippet, challenge) {
    const parts = [];
    if (challenge.startLine > 0) parts.push(challenge.contextBefore || '');
    parts.push(snippet);
    if (challenge.contextAfter) parts.push(challenge.contextAfter);
    return parts.join('\n');
  }

  function mountTiles(container, challenge, callbacks = {}) {
    if (!container || !challenge) return null;
    const { backgroundCode = {}, onPreview, onWrong, onSolved } = callbacks;
    const totalSlots = challenge.answerIndices.length;
    let placed = [];
    let solved = false;

    container.innerHTML = `
      <div class="tiles-quest">
        <div class="tiles-prompt">${esc(challenge.prompt)}</div>
        ${challenge.contextBefore ? `<pre class="tiles-context">${esc(challenge.contextBefore)}</pre>` : ''}
        <div class="tile-slots" aria-label="Ranuras para fichas"></div>
        ${challenge.contextAfter ? `<pre class="tiles-context">${esc(challenge.contextAfter)}</pre>` : ''}
        <div class="tile-bank" aria-label="Banco de fichas"></div>
        <div class="tile-actions">
          <button type="button" class="btn-tile-undo">↺ Quitar última</button>
          <button type="button" class="btn-tile-reset">🔄 Reiniciar</button>
        </div>
        <div class="tile-feedback" aria-live="polite"></div>
      </div>
    `;

    const slotsEl = container.querySelector('.tile-slots');
    const bankEl = container.querySelector('.tile-bank');
    const feedbackEl = container.querySelector('.tile-feedback');
    const undoBtn = container.querySelector('.btn-tile-undo');
    const resetBtn = container.querySelector('.btn-tile-reset');

    function emitPreview() {
      const snippet = assembleSnippetFromTokens(placed, challenge);
      const fullLang = composeFullLangCode(snippet, challenge);
      const working = {
        html: backgroundCode.html || '',
        css: backgroundCode.css || '',
        js: backgroundCode.js || '',
        [challenge.lang]: fullLang,
      };
      if (typeof onPreview === 'function') onPreview(working);
      return { snippet, fullLang, working };
    }

    function render() {
      const usedSet = new Set(placed);
      let slotsHtml = '';
      for (let i = 0; i < totalSlots; i++) {
        if (i < placed.length) {
          const tok = challenge.tokens[placed[i]];
          slotsHtml += `<button type="button" class="tile-slot is-filled${solved ? ' is-ok' : ''}" data-slot-idx="${i}" title="Tocar para quitar">${esc(tok)}</button>`;
        } else {
          const isNext = i === placed.length && !solved;
          slotsHtml += `<span class="tile-slot is-empty${isNext ? ' is-next' : ''}" data-slot-idx="${i}">___</span>`;
        }
      }
      slotsEl.innerHTML = slotsHtml;

      bankEl.innerHTML = challenge.tokens.map((tok, idx) => {
        const used = usedSet.has(idx);
        return `<button type="button" class="tile-chip${used ? ' is-used' : ''}" data-tok-idx="${idx}" ${used || solved ? 'disabled' : ''}>${esc(tok)}</button>`;
      }).join('');

      undoBtn.disabled = solved || placed.length === 0;
      resetBtn.disabled = solved || placed.length === 0;
    }

    function checkCompletion(assembled) {
      const expectedToks = challenge.answerIndices.map(i => challenge.tokens[i]);
      const placedToks = placed.map(i => challenge.tokens[i]);
      let firstMismatch = -1;
      for (let i = 0; i < expectedToks.length; i++) {
        if (placedToks[i] !== expectedToks[i]) {
          firstMismatch = i;
          break;
        }
      }

      let passesValidator = false;
      const v = window.LAB && window.LAB.validator;
      if (firstMismatch !== -1 && v && challenge.level) {
        const solText = getSolCode(challenge.level, challenge.lang);
        const ev = v.evaluateTab(challenge.lang, assembled.fullLang, solText, 'full');
        const ch = v.runChecks(challenge.level, assembled.working);
        if (ev.complete && ch.every(r => r.ok)) passesValidator = true;
      }

      if (firstMismatch === -1 || passesValidator) {
        solved = true;
        slotsEl.classList.remove('is-shake');
        slotsEl.classList.add('is-solved');
        feedbackEl.className = 'tile-feedback is-ok';
        feedbackEl.textContent = '✓ ¡Excelente! Todas las fichas encajaron y el código cobra vida.';
        render();
        if (typeof onSolved === 'function') onSolved(assembled.fullLang, assembled.working);
        return;
      }

      slotsEl.classList.remove('is-shake');
      void slotsEl.offsetWidth;
      slotsEl.classList.add('is-shake');
      feedbackEl.className = 'tile-feedback is-err';
      feedbackEl.textContent = `Casi: en el lugar ${firstMismatch + 1} va «${expectedToks[firstMismatch]}» en vez de «${placedToks[firstMismatch]}». Quita o reinicia para corregirlo.`;
      if (typeof onWrong === 'function') {
        onWrong({ index: firstMismatch, expected: expectedToks[firstMismatch], got: placedToks[firstMismatch] });
      }
    }

    bankEl.addEventListener('click', (e) => {
      if (solved) return;
      const btn = e.target.closest('.tile-chip');
      if (!btn || btn.disabled) return;
      const idx = Number(btn.getAttribute('data-tok-idx'));
      if (Number.isNaN(idx) || placed.length >= totalSlots) return;
      placed.push(idx);
      feedbackEl.textContent = '';
      feedbackEl.className = 'tile-feedback';
      render();
      const assembled = emitPreview();
      if (placed.length === totalSlots) {
        checkCompletion(assembled);
      }
    });

    slotsEl.addEventListener('click', (e) => {
      if (solved) return;
      const slotBtn = e.target.closest('.tile-slot.is-filled');
      if (!slotBtn) return;
      const sIdx = Number(slotBtn.getAttribute('data-slot-idx'));
      if (!Number.isNaN(sIdx)) {
        placed.splice(sIdx, 1);
        feedbackEl.textContent = '';
        feedbackEl.className = 'tile-feedback';
        slotsEl.classList.remove('is-shake');
        render();
        emitPreview();
      }
    });

    undoBtn.addEventListener('click', () => {
      if (solved || !placed.length) return;
      placed.pop();
      feedbackEl.textContent = '';
      feedbackEl.className = 'tile-feedback';
      slotsEl.classList.remove('is-shake');
      render();
      emitPreview();
    });

    resetBtn.addEventListener('click', () => {
      if (solved) return;
      placed = [];
      feedbackEl.textContent = '';
      feedbackEl.className = 'tile-feedback';
      slotsEl.classList.remove('is-shake');
      render();
      emitPreview();
    });

    render();
    return {
      getPlaced: () => placed.slice(),
      reset: () => resetBtn.click(),
    };
  }

  // ---------- Micro-reto 2: Completa el Hueco ----------

  const FILL_DISTRACTORS = {
    html: ['div', 'span', 'p', 'section', 'header', 'h2', 'class', 'id', 'title', 'alt', 'type', 'href'],
    css: ['margin', 'padding', 'color', 'width', 'height', 'display', 'transform', 'transition', 'opacity', '0px', '100%', 'none', 'grid', 'flex', '0.4s', 'center'],
    js: ['const', 'let', 'function', 'return', 'querySelector', 'addEventListener', 'requestAnimationFrame', 'classList', 'textContent', 'style', 'if', 'for'],
  };

  function collectFillCandidates(solCode, lang) {
    const candidates = [];
    const seenSpan = (s, e) => candidates.some(c => !(e <= c.start || s >= c.end));

    if (lang === 'html') {
      // 1) Etiqueta de apertura de etiqueta pareada simple o atributo
      const attrRe = /\b(class|id|type|href|src|placeholder)\s*=\s*"([^"]+)"/gi;
      let m;
      while ((m = attrRe.exec(solCode)) !== null) {
        const attrStart = m.index;
        const attrEnd = attrStart + m[1].length;
        if (!seenSpan(attrStart, attrEnd)) {
          candidates.push({ start: attrStart, end: attrEnd, expected: m[1], kind: 'attr', hint: 'Nombre del atributo HTML' });
        }
      }
      const tagRe = /<([a-z][a-z0-9-]*)(?=[\s>])/gi;
      while ((m = tagRe.exec(solCode)) !== null) {
        const tag = m[1];
        const tagStart = m.index + 1;
        const tagEnd = tagStart + tag.length;
        if (!seenSpan(tagStart, tagEnd)) {
          candidates.push({ start: tagStart, end: tagEnd, expected: tag, kind: 'tag', hint: 'Nombre de la etiqueta HTML' });
        }
      }
    } else if (lang === 'css') {
      // Propiedades y valores CSS fuera de comentarios
      const cleanMask = solCode.replace(/\/\*[\s\S]*?\*\//g, s => ' '.repeat(s.length));
      const propRe = /^\s*([a-z-]+)\s*:\s*([^;\n{}]+);/gm;
      let m;
      while ((m = propRe.exec(cleanMask)) !== null) {
        const prop = m[1];
        const val = m[2].trim();
        const propStart = m.index + m[0].indexOf(prop);
        const propEnd = propStart + prop.length;
        if (!seenSpan(propStart, propEnd)) {
          candidates.push({ start: propStart, end: propEnd, expected: prop, kind: 'prop', hint: 'Propiedad CSS' });
        }
        if (val.length >= 2 && val.length <= 24 && !val.includes('(')) {
          const valStart = m.index + m[0].indexOf(val, propStart - m.index + prop.length);
          const valEnd = valStart + val.length;
          if (!seenSpan(valStart, valEnd)) {
            candidates.push({ start: valStart, end: valEnd, expected: val, kind: 'val', hint: `Valor para ${prop}` });
          }
        }
      }
    } else {
      const cleanMask = solCode
        .replace(/\/\/[^\n]*/g, s => ' '.repeat(s.length))
        .replace(/\/\*[\s\S]*?\*\//g, s => ' '.repeat(s.length));
      const jsRe = /\b(querySelectorAll|querySelector|getElementById|addEventListener|requestAnimationFrame|createElement|appendChild|classList|textContent|setInterval|setTimeout|const|let|function|return|gsap|anime)\b/g;
      let m;
      while ((m = jsRe.exec(cleanMask)) !== null) {
        const start = m.index;
        const end = start + m[1].length;
        if (!seenSpan(start, end)) {
          candidates.push({ start, end, expected: m[1], kind: 'js', hint: 'Palabra clave o método JS' });
        }
      }
    }

    return candidates;
  }

  function makeFillChoices(expected, lang, rng) {
    const pool = shuffleDeterministic(FILL_DISTRACTORS[lang] || FILL_DISTRACTORS.html, rng);
    const out = [expected];
    const used = new Set([expected.toLowerCase()]);
    for (const item of pool) {
      if (!used.has(item.toLowerCase())) {
        out.push(item);
        used.add(item.toLowerCase());
      }
      if (out.length >= 3) break;
    }
    return shuffleDeterministic(out, rng);
  }

  function generateFillChallenge(level, targetLang) {
    const lang = (targetLang || 'html').toLowerCase();
    const solCode = getSolCode(level, lang);
    const rng = makeRng((level?.id || 1) * 4999 + lang.charCodeAt(0) * 17);
    let candidates = collectFillCandidates(solCode, lang);

    // Priorizar lineas que difieren del starter si existe
    const starter = String((level && level[lang]) || '').replace(/\r\n/g, '\n');
    if (starter && starter !== solCode) {
      const solLines = solCode.split('\n');
      const stLines = starter.split('\n');
      const changed = candidates.filter(c => {
        const lineIdx = solCode.slice(0, c.start).split('\n').length - 1;
        return stLines[lineIdx] !== solLines[lineIdx];
      });
      if (changed.length) candidates = changed;
    }

    // Elegir de 1 a 3 huecos evitando repetir el mismo texto si hay variedad
    const chosen = [];
    const seenExpected = new Set();
    for (const c of candidates) {
      if (!seenExpected.has(c.expected)) {
        chosen.push(c);
        seenExpected.add(c.expected);
        if (chosen.length >= 3) break;
      }
    }
    if (!chosen.length && candidates.length) {
      chosen.push(candidates[0]);
    }
    // Fallback extremo si no hubo match (ej. texto plano sin sintaxis conocida)
    if (!chosen.length && solCode.trim()) {
      const m = /\S+/.exec(solCode);
      if (m) {
        chosen.push({ start: m.index, end: m.index + m[0].length, expected: m[0], kind: 'token', hint: 'Pieza clave' });
      }
    }

    chosen.sort((a, b) => a.start - b.start);

    const segments = [];
    const blanks = [];
    let cursor = 0;
    let templateCode = '';
    chosen.forEach((c, idx) => {
      const prefix = solCode.slice(cursor, c.start);
      segments.push(prefix);
      templateCode += prefix + '___';
      const lineIdx = solCode.slice(0, c.start).split('\n').length - 1;
      blanks.push({
        index: idx,
        expected: c.expected,
        choices: makeFillChoices(c.expected, lang, makeRng((level?.id || 1) * 97 + idx * 13)),
        hint: c.hint,
        line: lineIdx,
      });
      cursor = c.end;
    });
    const tail = solCode.slice(cursor);
    segments.push(tail);
    templateCode += tail;

    return {
      lang,
      prompt: `Completa ${blanks.length === 1 ? 'el hueco' : `los ${blanks.length} huecos`} escribiendo o tocando la ficha correcta:`,
      templateCode,
      blanks,
      segments,
      expectedCode: solCode,
      level,
    };
  }

  function assembleFillCode(values, challenge) {
    const segs = challenge.segments || [''];
    let out = segs[0] || '';
    for (let i = 0; i < challenge.blanks.length; i++) {
      const val = values[i] != null && values[i] !== '' ? values[i] : '___';
      out += val + (segs[i + 1] || '');
    }
    return out;
  }

  function mountFill(container, challenge, callbacks = {}) {
    if (!container || !challenge) return null;
    const { backgroundCode = {}, onPreview, onWrong, onSolved } = callbacks;
    const values = challenge.blanks.map(() => '');
    let activeIdx = 0;
    let solved = false;

    function buildNumberedCodeHtml() {
      // Construir HTML linea por linea preservando inputs interactivos dentro de cada linea
      const segs = challenge.segments;
      let rawWithMarkers = segs[0] || '';
      for (let i = 0; i < challenge.blanks.length; i++) {
        rawWithMarkers += `\u0000B${i}\u0000` + (segs[i + 1] || '');
      }
      const lines = rawWithMarkers.split('\n');
      return lines.map((line, lIdx) => {
        const parts = line.split(/(\u0000B\d+\u0000)/g);
        const lineHtml = parts.map(p => {
          const m = /^\u0000B(\d+)\u0000$/.exec(p);
          if (!m) return esc(p);
          const bIdx = Number(m[1]);
          const blank = challenge.blanks[bIdx];
          const val = values[bIdx] || '';
          const wCh = Math.max(6, (blank.expected || '').length + 2);
          return `<input type="text" class="fill-input${bIdx === activeIdx ? ' is-active' : ''}" data-blank-idx="${bIdx}" value="${esc(val)}" placeholder="___" style="width:${wCh}ch" aria-label="Hueco ${bIdx + 1}: ${esc(blank.hint)}" autocomplete="off" spellcheck="false" />`;
        }).join('');
        return `<div class="fill-line" data-line="${lIdx}"><span class="fill-lnum">${lIdx + 1}</span><code class="fill-code">${lineHtml || ' '}</code></div>`;
      }).join('');
    }

    container.innerHTML = `
      <div class="fill-quest">
        <div class="fill-prompt">${esc(challenge.prompt)}</div>
        <div class="fill-editor">${buildNumberedCodeHtml()}</div>
        <div class="fill-chips-bar" aria-label="Sugerencias para el hueco activo"></div>
        <div class="fill-actions">
          <button type="button" class="btn-fill-check">✓ Comprobar hueco</button>
          <button type="button" class="btn-fill-reset">🔄 Reiniciar</button>
        </div>
        <div class="fill-feedback" aria-live="polite"></div>
      </div>
    `;

    const editorEl = container.querySelector('.fill-editor');
    const chipsEl = container.querySelector('.fill-chips-bar');
    const checkBtn = container.querySelector('.btn-fill-check');
    const resetBtn = container.querySelector('.btn-fill-reset');
    const feedbackEl = container.querySelector('.fill-feedback');

    function emitPreview() {
      const assembled = assembleFillCode(values, challenge);
      const working = {
        html: backgroundCode.html || '',
        css: backgroundCode.css || '',
        js: backgroundCode.js || '',
        [challenge.lang]: assembled,
      };
      if (typeof onPreview === 'function') onPreview(working);
      return { assembled, working };
    }

    function renderChips() {
      const blank = challenge.blanks[activeIdx];
      if (!blank) {
        chipsEl.innerHTML = '';
        return;
      }
      const curVal = (values[activeIdx] || '').trim();
      chipsEl.innerHTML = `
        <span class="fill-chips-label">Hueco ${activeIdx + 1} (${esc(blank.hint)}):</span>
        ${blank.choices.map((ch, i) => `
          <button type="button" class="fill-chip${curVal === ch ? ' is-selected' : ''}" data-chip-idx="${i}">${esc(ch)}</button>
        `).join('')}
      `;
    }

    function syncInputs() {
      editorEl.querySelectorAll('.fill-input').forEach(inp => {
        const idx = Number(inp.getAttribute('data-blank-idx'));
        inp.classList.toggle('is-active', idx === activeIdx);
        if (inp.value !== values[idx]) inp.value = values[idx];
        inp.disabled = solved;
      });
      renderChips();
    }

    editorEl.addEventListener('focusin', (e) => {
      const inp = e.target.closest('.fill-input');
      if (!inp) return;
      activeIdx = Number(inp.getAttribute('data-blank-idx')) || 0;
      syncInputs();
    });

    editorEl.addEventListener('input', (e) => {
      if (solved) return;
      const inp = e.target.closest('.fill-input');
      if (!inp) return;
      const idx = Number(inp.getAttribute('data-blank-idx'));
      values[idx] = inp.value;
      inp.classList.remove('is-err', 'is-ok');
      feedbackEl.textContent = '';
      feedbackEl.className = 'fill-feedback';
      renderChips();
      emitPreview();
    });

    chipsEl.addEventListener('click', (e) => {
      if (solved) return;
      const chip = e.target.closest('.fill-chip');
      if (!chip) return;
      const blank = challenge.blanks[activeIdx];
      if (!blank) return;
      const cIdx = Number(chip.getAttribute('data-chip-idx'));
      values[activeIdx] = blank.choices[cIdx] || '';
      const inp = editorEl.querySelector(`.fill-input[data-blank-idx="${activeIdx}"]`);
      if (inp) inp.classList.remove('is-err', 'is-ok');
      feedbackEl.textContent = '';
      feedbackEl.className = 'fill-feedback';
      // Avanzar foco al siguiente hueco vacio si existe
      const nextEmpty = values.findIndex((v, i) => i > activeIdx && !v.trim());
      if (nextEmpty !== -1) activeIdx = nextEmpty;
      syncInputs();
      emitPreview();
    });

    checkBtn.addEventListener('click', () => {
      if (solved) return;
      const { assembled, working } = emitPreview();
      let wrongIdx = -1;
      challenge.blanks.forEach((b, i) => {
        const inp = editorEl.querySelector(`.fill-input[data-blank-idx="${i}"]`);
        const ok = (values[i] || '').trim() === b.expected.trim();
        if (!ok && wrongIdx === -1) wrongIdx = i;
        if (inp) {
          inp.classList.toggle('is-ok', ok);
          inp.classList.toggle('is-err', !ok);
        }
      });

      let passesValidator = false;
      const v = window.LAB && window.LAB.validator;
      if (wrongIdx !== -1 && v && challenge.level && values.every(val => val.trim())) {
        const syn = v.checkSyntax(working, challenge.level.solution || {});
        const cln = v.checkCleanCode(challenge.lang, assembled, challenge.expectedCode);
        const ch = v.runChecks(challenge.level, working);
        if (syn.ok && cln.ok && ch.every(r => r.ok)) passesValidator = true;
      }

      if (wrongIdx === -1 || passesValidator) {
        solved = true;
        editorEl.querySelectorAll('.fill-input').forEach(inp => {
          inp.classList.remove('is-err');
          inp.classList.add('is-ok');
        });
        checkBtn.disabled = true;
        resetBtn.disabled = true;
        feedbackEl.className = 'fill-feedback is-ok';
        feedbackEl.textContent = '✓ ¡Huecos completos! El código funciona perfectamente.';
        syncInputs();
        if (typeof onSolved === 'function') onSolved(assembled, working);
        return;
      }

      activeIdx = wrongIdx;
      syncInputs();
      feedbackEl.className = 'fill-feedback is-err';
      const blank = challenge.blanks[wrongIdx];
      feedbackEl.textContent = `Revisa el hueco ${wrongIdx + 1} (línea ${blank.line + 1}): pista → ${blank.hint}.`;
      if (typeof onWrong === 'function') onWrong({ index: wrongIdx, expected: blank.expected, got: values[wrongIdx] });
    });

    resetBtn.addEventListener('click', () => {
      if (solved) return;
      for (let i = 0; i < values.length; i++) values[i] = '';
      activeIdx = 0;
      editorEl.querySelectorAll('.fill-input').forEach(inp => inp.classList.remove('is-err', 'is-ok'));
      feedbackEl.textContent = '';
      feedbackEl.className = 'fill-feedback';
      syncInputs();
      emitPreview();
    });

    syncInputs();
    return {
      getValues: () => values.slice(),
      check: () => checkBtn.click(),
    };
  }

  window.LAB = window.LAB || {};
  window.LAB.tiles = {
    generateTileChallenge,
    mountTiles,
    generateFillChallenge,
    mountFill,
    tokenizeSnippet,
    assembleSnippetFromTokens,
    assembleFillCode,
  };
})();
