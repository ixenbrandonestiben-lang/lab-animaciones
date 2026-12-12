(function (global) {
  'use strict';

  var LAB = global.LAB = global.LAB || {};

  var VALID_MOODS = ['idle', 'happy', 'thinking', 'oops', 'celebrate', 'speaking', 'detective'];
  var gradSeq = 0;

  var state = {
    container: null,
    size: 48,
    withWaves: false,
    baseMood: 'idle',
    speaking: false,
    resetTimer: null
  };

  function normalizeMood(mood) {
    return VALID_MOODS.indexOf(mood) !== -1 ? mood : 'idle';
  }

  function normalizeSize(size) {
    var n = Number(size);
    return n > 0 && isFinite(n) ? Math.round(n) : 48;
  }

  function resolveContainer(containerEl) {
    if (!containerEl) return null;
    if (typeof containerEl === 'string' && global.document) {
      return global.document.querySelector(containerEl);
    }
    return containerEl;
  }

  function renderTopAccessory(mood) {
    if (mood === 'celebrate') {
      return [
        '<g class="bit-crown">',
        '<path d="M21 15 L23 6 L28 11 L32 4 L36 11 L41 6 L43 15 Z" fill="var(--warn, #fbbf24)" stroke="#fde68a" stroke-width="1" stroke-linejoin="round"/>',
        '<circle cx="32" cy="4" r="1.4" fill="var(--hot, #f472b6)"/>',
        '<circle cx="23" cy="6" r="1.2" fill="var(--accent, #38bdf8)"/>',
        '<circle cx="41" cy="6" r="1.2" fill="var(--ok, #4ade80)"/>',
        '</g>'
      ].join('');
    }

    var bulbColor = 'var(--accent2, #fbbf24)';
    if (mood === 'happy') bulbColor = 'var(--ok, #4ade80)';
    else if (mood === 'oops') bulbColor = 'var(--hot, #f472b6)';
    else if (mood === 'speaking') bulbColor = 'var(--accent, #38bdf8)';
    else if (mood === 'thinking') bulbColor = 'var(--warn, #fbbf24)';
    else if (mood === 'detective') bulbColor = '#34f5c5';

    return [
      '<g class="bit-antenna">',
      '<line x1="32" y1="16" x2="32" y2="9" stroke="var(--accent2, #fbbf24)" stroke-width="2.5" stroke-linecap="round"/>',
      '<circle cx="32" cy="7" r="5.5" fill="' + bulbColor + '" opacity="0.24">',
      mood === 'speaking' || mood === 'thinking'
        ? '<animate attributeName="r" values="4.5;6.5;4.5" dur="1.1s" repeatCount="indefinite"/>'
        : '',
      '</circle>',
      '<circle cx="32" cy="7" r="3" fill="' + bulbColor + '"/>',
      '</g>'
    ].join('');
  }

  function renderSparkles(mood) {
    if (mood === 'celebrate') {
      return [
        '<g class="bit-sparkles">',
        '<path d="M9 14 L10.5 11 L12 14 L15 15.5 L12 17 L10.5 20 L9 17 L6 15.5 Z" fill="var(--warn, #fbbf24)"/>',
        '<path d="M53 12 L54 9.5 L55 12 L57.5 13 L55 14 L54 16.5 L53 14 L50.5 13 Z" fill="var(--ok, #4ade80)"/>',
        '<circle cx="55" cy="48" r="2" fill="var(--hot, #f472b6)"/>',
        '<circle cx="9" cy="47" r="1.8" fill="var(--accent, #38bdf8)"/>',
        '</g>'
      ].join('');
    }

    if (mood === 'thinking') {
      return [
        '<g class="bit-thought-dots">',
        '<circle cx="50" cy="15" r="1.6" fill="var(--accent2, #fbbf24)" opacity="0.85"/>',
        '<circle cx="54.5" cy="11" r="2.1" fill="var(--accent2, #fbbf24)" opacity="0.9"/>',
        '<circle cx="59" cy="6.5" r="2.6" fill="var(--warn, #fbbf24)"/>',
        '</g>'
      ].join('');
    }

    if (mood === 'detective') {
      return [
        '<g class="bit-detective-lens">',
        '<line x1="52" y1="45" x2="60" y2="54" stroke="#fbbf24" stroke-width="3.6" stroke-linecap="round"/>',
        '<circle cx="48" cy="40" r="8.2" fill="rgba(52,245,197,0.22)" stroke="#38bdf8" stroke-width="2.4"/>',
        '<path d="M44.5 36.8 A4.5 4.5 0 0 1 50.8 36.2" fill="none" stroke="#e0f7ff" stroke-width="1.4" stroke-linecap="round"/>',
        '</g>'
      ].join('');
    }

    return '';
  }

  function renderEyes(mood) {
    if (mood === 'happy') {
      return [
        '<g class="bit-eyes">',
        '<path d="M19.5 32 Q24 26.5 28.5 32" fill="none" stroke="var(--ok, #4ade80)" stroke-width="3" stroke-linecap="round"/>',
        '<path d="M35.5 32 Q40 26.5 44.5 32" fill="none" stroke="var(--ok, #4ade80)" stroke-width="3" stroke-linecap="round"/>',
        '</g>'
      ].join('');
    }

    if (mood === 'celebrate') {
      return [
        '<g class="bit-eyes">',
        '<path d="M24 26 L25.4 29.6 L29 31 L25.4 32.4 L24 36 L22.6 32.4 L19 31 L22.6 29.6 Z" fill="var(--warn, #fbbf24)"/>',
        '<path d="M40 26 L41.4 29.6 L45 31 L41.4 32.4 L40 36 L38.6 32.4 L35 31 L38.6 29.6 Z" fill="var(--warn, #fbbf24)"/>',
        '</g>'
      ].join('');
    }

    if (mood === 'oops') {
      return [
        '<g class="bit-eyes">',
        '<circle cx="24" cy="31" r="4.4" fill="#f8fafc"/>',
        '<circle cx="24" cy="31" r="1.6" fill="#0f172a"/>',
        '<path d="M37 28 L43 34 M43 28 L37 34" fill="none" stroke="var(--hot, #f472b6)" stroke-width="2.8" stroke-linecap="round"/>',
        '</g>'
      ].join('');
    }

    if (mood === 'thinking') {
      return [
        '<g class="bit-eyes">',
        '<rect x="19.5" y="28.5" width="9" height="5" rx="2.5" fill="#f8fafc"/>',
        '<circle class="bit-pupil" cx="25.5" cy="30.2" r="1.8" fill="#0f172a"/>',
        '<circle cx="40" cy="30.5" r="4.4" fill="#f8fafc"/>',
        '<circle class="bit-pupil" cx="41.4" cy="28.8" r="2" fill="#0f172a"/>',
        '<circle cx="42.1" cy="28" r="0.7" fill="#ffffff"/>',
        '</g>'
      ].join('');
    }

    if (mood === 'speaking') {
      return [
        '<g class="bit-eyes">',
        '<circle cx="24" cy="30.5" r="4.3" fill="#f8fafc"/>',
        '<circle class="bit-pupil" cx="24.5" cy="30.5" r="2.1" fill="#0f172a">',
        '<animate attributeName="cx" values="24.5;23.5;25;24.5" dur="1.8s" repeatCount="indefinite"/>',
        '</circle>',
        '<circle cx="25.3" cy="29.3" r="0.8" fill="#ffffff"/>',
        '<circle cx="40" cy="30.5" r="4.3" fill="#f8fafc"/>',
        '<circle class="bit-pupil" cx="40.5" cy="30.5" r="2.1" fill="#0f172a">',
        '<animate attributeName="cx" values="40.5;39.5;41;40.5" dur="1.8s" repeatCount="indefinite"/>',
        '</circle>',
        '<circle cx="41.3" cy="29.3" r="0.8" fill="#ffffff"/>',
        '</g>'
      ].join('');
    }

    if (mood === 'detective') {
      return [
        '<g class="bit-eyes">',
        '<circle cx="24" cy="30.5" r="4.2" fill="#34f5c5"/>',
        '<circle cx="25.2" cy="30.5" r="1.9" fill="#06202b"/>',
        '<circle cx="25.8" cy="29.3" r="0.8" fill="#ffffff"/>',
        '<circle cx="40" cy="30.5" r="5" fill="#34f5c5" stroke="#ffffff" stroke-width="1.2"/>',
        '<circle cx="41.4" cy="30.5" r="2.2" fill="#06202b"/>',
        '<circle cx="42" cy="29.2" r="0.9" fill="#ffffff"/>',
        '</g>'
      ].join('');
    }

    // idle
    return [
      '<g class="bit-eyes">',
      '<circle cx="24" cy="31" r="4.2" fill="#f8fafc"/>',
      '<circle class="bit-pupil" cx="24.5" cy="31" r="2.1" fill="#0f172a">',
      '<animate attributeName="cx" values="24.5;25.3;24.5;23.7;24.5" dur="4.2s" repeatCount="indefinite"/>',
      '</circle>',
      '<circle cx="25.2" cy="29.7" r="0.8" fill="#ffffff"/>',
      '<circle cx="40" cy="31" r="4.2" fill="#f8fafc"/>',
      '<circle class="bit-pupil" cx="40.5" cy="31" r="2.1" fill="#0f172a">',
      '<animate attributeName="cx" values="40.5;41.3;40.5;39.7;40.5" dur="4.2s" repeatCount="indefinite"/>',
      '</circle>',
      '<circle cx="41.2" cy="29.7" r="0.8" fill="#ffffff"/>',
      '</g>'
    ].join('');
  }

  function renderMouth(mood) {
    if (mood === 'happy') {
      return '<path class="bit-mouth" d="M25 38.5 Q32 46.5 39 38.5 Z" fill="var(--ok, #4ade80)"/>';
    }

    if (mood === 'celebrate') {
      return '<path class="bit-mouth" d="M24 38 Q32 47 40 38 Z" fill="var(--warn, #fbbf24)"/>';
    }

    if (mood === 'oops') {
      return '<path class="bit-mouth" d="M25.5 41.5 Q28.8 38.5 32 41.5 Q35.2 44.5 38.5 41.5" fill="none" stroke="var(--hot, #f472b6)" stroke-width="2.5" stroke-linecap="round"/>';
    }

    if (mood === 'thinking') {
      return '<circle class="bit-mouth" cx="34" cy="41.2" r="2.2" fill="none" stroke="var(--accent2, #fbbf24)" stroke-width="2.2"/>';
    }

    if (mood === 'speaking') {
      return [
        '<ellipse class="bit-mouth" cx="32" cy="41" rx="4.6" ry="2.8" fill="var(--accent, #38bdf8)">',
        '<animate attributeName="ry" values="1.8;4;2.2;3.8;1.8" dur="0.52s" repeatCount="indefinite"/>',
        '</ellipse>'
      ].join('');
    }

    if (mood === 'detective') {
      return '<path class="bit-mouth" d="M27 40.5 Q32 43.2 37 39.5" fill="none" stroke="#34f5c5" stroke-width="2.5" stroke-linecap="round"/>';
    }

    // idle
    return '<path class="bit-mouth" d="M26.5 40 Q32 44 37.5 40" fill="none" stroke="#f8fafc" stroke-width="2.5" stroke-linecap="round"/>';
  }

  function renderCheeks(mood) {
    if (mood === 'oops' || mood === 'thinking') return '';
    var opacity = mood === 'happy' || mood === 'celebrate' ? '0.5' : '0.28';
    return [
      '<circle cx="19" cy="37.5" r="2.3" fill="var(--hot, #f472b6)" opacity="' + opacity + '"/>',
      '<circle cx="45" cy="37.5" r="2.3" fill="var(--hot, #f472b6)" opacity="' + opacity + '"/>'
    ].join('');
  }

  function renderSvg(mood, size) {
    var safeMood = normalizeMood(mood === undefined ? 'idle' : mood);
    var safeSize = normalizeSize(size === undefined ? 48 : size);
    var gid = 'bitg-' + (++gradSeq);
    var topStop = safeMood === 'celebrate' ? '#fde68a' : '#f1f8ff';
    var midStop = safeMood === 'celebrate' ? '#fbbf24' : '#bfdbfe';
    var botStop = safeMood === 'celebrate' ? '#d97706' : '#38bdf8';

    return [
      '<svg viewBox="0 0 64 64" width="' + safeSize + '" height="' + safeSize + '" class="bit-mascot mood-' + safeMood + '" aria-hidden="true">',
      '<defs>',
      '<linearGradient id="' + gid + '" x1="0" y1="0" x2="0" y2="1">',
      '<stop offset="0%" stop-color="' + topStop + '"/>',
      '<stop offset="68%" stop-color="' + midStop + '"/>',
      '<stop offset="100%" stop-color="' + botStop + '"/>',
      '</linearGradient>',
      '</defs>',
      renderTopAccessory(safeMood),
      // Orejas / sensores laterales geométricos
      '<rect x="6" y="29" width="5" height="12" rx="2.5" fill="var(--accent, #38bdf8)"/>',
      '<rect x="53" y="29" width="5" height="12" rx="2.5" fill="var(--accent, #38bdf8)"/>',
      // Cabeza / chasis exterior 3D
      '<rect x="11" y="16" width="42" height="38" rx="13" fill="url(#' + gid + ')" stroke="#e0f2fe" stroke-opacity="0.45" stroke-width="1"/>',
      // Brillo superior sutil del chasis
      '<rect x="16" y="17.5" width="32" height="3" rx="1.5" fill="#ffffff" opacity="0.5"/>',
      // Visor oscuro con brillo cian
      '<rect x="15" y="21" width="34" height="27" rx="8.5" fill="#0b1526" stroke="#38bdf8" stroke-opacity="0.55" stroke-width="1.3"/>',
      renderCheeks(safeMood),
      renderEyes(safeMood),
      renderMouth(safeMood),
      renderSparkles(safeMood),
      // Base chispa
      '<rect x="24" y="54.5" width="16" height="3.5" rx="1.75" fill="#38bdf8" opacity="0.9"/>',
      '</svg>'
    ].join('');
  }

  function syncContainerClasses(el, mood, speaking) {
    if (!el || !el.classList) return;
    for (var i = 0; i < VALID_MOODS.length; i++) {
      el.classList.remove('mood-' + VALID_MOODS[i]);
    }
    el.classList.add('mood-' + mood);
    if (speaking) {
      el.classList.add('speaking');
    } else {
      el.classList.remove('speaking');
    }
  }

  function applyVisualState(mood, speaking) {
    var container = state.container;
    if (!container) return;

    var safeMood = normalizeMood(mood);
    var markup = renderSvg(safeMood, state.size);

    var existingSvg = container.querySelector ? container.querySelector('svg.bit-mascot') : null;
    if (existingSvg && existingSvg.outerHTML !== undefined) {
      existingSvg.outerHTML = markup;
    } else {
      var wavesHtml = state.withWaves
        ? '<span class="voice-waves" aria-hidden="true"><span></span><span></span><span></span></span>'
        : '';
      container.innerHTML = markup + wavesHtml;
    }

    var newSvg = container.querySelector ? container.querySelector('svg.bit-mascot') : null;
    if (newSvg && newSvg.classList) {
      if (speaking) {
        newSvg.classList.add('speaking');
      } else {
        newSvg.classList.remove('speaking');
      }
    }

    syncContainerClasses(container, safeMood, speaking);
  }

  function clearResetTimer() {
    if (state.resetTimer) {
      global.clearTimeout(state.resetTimer);
      state.resetTimer = null;
    }
  }

  function mount(containerEl, opts) {
    var options = opts || {};
    var el = resolveContainer(containerEl);
    if (!el) return null;

    clearResetTimer();

    state.container = el;
    state.size = normalizeSize(options.size !== undefined ? options.size : 48);
    state.withWaves = Boolean(options.withWaves);
    state.baseMood = normalizeMood(options.mood || 'idle');
    state.speaking = Boolean(options.speaking);

    var effectiveMood = state.speaking ? 'speaking' : state.baseMood;
    var wavesHtml = state.withWaves
      ? '<span class="voice-waves" aria-hidden="true"><span></span><span></span><span></span></span>'
      : '';

    el.innerHTML = renderSvg(effectiveMood, state.size) + wavesHtml;
    applyVisualState(effectiveMood, state.speaking);

    return el;
  }

  function setMood(mood, autoResetMs) {
    var safeMood = normalizeMood(mood);
    var delay = Number(autoResetMs) || 0;

    clearResetTimer();
    state.baseMood = safeMood === 'speaking' && !state.speaking ? 'speaking' : safeMood;

    if (!state.container) return;

    if (!state.speaking) {
      applyVisualState(safeMood, false);
    }

    if (delay > 0) {
      state.resetTimer = global.setTimeout(function () {
        state.resetTimer = null;
        state.baseMood = 'idle';
        if (!state.speaking && state.container) {
          applyVisualState('idle', false);
        }
      }, delay);
    }
  }

  function setSpeaking(isSpeaking) {
    var nextSpeaking = Boolean(isSpeaking);
    state.speaking = nextSpeaking;

    if (!state.container) return;

    if (nextSpeaking) {
      applyVisualState('speaking', true);
    } else {
      var targetMood = state.baseMood === 'speaking' ? 'idle' : state.baseMood;
      applyVisualState(targetMood, false);
    }
  }

  LAB.mascot = {
    renderSvg: renderSvg,
    mount: mount,
    setMood: setMood,
    setSpeaking: setSpeaking
  };
})(window);
