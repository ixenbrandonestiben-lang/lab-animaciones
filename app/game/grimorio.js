// Interfaz modal del Grimorio de Hechizos coleccionables (100 cartas).
(() => {
  'use strict';

  const RARITY_LABEL = {
    comun: 'Común',
    raro: 'Raro',
    epico: 'Épico',
    legendario: 'Legendario',
  };

  function esc(s) {
    return String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  let spells = [];
  let getUnlockedFn = () => new Set();
  let toastFn = () => {};
  let filterStage = 'all';
  let filterState = 'all';
  let query = '';

  function render() {
    const grid = document.getElementById('grimorioGrid');
    const countEl = document.getElementById('grimorioCount');
    if (!grid) return;

    const unlocked = getUnlockedFn();
    if (countEl) countEl.textContent = `${unlocked.size} / ${spells.length} hechizos`;

    const q = query.trim().toLowerCase();
    const list = spells.filter(sp => {
      if (filterStage !== 'all' && sp.stage !== Number(filterStage)) return false;
      const isOpen = unlocked.has(sp.id);
      if (filterState === 'unlocked' && !isOpen) return false;
      if (filterState === 'locked' && isOpen) return false;
      if (q) {
        const hay = `${sp.name} ${sp.levelTitle} ${sp.syntax} ${sp.summary} ${sp.vocab?.term || ''} ${sp.vocab?.category || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (!list.length) {
      grid.innerHTML = `<div class="grimorio-empty">No hay hechizos con ese filtro todavía. ¡Supera niveles en Ronda 2 para desbloquear más!</div>`;
      return;
    }

    grid.innerHTML = list.map(sp => {
      const open = unlocked.has(sp.id);
      if (!open) {
        return `
          <article class="spell-card locked r-${sp.rarity}">
            <div class="spell-top">
              <span class="spell-icon">🔒</span>
              <span class="spell-rarity">${RARITY_LABEL[sp.rarity]}</span>
            </div>
            <h4>??? · Nivel ${sp.id}</h4>
            <p class="spell-locked-msg">Supera la Ronda 2 del nivel ${sp.id} para desbloquear este hechizo.</p>
          </article>
        `;
      }
      return `
        <article class="spell-card r-${sp.rarity}" style="--sc:${sp.stageColor}">
          <div class="spell-top">
            <span class="spell-icon">${sp.icon}</span>
            <span class="spell-stage">Etapa ${sp.stage} · Nv.${sp.id}</span>
            <span class="spell-rarity">${RARITY_LABEL[sp.rarity]}</span>
          </div>
          <h4>${esc(sp.name)}</h4>
          ${sp.vocab?.term ? `<span class="spell-vocab">🏷️ ${esc(sp.vocab.term)} · ${esc(sp.vocab.category || '')}</span>` : ''}
          <p class="spell-summary">${esc(sp.summary)}</p>
          <pre class="spell-code"><code>${esc(sp.syntax)}</code></pre>
          <div class="spell-actions">
            <button class="ghost small" data-copy-spell="${sp.id}">📋 Copiar</button>
            <button class="ghost small" data-speak-spell="${sp.id}">🔊 Escuchar</button>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-copy-spell]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const sp = spells.find(x => x.id === Number(btn.dataset.copySpell));
        if (!sp) return;
        try {
          await navigator.clipboard.writeText(sp.syntax);
          toastFn(`📋 Copiado: ${sp.name}`);
        } catch {
          toastFn('No se pudo copiar automáticamente.');
        }
      });
    });

    grid.querySelectorAll('[data-speak-spell]').forEach(btn => {
      btn.addEventListener('click', () => {
        const sp = spells.find(x => x.id === Number(btn.dataset.speakSpell));
        if (sp && window.LAB?.voice) window.LAB.voice.speak(sp.speak, { force: true });
      });
    });
  }

  function open(stageFilter) {
    if (stageFilter) {
      filterStage = String(stageFilter);
      const sel = document.getElementById('grimorioStageFilter');
      if (sel) sel.value = filterStage;
    }
    render();
    document.getElementById('grimorioModal')?.classList.remove('hidden');
  }

  function close() {
    document.getElementById('grimorioModal')?.classList.add('hidden');
  }

  let bannerTimer = null;
  function showUnlockBanner(spell) {
    const el = document.getElementById('spellBanner');
    if (!el || !spell) return;
    el.querySelector('.sb-icon').textContent = spell.icon;
    el.querySelector('.sb-name').textContent = spell.name;
    el.querySelector('.sb-rarity').textContent = `Hechizo ${RARITY_LABEL[spell.rarity]} desbloqueado`;
    el.classList.add('show');
    clearTimeout(bannerTimer);
    bannerTimer = setTimeout(() => el.classList.remove('show'), 4200);
  }

  function init({ catalog, stages, getUnlocked, onToast }) {
    spells = catalog || [];
    getUnlockedFn = getUnlocked || (() => new Set());
    toastFn = onToast || (() => {});

    const stageSel = document.getElementById('grimorioStageFilter');
    if (stageSel) {
      stageSel.innerHTML = `<option value="all">Todas las etapas</option>` +
        (stages || []).map(s => `<option value="${s.id}">Etapa ${s.id}: ${esc(s.name)}</option>`).join('');
      stageSel.addEventListener('change', () => { filterStage = stageSel.value; render(); });
    }

    const stateSel = document.getElementById('grimorioStateFilter');
    if (stateSel) {
      stateSel.addEventListener('change', () => { filterState = stateSel.value; render(); });
    }

    const search = document.getElementById('grimorioSearch');
    if (search) {
      search.addEventListener('input', () => { query = search.value; render(); });
    }

    render();
  }

  window.LAB = window.LAB || {};
  window.LAB.grimorio = {
    init,
    open,
    close,
    render,
    showUnlockBanner,
    getSpell: id => spells.find(s => s.id === id) || null,
  };
})();
