// Catálogo coleccionable de los 200 hechizos del Grimorio (1 por nivel).
(() => {
  'use strict';

  const STAGE_ICONS = {
    1: '🧱', 2: '🎨', 3: '📐', 4: '🎭',
    5: '✨', 6: '🧊', 7: '💓', 8: '🖋️',
    9: '🧠', 10: '⚡', 11: '🔌', 12: '🪐',
    13: '🎆', 14: '🧩', 15: '🕹️', 16: '🪄',
    17: '🎬', 18: '👑', 19: '💎', 20: '🏆',
  };

  // Metadatos curados para hechizos clave de las 20 etapas
  const CURATED = {
    // Etapa 1: HTML Cero Absoluto
    1:  { name: 'Primer Título',      icon: '🏷️', syntax: `<h1>Hola Mundo</h1>` },
    2:  { name: 'Texto Narrador',     icon: '📝', syntax: `<h1>Título</h1>\n<p>Mi primer párrafo.</p>` },
    3:  { name: 'Caja Contenedora',   icon: '📦', syntax: `<div></div>` },
    4:  { name: 'Muñeca Rusa',        icon: '🪆', syntax: `<div>\n  <h2>Adentro</h2>\n</div>` },
    5:  { name: 'Etiqueta de Clase',  icon: '🏷️', syntax: `<div class="caja"></div>` },
    6:  { name: 'Gatillo Botón',      icon: '🔘', syntax: `<button class="btn">Jugar</button>` },
    7:  { name: 'Resaltado Inline',   icon: '✨', syntax: `<p>Poder <strong>máximo</strong> <span>x2</span></p>` },
    8:  { name: 'Lista de Poderes',   icon: '📋', syntax: `<ul>\n  <li>Fuego</li>\n  <li>Hielo</li>\n</ul>` },
    9:  { name: 'Doble Clase',        icon: '🧩', syntax: `<div class="ficha rojo"></div>` },
    10: { name: 'Tarjeta HTML Pura',  icon: '👑', syntax: `<article class="perfil">\n  <h2>Héroe</h2>\n  <button>Seguir</button>\n</article>` },

    // Etapa 2: CSS Cero Absoluto
    11: { name: 'Pincel Selector',    icon: '🖌️', syntax: `.caja {\n  background: #38bdf8;\n}` },
    12: { name: 'Cuerpo y Medida',    icon: '📏', syntax: `.caja {\n  width: 140px;\n  height: 140px;\n}` },
    13: { name: 'Tipografía Viva',    icon: '🔤', syntax: `color: #f8fafc;\nfont-size: 22px;\nfont-weight: 700;` },
    14: { name: 'Orbe Redondo',       icon: '⚪', syntax: `border-radius: 50%;` },
    15: { name: 'Aire Interior',      icon: '🌬️', syntax: `padding: 16px 28px;` },
    16: { name: 'Espacio Exterior',   icon: '↔️', syntax: `margin: 20px;` },
    17: { name: 'Marco Neón',         icon: '🟪', syntax: `border: 3px solid #22d3ee;` },
    18: { name: 'Pintura Degradada',  icon: '🌈', syntax: `background: linear-gradient(135deg, #22d3ee, #a78bfa);` },
    19: { name: 'Centrado Clásico',   icon: '🎯', syntax: `display: inline-block;\ntext-align: center;` },
    20: { name: 'Insignia Gamer',     icon: '👑', syntax: `.insignia { padding: 14px 26px; border-radius: 999px; border: 2px solid #fbbf24; }` },

    // Etapa 3: Flexbox y Grid
    21: { name: 'Fila Flex',          icon: '➡️', syntax: `.fila { display: flex; }` },
    22: { name: 'Respiración Gap',    icon: '🫧', syntax: `display: flex;\ngap: 14px;` },
    23: { name: 'Reparto Horizontal', icon: '⚖️', syntax: `justify-content: space-between;` },
    24: { name: 'Centro Vertical',    icon: '↕️', syntax: `align-items: center;` },
    25: { name: 'Columna Apilada',    icon: '⬇️', syntax: `flex-direction: column;` },
    26: { name: 'Malla Grid',         icon: '🔲', syntax: `display: grid;\ngrid-template-columns: repeat(3, 1fr);` },
    27: { name: 'Centro Total',       icon: '🎯', syntax: `display: grid;\nplace-items: center;` },
    28: { name: 'Sombra Profunda',    icon: '🌑', syntax: `box-shadow: 0 18px 40px rgba(34, 211, 238, 0.35);` },
    29: { name: 'Cristal Glass',      icon: '🪟', syntax: `background: rgba(255,255,255,0.08);\nbackdrop-filter: blur(10px);` },
    30: { name: 'Cabina de Nave',     icon: '👑', syntax: `.panel { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }` },

    // Etapa 4: Capas y Estados
    31: { name: 'Satélite Absoluto',  icon: '🛰️', syntax: `.padre { position: relative; }\n.badge { position: absolute; top: -8px; right: -8px; }` },
    32: { name: 'Orden de Capas',     icon: '📚', syntax: `z-index: 10;` },
    33: { name: 'Tijera Oculta',      icon: '✂️', syntax: `overflow: hidden;` },
    34: { name: 'Primer Hover',       icon: '👆', syntax: `.btn:hover { background: #f472b6; }` },
    35: { name: 'Clic Físico',        icon: '👇', syntax: `cursor: pointer;\n.btn:active { opacity: 0.8; }` },
    36: { name: 'Variable Mágica',    icon: '🧪', syntax: `:root { --neon: #22d3ee; }\n.caja { background: var(--neon); }` },
    37: { name: 'Adorno Fantasma',    icon: '👻', syntax: `.titulo::after { content: "⚡"; }` },
    38: { name: 'Filtro Luminoso',    icon: '✨', syntax: `filter: drop-shadow(0 0 14px #22d3ee);` },
    39: { name: 'Selector Heredado',  icon: '🎯', syntax: `.card:hover .icono { color: #fbbf24; }` },
    40: { name: 'Tarjeta Medalla',    icon: '👑', syntax: `.tarjeta { position: relative; overflow: hidden; }` },

    // Etapa 5 (ex 1): Transiciones
    41: { name: 'Viaje Suave',        icon: '🫧', syntax: `.caja {\n  transition: 0.4s;\n}\n.caja:hover {\n  transform: scale(1.2);\n}` },
    42: { name: 'Reloj Emocional',    icon: '⏱️', syntax: `.rapida { transition: 0.12s; }\n.lenta  { transition: 2s; }` },
    43: { name: 'Curva de Carácter',  icon: '📈', syntax: `transition: transform 0.6s ease-out;` },
    44: { name: 'Física Gelatina',    icon: '🍮', syntax: `transition: transform 0.5s cubic-bezier(0.68, -0.55, 0.27, 1.55);` },
    45: { name: 'Ritmos Separados',   icon: '🎛️', syntax: `transition: background 0.15s ease, transform 0.7s ease-out;` },
    46: { name: 'Efecto Dominó',      icon: '🁢', syntax: `.item:nth-child(2) { transition-delay: 0.1s; }` },
    47: { name: 'Pulso Táctil',       icon: '👆', syntax: `.btn:active { transform: scale(0.92); }` },
    48: { name: 'Eco del Padre',      icon: '🪩', syntax: `.card:hover .icono { transform: translateY(-8px) rotate(12deg); }` },
    49: { name: 'Trazo Fantasma',     icon: '👻', syntax: `.link::after { content: ""; transform: scaleX(0); transition: transform 0.3s; }` },
    50: { name: 'Botón Legendario',   icon: '👑', syntax: `.pro { transition: transform 0.35s cubic-bezier(.34,1.56,.64,1); }` },

    // Etapa 6 (ex 2): Transform y 3D
    51: { name: 'Desliz GPU',         icon: '🛸', syntax: `transform: translateX(120px) translateY(-20px);` },
    52: { name: 'Lente Sin Empujar',  icon: '🔍', syntax: `transform: scale(1.25);` },
    53: { name: 'Eje Rotatorio',      icon: '🌀', syntax: `transform: rotate(180deg);` },
    54: { name: 'Inclinación Turbo',  icon: '⚡', syntax: `transform: skewX(-16deg);` },
    55: { name: 'Bisagra Secreta',    icon: '🚪', syntax: `transform-origin: left center;\ntransform: rotateY(-70deg);` },
    56: { name: 'Orden Sagrado',      icon: '🧭', syntax: `transform: translateX(80px) rotate(45deg);` },
    57: { name: 'Cámara 3D',          icon: '🎥', syntax: `.escena { perspective: 700px; }` },
    58: { name: 'Moneda Bifaz',       icon: '🪙', syntax: `.cara { backface-visibility: hidden; }\n.card.flip { transform: rotateY(180deg); }` },
    59: { name: 'Cubo Profundo',      icon: '🧊', syntax: `.cubo { transform-style: preserve-3d; }\n.frente { transform: translateZ(60px); }` },
    60: { name: 'Tarjeta Holográfica',icon: '👑', syntax: `.escena { perspective: 900px; }\n.capa { transform: translateZ(40px); }` },

    // Etapa 7 (ex 3): Keyframes
    61: { name: 'Motor Keyframes',    icon: '👻', syntax: `@keyframes flotar {\n  0%,100% { transform: translateY(0); }\n  50% { transform: translateY(-20px); }\n}` },
    62: { name: 'Latido Vital',       icon: '💓', syntax: `@keyframes latir { 0%,100% { transform: scale(1); } 25% { transform: scale(1.25); } }` },
    63: { name: 'Ida y Vuelta',       icon: '🏓', syntax: `animation: viajar 1.4s infinite alternate ease-in-out;` },
    64: { name: 'Ancla Final',        icon: '⚓', syntax: `animation: entrar 0.7s ease forwards;` },
    65: { name: 'Trío Rítmico',       icon: '⏳', syntax: `.dot:nth-child(2) { animation-delay: 0.15s; }` },
    66: { name: 'Pasos de Cine',      icon: '⌨️', syntax: `animation: teclear 2s steps(14) forwards;` },
    67: { name: 'Doble Motor',        icon: '⚙️', syntax: `animation: flotar 2s infinite, girar 4s linear infinite;` },
    68: { name: 'Pausa Temporal',     icon: '⏸️', syntax: `.disco:hover { animation-play-state: paused; }` },
    69: { name: 'Índice Mágico',      icon: '📶', syntax: `animation-delay: calc(var(--i) * 0.1s);` },
    70: { name: 'Cosmos Vivo',        icon: '🚀', syntax: `.cohete { animation: despegar 2s infinite alternate; }` },

    // Etapa 8 (ex 4): SVG
    71: { name: 'Tinta Vectorial',    icon: '🎨', syntax: `svg path { fill: none; stroke: #22d3ee; stroke-width: 4; }` },
    72: { name: 'Línea Cortada',      icon: '🔦', syntax: `stroke-dasharray: 12 8;` },
    73: { name: 'Lápiz Fantasma',     icon: '🖋️', syntax: `stroke-dasharray: 300;\nstroke-dashoffset: 300;` },
    74: { name: 'Check Aprobado',     icon: '✅', syntax: `@keyframes dibujar { to { stroke-dashoffset: 0; } }` },
    75: { name: 'Pivote SVG',         icon: '⚙️', syntax: `transform-box: fill-box;\ntransform-origin: center;` },
    76: { name: 'Neón Líquido',       icon: '🌈', syntax: `stroke-dashoffset: -100;` },
    77: { name: 'Anillo de Progreso', icon: '⭕', syntax: `stroke-dashoffset: calc(283 * (1 - var(--pct)));` },
    78: { name: 'Morfosis CSS',       icon: '🦋', syntax: `path { transition: d 0.4s ease; }` },
    79: { name: 'Riel SMIL',          icon: '🛰️', syntax: `<animateMotion dur="3s" repeatCount="indefinite"><mpath href="#ruta" /></animateMotion>` },
    80: { name: 'Emblema Vivo',       icon: '👑', syntax: `animation: trazar 1.4s forwards, rellenar 0.5s 1.2s forwards;` },

    // Etapa 9: JS Cero Absoluto
    81: { name: 'Caja de Memoria',    icon: '📦', syntax: `const nombre = 'Lab';\nlet puntos = 10;` },
    82: { name: 'Contador Vivo',      icon: '➕', syntax: `puntos = puntos + 1;` },
    83: { name: 'Plantilla Mágica',   icon: '💬', syntax: `const msg = \`Nivel \${nivel}\`;` },
    84: { name: 'Bifurcación If',     icon: '🔀', syntax: `if (energia > 50) { estado = 'Fuerte'; } else { estado = 'Débil'; }` },
    85: { name: 'Poder Función',      icon: '⚡', syntax: `function saludar() {\n  return '¡Hola!';\n}` },
    86: { name: 'Receta Parámetros',  icon: '🧪', syntax: `function sumar(a, b) { return a + b; }` },
    87: { name: 'Lista Array',        icon: '📚', syntax: `const armas = ['Láser', 'Escudo', 'Turbo'];` },
    88: { name: 'Bucle ForEach',      icon: '🔁', syntax: `items.forEach(item => console.log(item));` },
    89: { name: 'Ficha Objeto',       icon: '🪪', syntax: `const heroe = { nombre: 'Nova', nivel: 5 };` },
    90: { name: 'Escuadrón JS',       icon: '👑', syntax: `escuadron.forEach(h => { /* render */ });` },

    // Etapa 10: DOM y Eventos
    91: { name: 'Radar Selector',     icon: '🎯', syntax: `const titulo = document.querySelector('h1');` },
    92: { name: 'Escritor DOM',       icon: '✍️', syntax: `titulo.textContent = '¡Conectado!';` },
    93: { name: 'Pincel JS',          icon: '🎨', syntax: `caja.style.background = '#22d3ee';` },
    94: { name: 'Oreja de Clic',      icon: '👂', syntax: `btn.addEventListener('click', () => { ... });` },
    95: { name: 'Sensor de Mouse',    icon: '🖱️', syntax: `zona.addEventListener('mouseenter', ...);` },
    96: { name: 'Lector de Teclado',  icon: '⌨️', syntax: `input.addEventListener('input', e => salida.textContent = e.target.value);` },
    97: { name: 'Fábrica DOM',        icon: '🏗️', syntax: `const li = document.createElement('li');\nlista.appendChild(li);` },
    98: { name: 'Rayo Destructor',    icon: '💥', syntax: `elemento.remove();` },
    99: { name: 'Reloj Temporal',     icon: '⏱️', syntax: `setInterval(() => { segundos++; }, 1000);` },
    100:{ name: 'Atrapa el Blanco',   icon: '👑', syntax: `objetivo.addEventListener('click', sumarPunto);` },

    // Etapa 11 (ex 5): JS + CSS
    101:{ name: 'Cable Directo',      icon: '🔌', syntax: `btn.addEventListener('click', () => { caja.style.transform = 'scale(1.3)'; });` },
    102:{ name: 'Disparo de Clase',   icon: '🚀', syntax: `el.classList.add('activo');` },
    103:{ name: 'Interruptor Toggle', icon: '💡', syntax: `tarjeta.classList.toggle('girar');` },
    104:{ name: 'Pulso de Teclado',   icon: '🎮', syntax: `window.addEventListener('keydown', e => { if (e.key === 'ArrowRight') x += 20; });` },
    105:{ name: 'Relevo de Escena',   icon: '🏃', syntax: `el.addEventListener('transitionend', () => { ... });` },
    106:{ name: 'Reseteo Reflow',     icon: '♻️', syntax: `el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop');` },
    107:{ name: 'Puente CSS-JS',      icon: '🌉', syntax: `el.style.setProperty('--fuerza', valor);` },
    108:{ name: 'Ola con Tiempo',     icon: '🌊', syntax: `items.forEach((el, i) => setTimeout(() => el.classList.add('on'), i * 80));` },
    109:{ name: 'Motor WAAPI',        icon: '⚙️', syntax: `el.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.4)' }], { duration: 400 });` },
    110:{ name: 'Menú Metamórfico',   icon: '👑', syntax: `btn.addEventListener('click', () => menu.classList.toggle('abierto'));` },

    // Etapa 12 (ex 6): Física Real
    111:{ name: 'Radar del Mouse',    icon: '🔦', syntax: `window.addEventListener('mousemove', e => root.style.setProperty('--x', e.clientX + 'px'));` },
    112:{ name: 'Latido 60 FPS',      icon: '🎞️', syntax: `function loop() { requestAnimationFrame(loop); }` },
    113:{ name: 'Rebote de Pared',    icon: '🏀', syntax: `x += vx; if (x > max || x < 0) vx *= -1;` },
    114:{ name: 'Gravedad Real',      icon: '🍎', syntax: `vy += 0.5; y += vy; if (y > suelo) { y = suelo; vy *= -0.78; }` },
    115:{ name: 'Suavizado Lerp',     icon: '🧲', syntax: `x += (targetX - x) * 0.12;` },
    116:{ name: 'Lanzamiento Pointer',icon: '🏒', syntax: `el.addEventListener('pointermove', ...); vx *= 0.96;` },
    117:{ name: 'Resorte Vivo',       icon: '🌀', syntax: `vel = (vel + (target - pos) * 0.15) * 0.82; pos += vel;` },
    118:{ name: 'Barra de Lectura',   icon: '📜', syntax: `const p = window.scrollY / (docH - winH);` },
    119:{ name: 'Ojo de Scroll',      icon: '👁️', syntax: `new IntersectionObserver(entries => entries.forEach(...));` },
    120:{ name: 'Tarjeta Tilt 3D',    icon: '👑', syntax: `card.style.transform = \`rotateX(\${rx}deg) rotateY(\${ry}deg)\`;` },

    // Etapa 13 (ex 7): Canvas
    121:{ name: 'Pincel Canvas',      icon: '🪐', syntax: `ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();` },
    122:{ name: 'Lienzo Limpio',      icon: '🧽', syntax: `ctx.clearRect(0, 0, canvas.width, canvas.height);` },
    123:{ name: 'Enjambre Array',     icon: '✨', syntax: `particulas.forEach(p => { p.x += p.vx; dibujar(p); });` },
    124:{ name: 'Vida y Fade',        icon: '🕯️', syntax: `p.vida -= 0.02; ctx.globalAlpha = p.vida;` },
    125:{ name: 'Explosión Click',    icon: '🎉', syntax: `canvas.addEventListener('click', e => crearExplosion(e.offsetX, e.offsetY));` },
    126:{ name: 'Estela Fantasma',    icon: '☄️', syntax: `ctx.fillStyle = 'rgba(17,19,26,0.18)'; ctx.fillRect(0, 0, w, h);` },
    127:{ name: 'Campo Repulsor',     icon: '🛡️', syntax: `const dist = Math.hypot(dx, dy); if (dist < 100) { /* empujar */ }` },
    128:{ name: 'Red Constelación',   icon: '🕸️', syntax: `if (dist < 110) { ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke(); }` },
    129:{ name: 'Onda Trigonométrica',icon: '🌊', syntax: `x = cx + Math.cos(ang) * radio; y = cy + Math.sin(ang) * radio;` },
    130:{ name: 'Pirotecnia Total',   icon: '🎆', syntax: `// cohete sube con gravedad y explota en chispas con estela` },

    // Etapa 16 (ex 8): anime.js
    151:{ name: 'Hechizo Anime',      icon: '🪄', syntax: `anime.animate('.caja', { x: 180, rotate: 360, duration: 900 });` },
    152:{ name: 'Muelle Elástico',    icon: '🏹', syntax: `anime.animate('.caja', { scale: 1.4, ease: 'outElastic(1, .5)' });` },
    153:{ name: 'Péndulo Infinito',   icon: '⏳', syntax: `anime.animate('.el', { rotate: [-25, 25], loop: true, alternate: true });` },
    154:{ name: 'Ola Stagger',        icon: '🌊', syntax: `anime.animate('.barra', { scaleY: [0.3, 1.5], delay: anime.stagger(80) });` },
    155:{ name: 'Matriz Expansiva',   icon: '💠', syntax: `delay: anime.stagger(60, { grid: [6, 6], from: 'center' })` },
    156:{ name: 'Ruta Keyframes',     icon: '🗺️', syntax: `anime.animate('.el', { keyframes: [{ x: 100 }, { y: 80 }, { x: 0, y: 0 }] });` },
    157:{ name: 'Timeline Anime',     icon: '🎼', syntax: `anime.createTimeline({ loop: true }).add('.a', { x: 120 }).add('.b', { y: 60 }, '-=200');` },
    158:{ name: 'Mando Temporal',     icon: '🎚️', syntax: `tl.pause(); tl.seek(tl.duration * progreso);` },
    159:{ name: 'Trazo y Mutación',   icon: '🖋️', syntax: `anime.animate(anime.svg.createDrawable('path'), { draw: '0 1' });` },
    160:{ name: 'Intro Cinemática',   icon: '👑', syntax: `const { chars } = anime.splitText('.titulo', { chars: true });` },

    // Etapa 17 (ex 9): GSAP
    161:{ name: 'Batuta GSAP',        icon: '🎬', syntax: `gsap.to('.caja', { x: 180, rotation: 180, duration: 1 });` },
    162:{ name: 'Entrada Desde Nada', icon: '✨', syntax: `gsap.from('.card', { y: 40, opacity: 0, duration: 0.7 });` },
    163:{ name: 'Rebote Maestro',     icon: '🏀', syntax: `gsap.to('.bola', { y: 140, ease: 'bounce.out', duration: 1.1 });` },
    164:{ name: 'Ola de Estadio',     icon: '🏟️', syntax: `gsap.from('.item', { scale: 0, stagger: 0.08, ease: 'back.out(1.7)' });` },
    165:{ name: 'Eco Yoyo',           icon: '🪀', syntax: `gsap.to('.pulso', { scale: 1.3, repeat: -1, yoyo: true });` },
    166:{ name: 'Orquesta Timeline',  icon: '🎼', syntax: `const tl = gsap.timeline(); tl.from('.a', { x: -60 }).from('.b', { y: 40 });` },
    167:{ name: 'Solape Preciso',     icon: '⚡', syntax: `tl.to('.a', { x: 100 }).to('.b', { scale: 1.2 }, '<');` },
    168:{ name: 'Control Total',      icon: '⏯️', syntax: `tl.play(); tl.pause(); tl.reverse();` },
    169:{ name: 'Imán QuickTo',       icon: '🧲', syntax: `const xTo = gsap.quickTo('.cursor', 'x', { duration: 0.35, ease: 'power3' });` },
    170:{ name: 'Hero de Cine',       icon: '👑', syntax: `gsap.timeline().from('.titulo', { y: 30, opacity: 0 }).from('.cta', { scale: 0.8 }, '-=0.2');` },

    // Etapa 18 (ex 10): GSAP Pro
    171:{ name: 'Despertar Scroll',   icon: '📜', syntax: `gsap.from('.card', { opacity: 0, scrollTrigger: '.card' });` },
    172:{ name: 'Dedo en el Tiempo',  icon: '🎛️', syntax: `scrollTrigger: { trigger: '.escena', scrub: true }` },
    173:{ name: 'Escenario Fijo Pin', icon: '📌', syntax: `scrollTrigger: { trigger: '.panel', pin: true, scrub: 1 }` },
    174:{ name: 'Chispas de Texto',   icon: '🔤', syntax: `const split = SplitText.create('.titulo', { type: 'chars' });` },
    175:{ name: 'Arrastre e Inercia', icon: '🖐️', syntax: `Draggable.create('.ficha', { inertia: true, bounds: '.mesa' });` },
    176:{ name: 'Magia Flip',         icon: '🔀', syntax: `const st = Flip.getState('.item'); Flip.from(st, { duration: 0.6 });` },
    177:{ name: 'Riel Curvo',         icon: '🎢', syntax: `gsap.to('.nave', { motionPath: { path: '#ruta', autoRotate: true } });` },
    178:{ name: 'Vector Supremo',     icon: '🪄', syntax: `gsap.from('#trazo', { drawSVG: 0 }); gsap.to('#forma', { morphSVG: '#meta' });` },
    179:{ name: 'Animación 60FPS',    icon: '💚', syntax: `gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => { ... });` },
    180:{ name: 'Scroll Story Pro',   icon: '👑', syntax: `// ScrollTrigger + pin + SplitText + Timeline` },
    200:{ name: 'Maestría Total',     icon: '🏆', syntax: `// Experiencia completa combinando todo el laboratorio` },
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
      const name = c.name || lv.title.replace(/^JEFE(?:\s+FINAL)?:\s*/i, '');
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
