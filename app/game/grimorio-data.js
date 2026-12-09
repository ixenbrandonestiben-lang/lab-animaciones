// Catálogo coleccionable de los 100 hechizos del Grimorio (1 por nivel).
(() => {
  'use strict';

  const STAGE_ICONS = {
    1: '✨', 2: '🧊', 3: '💓', 4: '🖋️', 5: '⚡',
    6: '🪐', 7: '🎆', 8: '🪄', 9: '🎬', 10: '👑',
  };

  // Metadatos curados para hechizos clave de cada etapa
  const CURATED = {
    1:  { name: 'Viaje Suave',        icon: '🫧', syntax: `.caja {\n  transition: 0.4s;\n}\n.caja:hover {\n  transform: scale(1.2);\n}` },
    2:  { name: 'Reloj Emocional',    icon: '⏱️', syntax: `.rapida { transition: 0.12s; }\n.lenta  { transition: 2s; }` },
    3:  { name: 'Curva de Carácter',  icon: '📈', syntax: `transition: transform 0.6s ease-out;\n/* linear | ease-in | ease-out */` },
    4:  { name: 'Física Gelatina',    icon: '🍮', syntax: `transition: transform 0.5s cubic-bezier(0.68, -0.55, 0.27, 1.55);` },
    5:  { name: 'Ritmos Separados',   icon: '🎛️', syntax: `transition: background 0.15s ease,\n            transform 0.7s ease-out;` },
    6:  { name: 'Efecto Dominó',      icon: '🁢', syntax: `.item:nth-child(2) { transition-delay: 0.1s; }\n.item:nth-child(3) { transition-delay: 0.2s; }` },
    7:  { name: 'Pulso Táctil',       icon: '👆', syntax: `.btn:active {\n  transform: scale(0.92);\n}` },
    8:  { name: 'Eco del Padre',      icon: '🪩', syntax: `.card:hover .icono {\n  transform: translateY(-8px) rotate(12deg);\n}` },
    9:  { name: 'Trazo Fantasma',     icon: '👻', syntax: `.link::after {\n  content: "";\n  transform: scaleX(0);\n  transition: transform 0.3s;\n}` },
    10: { name: 'Botón Legendario',   icon: '👑', syntax: `.pro { transition: transform 0.35s cubic-bezier(.34,1.56,.64,1); }\n.pro::before { transform: translateX(-100%); }` },

    11: { name: 'Desliz GPU',         icon: '🛸', syntax: `transform: translateX(120px) translateY(-20px);` },
    12: { name: 'Lente Sin Empujar',  icon: '🔍', syntax: `transform: scale(1.25);` },
    13: { name: 'Eje Rotatorio',      icon: '🌀', syntax: `transform: rotate(180deg);` },
    14: { name: 'Inclinación Turbo',  icon: '⚡', syntax: `transform: skewX(-16deg);` },
    15: { name: 'Bisagra Secreta',    icon: '🚪', syntax: `transform-origin: left center;\ntransform: rotateY(-70deg);` },
    16: { name: 'Orden Sagrado',      icon: '🧭', syntax: `transform: translateX(80px) rotate(45deg);` },
    17: { name: 'Cámara 3D',          icon: '🎥', syntax: `.escena { perspective: 700px; }` },
    18: { name: 'Moneda Bifaz',       icon: '🪙', syntax: `.cara { backface-visibility: hidden; }\n.card.flip { transform: rotateY(180deg); }` },
    19: { name: 'Cubo Profundo',      icon: '🧊', syntax: `.cubo { transform-style: preserve-3d; }\n.frente { transform: translateZ(60px); }` },
    20: { name: 'Tarjeta Holográfica',icon: '👑', syntax: `.escena { perspective: 900px; }\n.capa { transform: translateZ(40px); }` },

    21: { name: 'Motor Keyframes',    icon: '👻', syntax: `@keyframes flotar {\n  0%,100% { transform: translateY(0); }\n  50% { transform: translateY(-20px); }\n}\n.el { animation: flotar 2s infinite ease-in-out; }` },
    22: { name: 'Latido Vital',       icon: '💓', syntax: `@keyframes latir {\n  0%,100% { transform: scale(1); }\n  25% { transform: scale(1.25); }\n}` },
    23: { name: 'Ida y Vuelta',       icon: '🏓', syntax: `animation: viajar 1.4s infinite alternate ease-in-out;` },
    24: { name: 'Ancla Final',        icon: '⚓', syntax: `animation: entrar 0.7s ease forwards;` },
    25: { name: 'Trío Rítmico',       icon: '⏳', syntax: `.dot:nth-child(2) { animation-delay: 0.15s; }` },
    26: { name: 'Pasos de Cine',      icon: '⌨️', syntax: `animation: teclear 2s steps(14) forwards;` },
    27: { name: 'Doble Motor',        icon: '⚙️', syntax: `animation: flotar 2s infinite, girar 4s linear infinite;` },
    28: { name: 'Pausa Temporal',     icon: '⏸️', syntax: `.disco:hover { animation-play-state: paused; }` },
    29: { name: 'Índice Mágico',      icon: '📶', syntax: `animation-delay: calc(var(--i) * 0.1s);` },
    30: { name: 'Cosmos Vivo',        icon: '🚀', syntax: `@keyframes despegar { ... }\n.cohete { animation: despegar 2s infinite alternate; }` },

    31: { name: 'Tinta Vectorial',    icon: '🎨', syntax: `svg path { fill: none; stroke: #22d3ee; stroke-width: 4; }` },
    32: { name: 'Línea Cortada',      icon: '🔦', syntax: `stroke-dasharray: 12 8;` },
    33: { name: 'Lápiz Fantasma',     icon: '🖋️', syntax: `stroke-dasharray: 300;\nstroke-dashoffset: 300;\n/* anima dashoffset -> 0 */` },
    34: { name: 'Check Aprobado',     icon: '✅', syntax: `@keyframes dibujar { to { stroke-dashoffset: 0; } }` },
    35: { name: 'Pivote SVG',         icon: '⚙️', syntax: `transform-box: fill-box;\ntransform-origin: center;` },
    36: { name: 'Neón Líquido',       icon: '🌈', syntax: `stroke-dashoffset: -100;` },
    37: { name: 'Anillo de Progreso', icon: '⭕', syntax: `stroke-dashoffset: calc(283 * (1 - var(--pct)));` },
    38: { name: 'Morfosis CSS',       icon: '🦋', syntax: `path { transition: d 0.4s ease; }` },
    39: { name: 'Riel SMIL',          icon: '🛰️', syntax: `<animateMotion dur="3s" repeatCount="indefinite">\n  <mpath href="#ruta" />\n</animateMotion>` },
    40: { name: 'Emblema Vivo',       icon: '👑', syntax: `animation: trazar 1.4s forwards, rellenar 0.5s 1.2s forwards;` },

    41: { name: 'Cable Directo',      icon: '🔌', syntax: `btn.addEventListener('click', () => {\n  caja.style.transform = 'scale(1.3)';\n});` },
    42: { name: 'Disparo de Clase',   icon: '🚀', syntax: `el.classList.add('activo');` },
    43: { name: 'Interruptor Toggle', icon: '💡', syntax: `tarjeta.classList.toggle('girar');` },
    44: { name: 'Pulso de Teclado',   icon: '🎮', syntax: `window.addEventListener('keydown', e => {\n  if (e.key === 'ArrowRight') x += 20;\n});` },
    45: { name: 'Relevo de Escena',   icon: '🏃', syntax: `el.addEventListener('transitionend', () => { ... });` },
    46: { name: 'Reseteo Reflow',     icon: '♻️', syntax: `el.classList.remove('pop');\nvoid el.offsetWidth;\nel.classList.add('pop');` },
    47: { name: 'Puente CSS-JS',      icon: '🌉', syntax: `el.style.setProperty('--fuerza', valor);` },
    48: { name: 'Ola con Tiempo',     icon: '🌊', syntax: `items.forEach((el, i) => setTimeout(() => el.classList.add('on'), i * 80));` },
    49: { name: 'Motor WAAPI',        icon: '⚙️', syntax: `el.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.4)' }], { duration: 400 });` },
    50: { name: 'Menú Metamórfico',   icon: '👑', syntax: `btn.addEventListener('click', () => menu.classList.toggle('abierto'));` },

    51: { name: 'Radar del Mouse',    icon: '🔦', syntax: `window.addEventListener('mousemove', e => {\n  root.style.setProperty('--x', e.clientX + 'px');\n});` },
    52: { name: 'Latido 60 FPS',      icon: '🎞️', syntax: `function loop() {\n  // actualizar y dibujar\n  requestAnimationFrame(loop);\n}` },
    53: { name: 'Rebote de Pared',    icon: '🏀', syntax: `x += vx;\nif (x > max || x < 0) vx *= -1;` },
    54: { name: 'Gravedad Real',      icon: '🍎', syntax: `vy += 0.5;\ny += vy;\nif (y > suelo) { y = suelo; vy *= -0.78; }` },
    55: { name: 'Suavizado Lerp',     icon: '🧲', syntax: `x += (targetX - x) * 0.12;` },
    56: { name: 'Lanzamiento Pointer',icon: '🏒', syntax: `el.addEventListener('pointermove', ...);\nvx *= 0.96; // fricción` },
    57: { name: 'Resorte Vivo',       icon: '🌀', syntax: `vel = (vel + (target - pos) * 0.15) * 0.82;\npos += vel;` },
    58: { name: 'Barra de Lectura',   icon: '📜', syntax: `const p = window.scrollY / (docH - winH);` },
    59: { name: 'Ojo de Scroll',      icon: '👁️', syntax: `new IntersectionObserver(entries => {\n  entries.forEach(e => e.target.classList.toggle('ver', e.isIntersecting));\n});` },
    60: { name: 'Tarjeta Tilt 3D',    icon: '👑', syntax: `rx += (targetRx - rx) * 0.1;\ncard.style.transform = \`rotateX(\${rx}deg) rotateY(\${ry}deg)\`;` },

    61: { name: 'Pincel Canvas',      icon: '🪐', syntax: `ctx.beginPath();\nctx.arc(x, y, r, 0, Math.PI * 2);\nctx.fill();` },
    62: { name: 'Lienzo Limpio',      icon: '🧽', syntax: `ctx.clearRect(0, 0, canvas.width, canvas.height);` },
    63: { name: 'Enjambre Array',     icon: '✨', syntax: `particulas.forEach(p => { p.x += p.vx; dibujar(p); });` },
    64: { name: 'Vida y Fade',        icon: '🕯️', syntax: `p.vida -= 0.02;\nctx.globalAlpha = p.vida;` },
    65: { name: 'Explosión Click',    icon: '🎉', syntax: `canvas.addEventListener('click', e => crearExplosion(e.offsetX, e.offsetY));` },
    66: { name: 'Estela Fantasma',    icon: '☄️', syntax: `ctx.fillStyle = 'rgba(17,19,26,0.18)';\nctx.fillRect(0, 0, w, h);` },
    67: { name: 'Campo Repulsor',     icon: '🛡️', syntax: `const dist = Math.hypot(dx, dy);\nif (dist < 100) { /* empujar */ }` },
    68: { name: 'Red Constelación',   icon: '🕸️', syntax: `if (dist < 110) { ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke(); }` },
    69: { name: 'Onda Trigonométrica',icon: '🌊', syntax: `x = cx + Math.cos(ang) * radio;\ny = cy + Math.sin(ang) * radio;` },
    70: { name: 'Pirotecnia Total',   icon: '🎆', syntax: `// cohete sube con gravedad y explota en chispas con estela` },

    71: { name: 'Hechizo Anime',      icon: '🪄', syntax: `anime.animate('.caja', { x: 180, rotate: 360, duration: 900 });` },
    72: { name: 'Muelle Elástico',    icon: '🏹', syntax: `anime.animate('.caja', { scale: 1.4, ease: 'outElastic(1, .5)' });` },
    73: { name: 'Péndulo Infinito',   icon: '⏳', syntax: `anime.animate('.el', { rotate: [-25, 25], loop: true, alternate: true });` },
    74: { name: 'Ola Stagger',        icon: '🌊', syntax: `anime.animate('.barra', { scaleY: [0.3, 1.5], delay: anime.stagger(80) });` },
    75: { name: 'Matriz Expansiva',   icon: '💠', syntax: `delay: anime.stagger(60, { grid: [6, 6], from: 'center' })` },
    76: { name: 'Ruta Keyframes',     icon: '🗺️', syntax: `anime.animate('.el', { keyframes: [{ x: 100 }, { y: 80 }, { x: 0, y: 0 }] });` },
    77: { name: 'Timeline Anime',     icon: '🎼', syntax: `anime.createTimeline({ loop: true })\n  .add('.a', { x: 120 })\n  .add('.b', { y: 60 }, '-=200');` },
    78: { name: 'Mando Temporal',     icon: '🎚️', syntax: `tl.pause();\ntl.seek(tl.duration * progreso);` },
    79: { name: 'Trazo y Mutación',   icon: '🖋️', syntax: `anime.animate(anime.svg.createDrawable('path'), { draw: '0 1' });` },
    80: { name: 'Intro Cinemática',   icon: '👑', syntax: `const { chars } = anime.splitText('.titulo', { chars: true });\nanime.animate(chars, { y: [30, 0], opacity: [0, 1], delay: anime.stagger(40) });` },

    81: { name: 'Batuta GSAP',        icon: '🎬', syntax: `gsap.to('.caja', { x: 180, rotation: 180, duration: 1 });` },
    82: { name: 'Entrada Desde Nada', icon: '✨', syntax: `gsap.from('.card', { y: 40, opacity: 0, duration: 0.7 });` },
    83: { name: 'Rebote Maestro',     icon: '🏀', syntax: `gsap.to('.bola', { y: 140, ease: 'bounce.out', duration: 1.1 });` },
    84: { name: 'Ola de Estadio',     icon: '🏟️', syntax: `gsap.from('.item', { scale: 0, stagger: 0.08, ease: 'back.out(1.7)' });` },
    85: { name: 'Eco Yoyo',           icon: '🪀', syntax: `gsap.to('.pulso', { scale: 1.3, repeat: -1, yoyo: true });` },
    86: { name: 'Orquesta Timeline',  icon: '🎼', syntax: `const tl = gsap.timeline();\ntl.from('.a', { x: -60 }).from('.b', { y: 40 });` },
    87: { name: 'Solape Preciso',     icon: '⚡', syntax: `tl.to('.a', { x: 100 })\n  .to('.b', { scale: 1.2 }, '<');` },
    88: { name: 'Control Total',      icon: '⏯️', syntax: `tl.play(); tl.pause(); tl.reverse();` },
    89: { name: 'Imán QuickTo',       icon: '🧲', syntax: `const xTo = gsap.quickTo('.cursor', 'x', { duration: 0.35, ease: 'power3' });` },
    90: { name: 'Hero de Cine',       icon: '👑', syntax: `gsap.timeline().from('.titulo', { y: 30, opacity: 0 }).from('.cta', { scale: 0.8 }, '-=0.2');` },

    91: { name: 'Despertar Scroll',   icon: '📜', syntax: `gsap.from('.card', { opacity: 0, scrollTrigger: '.card' });` },
    92: { name: 'Dedo en el Tiempo',  icon: '🎛️', syntax: `scrollTrigger: { trigger: '.escena', scrub: true }` },
    93: { name: 'Escenario Fijo Pin', icon: '📌', syntax: `scrollTrigger: { trigger: '.panel', pin: true, scrub: 1 }` },
    94: { name: 'Chispas de Texto',   icon: '🔤', syntax: `const split = SplitText.create('.titulo', { type: 'chars' });\ngsap.from(split.chars, { y: 24, opacity: 0, stagger: 0.04 });` },
    95: { name: 'Arrastre e Inercia', icon: '🖐️', syntax: `Draggable.create('.ficha', { inertia: true, bounds: '.mesa' });` },
    96: { name: 'Magia Flip',         icon: '🔀', syntax: `const st = Flip.getState('.item');\n// cambia layout\nFlip.from(st, { duration: 0.6, ease: 'power2.out' });` },
    97: { name: 'Riel Curvo',         icon: '🎢', syntax: `gsap.to('.nave', { motionPath: { path: '#ruta', autoRotate: true } });` },
    98: { name: 'Vector Supremo',     icon: '🪄', syntax: `gsap.from('#trazo', { drawSVG: 0 });\ngsap.to('#forma', { morphSVG: '#meta' });` },
    99: { name: 'Animación 60FPS',    icon: '💚', syntax: `gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => { ... });` },
    100:{ name: 'Scroll Story Final', icon: '🏆', syntax: `// ScrollTrigger + pin + SplitText + Timeline: dominio total` },
  };

  function inferSyntax(level) {
    const solJs = (level.solution?.js ?? level.js ?? '').trim();
    const solCss = (level.solution?.css ?? level.css ?? '').trim();
    const src = solJs || solCss || (level.solution?.html ?? level.html ?? '');
    const lines = src.split('\n').map(l => l.trim()).filter(Boolean);
    return lines.slice(0, 4).join('\n');
  }

  function rarityFor(id) {
    if (id % 10 === 0) return 'legendario';
    const pos = ((id - 1) % 10) + 1;
    if (pos >= 8) return 'epico';
    if (pos >= 5) return 'raro';
    return 'comun';
  }

  window.LAB = window.LAB || {};
  window.LAB.buildGrimorio = function buildGrimorio(stages, levels) {
    return levels.map(lv => {
      const c = CURATED[lv.id] || {};
      const st = stages.find(s => s.id === lv.stage);
      const rarity = rarityFor(lv.id);
      const summary = lv.goldenRule || lv.analogy || lv.hook || '';
      const name = c.name || lv.title.replace(/^JEFE:\s*/i, '');
      return {
        id: lv.id,
        stage: lv.stage,
        stageName: st ? st.name : `Etapa ${lv.stage}`,
        stageColor: st ? st.color : '#22d3ee',
        name,
        levelTitle: lv.title,
        rarity,
        icon: c.icon || STAGE_ICONS[lv.stage] || '✨',
        syntax: c.syntax || inferSyntax(lv),
        summary,
        speak: `Hechizo ${name}. ${summary}`,
      };
    });
  };
})();
