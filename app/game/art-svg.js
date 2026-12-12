(function () {
  'use strict';

  var seq = 0;
  function nextUid() {
    seq += 1;
    return 'la' + seq;
  }

  function safeNum(val, fallback) {
    var n = Number(val);
    return Number.isFinite(n) && n > 0 ? n : fallback;
  }

  function clampWorld(worldId) {
    var w = parseInt(worldId, 10);
    if (!Number.isFinite(w) || w < 1) return 1;
    if (w > 5) return 5;
    return w;
  }

  function escHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // ---------------------------------------------------------------------------
  // 1. renderWorldIslandBadge(worldId, size = 64)
  // ---------------------------------------------------------------------------
  function renderWorldIslandBadge(worldId, size) {
    var w = clampWorld(worldId);
    var s = safeNum(size, 64);
    var u = nextUid();

    if (w === 1) {
      // Isla arena/turquesa del Capitan con plano azul/bandera y aro dorado de brujula
      return (
        '<svg class="world-island-svg world-island-1" width="' + s + '" height="' + s + '" viewBox="0 0 80 80" aria-hidden="true">' +
          '<defs>' +
            '<radialGradient id="' + u + '-bg" cx="50%" cy="45%" r="52%">' +
              '<stop offset="0%" stop-color="#38bdf8" stop-opacity="0.35"/>' +
              '<stop offset="100%" stop-color="#0f172a" stop-opacity="0"/>' +
            '</radialGradient>' +
            '<linearGradient id="' + u + '-ring" x1="0%" y1="0%" x2="100%" y2="100%">' +
              '<stop offset="0%" stop-color="#fef08a"/>' +
              '<stop offset="50%" stop-color="#f59e0b"/>' +
              '<stop offset="100%" stop-color="#b45309"/>' +
            '</linearGradient>' +
            '<linearGradient id="' + u + '-sand" x1="0%" y1="0%" x2="0%" y2="100%">' +
              '<stop offset="0%" stop-color="#fde68a"/>' +
              '<stop offset="65%" stop-color="#f59e0b"/>' +
              '<stop offset="100%" stop-color="#b45309"/>' +
            '</linearGradient>' +
            '<linearGradient id="' + u + '-rock" x1="0%" y1="0%" x2="0%" y2="100%">' +
              '<stop offset="0%" stop-color="#92400e"/>' +
              '<stop offset="100%" stop-color="#451a03"/>' +
            '</linearGradient>' +
            '<linearGradient id="' + u + '-sea" x1="0%" y1="0%" x2="100%" y2="0%">' +
              '<stop offset="0%" stop-color="#06b6d4"/>' +
              '<stop offset="50%" stop-color="#22d3ee"/>' +
              '<stop offset="100%" stop-color="#0891b2"/>' +
            '</linearGradient>' +
            '<linearGradient id="' + u + '-bp" x1="0%" y1="0%" x2="100%" y2="100%">' +
              '<stop offset="0%" stop-color="#38bdf8"/>' +
              '<stop offset="100%" stop-color="#1d4ed8"/>' +
            '</linearGradient>' +
            '<linearGradient id="' + u + '-flag" x1="0%" y1="0%" x2="100%" y2="100%">' +
              '<stop offset="0%" stop-color="#fb7185"/>' +
              '<stop offset="100%" stop-color="#e11d48"/>' +
            '</linearGradient>' +
          '</defs>' +
          '<circle cx="40" cy="40" r="36" fill="url(#' + u + '-bg)"/>' +
          '<circle cx="40" cy="40" r="33" fill="none" stroke="url(#' + u + '-ring)" stroke-width="2.4" stroke-dasharray="6 3"/>' +
          '<polygon points="40,3 42.5,9 37.5,9" fill="#fde047"/>' +
          '<polygon points="40,77 42.5,71 37.5,71" fill="#f59e0b"/>' +
          '<polygon points="3,40 9,37.5 9,42.5" fill="#f59e0b"/>' +
          '<polygon points="77,40 71,37.5 71,42.5" fill="#f59e0b"/>' +
          '<ellipse cx="40" cy="54" rx="26" ry="7.5" fill="url(#' + u + '-sea)" opacity="0.88"/>' +
          '<ellipse cx="40" cy="54" rx="22" ry="4.8" fill="#67e8f9" opacity="0.35"/>' +
          '<path d="M18 49 L25 65 L38 69 L53 64 L62 49 Z" fill="url(#' + u + '-rock)"/>' +
          '<path d="M25 65 L38 69 L41 53 L29 53 Z" fill="#78350f" opacity="0.7"/>' +
          '<path d="M15 49 Q24 38 40 39 Q56 38 65 49 Q54 55 40 55 Q26 55 15 49 Z" fill="url(#' + u + '-sand)"/>' +
          '<path d="M20 47 Q30 41 44 42 Q53 42 59 46" fill="none" stroke="#fef9c3" stroke-width="1.4" opacity="0.75"/>' +
          '<g transform="translate(20,30) rotate(-8)">' +
            '<rect x="0" y="4" width="18" height="13" rx="2" fill="url(#' + u + '-bp)" stroke="#bae6fd" stroke-width="1.1"/>' +
            '<path d="M3 8 H15 M3 11 H11 M6 6 V15 M12 6 V15" stroke="#e0f2fe" stroke-width="0.7" opacity="0.75"/>' +
          '</g>' +
          '<rect x="43" y="16" width="2.4" height="27" rx="1.2" fill="#fef08a"/>' +
          '<circle cx="44.2" cy="15.5" r="2.2" fill="#fde047"/>' +
          '<path d="M45.4 17.5 Q54 15 62 20 Q55 24 45.4 26 Z" fill="url(#' + u + '-flag)"/>' +
          '<path d="M48 21.2 L52.5 20.5 L51 23" fill="none" stroke="#fef08a" stroke-width="1.1" stroke-linecap="round"/>' +
          '<circle cx="54" cy="45" r="2.2" fill="#34d399"/>' +
          '<circle cx="57" cy="46.5" r="1.6" fill="#10b981"/>' +
        '</svg>'
      );
    }

    if (w === 2) {
      // Isla paleta de artista con pincel brillante, rocas y salpicaduras magenta/cian/oro
      return (
        '<svg class="world-island-svg world-island-2" width="' + s + '" height="' + s + '" viewBox="0 0 80 80" aria-hidden="true">' +
          '<defs>' +
            '<radialGradient id="' + u + '-glow" cx="50%" cy="45%" r="50%">' +
              '<stop offset="0%" stop-color="#ec4899" stop-opacity="0.38"/>' +
              '<stop offset="100%" stop-color="#0f172a" stop-opacity="0"/>' +
            '</radialGradient>' +
            '<linearGradient id="' + u + '-pal" x1="0%" y1="0%" x2="100%" y2="100%">' +
              '<stop offset="0%" stop-color="#f5d0fe"/>' +
              '<stop offset="45%" stop-color="#c084fc"/>' +
              '<stop offset="100%" stop-color="#6d28d9"/>' +
            '</linearGradient>' +
            '<linearGradient id="' + u + '-base" x1="0%" y1="0%" x2="0%" y2="100%">' +
              '<stop offset="0%" stop-color="#4c1d95"/>' +
              '<stop offset="100%" stop-color="#1e1b4b"/>' +
            '</linearGradient>' +
            '<linearGradient id="' + u + '-brush" x1="0%" y1="0%" x2="100%" y2="100%">' +
              '<stop offset="0%" stop-color="#fde047"/>' +
              '<stop offset="50%" stop-color="#f59e0b"/>' +
              '<stop offset="100%" stop-color="#b45309"/>' +
            '</linearGradient>' +
            '<linearGradient id="' + u + '-tip" x1="0%" y1="0%" x2="100%" y2="100%">' +
              '<stop offset="0%" stop-color="#22d3ee"/>' +
              '<stop offset="100%" stop-color="#ec4899"/>' +
            '</linearGradient>' +
          '</defs>' +
          '<circle cx="40" cy="40" r="35" fill="url(#' + u + '-glow)"/>' +
          '<path d="M19 48 L27 66 L41 70 L55 64 L62 48 Z" fill="url(#' + u + '-base)"/>' +
          '<path d="M27 66 L41 70 L43 53 L31 53 Z" fill="#312e81" opacity="0.75"/>' +
          '<path d="M14 46 C14 35 28 31 44 33 C59 35 67 42 64 50 C61 56 50 56 44 52 C40 49 35 55 26 55 C18 55 14 51 14 46 Z" fill="url(#' + u + '-pal)" stroke="#fdf4ff" stroke-width="1.2"/>' +
          '<ellipse cx="52" cy="48" rx="4.2" ry="2.6" fill="#1e1b4b"/>' +
          '<circle cx="24" cy="44" r="3.6" fill="#ec4899"/>' +
          '<circle cx="33" cy="39" r="3.4" fill="#22d3ee"/>' +
          '<circle cx="44" cy="39" r="3.4" fill="#facc15"/>' +
          '<circle cx="29" cy="49" r="2.6" fill="#34d399"/>' +
          '<circle cx="17" cy="27" r="3.2" fill="#ec4899" opacity="0.9"/>' +
          '<circle cx="23" cy="21" r="1.8" fill="#22d3ee"/>' +
          '<circle cx="62" cy="27" r="2.6" fill="#facc15"/>' +
          '<circle cx="66" cy="33" r="1.6" fill="#ec4899"/>' +
          '<g transform="translate(36,12) rotate(32)">' +
            '<rect x="6" y="10" width="4.4" height="24" rx="2.2" fill="url(#' + u + '-brush)"/>' +
            '<rect x="5.5" y="7" width="5.4" height="4" rx="1" fill="#e2e8f0"/>' +
            '<path d="M5.5 7 Q8.2 -2 11 7 Z" fill="url(#' + u + '-tip)"/>' +
            '<circle cx="8.2" cy="1.5" r="2" fill="#ffffff" opacity="0.8"/>' +
          '</g>' +
          '<polygon points="15,60 18,57 21,60 18,63" fill="#22d3ee" opacity="0.8"/>' +
          '<polygon points="62,58 65,55 68,58 65,61" fill="#facc15" opacity="0.85"/>' +
        '</svg>'
      );
    }

    if (w === 3) {
      // Estacion cinetica con roca flotante y anillos orbitales en cian e indigo
      return (
        '<svg class="world-island-svg world-island-3" width="' + s + '" height="' + s + '" viewBox="0 0 80 80" aria-hidden="true">' +
          '<defs>' +
            '<radialGradient id="' + u + '-aura" cx="50%" cy="48%" r="50%">' +
              '<stop offset="0%" stop-color="#38bdf8" stop-opacity="0.38"/>' +
              '<stop offset="100%" stop-color="#0f172a" stop-opacity="0"/>' +
            '</radialGradient>' +
            '<linearGradient id="' + u + '-rock" x1="0%" y1="0%" x2="0%" y2="100%">' +
              '<stop offset="0%" stop-color="#475569"/>' +
              '<stop offset="55%" stop-color="#1e293b"/>' +
              '<stop offset="100%" stop-color="#0f172a"/>' +
            '</linearGradient>' +
            '<linearGradient id="' + u + '-deck" x1="0%" y1="0%" x2="100%" y2="0%">' +
              '<stop offset="0%" stop-color="#6366f1"/>' +
              '<stop offset="50%" stop-color="#38bdf8"/>' +
              '<stop offset="100%" stop-color="#818cf8"/>' +
            '</linearGradient>' +
            '<linearGradient id="' + u + '-orb1" x1="0%" y1="0%" x2="100%" y2="0%">' +
              '<stop offset="0%" stop-color="#22d3ee"/>' +
              '<stop offset="100%" stop-color="#6366f1"/>' +
            '</linearGradient>' +
            '<radialGradient id="' + u + '-core" cx="40%" cy="35%" r="60%">' +
              '<stop offset="0%" stop-color="#e0f2fe"/>' +
              '<stop offset="55%" stop-color="#38bdf8"/>' +
              '<stop offset="100%" stop-color="#4338ca"/>' +
            '</radialGradient>' +
          '</defs>' +
          '<circle cx="40" cy="40" r="35" fill="url(#' + u + '-aura)"/>' +
          '<ellipse cx="40" cy="36" rx="31" ry="11" fill="none" stroke="url(#' + u + '-orb1)" stroke-width="2.2" transform="rotate(-18 40 36)"/>' +
          '<ellipse cx="40" cy="36" rx="28" ry="10" fill="none" stroke="#818cf8" stroke-width="1.6" stroke-dasharray="5 3" transform="rotate(20 40 36)"/>' +
          '<path d="M21 47 L28 66 L40 71 L52 65 L59 47 Z" fill="url(#' + u + '-rock)"/>' +
          '<path d="M28 66 L40 71 L41 51 L29 51 Z" fill="#334155" opacity="0.6"/>' +
          '<ellipse cx="40" cy="47" rx="21" ry="7.5" fill="url(#' + u + '-deck)"/>' +
          '<ellipse cx="40" cy="46" rx="15" ry="4.5" fill="#0f172a" opacity="0.65"/>' +
          '<circle cx="40" cy="32" r="9.5" fill="url(#' + u + '-core)" stroke="#bae6fd" stroke-width="1.3"/>' +
          '<circle cx="37" cy="29" r="2.6" fill="#ffffff" opacity="0.75"/>' +
          '<circle cx="14" cy="45" r="3" fill="#22d3ee"/>' +
          '<circle cx="66" cy="27" r="2.8" fill="#818cf8"/>' +
          '<circle cx="62" cy="46" r="2.2" fill="#38bdf8"/>' +
        '</svg>'
      );
    }

    if (w === 4) {
      // Reactor JavaScript con roca basaltica agrietada en ambar/magma y rayo electrico cian
      return (
        '<svg class="world-island-svg world-island-4" width="' + s + '" height="' + s + '" viewBox="0 0 80 80" aria-hidden="true">' +
          '<defs>' +
            '<radialGradient id="' + u + '-mag" cx="50%" cy="50%" r="50%">' +
              '<stop offset="0%" stop-color="#f59e0b" stop-opacity="0.4"/>' +
              '<stop offset="100%" stop-color="#0f172a" stop-opacity="0"/>' +
            '</radialGradient>' +
            '<linearGradient id="' + u + '-basalt" x1="0%" y1="0%" x2="0%" y2="100%">' +
              '<stop offset="0%" stop-color="#334155"/>' +
              '<stop offset="50%" stop-color="#1e293b"/>' +
              '<stop offset="100%" stop-color="#090d16"/>' +
            '</linearGradient>' +
            '<linearGradient id="' + u + '-lava" x1="0%" y1="0%" x2="100%" y2="100%">' +
              '<stop offset="0%" stop-color="#fef08a"/>' +
              '<stop offset="50%" stop-color="#f59e0b"/>' +
              '<stop offset="100%" stop-color="#ea580c"/>' +
            '</linearGradient>' +
            '<linearGradient id="' + u + '-bolt" x1="0%" y1="0%" x2="0%" y2="100%">' +
              '<stop offset="0%" stop-color="#e0f2fe"/>' +
              '<stop offset="50%" stop-color="#22d3ee"/>' +
              '<stop offset="100%" stop-color="#0284c7"/>' +
            '</linearGradient>' +
          '</defs>' +
          '<circle cx="40" cy="42" r="35" fill="url(#' + u + '-mag)"/>' +
          '<path d="M16 46 L24 65 L39 72 L56 64 L64 46 L54 38 L26 38 Z" fill="url(#' + u + '-basalt)" stroke="#475569" stroke-width="1"/>' +
          '<path d="M26 42 L33 52 L29 61 M53 43 L46 53 L51 62 M39 46 L39 67" fill="none" stroke="url(#' + u + '-lava)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<ellipse cx="40" cy="43" rx="14" ry="5" fill="#0f172a" stroke="#f59e0b" stroke-width="1.6"/>' +
          '<ellipse cx="40" cy="43" rx="8" ry="2.8" fill="url(#' + u + '-lava)"/>' +
          '<polygon points="43,10 31,30 39,30 34,45 50,24 41.5,24" fill="url(#' + u + '-bolt)" stroke="#e0f2fe" stroke-width="1.1" stroke-linejoin="round"/>' +
          '<path d="M18 32 L24 35 M62 31 L56 35 M20 22 L25 25" stroke="#22d3ee" stroke-width="1.6" stroke-linecap="round"/>' +
          '<circle cx="60" cy="21" r="2.2" fill="#fde047"/>' +
          '<circle cx="21" cy="56" r="1.8" fill="#f97316"/>' +
        '</svg>'
      );
    }

    // World 5: Portal legendario con arco dorado, corona real arriba y estrellas doradas flotantes
    return (
      '<svg class="world-island-svg world-island-5" width="' + s + '" height="' + s + '" viewBox="0 0 80 80" aria-hidden="true">' +
        '<defs>' +
          '<radialGradient id="' + u + '-aura" cx="50%" cy="45%" r="52%">' +
            '<stop offset="0%" stop-color="#facc15" stop-opacity="0.42"/>' +
            '<stop offset="100%" stop-color="#0f172a" stop-opacity="0"/>' +
          '</radialGradient>' +
          '<linearGradient id="' + u + '-gold" x1="0%" y1="0%" x2="100%" y2="100%">' +
            '<stop offset="0%" stop-color="#fef9c3"/>' +
            '<stop offset="45%" stop-color="#facc15"/>' +
            '<stop offset="100%" stop-color="#b45309"/>' +
          '</linearGradient>' +
          '<radialGradient id="' + u + '-vortex" cx="50%" cy="50%" r="55%">' +
            '<stop offset="0%" stop-color="#e0f2fe"/>' +
            '<stop offset="45%" stop-color="#8b5cf6"/>' +
            '<stop offset="100%" stop-color="#1e1b4b"/>' +
          '</radialGradient>' +
          '<linearGradient id="' + u + '-stone" x1="0%" y1="0%" x2="0%" y2="100%">' +
            '<stop offset="0%" stop-color="#312e81"/>' +
            '<stop offset="100%" stop-color="#0f172a"/>' +
          '</linearGradient>' +
        '</defs>' +
        '<circle cx="40" cy="40" r="36" fill="url(#' + u + '-aura)"/>' +
        '<path d="M18 52 L28 68 L40 73 L52 68 L62 52 Z" fill="url(#' + u + '-stone)"/>' +
        '<ellipse cx="40" cy="52" rx="23" ry="6.5" fill="url(#' + u + '-gold)"/>' +
        '<ellipse cx="40" cy="51.5" rx="18" ry="4.2" fill="#1e1b4b"/>' +
        '<path d="M24 51 V35 A16 16 0 0 1 56 35 V51 Z" fill="url(#' + u + '-vortex)"/>' +
        '<path d="M24 51 V35 A16 16 0 0 1 56 35 V51" fill="none" stroke="url(#' + u + '-gold)" stroke-width="4.2" stroke-linecap="round"/>' +
        '<circle cx="40" cy="36" r="6" fill="#ffffff" opacity="0.35"/>' +
        '<path d="M30 17 L33 9 L40 14 L47 9 L50 17 Z" fill="url(#' + u + '-gold)" stroke="#fef9c3" stroke-width="0.9" stroke-linejoin="round"/>' +
        '<circle cx="33" cy="8.5" r="1.6" fill="#fef08a"/>' +
        '<circle cx="40" cy="11.5" r="1.6" fill="#22d3ee"/>' +
        '<circle cx="47" cy="8.5" r="1.6" fill="#fef08a"/>' +
        '<polygon points="15,24 16.5,27.5 20,29 16.5,30.5 15,34 13.5,30.5 10,29 13.5,27.5" fill="#fde047"/>' +
        '<polygon points="65,22 66.4,25 69.5,26.4 66.4,27.8 65,31 63.6,27.8 60.5,26.4 63.6,25" fill="#fef08a"/>' +
        '<circle cx="64" cy="42" r="2" fill="#fde047"/>' +
        '<circle cx="16" cy="43" r="1.8" fill="#38bdf8"/>' +
      '</svg>'
    );
  }

  // ---------------------------------------------------------------------------
  // 2. renderStageIslandMap(stage, stageLevels, opts = {})
  // ---------------------------------------------------------------------------
  var BIOMES = {
    1: {
      seaTop: '#0c4a6e',
      seaBot: '#082f49',
      foam: '#67e8f9',
      landTop: '#fde68a',
      landMid: '#22c55e',
      landEdge: '#0f766e',
      cliff: '#78350f',
      pathGlow: '#38bdf8',
      accent: '#f59e0b'
    },
    2: {
      seaTop: '#3b0764',
      seaBot: '#1e1b4b',
      foam: '#f0abfc',
      landTop: '#e879f9',
      landMid: '#7c3aed',
      landEdge: '#4c1d95',
      cliff: '#2e1065',
      pathGlow: '#ec4899',
      accent: '#22d3ee'
    },
    3: {
      seaTop: '#0f172a',
      seaBot: '#020617',
      foam: '#38bdf8',
      landTop: '#334155',
      landMid: '#1e293b',
      landEdge: '#0f172a',
      cliff: '#1e1b4b',
      pathGlow: '#22d3ee',
      accent: '#818cf8'
    },
    4: {
      seaTop: '#1c1917',
      seaBot: '#09090b',
      foam: '#fb923c',
      landTop: '#44403c',
      landMid: '#292524',
      landEdge: '#1c1917',
      cliff: '#0c0a09',
      pathGlow: '#f59e0b',
      accent: '#22d3ee'
    },
    5: {
      seaTop: '#1e1b4b',
      seaBot: '#090d16',
      foam: '#fde047',
      landTop: '#4338ca',
      landMid: '#312e81',
      landEdge: '#1e1b4b',
      cliff: '#0f172a',
      pathGlow: '#facc15',
      accent: '#fde047'
    }
  };

  var NODE_COORDS = [
    { x: 132, y: 92 },
    { x: 252, y: 80 },
    { x: 374, y: 96 },
    { x: 472, y: 146 },
    { x: 416, y: 214 },
    { x: 298, y: 230 },
    { x: 174, y: 246 },
    { x: 138, y: 318 },
    { x: 258, y: 364 },
    { x: 396, y: 382 }
  ];

  function buildSmoothPath(points) {
    if (!points || points.length === 0) return '';
    if (points.length === 1) return 'M ' + points[0].x + ' ' + points[0].y;
    var d = 'M ' + points[0].x + ' ' + points[0].y;
    for (var i = 1; i < points.length; i++) {
      var prev = points[i - 1];
      var curr = points[i];
      var midX = Math.round((prev.x + curr.x) / 2);
      var midY = Math.round((prev.y + curr.y) / 2);
      d += ' Q ' + prev.x + ' ' + prev.y + ' ' + midX + ' ' + midY;
    }
    var last = points[points.length - 1];
    d += ' L ' + last.x + ' ' + last.y;
    return d;
  }

  function renderMiniFlagSvg(u) {
    return (
      '<svg class="island-node-flag" width="22" height="24" viewBox="0 0 22 24" aria-hidden="true">' +
        '<defs>' +
          '<linearGradient id="' + u + '-fl" x1="0%" y1="0%" x2="100%" y2="100%">' +
            '<stop offset="0%" stop-color="#fb7185"/>' +
            '<stop offset="100%" stop-color="#e11d48"/>' +
          '</linearGradient>' +
        '</defs>' +
        '<rect x="4" y="3" width="2.2" height="19" rx="1.1" fill="#fde047"/>' +
        '<circle cx="5.1" cy="2.8" r="2" fill="#fef08a"/>' +
        '<path d="M6.2 4.2 Q13 2.5 19 6.5 Q13.5 10.5 6.2 12 Z" fill="url(#' + u + '-fl)"/>' +
        '<circle cx="11.5" cy="7.5" r="1.4" fill="#fde047"/>' +
      '</svg>'
    );
  }

  function renderMiniLockSvg() {
    return (
      '<svg class="island-node-lock" width="16" height="16" viewBox="0 0 18 18" aria-hidden="true">' +
        '<path d="M5.5 8 V5.5 A3.5 3.5 0 0 1 12.5 5.5 V8" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>' +
        '<rect x="3.5" y="8" width="11" height="8" rx="2" fill="#475569" stroke="#94a3b8" stroke-width="1.2"/>' +
        '<circle cx="9" cy="12" r="1.3" fill="#cbd5e1"/>' +
      '</svg>'
    );
  }

  function renderStageIslandMap(stage, stageLevels, opts) {
    var options = opts && typeof opts === 'object' ? opts : {};
    var levels = Array.isArray(stageLevels) ? stageLevels.slice(0, 10) : [];
    var doneIds = Array.isArray(options.doneIds) ? options.doneIds : [];
    var starsMap = options.starsMap && typeof options.starsMap === 'object' ? options.starsMap : {};
    var currentLevelId = options.currentLevelId != null ? options.currentLevelId : 1;
    var isUnlockedFn = typeof options.isUnlockedFn === 'function' ? options.isUnlockedFn : null;
    var chestsOpened = Array.isArray(options.chestsOpened) ? options.chestsOpened : [];
    var worldId = clampWorld(options.worldId != null ? options.worldId : (stage && stage.worldId != null ? stage.worldId : 1));
    var stageId = stage && stage.id != null ? String(stage.id) : 'w' + worldId;

    var biome = BIOMES[worldId] || BIOMES[1];
    var u = nextUid();

    var doneSet = {};
    for (var dIdx = 0; dIdx < doneIds.length; dIdx++) {
      doneSet[String(doneIds[dIdx])] = true;
    }

    var openedSet = {};
    for (var cIdx = 0; cIdx < chestsOpened.length; cIdx++) {
      openedSet[String(chestsOpened[cIdx])] = true;
    }

    var activePoints = NODE_COORDS.slice(0, Math.max(levels.length, 1));
    var fullPathD = buildSmoothPath(activePoints);

    // Find progress index for illuminated path
    var litEndIndex = 0;
    for (var i = 0; i < levels.length; i++) {
      var lvCheck = levels[i] || {};
      var idCheck = lvCheck.id != null ? lvCheck.id : (i + 1);
      if (doneSet[String(idCheck)] || String(idCheck) === String(currentLevelId)) {
        litEndIndex = i;
      }
    }
    var litPathD = litEndIndex > 0 ? buildSmoothPath(activePoints.slice(0, litEndIndex + 1)) : '';

    // Biome decorative elements inside the SVG
    var biomeDecor = '';
    if (worldId === 1) {
      biomeDecor =
        '<g opacity="0.9">' +
          '<circle cx="96" cy="176" r="14" fill="#15803d"/>' +
          '<circle cx="108" cy="168" r="10" fill="#22c55e"/>' +
          '<circle cx="496" cy="274" r="13" fill="#15803d"/>' +
          '<circle cx="508" cy="266" r="9" fill="#22c55e"/>' +
          '<circle cx="164" cy="390" r="11" fill="#16a34a"/>' +
        '</g>';
    } else if (worldId === 2) {
      biomeDecor =
        '<g opacity="0.85">' +
          '<circle cx="102" cy="172" r="11" fill="#ec4899"/>' +
          '<circle cx="118" cy="184" r="6" fill="#22d3ee"/>' +
          '<circle cx="492" cy="282" r="12" fill="#facc15"/>' +
          '<circle cx="478" cy="296" r="6" fill="#ec4899"/>' +
          '<polygon points="154,392 162,376 170,392" fill="#22d3ee"/>' +
        '</g>';
    } else if (worldId === 3) {
      biomeDecor =
        '<g opacity="0.7">' +
          '<ellipse cx="300" cy="235" rx="228" ry="140" fill="none" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="8 8"/>' +
          '<circle cx="104" cy="182" r="8" fill="#6366f1"/>' +
          '<circle cx="498" cy="276" r="8" fill="#22d3ee"/>' +
        '</g>';
    } else if (worldId === 4) {
      biomeDecor =
        '<g>' +
          '<path d="M98 188 L128 206 L116 226 M484 260 L458 286 L474 308 M210 144 L232 162" fill="none" stroke="#f59e0b" stroke-width="2.5" stroke-linecap="round"/>' +
          '<path d="M98 188 L128 206 L116 226 M484 260 L458 286 L474 308" fill="none" stroke="#fef08a" stroke-width="0.9" stroke-linecap="round"/>' +
        '</g>';
    } else {
      biomeDecor =
        '<g>' +
          '<polygon points="104,164 107,172 115,175 107,178 104,186 101,178 93,175 101,172" fill="#fde047"/>' +
          '<polygon points="496,268 499,276 507,279 499,282 496,290 493,282 485,279 493,276" fill="#fef08a"/>' +
          '<circle cx="152" cy="396" r="4" fill="#38bdf8" opacity="0.8"/>' +
          '<circle cx="468" cy="96" r="3.5" fill="#fde047" opacity="0.85"/>' +
        '</g>';
    }

    // Build interactive HTML nodes
    var nodesHtml = '';
    for (var idx = 0; idx < levels.length; idx++) {
      var lv = levels[idx] || {};
      var lvId = lv.id != null ? lv.id : (idx + 1);
      var lvKey = String(lvId);
      var lvNum = lv.num != null ? lv.num : lvId;
      var lvTitle = lv.title != null ? String(lv.title) : ('Nivel ' + lvNum);
      var isDone = Boolean(doneSet[lvKey]);
      var isCurrent = String(currentLevelId) === lvKey;
      var isUnlocked = isUnlockedFn ? Boolean(isUnlockedFn(lvId, lv, idx)) : (isDone || isCurrent || idx === 0);
      var isLocked = !isUnlocked && !isDone && !isCurrent;
      var stars = Math.max(0, Math.min(3, parseInt(starsMap[lvKey] != null ? starsMap[lvKey] : starsMap[lvId], 10) || 0));

      var coord = NODE_COORDS[idx] || { x: 300, y: 240 };
      var leftPct = ((coord.x / 600) * 100).toFixed(2);
      var topPct = ((coord.y / 520) * 100).toFixed(2);

      var cls = 'island-node';
      if (isDone) cls += ' done';
      if (isCurrent) cls += ' current';
      if (isLocked) cls += ' locked';

      var mascotHtml = '';
      if (isCurrent && typeof window !== 'undefined' && window.LAB && window.LAB.mascot && typeof window.LAB.mascot.renderSvg === 'function') {
        mascotHtml = '<span class="island-node-mascot">' + window.LAB.mascot.renderSvg('happy', 40) + '</span>';
      }

      var flagHtml = isDone ? renderMiniFlagSvg(nextUid()) : '';
      var lockHtml = isLocked ? renderMiniLockSvg() : '';

      var starsHtml = '';
      if (isDone) {
        starsHtml = '<span class="island-node-stars" aria-hidden="true">';
        for (var st = 1; st <= 3; st++) {
          starsHtml += '<span class="island-mini-star' + (st <= stars ? ' on' : '') + '">&#9733;</span>';
        }
        starsHtml += '</span>';
      }

      nodesHtml +=
        '<button type="button" class="' + cls + '" data-level-id="' + escHtml(lvId) + '" ' +
          'style="left:' + leftPct + '%;top:' + topPct + '%;" ' +
          'aria-label="' + escHtml(lvTitle) + '">' +
          mascotHtml +
          flagHtml +
          '<span class="island-node-num">' + (isLocked ? lockHtml : escHtml(lvNum)) + '</span>' +
          starsHtml +
        '</button>';
    }

    // Build interactive chests at 5th and 10th positions
    var chestsHtml = '';
    var milestones = [
      { milestone: 5, index: 4, x: 492, y: 214 },
      { milestone: 10, index: 9, x: 472, y: 382 }
    ];
    for (var mIdx = 0; mIdx < milestones.length; mIdx++) {
      var m = milestones[mIdx];
      if (levels.length >= m.milestone) {
        var mLv = levels[m.index] || {};
        var mLvId = mLv.id != null ? mLv.id : m.milestone;
        var chestId = stageId + '-m' + m.milestone;
        var isOpened = Boolean(openedSet[chestId] || openedSet[String(m.milestone)]);
        var isReady = !isOpened && Boolean(doneSet[String(mLvId)]);
        var cCls = 'island-chest ' + (isOpened ? 'opened' : (isReady ? 'ready' : 'locked'));
        var cLeft = ((m.x / 600) * 100).toFixed(2);
        var cTop = ((m.y / 520) * 100).toFixed(2);

        chestsHtml +=
          '<button type="button" class="' + cCls + '" ' +
            'data-chest-id="' + escHtml(chestId) + '" ' +
            'data-milestone="' + m.milestone + '" ' +
            'style="left:' + cLeft + '%;top:' + cTop + '%;" ' +
            'aria-label="Cofre hito ' + m.milestone + '">' +
            renderTreasureChest(isOpened ? 'open' : 'closed', 44) +
          '</button>';
      }
    }

    var svgBg =
      '<svg class="stage-island-svg" viewBox="0 0 600 520" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' +
        '<defs>' +
          '<linearGradient id="' + u + '-sea" x1="0%" y1="0%" x2="0%" y2="100%">' +
            '<stop offset="0%" stop-color="' + biome.seaTop + '"/>' +
            '<stop offset="100%" stop-color="' + biome.seaBot + '"/>' +
          '</linearGradient>' +
          '<linearGradient id="' + u + '-land" x1="0%" y1="0%" x2="0%" y2="100%">' +
            '<stop offset="0%" stop-color="' + biome.landTop + '"/>' +
            '<stop offset="55%" stop-color="' + biome.landMid + '"/>' +
            '<stop offset="100%" stop-color="' + biome.landEdge + '"/>' +
          '</linearGradient>' +
          '<linearGradient id="' + u + '-bridge" x1="0%" y1="0%" x2="0%" y2="100%">' +
            '<stop offset="0%" stop-color="#b45309"/>' +
            '<stop offset="100%" stop-color="#78350f"/>' +
          '</linearGradient>' +
          '<linearGradient id="' + u + '-gold" x1="0%" y1="0%" x2="100%" y2="100%">' +
            '<stop offset="0%" stop-color="#fef08a"/>' +
            '<stop offset="100%" stop-color="#d97706"/>' +
          '</linearGradient>' +
        '</defs>' +
        '<rect x="0" y="0" width="600" height="520" rx="22" fill="url(#' + u + '-sea)"/>' +
        '<path d="M36 74 Q74 64 112 74 M470 64 Q514 54 556 64 M42 444 Q90 434 138 444 M468 456 Q516 446 562 456" fill="none" stroke="' + biome.foam + '" stroke-width="2" stroke-linecap="round" opacity="0.28"/>' +
        '<path d="M72 110 C110 42 260 32 394 46 C512 58 558 134 548 232 C540 326 514 416 410 438 C294 462 126 448 82 362 C44 288 42 162 72 110 Z" fill="' + biome.foam + '" opacity="0.22"/>' +
        '<path d="M84 128 C120 64 260 52 390 64 C500 76 540 146 530 238 C522 326 496 408 398 428 C288 450 136 436 94 356 C58 286 58 176 84 128 Z" fill="' + biome.cliff + '"/>' +
        '<path d="M84 114 C120 52 260 40 390 52 C500 64 540 134 530 226 C522 312 496 392 398 412 C288 434 136 420 94 342 C58 274 58 164 84 114 Z" fill="url(#' + u + '-land)" stroke="' + biome.foam + '" stroke-width="2.2" stroke-opacity="0.45"/>' +
        biomeDecor +
        (fullPathD ? '<path d="' + fullPathD + '" fill="none" stroke="#0f172a" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" opacity="0.35"/>' : '') +
        (fullPathD ? '<path d="' + fullPathD + '" fill="none" stroke="#e2e8f0" stroke-width="4.5" stroke-dasharray="9 9" stroke-linecap="round" stroke-linejoin="round" opacity="0.65"/>' : '') +
        (litPathD ? '<path d="' + litPathD + '" fill="none" stroke="' + biome.pathGlow + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' : '') +
        // Decorative compass in bottom-left corner
        '<g transform="translate(64,454)">' +
          '<circle cx="0" cy="0" r="28" fill="#0f172a" fill-opacity="0.72" stroke="url(#' + u + '-gold)" stroke-width="2.4"/>' +
          '<circle cx="0" cy="0" r="21" fill="none" stroke="#fde047" stroke-width="0.9" stroke-dasharray="3 3" opacity="0.6"/>' +
          '<polygon points="0,-18 4.5,0 0,4 -4.5,0" fill="#fb7185"/>' +
          '<polygon points="0,18 4.5,0 0,-4 -4.5,0" fill="#e2e8f0"/>' +
          '<polygon points="-18,0 0,-4 4,0 0,4" fill="#94a3b8"/>' +
          '<polygon points="18,0 0,-4 -4,0 0,4" fill="#fde047"/>' +
          '<circle cx="0" cy="0" r="3" fill="#fef08a"/>' +
        '</g>' +
        // Locked bridge at the bottom leading to next stage / world
        '<g class="island-locked-bridge" transform="translate(262,424)">' +
          '<rect x="6" y="0" width="64" height="86" rx="4" fill="url(#' + u + '-bridge)" stroke="#451a03" stroke-width="1.5"/>' +
          '<path d="M6 16 H70 M6 32 H70 M6 48 H70 M6 64 H70 M6 80 H70" stroke="#451a03" stroke-width="2"/>' +
          '<rect x="0" y="0" width="8" height="86" rx="3" fill="#92400e"/>' +
          '<rect x="68" y="0" width="8" height="86" rx="3" fill="#92400e"/>' +
          '<path d="M4 22 L72 62 M72 22 L4 62" stroke="#cbd5e1" stroke-width="3.2" stroke-dasharray="6 4"/>' +
          '<circle cx="38" cy="42" r="14" fill="#1e293b" stroke="url(#' + u + '-gold)" stroke-width="2.4"/>' +
          '<path d="M33 41 V38 A5 5 0 0 1 43 38 V41" fill="none" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/>' +
          '<rect x="31" y="41" width="14" height="10" rx="2.2" fill="#f59e0b"/>' +
          '<circle cx="38" cy="46" r="1.6" fill="#1e293b"/>' +
        '</g>' +
      '</svg>';

    return (
      '<div class="stage-island-map stage-world-' + worldId + '" data-world-id="' + worldId + '" data-stage-id="' + escHtml(stageId) + '">' +
        '<div class="stage-island-canvas" style="position:relative;width:100%;aspect-ratio:600/520;">' +
          svgBg +
          '<div class="stage-island-overlay" style="position:absolute;inset:0;">' +
            nodesHtml +
            chestsHtml +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  // ---------------------------------------------------------------------------
  // 3. renderMonitorDecor(worldId = 1)
  // ---------------------------------------------------------------------------
  function renderMonitorDecor(worldId) {
    var w = clampWorld(worldId);
    var u = nextUid();

    var palette = {
      1: { c1: '#fde047', c2: '#b45309', accent: '#38bdf8' },
      2: { c1: '#f472b6', c2: '#7c3aed', accent: '#22d3ee' },
      3: { c1: '#38bdf8', c2: '#4f46e5', accent: '#818cf8' },
      4: { c1: '#f59e0b', c2: '#ea580c', accent: '#22d3ee' },
      5: { c1: '#fef08a', c2: '#d97706', accent: '#c084fc' }
    }[w];

    var emblemSvg = '';
    if (w === 1) {
      // Remaches laton + brujula + engranajes
      emblemSvg =
        '<svg class="monitor-emblem-svg" width="84" height="28" viewBox="0 0 84 28" aria-hidden="true">' +
          '<defs><linearGradient id="' + u + '-br" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#fef08a"/><stop offset="100%" stop-color="#b45309"/></linearGradient></defs>' +
          '<circle cx="16" cy="14" r="6" fill="none" stroke="url(#' + u + '-br)" stroke-width="2.4" stroke-dasharray="3 2"/>' +
          '<circle cx="16" cy="14" r="2.2" fill="#fde047"/>' +
          '<circle cx="42" cy="14" r="10.5" fill="#0f172a" stroke="url(#' + u + '-br)" stroke-width="2.2"/>' +
          '<polygon points="42,6 44.5,14 42,16 39.5,14" fill="#fb7185"/>' +
          '<polygon points="42,22 44.5,14 42,12 39.5,14" fill="#e2e8f0"/>' +
          '<circle cx="42" cy="14" r="1.8" fill="#fef08a"/>' +
          '<circle cx="68" cy="14" r="6" fill="none" stroke="url(#' + u + '-br)" stroke-width="2.4" stroke-dasharray="3 2"/>' +
          '<circle cx="68" cy="14" r="2.2" fill="#fde047"/>' +
        '</svg>';
    } else if (w === 2) {
      // Cristales neon + brocha
      emblemSvg =
        '<svg class="monitor-emblem-svg" width="84" height="28" viewBox="0 0 84 28" aria-hidden="true">' +
          '<defs><linearGradient id="' + u + '-ne" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#22d3ee"/><stop offset="100%" stop-color="#ec4899"/></linearGradient></defs>' +
          '<polygon points="14,22 19,6 24,22" fill="#22d3ee" opacity="0.85"/>' +
          '<polygon points="22,22 26,11 30,22" fill="#ec4899" opacity="0.9"/>' +
          '<rect x="36" y="13" width="16" height="4.2" rx="2" fill="#facc15" transform="rotate(-18 44 15)"/>' +
          '<path d="M51 9 Q58 6 56 14 Z" fill="url(#' + u + '-ne)"/>' +
          '<polygon points="62,22 67,7 72,22" fill="#c084fc" opacity="0.85"/>' +
        '</svg>';
    } else if (w === 3) {
      // Engranajes cineticos + ondas
      emblemSvg =
        '<svg class="monitor-emblem-svg" width="84" height="28" viewBox="0 0 84 28" aria-hidden="true">' +
          '<defs><linearGradient id="' + u + '-kn" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#22d3ee"/><stop offset="100%" stop-color="#818cf8"/></linearGradient></defs>' +
          '<path d="M6 14 Q14 5 22 14 T38 14" fill="none" stroke="url(#' + u + '-kn)" stroke-width="2.2" stroke-linecap="round"/>' +
          '<circle cx="42" cy="14" r="8" fill="#0f172a" stroke="#38bdf8" stroke-width="2.4" stroke-dasharray="4 2.5"/>' +
          '<circle cx="42" cy="14" r="3" fill="#818cf8"/>' +
          '<path d="M46 14 Q54 23 62 14 T78 14" fill="none" stroke="url(#' + u + '-kn)" stroke-width="2.2" stroke-linecap="round"/>' +
        '</svg>';
    } else if (w === 4) {
      // Indicadores sci-fi de energia ambar/cian
      emblemSvg =
        '<svg class="monitor-emblem-svg" width="84" height="28" viewBox="0 0 84 28" aria-hidden="true">' +
          '<defs><linearGradient id="' + u + '-en" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#22d3ee"/></linearGradient></defs>' +
          '<rect x="8" y="10" width="18" height="8" rx="2" fill="#0f172a" stroke="#f59e0b" stroke-width="1.4"/>' +
          '<rect x="10" y="12" width="10" height="4" rx="1" fill="#f59e0b"/>' +
          '<polygon points="44,4 36,15 42,15 39,24 49,12 43,12" fill="url(#' + u + '-en)"/>' +
          '<rect x="58" y="10" width="18" height="8" rx="2" fill="#0f172a" stroke="#22d3ee" stroke-width="1.4"/>' +
          '<rect x="60" y="12" width="12" height="4" rx="1" fill="#22d3ee"/>' +
        '</svg>';
    } else {
      // Corona + esquinas holograficas doradas
      emblemSvg =
        '<svg class="monitor-emblem-svg" width="84" height="28" viewBox="0 0 84 28" aria-hidden="true">' +
          '<defs><linearGradient id="' + u + '-cr" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#fef9c3"/><stop offset="50%" stop-color="#facc15"/><stop offset="100%" stop-color="#b45309"/></linearGradient></defs>' +
          '<polygon points="14,14 17,11 20,14 17,17" fill="#fde047"/>' +
          '<path d="M28 21 L32 8 L42 15 L52 8 L56 21 Z" fill="url(#' + u + '-cr)" stroke="#fef9c3" stroke-width="1"/>' +
          '<circle cx="42" cy="11" r="2" fill="#22d3ee"/>' +
          '<polygon points="64,14 67,11 70,14 67,17" fill="#fde047"/>' +
        '</svg>';
    }

    function cornerSvg(posClass, transform) {
      var cu = nextUid();
      return (
        '<svg class="monitor-corner ' + posClass + '" width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">' +
          '<defs>' +
            '<linearGradient id="' + cu + '-cg" x1="0%" y1="0%" x2="100%" y2="100%">' +
              '<stop offset="0%" stop-color="' + palette.c1 + '"/>' +
              '<stop offset="100%" stop-color="' + palette.c2 + '"/>' +
            '</linearGradient>' +
          '</defs>' +
          '<g transform="' + transform + '">' +
            '<path d="M3 22 V6 Q3 3 6 3 H22" fill="none" stroke="url(#' + cu + '-cg)" stroke-width="3" stroke-linecap="round"/>' +
            '<circle cx="8" cy="8" r="2.4" fill="' + palette.accent + '"/>' +
          '</g>' +
        '</svg>'
      );
    }

    var ledsSvg =
      '<div class="monitor-leds" aria-hidden="true">' +
        '<svg width="46" height="14" viewBox="0 0 46 14" aria-hidden="true">' +
          '<circle cx="7" cy="7" r="4.5" fill="#ff5f56" stroke="#991b1b" stroke-width="1"/>' +
          '<circle cx="23" cy="7" r="4.5" fill="#ffbd2e" stroke="#92400e" stroke-width="1"/>' +
          '<circle cx="39" cy="7" r="4.5" fill="#27c93f" stroke="#166534" stroke-width="1"/>' +
          '<circle cx="5.8" cy="5.5" r="1.2" fill="#ffffff" opacity="0.7"/>' +
          '<circle cx="21.8" cy="5.5" r="1.2" fill="#ffffff" opacity="0.7"/>' +
          '<circle cx="37.8" cy="5.5" r="1.2" fill="#ffffff" opacity="0.7"/>' +
        '</svg>' +
      '</div>';

    return (
      '<div class="monitor-decor monitor-decor-w' + w + '" data-world-id="' + w + '" aria-hidden="true">' +
        '<div class="monitor-decor-top">' +
          ledsSvg +
          '<div class="monitor-decor-emblem">' + emblemSvg + '</div>' +
        '</div>' +
        cornerSvg('tl', '') +
        cornerSvg('tr', 'translate(26,0) scale(-1,1)') +
        cornerSvg('bl', 'translate(0,26) scale(1,-1)') +
        cornerSvg('br', 'translate(26,26) scale(-1,-1)') +
      '</div>'
    );
  }

  // ---------------------------------------------------------------------------
  // 4. renderRuleIcon(num = 1)
  // ---------------------------------------------------------------------------
  function renderRuleIcon(num) {
    var n = parseInt(num, 10);
    if (n !== 2 && n !== 3) n = 1;
    var u = nextUid();

    if (n === 1) {
      // Mini Bit saludando + brillos
      return (
        '<svg class="rule-icon-svg rule-icon-1" width="60" height="60" viewBox="0 0 60 60" aria-hidden="true">' +
          '<defs>' +
            '<radialGradient id="' + u + '-bg" cx="50%" cy="50%" r="50%">' +
              '<stop offset="0%" stop-color="#38bdf8" stop-opacity="0.3"/>' +
              '<stop offset="100%" stop-color="#0f172a" stop-opacity="0"/>' +
            '</radialGradient>' +
            '<linearGradient id="' + u + '-body" x1="0%" y1="0%" x2="100%" y2="100%">' +
              '<stop offset="0%" stop-color="#67e8f9"/>' +
              '<stop offset="100%" stop-color="#2563eb"/>' +
            '</linearGradient>' +
            '<linearGradient id="' + u + '-visor" x1="0%" y1="0%" x2="0%" y2="100%">' +
              '<stop offset="0%" stop-color="#1e293b"/>' +
              '<stop offset="100%" stop-color="#0f172a"/>' +
            '</linearGradient>' +
          '</defs>' +
          '<circle cx="30" cy="30" r="28" fill="url(#' + u + '-bg)"/>' +
          '<line x1="30" y1="14" x2="30" y2="8" stroke="#bae6fd" stroke-width="2.4" stroke-linecap="round"/>' +
          '<circle cx="30" cy="7" r="3" fill="#fde047"/>' +
          '<rect x="16" y="15" width="28" height="24" rx="8" fill="url(#' + u + '-body)" stroke="#e0f2fe" stroke-width="1.3"/>' +
          '<rect x="20" y="20" width="20" height="12" rx="4.5" fill="url(#' + u + '-visor)"/>' +
          '<circle cx="25.5" cy="25.5" r="2.4" fill="#38bdf8"/>' +
          '<circle cx="34.5" cy="25.5" r="2.4" fill="#38bdf8"/>' +
          '<path d="M26 29.5 Q30 32.5 34 29.5" fill="none" stroke="#67e8f9" stroke-width="1.6" stroke-linecap="round"/>' +
          '<rect x="22" y="40" width="16" height="10" rx="4" fill="#1d4ed8"/>' +
          '<path d="M44 28 Q51 22 50 15" fill="none" stroke="#67e8f9" stroke-width="3.6" stroke-linecap="round"/>' +
          '<circle cx="50" cy="14.5" r="2.8" fill="#bae6fd"/>' +
          '<polygon points="10,16 11.4,19 14.5,20.4 11.4,21.8 10,25 8.6,21.8 5.5,20.4 8.6,19" fill="#fde047"/>' +
          '<polygon points="51,38 52,40.4 54.5,41.4 52,42.4 51,45 50,42.4 47.5,41.4 50,40.4" fill="#38bdf8"/>' +
        '</svg>'
      );
    }

    if (n === 2) {
      // Pantalla de codigo con candado dorado de Codigo Limpio
      return (
        '<svg class="rule-icon-svg rule-icon-2" width="60" height="60" viewBox="0 0 60 60" aria-hidden="true">' +
          '<defs>' +
            '<linearGradient id="' + u + '-scr" x1="0%" y1="0%" x2="0%" y2="100%">' +
              '<stop offset="0%" stop-color="#1e293b"/>' +
              '<stop offset="100%" stop-color="#0f172a"/>' +
            '</linearGradient>' +
            '<linearGradient id="' + u + '-gold" x1="0%" y1="0%" x2="100%" y2="100%">' +
              '<stop offset="0%" stop-color="#fef08a"/>' +
              '<stop offset="50%" stop-color="#f59e0b"/>' +
              '<stop offset="100%" stop-color="#b45309"/>' +
            '</linearGradient>' +
          '</defs>' +
          '<rect x="6" y="10" width="42" height="32" rx="6" fill="url(#' + u + '-scr)" stroke="#38bdf8" stroke-width="1.8"/>' +
          '<rect x="6" y="10" width="42" height="7" rx="4" fill="#334155"/>' +
          '<circle cx="11.5" cy="13.5" r="1.4" fill="#fb7185"/>' +
          '<circle cx="16" cy="13.5" r="1.4" fill="#facc15"/>' +
          '<circle cx="20.5" cy="13.5" r="1.4" fill="#4ade80"/>' +
          '<rect x="12" y="22" width="14" height="2.6" rx="1.3" fill="#38bdf8"/>' +
          '<rect x="15" y="27.5" width="18" height="2.6" rx="1.3" fill="#a78bfa"/>' +
          '<rect x="15" y="33" width="11" height="2.6" rx="1.3" fill="#34d399"/>' +
          '<rect x="21" y="42" width="12" height="4" rx="1.5" fill="#475569"/>' +
          '<rect x="16" y="46" width="22" height="3" rx="1.5" fill="#64748b"/>' +
          '<g transform="translate(34,26)">' +
            '<path d="M5 10 V6 A6 6 0 0 1 17 6 V10" fill="none" stroke="url(#' + u + '-gold)" stroke-width="3" stroke-linecap="round"/>' +
            '<rect x="2" y="10" width="18" height="15" rx="3.5" fill="url(#' + u + '-gold)" stroke="#fef9c3" stroke-width="1"/>' +
            '<circle cx="11" cy="16.5" r="2" fill="#451a03"/>' +
            '<rect x="10" y="17.5" width="2" height="4" rx="1" fill="#451a03"/>' +
          '</g>' +
        '</svg>'
      );
    }

    // 3: Escudo trofeo dorado con fuego
    return (
      '<svg class="rule-icon-svg rule-icon-3" width="60" height="60" viewBox="0 0 60 60" aria-hidden="true">' +
        '<defs>' +
          '<linearGradient id="' + u + '-fire" x1="0%" y1="100%" x2="0%" y2="0%">' +
            '<stop offset="0%" stop-color="#ef4444"/>' +
            '<stop offset="55%" stop-color="#f97316"/>' +
            '<stop offset="100%" stop-color="#fde047"/>' +
          '</linearGradient>' +
          '<linearGradient id="' + u + '-gold" x1="0%" y1="0%" x2="100%" y2="100%">' +
            '<stop offset="0%" stop-color="#fef9c3"/>' +
            '<stop offset="48%" stop-color="#facc15"/>' +
            '<stop offset="100%" stop-color="#b45309"/>' +
          '</linearGradient>' +
          '<linearGradient id="' + u + '-sh" x1="0%" y1="0%" x2="0%" y2="100%">' +
            '<stop offset="0%" stop-color="#312e81"/>' +
            '<stop offset="100%" stop-color="#1e1b4b"/>' +
          '</linearGradient>' +
        '</defs>' +
        '<path d="M30 5 C36 12 44 16 42 26 C40 34 34 38 30 38 C26 38 20 34 18 26 C16 16 24 12 30 5 Z" fill="url(#' + u + '-fire)"/>' +
        '<path d="M30 11 C33 15 37 18 36 24 C35 28 32 30 30 30 C28 30 25 28 24 24 C23 18 27 15 30 11 Z" fill="#fef08a" opacity="0.85"/>' +
        '<path d="M14 21 L30 15 L46 21 V34 C46 44 38 51 30 55 C22 51 14 44 14 34 Z" fill="url(#' + u + '-sh)" stroke="url(#' + u + '-gold)" stroke-width="3.2" stroke-linejoin="round"/>' +
        '<path d="M23 27 H37 V31 C37 35 34 38 30 38 C26 38 23 35 23 31 Z" fill="url(#' + u + '-gold)"/>' +
        '<rect x="28.5" y="38" width="3" height="5" fill="#facc15"/>' +
        '<rect x="24.5" y="43" width="11" height="3" rx="1.5" fill="url(#' + u + '-gold)"/>' +
        '<polygon points="30,29 31.3,31.6 34.2,32 32.1,34 32.6,36.8 30,35.4 27.4,36.8 27.9,34 25.8,32 28.7,31.6" fill="#fef9c3"/>' +
      '</svg>'
    );
  }

  // ---------------------------------------------------------------------------
  // 5. renderAnalogyNotebook(size = 76)
  // ---------------------------------------------------------------------------
  function renderAnalogyNotebook(size) {
    var s = safeNum(size, 76);
    var u = nextUid();

    return (
      '<svg class="analogy-notebook-svg" width="' + s + '" height="' + s + '" viewBox="0 0 80 80" aria-hidden="true">' +
        '<defs>' +
          '<linearGradient id="' + u + '-cov" x1="0%" y1="0%" x2="100%" y2="100%">' +
            '<stop offset="0%" stop-color="#38bdf8"/>' +
            '<stop offset="100%" stop-color="#2563eb"/>' +
          '</linearGradient>' +
          '<linearGradient id="' + u + '-pg" x1="0%" y1="0%" x2="0%" y2="100%">' +
            '<stop offset="0%" stop-color="#ffffff"/>' +
            '<stop offset="100%" stop-color="#e0f2fe"/>' +
          '</linearGradient>' +
          '<radialGradient id="' + u + '-bulb" cx="45%" cy="40%" r="55%">' +
            '<stop offset="0%" stop-color="#fef9c3"/>' +
            '<stop offset="65%" stop-color="#facc15"/>' +
            '<stop offset="100%" stop-color="#f59e0b"/>' +
          '</radialGradient>' +
        '</defs>' +
        '<rect x="16" y="16" width="46" height="54" rx="7" fill="url(#' + u + '-cov)"/>' +
        '<rect x="20" y="20" width="38" height="46" rx="4" fill="url(#' + u + '-pg)"/>' +
        '<path d="M12 24 H21 M12 33 H21 M12 42 H21 M12 51 H21 M12 60 H21" stroke="#cbd5e1" stroke-width="3.2" stroke-linecap="round"/>' +
        '<circle cx="21" cy="24" r="2" fill="#1e3a8a"/>' +
        '<circle cx="21" cy="33" r="2" fill="#1e3a8a"/>' +
        '<circle cx="21" cy="42" r="2" fill="#1e3a8a"/>' +
        '<circle cx="21" cy="51" r="2" fill="#1e3a8a"/>' +
        '<circle cx="21" cy="60" r="2" fill="#1e3a8a"/>' +
        '<circle cx="34" cy="37" r="2.4" fill="#1e293b"/>' +
        '<circle cx="45" cy="37" r="2.4" fill="#1e293b"/>' +
        '<circle cx="31" cy="41.5" r="2.2" fill="#fda4af" opacity="0.75"/>' +
        '<circle cx="48" cy="41.5" r="2.2" fill="#fda4af" opacity="0.75"/>' +
        '<path d="M35.5 42.5 Q39.5 46.5 43.5 42.5" fill="none" stroke="#1e293b" stroke-width="2" stroke-linecap="round"/>' +
        '<line x1="27" y1="53" x2="52" y2="53" stroke="#93c5fd" stroke-width="2" stroke-linecap="round"/>' +
        '<line x1="27" y1="59" x2="45" y2="59" stroke="#93c5fd" stroke-width="2" stroke-linecap="round"/>' +
        // Little leaves accent
        '<path d="M10 68 Q8 58 18 59 Q17 68 10 68 Z" fill="#34d399"/>' +
        '<path d="M15 71 Q18 62 25 65 Q22 72 15 71 Z" fill="#10b981"/>' +
        // Glowing lightbulb + jump arrow
        '<circle cx="62" cy="18" r="10" fill="url(#' + u + '-bulb)" stroke="#fef08a" stroke-width="1.2"/>' +
        '<rect x="58.5" y="27.5" width="7" height="4.5" rx="1.5" fill="#94a3b8"/>' +
        '<path d="M62 4 V6.5 M73 10 L71 12 M75 20 H72.5 M51 10 L53 12" stroke="#fde047" stroke-width="1.8" stroke-linecap="round"/>' +
        '<path d="M32 14 Q42 5 50 12" fill="none" stroke="#38bdf8" stroke-width="2.4" stroke-linecap="round"/>' +
        '<polygon points="52,13 46.5,14 49,9" fill="#38bdf8"/>' +
      '</svg>'
    );
  }

  // ---------------------------------------------------------------------------
  // 6. renderTreasureChest(state = 'closed', size = 120)
  // ---------------------------------------------------------------------------
  function renderTreasureChest(state, size) {
    var isOpen = String(state) === 'open';
    var s = safeNum(size, 120);
    var u = nextUid();

    if (!isOpen) {
      return (
        '<svg class="treasure-chest-svg chest-closed" width="' + s + '" height="' + s + '" viewBox="0 0 120 120" aria-hidden="true">' +
          '<defs>' +
            '<linearGradient id="' + u + '-wd" x1="0%" y1="0%" x2="0%" y2="100%">' +
              '<stop offset="0%" stop-color="#b45309"/>' +
              '<stop offset="55%" stop-color="#78350f"/>' +
              '<stop offset="100%" stop-color="#451a03"/>' +
            '</linearGradient>' +
            '<linearGradient id="' + u + '-lid" x1="0%" y1="0%" x2="0%" y2="100%">' +
              '<stop offset="0%" stop-color="#d97706"/>' +
              '<stop offset="100%" stop-color="#78350f"/>' +
            '</linearGradient>' +
            '<linearGradient id="' + u + '-gd" x1="0%" y1="0%" x2="100%" y2="100%">' +
              '<stop offset="0%" stop-color="#fef08a"/>' +
              '<stop offset="50%" stop-color="#f59e0b"/>' +
              '<stop offset="100%" stop-color="#b45309"/>' +
            '</linearGradient>' +
          '</defs>' +
          '<ellipse cx="60" cy="98" rx="44" ry="9" fill="#020617" opacity="0.45"/>' +
          '<rect x="20" y="56" width="80" height="40" rx="6" fill="url(#' + u + '-wd)" stroke="#451a03" stroke-width="2"/>' +
          '<line x1="22" y1="70" x2="98" y2="70" stroke="#451a03" stroke-width="1.6" opacity="0.65"/>' +
          '<line x1="22" y1="83" x2="98" y2="83" stroke="#451a03" stroke-width="1.6" opacity="0.65"/>' +
          '<path d="M18 58 C18 35 32 28 60 28 C88 28 102 35 102 58 Z" fill="url(#' + u + '-lid)" stroke="#451a03" stroke-width="2"/>' +
          '<rect x="18" y="53" width="84" height="8" rx="2.5" fill="url(#' + u + '-gd)"/>' +
          '<rect x="30" y="30" width="9" height="66" rx="2" fill="url(#' + u + '-gd)"/>' +
          '<rect x="81" y="30" width="9" height="66" rx="2" fill="url(#' + u + '-gd)"/>' +
          '<rect x="51" y="48" width="18" height="22" rx="4" fill="url(#' + u + '-gd)" stroke="#fef9c3" stroke-width="1.4"/>' +
          '<circle cx="60" cy="57" r="3" fill="#451a03"/>' +
          '<path d="M58.5 58 L61.5 58 L62.5 64.5 L57.5 64.5 Z" fill="#451a03"/>' +
          '<circle cx="34.5" cy="40" r="1.6" fill="#fef9c3"/>' +
          '<circle cx="85.5" cy="40" r="1.6" fill="#fef9c3"/>' +
          '<circle cx="34.5" cy="86" r="1.6" fill="#fef9c3"/>' +
          '<circle cx="85.5" cy="86" r="1.6" fill="#fef9c3"/>' +
        '</svg>'
      );
    }

    return (
      '<svg class="treasure-chest-svg chest-open" width="' + s + '" height="' + s + '" viewBox="0 0 120 120" aria-hidden="true">' +
        '<defs>' +
          '<radialGradient id="' + u + '-gl" cx="50%" cy="54%" r="48%">' +
            '<stop offset="0%" stop-color="#fef9c3" stop-opacity="0.95"/>' +
            '<stop offset="50%" stop-color="#facc15" stop-opacity="0.5"/>' +
            '<stop offset="100%" stop-color="#f59e0b" stop-opacity="0"/>' +
          '</radialGradient>' +
          '<linearGradient id="' + u + '-wd" x1="0%" y1="0%" x2="0%" y2="100%">' +
            '<stop offset="0%" stop-color="#b45309"/>' +
            '<stop offset="100%" stop-color="#451a03"/>' +
          '</linearGradient>' +
          '<linearGradient id="' + u + '-gd" x1="0%" y1="0%" x2="100%" y2="100%">' +
            '<stop offset="0%" stop-color="#fef08a"/>' +
            '<stop offset="50%" stop-color="#f59e0b"/>' +
            '<stop offset="100%" stop-color="#b45309"/>' +
          '</linearGradient>' +
        '</defs>' +
        '<circle cx="60" cy="52" r="52" fill="url(#' + u + '-gl)"/>' +
        '<ellipse cx="60" cy="102" rx="44" ry="8.5" fill="#020617" opacity="0.45"/>' +
        // Open tilted lid behind
        '<path d="M22 52 L18 28 C28 16 92 16 102 28 L98 52 Z" fill="#78350f" stroke="#451a03" stroke-width="2"/>' +
        '<path d="M24 48 L22 30 C32 21 88 21 98 30 L96 48 Z" fill="#451a03"/>' +
        '<rect x="30" y="22" width="8" height="30" fill="url(#' + u + '-gd)"/>' +
        '<rect x="82" y="22" width="8" height="30" fill="url(#' + u + '-gd)"/>' +
        // Glowing treasure interior
        '<ellipse cx="60" cy="58" rx="36" ry="11" fill="#fef08a"/>' +
        '<path d="M30 58 L46 18 L60 54 L74 16 L90 58 Z" fill="#fef9c3" opacity="0.55"/>' +
        // Chest base
        '<rect x="20" y="58" width="80" height="40" rx="6" fill="url(#' + u + '-wd)" stroke="#451a03" stroke-width="2"/>' +
        '<rect x="18" y="56" width="84" height="7" rx="2" fill="url(#' + u + '-gd)"/>' +
        '<rect x="30" y="58" width="9" height="40" rx="2" fill="url(#' + u + '-gd)"/>' +
        '<rect x="81" y="58" width="9" height="40" rx="2" fill="url(#' + u + '-gd)"/>' +
        '<rect x="52" y="56" width="16" height="16" rx="3.5" fill="url(#' + u + '-gd)" stroke="#fef9c3" stroke-width="1.2"/>' +
        '<circle cx="60" cy="63" r="2.4" fill="#451a03"/>' +
        // Jumping cyan and gold stars + sparkles
        '<polygon points="60,12 63,20 71,21 65,26 67,34 60,29 53,34 55,26 49,21 57,20" fill="#fde047" stroke="#fef9c3" stroke-width="1"/>' +
        '<polygon points="34,26 36,31 41,32 37,35 38,40 34,37 30,40 31,35 27,32 32,31" fill="#22d3ee"/>' +
        '<polygon points="86,25 88,30 93,31 89,34 90,39 86,36 82,39 83,34 79,31 84,30" fill="#38bdf8"/>' +
        '<circle cx="46" cy="40" r="3" fill="#fef08a"/>' +
        '<circle cx="75" cy="41" r="2.6" fill="#67e8f9"/>' +
      '</svg>'
    );
  }

  // ---------------------------------------------------------------------------
  // 7. renderSpellBookIcon(size = 44) & renderSpellCrest(rarity, shortTag)
  // ---------------------------------------------------------------------------
  function renderSpellBookIcon(size) {
    var s = safeNum(size, 44);
    var u = nextUid();

    return (
      '<svg class="spellbook-icon-svg" width="' + s + '" height="' + s + '" viewBox="0 0 48 48" aria-hidden="true">' +
        '<defs>' +
          '<linearGradient id="' + u + '-cov" x1="0%" y1="0%" x2="100%" y2="100%">' +
            '<stop offset="0%" stop-color="#6366f1"/>' +
            '<stop offset="55%" stop-color="#4338ca"/>' +
            '<stop offset="100%" stop-color="#1e1b4b"/>' +
          '</linearGradient>' +
          '<linearGradient id="' + u + '-gd" x1="0%" y1="0%" x2="100%" y2="100%">' +
            '<stop offset="0%" stop-color="#fef08a"/>' +
            '<stop offset="100%" stop-color="#d97706"/>' +
          '</linearGradient>' +
        '</defs>' +
        '<rect x="9" y="6" width="30" height="36" rx="4.5" fill="url(#' + u + '-cov)" stroke="url(#' + u + '-gd)" stroke-width="2"/>' +
        '<rect x="12" y="6" width="4" height="36" fill="#1e1b4b" opacity="0.6"/>' +
        '<path d="M12 40 H36" stroke="#e0f2fe" stroke-width="2.6" stroke-linecap="round"/>' +
        '<polygon points="26,14 28,20 34,22 28,24 26,30 24,24 18,22 24,20" fill="#38bdf8"/>' +
        '<circle cx="26" cy="22" r="2.4" fill="#fef08a"/>' +
        '<path d="M31 40 V46 L34 43.5 L37 46 V40 Z" fill="#fb7185"/>' +
        '<circle cx="40" cy="11" r="2" fill="#fde047"/>' +
        '<circle cx="7" cy="15" r="1.6" fill="#22d3ee"/>' +
      '</svg>'
    );
  }

  function renderSpellCrest(rarity, shortTag) {
    var r = String(rarity || 'comun').toLowerCase();
    var tag = shortTag != null ? String(shortTag) : '</>';
    var u = nextUid();

    if (r === 'locked') {
      return (
        '<svg class="spell-crest-svg crest-locked" width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">' +
          '<defs>' +
            '<radialGradient id="' + u + '-bg" cx="50%" cy="40%" r="55%">' +
              '<stop offset="0%" stop-color="#334155"/>' +
              '<stop offset="100%" stop-color="#0f172a"/>' +
            '</radialGradient>' +
          '</defs>' +
          '<circle cx="32" cy="32" r="28" fill="url(#' + u + '-bg)" stroke="#64748b" stroke-width="3"/>' +
          '<path d="M12 20 L52 44 M52 20 L12 44" stroke="#94a3b8" stroke-width="3.2" stroke-dasharray="5 3" opacity="0.75"/>' +
          '<path d="M25 31 V26 A7 7 0 0 1 39 26 V31" fill="none" stroke="#cbd5e1" stroke-width="3.2" stroke-linecap="round"/>' +
          '<rect x="22" y="31" width="20" height="15" rx="3.5" fill="#475569" stroke="#cbd5e1" stroke-width="1.6"/>' +
          '<circle cx="32" cy="38" r="2.2" fill="#0f172a"/>' +
        '</svg>'
      );
    }

    var styles = {
      comun: { c1: '#67e8f9', c2: '#0284c7', bg1: '#0e7490', bg2: '#0f172a', text: '#e0f2fe' },
      raro: { c1: '#6ee7b7', c2: '#059669', bg1: '#047857', bg2: '#064e3b', text: '#ecfdf5' },
      epico: { c1: '#d8b4fe', c2: '#7c3aed', bg1: '#6d28d9', bg2: '#1e1b4b', text: '#f5f3ff' },
      legendario: { c1: '#fef08a', c2: '#d97706', bg1: '#b45309', bg2: '#451a03', text: '#fefce8' }
    };
    var st = styles[r] || styles.comun;
    var fontSize = tag.length > 5 ? 11 : (tag.length > 3 ? 13 : 15);
    var extra = r === 'legendario'
      ? '<polygon points="32,2 34.5,7 32,10 29.5,7" fill="#fef08a"/><polygon points="32,62 34.5,57 32,54 29.5,57" fill="#fde047"/>'
      : '';

    return (
      '<svg class="spell-crest-svg crest-' + escHtml(r) + '" width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">' +
        '<defs>' +
          '<radialGradient id="' + u + '-bg" cx="50%" cy="38%" r="58%">' +
            '<stop offset="0%" stop-color="' + st.bg1 + '"/>' +
            '<stop offset="100%" stop-color="' + st.bg2 + '"/>' +
          '</radialGradient>' +
          '<linearGradient id="' + u + '-rim" x1="0%" y1="0%" x2="100%" y2="100%">' +
            '<stop offset="0%" stop-color="' + st.c1 + '"/>' +
            '<stop offset="100%" stop-color="' + st.c2 + '"/>' +
          '</linearGradient>' +
        '</defs>' +
        '<circle cx="32" cy="32" r="28" fill="url(#' + u + '-bg)" stroke="url(#' + u + '-rim)" stroke-width="3.4"/>' +
        '<circle cx="32" cy="32" r="22.5" fill="none" stroke="' + st.c1 + '" stroke-width="1" stroke-dasharray="4 3" opacity="0.65"/>' +
        extra +
        '<text x="32" y="37" text-anchor="middle" fill="' + st.text + '" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-weight="800" font-size="' + fontSize + '">' + escHtml(tag) + '</text>' +
      '</svg>'
    );
  }

  // ---------------------------------------------------------------------------
  // 8. renderHeroStars(earned = 3, total = 3, size = 160)
  // ---------------------------------------------------------------------------
  function renderHeroStars(earned, total, size) {
    var tot = Math.max(1, Math.min(5, parseInt(total != null ? total : 3, 10) || 3));
    var earn = Math.max(0, Math.min(tot, parseInt(earned != null ? earned : 3, 10) || 0));
    var w = safeNum(size, 160);
    var h = Math.round(w * 0.42);
    var u = nextUid();

    var starsSvg = '';
    var spacing = 54;
    var vbW = Math.max(160, tot * spacing + 16);
    var vbH = 74;
    var startX = (vbW - (tot - 1) * spacing) / 2;

    for (var i = 0; i < tot; i++) {
      var lit = i < earn;
      var cx = startX + i * spacing;
      var isCenter = tot === 3 && i === 1;
      var cy = isCenter ? 32 : 40;
      var scale = isCenter ? 1.18 : 0.96;

      var starShape =
        '<g transform="translate(' + cx.toFixed(1) + ',' + cy.toFixed(1) + ') scale(' + scale + ')">' +
          '<polygon points="0,-24 6.8,-8.4 23.6,-7.2 10.6,3.8 14.6,20.2 0,11.2 -14.6,20.2 -10.6,3.8 -23.6,-7.2 -6.8,-8.4" ' +
            'fill="' + (lit ? 'url(#' + u + '-gold)' : 'url(#' + u + '-off)') + '" ' +
            'stroke="' + (lit ? '#fef9c3' : '#64748b') + '" stroke-width="1.6" stroke-linejoin="round" ' +
            (lit ? '' : 'opacity="0.45"') + '/>' +
          (lit
            ? '<polygon points="0,-24 6.8,-8.4 0,0 -6.8,-8.4" fill="#fef9c3" opacity="0.55"/>' +
              '<polygon points="0,0 23.6,-7.2 10.6,3.8" fill="#d97706" opacity="0.35"/>'
            : '') +
        '</g>';
      starsSvg += starShape;
    }

    return (
      '<svg class="hero-stars-svg" width="' + w + '" height="' + h + '" viewBox="0 0 ' + vbW + ' ' + vbH + '" aria-hidden="true">' +
        '<defs>' +
          '<linearGradient id="' + u + '-gold" x1="0%" y1="0%" x2="100%" y2="100%">' +
            '<stop offset="0%" stop-color="#fef9c3"/>' +
            '<stop offset="45%" stop-color="#facc15"/>' +
            '<stop offset="100%" stop-color="#b45309"/>' +
          '</linearGradient>' +
          '<linearGradient id="' + u + '-off" x1="0%" y1="0%" x2="0%" y2="100%">' +
            '<stop offset="0%" stop-color="#475569"/>' +
            '<stop offset="100%" stop-color="#1e293b"/>' +
          '</linearGradient>' +
        '</defs>' +
        starsSvg +
      '</svg>'
    );
  }

  // ---------------------------------------------------------------------------
  // 9. renderBugBadge(size = 34)
  // ---------------------------------------------------------------------------
  function renderBugBadge(size) {
    var s = safeNum(size, 34);
    var u = nextUid();

    return (
      '<svg class="bug-badge-svg" width="' + s + '" height="' + s + '" viewBox="0 0 40 40" aria-hidden="true">' +
        '<defs>' +
          '<linearGradient id="' + u + '-sh" x1="0%" y1="0%" x2="100%" y2="100%">' +
            '<stop offset="0%" stop-color="#fda4af"/>' +
            '<stop offset="50%" stop-color="#fb7185"/>' +
            '<stop offset="100%" stop-color="#e11d48"/>' +
          '</linearGradient>' +
          '<radialGradient id="' + u + '-lens" cx="35%" cy="35%" r="65%">' +
            '<stop offset="0%" stop-color="#e0f2fe" stop-opacity="0.85"/>' +
            '<stop offset="100%" stop-color="#38bdf8" stop-opacity="0.3"/>' +
          '</radialGradient>' +
        '</defs>' +
        // Legs & antennae
        '<path d="M9 18 L5 15 M8 23 L4 23 M9 28 L5 31 M25 18 L29 15 M26 23 L30 23 M25 28 L29 31" stroke="#fecdd3" stroke-width="1.8" stroke-linecap="round"/>' +
        '<path d="M14 12 Q11 7 8 8 M20 12 Q23 7 26 8" fill="none" stroke="#fda4af" stroke-width="1.6" stroke-linecap="round"/>' +
        // Head & coral shell
        '<circle cx="17" cy="14" r="5" fill="#4c0519"/>' +
        '<circle cx="15.3" cy="13.2" r="1.2" fill="#ffffff"/>' +
        '<circle cx="18.7" cy="13.2" r="1.2" fill="#ffffff"/>' +
        '<ellipse cx="17" cy="24" rx="9.5" ry="10.5" fill="url(#' + u + '-sh)" stroke="#ffe4e6" stroke-width="1"/>' +
        '<line x1="17" y1="14" x2="17" y2="34.5" stroke="#881337" stroke-width="1.3"/>' +
        '<circle cx="13" cy="21" r="1.8" fill="#881337"/>' +
        '<circle cx="21" cy="21" r="1.8" fill="#881337"/>' +
        '<circle cx="13.5" cy="28" r="1.6" fill="#881337"/>' +
        '<circle cx="20.5" cy="28" r="1.6" fill="#881337"/>' +
        // Small magnifying glass
        '<line x1="31" y1="30" x2="36.5" y2="35.5" stroke="#fde047" stroke-width="3.2" stroke-linecap="round"/>' +
        '<circle cx="26.5" cy="25.5" r="6.8" fill="url(#' + u + '-lens)" stroke="#e2e8f0" stroke-width="2"/>' +
      '</svg>'
    );
  }

  window.LAB = window.LAB || {};
  window.LAB.art = {
    renderWorldIslandBadge: renderWorldIslandBadge,
    renderStageIslandMap: renderStageIslandMap,
    renderMonitorDecor: renderMonitorDecor,
    renderRuleIcon: renderRuleIcon,
    renderAnalogyNotebook: renderAnalogyNotebook,
    renderTreasureChest: renderTreasureChest,
    renderSpellBookIcon: renderSpellBookIcon,
    renderSpellCrest: renderSpellCrest,
    renderHeroStars: renderHeroStars,
    renderBugBadge: renderBugBadge
  };
})();
