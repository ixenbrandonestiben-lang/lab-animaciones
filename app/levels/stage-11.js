// Etapa 11 · El Cerebro y los Reflejos (JS + CSS) — niveles 101-110
LAB.addLevels([
  {
    id: 101,
    stage: 11,
    title: 'El primer reflejo: click + estilo',
    hook: '¿Puedes encender un reactor nuclear con una sola línea de JavaScript?',
    concept: [
      'Hasta ahora solo usabas <code>:hover</code>. Pero CSS no sabe si hiciste clic en otro botón ni qué pasó antes.',
      '<b>JavaScript es el cerebro</b>: busca un elemento con <code>document.querySelector()</code>, escucha un <code>click</code> y le cambia el <code>.style</code>. CSS solo hace la transición suave.'
    ],
    analogy: 'JavaScript es tu dedo apretando el interruptor; CSS es la lámpara que se enciende poco a poco.',
    observe: [
      'Mira el núcleo dorado latiendo suavemente en el centro.',
      'Haz clic en el botón "⚡ Sobrecargar": todavía no pasa nada porque el cable de JS no está conectado.'
    ],
    mission: 'Conecta el botón con <code>addEventListener("click", ...)</code> para que al hacer clic cambie el <code>transform</code> y el <code>background</code> de <code>.nucleo</code>.',
    steps: [
      'El código ya tiene seleccionados <code>btn</code> y <code>nucleo</code> con <code>querySelector</code>.',
      'Agrega <code>btn.addEventListener(\'click\', () => { ... })</code>.',
      'Dentro, cambia <code>nucleo.style.transform = \'scale(1.35) rotate(180deg)\'</code> y <code>nucleo.style.background = \'#22d3ee\'</code>.'
    ],
    checks: [
      { in: 'js', re: 'addEventListener\\s*\\(\\s*[\'"`]click[\'"`]', hint: 'Escucha el evento click con addEventListener("click", ...)' },
      { in: 'js', re: '\\.style\\.(transform|background|boxShadow|filter)\\s*=', hint: 'Modifica una propiedad en nucleo.style (como transform o background)' }
    ],
    challenges: [
      'Cambia también <code>nucleo.style.boxShadow</code> por un resplandor gigante cian.',
      'Haz que el texto del botón cambie a <code>"⚡ ¡ACTIVO!"</code> usando <code>btn.textContent</code>.',
      'Agrega un segundo clic que lo devuelva al tamaño original con una variable booleana.'
    ],
    goldenRule: 'JavaScript decide CUÁNDO ocurre el cambio; CSS decide CÓMO de suave se ve.',
    libs: [],
    html: `<div class="escena">
  <div class="nucleo">⚡</div>
  <button class="btn">⚡ Sobrecargar</button>
</div>`,
    css: `.escena {
  display: grid;
  place-items: center;
  gap: 28px;
}
.nucleo {
  width: 110px;
  height: 110px;
  border-radius: 28px;
  display: grid;
  place-items: center;
  font-size: 42px;
  background: linear-gradient(135deg, #fbbf24, #f97316);
  box-shadow: 0 0 32px rgba(251, 191, 36, 0.45);
  transition: transform 0.55s cubic-bezier(0.34, 1.56, 0.64, 1),
              background 0.4s ease,
              box-shadow 0.4s ease;
}
.btn {
  padding: 12px 24px;
  border: 0;
  border-radius: 999px;
  background: #fbbf24;
  color: #11131a;
  font-weight: 800;
  font-size: 15px;
  cursor: pointer;
  transition: transform 0.15s ease;
}
.btn:active {
  transform: scale(0.94);
}`,
    js: `const nucleo = document.querySelector('.nucleo');
const btn = document.querySelector('.btn');

// Conecta aquí el click del botón para transformar .nucleo
`,
    solution: {
      js: `const nucleo = document.querySelector('.nucleo');
const btn = document.querySelector('.btn');

btn.addEventListener('click', () => {
  nucleo.style.transform = 'scale(1.35) rotate(180deg)';
  nucleo.style.background = 'linear-gradient(135deg, #22d3ee, #6366f1)';
  nucleo.style.boxShadow = '0 0 55px rgba(34, 211, 238, 0.85)';
  btn.textContent = '⚡ ¡SOBRECARGADO!';
});`
    }
  },

  {
    id: 102,
    stage: 11,
    title: 'Dispara el cohete: classList.add',
    hook: '¿Por qué escribir 5 líneas de .style cuando una sola clase lo hace todo?',
    concept: [
      'Cambiar estilos uno por uno en JS ensucia el código muy rápido.',
      'El truco profesional: diseñas el estado final en CSS dentro de una clase (como <code>.despegar</code>) y desde JS solo la pegas con <code>classList.add()</code>.'
    ],
    analogy: 'En vez de vestir a un actor prenda por prenda en escena, le pones el disfraz completo de un solo golpe.',
    observe: [
      'Mira la pestaña CSS: la clase <code>.cohete.despegar</code> ya existe y tiene toda la animación preparada.',
      'Haz clic en "🚀 Despegar": la consola avisa, pero el cohete sigue en tierra.'
    ],
    mission: 'Dentro del evento <code>click</code>, agrega la clase <code>despegar</code> al cohete usando <code>cohete.classList.add("despegar")</code>.',
    steps: [
      'Ubica el <code>btn.addEventListener(\'click\', ...)</code> en el archivo JS.',
      'Escribe <code>cohete.classList.add(\'despegar\')</code> dentro de las llaves.',
      'Presiona el botón y mira el despegue.'
    ],
    checks: [
      { in: 'js', re: 'classList\\.add\\s*\\(\\s*[\'"`]despegar[\'"`]\\s*\\)', hint: 'Agrega la clase "despegar" con cohete.classList.add("despegar")' }
    ],
    challenges: [
      'Agrega también la clase <code>encendida</code> a <code>.plataforma</code> para que brille el fuego al despegar.',
      'Cambia la curva en CSS por <code>cubic-bezier(0.55, 0.06, 0.68, 0.19)</code> para que acelere como un cohete real.',
      'Agrega un botón "Aterrizar" que use <code>classList.remove("despegar")</code>.'
    ],
    goldenRule: 'Deja los estilos en CSS y usa JS solo para poner o quitar clases.',
    libs: [],
    html: `<div class="escena">
  <div class="cielo">
    <div class="cohete">🚀</div>
    <div class="plataforma"></div>
  </div>
  <button class="btn">🚀 Despegar</button>
</div>`,
    css: `.escena {
  display: grid;
  place-items: center;
  gap: 20px;
}
.cielo {
  width: 280px;
  height: 280px;
  border-radius: 24px;
  background: radial-gradient(circle at 50% 85%, #1e293b, #0b0e17 75%);
  border: 1px solid #2a3148;
  position: relative;
  overflow: hidden;
  display: grid;
  place-items: end center;
  padding-bottom: 24px;
}
.cohete {
  font-size: 56px;
  transform: translateY(0) rotate(-45deg);
  transition: transform 1.1s cubic-bezier(0.5, 0, 0.75, 0),
              filter 0.4s ease;
  z-index: 2;
}
.cohete.despegar {
  transform: translateY(-290px) rotate(-45deg) scale(1.15);
  filter: drop-shadow(0 18px 16px #fb923c);
}
.plataforma {
  position: absolute;
  bottom: 14px;
  width: 110px;
  height: 10px;
  border-radius: 999px;
  background: #334155;
  transition: background 0.3s, box-shadow 0.3s;
}
.plataforma.encendida {
  background: #fbbf24;
  box-shadow: 0 0 28px #fb923c;
}
.btn {
  padding: 12px 24px;
  border: 0;
  border-radius: 999px;
  background: #fbbf24;
  color: #11131a;
  font-weight: 800;
  cursor: pointer;
}`,
    js: `const cohete = document.querySelector('.cohete');
const plataforma = document.querySelector('.plataforma');
const btn = document.querySelector('.btn');

btn.addEventListener('click', () => {
  console.log('Motores listos...');
  // Agrega aquí la clase "despegar" al cohete
});`,
    solution: {
      js: `const cohete = document.querySelector('.cohete');
const plataforma = document.querySelector('.plataforma');
const btn = document.querySelector('.btn');

btn.addEventListener('click', () => {
  cohete.classList.add('despegar');
  plataforma.classList.add('encendida');
  btn.textContent = '✨ En órbita';
});`
    }
  },

  {
    id: 103,
    stage: 11,
    title: 'Ida y vuelta: classList.toggle',
    hook: 'Haz clic en la tarjeta: se voltea una vez… ¿y por qué ya no regresa?',
    concept: [
      '<code>classList.add()</code> solo pone la clase una vez. Si vuelves a hacer clic, la clase ya está ahí y no pasa nada.',
      '<code>classList.toggle()</code> es un interruptor inteligente: si la clase no existe la pone; si ya existe, la quita.'
    ],
    analogy: 'Como el botón de un bolígrafo: un clic saca la punta, otro clic la guarda.',
    observe: [
      'Haz clic en la tarjeta dorada para revelar el código secreto.',
      'Vuelve a hacer clic: está atascada en el reverso porque el código usa <code>add</code>.'
    ],
    mission: 'Cambia <code>classList.add("volteada")</code> por <code>classList.toggle("volteada")</code> para que la tarjeta gire 180° ida y vuelta en cada clic.',
    steps: [
      'Mira la línea dentro del <code>click</code> en JS.',
      'Reemplaza <code>add</code> por <code>toggle</code>.',
      'Haz varios clics seguidos sobre la tarjeta para comprobarlo.'
    ],
    checks: [
      { in: 'js', re: 'classList\\.toggle\\s*\\(\\s*[\'"`]volteada[\'"`]\\s*\\)', hint: 'Usa tarjeta.classList.toggle("volteada") en lugar de add' }
    ],
    challenges: [
      'Cambia <code>rotateY(180deg)</code> en CSS por <code>rotateX(180deg)</code> para voltearla en vertical.',
      'Agrega un contador de vueltas en el reverso cada vez que se gira.',
      'Haz que también gire cuando presionas la tecla Espacio.'
    ],
    goldenRule: 'Siempre que algo tenga estado abierto/cerrado o encendido/apagado, usa classList.toggle.',
    libs: [],
    html: `<div class="escena">
  <div class="tarjeta">
    <div class="cara frente">
      <span class="badge">TOCA PARA VOLTEAR</span>
      <strong>❓</strong>
      <small>Tarjeta Secreta</small>
    </div>
    <div class="cara reverso">
      <span class="badge">DESBLOQUEADO</span>
      <strong>🏆</strong>
      <small>CLAVE: LAB-43</small>
    </div>
  </div>
</div>`,
    css: `.escena {
  perspective: 900px;
}
.tarjeta {
  width: 210px;
  height: 280px;
  position: relative;
  transform-style: preserve-3d;
  transition: transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1);
  cursor: pointer;
}
.tarjeta.volteada {
  transform: rotateY(180deg);
}
.cara {
  position: absolute;
  inset: 0;
  border-radius: 22px;
  backface-visibility: hidden;
  display: grid;
  place-items: center;
  align-content: center;
  gap: 14px;
  padding: 20px;
  border: 2px solid rgba(255, 255, 255, 0.14);
  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.45);
}
.frente {
  background: linear-gradient(145deg, #1e293b, #0f172a);
}
.reverso {
  background: linear-gradient(145deg, #fbbf24, #ea580c);
  color: #11131a;
  transform: rotateY(180deg);
}
.cara strong {
  font-size: 62px;
}
.badge {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.1em;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
}
.reverso .badge {
  background: rgba(17, 19, 26, 0.18);
}`,
    js: `const tarjeta = document.querySelector('.tarjeta');

tarjeta.addEventListener('click', () => {
  // Esto solo funciona una vez... cámbialo por toggle
  tarjeta.classList.add('volteada');
});`,
    solution: {
      js: `const tarjeta = document.querySelector('.tarjeta');

tarjeta.addEventListener('click', () => {
  tarjeta.classList.toggle('volteada');
});`
    }
  },

  {
    id: 104,
    stage: 11,
    title: 'Controla al héroe con el teclado',
    hook: '¿Cuántas líneas hacen falta para convertir una web en un videojuego?',
    concept: [
      'Con <code>window.addEventListener("keydown", e => ...)</code> tu página siente cada tecla que presionas.',
      '<code>e.key</code> te dice exactamente cuál tecla fue: <code>"ArrowRight"</code>, <code>"ArrowLeft"</code>, <code>"ArrowUp"</code> o <code>"ArrowDown"</code>. Solo sumas o restas a <code>x</code> e <code>y</code>.'
    ],
    analogy: 'Es el control de una consola: cada flecha manda una orden de pasos al personaje.',
    observe: [
      'Mira la arena espacial: puedes hacer clic en el botón "Paso →" para ver cómo se mueve el robot.',
      'Ahora presiona las flechas de tu teclado: todavía no obedecen.'
    ],
    mission: 'Agrega <code>window.addEventListener("keydown", ...)</code> para mover al personaje con las flechas (<code>ArrowRight</code>, <code>ArrowLeft</code>, <code>ArrowUp</code>, <code>ArrowDown</code>) llamando a <code>dibujar()</code>.',
    steps: [
      'Haz clic dentro de la vista previa antes de probar el teclado (para darle foco).',
      'Escucha <code>keydown</code> en <code>window</code>.',
      'Si <code>e.key === "ArrowRight"</code> suma <code>paso</code> a <code>x</code> (y lo mismo para las demás flechas), luego llama a <code>dibujar()</code>.'
    ],
    checks: [
      { in: 'js', re: 'addEventListener\\s*\\(\\s*[\'"`]keydown[\'"`]', hint: 'Escucha el teclado con window.addEventListener("keydown", ...)' },
      { in: 'js', re: 'Arrow(Right|Left|Up|Down)', hint: 'Comprueba e.key con las flechas (ej. "ArrowRight", "ArrowUp")' }
    ],
    challenges: [
      'Agrega límites con <code>Math.max</code> y <code>Math.min</code> para que el robot no se salga de la arena.',
      'Haz que la tecla <code>" "</code> (Espacio) le dé un salto con <code>scale(1.4)</code>.',
      'Voltea al robot horizontalmente (<code>scaleX(-1)</code>) cuando camina hacia la izquierda.'
    ],
    goldenRule: 'Guarda la posición en variables (x, y) y actualiza el transform cada vez que cambien.',
    libs: [],
    html: `<div class="arena" tabindex="0">
  <div class="hud">Haz clic aquí y usa las flechas ⬆️⬇️⬅️➡️</div>
  <div class="heroe">🤖</div>
  <button class="demo-btn">Paso →</button>
</div>`,
    css: `.arena {
  width: 460px;
  height: 320px;
  border-radius: 20px;
  position: relative;
  overflow: hidden;
  outline: none;
  background:
    linear-gradient(rgba(251, 191, 36, 0.07) 1px, transparent 1px) 0 0 / 32px 32px,
    linear-gradient(90deg, rgba(251, 191, 36, 0.07) 1px, transparent 1px) 0 0 / 32px 32px,
    #0b0e17;
  border: 2px solid #2a3148;
  display: grid;
  place-items: center;
}
.arena:focus {
  border-color: #fbbf24;
  box-shadow: 0 0 24px rgba(251, 191, 36, 0.2);
}
.hud {
  position: absolute;
  top: 12px;
  font-size: 12px;
  color: #94a3b8;
  background: rgba(15, 23, 42, 0.8);
  padding: 5px 12px;
  border-radius: 999px;
}
.heroe {
  font-size: 46px;
  filter: drop-shadow(0 0 14px rgba(251, 191, 36, 0.6));
  transition: transform 0.14s cubic-bezier(0.22, 1, 0.36, 1);
}
.demo-btn {
  position: absolute;
  bottom: 12px;
  right: 12px;
  padding: 7px 14px;
  border: 0;
  border-radius: 10px;
  background: #fbbf24;
  color: #11131a;
  font-weight: 800;
  cursor: pointer;
}`,
    js: `const arena = document.querySelector('.arena');
const heroe = document.querySelector('.heroe');
const demoBtn = document.querySelector('.demo-btn');

let x = 0;
let y = 0;
const paso = 32;

function dibujar() {
  heroe.style.transform = \`translate(\${x}px, \${y}px)\`;
}

arena.addEventListener('click', () => arena.focus());
demoBtn.addEventListener('click', () => {
  x = x > 140 ? -140 : x + paso;
  dibujar();
});

// Escucha aquí el teclado en window para mover al héroe con las flechas
`,
    solution: {
      js: `const arena = document.querySelector('.arena');
const heroe = document.querySelector('.heroe');
const demoBtn = document.querySelector('.demo-btn');

let x = 0;
let y = 0;
const paso = 32;

function dibujar() {
  x = Math.max(-190, Math.min(190, x));
  y = Math.max(-110, Math.min(110, y));
  heroe.style.transform = \`translate(\${x}px, \${y}px)\`;
}

arena.addEventListener('click', () => arena.focus());
demoBtn.addEventListener('click', () => {
  x += paso;
  dibujar();
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') x += paso;
  else if (e.key === 'ArrowLeft') x -= paso;
  else if (e.key === 'ArrowUp') y -= paso;
  else if (e.key === 'ArrowDown') y += paso;
  else return;
  e.preventDefault();
  dibujar();
});`
    }
  },

  {
    id: 105,
    stage: 11,
    title: 'Encadenar escenas: transitionend',
    hook: '¿Cómo sabes el instante EXACTO en que terminó una animación sin adivinar milisegundos?',
    concept: [
      'Adivinar tiempos con <code>setTimeout</code> falla en cuanto cambias la duración en CSS.',
      'El navegador te avisa solo: el evento <code>transitionend</code> (y <code>animationend</code> para keyframes) se dispara justo cuando termina el movimiento.'
    ],
    analogy: 'Es una carrera de relevos: el segundo corredor sale justo cuando le entregan el bastón, no mirando el reloj.',
    observe: [
      'Haz clic en "🔓 Abrir cápsula". La compuerta se desliza y el texto dice "Abriendo...".',
      'Fíjate que el tesoro nunca aparece porque nadie está avisando cuándo terminó de abrirse.'
    ],
    mission: 'Escucha <code>transitionend</code> en <code>compuerta</code> para agregar la clase <code>visible</code> a <code>premio</code> justo al terminar.',
    steps: [
      'Agrega <code>compuerta.addEventListener(\'transitionend\', () => { ... })</code>.',
      'Dentro, escribe <code>premio.classList.add(\'visible\')</code>.',
      'Opcional: cambia <code>estado.textContent = "¡Tesoro revelado!"</code>.'
    ],
    checks: [
      { in: 'js', re: 'addEventListener\\s*\\(\\s*[\'"`](transitionend|animationend)[\'"`]', hint: 'Escucha transitionend (o animationend) con addEventListener' },
      { in: 'js', re: 'premio\\.classList\\.add\\s*\\(\\s*[\'"`]visible[\'"`]\\s*\\)', hint: 'Agrega la clase "visible" a premio cuando termine la transición' }
    ],
    challenges: [
      'Cambia la duración de <code>.compuerta</code> en CSS a <code>1.8s</code>: ¡el premio sigue saliendo en el instante exacto!',
      'Haz que al volver a pulsar el botón se cierre todo y se reinicie el texto.',
      'Agrega una tercera fase: cuando <code>premio</code> termine su transición, cambia el color del borde de la cápsula.'
    ],
    goldenRule: 'No adivines cuándo termina una transición: escucha transitionend y deja que el navegador te avise.',
    libs: [],
    html: `<div class="escena">
  <div class="capsula">
    <div class="premio">💎</div>
    <div class="compuerta">🔒</div>
  </div>
  <p class="estado">Cápsula sellada</p>
  <button class="btn">🔓 Abrir cápsula</button>
</div>`,
    css: `.escena {
  display: grid;
  place-items: center;
  gap: 16px;
}
.capsula {
  width: 170px;
  height: 170px;
  border-radius: 26px;
  background: radial-gradient(circle, #1e293b, #0b0e17);
  border: 2px solid #334155;
  position: relative;
  overflow: hidden;
  display: grid;
  place-items: center;
}
.compuerta {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, #334155, #1e293b);
  display: grid;
  place-items: center;
  font-size: 46px;
  transition: transform 0.85s cubic-bezier(0.7, 0, 0.3, 1);
}
.compuerta.abierta {
  transform: translateY(-100%);
}
.premio {
  font-size: 64px;
  opacity: 0;
  transform: scale(0.3) rotate(-30deg);
  transition: transform 0.55s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.4s;
}
.premio.visible {
  opacity: 1;
  transform: scale(1) rotate(0deg);
  filter: drop-shadow(0 0 24px #38bdf8);
}
.estado {
  margin: 0;
  font-size: 14px;
  color: #fbbf24;
  font-weight: 600;
}
.btn {
  padding: 11px 22px;
  border: 0;
  border-radius: 999px;
  background: #fbbf24;
  color: #11131a;
  font-weight: 800;
  cursor: pointer;
}`,
    js: `const compuerta = document.querySelector('.compuerta');
const premio = document.querySelector('.premio');
const estado = document.querySelector('.estado');
const btn = document.querySelector('.btn');

btn.addEventListener('click', () => {
  estado.textContent = 'Abriendo compuerta...';
  compuerta.classList.add('abierta');
});

// Escucha 'transitionend' en compuerta para mostrar el premio
`,
    solution: {
      js: `const compuerta = document.querySelector('.compuerta');
const premio = document.querySelector('.premio');
const estado = document.querySelector('.estado');
const btn = document.querySelector('.btn');

btn.addEventListener('click', () => {
  estado.textContent = 'Abriendo compuerta...';
  compuerta.classList.add('abierta');
});

compuerta.addEventListener('transitionend', () => {
  premio.classList.add('visible');
  estado.textContent = '¡Tesoro revelado!';
});`
    }
  },

  {
    id: 106,
    stage: 11,
    title: 'El truco del reflow: reiniciar animación',
    hook: '¿Por qué tu animación funciona la primera vez… y luego muere para siempre?',
    concept: [
      'Si quitas y pones una clase en dos líneas seguidas, el navegador es "demasiado listo": las agrupa y piensa que nunca cambió nada.',
      'El truco secreto es leer <code>void elemento.offsetWidth;</code> en medio. Eso obliga al navegador a recalcular la pantalla (<b>reflow</b>) y reiniciar la animación desde cero.'
    ],
    analogy: 'Es como parpadear entre dos fotos: si no cierras los ojos un instante, no notas el corte.',
    observe: [
      'Haz clic en "💥 Golpear escudo": el primer golpe se sacude brutal.',
      'Haz clic una segunda y tercera vez: el contador sube, pero el escudo ni se inmuta.'
    ],
    mission: 'Antes de volver a agregar <code>golpe</code>, quítala con <code>escudo.classList.remove("golpe")</code> y fuerza el reflow leyendo <code>void escudo.offsetWidth;</code>.',
    steps: [
      'Dentro del <code>click</code>, antes de <code>classList.add(\'golpe\')</code>, escribe <code>escudo.classList.remove(\'golpe\')</code>.',
      'Justo en la línea siguiente escribe <code>void escudo.offsetWidth;</code>.',
      'Haz 5 clics seguidos rápido y disfruta el impacto repetible.'
    ],
    checks: [
      { in: 'js', re: 'classList\\.remove\\s*\\(\\s*[\'"`]golpe[\'"`]\\s*\\)', hint: 'Quita primero la clase "golpe" con escudo.classList.remove("golpe")' },
      { in: 'js', re: 'offsetWidth|offsetHeight|getBoundingClientRect\\s*\\(', hint: 'Fuerza el reflow leyendo escudo.offsetWidth entre remove y add' }
    ],
    challenges: [
      'Prueba comentar la línea de <code>offsetWidth</code> y verifica que vuelve a romperse.',
      'Haz que cada golpe muestre "+100" saltando o cambie el color del borde.',
      'Cambia la duración de <code>@keyframes sacudir</code> a <code>0.22s</code> para combos ultrarrápidos.'
    ],
    goldenRule: 'Quitar clase + leer offsetWidth + poner clase = animación CSS reiniciable infinitas veces.',
    libs: [],
    html: `<div class="escena">
  <div class="escudo">🛡️</div>
  <div class="cuenta">Golpes: <b>0</b></div>
  <button class="btn">💥 Golpear escudo</button>
</div>`,
    css: `.escena {
  display: grid;
  place-items: center;
  gap: 18px;
}
.escudo {
  width: 120px;
  height: 120px;
  border-radius: 30px;
  background: linear-gradient(145deg, #1e293b, #0f172a);
  border: 3px solid #fbbf24;
  display: grid;
  place-items: center;
  font-size: 56px;
  box-shadow: 0 0 30px rgba(251, 191, 36, 0.25);
}
.escudo.golpe {
  animation: sacudir 0.4s ease;
}
@keyframes sacudir {
  0%   { transform: translateX(0) scale(1); border-color: #ef4444; box-shadow: 0 0 42px #ef4444; }
  20%  { transform: translateX(-16px) rotate(-10deg) scale(0.92); }
  45%  { transform: translateX(14px) rotate(8deg) scale(1.06); }
  70%  { transform: translateX(-8px) rotate(-4deg); }
  100% { transform: translateX(0) rotate(0) scale(1); }
}
.cuenta {
  font-size: 14px;
  color: #94a3b8;
}
.cuenta b {
  color: #fbbf24;
}
.btn {
  padding: 12px 24px;
  border: 0;
  border-radius: 999px;
  background: #ef4444;
  color: #fff;
  font-weight: 800;
  cursor: pointer;
}`,
    js: `const escudo = document.querySelector('.escudo');
const num = document.querySelector('.cuenta b');
const btn = document.querySelector('.btn');
let golpes = 0;

btn.addEventListener('click', () => {
  golpes++;
  num.textContent = golpes;
  // Quita 'golpe' y fuerza reflow antes de volver a agregarla
  escudo.classList.add('golpe');
});`,
    solution: {
      js: `const escudo = document.querySelector('.escudo');
const num = document.querySelector('.cuenta b');
const btn = document.querySelector('.btn');
let golpes = 0;

btn.addEventListener('click', () => {
  golpes++;
  num.textContent = golpes;
  escudo.classList.remove('golpe');
  void escudo.offsetWidth;
  escudo.classList.add('golpe');
});`
    }
  },

  {
    id: 107,
    stage: 11,
    title: 'Puente directo: variables CSS desde JS',
    hook: '¿Y si un deslizador pudiera controlar el color y tamaño de toda una escena en tiempo real?',
    concept: [
      'Las variables CSS (como <code>--hue</code>) no son fijas: JavaScript puede actualizarlas al instante con <code>elemento.style.setProperty("--hue", valor)</code>.',
      'Así un solo dato de JS puede mover colores, sombras, bordes y rotaciones en CSS sin tocar ninguna clase.'
    ],
    analogy: 'Es una mesa de mezclas de DJ: mueves una perilla en JS y todos los instrumentos en CSS responden juntos.',
    observe: [
      'Arrastra el deslizador de abajo: el número en grados cambia en vivo.',
      'El anillo de plasma aún no cambia de color porque falta enviar el valor a la variable <code>--hue</code>.'
    ],
    mission: 'Dentro del evento <code>input</code> del slider, actualiza la variable CSS <code>--hue</code> usando <code>reactor.style.setProperty("--hue", slider.value)</code>.',
    steps: [
      'Busca <code>slider.addEventListener(\'input\', ...)</code> en el JS.',
      'Agrega <code>reactor.style.setProperty(\'--hue\', slider.value)</code>.',
      'Desliza de 0° a 360° y observa cómo cambian color, brillo y rotación.'
    ],
    checks: [
      { in: 'js', re: 'style\\.setProperty\\s*\\(\\s*[\'"`]--hue[\'"`]', hint: 'Usa .style.setProperty("--hue", slider.value) dentro del evento input' }
    ],
    challenges: [
      'Usa <code>--hue</code> también para rotar el anillo en CSS: <code>transform: rotate(calc(var(--hue) * 1deg))</code>.',
      'Agrega un segundo slider para controlar <code>--tamano</code> entre 0.6 y 1.5.',
      'Haz un botón "🎲 Aleatorio" que ponga un número al azar entre 0 y 360.'
    ],
    goldenRule: 'style.setProperty("--var", valor) es el cable de alta velocidad entre JavaScript y CSS.',
    libs: [],
    html: `<div class="escena">
  <div class="reactor">
    <div class="anillo"></div>
    <span class="valor">45°</span>
  </div>
  <input class="slider" type="range" min="0" max="360" value="45">
</div>`,
    css: `.escena {
  display: grid;
  place-items: center;
  gap: 28px;
}
.reactor {
  --hue: 45;
  width: 170px;
  height: 170px;
  border-radius: 50%;
  position: relative;
  display: grid;
  place-items: center;
  background: radial-gradient(circle, hsla(var(--hue), 95%, 60%, 0.25), #0b0e17 70%);
  box-shadow: 0 0 45px hsla(var(--hue), 95%, 55%, 0.45);
}
.anillo {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 6px solid transparent;
  border-top-color: hsl(var(--hue), 95%, 60%);
  border-right-color: hsl(calc(var(--hue) + 40), 95%, 60%);
  transform: rotate(calc(var(--hue) * 1deg));
}
.valor {
  font-size: 28px;
  font-weight: 800;
  color: hsl(var(--hue), 95%, 72%);
}
.slider {
  width: 240px;
  accent-color: #fbbf24;
  cursor: pointer;
}`,
    js: `const reactor = document.querySelector('.reactor');
const valor = document.querySelector('.valor');
const slider = document.querySelector('.slider');

slider.addEventListener('input', () => {
  valor.textContent = slider.value + '°';
  // Actualiza aquí la variable CSS --hue en reactor
});`,
    solution: {
      js: `const reactor = document.querySelector('.reactor');
const valor = document.querySelector('.valor');
const slider = document.querySelector('.slider');

slider.addEventListener('input', () => {
  valor.textContent = slider.value + '°';
  reactor.style.setProperty('--hue', slider.value);
});`
    }
  },

  {
    id: 108,
    stage: 11,
    title: 'Efecto ola: cascada con setTimeout',
    hook: '¿Por qué 6 bloques saltando juntos aburren, pero con 90 ms de diferencia hipnotizan?',
    concept: [
      'Cuando recorres varios elementos con <code>forEach((ficha, i) => ...)</code>, la variable <code>i</code> es su número de turno: 0, 1, 2, 3, 4, 5.',
      'Si multiplicas ese turno por unos milisegundos dentro de <code>setTimeout(..., i * 90)</code>, creas una <b>cascada</b> automática sin escribir tiempos a mano.'
    ],
    analogy: 'Es la ola en un estadio: cada persona se levanta un instante después que la de al lado.',
    observe: [
      'Haz clic en "🌊 Lanzar ola": las 6 fichas saltan en bloque exactamente al mismo tiempo.',
      'Se siente rígido y robótico porque todavía no tienen retraso escalonado.'
    ],
    mission: 'Envuelve el salto de cada ficha en un <code>setTimeout</code> cuyo tiempo sea <code>i * 90</code> milisegundos.',
    steps: [
      'Dentro del <code>fichas.forEach((ficha, i) => { ... })</code>, envuelve el código del salto en <code>setTimeout(() => { ... }, i * 90)</code>.',
      'Pulsa "🌊 Lanzar ola" y mira cómo viaja el movimiento de izquierda a derecha.'
    ],
    checks: [
      { in: 'js', re: 'setTimeout\\s*\\([\\s\\S]*i\\s*\\*\\s*\\d+|setTimeout\\s*\\([\\s\\S]*\\d+\\s*\\*\\s*i', hint: 'Envuelve el salto en un setTimeout cuyo retraso multiplique el índice i (ej. i * 90)' }
    ],
    challenges: [
      'Invierte la ola usando <code>(fichas.length - 1 - i) * 90</code> para que viaje de derecha a izquierda.',
      'Cambia <code>90</code> por <code>40</code> (ola veloz) y por <code>200</code> (ola lenta).',
      'Haz que la ola salga desde el centro hacia los lados usando <code>Math.abs(i - 2.5) * 110</code>.'
    ],
    goldenRule: 'Multiplicar el índice i por unos pocos milisegundos convierte un bloque aburrido en coreografía.',
    libs: [],
    html: `<div class="escena">
  <div class="fila">
    <div class="ficha">1</div>
    <div class="ficha">2</div>
    <div class="ficha">3</div>
    <div class="ficha">4</div>
    <div class="ficha">5</div>
    <div class="ficha">6</div>
  </div>
  <button class="btn">🌊 Lanzar ola</button>
</div>`,
    css: `.escena {
  display: grid;
  place-items: center;
  gap: 32px;
}
.fila {
  display: flex;
  gap: 12px;
}
.ficha {
  width: 56px;
  height: 76px;
  border-radius: 14px;
  background: linear-gradient(160deg, #fbbf24, #f97316);
  color: #11131a;
  font-size: 22px;
  font-weight: 900;
  display: grid;
  place-items: center;
  box-shadow: 0 10px 24px rgba(251, 191, 36, 0.25);
  transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.3s;
}
.ficha.salto {
  transform: translateY(-48px) scale(1.12);
  background: linear-gradient(160deg, #22d3ee, #6366f1);
  color: #fff;
}
.btn {
  padding: 12px 24px;
  border: 0;
  border-radius: 999px;
  background: #fbbf24;
  color: #11131a;
  font-weight: 800;
  cursor: pointer;
}`,
    js: `const fichas = document.querySelectorAll('.ficha');
const btn = document.querySelector('.btn');

btn.addEventListener('click', () => {
  fichas.forEach((ficha, i) => {
    // Retrasa cada ficha multiplicando su turno por milisegundos para crear la ola
    ficha.classList.add('salto');
    setTimeout(() => ficha.classList.remove('salto'), 360);
  });
});`,
    solution: {
      js: `const fichas = document.querySelectorAll('.ficha');
const btn = document.querySelector('.btn');

btn.addEventListener('click', () => {
  fichas.forEach((ficha, i) => {
    setTimeout(() => {
      ficha.classList.add('salto');
      setTimeout(() => ficha.classList.remove('salto'), 360);
    }, i * 90);
  });
});`
    }
  },

  {
    id: 109,
    stage: 11,
    title: 'Animar directo en JS: element.animate()',
    hook: '¿Sabías que los navegadores traen su propio motor de animación en JS sin instalar nada?',
    concept: [
      'La <b>Web Animations API</b> te permite animar cualquier elemento llamando a <code>elemento.animate(keyframes, opciones)</code>.',
      'Le pasas una lista de pasos (como un <code>@keyframes</code> en JS) y un objeto con <code>duration</code> y <code>easing</code>. Además, ¡se reinicia sola en cada clic sin reflow!'
    ],
    analogy: 'Es como tener @keyframes de bolsillo directamente dentro de JavaScript.',
    observe: [
      'Mira la estrella neón flotando en el centro.',
      'Haz clic en "✨ Impulso": el contador aumenta, pero falta llamar a <code>estrella.animate(...)</code>.'
    ],
    mission: 'Dentro del <code>click</code>, llama a <code>estrella.animate([...], { duration: 750, easing: "cubic-bezier(0.34, 1.56, 0.64, 1)" })</code> con al menos 2 keyframes de <code>transform</code>.',
    steps: [
      'Dentro del <code>btn.addEventListener(\'click\', ...)</code> escribe <code>estrella.animate([ ... ], { duration: 750 })</code>.',
      'En el array de keyframes pon el inicio, un punto medio (por ejemplo subir y girar 180°) y el regreso.',
      'Haz varios clics seguidos y nota que nunca se traba.'
    ],
    checks: [
      { in: 'js', re: '\\.animate\\s*\\(\\s*\\[', hint: 'Llama a estrella.animate([...], { ... }) pasando un array de keyframes' },
      { in: 'js', re: 'duration\\s*:\\s*\\d+', hint: 'Define la duración en milisegundos dentro de las opciones (ej. duration: 750)' }
    ],
    challenges: [
      'Agrega <code>iterations: 2</code> en las opciones para que haga doble pirueta.',
      'Anima también <code>filter: "hue-rotate(180deg)"</code> en el keyframe del medio.',
      'Guarda <code>const anim = estrella.animate(...)</code> y cambia su velocidad con <code>anim.playbackRate = 2</code>.'
    ],
    goldenRule: 'element.animate() te da el poder de @keyframes con el control total de JavaScript.',
    libs: [],
    html: `<div class="escena">
  <div class="estrella">⭐</div>
  <small class="info">Impulsos: <b>0</b></small>
  <button class="btn">✨ Impulso</button>
</div>`,
    css: `.escena {
  display: grid;
  place-items: center;
  gap: 20px;
}
.estrella {
  width: 110px;
  height: 110px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(251, 191, 36, 0.3), rgba(251, 191, 36, 0.04));
  border: 2px solid rgba(251, 191, 36, 0.5);
  display: grid;
  place-items: center;
  font-size: 52px;
  box-shadow: 0 0 36px rgba(251, 191, 36, 0.35);
}
.info {
  color: #94a3b8;
  font-size: 13px;
}
.info b {
  color: #fbbf24;
}
.btn {
  padding: 12px 24px;
  border: 0;
  border-radius: 999px;
  background: #fbbf24;
  color: #11131a;
  font-weight: 800;
  cursor: pointer;
}`,
    js: `const estrella = document.querySelector('.estrella');
const contador = document.querySelector('.info b');
const btn = document.querySelector('.btn');
let n = 0;

btn.addEventListener('click', () => {
  n++;
  contador.textContent = n;
  // Anima aquí la estrella con la Web Animations API
});`,
    solution: {
      js: `const estrella = document.querySelector('.estrella');
const contador = document.querySelector('.info b');
const btn = document.querySelector('.btn');
let n = 0;

btn.addEventListener('click', () => {
  n++;
  contador.textContent = n;
  estrella.animate([
    { transform: 'translateY(0) rotate(0deg) scale(1)' },
    { transform: 'translateY(-70px) rotate(180deg) scale(1.35)', offset: 0.45 },
    { transform: 'translateY(0) rotate(360deg) scale(1)' }
  ], {
    duration: 750,
    easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)'
  });
});`
    }
  },

  {
    id: 110,
    stage: 11,
    title: 'JEFE: Menú hamburguesa que se vuelve X',
    hook: 'Es hora del jefe de etapa: convierte 3 simples rayitas en un menú de app profesional.',
    concept: [
      'Un menú hamburguesa real junta todo lo de la etapa 5: <code>click</code>, <code>classList.toggle()</code> y retraso escalonado para que las opciones entren en cascada.',
      'El CSS ya sabe cómo girar la rayita superior y la inferior para formar una <b>X</b> y esconder la del medio. Tu cerebro de JS dirige la escena.'
    ],
    analogy: 'Eres el director de teatro: levantas el telón, transformas el ícono y haces entrar a los actores uno tras otro.',
    observe: [
      'Mira la barra superior de la mini app y el botón de 3 líneas a la derecha.',
      'Haz clic en el botón: todavía no se transforma ni abre las opciones.'
    ],
    mission: 'Al hacer clic en <code>.burger</code>, alterna la clase <code>abierto</code> en <code>burger</code> y <code>menu</code> con <code>classList.toggle("abierto")</code>, y escalona la entrada de cada <code>.item</code> usando <code>transitionDelay</code> (o <code>setTimeout</code>).',
    steps: [
      'Agrega <code>burger.addEventListener(\'click\', () => { ... })</code>.',
      'Haz <code>burger.classList.toggle(\'abierto\')</code> y <code>menu.classList.toggle(\'abierto\')</code>.',
      'Recorre <code>items</code> con <code>forEach((item, i) => ...)</code> y asigna <code>item.style.transitionDelay = (i * 65) + \'ms\'</code> (o usa <code>setTimeout</code>).'
    ],
    checks: [
      { in: 'js', re: 'addEventListener\\s*\\(\\s*[\'"`]click[\'"`]', hint: 'Escucha el evento click en el botón hamburguesa' },
      { in: 'js', re: 'classList\\.toggle\\s*\\(\\s*[\'"`]abierto[\'"`]\\s*\\)', hint: 'Usa classList.toggle("abierto") en burger y menu' },
      { in: 'js', re: 'transitionDelay|setTimeout\\s*\\(|setProperty\\s*\\(', hint: 'Escala la entrada de los ítems con transitionDelay, setTimeout o setProperty' }
    ],
    challenges: [
      'Haz que al hacer clic en cualquier opción del menú, éste se cierre automáticamente.',
      'Permite cerrar el menú presionando la tecla <code>Escape</code>.',
      'Cambia el retraso cuando se cierra a <code>0ms</code> para que desaparezca al instante.'
    ],
    goldenRule: 'Las mejores interfaces no hacen magia: combinan toggle de clases con micro-retrasos precisos.',
    libs: [],
    html: `<div class="app">
  <header class="barra">
    <span class="logo">⚡ NOVA</span>
    <button class="burger" aria-label="Menú">
      <span></span>
      <span></span>
      <span></span>
    </button>
  </header>
  <nav class="menu">
    <a class="item" href="#">🏠 Inicio</a>
    <a class="item" href="#">🚀 Proyectos</a>
    <a class="item" href="#">🎨 Laboratorio</a>
    <a class="item" href="#">⚡ Contacto</a>
  </nav>
</div>`,
    css: `.app {
  width: 340px;
  height: 360px;
  border-radius: 24px;
  background: #161b29;
  border: 1px solid #2a3148;
  overflow: hidden;
  position: relative;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.5);
}
.barra {
  height: 64px;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #252c40;
  position: relative;
  z-index: 5;
  background: #161b29;
}
.logo {
  font-weight: 900;
  letter-spacing: 0.08em;
  color: #fbbf24;
}
.burger {
  width: 42px;
  height: 42px;
  border: 0;
  border-radius: 12px;
  background: #232a3e;
  display: grid;
  place-items: center;
  align-content: center;
  gap: 5px;
  cursor: pointer;
}
.burger span {
  width: 20px;
  height: 2.5px;
  border-radius: 99px;
  background: #e8e8f0;
  transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.2s;
}
.burger.abierto span:nth-child(1) {
  transform: translateY(7.5px) rotate(45deg);
  background: #fbbf24;
}
.burger.abierto span:nth-child(2) {
  opacity: 0;
  transform: scaleX(0);
}
.burger.abierto span:nth-child(3) {
  transform: translateY(-7.5px) rotate(-45deg);
  background: #fbbf24;
}
.menu {
  position: absolute;
  inset: 64px 0 0 0;
  padding: 20px;
  display: grid;
  align-content: start;
  gap: 12px;
  background: rgba(15, 20, 34, 0.96);
  opacity: 0;
  pointer-events: none;
  transform: translateY(-14px);
  transition: opacity 0.3s ease, transform 0.35s ease;
}
.menu.abierto {
  opacity: 1;
  pointer-events: auto;
  transform: translateY(0);
}
.item {
  padding: 14px 16px;
  border-radius: 14px;
  background: #22293e;
  color: #e8e8f0;
  text-decoration: none;
  font-weight: 700;
  opacity: 0;
  transform: translateX(-22px);
  transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.35s ease, background 0.2s;
}
.menu.abierto .item {
  opacity: 1;
  transform: translateX(0);
}
.item:hover {
  background: #fbbf24;
  color: #11131a;
}`,
    js: `const burger = document.querySelector('.burger');
const menu = document.querySelector('.menu');
const items = document.querySelectorAll('.item');

// Conecta el clic en burger para alternar 'abierto' y escalonar los ítems
`,
    solution: {
      js: `const burger = document.querySelector('.burger');
const menu = document.querySelector('.menu');
const items = document.querySelectorAll('.item');

burger.addEventListener('click', () => {
  const estaAbierto = burger.classList.toggle('abierto');
  menu.classList.toggle('abierto', estaAbierto);
  items.forEach((item, i) => {
    item.style.transitionDelay = estaAbierto ? \`\${i * 65}ms\` : '0ms';
  });
});

items.forEach((item) => {
  item.addEventListener('click', (e) => {
    e.preventDefault();
    burger.classList.remove('abierto');
    menu.classList.remove('abierto');
  });
});`
    }
  }
]);
