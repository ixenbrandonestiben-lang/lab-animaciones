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

  window.LAB = window.LAB || {};
  window.LAB.art = {
    renderWorldIslandBadge
  };
})();
