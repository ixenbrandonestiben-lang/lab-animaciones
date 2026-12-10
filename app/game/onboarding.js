(function (global) {
  'use strict';

  var LAB = global.LAB = global.LAB || {};

  var activeModePickerCleanup = null;
  var activeTourCleanup = null;

  function byId(id) {
    return global.document ? global.document.getElementById(id) : null;
  }

  function showElement(el, fallbackDisplay) {
    if (!el) return;
    el.hidden = false;
    if (el.removeAttribute) {
      el.removeAttribute('hidden');
    }
    if (el.classList) {
      el.classList.remove('hidden');
      el.classList.add('open', 'active');
    }
    el.setAttribute('aria-hidden', 'false');

    if (global.getComputedStyle) {
      var computed = global.getComputedStyle(el);
      if (computed && computed.display === 'none') {
        el.dataset.obPrevDisplay = el.style.display || '';
        el.style.display = fallbackDisplay || 'flex';
      }
    }
  }

  function hideElement(el) {
    if (!el) return;
    if (el.classList) {
      el.classList.remove('open', 'active');
      el.classList.add('hidden');
    }
    el.hidden = true;
    el.setAttribute('aria-hidden', 'true');
    if (el.dataset && 'obPrevDisplay' in el.dataset) {
      el.style.display = el.dataset.obPrevDisplay;
      delete el.dataset.obPrevDisplay;
    }
  }

  function isElementVisible(el) {
    if (!el || !el.getBoundingClientRect) return false;
    var rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return false;
    if (global.getComputedStyle) {
      var style = global.getComputedStyle(el);
      if (!style || style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') {
        return false;
      }
    }
    return true;
  }

  function findVisibleTarget(selectorInput) {
    if (!selectorInput || !global.document) return null;
    var selectors = Array.isArray(selectorInput) ? selectorInput : [String(selectorInput)];
    for (var i = 0; i < selectors.length; i++) {
      var sel = String(selectors[i] || '').trim();
      if (!sel) continue;
      try {
        var matches = global.document.querySelectorAll(sel);
        for (var j = 0; j < matches.length; j++) {
          if (isElementVisible(matches[j])) {
            return matches[j];
          }
        }
      } catch (err) {
        // Ignorar selector inválido sin romper el tour
      }
    }
    return null;
  }

  function renderBitInto(el, mood, size) {
    if (!el) return;
    if (LAB.mascot && typeof LAB.mascot.renderSvg === 'function') {
      el.innerHTML = LAB.mascot.renderSvg(mood || 'happy', size || 56);
    }
  }

  function openModePicker(opts) {
    var options = opts || {};
    var onSelect = typeof options.onSelect === 'function' ? options.onSelect : null;
    var modal = byId('modePickerModal');
    if (!modal) return false;

    if (typeof activeModePickerCleanup === 'function') {
      activeModePickerCleanup(true);
    }

    var previousFocus = global.document ? global.document.activeElement : null;
    var mascotEl = byId('mpMascot');
    var adventureBtn = byId('pickAdventureBtn');
    var proBtn = byId('pickProBtn');

    if (!modal.getAttribute('role')) modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    if (!modal.getAttribute('aria-label') && !modal.getAttribute('aria-labelledby')) {
      modal.setAttribute('aria-label', 'Elige tu modo de aprendizaje');
    }

    renderBitInto(mascotEl, 'happy', 76);
    showElement(modal, 'flex');

    var closed = false;

    function cleanup(silent) {
      if (closed) return;
      closed = true;

      if (adventureBtn) adventureBtn.removeEventListener('click', handleAdventure);
      if (proBtn) proBtn.removeEventListener('click', handlePro);
      if (global.document) {
        global.document.removeEventListener('keydown', handleKeydown);
      }

      hideElement(modal);
      activeModePickerCleanup = null;

      if (!silent && previousFocus && typeof previousFocus.focus === 'function' && global.document && global.document.contains(previousFocus)) {
        try {
          previousFocus.focus();
        } catch (err) {
          // Ignorar error de foco
        }
      }
    }

    function choose(mode) {
      cleanup(false);
      if (onSelect) {
        onSelect(mode);
      }
    }

    function handleAdventure() {
      choose('adventure');
    }

    function handlePro() {
      choose('pro');
    }

    function handleKeydown(e) {
      if (e.key === 'Escape') {
        e.preventDefault();
        cleanup(false);
      }
    }

    if (adventureBtn) adventureBtn.addEventListener('click', handleAdventure);
    if (proBtn) proBtn.addEventListener('click', handlePro);
    if (global.document) {
      global.document.addEventListener('keydown', handleKeydown);
    }

    activeModePickerCleanup = cleanup;

    global.setTimeout(function () {
      if (closed) return;
      var focusTarget = adventureBtn || proBtn || modal;
      if (focusTarget && typeof focusTarget.focus === 'function') {
        try {
          focusTarget.focus();
        } catch (err) {
          // Ignorar si no es enfocable
        }
      }
    }, 0);

    return true;
  }

  function centerCard(card) {
    if (!card) return;
    if (card.classList) {
      card.classList.add('centered', 'is-centered');
    }
    card.style.position = 'fixed';
    card.style.top = '50%';
    card.style.left = '50%';
    card.style.right = 'auto';
    card.style.bottom = 'auto';
    card.style.transform = 'translate(-50%, -50%)';
  }

  function positionCardNearTarget(card, hlBox) {
    if (!card) return;
    if (card.classList) {
      card.classList.remove('centered', 'is-centered');
    }

    card.style.position = 'fixed';
    card.style.transform = 'none';
    card.style.right = 'auto';
    card.style.bottom = 'auto';

    var vw = global.innerWidth || 1024;
    var vh = global.innerHeight || 768;
    var margin = 12;
    var gap = 14;

    var cardW = card.offsetWidth || 320;
    var cardH = card.offsetHeight || 220;

    var top;
    var left;

    var hlBottom = hlBox.top + hlBox.height;
    var hlRight = hlBox.left + hlBox.width;
    var centerAlignedLeft = hlBox.left + (hlBox.width - cardW) / 2;

    if (hlBottom + gap + cardH <= vh - margin) {
      // Debajo del elemento resaltado
      top = hlBottom + gap;
      left = centerAlignedLeft;
    } else if (hlBox.top - gap - cardH >= margin) {
      // Encima del elemento resaltado
      top = hlBox.top - gap - cardH;
      left = centerAlignedLeft;
    } else if (hlRight + gap + cardW <= vw - margin) {
      // A la derecha
      left = hlRight + gap;
      top = hlBox.top + (hlBox.height - cardH) / 2;
    } else if (hlBox.left - gap - cardW >= margin) {
      // A la izquierda
      left = hlBox.left - gap - cardW;
      top = hlBox.top + (hlBox.height - cardH) / 2;
    } else {
      // Fallback centrado si el target ocupa casi toda la pantalla
      centerCard(card);
      return;
    }

    var maxLeft = Math.max(margin, vw - cardW - margin);
    var maxTop = Math.max(margin, vh - cardH - margin);
    left = Math.min(Math.max(margin, left), maxLeft);
    top = Math.min(Math.max(margin, top), maxTop);

    card.style.left = Math.round(left) + 'px';
    card.style.top = Math.round(top) + 'px';
  }

  function startTour(opts) {
    var options = opts || {};
    var onComplete = typeof options.onComplete === 'function' ? options.onComplete : null;
    var steps = Array.isArray(options.steps) ? options.steps : buildDefaultHomeTour();

    var overlay = byId('onboardingOverlay');
    if (!overlay) {
      if (onComplete) onComplete({ skipped: false });
      return false;
    }

    if (steps.length === 0) {
      hideElement(overlay);
      if (onComplete) onComplete({ skipped: false });
      return true;
    }

    if (typeof activeTourCleanup === 'function') {
      activeTourCleanup(true);
    }

    var card = byId('obCard');
    var mascotEl = byId('obMascot');
    var badgeEl = byId('obStepBadge');
    var titleEl = byId('obTitle');
    var descEl = byId('obDesc');
    var nextBtn = byId('obNextBtn');
    var skipBtn = byId('obSkipBtn');
    var highlightEl = byId('obHighlight');

    var previousFocus = global.document ? global.document.activeElement : null;
    var currentIndex = 0;
    var rafId = null;
    var finished = false;

    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    if (titleEl) overlay.setAttribute('aria-labelledby', 'obTitle');
    if (descEl) overlay.setAttribute('aria-describedby', 'obDesc');
    if (!overlay.getAttribute('aria-label') && !titleEl) {
      overlay.setAttribute('aria-label', 'Guía rápida');
    }

    showElement(overlay, 'block');

    function positionSpotlightAndCard(shouldScroll) {
      if (finished) return;
      var step = steps[currentIndex] || {};
      var selector = step.selector || step.target || '';
      var targetEl = findVisibleTarget(selector);

      if (targetEl) {
        var rect = targetEl.getBoundingClientRect();
        var vh = global.innerHeight || 768;
        if (shouldScroll && (rect.top < 20 || rect.bottom > vh - 20) && typeof targetEl.scrollIntoView === 'function') {
          try {
            targetEl.scrollIntoView({ behavior: 'auto', block: 'center', inline: 'nearest' });
            rect = targetEl.getBoundingClientRect();
          } catch (err) {
            // Ignorar si scrollIntoView falla
          }
        }

        var pad = 8;
        var hlBox = {
          top: Math.max(4, rect.top - pad),
          left: Math.max(4, rect.left - pad),
          width: rect.width + pad * 2,
          height: rect.height + pad * 2
        };

        if (highlightEl) {
          highlightEl.style.position = 'fixed';
          highlightEl.style.top = Math.round(hlBox.top) + 'px';
          highlightEl.style.left = Math.round(hlBox.left) + 'px';
          highlightEl.style.width = Math.round(hlBox.width) + 'px';
          highlightEl.style.height = Math.round(hlBox.height) + 'px';
          highlightEl.style.display = 'block';
          highlightEl.style.opacity = '1';
          highlightEl.style.pointerEvents = 'none';
        }

        positionCardNearTarget(card, hlBox);
      } else {
        if (highlightEl) {
          highlightEl.style.display = 'none';
          highlightEl.style.width = '0px';
          highlightEl.style.height = '0px';
        }
        centerCard(card);
      }
    }

    function renderStep(index) {
      if (finished) return;
      currentIndex = Math.max(0, Math.min(index, steps.length - 1));
      var step = steps[currentIndex] || {};
      var isLast = currentIndex === steps.length - 1;
      var mood = step.mood || (isLast ? 'celebrate' : 'happy');

      renderBitInto(mascotEl, mood, 56);

      if (badgeEl) {
        badgeEl.textContent = step.badge || ('Paso ' + (currentIndex + 1) + ' de ' + steps.length);
      }
      if (titleEl) {
        titleEl.textContent = step.title || '';
      }
      if (descEl) {
        descEl.textContent = step.desc || step.description || step.text || '';
      }
      if (nextBtn) {
        nextBtn.textContent = isLast ? '¡A jugar! 🚀' : 'Siguiente →';
        nextBtn.setAttribute(
          'aria-label',
          isLast ? '¡A jugar! Terminar guía' : 'Siguiente paso (' + (currentIndex + 2) + ' de ' + steps.length + ')'
        );
      }
      if (skipBtn) {
        skipBtn.textContent = 'Saltar';
        skipBtn.setAttribute('aria-label', 'Saltar guía');
      }

      positionSpotlightAndCard(true);
    }

    function finishTour(skipped, silent) {
      if (finished) return;
      finished = true;

      if (rafId && global.cancelAnimationFrame) {
        global.cancelAnimationFrame(rafId);
        rafId = null;
      }

      if (nextBtn) nextBtn.removeEventListener('click', handleNext);
      if (skipBtn) skipBtn.removeEventListener('click', handleSkip);
      if (global.removeEventListener) {
        global.removeEventListener('resize', scheduleReposition);
        global.removeEventListener('scroll', scheduleReposition, true);
      }
      if (global.document) {
        global.document.removeEventListener('keydown', handleKeydown);
      }

      if (highlightEl) {
        highlightEl.style.display = 'none';
      }
      hideElement(overlay);
      activeTourCleanup = null;

      if (!silent && previousFocus && typeof previousFocus.focus === 'function' && global.document && global.document.contains(previousFocus)) {
        try {
          previousFocus.focus();
        } catch (err) {
          // Ignorar error de foco
        }
      }

      if (!silent && onComplete) {
        onComplete({ skipped: Boolean(skipped) });
      }
    }

    function handleNext() {
      if (currentIndex >= steps.length - 1) {
        finishTour(false, false);
      } else {
        renderStep(currentIndex + 1);
      }
    }

    function handleSkip() {
      finishTour(true, false);
    }

    function handleKeydown(e) {
      if (e.key === 'Escape') {
        e.preventDefault();
        finishTour(true, false);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
        e.preventDefault();
        renderStep(currentIndex - 1);
      }
    }

    function scheduleReposition() {
      if (rafId || finished) return;
      if (global.requestAnimationFrame) {
        rafId = global.requestAnimationFrame(function () {
          rafId = null;
          positionSpotlightAndCard(false);
        });
      } else {
        positionSpotlightAndCard(false);
      }
    }

    if (nextBtn) nextBtn.addEventListener('click', handleNext);
    if (skipBtn) skipBtn.addEventListener('click', handleSkip);
    if (global.addEventListener) {
      global.addEventListener('resize', scheduleReposition);
      global.addEventListener('scroll', scheduleReposition, true);
    }
    if (global.document) {
      global.document.addEventListener('keydown', handleKeydown);
    }

    activeTourCleanup = function (silent) {
      finishTour(true, silent);
    };

    renderStep(0);

    global.setTimeout(function () {
      if (!finished && nextBtn && typeof nextBtn.focus === 'function') {
        try {
          nextBtn.focus();
        } catch (err) {
          // Ignorar error de foco
        }
      }
    }, 0);

    return true;
  }

  function buildDefaultHomeTour() {
    return [
      {
        selector: '[data-tour="tracks"], [data-tour="paths"], .tracks-grid',
        title: 'Elige tu aventura',
        desc: 'Aquí ves tus misiones organizadas por temas. Toca cualquiera para empezar a descubrir y jugar.',
        mood: 'happy'
      },
      {
        selector: '[data-tour="progress"], [data-tour="stats"], .hud-stats',
        title: 'Tus estrellas y racha',
        desc: 'Cada reto superado suma puntos y estrellas. Practicar un poquito cada día hace crecer tu racha.',
        mood: 'idle'
      },
      {
        selector: '[data-tour="mode"], [data-tour="mode-toggle"], #modeToggleBtn',
        title: 'Cambia de estilo cuando quieras',
        desc: 'En el modo Aventura te guío paso a paso, y en el modo Pro vas directo al grano. ¡Tú mandas!',
        mood: 'celebrate'
      }
    ];
  }

  function buildDefaultLevelTour() {
    return [
      {
        selector: '[data-tour="mission"], [data-tour="prompt"], .level-prompt',
        title: 'Lee el reto con calma',
        desc: 'Aquí arriba te explico qué queremos lograr en este nivel. Léelo paso a paso antes de empezar.',
        mood: 'thinking'
      },
      {
        selector: '[data-tour="workspace"], [data-tour="work"], .level-workspace',
        title: 'Tu mesa de pruebas',
        desc: 'Prueba ideas, mueve piezas o escribe tu solución aquí. ¡Equivocarse también es parte de aprender!',
        mood: 'happy'
      },
      {
        selector: '[data-tour="check"], [data-tour="actions"], #checkBtn',
        title: 'Comprueba o pide una pista',
        desc: 'Cuando estés listo, pulsa comprobar para ver qué pasa. Si te quedas atascado, Bit tiene pistas para ti.',
        mood: 'celebrate'
      }
    ];
  }

  LAB.onboarding = {
    openModePicker: openModePicker,
    startTour: startTour,
    buildDefaultHomeTour: buildDefaultHomeTour,
    buildDefaultLevelTour: buildDefaultLevelTour
  };
})(window);
