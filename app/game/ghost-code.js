// Calco Fantasma en vivo dentro de CodeMirror 5:
// Muestra el codigo objetivo como fondo translúcido que NO se borra mientras escribes encima,
// con 4 niveles progresivos de dificultad (Completo -> Parcial -> Comentarios -> Maestro).
(() => {
  'use strict';

  const TIERS = [
    { maxId: 40,  mode: 'full',     badge: '🟢 Calco Completo',  cls: 'tier-full',     desc: 'Copia el código fantasma que ves de fondo en el editor.' },
    { maxId: 100, mode: 'partial',  badge: '🟡 Calco Parcial',   cls: 'tier-partial',  desc: 'Completa los huecos ___ del calco usando lo que aprendiste.' },
    { maxId: 160, mode: 'comments', badge: '🟠 Guía Comentada',  cls: 'tier-comments', desc: 'Solo tienes comentarios guía de fondo. Escribe el código real.' },
    { maxId: 200, mode: 'master',   badge: '🔴 Modo Maestro',    cls: 'tier-master',   desc: 'Sin calco automático. Demuestra tu dominio desde cero.' },
  ];

  function getDifficulty(levelId) {
    const id = Number(levelId) || 1;
    for (const t of TIERS) {
      if (id <= t.maxId) return t;
    }
    return TIERS[TIERS.length - 1];
  }

  function maskPartial(text, lang) {
    if (!text) return '';
    if (lang === 'css') {
      return text.replace(/:\s*([^;{}\n]+);/g, ': ___;');
    }
    if (lang === 'js') {
      return text
        .replace(/(['"`])(?:\\.|(?!\1).){1,32}\1/g, "'___'")
        .replace(/(?<![a-zA-Z0-9_.-])-?\d+(?:\.\d+)?(?![a-zA-Z0-9_])/g, '___');
    }
    // html: mantiene etiquetas y clases, enmascara contenido interno largo
    return text.replace(/>([^<\n]{2,})</g, '>___<');
  }

  function makeCommentBlueprint(text, lang) {
    if (!text || !text.trim()) return '';
    const lines = text.split('\n');
    const out = [];
    if (lang === 'html') {
      const tags = [...text.matchAll(/<([a-z0-9-]+)(?:[^>]*class\s*=\s*["']([^"']+)["'])?/gi)]
        .slice(0, 8)
        .map(m => m[2] ? `<${m[1]} class="${m[2]}">` : `<${m[1]}>`);
      out.push(`<!-- 1. Crea la estructura HTML: ${tags.join(' ') || 'elementos base'} -->`);
      return out.join('\n');
    }
    if (lang === 'css') {
      const sels = lines.filter(l => /\{/.test(l)).map(l => l.replace(/\{.*/, '').trim()).slice(0, 8);
      sels.forEach((s, i) => out.push(`/* ${i + 1}. Estiliza y anima: ${s} */`));
      return out.join('\n') || '/* Escribe tus reglas CSS aquí */';
    }
    // js
    let step = 1;
    for (const l of lines) {
      const t = l.trim();
      if (!t || t.startsWith('//')) continue;
      if (/querySelector|getElementById|getContext/.test(t)) {
        out.push(`// ${step++}. Conecta con el elemento del DOM / Canvas`);
      } else if (/addEventListener/.test(t)) {
        out.push(`// ${step++}. Escucha la interacción del usuario`);
      } else if (/gsap\.|anime\.|requestAnimationFrame|setInterval|classList/.test(t)) {
        out.push(`// ${step++}. Ejecuta la animación (${t.split('(')[0].slice(0, 34)})`);
      }
      if (step > 7) break;
    }
    return out.join('\n') || '// Escribe la lógica en JavaScript aquí';
  }

  function formatTarget(rawText, lang, mode) {
    const clean = (rawText || '').replace(/\r\n/g, '\n').trimEnd();
    if (!clean) return '';
    if (mode === 'master') return '';
    if (mode === 'full') return clean;
    if (mode === 'partial') return maskPartial(clean, lang);
    if (mode === 'comments') return makeCommentBlueprint(clean, lang);
    return clean;
  }

  function esc(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  let cm = null;
  let overlay = null;
  let targetText = '';
  let active = false;
  let activeMode = 'full';
  let onProgressCb = null;

  function ensureOverlay() {
    if (!cm) return null;
    const wrapper = cm.getWrapperElement();
    const linesWrap = wrapper.querySelector('.CodeMirror-lines > div');
    if (!linesWrap) return null;
    if (!overlay || !overlay.isConnected) {
      overlay = document.createElement('div');
      overlay.className = 'cm-ghost-overlay';
      overlay.setAttribute('aria-hidden', 'true');
      linesWrap.insertBefore(overlay, linesWrap.firstChild);
    }
    return overlay;
  }

  function render() {
    if (!cm) return;
    const ov = ensureOverlay();
    if (!ov) return;

    const linesWrap = ov.parentElement;
    if (!active || !targetText) {
      ov.innerHTML = '';
      ov.classList.add('hidden');
      if (linesWrap) linesWrap.style.minHeight = '';
      if (onProgressCb) onProgressCb({ active: false, pct: 0 });
      return;
    }

    ov.classList.remove('hidden');
    const lh = cm.defaultTextHeight() || 21;
    const tLines = targetText.split('\n');
    const uLines = cm.getValue().replace(/\r\n/g, '\n').split('\n');

    if (linesWrap) {
      linesWrap.style.minHeight = `${Math.max(tLines.length * lh + 18, 120)}px`;
    }

    let totalChars = 0;
    let matchedChars = 0;
    let doneLines = 0;
    const htmlLines = [];

    for (let i = 0; i < tLines.length; i++) {
      const tLine = tLines[i].replace(/\s+$/, '');
      const uLine = (uLines[i] || '').replace(/\s+$/, '');
      totalChars += tLine.replace(/\s+/g, '').length;

      if (activeMode === 'comments') {
        htmlLines.push(`<pre class="CodeMirror-line-like cm-ghost-line" style="height:${lh}px;line-height:${lh}px"><span class="gh-comment">${esc(tLine) || ' '}</span></pre>`);
        continue;
      }

      // Comparación carácter por carácter manteniendo alineación exacta
      let okPrefix = 0;
      let errPart = '';
      let todoPart = '';

      if (activeMode === 'full') {
        while (okPrefix < uLine.length && okPrefix < tLine.length && uLine[okPrefix] === tLine[okPrefix]) {
          okPrefix++;
        }
        matchedChars += tLine.slice(0, okPrefix).replace(/\s+/g, '').length;
        if (okPrefix >= tLine.length && tLine.length > 0) doneLines++;
        if (okPrefix < uLine.length && okPrefix < tLine.length) {
          const mismatchLen = Math.min(uLine.length, tLine.length) - okPrefix;
          errPart = tLine.slice(okPrefix, okPrefix + mismatchLen);
          todoPart = tLine.slice(okPrefix + mismatchLen);
        } else {
          todoPart = tLine.slice(okPrefix);
        }
      } else {
        const cover = Math.min(uLine.length, tLine.length);
        okPrefix = cover;
        matchedChars += tLine.slice(0, cover).replace(/\s+/g, '').length;
        if (cover >= tLine.length && tLine.length > 0) doneLines++;
        todoPart = tLine.slice(cover);
      }

      const okHtml = okPrefix ? `<span class="gh-ok">${esc(tLine.slice(0, okPrefix))}</span>` : '';
      const errHtml = errPart ? `<span class="gh-err">${esc(errPart)}</span>` : '';
      const todoHtml = todoPart ? `<span class="gh-todo">${esc(todoPart)}</span>` : '';
      const inner = (okHtml + errHtml + todoHtml) || ' ';

      htmlLines.push(`<pre class="CodeMirror-line-like cm-ghost-line" style="height:${lh}px;line-height:${lh}px">${inner}</pre>`);
    }

    ov.innerHTML = htmlLines.join('');
    const pct = totalChars > 0 ? Math.min(100, Math.round((matchedChars / totalChars) * 100)) : 0;
    if (onProgressCb) onProgressCb({ active: true, pct, doneLines, totalLines: tLines.length });
  }

  function attach(editorInstance, onProgress) {
    cm = editorInstance;
    onProgressCb = onProgress || null;
    if (!cm) return;
    cm.on('change', () => render());
    cm.on('refresh', () => render());
  }

  function setTarget({ rawText, lang, mode, enabled }) {
    activeMode = mode || 'full';
    active = Boolean(enabled) && activeMode !== 'master';
    targetText = active ? formatTarget(rawText, lang, activeMode) : '';
    if (cm) {
      cm.setOption('lineWrapping', !active);
    }
    render();
  }

  window.LAB = window.LAB || {};
  window.LAB.ghost = {
    TIERS,
    getDifficulty,
    formatTarget,
    attach,
    setTarget,
    render,
    isActive: () => active,
  };
})();
