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
  let worldsList = [];
  let getUnlockedFn = () => new Set();
  let toastFn = () => {};
  let filterWorld = 'all';
  let filterStage = 'all';
  let filterState = 'all';
  let query = '';

  function shortBadgeForSpell(sp) {
    const syn = String(sp.syntax || '');
    const mHtml = syn.match(/<([a-z][a-z0-9-]*)\b/i);
    if (mHtml) return `<${mHtml[1].toLowerCase()}>`;
    if (/@keyframes/i.test(syn)) return '@kf';
    const mCss = syn.match(/([a-z-]+)\s*:/i);
    if (mCss) return mCss[1].slice(0, 10);
    if (/gsap/i.test(syn)) return 'GSAP';
    if (/anime/i.test(syn)) return 'anime';
    return `Nv.${sp.id}`;
  }

  function renderWorldTabs() {
    const host = document.getElementById('grimorioWorldTabs');
    if (!host) return;
    const pills = [
      { id: 'all', label: '✨ Todos', color: '#38bdf8' },
      ...(worldsList || []).map(w => ({ id: String(w.id), label: `${w.icon || '🌍'} Mundo ${w.id}`, color: w.color || '#38bdf8' })),
    ];
    host.innerHTML = pills.map(p => `
      <button type="button" class="grimorio-world-pill${filterWorld === p.id ? ' active' : ''}" data-gworld="${p.id}" style="--wc:${p.color}">${esc(p.label)}</button>
    `).join('');
    host.querySelectorAll('[data-gworld]').forEach(btn => {
      btn.addEventListener('click', () => {
        filterWorld = btn.dataset.gworld;
        filterStage = 'all';
        const sel = document.getElementById('grimorioStageFilter');
        if (sel) sel.value = 'all';
        renderWorldTabs();
        render();
      });
    });
  }

  function render() {
    const grid = document.getElementById('grimorioGrid');
    const countEl = document.getElementById('grimorioCount');
    const fillEl = document.getElementById('grimorioProgressFill');
    if (!grid) return;

    const unlocked = getUnlockedFn();
    if (countEl) countEl.textContent = `${unlocked.size} / ${spells.length} hechizos`;
    if (fillEl) {
      const pct = spells.length ? Math.round((unlocked.size / spells.length) * 100) : 0;
      fillEl.style.width = `${pct}%`;
    }

    const activeWorldObj = filterWorld !== 'all'
      ? (worldsList || []).find(w => String(w.id) === String(filterWorld))
      : null;

    const q = query.trim().toLowerCase();
    const list = spells.filter(sp => {
      if (activeWorldObj && Array.isArray(activeWorldObj.stages) && !activeWorldObj.stages.includes(sp.stage)) return false;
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
      grid.innerHTML = `<div class="grimorio-empty">No hay hechizos con ese filtro todavía. ¡Supera niveles para desbloquear más!</div>`;
      return;
    }

    grid.innerHTML = list.map(sp => {
      const open = unlocked.has(sp.id);
      const art = window.LAB?.art;
      if (!open) {
        const lockCrest = art?.renderSpellCrest
          ? `<div class="spell-crest">${art.renderSpellCrest('locked', '🔒')}</div>`
          : `<span class="spell-icon">🔒</span>`;
        return `
          <article class="spell-card locked r-${sp.rarity}">
            <div class="spell-top">
              <span class="spell-rarity">${RARITY_LABEL[sp.rarity]}</span>
            </div>
            ${lockCrest}
            <h4>Hechizo Secreto · Nv.${sp.id}</h4>
            <p class="spell-locked-msg">Completa el nivel ${sp.id} para desbloquear este hechizo.</p>
          </article>
        `;
      }
      const badge = shortBadgeForSpell(sp);
      const crest = art?.renderSpellCrest
        ? `<div class="spell-crest">${art.renderSpellCrest(sp.rarity, badge)}</div>`
        : `<span class="spell-icon">${sp.icon}</span>`;
      return `
        <article class="spell-card r-${sp.rarity}" style="--sc:${sp.stageColor}">
          <div class="spell-top">
            <span class="spell-stage">Etapa ${sp.stage} · Nv.${sp.id}</span>
            <span class="spell-rarity">${RARITY_LABEL[sp.rarity]}</span>
          </div>
          ${crest}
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

    window.LAB?.fx?.animateGrimorioCards?.(grid);
  }

  function open(stageFilter) {
    if (stageFilter) {
      filterStage = String(stageFilter);
      const wMatch = (worldsList || []).find(w => Array.isArray(w.stages) && w.stages.includes(Number(stageFilter)));
      filterWorld = wMatch ? String(wMatch.id) : 'all';
      const sel = document.getElementById('grimorioStageFilter');
      if (sel) sel.value = filterStage;
    } else {
      filterStage = 'all';
      filterWorld = 'all';
      const sel = document.getElementById('grimorioStageFilter');
      if (sel) sel.value = 'all';
    }
    renderWorldTabs();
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

  function init({ catalog, worlds, stages, getUnlocked, onToast }) {
    spells = catalog || [];
    worldsList = worlds || window.LAB?.worlds || [];
    getUnlockedFn = getUnlocked || (() => new Set());
    toastFn = onToast || (() => {});

    const bookEl = document.getElementById('grimorioBookIcon');
    if (bookEl && window.LAB?.art?.renderSpellBookIcon) {
      bookEl.innerHTML = window.LAB.art.renderSpellBookIcon(44);
    }
    renderWorldTabs();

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
