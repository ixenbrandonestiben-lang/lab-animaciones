// Barra tactil de simbolos debajo de CodeMirror para eliminar la barrera del teclado espanol.
(() => {
  'use strict';

  const VOID_TAGS = new Set([
    'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta',
    'param', 'source', 'track', 'wbr',
    'circle', 'rect', 'line', 'polygon', 'polyline', 'path', 'stop',
    'mpath', 'animate', 'animatetransform', 'set',
  ]);

  const BUTTON_SETS = {
    html: [
      { label: '<', title: 'Abrir etiqueta <', insert: '<' },
      { label: '>', title: 'Cerrar símbolo >', insert: '>' },
      { label: '</>', title: 'Cerrar última etiqueta abierta', action: 'smartCloseTag', cls: 'sym-btn--accent' },
      { label: 'class=""', title: 'Atributo class', insert: 'class=""', cursorBack: 1, wrapPrefix: 'class="', wrapSuffix: '"' },
      { label: 'id=""', title: 'Atributo id', insert: 'id=""', cursorBack: 1, wrapPrefix: 'id="', wrapSuffix: '"' },
      { label: '=', title: 'Signo igual =', insert: '=' },
      { label: '"', title: 'Par de comillas ""', insert: '""', cursorBack: 1, wrapPrefix: '"', wrapSuffix: '"' },
      { label: '2 esp', title: 'Sangría de 2 espacios', insert: '  ', cls: 'sym-btn--wide' },
      { label: '↩', title: 'Deshacer último cambio', action: 'undo', cls: 'sym-btn--undo' },
    ],
    css: [
      { label: '{ }', title: 'Llaves { }', insert: '{}', cursorBack: 1, wrapPrefix: '{', wrapSuffix: '}' },
      { label: ':', title: 'Dos puntos :', insert: ':' },
      { label: ';', title: 'Punto y coma ;', insert: ';' },
      { label: '#', title: 'Numeral # para colores o IDs', insert: '#' },
      { label: 'px', title: 'Píxeles px', insert: 'px' },
      { label: '%', title: 'Porcentaje %', insert: '%' },
      { label: '()', title: 'Paréntesis ()', insert: '()', cursorBack: 1, wrapPrefix: '(', wrapSuffix: ')' },
      { label: '2 esp', title: 'Sangría de 2 espacios', insert: '  ', cls: 'sym-btn--wide' },
      { label: '↩', title: 'Deshacer último cambio', action: 'undo', cls: 'sym-btn--undo' },
    ],
    js: [
      { label: '(', title: 'Abrir paréntesis (', insert: '(' },
      { label: ')', title: 'Cerrar paréntesis )', insert: ')' },
      { label: '{ }', title: 'Llaves { }', insert: '{}', cursorBack: 1, wrapPrefix: '{', wrapSuffix: '}' },
      { label: '=>', title: 'Función flecha =>', insert: '=>' },
      { label: "''", title: "Comillas simples ''", insert: "''", cursorBack: 1, wrapPrefix: "'", wrapSuffix: "'" },
      { label: ';', title: 'Punto y coma ;', insert: ';' },
      { label: '=', title: 'Signo igual =', insert: '=' },
      { label: '2 esp', title: 'Sangría de 2 espacios', insert: '  ', cls: 'sym-btn--wide' },
      { label: '↩', title: 'Deshacer último cambio', action: 'undo', cls: 'sym-btn--undo' },
    ],
  };

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function findUnclosedHtmlTag(textBeforeCursor) {
    const clean = String(textBeforeCursor || '').replace(/<!--[\s\S]*?-->/g, '');
    const stack = [];
    const re = /<\/?([a-z][a-z0-9-]*)(?:\s[^>]*)?(\/?)>/gi;
    let m;
    while ((m = re.exec(clean)) !== null) {
      const full = m[0];
      const tag = m[1].toLowerCase();
      const isClose = full.startsWith('</');
      const isSelf = m[2] === '/' || VOID_TAGS.has(tag);
      if (isClose) {
        const idx = stack.lastIndexOf(tag);
        if (idx !== -1) stack.splice(idx, 1);
      } else if (!isSelf) {
        stack.push(tag);
      }
    }
    return stack.length ? stack[stack.length - 1] : null;
  }

  function getButtonsForLang(lang) {
    const key = String(lang || 'html').toLowerCase();
    return (BUTTON_SETS[key] || BUTTON_SETS.html).map(b => ({ ...b }));
  }

  function insertTextAtCursor(cm, text, cursorBack = 0) {
    if (!cm) return;
    const from = cm.getCursor('from');
    cm.replaceSelection(text, 'end');
    if (cursorBack > 0) {
      const endPos = cm.getCursor('to');
      const lines = text.split('\n');
      if (lines.length === 1) {
        cm.setCursor({ line: from.line, ch: from.ch + Math.max(0, text.length - cursorBack) });
      } else {
        cm.setCursor({ line: endPos.line, ch: Math.max(0, endPos.ch - cursorBack) });
      }
    }
  }

  function applyButtonAction(btn, cm, opts = {}) {
    if (!cm || !btn) return;

    const run = () => {
      if (btn.action === 'undo') {
        if (typeof cm.undo === 'function') cm.undo();
        if (typeof opts.onAction === 'function') opts.onAction(btn);
        cm.focus();
        return;
      }

      if (btn.action === 'smartCloseTag') {
        const cur = cm.getCursor('from');
        const before = cm.getRange({ line: 0, ch: 0 }, cur);
        const openTag = findUnclosedHtmlTag(before);
        if (openTag) {
          insertTextAtCursor(cm, `</${openTag}>`, 0);
        } else {
          insertTextAtCursor(cm, '</>', 1);
        }
        if (typeof opts.onInsert === 'function') opts.onInsert(btn);
        cm.focus();
        return;
      }

      const sel = typeof cm.somethingSelected === 'function' && cm.somethingSelected()
        ? cm.getSelection()
        : '';

      if (sel && btn.wrapPrefix != null && btn.wrapSuffix != null) {
        cm.replaceSelection(`${btn.wrapPrefix}${sel}${btn.wrapSuffix}`, 'around');
      } else {
        insertTextAtCursor(cm, btn.insert || '', btn.cursorBack || 0);
      }

      if (typeof opts.onInsert === 'function') opts.onInsert(btn);
      cm.focus();
    };

    if (typeof cm.operation === 'function') {
      cm.operation(run);
    } else {
      run();
    }
  }

  function render(containerEl, lang, cmInstance, opts = {}) {
    if (!containerEl) return null;
    const normLang = String(lang || 'html').toLowerCase();
    const buttons = getButtonsForLang(normLang);
    const puzzleMode = Boolean(opts && opts.puzzleMode);

    containerEl.classList.toggle('is-puzzle-mode', puzzleMode);
    containerEl.classList.toggle('is-compact-mode', !puzzleMode);

    const visibleButtons = puzzleMode ? buttons.slice(0, 8) : buttons;
    const buttonsHtml = visibleButtons.map((b, i) => {
      const extraCls = b.cls ? ` ${esc(b.cls)}` : '';
      const colorCls = puzzleMode ? ` puz-c${i % 4}` : '';
      const puzzleInner = puzzleMode
        ? `<span class="sym-puz-ico" aria-hidden="true">🧩</span><span class="sym-puz-lbl">${esc(b.label)}</span><span class="sym-puz-grip" aria-hidden="true">⋮⋮</span><span class="sym-puz-star" aria-hidden="true">★</span>`
        : esc(b.label);
      return `<button type="button" class="sym-btn${extraCls}${puzzleMode ? ' sym-btn--puzzle' : ''}${colorCls}" data-sym-idx="${i}" ${puzzleMode ? 'draggable="true"' : ''} title="${esc(b.title || b.label)}" aria-label="${esc(b.title || b.label)}">${puzzleInner}</button>`;
    }).join('');

    containerEl.innerHTML = `<div class="symbol-bar symbol-bar--${esc(normLang)}" role="toolbar" aria-label="Barra rápida de símbolos ${esc(normLang.toUpperCase())}">${buttonsHtml}</div>`;

    const barEl = containerEl.firstElementChild;
    if (barEl) {
      barEl.addEventListener('mousedown', (e) => {
        if (!puzzleMode && e.target.closest('.sym-btn')) {
          e.preventDefault();
        }
      });

      barEl.addEventListener('click', (e) => {
        const btnEl = e.target.closest('.sym-btn');
        if (!btnEl) return;
        const idx = Number(btnEl.getAttribute('data-sym-idx'));
        const btn = visibleButtons[idx];
        if (!btn) return;
        window.LAB?.fx?.popElement?.(btnEl);
        applyButtonAction(btn, cmInstance, opts);
      });

      if (puzzleMode) {
        barEl.addEventListener('dragstart', (e) => {
          const btnEl = e.target.closest('.sym-btn');
          if (!btnEl || !e.dataTransfer) return;
          const idx = Number(btnEl.getAttribute('data-sym-idx'));
          const btn = visibleButtons[idx];
          if (!btn) return;
          e.dataTransfer.setData('text/plain', btn.insert || (btn.action === 'smartCloseTag' ? '</>' : ''));
          e.dataTransfer.effectAllowed = 'copy';
          btnEl.classList.add('is-dragging');
        });
        barEl.addEventListener('dragend', (e) => {
          const btnEl = e.target.closest('.sym-btn');
          if (btnEl) btnEl.classList.remove('is-dragging');
        });

        // Permitir soltar la ficha puzzle directamente sobre el editor CodeMirror
        if (cmInstance && typeof cmInstance.getWrapperElement === 'function') {
          const wrap = cmInstance.getWrapperElement();
          if (wrap && !wrap.dataset.v6PuzzleDropBound) {
            wrap.dataset.v6PuzzleDropBound = '1';
            wrap.addEventListener('dragover', (e) => {
              e.preventDefault();
              if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy';
            });
            wrap.addEventListener('drop', (e) => {
              const payload = e.dataTransfer?.getData('text/plain');
              if (!payload) return;
              e.preventDefault();
              if (payload === '</>') {
                applyButtonAction({ action: 'smartCloseTag' }, cmInstance, opts);
              } else {
                insertTextAtCursor(cmInstance, payload, 0);
                cmInstance.focus();
              }
            });
          }
        }
      }
    }

    return barEl;
  }

  window.LAB = window.LAB || {};
  window.LAB.symbolBar = {
    render,
    getButtonsForLang,
    findUnclosedHtmlTag,
    applyButtonAction,
  };
})();
