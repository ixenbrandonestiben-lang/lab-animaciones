// Modo Arena Libre: lienzo 100% vacio para crear desde cero con librerias locales.
(() => {
  'use strict';

  const VENDOR = {
    anime: 'vendor/anime.umd.min.js',
    gsap: 'vendor/gsap/gsap.min.js',
    ScrollTrigger: 'vendor/gsap/ScrollTrigger.min.js',
    Draggable: 'vendor/gsap/Draggable.min.js',
  };

  let cm = null;
  let activeLang = 'html';
  let code = { html: '', css: '', js: '' };
  let libs = new Set(['gsap']);
  let suppress = false;
  let debounce = null;
  let getSavedFn = () => [];
  let setSavedFn = () => {};
  let toastFn = () => {};

  const CM_MODES = { html: 'htmlmixed', css: 'css', js: 'javascript' };

  function buildSrcdoc() {
    const baseHref = new URL('./', window.location.href).href;
    const selectedLibs = [...libs];
    if ((selectedLibs.includes('ScrollTrigger') || selectedLibs.includes('Draggable')) && !selectedLibs.includes('gsap')) {
      selectedLibs.unshift('gsap');
    }
    const tags = selectedLibs
      .map(k => VENDOR[k])
      .filter(Boolean)
      .map(p => `<script src="${baseHref}${p}"></script>`)
      .join('\n');

    const safeCss = (code.css || '').replace(/<\/style>/gi, '<\\/style>');
    const safeJs = (code.js || '').replace(/<\/script>/gi, '<\\/script>');
    const xrayCss = document.getElementById('arenaXray')?.checked
      ? `:where(div,section,article,button,span,svg,canvas):not(:empty){outline:1px dashed rgba(34,211,238,.35);outline-offset:2px}
         :where(div,section,article,button,svg,canvas):empty{min-width:44px;min-height:44px;outline:1px dashed rgba(244,114,182,.55);background:rgba(244,114,182,.08)}`
      : '';

    return `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><base href="${baseHref}">
<style>*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:#11131a;color:#e8e8f0;font-family:system-ui,sans-serif}</style>
<style>${xrayCss}</style>
<style>${safeCss}</style>
</head><body>
${code.html || ''}
<script>
window.addEventListener('error', e => parent.postMessage({ type: 'arena-console', kind: 'err', msg: e.message }, '*'));
</script>
${tags}
<script>
try { ${safeJs} } catch (err) {
  parent.postMessage({ type: 'arena-console', kind: 'err', msg: err && err.message ? err.message : String(err) }, '*');
}
</script>
</body></html>`;
  }

  function run(clear = true) {
    const con = document.getElementById('arenaConsole');
    if (clear && con) con.innerHTML = '';
    const frame = document.getElementById('arenaFrame');
    if (frame) frame.srcdoc = buildSrcdoc();
  }

  function setTab(lang) {
    activeLang = lang;
    document.querySelectorAll('#arenaCodeTabs button[data-acode]').forEach(b =>
      b.classList.toggle('active', b.dataset.acode === lang)
    );
    if (!cm) return;
    suppress = true;
    cm.setOption('mode', CM_MODES[lang]);
    cm.setValue(code[lang] || '');
    suppress = false;
    setTimeout(() => cm.refresh(), 10);
  }

  function renderSaved() {
    const list = document.getElementById('arenaSavedList');
    if (!list) return;
    const saved = getSavedFn();
    if (!saved.length) {
      list.innerHTML = `<p class="muted small-note">Aún no guardas experimentos. Crea algo desde cero arriba y guárdalo aquí.</p>`;
      return;
    }
    list.innerHTML = saved.map((item, idx) => `
      <div class="arena-saved-item">
        <button class="arena-load" data-load="${idx}">🧪 ${item.name}</button>
        <button class="ghost small" data-del="${idx}" title="Borrar">✕</button>
      </div>
    `).join('');

    list.querySelectorAll('[data-load]').forEach(b => {
      b.addEventListener('click', () => {
        const item = getSavedFn()[Number(b.dataset.load)];
        if (!item) return;
        code = { html: item.html || '', css: item.css || '', js: item.js || '' };
        libs = new Set(item.libs || []);
        document.querySelectorAll('[data-arena-lib]').forEach(cb => {
          cb.checked = libs.has(cb.dataset.arenaLib);
        });
        setTab(activeLang);
        run(true);
        toastFn(`Cargado: ${item.name}`);
      });
    });

    list.querySelectorAll('[data-del]').forEach(b => {
      b.addEventListener('click', () => {
        const arr = [...getSavedFn()];
        arr.splice(Number(b.dataset.del), 1);
        setSavedFn(arr);
        renderSaved();
      });
    });
  }

  window.addEventListener('message', e => {
    if (!e.data || e.data.type !== 'arena-console') return;
    const con = document.getElementById('arenaConsole');
    if (!con) return;
    const d = document.createElement('div');
    d.className = 'err';
    d.textContent = '⚠ ' + e.data.msg;
    con.appendChild(d);
  });

  function init({ getSaved, setSaved, onToast }) {
    getSavedFn = getSaved;
    setSavedFn = setSaved;
    toastFn = onToast;

    const host = document.getElementById('arenaEditorHost');
    if (host && !cm && typeof CodeMirror === 'function') {
      cm = CodeMirror(host, {
        value: '',
        mode: 'htmlmixed',
        theme: 'material-darker',
        lineNumbers: true,
        tabSize: 2,
        indentUnit: 2,
        lineWrapping: true,
        autoCloseBrackets: true,
        autoCloseTags: true,
        matchBrackets: true,
        styleActiveLine: true,
      });
      cm.on('change', () => {
        if (suppress) return;
        code[activeLang] = cm.getValue();
        clearTimeout(debounce);
        debounce = setTimeout(() => run(false), 320);
      });
    }

    document.querySelectorAll('#arenaCodeTabs button[data-acode]').forEach(b => {
      b.addEventListener('click', () => setTab(b.dataset.acode));
    });

    document.querySelectorAll('[data-arena-lib]').forEach(cb => {
      cb.checked = libs.has(cb.dataset.arenaLib);
      cb.addEventListener('change', () => {
        if (cb.checked) libs.add(cb.dataset.arenaLib);
        else libs.delete(cb.dataset.arenaLib);
        run(true);
      });
    });

    document.getElementById('arenaXray')?.addEventListener('change', () => run(false));
    document.getElementById('arenaRunBtn')?.addEventListener('click', () => run(true));
    document.getElementById('arenaClearBtn')?.addEventListener('click', () => {
      code = { html: '', css: '', js: '' };
      setTab('html');
      run(true);
      toastFn('Arena limpia. Lienzo 100% en blanco.');
    });

    document.getElementById('arenaSaveBtn')?.addEventListener('click', () => {
      const nameInput = document.getElementById('arenaName');
      const name = (nameInput?.value || '').trim() || `Experimento ${getSavedFn().length + 1}`;
      const arr = [...getSavedFn()];
      arr.unshift({ name, ...code, libs: [...libs], savedAt: Date.now() });
      setSavedFn(arr.slice(0, 20));
      if (nameInput) nameInput.value = '';
      renderSaved();
      toastFn(`💾 Guardado: ${name}`);
    });

    renderSaved();
  }

  function open() {
    renderSaved();
    setTab(activeLang);
    run(true);
    setTimeout(() => cm && cm.refresh(), 20);
  }

  window.LAB = window.LAB || {};
  window.LAB.arena = { init, open };
})();
