// Motor de voz 100% offline para el Mentor usando Web Speech API (window.speechSynthesis).
(() => {
  'use strict';

  const synth = typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null;
  let enabled = true;
  let rate = 1.04;
  let preferredVoiceName = '';
  let lastText = '';
  let speaking = false;
  let voices = [];
  const listeners = new Set();

  function emitState() {
    for (const cb of listeners) {
      try { cb(speaking); } catch {}
    }
  }

  function refreshVoices() {
    if (!synth) return [];
    try {
      voices = synth.getVoices() || [];
    } catch {
      voices = [];
    }
    return voices;
  }

  if (synth) {
    refreshVoices();
    if (typeof synth.addEventListener === 'function') {
      synth.addEventListener('voiceschanged', refreshVoices);
    } else {
      synth.onvoiceschanged = refreshVoices;
    }
  }

  function spanishVoices() {
    const all = refreshVoices();
    return all.filter(v => /^es([-_]|$)/i.test(v.lang || ''));
  }

  function pickVoice() {
    const all = refreshVoices();
    if (!all.length) return null;
    if (preferredVoiceName) {
      const exact = all.find(v => v.name === preferredVoiceName);
      if (exact) return exact;
    }
    const es = spanishVoices();
    const order = ['es-MX', 'es-419', 'es-US', 'es-CO', 'es-AR', 'es-ES'];
    for (const lang of order) {
      const match = es.find(v => (v.lang || '').toLowerCase().startsWith(lang.toLowerCase()));
      if (match) return match;
    }
    return es[0] || all[0];
  }

  // Convierte etiquetas HTML y simbolos de codigo a texto legible en voz alta
  function cleanText(raw) {
    if (!raw) return '';
    let t = String(raw);
    t = t
      .replace(/<br\s*\/?>/gi, '. ')
      .replace(/<\/?(b|strong|i|em|code|span|p|small)[^>]*>/gi, ' ')
      .replace(/<([a-z0-9-]+)([^>]*)>/gi, ' etiqueta $1 ')
      .replace(/<\/([a-z0-9-]+)>/gi, ' ')
      .replace(/&lt;/g, ' menor que ')
      .replace(/&gt;/g, ' mayor que ')
      .replace(/&amp;/g, ' y ')
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, ' ')
      .replace(/@keyframes/gi, 'arroba keyframes')
      .replace(/:hover/gi, ' dos puntos hover')
      .replace(/:active/gi, ' dos puntos active')
      .replace(/:focus-visible/gi, ' dos puntos focus visible')
      .replace(/::before/gi, ' doble dos puntos before')
      .replace(/::after/gi, ' doble dos puntos after')
      .replace(/\.([a-zA-Z_-][a-zA-Z0-9_-]*)/g, ' punto $1')
      .replace(/#([a-zA-Z_-][a-zA-Z0-9_-]*)/g, ' numeral $1')
      .replace(/--([a-zA-Z0-9_-]+)/g, ' variable $1')
      .replace(/=>/g, ' flecha ')
      .replace(/[{}()[\];`]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    return t;
  }

  function stop() {
    if (!synth) return;
    try { synth.cancel(); } catch {}
    if (speaking) {
      speaking = false;
      emitState();
    }
  }

  function speak(text, opts = {}) {
    const clean = cleanText(text);
    if (!clean) return;
    lastText = clean;
    if (!synth) return;
    if (!enabled && !opts.force) return;

    stop();
    try {
      const utter = new SpeechSynthesisUtterance(clean);
      const v = pickVoice();
      if (v) utter.voice = v;
      utter.lang = v?.lang || 'es-MX';
      utter.rate = Math.max(0.75, Math.min(1.4, Number(rate) || 1.04));
      utter.pitch = 1.02;
      utter.onstart = () => {
        speaking = true;
        emitState();
      };
      utter.onend = () => {
        speaking = false;
        emitState();
      };
      utter.onerror = () => {
        speaking = false;
        emitState();
      };
      synth.speak(utter);
    } catch {
      speaking = false;
      emitState();
    }
  }

  function repeat() {
    if (lastText) speak(lastText, { force: true });
  }

  window.LAB = window.LAB || {};
  window.LAB.voice = {
    init(opts = {}) {
      if (typeof opts.enabled === 'boolean') enabled = opts.enabled;
      if (typeof opts.rate === 'number') rate = opts.rate;
      if (typeof opts.voiceName === 'string') preferredVoiceName = opts.voiceName;
      refreshVoices();
    },
    speak,
    repeat,
    stop,
    cleanText,
    isSupported: () => Boolean(synth),
    isEnabled: () => enabled,
    isSpeaking: () => speaking,
    setEnabled(val) {
      enabled = Boolean(val);
      if (!enabled) stop();
    },
    setRate(val) {
      rate = Math.max(0.75, Math.min(1.4, Number(val) || 1.04));
    },
    setVoice(name) {
      preferredVoiceName = name || '';
    },
    listVoices() {
      const es = spanishVoices();
      return es.length ? es : refreshVoices();
    },
    onStateChange(cb) {
      if (typeof cb === 'function') listeners.add(cb);
      return () => listeners.delete(cb);
    },
  };
})();
